import { motion, useScroll, useTransform } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const Hero = () => {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], [0, 50]);
  const imageY = useTransform(scrollY, [0, 500], [0, -50]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col md:flex-row items-center overflow-hidden bg-transparent transition-colors duration-500"
    >
      {/* Text Content - Left Side */}
      <div className="relative z-20 w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 order-2 md:order-1">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl font-medium mb-4 text-slate-400"
          >
            Hello, I am
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight tracking-tighter"
          >
            <Typewriter
              options={{
                delay: 100,
                cursor: '',
              }}
              onInit={(typewriter) => {
                typewriter
                  .pauseFor(500)
                  .typeString('<span class="block text-white">Risheekesh</span>')
                  .typeString('<span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">Singh</span>')
                  .start();
              }}
            />
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-slate-400 font-medium max-w-lg mb-12 leading-relaxed"
          >
            <p>Computer Science Engineer</p>
            <p>Full Stack Developer & AI Engineer</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-6"
          >
            <a href="#dashboard" className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all transform hover:-translate-y-1">
              Dashboard
            </a>
            <a href="#contact" className="px-10 py-5 bg-transparent border-2 border-slate-700 text-white font-bold rounded-2xl hover:bg-slate-800/50 transition-all transform hover:-translate-y-1">
              Hire Me
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero Image - Right Side */}
      <div className="relative z-10 w-full md:w-1/2 h-[50vh] md:h-screen order-1 md:order-2 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full bg-no-repeat transition-all duration-700 grayscale-[20%] hover:grayscale-0"
          style={{
            y: imageY,
            backgroundImage: "url('/hero-photo.webp')",
            backgroundPosition: "center top",
            backgroundSize: "cover",
          }}
        ></motion.div>
        {/* Modern Blending Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-color via-bg-color/0 to-transparent dark:from-bg-color dark:via-bg-color/0 hidden md:block transition-colors duration-500"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-color via-transparent to-transparent md:hidden transition-colors duration-500"></div>
      </div>
      
      {/* Scroll Hint */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-10 opacity-20 hidden lg:block"
      >
        <div className="w-[1px] h-20 bg-text-color rounded-full"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
