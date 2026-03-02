import React from 'react'
import Link from 'next/link'

function image({ size = 60 }) {
  return (
    <div className="flex items-center justify-center">
  <div className="hover-3d">
  {/* content */}
  <figure className="max-w-60 rounded-5xl w-60 h-60 rounded-full" style={{ width: `${size}px`, height: `${size}px` }}
>  

    <img      src='https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1400&q=80)'/>
  
  </figure>

  {/* 8 empty divs needed for the 3D effect */}
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
 
</div>
</div>
    
  )
}

export default image




