'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { MessageCircle, Mail, Smartphone, Phone, Check, Send, Loader2, MessageSquare } from 'lucide-react'
import { Reveal } from './reveal'

const WHATSAPP_NUMBER = '250781087745'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      setErrorMsg('Please fill in all fields.')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    try {
      const emailBody = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
      const subject = 'New Message - The Breeze of the Forest'
      const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=mugaboan@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`

      window.open(mailtoLink, '_blank')

      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setErrorMsg('Could not open Gmail. Please try again.')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" className="relative bg-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        {/* Online payment */}
        <Reveal>
          <div className="mb-12 overflow-hidden rounded-[24px] border border-[#34382a] bg-gradient-to-br from-[#39372a] to-[#24271f] text-cream shadow-[0_15px_38px_rgba(35,30,23,.12)]">
            <div className="grid items-center gap-5 p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
              <span className="inline-flex mx-auto h-14 w-14 items-center justify-center rounded-full bg-[#F4C542]/15 text-[#F4C542]">
                <Smartphone className="h-8 w-8" />
              </span>

              <div className="text-center md:text-left">
                <h3 className="font-serif text-2xl font-semibold">
                  Pay Securely Online
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">
                  Pay for your order securely online using Pesapal. Choose from the payment methods
                  available for your location.
                </p>
              </div>

              <div className="flex justify-center md:justify-end">
                <motion.a
                  href="/new-books"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center justify-center rounded-full bg-[#F4C542] px-7 py-3 font-semibold text-black shadow-md shadow-yellow-500/15"
                >
                  PAY FOR THE BOOK
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9d7210]">
              Get Your Copy
            </span>

            <h2 className="mt-4 text-[1.9rem] font-extrabold leading-tight text-balance text-black sm:text-[2.4rem] tracking-[-0.045em]">
              Order &amp; Pay with Ease
            </h2>

            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Pay securely online with Pesapal, or reach out to order and arrange a bulk purchase
              for individuals, learning centers, organizations, and communities.
            </p>

            <div className="mt-7 inline-block rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-3 sm:px-8 sm:py-4">
              <p className="font-serif text-lg font-semibold leading-snug tracking-tight text-black sm:text-xl">
                <Phone className="mr-2 inline-block h-6 w-6 text-[#D4A017]" aria-hidden="true" /> <span className="text-black">Contact us</span> to get the price and details
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal>
            <motion.a
              href="sms:+250781087745"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex h-full flex-col items-start gap-4 rounded-[22px] border border-[#e9e3d9] bg-white p-6 shadow-[0_8px_24px_rgba(35,30,23,.06)]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/15 text-[#D4A017]">
                <MessageCircle className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-black">Text to Order</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Send us a text and we&apos;ll help you order your copy.
                </p>
              </div>
              <p className="mt-auto font-serif text-lg font-semibold text-black">
                (+250) 781 087 745
              </p>
            </motion.a>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20I%20would%20like%20to%20order%20The%20Breeze%20of%20the%20Forest`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex h-full flex-col items-start gap-4 rounded-[22px] border border-[#e9e3d9] bg-white p-6 shadow-[0_8px_24px_rgba(35,30,23,.06)]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/15 text-[#D4A017]">
                <MessageSquare className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-black">Message on WhatsApp</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Chat with us directly on WhatsApp for quick replies.
                </p>
              </div>
              <p className="mt-auto font-serif text-lg font-semibold text-black">
                (+250) 781 087 745
              </p>
            </motion.a>
          </Reveal>

          <Reveal delay={0.2}>
            <motion.a
              href="mailto:mugaboan@gmail.com?subject=Bulk%20Purchase%20-%20The%20Breeze%20of%20the%20Forest"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex h-full flex-col items-start gap-4 rounded-[22px] border border-[#e9e3d9] bg-white p-6 shadow-[0_8px_24px_rgba(35,30,23,.06)]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/15 text-[#D4A017]">
                <Mail className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-black">Bulk Purchase</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Ordering in bulk? Contact us for special rates and arrangements.
                </p>
              </div>
              <p className="mt-auto w-full min-w-0 break-words font-sans text-[clamp(1rem,1.35vw,1.125rem)] font-semibold leading-snug tracking-tight text-black [overflow-wrap:anywhere]">
                mugaboan@gmail.com
              </p>
            </motion.a>
          </Reveal>
        </div>

        {/* Message form */}
        <Reveal delay={0.15}>
          <div className="mt-6 rounded-[22px] border border-[#e9e3d9] bg-white p-6 shadow-[0_8px_24px_rgba(35,30,23,.06)] md:p-10">
            <div className="mb-6 text-center">
              <h3 className="font-serif text-2xl font-semibold text-black">Send Us a Message</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in the form and we&apos;ll get back to you as soon as we can.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-black">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Enter your full name"
                    className="rounded-xl border border-border bg-[#faf8f3] px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-[#D4A017] focus:ring-2 focus:ring-[#F4C542]/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-black">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="Enter your email address"
                    className="rounded-xl border border-border bg-[#faf8f3] px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-[#D4A017] focus:ring-2 focus:ring-[#F4C542]/30"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-black">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="I'd like to order a copy of The Breeze of the Forest..."
                  className="resize-y rounded-xl border border-border bg-[#faf8f3] px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-[#D4A017] focus:ring-2 focus:ring-[#F4C542]/30"
                />
              </div>

              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                <p
                  className={`text-sm ${
                    status === 'sent'
                      ? 'text-[#D4A017]'
                      : status === 'error'
                        ? 'text-destructive'
                        : 'text-muted-foreground'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'sending'
                    ? 'Opening Gmail…'
                    : status === 'sent'
                      ? 'Gmail is open! Send your message directly.'
                      : status === 'error'
                        ? errorMsg
                        : 'Opens Gmail to send directly'}
                </p>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={status === 'sending' ? undefined : { scale: 1.04 }}
                  whileTap={status === 'sending' ? undefined : { scale: 0.96 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4C542] px-8 py-3 font-semibold text-black shadow-lg shadow-forest/25 disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : status === 'sent' ? (
                    <Check className="h-5 w-5 text-[#D4A017]" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                  {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send Message'}
                </motion.button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
