import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Paintbrush, BarChart, Smartphone, Camera, Layout } from 'lucide-react';

const Services = () => {
  const services = [
    { title: 'Web Development', icon: <Layout />, desc: 'Building responsive, high-performance websites using modern frameworks.' },
    { title: 'Graphic Design', icon: <Paintbrush />, desc: 'Creating visually stunning designs for branding, social media, and more.' },
    { title: 'Digital Marketing', icon: <BarChart />, desc: 'Boosting your online presence through data-driven marketing strategies.' },
    { title: 'Icon Design', icon: <Smartphone />, desc: 'Crafting unique and intuitive icons for applications and web platforms.' },
    { title: 'Photography', icon: <Camera />, desc: 'Capturing moments that tell a story with professional-grade quality.' },
    { title: 'Apps Development', icon: <Smartphone />, desc: 'Creating powerful, user-friendly mobile applications for iOS and Android.' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1, 
        delayChildren: 0.2 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
        >
          <h2 className="text-4xl font-bold text-white inline-block relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-blue-500">
            My Services
          </h2>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="p-8 rounded-2xl bg-[#5865F2]/[0.08] backdrop-blur-[24px] border border-white/[0.12] shadow-[0_10px_40px_rgba(0,0,0,0.35),0_0_25px_rgba(88,101,242,0.25)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.45),0_0_40px_rgba(88,101,242,0.45)] hover:border-white/[0.25] transition-all group"
              style={{ transitionDuration: '0.4s' }}
            >
              <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/[0.12] shadow-[0_0_20px_rgba(88,101,242,0.3)] text-blue-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(88,101,242,0.5)] transition-all" style={{ transitionDuration: '0.4s' }}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-slate-300 leading-relaxed transition-colors" style={{ transitionDuration: '0.4s' }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
