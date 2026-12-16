'use client'
import { useState } from 'react'
import { initialState } from '../../lib/store'
const cats=['All','MAIN FEED CAPTIONS','GET TIPS','GENERAL CAPTIONS','CAPTIONS','MORNING MESSAGES','MASS MESSAGES','PPV CAPTIONS']
export default function Scripts(){
  const [rows,setRows]=useState(initialState.scripts)
  const [cat,setCat]=useState('All')
  const [search,setSearch]=useState('')
  const filtered=rows.filter(r=> (cat==='All'||r.groups===cat) && r.title.includes(search))
  return <main className="main"><div className="topbar"><h1>Scripts</h1><div style={{display:'flex',gap:8}}><input placeholder="Search Scripts" value={search} onChange={e=>setSearch(e.target.value)} style={{width:200}}/><button className="btn-ghost btn" onClick={()=>setRows([...rows,{id:String(Date.now()),title:'imported-script-'+(rows.length+1),preview:'Imported - edit me',groups:'CAPTIONS',price:'Free',media:'-',sent:0,earned:'-',status:'Active'},{id:String(Date.now()+1),title:'imported-script-'+(rows.length+2),preview:'Imported - edit me',groups:'CAPTIONS',price:'Free',media:'-',sent:0,earned:'-',status:'Active'}])}>Import</button><button className="btn" onClick={()=>setRows([{id:String(Date.now()),title:'new-script-'+(rows.length+1),preview:'Edit this script text...',groups:'CAPTIONS',price:'Free',media:'-',sent:0,earned:'-',status:'Active'},...rows])}>+ New Script</button></div></div>
  <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>{cats.map(c=><button key={c} className="pill" onClick={()=>setCat(c)}>{c}</button>)}</div>
  <div className="card"><table><thead><tr><th>Script</th><th>Groups</th><th>Price</th><th>Media</th><th>Sent 7D</th><th>Earned 7D</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.title}</b><br/><small>{r.preview}</small><br/><input defaultValue={r.preview} onBlur={e=>setRows(rows.map(x=>x.id===r.id?{...x,preview:e.target.value}:x))} style={{marginTop:6}}/></td><td>{r.groups}</td><td>{r.price}</td><td>{r.media}</td><td>{r.sent}</td><td>{r.earned}</td><td><span className="pill">● {r.status}</span></td><td><button onClick={()=>setRows(rows.filter(x=>x.id!==r.id))}>Delete</button></td></tr>)}</tbody></table><p><small>{filtered.length} Scripts - Scroll for More</small></p></div>
  <p style={{color:'#888',fontSize:13}}>Tip: I-upload mo CSV mo sa Import, magiging rows sila dito. Ikaw mag-edit ng totoong text mo.</p></main>
}
