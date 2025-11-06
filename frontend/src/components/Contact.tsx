import { ContactProps } from "../types/sidebar";

const Contact = ({ user, isOnline, isSelected, onClick }: ContactProps) => {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 p-3 hover:bg-base-200 transition-colors${isSelected ? "bg-base-200" : ""}`}
        >
            <div className="relative">
                <img
                    src={user.profilePic || `/default-avatar.png`}
                    alt={user.fullName}
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`w-3 h-3 rounded-full border-2 border-white absolute bottom-0 right-0 ${isOnline ? "bg-green-500" : "bg-gray-500"}`}/>
            </div>

            <div className="hidden lg:block text-left">
                <h3 className="font-medium truncate">{user.fullName}</h3>
                <p className="text-sm text-base-content/60">
                    {isOnline ? "Online" : "Offline"}
                </p>
            </div>
        </button>
    );
};

export default Contact;