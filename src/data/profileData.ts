/**
 * Dados centralizados do portfólio
 * Estrutura otimizada para ser atemporal e não precisar de atualizações frequentes
 *
 */

interface ExperienceStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  infrastructure?: string[];
  tools?: string[];
  methodologies?: string[];
}

export interface Experience {
  company: string;
  companyUrl: string;
  role?: string;
  roleKey?: string;
  period?: string;
  periodKey?: string;
  description?: string;
  descriptionKey?: string;
  stacks: ExperienceStack;
}

export interface Education {
  institution: string;
  degree: string;
  degreeKey?: string;
  period: string;
  periodKey?: string;
}

export interface Language {
  name: string;
  nameKey?: string;
  proficiency: string;
  proficiencyKey?: string;
}

export interface ProfileData {
  name: string;
  location: string;
  experiences: Experience[];
  education: Education[];
  languages: Language[];
  skills: string[];
}

export const profileData: ProfileData = {
  // Informações básicas
  name: "Breno Santana",
  location: "Rio de Janeiro, Brasil",

  // Experiências profissionais, da mais recente para a mais antiga
  experiences: [
    {
      company: "Globo",
      companyUrl: "https://www.globo.com",
      roleKey: "experience.globo.junior.role",
      periodKey: "experience.periods.globoJunior",
      descriptionKey: "experience.globo.junior.description",
      stacks: {
        frontend: ["React.js", "JavaScript", "TypeScript"],
        backend: ["Golang", "API REST"],
        tools: ["Git", "JIRA", "VS Code"],
        methodologies: ["Agile", "Scrum"],
      },
    },
    {
      company: "Globo",
      companyUrl: "https://www.globo.com",
      roleKey: "experience.globo.intern.role",
      periodKey: "experience.periods.globoIntern",
      descriptionKey: "experience.globo.intern.description",
      stacks: {
        frontend: ["React.js", "JavaScript", "TypeScript"],
        backend: ["API REST", "Serviços web"],
        tools: ["Git", "JIRA", "Bitbucket", "VS Code"],
        methodologies: ["Agile", "Scrum", "Kanban"],
      },
    },
    {
      company: "Ducke: Excelência em Tecnologia",
      companyUrl: "https://www.ducke.com.br",
      roleKey: "experience.ducke.role",
      periodKey: "experience.periods.ducke",
      descriptionKey: "experience.ducke.description",
      stacks: {
        backend: ["Java", "iDempiere ERP"],
        database: ["PostgreSQL", "SQL"],
        infrastructure: ["AWS", "Git", "GitHub", "GitLab"],
        tools: ["VS Code", "Eclipse", "Trello", "JIRA"],
        methodologies: ["Agile", "Scrum", "Kanban"],
      },
    },
    {
      company: "Entregue Comércio e Serviços Ltda",
      companyUrl: "#",
      roleKey: "experience.entregue.role",
      periodKey: "experience.periods.entregue",
      descriptionKey: "experience.entregue.description",
      stacks: {
        backend: ["Java", "iDempiere ERP"],
        database: ["PostgreSQL", "SQL"],
        infrastructure: ["AWS", "Git"],
        tools: ["Eclipse", "DBeaver", "PhpMyAdmin"],
        methodologies: ["Agile", "Scrum"],
      },
    },
  ],

  education: [
    {
      institution: "Universidade do Estado do Rio de Janeiro",
      degree: "Bacharelado",
      degreeKey: "education.degrees.bachelors",
      period: "Ago 2023 - Jul 2027",
      periodKey: "education.periods.bachelors",
    },
    {
      institution: "Firjan Senai Barra do Piraí",
      degree: "Ensino Técnico",
      degreeKey: "education.degrees.technical",
      period: "Fev 2022 - Jul 2023",
      periodKey: "education.periods.technical",
    },
    {
      institution: "Firjan Senai Barra do Piraí",
      degree: "Operador de Computador",
      degreeKey: "education.degrees.computerOperator",
      period: "Jun 2021 - Mar 2022",
      periodKey: "education.periods.computerOperator",
    },
    {
      institution: "Colégio Estadual Professor José Antônio Maia Vinagre",
      degree: "Colegial",
      degreeKey: "education.degrees.highSchool",
      period: "Fev 2020 - Dez 2022",
      periodKey: "education.periods.highSchool",
    },
  ],

  languages: [
    {
      name: "Português",
      nameKey: "education.languageNames.portuguese",
      proficiency: "Nativo ou bilíngue",
      proficiencyKey: "education.proficiency.native",
    },
    {
      name: "English",
      nameKey: "education.languageNames.english",
      proficiency: "Proficiência profissional",
      proficiencyKey: "education.proficiency.professional",
    },
  ],

  // Tecnologias selecionadas para o portfólio
  skills: [
    "React.js",
    "TypeScript",
    "JavaScript",
    "Go",
    "Java",
    "PostgreSQL",
    "Godot 4",
    "GDScript",
    "Three.js",
    "WebGL",
    "C / Raylib",
    "Git",
  ],
};
