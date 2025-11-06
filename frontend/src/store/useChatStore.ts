import { create } from "zustand";
import { Message, Conversation } from "../types/chat";
import { User } from "../types/user";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";
import toast from "react-hot-toast";

interface ChatState {
    selectedConversation: Conversation | null;
    conversations: Conversation[];
    messages: Message[];
    users: User[];
    isLoadingConversations: boolean;
    isLoadingMessages: boolean;
    isMessagesLoading: boolean;
    isUsersLoading: boolean;
    isSendingMessage: boolean;
    getConversations: () => Promise<void>;
    setSelectedConversation: (conversation: Conversation) => void;
    getMessages: () => Promise<void>;
    sendMessage: (message: string) => Promise<void>;
    receiveMessage: (message: Message) => void;
    subscribeToMessages: () => void;
    unsubscribeFromMessages: () => void;
    getUsers: () => Promise<void>;
    setSelectedUser: (user: User) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
    selectedConversation: null,
    conversations: [],
    messages: [],
    users: [],
    isLoadingConversations: false,
    isLoadingMessages: false,
    isMessagesLoading: false,
    isUsersLoading: false,
    isSendingMessage: false,

    getConversations: async () => {
        set({ isLoadingConversations: true });
        try {
            const res = await axiosInstance.get<{ conversations: Conversation[] }>("/messages/conversations");
            set({ conversations: res.data.conversations });
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Error fetching conversations");
        } finally {
            set({ isLoadingConversations: false });
        }
    },

    setSelectedConversation: (conversation: Conversation) => {
        set({ selectedConversation: conversation });
        get().getMessages();
    },

    getMessages: async () => {
        const selectedConversation = get().selectedConversation;
        if (!selectedConversation) return;

        set({ isLoadingMessages: true });
        try {
            const res = await axiosInstance.get<{ messages: Message[] }>(`/${selectedConversation._id}`);
            set({ messages: res.data.messages });
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Error fetching messages");
        } finally {
            set({ isLoadingMessages: false });
        }
    },

    sendMessage: async (message: string) => {
        const selectedConversation = get().selectedConversation;
        if (!selectedConversation) return;

        const socket = useAuthStore.getState().socket;
        if (!socket) return;

        set({ isSendingMessage: true });
        try {
            const res = await axiosInstance.post<{ message: Message }>(`/send/${selectedConversation._id}`, {
                message,
            });

            const newMessage = res.data.message;
            set((state) => ({
                messages: [...state.messages, newMessage],
            }));

            socket.emit("sendMessage", {
                message: newMessage,
                conversationId: selectedConversation._id,
            });
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Error sending message");
        } finally {
            set({ isSendingMessage: false });
        }
    },

    receiveMessage: (message: Message) => {
        const selectedConversation = get().selectedConversation;
        if (selectedConversation && selectedConversation._id === message.receiverId) {
            set((state) => ({
                messages: [...state.messages, message],
            }));
        }
    },

    subscribeToMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (!socket) return;

        socket.on("newMessage", (message: Message) => {
            get().receiveMessage(message);
        });
    },

    unsubscribeFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (!socket) return;

        socket.off("newMessage");
    },

    getUsers: async () => {
        set({ isUsersLoading: true });
        try {
            const res = await axiosInstance.get<{ users: User[] }>("/users");
            console.log(res, "res users");
            
            set({ users: res.data.users });
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Error fetching users");
        } finally {
            set({ isUsersLoading: false });
        }
    },

    setSelectedUser: (user: User) => {
        const existingConversation = get().conversations.find(conv =>
            conv.participants.some(p => p._id === user._id)
        );

        if (existingConversation) {
            set({ selectedConversation: existingConversation });
        } else {
            set({
                selectedConversation: {
                    _id: user._id,
                    participants: [user],
                    messages: [],
                }
            });
        }
    },
}));