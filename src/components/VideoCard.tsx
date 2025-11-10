'use client';
import { motion } from 'framer-motion';

interface VideoCardProps {
  videoUrl: string;
}

export default function VideoCard({ videoUrl }: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-black rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
    >
      <div 
        className="relative group" 
        style={{ aspectRatio: '9/16' }}
      >
        <video
          className="w-full h-full object-cover rounded-xl cursor-pointer"
          autoPlay
          muted
          loop
          playsInline
          controls
          controlsList="nodownload"
          style={{ aspectRatio: '9/16', objectFit: 'cover' }}
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <button
          onClick={() => {
            const video = document.querySelector(`video[src="${videoUrl}"]`);
            if (video) {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              } else {
                video.requestFullscreen();
              }
            }
          }}
          className="absolute top-2 right-2 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/75"
          aria-label="Toggle fullscreen"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0 0l-5-5m-7 11h4m-4 0v4m0-4l5 5m5-9v4m0-4h4m-4 0l5 5"
            />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}