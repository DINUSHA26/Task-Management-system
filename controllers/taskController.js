import Task from "../models/Task.js";

// 1. තමන්ගේ Tasks ලබාගැනීම (Get Tasks)
const getTasks = async (req, res) => {
  // req.user.id comes from auth middleware
  const tasks = await Task.find({ user: req.user.id });
  res.status(200).json(tasks);
};

// 2. Task එකක් Create කිරීම (Create Task)
const createTask = async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res
      .status(400)
      .json({ message: "කරුණාකර Task එකේ නම ඇතුළත් කරන්න" });
  }

  const task = await Task.create({
    title,
    description,
    user: req.user.id, // logged-in user
  });

  res.status(201).json(task);
};

// 3. Task එකක් Update කිරීම (Update Task)
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task එක සොයාගත නොහැක" });
  }

  // Task owner check
  if (task.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "මෙය කිරීමට ඔබට අවසර නැත" });
  }

  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(updatedTask);
};

// 4. Task එකක් Delete කිරීම (Delete Task)
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task එක සොයාගත නොහැක" });
  }

  // Owner check
  if (task.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "මෙය කිරීමට ඔබට අවසර නැත" });
  }

  await task.deleteOne();

  res.status(200).json({
    id: req.params.id,
    message: "Task එක ඉවත් කරන ලදී",
  });
};

export {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
