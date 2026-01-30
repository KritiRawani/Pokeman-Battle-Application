import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import pokemonRoutes from './routes/pokemon.routes.js';
import teamRoutes from './routes/team.routes.js';
import battleRoutes from './routes/battle.routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/pokemons', pokemonRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/battle', battleRoutes);

app.get('/', (req, res) => {
  res.send('Pokemon Battle Backend Running');
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
