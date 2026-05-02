import axios from "axios";

const BASE_URL = "http://20.244.56.144/evaluation-service";
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJycjUxNjdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTA5NCwiaWF0IjoxNzc3NzA0Mjk0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYTc2ZTk3OTEtNThlMi00YTNlLWJlZGYtODBlODdmNzg2MzExIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmVkZHkgcmFrZXNoIiwic3ViIjoiY2U5Yjk4ODItZTIyOC00ZWMzLWJiMjgtYWFhZDc3NWZjNDU0In0sImVtYWlsIjoicnI1MTY3QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicmVkZHkgcmFrZXNoIiwicm9sbE5vIjoicmEyMzExMDI2MDUwMTUwIiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiY2U5Yjk4ODItZTIyOC00ZWMzLWJiMjgtYWFhZDc3NWZjNDU0IiwiY2xpZW50U2VjcmV0IjoiamtFTlZwWVRVcGFIc25RRyJ9.AMhQ5qma_Ccto9O5tOe3ECUhUJKwsjfSSN-jJIISNsE";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page") || 1;
    const limit = searchParams.get("limit") || 10;
    const type = searchParams.get("notification_type");

    const params = { page, limit };
    if (type) params.notification_type = type;

    console.log("🔄 [Server] Proxying request to:", `${BASE_URL}/notifications`);

    const res = await axios.get(`${BASE_URL}/notifications`, {
      params,
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        "Content-Type": "application/json",
      },
      timeout: 30000,
    });

    console.log("✅ [Server] Backend response:", res.data);
    return Response.json(res.data);
  } catch (err) {
    console.error("❌ [Server] Backend error:", {
      message: err.message,
      code: err.code,
      status: err.response?.status,
      data: err.response?.data,
    });
    return Response.json({ error: err.message, notifications: [] }, { status: 500 });
  }
}
