'use client'
import { useState } from 'react'
export default function Home(){
  const [text,setText]=useState('')
  const [posts,setPosts]=useState([{title:'CUSTOM REQUEST IS NOW OPEN...', body:'You tell me. I do it. Your name. Your fantasy. Your video. Who wants to be first?'}])
  return <main className="main"><div className="topbar"><h1>HOME</h1><span className="pill">Today $77.33</span></div>
  <div className="card"><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Compose new post..." rows={3}/><div style={{display:'flex',justifyContent:'space-between',marginTop:10}}><span>🖼️ 🎥 🎵 📎</span><button className="btn" onClick={()=>{if(text){setPosts([{title:text,body:text},...posts]); setText('')}}}>Post</button></div></div>
  <div style={{display:'flex',gap:8}}><span className="pill">All</span><span className="pill">Purchased</span></div>
  {posts.map((p,i)=><div className="card" key={i}><b>Honeyy</b> <small>@ssugarhoneyy • 38 minutes ago</small><h3>{p.title}</h3><p>{p.body}</p><div className="tile">Post Preview - Content Placeholder<br/>Ikaw mag-upload ng thumbnail mo dito</div></div>)}
  </main>
}
