"use client";

import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import PaginationBar from "../components/PaginationBar";

export default function Home() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("All");
  const [page, setPage] = useState(1);
  const [readIds, setReadIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [page, type]);

  const loadData = async () => {
    setLoading(true);
    const res = await fetchNotifications(page, 10, type);
    setData(res);
    setLoading(false);
  };

  const markAsRead = (id) => {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id]);
    }
  };

  const priorityOrder = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const sorted = [...data].sort((a, b) => {
    if (priorityOrder[b.Type] !== priorityOrder[a.Type]) {
      return priorityOrder[b.Type] - priorityOrder[a.Type];
    }
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });

  const topNotifications = sorted.slice(0, 5);
  const unreadCount = data.length - readIds.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📚 Campus Notifications</h1>
          <p style={styles.subtitle}>Stay updated with latest announcements</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>{data.length}</div>
            <div style={styles.statLabel}>Total</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>{unreadCount}</div>
            <div style={styles.statLabel}>Unread</div>
          </div>
        </div>
      </div>

      <FilterBar setType={setType} />

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>⭐ Top Priority Notifications</h2>
        <div style={styles.notificationsGrid}>
          {loading ? (
            <p style={styles.loadingText}>Loading...</p>
          ) : topNotifications.length === 0 ? (
            <p style={styles.emptyText}>No priority notifications at the moment.</p>
          ) : (
            topNotifications.map((item) => (
              <NotificationCard
                key={item.ID}
                item={item}
                isRead={readIds.includes(item.ID)}
                onClick={markAsRead}
              />
            ))
          )}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📋 All Notifications</h2>
        <div style={styles.notificationsGrid}>
          {loading ? (
            <p style={styles.loadingText}>Loading...</p>
          ) : data.length === 0 ? (
            <p style={styles.emptyText}>No notifications to display.</p>
          ) : (
            data.map((item) => (
              <NotificationCard
                key={item.ID}
                item={item}
                isRead={readIds.includes(item.ID)}
                onClick={markAsRead}
              />
            ))
          )}
        </div>
      </div>

      <PaginationBar page={page} setPage={setPage} />
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    background: "white",
    borderRadius: "16px",
    padding: "40px",
    marginBottom: "40px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#333",
    margin: "0 0 8px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    margin: "0",
  },
  stats: {
    display: "flex",
    gap: "20px",
  },
  statBox: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "12px",
    padding: "20px",
    color: "white",
    textAlign: "center",
    minWidth: "100px",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: "12px",
    opacity: "0.9",
    marginTop: "5px",
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "600",
    color: "white",
    marginBottom: "20px",
    paddingLeft: "10px",
    borderLeft: "4px solid white",
  },
  notificationsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "20px",
  },
  loadingText: {
    color: "white",
    textAlign: "center",
    fontSize: "16px",
    gridColumn: "1 / -1",
  },
  emptyText: {
    color: "white",
    textAlign: "center",
    fontSize: "16px",
    gridColumn: "1 / -1",
    opacity: "0.8",
  },
};