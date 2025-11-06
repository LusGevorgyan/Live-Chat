const SidebarSkeleton = () => {
    return (
        <div className="h-full w-20 lg:w-72 border-r border-base-300">
            <div className="border-b border-base-300 w-full p-5">
                <div className="animate-pulse h-6 bg-base-200 w-24 rounded" />
                <div className="mt-3 hidden lg:block">
                    <div className="animate-pulse h-5 bg-base-200 w-32 rounded" />
                </div>
            </div>

            <div className="p-3 space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="animate-pulse w-12 h-12 rounded-full bg-base-200" />
                        <div className="hidden lg:block flex-1">
                            <div className="animate-pulse h-4 bg-base-200 w-32 rounded mb-2" />
                            <div className="animate-pulse h-3 bg-base-200 w-24 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SidebarSkeleton;