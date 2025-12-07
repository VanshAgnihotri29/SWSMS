import React from 'react';
import { motion } from 'framer-motion';

const ConfirmDialog = ({ isOpen, onConfirm, onCancel, title, message, confirmText = "Confirm", cancelText = "Cancel", type = "danger" }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9998,
            padding: '1rem'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card"
                style={{
                    maxWidth: '400px',
                    width: '100%',
                    padding: '2rem'
                }}
            >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: '600' }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>{message}</p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        onClick={onCancel}
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(255,255,255,0.05)',
                            color: 'var(--text-secondary)',
                            fontWeight: '500'
                        }}
                    >
                        {cancelText}
                    </button>
                    <button
                        onClick={onConfirm}
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: type === 'danger' ? '#ef4444' : 'var(--primary)',
                            color: '#fff',
                            fontWeight: '600'
                        }}
                    >
                        {confirmText}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default ConfirmDialog;
