export interface User {
    _id: string;
    fullName: string;
    username: string;
    email?: string;
    profilePic?: string;
    gender?: 'male' | 'female';
    createdAt: string;
    updatedAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}