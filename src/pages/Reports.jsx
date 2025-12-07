import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, TrendingUp, TrendingDown, Calendar, DollarSign, Package, Users, BarChart2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import TiltCard from '../components/TiltCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';

const Reports = () => {
    const { sales, products, expenses, customers } = useStore();
    const { showToast } = useToast();
    const [dateRange, setDateRange] = useState('7days'); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    
    const getDateRange = () => {
        const now = new Date();
        const ranges = {
            '7days': 7,
            '30days': 30,
            '90days': 90,
            'year': 365
        };
        const days = ranges[dateRange] || 7;
        const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
        return { startDate, endDate: now };
    };

    
    const filteredSales = useMemo(() => {
        const { startDate } = getDateRange();
        return (sales || []).filter(sale => new Date(sale.date) >= startDate);
    }, [sales, dateRange]);

    
    const metrics = useMemo(() => {
        const totalRevenue = filteredSales.reduce((sum, sale) => sum + (sale.total || 0), 0);
        const totalExpenses = (expenses || []).reduce((sum, exp) => sum + (exp.amount || 0), 0);
        const profit = totalRevenue - totalExpenses;
        const avgOrderValue = filteredSales.length > 0 ? totalRevenue / filteredSales.length : 0;

        return { totalRevenue, totalExpenses, profit, avgOrderValue };
    }, [filteredSales, expenses]);

    
    const salesByDay = useMemo(() => {
        const grouped = {};
        filteredSales.forEach(sale => {
            const date = new Date(sale.date).toLocaleDateString();
            if (!grouped[date]) {
                grouped[date] = { date, revenue: 0, orders: 0 };
            }
            grouped[date].revenue += sale.total || 0;
            grouped[date].orders += 1;
        });
        return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [filteredSales]);

    
    const topProducts = useMemo(() => {
        const productSales = {};
        filteredSales.forEach(sale => {
            (sale.details || []).forEach(item => {
                if (!productSales[item.name]) {
                    productSales[item.name] = { name: item.name, quantity: 0, revenue: 0 };
                }
                productSales[item.name].quantity += item.quantity;
                productSales[item.name].revenue += item.price * item.quantity;
            });
        });
        return Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
    }, [filteredSales]);

    
    const categoryData = useMemo(() => {
        const categories = {};
        (products || []).forEach(product => {
            if (!categories[product.category]) {
                categories[product.category] = { name: product.category, value: 0 };
            }
            categories[product.category].value += product.stock * product.price;
        });
        return Object.values(categories);
    }, [products]);

    const COLORS = ['#800020', '#d4af37', '#a855f7', '#22c55e', '#3b82f6', '#ef4444'];

    const exportReport = () => {
        const reportData = {
            dateRange,
            metrics,
            salesByDay,
            topProducts,
            generatedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wine-store-report-${dateRange}-${Date.now()}.json`;
        a.click();
        showToast('Report exported successfully', 'success');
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
            {}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '4px' }}>
                    {['7days', '30days', '90days', 'year'].map(range => (
                        <button
                            key={range}
                            onClick={() => setDateRange(range)}
                            className="ripple"
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: 'var(--radius-sm)',
                                background: dateRange === range ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                color: dateRange === range ? '#fff' : 'var(--text-secondary)',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {range === '7days' ? '7 Days' : range === '30days' ? '30 Days' : range === '90days' ? '90 Days' : 'Year'}
                        </button>
                    ))}
                </div>

                <Button
                    variant="secondary"
                    icon={Download}
                    onClick={exportReport}
                >
                    Export Report
                </Button>
            </div>

            {filteredSales.length === 0 ? (
                <EmptyState
                    icon={BarChart2}
                    title="No data available"
                    description="No sales data found for the selected date range."
                />
            ) : (
                <>
                    {}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', perspective: '1000px' }}>
                        <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(212, 175, 55, 0.2)', borderRadius: '12px' }}>
                                    <DollarSign size={24} color="var(--accent)" />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Revenue</p>
                                    <h3 className="price" style={{ fontSize: '1.75rem', fontWeight: '700' }}>${metrics.totalRevenue.toFixed(2)}</h3>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e', fontSize: '0.875rem' }}>
                                <TrendingUp size={14} /> +12.5% vs previous period
                            </div>
                        </TiltCard>

                        <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.2)', borderRadius: '12px' }}>
                                    <TrendingUp size={24} color="#22c55e" />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Net Profit</p>
                                    <h3 className="price" style={{ fontSize: '1.75rem', fontWeight: '700' }}>${metrics.profit.toFixed(2)}</h3>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: metrics.profit >= 0 ? '#22c55e' : '#ef4444', fontSize: '0.875rem' }}>
                                {metrics.profit >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {((metrics.profit / Math.max(metrics.totalRevenue, 1)) * 100).toFixed(1)}% margin
                            </div>
                        </TiltCard>

                        <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(128, 0, 32, 0.2)', borderRadius: '12px' }}>
                                    <Calendar size={24} color="var(--primary)" />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Orders</p>
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{filteredSales.length}</h3>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                Avg: ${metrics.avgOrderValue.toFixed(2)}
                            </div>
                        </TiltCard>

                        <TiltCard className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '12px' }}>
                                    <DollarSign size={24} color="#ef4444" />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Expenses</p>
                                    <h3 className="price" style={{ fontSize: '1.75rem', fontWeight: '700' }}>${metrics.totalExpenses.toFixed(2)}</h3>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                {((metrics.totalExpenses / Math.max(metrics.totalRevenue, 1)) * 100).toFixed(1)}% of revenue
                            </div>
                        </TiltCard>
                    </div>

                    {}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                        {}
                        <Card padding="1.5rem">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Revenue Trend</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={salesByDay}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="date" stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} />
                                    <YAxis stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} />
                                    <Tooltip
                                        contentStyle={{ background: '#18181b', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                        labelStyle={{ color: 'var(--text-secondary)' }}
                                    />
                                    <Legend />
                                    <Line type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2} dot={{ fill: 'var(--accent)' }} name="Revenue ($)" />
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>

                        {}
                        <Card padding="1.5rem">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Inventory by Category</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={(entry) => entry.name}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ background: '#18181b', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>

                    {}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                        {}
                        <Card padding="1.5rem">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Top Selling Products</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={topProducts} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis type="number" stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} />
                                    <YAxis type="category" dataKey="name" stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} width={100} />
                                    <Tooltip
                                        contentStyle={{ background: '#18181b', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="revenue" fill="var(--primary)" radius={[0, 8, 8, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card>

                        {}
                        <Card padding="1.5rem">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Daily Orders</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={salesByDay}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="date" stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} />
                                    <YAxis stroke="var(--text-secondary)" style={{ fontSize: '0.75rem' }} />
                                    <Tooltip
                                        contentStyle={{ background: '#18181b', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="orders" fill="var(--accent)" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>

                    {}
                    <Card padding="0" style={{ overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                            <h3 style={{ fontSize: '1.1rem' }}>Top Products Performance</h3>
                        </div>
                        <div style={{ overflowX: 'auto' }}>
                            <table className="table-enhanced">
                                <thead>
                                    <tr>
                                        <th>Rank</th>
                                        <th>Product</th>
                                        <th>Quantity Sold</th>
                                        <th>Revenue</th>
                                        <th>Avg. Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topProducts.map((product, index) => (
                                        <tr key={product.name} className="stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                                            <td>
                                                <div style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '50%',
                                                    background: index < 3 ? 'linear-gradient(135deg, var(--accent), #fff)' : 'rgba(255,255,255,0.1)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: '700',
                                                    color: index < 3 ? '#000' : '#fff'
                                                }}>
                                                    {index + 1}
                                                </div>
                                            </td>
                                            <td style={{ fontWeight: '600' }}>{product.name}</td>
                                            <td>{product.quantity} units</td>
                                            <td className="price" style={{ color: 'var(--accent)', fontWeight: '600' }}>${product.revenue.toFixed(2)}</td>
                                            <td className="price">${(product.revenue / product.quantity).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </>
            )}
        </motion.div>
    );
};

export default Reports;
