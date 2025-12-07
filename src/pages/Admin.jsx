
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Bell, Lock, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ConfirmDialog from '../components/ConfirmDialog';

const Admin = () => {
    const { users, addUser, deleteUser } = useStore();
    const [isAddingUser, setIsAddingUser] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Cashier' });
    const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, userId: null });

    const handleAddUser = (e) => {
        e.preventDefault();
        addUser({ ...newUser, status: 'Active' });
        setIsAddingUser(false);
        setNewUser({ name: '', email: '', role: 'Cashier' });
    };

    const handleDeleteClick = (userId) => {
        setDeleteConfirm({ isOpen: true, userId });
    };

    const confirmDelete = () => {
        deleteUser(deleteConfirm.userId);
        setDeleteConfirm({ isOpen: false, userId: null });
    };

    return (
        <>
            <ConfirmDialog
                isOpen={deleteConfirm.isOpen}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteConfirm({ isOpen: false, userId: null })}
                title="Delete User"
                message="Are you sure you want to remove this user? This action cannot be undone."
                confirmText="Delete"
                type="danger"
            />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Admin Settings</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

                    {}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={32} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem' }}>Admin User</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Super Administrator</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Edit Profile</span>
                                <User size={16} />
                            </button>
                            <button style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Change Password</span>
                                <Lock size={16} />
                            </button>
                        </div>
                    </div>

                    {}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>System Preferences</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontWeight: '500' }}>Dark Mode</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Always on for premium feel</p>
                                </div>
                                <div style={{ width: '48px', height: '24px', background: 'var(--accent)', borderRadius: '12px', position: 'relative' }}>
                                    <div style={{ width: '20px', height: '20px', background: '#fff', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontWeight: '500' }}>Notifications</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email alerts for low stock</p>
                                </div>
                                <div style={{ width: '48px', height: '24px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', position: 'relative' }}>
                                    <div style={{ width: '20px', height: '20px', background: '#fff', borderRadius: '50%', position: 'absolute', left: '2px', top: '2px' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {}
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>User Management</h3>
                        <button
                            onClick={() => setIsAddingUser(!isAddingUser)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--primary)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                        >
                            <Plus size={16} /> Add User
                        </button>
                    </div>

                    {isAddingUser && (
                        <form onSubmit={handleAddUser} style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Name</label>
                                <input required type="text" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email</label>
                                <input required type="email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Role</label>
                                <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}>
                                    <option value="Manager">Manager</option>
                                    <option value="Cashier">Cashier</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <button type="submit" style={{ padding: '0.75rem 1.5rem', background: 'var(--accent)', color: '#000', borderRadius: 'var(--radius-sm)', fontWeight: '600' }}>Save</button>
                        </form>
                    )}

                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
                            <tr>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Name</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Email</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Role</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{user.name}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{user.email}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)' }}>{user.role}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{ color: user.status === 'Active' ? '#4ade80' : '#ef4444' }}>{user.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <button onClick={() => handleDeleteClick(user.id)} style={{ color: '#ef4444', padding: '0.5rem', opacity: 0.8 }}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </>
    );
};

export default Admin;

