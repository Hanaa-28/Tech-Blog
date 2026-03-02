'use client'
import React from 'react'
import { categories } from '@/app/Data/Categorie'


export default function Sidebar({ active, Change }) {
  return (
    <div className="hidden md:flex w-56 flex-shrink-0 flex-col gap-4">

      <div className="card bg-base-200 border border-base-300">
        <div className="card-body p-4 gap-2">
          <h3 className="text-xs text-base-content/40 uppercase tracking-widest font-bold">
            Catégories
          </h3>
          <ul className="menu p-0 gap-1 text-sm">
            {categories.map((cat) => (
              <li key={cat.name}>
                <button
                  onClick={() => Change(cat.name)}
                  className={`flex justify-between ${active === cat.name ? 'active' : ''}`}
                >
                  <span>{cat.name}</span>
                  <span className={`badge badge-xs ${cat.badge}`}>{cat.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  )
}