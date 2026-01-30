import express from 'express';
import { supabase } from '../supabaseClient.js';
import { simulateBattle } from '../services/battle.service.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { teamAId, teamBId } = req.body;

    if (!teamAId || !teamBId) {
      return res.status(400).json({ error: 'Both team IDs are required' });
    }

    if (teamAId === teamBId) {
      return res.status(400).json({ error: 'Teams must be different' });
    }

    const fetchTeam = async (teamId) => {
      const { data, error } = await supabase
        .from('team_pokemon')
        .select('pokemon(*)')
        .eq('team_id', teamId);

      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error(`No pokemons found for team ${teamId}`);
      }

      return data.map(row => row.pokemon);
    };

    const teamA = await fetchTeam(teamAId);
    const teamB = await fetchTeam(teamBId);

    const { data: weaknesses, error: wErr } =
      await supabase.from('weakness').select('*');

    if (wErr) throw wErr;

    const weaknessMap = {};
    weaknesses.forEach(w => {
      weaknessMap[w.type1] ??= {};
      weaknessMap[w.type1][w.type2] = w.factor;
    });

    const result = simulateBattle(teamA, teamB, weaknessMap);
    res.json(result);

  } catch (err) {
    console.error('Battle API error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
