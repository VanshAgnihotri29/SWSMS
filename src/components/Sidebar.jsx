import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    ShoppingCart,
    Truck,
    Utensils,
    Receipt,
    Settings,
    Wine,
    Users,
    BarChart3,
    Menu,
    X,
    ChevronLeft,
    ChevronRight,
    LogOut,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ onCollapsedChange }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Organized navigation with sections
    const navSections = [
        {
            title: 'Main',
            items: [
                { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
                { path: '/sales', icon: ShoppingCart, label: 'Sales' },
                { path: '/purchase', icon: Truck, label: 'Purchase' },
            ]
        },
        {
            title: 'Inventory',
            items: [
                { path: '/snacks', icon: Utensils, label: 'Snacks' },
            ]
        },
        {
            title: 'Management',
            items: [
                { path: '/expenses', icon: Receipt, label: 'Expenses' },
                { path: '/customers', icon: Users, label: 'Customers' },
                { path: '/reports', icon: BarChart3, label: 'Reports' },
            ]
        },
        {
            title: 'System',
            items: [
                { path: '/admin', icon: Settings, label: 'Admin' },
            ]
        }
    ];


    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const toggleCollapse = () => {
        setIsCollapsed(!isCollapsed);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Notify parent component when collapsed state changes
    useEffect(() => {
        if (onCollapsedChange) {
            onCollapsedChange(isCollapsed);
        }
    }, [isCollapsed, onCollapsedChange]);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={toggleMobileMenu}
                className="mobile-menu-btn"
                aria-label="Toggle menu"
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeMobileMenu}
                        className="mobile-overlay open"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                className={`sidebar ${isMobileMenuOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}
                animate={{
                    width: isCollapsed ? '80px' : '260px'
                }}
                transition={{
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1]
                }}
            >
                {/* Logo Section */}
                <div className="sidebar-logo-container">
                    <motion.div
                        className="sidebar-logo"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Wine size={28} strokeWidth={1.5} />
                    </motion.div>
                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                <h1 className="brand-title">VinoManager</h1>
                                <p className="brand-subtitle">Premium Edition</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Collapse Toggle Button (Desktop only) */}
                <button
                    onClick={toggleCollapse}
                    className="sidebar-collapse-btn desktop-only"
                    aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>

                {/* Navigation Sections */}
                <nav className="nav-container">
                    {navSections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="nav-section">
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="nav-section-title"
                                    >
                                        {section.title}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="nav-section-items">
                                {section.items.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={closeMobileMenu}
                                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                        title={isCollapsed ? item.label : ''}
                                    >
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="nav-link-icon"
                                        >
                                            <item.icon size={20} />
                                        </motion.div>
                                        <AnimatePresence>
                                            {!isCollapsed && (
                                                <motion.span
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    {item.label}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* User Section at Bottom */}
                <div className="sidebar-footer">
                    <div className="sidebar-divider"></div>

                    {user && (
                        <div className="sidebar-user">
                            <div className="sidebar-user-avatar">
                                <User size={20} />
                            </div>
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="sidebar-user-info"
                                    >
                                        <div className="sidebar-user-name">{user.name || 'Demo User'}</div>
                                        <div className="sidebar-user-role">{user.role || 'Administrator'}</div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    <button
                        onClick={handleLogout}
                        className="sidebar-logout-btn"
                        title={isCollapsed ? 'Logout' : ''}
                    >
                        <LogOut size={20} />
                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                >
                                    Logout
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
