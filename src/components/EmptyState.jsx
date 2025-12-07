import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({
    icon: Icon,
    title = 'No data',
    message = 'Get started by adding your first item',
    action,
    actionLabel = 'Add Item'
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 2rem',
                textAlign: 'center',
                color: 'var(--text-muted)'
            }}
        >
            {Icon && (
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                    style={{
                        marginBottom: '1.5rem',
                        padding: '1.5rem',
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '50%'
                    }}
                >
                    <Icon size={48} strokeWidth={1.5} />
                </motion.div>
            )}

            <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '0.5rem',
                color: 'var(--text-primary)'
            }}>
                {title}
            </h3>

            <p style={{
                fontSize: '0.875rem',
                marginBottom: action ? '1.5rem' : 0,
                maxWidth: '400px'
            }}>
                {message}
            </p>

            {action && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={action}
                    style={{
                        padding: '0.75rem 1.5rem',
                        background: 'var(--primary)',
                        color: '#fff',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600',
                        fontSize: '0.875rem'
                    }}
                >
                    {actionLabel}
                </motion.button>
            )}
        </motion.div>
    );
};

export default EmptyState;
