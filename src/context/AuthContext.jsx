import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    browserLocalPersistence,
    setPersistence
} from 'firebase/auth';
import LoadingSpinner from '../components/LoadingSpinner';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const mockUser = localStorage.getItem('vino_mock_user');
        if (mockUser) {
            setCurrentUser(JSON.parse(mockUser));
            setLoading(false);
            return;
        }


        setPersistence(auth, browserLocalPersistence).catch((error) => {
            console.error("Error setting persistence:", error);
        });

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const loginDemo = () => {
        const user = {
            uid: 'demo-user-123',
            email: 'demo@vino.com',
            displayName: 'Demo Admin',
            emailVerified: true
        };
        localStorage.setItem('vino_mock_user', JSON.stringify(user));
        setCurrentUser(user);
        return Promise.resolve(user);
    };

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const logout = async () => {
        localStorage.removeItem('vino_mock_user');
        try {
            await signOut(auth);
        } catch (error) {
            console.error('Error signing out:', error);
        }
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        login,
        loginDemo,
        signup,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {loading ? (
                <div className="auth-loading-container">
                    <LoadingSpinner />
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};
