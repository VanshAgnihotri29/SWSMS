import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { motion } from 'framer-motion';
import { Bell, Search, Package, LogOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import InventoryAlerts from './InventoryAlerts';
import PageTransition from './PageTransition';
import Tooltip from './Tooltip';

const getPageTitle = (pathname) => {
    const routes = {
        '/': 'Dashboard',
        '/sales': 'Sales',
        '/purchase': 'Inventory & Suppliers',
        '/snacks': 'Snacks',
        '/expenses': 'Expense Tracker',
        '/customers': 'Customers',
        '/reports': 'Reports',
        '/admin': 'Administration'
    };
    return routes[pathname] || 'Dashboard';
};

const Layout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const pageTitle = getPageTitle(location.pathname);
    const { products } = useStore();
    const { currentUser, logout } = useAuth();
    const [alertsOpen, setAlertsOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);


    const LOW_STOCK_THRESHOLD = 20;
    const alertCount = products.filter(p => p.stock <= LOW_STOCK_THRESHOLD).length;

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Calculate main content margin based on sidebar state
    const mainContentMargin = sidebarCollapsed ? '100px' : '280px';
    const mainContentWidth = sidebarCollapsed ? 'calc(100% - 100px)' : 'calc(100% - 280px)';

    return (
        <div className="app-container">
            <Sidebar onCollapsedChange={setSidebarCollapsed} />
            <main
                className="main-content"
                style={{
                    marginLeft: mainContentMargin,
                    width: mainContentWidth
                }}
            >
                { }
                <header className="page-header glass-card">
                    <div className="header-title-container">
                        <motion.h2
                            key={pageTitle}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="header-title"
                        >
                            {pageTitle}
                        </motion.h2>
                        <p className="header-date">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>

                    <div className="user-info-section">
                        { }
                        <div className="desktop-only search-container">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="search-input"
                            />
                        </div>

                        { }
                        <Tooltip content={`Inventory Alerts${alertCount > 0 ? ` (${alertCount})` : ''}`} position="bottom">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setAlertsOpen(true)}
                                className={`icon-btn ${alertCount > 0 ? 'active' : ''}`}
                            >
                                <Package size={20} />
                                {alertCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="notification-badge"
                                    >
                                        {alertCount}
                                    </motion.span>
                                )}
                            </motion.button>
                        </Tooltip>

                        { }
                        <Tooltip content="Notifications" position="bottom">
                            <button className="icon-btn">
                                <Bell size={20} />
                                <motion.span
                                    animate={{
                                        scale: [1, 1.2, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: '4px',
                                        right: '4px',
                                        width: '8px',
                                        height: '8px',
                                        background: 'var(--accent)',
                                        borderRadius: '50%',
                                        boxShadow: '0 0 8px var(--accent)'
                                    }}
                                />
                            </button>
                        </Tooltip>

                        { }
                        <div className="user-profile">
                            <div className="user-details">
                                <p className="user-name">{currentUser?.email?.split('@')[0] || 'User'}</p>
                                <p className="user-role">Administrator</p>
                            </div>
                            <div className="user-avatar">
                                {currentUser?.email?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        </div>

                        { }
                        <Tooltip content="Logout" position="bottom">
                            <button onClick={handleLogout} className="icon-btn" style={{ marginLeft: '0.5rem' }}>
                                <LogOut size={20} />
                            </button>
                        </Tooltip>
                    </div>
                </header>

                <PageTransition>
                    <Outlet />
                </PageTransition>

                { }
                <InventoryAlerts isOpen={alertsOpen} onClose={() => setAlertsOpen(false)} />
            </main>
        </div>
    );
};

export default Layout;

