import "./ChatLoading.css";

const ChatLoading = () => {
  return (
    <div className="chat-loading">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="chat-skeleton"></div>
      ))}
    </div>
  );
};

export default ChatLoading;