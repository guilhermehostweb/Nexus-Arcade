import { Link } from 'react-router-dom'

const TEAM = [
  {
    name: 'Guilherme Amorim',
    initials: 'GA',
    role: 'Front-end e design',
    bio: 'Cuida da identidade visual, dos componentes e da responsividade — do hero ao último card.',
    favorite: 'The Witcher 3: Wild Hunt',
  },
  {
    name: 'Guilherme Rodrigues',
    initials: 'GR',
    role: 'Lógica e dados mock',
    bio: 'Responsável pelos filtros, pelo comparador, pela base mock e pela persistência no navegador.',
    favorite: 'Hollow Knight',
  },
]

const PROJECT_FACTS = [
  { label: 'Curso', value: 'Técnico em Informática para Internet' },
  { label: 'Disciplina', value: 'Infraestrutura' },
  { label: 'Professor', value: 'Ederson Rafael' },
  { label: 'Entrega', value: 'Novembro de 2026' },
]

const STATS = [
  { value: '24', label: 'jogos no catálogo' },
  { value: '72', label: 'reviews publicadas' },
  { value: '180 h', label: 'de desenvolvimento' },
  { value: '42', label: 'cafés consumidos' },
]

const STACK = [
  {
    icon: 'react',
    name: 'React',
    category: 'Interface',
    reason: 'Componentização e estado simples para todas as telas do catálogo.',
  },
  {
    icon: 'vite',
    name: 'Vite',
    category: 'Build',
    reason: 'Dev server instantâneo e build otimizada sem configuração extra.',
  },
  {
    icon: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Estilo',
    reason: 'Utilitários com o tema em variáveis CSS, sem duplicar estilos.',
  },
  {
    icon: 'router',
    name: 'React Router',
    category: 'Rotas',
    reason: 'Navegação entre catálogo, detalhe, quiz, comparador e desejos.',
  },
  {
    icon: 'javascript',
    name: 'JavaScript ES6+',
    category: 'Dados',
    reason: 'Módulos, arrays e funções puras para filtrar, ordenar e recomendar.',
  },
  {
    icon: 'storage',
    name: 'localStorage',
    category: 'Dados',
    reason: 'Guarda favoritos, comparador e tema sem precisar de backend.',
  },
  {
    icon: 'git',
    name: 'Git / GitHub',
    category: 'Versionamento',
    reason: 'Histórico de commits, branches por feature e revisão em dupla.',
  },
]

const FAVORITE_GAMES = [
  {
    title: 'The Witcher 3: Wild Hunt',
    genre: 'RPG de mundo aberto',
    year: 2015,
    rating: 9.6,
    hours: 140,
    owner: 'Guilherme Amorim',
    from: 'cyan',
    to: 'magenta',
  },
  {
    title: 'Hollow Knight',
    genre: 'Metroidvania',
    year: 2017,
    rating: 9.4,
    hours: 62,
    owner: 'Guilherme Rodrigues',
    from: 'lime',
    to: 'cyan',
  },
  {
    title: 'Celeste',
    genre: 'Plataforma',
    year: 2018,
    rating: 9.2,
    hours: 48,
    owner: 'Guilherme Rodrigues',
    from: 'magenta',
    to: 'cyan',
  },
  {
    title: 'Elden Ring',
    genre: 'RPG de ação',
    year: 2022,
    rating: 9.7,
    hours: 118,
    owner: 'Guilherme Amorim',
    from: 'lime',
    to: 'magenta',
  },
  {
    title: 'Hades',
    genre: 'Roguelike',
    year: 2020,
    rating: 9.3,
    hours: 76,
    owner: 'Guilherme Amorim',
    from: 'magenta',
    to: 'lime',
  },
  {
    title: 'Stardew Valley',
    genre: 'Simulação',
    year: 2016,
    rating: 9.1,
    hours: 95,
    owner: 'Guilherme Rodrigues',
    from: 'cyan',
    to: 'lime',
  },
]

const TIMELINE = [
  {
    date: '03 de novembro de 2026',
    title: 'Planejamento',
    description: 'Escopo do catálogo, referências visuais e divisão das tarefas entre a dupla.',
  },
  {
    date: '08 de novembro de 2026',
    title: 'Protótipo',
    description: 'Wireframes do hero, dos cards e da navegação, além da paleta neon aprovada.',
  },
  {
    date: '15 de novembro de 2026',
    title: 'Implementação',
    description: 'Rotas, mock com 24 jogos, filtros, comparador, lista de desejos e quiz.',
  },
  {
    date: '24 de novembro de 2026',
    title: 'Testes',
    description: 'Revisão de responsividade, acessibilidade, tema claro/escuro e build de produção.',
  },
]

