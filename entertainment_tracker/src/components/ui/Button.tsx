import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
    className = '',
    variant = 'primary',
    size = 'md',
    style,
    ...props
}, ref) => {

    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                    color: 'white',
                    border: 'none',
                    boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)'
                };
            case 'secondary':
                return {
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                };
            case 'ghost':
                return {
                    background: 'transparent',
                    color: 'rgba(255, 255, 255, 0.7)',
                    border: 'none',
                };
            case 'danger':
                return {
                    background: 'rgba(244, 63, 94, 0.1)',
                    color: '#f43f5e',
                    border: '1px solid rgba(244, 63, 94, 0.2)',
                };
            default: return {};
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'sm': return { padding: '0.4rem 1rem', fontSize: '0.85rem' };
            case 'md': return { padding: '0.6rem 1.5rem', fontSize: '0.95rem' };
            case 'lg': return { padding: '0.8rem 2rem', fontSize: '1.1rem' };
        }
    };

    return (
        <motion.button
            ref={ref}
            whileHover={{ scale: props.disabled ? 1 : 1.02, filter: 'brightness(1.1)' }}
            whileTap={{ scale: props.disabled ? 1 : 0.98 }}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '100px',
                fontWeight: 500,
                cursor: props.disabled ? 'not-allowed' : 'pointer',
                opacity: props.disabled ? 0.5 : 1,
                outline: 'none',
                gap: '0.5rem',
                fontFamily: 'inherit',
                ...getSizeStyles(),
                ...getVariantStyles(),
                ...style,
            }}
            className={className}
            {...props as any}
        >
            {props.children}
        </motion.button>
    );
});

export default Button;
