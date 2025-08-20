import express, { response } from 'express'
import cors from 'cors'
import sequelize from './config/database.js'
import Task from './models/TaskModel.js'


const app = express()
const PORT = 3333

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))

app.use(express.json())

try {
    await sequelize.authenticate()
} catch (error) {
    console.log(error)
}

app.post('/tasks', async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        const newTask = await Task.create({ title, description, completed});
        response.status(201).json(newTask)
    } catch (error) {
        res.status(400).json({mensagem: 'Erro ao criar a tarefa', error: error.mensagem})
    }
})

app.get('/tasks', async (req, res) => {
    try {
        const tasks = await Task.findAll();
        res.status(200).json(tasks)
    } catch (error) {
        res.status(500).json({mensagem: 'erro ao buscar as tarefas', error: error.mensagem})
    }
})
app.get('/tasks/:id', async (req, res) => {
 try {
    const {id} = req.params
    const task = await Task.findByPk(id)
    if(task){
        res.status(200).json(task)
    }else{
        res.status(404).json({mensagem: 'Erro ao buscar a tarefa'})
    }
     } catch (error) {
    res.status(500).json({mensagem: 'Erro ao buscar a tarefa', error: error.mensagem})
 }
})

app.put('/tasks/id', async (req, res) => {
    
})

app.listen(PORT, () => {
    console.log("servidor iniciado na porta", PORT)
})