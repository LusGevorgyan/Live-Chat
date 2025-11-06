import { useState, FormEvent, ChangeEvent } from "react";
import { useChatStore } from "../store/useChatStore";
import { SendHorizontal } from "lucide-react";

const MessageInput = () => {
    const [message, setMessage] = useState("");
    const { sendMessage, isSendingMessage } = useChatStore();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!message.trim()) return;

        await sendMessage(message);
        setMessage("");
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 border-t">
            <div className="flex items-center gap-2">
                <input
                    type="text"
                    className="flex-1 input input-bordered"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
                />
                <button
                    type="submit"
                    className="btn btn-primary btn-circle"
                    disabled={isSendingMessage}
                >
                    <SendHorizontal size={20} />
                </button>
            </div>
        </form>
    );
};

export default MessageInput;