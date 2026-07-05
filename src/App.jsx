import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SmoothScroll from './components/SmoothScroll';

const About = lazy(() => import('./components/About'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const Services = lazy(() => import('./components/Services'));
const Contact = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('./components/Footer'));
const Chatbot = lazy(() => import('./components/Chatbot'));
const BackgroundVideo = lazy(() => import('./components/BackgroundVideo'));

function App() {
  return (
    <SmoothScroll>
      <Suspense fallback={<div className="min-h-screen bg-slate-900" />}>
        <BackgroundVideo />
      </Suspense>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <Suspense fallback={<div className="py-20 text-center text-white">Loading...</div>}>
          <About />
          <Dashboard />
          <Services />
          <Contact />
          <Footer />
          <Chatbot />
        </Suspense>
      </div>
    </SmoothScroll>
  );
}

export default App;
