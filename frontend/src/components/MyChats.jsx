import { useEffect, useState } from "react";
import axios from "axios";
import { ChatState } from "../Context/ChatProvider";
import { getChatPartnerName } from "../config/ChatLogics";
import ChatLoading from "./ChatLoading";
import GroupChatModal from "./miscellaneous/GroupChatModal";
import avatarPlaceholder from "../assets/avatar-placeholder.png";
import "./MyChats.css";

const MyChats = ({ fetchAgain }) => {
  const [loggedUser, setLoggedUser] = useState(null);
  const { selectedChat, setSelectedChat, chats, setChats } = ChatState();

  const fetchChats = async () => {
    try {
      const { data } = await axios.get("/api/chat");
      setChats(data);
    } catch (error) {
      console.error("Failed to load chats", error);
    }
  };

  useEffect(() => {
    setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
    fetchChats();
  }, [fetchAgain]);

  return (
    <div className={`mychats ${selectedChat ? "mychats-hidden" : "mychats-visible"}`}>
      <div className="mychats-header">
        <h2 className="mychats-title">Connections</h2>
        <GroupChatModal>
          <button className="new-chat-btn">
            Create Hub
          </button>
        </GroupChatModal>
      </div>

      <div className="mychats-list">
        {chats ? (
          chats.map((chat) => (
            <div
              key={chat._id}
              className={`chat-item ${selectedChat?._id === chat._id ? "active" : ""}`}
              onClick={() => setSelectedChat(chat)}
            >
              <img
                src={!chat.isGroupChat ? (chat.users.find(u => u._id !== loggedUser?._id)?.pic || avatarPlaceholder) : avatarPlaceholder}
                className="chat-avatar"
                alt="Chat"
              />
              <div className="chat-info">
                <div className="chat-name">
                  {!chat.isGroupChat ? getChatPartnerName(loggedUser, chat.users) : chat.chatName}
                </div>
                {chat.latestMessage ? (
                  <div className="chat-preview">
                    <strong>{chat.latestMessage.sender.name}:</strong>{" "}
                    {chat.latestMessage.content.length > 50
                      ? chat.latestMessage.content.slice(0, 50) + "…"
                      : chat.latestMessage.content}
                  </div>
                ) : (
                  <div className="chat-preview">Whisper something...</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <ChatLoading />
        )}
      </div>
    </div>
  );
};

export default MyChats;