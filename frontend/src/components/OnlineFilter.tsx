import { OnlineFilterProps } from "../types/sidebar";

const OnlineFilter = ({ showOnlineOnly, onlineCount, onToggle }: OnlineFilterProps) => {
    return (
        <div className="mt-3 hidden lg:flex items-center gap-2">
            <label className="cursor-pointer flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={showOnlineOnly}
                    onChange={(e) => onToggle(e.target.checked)}
                    className="checkbox checkbox-sm"
                />
                <span className="text-sm">Show online only</span>
            </label>
            <span className="text-xs text-zinc-500">({onlineCount} online)</span>
        </div>
    );
};

export default OnlineFilter;