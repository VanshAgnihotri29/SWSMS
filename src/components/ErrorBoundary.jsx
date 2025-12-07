import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import Button from './Button';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error caught by boundary:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary-container">
                    <div className="error-boundary-content glass-card">
                        <div className="error-icon">
                            <AlertTriangle size={64} color="var(--primary)" />
                        </div>
                        <h1 style={{ marginBottom: '1rem' }}>Oops! Something went wrong</h1>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px', textAlign: 'center' }}>
                            We're sorry for the inconvenience. The application encountered an unexpected error.
                        </p>

                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <details style={{
                                marginBottom: '2rem',
                                padding: '1rem',
                                background: 'rgba(139, 21, 56, 0.05)',
                                borderRadius: 'var(--radius-sm)',
                                maxWidth: '600px',
                                textAlign: 'left'
                            }}>
                                <summary style={{ cursor: 'pointer', fontWeight: '600', marginBottom: '0.5rem' }}>
                                    Error Details
                                </summary>
                                <pre style={{
                                    fontSize: '0.85rem',
                                    overflow: 'auto',
                                    color: 'var(--text-secondary)'
                                }}>
                                    {this.state.error.toString()}
                                    {'\n\n'}
                                    {this.state.errorInfo?.componentStack}
                                </pre>
                            </details>
                        )}

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <Button
                                variant="primary"
                                icon={RefreshCw}
                                onClick={this.handleReset}
                            >
                                Try Again
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => window.location.href = '/'}
                            >
                                Go to Dashboard
                            </Button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
