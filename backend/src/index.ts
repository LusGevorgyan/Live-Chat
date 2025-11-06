import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
// import { app, server } from "./lib/socket.js";
import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { seedDatabase } from "./seeds/user.seed.js";

const app = express();

dotenv.config();

const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin:
            process.env.NODE_ENV === "production"
                ? "https://your-production-domain.com"
                : ["http://localhost:5173", "http://127.0.0.1:5173"],
        credentials: true,
    })
);

app.use("/api/auth", authRoutes);
app.use("/api", messageRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req: express.Request, res: express.Response) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    });
}

app.listen(PORT, () => {
    console.log("server is running on PORT:" + PORT);
    connectDB();
    seedDatabase();
});
