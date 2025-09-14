const mongoose = require("mongoose");
main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/taskManager');
};

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  dueDate: Date,
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium",
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const tasks = mongoose.model("task", taskSchema);

tasks
  .insertMany([
    {
      title: "Buy Groceries",
      description: "Milk, eggs, bread, and fresh vegetables.",
      dueDate: "2025-09-15",
      priority: "Medium",
      status: "Pending",
    },
    {
      title: "Finish Portfolio Website",
      description:
        "Add project gallery, contact form, and deploy to GitHub Pages.",
      dueDate: "2025-09-20",
      priority: "High",
      status: "In Progress",
    },
    {
      title: "Call The Bank",
      description: "Resolve account verification issue.",
      dueDate: "2025-09-13",
      priority: "Low",
      status: "Completed",
    },
    {
      title: "Read Node.js Documentation",
      description: "Cover Express middleware and routing sections.",
      dueDate: "2025-09-18",
      priority: "Medium",
      status: "Pending",
    },
    {
      title: "Exercise For 30 Minutes",
      description: "Cardio and core workout.",
      dueDate: "2025-09-12",
      priority: "High",
      status: "Pending",
    },
    {
      title: "Plan Weekend Trip",
      description: "Decide destination, book hotel, and make a checklist.",
      dueDate: "2025-09-16",
      priority: "Medium",
      status: "In Progress",
    },
  ])
  .then(() => {
    console.log("Data inserted"); // Success
  })
  .catch((error) => {
    console.log(error); // Failure
  });
