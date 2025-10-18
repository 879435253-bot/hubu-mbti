// Make 10-person groups with 5 males + 5 females when possible, maximizing MBTI diversity
function makeBalancedGroups(list, size=10, malesPerGroup=5){
  const males = list.filter(x=>x.gender==='男');
  const females = list.filter(x=>x.gender==='女');
  const groups = [];
  // Shuffle for fairness
  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } }
  shuffle(males); shuffle(females);

  while(males.length>=malesPerGroup && females.length>=size-malesPerGroup){
    const g = [];
    // pick males with diverse MBTI
    pickDiverse(males, malesPerGroup, g);
    pickDiverse(females, size-malesPerGroup, g);
    groups.push({members:g});
  }

  // leftover: try to pack remaining students into not-full groups (keep ratio as close as possible)
  const leftover = males.concat(females);
  if(leftover.length){
    const g = [];
    pickDiverse(leftover, Math.min(size, leftover.length), g);
    groups.push({members:g});
  }
  return groups;
}

function pickDiverse(pool, count, out){
  const usedTypes = new Set();
  for(let i=0;i<count && pool.length;i++){
    // find best candidate with type not used yet
    let idx = pool.findIndex(p=>!usedTypes.has(p.mbti));
    if(idx===-1) idx = 0;
    const [p] = pool.splice(idx,1);
    usedTypes.add(p.mbti);
    out.push(p);
  }
}

window.makeBalancedGroups = makeBalancedGroups;
