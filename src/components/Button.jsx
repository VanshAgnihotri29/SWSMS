import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    fullWidth = false,
    onClick,
    className = '',
    style = {},
    ...props
}) => {
    const iconSizes = {
        sm: 16,
        md: 18,
        lg: 20
    };

    const iconSize = iconSizes[size] || 18;

    const buttonClass = `
        btn 
        btn-${variant}
        btn-${size}
        ${fullWidth ? 'w-full' : ''} 
        ${disabled || loading ? 'btn-disabled' : ''}
        ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
        <motion.button
            whileHover={!disabled && !loading ? { scale: 1.02, y: -2 } : {}}
            whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
            className={buttonClass}
            style={style}
            onClick={disabled || loading ? undefined : onClick}
            disabled={disabled || loading}
            {...props}
        >
            <motion.div
                animate={{
                    x: ['-200%', '200%']
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear'
                }}
                className="shimmer-overlay"
            />

            <span className="btn-content-wrapper">
                {loading && (
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="btn-loading-spinner"
                        style={{
                            width: iconSize,
                            height: iconSize
                        }}
                    />
                )}
                {!loading && Icon && iconPosition === 'left' && <Icon size={iconSize} />}
                {children}
                {!loading && Icon && iconPosition === 'right' && <Icon size={iconSize} />}
            </span>
        </motion.button>
    );
};

export default Button;
