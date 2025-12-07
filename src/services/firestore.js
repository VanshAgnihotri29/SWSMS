


import {
    collection,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
    getDocs,
    getDoc,
    onSnapshot,
    query,
    orderBy,
    where,
    serverTimestamp,
    writeBatch
} from 'firebase/firestore';
import { db } from '../config/firebase';





export const productService = {
    
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'products'), orderBy('name'));
        return onSnapshot(q,
            (snapshot) => {
                const products = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                callback(products);
            },
            (error) => {
                console.error('Error fetching products:', error);
                onError?.(error);
            }
        );
    },

    
    add: async (product) => {
        try {
            const docRef = await addDoc(collection(db, 'products'), {
                ...product,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding product:', error);
            return { success: false, error: error.message };
        }
    },

    
    update: async (id, updates) => {
        try {
            await updateDoc(doc(db, 'products', id), {
                ...updates,
                updatedAt: serverTimestamp()
            });
            return { success: true };
        } catch (error) {
            console.error('Error updating product:', error);
            return { success: false, error: error.message };
        }
    },

    
    delete: async (id) => {
        try {
            await deleteDoc(doc(db, 'products', id));
            return { success: true };
        } catch (error) {
            console.error('Error deleting product:', error);
            return { success: false, error: error.message };
        }
    }
};





export const salesService = {
    
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'sales'), orderBy('createdAt', 'desc'));
        return onSnapshot(q,
            (snapshot) => {
                const sales = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    date: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString()
                }));
                callback(sales);
            },
            (error) => {
                console.error('Error fetching sales:', error);
                onError?.(error);
            }
        );
    },

    
    add: async (sale) => {
        try {
            const docRef = await addDoc(collection(db, 'sales'), {
                ...sale,
                createdAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding sale:', error);
            return { success: false, error: error.message };
        }
    },

    
    updateInventory: async (items) => {
        try {
            const batch = writeBatch(db);

            items.forEach(item => {
                const productRef = doc(db, 'products', item.id);
                batch.update(productRef, {
                    stock: item.newStock,
                    updatedAt: serverTimestamp()
                });
            });

            await batch.commit();
            return { success: true };
        } catch (error) {
            console.error('Error updating inventory:', error);
            return { success: false, error: error.message };
        }
    }
};





export const customerService = {
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'customers'), orderBy('name'));
        return onSnapshot(q,
            (snapshot) => {
                const customers = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                callback(customers);
            },
            (error) => {
                console.error('Error fetching customers:', error);
                onError?.(error);
            }
        );
    },

    add: async (customer) => {
        try {
            const docRef = await addDoc(collection(db, 'customers'), {
                ...customer,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding customer:', error);
            return { success: false, error: error.message };
        }
    },

    update: async (id, updates) => {
        try {
            await updateDoc(doc(db, 'customers', id), {
                ...updates,
                updatedAt: serverTimestamp()
            });
            return { success: true };
        } catch (error) {
            console.error('Error updating customer:', error);
            return { success: false, error: error.message };
        }
    },

    delete: async (id) => {
        try {
            await deleteDoc(doc(db, 'customers', id));
            return { success: true };
        } catch (error) {
            console.error('Error deleting customer:', error);
            return { success: false, error: error.message };
        }
    }
};





export const expenseService = {
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'expenses'), orderBy('createdAt', 'desc'));
        return onSnapshot(q,
            (snapshot) => {
                const expenses = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    date: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString()
                }));
                callback(expenses);
            },
            (error) => {
                console.error('Error fetching expenses:', error);
                onError?.(error);
            }
        );
    },

    add: async (expense) => {
        try {
            const docRef = await addDoc(collection(db, 'expenses'), {
                ...expense,
                createdAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding expense:', error);
            return { success: false, error: error.message };
        }
    }
};





export const userService = {
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'users'), orderBy('name'));
        return onSnapshot(q,
            (snapshot) => {
                const users = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                callback(users);
            },
            (error) => {
                console.error('Error fetching users:', error);
                onError?.(error);
            }
        );
    },

    add: async (user) => {
        try {
            const docRef = await addDoc(collection(db, 'users'), {
                ...user,
                createdAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding user:', error);
            return { success: false, error: error.message };
        }
    },

    update: async (id, updates) => {
        try {
            await updateDoc(doc(db, 'users', id), {
                ...updates,
                updatedAt: serverTimestamp()
            });
            return { success: true };
        } catch (error) {
            console.error('Error updating user:', error);
            return { success: false, error: error.message };
        }
    },

    delete: async (id) => {
        try {
            await deleteDoc(doc(db, 'users', id));
            return { success: true };
        } catch (error) {
            console.error('Error deleting user:', error);
            return { success: false, error: error.message };
        }
    }
};





export const supplierService = {
    subscribe: (callback, onError) => {
        const q = query(collection(db, 'suppliers'), orderBy('name'));
        return onSnapshot(q,
            (snapshot) => {
                const suppliers = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                callback(suppliers);
            },
            (error) => {
                console.error('Error fetching suppliers:', error);
                onError?.(error);
            }
        );
    },

    add: async (supplier) => {
        try {
            const docRef = await addDoc(collection(db, 'suppliers'), {
                ...supplier,
                createdAt: serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding supplier:', error);
            return { success: false, error: error.message };
        }
    }
};





export const initializeFirestore = async () => {
    try {
        
        const collections = ['products', 'sales', 'customers', 'expenses', 'users', 'suppliers'];

        for (const collectionName of collections) {
            const snapshot = await getDocs(collection(db, collectionName));
            console.log(`✅ ${collectionName}: ${snapshot.size} documents`);
        }

        return { success: true };
    } catch (error) {
        console.error('Error initializing Firestore:', error);
        return { success: false, error: error.message };
    }
};
