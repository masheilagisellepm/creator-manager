'use client'
import { useState } from 'react'
import { initialState } from '../../lib/store'
export default function Queue(){
  const [items,setItems]=useState(initialState.queue)
  const [date,setDate]=useState('2026-12-15')
  const [caption,setCaption]=useState('')
  const [time,setTime]=useState('5:45 pm')
  const filtered=items.filter(i=>i.date===date)
  return <main className="main"><h1>SuperQueue</h1><div style={{display:'flex',gap:8,marginBottom:12}}><span className="pill">Posts</span><span className="pill">Messages</span><span className="pill">Streams</span></div>
  <div style={{display:'flex',gap:16}}><div className="card" style={{flex:1}}><h3>December 2026</h3><div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:8,textAlign:'center'}}>{['S','M','T','W','T','F','S'].map(d=><b key={d}>{d}</b>)}{Array.from({length:31},(_,i)=>{const d='2026-12-'+String(i+1).padStart(2,'0'); const has=items.some(x=>x.date===d); return <button key={d} onClick={()=>setDate(d)} style={{padding:14,borderRadius:10,border:0,background:date===d?'#fff':'#2a2a2f',color:date===d?'#000':'#fff'}}>{i+1}{has?' •':''}</button>})}</div></div>
  <div style={{width:360}}><div className="card"><h3>{date}</h3><input value={time} onChange={e=>setTime(e.target.value)} placeholder="Time e.g. 5:45 pm"/><textarea value={caption} onChange={e=>setCaption(e.target.value)} placeholder="Caption..." rows={3} style={{marginTop:8}}/><button className="btn" style={{marginTop:8,width:'100%'}} onClick={()=>{if(caption){setItems([...items,{id:String(Date.now()),date,time,caption,price:''}]); setCaption('')}}}>+ Add to Queue</button></div>
  {filtered.map(it=><div key={it.id} className="card"><b>{it.time}</b> {it.price && <span>{it.price}</span>}<p>{it.caption}</p><div className="tile" style={{aspectRatio:'16/9'}}>Post Preview</div><button onClick={()=>setItems(items.filter(x=>x.id!==it.id))}>Delete</button></div>)}
  {filtered.length===0 && <div className="card">Walang naka-schedule sa araw na to. Mag-add ka sa taas.</div>}
  </div></div></main>
}
