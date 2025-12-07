import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 4000);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    const toast = {
        success: (msg) => addToast(msg, 'success'),
        error: (msg) => addToast(msg, 'error'),
        info: (msg) => addToast(msg, 'info'),
        warning: (msg) => addToast(msg, 'warning')
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle size={20} />;
            case 'error': return <XCircle size={20} />;
            case 'warning': return <AlertTriangle size={20} />;
            default: return <Info size={20} />;
        }
    };

    const getColor = (type) => {
        switch (type) {
            case 'success': return '#22c55e';
            case 'error': return '#ef4444';
            case 'warning': return '#f59e0b';
            default: return '#3b82f6';
        }
    };

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <div style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
            }}>
                <AnimatePresence>
                    {toasts.map(({ id, message, type }) => (
                        <motion.div
                            key={id}
                            initial={{ opacity: 0, x: 100, scale: 0.3 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                            style={{
                                background: 'rgba(24, 24, 27, 0.95)',
                                backdropFilter: 'blur(12px)',
                                padding: '1rem 1.5rem',
                                borderRadius: 'var(--radius-sm)',
                                border: `1px solid ${getColor(type)}30`,
                                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                color: '#fff',
                                minWidth: '300px',
                                maxWidth: '400px'
                            }}
                        >
                            <div style={{ color: getColor(type) }}>
                                {getIcon(type)}
                            </div>
                            <span style={{ flex: 1, fontSize: '0.9rem' }}>{message}</span>
                            <button
                                onClick={() => removeToast(id)}
                                style={{
                                    color: 'var(--text-muted)',
                                    opacity: 0.7,
                                    fontSize: '1.2rem',
                                    lineHeight: 1,
                                    padding: '0 0.25rem'
                                }}
                            >
                                ×
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};
