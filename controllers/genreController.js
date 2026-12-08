const db = require('../models');
const Genre = db.Genre;

// 1. Fungsi untuk mengambil semua data genre (GET)
const getAll = async (req, res) => {
  try {
    const genre = await Genre.findAll();
    return res.status(200).json({ data: genre });
  } catch (error) {
    console.error("Error GET Genre:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 2. Fungsi untuk menambah genre baru (POST)
const create = async (req, res) => {
  try {
    const { nama, deskripsi } = req.body;

    // Validasi data
    if (!nama) {
      return res.status(400).json({ message: "Nama genre wajib diisi." });
    }

    // Cek apakah genre sudah ada
    const existingGenre = await Genre.findOne({ where: { nama } });
    if (existingGenre) {
      return res.status(400).json({ message: "Genre sudah ada." });
    }

    // Simpan ke database
    const genreBaru = await Genre.create({ nama, deskripsi });

    return res.status(201).json({
      message: "Genre berhasil ditambahkan",
      data: genreBaru
    });

  } catch (error) {
    console.error("Error Create Genre:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 3. Fungsi untuk mengupdate genre (PUT)
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, deskripsi } = req.body;

    const genre = await Genre.findByPk(id);
    if (!genre) {
      return res.status(404).json({ message: "Genre tidak ditemukan." });
    }

    await genre.update({
      nama: nama || genre.nama,
      deskripsi: deskripsi || genre.deskripsi
    });

    return res.status(200).json({ message: "Genre berhasil diupdate", data: genre });
  } catch (error) {
    console.error("Error Update Genre:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 4. Fungsi untuk menghapus genre (DELETE)
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const genre = await Genre.findByPk(id);
    
    if (!genre) {
      return res.status(404).json({ message: "Genre tidak ditemukan." });
    }

    await genre.destroy();
    return res.status(200).json({ message: "Genre berhasil dihapus." });
  } catch (error) {
    console.error("Error Delete Genre:", error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAll,
  create,
  update,
  remove
};