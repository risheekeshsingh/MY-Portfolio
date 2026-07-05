import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl font-bold text-white inline-block relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-blue-500">
            About Me
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img 
                src="/image.webp" 
                alt="Profile" 
                className="relative w-full max-w-[420px] sm:max-w-[550px] lg:max-w-[600px] aspect-[3/4] object-cover object-top rounded-2xl shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Designing Is My Passion</h3>
            <p className="text-slate-400 leading-relaxed text-lg md:text-justify">
              I am a B.Tech Computer Science Engineering student at Dayananda Sagar University with a strong passion for designing and building user-friendly digital experiences. Designing is not just a skill for me—it is my passion. I enjoy creating clean, modern, and intuitive interfaces that make technology simple and enjoyable to use. 
            </p>
            <p className="text-slate-400 leading-relaxed text-lg mt-4 md:text-justify">
              With a solid foundation in programming and full-stack web development, I combine UI/UX design principles with frontend technologies such as HTML, CSS, JavaScript, React.js, and modern tools like Figma to build responsive and scalable web applications.
            </p>

            <div className="mt-8">
              <a 
                href="/Risheekesh_Rajput_Resume_With_Projects.pdf" 
                target="_blank"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
