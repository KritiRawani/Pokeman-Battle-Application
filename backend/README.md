# Pokémon Battle Backend

This is the backend service for a Pokémon Battle application.  
It manages Pokémon data, teams, type weaknesses, and simulates battles between teams.

## Tech Stack

- Node.js
- Express.js
- PostgreSQL (Supabase)
- @supabase/supabase-js

## Folder Structure

backend/
├── src/
│   ├── index.js
│   ├── supabaseClient.js
│   ├── routes/
│   │   ├── pokemon.routes.js
│   │   ├── team.routes.js
│   │   └── battle.routes.js
│   ├── services/
│   │   └── battle.service.js
├── .env
├── package.json
└── README.md

## Environment Variables

Create a `.env` file in the backend folder:

PORT=5000  
SUPABASE_URL=your_supabase_project_url  
SUPABASE_ANON_KEY=your_supabase_anon_key

## How to Run

Install dependencies:
npm install

Start the server:
npm run dev

Server will run on:
http://localhost:5000

## API Endpoints

### Get Teams
GET /api/teams  
Returns teams ordered by total power.

### Create Team
POST /api/teams  
Creates a team with exactly 6 Pokémon.

### Battle Teams
POST /api/battle  

Request body:
{
  "teamAId": "uuid",
  "teamBId": "uuid"
}

Response:
{
  "winner": "Team A or Team B",
  "rounds": [...]
}

## Battle Logic

- Pokémon fight sequentially in order
- Damage is calculated using weakness multipliers
- Pokémon life decreases each round
- When life reaches zero, next Pokémon enters
- Battle ends when one team runs out of Pokémon
