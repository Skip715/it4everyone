'use client'

import { useState } from 'react'
import Icon from './site/Icons'
import { BtnChip } from './site/Btn'

const details = [
  { icon: 'pin', label: 'Registered address', value: 'Flat 1 Chestnut Court, 127 Richmond Road, Kingston Upon Thames, Surrey, England KT2 5BX' },
  { icon: 'phone', label: 'Phone', value: '+34 674 366 113', href: 'tel:+34674366113' },
  { icon: 'mail', label: 'Email', value: 'sraper@it4eo.co.uk', href: 'mailto:sraper@it4eo.co.uk' },
  { icon: 'globe', label: 'Website', value: 'www.it4eo.co.uk' },
]

export default function ContactSection() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '', procurement: 'Outright purchase', devices: '1-10 devices' })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email and requirements.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3961e3d9-4ace-4a7a-b7bf-846903b790ee',
          subject: `IT4Everyone Enquiry from ${form.name} - ${form.company}`,
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          procurement: form.procurement,
          devices: form.devices,
          message: form.message,
        }),
      })
      const result = await res.json()
      if (result.success) setSent(true)
      else setError('Something went wrong sending your enquiry. Please try again or email us directly.')
    } catch {
      setError('Something went wrong sending your enquiry. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rd">
      <section className="band ct" id="contact" data-hd="light">
        <div className="wrap">
          <div>
            <p className="eb">Get in touch</p>
            <h2 className="rv"><span className="ln"><span>Request a tailored</span></span><span className="ln"><span style={{ color: 'var(--blue)' }}>proposal.</span></span></h2>
            <p className="lead up">Tell us about your technology roadmap and we&apos;ll prepare a fully customised procurement proposal — from a single device to a full enterprise rollout.</p>
            <div className="det" id="det">
              {details.map(d => (
                <div key={d.label}>
                  <i style={{ color: '#fff' }}><Icon name={d.icon} size={22} /></i>
                  <div><small>{d.label}</small>{d.href ? <a href={d.href}><span>{d.value}</span></a> : <span>{d.value}</span>}</div>
                </div>
              ))}
            </div>
          </div>

          {sent ? (
            <div className="sheet sent-box">
              <h3>Enquiry sent!</h3>
              <p>Thank you — we&apos;ll be in touch within one business day.</p>
            </div>
          ) : (
            <form className="sheet" onSubmit={handleSubmit} noValidate>
              <h3>Send an enquiry</h3>
              <div className="two">
                <label>Name<input name="name" required autoComplete="name" value={form.name} onChange={handleChange} /></label>
                <label>Company<input name="company" autoComplete="organization" value={form.company} onChange={handleChange} /></label>
              </div>
              <div className="two">
                <label>Email<input name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} /></label>
                <label>Phone<input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} /></label>
              </div>
              <div className="two">
                <label>Procurement model
                  <select name="procurement" value={form.procurement} onChange={handleChange}>
                    <option>Outright purchase</option><option>Leasing / subscription</option><option>Flexible model</option>
                  </select>
                </label>
                <label>Number of devices
                  <select name="devices" value={form.devices} onChange={handleChange}>
                    <option>1-10 devices</option><option>11-50 devices</option><option>51-200 devices</option><option>200+ devices</option>
                  </select>
                </label>
              </div>
              <label>Your requirements<textarea name="message" rows={4} required placeholder="What hardware are you looking to procure? How many devices?" value={form.message} onChange={handleChange} /></label>
              <button className="btn bl" type="submit" disabled={loading} style={{ justifySelf: 'start' }}>
                {loading ? 'Sending…' : 'Send enquiry — get a proposal'}<BtnChip />
              </button>
              {error && <p className="err" role="alert">{error}</p>}
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
