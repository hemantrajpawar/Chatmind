// ================= Message layout helpers =================

export const getMessageMargin = (messages, message, index, userId) => {
  const nextMessageSameSender =
    index < messages.length - 1 &&
    messages[index + 1]?.sender?._id === message.sender?._id;

  const isOwnMessage = message.sender?._id === userId;

  if (!isOwnMessage && nextMessageSameSender) return 32;
  if (!isOwnMessage) return 0;

  return "auto";
};

export const shouldShowAvatar = (messages, message, index, userId) => {
  const isLastMessage = index === messages.length - 1;
  const nextSenderDifferent =
    !isLastMessage &&
    messages[index + 1]?.sender?._id !== message.sender?._id;

  return (
    message.sender?._id !== userId &&
    (isLastMessage || nextSenderDifferent)
  );
};

export const isSameUserAsPrevious = (messages, message, index) => {
  if (index === 0) return false;
  return messages[index - 1]?.sender?._id === message.sender?._id;
};

// ================= Chat helpers =================

export const getChatPartnerName = (loggedUser, users) =>
  users.find((u) => u._id !== loggedUser._id)?.name;

export const getChatPartner = (loggedUser, users) =>
  users.find((u) => u._id !== loggedUser._id);

// ================= Date helpers =================

export const formatTime = (isoDate) => {
  if (!isoDate) return "";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(isoDate));
};

export const formatDateTimeIST = (isoDate) => {
  if (!isoDate) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(isoDate));
};