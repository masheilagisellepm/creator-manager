'use client'
import { useState } from 'react'
import { initialState } from '../../lib/store'
export default function Vault(){
  const [folders,setFolders]=useState(initialState.folders)
  const [active,setActive]=useState('1')
  const [items,setItems]=useState(Array.from({length:8},(_,i)=>({id:String(i), title:'Media '+(i+1), date:'Nov 15, 2026'})))
  const [filter,setFilter]=useState('All')
  const [newFolder,setNewFolder]=useState('')
  return <main className="main"><div className="topbar"><h1>SuperVault</h1><input placeholder="Search Media" style={{maxWidth:300}}/></div>
  <div style={{display:'flex',gap:16}}><div style={{width:260}}><input value={newFolder} onChange={e=>setNewFolder(e.target.value)} placeholder="New folder name"/><button className="btn" style={{marginTop:8,width:'100%'}} onClick={()=>{if(newFolder){setFolders([...folders,{id:String(Date.now()),name:newFolder,count:0}]); setNewFolder('')}}}>+ Add Folder</button>
  {folders.map(f=><div key={f.id} onClick={()=>setActive(f.id)} className="card" style={{cursor:'pointer', background: active===f.id?'#333':'#232328'}}><b>{f.name}</b><br/><small>{f.count} items</small></div>)}
  </div><div style={{flex:1}}><div style={{display:'flex',gap:8,marginBottom:12}}>{['All','Photo','Video','GIF','Audio'].map(t=><button key={t} className="pill" onClick={()=>setFilter(t)}>{t}</button>)}<button className="btn" onClick={()=>setItems([{id:String(Date.now()),title:'New Upload',date:'Dec 15, 2026'},...items])}>+ Upload</button></div>
  <div className="grid">{items.map(it=><div key={it.id} className="tile">{it.title}<br/>{it.date}<br/>{filter}</div>)}</div></div></div></main>
}
