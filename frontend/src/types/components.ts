import { ReactNode } from "react";

export interface BaseProps {
    children?: ReactNode;
    className?: string;
}

export interface ButtonProps extends BaseProps {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
}

export interface InputProps extends BaseProps {
    type?: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
}

export interface SelectProps extends BaseProps {
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: Array<{ value: string; label: string }>;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
}