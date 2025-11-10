'use client';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    {
      title: "Video Editing",
      description: "Professional video editing services including cutting, transitions, pacing, and storytelling.",
      features: [
        "Raw footage compilation",
        "Scene selection and arrangement",
        "Transition effects",
        "Music synchronization",
        "Pacing and rhythm adjustment"
      ],
      price: "Starting from $500"
    },
    {
      title: "Color Grading",
      description: "Expert color correction and grading to enhance the visual appeal of your footage.",
      features: [
        "Color correction",
        "Color grading",
        "LUT application",
        "Skin tone perfection",
        "Mood enhancement"
      ],
      price: "Starting from $300"
    },
    {
      title: "Motion Graphics",
      description: "Creative motion graphics and visual effects to elevate your content.",
      features: [
        "Custom animations",
        "Text effects",
        "Logo animations",
        "Lower thirds",
        "Visual effects (VFX)"
      ],
      price: "Starting from $400"
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-12 text-center"
        >
          Services & Pricing
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900 rounded-lg p-6 shadow-xl"
            >
              <h2 className="text-2xl font-bold text-white mb-4">{service.title}</h2>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="text-gray-300 flex items-center">
                    <svg
                      className="w-5 h-5 text-blue-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="text-xl font-bold text-blue-500">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}