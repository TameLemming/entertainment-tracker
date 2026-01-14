export type Category = 'Movie' | 'Series' | 'Game' | 'Book';

export type User = 'Jose' | 'Cryscella';

export interface EntertainmentItem {
    id: string;
    title: string;
    category: Category;
    rating: number; // 0-10, 11=Perfect
    status: 'In Progress' | 'Completed' | 'Plan to Watch';
    image?: string;
    progress?: number; // e.g., episode number or percentage
    totalProgress?: number; // total episodes
    description?: string;
    owner: User;
}
