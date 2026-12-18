type ProjectName = "Nexus Obra" | "PawKeeper" | "Exhibitly" | "Primal";
interface Profile {
  name: string;
  email: string;
  cv: string;
  linkedin: string;
  intro: string;
  experience: {
    period: string;
    role: string;
    company: string;
    description: string;
  }[];
  projects: { name: ProjectName; tech: string; detail: string; url: string }[];
}

export const profile: Profile = {
  name: "Hernâni Silva",
  email: "hcsilvamatos5@gmail.com",
  cv: "/Hernani-Silva-CV.pdf",
  linkedin: "https://linkedin.com/in/hernani-silva-webdev",
  intro:
    "Na Kontext 21, desenvolvi um ambiente de demonstração de um SDK e uma aplicação de gravação de ecrã. Agora desenvolvo o Nexus Obra, uma aplicação para gerir obras e despesas.",
  experience: [
    {
      period: "03/2025 – 06/2025 · Berlim",
      role: "Software Developer Intern",
      company: "Kontext 21",
      description:
        "Trabalhei com a equipa fundadora em sprints ágeis. Desenvolvi um ambiente de demonstração em React e Node.js para potenciais clientes e uma aplicação multiplataforma em Electron para registar a atividade no ecrã.",
    },
    {
      period: "08/2024 – 02/2025 · Aveiro",
      role: "Full Stack Web Development",
      company: "Ironhack",
      description:
        "Concluí o bootcamp intensivo em MongoDB, Express, React e Node.js enquanto trabalhava na Friopesca.",
    },
    {
      period: "2010 – 2025 · Aveiro",
      role: "Logística e serviço militar",
      company: "Love Tiles, Exército Português e Friopesca",
      description:
        "Passei da gestão de encomendas e stocks para a organização de processos clínicos na Secção de Saúde do Exército. Regressei à logística em 2018, na Friopesca.",
    },
  ],
  projects: [
    {
      name: "Nexus Obra",
      tech: "TypeScript · React · Express · MongoDB",
      detail:
        "Desenvolvo o Nexus Obra a solo, desde a interface em React até à API em Node.js. A aplicação permite aos responsáveis de obra acompanhar despesas por projeto, gerar relatórios e definir permissões por função.",
      url: "https://github.com/hcs-silva/Nexus_Obra_Presented",
    },
    {
      name: "PawKeeper",
      tech: "React · Node.js · Socket.io · MongoDB",
      detail:
        "Com a Kateryna Salata e o Luke Farrell, desenvolvi uma plataforma que liga donos de animais a pet sitters. Os utilizadores podem trocar mensagens em tempo real e avaliar o serviço.",
      url: "https://github.com/hcs-silva/PawKeeper-Client",
    },
    {
      name: "Exhibitly",
      tech: "React · Sass · TMDB · Spotify",
      detail:
        "Com a Franziska Scheer e o Luke Farrell, desenvolvi uma biblioteca multimédia que reúne filmes, música, livros e eventos. Integrámos as APIs do TMDB, Spotify, Open Library e Ticketmaster numa única interface de pesquisa.",
      url: "https://github.com/hcs-silva/Module2Project",
    },
    {
      name: "Primal",
      tech: "JavaScript · CSS · localStorage",
      detail:
        "Desenvolvi este jogo retro a solo, em JavaScript puro. Programei os controlos por teclado e a deteção de colisões, usei CSS para as animações e guardei a pontuação no navegador com localStorage.",
      url: "https://github.com/hcs-silva/Module1_Project",
    },
  ],
};

export const english: Profile = {
  ...profile,
  cv: "/Hernani-Silva-CV-EN.pdf",
  intro:
    "At Kontext 21, I built an SDK playground and a screen recorder. I’m now building Nexus Obra to help construction managers track project costs.",
  experience: [
    {
      period: "03/2025 – 06/2025 · Berlin",
      role: "Software Developer Intern",
      company: "Kontext 21",
      description:
        "I worked with the founding team in agile sprints. I built a React and Node.js playground to demonstrate the SDK to prospective customers and a cross-platform Electron app for recording screen activity.",
    },
    {
      period: "08/2024 – 02/2025 · Aveiro",
      role: "Full Stack Web Development",
      company: "Ironhack",
      description:
        "I completed an intensive bootcamp covering MongoDB, Express, React and Node.js while working at Friopesca.",
    },
    {
      period: "2010 – 2025 · Aveiro",
      role: "Logistics and military service",
      company: "Love Tiles, Portuguese Army and Friopesca",
      description:
        "After handling orders and inventory, I managed medical records in the Portuguese Army’s health unit. In 2018, I returned to logistics at Friopesca.",
    },
  ],
  projects: profile.projects.map((project) => ({
    ...project,
    detail: (
      {
        "Nexus Obra":
          "I’m building Nexus Obra independently, from the React interface to the Node.js API. The app lets construction managers track expenses by project, generate reports and manage access by role.",
        PawKeeper:
          "I teamed up with Kateryna Salata and Luke Farrell to build a marketplace for pet owners and sitters. Users can message each other in real time and leave reviews.",
        Exhibitly:
          "I worked with Franziska Scheer and Luke Farrell to bring films, music, books and events into one searchable library. We connected four APIs to the same interface, including TMDB, Spotify, Open Library and Ticketmaster.",
        Primal:
          "I built this retro game on my own in vanilla JavaScript. I programmed keyboard controls and collision detection, animated the game with CSS and used localStorage to save scores in the browser.",
      } satisfies Record<ProjectName, string>
    )[project.name],
  })),
};
