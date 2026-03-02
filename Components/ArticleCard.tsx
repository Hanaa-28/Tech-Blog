
'use client'
import React from 'react'
import type { Articles } from '@/app/Data/Articles'

const categoryBadge: Record<string, string> = {
  'Intelligence Artificielle': 'badge-success',
  'Développement Web':        'badge-info',
  'Cybersécurité':            'badge-warning',
  'Gadgets & Innovations':    'badge-secondary',
}

export default function ArticleCard({ id, title, author, category, image, content }: Articles) {
  return (
    <div className="card w-80 bg-base-200 border border-base-300 hover:border-primary hover:-translate-y-2 hover:shadow-lg transition-all duration-300">

      <figure className="h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover brightness-75 hover:scale-105 transition-transform duration-500"
        />
      </figure>

      <div className="card-body p-5 gap-3">

        <span className={`badge badge-sm ${categoryBadge[category] ?? 'badge-neutral'}`}>
          {category}
        </span>

        <h2 className="card-title text-sm leading-snug">{title}</h2>

        <p className="text-base-content/40 text-xs leading-relaxed line-clamp-2">{content}</p>

        <div className="divider my-0" />

        <div className="card-actions justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="avatar placeholder">
              <div className="bg-primary/20 text-primary rounded-full w-7 text-xs font-bold">
                <span>{author.charAt(0)}</span>
              </div>
            </div>
            <span className="text-xs text-base-content/50">{author}</span>
          </div>
          <a href={`/Article?id=${id}`} className="btn btn-primary btn-xs">Lire →</a>
        </div>

      </div>
    </div>
  )
}