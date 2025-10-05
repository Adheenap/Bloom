import React from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Navbar() {
return (
<header className="bg-white shadow-sm">
<div className="container mx-auto px-6 py-4 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">🌿</div>
<span className="font-bold text-lg">BloomAI</span>
</Link>
<nav className="space-x-6 hidden md:block">
<NavLink to="/" className={({isActive})=> isActive? 'text-green-600 font-semibold' : 'text-gray-700'}>Home</NavLink>
<NavLink to="/explore" className={({isActive})=> isActive? 'text-green-600 font-semibold' : 'text-gray-700'}>Explore</NavLink>
<NavLink to="/upload" className={({isActive})=> isActive? 'text-green-600 font-semibold' : 'text-gray-700'}>Upload</NavLink>
<NavLink to="/analytics" className={({isActive})=> isActive? 'text-green-600 font-semibold' : 'text-gray-700'}>Analytics</NavLink>
<NavLink to="/about" className={({isActive})=> isActive? 'text-green-600 font-semibold' : 'text-gray-700'}>About</NavLink>
</nav>
</div>
</header>
)
}