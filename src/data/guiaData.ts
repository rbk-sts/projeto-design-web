
export type RotaYabusame = 'reko' | 'alice'
export type RotaKannaShin = 'kanna' | 'shin'

export type EstadoRotaYabusame = RotaYabusame | null
export type EstadoRotaKannaShin = RotaKannaShin | null

export type TipoMarcador =
  | 'opcional'
  | 'aviso'
  | 'spoiler'
  | 'importante'

export interface TopicoGuia {
  id: string
  texto: string
  tipo?: TipoMarcador
  detalhe?: string
}

export interface CondicaoRota {
  rotaYabusame?: RotaYabusame
  rotaKannaShin?: RotaKannaShin
}

export interface SecaoGuia {
  tipo: 'secao'
  titulo: string
  descricao?: string
  topicos: TopicoGuia[]
  condicao?: CondicaoRota
}

export interface OpcaoDecisao {
  valor: RotaYabusame | RotaKannaShin
  texto: string
  descricao: string
}

export interface DecisaoGuia {
  tipo: 'decisao'
  titulo: string
  pergunta: string
  explicacao?: string
  rota: 'yabusame' | 'kanna-shin'
  opcoes: OpcaoDecisao[]
}

export type BlocoGuia = SecaoGuia | DecisaoGuia

export interface CapituloGuia {
  id: string
  titulo: string
  descricao: string
  blocos: BlocoGuia[]
}

let contadorTopicos = 0

function secao(
  titulo: string,
  textos: (string | [string, TipoMarcador, string?])[],
  condicao?: CondicaoRota
): SecaoGuia {
  return {
    tipo: 'secao',
    titulo,
    condicao,
    topicos: textos.map(item => {
      const [texto, tipo, detalhe] = Array.isArray(item)
        ? item
        : [item, undefined, undefined]

      return {
        id: `guia-${++contadorTopicos}`,
        texto,
        tipo,
        detalhe
      }
    })
  }
}

function decisao(
  titulo: string,
  pergunta: string,
  rota: DecisaoGuia['rota'],
  opcoes: OpcaoDecisao[],
  explicacao?: string
): DecisaoGuia {
  return {
    tipo: 'decisao',
    titulo,
    pergunta,
    rota,
    opcoes,
    explicacao
  }
}

