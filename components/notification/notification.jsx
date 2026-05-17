import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Notification = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={true}
        newestOnTop={true}
        closeOnClick={true}
        rtl={false}
        theme="dark"
        transition={Slide}
        toastStyle={{
          background: "rgba(42, 42, 43, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "16px",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
        }}
        bodyStyle={{
          fontFamily: '"Hanken Grotesk", sans-serif',
          color: "#e5e2e3",
        }}
      />
    </>
  );
};

export default Notification;