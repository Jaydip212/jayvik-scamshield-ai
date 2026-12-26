// Backend: risk engine
import express from 'express';
const app=express();
app.use(express.json());
let hist=[];
const rules=[
    ['otp',30,'OTP magto'],
    ['urgent',20,'Ghaai'],
    ['kyc',20,'KYC nav'],
    ['prize',20,'Prize'],
    ['anydesk',25,'Remote app'],
    ['http',15,'Link'],
    ['bank',15,'Bank'],
];

// Health: server chalu ahe
app.get('/api/health',(q,r)=>r.json({ok:true}));
// Check: message tapasa
app.post('/api/check',(q,r)=>{
    const t=(q.body.text||'').toLowerCase();
    let score=0;
    const reasons=[];
    // Pratyek rule tapasa
    for(const [w,p,x] of rules)
        if(t.includes(w)){
            score+=p;
            reasons.push(x);
        }
        score=Math.min(100,score);
        const level=score>=60?'HIGH':'LOW';
        const action=level=='HIGH'?'OTP deu naka':'Savadh';
        const out={score,level,reasons,action};
        hist.unshift(out);
        r.json(out);

});

// History: june checks
app.get('/api/history',(q,r)=>r.json(hist));
// Dashboard: ekun check
app.get('/api/stats',(q,r)=>r.json({total:hist.length}));
// Server suru kara
app.use(express.static('scamshield/public'));
app.listen(4100);