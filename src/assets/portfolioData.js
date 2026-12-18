export const PERSONAL_INFO = {

  //DADOS REAIS
  name: "Anne Santos",
  role: "Desenvolvedora Front-end",
  tagline: "Transformando ideias em experiências digitais.",
  availability: "Disponível para primeira oportunidade • 2026",
  email: "annetodao@gmail.com",
  github: "https://github.com/Anne-todao",
  linkedin: "https://www.linkedin.com/in/anne-tod%C3%A3o-a4972134b/",
  location: "Brasil",
};

export const ABOUT_PARAGRAPHS = [
  "Sou estudante de Tecnologia da Informação, concluindo o Ensino Médio e o curso técnico em Desenvolvimento de Sistemas em 2026.",
  "Tenho interesse especial em Desenvolvimento Front-end, área na qual posso unir lógica de programação, criatividade e tecnologia para construir interfaces e experiências digitais.",
  "Possuo conhecimentos em HTML, CSS, JavaScript, SQL, bancos de dados, Git e GitHub, além de prática adquirida durante minha formação técnica.",
  "Sou curiosa, dedicada e gosto de aprender coisas novas, resolver problemas e transformar ideias em projetos funcionais.",
  "Pretendo iniciar uma graduação na área de tecnologia em 2027 e busco minha primeira oportunidade profissional.",
];

export const SKILLS_LIST = [
  {
    id: "html5",
    name: "HTML5",
    tag: "<semantic />",
    description: "Estruturação semântica, acessibilidade web e boas práticas de SEO.",
    color: "#ff5722",
  },
  {
    id: "css3",
    name: "CSS3",
    tag: "{ grid & flex }",
    description: "Layouts responsivos, animações modernas, variáveis e estilização avançada.",
    color: "#00d8ff",
  },
  {
    id: "javascript",
    name: "JavaScript",
    tag: "ES6+ async",
    description: "Manipulação do DOM, lógica de programação, consumo de APIs e interatividade.",
    color: "#f7df1e",
  },
  {
    id: "sql",
    name: "SQL",
    tag: "SELECT * FROM",
    description: "Consultas estruturadas, filtros, junções (JOINs) e manipulação de registros.",
    color: "#38bdf8",
  },
  {
    id: "database",
    name: "Banco de dados",
    tag: "RELACIONAL // ERD",
    description: "Modelagem de dados, chaves primárias/estrangeiras, normalização e integridade.",
    color: "#a855f7",
  },
  {
    id: "git",
    name: "Git",
    tag: "git commit -m",
    description: "Controle de versão, criação de branches, histórico e fluxo de desenvolvimento.",
    color: "#f05032",
  },
  {
    id: "github",
    name: "GitHub",
    tag: "git push origin",
    description: "Hospedagem de repositórios, colaboração em código e documentação de projetos.",
    color: "#c084fc",
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: "graduacao",
    period: "2027 (Planejada)",
    status: "Próximo Passo",
    title: "Graduação na Área de Tecnologia",
    subtitle: "Ensino Superior em Computação / Desenvolvimento",
    description:
      "Aprofundamento acadêmico e técnico em engenharia de software, arquitetura web e desenvolvimento de sistemas modernos.",
    highlight: true,
  },
  {
    id: "tecnico",
    period: "Conclusão em 2026",
    status: "Em conclusão",
    title: "Técnico em Desenvolvimento de Sistemas",
    subtitle: "Formação Técnica em TI",
    description:
      "Lógica de programação, desenvolvimento web front-end, modelagem de banco de dados, SQL e versionamento com Git/GitHub.",
    highlight: true,
  },
  {
    id: "medio",
    period: "Conclusão em 2026",
    status: "Em conclusão",
    title: "Ensino Médio",
    subtitle: "Formação Regular",
    description:
      "Consolidação da base analítica, raciocínio lógico, trabalho em equipe e projetos interdisciplinares.",
    highlight: false,
  },
  {
    id: "ingles",
    period: "Concluído",
    status: "Certificado",
    title: "Curso de Inglês",
    subtitle: "Idioma Estrangeiro",
    description:
      "Leitura de documentações técnicas, compreensão de conteúdos internacionais de programação e comunicação.",
    highlight: false,
  },
  {
    id: "informatica",
    period: "Concluído",
    status: "Certificado",
    title: "Informática Básica",
    subtitle: "Fundamentos Computacionais",
    description:
      "Domínio de sistemas operacionais, ferramentas de produtividade, lógica inicial e ambiente digital.",
    highlight: false,
  },
];

export const PROJECTS_LIST = [
  {
    id: "clinaf",
    name: "CLINAF",
    category: "Aplicação de saúde",
    status: "Projeto acadêmico",
    description:
      "Aplicação voltada à área da saúde, com foco na apresentação de serviços e funcionalidades relacionadas ao atendimento clínico.",
    note:
      "Projeto demonstrativo, sem integração com pagamentos reais ou confirmação efetiva de agendamentos.",
    technologies: ["React", "JavaScript", "Supabase", "Mobile"],
    url: "https://clinaf.vercel.app/",
  },
];