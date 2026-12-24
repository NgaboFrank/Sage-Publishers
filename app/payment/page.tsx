'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, CreditCard, Loader2, Minus, Phone, Plus, X } from 'lucide-react'

type Book = { id: string; title: string; author: string | null; description?: string | null; price: number; currency: string; cover_url: string | null }
type PaymentMethod = 'bk' | 'card'
const BK_PAY_CODE = '11580000'

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const formatPrice = (amount: number, currency = 'RWF') => `${currency || 'RWF'} ${new Intl.NumberFormat('en-RW', { maximumFractionDigits: 2 }).format(amount)}`

function bookArtwork(book: Book | undefined) {
  if (!book) return { cover: '', description: '' }
  const title = normalize(book.title)
  if (title.includes('breeze')) return { cover: '/book-cover.jpeg', description: 'Meet Mani, a little bird with big questions and a brave heart, on a beautifully illustrated forest adventure.' }
  if (title.includes('contes')) return { cover: '/animal-tales-fr.jpeg', description: 'Des histoires sauvages sous un magnifique ciel africain.' }
  if (title.includes('animal tales')) return { cover: '/animal-tales.webp', description: 'Wild stories beneath a beautiful African sky, full of wonder and adventure.' }
  return { cover: '', description: '' }
}

export default function PaymentPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', bookId: '', amount: '', quantity: 1 })
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bk')
  const [loading, setLoading] = useState(false)
  const [loadingBooks, setLoadingBooks] = useState(true)
  const [error, setError] = useState('')
  const [bookError, setBookError] = useState('')
  const [failedCover, setFailedCover] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)

  const selected = books.find(book => book.id === form.bookId)
  const artwork = bookArtwork(selected)
  const preferredCover = selected?.cover_url || artwork.cover
  const cover = preferredCover && preferredCover !== failedCover ? preferredCover : artwork.cover
  const currency = selected?.currency || 'RWF'
  const unitPrice = Number(selected?.price) || 0
  const total = unitPrice * form.quantity
  const canCheckout = Boolean(selected && Number.isFinite(total) && total > 0)

  useEffect(() => {
    let active = true
    fetch('/api/books', { cache: 'no-store' }).then(async response => {
      const data = await response.json()
      if (!response.ok || !Array.isArray(data.books)) throw new Error('Unable to load available books.')
      return data.books as Book[]
    }).then(loaded => {
      if (!active) return
      setBooks(loaded)
      const requested = new URLSearchParams(window.location.search).get('book')
      const wanted = normalize(requested || '')
      const match = requested
        ? loaded.find(book => normalize(book.id) === wanted || normalize(book.title) === wanted)
          || loaded.find(book => {
            const title = normalize(book.title)
            return (wanted.includes('breeze') && title.includes('breeze')) || (wanted.includes('contes') && title.includes('contes')) || (wanted.includes('animal tales') && title.includes('animal tales'))
          })
        : loaded[0]
      if (match) {
        setForm(current => ({ ...current, bookId: match.id, amount: Number(match.price) > 0 ? String(Number(match.price) * current.quantity) : '' }))
        if (match.currency && match.currency !== 'RWF') setPaymentMethod('card')
      } else if (requested) {
        setBookError('This book is not currently available to order. Please choose another book.')
      } else if (!loaded.length) {
        setBookError('No books are currently available to order.')
      }
    }).catch(() => { if (active) setBookError('Unable to load available books. Please refresh and try again.') })
      .finally(() => { if (active) setLoadingBooks(false) })
    return () => { active = false }
  }, [])

  function selectBook(id: string) {
    const book = books.find(item => item.id === id)
    setForm(current => ({ ...current, bookId: id, amount: book && Number(book.price) > 0 ? String(Number(book.price) * current.quantity) : '' }))
    setError('')
    setBookError('')
    setFailedCover('')
    if (book?.currency && book.currency !== 'RWF') setPaymentMethod('card')
  }

  function selectQuantity(delta: number) {
    setForm(current => {
      const quantity = Math.min(100, Math.max(1, current.quantity + delta))
      const book = books.find(item => item.id === current.bookId)
      return { ...current, quantity, amount: book && Number(book.price) > 0 ? String(Number(book.price) * quantity) : '' }
    })
  }

  function updateField(field: 'name' | 'phone' | 'email', value: string) {
    setForm(current => ({ ...current, [field]: value }))
  }

  function openCheckout() {
    if (!canCheckout) return
    setError('')
    dialogRef.current?.showModal()
  }

  function closeCheckout() {
    if (!loading) dialogRef.current?.close()
  }

  async function handlePayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading || !canCheckout) return
    if (!form.name.trim() || !form.phone.trim() || (paymentMethod === 'card' && !form.email.trim())) {
      setError('Please enter your required contact details.')
      return
    }
    setError('')
    if (paymentMethod === 'bk') {
      if (currency !== 'RWF') { setError('Please choose card payment for this currency.'); return }
      window.location.href = `tel:*182*8*1*${BK_PAY_CODE}*${Math.round(total)}#`
      return
    }
    setLoading(true)
    try {
      const response = await fetch('/api/pesapal/pay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, amount: String(total) }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to start the payment.')
      if (!data.redirect_url) throw new Error('The payment provider did not return a payment URL.')
      window.location.href = data.redirect_url
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start the payment.')
      setLoading(false)
    }
  }

  const fieldClass = 'w-full rounded-xl border border-white/15 bg-[#272622] px-4 py-3 text-sm text-white placeholder:text-[#a9a49a] outline-none focus:border-[#F4C542] focus:ring-2 focus:ring-[#F4C542]/25'

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#131813] px-4 pb-14 pt-6 text-[#fffdf7] sm:px-8 sm:pb-20 sm:pt-10 lg:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {cover && <img src={cover} alt="" className="absolute left-0 top-0 h-[640px] w-full scale-110 object-cover opacity-25 blur-[64px]" />}
        <div className="absolute inset-0 bg-gradient-to-b from-[#142019]/30 via-[#131813]/90 to-[#131813]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-7 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-10 lg:gap-12">
          <div className="min-w-0">
            <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#29332a] shadow-[0_22px_70px_rgba(0,0,0,0.3)] md:mx-0">
              <Link href="/#our-books-list" aria-label="Back to books" title="Back to books" className="absolute left-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#171a17]/95 text-white shadow-md transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C542]"><ArrowLeft aria-hidden="true" className="h-5 w-5" /></Link>
              {cover ? <img key={cover} src={cover} alt={selected?.title || 'Book cover'} onError={() => setFailedCover(cover)} className="h-full w-full object-contain" /> : <BookOpen aria-hidden="true" className="h-16 w-16 text-white/40" />}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/30 bg-[#F4C542]/10 text-[#F4C542]"><BookOpen className="h-5 w-5" /></div>
              <div><p className="text-xs text-[#bbb9ad]">Published by</p><p className="text-sm font-semibold text-[#F4C542]">Sage Publishers</p></div>
            </div>
          </div>

          <div className="min-w-0">
            {loadingBooks ? <div role="status" className="flex min-h-24 items-center gap-3 text-sm text-white/70"><Loader2 className="h-5 w-5 animate-spin" /> Loading books...</div> : <>
              <h1 className="text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-tight tracking-tight text-white">{selected?.title || 'Order a book'}</h1>
              {selected?.author && <p className="mt-2 text-sm text-[#cfcbbf]">By {selected.author}</p>}
              {(selected?.description || artwork.description) && <p className="mt-3 max-w-xl whitespace-pre-line text-sm leading-7 text-[#dedbd2]">{selected?.description || artwork.description}</p>}
            </>}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/12 bg-[#1b201a] shadow-[0_16px_48px_rgba(0,0,0,0.15)]">
              <div className="border-b border-white/10 bg-white/[0.055] px-5 py-4 sm:px-6"><h2 className="text-xl font-bold text-white">Order your copy</h2></div>
              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <label htmlFor="book" className="mb-2 block text-sm font-medium text-[#dedbd2]">Choose your book</label>
                  <div className="relative">
                    <select id="book" value={form.bookId} onChange={event => selectBook(event.target.value)} disabled={loadingBooks || loading} className="w-full appearance-none rounded-xl border border-white/15 bg-[#272f26] px-4 py-3 pr-10 text-sm font-medium text-white outline-none focus:border-[#F4C542]">
                      <option value="">{loadingBooks ? 'Loading books...' : 'Select a book'}</option>
                      {books.map(book => <option value={book.id} key={book.id}>{book.title}</option>)}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F4C542]" />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#F4C542]/40 bg-[#F4C542]/10 px-4 py-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">Number of copies</p>
                    <p className="mt-1 text-xs text-[#e8d79d]">{selected && unitPrice > 0 ? `${formatPrice(unitPrice, currency)} per book` : 'Choose a book'}</p>
                  </div>
                  <div role="group" aria-label="Number of copies" className="flex shrink-0 items-center gap-3">
                    <button type="button" onClick={() => selectQuantity(-1)} aria-label="Decrease quantity" disabled={!selected || loading || form.quantity <= 1} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C542] text-[#1b201a] hover:bg-[#ffdc67] disabled:opacity-35"><Minus className="h-5 w-5" /></button>
                    <output aria-live="polite" className="min-w-6 text-center text-lg font-bold tabular-nums">{form.quantity}</output>
                    <button type="button" onClick={() => selectQuantity(1)} aria-label="Increase quantity" disabled={!selected || loading || form.quantity >= 100} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C542] text-[#1b201a] hover:bg-[#ffdc67] disabled:opacity-35"><Plus className="h-5 w-5" /></button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-sm text-[#dedbd2]">Order total</span>
                  <output aria-live="polite" className="text-xl font-bold tabular-nums text-[#F4C542]">{canCheckout ? formatPrice(total, currency) : '—'}</output>
                </div>
                {bookError && <p role="alert" className="rounded-xl border border-[#e9aa87]/30 bg-[#a14e30]/15 px-4 py-3 text-sm text-[#ffd8c4]">{bookError}</p>}
                <button type="button" onClick={openCheckout} disabled={!canCheckout || loadingBooks || loading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4C542] px-5 py-3 text-sm font-bold text-[#211e19] transition-colors hover:bg-[#ffdc67] disabled:cursor-not-allowed disabled:opacity-40">Continue to checkout <ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} aria-labelledby="checkout-title" onCancel={event => { if (loading) event.preventDefault() }} onClick={event => { if (event.target === event.currentTarget) closeCheckout() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-[465px] overflow-y-auto rounded-2xl border border-white/15 bg-[#1c211b] p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md">
        <div>
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.055] px-5 py-4 sm:px-6">
            <h2 id="checkout-title" className="text-xl font-bold tracking-tight text-white">Complete your order</h2>
            <button type="button" aria-label="Close checkout" disabled={loading} onClick={closeCheckout} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#dedbd2] hover:bg-white/10 disabled:opacity-40"><X className="h-5 w-5" /></button>
          </div>
          <form onSubmit={handlePayment} className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3">
              {cover && <img src={cover} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" />}
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold leading-snug">{selected?.title}</p><p className="mt-1 text-xs text-[#c8c4b8]">{form.quantity} {form.quantity === 1 ? 'copy' : 'copies'}</p></div>
              <p className="shrink-0 text-sm font-bold text-[#F4C542]">{formatPrice(total, currency)}</p>
            </div>
            <div>
              <label htmlFor="payment-method" className="mb-2 block text-sm font-medium">Pay with</label>
              <div className="relative">
                {paymentMethod === 'bk' ? <Phone aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#F4C542]" /> : <CreditCard aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#F4C542]" />}
                <select id="payment-method" value={paymentMethod} disabled={loading} onChange={event => { setPaymentMethod(event.target.value as PaymentMethod); setError('') }} className={fieldClass + ' appearance-none pl-12 pr-10'}>
                  <option value="bk" disabled={currency !== 'RWF'}>BK Pay</option>
                  <option value="card">Visa / Card</option>
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c8c4b8]" />
              </div>
            </div>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">Full name</label>
              <input id="name" type="text" autoComplete="name" required disabled={loading} value={form.name} onChange={event => updateField('name', event.target.value)} placeholder="Your full name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address {paymentMethod === 'bk' && <span className="font-normal text-[#a9a49a]">(optional)</span>}</label>
              <input id="email" type="email" autoComplete="email" required={paymentMethod === 'card'} disabled={loading} value={form.email} onChange={event => updateField('email', event.target.value)} placeholder="you@example.com" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">Phone number</label>
              <input id="phone" type="tel" autoComplete="tel" required disabled={loading} value={form.phone} onChange={event => updateField('phone', event.target.value)} placeholder="+250 7XX XXX XXX" className={fieldClass} />
            </div>
            {paymentMethod === 'bk' ? (
              <div className="rounded-xl border border-[#F4C542]/30 bg-[#F4C542]/[0.07] px-4 py-4">
                <p className="text-sm font-semibold text-[#F4C542]">Pay from your phone</p>
                <p className="mt-1 text-xs leading-5 text-[#dedbd2]">Using a computer? Dial this USSD code on your phone:</p>
                <code className="mt-3 block select-all break-all rounded-lg bg-black/20 px-3 py-3 text-center text-[15px] font-bold tracking-wide text-white sm:text-base">{`*182*8*1*${BK_PAY_CODE}*${Math.round(total)}#`}</code>
                <p className="mt-2 text-xs leading-5 text-[#c8c4b8]">Check the merchant name and amount before confirming the payment on your phone.</p>
              </div>
            ) : (
              <p className="text-xs leading-5 text-[#c8c4b8]">You will continue to the card payment provider to complete your order.</p>
            )}
            {error && <p role="alert" className="rounded-xl border border-[#e9aa87]/30 bg-[#a14e30]/15 px-3 py-2 text-sm text-[#ffd8c4]">{error}</p>}
            <button type="submit" disabled={loading || !canCheckout} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4C542] px-4 py-3 text-sm font-bold text-[#211e19] hover:bg-[#ffdc67] disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Connecting to checkout...</> : <>Pay {formatPrice(total, currency)}</>}
            </button>
          </form>
        </div>
      </dialog>
    </main>
  )
}
