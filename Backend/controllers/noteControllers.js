const noteModel = require('../models/noteModels');

// GET ALL NOTES
const getAllNotes = async (req, res) => {
  try {
    const allNotes = await noteModel.findAll();
    res.status(200).json({
      messages: "Berhasil mengambil semua data notes",
      data: allNotes,
    });
  } catch (error) {
    res.status(500).json({
      messages: "Gagal mengambil semua data notes",
      error: error.message,
    });
  }
};

// CREATE NOTE
const createNote = async (req, res) => {
  try {
    const { judul, isi } = req.body;

    const newNote = await noteModel.create({ judul, isi });

    res.status(201).json({
      messages: "Berhasil membuat note baru",
      data: newNote,
    });
  } catch (error) {
    res.status(400).json({
      messages: "Gagal membuat note baru",
      error: error.message,
    });
  }
};

// GET NOTE BY ID
const getNoteById = async (req, res) => {
  const { id } = req.params;

  try {
    const note = await noteModel.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note tidak ditemukan",
      });
    }

    res.status(200).json({
      messages: "Berhasil mengambil data note",
      data: note,
    });
  } catch (error) {
    res.status(500).json({
      messages: "Gagal mengambil data note",
      error: error.message,
    });
  }
};

// UPDATE NOTE
const updateNoteById = async (req, res) => {
  const { id } = req.params;
  const { judul, isi } = req.body;

  try {
    const note = await noteModel.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note tidak ditemukan",
      });
    }

    await noteModel.updateById(id, { judul, isi });

    res.status(200).json({
      messages: "Berhasil mengupdate note",
    });
  } catch (error) {
    res.status(500).json({
      messages: "Gagal mengupdate note",
      error: error.message,
    });
  }
};

// DELETE NOTE
const deleteNoteById = async (req, res) => {
  const { id } = req.params;

  try {
    const note = await noteModel.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note tidak ditemukan",
      });
    }

    await noteModel.deleteById(id);

    res.status(200).json({
      messages: "Berhasil menghapus note",
    });
  } catch (error) {
    res.status(500).json({
      messages: "Gagal menghapus note",
      error: error.message,
    });
  }
};

module.exports = {
  getAllNotes,
  createNote,
  getNoteById,
  updateNoteById,
  deleteNoteById,
};