import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io, Socket } from "socket.io-client";
import { User, AuthResponse } from "../types/user";

const BASE_URL = import.meta.env.VITE_WS_URL || "http://localhost:5001";
const MAX_RECONNECTION_ATTEMPTS = 5;
const INITIAL_RETRY_DELAY = 1000;
const MAX_RETRY_DELAY = 10000;

interface AuthState {
    authUser: User | null;
    isSigningUp: boolean;
    isLoggingIn: boolean;
    isUpdatingProfile: boolean;
    isCheckingAuth: boolean;
    onlineUsers: string[];
    socket: Socket | null;
    checkAuth: () => Promise<void>;
    signup: (data: SignupData) => Promise<void>;
    login: (data: LoginData) => Promise<void>;
    logout: () => Promise<void>;
    updateProfile: (data: FormData) => Promise<void>;
    connectSocket: () => void;
    disconnectSocket: () => void;
}

interface SignupData {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    gender: 'male' | 'female';
}

interface LoginData {
    email: string;
    password: string;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    onlineUsers: [],
    socket: null,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get<AuthResponse>("/auth/check");
            console.log(res, "res frontend");
            
            set({ authUser: res.data.user });
            get().connectSocket();
        } catch (error) {
            console.log("Error in checkAuth:", error);
            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data: SignupData) => {
        set({ isSigningUp: true });
        try {
            const res = await axiosInstance.post<AuthResponse>("/auth/signup", data);
            set({ authUser: res.data.user });
            toast.success("Account created successfully");
            get().connectSocket();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "An error occurred");
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (data: LoginData) => {
        set({ isLoggingIn: true });
        try {
            const res = await axiosInstance.post<AuthResponse>("/auth/login", data);
            set({ authUser: res.data.user });
            toast.success("Logged in successfully");
            get().connectSocket();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "An error occurred");
        } finally {
            set({ isLoggingIn: false });
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");
            set({ authUser: null });
            get().disconnectSocket();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "An error occurred");
        }
    },

    updateProfile: async (data: FormData) => {
        set({ isUpdatingProfile: true });
        try {
            const res = await axiosInstance.patch<{ user: User }>("/auth/update", data);
            set({ authUser: res.data.user });
            toast.success("Profile updated successfully");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "An error occurred");
        } finally {
            set({ isUpdatingProfile: false });
        }
    },

    connectSocket: () => {
        const socket = io(BASE_URL, {
            query: { userId: get().authUser?._id },
            reconnectionAttempts: MAX_RECONNECTION_ATTEMPTS,
            reconnectionDelay: INITIAL_RETRY_DELAY,
            reconnectionDelayMax: MAX_RETRY_DELAY,
        });
        console.log(socket, "socket");
        

        socket.on("connect", () => {
            console.log("Connected to socket server");
        });

        socket.on("getOnlineUsers", (users: string[]) => {
            set({ onlineUsers: users });
        });

        set({ socket });
    },

    disconnectSocket: () => {
        const socket = get().socket;
        if (socket) {
            socket.disconnect();
            set({ socket: null, onlineUsers: [] });
        }
    },
}));