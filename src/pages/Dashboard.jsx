import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import {
    TrendingUp,
    DollarSign,
    ShoppingCart,
    Package,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight,
    Users,
    Clock,
    Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import Button from '../components/Button';

const Dashboard = () => {
    const { sales, products, customers, expenses } = useStore();

    // Check if data is actually loaded instead of using artificial delay
    const loading = !sales || !products || !customers || !expenses;



    const metrics = useMemo(() => {
        const today = new Date();
        const todayStart = new Date(today.setHours(0, 0, 0, 0));

        const todaySales = sales.filter(sale => {
            const saleDate = sale.date ? new Date(sale.date) : new Date();
            return saleDate >= todayStart;
        });

        const totalRevenue = sales.reduce((sum, sale) => sum + (sale.total || 0), 0);
        const todayRevenue = todaySales.reduce((sum, sale) => sum + (sale.total || 0), 0);
        const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);

        const lowStockItems = products.filter(p => p.stock <= 20).length;
        const outOfStockItems = products.filter(p => p.stock === 0).length;

        const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

        return {
            totalRevenue,
            todayRevenue,
            totalExpenses,
            profit: totalRevenue - totalExpenses,
            totalOrders: sales.length,
            todayOrders: todaySales.length,
            totalCustomers: customers.length,
            lowStockItems,
            outOfStockItems,
            totalInventoryValue
        };
    }, [sales, products, customers, expenses]);


    const last7Days = useMemo(() => {
        return Array.from({ length: 7 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (6 - i));
            const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            const daySales = sales.filter(sale => {
                const saleDate = sale.date ? new Date(sale.date) : new Date();
                return saleDate.toDateString() === date.toDateString();
            });

            const revenue = daySales.reduce((sum, sale) => sum + (sale.total || 0), 0);

            return { date: dateStr, revenue: parseFloat(revenue.toFixed(2)) };
        });
    }, [sales]);


    const topProducts = useMemo(() => {
        const productSales = {};
        sales.forEach(sale => {
            sale.details?.forEach(item => {
                if (!productSales[item.name]) {
                    productSales[item.name] = 0;
                }
                productSales[item.name] += item.quantity;
            });
        });

        return Object.entries(productSales)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([name, quantity]) => ({ name, quantity }));
    }, [sales]);


    const recentActivity = useMemo(() => {
        return sales
            .slice(-5)
            .reverse()
            .map(sale => ({
                id: sale.id,
                type: 'sale',
                description: `Sale of ${sale.items} items`,
                amount: sale.total,
                time: sale.date || new Date()
            }));
    }, [sales]);

    const StatCard = ({ icon: Icon, label, value, change, trend, color, to }) => (
        <Link to={to} style={{ textDecoration: 'none' }}>
            <Card hover glow padding="1.75rem">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div className="stat-card-icon" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                        <Icon size={28} color={color} strokeWidth={1.5} />
                    </div>
                    {change && (
                        <div className={`stat-trend ${trend}`}>
                            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                            {change}
                        </div>
                    )}
                </div>
                <p className="stat-label">
                    {label}
                </p>
                <h3 className="stat-value price" style={{ color: color }}>
                    {value}
                </h3>
            </Card>
        </Link>
    );

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="dashboard-grid"
        >
            { }
            <div className="stats-grid">
                <StatCard
                    icon={DollarSign}
                    label="Today's Revenue"
                    value={`$${metrics.todayRevenue.toFixed(2)}`}
                    change="+12.5%"
                    trend="up"
                    color="var(--accent)"
                    to="/sales"
                />
                <StatCard
                    icon={ShoppingCart}
                    label="Total Orders"
                    value={metrics.totalOrders}
                    change="+8.2%"
                    trend="up"
                    color="var(--primary)"
                    to="/sales"
                />
                <StatCard
                    icon={Package}
                    label="Low Stock Items"
                    value={metrics.lowStockItems}
                    change={metrics.outOfStockItems > 0 ? `${metrics.outOfStockItems} out` : null}
                    trend="down"
                    color="#f59e0b"
                    to="/purchase"
                />
                <StatCard
                    icon={Users}
                    label="Total Customers"
                    value={metrics.totalCustomers}
                    change="+5"
                    trend="up"
                    color="#8b5cf6"
                    to="/customers"
                />
            </div>

            { }
            <div className="charts-grid">
                { }
                <Card padding="2rem">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Revenue Trend</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Last 7 days performance</p>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={last7Days}>
                            <XAxis dataKey="date" stroke="var(--text-muted)" style={{ fontSize: '0.85rem' }} />
                            <YAxis stroke="var(--text-muted)" style={{ fontSize: '0.85rem' }} />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: 'var(--text-main)'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="var(--accent)"
                                strokeWidth={3}
                                dot={{ fill: 'var(--accent)', r: 5 }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                { }
                <Card padding="2rem">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Top Products</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Best sellers this month</p>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={topProducts} layout="horizontal">
                            <XAxis type="number" stroke="var(--text-muted)" style={{ fontSize: '0.85rem' }} />
                            <YAxis type="category" dataKey="name" stroke="var(--text-muted)" style={{ fontSize: '0.85rem' }} width={100} />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: 'var(--text-main)'
                                }}
                            />
                            <Bar dataKey="quantity" fill="var(--primary)" radius={[0, 8, 8, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            { }
            <div className="actions-grid">
                { }
                <Card padding="2rem">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Link to="/sales" style={{ textDecoration: 'none' }}>
                            <Button variant="primary" fullWidth icon={Plus}>
                                New Sale
                            </Button>
                        </Link>
                        <Link to="/purchase" style={{ textDecoration: 'none' }}>
                            <Button variant="secondary" fullWidth icon={Package}>
                                Add Product
                            </Button>
                        </Link>
                        <Link to="/customers" style={{ textDecoration: 'none' }}>
                            <Button variant="outline" fullWidth icon={Users}>
                                Add Customer
                            </Button>
                        </Link>
                    </div>
                </Card>

                { }
                <Card padding="2rem">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {recentActivity.length > 0 ? (
                            recentActivity.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="activity-item"
                                >
                                    <div className="activity-icon">
                                        <ShoppingCart size={20} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{activity.description}</p>
                                        <p className="activity-time">
                                            <Clock size={14} />
                                            {new Date(activity.time).toLocaleTimeString()}
                                        </p>
                                    </div>
                                    <p className="price" style={{ fontWeight: '700', color: 'var(--accent)' }}>
                                        ${activity.amount?.toFixed(2)}
                                    </p>
                                </motion.div>
                            ))
                        ) : (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                                No recent activity
                            </p>
                        )}
                    </div>
                </Card>
            </div>

            { }
            {(metrics.lowStockItems > 0 || metrics.outOfStockItems > 0) && (
                <Card padding="2rem">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <AlertTriangle size={24} color="#f59e0b" />
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Inventory Alerts</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                {metrics.outOfStockItems} out of stock, {metrics.lowStockItems} low stock
                            </p>
                        </div>
                        <Link to="/purchase" style={{ marginLeft: 'auto' }}>
                            <Button variant="outline" size="sm">View All</Button>
                        </Link>
                    </div>
                </Card>
            )}
        </motion.div>
    );
};

export default Dashboard;
