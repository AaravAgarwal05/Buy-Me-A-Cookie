import { toast, Slide } from "react-toastify";

const showToast = (message, type) => {
  const customStyles = {
    background: "rgba(42, 42, 43, 0.95)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "16px",
    padding: "16px 20px",
    boxShadow: type === "success" 
      ? "0 0 30px rgba(0, 218, 248, 0.3)" 
      : "0 0 30px rgba(255, 107, 107, 0.3)",
    fontFamily: '"Hanken Grotesk", sans-serif',
  };

  const iconSize = "24px";
  
  if (type === "success") {
    toast.success(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
      style: customStyles,
      icon: () => (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          width: iconSize, 
          height: iconSize,
          background: 'linear-gradient(135deg, #00daf8 0%, #00e5ff 100%)',
          borderRadius: '50%',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0e0e0f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      ),
    });
  } else {
    toast.error(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
      style: customStyles,
      icon: () => (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          width: iconSize, 
          height: iconSize,
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8585 100%)',
          borderRadius: '50%',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0e0e0f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
      ),
    });
  }
};

export default showToast;