import { useState, useEffect } from "react";
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  ArrowLeft,
  MessageCircle,
  BookOpen,
  Tag
} from "lucide-react";

import supabase from "../supabase";

function formatTime(date) {
  if (!date) return "";

  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getInitials(name) {
  return (name || "Student")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Messages({ currentUser, initialConversationId }) {
  const [user, setUser] = useState(currentUser || null);

  const [conversations, setConversations] = useState([]);
  const [chatMessages, setChatMessages] = useState({});
  const [selectedChat, setSelectedChat] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // Get logged-in student
  useEffect(() => {
    const getUser = async () => {
      if (currentUser) {
        setUser(currentUser);
        return;
      }

      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error("User loading error:", error.message);
        setLoading(false);
        return;
      }

      setUser(data.user);
    };

    getUser();
  }, [currentUser]);

  // Load conversations, students, listings and messages
  useEffect(() => {
    if (!user?.id) return;

    const loadConversations = async () => {
      setLoading(true);

      const { data: chatData, error: chatError } = await supabase
        .from("conversations")
        .select("*")
        .or(
          `participant_one.eq.${user.id},participant_two.eq.${user.id}`
        )
        .order("created_at", { ascending: false });

      if (chatError) {
        console.error("Conversations error:", chatError.message);
        setLoading(false);
        return;
      }

      if (!chatData || chatData.length === 0) {
        setConversations([]);
        setChatMessages({});
        setSelectedChat(null);
        setLoading(false);
        return;
      }

      // Get other students
      const studentIds = [
        ...new Set(
          chatData.map((chat) =>
            chat.participant_one === user.id
              ? chat.participant_two
              : chat.participant_one
          )
        )
      ];

      const { data: students, error: studentError } = await supabase
        .from("student_public_profiles")
        .select("id, full_name")
        .in("id", studentIds);

      if (studentError) {
        console.error("Student profiles error:", studentError.message);
      }

      const studentMap = {};

      (students || []).forEach((student) => {
        studentMap[student.id] = student.full_name || "Student";
      });

      // Get listing information for each conversation
      const listingIds = [
        ...new Set(
          chatData
            .map((chat) => chat.listing_id)
            .filter(Boolean)
        )
      ];

      let listingMap = {};

      if (listingIds.length > 0) {
        const { data: listings, error: listingError } = await supabase
          .from("listings")
          .select("id, title, seller_id, listing_type, price, status")
          .in("id", listingIds);

        if (listingError) {
          console.error("Listing loading error:", listingError.message);
        }

        (listings || []).forEach((listing) => {
          listingMap[listing.id] = listing;
        });
      }

      // Load messages
      const conversationIds = chatData.map((chat) => chat.id);

      const { data: allMessages, error: messageError } = await supabase
        .from("messages")
        .select("*")
        .in("conversation_id", conversationIds)
        .order("created_at", { ascending: true });

      if (messageError) {
        console.error("Messages loading error:", messageError.message);
      }

      const messageMap = {};

      (allMessages || []).forEach((message) => {
        if (!messageMap[message.conversation_id]) {
          messageMap[message.conversation_id] = [];
        }

        messageMap[message.conversation_id].push({
          id: message.id,
          text: message.content,
          sender: message.sender_id === user.id ? "me" : "other",
          time: formatTime(message.created_at)
        });
      });

      // Format conversations
      const formattedConversations = chatData.map((chat) => {
        const otherStudentId =
          chat.participant_one === user.id
            ? chat.participant_two
            : chat.participant_one;

        const listing = listingMap[chat.listing_id];

        const messages = messageMap[chat.id] || [];
        const lastMessage = messages[messages.length - 1];

        const isSeller = listing
          ? listing.seller_id === user.id
          : false;

        return {
          id: chat.id,
          name: studentMap[otherStudentId] || "Student",
          image: null,
          online: false,

          listingTitle: listing?.title || "Marketplace conversation",
          listingType: listing?.listing_type || "",
          listingPrice: listing?.price ?? null,
          listingStatus: listing?.status || "",

          myRole: isSeller ? "Seller" : "Buyer",
          otherRole: isSeller ? "Buyer" : "Seller",

          time: lastMessage?.time || formatTime(chat.created_at),
          lastMessage: lastMessage?.text || "Start a conversation",
          unread: 0
        };
      });

      setConversations(formattedConversations);
      setChatMessages(messageMap);

      setSelectedChat((previous) => {
        const requestedConversation = formattedConversations.find(
          (chat) => chat.id === initialConversationId
        );

        if (requestedConversation) {
          return requestedConversation.id;
        }

        if (
          previous &&
          formattedConversations.some((chat) => chat.id === previous)
        ) {
          return previous;
        }

        return formattedConversations[0]?.id || null;
      });

      setLoading(false);
    };

    loadConversations();
  }, [user?.id, initialConversationId]);

  const activeConversation = conversations.find(
    (chat) => chat.id === selectedChat
  );

  const messages = chatMessages[selectedChat] || [];

  const filteredConversations = conversations.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !selectedChat || !user?.id || sending) {
      return;
    }

    setSending(true);

    const messageText = newMessage.trim();

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: selectedChat,
        sender_id: user.id,
        content: messageText
      })
      .select()
      .single();

    if (error) {
      console.error("Message sending error:", error.message);
      alert(error.message);
      setSending(false);
      return;
    }

    const message = {
      id: data.id,
      text: data.content,
      sender: "me",
      time: formatTime(data.created_at)
    };

    setChatMessages((previous) => ({
      ...previous,
      [selectedChat]: [
        ...(previous[selectedChat] || []),
        message
      ]
    }));

    setConversations((previous) =>
      previous.map((chat) =>
        chat.id === selectedChat
          ? {
              ...chat,
              lastMessage: message.text,
              time: message.time
            }
          : chat
      )
    );

    setNewMessage("");
    setSending(false);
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
            Connect with buyers and sellers across StudyCycle.
          </p>
        </div>

        {/* Chat Layout */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden grid md:grid-cols-3 h-[650px]">

          {/* Conversations List */}
          <div
            className={`border-r border-gray-100 flex flex-col ${
              selectedChat ? "hidden md:flex" : "flex"
            }`}
          >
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

              {loading ? (
                <p className="text-center text-gray-400 text-sm p-6">
                  Loading conversations...
                </p>
              ) : filteredConversations.length > 0 ? (
                filteredConversations.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`w-full text-left p-4 border-b border-gray-50 hover:bg-purple-50 transition ${
                      selectedChat === chat.id ? "bg-purple-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-semibold text-sm shrink-0">
                        {getInitials(chat.name)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-semibold text-gray-900 text-sm truncate">
                            {chat.name}
                          </h3>

                          <span className="text-[10px] text-gray-400 shrink-0">
                            {chat.time}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            chat.myRole === "Seller"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            You: {chat.myRole}
                          </span>

                          <span className="text-xs text-gray-400 truncate">
                            {chat.listingTitle}
                          </span>
                        </div>

                        <p className="text-xs text-gray-500 truncate mt-1">
                          {chat.lastMessage}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center p-8">
                  <MessageCircle
                    size={35}
                    className="mx-auto text-purple-300"
                  />

                  <p className="font-semibold text-gray-800 mt-3">
                    No conversations yet
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    Contact a seller to start chatting.
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Active Chat */}
          <div
            className={`md:col-span-2 flex flex-col ${
              selectedChat ? "flex" : "hidden md:flex"
            }`}
          >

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

                    <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-semibold text-sm">
                      {getInitials(activeConversation.name)}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {activeConversation.name}
                      </h3>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {activeConversation.otherRole}
                        </span>

                        <span className="text-gray-300">•</span>

                        <span className="text-xs text-purple-600 font-semibold">
                          You are the {activeConversation.myRole.toLowerCase()}
                        </span>
                      </div>
                    </div>

                  </div>

                  <button
                    type="button"
                    className="text-gray-400 hover:text-purple-600"
                  >
                    <MoreVertical size={20} />
                  </button>
                </div>

                {/* Listing Information */}
                <div className="px-5 py-4 bg-purple-50 border-b border-purple-100">
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-xl p-3 text-purple-600">
                      <BookOpen size={22} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-semibold text-purple-600 uppercase">
                        Discussing this listing
                      </p>

                      <h4 className="text-sm font-semibold text-gray-900 truncate mt-1">
                        {activeConversation.listingTitle}
                      </h4>

                      <div className="flex items-center gap-2 mt-1">
                        {activeConversation.listingType && (
                          <span className="text-xs text-gray-500">
                            {activeConversation.listingType === "rent"
                              ? "For Rent"
                              : activeConversation.listingType === "sale"
                              ? "For Sale"
                              : activeConversation.listingType}
                          </span>
                        )}

                        {activeConversation.listingPrice !== null && (
                          <span className="text-xs font-semibold text-purple-700">
                            R{Number(activeConversation.listingPrice).toFixed(2)}
                          </span>
                        )}

                        {activeConversation.listingStatus && (
                          <span className="text-xs text-gray-400">
                            • {activeConversation.listingStatus}
                          </span>
                        )}
                      </div>
                    </div>

                    <Tag size={20} className="text-purple-400 shrink-0" />
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">

                  {messages.length > 0 ? (
                    messages.map((message) => (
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
                          <p className="text-sm break-words">
                            {message.text}
                          </p>

                          <p
                            className={`text-[10px] mt-2 ${
                              message.sender === "me"
                                ? "text-purple-200"
                                : "text-gray-400"
                            }`}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex items-center justify-center text-center">
                      <p className="text-sm text-gray-400">
                        No messages yet. Say hello!
                      </p>
                    </div>
                  )}

                </div>

                {/* Message Input */}
                <form
                  onSubmit={sendMessage}
                  className="p-4 border-t border-gray-100 flex items-center gap-3"
                >
                  <button
                    type="button"
                    className="text-gray-400 hover:text-purple-600"
                    title="Attachments are not available yet"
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
                    disabled={sending || !newMessage.trim()}
                    className="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 transition disabled:opacity-50"
                  >
                    <Send size={19} />
                  </button>
                </form>

              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <MessageCircle
                    size={45}
                    className="mx-auto text-purple-300"
                  />

                  <h2 className="font-bold text-gray-900 text-lg mt-4">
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
