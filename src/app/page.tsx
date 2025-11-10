'use client';
import { motion } from 'framer-motion';
import VideoCard from '@/components/VideoCard';
import { useRef, useState } from 'react';
import TypewriterComponent from '@/components/TypewriterComponent';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const aboutRef = useRef<HTMLElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation Bar */}
      <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-white text-xl font-bold cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                MY WORKS
              </span>
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button onClick={() => scrollToSection(portfolioRef)} className="text-gray-300 hover:text-white px-3 py-2 rounded-md">
                  Portfolio
                </button>
                <button onClick={() => scrollToSection(aboutRef)} className="text-gray-300 hover:text-white px-3 py-2 rounded-md">
                  About
                </button>
                <button onClick={() => scrollToSection(contactRef)} className="text-gray-300 hover:text-white px-3 py-2 rounded-md">
                  Contact
                </button>
              </div>
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-white p-2"
                aria-label="Toggle menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
          {/* Mobile Menu */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-black/95 backdrop-blur-sm"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => {
                    scrollToSection(portfolioRef);
                    setIsOpen(false);
                  }}
                  className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md"
                >
                  Portfolio
                </button>
                <button
                  onClick={() => {
                    scrollToSection(aboutRef);
                    setIsOpen(false);
                  }}
                  className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md"
                >
                  About
                </button>
                <button
                  onClick={() => {
                    scrollToSection(contactRef);
                    setIsOpen(false);
                  }}
                  className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black z-10" />
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <TypewriterComponent
              text="I'm Gio Estrada"
              delay={150}
              className="text-5xl md:text-7xl font-bold text-white"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl text-gray-200 font-light italic">
              "The art of video editing is the art of storytelling. Every cut, every transition, every frame matters."
            </p>
            <p className="text-lg md:text-xl text-gray-400">
              Turning Moments into Masterpieces
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={portfolioRef} className="py-20 px-4 max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl font-bold text-white mb-12 text-center"
        >
          Portfolio
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 max-w-[1600px] mx-auto">
          <VideoCard videoUrl="/videos/port4.mp4" />
          <VideoCard videoUrl="/videos/cvlab_compressed.mp4" />
          <VideoCard videoUrl="/videos/colorise_compressed.mp4" />
          <VideoCard videoUrl="/videos/children.mp4" />
          <VideoCard videoUrl="/videos/port1.mp4" />
          <VideoCard videoUrl="/videos/port2.mp4" />
          <VideoCard videoUrl="/videos/port3.mp4" />
          <VideoCard videoUrl="/videos/starbucks.mp4" />
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 px-4 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-white mb-12 text-center"
          >
            About Me
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden">
                <img
                  src="/images/mypic.jpg"
                  alt="Gio - Video Editor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600 rounded-full -z-10"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-600/30 rounded-full -z-10"></div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="space-y-6">
                <p className="text-gray-300 text-lg leading-relaxed">
                  A video editor from the Philippines with a passion for helping brands grow through impactful video content. 
                  I'm not just an editor; I see myself as your business partner.
                </p>
                
                <p className="text-gray-300 text-lg leading-relaxed">
                  With expertise in motion graphics, 3D animation, minimalist text design, smooth transitions, and curated B-roll, 
                  I create videos that resonate and drive engagement. I'm also up-to-date with the latest trends and styles that 
                  are proven to boost engagement on platforms like TikTok, Instagram, and YouTube Shorts.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  I offer high-quality edits and treating every project with the same dedication as my own.
                </p>
              </div>
              
              <div className="mt-8">
                <div className="p-6 bg-black/50 backdrop-blur-sm rounded-lg transform hover:scale-105 transition-transform duration-300 border border-gray-800">
                  <h3 className="text-xl font-bold text-white mb-3">Video Editing Services</h3>
                  <ul className="space-y-2 text-gray-400">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Social Media Content
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Brand Stories
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Promotional Videos
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-white mb-12 text-center"
          >
            Contact Me
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl mx-auto mb-12 text-center"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 mb-8">
              <h3 className="text-xl text-white font-semibold mb-4">Availability Hours</h3>
              <div className="space-y-2 text-gray-300">
                <p>Monday - Sat: 2:00 AM - 10:00 AM (PHT)</p>
                <p className="text-sm text-gray-400 mt-4">*PHT - Philippine Time (UTC+8)</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <a
              href="https://wa.me/639912231498"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#128C7E] transition-colors duration-300 rounded-xl p-6 flex items-center space-x-4 group"
            >
              {/* WhatsApp Icon */}
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <div>
                {/* Philippines Flag Emoji and Text */}
                <div className="text-white text-lg font-semibold mb-1">
                  🇵🇭 WhatsApp
                </div>
                <div className="text-white font-medium">
                  +63 991 223 1498
                </div>
              </div>
              {/* Arrow Icon */}
              <svg
                className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
