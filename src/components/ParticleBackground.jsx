import React, { useEffect } from 'react';

const ParticleBackground = () => {
    useEffect(() => {
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        
        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="particles" aria-hidden="true">
            {[...Array(9)].map((_, i) => (
                <div key={i} className="particle" />
            ))}
        </div>
    );
};

export default ParticleBackground;
