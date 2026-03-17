import "./UserListItem.css";

const UserListItem = ({ user, handleFunction }) => {
  return (
    <div className="user-list-item" onClick={handleFunction}>
      <img
        className="uli-avatar"
        src={user.pic}
        alt={user.name}
      />

      <div className="uli-info">
        <span className="uli-name">{user.name}</span>
        <span className="uli-email">{user.email}</span>
      </div>
    </div>
  );
};

export default UserListItem;