import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Users } from 'lucide-react';
import { useEntertainment } from '../../context/EntertainmentContext';
import type { User } from '../../types';

const Header = () => {
    const location = useLocation();
    const { currentUser, switchUser } = useEntertainment();

    const links = [
        { path: '/', label: 'Início' },
        { path: '/movies', label: 'Filmes' },
        { path: '/series', label: 'Séries' },
        { path: '/games', label: 'Jogos' },
        { path: '/books', label: 'Livros' },
    ];

    const getProfileColor = (user: User) => {
        return user === 'Jose'
            ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' // Blue/Cyan
            : 'linear-gradient(135deg, #ec4899, #f43f5e)'; // Pink/Rose
    };

    return (
        <header style={{
            padding: '1.5rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        background: getProfileColor(currentUser),
                        borderRadius: '12px',
                        padding: '8px',
                        boxShadow: `0 4px 12px ${currentUser === 'Jose' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(236, 72, 153, 0.3)'}`,
                        transition: 'all 0.3s ease'
                    }}>
                        <Sparkles color="white" size={20} />
                    </div>
                    <h1 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 600, letterSpacing: '-0.02em' }}>
                        Tracker<span style={{ opacity: 0.5, fontWeight: 400 }}>Pro</span>
                    </h1>
                </div>

                {/* Profile Switcher */}
                <div className="glass-panel" style={{ padding: '4px', borderRadius: '100px', display: 'flex', gap: '4px' }}>
                    {(['Jose', 'Cryscella'] as const).map(user => (
                        <button
                            key={user}
                            onClick={() => switchUser(user)}
                            style={{
                                background: currentUser === user ? 'white' : 'transparent',
                                color: currentUser === user ? (user === 'Jose' ? '#2563eb' : '#db2777') : 'rgba(255,255,255,0.6)',
                                border: 'none',
                                padding: '6px 16px',
                                borderRadius: '100px',
                                cursor: 'pointer',
                                fontSize: '0.85rem',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <Users size={14} />
                            {user === 'Jose' ? 'José' : user}
                        </button>
                    ))}
                </div>
            </div>

            <nav style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '100px', padding: '4px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            style={{
                                textDecoration: 'none',
                                position: 'relative',
                                padding: '0.6rem 1.25rem',
                                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                                fontSize: '0.9rem',
                                fontWeight: 500,
                                display: 'inline-block',
                                transition: 'color 0.3s'
                            }}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill"
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '100px',
                                        zIndex: -1
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ width: '40px' }} /> {/* Balance spacer */}
        </header>
    );
};

export default Header;
