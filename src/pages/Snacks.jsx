import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Snacks = () => {
    const { products } = useStore();
    const [searchTerm, setSearchTerm] = useState('');

    const snacks = products.filter(p =>
        p.category === 'Snacks' &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Snacks Inventory</h2>
                <div style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    width: '300px'
                }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search snacks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-sm)',
                            color: '#fff',
                            outline: 'none'
                        }}
                    />
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <AnimatePresence>
                    {snacks.map(product => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ y: -10 }}
                            className="glass-card"
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                gap: '1rem'
                            }}
                        >
                            <div style={{
                                width: '100px',
                                height: '100px',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem'
                            }}>
                                {product.image}
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{product.name}</h4>
                                <p style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '1.1rem' }}>${product.price.toFixed(2)}</p>
                            </div>
                            <div style={{
                                width: '100%',
                                padding: '0.5rem',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.875rem',
                                color: product.stock < 20 ? '#ef4444' : 'var(--text-secondary)'
                            }}>
                                {product.stock} units available
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Snacks;
