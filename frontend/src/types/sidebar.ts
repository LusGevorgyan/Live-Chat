import { User } from './user';

export interface SidebarProps {
    className?: string;
}

export interface ContactProps {
    user: User;
    isOnline: boolean;
    isSelected: boolean;
    onClick: () => void;
}

export interface OnlineFilterProps {
    showOnlineOnly: boolean;
    onlineCount: number;
    onToggle: (checked: boolean) => void;
}