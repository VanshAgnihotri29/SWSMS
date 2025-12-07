import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Receipt, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Card from '../components/Card';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';

const Expenses = () => {
    const { expenses, addExpense, deleteExpense, stats } = useStore();
    const { showToast } = useToast();
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(true);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [newExpense, setNewExpense] = useState({
        description: '',
        amount: '',
        category: 'Utilities'
    });

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        addExpense({
            ...newExpense,
            amount: parseFloat(newExpense.amount)
        });
        setIsAdding(false);
        setNewExpense({ description: '', amount: '', category: 'Utilities' });
        showToast('Expense recorded successfully', 'success');
    };

    const handleDelete = () => {
        if (deleteExpense) {
            deleteExpense(confirmDelete);
            showToast('Expense deleted successfully', 'success');
        } else {
            showToast('Delete expense not implemented', 'info');
        }
        setConfirmDelete(null);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <Card padding="1.5rem" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: '#ef4444' }}>
                        <Receipt size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Expenses</p>
                        <h3 className="price" style={{ fontSize: '1.5rem', fontWeight: '700' }}>${stats.totalExpenses.toFixed(2)}</h3>
                    </div>
                </Card>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Expense Tracker</h2>
                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => setIsAdding(!isAdding)}
                >
                    Add Expense
                </Button>
            </div>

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
                                    <h3 style={{ marginBottom: '1rem' }}>New Expense Entry</h3>
                                    <button type="button" onClick={() => setIsAdding(false)} style={{ color: 'var(--text-muted)' }}>
                                        <X size={20} />
                                    </button>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Description</label>
                                    <input
                                        required
                                        type="text"
                                        value={newExpense.description}
                                        onChange={e => setNewExpense({ ...newExpense, description: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Category</label>
                                    <select
                                        value={newExpense.category}
                                        onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    >
                                        <option value="Utilities">Utilities</option>
                                        <option value="Maintenance">Maintenance</option>
                                        <option value="Salaries">Salaries</option>
                                        <option value="Inventory">Inventory</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Amount ($)</label>
                                    <input
                                        required
                                        type="number"
                                        step="0.01"
                                        value={newExpense.amount}
                                        onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })}
                                        style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}
                                    />
                                </div>

                                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                    <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" variant="primary">
                                        Record Expense
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <Card padding="0" style={{ overflow: 'hidden' }}>
                {expenses.length === 0 ? (
                    <EmptyState
                        icon={Receipt}
                        title="No expenses recorded"
                        description="Track your business expenses here"
                        actionLabel="Add Expense"
                        onAction={() => setIsAdding(true)}
                    />
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="table-enhanced">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses.map((expense, index) => (
                                    <tr key={expense.id} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                        <td style={{ color: 'var(--text-secondary)' }}>
                                            {new Date(expense.date).toLocaleDateString()}
                                        </td>
                                        <td>{expense.description}</td>
                                        <td>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '1rem',
                                                fontSize: '0.75rem',
                                                background: 'rgba(255,255,255,0.1)',
                                                border: '1px solid var(--border-light)'
                                            }}>
                                                {expense.category}
                                            </span>
                                        </td>
                                        <td className="price" style={{ fontWeight: '600', color: '#ef4444' }}>
                                            -${expense.amount.toFixed(2)}
                                        </td>
                                        <td>
                                            <Tooltip content="Delete Expense">
                                                <button
                                                    onClick={() => setConfirmDelete(expense.id)}
                                                    style={{ padding: '0.5rem', color: '#ef4444' }}
                                                    className="ripple"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </Tooltip>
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
                title="Delete Expense?"
                message="This action cannot be undone."
                onConfirm={handleDelete}
                onCancel={() => setConfirmDelete(null)}
                type="danger"
            />
        </motion.div>
    );
};

export default Expenses;
