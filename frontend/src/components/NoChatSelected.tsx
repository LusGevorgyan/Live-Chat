const NoChatSelected = () => {
    return (
        <div className="flex-1 flex items-center justify-center">
            <div className="px-4 text-center sm:text-lg md:text-xl text-gray-500 font-semibold flex flex-col items-center gap-2">
                <p>Welcome to Chat App 👋</p>
                <p>Select a chat to start messaging</p>
            </div>
        </div>
    );
};

export default NoChatSelected;