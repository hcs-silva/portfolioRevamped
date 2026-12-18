import './languages'
import { useTranslation } from 'react-i18next'
import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.scss'
import { profile, english } from './profile'

function Stack() {
  const { t } = useTranslation()
  return <svg viewBox="0 0 540 460" role="img" aria-label={t('diagram')}>
    <defs>
      <pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#bcbab1" /></pattern>
      <pattern id="stripe" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M2 0V5" stroke="#151515" /></pattern>
    </defs>
    <rect width="540" height="460" fill="url(#grid)" />
    <path d="M22 22h16m-8-8v16M510 422h16m-8-8v16M22 422h16m-8-8v16M510 22h16m-8-8v16" stroke="black" />
    <g stroke="#191916" strokeWidth="1.7" strokeLinejoin="round">
      {[2, 1, 0].map(i => <g key={i} transform={'translate(246 ' + (115 + i * 99) + ')'}>
        <path d="M-163 0v19L0 108l163-89V0" fill={['#dad8cd', '#ec440f', '#31312e'][i]} />
        <path d="M0 89v19l163-89V0Z" fill="url(#stripe)" />
        <path d="M0-89 163 0 0 89-163 0Z" fill={['#faf9f2', '#ff5825', '#22221f'][i]} />
        {i === 0 && <g transform="matrix(1 .54 -1 .54 0 0)" strokeWidth="9" fill="none"><path d="M-24-21-46 0-24 21M24-21 46 0 24 21M9-34-9 34" /></g>}
        {i === 1 && <path d="M-128 25 0 95" strokeDasharray="3 5" />}
        {[0, 1, 2].map(j => <circle key={j} cx={-146 + j * 10} cy={18 + j * 5.5} r="2" fill={i === 2 ? '#ff602b' : 'black'} stroke="none" />)}
        <path d="M140-13l40-28h95" strokeWidth="1" fill="none" /><circle cx="140" cy="-13" r="3" />
        <text x="185" y="-50" stroke="none" fontSize="13">{['REACT', 'NODE.JS', 'MONGODB'][i]}</text>
      </g>)}
      <path d="M83 135v77m0 22v77M409 135v77m0 22v77M246 223v77m0 22v77" strokeDasharray="4 5" strokeWidth="1" />
    </g></svg>
}
function App() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'pt' ? 'pt' : 'en'
  const [profiles, set] = useState({ en: english, pt: profile })
  const p = profiles[lang]
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/profile?lang=' + lang, { signal: controller.signal })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => set(prev => ({ ...prev, [lang]: data }))).catch(() => { })
    return () => controller.abort()
  }, [lang])
  return <main>
    <header><a className="brand" href="#inicio"><span aria-hidden="true"></span>{p.name}</a><nav><a href="#projetos">{t('projects')}</a><a href="#percurso">{p.experience.length ? t('experience') : t('skills')}</a></nav><div className="languages" role="group" aria-label={t('language')}>
      {['en', 'pt'].map(code => <button key={code} lang={code} aria-label={code === 'en' ? 'English' : 'Português'} aria-pressed={lang === code} onClick={() => i18n.changeLanguage(code)}>{code.toUpperCase()}</button>)}
    </div><a className="contact" href="#contacto">{t('contact')}</a></header>
    <section id="inicio"><div><small><b /> AVEIRO, PT &nbsp; / &nbsp; MERN + TYPESCRIPT</small>
      <h1>Full-stack<br />Developer<em>.</em></h1><p>{p.intro}</p>
      <div className="actions"><a className="button" href="#projetos">{t('view')} <strong>↓</strong></a>{p.cv ? <a href={p.cv} download>{t('cv')} ↓</a> : <a href="#percurso">{t('experience')} ↘</a>}</div></div><Stack /></section>
    <section id="projetos"><h2>{t('selected')}<sup>({String(p.projects.length).padStart(2, '0')})</sup></h2>
      {p.projects.map((x, i) => <details key={x.name}><summary><small>0{i + 1} /</small><h3>{x.name}</h3><span>{x.tech}</span></summary><p>{x.detail} {x.url && <a href={x.url}>{t('open')}</a>}</p></details>)}</section>
    <section id="percurso"><h2>{p.experience.length ? t('experience') : t('skills')}</h2>
      {p.experience.map(e => <article key={e.period + e.company}><small>{e.period}</small><h3>{e.role} · {e.company}</h3><p>{e.description}</p></article>)}
      <div className="skills">{['Frontend / React, TypeScript, Sass', 'Backend / Node.js, Express', t('data') + ' / MongoDB'].map(s => <div key={s}><small>{s.split(' / ')[0]}</small><h3>{s.split(' / ')[1]}</h3></div>)}</div></section>
    <footer id="contacto"><h2>{t('contact')}</h2><a href="https://github.com/hcs-silva">GitHub</a>{p.email ? <a href={'mailto:' + p.email}>{p.email}</a> : <span>Hernâni Carvalho da Silva</span>} {p.linkedin && <a href={p.linkedin}>LinkedIn</a>}<a href="#inicio">{t('top')} ↑</a></footer>
  </main>
}
createRoot(document.getElementById('root')!).render(<App />)
