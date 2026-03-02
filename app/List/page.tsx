'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Sidebar from '@/Components/Sidebar'
import ArticleCard from '@/Components/ArticleCard'
import { articles } from '@/app/Data/Articles'
import type { Articles } from '@/app/Data/Articles'

export default function Page() {
  const [active, setActive] = useState('Tous')

  const filtered = active === 'Tous'
    ? articles
    : articles.filter((a: Articles) => a.category === active)

  return (
    <main className="bg-base-100 flex-1">
      
<Link href="/" className="btn btn-ghost btn-sm mb-6">← Retour</Link>
      <div id="articles" className="max-w-6xl mx-auto px-6 py-12 flex gap-8 items-start">

        <Sidebar active={active} Change={setActive} />

        <div className="flex-1">
          <div className="mb-8">
            <h2 className="text-2xl font-black tracking-tight">
              {active === 'Tous' ? 'Tous les articles' : active}
            </h2>
            <p className="text-base-content/40 text-xs mt-1">
              {filtered.length} article{filtered.length > 1 ? 's' : ''}
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            {filtered.map((article: Articles) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}