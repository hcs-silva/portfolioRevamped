import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      title: "Portfolio",
      language: "Language",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      view: "View projects",
      cv: "Download CV",
      selected: "Selected projects",
      open: "Open project",
      data: "Data",
      top: "Back to top",
      diagram: "Three-layer architecture with React, Node.js and MongoDB",
    },
  },
  pt: {
    translation: {
      title: "Portfólio",
      language: "Idioma",
      projects: "Projetos",
      experience: "Percurso",
      skills: "Competências",
      contact: "Contacto",
      view: "Ver projetos",
      cv: "Descarregar CV",
      selected: "Projetos selecionados",
      open: "Abrir projeto",
      data: "Dados",
      top: "Voltar ao início",
      diagram: "Arquitetura em três camadas com React, Node.js e MongoDB",
    },
  },
};
let lng = "en";
try {
  if (localStorage.getItem("language") === "pt") lng = "pt";
} catch {}
i18n.on("languageChanged", (lang) => {
  document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
  document.title = "Hernâni Silva · Full-stack Developer · " + i18n.t("title");
  try {
    localStorage.setItem("language", lang);
  } catch {}
});
void i18n
  .use(initReactI18next)
  .init({
    resources,
    lng,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
