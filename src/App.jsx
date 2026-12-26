// Jaydip: Step 3
// // FormReady Web - Step 3: Photo Exact-KB tool (Jayvik Labs)
import { useState } from 'react';
import './App.css';

const tools = [
  { icon: '📷', title: 'Photo Exact KB', marathi: 'Photo exact size madhe', hindi: 'Photo exact KB mein', desc: '50KB / 20KB - form sathi exact size', active: true },
  { icon: '🖼️', title: 'JPG to PDF', marathi: 'Photo cha PDF', hindi: 'Photo se PDF banao', desc: 'Pudhcha step • Coming soon' },
  { icon: '🗜️', title: 'PDF Compress', marathi: 'PDF size kami kara', hindi: 'PDF chhota karo', desc: 'Pudhcha step • Coming soon' },
  { icon: '🪪', title: 'ID Mask', marathi: 'ID var mask lava', hindi: 'ID par mask lagao', desc: 'Pudhcha step • Coming soon' },
];

// Presets - he official nahi, fakt soyisathi udaharan ahet
const presets = [
  { label: 'Passport 50KB (not official)', kb: 50, w: 413, h: 531 },
  { label: 'SSC 50KB (not official)', kb: 50, w: 413, h: 531 },
  { label: 'Signature 20KB (not official)', kb: 20, w: 413, h: 177 },
];

function App() {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [targetKB, setTargetKB] = useState(50);
  const [width, setWidth] = useState(413);
  const [height, setHeight] = useState(531);
  const [result, setResult] = useState(null);
  const [msg, setMsg] = useState('');

  // Photo backend kade pathva, exact-KB photo parat ghya
  async function submit(e) {
    e.preventDefault();
    if (!file) { setMsg('Aadhi photo nivda / pehle photo chuno'); return; }
    setMsg('Process hot ahe...');
    const form = new FormData();
    form.append('photo', file);
    form.append('targetKB', targetKB);
    form.append('width', width);
    form.append('height', height);
    try {
      const r = await fetch('/api/photo', { method: 'POST', body: form });
      if (!r.ok) throw new Error(await r.text());
      const blob = await r.blob();
      setResult({ url: URL.createObjectURL(blob), bytes: blob.size });
      setMsg('Tayyar! Download kara.');
    } catch (err) { setMsg('Error: ' + err.message); }
  }

  return (
    <div className="app">
      <header className="header"><div className="logo">Jayvik Labs</div><div className="lang">मराठी • हिंदी • English</div></header>
      <main className="hero">
        <p className="badge">Step 3 • Photo Exact-KB</p>
        <h1>FormReady Web</h1>
        <p className="subtitle">Photo PDF 50KB</p>
        <p className="tagline">सरकारी फॉर्मसाठी फोटो तयार करा • Sarkari form ke liye photo ready karo</p>
        <section className="cards">
          {tools.map((tool) => (
            <article className="card" key={tool.title}>
              <div className="icon">{tool.icon}</div><h2>{tool.title}</h2>
              <p className="mr">{tool.marathi}</p><p className="hi">{tool.hindi}</p><p className="desc">{tool.desc}</p>
              <button type="button" onClick={() => tool.active && setOpen(!open)}>{tool.active ? 'Tool Ughda • Open Tool' : 'Lavkarach • Coming Soon'}</button>
            </article>
          ))}
        </section>
        {open && (
          <section className="tool">
            <h2>📷 Photo Exact KB</h2>
            <p>Photo nivda, target KB sanga, download kara. Photo server var save hot nahi.</p>
            <div className="presets">{presets.map((p) => <button key={p.label} type="button" onClick={() => { setTargetKB(p.kb); setWidth(p.w); setHeight(p.h); }}>{p.label}</button>)}</div>
            <form onSubmit={submit}>
              <label>Photo: <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} /></label>
              <label>Target KB: <input type="number" value={targetKB} min="5" max="500" onChange={(e) => setTargetKB(e.target.value)} /></label>
              <label>Width: <input type="number" value={width} onChange={(e) => setWidth(e.target.value)} /></label>
              <label>Height: <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></label>
              {file && <p>Before: {(file.size / 1024).toFixed(1)} KB ({file.size} bytes)</p>}
              <button type="submit">Exact KB Kara • Make Exact KB</button>
            </form>
            {msg && <p>{msg}</p>}
            {result && (<div><p>After: {(result.bytes / 1024).toFixed(1)} KB ({result.bytes} bytes)</p><img className="preview" src={result.url} alt="Exact KB photo preview" /><br /><a className="download" href={result.url} download={'formready-photo-' + targetKB + 'KB.jpg'}>⬇ Download Photo</a></div>)}
          </section>
        )}
      </main>
      <footer className="footer">FormReady Web • Jayvik Labs</footer>
    </div>
  );
}
export default App;
