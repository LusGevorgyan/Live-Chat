const MessageSkeleton = () => {
    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex justify-start">
                    <div className="flex flex-col space-y-1">
                        <div className="animate-pulse bg-base-200 rounded-lg p-3 max-w-[300px] h-12" />
                        <div className="animate-pulse bg-base-200 w-12 h-3 rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MessageSkeleton;