'use client'

import { motion, useScroll, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import Link from 'next/link'
import { Reveal } from './reveal'

const features = [
  { title: 'Bravery', text: 'Characters face their fears and discover the confidence to move forward.' },
  { title: 'Kindness', text: 'Warm stories that encourage compassion, care and empathy.' },
  { title: 'Friendship', text: 'Meaningful tales about loyalty, trust and growing together.' },
  { title: 'Imagination', text: 'Vivid worlds that invite children to wonder, dream and create.' },
  { title: 'Educational Stories', text: 'Gentle, relatable lessons that help young readers learn through story.' },
  { title: 'Coloring Activities', text: 'Illustrations children can enjoy creatively with adult supervision.' },
  { title: 'Bedtime Reading', text: 'Calm, engaging stories made for peaceful family reading at night.' },
  { title: 'Family Bonding', text: 'Shared reading moments that bring parents and children closer.' },
]

export function Features() {
  const timeline = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start center', 'end center'] })
  const reduced = useReducedMotion()
  return (
    <section id="features" className="relative overflow-hidden bg-[#fbfaf7] py-16 text-[#211e19] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5dfd2] bg-white px-4 py-2 text-xs font-medium"><span className="h-2 w-2 rounded-full bg-[#D4A017]" />Why It Matters</span>
            <h2 className="mt-8 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em]">Stories that grow<br className="hidden sm:block" /> with <span className="font-[cursive] italic text-[#B8860B]">your child.</span></h2>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">Thoughtful stories that entertain, inspire curiosity and introduce values children can carry into everyday life.</p>
          </div>
        </Reveal>
        <div ref={timeline} className="relative mx-auto mt-16 max-w-5xl pb-8 sm:mt-24">
          <div aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-px bg-[#e2dbcd] md:left-1/2">
            <motion.div className="h-full w-[2px] origin-top bg-[#D4A017]" style={{scaleY: reduced ? 1 : scrollYProgress}} />
          </div>
          <ol className="space-y-8 md:space-y-12">
            {features.map((feature, i) => (
              <li key={feature.title} className="relative grid pl-9 md:grid-cols-2 md:gap-16 md:pl-0">
                <motion.span aria-hidden="true" initial={false} whileInView={{backgroundColor:'#D4A017',borderColor:'#D4A017'}} viewport={{once:true,amount:0.5}} className="absolute left-3 top-9 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#D4A017] bg-[#fbfaf7] md:left-1/2" />
                <div className={i % 2 ? 'md:col-start-2' : 'md:col-start-1'}>
                  <Reveal>
                    <article className="rounded-3xl border border-[#e6e0d5] bg-white p-7 sm:p-9">
                      <span className="text-xs font-semibold tracking-widest text-[#98700D]">{String(i+1).padStart(2,'0')}</span>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{feature.title}</h3>
                      <p className="mt-3 text-base leading-7 text-[#625d54]">{feature.text}</p>
                    </article>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Reveal>
          <div className="mt-16 rounded-3xl bg-[#2E2921] px-6 py-12 text-center text-white sm:mt-24 sm:py-16">
            <h3 className="text-3xl font-bold tracking-tight sm:text-5xl">Every story is a <span className="text-[#F4C542]">new adventure.</span></h3>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#ede6d8]">Discover stories that bring imagination, learning and joyful reading together.</p>
            <Link href="/new-books" className="mt-7 inline-flex rounded-full bg-[#F4C542] px-6 py-3 text-sm font-semibold text-[#211e19]">Explore Our Books <span aria-hidden="true" className="ml-2">↗</span></Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
