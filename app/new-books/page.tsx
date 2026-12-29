import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { BackButton } from '@/components/back-button'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'New Books',
  description: 'Discover the latest illustrated stories from Sage Publishers.',
  alternates: { canonical: '/new-books' },
}

const books = [
  {
    title: 'The Breeze of the Forest',
    subtitle: 'Animal stories that children remember.',
    description: 'Meet Mani, a little bird with big questions and a brave heart. Discover an illustrated forest adventure about courage, kindness, and friendship.',
    image: '/book-cover.jpeg',
    alt: 'The Breeze of the Forest book cover',
  },
  {
    title: 'Animal Tales under a starry night sky',
    subtitle: 'Wild stories beneath a beautiful African sky.',
    description: 'Explore animal stories full of wonder and adventure, with memorable characters and lessons for young readers.',
    image: '/animal-tales.webp',
    alt: 'Animal Tales under a starry night sky book cover',
  },
  {
    title: 'Contes d’animaux sous une nuit étoilée',
    subtitle: 'Histoires d’animaux pour les jeunes lecteurs.',
    description: 'Découvrez des contes animaliers illustrés qui célèbrent la curiosité, l’amitié et la magie de la nature.',
    image: '/animal-tales-fr.jpeg',
    alt: 'French Animal Tales book cover',
  },
]

export default function NewBooksPage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-white pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-5"><BackButton /></div>
          <Reveal className="mb-8 max-w-2xl sm:mb-10">
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.045em] text-[#211e19] sm:text-[2.8rem]">New Books</h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-[#625d54]">Explore our illustrated stories and find your next great read.</p>
          </Reveal>
          <div className="mx-auto grid max-w-[960px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book, index) => (
              <Reveal key={book.title} delay={Math.min(index * 0.08, 0.16)} y={18} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e8e0d4] bg-white shadow-[0_10px_30px_rgba(38,32,21,.07)]">
                  <div className="relative aspect-square overflow-hidden bg-[#f8f5ee]">
                    <Image src={book.image} alt={book.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 310px" className="object-cover object-center" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-[1.2rem] font-bold leading-tight tracking-tight text-[#211e19]">{book.title}</h2>
                    <p className="mt-2 text-[13px] leading-5 text-[#9d7210]">{book.subtitle}</p>
                    <p className="mt-3 text-[13px] leading-6 text-[#625d54]">{book.description}</p>
                    <div className="mt-auto pt-5">
                      <div className="mb-3 flex items-center justify-between gap-2 border-t border-[#e8e0d4] pt-3">
                        <span className="text-xs text-[#625d54]">Price per copy</span>
                        <span className="text-base font-bold text-[#211e19]">RWF 40,000</span>
                      </div>
                      <Link href={`/payment?book=${encodeURIComponent(book.title)}`} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F4C542] px-4 py-2 text-sm font-semibold text-[#211e19] transition-colors hover:bg-[#e9b72d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017]">
                        Order the Book <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
