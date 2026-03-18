'use client'

import { useState } from 'react'
import { Philosopher, formatYear } from '@/data/philosophers'
import { Card, CardContent } from '@/components/ui/card'

interface PhilosopherCardProps {
  philosopher: Philosopher
}

export function PhilosopherCard({ philosopher }: PhilosopherCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const birthYear = formatYear(philosopher.birthYear)
  const deathYear = formatYear(philosopher.deathYear)

  return (
    <div
      className="perspective-1000 w-full max-w-[280px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          setIsFlipped(!isFlipped)
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver información de ${philosopher.name}`}
    >
      <div
        className={`relative h-[420px] w-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden">
          <Card className="h-full w-full overflow-hidden border-2 border-amber-900/30 bg-gradient-to-b from-amber-50 to-amber-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-0 h-full flex flex-col">
              {/* Image container */}
              <div className="relative h-[280px] w-full overflow-hidden bg-gradient-to-b from-stone-200 to-stone-300">
                <img
                  src={philosopher.imageUrl}
                  alt={`Retrato de ${philosopher.name}`}
                  className="h-full w-full object-cover object-top"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(philosopher.name)}&size=280&background=78350f&color=fff&font-size=0.33&bold=true`
                  }}
                />
                {/* Decorative frame */}
                <div className="absolute inset-0 border-4 border-amber-900/20 pointer-events-none" />
                <div className="absolute inset-2 border border-amber-700/30 pointer-events-none" />
              </div>
              
              {/* Name and dates */}
              <div className="flex-1 flex flex-col justify-center items-center p-4 bg-gradient-to-b from-amber-100 to-amber-50">
                <h3 className="text-lg font-bold text-amber-950 text-center font-serif tracking-wide">
                  {philosopher.name}
                </h3>
                <div className="mt-2 flex items-center gap-2 text-amber-800 text-sm">
                  <span className="font-serif italic">{birthYear}</span>
                  <span className="text-amber-600">—</span>
                  <span className="font-serif italic">{deathYear}</span>
                </div>
                <p className="mt-3 text-xs text-amber-700 opacity-70">
                  Click para más información
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <Card className="h-full w-full overflow-hidden border-2 border-amber-900/30 bg-gradient-to-b from-stone-100 to-amber-50 shadow-lg">
            <CardContent className="p-4 h-full flex flex-col">
              {/* Header */}
              <div className="text-center border-b-2 border-amber-800/30 pb-3 mb-3">
                <h3 className="text-base font-bold text-amber-950 font-serif tracking-wide">
                  {philosopher.name}
                </h3>
                <p className="text-xs text-amber-700 mt-1">
                  {birthYear} — {deathYear}
                </p>
              </div>

              {/* Concepts */}
              <div className="flex-1 flex flex-col">
                <div className="mb-3">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <span className="w-2 h-2 bg-amber-700 rounded-full" />
                    Conceptos Clave
                  </h4>
                  <ul className="space-y-1.5">
                    {philosopher.concepts.map((concept, index) => (
                      <li key={index} className="text-xs text-stone-700 flex items-start gap-2">
                        <span className="text-amber-600 mt-0.5">•</span>
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Books */}
                <div>
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <span className="w-2 h-2 bg-amber-700 rounded-full" />
                    Obras Principales
                  </h4>
                  <ul className="space-y-1">
                    {philosopher.books.map((book, index) => (
                      <li key={index} className="text-xs text-stone-600 italic flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">📚</span>
                        <span>{book}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center mt-3 pt-3 border-t border-amber-800/20">
                <p className="text-xs text-amber-600 opacity-70">
                  Click para volver
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
