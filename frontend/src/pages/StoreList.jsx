import React, {useEffect,useState} from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'

export default function StoreList(){
  const [stores,setStores]=useState([])
  const [q,setQ]=useState('')
  useEffect(()=>{ fetch(); },[])
  const fetch = async ()=>{ const res = await api.get('/stores'); setStores(res.data) }
  const search = async ()=>{ const res = await api.get(`/stores?q=${encodeURIComponent(q)}`); setStores(res.data) }
  return (
    <div>
      <h2>Stores</h2>
      <input placeholder="search" value={q} onChange={e=>setQ(e.target.value)}/>
      <button onClick={search}>Search</button>
      <ul>
        {stores.map(s=> (
          <li key={s.id}><Link to={`/store/${s.id}`}>{s.name}</Link> — {s.address} — Avg: {s.averageRating || 'N/A'}</li>
        ))}
      </ul>
    </div>
  )
}
