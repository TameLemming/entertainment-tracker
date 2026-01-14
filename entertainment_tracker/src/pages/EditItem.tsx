import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEntertainment } from '../context/EntertainmentContext';
import type { Category, EntertainmentItem } from '../types';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import { ArrowLeft, Film, Tv, Gamepad2, Book } from 'lucide-react';

const EditItem = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { items, updateItem } = useEntertainment();
    const [item, setItem] = useState<EntertainmentItem | undefined>(undefined);

    const [formData, setFormData] = useState({
        title: '',
        category: 'Movie' as Category,
        rating: 0,
        status: 'Plan to Watch' as EntertainmentItem['status'],
        totalProgress: '',
        description: ''
    });

    useEffect(() => {
        const found = items.find(i => i.id === id);
        if (found) {
            setItem(found);
            setFormData({
                title: found.title,
                category: found.category,
                rating: found.rating,
                status: found.status,
                totalProgress: found.totalProgress?.toString() || '',
                description: found.description || ''
            });
        }
    }, [id, items]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!id) return;

        updateItem(id, {
            title: formData.title,
            category: formData.category,
            rating: Math.min(11, Math.max(0, Number(formData.rating))),
            status: formData.status,
            totalProgress: formData.totalProgress ? Number(formData.totalProgress) : undefined,
            description: formData.description
        });
        navigate('/');
    };

    if (!item && id) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <p>Carregando ou Item não encontrado...</p>
                <Button variant="ghost" onClick={() => navigate('/')}>Ir para Início</Button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <Button variant="ghost" onClick={() => navigate(-1)} style={{ marginBottom: '1rem', paddingLeft: 0 }}>
                <ArrowLeft size={20} />
                Voltar
            </Button>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 className="text-gradient" style={{ fontSize: '1.8rem' }}>Editar Item</h2>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <Input
                        label="Título"
                        placeholder="Ex: A Origem"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        required
                    />

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500, color: 'hsl(var(--muted-foreground))' }}>Categoria</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {(['Movie', 'Series', 'Game', 'Book'] as const).map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, category: cat })}
                                    className="glass-panel"
                                    style={{
                                        flex: 1,
                                        padding: '1rem',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        border: formData.category === cat ? '1px solid hsl(var(--primary))' : '1px solid transparent',
                                        background: formData.category === cat ? 'hsla(var(--primary) / 0.1)' : 'hsla(var(--glass-bg))',
                                        color: formData.category === cat ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                                    }}
                                >
                                    {cat === 'Movie' && <Film />}
                                    {cat === 'Series' && <Tv />}
                                    {cat === 'Game' && <Gamepad2 />}
                                    {cat === 'Book' && <Book />}
                                    <span>
                                        {cat === 'Movie' ? 'Filme' :
                                            cat === 'Series' ? 'Série' :
                                                cat === 'Game' ? 'Jogo' : 'Livro'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <Textarea
                        label="Resumo"
                        placeholder="Escreva um breve resumo..."
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500, color: 'hsl(var(--muted-foreground))' }}>Status</label>
                            <select
                                value={formData.status}
                                onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius)',
                                    background: 'hsla(var(--input) / 0.5)',
                                    border: '1px solid hsl(var(--border))',
                                    color: 'hsl(var(--foreground))',
                                    outline: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <option value="Plan to Watch">Planejando</option>
                                <option value="In Progress">Em Progresso</option>
                                <option value="Completed">Concluído</option>
                            </select>
                        </div>

                        <Input
                            label="Avaliação (0-10, 11=Perfeito)"
                            type="number"
                            min="0"
                            max="11"
                            step="0.1"
                            value={formData.rating}
                            onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })}
                        />
                    </div>

                    {(formData.category === 'Series' || formData.category === 'Game' || formData.category === 'Book') && (
                        <Input
                            label={
                                formData.category === 'Series' ? "Episódios Totais (Opcional)" :
                                    formData.category === 'Game' ? "Horas Totais (Opcional)" :
                                        "Páginas/Capítulos (Opcional)"
                            }
                            type="number"
                            value={formData.totalProgress}
                            onChange={e => setFormData({ ...formData, totalProgress: e.target.value })}
                        />
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
                        <Button type="submit" size="lg">Salvar Alterações</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditItem;
