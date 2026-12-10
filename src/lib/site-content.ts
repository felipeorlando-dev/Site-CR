export const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20como%20rodar%20com%20a%20EntreG%C3%B4%20Sumarezinho.";

export const INSTAGRAM_URL = "https://instagram.com/entregosumarezinho";

export const brand = {
  name: "EntreGô Sumarezinho",
  headline: "Rode como entregador iFood autônomo",
  modes: "Moto e Bike",
};

export interface WhatsAppContact {
  uf: "SP" | "RJ" | "CE";
  base: string;
  href: string;
}

export const whatsappContacts: WhatsAppContact[] = [
  {
    uf: "SP",
    base: "São Paulo",
    href: "https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20rodar%20com%20a%20EntreG%C3%B4%20Sumarezinho%20em%20S%C3%A3o%20Paulo.",
  },
  {
    uf: "RJ",
    base: "Rio de Janeiro",
    href: "https://wa.me/5521999999999?text=Ol%C3%A1!%20Quero%20rodar%20com%20a%20EntreG%C3%B4%20Sumarezinho%20no%20Rio%20de%20Janeiro.",
  },
  {
    uf: "CE",
    base: "Fortaleza",
    href: "https://wa.me/5585999999999?text=Ol%C3%A1!%20Quero%20rodar%20com%20a%20EntreG%C3%B4%20Sumarezinho%20em%20Fortaleza.",
  },
];

export type AdvantageIconKey = "demand" | "payout" | "promo" | "base";

export interface Advantage {
  icon: AdvantageIconKey;
  title: string;
  note?: string;
}

export const advantages: Advantage[] = [
  {
    icon: "payout",
    title: "Repasse diário e semanal",
    note: "Em todas as regiões",
  },
  {
    icon: "base",
    title: "Bases de apoio",
    note: "2 em São Paulo e 2 no Rio de Janeiro",
  },
  {
    icon: "demand",
    title: "Alta demanda",
  },
  {
    icon: "promo",
    title: "Promoções exclusivas",
  },
];

export const meiAdvantages: string[] = [
  "Aposentadoria e benefícios previdenciários pelo INSS",
  "Auxílio-doença e salário-maternidade garantidos",
  "CNPJ ativo com emissão simplificada de notas fiscais",
  "Acesso facilitado a crédito e condições especiais",
];

export interface VehicleRequirement {
  id: "moto" | "bike";
  title: string;
  subtitle: string;
  items: string[];
}

export const vehicleRequirements: VehicleRequirement[] = [
  {
    id: "moto",
    title: "Para rodar de Moto",
    subtitle: "Maior autonomia e volume de entregas",
    items: [
      "CNH definitiva ou provisória na categoria A",
      "Moto com documentação em dia (própria ou alugada)",
      "Smartphone Android com internet móvel ativa",
      "Conta bancária em sua titularidade para repasses",
      "Mochila térmica (bag) para transporte seguro dos pedidos",
    ],
  },
  {
    id: "bike",
    title: "Para rodar de Bike",
    subtitle: "Comece rápido sem precisar de CNH",
    items: [
      "Ser maior de 18 anos com RG ou CNH e CPF válidos",
      "Bicicleta comum ou elétrica em boas condições",
      "Smartphone Android com internet móvel ativa",
      "Conta bancária em sua titularidade para repasses",
      "Mochila térmica (bag) e equipamentos de segurança",
    ],
  },
];

export interface Step {
  lead: string;
  strong: string;
}

export const steps: Step[] = [
  { lead: "Escolha sua região e", strong: "Chame no WhatsApp" },
  { lead: "Envie seus documentos e", strong: "Faça o cadastro" },
  { lead: "Aguarde a ativação e", strong: "Escolha seus turnos" },
  { lead: "Tudo pronto! Agora é", strong: "Começar a rodar" },
];

export const regionsHeading = "Você pode rodar com a EntreGô Sumarezinho em:";

export interface RegionItem {
  name: string;
  detail?: string;
}

export interface RegionGroup {
  title?: string;
  items: RegionItem[];
}

export interface Region {
  id: string;
  name: string;
  uf?: "SP" | "RJ" | "CE";
  groups: RegionGroup[];
}

