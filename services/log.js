import axios from "axios";

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

const Log = async (level, message, pkg = "api") => {
  try {
    await axios.post(LOG_API, {
      stack: "frontend",
      level,
      package: pkg,
      message,
    });
  } catch (err) {
    console.error("Log failed", err);
  }
};

export default Log;