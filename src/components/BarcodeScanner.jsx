import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, X, Package, Search, Barcode as BarcodeIcon } from 'lucide-react';

const BarcodeScanner = ({ isOpen, onClose, onScan, products }) => {
    const [manualCode, setManualCode] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [foundProduct, setFoundProduct] = useState(null);

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualCode.trim()) {
            const product = (products || []).find(p => p.barcode === manualCode || p.sku === manualCode);
            if (product) {
                setFoundProduct(product);
                setTimeout(() => {
                    onScan(product);
                    handleClose();
                }, 500);
            } else {
                setFoundProduct(null);
            }
        }
    };

    const handleProductSelect = (product) => {
        setFoundProduct(product);
        setTimeout(() => {
            onScan(product);
            handleClose();
        }, 300);
    };

    const handleClose = () => {
        setManualCode('');
        setSearchTerm('');
        setFoundProduct(null);
        onClose();
    };

    const filteredProducts = (products || []).filter(p =>
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card"
                style={{
                    maxWidth: '600px',
                    width: '100%',
                    padding: '2rem',
                    position: 'relative'
                }}
            >
                {}
                <button
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        padding: '0.5rem',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%'
                    }}
                >
                    <X size={20} />
                </button>

                {}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        margin: '0 auto 1rem',
                        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        animation: 'pulse 2s ease-in-out infinite'
                    }}>
                        <Scan size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Product Scanner</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Enter barcode or search for product
                    </p>
                </div>

                {}
                <form onSubmit={handleManualSubmit} style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <BarcodeIcon size={18} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--text-muted)'
                            }} />
                            <input
                                type="text"
                                value={manualCode}
                                onChange={(e) => setManualCode(e.target.value)}
                                placeholder="Enter barcode or SKU..."
                                autoFocus
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '2px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: '#fff',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            style={{
                                padding: '1rem 1.5rem',
                                background: 'var(--accent)',
                                color: '#000',
                                borderRadius: 'var(--radius-sm)',
                                fontWeight: '600'
                            }}
                        >
                            Scan
                        </motion.button>
                    </div>
                </form>

                {}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                }}>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>OR</span>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
                </div>

                {}
                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{
                            position: 'absolute',
                            left: '1rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--text-muted)'
                        }} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products..."
                            style={{
                                width: '100%',
                                padding: '0.875rem 1rem 0.875rem 3rem',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-sm)',
                                color: '#fff',
                                outline: 'none'
                            }}
                        />
                    </div>
                </div>

                {}
                <AnimatePresence>
                    {searchTerm && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{
                                maxHeight: '300px',
                                overflowY: 'auto',
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)'
                            }}
                        >
                            {filteredProducts.length > 0 ? (
                                filteredProducts.slice(0, 6).map((product) => (
                                    <motion.div
                                        key={product.id}
                                        whileHover={{ background: 'rgba(255,255,255,0.05)' }}
                                        onClick={() => handleProductSelect(product)}
                                        style={{
                                            padding: '1rem',
                                            borderBottom: '1px solid var(--border-color)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem'
                                        }}
                                    >
                                        <div style={{
                                            fontSize: '2rem',
                                            width: '50px',
                                            height: '50px',
                                            background: 'rgba(255,255,255,0.05)',
                                            borderRadius: 'var(--radius-sm)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {product.image || '📦'}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{product.name}</p>
                                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                <span>{product.category}</span>
                                                <span>•</span>
                                                <span>${product.price.toFixed(2)}</span>
                                                <span>•</span>
                                                <span>Stock: {product.stock}</span>
                                            </div>
                                        </div>
                                        <Package size={20} color="var(--text-muted)" />
                                    </motion.div>
                                ))
                            ) : (
                                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    No products found
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {}
                <AnimatePresence>
                    {foundProduct && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            style={{
                                marginTop: '1.5rem',
                                padding: '1.5rem',
                                background: 'rgba(34, 197, 94, 0.1)',
                                border: '2px solid #22c55e',
                                borderRadius: 'var(--radius-sm)',
                                textAlign: 'center'
                            }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
                                {foundProduct.image || '✓'}
                            </div>
                            <p style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.25rem', color: '#22c55e' }}>
                                Product Found!
                            </p>
                            <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{foundProduct.name}</p>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                Adding to cart...
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {}
                <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)'
                }}>
                    <p><strong>Tip:</strong> Use a USB barcode scanner for faster operation. Just plug it in and scan!</p>
                </div>
            </motion.div>

            <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
      `}</style>
        </div>
    );
};

export default BarcodeScanner;
