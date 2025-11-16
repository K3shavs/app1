
import React from 'react';
import { Star, Calendar } from 'lucide-react';
import './DestinationCard.css';

const e = React.createElement;

const DestinationCard = ({ destination }) => {
  return e(
    'div',
    { className: 'destination-card' },
    e(
      'div',
      {
        className: 'destination-image',
        style: { backgroundImage: `url(${destination.image})` }
      }
    ),
    e(
      'div',
      { className: 'destination-info' },
      e('h3', { className: 'destination-name' }, destination.name),
      e(
        'div',
        { className: 'destination-meta' },
        e('span', { className: 'destination-price' }, destination.price),
        e(
          'div',
          { className: 'destination-rating' },
          e(Star, { size: 16, fill: 'currentColor' }),
          e('span', null, destination.rating)
        )
      ),
      e(
        'div',
        { className: 'destination-duration' },
        e(Calendar, { size: 16, className: 'duration-icon' }),
        destination.duration
      )
    )
  );
};

export default DestinationCard;
