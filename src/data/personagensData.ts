
import sara from '../assets/images/personagens/fotos/sara.png'
import joe from '../assets/images/personagens/fotos/joe.png'
import keiji from '../assets/images/personagens/fotos/keiji.png'
import kanna from '../assets/images/personagens/fotos/kanna.png'
import qtaro from '../assets/images/personagens/fotos/qtaro.png'
import shin from '../assets/images/personagens/fotos/shin.png'
import reko from '../assets/images/personagens/fotos/reko.png'
import nao from '../assets/images/personagens/fotos/nao.png'
import kai from '../assets/images/personagens/fotos/kai.png'
import gin from '../assets/images/personagens/fotos/gin.png'
import mishima from '../assets/images/personagens/fotos/mishima.png'
import alice from '../assets/images/personagens/fotos/alice.png'
import ranmaru from '../assets/images/personagens/fotos/ranmaru.png'
import hinako from '../assets/images/personagens/fotos/hinako.png'
import kurumada from '../assets/images/personagens/fotos/kurumada.png'
import mai from '../assets/images/personagens/fotos/mai.png'
import anzu from '../assets/images/personagens/fotos/anzu.png'
import hayasaka from '../assets/images/personagens/fotos/hayasaka.png'
import sue from '../assets/images/personagens/fotos/sue.png'
import rio from '../assets/images/personagens/fotos/rio.png'
import tia from '../assets/images/personagens/fotos/tia.png'
import gashu from '../assets/images/personagens/fotos/gashu.png'
import midori from '../assets/images/personagens/fotos/midori.png'

export interface Personagem {
  id: string
  nome: string
  grupo: 'participante' | 'dummy' | 'mestre' | 'outro'
  descricao: string
  ocupacao: string
  personalidade: string
  relacoes: string
  imagem: string | null
  spoiler: boolean
}

