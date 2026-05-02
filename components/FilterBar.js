"use client";

export default function FilterBar({ setType }) {
  const types = ["All", "Event", "Result", "Placement"];
  const typeColors = {
    All: { bg: "#667eea", hover: "#5568d3" },
    Event: { bg: "#0d6efd", hover: "#0b5ed7" },
    Result: { bg: "#28a745", hover: "#218838" },
    Placement: { bg: "#ffc107", hover: "#e0a800", text: "#333" },
  };

  const getIcon = (type) => {
    switch (type) {
      case "Event":
        return "🎉";
      case "Result":
        return "📊";
      case "Placement":
        return "💼";
      default:
        return "📌";
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginBottom: "30px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {types.map((t) => (
        <button
          key={t}
          onClick={() => setType(t)}
          style={{
            padding: "12px 24px",
            backgroundColor: typeColors[t].bg,
            color: typeColors[t].text || "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = typeColors[t].hover;
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = typeColors[t].bg;
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)";
          }}
        >
          <span>{getIcon(t)}</span>
          {t}
        </button>
      ))}
    </div>
  );
}