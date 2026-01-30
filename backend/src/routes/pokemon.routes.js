import express from 'express';
import { supabase } from '../supabaseClient.js';

const router = express.Router();

/**
 * GET all pokemons
 */
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('pokemon')
    .select('*, pokemon_type(name)');

  if (error) return res.status(500).json(error);
  res.json(data);
});

/**
 * UPDATE pokemon
 */
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { power, life, type } = req.body;

  const { error } = await supabase
    .from('pokemon')
    .update({ power, life, type })
    .eq('id', id);

  if (error) return res.status(500).json(error);
  res.json({ message: 'Pokemon updated successfully' });
});

export default router;
