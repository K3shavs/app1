
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import './HeroSlider.css';

const e = React.createElement;

const HeroSlider = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return e(
    'section',
    { id: 'home', className: 'hero-slider' },
    slides.map((slide, index) =>
      e(
        'div',
        {
          key: index,
          className: 'hero-slide',
          style: {
            backgroundImage: `url(${slide.image})`,
            opacity: currentSlide === index ? 1 : 0
          }
        },
        e(
          'div',
          { className: 'hero-content' },
          e('h1', { className: 'hero-title' }, slide.title),
          e('p', { className: 'hero-subtitle' }, slide.subtitle),
          e(
            'a',
            { href: '#destinations', className: 'hero-cta' },
            'Start Your Journey ',
            e(ArrowRight, { size: 20 })
          )
        )
      )
    ),
    e(
      'div',
      { className: 'slide-indicators' },
      slides.map((_, index) =>
        e('div', {
          key: index,
          className: `slide-indicator ${currentSlide === index ? 'active' : ''}`,
          onClick: () => setCurrentSlide(index)
        })
      )
    )
  );
};

export default HeroSlider;
