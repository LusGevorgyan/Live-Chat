import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";

const ChatHeader = () => {
    const { selectedConversation } = useChatStore();
    const { onlineUsers } = useAuthStore();

    if (!selectedConversation) return null;

    const participant = selectedConversation.participants[0];

    return (
        <div className="border-b p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="relative">
                    <img
                        src={participant.profilePic}
                        alt="profile"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div
                        className={`w-3 h-3 rounded-full border-2 border-white absolute bottom-0 right-0 ${onlineUsers.includes(participant._id)
                                ? "bg-green-500"
                                : "bg-gray-500"
                            }`}
                    />
                </div>
                <div>
                    <h2 className="font-bold">{participant.fullName}</h2>
                    <p className="text-xs text-base-content/60">
                        {onlineUsers.includes(participant._id) ? "Online" : "Offline"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ChatHeader;