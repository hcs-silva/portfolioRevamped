import React, {useState, type FormEvent} from 'react'
import {useTranslation} from 'react-i18next'

export default function Contact({email}: {email:string}) {
  const {t}=useTranslation()
  const [status,setStatus]=useState<'idle'|'sending'|'sent'|'failed'>('idle')
  const busy=status==='sending'

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(busy) return
    const form=event.currentTarget
    const body=new URLSearchParams()
    new FormData(form).forEach((value,key)=>body.append(key,String(value)))
    setStatus('sending')
    try {
      const response=await fetch('/',{method:'POST',body})
      if(!response.ok) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return <section id="contacto">
    <div>
      <h2>{t('contact')}</h2>
      <a href={'mailto:'+email}>{email}</a>
      <p>{t('notice')}</p>
    </div>
    <form name="contact" method="post" action="/" onSubmit={submit}
      onChange={()=>{if(!busy)setStatus('idle')}}>
      <input type="hidden" name="form-name" value="contact"/>
      <label hidden>Leave empty<input name="bot-field" autoComplete="off"/></label>
      <label>{t('name')}<input name="name" autoComplete="name" required maxLength={100} readOnly={busy}/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} readOnly={busy}/></label>
      <label>{t('message')}<textarea name="message" rows={5} required maxLength={4000} readOnly={busy}/></label>
      <button className="button" disabled={busy}>{t(busy?'sending':'send')}</button>
      <div role="status">{status==='sent'||status==='failed'?t(status):''}</div>
    </form>
  </section>
}
