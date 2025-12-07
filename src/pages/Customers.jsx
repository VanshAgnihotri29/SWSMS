import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, User, Phone, Mail, Award, DollarSign, Edit2, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import TiltCard from '../components/TiltCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Card from '../components/Card';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';

const Customers = () => {
    const { customers, addCustomer, deleteCustomer, updateCustomer } = useStore();
    const { showToast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        loyaltyPoints: 0
    });

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredCustomers = (customers || []).filter(customer =>
        customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone?.includes(searchTerm)
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateCustomer(editingId, formData);
            showToast('Customer updated successfully', 'success');
            setEditingId(null);
        } else {
            addCustomer(formData);
            showToast('Customer added successfully', 'success');
        }
        setFormData({ name: '', email: '', phone: '', address: '', loyaltyPoints: 0 });
        setIsAdding(false);
    };

    const handleEdit = (customer) => {
        setFormData(customer);
        setEditingId(customer.id);
        setIsAdding(true);
    };

    const handleCancel = () => {
        setFormData({ name: '', email: '', phone: '', address: '', loyaltyPoints: 0 });
        setEditingId(null);
        setIsAdding(false);
    };

    const handleDelete = () => {
        deleteCustomer(confirmDelete);
        showToast('Customer deleted successfully', 'success');
        setConfirmDelete(null);
    };

    const topCustomers = [...(customers || [])].sort((a, b) => (b.totalSpent || 0) - (a.totalSpent || 0)).slice(0, 3);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
            {}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', perspective: '1000px' }}>
                <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: 'rgba(212, 175, 55, 0.2)', borderRadius: '12px', color: 'var(--accent)' }}>
                            <User size={24} />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Customers</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{customers?.length || 0}</h3>
                        </div>
                    </div>
                </TiltCard>

                <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.2)', borderRadius: '12px', color: '#22c55e' }}>
                            <Award size={24} />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Loyalty Members</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>
                                {customers?.filter(c => (c.loyaltyPoints || 0) > 0).length || 0}
                            </h3>
                        </div>
                    </div>
                </TiltCard>

                <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: 'rgba(128, 0, 32, 0.2)', borderRadius: '12px', color: 'var(--primary)' }}>
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Avg. Spending</p>
                            <h3 className="price" style={{ fontSize: '1.75rem', fontWeight: '700' }}>
                                ${(customers?.reduce((sum, c) => sum + (c.totalSpent || 0), 0) / Math.max(customers?.length || 1, 1)).toFixed(0)}
                            </h3>
                        </div>
                    </div>
                </TiltCard>
            </div>

            {}
            {topCustomers.length > 0 && (
                <Card padding="1.5rem">
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Top Customers</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {topCustomers.map((customer, index) => (
                            <motion.div
                                key={customer.id}
                                whileHover={{ scale: 1.02 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: index === 0 ? 'linear-gradient(135deg, var(--accent), #fff)' : 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: '700',
                                    color: index === 0 ? '#000' : '#fff'
                                }}>
                                    {customer.name?.charAt(0) || '?'}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{customer.name}</p>
                                    <p className="price" style={{ fontSize: '0.875rem', color: 'var(--accent)' }}>${(customer.totalSpent || 0).toFixed(2)}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Card>
            )}

            {}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search customers by name, email, or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.875rem 1rem 0.875rem 3rem',
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--text-main)',
                            outline: 'none',
                            transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                    />
                </div>
                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => { setIsAdding(!isAdding); handleCancel(); }}
                >
                    Add Customer
                </Button>
            </div>

            {}
            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginBottom: '2rem' }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <Card padding="2rem">
                            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3 style={{ marginBottom: '0.5rem' }}>{editingId ? 'Edit Customer' : 'New Customer'}</h3>
                                    <button type="button" onClick={handleCancel} style={{ color: 'var(--text-muted)' }}>
                                        <X size={20} />
                                    </button>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Full Name *</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Email *</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Phone *</label>
                                    <input
                                        required
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Loyalty Points</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.loyaltyPoints}
                                        onChange={(e) => setFormData({ ...formData, loyaltyPoints: parseInt(e.target.value) || 0 })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Address</label>
                                    <textarea
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        rows="2"
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)', resize: 'vertical' }}
                                    />
                                </div>

                                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                    <Button type="button" variant="ghost" onClick={handleCancel}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" variant="primary">
                                        {editingId ? 'Update' : 'Add'} Customer
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {}
            <Card padding="0" style={{ overflow: 'hidden' }}>
                {filteredCustomers.length === 0 ? (
                    <EmptyState
                        icon={User}
                        title="No customers found"
                        description={searchTerm ? `No results for "${searchTerm}"` : "Add your first customer to start tracking loyalty"}
                        actionLabel={!searchTerm ? "Add Customer" : null}
                        onAction={() => setIsAdding(true)}
                    />
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="table-enhanced">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Contact</th>
                                    <th>Loyalty Points</th>
                                    <th>Total Spent</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCustomers.map((customer, index) => (
                                    <tr key={customer.id} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '50%',
                                                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: '700',
                                                    fontSize: '0.9rem',
                                                    color: '#fff'
                                                }}>
                                                    {customer.name?.charAt(0) || '?'}
                                                </div>
                                                <div>
                                                    <p style={{ fontWeight: '600' }}>{customer.name}</p>
                                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{customer.address || 'No address'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                    <Mail size={14} />
                                                    {customer.email}
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                    <Phone size={14} />
                                                    {customer.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <Award size={16} color="var(--accent)" />
                                                <span style={{ fontWeight: '600', color: 'var(--accent)' }}>{customer.loyaltyPoints || 0}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="price" style={{ fontWeight: '600' }}>${(customer.totalSpent || 0).toFixed(2)}</span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <Tooltip content="Edit Customer">
                                                    <button
                                                        onClick={() => handleEdit(customer)}
                                                        style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}
                                                        className="ripple"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                </Tooltip>
                                                <Tooltip content="Delete Customer">
                                                    <button
                                                        onClick={() => setConfirmDelete(customer.id)}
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

            <ConfirmDialog
                isOpen={!!confirmDelete}
                title="Delete Customer?"
                message="This action cannot be undone. All customer history will be lost."
                onConfirm={handleDelete}
                onCancel={() => setConfirmDelete(null)}
                type="danger"
            />
        </motion.div>
    );
};

export default Customers;
