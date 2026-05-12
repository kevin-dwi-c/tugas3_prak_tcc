// Import Package dan File
const express = require("express");
const sequelize = require("./config/database");
const noteRoutes = require('./routes/noteRoutes');

// Inisialisasi Express dan Cors
const app = express();
const cors = require("cors");


// Middleware
app.use(cors());
app.use(express.json());

// Route dasar
app.get("/", (req, res) => {
  res.json({
    message: "Backend Notes App TCC berhasil berjalan di App Engine",
  });
});

//routes
require("./schemas/Note");
app.use('/api/v1/notes', noteRoutes);

// Jalankan server
const port = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log("Database synced");
  app.listen(port, () => console.log(`Server running on port ${port}`));
});