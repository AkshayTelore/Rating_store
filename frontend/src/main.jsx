import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminDashboard from './pages/AdminDashboard'
import StoreList from './pages/StoreList'
import StoreDetails from './pages/StoreDetails'
import OwnerDashboard from './pages/OwnerDashboard'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<StoreList />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="store/:id" element={<StoreDetails />} />
        <Route path="owner" element={<OwnerDashboard />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
