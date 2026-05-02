"use client";

export default function PaginationBar({ page, setPage }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginTop: "40px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        style={{
          padding: "12px 24px",
          backgroundColor: page === 1 ? "#ccc" : "#667eea",
          color: "white",
          border: "none",
          borderRadius: "25px",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: "600",
          fontSize: "14px",
          transition: "all 0.3s ease",
          boxShadow: page === 1 ? "none" : "0 4px 12px rgba(102, 126, 234, 0.3)",
          opacity: page === 1 ? 0.6 : 1,
        }}
        onMouseEnter={(e) => {
          if (page !== 1) {
            e.currentTarget.style.backgroundColor = "#5568d3";
            e.currentTarget.style.transform = "translateY(-2px)";
          }
        }}
        onMouseLeave={(e) => {
          if (page !== 1) {
            e.currentTarget.style.backgroundColor = "#667eea";
            e.currentTarget.style.transform = "translateY(0)";
          }
        }}
      >
        ← Previous
      </button>

      <div
        style={{
          background: "white",
          padding: "8px 16px",
          borderRadius: "25px",
          fontWeight: "600",
          color: "#667eea",
          minWidth: "60px",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        Page {page}
      </div>

      <button
        onClick={() => setPage(page + 1)}
        style={{
          padding: "12px 24px",
          backgroundColor: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "25px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "14px",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5568d3";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#667eea";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Next →
      </button>
    </div>
  );
}