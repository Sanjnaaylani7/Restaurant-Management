import express from "express";
import cors from "cors"; // ✅ CORS imported
import reservationRoute from "./routes/reservationRoute.js";

const app = express();

// ✅ Middleware
app.use(cors()); // Allows frontend requests (e.g. from localhost:5173)
app.use(express.json()); // Parses incoming JSON bodies

// ✅ Routes
app.use("/api/v1/reservation", reservationRoute);

// ✅ Server
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
