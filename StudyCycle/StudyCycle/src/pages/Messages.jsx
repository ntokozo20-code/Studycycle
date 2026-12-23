import { useState, useEffect } from "react";
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  ArrowLeft,
  MessageCircle,
  BookOpen,
  Tag,
  Handshake,
  Check,
  X,
  RefreshCw,
  CalendarDays,
  Wallet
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

  const [offers, setOffers] = useState([]);
  const [offerPrice, setOfferPrice] = useState("");
  const [offerMessage, setOfferMessage] = useState("");
  const [counterPrice, setCounterPrice] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [offerLoading, setOfferLoading] = useState(false);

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

  // Load conversations and messages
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

      const listingIds = [
        ...new Set(
          chatData.map((chat) => chat.listing_id).filter(Boolean)
        )
      ];

      let listingMap = {};

      if (listingIds.length > 0) {
        const { data: listings, error: listingError } = await supabase
          .from("listings")
          .select(
            "id, title, seller_id, listing_type, price, status, rental_period, rental_deposit"
          )
          .in("id", listingIds);

        if (listingError) {
          console.error("Listing loading error:", listingError.message);
        }

        (listings || []).forEach((listing) => {
          listingMap[listing.id] = listing;
        });
      }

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
          listingId: chat.listing_id,
          name: studentMap[otherStudentId] || "Student",

          listingTitle: listing?.title || "Marketplace conversation",
          listingType: listing?.listing_type || "",
          listingPrice: listing?.price ?? null,
          listingStatus: listing?.status || "",
          rentalPeriod: listing?.rental_period || "",
          rentalDeposit: listing?.rental_deposit || 0,

          myRole: isSeller ? "Seller" : "Buyer",
          otherRole: isSeller ? "Buyer" : "Seller",

          time: lastMessage?.time || formatTime(chat.created_at),
          lastMessage: lastMessage?.text || "Start a conversation"
        };
      });

      setConversations(formattedConversations);
      setChatMessages(messageMap);

      setSelectedChat((previous) => {
        const requested = formattedConversations.find(
          (chat) => chat.id === initialConversationId
        );

        if (requested) return requested.id;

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

  // Load offers for selected conversation
  const loadOffers = async () => {
    if (!selectedChat) {
      setOffers([]);
      return;
    }

    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .eq("conversation_id", selectedChat)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Offers loading error:", error.message);
      return;
    }

    setOffers(data || []);
  };

  useEffect(() => {
    loadOffers();
  }, [selectedChat]);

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

  // Make an offer or counteroffer
  const makeOffer = async (offerId = null) => {
    const amount = Number(offerId ? counterPrice : offerPrice);

    if (!amount || amount <= 0 || offerLoading || !activeConversation) {
      alert("Please enter a valid offer amount.");
      return;
    }

    setOfferLoading(true);

    let result;

    if (offerId) {
      result = await supabase.rpc("respond_to_studycycle_offer", {
        p_offer_id: offerId,
        p_action: "counter",
        p_counter_price: amount,
        p_message: offerMessage.trim() || null
      });
    } else {
      const { data: sellerId, error: userError } = await supabase
        .from("listings")
        .select("seller_id")
        .eq("id", activeConversation.listingId)
        .single();

      if (userError) {
        alert(userError.message);
        setOfferLoading(false);
        return;
      }

      result = await supabase
        .from("offers")
        .insert({
          conversation_id: selectedChat,
          listing_id: activeConversation.listingId,
          buyer_id: user.id,
          seller_id: sellerId.seller_id,
          offered_by: user.id,
          offered_price: amount,
          message: offerMessage.trim() || null
        });
    }

    if (result.error) {
      alert(result.error.message);
      setOfferLoading(false);
      return;
    }

    setOfferPrice("");
    setCounterPrice("");
    setOfferMessage("");

    await loadOffers();

    setOfferLoading(false);
  };

  // Accept or reject an offer
  const respondToOffer = async (offerId, action) => {
    if (offerLoading) return;

    setOfferLoading(true);

    const { error } = await supabase.rpc(
      "respond_to_studycycle_offer",
      {
        p_offer_id: offerId,
        p_action: action,
        p_counter_price: null,
        p_message: null
      }
    );

    if (error) {
      alert(error.message);
    } else {
      await loadOffers();
    }

    setOfferLoading(false);
  };

  const formatOfferStatus = (status) => {
    const labels = {
      pending: "Awaiting response",
      accepted: "Accepted",
      rejected: "Rejected",
      countered: "Counteroffer made",
      withdrawn: "Withdrawn"
    };

    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-10 py-6">
      <div className="max-w-7xl mx-auto">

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

        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden grid md:grid-cols-3 h-[calc(100dvh-220px)] min-h-[420px] md:h-[650px]">

          {/* Conversations */}
          <div className={`border-r border-gray-100 flex flex-col ${
            selectedChat ? "hidden md:flex" : "flex"
          }`}>
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-3">
                <Search size={18} className="text-gray-400" />

                <input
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
                    className={`w-full text-left p-4 border-b border-gray-50 hover:bg-purple-50 ${
                      selectedChat === chat.id ? "bg-purple-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-semibold text-sm">
                        {getInitials(chat.name)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                          {chat.name}
                        </h3>

                        <span className="text-[10px] text-purple-700">
                          You: {chat.myRole}
                        </span>

                        <p className="text-xs text-gray-500 truncate mt-1">
                          {chat.lastMessage}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center p-8">
                  <MessageCircle size={35} className="mx-auto text-purple-300" />
                  <p className="font-semibold text-gray-800 mt-3">
                    No conversations yet
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Active conversation */}
          <div className={`md:col-span-2 flex flex-col ${
            selectedChat ? "flex" : "hidden md:flex"
          }`}>
            {activeConversation ? (
              <>
                {/* Header */}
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

                      <p className="text-xs text-purple-600 mt-1">
                        You are the {activeConversation.myRole.toLowerCase()}
                      </p>
                    </div>
                  </div>

                  <MoreVertical size={20} className="text-gray-400" />
                </div>

                {/* Listing information */}
                <div className="px-5 py-4 bg-purple-50 border-b border-purple-100">
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-xl p-3 text-purple-600">
                      <BookOpen size={22} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-semibold text-purple-600 uppercase">
                        {activeConversation.listingType === "rent"
                          ? "Rental Discussion"
                          : "Sale Discussion"}
                      </p>

                      <h4 className="text-sm font-semibold text-gray-900 truncate mt-1">
                        {activeConversation.listingTitle}
                      </h4>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {activeConversation.listingType === "rent"
                            ? "For Rent"
                            : "For Sale"}
                        </span>

                        <span className="text-xs font-semibold text-purple-700">
                          R{Number(activeConversation.listingPrice || 0).toFixed(2)}
                          {activeConversation.listingType === "rent" &&
                            ` / ${activeConversation.rentalPeriod || "rental period"}`}
                        </span>
                      </div>

                      {activeConversation.listingType === "rent" && (
                        <div className="mt-3 rounded-xl bg-white p-3 space-y-2">
                          <p className="flex items-center gap-2 text-xs text-gray-600">
                            <CalendarDays size={14} className="text-purple-600" />
                            Rental period: {activeConversation.rentalPeriod || "To be arranged"}
                          </p>

                          <p className="flex items-center gap-2 text-xs text-gray-600">
                            <Wallet size={14} className="text-purple-600" />
                            Refundable deposit: R
                            {Number(activeConversation.rentalDeposit || 0).toFixed(2)}
                          </p>

                          <p className="text-xs text-purple-700">
                            Discuss rental dates, collection and return arrangements in this chat.
                          </p>
                        </div>
                      )}
                    </div>

                    <Tag size={20} className="text-purple-400" />
                  </div>
                </div>

                {/* Messages and offers */}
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
                      <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "me"
                          ? "bg-purple-600 text-white rounded-br-sm"
                          : "bg-white text-gray-700 border border-gray-100 rounded-bl-sm"
                      }`}>
                        <p className="text-sm break-words">
                          {message.text}
                        </p>

                        <p className="text-[10px] mt-2 opacity-70">
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Offer history */}
                  {offers.map((offer) => {
                    const isMyOffer = offer.offered_by === user.id;

                    return (
                      <div key={offer.id} className="flex justify-center">
                        <div className="w-full max-w-sm bg-white border border-purple-100 rounded-2xl p-4 shadow-sm">

                          <div className="flex items-center gap-2 text-purple-600">
                            <Handshake size={18} />
                            <span className="text-xs font-semibold uppercase">
                              {isMyOffer ? "Your offer" : "Received offer"}
                            </span>
                          </div>

                          <h3 className="text-2xl font-bold text-gray-900 mt-2">
                            R{Number(offer.offered_price).toFixed(2)}
                          </h3>

                          {offer.message && (
                            <p className="text-sm text-gray-500 mt-2">
                              {offer.message}
                            </p>
                          )}

                          <div className="mt-3">
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              offer.status === "accepted"
                                ? "bg-green-100 text-green-700"
                                : offer.status === "rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}>
                              {formatOfferStatus(offer.status)}
                            </span>
                          </div>

                          {offer.status === "pending" && !isMyOffer && (
                            <div className="mt-4 space-y-3">

                              <div className="flex gap-2">
                                <button
                                  onClick={() => respondToOffer(offer.id, "accept")}
                                  disabled={offerLoading}
                                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white rounded-xl py-2 text-sm hover:bg-green-700 disabled:opacity-50"
                                >
                                  <Check size={16} />
                                  Accept
                                </button>

                                <button
                                  onClick={() => respondToOffer(offer.id, "reject")}
                                  disabled={offerLoading}
                                  className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 rounded-xl py-2 text-sm hover:bg-red-100 disabled:opacity-50"
                                >
                                  <X size={16} />
                                  Reject
                                </button>
                              </div>

                              <div>
                                <label className="text-xs font-semibold text-gray-600">
                                  Counteroffer amount (R)
                                </label>

                                <input
                                  type="number"
                                  min="1"
                                  step="0.01"
                                  value={counterPrice}
                                  onChange={(e) => setCounterPrice(e.target.value)}
                                  placeholder="Enter another price"
                                  className="w-full border border-gray-200 rounded-xl px-3 py-2 mt-1 text-sm outline-none focus:ring-2 focus:ring-purple-100"
                                />

                                <button
                                  onClick={() => makeOffer(offer.id)}
                                  disabled={offerLoading || !counterPrice}
                                  className="w-full mt-2 flex items-center justify-center gap-2 bg-purple-600 text-white rounded-xl py-2 text-sm hover:bg-purple-700 disabled:opacity-50"
                                >
                                  <RefreshCw size={15} />
                                  Send Counteroffer
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                </div>

                {/* Make offer */}
                {activeConversation.myRole === "Buyer" &&
                  activeConversation.listingStatus === "active" &&
                  !offers.some((offer) => offer.status === "pending") && (
                    <div className="p-4 border-t border-gray-100 bg-white">
                      <div className="flex items-center gap-2 mb-3">
                        <Handshake size={18} className="text-purple-600" />
                        <h3 className="text-sm font-semibold text-gray-800">
                          {activeConversation.listingType === "rent"
                            ? "Make a rental offer"
                            : "Make an offer"}
                        </h3>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="number"
                          min="1"
                          step="0.01"
                          value={offerPrice}
                          onChange={(e) => setOfferPrice(e.target.value)}
                          placeholder="Offer amount (R)"
                          className="flex-1 min-w-0 border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-100"
                        />

                        <button
                          onClick={() => makeOffer()}
                          disabled={offerLoading || !offerPrice}
                          className="bg-purple-600 text-white px-4 rounded-xl text-sm font-semibold hover:bg-purple-700 disabled:opacity-50"
                        >
                          Send Offer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={offerMessage}
                        onChange={(e) => setOfferMessage(e.target.value)}
                        placeholder={
                          activeConversation.listingType === "rent"
                            ? "Add a rental message (optional)"
                            : "Add a message (optional)"
                        }
                        className="w-full mt-2 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-100"
                      />
                    </div>
                  )}

                {/* Normal message input */}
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
                    placeholder={
                      activeConversation.listingType === "rent"
                        ? "Discuss rental dates, collection or returns..."
                        : "Write a message..."
                    }
                    className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-100"
                  />

                  <button
                    type="submit"
                    disabled={sending || !newMessage.trim()}
                    className="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 disabled:opacity-50"
                  >
                    <Send size={19} />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <MessageCircle size={45} className="mx-auto text-purple-300" />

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
