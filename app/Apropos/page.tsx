import React from 'react'
import Texte from '@/Components/Texte';
import Titre from '@/Components/Titre';
import Image from '@/Components/Image';
export default function page() {


  return(
    <div className="max-w-2xl mx-auto p-6 text-center">
<Image  size={100} />
 <Titre
      title=" A propos"
      subtitle="A notre découverte"
    
      
    />

<div className="p-10 ml-8 justified-center">
   <Texte 
   text="Bienvenue sur notre espace dédié à la technologie ! Ce blog a pour mission de partager
    les dernières tendances en matière d’intelligence artificielle, de développement web, de 
    cybersécurité et d’innovations numériques. Nous croyons que la technologie façonne notre
     quotidien et ouvre la voie à un futur plus créatif et connecté"
   />
 
   </div>




</div>
  )
}


