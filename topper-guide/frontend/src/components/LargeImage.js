import React from 'react';

const LargeImage = ({ subjectId }) => {
  // Simulate loading a large image
  return (
    <img
      src={`https://via.placeholder.com/200x150?text=${subjectId}`}
      alt={`Large image for ${subjectId}`}
    />
  );
};

export default LargeImage;