import React from 'react'

import Titre from '@/Components/Titre';
import Image from '@/Components/Image';

export default function page() {
  return (
    <div className="max-w-2xl mx-auto p-6 text-center">

        <Image  size={100} />
        
 <Titre
      title=" Contacts"
      subtitle="Nos reférences"
    
      
    />

     <div className="max-w-xl mx-auto p-6  mt-20 shadow-lg rounded-lg justify-center">
      <h2 className="text-2xl font-bold mb-4 text-center">Nos Contacts</h2>

      
      <p className="text-gray-700 mb-2">
        <span className="font-semibold">Téléphone :</span> +226 00 49 28 00
      </p>

      <p className="text-gray-700 mb-2">
        <span className="font-semibold">E-mail :</span>{" "}
        <a href="mailto:Techblog@gmail.com" className="text-blue-600 underline">
          mailto:Techblog@gmail.com
        </a>
      </p>

    </div>
    </div>
  )
}
