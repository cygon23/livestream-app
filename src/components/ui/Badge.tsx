import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'tertiary' | 'outline';
    className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className = '' }) => {
    const variants = {
        primary: 'bg-primary text-black',
        secondary: 'bg-secondary text-black',
        tertiary: 'bg-tertiary text-white',
        outline: 'border border-outline_variant/50 text-on_surface_variant'
    };

    return (
        <span className={`px-2 py-1 rounded-md text-[10px] font-black tracking-widest uppercase ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
