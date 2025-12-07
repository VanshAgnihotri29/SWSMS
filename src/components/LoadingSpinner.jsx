import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'medium', text = 'Loading...' }) => {
    const sizes = {
        small: { spinner: 24, container: 40 },
        medium: { spinner: 40, container: 60 },
        large: { spinner: 60, container: 80 }
    };

    const { spinner, container } = sizes[size];

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '2rem'
        }}>
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{
                    width: `${spinner}px`,
                    height: `${spinner}px`,
                    border: '3px solid rgba(212, 175, 55, 0.2)',
                    borderTop: '3px solid var(--accent)',
                    borderRadius: '50%'
                }}
            />
            {text && (
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.875rem',
                    animation: 'pulse 2s ease-in-out infinite'
                }}>
                    {text}
                </p>
            )}
        </div>
    );
};

export default LoadingSpinner;
