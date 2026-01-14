import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { EntertainmentItem, User } from '../types';
import { supabase } from '../lib/supabase';

interface EntertainmentContextType {
    items: EntertainmentItem[];
    currentUser: User;
    isLoading: boolean;
    switchUser: (user: User) => void;
    addItem: (item: Omit<EntertainmentItem, 'id' | 'owner'>) => Promise<void>;
    deleteItem: (id: string) => Promise<void>;
    updateItem: (id: string, updates: Partial<EntertainmentItem>) => Promise<void>;
}

const EntertainmentContext = createContext<EntertainmentContextType | undefined>(undefined);

export const useEntertainment = () => {
    const context = useContext(EntertainmentContext);
    if (!context) {
        throw new Error('useEntertainment must be used within an EntertainmentProvider');
    }
    return context;
};

const USER_KEY = 'entertainment_tracker_user';

export const EntertainmentProvider = ({ children }: { children: ReactNode }) => {
    const [currentUser, setCurrentUser] = useState<User>(() => {
        return (localStorage.getItem(USER_KEY) as User) || 'Jose';
    });

    const [items, setItems] = useState<EntertainmentItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        localStorage.setItem(USER_KEY, currentUser);
    }, [currentUser]);

    // Fetch items from Supabase
    useEffect(() => {
        const fetchItems = async () => {
            try {
                const { data, error } = await supabase
                    .from('entertainment_items')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                if (data) setItems(data);
            } catch (error) {
                console.error('Error fetching items:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchItems();
    }, []);

    const switchUser = (user: User) => {
        setCurrentUser(user);
    };

    const addItem = async (newItem: Omit<EntertainmentItem, 'id' | 'owner'>) => {
        const itemWithMeta = {
            ...newItem,
            owner: currentUser,
            created_at: new Date().toISOString()
        };

        try {
            const { data, error } = await supabase
                .from('entertainment_items')
                .insert([itemWithMeta])
                .select()
                .single();

            if (error) throw error;
            if (data) setItems(prev => [data, ...prev]);
        } catch (error) {
            console.error('Error adding item:', error);
        }
    };

    const deleteItem = async (id: string) => {
        try {
            const { error } = await supabase
                .from('entertainment_items')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setItems(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    const updateItem = async (id: string, updates: Partial<EntertainmentItem>) => {
        try {
            const { error } = await supabase
                .from('entertainment_items')
                .update(updates)
                .eq('id', id);

            if (error) throw error;
            setItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
        } catch (error) {
            console.error('Error updating item:', error);
        }
    };

    const filteredItems = items.filter(item => item.owner === currentUser);

    return (
        <EntertainmentContext.Provider value={{
            items: filteredItems,
            currentUser,
            isLoading,
            switchUser,
            addItem,
            deleteItem,
            updateItem
        }}>
            {children}
        </EntertainmentContext.Provider>
    );
};
