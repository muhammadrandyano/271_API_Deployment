const express = require("express");
const router = express.Router();

// 1. Import Controllers
const penulisController = require("../controllers/penulisController");
const komikController = require("../controllers/komikController");
const genreController = require("../controllers/genreController");

// 2. Import Middleware
const authMiddleware = require("../middleware/authMiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");

// ==========================================
// ROUTES PENULIS (AUTH)
// ==========================================
router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

// ==========================================
// ROUTES GENRE
// ==========================================
router.get("/genre", authMiddleware, genreController.getAll);
router.post("/genre", authMiddleware, genreController.create);
router.put("/genre/:id", authMiddleware, genreController.update);
router.delete("/genre/:id", authMiddleware, genreController.remove);

// ==========================================
// ROUTES KOMIK
// ==========================================
router.get("/komik", authMiddleware, komikController.getAll);
router.post("/komik", authMiddleware, uploadMiddleware.single("gambar"), komikController.create);
router.put("/komik/:id", authMiddleware, uploadMiddleware.single("gambar"), komikController.update);
router.delete("/komik/:id", authMiddleware, komikController.remove);

module.exports = router;