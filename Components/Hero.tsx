'use client'
import React from 'react'
import Texte from './Texte'
import Titre from './Titre'
import Link from 'next/link'



export default function Hero() {
  

  return (
    <div
      className="hero min-h-[520px] relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1400&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-base-100/70" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#00f5a0 1px, transparent 2px), linear-gradient(90deg, #00f5a0 1px, transparent 2px)',
          backgroundSize: '50px 50px',
        }}
      />
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,160,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)' }}
      />

      <div
        className="hero-content text-center flex-col gap-6 relative z-10"
      >
        <div className="badge badge-outline badge-success gap-2 py-3 px-4 text-xs">
          <span className="w-2 h-2 rounded-full bg-success inline-block" />
          Tech Blog — 2026
        </div>
        <Titre
        title="L'actualité tech"
        
        subtitle="A votre portée"
        />

        <Texte
        text="IA, cybersécurité, développement web, gadgets — les articles qui façonnent le monde digital de demain."
        
        />

        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/List" className="btn btn-primary">Explorer les articles</Link>
          <Link href="/Create" className="btn btn-outline border-primary/40 hover:btn-primary"> Créer un article</Link>
        </div>

      

      </div>
    </div>
  )
}