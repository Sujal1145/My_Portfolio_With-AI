import React, { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeEffects } from './effects';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Journey from './Journey';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

function Portfolio() {
    useLayoutEffect(initializeEffects, []);
    return (
        <>
            <Navigation />
            <Hero />
            <About />
            <Journey />
            <Skills />
            <Projects />
            <Contact />
        </>
    );
}

createRoot(document.getElementById('root')).render(<Portfolio />);
