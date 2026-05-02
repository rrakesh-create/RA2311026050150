"use client";

export default function NotificationCard({ item, isRead, onClick }) {
  const getTypeColor = (type) => {
    switch (type) {
      case "Placement":
        return { bg: "#fff3cd", border: "#ffc107", text: "#856404" };
      case "Result":
        return { bg: "#d4edda", border: "#28a745", text: "#155724" };
      case "Event":
        return { bg: "#cfe2ff", border: "#0d6efd", text: "#084298" };
      default:
        return { bg: "#f8f9fa", border: "#dee2e6", text: "#6c757d" };
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Placement":
        return "💼";
      case "Result":
        return "📊";
      case "Event":
        return "🎉";
      default:
        return "📌";
    }
  };

  const colors = getTypeColor(item.Type);
  const icon = getTypeIcon(item.Type);

  return (
    <div
      onClick={() => onClick(item.ID)}
      style={{
        background: "white",
        border: `2px solid ${colors.border}`,
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "16px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        opacity: isRead ? 0.7 : 1,
        transform: "translateY(0)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        ...(isRead && {
          background: "#f8f9fa",
        }),
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
      }}
    >
      <div style={{ display: "flex", alignItems: "start", gap: "16px" }}>
        <div style={{ fontSize: "32px" }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <h3 style={{ margin: "0", fontSize: "16px", fontWeight: "600", color: "#333" }}>
              {item.Type}
            </h3>
            <span
              style={{
                background: colors.bg,
                color: colors.text,
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                border: `1px solid ${colors.border}`,
              }}
            >
              {isRead ? "✓ Read" : "Unread"}
            </span>
          </div>
          <p style={{ margin: "8px 0", fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
            {item.Message}
          </p>
          <small style={{ color: "#999", fontSize: "12px" }}>
            📅 {new Date(item.Timestamp).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </small>
        </div>
      </div>
    </div>
  );
}