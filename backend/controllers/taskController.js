import task from "../models/taskModel.js";





// 1. CREATE Task
export const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;
        const newTask = new task({ title, description, status, priority, dueDate});
        const taskTitle = newTask.title;

        const taskExists = await task.findOne({ title: taskTitle });
        if (taskExists) {
            return res.status(400).json({ message: "This task is already exists" });
        }

        const Task = await newTask.save();
        res.status(200).json(Task);
    } catch (error) {
        res.status(500).json({ message: "Error creating task", error });
    }
};

// 2. GET Tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await task.find().sort({ createdAt: -1 });
        if(!tasks || tasks.length === 0){
            return  res.status(404).json({ message: "No tasks found" });
        }
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching tasks", error });
    }
};

// 3. Single Task by id
export const getTaskByID = async (req, res) => {
    try {
        const id = req.params.id;
        const taskExists = await task.findById(id);
        if (!taskExists) {
            return res.status(404).json({ message: "No task is there." });
        }
        res.status(200).json(taskExists);
    } catch (error) {
        res.status(500).json({ message: "Error updating task", error });
    }   
};


// 4. Update Task 
export const updateTask = async (req, res) => {
    try {
        const {id} = req.params;
        const taskExist = await task.findById(id);
        if (!taskExist) {
            return res.status(404).json({ message: "No task is there." });
        }
        const updatedTask = await task.findByIdAndUpdate(
            id,
            req.body,
            { new: true } //it returns the modified document rather than the original
        );
    
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: "Error updating task", error });
    }   
};

// 4. DELETE Task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await task.findByIdAndDelete(id);
        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting task", error });
    }   
};