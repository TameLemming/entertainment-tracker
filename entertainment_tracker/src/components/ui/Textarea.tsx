import { type TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

const Textarea = ({ label, className = '', style, ...props }: TextareaProps) => {
    return (
        <div className="input-field" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', ...style }}>
            {label && (
                <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'hsl(var(--muted-foreground))' }}>
                    {label}
                </label>
            )}
            <textarea
                {...props}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius)',
                    background: 'hsla(var(--input) / 0.5)',
                    border: '1px solid hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                    outline: 'none',
                    minHeight: '100px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    fontSize: '0.95rem'
                }}
            />
        </div>
    );
};

export default Textarea;
