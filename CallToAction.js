
import React from 'react';
import { ArrowRight } from 'lucide-react';
import './CallToAction.css';

const e = React.createElement;

const CallToAction = () => {
  return e(
    'section',
    { className: 'section cta-section' },
    e(
      'div',
      { className: 'container' },
      e('h2', { className: 'cta-title' }, 'Ready for Your Next Adventure?'),
      e(
        'p',
        { className: 'cta-subtitle' },
        'Join thousands of satisfied travelers who have discovered the world with Wanderlust'
      ),
      e(
        'a',
        { href: '#contact', className: 'cta-button' },
        'Plan Your Trip ',
        e(ArrowRight, { size: 20 })
      )
    )
  );
};

export default CallToAction;
