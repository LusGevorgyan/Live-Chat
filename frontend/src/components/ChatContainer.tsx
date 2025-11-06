import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";
import { Message } from "../types/chat";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";

const ChatContainer = () => {
    const {
        messages,
        getMessages,
        isMessagesLoading,
        selectedConversation,
        subscribeToMessages,
        unsubscribeFromMessages,
    } = useChatStore();
    const { authUser } = useAuthStore();
    const messageEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (selectedConversation) {
            getMessages();
            subscribeToMessages();
            return () => unsubscribeFromMessages();
        }
    }, [selectedConversation?._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

    useEffect(() => {
        if (messageEndRef.current && messages?.length > 0) {
            messageEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    if (!selectedConversation || !authUser) return null;

    if (isMessagesLoading) {
        return (
            <div className="flex-1 flex flex-col overflow-auto">
                <ChatHeader />
                <MessageSkeleton />
                <MessageInput />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col overflow-auto">
            <ChatHeader />

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages?.map((message: Message) => (
                    <div
                        key={message._id}
                        className={`flex ${message.senderId === authUser._id ? "justify-end" : "justify-start"
                            }`}
                    >
                        <div
                            className={`flex flex-col space-y-1 max-w-[65%] ${message.senderId === authUser._id
                                    ? "items-end"
                                    : "items-start"
                                }`}
                        >
                            <div
                                className={`rounded-lg p-3 ${message.senderId === authUser._id
                                        ? "bg-primary text-white rounded-br-none"
                                        : "bg-base-200 rounded-bl-none"
                                    }`}
                            >
                                <p className="text-sm">{message.message}</p>
                            </div>
                            <span className="text-xs text-base-content/60">
                                {formatMessageTime(message.createdAt)}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messageEndRef} />
            </div>

            <MessageInput />
        </div>
    );
};

export default ChatContainer;