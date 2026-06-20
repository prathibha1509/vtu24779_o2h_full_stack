const Task = require("../models/Task");

const getAllTasks = async (req, res) => {
  const {
    status,
    search,
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    order = "desc",
  } = req.query;

  const query = { user: req.user._id };

  if (status && status !== "All") {
    query.status = status;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const total = await Task.countDocuments(query);
  const sortOrder = order === "asc" ? 1 : -1;
  const tasks = await Task.find(query)
    .sort({ [sortBy]: sortOrder })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  const stats = await Task.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const statsMap = { Pending: 0, "In Progress": 0, Completed: 0 };
  stats.forEach((s) => {
    statsMap[s._id] = s.count;
  });

  res.json({
    tasks,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    stats: {
      total,
      pending: statsMap["Pending"],
      inProgress: statsMap["In Progress"],
      completed: statsMap["Completed"],
    },
  });
};

const createTask = async (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Task title is required" });
  }

  if (!description || description.length < 20) {
    return res
      .status(400)
      .json({ message: "Description must be at least 20 characters" });
  }

  const task = await Task.create({
    title,
    description,
    status: status || "Pending",
    user: req.user._id,
  });

  res.status(201).json(task);
};

const updateTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { status, title, description } = req.body;

  if (status) task.status = status;
  if (title) task.title = title;
  if (description) task.description = description;

  const updated = await task.save();
  res.json(updated);
};

const deleteTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  await task.deleteOne();
  res.json({ message: "Task deleted successfully" });
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
