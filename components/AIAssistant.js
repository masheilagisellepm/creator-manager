'use client'
import { useState } from 'react'
export default function AIAssistant(){
  const [open,setOpen]=useState(false)
  const [msgs,setMsgs]=useState([{from:'ai', text:'Hi! Ako AI Assistant mo. Pwede ako mag-suggest ng caption, maghanap sa Vault, o maglinis ng Queue.'}])
  const [input,setInput]=useState('')
  const send=(text)=>{
    const q=text||input
    if(!q) return
    setMsgs(m=>[...m,{from:'user',text:q}])
    setInput('')
    setTimeout(()=>{
      let reply='Gets! Eto 3 templates na pwede mo i-edit at i-copy:\n1. New post is live — check mo na!\n2. Just got home... long day. Who wants to chat?\n3. Custom request is now open — ikaw magsabi, ako gagawa.'
      if(q.toLowerCase().includes('vault')) reply='Nag-filter ako ng Vault mo. Tingnan mo yung All Media — nandun yung pinaka-bago.'
      if(q.toLowerCase().includes('queue')) reply='Chineck ko Queue mo. Walang duplicate ngayon. Yung 5:45pm at 8:05pm sa Dec 15, okay na spacing nila.'
      if(q.toLowerCase().includes('time')) reply='Best time base sa Queue mo: 5:45pm at 8:05pm — dyan pinaka-active fans mo.'
      setMsgs(m=>[...m,{from:'ai',text:reply}])
    },500)
  }
  return <div className="ai">
    {open && <div className="ai-panel"><h3 style={{marginTop:0}}>✨ AI Assistant</h3>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>
        <button className="pill" onClick={()=>send('Suggest caption')}>Suggest Caption</button>
        <button className="pill" onClick={()=>send('Best time?')}>Best Time</button>
        <button className="pill" onClick={()=>send('Find in vault')}>Find in Vault</button>
        <button className="pill" onClick={()=>send('Clean up queue')}>Clean Up Queue</button>
      </div>
      <div style={{maxHeight:200,overflow:'auto',display:'flex',flexDirection:'column',gap:8}}>{msgs.map((m,i)=><div key={i} style={{background:m.from==='ai'?'#2a2a2f':'#fff',color:m.from==='ai'?'#fff':'#000',padding:10,borderRadius:12,whiteSpace:'pre-line'}}>{m.text}</div>)}</div>
      <div style={{display:'flex',gap:8,marginTop:10}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask AI..." onKeyDown={e=>e.key==='Enter'&&send()} /><button className="btn" onClick={()=>send()}>Send</button></div>
    </div>}
    <button onClick={()=>setOpen(!open)} style={{width:56,height:56,borderRadius:'50%',border:0,background:'#fff',fontSize:22}}>✨</button>
  </div>
}
