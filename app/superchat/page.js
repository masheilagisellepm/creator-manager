'use client'
import { useState } from 'react'
import { initialState } from '../../lib/store'
export default function SuperChat(){
  const [selected,setSelected]=useState(null)
  const [chats]=useState(initialState.chats)
  return <main className="main"><h1>SuperChat</h1><p style={{color:'#888'}}>Bagong window pang-messages lang. Makikita sino Online Fans.</p>
  <div style={{display:'flex',gap:16}}><div style={{width:340}}><div style={{display:'flex',gap:8,marginBottom:12}}><span className="pill">Online Fans</span><span className="pill">Notifications</span></div><div style={{display:'flex',gap:6}}><span className="pill">All</span><span className="pill">Unread</span><span className="pill">Priority</span></div>
  {chats.map(c=><div key={c.id} onClick={()=>setSelected(c)} className="card" style={{cursor:'pointer'}}><b>{c.name}</b> <small>{c.handle}</small><br/><small>{c.preview}</small><div style={{display:'flex',justifyContent:'space-between'}}><span>{c.time} • {c.status}</span><b>{c.amount}</b></div></div>)}
  </div><div className="card" style={{flex:1, minHeight:400}}>{selected? <><h3>{selected.name}</h3><p>{selected.preview}</p><input placeholder="Type a message..."/><button className="btn" style={{marginTop:10}}>Send</button></>:<div style={{textAlign:'center',paddingTop:120}}>💬<h3>No Conversation Selected</h3><p>Select a conversation from the sidebar</p></div>}</div></div></main>
}
