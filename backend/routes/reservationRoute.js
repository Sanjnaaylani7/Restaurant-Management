import express from "express";
const router = express.Router();

router.post("/send", (req, res) => {
  // You can access body data like: req.body.name, req.body.date, etc.

  // Responding with success and message only
  res.status(200).json({
    success: true,
    message: "Reservation Sent Successfully!"
  });
});

export default router;
