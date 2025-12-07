import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import {
    productService,
    salesService,
    customerService,
    expenseService,
    userService,
    supplierService,
    initializeFirestore
} from '../services/firestore';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);


const INITIAL_PRODUCTS = [
    { name: 'Cabernet Sauvignon', category: 'Wine', price: 45.00, cost: 30.00, stock: 120, image: '🍷', sku: 'WIN-CAB-001', barcode: '1234567890001' },
    { name: 'Chardonnay Reserve', category: 'Wine', price: 38.50, cost: 25.00, stock: 85, image: '🥂', sku: 'WIN-CHA-001', barcode: '1234567890002' },
    { name: 'Single Malt Whisky', category: 'Liquor', price: 85.00, cost: 60.00, stock: 40, image: '🥃', sku: 'LIQ-WHI-001', barcode: '1234567890003' },
    { name: 'Craft IPA 6-Pack', category: 'Beer', price: 14.00, cost: 9.00, stock: 200, image: '🍺', sku: 'BEE-IPA-001', barcode: '1234567890004' },
    { name: 'Premium Vodka', category: 'Liquor', price: 42.00, cost: 28.00, stock: 60, image: '🍸', sku: 'LIQ-VOD-001', barcode: '1234567890005' },
    { name: 'Spicy Peanuts', category: 'Snacks', price: 4.50, cost: 2.00, stock: 500, image: '🥜', sku: 'SNK-PEA-001', barcode: '1234567890006' },
    { name: 'Potato Chips', category: 'Snacks', price: 3.00, cost: 1.50, stock: 300, image: '🥔', sku: 'SNK-CHI-001', barcode: '1234567890007' },
    { name: 'Merlot 2018', category: 'Wine', price: 32.00, cost: 20.00, stock: 90, image: '🍷', sku: 'WIN-MER-001', barcode: '1234567890008' },
];

const INITIAL_USERS = [
    { name: 'Admin User', role: 'Admin', email: 'admin@vino.com', status: 'Active' },
    { name: 'John Doe', role: 'Manager', email: 'john@vino.com', status: 'Active' },
];

const INITIAL_SUPPLIERS = [
    { name: 'Global Wines Dist', contact: 'contact@globalwines.com', phone: '555-0123' },
    { name: 'Local Brews Co', contact: 'sales@localbrews.com', phone: '555-0124' },
];

const INITIAL_CUSTOMERS = [
    { name: 'Michael Torres', email: 'michael@email.com', phone: '555-0201', loyaltyPoints: 150, totalSpent: 450.00, address: '123 Main St' },
    { name: 'Sarah Johnson', email: 'sarah@email.com', phone: '555-0202', loyaltyPoints: 220, totalSpent: 680.00, address: '456 Oak Ave' },
];