export const regions: Region[] = [
  {
    id: "sp",
    name: "São Paulo",
    uf: "SP",
    groups: [
      {
        items: [
          { name: "Aclimação" },
          { name: "Aricanduva" },
          { name: "Cachoeirinha" },
          { name: "Cidade das Flores" },
          { name: "Interlagos" },
          { name: "Itaim, Brooklin e Indianópolis" },
          { name: "Jabaquara e Santo Amaro" },
          { name: "Mandaqui" },
          { name: "Mooca" },
          { name: "Panamby e Vila Sônia" },
          { name: "Perdizes" },
          { name: "Pinheiros" },
          { name: "Tatuapé" },
          { name: "Vila Guilhermina" },
          { name: "Vila Jaguara e Jaraguá" },
          { name: "Livre" },
        ],
      },
      {
        title: "MINI BTU FD",
        items: [
          { name: "Brooklin" },
          { name: "Jardins" },
          { name: "Paraíso" },
          { name: "Pinheiros" },
        ],
      },
    ],
  },
  {
    id: "rj",
    name: "Rio de Janeiro",
    uf: "RJ",
    groups: [
      {
        title: "RIO – BARRA",
        items: [
          { name: "Recreio" },
          { name: "Jacarepaguá" },
          { name: "Taquara" },
          { name: "Centro – Barra" },
          { name: "Freguesia" },
          { name: "Livre" },
        ],
      },
      {
        title: "RIO – ZONA SUL",
        items: [
          { name: "Centro" },
          { name: "Copacabana e Botafogo" },
          { name: "Ipanema" },
          { name: "Cachambi" },
          { name: "Vila Isabel e São Cristóvão" },
          { name: "Livre" },
        ],
      },
      {
        title: "RIO – CAMPO GRANDE",
        items: [
          { name: "Centro" },
          { name: "Santa Cruz" },
          { name: "Monteiro" },
        ],
      },
      {
        title: "RIO – MADUREIRA",
        items: [
          { name: "Irajá" },
          { name: "Rocha Miranda" },
          { name: "Penha" },
          { name: "Realengo" },
        ],
      },
      {
        title: "RIO – NITERÓI",
        items: [
          { name: "Livre" },
          { name: "Gragoatá" },
          { name: "Icaraí" },
        ],
      },
    ],
  },
  {
    id: "ce",
    name: "Fortaleza",
    uf: "CE",
    groups: [
      {
        items: [
          { name: "Barra do Ceará" },
          { name: "Iracema" },
          { name: "Lagoa Redonda" },
          { name: "Portugal" },
          { name: "Aeroporto" },
        ],
      },
    ],
  },
  {
    id: "frota-estrategica",
    name: "Frota estratégica",
    groups: [
      {
        title: "SÃO PAULO",
        items: [
          { name: "Greenjoy – Wraps & Saladas – Jardins" },
          { name: "Greenjoy – Wraps & Saladas – Pinheiros" },
          { name: "Greenjoy – Wraps & Saladas – Vila Olímpia" },
          { name: "Greenjoy – Wraps & Saladas – Berrini" },
          { name: "Greenjoy – Wraps & Saladas – Itaim J. Floriano" },
          { name: "Greenjoy – Wraps & Saladas – Moema" },
          { name: "Greentable – Bandeirantes" },
          { name: "John's Burguer" },
          { name: "Nino Cucina – Itaim" },
          { name: "Padaria Real – Pinheiros" },
          { name: "Patties Burger – Bandeirantes" },
          { name: "Patties Tatuapé" },
          { name: "Patties Vila Mariana" },
          { name: "Poke Garden – Jardins" },
          { name: "Poke Garden – Brooklin" },
          { name: "São Carlos Lanches – Tatuapé" },
          { name: "São Carlos Lanches – Ibirapuera" },
          { name: "Sushi Garden One – Brooklin" },
          { name: "Sushi Garden One – Jardins" },
          { name: "Vip Sushi – Vila Prudente" },
          { name: "Vip Sushi – Santo Amaro" },
          { name: "Osnir Hamburguer – Paraíso" },
          { name: "Krispy Kreme" },
          { name: "Manioca por Helena Rizzo" },
          { name: "Wrappd by Sofy" },
        ],
      },
      {
        title: "SÃO PAULO · HUBS VIRTUAIS",
        items: [
          { name: "Johns Mooca", detail: "John's Burguer + Japa One Fast · Mooca" },
          { name: "Papila Centro", detail: "Papila Fresh + Papila Poke · Centro" },
          { name: "Papila Itaim", detail: "Papila Fresh + Papila Poke · Itaim Bibi" },
          { name: "Papila Pinheiros", detail: "Papila Fresh + Papila Wrap + Papila Poke · Pinheiros" },
          { name: "Papila Jardins", detail: "Papila Fresh + Papila Wrap + Papila Poke · Jardins" },
          { name: "Sushi por 0,99 Santana", detail: "Sushi Por 0,99 + Sushi Fast" },
          { name: "Sushi por 0,99 Butantã", detail: "Sushi Por 0,99 + Sushi Fast" },
          { name: "Sushi por 0,99 Pompeia", detail: "Sushi Por 0,99 + Sushi Fast · Pompeia" },
          { name: "Sushi por 0,99 Cambuci", detail: "Sushi Por 0,99 + Sushi Fast · Cambuci" },
          { name: "Vip Sushi Consolação", detail: "Vip Sushi + Vip Poke · Consolação" },
          { name: "Vip Sushi Itaquera", detail: "Vip Sushi + Vip Poke · Itaquera" },
          { name: "Vip Sushi Osasco", detail: "Vip Sushi + Vip Poke · Osasco" },
          { name: "Vip Sushi Pirituba", detail: "Vip Sushi + Vip Poke · Pirituba" },
          { name: "Vip Sushi Pompeia", detail: "Vip Sushi + Vip Poke · Pompeia" },
        ],
      },
      {
        title: "SÃO PAULO · MINI BTU FE",
        items: [
          { name: "Itaim", detail: "Pão Com Carne Hamburgueria, Z Deli – Itaim, Makoto Okuwa" },
          {
            name: "Mooca",
            detail:
              "Greenjoy – Anália, Sushi Garden – Tatuapé, Poke Garden – Tatuapé, Pão Com Carne – Mooca, Perdomo – Tatuapé",
          },
          {
            name: "Pinheiros",
            detail:
              "Greenjoy – Faria Lima, Z Deli – Pinheiros, Patties Rebouças, Perdomo – Pinheiros, Greentable – Rebouças",
          },
          { name: "Pompeia", detail: "Japa One Fast, Z Deli – Centro" },
          { name: "Santana", detail: "Vip Sushi – Santana, Patties Santana" },
        ],
      },
      {
        title: "RIO DE JANEIRO · RIO – BARRA",
        items: [
          { name: "TT Burger – Recreio dos Bandeirantes" },
          { name: "TT Burger Olegário Maciel", detail: "Hub Barra" },
        ],
      },
    ],
  },
];

