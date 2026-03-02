'use client'
import React from 'react'

import  { useState } from 'react';
import Link from 'next/link';


const categories = [
  'Intelligence Artificielle',
  'Développement Web',
  'Cybersécurité',
  'Gadgets & Innovations',
]

export default function Form() {
  const [title, setTitle]       = useState('')
  const [author, setAuthor]     = useState('')
  const [category, setCategory] = useState('')
  const [content, setContent]   = useState('')
  const [error, setError]       = useState(false)
  const [success, setSuccess]   = useState(false)

  const handleSubmit = () => {
    if (!title || !author || !category || !content) {
      setError(true)
      setSuccess(false)
    } else {
      setError(false)
      setSuccess(true)
    }
  }

  return (
    <div>
      {error && (
        <div role="alert" className="alert alert-error mb-4">
          <span>Erreur! Veuillez remplir tous les champs</span>
        </div>
      )}

      {success && (
        <dialog className="modal modal-open modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Article créé avec succès!</h3>
            <p className="py-4">Votre article a bien été publié</p>
            <div className="modal-action">
              <form method="dialog">
               <Link href='/' className="link link-hover" > <button className="btn" onClick={() => setSuccess(false)}>Fermer</button></Link>
              </form>
            </div>
          </div>
        </dialog>
      )}

      <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-6 flex flex-col gap-4">
        <legend className="fieldset-legend">Nouvel article</legend>

        <label className="fieldset-label">Titre</label>
        <input type="text" placeholder="Titre de l'article" className="input w-full"
          value={title} onChange={(e) => setTitle(e.target.value)} />

        <label className="fieldset-label">Auteur</label>
        <input type="text" placeholder="Votre nom" className="input w-full"
          value={author} onChange={(e) => setAuthor(e.target.value)} />

        <label className="fieldset-label">Catégorie</label>
        <select className="select w-full" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Choisir une catégorie</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <label className="fieldset-label">Contenu</label>
        <textarea className="textarea w-full h-32" placeholder="Rédigez votre article..."
          value={content} onChange={(e) => setContent(e.target.value)} />

        <button onClick={handleSubmit} className="btn btn-primary mt-2">Publier</button>
      </fieldset>
    </div>
  )
}