import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Package, TrendingDown, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const InventoryAlerts = ({ isOpen, onClose }) => {
    const { products } = useStore();

    
    const LOW_STOCK_THRESHOLD = 20;
    const CRITICAL_STOCK_THRESHOLD = 5;

    
    const criticalStock = products.filter(p => p.stock > 0 && p.stock <= CRITICAL_STOCK_THRESHOLD);
    const lowStock = products.filter(p => p.stock > CRITICAL_STOCK_THRESHOLD && p.stock <= LOW_STOCK_THRESHOLD);
    const outOfStock = products.filter(p => p.stock === 0);

    const totalAlerts = criticalStock.length + lowStock.length + outOfStock.length;

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="modal-overlay"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="glass-card modal-content"
                >
                    {}
                    <div className="modal-header">
                        <div>
                            <h2 className="modal-title">
                                <Package size={28} color="var(--accent)" />
                                Inventory Alerts
                            </h2>
                            <p className="modal-subtitle">
                                {totalAlerts} item{totalAlerts !== 1 ? 's' : ''} need{totalAlerts === 1 ? 's' : ''} attention
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="modal-close-btn"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {}
                    {outOfStock.length > 0 && (
                        <div className="alert-section">
                            <div className="alert-header out-of-stock">
                                <AlertTriangle size={20} />
                                <h3>Out of Stock ({outOfStock.length})</h3>
                            </div>
                            {outOfStock.map(product => (
                                <div key={product.id} className="alert-item out-of-stock">
                                    <div className="alert-item-content">
                                        <div>
                                            <p className="alert-product-name">{product.name}</p>
                                            <p className="alert-product-details">
                                                {product.category} • SKU: {product.sku}
                                            </p>
                                        </div>
                                        <div className="alert-badge out-of-stock">
                                            0 units
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {}
                    {criticalStock.length > 0 && (
                        <div className="alert-section">
                            <div className="alert-header critical-stock">
                                <TrendingDown size={20} />
                                <h3>Critical Stock ({criticalStock.length})</h3>
                            </div>
                            {criticalStock.map(product => (
                                <div key={product.id} className="alert-item critical-stock">
                                    <div className="alert-item-content">
                                        <div>
                                            <p className="alert-product-name">{product.name}</p>
                                            <p className="alert-product-details">
                                                {product.category} • SKU: {product.sku}
                                            </p>
                                        </div>
                                        <div className="alert-badge critical-stock">
                                            {product.stock} units
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {}
                    {lowStock.length > 0 && (
                        <div>
                            <div className="alert-header low-stock">
                                <Package size={20} />
                                <h3>Low Stock ({lowStock.length})</h3>
                            </div>
                            {lowStock.map(product => (
                                <div key={product.id} className="alert-item low-stock">
                                    <div className="alert-item-content">
                                        <div>
                                            <p className="alert-product-name">{product.name}</p>
                                            <p className="alert-product-details">
                                                {product.category} • SKU: {product.sku}
                                            </p>
                                        </div>
                                        <div className="alert-badge low-stock">
                                            {product.stock} units
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {}
                    {totalAlerts === 0 && (
                        <div className="no-alerts">
                            <Package size={48} className="no-alerts-icon" />
                            <p className="no-alerts-title">
                                All Good! 🎉
                            </p>
                            <p>No inventory alerts at this time</p>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default InventoryAlerts;
