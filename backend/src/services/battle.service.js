export function simulateBattle(teamA, teamB, weaknessMap) {
  let i = 0;
  let j = 0;

  // Clone teams ONCE (important)
  const A = teamA.map(p => ({ ...p }));
  const B = teamB.map(p => ({ ...p }));

  const rounds = [];
  let safety = 0; // prevents infinite loop

  while (i < A.length && j < B.length) {
    safety++;
    if (safety > 100) break; // 🔥 hard stop safeguard

    const p1 = A[i];
    const p2 = B[j];

    const factorA = weaknessMap[p1.type]?.[p2.type] ?? 1;
    const factorB = weaknessMap[p2.type]?.[p1.type] ?? 1;

    p2.life -= p1.power * factorA;
    p1.life -= p2.power * factorB;

    rounds.push({
      attacker: p1.name,
      defender: p2.name,
      attacker_life: Math.max(p1.life, 0),
      defender_life: Math.max(p2.life, 0)
    });

    if (p1.life <= 0) i++;
    if (p2.life <= 0) j++;
  }

  return {
    winner: i < A.length ? 'Team A' : 'Team B',
    rounds
  };
}
