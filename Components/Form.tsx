
'use client'
import React, { useState } from 'react'
import Link from 'next/link'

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
    <div className="w-full">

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
              <Link href="/">
                <button className="btn" onClick={() => setSuccess(false)}>Fermer</button>
              </Link>
            </div>
          </div>
        </dialog>
      )}

      <div className="card bg-base-200 border border-base-300 w-full">
        <div className="card-body flex flex-col gap-4">

          <label className="form-control w-full">
            <div className="label"><span className="label-text">Titre</span></div>
            <input
              type="text"
              placeholder="Titre de l'article"
              className="input input-bordered w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label className="form-control w-full">
            <div className="label"><span className="label-text">Auteur</span></div>
            <input
              type="text"
              placeholder="Votre nom"
              className="input input-bordered w-full"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </label>

          <label className="form-control w-full">
            <div className="label"><span className="label-text">Catégorie</span></div>
            <select
              className="select select-bordered w-full"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Choisir une catégorie</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </label>

          <label className="form-control w-full">
            <div className="label"><span className="label-text">Contenu</span></div>
            <textarea
              className="textarea textarea-bordered w-full h-32"
              placeholder="Rédigez votre article..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <button onClick={handleSubmit} className="btn btn-primary w-full mt-2">
            Publier
          </button>

        </div>
      </div>

    </div>
  )
}