import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App() {
  const token = localStorage.getItem('token')
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location = '/'
  }

  return (
    <div>
      <nav>
        <Link to="/">Stores</Link> | <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        {token && <button onClick={logout}>Logout</button>}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
