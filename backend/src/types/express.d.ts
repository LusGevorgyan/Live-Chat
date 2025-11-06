import express from "express";
import { Document } from "mongoose";

declare global {
    namespace Express {
        interface Request {
            user?: Document & { [key: string]: any };
        }
    }
}

export { };
