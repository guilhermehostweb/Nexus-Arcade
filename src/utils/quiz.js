export const quizQuestions = [
  {
    id: 'mood',
    title: 'Qual é o clima de hoje?',
    options: [
      { id: 'calm', label: 'Quero desacelerar', tags: ['cozy', 'casual', 'família'], reason: 'ritmo tranquilo' },
      { id: 'adrenaline', label: 'Quero adrenalina', tags: ['Ação', 'Tiro', 'competitivo'], reason: 'adrenalina' },
      { id: 'story', label: 'Quero uma boa história', tags: ['RPG', 'história', 'narrativa'], reason: 'narrativa envolvente' },
      { id: 'scare', label: 'Quero me arrepiar', tags: ['Terror', 'atmosfera'], reason: 'clima tenso' },
    ],
  },
  {
    id: 'time',
    title: 'Quanto tempo você tem?',
    options: [
      { id: 'short', label: '20 a 30 minutos', tags: ['Roguelike', 'Puzzle', 'Esporte'], reason: 'partidas curtas' },
      { id: 'medium', label: 'Uma ou duas horas', tags: ['Plataforma', 'Metroidvania', 'Aventura'], reason: 'sessões de 1 a 2 horas' },
      { id: 'long', label: 'A tarde inteira', tags: ['RPG', 'mundo aberto', 'exploração'], reason: 'jornada longa' },
    ],
  },
  {
    id: 'style',
    title: 'O que você quer fazer?',
    options: [
      { id: 'fight', label: 'Enfrentar desafios', tags: ['Ação', 'Roguelike', 'desafio'], reason: 'desafio constante' },
      { id: 'build', label: 'Criar e organizar', tags: ['Simulação', 'Estratégia', 'sandbox'], reason: 'criação e planejamento' },
      { id: 'explore', label: 'Explorar lugares', tags: ['Aventura', 'exploração', 'mundo aberto'], reason: 'exploração' },
      { id: 'solve', label: 'Resolver enigmas', tags: ['Puzzle', 'quebra-cabeças', 'Estratégia'], reason: 'quebra-cabeças' },
    ],
  },
  {
    id: 'company',
    title: 'Com quem você joga?',
    options: [
      { id: 'solo', label: 'Sozinho(a)', tags: ['singleplayer', 'história', 'cozy'], reason: 'experiência solo' },
      { id: 'friends', label: 'Com amigos', tags: ['multiplayer', 'competitivo', 'online'], reason: 'jogar com amigos' },
      { id: 'family', label: 'Com a família', tags: ['família', 'casual', 'cozy'], reason: 'diversão para a família' },
    ],
  },
]

/** Soma pontos quando as tags da resposta aparecem nos gêneros/tags do jogo. */
export function recommendGames(list, answers) {
  const scored = list.map((game) => {
    const attributes = [...game.genres, ...game.tags]
    let score = game.rating / 10
    const reasons = new Set()

    Object.values(answers).forEach((optionId) => {
      for (const question of quizQuestions) {
        const option = question.options.find((item) => item.id === optionId)
        if (!option) continue

        if (option.tags.some((tag) => attributes.includes(tag))) {
          score += 2
          reasons.add(option.reason)
        }
      }
    })

    return { ...game, matchScore: Number(score.toFixed(2)), reasons: [...reasons].slice(0, 3) }
  })

  return scored
    .sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating)
    .slice(0, 3)
}
