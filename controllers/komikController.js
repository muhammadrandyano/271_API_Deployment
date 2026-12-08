const db = require('../models');
const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

// 1. Fungsi untuk mengambil semua data komik (GET)
const getAll = async (req, res) => {
  try {
    const komik = await Komik.findAll({
      include: [
        {
          model: Penulis,
          as: "penulis",
          attributes: ['id', 'nama', 'email']
        },
        {
          model: Genre,
          as: "genres",
          through: { attributes: [] }
        }
      ]
    });
    return res.status(200).json({ data: komik });
  } catch (error) {
    console.error("Error GET Komik:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 2. Fungsi untuk menambah komik baru (POST)
const create = async (req, res) => {
  try {
    // Membaca data dari form-data
    const dataMasuk = req.body && Object.keys(req.body).length > 0 ? req.body : req.fields;
    const body = dataMasuk || {}; 

    // Menggunakan 'judul' (bukan 'title')
    const judul = body.judul ? body.judul.trim() : null;
    const sinopsis = body.sinopsis ? body.sinopsis.trim() : null;
    const tahun_terbit = body.tahun_terbit ? body.tahun_terbit.trim() : null;
    const penulis_id = body.penulis_id ? body.penulis_id.trim() : null;

    // Validasi data
    if (!judul || !sinopsis || !tahun_terbit || !penulis_id) {
      return res.status(400).json({ 
        message: "Data tidak lengkap. Pastikan judul, sinopsis, tahun_terbit, dan penulis_id terisi.",
        dataYangDiterima: body
      });
    }

    // Cek apakah penulis ada
    const penulis = await Penulis.findByPk(penulis_id);
    if (!penulis) {
      return res.status(404).json({ message: "Penulis tidak ditemukan." });
    }

    // Proses file gambar (jika ada)
    let namaGambar = null;
    if (req.file) {
      namaGambar = req.file.filename;
    }

    // Simpan ke database
    const komikBaru = await Komik.create({
      judul: judul,
      sinopsis: sinopsis,
      tahun_terbit: parseInt(tahun_terbit),
      penulis_id: parseInt(penulis_id),
      gambar: namaGambar
    });

    return res.status(201).json({
      message: "Komik berhasil ditambahkan",
      data: komikBaru
    });

  } catch (error) {
    console.error("Error Create Komik:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 3. Fungsi untuk mengupdate data komik (PUT)
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const dataMasuk = req.body && Object.keys(req.body).length > 0 ? req.body : req.fields;
    const body = dataMasuk || {};

    const komik = await Komik.findByPk(id);
    if (!komik) {
      return res.status(404).json({ message: "Komik tidak ditemukan." });
    }

    let namaGambar = komik.gambar;
    if (req.file) {
      namaGambar = req.file.filename;
    }

    const judulBaru = body.judul ? body.judul.trim() : komik.judul;
    const sinopsisBaru = body.sinopsis ? body.sinopsis.trim() : komik.sinopsis;
    const tahunBaru = body.tahun_terbit ? body.tahun_terbit.trim() : komik.tahun_terbit;
    const penulisBaru = body.penulis_id ? body.penulis_id.trim() : komik.penulis_id;

    await komik.update({
      judul: judulBaru,
      sinopsis: sinopsisBaru,
      tahun_terbit: parseInt(tahunBaru),
      penulis_id: parseInt(penulisBaru),
      gambar: namaGambar
    });

    return res.status(200).json({ message: "Komik berhasil diupdate", data: komik });
  } catch (error) {
    console.error("Error Update Komik:", error);
    return res.status(500).json({ message: error.message });
  }
};

// 4. Fungsi untuk menghapus komik (DELETE)
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const komik = await Komik.findByPk(id);
    
    if (!komik) {
      return res.status(404).json({ message: "Komik tidak ditemukan." });
    }

    await komik.destroy();
    return res.status(200).json({ message: "Komik berhasil dihapus." });
  } catch (error) {
    console.error("Error Delete Komik:", error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAll,
  create,
  update,
  remove
};