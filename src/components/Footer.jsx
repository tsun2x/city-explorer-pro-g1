import React from 'react'


export default function Footer({ footerText }){
return (
<footer className="site-footer">
<div className="container">{footerText}</div>
</footer>
)
}