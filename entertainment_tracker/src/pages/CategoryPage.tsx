import { useEntertainment } from '../context/EntertainmentContext';
import type { Category } from '../types';
import EntertainmentCard from '../components/ui/EntertainmentCard';
import { motion } from 'framer-motion';

interface CategoryPageProps {
    category: Category;
    title: string;
}

const CategoryPage = ({ category, title }: CategoryPageProps) => {
    const { items } = useEntertainment();
    const filteredItems = items.filter(item => item.category === category);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemAnim = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '2rem' }}
            >
                <h2 className="text-gradient" style={{ fontSize: '2.5rem' }}>{title}</h2>
                <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {filteredItems.length} itens
                </p>
            </motion.div>

            {filteredItems.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-panel"
                    style={{ padding: '3rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}
                >
                    <p>Nenhum item encontrado nesta categoria.</p>
                </motion.div>
            ) : (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid-responsive"
                >
                    {filteredItems.map(item => (
                        <motion.div key={item.id} variants={itemAnim}>
                            <EntertainmentCard item={item} />
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default CategoryPage;
