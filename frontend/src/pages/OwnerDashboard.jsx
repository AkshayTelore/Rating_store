import React, {useEffect,useState} from 'react'
import api from '../api/axios'

export default function OwnerDashboard(){
  const [myStores,setMyStores]=useState([])
  useEffect(()=>{ fetch() },[])
  const fetch = async ()=>{
    const user = JSON.parse(localStorage.getItem('user'))
    const res = await api.get(`/admin/users/${user.id}`)
    setMyStores(res.data.storeRatings || [])
  }
  return (
    <div>
      <h2>Owner Dashboard</h2>
      <ul>{myStores.map(s=> <li key={s.id}>{s.name} — Avg: {s.average}</li>)}</ul>
    </div>
  )
}
