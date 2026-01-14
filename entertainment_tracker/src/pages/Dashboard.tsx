import { useState } from 'react';
import { useEntertainment } from '../context/EntertainmentContext';
import EntertainmentCard from '../components/ui/EntertainmentCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Tv, Gamepad2, Zap, Book } from 'lucide-react';

const Dashboard = () => {
    const { items } = useEntertainment();
    const [filter, setFilter] = useState<'All' | 'Movie' | 'Series' | 'Game' | 'Book'>('All');

    const filteredItems = filter === 'All'
        ? items
        : items.filter(item => item.category === filter);

    const counts = {
        total: items.length,
        movies: items.filter(i => i.category === 'Movie').length,
        series: items.filter(i => i.category === 'Series').length,
        games: items.filter(i => i.category === 'Game').length,
        books: items.filter(i => i.category === 'Book').length,
    };

    return (
        <div className="container">
            {/* Stats Overview */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem',
                marginBottom: '3rem'
            }}>
                {[
                    { label: 'Total', count: counts.total, icon: <Zap size={20} />, color: 'linear-gradient(135deg, #fbbf24, #d97706)' },
                    { label: 'Filmes', count: counts.movies, icon: <Film size={20} />, color: 'linear-gradient(135deg, #f43f5e, #e11d48)' },
                    { label: 'Séries', count: counts.series, icon: <Tv size={20} />, color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' },
                    { label: 'Jogos', count: counts.games, icon: <Gamepad2 size={20} />, color: 'linear-gradient(135deg, #06b6d4, #0891b2)' },
                    { label: 'Livros', count: counts.books, icon: <Book size={20} />, color: 'linear-gradient(135deg, #f59e0b, #d97706)' },
                ].map(stat => (
                    <motion.div
                        key={stat.label}
                        whileHover={{ y: -5 }}
                        className="glass-panel"
                        style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                    >
                        <div style={{
                            padding: '10px',
                            background: stat.color,
                            borderRadius: '12px',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                        }}>
                            {stat.icon}
                        </div>
                        <div>
                            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1 }}>{stat.count}</span>
                            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{stat.label}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Itens Ativos</h2>

                <div className="glass-panel" style={{ padding: '4px', borderRadius: '100px', display: 'flex', gap: '4px' }}>
                    {(['All', 'Movie', 'Series', 'Game', 'Book'] as const).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                background: filter === cat ? 'white' : 'transparent',
                                color: filter === cat ? 'black' : 'rgba(255,255,255,0.7)',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: '100px',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {cat === 'All' ? 'Todos' :
                                cat === 'Movie' ? 'Filmes' :
                                    cat === 'Series' ? 'Séries' :
                                        cat === 'Game' ? 'Jogos' : 'Livros'}
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode='popLayout'>
                {filteredItems.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-panel"
                        style={{ padding: '4rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}
                    >
                        <p style={{ fontSize: '1.2rem' }}>Nenhum item encontrado.</p>
                    </motion.div>
                ) : (
                    <div className="grid-responsive">
                        {filteredItems.map(item => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                            >
                                <EntertainmentCard item={item} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
