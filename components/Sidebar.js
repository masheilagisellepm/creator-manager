'use client'
import Link from 'next/link'
import { useState } from 'react'
const menus = {
  home: {title:'Home', items:[['Home','/'],['New Post','/'],['Notifications','/'],['Messages Basic','/superchat'],['Vault','/supervault'],['Queue','/queue'],['Collections','/supervault'],['Statements','/'],['Statistics','/'],['Bank','/'],['My Profile','/'],['OF Settings','/']]},
  stats: {title:'Statistics', items:[['Creator Reports','/'],['Tracking Links','/'],['Free Trials','/']]},
  chat: {title:'SuperChat', items:[['SuperChat','/superchat']]},
  vault: {title:'SuperVault', items:[['SuperVault','/supervault']]},
  tools: {title:'Smart Tools', items:[['Import Media','/supervault'],['Needs Tagging','/supervault'],['Scripts','/scripts'],['Auto Lists','/scripts'],['Auto Follow','/superchat'],['OFTV Alerts','/'],['Comment Cleanup','/'],['Blocked Words','/scripts'],['Smart Messages','/superchat'],['SuperQueue','/queue']]},
  people: {title:'Manage Creators', items:[['Manage Creators','/']]},
  org: {title:'Organization', items:[['Employees','/'],['Roles & Permissions','/'],['Employee Reports','/'],['Messaging Reports','/superchat']]},
  wilk: {title:'WILK AI', items:[['WILK AI','/']]},
}
export default function Sidebar(){
  const [open,setOpen]=useState(null)
  const icons=[['home','🏠'],['stats','📊'],['chat','💛'],['vault','🛡️'],['tools','🔧'],['people','👥'],['org','▦'],['wilk','⚙️']]
  return <>
    <div className="rail">
      {icons.map(([k,emoji])=> <button key={k} className={open===k?'active':''} onClick={()=>setOpen(open===k?null:k)}>{emoji}</button>)}
    </div>
    {open && <div className="flyout"><h3>{menus[open].title}</h3><button className="btn-ghost" style={{float:'right'}} onClick={()=>setOpen(null)}>✕</button>{menus[open].items.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div>}
    <div className="sidebar"><h3 style={{marginTop:0}}>Creator Manager</h3><div className="card">Honeyy<br/><small>@ssugarhoneyy ● Online</small></div><div className="card">MollyG<br/><small>@mollygvip ● Online</small></div><p style={{color:'#888',fontSize:13}}>Click yung icons sa pinaka-left para buksan yung menus.</p></div>
  </>
}
