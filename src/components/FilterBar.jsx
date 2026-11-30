export default function FilterBar({ filters, update, reset, genres, platforms }) {
  return (
    <section className="panel p-4 sm:p-5" aria-label="Filtros do catálogo">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div className="sm:col-span-2 xl:col-span-2">
          <label className="field-label" htmlFor="filter-query">Buscar</label>
          <div className="relative">
            <svg viewBox="0 0 24 24" className="text-muted absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="filter-query"
              className="input pl-9"
              type="search"
              placeholder="Título, estúdio, tag..."
              value={filters.query}
              onChange={(event) => update('query', event.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-genre">Gênero</label>
          <select id="filter-genre" className="input" value={filters.genre} onChange={(event) => update('genre', event.target.value)}>
            <option value="Todos">Todos</option>
            {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-platform">Plataforma</label>
          <select id="filter-platform" className="input" value={filters.platform} onChange={(event) => update('platform', event.target.value)}>
            <option value="Todas">Todas</option>
            {platforms.map((platform) => <option key={platform} value={platform}>{platform}</option>)}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-price">Preço</label>
          <select id="filter-price" className="input" value={filters.price} onChange={(event) => update('price', event.target.value)}>
            <option value="todos">Qualquer preço</option>
            <option value="gratis">Grátis</option>
            <option value="ate50">Até R$ 50</option>
            <option value="50a100">R$ 50 a R$ 100</option>
            <option value="acima100">Acima de R$ 100</option>
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-rating">Nota mínima</label>
          <select id="filter-rating" className="input" value={filters.minRating} onChange={(event) => update('minRating', event.target.value)}>
            <option value="0">Todas</option>
            <option value="6">6+</option>
            <option value="7">7+</option>
            <option value="8">8+</option>
            <option value="9">9+</option>
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-sort">Ordenar por</label>
          <select id="filter-sort" className="input" value={filters.sort} onChange={(event) => update('sort', event.target.value)}>
            <option value="rating">Nota</option>
            <option value="price">Menor preço</option>
            <option value="year">Mais recente</option>
            <option value="name">Nome (A–Z)</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end border-t border-soft pt-3">
        <button type="button" onClick={reset} className="text-muted text-xs font-semibold uppercase tracking-widest transition-colors hover:text-[var(--magenta)]">
          Limpar filtros
        </button>
      </div>
    </section>
  )
}
