import axios from "axios";
import Log from "./log.js";

// Call local Next.js API route (which proxies to backend)
const API_URL = "/api/notifications";

export const fetchNotifications = async (page, limit, type) => {
  try {
    const params = { page, limit };
    if (type !== "All") params.notification_type = type;

    console.log("🔄 [Client] Calling local API proxy:", API_URL);

    const res = await axios.get(API_URL, {
      params,
      timeout: 30000,
    });

    console.log("✅ [Client] API Response:", res.data);
    Log("info", "Fetched notifications successfully");
    
    return res.data.notifications || [];
  } catch (err) {
    console.error("❌ [Client] API Error:", {
      message: err.message,
      code: err.code,
      status: err.response?.status,
      statusText: err.response?.statusText,
      data: err.response?.data,
    });
    
    Log("error", `Failed to fetch notifications: ${err.message}`);
    return [];
  }
};