import { useState, FormEvent, ChangeEvent } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Aperture } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";
import { DEFAULT_THEMES } from "@/constants";

interface LoginFormData {
    email: string;
    password: string;
}

const LoginPage = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const { theme, setTheme } = useThemeStore();

    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState<LoginFormData>({
        email: "",
        password: "",
    });
    const { login, isLoggingIn } = useAuthStore();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const success = await login(formData); // assuming login returns a success boolean
            if (success) {
                navigate("/"); // redirect to home page
            }
        } catch (error) {
            console.error("Login failed:", error);
            // optionally handle error (show toast, message, etc.)
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const buttons = [
        { label: "", color: "bg-secondary" },
        { label: "", color: "bg-accent" },
        { label: "", color: "bg-info" },
        { label: "", color: "bg-success" },
    ];

    return (
        <div className="h-screen grid lg:grid-cols-2">
            {/* Left Side - Pattern */}
            <AuthImagePattern
                title="Your world, your people"
                subtitle="Message, share, and stay closer to those who make life special."
            />

            {/* Right Side - Form */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="flex flex-col items-center gap-2 group">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <MessageSquare className="w-6 h-6 text-primary" />
                            </div>
                            <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>
                            <p className="text-base-content/60">Let’s get you signed in and chatting again.</p>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Email</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-base-content/40" />
                                </div>
                                <input
                                    type="text"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="input input-bordered rounded-lg w-full pl-10"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Password</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-base-content/40" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="input input-bordered rounded-lg w-full pl-10 pr-10"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="absolute rounded-lg inset-y-0 right-0 pr-3 flex items-center"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5 text-base-content/40" />
                                    ) : (
                                        <Eye className="h-5 w-5 text-base-content/40" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="btn btn-primary !rounded-lg w-full"
                                disabled={isLoggingIn}
                            >
                                {isLoggingIn ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    "Sign in"
                                )}
                            </button>
                        </div>
                    </form>

                    <p className="text-center text-sm text-base-content/60">
                        Don't have an account? {" "}
                        <Link to="/signup" className="text-primary hover:underline">
                            Get started
                        </Link> {" "}
                        — it's free!
                    </p>
                </div>
            </div>

            <div className="fixed bottom-8 right-8 flex flex-col items-center">
                {/* Mini buttons (themes) */}
                <div className="flex flex-col items-center mb-2">
                    {DEFAULT_THEMES.map((t, index) => (
                        <button
                            key={t}
                            onClick={() => setTheme(t)}
                            className={`
              btn btn-circle btn-sm mb-3
              ${theme === t ? "!bg-primary text-primary-content" : "!bg-base-200"}
              transform transition-all duration-300
              ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}
            `}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            {t.charAt(0).toUpperCase()}
                        </button>
                    ))}
                </div>

                {/* Main FAB button */}
                <button
                    className={`btn btn-circle p-1 btn-lg bg-primary text-white border-none shadow-lg transition-transform duration-300 ${open ? "rotate-45" : ""
                        }`}
                    onClick={() => setOpen(!open)}
                >
                    <Aperture className="w-8 h-8" />
                </button>
            </div>
        </div>
    );
};

export default LoginPage;