// Jayvik ScamShield AI
import { useState } from 'react';
export default function App() {
    // State: screen mahiti
    const [text, setText] = useState('');
    const [result,setResult]=useState(null);
    const [hist,setHist]=useState([]);
    async function check(){
        const o={method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({text})};
            const r=await fetch('/api/check',o);
            const d=await r.json();
            setResult(d);
            setHist([d,...hist]);
        }
        return (
            <main>
<h1>ScamShield</h1>                
<p>SMS paste kara</p>
<textarea value={text} onChange={e=>setText(e.target.value)} />
    <button onClick={check}>Check</button>
    {result && <p>Score {result.score}</p>}

            </main>
        )
        }
