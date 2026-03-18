'use client'

import { useState, useMemo } from 'react'
import { philosophers, eras, Philosopher, searchPhilosophers } from '@/data/philosophers'
import { PhilosopherCard } from '@/components/PhilosopherCard'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEra, setSelectedEra] = useState<string | null>(null)

  const filteredPhilosophers = useMemo(() => {
    let result = philosophers

    // Filter by search query
    if (searchQuery.trim()) {
      result = searchPhilosophers(searchQuery)
    }

    // Filter by era
    if (selectedEra) {
      result = result.filter(p => p.era === selectedEra)
    }

    return result
  }, [searchQuery, selectedEra])

  // Group philosophers by era for display
  const groupedPhilosophers = useMemo(() => {
    if (selectedEra || searchQuery.trim()) {
      // When filtering, don't group
      return null
    }
    
    const groups: { [key: string]: Philosopher[] } = {}
    philosophers.forEach(p => {
      if (!groups[p.era]) {
        groups[p.era] = []
      }
      groups[p.era].push(p)
    })
    return groups
  }, [selectedEra, searchQuery])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedEra(null)
  }

  const totalCount = filteredPhilosophers.length
  const philosopherText = totalCount === 1 ? 'filósofo/a' : 'filósofos/as'

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-stone-100 via-amber-50 to-stone-100">
      {/* Header compacto */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 shadow-md border-b-2 border-amber-950">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-serif font-bold text-amber-50 tracking-wide">
            📜 Galería de Filósofos y Filósofas
          </h1>
          <p className="text-amber-200 text-xs md:text-sm font-serif italic hidden sm:block">
            Explora el pensamiento humano
          </p>
        </div>
      </header>

      {/* Buscador compacto y siempre visible */}
      <div className="sticky top-[48px] z-40 bg-amber-100 border-b border-amber-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 flex-wrap">
          {/* Barra de búsqueda */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Input
              type="text"
              placeholder="Buscar filósofo/a..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 text-sm bg-white border-amber-700 focus:border-amber-900 text-stone-800 placeholder:text-stone-400 font-serif"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-amber-700 hover:text-amber-900"
              >
                ✕
              </Button>
            )}
          </div>

          {/* Filtros compactos */}
          <div className="flex flex-wrap gap-1 items-center">
            <Button
              variant={selectedEra === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedEra(null)}
              className={`h-7 px-2 text-xs font-serif ${
                selectedEra === null
                  ? 'bg-amber-800 text-amber-50 hover:bg-amber-900'
                  : 'border-amber-700 text-amber-800 hover:bg-amber-100'
              }`}
            >
              Todos
            </Button>
            {eras.map((era) => (
              <Button
                key={era.id}
                variant={selectedEra === era.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedEra(era.id)}
                className={`h-7 px-2 text-xs font-serif ${
                  selectedEra === era.id
                    ? 'bg-amber-800 text-amber-50 hover:bg-amber-900'
                    : 'border-amber-700 text-amber-800 hover:bg-amber-100'
                }`}
              >
                {era.name}
              </Button>
            ))}
          </div>

          {/* Contador */}
          <span className="text-xs text-amber-700 font-serif min-w-[100px] text-right">
            {totalCount} {philosopherText}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {filteredPhilosophers.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-serif text-amber-900 mb-2">
              No se encontraron filósofos/as
            </h2>
            <p className="text-amber-700 mb-4 font-serif">
              Intenta con otra búsqueda o categoría
            </p>
            <Button
              onClick={clearFilters}
              className="bg-amber-800 text-amber-50 hover:bg-amber-900 font-serif"
            >
              Limpiar filtros
            </Button>
          </div>
        ) : groupedPhilosophers ? (
          /* Grouped view */
          <div className="space-y-10">
            {eras.map((era) => {
              const eraPhilosophers = groupedPhilosophers[era.id]
              if (!eraPhilosophers || eraPhilosophers.length === 0) return null

              return (
                <section key={era.id} className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`h-1 flex-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent rounded`} />
                    <h2 className={`text-lg md:text-xl font-serif font-bold text-amber-900 text-center px-4`}>
                      {era.name}
                    </h2>
                    <div className={`h-1 flex-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent rounded`} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center">
                    {eraPhilosophers.map((philosopher) => (
                      <PhilosopherCard key={philosopher.id} philosopher={philosopher} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        ) : (
          /* Filtered view */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center">
            {filteredPhilosophers.map((philosopher) => (
              <PhilosopherCard key={philosopher.id} philosopher={philosopher} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 border-t-4 border-amber-950">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-amber-200 font-serif text-sm">
            📚 Galería de Filósofos y Filósofas — Un viaje por el pensamiento humano
          </p>
          <p className="text-amber-300/60 font-serif text-xs mt-2">
            Click en cada carta para descubrir conceptos y obras
          </p>
          <div className="mt-4 pt-3 border-t border-amber-700/30">
            <p className="text-amber-100 font-serif text-sm">
              Diseñado por <span className="font-semibold">Javier Ruiz Gutiérrez</span>
            </p>
            <p className="text-amber-300 font-serif text-xs mt-1">
              @javiruiz.filosofia
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
