import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-8 bg-transparent text-white transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex items-center gap-2">
           <img src="/logo.png" alt="logo" className="h-8" />
           <span className="font-medium">Risheekesh Singh</span>
        </div>
        <div className="text-slate-400 text-sm">
          &#169; 2025 All Rights Reserved
        </div>
        <div className="flex gap-4">
          <a href="https://github.com/risheekeshsingh" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/risheekesh-singh-6b084a327" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
