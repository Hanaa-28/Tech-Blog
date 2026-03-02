import React from 'react'

const Titre  = ({ title, subtitle } ) => {
  return (
 <div>
       <h1 className=" text-5xl font-black tracking-tight leading-tight max-w-2xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> {title} </h1>
  <h2 className="text-5xl font-black tracking-tight leading-tight max-w-2xl"> {subtitle}</h2>

      
   </div>
  )
}

export default Titre;