import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import mainimg from '../assets/hero-banner.png'
import calorie from '../assets/calories.svg'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const scopeRef = useRef(null)
  const badgeRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const actionRef = useRef(null)
  const statsRef = useRef(null)
  const imageWrapRef = useRef(null)
  const imageRef = useRef(null)
  const cardRef = useRef(null)
const navigate = useNavigate();
  gsap.registerPlugin(useGSAP)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })

    tl.from(badgeRef.current, { y: -20, opacity: 0 })
      .from(headingRef.current, { y: 28, opacity: 0 }, '-=0.3')
      .from(descRef.current, { y: 14, opacity: 0 }, '-=0.35')
      .from(actionRef.current, { y: 14, opacity: 0 }, '-=0.3')
      .from(statsRef.current, { y: 14, opacity: 0 }, '-=0.35')

    gsap.from(imageWrapRef.current, {
      x: 90,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out'
    })

    gsap.from(imageRef.current, {
      scale: 0.85,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      ease: 'power2.out'
    })

    gsap.from(cardRef.current, {
      y: 24,
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      delay: 0.6,
      ease: 'back.out(1.5)'
    })
  }, { scope: scopeRef })

  return (
    <section ref={scopeRef} className='relative w-full overflow-hidden bg-[#0f151b] pt-10 sm:pt-10'>
      <div className='mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8'>
        <div className='order-2 lg:order-1'>
          <div ref={badgeRef} className='mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-[700] uppercase tracking-wide text-white/95'>
            Strong Body, Strong Mind
          </div>

          <h1 ref={headingRef} className='max-w-xl text-4xl font-[900] leading-tight text-white sm:text-5xl xl:text-6xl'>
            Build Your Dream
            <span className='block text-[#fd3d0d] useAbodeB tracking-widest'>Fitness Routine</span>
          </h1>

          <p ref={descRef} className='mt-4 max-w-xl text-sm text-white/80 sm:text-base'>
            Join expert trainers, personalized workouts, and modern equipment designed to help you transform faster.
          </p>

          <div ref={actionRef} className='mt-6 flex flex-wrap gap-3'>
            <button onClick={()=>{navigate("/register")}} className='rounded-xl bg-[#fd3d0d] px-7 py-3 text-sm font-[700] text-white transition hover:bg-[#ff5426]'>
              Start Training
            </button>
            <button className='rounded-xl border border-white/25 px-7 py-3 text-sm font-[700] text-white transition hover:bg-white/10'>
              View Programs
            </button>
          </div>

          <div ref={statsRef} className='mt-7 grid max-w-lg grid-cols-3 gap-3 sm:gap-4'>
            <div className='rounded-xl border border-white/10 bg-white/5 p-3'>
              <p className='text-xl font-[900] text-white sm:text-2xl useAbodeL tracking-widest'>10K+</p>
              <p className='text-xs text-white/70 sm:text-sm '>Members</p>
            </div>
            <div className='rounded-xl border border-white/10 bg-white/5 p-3 '>
              <p className='text-xl font-[900] text-white sm:text-2xl useAbodeL tracking-widest'>30+</p>
              <p className='text-xs text-white/70 sm:text-sm'>Trainers</p>
            </div>
            <div className='rounded-xl border border-white/10 bg-white/5 p-3'>
              <p className='text-xl font-[900] text-white sm:text-2xl useAbodeL tracking-widest'>24/7</p>
              <p className='text-xs text-white/70 sm:text-sm'>Support</p>
            </div>
          </div>
        </div>

        <div ref={imageWrapRef} className='order-1 lg:order-2'>
          <div className='relative mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1a232c] to-[#11181f] p-4 sm:p-6 lg:max-w-lg'>
            <div className='absolute inset-x-10 -top-6 h-16 rounded-full bg-[#fd3d0d]/35 blur-2xl'></div>
            <img
              ref={imageRef}
              src={mainimg}
              alt='Fitness hero'
              className='relative z-10 mx-auto h-auto w-[88%] object-contain sm:w-[82%]'
            />

            <div ref={cardRef} className='absolute bottom-5 left-3 z-20 rounded-xl border border-white/15 bg-black/50 p-2 backdrop-blur sm:left-5 sm:p-3'>
              <img src={calorie} alt='Calorie tracker' className='w-20 sm:w-24' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header