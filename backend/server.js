const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const lessonsRoutes = require("./routes/lessons");
const miniTestRoutes = require("./routes/miniTest");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/login", authRoutes);
app.use("/lessons", lessonsRoutes);
app.use("/mini-test", miniTestRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
