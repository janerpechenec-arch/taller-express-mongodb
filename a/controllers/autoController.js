const Auto = require('../models/auto');

exports.getAutos = async (req, res) => {
  try {
    const autos = await Auto.find();
    res.json(autos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAuto = async (req, res) => {
  try {
    const auto = new Auto(req.body);
    await auto.save();
    res.status(201).json(auto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAutoById = async (req, res) => {
  try {
    const auto = await Auto.findById(req.params.id);
    if (!auto) return res.status(404).json({ error: 'Auto no encontrado' });
    res.json(auto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAuto = async (req, res) => {
  try {
    const auto = await Auto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!auto) return res.status(404).json({ error: 'Auto no encontrado' });
    res.json(auto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteAuto = async (req, res) => {
  try {
    const auto = await Auto.findByIdAndDelete(req.params.id);
    if (!auto) return res.status(404).json({ error: 'Auto no encontrado' });
    res.json({ mensaje: 'Auto eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};