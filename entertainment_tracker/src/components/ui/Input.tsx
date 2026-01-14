import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, style, ...props }, ref) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
            {label && (
                <label style={{
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.7)',
                    marginLeft: '0.5rem'
                }}>
                    {label}
                </label>
            )}
            <input
                ref={ref}
                style={{
                    padding: '0.9rem 1.25rem',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    outline: 'none',
                    width: '100%',
                    fontSize: '1rem',
                    ...style
                }}
                {...props}
            />
            {error && <span style={{ color: '#f43f5e', fontSize: '0.85rem', marginLeft: '0.5rem' }}>{error}</span>}
        </div>
    );
});

export default Input;