const ICONS = {
  react: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
    </>
  ),
  vite: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  tailwind: (
    <>
      <path d="M3 9.2c1.6-3.4 4.4-4.9 7.2-4.1 2 .6 3.2 2 3.2 3.7" />
      <path d="M7.4 15.2c1.6-3.4 4.4-4.9 7.2-4.1 2 .6 3.2 2 3.2 3.7" />
    </>
  ),
  router: (
    <>
      <circle cx="6" cy="6" r="2.3" />
      <circle cx="18" cy="18" r="2.3" />
      <path d="M6 8.3V13a3 3 0 0 0 3 3h6.4" />
    </>
  ),
  javascript: (
    <>
      <path d="M8.5 4H5.5v16h3" />
      <path d="M15.5 4h3v16h-3" />
      <path d="M9.5 15.4c.3.9 1 1.4 1.9 1.3 1-.1 1.5-.7 1.5-1.8v-5" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" />
      <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
      <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </>
  ),
  git: (
    <>
      <circle cx="7" cy="6" r="2.3" />
      <circle cx="7" cy="18" r="2.3" />
      <circle cx="17" cy="12" r="2.3" />
      <path d="M7 8.3v7.4" />
      <path d="M7 12h4.2a3 3 0 0 0 3-3v-.5" />
    </>
  ),
}

// Capa gerada em CSS: gradiente escurecido das variáveis do tema mantém o texto branco legível.
function coverStyle(from, to) {
  return {
    backgroundImage: `linear-gradient(to top, rgba(5, 7, 13, 0.78), rgba(5, 7, 13, 0.16) 46%, rgba(5, 7, 13, 0) 72%), linear-gradient(135deg, color-mix(in srgb, var(--${from}) 58%, #05070d), color-mix(in srgb, var(--${to}) 54%, #05070d))`,
  }
}

function SectionHead({ kicker, title, description }) {
  return (
    <div className="mb-6">
      <p className="section-kicker mb-2">{kicker}</p>
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {description && (
        <p className="text-muted mt-2 max-w-2xl text-sm leading-relaxed">{description}</p>
      )}
    </div>
  )
}