export const StoreProvider = ({ children }) => {
    const toast = useToast();

    
    const [products, setProducts] = useState([]);
    const [sales, setSales] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [users, setUsers] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [cart, setCart] = useState([]);

    
    const [loading, setLoading] = useState({
        products: true,
        sales: true,
        expenses: true,
        customers: true,
        users: true,
        suppliers: true
    });

    
    const [errors, setErrors] = useState({});

    
    const [isInitialized, setIsInitialized] = useState(false);

    
    useEffect(() => {
        const initialize = async () => {
            console.log('🔥 Initializing Firestore...');
            const result = await initializeFirestore();

            if (result.success) {
                console.log('✅ Firestore initialized');
                setIsInitialized(true);

                
                
            } else {
                console.error('❌ Firestore initialization failed:', result.error);
                toast?.error('Failed to connect to database');

                
                loadFromLocalStorage();
                setIsInitialized(true);
            }
        };

        initialize();
    }, []);

    
    useEffect(() => {
        if (!isInitialized) return;

        const unsubscribers = [];

        
        const unsubProducts = productService.subscribe(
            (data) => {
                setProducts(data);
                setLoading(prev => ({ ...prev, products: false }));

                
                if (data.length === 0) {
                    console.log('📦 Seeding initial products...');
                    INITIAL_PRODUCTS.forEach(product => productService.add(product));
                }
            },
            (error) => {
                setErrors(prev => ({ ...prev, products: error.message }));
                setLoading(prev => ({ ...prev, products: false }));
                toast?.error('Failed to load products');
            }
        );
        unsubscribers.push(unsubProducts);

        
        const unsubSales = salesService.subscribe(
            (data) => {
                setSales(data);
                setLoading(prev => ({ ...prev, sales: false }));
            },
            (error) => {
                setErrors(prev => ({ ...prev, sales: error.message }));
                setLoading(prev => ({ ...prev, sales: false }));
            }
        );
        unsubscribers.push(unsubSales);

        
        const unsubCustomers = customerService.subscribe(
            (data) => {
                setCustomers(data);
                setLoading(prev => ({ ...prev, customers: false }));

                
                if (data.length === 0) {
                    console.log('👥 Seeding initial customers...');
                    INITIAL_CUSTOMERS.forEach(customer => customerService.add(customer));
                }
            },
            (error) => {
                setErrors(prev => ({ ...prev, customers: error.message }));
                setLoading(prev => ({ ...prev, customers: false }));
            }
        );
        unsubscribers.push(unsubCustomers);

        
        const unsubExpenses = expenseService.subscribe(
            (data) => {
                setExpenses(data);
                setLoading(prev => ({ ...prev, expenses: false }));
            },
            (error) => {
                setErrors(prev => ({ ...prev, expenses: error.message }));
                setLoading(prev => ({ ...prev, expenses: false }));
            }
        );
        unsubscribers.push(unsubExpenses);

        
        const unsubUsers = userService.subscribe(
            (data) => {
                setUsers(data);
                setLoading(prev => ({ ...prev, users: false }));

                
                if (data.length === 0) {
                    console.log('👤 Seeding initial users...');
                    INITIAL_USERS.forEach(user => userService.add(user));
                }
            },
            (error) => {
                setErrors(prev => ({ ...prev, users: error.message }));
                setLoading(prev => ({ ...prev, users: false }));
            }
        );
        unsubscribers.push(unsubUsers);

        
        const unsubSuppliers = supplierService.subscribe(
            (data) => {
                setSuppliers(data);
                setLoading(prev => ({ ...prev, suppliers: false }));

                
                if (data.length === 0) {
                    console.log('🏭 Seeding initial suppliers...');
                    INITIAL_SUPPLIERS.forEach(supplier => supplierService.add(supplier));
                }
            },
            (error) => {
                setErrors(prev => ({ ...prev, suppliers: error.message }));
                setLoading(prev => ({ ...prev, suppliers: false }));
            }
        );
        unsubscribers.push(unsubSuppliers);

        
        return () => {
            unsubscribers.forEach(unsub => unsub());
        };
    }, [isInitialized]);

    
    const loadFromLocalStorage = () => {
        console.log('⚠️ Using localStorage fallback');

        const loadData = (key, initial) => {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initial;
        };

        setProducts(loadData('vino_products', INITIAL_PRODUCTS));
        setSales(loadData('vino_sales', []));
        setExpenses(loadData('vino_expenses', []));
        setCustomers(loadData('vino_customers', INITIAL_CUSTOMERS));
        setUsers(loadData('vino_users', INITIAL_USERS));
        setSuppliers(loadData('vino_suppliers', INITIAL_SUPPLIERS));

        
        setLoading({
            products: false,
            sales: false,
            expenses: false,
            customers: false,
            users: false,
            suppliers: false
        });
    };

    
    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateCartQuantity = (productId, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        }));
    };

    const clearCart = () => setCart([]);

    
    const checkout = async () => {
        if (cart.length === 0) {
            toast?.warning('Cart is empty');
            return;
        }

        try {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = total * 0.1;

            const saleData = {
                total: total + tax,
                items: cart.reduce((sum, item) => sum + item.quantity, 0),
                details: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                }))
            };

            
            const saleResult = await salesService.add(saleData);

            if (!saleResult.success) {
                throw new Error(saleResult.error);
            }

            
            const inventoryUpdates = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                return {
                    id: item.id,
                    newStock: Math.max(0, product.stock - item.quantity)
                };
            });

            const inventoryResult = await salesService.updateInventory(inventoryUpdates);

            if (!inventoryResult.success) {
                throw new Error(inventoryResult.error);
            }

            clearCart();
            toast?.success(`Sale completed! Total: $${(total + tax).toFixed(2)}`);

            return { success: true, sale: saleData };
        } catch (error) {
            console.error('Checkout error:', error);
            toast?.error(`Checkout failed: ${error.message}`);
            return { success: false, error: error.message };
        }
    };

    
    const addProduct = async (product) => {
        const result = await productService.add(product);
        if (result.success) {
            toast?.success(`${product.name} added to inventory`);
        } else {
            toast?.error(`Failed to add product: ${result.error}`);
        }
        return result;
    };

    const updateProduct = async (id, updates) => {
        const result = await productService.update(id, updates);
        if (result.success) {
            toast?.success('Product updated');
        } else {
            toast?.error(`Failed to update product: ${result.error}`);
        }
        return result;
    };

    
    const addCustomer = async (customer) => {
        const result = await customerService.add(customer);
        if (result.success) {
            toast?.success(`Customer ${customer.name} added`);
        } else {
            toast?.error(`Failed to add customer: ${result.error}`);
        }
        return result;
    };

    const updateCustomer = async (id, updates) => {
        const result = await customerService.update(id, updates);
        if (result.success) {
            toast?.success('Customer updated');
        } else {
            toast?.error(`Failed to update customer: ${result.error}`);
        }
        return result;
    };

    const deleteCustomer = async (id) => {
        const result = await customerService.delete(id);
        if (result.success) {
            toast?.info('Customer removed');
        } else {
            toast?.error(`Failed to delete customer: ${result.error}`);
        }
        return result;
    };

    
    const addExpense = async (expense) => {
        const result = await expenseService.add(expense);
        if (result.success) {
            toast?.success('Expense recorded successfully');
        } else {
            toast?.error(`Failed to add expense: ${result.error}`);
        }
        return result;
    };

    
    const addUser = async (user) => {
        const result = await userService.add(user);
        if (result.success) {
            toast?.success(`User ${user.name} added successfully`);
        } else {
            toast?.error(`Failed to add user: ${result.error}`);
        }
        return result;
    };

    const updateUser = async (id, updates) => {
        const result = await userService.update(id, updates);
        if (result.success) {
            toast?.success('User updated');
        } else {
            toast?.error(`Failed to update user: ${result.error}`);
        }
        return result;
    };

    const deleteUser = async (id) => {
        const result = await userService.delete(id);
        if (result.success) {
            toast?.info('User removed');
        } else {
            toast?.error(`Failed to delete user: ${result.error}`);
        }
        return result;
    };

    
    const addSupplier = async (supplier) => {
        const result = await supplierService.add(supplier);
        if (result.success) {
            toast?.success(`Supplier ${supplier.name} added`);
        } else {
            toast?.error(`Failed to add supplier: ${result.error}`);
        }
        return result;
    };

    
    const totalRevenue = sales.reduce((sum, sale) => sum + (sale.total || 0), 0);
    const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);
    const netProfit = totalRevenue - totalExpenses;

    const contextValue = {
        
        products,
        cart,
        sales,
        expenses,
        customers,
        users,
        suppliers,

        
        loading,
        isInitialized,

        
        errors,

        
        addToCart,
        removeFromCart,
        updateCartQuantity,
        checkout,

        
        addProduct,
        updateProduct,

        
        addCustomer,
        updateCustomer,
        deleteCustomer,

        
        addExpense,

        
        addUser,
        updateUser,
        deleteUser,

        
        addSupplier,

        
        stats: { totalRevenue, totalExpenses, netProfit }
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );
};
