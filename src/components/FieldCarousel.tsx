'use client'

import React, { useState, useEffect } from 'react';
import { Box, Fade } from '@mui/material';
import FieldBackground from './FieldBackgrounds';

const FieldCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  const fieldImages = [
    'farm1',
    'farm2', 
    'farm3',
    'farm4',
    'farm5',
    'farm6'
  ] as const;

  const interval = 6000; // 6 segundos por imagen
  const fadeDuration = 1500; // 1.5 segundos de transición

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeIn(false);
      
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % fieldImages.length);
        setFadeIn(true);
      }, fadeDuration / 2);
    }, interval);

    return () => clearInterval(timer);
  }, [fieldImages.length, interval, fadeDuration]);

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden',
      }}
    >
      {fieldImages.map((fieldType, index) => (
        <Fade
          key={fieldType}
          in={index === currentIndex && fadeIn}
          timeout={fadeDuration}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
            }}
          >
            <FieldBackground
              variant={fieldType}
              style={{
                width: '100%',
                height: '100%',
                filter: 'brightness(0.6) contrast(1.2) saturate(1.1)',
              }}
            />
            {/* Overlay adicional para mejorar la legibilidad */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.4) 0%, rgba(76, 175, 80, 0.3) 50%, rgba(102, 187, 106, 0.2) 100%)',
              }}
            />
          </Box>
        </Fade>
      ))}
    </Box>
  );
};

export default FieldCarousel;
