const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// الصفحة الرئيسية للتأكد أن السيرفر يعمل
app.get("/", (req, res) => {
  res.send("Alislamiah Backend is running ✅");
});

// مثال API
app.get("/api/test", (req, res) => {
  res.json({
    message: "API works successfully",
    project: "Alislamiah"
  });
});

// Render يستعمل PORT تلقائيا
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});