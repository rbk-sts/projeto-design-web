
export type CategoriaGaleria = 'Sprites' | 'Cenários'

export interface ImagemGaleria {
  id: string
  titulo: string
  categoria: CategoriaGaleria
  personagem: string
  src: string
  spoiler: boolean
}

const sprites = import.meta.glob(
  '../assets/images/personagens/sprites/**/*.{png,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const cenarios = import.meta.glob(
  '../assets/images/backgrounds/**/*.png',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

function ehSpoiler(arquivo: string): boolean {
  return /s\.(png|webp)$/i.test(arquivo)
}

function nomeBonito(arquivo: string, spoiler = false): string {
  return arquivo
    .replace(/\.[^/.]+$/, '')
    .replace(spoiler ? /s$/ : /$^/, '')
}

function criarSprites(): ImagemGaleria[] {
  return Object.entries(sprites).map(([caminho, arquivo]) => {
    const partes = caminho.split('/')
    const nomeArquivo = partes.pop() || ''
    const personagem = partes.pop() || 'outro'
    const spoiler = ehSpoiler(nomeArquivo)

    return {
      id: caminho,
      titulo: nomeBonito(nomeArquivo, spoiler),
      categoria: 'Sprites',
      personagem,
      src: arquivo as string,
      spoiler
    }
  })
}

function criarCenarios(): ImagemGaleria[] {
  return Object.entries(cenarios).map(([caminho, arquivo]) => {
    const partes = caminho.split('/')
    const nomeArquivo = partes.pop() || ''
    const capitulo = partes.pop() || ''

    return {
      id: caminho,
      titulo: nomeBonito(nomeArquivo),
      categoria: 'Cenários',
      personagem: capitulo.toUpperCase(),
      src: arquivo as string,
      spoiler: false
    }
  })
}

export const imagensGaleria: ImagemGaleria[] = [
  ...criarSprites(),
  ...criarCenarios()
]

export const categoriasGaleria = [
  'Todas',
  'Sprites',
  'Cenários'
]
