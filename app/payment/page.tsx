'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, CheckCircle2, ChevronDown, CreditCard, Loader2, Phone, ShieldCheck } from 'lucide-react'

type Book = { id:string; title:string; author:string|null; price:number; currency:string; cover_url:string|null }
const BK_PAY_CODE = '11580000'
type PaymentMethod = 'bk' | 'card'

export default function PaymentPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [form, setForm] = useState({ name:'', email:'', phone:'', bookId:'', amount:'', quantity:1 })
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bk')
  const [loading, setLoading] = useState(false)
  const [loadingBooks, setLoadingBooks] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/books').then(r => r.json()).then(data => {
      const loaded: Book[] = data.books || []
      setBooks(loaded)
      const requested = new URLSearchParams(window.location.search).get('book')
      if (requested) {
        const normalize = (v:string) => decodeURIComponent(v).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
        const wanted = normalize(requested)
        const match = loaded.find(b => normalize(b.id) === wanted || normalize(b.title) === wanted) || loaded.find(b => { const title = normalize(b.title); return (wanted.includes('breeze') && title.includes('breeze')) || (wanted.includes('contes') && title.includes('contes')) || (wanted.includes('animal tales') && title.includes('animal tales')) })
        if (match) setForm(current => ({ ...current, bookId: match.id, amount: Number(match.price) > 0 ? String(Number(match.price) * current.quantity) : '' }))
      }
    }).catch(() => setError('Unable to load available books.')).finally(() => setLoadingBooks(false))
  }, [])
  function selectBook(id:string) { const book = books.find(b => b.id === id); setForm(current => ({ ...current, bookId:id, amount:book && Number(book.price) > 0 ? String(Number(book.price) * current.quantity) : '' })) }
  function selectQuantity(quantity:number) { const book = books.find(b => b.id === form.bookId); setForm(current => ({ ...current, quantity, amount:book && Number(book.price) > 0 ? String(Number(book.price) * quantity) : "" })) }
  function updateField(field:string, value:string) { setForm(current => ({ ...current, [field]:value })) }
  function startBkPay() {
    if (!form.bookId || !form.amount || !form.name || !form.phone) { setError('Please select a book and enter your name and phone number first.'); return }
    setError('')
    const amount = String(Math.round(Number(form.amount)))
    window.location.href = `tel:*182*8*1*${BK_PAY_CODE}*${amount}#`
  }
  async function handleCardPayment(e:React.FormEvent<HTMLFormElement>) { e.preventDefault(); setLoading(true); setError(''); try { const response = await fetch('/api/pesapal/pay', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Unable to start the payment.'); if (!data.redirect_url) throw new Error('The payment provider did not return a payment URL.'); window.location.href = data.redirect_url } catch (error) { setError(error instanceof Error ? error.message : 'Unable to start the payment.'); setLoading(false) } }

  return <main className="min-h-screen bg-[radial-gradient(circle_at_50%_0%,_rgba(82,200,120,0.10),_transparent_35%)] px-5 py-20 md:px-8 md:py-28"><div className="mx-auto max-w-3xl">
    <div className="mb-8"><motion.button type="button" onClick={() => window.history.back()} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-muted disabled:opacity-50"><ArrowLeft className="h-4 w-4" />Back</motion.button></div>
    <div className="mb-10 text-center md:mb-12"><div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400/15 text-[#D4A017]"><CreditCard className="h-8 w-8" /></div><p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#D4A017]">Secure Payment</p><h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-black sm:text-5xl">Pay for Your Order</h1><p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">Select your book and quantity, enter your details, then choose your payment method.</p></div>
    <form onSubmit={handleCardPayment} className="rounded-[2rem] border border-border bg-card/95 p-5 sm:p-7 shadow-2xl shadow-forest/10 backdrop-blur md:p-10"><div className="space-y-6">
      <div className="flex flex-col gap-2"><label htmlFor="book" className="text-sm font-medium text-forest">Book</label><div className="relative"><select id="book" required value={form.bookId} onChange={e=>selectBook(e.target.value)} disabled={loadingBooks || loading} className="w-full appearance-none rounded-xl border border-border bg-background px-4 py-3 pr-12 text-foreground outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"><option value="">{loadingBooks ? 'Loading books...' : 'Select a book'}</option>{books.map(book=><option key={book.id} value={book.id}>{book.title}</option>)}</select><span aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-forest"><ChevronDown className="h-4 w-4" strokeWidth={2}/></span></div></div>
      <div className="flex flex-col gap-2"><label htmlFor="quantity" className="text-sm font-medium text-forest">Quantity (number of copies)</label><select id="quantity" value={form.quantity} onChange={e=>selectQuantity(Number(e.target.value))} disabled={loading} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30">{Array.from({length:100},(_,i)=>i+1).map(n=><option key={n} value={n}>{n} {n===1?'copy':'copies'}</option>)}</select></div>
      <div className="grid gap-5 md:grid-cols-2"><div className="flex flex-col gap-2"><label htmlFor="name" className="text-sm font-medium text-forest">Full Name</label><input id="name" type="text" required value={form.name} onChange={e=>updateField('name',e.target.value)} placeholder="Your full name" className="rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30" /></div><div className="flex flex-col gap-2"><label htmlFor="phone" className="text-sm font-medium text-forest">Phone Number</label><input id="phone" type="tel" required value={form.phone} onChange={e=>updateField('phone',e.target.value)} placeholder="+250 7XX XXX XXX" className="rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30" /></div></div>
      <div className="flex flex-col gap-2"><label htmlFor="email" className="text-sm font-medium text-forest">Email Address</label><input id="email" type="email" required value={form.email} onChange={e=>updateField('email',e.target.value)} placeholder="you@example.com" className="rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30" /></div>
      <div className="flex flex-col gap-2"><label htmlFor="amount" className="text-sm font-medium text-forest">Total Amount (RWF)</label><input id="amount" type="number" value={form.amount} readOnly aria-readonly="true" placeholder="Select a book" className="rounded-xl border border-border bg-muted px-4 py-3 font-semibold text-foreground outline-none" /><p className="text-xs text-muted-foreground">Total calculated from the book price and quantity.</p></div>
      <div className="pt-2"><p className="mb-3 text-sm font-medium text-forest">Choose payment method</p><div className="grid gap-4 md:grid-cols-2"><button type="button" onClick={()=>{setPaymentMethod('bk');setError('')}} className={`rounded-2xl border p-5 text-left transition-all ${paymentMethod==='bk' ? 'border-yellow-400 bg-yellow-400/10 shadow-md shadow-yellow-400/10' : 'border-border bg-background hover:border-yellow-400/50'}`}><div className="flex items-center justify-between gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400/15 text-[#D4A017]"><Phone className="h-5 w-5" /></div>{paymentMethod==='bk' && <CheckCircle2 className="h-5 w-5 text-[#D4A017]" />}</div><h2 className="mt-4 font-semibold text-forest">BK Pay</h2><p className="mt-1 text-sm text-muted-foreground">Pay with BK mobile money</p></button><button type="button" onClick={()=>{setPaymentMethod('card');setError('')}} className={`rounded-2xl border p-5 text-left transition-all ${paymentMethod==='card' ? 'border-yellow-400 bg-yellow-400/10 shadow-md shadow-yellow-400/10' : 'border-border bg-background hover:border-yellow-400/50'}`}><div className="flex items-center justify-between gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-forest"><CreditCard className="h-5 w-5" /></div>{paymentMethod==='card' && <CheckCircle2 className="h-5 w-5 text-[#D4A017]" />}</div><h2 className="mt-4 font-semibold text-forest">Visa / Card</h2><p className="mt-1 text-sm text-muted-foreground">Pay securely by card</p></button></div></div>
      {paymentMethod==='bk' && <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/5 p-5"><div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D4A017]">BK Pay USSD Code</p><p className="mt-2 break-all text-lg font-bold tracking-normal text-forest sm:text-2xl sm:tracking-[0.08em]">*180*8*1*11580000*Amount*Pin#</p><p className="mt-2 text-sm text-muted-foreground">Amount: <strong className="text-forest">{form.amount ? `${form.amount} RWF` : 'Select a book'}</strong></p></div><button type="button" onClick={startBkPay} disabled={!form.bookId || !form.amount || !form.name || !form.phone} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-8 py-4 font-semibold text-forest-deep shadow-lg shadow-yellow-400/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><Phone className="h-5 w-5" />PAY NOW WITH BK PAY</button><p className="mt-3 text-center text-xs text-muted-foreground">Your phone will open the BK USSD payment screen with the code and amount ready. Just enter your PIN.</p></div>}
      {paymentMethod==='card' && <div className="rounded-2xl border border-border bg-muted/40 p-5"><p className="font-semibold text-forest">Visa / Card payment</p><p className="mt-1 text-sm text-muted-foreground">Continue to the secure card checkout.</p></div>}
      {error && <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600">{error}</div>}
      {paymentMethod==='card' && <motion.button type="submit" disabled={loading || loadingBooks || !form.bookId || !form.amount} whileHover={loading?undefined:{scale:1.02}} whileTap={loading?undefined:{scale:0.98}} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-8 py-4 font-semibold text-forest-deep shadow-lg shadow-yellow-400/30 transition-opacity disabled:cursor-not-allowed disabled:opacity-70">{loading?<><Loader2 className="h-5 w-5 animate-spin" />Connecting to secure checkout...</>:<><CreditCard className="h-5 w-5" />CONTINUE TO VISA / CARD CHECKOUT</>}</motion.button>}
      <div className="flex items-center justify-center gap-2 pt-2 text-sm text-muted-foreground"><ShieldCheck className="h-5 w-5 text-[#D4A017]" />Secure payment options</div>
    </div></form>
  </div></main>
}
