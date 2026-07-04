import React from 'react'

const Last = () => {
  // SVG Icon Components
  const ClockIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="8" stroke="#fd3d0d" strokeWidth="1.5" fill="none"/>
      <path d="M10 6V10L13 13" stroke="#fd3d0d" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )

  const LocationIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10C11.3807 10 12.5 8.88071 12.5 7.5C12.5 6.11929 11.3807 5 10 5C8.61929 5 7.5 6.11929 7.5 7.5C7.5 8.88071 8.61929 10 10 10Z" stroke="#fd3d0d" strokeWidth="1.5" fill="none"/>
      <path d="M10 18C13 14 16 11.5 16 7.5C16 4.46243 13.5376 2 10.5 2C7.46243 2 5 4.46243 5 7.5C5 11.5 8 14 10 18Z" stroke="#fd3d0d" strokeWidth="1.5" fill="none"/>
    </svg>
  )

  const PhoneIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 2C3.44772 2 3 2.44772 3 3V17C3 17.5523 3.44772 18 4 18H16C16.5523 18 17 17.5523 17 17V3C17 2.44772 16.5523 2 16 2H4Z" stroke="#fd3d0d" strokeWidth="1.5" fill="none"/>
      <rect x="8" y="14" width="4" height="1" rx="0.5" fill="#fd3d0d"/>
    </svg>
  )

  const EnvelopeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5" width="14" height="10" rx="1" stroke="#fd3d0d" strokeWidth="1.5" fill="none"/>
      <path d="M3 6L10 11L17 6" stroke="#fd3d0d" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )

  const BarbellIcon = () => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="14" height="6" rx="1" fill="#fd3d0d"/>
      <rect x="5" y="10" width="4" height="10" rx="1" fill="#fd3d0d"/>
      <rect x="21" y="10" width="4" height="10" rx="1" fill="#fd3d0d"/>
    </svg>
  )

  return (
    <footer className="relative bg-[#1a1a1a] w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(253, 61, 13, 0.1) 2px, transparent 2px),
            radial-gradient(circle at 80% 70%, rgba(253, 61, 13, 0.1) 2px, transparent 2px),
            linear-gradient(45deg, transparent 48%, rgba(253, 61, 13, 0.05) 49%, rgba(253, 61, 13, 0.05) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(253, 61, 13, 0.05) 49%, rgba(253, 61, 13, 0.05) 51%, transparent 52%)
          `,
          backgroundSize: '40px 40px, 40px 40px, 20px 20px, 20px 20px',
          backgroundPosition: '0 0, 20px 20px, 0 0, 10px 10px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 lg:gap-8 xl:gap-10">
          
          {/* Column 1: Fitlife */}
          <div className="flex flex-col">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <BarbellIcon />
              <h2 className="text-white text-xl sm:text-2xl font-bold">Fitlife</h2>
            </div>
            
            {/* Description */}
            <p className="text-[#cccccc] text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
            
            {/* Operating Hours */}
            <div className="flex items-start gap-3 mb-4">
              <div className="mt-1">
                <ClockIcon />
              </div>
              <div className="flex flex-col">
                <p className="text-white text-sm sm:text-base font-medium mb-1">Monday - Friday</p>
                <p className="text-[#cccccc] text-sm">7:00Am - 10:00Pm</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <ClockIcon />
              </div>
              <div className="flex flex-col">
                <p className="text-white text-sm sm:text-base font-medium mb-1">Saturday - Sunday</p>
                <p className="text-[#cccccc] text-sm">7:00Am - 2:00Pm</p>
              </div>
            </div>
          </div>

          {/* Column 2: Our Links */}
          <div className="flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6 relative pb-2">
              Our Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#fd3d0d]"></span>
            </h3>
            
            <ul className="flex flex-col gap-3 sm:gap-4">
              {['Home', 'About Us', 'Classes', 'Blog', 'Contact Us'].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-[#cccccc] text-sm sm:text-base hover:text-[#fd3d0d] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6 relative pb-2">
              Contact Us
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#fd3d0d]"></span>
            </h3>
            
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <LocationIcon />
                </div>
                <p className="text-[#cccccc] text-sm sm:text-base leading-relaxed">
                  Pradhan market Near Mangalam Tarang Muhana Road, Muhana Village, Sanganer, Jaipur, Rajasthan 302029
                </p>
              </div>
              
              {/* Phone Numbers */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <PhoneIcon />
                </div>
                <div className="flex flex-col gap-1">
                  <a href="tel:18001213637" className="text-[#cccccc] text-sm sm:text-base hover:text-[#fd3d0d] transition-colors duration-300">
                    1800-121-3637
                  </a>
                  <a href="tel:+915552348765" className="text-[#cccccc] text-sm sm:text-base hover:text-[#fd3d0d] transition-colors duration-300">
                    +91 555 234-8765
                  </a>
                </div>
              </div>
              
              {/* Email Addresses */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <EnvelopeIcon />
                </div>
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@fitnessplanetclub.com" className="text-[#cccccc] text-sm sm:text-base hover:text-[#fd3d0d] transition-colors duration-300 break-all">
                    info@fitnessplanetclub.com
                  </a>
                  <a href="mailto:services@fitnessplanetclub.com" className="text-[#cccccc] text-sm sm:text-base hover:text-[#fd3d0d] transition-colors duration-300 break-all">
                    services@fitnessplanetclub.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Our Newsletter */}
          <div className="flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6 relative pb-2">
              Our Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#fd3d0d]"></span>
            </h3>
            
            {/* Social Media Icons */}
            <div className="flex gap-4 sm:gap-5">
              {/* Facebook */}
              <a 
                href="#" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#2a2a2a] flex items-center justify-center hover:bg-[#fd3d0d] transition-colors duration-300 group"
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2Z" stroke="white" strokeWidth="1.5" fill="none"/>
                  <path d="M11 7H13C13.5523 7 14 7.44772 14 8V10M11 7V10M11 7V9C11 9.55228 11.4477 10 12 10H13M11 10H13M13 10V12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
              
              {/* Instagram */}
              <a 
                href="#" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#2a2a2a] flex items-center justify-center hover:bg-[#fd3d0d] transition-colors duration-300 group"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="12" height="12" rx="3" stroke="white" strokeWidth="1.5" fill="none"/>
                  <circle cx="10" cy="10" r="2.5" stroke="white" strokeWidth="1.5" fill="none"/>
                  <circle cx="13.5" cy="6.5" r="0.5" fill="white"/>
                </svg>
              </a>
              
              {/* Twitter */}
              <a 
                href="#" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#2a2a2a] flex items-center justify-center hover:bg-[#fd3d0d] transition-colors duration-300 group"
                aria-label="Twitter"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 5L15 15M15 5L5 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Last

