const getAllTasks = (req, res) => {
  console.log(req);
  res.send("All items from the controller");
};
const createTask = (req, res) => {
  console.log(req);
  res.send("Create a new item from the controller");
};
const getTask = (req, res) => {
  console.log(req);
  res.send("Get a single item from the controller");
};
const updateTask = (req, res) => {
  console.log(req);
  res.send("Update a single item from the controller");
};
const deleteTask = (req, res) => {
  console.log(req);
  res.send("Delete a single item from the controller");
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};
