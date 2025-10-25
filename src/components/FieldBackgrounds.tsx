'use client'

import React from 'react';
import { Box } from '@mui/material';

interface FieldBackgroundProps {
  variant: 'farm1' | 'farm2' | 'farm3' | 'farm4' | 'farm5' | 'farm6';
  style?: React.CSSProperties;
}

const FieldBackground: React.FC<FieldBackgroundProps> = ({ variant, style }) => {
  const getBackgroundStyle = () => {
    switch (variant) {
      case 'farm1':
        return {
          background: `
            linear-gradient(135deg, #87CEEB 0%, #98FB98 30%, #90EE90 60%, #8FBC8F 100%),
            radial-gradient(circle at 20% 80%, #F0E68C 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, #DDA0DD 0%, transparent 50%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.3) 0%, transparent 30%),
              radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.2) 0%, transparent 40%)
            `,
          }
        };
      
      case 'farm2':
        return {
          background: `
            linear-gradient(45deg, #F5DEB3 0%, #DEB887 25%, #D2B48C 50%, #BC8F8F 75%, #A0522D 100%),
            radial-gradient(ellipse at center, #F4A460 0%, transparent 70%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              repeating-linear-gradient(90deg, transparent 0%, rgba(139, 69, 19, 0.1) 1px, transparent 2px),
              repeating-linear-gradient(0deg, transparent 0%, rgba(160, 82, 45, 0.1) 1px, transparent 2px)
            `,
          }
        };
      
      case 'farm3':
        return {
          background: `
            linear-gradient(180deg, #87CEEB 0%, #98FB98 40%, #32CD32 70%, #228B22 100%),
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 60%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.3) 0%, transparent 30%),
              radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.2) 0%, transparent 40%)
            `,
          }
        };
      
      case 'farm4':
        return {
          background: `
            linear-gradient(135deg, #DDA0DD 0%, #98FB98 30%, #F0E68C 60%, #DEB887 100%),
            radial-gradient(ellipse at 30% 70%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              repeating-linear-gradient(45deg, transparent 0%, rgba(255, 255, 255, 0.1) 1px, transparent 2px)
            `,
          }
        };
      
      case 'farm5':
        return {
          background: `
            linear-gradient(90deg, #F0E68C 0%, #98FB98 25%, #32CD32 50%, #228B22 75%, #006400 100%),
            radial-gradient(circle at 60% 40%, rgba(255, 255, 255, 0.2) 0%, transparent 60%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 40% 60%, rgba(255, 255, 255, 0.3) 0%, transparent 40%),
              radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.2) 0%, transparent 50%)
            `,
          }
        };
      
      case 'farm6':
        return {
          background: `
            linear-gradient(45deg, #E6E6FA 0%, #DDA0DD 20%, #98FB98 40%, #32CD32 60%, #228B22 80%, #006400 100%),
            radial-gradient(ellipse at center, rgba(255, 255, 255, 0.3) 0%, transparent 70%)
          `,
          position: 'relative' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              repeating-linear-gradient(30deg, transparent 0%, rgba(255, 255, 255, 0.1) 1px, transparent 2px),
              repeating-linear-gradient(60deg, transparent 0%, rgba(255, 255, 255, 0.05) 1px, transparent 3px)
            `,
          }
        };
      
      default:
        return {};
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        ...getBackgroundStyle(),
        ...style,
      }}
    />
  );
};

export default FieldBackground;