export const personagensData: Personagem[] = [
  {
    id: 'sara',
    nome: 'Sara Chidouin',
    grupo: 'participante',
    descricao: 'Protagonista de Your Turn To Die. É uma estudante do segundo ano do ensino médio da Academia Sonobeno. Após ser sequestrada junto de seu melhor amigo, Joe, acaba envolvida no Death Game. Durante os acontecimentos, assume frequentemente a responsabilidade de investigar situações e tomar decisões pelo grupo.',
    ocupacao: 'Estudante do ensino médio',
    personalidade: 'Observadora, determinada e inicialmente confiante nas pessoas próximas. Demonstra capacidade de liderança e raciocínio durante as investigações.',
    relacoes: 'Melhor amiga de Joe Tazuna. Também desenvolve relações importantes com Keiji, Kanna e os demais participantes.',
    imagem: sara,
    spoiler: false
  },
  {
    id: 'joe',
    nome: 'Joe Tazuna',
    grupo: 'participante',
    descricao: 'Melhor amigo de Sara e estudante da mesma academia. Costuma trazer leveza às situações tensas, mas também demonstra atenção aos sentimentos das pessoas e consegue perceber detalhes importantes nas conversas.',
    ocupacao: 'Estudante do ensino médio',
    personalidade: 'Extrovertido, brincalhão, comunicativo e atencioso. Sua lealdade aos amigos é uma de suas características mais marcantes.',
    relacoes: 'Melhor amigo de Sara Chidouin. Também possui uma relação próxima com Ryoko Hirose.',
    imagem: joe,
    spoiler: false
  },
  {
    id: 'keiji',
    nome: 'Keiji Shinogi',
    grupo: 'participante',
    descricao: 'Um homem que se apresenta como detetive da polícia. Sua experiência com investigações é útil durante a exploração da instalação, embora seu comportamento e algumas de suas falas deixem dúvidas sobre suas verdadeiras intenções.',
    ocupacao: 'Autoproclamado detetive da polícia',
    personalidade: 'Descontraído, observador, perspicaz e reservado. Costuma esconder suas preocupações por trás de uma postura casual.',
    relacoes: 'Desenvolve uma relação de parceria com Sara e demonstra conhecer aspectos importantes do trabalho policial.',
    imagem: keiji,
    spoiler: false
  },
  {
    id: 'kanna',
    nome: 'Kanna Kizuchi',
    grupo: 'participante',
    descricao: 'Uma estudante do ensino fundamental que participa do Death Game. É uma das participantes mais jovens e demonstra preocupação constante com o bem-estar das outras pessoas.',
    ocupacao: 'Estudante do ensino fundamental',
    personalidade: 'Tímida, gentil, sensível e insegura. Apesar de sua fragilidade aparente, demonstra coragem e preocupação com os outros.',
    relacoes: 'Irmã mais nova de Kugie Kizuchi. Desenvolve uma relação importante com Sara e os demais participantes.',
    imagem: kanna,
    spoiler: false
  },
  {
    id: 'qtaro',
    nome: 'Q-taro Burgerberg',
    grupo: 'participante',
    descricao: 'Um atleta de grande porte físico que participa do Death Game. É jogador de beisebol e possui uma postura inicialmente competitiva. Ao longo da história, suas atitudes revelam diferentes conflitos entre seus próprios interesses e a vontade de ajudar o grupo.',
    ocupacao: 'Jogador de beisebol',
    personalidade: 'Confiante, competitivo, impulsivo e orgulhoso. Também demonstra preocupação com a própria sobrevivência e com os outros.',
    relacoes: 'Desenvolve vínculos com Gin, Sara e os demais participantes. É parceiro de Mai durante o Murderer Game.',
    imagem: qtaro,
    spoiler: false
  },
  {
    id: 'sou',
    nome: 'Sou Hiyori',
    grupo: 'participante',
    descricao: 'Um participante reservado que afirma não possuir um trabalho fixo. Também é conhecido como Shin Tsukimi. Sua postura desconfiada e suas habilidades com computadores fazem dele uma figura importante nas discussões e investigações.',
    ocupacao: 'Sem ocupação declarada',
    personalidade: 'Desconfiado, estratégico, quieto e difícil de interpretar. Costuma analisar as pessoas e as situações antes de revelar suas intenções.',
    relacoes: 'Possui uma relação importante com Kanna e com os demais participantes. Sua identidade e seu passado estão ligados a acontecimentos relevantes da história.',
    imagem: shin,
    spoiler: false
  },
  {
    id: 'reko',
    nome: 'Reko Yabusame',
    grupo: 'participante',
    descricao: 'Uma musicista que trabalha como escritora, compositora e vocalista de uma banda em ascensão. É uma mulher independente e de personalidade forte, que não costuma esconder suas opiniões.',
    ocupacao: 'Cantora, compositora e escritora',
    personalidade: 'Direta, independente, confiante e protetora. Apesar de sua postura durona, demonstra sensibilidade e carinho pelas pessoas próximas.',
    relacoes: 'Irmã mais nova de Alice Yabusame. Desenvolve uma ligação de confiança com Nao Egokoro.',
    imagem: reko,
    spoiler: false
  },
  {
    id: 'nao',
    nome: 'Nao Egokoro',
    grupo: 'participante',
    descricao: 'Uma jovem apaixonada por arte e pintura. Foi aluna de Kazumi Mishima e mantém uma ligação importante com ele. Sua sensibilidade artística influencia a maneira como observa o mundo e as pessoas.',
    ocupacao: 'Artista e ex-estudante de Mishima',
    personalidade: 'Gentil, emotiva, dedicada e expressiva. Valoriza muito suas relações pessoais e demonstra grande apreço pela arte.',
    relacoes: 'Foi aluna de Kazumi Mishima. Também desenvolve uma amizade com Reko Yabusame.',
    imagem: nao,
    spoiler: false
  },
  {
    id: 'kai',
    nome: 'Kai Satou',
    grupo: 'participante',
    descricao: 'Um homem de aparência delicada que trabalha como dono de casa. Possui habilidades domésticas e culinárias, além de demonstrar conhecimentos e capacidades que se mostram importantes para compreender os acontecimentos da instalação.',
    ocupacao: 'Dono de casa',
    personalidade: 'Discreto, educado, prestativo e reservado. Costuma falar de maneira formal e evita chamar atenção para si.',
    relacoes: 'Possui vínculos com a organização responsável pelo Death Game, revelados ao longo da narrativa.',
    imagem: kai,
    spoiler: true
  },
  {
    id: 'gin',
    nome: 'Gin Ibushi',
    grupo: 'participante',
    descricao: 'Um estudante do sexto ano do ensino fundamental. Costuma usar um capuz com aparência de gato e carregar uma pelúcia felina. Seu jeito peculiar de falar e suas expressões tornam sua presença bastante marcante.',
    ocupacao: 'Estudante do ensino fundamental',
    personalidade: 'Animado, expressivo, brincalhão e afetuoso. Apesar de seu comportamento infantil, consegue demonstrar coragem e preocupação com os amigos.',
    relacoes: 'Desenvolve uma relação de confiança com Sara e os outros participantes. Seu parceiro durante o Murderer Game é Hayasaka.',
    imagem: gin,
    spoiler: false
  },
  {
    id: 'mishima',
    nome: 'Kazumi Mishima',
    grupo: 'participante',
    descricao: 'Um professor do ensino médio que possui grande interesse por arte e educação. Sua aparência e seu jeito peculiar de falar chamam atenção, mas ele demonstra ser uma pessoa dedicada aos alunos.',
    ocupacao: 'Professor do ensino médio',
    personalidade: 'Educado, inteligente, gentil e atencioso. Valoriza o aprendizado e demonstra preocupação com seus alunos.',
    relacoes: 'Foi professor de Nao Egokoro, com quem mantém uma relação de carinho e respeito.',
    imagem: mishima,
    spoiler: false
  },
  {
    id: 'alice',
    nome: 'Alice Yabusame',
    grupo: 'participante',
    descricao: 'Irmão de Reko Yabusame. Aparece posteriormente na história, inicialmente escondendo sua identidade sob o nome Gonbee Yamada. Seu passado e sua relação com Reko são importantes para compreender os conflitos entre os participantes.',
    ocupacao: 'Sem ocupação declarada',
    personalidade: 'Extrovertido, impulsivo, expressivo e protetor. Apesar de seu comportamento exagerado, demonstra grande afeto pela irmã.',
    relacoes: 'Irmão de Reko Yabusame. Sua história está diretamente ligada às decisões envolvendo os dois personagens.',
    imagem: alice,
    spoiler: true
  },

  // DUMMIES

  {
    id: 'ranmaru',
    nome: 'Ranmaru Kageyama',
    grupo: 'dummy',
    descricao: 'Um dos seis Dummies apresentados no terceiro capítulo. É uma réplica artificial baseada em uma vítima do Primeiro Teste, com uma inteligência artificial que reproduz uma personalidade própria. É designado como parceiro de Sara.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Reservado, observador e inicialmente prestativo. Suas atitudes podem mudar de acordo com os acontecimentos e as relações desenvolvidas durante o jogo.',
    relacoes: 'É parceiro de Sara no Murderer Game. Possui ligações importantes com os outros Dummies e com Midori.',
    imagem: ranmaru,
    spoiler: true
  },
  {
    id: 'hinako',
    nome: 'Hinako Mishuku',
    grupo: 'dummy',
    descricao: 'Uma das personagens apresentadas entre os Dummies do terceiro capítulo. Sua participação está relacionada ao funcionamento das réplicas artificiais e às informações que elas recebem durante o Murderer Game.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Reservada, discreta e de poucas palavras.',
    relacoes: 'É parceira de Keiji durante o Murderer Game.',
    imagem: hinako,
    spoiler: true
  },
  {
    id: 'kurumada',
    nome: 'Naomichi Kurumada',
    grupo: 'dummy',
    descricao: 'Um dos Dummies criados para participar do Murderer Game. Sua réplica possui uma inteligência artificial baseada em uma pessoa que participou do Primeiro Teste.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Direto, impaciente, competitivo e de personalidade forte.',
    relacoes: 'É parceiro de Kanna ou Sou, dependendo das circunstâncias da história.',
    imagem: kurumada,
    spoiler: true
  },
  {
    id: 'mai',
    nome: 'Mai Tsurugi',
    grupo: 'dummy',
    descricao: 'Uma das Dummies apresentadas no terceiro capítulo. Participa das atividades do Murderer Game e possui uma personalidade expressiva que influencia sua relação com os demais personagens.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Expressiva, determinada e impulsiva.',
    relacoes: 'É parceira de Q-taro durante o Murderer Game.',
    imagem: mai,
    spoiler: true
  },
  {
    id: 'anzu',
    nome: 'Anzu Kinashi',
    grupo: 'dummy',
    descricao: 'Uma das Dummies que acompanham os participantes durante o terceiro capítulo. Sua aparência é marcada por um capuz amarelo e elementos associados a uma fantasia.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Animada, expressiva e espontânea.',
    relacoes: 'É parceira de Reko ou Alice, dependendo de quem está presente no grupo.',
    imagem: anzu,
    spoiler: true
  },
  {
    id: 'hayasaka',
    nome: 'Shunsuke Hayasaka',
    grupo: 'dummy',
    descricao: 'Um dos Dummies apresentados durante o Murderer Game. Sua inteligência artificial possui memórias e informações específicas que influenciam sua participação nos desafios.',
    ocupacao: 'Dummy do Murderer Game',
    personalidade: 'Tímido, cauteloso e reservado.',
    relacoes: 'É parceiro de Gin durante o Murderer Game.',
    imagem: hayasaka,
    spoiler: true
  },

  // FLOOR MASTERS

  {
    id: 'sue-miley',
    nome: 'Sue Miley',
    grupo: 'mestre',
    descricao: 'Conhecida como a Boneca do Riso, é a Floor Master responsável pelo primeiro andar e pela apresentação do primeiro Main Game. Atua como uma das anfitriãs do Death Game e possui uma postura bastante provocadora diante dos participantes.',
    ocupacao: 'Floor Master do primeiro andar',
    personalidade: 'Excêntrica, provocadora, sádica e imprevisível. Demonstra prazer em observar as reações dos participantes.',
    relacoes: 'Possui ligação com a organização ASU-NARO e com os demais Floor Masters.',
    imagem: sue,
    spoiler: false
  },
  {
    id: 'rio-ranger',
    nome: 'Rio Ranger',
    grupo: 'mestre',
    descricao: 'Conhecido como a Boneca de Vestir, é um Floor Master do terceiro andar. Apresenta as atrações e os desafios dessa etapa da instalação. Sua aparência de boneco e seus comportamentos fazem parte de sua natureza artificial.',
    ocupacao: 'Floor Master do terceiro andar',
    personalidade: 'Provocador, instável, cruel e carente de aprovação. Demonstra sentimentos contraditórios em relação aos humanos.',
    relacoes: 'Possui uma ligação de criação com Gashu e Tia Safalin. Sua relação com Gashu é especialmente importante para sua história.',
    imagem: rio,
    spoiler: true
  },
  {
    id: 'tia-safalin',
    nome: 'Tia Safalin',
    grupo: 'mestre',
    descricao: 'Conhecida como a Boneca Chorona, atua como vice-Floor Master do terceiro andar. Está associada à enfermaria da instalação e participa da administração de diferentes acontecimentos, incluindo o segundo Main Game.',
    ocupacao: 'Vice-Floor Master do terceiro andar',
    personalidade: 'Reservada, educada e aparentemente submissa. Em determinadas situações, demonstra um comportamento bastante diferente de sua postura habitual.',
    relacoes: 'Possui ligação com Rio Ranger, Gashu e os demais integrantes da organização responsável pelo Death Game.',
    imagem: tia,
    spoiler: false
  },
  {
    id: 'gashu',
    nome: 'Gashu Satou',
    grupo: 'mestre',
    descricao: 'Conhecido como a Boneca Recepcionista, é um dos Floor Masters responsáveis pela administração do terceiro andar. Participa da organização do segundo Main Game e também atua na recepção de trocas de prêmios.',
    ocupacao: 'Floor Master do terceiro andar',
    personalidade: 'Rígido, calculista, autoritário e pouco demonstrativo. Costuma seguir as regras e os interesses da organização.',
    relacoes: 'Pai de Kai Satou e figura responsável pela criação de Rio Ranger e de outras bonecas.',
    imagem: gashu,
    spoiler: true
  },
  {
    id: 'midori',
    nome: 'Midori',
    grupo: 'mestre',
    descricao: 'Floor Master responsável pelo quarto e quinto andares. Organiza o Murderer Game e possui uma ligação importante com as réplicas artificiais dos participantes. Seu passado e suas experiências anteriores são fundamentais para compreender os acontecimentos do terceiro capítulo.',
    ocupacao: 'Floor Master do quarto e quinto andares',
    personalidade: 'Manipulador, provocador, inteligente e imprevisível. Gosta de controlar situações e testar os limites emocionais das outras pessoas.',
    relacoes: 'Possui ligações com Sou Hiyori e com a organização ASU-NARO. Também está diretamente relacionado à criação e ao funcionamento dos Dummies.',
    imagem: midori,
    spoiler: true
  }
]

export const gruposPersonagens = [
  {
    id: 'todos',
    nome: 'Todos os personagens'
  },
  {
    id: 'participante',
    nome: 'Participantes'
  },
  {
    id: 'dummy',
    nome: 'Dummies'
  },
  {
    id: 'mestre',
    nome: 'Mestres dos andares'
  },
  {
    id: 'outro',
    nome: 'Outros personagens'
  }
]
