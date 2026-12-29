const mongoose = require("mongoose");
const Item = require("../models/Item");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const validationMessage = (error) =>
  Object.values(error.errors)
    .map((item) => item.message)
    .join(", ");

exports.createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, status: "Open" });
    res.status(201).json(item);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: validationMessage(error) });
    }
    res.status(500).json({ message: "Unable to create item report" });
  }
};

exports.getItems = async (_req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (_error) {
    res.status(500).json({ message: "Unable to fetch item reports" });
  }
};

exports.getItemById = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.status(200).json(item);
  } catch (_error) {
    res.status(500).json({ message: "Unable to fetch item report" });
  }
};

exports.updateItem = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  try {
    const updates = { ...req.body };
    delete updates._id;
    delete updates.createdAt;
    delete updates.updatedAt;
    delete updates.status;
    if (req.body.status) updates.status = req.body.status;

    const item = await Item.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.status(200).json(item);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: validationMessage(error) });
    }
    res.status(500).json({ message: "Unable to update item report" });
  }
};

exports.deleteItem = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.status(200).json({ message: "Item report deleted successfully" });
  } catch (_error) {
    res.status(500).json({ message: "Unable to delete item report" });
  }
};
