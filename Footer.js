
import React from 'react';
import './Footer.css';

const e = React.createElement;

const Footer = () => {
  return e(
    'footer',
    { id: 'contact', className: 'footer' },
    e(
      'div',
      { className: 'container' },
      e(
        'div',
        { className: 'footer-content' },
        e(
          'div',
          { className: 'footer-section' },
          e('h3', null, 'TRVL'),
          e(
            'p',
            { className: 'footer-description' },
            'Your gateway to extraordinary travel experiences around the globe. Creating memories that last a lifetime since 2020.'
          )
        ),
        e(
          'div',
          { className: 'footer-section' },
          e('h3', null, 'Quick Links'),
          e(
            'ul',
            null,
            e('li', null, e('a', { href: '#home' }, 'HOME')),
            e('li', null, e('a', { href: '#destinations' }, 'DESTINATION')),
            e('li', null, e('a', { href: '#features' }, 'SERVICES')),
            e('li', null, e('a', { href: '#contact' }, 'CONTACT'))
          )
        ),
        e(
          'div',
          { className: 'footer-section' },
          e('h3', null, 'Destinations'),
          e(
            'ul',
            null,
            e('li', null, e('a', { href: '#' }, 'Europe Tours')),
            e('li', null, e('a', { href: '#' }, 'Asian Adventures')),
            e('li', null, e('a', { href: '#' }, 'African Safaris')),
            e('li', null, e('a', { href: '#' }, 'American Escapes'))
          )
        ),
        e(
          'div',
          { className: 'footer-section' },
          e('h3', null, 'Contact Info'),
          e(
            'ul',
            null,
            e('li', null, '📧 Mohitdebnath@gmail.com'),
            e('li', null, '📞 9872539257'),
            e('li', null, '📍 Shaitan gully, Khatra mehel, Andheri nagar, Shamshan ke piche')
          )
        )
      ),
      e(
        'div',
        { className: 'footer-bottom' },
        e('p', null, '© 2025 TRVL Travels. All rights reserved.')
      )
    )
  );
};

export default Footer;
