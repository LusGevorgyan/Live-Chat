import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { BotMessageSquare, Menu } from "lucide-react";

const Navbar = () => {
    const { logout, authUser } = useAuthStore();

    return (
        <header className="bg-base-100 border-b border-base-300 fixed w-full top-0 z-40 backdrop-blur-lg bg-base-100/80">
            <div className="container mx-auto px-4 h-16">
                <div className="flex items-center justify-between h-full">
                    <div className="flex items-center gap-8">
                        {authUser && <Menu className="w-8 h-8 text-primary cursor-pointer" />}
                        <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-all">
                            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <BotMessageSquare className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-lg font-bold">Chatico</h1>
                        </Link>
                    </div>

                    {authUser && <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar avatar-online">
                            <div className="w-10 rounded-full">
                                <img
                                    src={authUser.profilePic || "/avatar.png"}
                                    alt="Profile"
                                    className="size-32 rounded-full object-cover"
                                />
                            </div>
                        </div>
                        <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-1">
                            <li>
                                <Link to="/profile" className="justify-between">
                                    Profile
                                    <span className="badge">New</span>
                                </Link>
                            </li>
                            <li><Link to="/settings">Settings</Link></li>
                            <li onClick={logout}><a className="hidden sm:inline">Logout</a></li>
                        </ul>
                    </div>}
                </div>
            </div>
        </header>
    );
};

export default Navbar;