export default function About() {
  return (
    <div className="app-shell space-y-14 sm:space-y-16">
      {/* Hero */}
      <section className="panel card-cut scanline relative overflow-hidden p-6 sm:p-9">
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="section-kicker mb-3">// sobre</p>
            <h1 className="text-4xl font-extrabold leading-[0.95] sm:text-5xl lg:text-6xl">
              Sobre o <span className="text-neon">NEXUS</span>{" "}
              <span className="text-acid">ARCADE</span>
            </h1>
            <p className="text-muted mt-5 max-w-xl text-base leading-relaxed">
              Um catálogo de games com reviews, criado como projeto acadêmico do curso Técnico em
              Informática para Internet, em novembro de 2026. Sem loja e sem login: só a curadoria
              da dupla para achar o próximo jogo.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/catalogo" className="btn btn-primary">
                Explorar o catálogo <span aria-hidden="true">→</span>
              </Link>
              <div className="flex flex-wrap gap-2">
                <span className="chip">Projeto acadêmico</span>
                <span className="chip">100% front-end</span>
                <span className="chip">Nov 2026</span>
              </div>
            </div>
          </div>

          <dl className="panel-soft grid gap-4 rounded-sm p-5 sm:grid-cols-2">
            {PROJECT_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-muted text-[10px] font-bold uppercase tracking-[0.18em]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Quem somos */}
      <section>
        <SectionHead
          kicker="// quem somos"
          title="Quem somos"
          description="Dois Guilhermes, um catálogo: design de um lado, lógica do outro."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {TEAM.map((person) => (
            <article key={person.name} className="panel card-cut flex flex-col gap-5 p-6">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-display text-xl font-extrabold text-white"
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, color-mix(in srgb, var(--cyan) 50%, #05070d), color-mix(in srgb, var(--magenta) 50%, #05070d))',
                  }}
                  aria-hidden="true"
                >
                  {person.initials}
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-tight">{person.name}</h3>
                  <p className="text-neon mt-1 text-[11px] font-bold uppercase tracking-[0.2em]">
                    {person.role}
                  </p>
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed">{person.bio}</p>
              <div className="mt-auto border-t border-soft pt-4">
                <p className="text-muted text-[10px] font-bold uppercase tracking-[0.18em]">
                  Jogo favorito
                </p>
                <p className="mt-1 text-sm font-semibold">{person.favorite}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sobre o projeto */}
      <section>
        <SectionHead kicker="// o projeto" title="Sobre o projeto" />
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel-soft rounded-sm p-6">
            <p className="text-muted text-sm leading-relaxed">
              O NEXUS ARCADE nasceu como entrega da disciplina Infraestrutura, do curso Técnico em
              Informática para Internet, sob orientação do professor Ederson Rafael. A ideia era
              montar um catálogo de games com reviews de verdade: busca, filtros, fichas técnicas,
              comparador e uma lista de desejos que sobrevive ao recarregar da página.
            </p>
            <p className="text-muted mt-3 text-sm leading-relaxed">
              Tudo é front-end: os 24 jogos vivem em um arquivo mock e as escolhas do usuário ficam
              no localStorage. O resultado foi publicado em novembro de 2026 como exercício completo
              de interface, estado e acessibilidade.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip">Infraestrutura</span>
              <span className="chip">Professor Ederson Rafael</span>
              <span className="chip">Novembro de 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="panel-soft flex flex-col justify-center rounded-sm p-5">
                <p className="text-acid font-display text-4xl font-extrabold leading-none">
                  {stat.value}
                </p>
                <p className="text-muted mt-2 text-[11px] font-bold uppercase tracking-[0.16em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section>
        <SectionHead
          kicker="// stack"
          title="Stack utilizada"
          description="Sete ferramentas, nenhuma dependência de backend."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((item) => (
            <li key={item.name} className="panel-soft flex flex-col gap-3 rounded-sm p-5">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-sm"
                style={{
                  color: 'var(--cyan)',
                  border: '1px solid color-mix(in srgb, var(--cyan) 30%, var(--line))',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  {ICONS[item.icon]}
                </svg>
              </span>
              <h3 className="text-lg font-bold leading-tight">{item.name}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.reason}</p>
              <span className="chip mt-auto self-start">{item.category}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Jogos favoritos */}
      <section>
        <SectionHead
          kicker="// favoritos da dupla"
          title="Jogos favoritos da dupla"
          description="Os títulos que mais apareceram nas conversas (e nas horas vagas) durante o projeto."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FAVORITE_GAMES.map((game) => (
            <li key={game.title} className="panel card-cut overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden" style={coverStyle(game.from, game.to)}>
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 14px)',
                  }}
                  aria-hidden="true"
                />
                <span
                  className="absolute right-4 top-4 font-display text-4xl font-extrabold leading-none text-white/25"
                  aria-hidden="true"
                >
                  {game.year}
                </span>
                <p className="absolute inset-x-5 bottom-4 font-display text-2xl font-extrabold leading-none text-white">
                  {game.title}
                </p>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip">{game.genre}</span>
                  <span className="text-muted text-xs font-semibold">{game.year}</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-muted text-[10px] font-bold uppercase tracking-[0.18em]">Nota</p>
                    <p className="text-acid font-display text-2xl font-extrabold leading-none">
                      {game.rating.toFixed(1).replace('.', ',')}
                      <span className="text-muted ml-1 font-sans text-xs font-bold">/10</span>
                    </p>
                  </div>
                  <p className="text-muted text-right text-xs font-semibold">
                    {game.hours} h jogadas
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.12em]">
                      {game.owner}
                    </span>
                  </p>
                </div>
                <div className="mt-3 h-1 w-full rounded-full bg-[var(--line)]" aria-hidden="true">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${game.rating * 10}%`, background: 'var(--lime)' }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Linha do tempo */}
      <section>
        <SectionHead
          kicker="// linha do tempo"
          title="Como o projeto andou"
          description="Quatro etapas, todas em novembro de 2026."
        />
        <ol className="relative ml-1 border-l border-soft pl-6">
          {TIMELINE.map((step) => (
            <li key={step.title} className="relative pb-8 last:pb-0">
              <span
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full"
                style={{ background: 'var(--lime)', boxShadow: '0 0 0 3px var(--bg)' }}
                aria-hidden="true"
              />
              <p className="text-neon text-[11px] font-bold uppercase tracking-[0.2em]">{step.date}</p>
              <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
              <p className="text-muted mt-1 max-w-2xl text-sm leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Rodapé da página */}
      <footer className="border-t border-soft pt-8 text-center">
        <p className="font-display text-base font-bold uppercase tracking-wide sm:text-lg">
          Feito por Guilherme Amorim e Guilherme Rodrigues
        </p>
        <p className="text-muted mt-2 text-sm">
          Técnico em Informática para Internet · Novembro de 2026
        </p>
        <Link to="/" className="btn btn-ghost mt-5">
          <span aria-hidden="true">←</span> Voltar para a home
        </Link>
      </footer>
    </div>
  )
}
