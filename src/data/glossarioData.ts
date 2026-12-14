
export type CategoriaGlossario =
  | 'Mecânicas'
  | 'Organizações'
  | 'Personagens e funções'
  | 'Conceitos'

export interface TermoGlossario {
  id: string
  nome: string
  categoria: CategoriaGlossario
  descricao: string
  spoiler: boolean
}

export const termosGlossario: TermoGlossario[] = [
  {
    id: 'death-game',
    nome: 'Death Game',
    categoria: 'Conceitos',
    descricao: 'Jogo mortal no qual os participantes precisam enfrentar desafios para tentar sobreviver.',
    spoiler: false
  },
  {
    id: 'main-game',
    nome: 'Main Game',
    categoria: 'Mecânicas',
    descricao: 'Etapa de votação em que os participantes discutem e decidem quem será considerado o culpado.',
    spoiler: false
  },
  {
    id: 'first-trial',
    nome: 'First Trial',
    categoria: 'Mecânicas',
    descricao: 'Desafio individual realizado pelos participantes antes de determinadas etapas do jogo.',
    spoiler: false
  },
  {
    id: 'floor-master',
    nome: 'Floor Master',
    categoria: 'Personagens e funções',
    descricao: 'Indivíduos responsáveis por supervisionar os andares e conduzir diferentes atividades do jogo.',
    spoiler: false
  },
  {
    id: 'asu-naro',
    nome: 'ASU-NARO',
    categoria: 'Organizações',
    descricao: 'Organização envolvida nos acontecimentos centrais de Your Turn To Die.',
    spoiler: false
  },
  {
    id: 'dummy',
    nome: 'Dummies',
    categoria: 'Personagens e funções',
    descricao: 'Participantes artificiais introduzidos em uma etapa posterior do jogo.',
    spoiler: true
  },
  {
  id: 'keymaster',
  nome: 'Keymaster',
  categoria: 'Mecânicas',
  descricao: 'Carta que identifica o participante protegido pelo mecanismo de votação. Se receber votos suficientes para ser condenado, os demais participantes podem sofrer as consequências previstas pelas regras do Main Game.',
  spoiler: true
},
{
  id: 'sage',
  nome: 'Sage',
  categoria: 'Mecânicas',
  descricao: 'Carta que identifica um participante com conhecimento sobre a identidade do Keymaster. Sua função está relacionada à descoberta e à discussão das identidades durante o Main Game.',
  spoiler: true
},
{
  id: 'sacrifice',
  nome: 'Sacrifice',
  categoria: 'Mecânicas',
  descricao: 'Carta que concede ao seu portador uma condição especial de vitória: caso consiga cumprir os requisitos de votação, poderá sobreviver ao Main Game mesmo diante das consequências destinadas aos demais participantes.',
  spoiler: true
},
{
  id: 'commoner',
  nome: 'Commoner',
  categoria: 'Mecânicas',
  descricao: 'Carta que representa um participante sem uma das funções especiais do Main Game. Não concede habilidades ou informações adicionais sobre as outras cartas.',
  spoiler: true
}
]

export const categoriasGlossario = [
  'Todas',
  'Mecânicas',
  'Organizações',
  'Personagens e funções',
  'Conceitos'
] as const
