'use strict';

// English lives in the HTML (works without JS and for search engines).
// Spanish lives here; English is read from the page on load so both stay in sync.

const es = {
  "title": "Javier Herrero Pérez, científico de datos",
  "tagline": "Científico de datos en Whizdom.ai, físico de formación.",
  "location": "Salamanca, España",
  "lede": "Científico de datos con formación en Física y un enfoque práctico: uso el machine learning, los agentes y la ingeniería de datos para resolver problemas reales con impacto en la industria. He llevado modelos de churn, sistemas de recomendación y agentes con LLM desde la definición del problema y la calidad del dato hasta servicios probados, evaluados siempre frente a una referencia sencilla. Terminando el Máster en Ciencia de Datos y buscando seguir construyendo productos con modelos de lenguaje y sistemas agénticos.",
  "cv": "CV (PDF)",

  "proj.title": "Proyectos",
  "l.code": "Código en GitHub",
  "l.report": "Informe (PDF)",
  "l.slides": "Presentación (PDF)",

  "p.nlp.meta": "may 2026, máster, equipo de 7",
  "p.nlp.t": "Clickbait en la prensa española",
  "p.nlp.d": "Compara cada titular con el texto de su noticia en nueve medios españoles, con embeddings y modelos de temas. Un agente con LangChain extrae titulares nuevos y los etiqueta por su cuenta.",

  "p.cal.meta": "mar 2026, máster, equipo de 2",
  "p.cal.d": "Estima las calorías de un plato a partir de una foto. Un modelo de visión y lenguaje identifica los alimentos y sus cantidades, los nutrientes salen de la base de datos del USDA y lo consumido en el día se compara con el objetivo del usuario.",

  "p.lal.meta": "feb 2026, máster",
  "p.lal.t": "¿Sube la formación laboral los ingresos?",
  "p.lal.d": "Análisis causal de los datos de Lalonde. La comparación directa sugiere que el programa reduce los ingresos porque los grupos no son comparables; el propensity score y el trimming corrigen el solapamiento antes de estimar el efecto.",
  "p.lal.r": "Efecto estimado: unos +2.200 USD en los ingresos de 1978",

  "p.tel.meta": "ene 2026, proyecto individual",
  "p.tel.t": "Abandono de clientes de telecomunicaciones",
  "p.tel.d": "Clasificador de abandono que usa como variables las anomalías de facturación, sacadas de los residuos de una regresión. Un ensemble por votación con umbral ajustado permite al negocio elegir entre precisión y recall.",

  "p.por.meta": "ene 2026, máster",
  "p.por.t": "Optimización de carteras con AutoARIMA",
  "p.por.d": "Predicciones a un paso para cinco activos, sin sesgo de anticipación, que alimentan carteras de media-varianza y de utilidad logarítmica.",
  "p.por.r": "Máxima nota de la asignatura",

  "p.aed.meta": "oct – dic 2025, máster, proyecto en grupo",
  "p.aed.t": "Brecha de género en el mercado laboral español",
  "p.aed.d": "Análisis exploratorio de la actividad y el paro en España por sexo y grupo de edad desde 2006, con gráficos animados que muestran cómo cambia la brecha con el tiempo.",

  "exp.title": "Experiencia",
  "exp.w.when": "ago 2026 – feb 2027",
  "exp.w.org": "Whizdom.ai, en remoto, Chipre",
  "exp.w.1": "<strong>Predicción de churn:</strong> mejoré la predicción de churn en AUC&#8209;ROC +0,10 a 0,12, aumentando la captación de jugadores de alto valor.",
  "exp.w.2": "<strong>Calidad del dato y catálogo:</strong> detecté y solucioné problemas en datos de producción y participé en la creación y construcción de un catálogo de datos para el equipo.",
  "exp.w.3": "<strong>Búsqueda personalizada de juegos:</strong> mejoré el sistema de recomendaciones personales entre 1,8 y 2,3 veces, proponiendo arquitecturas para cumplir el RGPD.",
  "exp.a.when": "jul – ago 2024",
  "exp.a.role": "Prácticas en ciencia de datos",
  "exp.a.org": "AIR Institute, España",
  "exp.a.summary": "Machine learning aplicado sobre datos de sensores ambientales y transcripciones de entrevistas: clasificación, NLP y explicabilidad de modelos.",

  "edu.title": "Formación",
  "edu.msc.when": "sept 2025 – hoy",
  "edu.msc": "Máster en Ciencia de Datos",
  "edu.msc.org": "Universidad de Valencia",
  "edu.bsc": "Grado en Física",
  "edu.bsc.org": "Universidad de Salamanca",

  "skills.title": "Herramientas",
  "skills.prog": "Programación",
  "skills.data": "Datos",
  "skills.lang": "Idiomas",
  "skills.lang.d": "Español (nativo), inglés (B1+, certificado oficial)",

  "exp.w.4": "<strong>Búsqueda agéntica:</strong> agente con herramientas tipadas, router de juego responsable y controles contra juegos inventados. Unas 6 veces la precisión del modelo anterior y un 47 % menos de tokens.",
  "skills.meth": "Métodos",
  "skills.meth.d": "análisis de supervivencia, learning to rank, inferencia causal, validación temporal",
  "skills.llm": "LLMs y agentes",
  "skills.dev": "Desarrollo",
  "skills.dev.d": "Git y GitHub, pytest, uv, Make, Linux",
  "footer": "Actualizado en noviembre de 2026."
};

const CV = {
  en: "./out/Javier_Herrero_Pérez_CV.pdf",
  es: "./out/Javier_Herrero_Pérez_CV_ES.pdf"
};

const nodes = document.querySelectorAll('[data-i18n]');
const labels = document.querySelectorAll('[data-i18n-label]');
const en = { title: document.title };
nodes.forEach(el => { en[el.dataset.i18n] = el.innerHTML; });
labels.forEach(el => { en[el.dataset.i18nLabel] = el.getAttribute('aria-label'); });
const dict = { en, es };

function setLang(lang, remember) {
  const t = dict[lang] || en;
  nodes.forEach(el => {
    const value = t[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  labels.forEach(el => {
    const value = t[el.dataset.i18nLabel];
    if (value !== undefined) { el.setAttribute('aria-label', value); el.title = value; }
  });
  document.title = t.title;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-cv]').forEach(a => { a.href = CV[lang]; });
  document.querySelectorAll('[data-lang]').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  if (remember) {
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }
  }
}

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'es' || fromUrl === 'en') return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) { /* storage unavailable */ }
  return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
}

document.querySelectorAll('[data-lang]').forEach(b => {
  b.addEventListener('click', () => setLang(b.dataset.lang, true));
});

setLang(initialLang());
