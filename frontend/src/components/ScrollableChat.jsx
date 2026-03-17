import ScrollableFeed from "react-scrollable-feed";
import {
  getMessageMargin,
  shouldShowAvatar,
  isSameUserAsPrevious,
  formatTime,
} from "../config/ChatLogics";
import { ChatState } from "../Context/ChatProvider";
import "./ScrollableChat.css";

const ScrollableChat = ({ messages }) => {
  const { user } = ChatState();

  return (
    <ScrollableFeed className="scrollable-chat">
      {messages &&
        messages.map((m, i) => {
          const isOwnMessage = m.sender._id === user._id;

          return (
            <div 
              className={`message-row ${isOwnMessage ? "own" : "other"}`} 
              key={m._id}
              style={{
                marginTop: isSameUserAsPrevious(messages, m, i) ? 2 : 10,
              }}
            >
              {shouldShowAvatar(messages, m, i, user._id) && (
                <img
                  className="message-avatar"
                  src={m.sender.pic}
                  alt={m.sender.name}
                  title={m.sender.name}
                />
              )}

              <div
                className={`message-bubble ${isOwnMessage ? "own" : "other"}`}
                style={{
                  marginLeft: getMessageMargin(messages, m, i, user._id),
                }}
              >
                {m.content}
                <span className="message-time">
                  {formatTime(m.createdAt)}
                </span>
              </div>
            </div>
          );
        })}
    </ScrollableFeed>
  );
};

export default ScrollableChat;