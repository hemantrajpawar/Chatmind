import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="loader-content">
        <div className="loader-icon">💬</div>
        <div className="loader-text">Loading...</div>
      </div>

      <div className="loader-spinner"></div>
    </div>
  );
};

export default Loader;