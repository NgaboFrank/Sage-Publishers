import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { About } from '@/components/about'
import { BackButton } from '@/components/back-button'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'About Sage Publishers Ltd',
  description:
    'Learn about Sage Publishers Ltd and its children’s books, including The Breeze of the Forest and Animal Tales.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Sage Publishers Ltd',
    description:
      'Discover Sage Publishers Ltd and its collection of educational and entertaining animal stories for children.',
    url: '/about',
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <BackButton />
        </div>
        <About />
        <section aria-labelledby="purpose-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-2xl sm:mb-12">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#BD8612]">What guides us</p>
              <h2 id="purpose-heading" className="mt-3 text-3xl font-extrabold tracking-[-0.045em] text-[#211e19] sm:text-4xl">The heart behind every story.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#625d54]">
                We believe a good book can open a child’s imagination and leave something meaningful behind.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 md:gap-7">
              <article className="relative overflow-hidden rounded-3xl bg-[#f8f5eb] p-8 sm:p-10 lg:p-12">
                <span aria-hidden="true" className="absolute -right-16 -top-20 h-48 w-48 rounded-full border-[28px] border-[#F5DD82]/70" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E750E]">Our Vision</p>
                  <h3 className="mt-5 max-w-sm text-2xl font-semibold leading-snug text-[#211e19] sm:text-[1.8rem]">
                    A brighter world, one story at a time.
                  </h3>
                  <p className="mt-5 max-w-md text-[15px] leading-7 text-[#504b43]">
                    A world where every child discovers the joy of reading and the confidence to imagine beyond the ordinary.
                  </p>
                </div>
              </article>
              <article className="relative overflow-hidden rounded-3xl bg-[#2E2921] p-8 text-[#fffdf6] sm:p-10 lg:p-12">
                <span aria-hidden="true" className="absolute -bottom-24 -right-14 h-56 w-56 rounded-full border-[30px] border-[#F4C542]/20" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4C542]">Our Mission</p>
                  <h3 className="mt-5 max-w-sm text-2xl font-semibold leading-snug sm:text-[1.8rem]">
                    Stories that inspire young minds.
                  </h3>
                  <p className="mt-5 max-w-md text-[15px] leading-7 text-[#ede6d8]">
                    To create engaging, beautifully illustrated stories that spark curiosity, nurture positive values, and make reading a joyful part of every child’s journey.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
