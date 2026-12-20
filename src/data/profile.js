// Dados pessoais e textos do "Sobre". Campos com { pt, en } mudam com o idioma.
export const profile = {
  name: 'Arthur Cintra de Lacerda',
  shortName: 'Arthur Cintra',
  email: 'acintra504@gmail.com',
  photo: 'avatar.webp',
  photoSmall: 'avatar-240.webp',
  siteRepo: 'https://github.com/ThurCintra/arthur-cintra',
  location: { pt: 'Franca, SP, Brasil', en: 'Franca, SP, Brazil' },
  languages: {
    pt: 'Português (nativo) e inglês (intermediário)',
    en: 'Portuguese (native) and English (intermediate)',
  },
  focus: {
    pt: 'Inteligência artificial e cibersegurança',
    en: 'Artificial intelligence and cybersecurity',
  },
  education: {
    pt: 'Técnico em Desenvolvimento de Sistemas (SENAI). Ciência da Computação (Uni-Facef) a partir de 2027.',
    en: 'Systems Development Technician (SENAI). Computer Science (Uni-Facef) starting in 2027.',
  },
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/ThurCintra', user: 'ThurCintra' },
    { id: 'gitlab', label: 'GitLab', url: 'https://gitlab.com/ThurCintra', user: 'ThurCintra' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/arthur-cintra-46b680329/',
      user: 'arthur-cintra',
    },
  ],
  about: {
    pt: [
      'Sou de Franca (SP) e estou terminando o curso Técnico em Desenvolvimento de Sistemas no SENAI, com conclusão em dezembro de 2026. Pelo meu desempenho no curso, fui selecionado para ser Aprendiz Técnico na Seara, onde estou desde outubro de 2025.',
      'Em fevereiro de 2027 começo Ciência da Computação no Uni-Facef. Gosto de entender como as coisas funcionam por baixo: do sensor de temperatura da placa-mãe até a API que entrega o dado para o celular.',
      'Meus maiores interesses são inteligência artificial e cibersegurança. Uso IA generativa (Claude, OpenCode, ChatGPT) no dia a dia do desenvolvimento e procuro uma vaga onde eu trabalhe com tecnologia o tempo todo, seja em desenvolvimento, hardware, automação ou e-commerce.',
    ],
    en: [
      "I'm from Franca, Brazil, and I'm finishing the Systems Development technical course at SENAI, graduating in December 2026. Because of my performance in the course, I was selected as a Technical Apprentice at Seara, where I've been since October 2025.",
      'In February 2027 I start a Computer Science degree at Uni-Facef. I like to understand how things work under the hood: from the motherboard temperature sensor to the API that delivers that data to a phone.',
      'My main interests are artificial intelligence and cybersecurity. I use generative AI (Claude, OpenCode, ChatGPT) in my daily development work, and I am looking for a role where I work with technology all the time: development, hardware, automation or e-commerce.',
    ],
  },
}
