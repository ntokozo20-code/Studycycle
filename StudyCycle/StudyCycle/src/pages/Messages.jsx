import { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  ArrowLeft
} from "lucide-react";

import MessageCard from "../components/MessageCard";

function Messages() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: 1,
      name: "Thabo Mokoena",
      image: "https://i.pravatar.cc/150?img=12",
      online: true,
      time: "10:30 AM",
      lastMessage: "Is the textbook still available?",
      unread: 2
    },
    {
      id: 2,
      name: "Lerato Khumalo",
      image: "https://i.pravatar.cc/150?img=47",
      online: false,
      time: "Yesterday",
      lastMessage: "Thank you, I'll collect it tomorrow.",
      unread: 0
    },
    {
      id: 3,
      name: "Sipho Nkosi",
      image: "https://i.pravatar.cc/150?img=13",
      online: true,
      time: "Monday",
      lastMessage: "Would you accept R150?",
      unread: 1
    }
  ];

  const [chatMessages, setChatMessages] = useState({
    1: [
      {
        id: 1,
        text: "Hi! I saw your programming textbook listing.",
        sender: "other",
        time: "10:15 AM"
      },
      {
        id: 2,
        text: "Hey! Yes, it's still available.",
        sender: "me",
        time: "10:20 AM"
      },
      {
        id: 3,
        text: "Is the textbook still available?",
        sender: "other",
        time: "10:30 AM"
      }
    ],
    2: [
      {
        id: 1,
        text: "Thank you, I'll collect it tomorrow.",
        sender: "other",
        time: "Yesterday"
      }
    ],
    3: [
      {
        id: 1,
        text: "Would you accept R150?",
        sender: "other",
        time: "Monday"
      }
    ]
  });

  const activeConversation = conversations.find(
    (chat) => chat.id === selectedChat
  );

  const messages = chatMessages[selectedChat] || [];

  const filteredConversations = conversations.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendMessage = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setChatMessages({
      ...chatMessages,
      [selectedChat]: [...messages, message]
    });

    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-10 py-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-6">
          <p className="text-purple-600 text-sm font-semibold">
            STUDYCYCLE COMMUNITY
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Messages
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Stay connected with other students.
          </p>
        </div>

        {/* Chat Layout */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden grid md:grid-cols-3 h-[650px]">

          {/* Conversations List */}
          <div className={`border-r border-gray-100 flex flex-col ${
            selectedChat ? "hidden md:flex" : "flex"
          }`}>

            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-3">
                <Search size={18} className="text-gray-400" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search conversations..."
                  className="bg-transparent outline-none text-sm w-full"
                />
              </div>
            </div>

            <div className="overflow-y-auto">
              {filteredConversations.map((chat) => (
                <div
                  key={chat.id}
                  className={`${
                    selectedChat === chat.id ? "bg-purple-50" : ""
                  }`}
                >
                  <MessageCard
                    message={chat}
                    onClick={() => setSelectedChat(chat.id)}
                  />
                </div>
              ))}
            </div>

          </div>

          {/* Active Chat */}
          <div className={`md:col-span-2 flex flex-col ${
            selectedChat ? "flex" : "hidden md:flex"
          }`}>

            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedChat(null)}
                      className="md:hidden text-gray-500"
                    >
                      <ArrowLeft size={20} />
                    </button>

                    <img
                      src={activeConversation.image}
                      alt={activeConversation.name}
                      className="w-11 h-11 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {activeConversation.name}
                      </h3>

                      <p className="text-xs text-green-500">
                        {activeConversation.online ? "Online" : "Offline"}
                      </p>
                    </div>
                  </div>

                  <button className="text-gray-400 hover:text-purple-600">
                    <MoreVertical size={20} />
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">

                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "me"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.sender === "me"
                            ? "bg-purple-600 text-white rounded-br-sm"
                            : "bg-white text-gray-700 border border-gray-100 rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>

                        <p className={`text-[10px] mt-2 ${
                          message.sender === "me"
                            ? "text-purple-200"
                            : "text-gray-400"
                        }`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>

                {/* Message Input */}
                <form
                  onSubmit={sendMessage}
                  className="p-4 border-t border-gray-100 flex items-center gap-3"
                >
                  <button
                    type="button"
                    className="text-gray-400 hover:text-purple-600"
                  >
                    <Paperclip size={21} />
                  </button>

                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Write a message..."
                    className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-100"
                  />

                  <button
                    type="submit"
                    className="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 transition"
                  >
                    <Send size={19} />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">
                    Select a conversation
                  </h2>

                  <p className="text-gray-500 text-sm mt-2">
                    Choose a student to start chatting.
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Messages;
