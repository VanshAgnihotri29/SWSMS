import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Wine, Lock, Mail, ArrowRight, Loader } from 'lucide-react';
import Button from '../components/Button';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const { login, signup, loginDemo } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            showToast('Please enter both email and password', 'error');
            return;
        }

        try {
            setLoading(true);
            if (isLogin) {
                await login(email, password);
                showToast('Welcome back!', 'success');
            } else {
                await signup(email, password);
                showToast('Account created successfully!', 'success');
            }
            navigate('/');
        } catch (error) {
            console.error(error);
            let message = isLogin ? 'Failed to log in' : 'Failed to create account';
            if (error.code === 'auth/invalid-credential') {
                message = 'Invalid email or password';
            } else if (error.code === 'auth/email-already-in-use') {
                message = 'Email is already in use';
            } else if (error.code === 'auth/weak-password') {
                message = 'Password should be at least 6 characters';
            } else if (error.code === 'auth/too-many-requests') {
                message = 'Too many attempts. Try again later.';
            } else if (error.code === 'auth/configuration-not-found') {
                message = 'Firebase Auth not enabled. Please use Demo Mode.';
            }
            showToast(message, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            {}
            <div className="login-bg-blob-1" />
            <div className="login-bg-blob-2" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-card login-card"
            >
                <div className="login-logo-container">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                        className="login-logo"
                    >
                        <Wine size={40} color="#fff" strokeWidth={1.5} />
                    </motion.div>
                    <h1 className="brand-name login-title">
                        Wine Cellar
                    </h1>
                    <p className="login-subtitle">
                        {isLogin ? 'Premium Management System' : 'Create Admin Account'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <Mail
                            size={20}
                            color="var(--text-muted)"
                            className="input-icon"
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="login-input"
                        />
                    </div>

                    <div className="input-group">
                        <Lock
                            size={20}
                            color="var(--text-muted)"
                            className="input-icon"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="login-input"
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        size="lg"
                        disabled={loading}
                        style={{ marginTop: '1rem' }}
                    >
                        {loading ? (
                            <Loader className="spin" size={20} />
                        ) : (
                            <>
                                {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={20} />
                            </>
                        )}
                    </Button>
                </form>

                <div className="login-footer">
                    <p className="login-footer-text">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <span
                            onClick={() => setIsLogin(!isLogin)}
                            className="login-link"
                        >
                            {isLogin ? 'Create Account' : 'Sign In'}
                        </span>
                    </p>

                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            fullWidth
                            onClick={async () => {
                                setLoading(true);
                                await loginDemo();
                                navigate('/');
                            }}
                        >
                            Enter Demo Mode (No Login)
                        </Button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
