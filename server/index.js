// Jaydip: Step 4-5
// Backend: JPG to PDF + PDF compress
// // FormReady Web - Step 3: Photo Exact-KB (Jayvik Labs)
// Backend mhanje padadya-magcha server. Documents save karat NAHI.
import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';

const app = express();
const PORT = 4000;
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });
app.use(express.json());

// Server chalu ahe ka?
app.get('/api/health', (req, res) => res.json({ ok: true, app: 'FormReady Web' }));

// JPEG madhe shevti padding bytes takun exact size karne
// JPEG file FF D9 (EOI) ne sampte, tya aadhi comment segment takto.
function padToExact(jpeg, targetBytes) {
  if (jpeg.length >= targetBytes) return jpeg;
  let need = targetBytes - jpeg.length;
  if (need < 4) return Buffer.concat([jpeg, Buffer.alloc(need, 0x20)]);
  const parts = [jpeg.subarray(0, jpeg.length - 2)];
  while (need > 0) {
    const seg = Math.min(need, 65537);
    const dataLen = seg - 4;
    const header = Buffer.alloc(4);
    header[0] = 0xff; header[1] = 0xfe; // JPEG comment marker
    header.writeUInt16BE(dataLen + 2, 2);
    parts.push(header, Buffer.alloc(dataLen, 0x20));
    need -= seg;
  }
  parts.push(Buffer.from([0xff, 0xd9]));
  return Buffer.concat(parts);
}

// POST /api/photo : photo + targetKB + width + height
app.post('/api/photo', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ ok: false, error: 'Photo pathva / photo bhejo / upload a photo' });
    const targetKB = Math.max(5, Math.min(500, Number(req.body.targetKB) || 50));
    const targetBytes = Math.round(targetKB * 1024);
    const width = Number(req.body.width) || 413;
    const height = Number(req.body.height) || 531;
    // Binary search: quality kami-jast karun target chya khali sarvat changli quality
    let lo = 5, hi = 95, best = null;
    while (lo <= hi) {
      const q = Math.floor((lo + hi) / 2);
      const out = await sharp(req.file.buffer).rotate().resize(width, height, { fit: 'cover' }).jpeg({ quality: q }).toBuffer();
      if (out.length <= targetBytes) { best = out; lo = q + 1; } else { hi = q - 1; }
    }
    if (!best) best = await sharp(req.file.buffer).rotate().resize(width, height, { fit: 'cover' }).jpeg({ quality: 5 }).toBuffer();
    const exact = padToExact(best, targetBytes);
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Content-Disposition', 'attachment; filename="formready-photo-' + targetKB + 'KB.jpg"');
    res.setHeader('X-Output-Bytes', String(exact.length));
    res.send(exact);
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e.message || e) });
  }
});

// Step 4: JPG to PDF - photo memory madhe, save nahi
app.post('/api/jpg-to-pdf', upload.array('images', 20), async (req, res) => {
  try {
    if (!req.files || !req.files.length) return res.status(400).json({ ok: false, error: 'Photo nivda / photo chuno' });
    const pdf = await PDFDocument.create();
    for (const f of req.files) {
      let img;
      if (f.mimetype === 'image/png') img = await pdf.embedPng(f.buffer);
      else if (f.mimetype === 'image/jpeg') img = await pdf.embedJpg(f.buffer);
      else img = await pdf.embedJpg(await sharp(f.buffer).jpeg({ quality: 85 }).toBuffer());
      const page = pdf.addPage([595, 842]); // A4 size
      const scale = Math.min((595 - 72) / img.width, (842 - 72) / img.height);
      const w = img.width * scale, h = img.height * scale;
      page.drawImage(img, { x: (595 - w) / 2, y: (842 - h) / 2, width: w, height: h });
    }
    const bytes = await pdf.save({ useObjectStreams: true });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="formready.pdf"');
    res.setHeader('X-Output-Bytes', String(bytes.length));
    res.send(Buffer.from(bytes));
  } catch (e) { res.status(500).json({ ok: false, error: String(e.message || e) }); }
});

// Step 5: PDF compress - pramanik prayatna, exact guarantee nahi
// pdf-lib re-save + object streams; image PDF madhe asel tar quality kami karnyacha prayatna pudhe.
app.post('/api/pdf-compress', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ ok: false, error: 'PDF nivda / PDF chuno' });
    const targetKB = Number(req.body.targetKB) || 0;
    const doc = await PDFDocument.load(req.file.buffer, { ignoreEncryption: true });
    doc.setTitle('FormReady Web');
    let bytes = await doc.save({ useObjectStreams: true, addDefaultPage: false });
    // Jar output motha asel tar pages navya PDF madhe copy karun punha save kara
    if (targetKB && bytes.length > targetKB * 1024) {
      const copy = await PDFDocument.create();
      const pages = await copy.copyPages(doc, doc.getPageIndices());
      pages.forEach((p) => copy.addPage(p));
      const bytes2 = await copy.save({ useObjectStreams: true });
      if (bytes2.length < bytes.length) bytes = bytes2;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="formready-compressed.pdf"');
    res.setHeader('X-Output-Bytes', String(bytes.length));
    if (targetKB) res.setHeader('X-Target-Bytes', String(Math.round(targetKB * 1024)));
    res.send(Buffer.from(bytes));
  } catch (e) { res.status(500).json({ ok: false, error: String(e.message || e) }); }
});

app.listen(PORT, () => console.log('FormReady backend: http://localhost:' + PORT + ' health: /api/health'));
