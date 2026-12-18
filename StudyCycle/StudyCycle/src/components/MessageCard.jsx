import { CheckCheck } from "lucide-react";

function MessageCard({ message, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 bg-white border-b border-gray-100 hover:bg-purple-50 transition text-left"
    >
      {/* Profile Picture */}
      <div className="relative shrink-0">
        <img
          src={message.image}
          alt={message.name}
          className="w-12 h-12 rounded-full object-cover"
        />

        {message.online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        )}
      </div>

      {/* Message Information */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center gap-2">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {message.name}
          </h3>

          <span className="text-xs text-gray-400 shrink-0">
            {message.time}
          </span>
        </div>

        <div className="flex justify-between items-center gap-2 mt-1">
          <p className="text-sm text-gray-500 truncate">
            {message.lastMessage}
          </p>

          {message.unread > 0 ? (
            <span className="bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0">
              {message.unread}
            </span>
          ) : (
            <CheckCheck size={16} className="text-purple-400 shrink-0" />
          )}
        </div>
      </div>
    </button>
  );
}

export default MessageCard;
