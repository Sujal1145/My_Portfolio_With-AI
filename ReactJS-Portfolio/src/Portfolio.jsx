import React from 'react';
import { initializeEffects, useBrowserLayoutEffect } from './effects';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Journey from './Journey';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

export default function Portfolio() {
    useBrowserLayoutEffect(initializeEffects, []);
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
