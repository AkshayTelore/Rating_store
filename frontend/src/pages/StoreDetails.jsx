import React, {useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import RatingStar from '../components/RatingStar'

export default function StoreDetails(){
  const { id } = useParams()
  const [store,setStore]=useState(null)
  const [myScore,setMyScore]=useState(null)
  useEffect(()=>{ fetch() },[])
  const fetch = async ()=>{ const res = await api.get(`/stores/${id}`); setStore(res.data); const user = JSON.parse(localStorage.getItem('user')||'null'); if(user){ const my = res.data.ratings.find(r=>r.userId===user.id); if(my) setMyScore(my.score) } }
  const submit = async (score)=>{ try{ const res = await api.post(`/ratings/${id}`, {score}); setMyScore(res.data.rating.score); alert('Saved') }catch(e){alert(e.response?.data?.error||'Error') } }
  if(!store) return <div>Loading...</div>
  return (
    <div>
      <h2>{store.name}</h2>
      <div>Avg: {store.averageRating || 'N/A'}</div>
      <div>
        You rated: {myScore || 'Not rated'}
        <RatingStar value={myScore} onRate={submit} />
      </div>
      <h3>All ratings</h3>
      <ul>
        {store.ratings.map(r=> <li key={r.id}>{r.user.name} — {r.score}</li>)}
      </ul>
    </div>
  )
}
