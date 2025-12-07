import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Minus, Trash2, ShoppingCart, History, Receipt, Scan, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import BarcodeScanner from '../components/BarcodeScanner';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Card from '../components/Card';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';

const Sales = () => {
    const { products, cart, addToCart, removeFromCart, updateCartQuantity, checkout, sales, clearCart } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [activeTab, setActiveTab] = useState('pos'); 
    const [scannerOpen, setScannerOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [confirmClear, setConfirmClear] = useState(false);

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredProducts = products.filter(p =>
        (categoryFilter === 'All' || p.category === categoryFilter) &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = cartTotal * 0.1;
    const total = cartTotal + tax;

    const handleCheckout = () => {
        checkout();
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sales-container"
        >
            {}
            <div className="sales-tabs">
                <button
                    onClick={() => setActiveTab('pos')}
                    className={`tab-btn ${activeTab === 'pos' ? 'active' : ''}`}
                >
                    <ShoppingCart size={18} /> POS
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                >
                    <History size={18} /> Sales History
                </button>
            </div>

            {activeTab === 'pos' ? (
                <div className="pos-layout">
                    {}
                    <Card padding="1.5rem" className="product-section">
                        <div className="product-controls">
                            <div className="search-wrapper">
                                <Search size={20} className="search-icon-input" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="search-input-field"
                                />
                            </div>
                            <Tooltip content="Scan Barcode">
                                <Button
                                    variant="secondary"
                                    icon={Scan}
                                    onClick={() => setScannerOpen(true)}
                                >
                                    Scan
                                </Button>
                            </Tooltip>
                            <div className="category-filters">
                                {['All', 'Wine', 'Beer', 'Liquor', 'Snacks'].map(cat => (
                                    <button key={cat}
                                        onClick={() => setCategoryFilter(cat)}
                                        className={`filter-btn ${categoryFilter === cat ? 'active' : ''}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredProducts.length === 0 ? (
                            <EmptyState
                                icon={Search}
                                title="No products found"
                                description={searchTerm ? `No results for "${searchTerm}"` : "Try adjusting your filters"}
                            />
                        ) : (
                            <div className="products-grid">
                                <AnimatePresence>
                                    {filteredProducts.map((product, index) => (
                                        <motion.div
                                            key={product.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ delay: index * 0.05 }}
                                            whileHover={{ y: -5, boxShadow: 'var(--shadow-lg)' }}
                                            className="product-card glass-card"
                                            onClick={() => addToCart(product)}
                                        >
                                            <div className="product-image-placeholder">
                                                {product.image}
                                            </div>
                                            <h4 className="product-name">{product.name}</h4>
                                            <div className="product-footer">
                                                <p className="price product-price">${product.price.toFixed(2)}</p>
                                                <span className={`product-stock ${product.stock < 10 ? 'low' : ''}`}>
                                                    {product.stock} left
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </Card>

                    {}
                    <Card className="cart-section" padding="0">
                        <div className="cart-header">
                            <div>
                                <h3 className="cart-title">Current Order</h3>
                                <p className="cart-subtitle">{cart.length} items</p>
                            </div>
                            {cart.length > 0 && (
                                <Tooltip content="Clear Cart">
                                    <button
                                        onClick={() => setConfirmClear(true)}
                                        className="clear-cart-btn"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </Tooltip>
                            )}
                        </div>

                        <div className="cart-items">
                            <AnimatePresence>
                                {cart.map(item => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="cart-item"
                                    >
                                        <div className="cart-item-image">
                                            {item.image}
                                        </div>
                                        <div className="cart-item-details">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="price cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <div className="cart-item-controls">
                                            <button
                                                onClick={() => updateCartQuantity(item.id, -1)}
                                                className="qty-btn"
                                            >
                                                {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                                            </button>
                                            <span className="quantity cart-item-qty">{item.quantity}</span>
                                            <button
                                                onClick={() => updateCartQuantity(item.id, 1)}
                                                className="qty-btn"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {cart.length === 0 && (
                                <EmptyState
                                    icon={ShoppingCart}
                                    title="Cart is empty"
                                    description="Scan or click products to add"
                                />
                            )}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-summary-row">
                                <span className="summary-label">Subtotal</span>
                                <span className="price">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="cart-summary-row">
                                <span className="summary-label">Tax (10%)</span>
                                <span className="price">${tax.toFixed(2)}</span>
                            </div>
                            <div className="divider-elegant" style={{ margin: '1rem 0' }} />
                            <div className="cart-total-row">
                                <span>Total</span>
                                <span className="price total-price">${total.toFixed(2)}</span>
                            </div>

                            <Button
                                variant="primary"
                                fullWidth
                                size="lg"
                                onClick={handleCheckout}
                                disabled={cart.length === 0}
                                icon={Receipt}
                            >
                                Charge ${total.toFixed(2)}
                            </Button>
                        </div>
                    </Card>
                </div>
            ) : (
                <Card padding="0" className="history-section">
                    <div className="history-header">
                        <h3 className="history-title">Transaction History</h3>
                    </div>
                    <div className="history-content">
                        {sales.length === 0 ? (
                            <EmptyState
                                icon={History}
                                title="No sales history"
                                description="Completed transactions will appear here"
                            />
                        ) : (
                            <table className="table-enhanced">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date</th>
                                        <th>Items</th>
                                        <th>Total</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sales.map((sale, index) => (
                                        <tr key={sale.id} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                            <td style={{ fontFamily: 'var(--font-mono)' }}>#{sale.id}</td>
                                            <td>{new Date(sale.date).toLocaleString()}</td>
                                            <td>{sale.items} items</td>
                                            <td className="price" style={{ color: 'var(--accent)' }}>
                                                ${sale.total.toFixed(2)}
                                            </td>
                                            <td>
                                                <Tooltip content="View Receipt">
                                                    <button className="action-btn">
                                                        <Receipt size={16} />
                                                    </button>
                                                </Tooltip>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </Card>
            )}

            {}
            <BarcodeScanner
                isOpen={scannerOpen}
                onClose={() => setScannerOpen(false)}
                onScan={(product) => {
                    addToCart(product);
                    setScannerOpen(false);
                }}
                products={products}
            />

            {}
            <ConfirmDialog
                isOpen={confirmClear}
                title="Clear Cart?"
                message="Are you sure you want to remove all items from the cart?"
                onConfirm={() => {
                    clearCart();
                    setConfirmClear(false);
                }}
                onCancel={() => setConfirmClear(false)}
                type="danger"
            />
        </motion.div>
    );
};

export default Sales;
