import { Star, Pencil, Trash2, Zap, Trophy } from 'lucide-react';
import type { EntertainmentItem, Category } from '../../types';
import { motion } from 'framer-motion';
import { useEntertainment } from '../../context/EntertainmentContext';
import { useNavigate } from 'react-router-dom';

interface EntertainmentCardProps {
    item: EntertainmentItem;
}

const getCategoryBadgeColor = (category: Category) => {
    switch (category) {
        case 'Movie': return 'linear-gradient(135deg, #f43f5e, #e11d48)';
        case 'Series': return 'linear-gradient(135deg, #8b5cf6, #7c3aed)';
        case 'Game': return 'linear-gradient(135deg, #06b6d4, #0891b2)';
        case 'Book': return 'linear-gradient(135deg, #f59e0b, #d97706)';
    }
};

const EntertainmentCard = ({ item }: EntertainmentCardProps) => {
    const { deleteItem } = useEntertainment();
    const navigate = useNavigate();
    const badgeBg = getCategoryBadgeColor(item.category);

    return (
        <motion.div
            className="glass-panel"
            style={{
                padding: '1.5rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid rgba(255,255,255,0.08)'
            }}
            onClick={() => navigate(`/edit/${item.id}`)}
            whileHover={{ y: -5 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <span style={{
                    background: badgeBg,
                    padding: '4px 12px',
                    borderRadius: '100px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    <Zap size={12} fill="white" />
                    {item.category}
                </span>

                <div style={{ display: 'flex', gap: '0.5rem', opacity: 0.7 }}>
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/edit/${item.id}`); }} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '4px' }}>
                        <Pencil size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); confirm('Delete?') && deleteItem(item.id); }} style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', padding: '4px' }}>
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <h3 style={{
                fontSize: '1.25rem',
                marginBottom: '0.5rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.95)',
                lineHeight: 1.3
            }}>
                {item.title}
            </h3>

            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: item.rating === 11 ? '#f59e0b' : '#fbbf24' }}>
                    {item.rating === 11 ? (
                        <Trophy size={16} fill="#f59e0b" />
                    ) : (
                        <Star size={16} fill="#fbbf24" />
                    )}
                    <span style={{
                        color: item.rating === 11 ? '#f59e0b' : 'rgba(255,255,255,0.9)',
                        fontSize: '0.9rem',
                        fontWeight: item.rating === 11 ? 700 : 500
                    }}>
                        {item.rating === 11 ? 'Perfeito' : Number(item.rating).toFixed(1).replace(/\.0$/, '')}
                    </span>
                </div>

                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    {item.status}
                </span>
            </div>

            {/* Subtle Gradient Glow */}
            <div style={{
                position: 'absolute',
                bottom: '-20%',
                right: '-20%',
                width: '150px',
                height: '150px',
                background: badgeBg,
                filter: 'blur(60px)',
                opacity: 0.15,
                pointerEvents: 'none'
            }} />
        </motion.div>
    );
};

export default EntertainmentCard;
