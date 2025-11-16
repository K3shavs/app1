
import React from 'react';
import DestinationCard from '../components/DestinationCard.js';
import './DestinationsSection.css'; 

const e = React.createElement;

const DestinationsSection = ({ destinations }) => {
  return e(
    'section',
    { id: 'destinations', className: 'section destinations-section' },
    e(
      'div',
      { className: 'container' },
      e('h2', { className: 'section-title' }, 'Popular Destinations'),
      e(
        'p',
        { className: 'section-subtitle' },
        'Discover the world\'s most breathtaking locations with our curated selection of premium travel experiences'
      ),
      e(
        'div',
        { className: 'destinations-grid' },
        destinations.map((destination) =>
          e(DestinationCard, { key: destination.id, destination: destination })
        )
      )
    )
  );
};

export default DestinationsSection;
