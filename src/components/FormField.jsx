import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const FormField = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    onBlur,
    error,
    required = false,
    placeholder,
    disabled = false,
    min,
    max,
    step,
    options, 
    rows, 
    icon: Icon,
    helperText
}) => {
    const inputId = `field-${name}`;

    const inputStyle = {
        width: '100%',
        padding: Icon ? '0.75rem 1rem 0.75rem 3rem' : '0.75rem 1rem',
        background: 'rgba(255,255,255,0.05)',
        border: error ? '1px solid #ef4444' : '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        color: '#fff',
        fontSize: '0.9rem',
        outline: 'none',
        transition: 'all 0.2s',
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'text'
    };

    const renderInput = () => {
        if (type === 'select') {
            return (
                <select
                    id={inputId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    disabled={disabled}
                    required={required}
                    style={inputStyle}
                >
                    <option value="">Select {label}</option>
                    {options?.map((option) => (
                        <option
                            key={typeof option === 'string' ? option : option.value}
                            value={typeof option === 'string' ? option : option.value}
                        >
                            {typeof option === 'string' ? option : option.label}
                        </option>
                    ))}
                </select>
            );
        }

        if (type === 'textarea') {
            return (
                <textarea
                    id={inputId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    disabled={disabled}
                    required={required}
                    placeholder={placeholder}
                    rows={rows || 3}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
                />
            );
        }

        return (
            <input
                id={inputId}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                disabled={disabled}
                required={required}
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                style={inputStyle}
            />
        );
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {}
            {label && (
                <label
                    htmlFor={inputId}
                    style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                    }}
                >
                    {label}
                    {required && <span style={{ color: '#ef4444' }}>*</span>}
                </label>
            )}

            {}
            <div style={{ position: 'relative' }}>
                {Icon && (
                    <Icon
                        size={18}
                        style={{
                            position: 'absolute',
                            left: '1rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--text-muted)',
                            pointerEvents: 'none'
                        }}
                    />
                )}

                {renderInput()}
            </div>

            {}
            <AnimatePresence mode="wait">
                {error ? (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: '#ef4444',
                            fontSize: '0.75rem'
                        }}
                    >
                        <AlertCircle size={14} />
                        <span>{error}</span>
                    </motion.div>
                ) : helperText ? (
                    <span
                        key="helper"
                        style={{
                            color: 'var(--text-muted)',
                            fontSize: '0.75rem'
                        }}
                    >
                        {helperText}
                    </span>
                ) : null}
            </AnimatePresence>
        </div>
    );
};

export default FormField;
