'use client'
import React, { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { articles } from '@/app/Data/Articles'
import Comments from '@/Components/Comments'
import Link from 'next/link'
const fakeComments = [
  { id: 1, name: 'Alice', text: 'Super article, très instructif !' },
  { id: 2, name: 'Bob',   text: 'Merci pour cet éclaircissement.' },
]

export default function ArticlePage() {
  const searchParams = useSearchParams()
  const id = Number(searchParams.get('id'))
  const article = articles.find((a) => a.id === id)

  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(fakeComments)
  const [success, setSuccess] = useState(false)

  if (!article) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="alert alert-error max-w-sm">Article introuvable.</div>
        <Link href="/" className="btn btn-primary btn-sm">← Retour</Link>
      </main>
    )
  }

  const handleComment = () => {
    if (!comment.trim()) return
    setComments([...comments, { id: Date.now(), name: 'Vous', text: comment }])
    setComment('')
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <main className="flex-1">
      <div className="max-w-3xl mx-auto px-6 py-12">

        <Link href="/" className="btn btn-ghost btn-sm mb-6">← Retour</Link>

        {/* Image de couverture */}
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-64 object-cover rounded-2xl brightness-75 mb-8"
        />

        {/* Titre */}
        <h1 className="text-4xl font-black mb-4">{article.title}</h1>

        {/* Auteur */}
        <p className="text-base-content/50 text-sm mb-8">Par <span className="text-primary font-semibold">{article.author}</span></p>

        <div className="divider" />

        {/* Contenu */}
        <p className="text-base-content/70 leading-relaxed">{article.content}</p>

        <div className="divider mt-12" />

       <Comments/>

      </div>
    </main>
  )
}