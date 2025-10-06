const control = require("../models/todolistModels");


//get all todo lists with optional filters
const getAllTodoLists = async (req, res) => {
    try {
        const { title, description, active, completionDate } = req.query;
        const filter = {};

        if (title) filter.title = { $regex: title, $options: 'i' };
        if (description) filter.description = { $regex: description, $options: 'i' };
        if (active !== undefined) filter.active = active === 'true';
        if (completionDate) filter.completionDate = new Date(completionDate);

        const todoLists = await control.find(filter);
        res.status(200).json({ 
            success: true,
            msg: 'Todo lists retrieved successfully', 
            count: todoLists.length,
            todoLists 
        });
    } catch (err) {
        res.status(500).json({ 
            success: false,
            msg: 'Server error', 
            error: err.message 
        });
    }
};

//get a single todo by ID
const getTodoListById = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await control.findById(id);
        
        if (!todo) {
            return res.status(404).json({ 
                success: false,
                msg: 'Todo not found' 
            });
        }
        
        res.status(200).json({ 
            success: true,
            msg: 'Todo retrieved successfully', 
            todo 
        });
    } catch (err) {
        res.status(500).json({ 
            success: false,
            msg: 'Server error', 
            error: err.message 
        });
    }
};

//create a new todo list
const createTodoList = async (req, res) => {
    const { title, description, active, completionDate } = req.body;
    try {
        if(!title ||!description||!completionDate){
            return res.status(400).json({ 
                success: false,
                msg: 'Please provide all required fields'
            });
        }
        else{
        const newTodo = await control.create({
            title,
            description,
            active,
            completionDate
        });
        res.status(200).json({ msg: 'Todo created successfully', todo: newTodo });
    
}
    } catch (err) {
        res.status(400).json({ error: err.message });
    }

};
//update a todo list by id
const updateTodoList = async (req, res) => {
    const { title, description, completionDate } = req.body;
    if(req.params.id===''){
        return res.status(400).json({ msg: 'Please provide a valid ID' });
    }
    else {
        if(!title ||!description||!completionDate){
            return res.status(400).json({ 
                success: false,
                msg: 'Please provide all required fields'
            });
        }
    }
    try {
       
        const updatedTodo = await control.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedTodo) {
            return res.status(404).json({ msg: 'Todo not found' });
        }
        res.status(200).json({ msg: 'Todo updated successfully', todo: updatedTodo });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

//delete a todo list by id
const deleteTodoList = async (req, res) => {
    if(req.params.id===''){
        return res.status(400).json({ msg: 'Please provide a valid ID' });
    }

    try {
        const deletedTodo = await control.findByIdAndDelete(req.params.id);
        if (!deletedTodo) {
            return res.status(404).json({ msg: 'Todo not found' });
        }
        res.status(200).json({ msg: 'Todo deleted successfully', todo: deletedTodo });
    } catch (err) {
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
module.exports = {
    getAllTodoLists,
    getTodoListById,
    createTodoList,
    updateTodoList,
    deleteTodoList
};  