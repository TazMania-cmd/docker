import express from 'express'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(express.static('public'))

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
)

// Listar as tarefas
app.get('/tarefas', async (req, res) => {
    const { data, error } = await supabase
        .from('tarefas')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) return res.status(500).json({ error: error.message })
    res.json(data)
})

// Criar uma tarefa
app.post('/tarefas', async (req, res) => {
    const { titulo } = req.body
    if (!titulo) return res.status(400).json({ error: 'Título é obrigatório' })

    const { data, error } = await supabase
        .from('tarefas')
        .insert([{ titulo }])
        .select()

    if (error) return res.status(500).json({ error: error.message })
    res.status(201).json(data[0])
})

// Atualizar (marcar como concluída ou editar título)
app.put('/tarefas/:id', async (req, res) => {
    const { id } = req.params
    const { titulo, concluida } = req.body

    const { data, error } = await supabase
        .from('tarefas')
        .update({ titulo, concluida })
        .eq('id', id)
        .select()

    if (error) return res.status(500).json({ error: error.message })
    if (data.length === 0) return res.status(404).json({ error: 'Tarefa não encontrada' })
    res.json(data[0])
})

// Deletar uma tarefa
app.delete('/tarefas/:id', async (req, res) => {
    const { id } = req.params

    const { error } = await supabase
        .from('tarefas')
        .delete()
        .eq('id', id)

    if (error) return res.status(500).json({ error: error.message })
    res.status(204).send()
})

app.listen(3000, () => console.log('Servidor rodando na porta 3000'))