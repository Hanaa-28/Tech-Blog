import React from 'react'

 const Texte = ({ text}) => {
  return (
    <div>
        <p className="text-base-content max-w-md text-sm leading-relaxed">{text}</p>
    </div>
  )
}
export default Texte;