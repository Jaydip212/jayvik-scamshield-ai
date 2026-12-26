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
        // Shield header ani dashboard
        // Result card: score karan action
        // History list: june check
        return (
            <main>
<h1>ScamShield</h1>                
<p>SMS paste kara</p>
<textarea value={text} onChange={e=>setText(e.target.value)} />
    <button onClick={check}>Check</button>
    {result && <p>Score {result.score}</p>}
<p>Dashboard Total {hist.length}</p>
{result && <p>{result.level} {result.reasons.join(', ')}</p>}
{result && <p>Safe Action {result.action}</p>}
<ul>{hist.map((x,i)=><li key={i}>{x.score} {x.level}</li>)}</ul>
            </main>
        )
        }
