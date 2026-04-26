import React from 'react'
import { NavLink } from 'react-router-dom'
import user from '../assets/user.png'

function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 mx-auto w-11/12">
      <div className=""></div>
      <div className="nav flex items-center gap-6">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="login-btn flex items-center gap-2">
        <img src={user} alt="User" className="w-8 h-8 rounded-full mr-2" />
        <button className="btn btn-primary">Login</button>
      </div>
    </div>
  )
}

export default Navbar
