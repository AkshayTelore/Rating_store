import React, {useEffect,useState} from 'react'
import api from '../api/axios'

export default function AdminDashboard(){
  const [stats,setStats]=useState(null)
  const [users,setUsers]=useState([])
  const [stores,setStores]=useState([])
  useEffect(()=>{ load() },[])
  const load = async ()=>{ setStats((await api.get('/admin/dashboard')).data); setUsers((await api.get('/admin/users')).data); setStores((await api.get('/admin/stores')).data) }
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div>Total Users: {stats?.totalUsers}</div>
      <div>Total Stores: {stats?.totalStores}</div>
      <div>Total Ratings: {stats?.totalRatings}</div>
      <h3>Users</h3>
      <ul>{users.map(u=> <li key={u.id}>{u.name} — {u.email} — {u.role}</li>)}</ul>
      <h3>Stores</h3>
      <ul>{stores.map(s=> <li key={s.id}>{s.name} — {s.address} — Rating: {s.rating}</li>)}</ul>
    </div>
  )
}
