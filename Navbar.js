
import React from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const e = React.createElement;

const Navbar = ({ isMenuOpen, toggleMenu, isScrolled }) => {
  return e(
    'nav',
    { className: `navbar ${isScrolled ? 'scrolled' : ''}` },
    e(
      'div',
      { className: 'nav-container' },
      e('a', { href: '#', className: 'logo' }, 'TRVL'),
      e(
        'ul',
        { className: 'nav-links' },
        e('li', null, e('a', { href: '#home' }, 'HOME')),
        e('li', null, e('a', { href: '#destinations' }, 'DESTINATION')),
        e('li', null, e('a', { href: '#features' }, 'SERVICES')),
        e('li', null, e('a', { href: '#contact' }, 'CONTACT'))
      ),
      e(
        'button',
        { className: 'mobile-menu-btn', onClick: toggleMenu },
        e(Menu, null)
      )
    ),
    e(
      'div',
      { className: `mobile-nav ${isMenuOpen ? 'open' : ''}` },
      e(
        'button',
        { className: 'mobile-close', onClick: toggleMenu },
        e(X, null)
      ),
      e('a', { href: '#home', onClick: toggleMenu }, 'HOME'),
      e('a', { href: '#destinations', onClick: toggleMenu }, 'DESTINATION'),
      e('a', { href: '#features', onClick: toggleMenu }, 'SERVICES'),
      e('a', { href: '#contact', onClick: toggleMenu }, 'CONTACT')
    )
  );
};

export default Navbar;