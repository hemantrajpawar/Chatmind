import "./UserBadgeItem.css"

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  return (
    <div className="user-badge" onClick={handleFunction}>
      <span>{user.name}</span>
      {admin === user._id && <span className="admin-tag">Admin</span>}
      <svg className="close-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </div>
  );
};

export default UserBadgeItem;