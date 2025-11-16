
import React from 'react';
import './FeatureCard.css';

const e = React.createElement;

const FeatureCard = ({ icon: IconComponent, title, description }) => { 
  return e(
    'div',
    { className: 'feature-card' },
    e(
      'div',
      { className: 'feature-icon' },
      IconComponent && e(IconComponent, null) 
    ),
    e('h3', { className: 'feature-title' }, title),
    e('p', { className: 'feature-description' }, description)
  );
};

export default FeatureCard;
