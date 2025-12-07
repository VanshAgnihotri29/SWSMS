import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Package, Truck, Phone, Mail, Search, Trash2, Edit2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Card from '../components/Card';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';

const Purchase = () => {
    const { products, addProduct, deleteProduct, suppliers, addSupplier, deleteSupplier } = useStore();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState('inventory'); 
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [confirmDelete, setConfirmDelete] = useState(null); 

    
    const [isAddingProduct, setIsAddingProduct] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: 'Wine',
        price: '',
        stock: '',
        image: '🍷'
    });

    
    const [isAddingSupplier, setIsAddingSupplier] = useState(false);
    const [newSupplier, setNewSupplier] = useState({ name: '', contact: '', phone: '' });

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const handleAddProduct = (e) => {
        e.preventDefault();
        addProduct({
            ...newProduct,
            price: parseFloat(newProduct.price),
            stock: parseInt(newProduct.stock)
        });
        setIsAddingProduct(false);
        setNewProduct({ name: '', category: 'Wine', price: '', stock: '', image: '🍷' });
        showToast('Product added successfully', 'success');
    };

    const handleAddSupplier = (e) => {
        e.preventDefault();
        addSupplier(newSupplier);
        setIsAddingSupplier(false);
        setNewSupplier({ name: '', contact: '', phone: '' });
        showToast('Supplier added successfully', 'success');
    };

    const handleDelete = () => {
        if (confirmDelete.type === 'product') {
            deleteProduct(confirmDelete.id);
            showToast('Product deleted successfully', 'success');
        } else {
            
            
            if (deleteSupplier) {
                deleteSupplier(confirmDelete.id);
                showToast('Supplier deleted successfully', 'success');
            } else {
                showToast('Delete supplier not implemented', 'info');
            }
        }
        setConfirmDelete(null);
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => setActiveTab('inventory')}
                        className="ripple"
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: activeTab === 'inventory' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: activeTab === 'inventory' ? '#fff' : 'var(--text-secondary)',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <Package size={18} /> Inventory
                    </button>
                    <button
                        onClick={() => setActiveTab('suppliers')}
                        className="ripple"
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: activeTab === 'suppliers' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: activeTab === 'suppliers' ? '#fff' : 'var(--text-secondary)',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <Truck size={18} /> Suppliers
                    </button>
                </div>

                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => activeTab === 'inventory' ? setIsAddingProduct(!isAddingProduct) : setIsAddingSupplier(!isAddingSupplier)}
                >
                    {activeTab === 'inventory' ? 'Add Product' : 'Add Supplier'}
                </Button>
            </div>

            {activeTab === 'inventory' ? (
                <>
                    <AnimatePresence>
                        {isAddingProduct && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: '2rem' }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                style={{ overflow: 'hidden' }}
                            >
                                <Card padding="2rem">
                                    <form onSubmit={handleAddProduct} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <h3 style={{ fontSize: '1.25rem' }}>New Product Details</h3>
                                            <button type="button" onClick={() => setIsAddingProduct(false)} style={{ color: 'var(--text-muted)' }}>
                                                <X size={20} />
                                            </button>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Product Name</label>
                                            <input required type="text" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Category</label>
                                            <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}>
                                                <option value="Wine">Wine</option>
                                                <option value="Liquor">Liquor</option>
                                                <option value="Beer">Beer</option>
                                                <option value="Snacks">Snacks</option>
                                            </select>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Price ($)</label>
                                            <input required type="number" step="0.01" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Initial Stock</label>
                                            <input required type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>

                                        <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                                            <Button type="button" variant="ghost" onClick={() => setIsAddingProduct(false)}>Cancel</Button>
                                            <Button type="submit" variant="primary">Add Product</Button>
                                        </div>
                                    </form>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <Card padding="0" style={{ overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ position: 'relative', width: '300px' }}>
                                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    placeholder="Search inventory..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '0.6rem 1rem 0.6rem 2.5rem',
                                        background: 'rgba(0,0,0,0.2)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--text-main)'
                                    }}
                                />
                            </div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                Total Items: {filteredProducts.length}
                            </div>
                        </div>

                        {filteredProducts.length === 0 ? (
                            <EmptyState
                                icon={Package}
                                title="No products found"
                                description={searchTerm ? `No results for "${searchTerm}"` : "Add products to your inventory"}
                                actionLabel={!searchTerm ? "Add Product" : null}
                                onAction={() => setIsAddingProduct(true)}
                            />
                        ) : (
                            <div style={{ overflowX: 'auto' }}>
                                <table className="table-enhanced">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Stock</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredProducts.map((product, index) => (
                                            <tr key={product.id} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                                <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <span style={{ fontSize: '1.5rem', background: 'rgba(255,255,255,0.05)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>{product.image}</span>
                                                    <span style={{ fontWeight: '500' }}>{product.name}</span>
                                                </td>
                                                <td>{product.category}</td>
                                                <td className="price" style={{ color: 'var(--accent)' }}>${product.price.toFixed(2)}</td>
                                                <td className="quantity">{product.stock}</td>
                                                <td>
                                                    <span className={`badge ${product.stock < 20 ? 'badge-primary' : ''}`} style={{
                                                        background: product.stock < 20 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                                                        color: product.stock < 20 ? '#ef4444' : '#22c55e',
                                                        border: `1px solid ${product.stock < 20 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)'}`
                                                    }}>
                                                        {product.stock < 20 ? 'Low Stock' : 'In Stock'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <Tooltip content="Edit Product">
                                                            <button style={{ padding: '0.5rem', color: 'var(--text-secondary)' }} className="ripple">
                                                                <Edit2 size={16} />
                                                            </button>
                                                        </Tooltip>
                                                        <Tooltip content="Delete Product">
                                                            <button
                                                                onClick={() => setConfirmDelete({ type: 'product', id: product.id })}
                                                                style={{ padding: '0.5rem', color: '#ef4444' }}
                                                                className="ripple"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </Tooltip>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </Card>
                </>
            ) : (
                <>
                    <AnimatePresence>
                        {isAddingSupplier && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: '2rem' }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                style={{ overflow: 'hidden' }}
                            >
                                <Card padding="2rem">
                                    <form onSubmit={handleAddSupplier} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', alignItems: 'end' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Supplier Name</label>
                                            <input required type="text" value={newSupplier.name} onChange={e => setNewSupplier({ ...newSupplier, name: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Email Contact</label>
                                            <input required type="email" value={newSupplier.contact} onChange={e => setNewSupplier({ ...newSupplier, contact: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Phone</label>
                                            <input required type="text" value={newSupplier.phone} onChange={e => setNewSupplier({ ...newSupplier, phone: e.target.value })} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }} />
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <Button type="button" variant="ghost" onClick={() => setIsAddingSupplier(false)}>Cancel</Button>
                                            <Button type="submit" variant="primary">Add</Button>
                                        </div>
                                    </form>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <Card padding="0" style={{ overflow: 'hidden' }}>
                        {suppliers.length === 0 ? (
                            <EmptyState
                                icon={Truck}
                                title="No suppliers yet"
                                description="Add suppliers to manage your inventory sources"
                                actionLabel="Add Supplier"
                                onAction={() => setIsAddingSupplier(true)}
                            />
                        ) : (
                            <table className="table-enhanced">
                                <thead>
                                    <tr>
                                        <th>Supplier Name</th>
                                        <th>Contact Email</th>
                                        <th>Phone</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {suppliers.map((supplier, index) => (
                                        <tr key={supplier.id} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                            <td style={{ fontWeight: '500' }}>{supplier.name}</td>
                                            <td style={{ color: 'var(--text-secondary)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <Mail size={14} /> {supplier.contact}
                                                </div>
                                            </td>
                                            <td style={{ color: 'var(--text-secondary)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <Phone size={14} /> {supplier.phone}
                                                </div>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <Tooltip content="Edit Supplier">
                                                        <button style={{ padding: '0.5rem', color: 'var(--text-secondary)' }} className="ripple">
                                                            <Edit2 size={16} />
                                                        </button>
                                                    </Tooltip>
                                                    <Tooltip content="Delete Supplier">
                                                        <button
                                                            onClick={() => setConfirmDelete({ type: 'supplier', id: supplier.id })}
                                                            style={{ padding: '0.5rem', color: '#ef4444' }}
                                                            className="ripple"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </Tooltip>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </Card>
                </>
            )}

            <ConfirmDialog
                isOpen={!!confirmDelete}
                title={`Delete ${confirmDelete?.type === 'product' ? 'Product' : 'Supplier'}?`}
                message="This action cannot be undone."
                onConfirm={handleDelete}
                onCancel={() => setConfirmDelete(null)}
                type="danger"
            />
        </motion.div>
    );
};

export default Purchase;
