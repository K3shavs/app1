
import React from 'react';
import FeatureCard from '../components/FeatureCard.js';
import { Plane, Users, Camera, MapPin } from 'lucide-react';
import './FeaturesSection.css';

const e = React.createElement;

const FeaturesSection = ({ features }) => {
 
  const iconComponents = { Plane, Users, Camera, MapPin };

  return e(
    'section',
    { id: 'features', className: 'section features-section' },
    e(
      'div',
      { className: 'container' },
      e('h2', { className: 'section-title' }, 'Why Choose Wanderlust'),
      e(
        'p',
        { className: 'section-subtitle' },
        'Experience travel like never before with our premium services and personalized attention to detail'
      ),
      e(
        'div',
        { className: 'features-grid' },
        features.map((feature, index) =>
          e(FeatureCard, {
            key: index,
            icon: iconComponents[feature.icon],
            title: feature.title,
            description: feature.description
          })
        )
      )
    )
  );
};

export default FeaturesSection;