export interface SupportBase {
  name: string;
  city: string;
  uf: "SP" | "RJ" | "CE";
  mapsUrl: string;
}

export const supportBases: SupportBase[] = [
  {
    name: "Base Sumarezinho",
    city: "SÃO PAULO",
    uf: "SP",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=R.+Heitor+Penteado+2193+Sumarezinho+Sao+Paulo+SP",
  },
  {
    name: "Base Chácara Santo Antônio",
    city: "SÃO PAULO",
    uf: "SP",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Chacara+Santo+Antonio+Sao+Paulo+SP",
  },
  {
    name: "Base Recreio",
    city: "RIO DE JANEIRO",
    uf: "RJ",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Recreio+dos+Bandeirantes+Rio+de+Janeiro+RJ",
  },
  {
    name: "Escritório da Recreio – Centro",
    city: "RIO DE JANEIRO",
    uf: "RJ",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Centro+Rio+de+Janeiro+RJ",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Preciso já ter conta no iFood para começar?",
    answer:
      "Não. Se você ainda não tem cadastro no iFood para Entregadores, nossa equipe te orienta passo a passo pelo WhatsApp até a ativação.",
  },
  {
    question: "Já rodo como Nuvem, posso migrar para a EntreGô Sumarezinho?",
    answer:
      "Sim! Fazemos a orientação completa para a migração de Nuvem para Operador Logístico (OL) de forma rápida e sem burocracia.",
  },
  {
    question: "É obrigatório ter MEI para começar a rodar?",
    answer:
      "Você pode tirar suas dúvidas e receber suporte da nossa equipe sobre como abrir o MEI e aproveitar todos os benefícios previdenciários e fiscais.",
  },
  {
    question: "Posso escolher os turnos e regiões onde vou rodar?",
    answer:
      "Sim. Você escolhe a praça disponível mais próxima de você em São Paulo, Rio de Janeiro, Fortaleza ou Frota Estratégica, além dos turnos conforme sua rotina.",
  },
  {
    question: "Como funciona o suporte nas Bases de Apoio?",
    answer:
      "Contamos com bases físicas em São Paulo e no Rio de Janeiro, além de atendimento humanizado pelo WhatsApp para ajudar com cadastro, dúvidas operacionais e dia a dia na rua.",
  },
  {
    question: "Em quanto tempo meu cadastro é aprovado?",
    answer:
      "Com a documentação completa e em dia, o processo costuma ser ágil. Basta chamar a equipe da sua região no WhatsApp para iniciar agora mesmo.",
  },
];

export const about =
  "Criada a partir de uma grande oportunidade e com a ajuda e dedicação de uma equipe empenhada, a EntreGô Sumarezinho nasce com o intuito de aprimorar o sistema de entregas via aplicativo. Com o modelo de franquia da EntreGô Sumarezinho, todos os entregadores parceiros são microempreendedores e têm todos os benefícios que um MEI pode obter, somados às vantagens de prestar serviços a uma franquia.";

export const company = {
  legalName: "Master Delivery Express LTDA",
  address: "R. Heitor Penteado, 2193 – Sumarezinho, São Paulo – SP, 05437-002",
  cnpj: "45.198.427/0001-84",
  email: "sac@masterdeliveryexpress.com.br",
};
