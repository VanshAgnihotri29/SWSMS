import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Tooltip = ({ children, content, position = 'top', delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);

    const positions = {
        top: {
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%) translateY(-8px)',
            marginBottom: '8px'
        },
        bottom: {
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%) translateY(8px)',
            marginTop: '8px'
        },
        left: {
            right: '100%',
            top: '50%',
            transform: 'translateY(-50%) translateX(-8px)',
            marginRight: '8px'
        },
        right: {
            left: '100%',
            top: '50%',
            transform: 'translateY(-50%) translateX(8px)',
            marginLeft: '8px'
        }
    };

    return (
        <div
            style={{ position: 'relative', display: 'inline-block' }}
            onMouseEnter={() => setTimeout(() => setIsVisible(true), delay)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}

            <AnimatePresence>
                {isVisible && content && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.15 }}
                        style={{
                            position: 'absolute',
                            ...positions[position],
                            zIndex: 9999,
                            pointerEvents: 'none'
                        }}
                    >
                        <div
                            style={{
                                background: 'rgba(0, 0, 0, 0.9)',
                                color: '#fff',
                                padding: '0.5rem 0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.85rem',
                                fontFamily: 'var(--font-body)',
                                whiteSpace: 'nowrap',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                                border: '1px solid rgba(255, 255, 255, 0.1)'
                            }}
                        >
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Tooltip;
