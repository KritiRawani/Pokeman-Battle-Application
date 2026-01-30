import express from 'express';
import { supabase } from '../supabaseClient.js';

const router = express.Router();

/**
 * Create team (calls PostgreSQL function)
 */
router.post('/', async (req, res) => {
  const { teamName, pokemonIds } = req.body;

  const { data, error } = await supabase
    .rpc('create_team', {
      team_name: teamName,
      pokemon_ids: pokemonIds
    });

  if (error) return res.status(400).json(error);
  res.json({ teamId: data });
});

/**
 * Get teams ordered by power
 */
router.get('/', async (req, res) => {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0'
  });

  const { data, error } = await supabase
    .rpc('get_teams_ordered_by_power');

  if (error) return res.status(500).json(error);
  res.status(200).json(data);
});

export default router;
