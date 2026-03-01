'use client';

import React from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string;
  height?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  className?: string;
}

export default function Skeleton({ width, height, variant = 'text', className = '' }: SkeletonProps) {
  const style = {
    width: width || (variant === 'circular' ? '2.5rem' : '100%'),
    height: height || (variant === 'text' ? '1rem' : variant === 'circular' ? '2.5rem' : 'auto'),
  };
  
  return (
    <div 
      className={`${styles.skeleton} ${styles[variant]} ${className}`}
      style={style}
    />
  );
}
