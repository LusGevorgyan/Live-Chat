import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { Users } from "lucide-react";
import { SidebarProps } from "../types/sidebar";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import Contact from "./Contact";
import OnlineFilter from "./OnlineFilter";

const Sidebar = ({ className = "" }: SidebarProps) => {
    const { getUsers, users, selectedConversation, setSelectedUser, isUsersLoading } = useChatStore();
    const { onlineUsers, authUser } = useAuthStore();
    const [showOnlineOnly, setShowOnlineOnly] = useState(false);
console.log(users, "users");

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    const filteredUsers = showOnlineOnly
        ? users.filter((user) => onlineUsers.includes(user._id))
        : users;

    // Remove the current user from the list
    const displayedUsers = filteredUsers?.filter(user => user._id !== authUser?._id) || [];

    if (isUsersLoading) return <SidebarSkeleton />;

    return (
        <aside className={`h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200 ${className}`}>
            <div className="border-b border-base-300 w-full p-5">
                <div className="flex items-center gap-2">
                    <Users className="size-6" />
                    <span className="font-medium hidden lg:block">Contacts</span>
                </div>

                <OnlineFilter
                    showOnlineOnly={showOnlineOnly}
                    onlineCount={onlineUsers.length - 1}
                    onToggle={setShowOnlineOnly}
                />
            </div>

            <div className="overflow-y-auto w-full py-3">
                {displayedUsers.map((user) => (
                    <Contact
                        key={user._id}
                        user={user}
                        isOnline={onlineUsers.includes(user._id)}
                        isSelected={selectedConversation?.participants.some(p => p._id === user._id) ?? false}
                        onClick={() => setSelectedUser(user)}
                    />
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;