import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import Portfolio from './Portfolio';

const root = document.getElementById('root');
if (root.firstElementChild) {
    hydrateRoot(root, <Portfolio />);
} else {
    createRoot(root).render(<Portfolio />);
}
