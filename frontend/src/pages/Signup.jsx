import React, {useState} from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [form,setForm]=useState({name:'',email:'',address:'',password:''})
  const navigate = useNavigate()
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/signup', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    }catch(err){alert(err.response?.data?.error || 'Error')}
  }
  return (
    <form onSubmit={submit}>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
      <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <button>Sign up</button>
    </form>
  )
}
