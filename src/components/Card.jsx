import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
    children,
    hover = true,
    glow = false,
    padding = '1.5rem',
    className = '',
    onClick,
    style = {},
    ...props
}) => {
    const cardVariants = {
        initial: {
            y: 0,
            boxShadow: 'var(--shadow-md)'
        },
        hover: {
            y: -8,
            boxShadow: glow
                ? '0 16px 48px rgba(0, 0, 0, 0.2), var(--shadow-glow)'
                : 'var(--shadow-lg)',
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1]
            }
        }
    };

    return (
        <motion.div
            className={`glass-card ${className}`}
            variants={hover ? cardVariants : {}}
            initial="initial"
            whileHover={hover ? "hover" : {}}
            onClick={onClick}
            style={{
                padding,
                cursor: onClick ? 'pointer' : 'default',
                ...style
            }}
            {...props}
        >
            {}
            {hover && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="card-hover-overlay"
                />
            )}

            {}
            <div style={{ position: 'relative', zIndex: 1 }}>
                {children}
            </div>
        </motion.div>
    );
};

export default Card;
