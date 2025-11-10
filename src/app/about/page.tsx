'use client';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 p-8 rounded-lg shadow-xl"
        >
          <h1 className="text-4xl font-bold text-white mb-8">About Me</h1>
          
          <div className="space-y-6 text-gray-300">
            <p>
              Hi, I'm Gio, a passionate video editor with a keen eye for detail and storytelling. 
              With years of experience in the field, I've developed a unique style that combines 
              technical precision with creative flair.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">My Approach</h2>
            <p>
              Every project is an opportunity to create something unique. I believe in the power 
              of visual storytelling and how it can captivate, inspire, and move people. My work 
              combines technical expertise with artistic vision to deliver compelling content.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Expertise</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Video Editing & Post-Production</li>
              <li>Color Grading & Color Correction</li>
              <li>Motion Graphics & Visual Effects</li>
              <li>Sound Design & Audio Mixing</li>
              <li>Content Strategy & Storytelling</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Tools & Software</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Adobe Premiere Pro</li>
              <li>After Effects</li>
              <li>DaVinci Resolve</li>
              <li>Final Cut Pro</li>
              <li>Adobe Audition</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}