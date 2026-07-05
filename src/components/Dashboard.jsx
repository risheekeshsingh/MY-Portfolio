import React from 'react';
import { motion } from 'framer-motion';
import GithubActivity from './GithubActivity';
import { 
  Projector, 
  Award, 
  Trophy, 
  BookOpen, 
  Rocket, 
  Code2, 
  Layout, 
  Cpu, 
  Database,
  Terminal,
  Brain,
  ExternalLink,
  GitBranch,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Projects', value: '8', icon: <Projector className="text-blue-500" />, color: 'from-blue-500/20 to-blue-600/20' },
    { title: 'GitHub Commits', value: '250+', icon: <GitBranch className="text-purple-500" />, color: 'from-purple-500/20 to-purple-600/20' },
    { title: 'Certifications', value: '5', icon: <Award className="text-yellow-500" />, color: 'from-yellow-500/20 to-yellow-600/20' },
    { title: 'Hackathons', value: '2', icon: <Trophy className="text-orange-500" />, color: 'from-orange-500/20 to-orange-600/20' },
    { title: 'Courses Done', value: '10', icon: <BookOpen className="text-green-500" />, color: 'from-green-500/20 to-green-600/20' },
    { title: 'Learning Status', value: 'Active', icon: <Rocket className="text-pink-500" />, color: 'from-pink-500/20 to-pink-600/20' },
  ];

  const technicalJourney = [
    {
      year: "2024",
      skills: [
        { name: 'HTML/CSS', role: 'Frontend Development', level: 'Advanced', percentage: 90, icon: <Layout size={16} /> },
        { name: 'JavaScript', role: 'Frontend Development', level: 'Advanced', percentage: 85, icon: <Terminal size={16} /> },
        { name: 'Git & GitHub', role: 'Version Control', level: 'Advanced', percentage: 90, icon: <GitBranch size={16} /> },
      ]
    },
    {
      year: "2025",
      skills: [
        { name: 'React.js', role: 'Frontend Development', level: 'Advanced', percentage: 85, icon: <Code2 size={16} /> },
        { name: 'Node.js', role: 'Backend Development', level: 'Intermediate', percentage: 80, icon: <Database size={16} /> },
        { name: 'Express.js', role: 'Backend Development', level: 'Intermediate', percentage: 75, icon: <Database size={16} /> },
        { name: 'MySQL', role: 'Database Management', level: 'Advanced', percentage: 90, icon: <Database size={16} /> },
      ]
    },
    {
      year: "2026",
      skills: [
        { name: 'Python', role: 'Programming Language', level: 'Advanced', percentage: 80, icon: <Terminal size={16} /> },
        { name: 'Flask', role: 'Backend Development', level: 'Intermediate', percentage: 70, icon: <Database size={16} /> },
        { name: 'MongoDB', role: 'Database Management', level: 'Advanced', percentage: 95, icon: <Database size={16} /> },
        { name: 'SQL', role: 'Database Management', level: 'Intermediate', percentage: 70, icon: <Database size={16} /> },
      ]
    },
    {
      year: "2027",
      skills: [
        { name: 'Prompt Engineering', role: 'AI Specialization', level: 'Advanced', icon: <Brain size={16} /> },
        { name: 'AI Agents', role: 'AI Specialization', level: 'Advanced', icon: <Brain size={16} /> },
        { name: 'OpenAI APIs', role: 'AI Integration', level: 'Advanced', icon: <Code2 size={16} /> },
        { name: 'LLM Applications', role: 'AI Specialization', level: 'Advanced', icon: <Brain size={16} /> },
        { name: 'AI Agent Development', role: 'AI Specialization', level: 'Advanced', icon: <Brain size={16} /> },
        { name: 'Multi-Agent Systems', role: 'AI Specialization', level: 'Advanced', icon: <Brain size={16} /> },
      ]
    }
  ];

  const learnings = [
    { title: 'AI Agents', desc: 'Building autonomous LLM workflows', icon: <Rocket size={20} /> },
    { title: 'Full Stack Development', desc: 'Modern MERN & Next.js scaling', icon: <Code2 size={20} /> },
    { title: 'Data Structures & Algorithms', desc: 'Optimization and problem solving', icon: <Terminal size={20} /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section id="dashboard" className="py-24 bg-transparent transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl font-bold text-white mb-8">
            Professional Dashboard
          </h2>
        </motion.div>


        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`p-6 rounded-2xl bg-slate-800 border border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group`}
            >
              <div className={`absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br ${stat.color} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="mb-4 p-3 bg-slate-700 w-fit rounded-xl relative z-10">
                {stat.icon}
              </div>
              <p className="text-slate-400 text-sm font-medium mb-1 relative z-10">{stat.title}</p>
              <h4 className="text-2xl font-bold text-white relative z-10">{stat.value}</h4>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-col gap-8">
          
          {/* Technical Journey Section */}
          <div className="relative w-full mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-16"
            >
              <h3 className="text-3xl sm:text-4xl font-bold text-white inline-flex items-center justify-center gap-4 relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-blue-500">
                <Code2 className="text-blue-500" size={32} /> Technical Journey
              </h3>
            </motion.div>
            
            <div className="relative max-w-5xl mx-auto py-12 px-4 sm:px-6">
              {/* Animated timeline center line (Desktop) and left line (Mobile) */}
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent z-0"
              />

              {technicalJourney.map((period, pIdx) => (
                <div key={pIdx} className="mb-24 relative z-10">
                  {/* Year Node */}
                  <div className="flex justify-start md:justify-center items-center mb-16 relative">
                    <div className="absolute left-[24px] md:left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)] z-20">
                      <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{period.year}</span>
                    </div>
                  </div>

                  {/* Skills Grid for the year */}
                  <div className="relative w-full">
                    {period.skills.map((skill, sIdx) => {
                      const isLeft = sIdx % 2 === 0;
                      return (
                        <div key={sIdx} className={`relative flex flex-col md:flex-row items-center w-full mb-6 ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}>
                          
                          {/* Desktop Timeline Node for Card */}
                          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] z-20" />
                          
                          {/* Mobile Timeline Node for Card */}
                          <div className="md:hidden absolute left-[24px] transform -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] z-20" />

                          {/* Connector Line (Desktop) */}
                          <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px ${isLeft ? 'right-1/2 w-[2rem] bg-gradient-to-r from-transparent to-purple-500/50' : 'left-1/2 w-[2rem] bg-gradient-to-r from-purple-500/50 to-transparent'}`} />
                          
                          {/* Card */}
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: sIdx * 0.15 }}
                            className={`w-full pl-[64px] md:pl-0 md:w-[calc(50%-2rem)]`}
                          >
                            <div className="p-5 rounded-2xl bg-[#0f172a59] backdrop-blur-xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 group">
                              <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                  <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-all shadow-inner">
                                    {skill.icon}
                                  </div>
                                  <div>
                                    <h4 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">{skill.name}</h4>
                                    <p className="text-blue-400/90 text-xs font-medium tracking-wide">{skill.role}</p>
                                  </div>
                                </div>
                                <span className="text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 bg-slate-800/80 rounded-full text-slate-300 border border-slate-700 shadow-sm">
                                  {skill.level}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamically Fetched GitHub Activity Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <GithubActivity username="risheekeshsingh" />
          </motion.div>
        </div>

        {/* Current Learning Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-800/50 backdrop-blur-xl border border-slate-700 shadow-2xl"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Rocket className="text-pink-500" /> Currently Learning
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {learnings.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-700 shadow-md flex items-start gap-4 hover:shadow-lg transition-all duration-300 border border-slate-600">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">{item.title}</h4>
                  <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>



      </div>
    </section>
  );
};

export default Dashboard;
