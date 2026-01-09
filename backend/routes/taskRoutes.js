import express from 'express';
import { createTask, getTasks, getTaskByID, updateTask, deleteTask} from '../controllers/taskController.js';

const router = express.Router();


router.post('/task', createTask);
router.get('/tasks', getTasks);
router.get('/task/:id', getTaskByID);
router.put('/task/:id', updateTask);
router.delete('/task/:id', deleteTask);

export default router;