import React, {useState} from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [form,setForm]=useState({email:'',password:''})
  const navigate = useNavigate()
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      const role = res.data.user.role
      if(role==='ADMIN') navigate('/admin')
      else if(role==='OWNER') navigate('/owner')
      else navigate('/')
    }catch(err){alert(err.response?.data?.error || 'Error')}
  }
  return (
    <form onSubmit={submit}>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <button>Login</button>
    </form>
  )
}
