import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'

const resources={
 en:{translation:{name:'Name',message:'Message',send:'Send message',sending:'Sending…',sent:'Message sent. Thank you!',failed:'Could not send your message. Please try again or email me directly.',notice:'Netlify Forms stores your name, email and message so I can reply.',about:'About',bioTitle:'About me',stack:'Technical stack',cert:'Certifications',bio:'Before writing software, I worked with two very different kinds of records. In the Portuguese Army, I organised patient files. At Friopesca, I tracked stock in cold storage. I was still working there when I enrolled at Ironhack in Aveiro.',title:'Portfolio',language:'Language',projects:'Projects',experience:'Experience',skills:'Skills',contact:'Contact',view:'View projects',cv:'Download CV',selected:'Selected projects',open:'Open project',data:'Data',top:'Back to top',diagram:'Three-layer architecture with React, Node.js and MongoDB'}},
 pt:{translation:{name:'Nome',message:'Mensagem',send:'Enviar mensagem',sending:'A enviar…',sent:'Mensagem enviada. Obrigado!',failed:'Não foi possível enviar a mensagem. Tenta novamente ou contacta-me por email.',notice:'O Netlify Forms guarda o teu nome, email e mensagem para que eu possa responder.',about:'Sobre',bioTitle:'Sobre mim',stack:'Tecnologias',cert:'Certificações',bio:'Antes de começar a programar, trabalhei com dois tipos de registos muito diferentes. No Exército Português, organizava processos clínicos. Na Friopesca, controlava o stock em câmara frigorífica. Ainda trabalhava lá quando comecei o curso da Ironhack em Aveiro.',title:'Portfólio',language:'Idioma',projects:'Projetos',experience:'Percurso',skills:'Competências',contact:'Contacto',view:'Ver projetos',cv:'Descarregar CV',selected:'Projetos selecionados',open:'Abrir projeto',data:'Dados',top:'Voltar ao início',diagram:'Arquitetura em três camadas com React, Node.js e MongoDB'}}
}
let lng='en'
try {if(localStorage.getItem('language')==='pt') lng='pt'} catch {}
i18n.on('languageChanged',lang=>{
 document.documentElement.lang=lang==='pt'?'pt-PT':lang
 document.title='Hernâni Silva · Full-stack Developer · '+i18n.t('title')
 try {localStorage.setItem('language',lang)} catch {}
})
void i18n.use(initReactI18next).init({resources,lng,fallbackLng:'en',interpolation:{escapeValue:false}})

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: typeof resources.en
    strictKeyChecks: true
  }
}
