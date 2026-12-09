export interface TemptationPrayer {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: readonly string[];
  keywords: readonly string[];
}

export const TEMPTATION_PRAYERS: readonly TemptationPrayer[] = [
  {
    id: "sao-miguel-arcanjo",
    title: "Oração a São Miguel Arcanjo",
    subtitle: "Proteção e fortaleza no combate contra a tentação",
    paragraphs: [
      "São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio.",
      "Ordene-lhe Deus, instantemente o pedimos, e vós, príncipe da milícia celeste, pela virtude divina, precipitai no inferno a Satanás e aos outros espíritos malignos que andam pelo mundo para perder as almas.",
      "Amém.",
    ],
    keywords: [
      "luxuria",
      "ira",
      "soberba",
      "orgulho",
      "blasfemia",
      "inveja",
      "preguica",
    ],
  },
  {
    id: "pai-nosso",
    title: "Pai Nosso",
    subtitle: "Oração ensinada por Jesus para pedir livramento do mal",
    paragraphs: [
      "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino, seja feita a vossa vontade assim na terra como no céu.",
      "O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do mal.",
      "Amém.",
    ],
    keywords: [
      "falta de perdao",
      "ressentimento",
      "ira",
      "avareza",
      "gula",
      "orgulho",
    ],
  },
  {
    id: "ave-maria",
    title: "Ave Maria",
    subtitle: "Súplica à Virgem Maria por pureza e amparo imediato",
    paragraphs: [
      "Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus.",
      "Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte.",
      "Amém.",
    ],
    keywords: ["luxuria", "vaidade", "inveja", "desobediencia", "desrespeito"],
  },
  {
    id: "anjo-da-guarda",
    title: "Oração ao Anjo da Guarda",
    subtitle: "Pedido de guarda, direção e vigilância interior",
    paragraphs: [
      "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e ilumina.",
      "Amém.",
    ],
    keywords: [
      "preguica",
      "omissao",
      "mentira",
      "fofoca",
      "desonestidade",
      "impaciencia",
    ],
  },
  {
    id: "vinde-espirito-santo",
    title: "Vinde, Espírito Santo",
    subtitle: "Invocação de sabedoria, domínio próprio e paz no coração",
    paragraphs: [
      "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor. Enviai o vosso Espírito e tudo será criado, e renovareis a face da terra.",
      "Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo Senhor nosso.",
      "Amém.",
    ],
    keywords: [
      "falta de oracao",
      "impaciencia",
      "julgamento precipitado",
      "maledicencia",
      "falta de caridade",
      "egoismo",
    ],
  },
  {
    id: "lembrai-vos",
    title: "Lembrai-vos (Memorare)",
    subtitle: "Confiança plena no socorro de Nossa Senhora nas provações",
    paragraphs: [
      "Lembrai-vos, ó piíssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção, implorado a vossa assistência e reclamado o vosso socorro fosse por vós desamparado.",
      "Animado eu, pois, de igual confiança, a vós, Virgem entre todas singular, como a Mãe recorro, de vós me valho e, gemendo sob o peso dos meus pecados, me prostro aos vossos pés.",
      "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-vos de as ouvir propícia e de me alcançar o que vos rogo.",
      "Amém.",
    ],
    keywords: ["luxuria", "soberba", "ressentimento", "blasfemia", "gula"],
  },
];
