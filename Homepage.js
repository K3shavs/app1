
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.js';
import HeroSlider from '../components/HeroSlider.js';
import DestinationsSection from '../sections/DestinationsSection.js';
import FeaturesSection from '../sections/FeaturesSection.js';
import CallToAction from '../components/CallToAction.js'; 
import Footer from '../components/Footer.js'; 

const e = React.createElement;

const Homepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); 

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroSlides = [
    {
      image: 'https://i.pinimg.com/originals/d3/45/11/d3451114ab4e1d55ead624930bcff60c.jpg',
      title: 'Discover Paradise',
      subtitle: 'Escape to breathtaking destinations around the world'
    },
    {
      image: 'https://media.timeout.com/images/106041640/750/562/image.jpg',
      title: 'Adventure Awaits',
      subtitle: 'Create memories that will last a lifetime'
    },
    {
      image: 'https://media.timeout.com/images/105859171/750/562/image.jpg',
      title: 'Explore the Unknown',
      subtitle: 'Journey to places beyond your imagination'
    }
  ];

  const destinations = [
    {
      id: 1,
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      price: '₹29,00,000',
      rating: 4.9,
      duration: '7 days'
    },
    {
      id: 2,
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      price: '₹15,00,000',
      rating: 4.8,
      duration: '10 days'
    },
    {
      id: 3,
      name: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      price: '₹75,00,000',
      rating: 4.9,
      duration: '5 days'
    },
    {
      id: 4,
      name: 'Maldives',
      image: 'https://scontent.fpnq10-1.fna.fbcdn.net/v/t39.30808-6/495391017_1232443738440517_5832192447934713171_n.jpg?stp=dst-jpg_s565x565_tt6&_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=3qA-sxVbVXkQ7kNvwFr05xj&_nc_oc=AdnnsVMCRdncJY652gxRAYEgbsQVM-zBwaj_TOau8fuIjXc6gFE_A51qA05GRS7InRs&_nc_zt=23&_nc_ht=scontent.fpnq10-1.fna&_nc_gid=1XLcJWW9dVTcWyg3kjsDZA&oh=00_AfO-5n_vaZ8UhTjVkwdFFd8rXvvJxf7Ge9RrBL5CBEQNqg&oe=68682EF6',
      price: '₹12,00,000',
      rating: 2.9,
      duration: '6 days'
    }
  ];

  const features = [
    {
      icon: 'Plane',
      title: 'Premium Travel',
      description: 'Luxury accommodations and first-class flights to make your journey unforgettable'
    },
    {
      icon: 'Users',
      title: 'Expert Guides',
      description: 'Local experts who know the hidden gems and authentic experiences of each destination'
    },
    {
      icon: 'Camera',
      title: 'Memorable Moments',
      description: 'Create lasting memories with unique experiences tailored to your interests'
    },
    {
      icon: 'MapPin',
      title: 'Custom Itineraries',
      description: 'Personalized travel plans designed specifically for your preferences and schedule'
    },
  ];

  return e(
    'div',
    { className: 'travel-website' },
    e(Navbar, { isMenuOpen: isMenuOpen, toggleMenu: toggleMenu, isScrolled: isScrolled }),
    e(HeroSlider, { slides: heroSlides }),
    e(DestinationsSection, { destinations: destinations }),
    e(FeaturesSection, { features: features }),
    e(CallToAction, null),
    e(Footer, null)
  );
};

export default Homepage;
