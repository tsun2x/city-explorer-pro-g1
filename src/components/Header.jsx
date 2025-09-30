import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Header({ siteTitle }){
return (
<header className="site-header">
<div className="container">
<h1 className="brand">{siteTitle}</h1>
<nav>
<NavLink to="/">Home</NavLink>
<NavLink to="/cities">Cities</NavLink>
<NavLink to="/about">About</NavLink>
</nav>
</div>
</header>
)
}