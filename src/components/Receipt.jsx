import React, { forwardRef } from 'react';

const Receipt = forwardRef(({ sale, storeName = "VinoManager" }, ref) => {
    const currentDate = new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const subtotal = sale.details?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    return (
        <div ref={ref} style={{
            padding: '2rem',
            maxWidth: '400px',
            margin: '0 auto',
            fontFamily: 'Courier New, monospace',
            fontSize: '12px',
            lineHeight: '1.4',
            color: '#000',
            backgroundColor: '#fff'
        }}>
            {}
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '2px solid #000', paddingBottom: '1rem' }}>
                <h1 style={{ fontSize: '24px', margin: '0 0 0.5rem 0', fontFamily: 'serif' }}>🍷 {storeName}</h1>
                <p style={{ margin: '0.25rem 0' }}>Premium Wine & Liquor Store</p>
                <p style={{ margin: '0.25rem 0' }}>123 Wine Street, City, State 12345</p>
                <p style={{ margin: '0.25rem 0' }}>Phone: (555) 123-4567</p>
                <p style={{ margin: '0.25rem 0' }}>Email: info@vinomanager.com</p>
            </div>

            {}
            <div style={{ marginBottom: '1.5rem', borderBottom: '1px dashed #000', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span><strong>Receipt #:</strong></span>
                    <span>{sale.id?.substring(0, 8).toUpperCase() || 'N/A'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span><strong>Date:</strong></span>
                    <span>{currentDate}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span><strong>Cashier:</strong></span>
                    <span>Admin User</span>
                </div>
            </div>

            {}
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr',
                    gap: '0.5rem',
                    fontWeight: 'bold',
                    borderBottom: '2px solid #000',
                    paddingBottom: '0.5rem',
                    marginBottom: '0.75rem'
                }}>
                    <div>ITEM</div>
                    <div style={{ textAlign: 'right' }}>QTY</div>
                    <div style={{ textAlign: 'right' }}>PRICE</div>
                    <div style={{ textAlign: 'right' }}>TOTAL</div>
                </div>

                {sale.details?.map((item, index) => (
                    <div key={index} style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr 1fr 1fr',
                        gap: '0.5rem',
                        marginBottom: '0.5rem'
                    }}>
                        <div style={{ wordBreak: 'break-word' }}>{item.name}</div>
                        <div style={{ textAlign: 'right' }}>{item.quantity}</div>
                        <div style={{ textAlign: 'right' }}>${item.price.toFixed(2)}</div>
                        <div style={{ textAlign: 'right' }}>${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                ))}
            </div>

            {}
            <div style={{ borderTop: '2px solid #000', paddingTop: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Tax (10%):</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    borderTop: '2px solid #000',
                    paddingTop: '0.5rem',
                    marginTop: '0.5rem'
                }}>
                    <span>TOTAL:</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            {}
            <div style={{ textAlign: 'center', borderTop: '1px dashed #000', paddingTop: '1rem', fontSize: '11px' }}>
                <p style={{ margin: '0.5rem 0', fontWeight: 'bold' }}>Thank you for your purchase!</p>
                <p style={{ margin: '0.5rem 0' }}>Please drink responsibly</p>
                <p style={{ margin: '0.5rem 0' }}>Returns accepted within 7 days with receipt</p>
                <p style={{ margin: '0.5rem 0' }}>Visit us at www.vinomanager.com</p>
                <div style={{ marginTop: '1rem', fontSize: '10px' }}>
                    <p>Powered by VinoManager POS System</p>
                </div>
            </div>

            {}
            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem',
                    border: '1px solid #000',
                    fontFamily: 'monospace',
                    fontSize: '10px'
                }}>
                    {sale.id?.substring(0, 12).toUpperCase() || '000000000000'}
                </div>
            </div>
        </div>
    );
});

Receipt.displayName = 'Receipt';

export default Receipt;
