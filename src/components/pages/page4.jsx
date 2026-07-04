import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const weeklyPlan = [
  { day: 'Mon', focus: 'Upper Body Strength', duration: '60 min', level: 'High' },
  { day: 'Tue', focus: 'Cardio Conditioning', duration: '45 min', level: 'Medium' },
  { day: 'Wed', focus: 'Core + Mobility', duration: '40 min', level: 'Low' },
  { day: 'Thu', focus: 'Lower Body Power', duration: '60 min', level: 'High' },
  { day: 'Fri', focus: 'HIIT + Recovery', duration: '50 min', level: 'Medium' }
]

const Page4 = () => {
  const sectionRef = useRef(null)
  const badgeRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const tableRef = useRef(null)
  const infoRef = useRef(null)
  const ctaRef = useRef(null)

  gsap.registerPlugin(useGSAP)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { duration: 0.7, ease: 'power3.out' } })
    tl.from(badgeRef.current, { y: -20, opacity: 0 })
      .from(headingRef.current, { y: 22, opacity: 0 }, '-=0.25')
      .from(descRef.current, { y: 14, opacity: 0 }, '-=0.3')
      .from(tableRef.current?.children || [], { y: 18, opacity: 0, stagger: 0.1 }, '-=0.2')
      .from(infoRef.current, { x: 30, opacity: 0 }, '-=0.3')
      .from(ctaRef.current, { y: 12, opacity: 0 }, '-=0.3')
  }, { scope: sectionRef })

  return (
    <section id='courses' ref={sectionRef} className='w-full bg-[#121212] py-14 sm:py-16 lg:py-20'>
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-8 sm:mb-10'>
          <div ref={badgeRef} className='inline-flex rounded-lg border border-[#fd3d0d]/40 bg-[#fd3d0d]/10 px-3 py-2 text-xs font-[700] uppercase tracking-wide text-[#fd3d0d]'>
            Weekly Blueprint
          </div>
          <h2 ref={headingRef} className='mt-4 max-w-2xl text-3xl font-[900] leading-tight text-white sm:text-4xl lg:text-5xl'>
            Train With A
            <span className='block text-[#fd3d0d]'>Structured Weekly Plan</span>
          </h2>
          <p ref={descRef} className='mt-3 max-w-2xl text-sm text-white/70 sm:text-base'>
            This plan helps you balance intensity and recovery so you keep improving without burnout.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]'>
          <div className='overflow-hidden rounded-2xl border border-white/10 bg-[#181818]'>
            <div className='grid grid-cols-4 border-b border-white/10 bg-[#1f1f1f] p-4 text-xs font-[700] uppercase tracking-wide text-white/60 sm:text-sm'>
              <span>Day</span>
              <span className='col-span-2'>Focus</span>
              <span className='text-right'>Duration</span>
            </div>

            <div ref={tableRef}>
              {weeklyPlan.map((item) => (
                <div key={item.day} className='grid grid-cols-4 items-center border-b border-white/8 p-4 last:border-b-0'>
                  <div>
                    <p className='text-sm font-[800] text-[#fd3d0d] sm:text-base'>{item.day}</p>
                    <p className='text-[11px] text-white/55'>{item.level}</p>
                  </div>
                  <p className='col-span-2 text-sm text-white/85 sm:text-base'>{item.focus}</p>
                  <p className='text-right text-sm font-[700] text-white/80 sm:text-base'>{item.duration}</p>
                </div>
              ))}
            </div>
          </div>

          <div ref={infoRef} className='rounded-2xl border border-white/10 bg-[#181818] p-5 sm:p-6'>
            <h3 className='text-lg font-[800] text-white sm:text-xl'>Plan Summary</h3>
            <p className='mt-3 text-sm text-white/70'>
              Follow this split for 6-8 weeks, then adjust load and reps based on progress tracking.
            </p>

            <div className='mt-6 space-y-3'>
              <div className='rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/60'>Training Days</p>
                <p className='text-xl font-[900] text-white'>5 / week</p>
              </div>
              <div className='rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/60'>Average Duration</p>
                <p className='text-xl font-[900] text-white'>51 min</p>
              </div>
              <div className='rounded-xl bg-white/5 p-3'>
                <p className='text-xs text-white/60'>Best For</p>
                <p className='text-base font-[800] text-white'>Fat Loss + Strength</p>
              </div>
            </div>

            <div ref={ctaRef} className='mt-6 flex flex-wrap gap-3'>
              <button className='rounded-xl bg-[#fd3d0d] px-5 py-3 text-sm font-[700] text-white transition hover:bg-[#ff4e20]'>
                Start This Plan
              </button>
              <button className='rounded-xl border border-white/20 px-5 py-3 text-sm font-[700] text-white transition hover:bg-white/10'>
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Page4