export const capitulosGuia: CapituloGuia[] = [
  {
    id: 'capitulo-1-1',
    titulo: 'Capitulo 1 - Parte 1',
    descricao: 'O inicio do jogo e o primeiro teste.',
    blocos: [
      secao('Abertura', [
        'Investigue o lago, a janela e o portao.',
        'Siga o caminho ate a casa e examine os objetos encontrados.',
        'Entre na casa, acenda a luz e pegue a Room Key.',
        'Suba ao segundo andar e use a chave no quarto.'
      ]),
      secao('Primeiro teste', [
        'Examine a fechadura e a chave.',
        'Use a lixa para ajustar a chave conforme a pista visual.',
        ['Use a chave ajustada na fechadura.', 'importante']
      ]),
      secao('Apresentacoes', [
        'Explore os grupos de participantes e converse com todos.',
        'Use Extract quando houver assuntos disponiveis.',
        ['Acalme Kanna gentilmente.', 'importante'],
        'Converse novamente com Kanna depois de falar com os demais.'
      ]),
      secao('Exploracao', [
        'Na Cafeteria, pegue o isqueiro e o dardo.',
        'Examine os bichos de pelucia na sala dos fundos.',
        'Procure o charuto na area de fumantes.',
        'Explore a Blue Room e converse com Keiji.',
        'Continue investigando os objetos e os assuntos dos participantes.'
      ]),
      secao('Discussao e desafio', [
        'Use VS para comparar as declaracoes de Keiji e Q-taro.',
        'Procure contradicoes entre as falas e as pistas.',
        ['Salve antes do desafio da roleta.', 'aviso'],
        'Siga as regras ficticias apresentadas pelo proprio jogo.'
      ]),
      secao('Exploracao final', [
        'Procure o Cigar Cutter na passagem do Bar.',
        'Entregue os itens solicitados a Mishima.',
        'Use a nota na maquina indicada.',
        'Combine os itens necessarios para acertar o alvo.',
        ['Reuna as partes da boneca e monte-a na sala dos fundos.', 'importante']
      ])
    ]
  },

  {
    id: 'capitulo-1-2',
    titulo: 'Capitulo 1 - Parte 2',
    descricao: 'Os ultimos puzzles e o primeiro Main Game.',
    blocos: [
      secao('Exploracao inicial', [
        'Converse com Nao, Kai, Sou, Reko, Kanna e Joe.',
        'Pegue as roupas na Blue Room e entregue-as a Reko.',
        'Siga para a Red Room.'
      ]),
      secao('Red Room', [
        'Acenda a vela e procure os itens espalhados pela sala.',
        'Use as agulhas no relogio e ajuste-o para 5:15.',
        'Combine as ferramentas encontradas para abrir os compartimentos.',
        ['Use a chave Allen e conclua o puzzle.', 'importante']
      ]),
      secao('Jogo da gaiola', [
        'Entre na sala Ro e examine o computador.',
        'Siga os sinais visuais do minigame.',
        ['Salve antes de comecar: erros demais causam game over.', 'aviso'],
        'Depois, examine Sou e os objetos na sala escondida.'
      ]),
      secao('Interrogatorio e Mirror Room', [
        'Alterne entre Threat, Inquire e Pacify para liberar assuntos.',
        'Na Mirror Room, investigue os dois lados e procure elementos diferentes.',
        'Use os objetos encontrados para equilibrar a balanca e resolver o espelho.',
        ['Conclua o puzzle examinando o espelho correto.', 'importante']
      ]),
      secao('Cozinha e salas trancadas', [
        'Pegue a Kitchen Key e entre na cozinha.',
        'Examine a Long Narrow Box.',
        ['Porta preta: 380. Porta branca: 612.', 'importante'],
        'Investigue as salas e siga para o Main Game Grounds.'
      ]),
      secao('Main Game', [
        'Use Talk, VS e Item para comparar declaracoes e apresentar evidencias.',
        'Observe as contradicoes durante as discussões.',
        'Na rodada final, apresente o Rulebook 2 a Kai.',
        ['Erros reduzem o Clout. Se chegar a zero, ocorre game over.', 'aviso']
      ])
    ]
  },

  {
    id: 'capitulo-2-1',
    titulo: 'Capitulo 2 - Parte 1',
    descricao: 'Exploracao, atracoes e a primeira decisao de rota.',
    blocos: [
      secao('Introducao', [
        'Explore o Lobby, a Monitor Room e o Prize Exchange.',
        'Examine o monitor quebrado e os objetos encontrados.',
        'Escolha atracoes e parceiros para conseguir Clear Chips.'
      ]),
      secao('Dias 1 e 2', [
        'Converse com os participantes e explore as salas indicadas.',
        'Complete atracoes para conseguir Clear Chips.',
        'Negocie Me-Tokens quando desejar, mas confira as propostas antes de aceitar.',
        ['Algumas escolhas aumentam o Hallucination Level.', 'aviso'],
        ['Safalin pode ajudar a reduzir esse nivel, mas a terceira utilizacao da maquina causa um final ruim.', 'aviso']
      ]),
      secao('Dia 3', [
        'Continue completando atracoes ou usando Clear Chips.',
        'Converse com Ranger e os demais participantes.',
        'Ao conseguir 10 Clear Chips, o subgame termina.',
        'Se ainda faltar algum chip, sera necessario completar a parte noturna.'
      ]),
      secao('Means of Rescue', [
        'Investigue as declaracoes de Nao e Reko.',
        'Use VS para comparar as informacoes.',
        'Apresente o Web of Happiness quando solicitado.',
        'Na War of Words, encontre contradicoes nas falas.'
      ]),
      decisao(
        'Decisao: Reko ou Alice',
        'O que fazer quando a oportunidade de empurrar a falsa Reko aparecer?',
        'yabusame',
        [
          {
            valor: 'reko',
            texto: 'Empurrar Reko',
            descricao: 'Segue pela rota Reko.'
          },
          {
            valor: 'alice',
            texto: 'Nao empurrar Reko',
            descricao: 'Cancelar ou deixar o tempo acabar segue pela rota Alice.'
          }
        ],
        'Essa decisao define qual caminho Yabusame sera seguido.'
      )
    ]
  },

  {
    id: 'capitulo-2-2',
    titulo: 'Capitulo 2 - Parte 2',
    descricao: 'Novas salas, investigacao e o segundo Main Game.',
    blocos: [
      secao('Inicio e exploracao', [
        'Investigue o quadro, o triturador e o laptop.',
        'Use as habilidades de Keiji e Gin para encontrar pistas.',
        'Entre na Pink Room usando o codigo 9.',
        'Examine os arquivos do computador e as gravacoes de seguranca.'
      ]),
      secao('Arquivos e minigames', [
        'Leia To Miss Sara para descobrir a senha da pasta Sara.',
        ['Leia os outros arquivos antes de Background Check File.', 'importante'],
        'Explore o Medical Office, Doll Storage e o quarto de Nao.',
        ['Salve antes dos minigames.', 'aviso']
      ]),
      secao('Main Game', [
        'Use as habilidades dos participantes para investigar as declaracoes.',
        'Apresente a gravacao de seguranca e as evidencias encontradas.',
        'Na War of Words, procure contradicoes nas falas de Sou.',
        'Use Talk, VS e Item na discussao final.',
        'Apresente os Four Papers quando solicitado.'
      ]),
      decisao(
        'Decisao: Kanna ou Shin',
        'Em quem votar no final do Main Game?',
        'kanna-shin',
        [
          {
            valor: 'kanna',
            texto: 'Votar em Kanna',
            descricao: 'Segue pela rota Kanna.'
          },
          {
            valor: 'shin',
            texto: 'Votar em Sou',
            descricao: 'Segue pela rota Shin.'
          }
        ],
        'Votar em Nao leva ao Ending 1, fora das duas rotas principais.'
      )
    ]
  },

  {
    id: 'capitulo-3-1a',
    titulo: 'Capitulo 3 - Parte 1A',
    descricao: 'Os Dummies, as novas salas e os primeiros desafios.',
    blocos: [
      secao('Introducao', [
        'Examine o monumento e os caixoes.',
        'Converse com todos os Dummies.',
        'Escolha um nome para Midori, se desejar.'
      ]),
      secao('Primeiras batalhas', [
        'Use as habilidades dos participantes para investigar os adversarios.',
        'Observe os limites de turnos e as condicoes de cada desafio.',
        ['Salve antes das batalhas: falhas podem alterar resultados.', 'aviso']
      ]),
      secao('Exploracao dos andares', [
        'Pegue o Floor Map e explore o Boxing Ring.',
        'Investigue a Gallery, Locker Room e Classroom.',
        'Procure pistas nas salas do quarto e quinto andar.',
        'Use as habilidades dos personagens para resolver os desafios.'
      ]),
      secao('Livros e Cemetery', [
        'Encontre os livros coloridos no Office, Classroom e Discussion Room.',
        'Leve os livros para a Library.',
        'Converse com Kurumada, Q-taro e Midori.',
        'Na batalha seguinte, use as habilidades dos personagens para interromper Midori.'
      ])
    ]
  },

  {
    id: 'capitulo-3-1b',
    titulo: 'Capitulo 3 - Parte 1B',
    descricao: 'Os ultimos puzzles, as rotas e o Banquet.',
    blocos: [
      secao('Investigacao inicial', [
        'Converse com Midori, Ranmaru e Keiji.',
        'Examine o collar e os monitores da sala de controle.',
        'Investigue o Cemetery e a Classroom.',
        'Converse com a AI sobre os assuntos disponiveis.'
      ]),
      secao('Desafios de Maple', [
        'Use Ranmaru para distrair Maple e conseguir o ID Card.',
        'Na segunda parte, aumente o medidor de amizade ate pelo menos 60%.',
        ['Escolha a reconciliacao quando o medidor estiver alto o suficiente.', 'importante'],
        ['Os resultados podem afetar acontecimentos posteriores.', 'aviso']
      ]),
      secao('Locker Room', [
        'Use o Coffin Control System na sala de controle.',
        'Pegue a Lantern no Locker Room.',
        'Use a luz para revelar os simbolos dos armarios.',
        'Associe os objetos aos locais indicados nos andares 4 e 5.',
        ['Erros aumentam a gravidade e podem encerrar o puzzle.', 'aviso']
      ]),
      secao('Exploracao e memorias', [
        'Investigue o cofre, as gavetas e o carregador.',
        'Ajude Kurumada a utilizar o carregador.',
        'Use a Lantern para encontrar memorias dos personagens.',
        'Converse com Ranmaru depois de conseguir as partes necessarias.',
        ['As memorias opcionais contem puzzles de encontrar diferencas.', 'opcional']
      ]),
      secao('Circuito', [
        'Observe os indicadores de carga dos personagens.',
        'O objetivo e completar o desafio de Ranmaru sem deixar os demais acumularem carga demais.',
        ['Falhar pode afetar acontecimentos posteriores.', 'aviso']
      ]),
      secao('Exploracao final', [
        'Continue investigando o Cemetery, Gallery e Locker Room.',
        'Resolva o puzzle dos caixoes.',
        'Investigue a operating room e a Classroom.',
        'Converse com Q-taro e escolha iniciar o plano quando estiver pronto.'
      ]),
      secao('Batalha contra Maple', [
        'Reduza a barra de energia dentro do limite de turnos.',
        'Observe os estados emocionais das AIs.',
        'Use as habilidades adequadas para cada situacao.',
        'Evite destruir AIs sem necessidade.'
      ]),
      secao('Antes do Banquet', [
        'Converse com os personagens presentes.',
        'Confira as conversas opcionais antes de iniciar o evento.',
        'Escolha um dos caixoes para comecar o Banquet.'
      ]),
      secao('Banquet', [
        'Investigue os caixoes e compare as declaracoes.',
        'Use Talk, VS e Item para apresentar evidencias.',
        'Apresente a Lantern quando solicitado.',
        'Procure contradicoes nas falas dos participantes.',
        [
          'As respostas e consequencias detalhadas estao ocultas.',
          'spoiler',
          'Consulte os spoilers apenas quando chegar a essa parte do jogo.'
        ]
      ]),
      secao('Variacoes da rota Reko', [
        'Esta secao contem informacoes especificas da rota Reko.',
        [
          'As condicoes de sobrevivencia dos Dummies e suas consequencias.',
          'spoiler',
          'Consulte apenas se quiser descobrir os resultados dos eventos anteriores.'
        ]
      ], { rotaYabusame: 'reko' }),
      secao('Variacoes da rota Alice', [
        'Esta secao contem informacoes especificas da rota Alice.',
        [
          'As condicoes de sobrevivencia dos Dummies e suas consequencias.',
          'spoiler',
          'Consulte apenas se quiser descobrir os resultados dos eventos anteriores.'
        ]
      ], { rotaYabusame: 'alice' }),
      secao('Rota Kanna', [
        'Nesta rota, a exploracao seguinte acontece no Cemetery.',
        'Alguns dialogos e participantes do Banquet podem ser diferentes.'
      ], { rotaKannaShin: 'kanna' }),
      secao('Rota Shin', [
        'Nesta rota, a exploracao seguinte acontece no Locker Room.',
        'Alguns dialogos e participantes do Banquet podem ser diferentes.'
      ], { rotaKannaShin: 'shin' })
    ]
  }
]
