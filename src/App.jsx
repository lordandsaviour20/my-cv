import React, { useEffect, useRef } from 'react';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Footer from './Footer.jsx';

function App() {
  const mainRef = useRef(null);

  useEffect(() => {
    const container = mainRef.current;
    if (!container) return;

    const allLines = container.querySelectorAll('h1, h3, h4, h5, p, li, .line');     //Finds EVERY piece of text in the whole app

    allLines.forEach((line, index) => {                                             // Assign the stagger delay to every single one in order
      line.style.transitionDelay = `${index * 0.05}s`;
    });

    const observer = new IntersectionObserver(([entry]) => {                        //Watch for the very top of the page to start the wave[cite: 5]
      if (entry.isIntersecting) {
        container.classList.add('revealed');
      }
    }, { threshold: 0.01 });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={mainRef} className="reveal-section">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}

export default App;