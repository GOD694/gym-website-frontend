import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import treadmill from '../assets/treadmill.png'
import gym from '../assets/gym.png'
import heart from '../assets/heart.png'
import plan from '../assets/plan.png'
// Import other icon images when available:
// import nutrition from '../assets/nutrition.png'
// import dumbbell from '../assets/dumbbell.png'
// import heart from '../assets/heart.png'

const Page3 = () => {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const headingRef = useRef(null)
  const feature1Ref = useRef(null)
  const feature2Ref = useRef(null)
  const feature3Ref = useRef(null)
  const feature4Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
      )

      // Heading animation
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.4 }
      )

      // Features animation with stagger
      gsap.fromTo([feature1Ref.current, feature2Ref.current, feature3Ref.current, feature4Ref.current],
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          delay: 0.6
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: treadmill,
      title: "Modern equipment",
      description: "kldhfkjlsd kjh sdaufh u fihuds fhiu ff osf soifihosdf fio ufi uhyfi ffduhy u fdsi dshydoi f"
    },
    {
      icon: plan, // Replace with nutrition when available
      title: "Healthy nutrition plan",
      description: "kldhfkjlsd kjh sdaufh u fihuds fhiu ff osf soifihosdf fio ufi uhyfi ffduhy u fdsi dshydoi f"
    },
    {
      icon: gym, // Replace with dumbbell when available
      title: "Professional training plan",
      description: "kldhfkjlsd kjh sdaufh u fihuds fhiu ff osf soifihosdf fio ufi uhyfi ffduhy u fdsi dshydoi f"
    },
    {
      icon: heart, // Replace with heart when available
      title: "Unique to your needs",
      description: "kldhfkjlsd kjh sdaufh u fihuds fhiu ff osf soifihosdf fio ufi uhyfi ffduhy u fdsi dshydoi f"
    }
  ]

  return (
    <div id="about" ref={containerRef} className='relative bg-black w-full min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16'>
      {/* Header Section */}
      <div className='w-full max-w-7xl text-center mb-8 sm:mb-12 md:mb-16'>
        <h2 ref={titleRef} className='text-[#fd3d0d] text-lg sm:text-xl md:text-2xl lg:text-3xl font-[600] mb-4 sm:mb-6'>
          Why Choose Us?
        </h2>
        <h1 ref={headingRef} className='text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-[700] uppercase tracking-wide'>
          PUSH YOUR LIMITS FORWARD
        </h1>
      </div>

      {/* Features Grid */}
      <div className='w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-6 xl:gap-8'>
        {features.map((feature, index) => {
          const refs = [feature1Ref, feature2Ref, feature3Ref, feature4Ref]
          return (
            <div
              key={index}
              ref={refs[index]}
              className='flex flex-col items-center text-center group hover:transform hover:scale-105 transition-transform duration-300'
            >
              {/* Icon Circle */}
              <div className='w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-[#fd3d0d] rounded-full flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-[#ff4d1f] transition-colors duration-300'>
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-10 lg:h-10 xl:w-12 xl:h-12 object-contain'
                />
              </div>

              {/* Title */}
              <h3 className='text-black text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl font-[700] mb-3 sm:mb-4'>
                {feature.title}
              </h3>

              {/* Description */}
              <p className='text-black text-xs sm:text-sm md:text-base lg:text-sm xl:text-base opacity-90 leading-relaxed'>
                {feature.description}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Page3
