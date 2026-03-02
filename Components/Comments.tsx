'use client'
import React, { useState } from 'react'
import { Commentaires } from '@/app/Data/Commentaire'



export default function Comments() {
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(Commentaires)
  const [success, setSuccess] = useState(false)

  const handleComment = () => {
    if (!comment.trim()) return
    setComments([...comments, { id: Date.now(), name: 'Vous', text: comment }])
    setComment('')
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div>
      <h2 className="text-xl font-black mb-6">Commentaires</h2>

      {success && <div className="alert alert-success mb-4 text-sm">✓ Commentaire publié !</div>}

      {comments.map((c) => (
        <div key={c.id} className="card bg-base-200 border border-base-300 mb-3">
          <div className="card-body p-4">
            <p className="font-bold text-sm">{c.name}</p>
            <p className="text-sm text-base-content/60">{c.text}</p>
          </div>
        </div>
      ))}

      <label className="form-control mt-6">
        <div className="label">
          <span className="label-text text-xs mr-2">Votre commentaire</span>
        </div>
        <textarea
          className="textarea textarea-bordered  text-sm"
          placeholder="Commentez ici"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </label>
      <button onClick={handleComment} className="btn btn-primary btn-sm mt-5 ml-3">Publier</button>
    </div>
  )
}