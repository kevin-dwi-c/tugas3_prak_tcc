const Note = require('../schemas/Note');

// Ambil semua notes
const findAll = async () => {
    return await Note.findAll({
        attributes: ['id', 'judul', 'isi', 'tanggal_dibuat'],
    });
};

// Tambah note
const create = async (noteData) => {
    return await Note.create(noteData);
};

// Cari note berdasarkan id
const findById = async (id) => {
    return await Note.findByPk(id, {
        attributes: ['id', 'judul', 'isi', 'tanggal_dibuat'],
    });
};

// Update note berdasarkan id
const updateById = async (id, noteData) => {
    return await Note.update(noteData, {
        where: {
            id: id,
        },
    });
};

// Hapus note berdasarkan id
const deleteById = async (id) => {
    return await Note.destroy({
        where: {
            id: id,
        },
    });
};

module.exports = {
    findAll,
    create,
    findById,
    updateById,
    deleteById,
};