import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, ShoppingCart, Package, Award, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalesAnalytics = () => {
    const { sales, products } = useStore();

    
    const analytics = useMemo(() => {
        
        const totalRevenue = sales.reduce((sum, sale) => sum + (sale.total || 0), 0);

        
        const totalItemsSold = sales.reduce((sum, sale) => sum + (sale.items || 0), 0);

        
        const avgOrderValue = sales.length > 0 ? totalRevenue / sales.length : 0;

        
        const categoryData = {};
        sales.forEach(sale => {
            sale.details?.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    const category = product.category || 'Other';
                    categoryData[category] = (categoryData[category] || 0) + (item.price * item.quantity);
                }
            });
        });

        const categorySales = Object.entries(categoryData).map(([name, value]) => ({
            name,
            value: parseFloat(value.toFixed(2))
        }));

        
        const productSales = {};
        sales.forEach(sale => {
            sale.details?.forEach(item => {
                if (!productSales[item.id]) {
                    productSales[item.id] = {
                        name: item.name,
                        quantity: 0,
                        revenue: 0
                    };
                }
                productSales[item.id].quantity += item.quantity;
                productSales[item.id].revenue += item.price * item.quantity;
            });
        });

        const topProducts = Object.values(productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 5)
            .map(p => ({
                name: p.name,
                quantity: p.quantity,
                revenue: parseFloat(p.revenue.toFixed(2))
            }));

        
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (6 - i));
            return date.toISOString().split('T')[0];
        });

        const dailySales = last7Days.map(date => {
            const daySales = sales.filter(sale => {
                const saleDate = new Date(sale.date || sale.createdAt?.toDate?.() || new Date());
                return saleDate.toISOString().split('T')[0] === date;
            });

            const revenue = daySales.reduce((sum, sale) => sum + (sale.total || 0), 0);

            return {
                date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                revenue: parseFloat(revenue.toFixed(2)),
                orders: daySales.length
            };
        });

        return {
            totalRevenue,
            totalItemsSold,
            avgOrderValue,
            categorySales,
            topProducts,
            dailySales,
            totalOrders: sales.length
        };
    }, [sales, products]);

    const COLORS = ['#800020', '#d4af37', '#9e002b', '#f3c94d', '#6b1b3d'];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {}
            <div className="grid-responsive">
                <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card"
                    style={{ padding: '1.5rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(212, 175, 55, 0.2)',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <DollarSign size={24} color="var(--accent)" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Revenue</p>
                            <h3 className="price" style={{ fontSize: '1.75rem', color: 'var(--accent)' }}>
                                ${analytics.totalRevenue.toFixed(2)}
                            </h3>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card"
                    style={{ padding: '1.5rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(128, 0, 32, 0.2)',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <ShoppingCart size={24} color="var(--primary)" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Orders</p>
                            <h3 className="quantity" style={{ fontSize: '1.75rem' }}>
                                {analytics.totalOrders}
                            </h3>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card"
                    style={{ padding: '1.5rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(212, 175, 55, 0.2)',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <TrendingUp size={24} color="var(--accent)" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Avg Order Value</p>
                            <h3 className="price" style={{ fontSize: '1.75rem', color: 'var(--accent)' }}>
                                ${analytics.avgOrderValue.toFixed(2)}
                            </h3>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card"
                    style={{ padding: '1.5rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(128, 0, 32, 0.2)',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <Package size={24} color="var(--primary)" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Items Sold</p>
                            <h3 className="quantity" style={{ fontSize: '1.75rem' }}>
                                {analytics.totalItemsSold}
                            </h3>
                        </div>
                    </div>
                </motion.div>
            </div>

            {}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                {}
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={20} color="var(--accent)" />
                        Revenue Trend (Last 7 Days)
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={analytics.dailySales}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                            <XAxis dataKey="date" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)'
                                }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2} name="Revenue ($)" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {}
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Package size={20} color="var(--accent)" />
                        Sales by Category
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={analytics.categorySales}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={(entry) => `${entry.name}: $${entry.value}`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {analytics.categorySales.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={20} color="var(--accent)" />
                    Top 5 Products by Revenue
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analytics.topProducts}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                        <XAxis dataKey="name" stroke="var(--text-secondary)" />
                        <YAxis stroke="var(--text-secondary)" />
                        <Tooltip
                            contentStyle={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-sm)'
                            }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="var(--accent)" name="Revenue ($)" />
                        <Bar dataKey="quantity" fill="var(--primary)" name="Quantity Sold" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default SalesAnalytics;
