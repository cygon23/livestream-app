export interface Category {
    id: string;
    name: string;
    image: string;
    viewers: string;
    tags: string[];
}

export const mockCategories: Category[] = [
    {
        id: 'c1',
        name: 'VALORANT',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
        viewers: '245K',
        tags: ['FPS', 'Shooter']
    },
    {
        id: 'c2',
        name: 'Just Chatting',
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600',
        viewers: '312K',
        tags: ['IRL']
    },
    {
        id: 'c3',
        name: 'Elden Ring',
        image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=600',
        viewers: '128K',
        tags: ['RPG', 'Action']
    },
    {
        id: 'c4',
        name: 'Software Dev',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600',
        viewers: '45K',
        tags: ['Programming', 'Education']
    },
    {
        id: 'c5',
        name: 'Minecraft',
        image: 'https://images.unsplash.com/photo-1587573089734-09cb99c5a0bc?auto=format&fit=crop&q=80&w=600',
        viewers: '89K',
        tags: ['Survival', 'Creative']
    },
    {
        id: 'c6',
        name: 'Art',
        image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=600',
        viewers: '12K',
        tags: ['Drawing', 'Digital']
    }
];

export interface Notification {
    id: string;
    type: 'live' | 'mention' | 'achievement' | 'system';
    user?: {
        name: string;
        avatar: string;
    };
    text: string;
    time: string;
    isRead: boolean;
}

export const mockNotifications: Notification[] = [
    {
        id: '1',
        type: 'live',
        user: { name: 'NeonViper', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NeonViper' },
        text: 'is live: Climbing to Radiant 🚀',
        time: '2m ago',
        isRead: false
    },
    {
        id: '2',
        type: 'achievement',
        text: 'You reached 100 hours of watching! 🏆',
        time: '1h ago',
        isRead: false
    },
    {
        id: '3',
        type: 'live',
        user: { name: 'CodeGalactic', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CodeGalactic' },
        text: 'is live: 3D Nebula Tutorial 🌌',
        time: '3h ago',
        isRead: true
    },
    {
        id: '4',
        type: 'mention',
        user: { name: 'SkyGazer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SkyGazer' },
        text: 'mentioned you in NeonViper\'s chat.',
        time: '5h ago',
        isRead: true
    }
];
