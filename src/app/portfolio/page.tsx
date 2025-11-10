'use client';
import { motion } from 'framer-motion';
import VideoCard from '@/components/VideoCard';

const portfolioVideos = [
  {
    title: "Summer Festival Aftermovie",
    description: "High-energy festival highlights with dynamic transitions and color grading",
    videoUrl: "/videos/festival.mp4"
  },
  {
    title: "Wedding Highlights",
    description: "Emotional wedding video capturing precious moments with cinematic style",
    videoUrl: "/videos/wedding.mp4"
  },
  {
    title: "Product Launch",
    description: "Sleek and modern product showcase with premium visual effects",
    videoUrl: "/videos/product.mp4"
  },
  {
    title: "Sports Highlight Reel",
    description: "Fast-paced sports editing with impactful moments and dynamic transitions",
    videoUrl: "/videos/sports.mp4"
  },
  {
    title: "Documentary Short",
    description: "Compelling storytelling through careful pacing and scene selection",
    videoUrl: "/videos/documentary.mp4"
  },
  {
    title: "Fashion Collection",
    description: "Stylish fashion video with trendy effects and smooth transitions",
    videoUrl: "/videos/fashion.mp4"
  }
];

export default function Portfolio() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-12 text-center"
        >
          Portfolio
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioVideos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <VideoCard {...video} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}