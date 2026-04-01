import { toast } from "sonner";

export default function ToastTest() {
  const handleClick = () => {
    toast.success("This is a test toast!");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Sonner Toast Test</h2>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          background: "#4ade80",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
          color: "#fff",
          fontWeight: "bold"
        }}
      >
        Show Toast
      </button>
    </div>
  );
}