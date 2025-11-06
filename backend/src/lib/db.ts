import mongoose from "mongoose";

function buildMongoUriFromEnv(): string | null {
    // If a full URI is provided, use it directly
    if (process.env.MONGODB_URI) return process.env.MONGODB_URI;

    const user = process.env.MONGODB_USER;
    const pass = process.env.MONGODB_PASS;
    const host = process.env.MONGODB_HOST; // e.g. cluster0.xxxxx.mongodb.net
    const db = process.env.MONGODB_DB || "admin";

    if (!user || !pass || !host) return null;

    // URL-encode username and password so special characters won't break the URI
    const userEnc = encodeURIComponent(user);
    const passEnc = encodeURIComponent(pass);

    // Default to mongodb+srv (Atlas). If you need the standard connection string, set MONGODB_HOST accordingly.
    return `mongodb+srv://${userEnc}:${passEnc}@${host}/${db}?retryWrites=true&w=majority`;
}

export const connectDB = async (): Promise<void> => {
    try {
        const uri = buildMongoUriFromEnv();
        if (!uri) throw new Error("No MongoDB connection info found in environment variables.");

        const conn = await mongoose.connect(uri);

        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.log("MongoDB connection error:", error);
    }
};
