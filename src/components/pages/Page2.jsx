import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import aboutcoach from '../assets/about-coach.jpg'
import treadmill from '../assets/treadmill.png'
import heart from '../assets/heart.png'
import plan from '../assets/plan.png'

const tracks = [
  { id: '01', icon: treadmill, title: 'Assessment Week', desc: 'Mobility, posture, and strength tests to create your personal baseline.' },
  { id: '02', icon: plan, title: 'Program Setup', desc: 'A structured weekly split based on your goal: fat loss, muscle gain, or endurance.' },
  { id: '03', icon: heart, title: 'Performance Upgrade', desc: 'Monthly progression checks and intensity updates by expert coaches.' }
]

const Page2 = () => {
  const sectionRef = useRef(null)
  const badgeRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const timelineRef = useRef(null)
  const coachRef = useRef(null)
  const ctaRef = useRef(null)

  gsap.registerPlugin(useGSAP)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })

    tl.from(badgeRef.current, { y: -14, opacity: 0 })
      .from(titleRef.current, { y: 20, opacity: 0 }, '-=0.25')
      .from(textRef.current, { y: 14, opacity: 0 }, '-=0.3')
      .from(timelineRef.current?.children || [], { x: -30, opacity: 0, stagger: 0.15 }, '-=0.2')
      .from(coachRef.current, { x: 30, opacity: 0 }, '-=0.35')
      .from(ctaRef.current, { y: 16, opacity: 0 }, '-=0.35')
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className='w-full bg-[#0b1117] py-14 sm:py-16 lg:py-20'>
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div>
          <div ref={badgeRef} className='inline-flex rounded-md border-l-4 border-[#fd3d0d] bg-white/5 px-3 py-2 text-xs font-[700] uppercase tracking-wide text-white/90'>
            Our 3-Step Method
          </div>

          <h2 ref={titleRef} className='mt-5 max-w-2xl text-3xl font-[900] leading-tight text-white sm:text-4xl lg:text-5xl'>
            A Different System.
            <span className='block text-[#fd3d0d]'>Simple Path, Strong Results.</span>
          </h2>

          <p ref={textRef} className='mt-4 max-w-2xl text-sm text-white/75 sm:text-base'>
            Instead of random workouts, you follow a clear journey from assessment to advanced progression.
          </p>
        </div>

        <div className='mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.9fr]'>
          <div ref={timelineRef} className='space-y-4'>
            {tracks.map((item) => (
              <div key={item.id} className='flex gap-4 rounded-2xl border border-white/10 bg-[#131c25] p-4 sm:p-5'>
                <div className='flex min-w-14 flex-col items-center'>
                  <span className='text-xl font-[900] text-[#fd3d0d]'>{item.id}</span>
                  <div className='mt-2 h-full w-px bg-white/15'></div>
                </div>

                <div className='flex-1'>
                  <div className='mb-3 flex items-center gap-3'>
                    <div className='rounded-lg bg-[#fd3d0d]/15 p-2'>
                      <img src={item.icon} alt={item.title} className='h-5 w-5 object-contain' />
                    </div>
                    <h3 className='text-lg font-[800] text-white'>{item.title}</h3>
                  </div>
                  <p className='text-sm text-white/70'>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div ref={coachRef} className='rounded-2xl border border-white/10 bg-[#131c25] p-5 sm:p-6'>
            <p className='text-xs font-[700] uppercase tracking-wide text-white/60'>Coach Note</p>
            <div className='flex items-center gap-3'>
              <img src={aboutcoach} alt='Coach' className='h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14' />
              <div>
                <h4 className='text-sm font-[800] uppercase text-white sm:text-base'>Arslan Anwarul</h4>
                <p className='text-xs text-white/75 sm:text-sm'>Transformation Coach</p>
              </div>
            </div>
            <p className='mt-4 text-sm text-white/70 leading-relaxed'>
              If you stay consistent for 8 weeks with this structure, you will see major strength and stamina changes.
            </p>

            <div className='mt-6 space-y-3'>
              <div className='flex items-center justify-between rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/65'>Program Length</p>
                <p className='text-sm font-[800] text-white'>8 Weeks</p>
              </div>
              <div className='flex items-center justify-between rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/65'>Weekly Sessions</p>
                <p className='text-sm font-[800] text-white'>5 Sessions</p>
              </div>
              <div className='flex items-center justify-between rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/65'>Average Session</p>
                <p className='text-sm font-[800] text-white'>55 Minutes</p>
              </div>
            </div>

            <div ref={ctaRef} className='mt-6 flex flex-wrap gap-3'>
              <button className='rounded-xl bg-[#fd3d0d] px-5 py-3 text-sm font-[700] text-white transition hover:bg-[#ff5324]'>
                Join Program
              </button>
              <button className='rounded-xl border border-white/25 px-5 py-3 text-sm font-[700] text-white transition hover:bg-white/10'>
                See Schedule
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Page2