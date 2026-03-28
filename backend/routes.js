import { Router } from "express";
import { supabase } from "./db.js";

const router = Router();

// Listar todas as tarefas
router.get("/tasks", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Criar nova tarefa
router.post("/tasks", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Título obrigatório" });

  const { data, error } = await supabase
    .from("tasks")
    .insert([{ title }])
    .select("id, title")
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// Atualizar tarefa
router.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  if (!title) return res.status(400).json({ error: "Título obrigatório" });

  const { data, error } = await supabase
    .from("tasks")
    .update({ title })
    .eq("id", id)
    .select("id, title")
    .maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: "Não encontrado" });

  res.json(data);
});

// Deletar tarefa
router.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: "Não encontrado" });

  res.status(204).end();
});

export default router;
