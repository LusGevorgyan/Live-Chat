import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin:
            process.env.NODE_ENV === "production"
                ? ["https://your-production-domain.com"]
                : ["http://localhost:5173", "http://127.0.0.1:5173"],
        credentials: true,
    },
});

type UserSocketMap = Record<string, string>;

// used to store online users
const userSocketMap: UserSocketMap = {}; // {userId: socketId}

export function getReceiverSocketId(userId: string) {
    return userSocketMap[userId];
}

io.on("connection", (socket) => {
    console.log("A user connected", socket.id);

    const userId = (socket.handshake.query as any).userId || (socket.handshake.auth as any).userId;

    if (!userId) {
        console.log("No userId provided, disconnecting socket", socket.id);
        socket.disconnect();
        return;
    }

    // Store the socket mapping
    userSocketMap[userId] = socket.id;

    // Handle authentication event
    socket.on("authenticate", (data: any) => {
        if (data.userId === userId) {
            console.log("User authenticated:", userId);
            // Refresh the socket mapping
            userSocketMap[userId] = socket.id;
            io.emit("getOnlineUsers", Object.keys(userSocketMap));
        }
    });

    // Emit online users immediately after connection
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", (reason) => {
        console.log("A user disconnected", socket.id, "reason:", reason);
        if (userSocketMap[userId] === socket.id) {
            delete userSocketMap[userId];
            io.emit("getOnlineUsers", Object.keys(userSocketMap));
        }
    });

    // Handle errors
    socket.on("error", (error) => {
        console.error("Socket error:", error);
        if (userSocketMap[userId] === socket.id) {
            delete userSocketMap[userId];
            io.emit("getOnlineUsers", Object.keys(userSocketMap));
        }
    });
});

export { io, app, server };
