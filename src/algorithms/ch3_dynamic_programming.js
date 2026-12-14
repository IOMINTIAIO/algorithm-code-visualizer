/* ===== 3장: 동적계획 ===== */
const BIN_NK = [['C(4, 2)',{n:4,k:2}],['C(5, 2)',{n:5,k:2}],['C(6, 3)',{n:6,k:3}]];
const nkParams = mx => [{k:'n',t:'int',label:'n',min:0,max:mx},{k:'k',t:'int',label:'k',min:0,max:mx}];
const nkCheck = P => P.k>P.n ? 'k는 n 이하여야 합니다.' : '';
const C_ = (n,k) => { let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };

add({id:'3-5',ch:3,pg:'p.5',name:'이항계수 (분할정복)',en:'Binomial Coefficient (D&C)',code:'3-5',
 ex:P=>`bin(${P.n}, ${P.k}) = C(${P.n}, ${P.k}). 노란 칸 = 이미 계산한 (n, k)를 또 계산. 아래 표 = (n, k)별 계산 횟수`,
 params:nkParams(7), presets:BIN_NK, check:nkCheck,
 ps:[['int bin(','bin(n, k):','bin(n, k):'],[['if (k == 0','=return 1;'],'  k = 0 또는 n = k 이면 1','  if k = 0 or n = k: return 1'],['return bin(n-1','  아니면 bin(n−1, k−1) + bin(n−1, k)','  else: return bin(n−1, k−1) + bin(n−1, k)']],
 run(t,P){ const tb=mkTree(t); let calls=0; const cnt=[...Array(P.n+1)].map((_,i)=>[...Array(P.k+1)].map((_,j)=>j<=i?0:null));
  const sync=()=>{ t.st.t['같은 (n, k) 계산 횟수']={rl:[...Array(P.n+1).keys()].map(String),cl:[...Array(P.k+1).keys()].map(String),v:cnt.map(r=>r.slice())}; };
  function bin(n,k,par){ calls++; const id=tb.add(par,`${n},${k}`); tb.cur(id); const dup=cnt[n][k]>0; cnt[n][k]++; if(dup) tb.set(id,{c:'dup'}); sync(); t.h('t','같은 (n, k) 계산 횟수',n,k);
   t.st.stk.push(`bin(${n}, ${k})`); V(t,{n,k,'호출 수':calls}); t.s('int bin(',`bin(${n}, ${k}) 호출${dup?` — 이미 ${cnt[n][k]-1}번 계산한 값을 또 계산`:''}`); let r;
   if(k===0||n===k){ t.s('if (k == 0',`${k===0?'k = 0':'n = k'} → 1`); r=1; tb.set(id,{s:'=1'}); if(!dup) tb.set(id,{c:'ok'}); t.s('=return 1;','1 반환'); }
   else { t.s('if (k == 0',`0 < k ${k} < n ${n} → bin(${n-1}, ${k-1}) + bin(${n-1}, ${k})`); const a=bin(n-1,k-1,id); tb.cur(id); V(t,{n,k,'왼쪽 결과':a,'호출 수':calls}); t.s('return bin(n-1',`bin(${n-1}, ${k-1}) = ${a} → 이제 bin(${n-1}, ${k})`);
    const b=bin(n-1,k,id); tb.cur(id); r=a+b; tb.set(id,{s:'='+r}); if(!dup) tb.set(id,{c:'ok'}); V(t,{n,k,'왼쪽 결과':a,'오른쪽 결과':b,'호출 수':calls}); t.s('return bin(n-1',`bin(${n}, ${k}) = ${a} + ${b} = ${r} 반환`); }
   t.st.stk.pop(); return r; }
  const r=bin(P.n,P.k,null); tb.cur(-1); V(t,{'C(n, k)':r,'호출 수':calls}); t.s('$END',`끝: C(${P.n}, ${P.k}) = ${r}. 호출 ${calls}번 = 2·C(n, k) − 1 = ${2*r-1}`); },
 cpx:['호출 수 = 2·C(n, k) − 1 (지수적으로 큼)','Θ(n) (재귀 깊이)','같은 (n, k)를 여러 번 계산 → 3.1의 DP로 개선'],
 dg:['pascal','dpdc'],
 va:{n:'이 호출의 n',k:'이 호출의 k','호출 수':'지금까지 bin 호출 횟수','왼쪽 결과':'bin(n−1, k−1)이 돌려준 값','오른쪽 결과':'bin(n−1, k)가 돌려준 값','C(n, k)':'최종 답'},
 key:['C(n, k) = C(n−1, k−1) + C(n−1, k)를 그대로 재귀로.','같은 (n, k)가 여러 번 계산됨 (노란 칸, 아래 표의 2 이상인 칸) → 분할정복이 비효율적인 경우.','호출 수 2·C(n, k) − 1. 표에 저장하는 bin2(3.2)로 Θ(nk).'],
 what:['이항계수의 점화식을 그대로 재귀로 계산한다. 부분 문제가 겹쳐서 같은 값을 반복 계산한다.'],
 syn:[['k == 0 || n == k','k가 0이거나 n과 k가 같으면 (|| = 또는)']],
 ez:[['if (k == 0','가장자리는 1'],['return bin(n-1','왼쪽 위 + 바로 위 (파스칼 삼각형)']]});

add({id:'3-10',ch:3,pg:'p.10',name:'이항계수 (DP 표)',en:'Binomial Coefficient (DP)',code:'3-10',
 ex:P=>`bin2(${P.n}, ${P.k}): 표 B를 위에서 아래로 (파스칼 삼각형). 빗금 = 쓰지 않는 칸 (j > i)`,
 params:nkParams(10), presets:[['C(4, 2)',{n:4,k:2}],['C(6, 3)',{n:6,k:3}],['C(8, 4)',{n:8,k:4}]], check:nkCheck,
 ps:[['int bin2','bin2(n, k):','bin2(n, k):'],['int B[0..n][0..k];','  표 B[0..n][0..k]','  B[0..n][0..k] ← new table'],['for(i=0','  i = 0 … n:','  for i ← 0 to n:'],['for(j=0','    j = 0 … min(i, k):','    for j ← 0 to min(i, k):'],['if (j==0','      j = 0 또는 j = i 이면 B[i][j] ← 1','      if j = 0 or j = i: B[i][j] ← 1'],['else B[i][j]','      아니면 B[i][j] ← B[i−1][j−1] + B[i−1][j]','      else: B[i][j] ← B[i−1][j−1] + B[i−1][j]'],['return B[n][k];','  B[n][k] 반환','  return B[n][k]']],
 run(t,P){ const {n,k}=P; const B=[...Array(n+1)].map((_,i)=>[...Array(k+1)].map((_,j)=>j<=i?'':null)); let add=0;
  const sync=(i,j)=>{ t.st.t['B[i][j]']={rl:[...Array(n+1).keys()].map(String),cl:[...Array(k+1).keys()].map(String),v:B.map(r=>r.slice())}; V(t,{n,k,i,j,'덧셈 횟수':add}); };
  sync(); t.s('int bin2',`bin2(${n}, ${k}) 시작`); t.s('int B[0..n][0..k];',`표 B (${n+1}행 × ${k+1}열) 준비`);
  for(let i=0;i<=n;i++){ sync(i); t.s('for(i=0',`i = ${i}행 (min(${i}, ${k}) = ${Math.min(i,k)}칸까지)`);
   for(let j=0;j<=Math.min(i,k);j++){
    if(j===0||j===i){ B[i][j]=1; sync(i,j); t.h('t','B[i][j]',i,j); t.s('if (j==0',`B[${i}][${j}] ← 1 (${j===0?'j = 0':'j = i'}, 삼각형의 가장자리)`); }
    else { B[i][j]=B[i-1][j-1]+B[i-1][j]; add++; sync(i,j); t.h('t','B[i][j]',i,j); t.h('t','B[i][j]',i-1,j-1); t.h('t','B[i][j]',i-1,j); t.s('else B[i][j]',`B[${i}][${j}] = B[${i-1}][${j-1}] + B[${i-1}][${j}] = ${B[i-1][j-1]} + ${B[i-1][j]} = ${B[i][j]}`); } } }
  sync(); t.h('t','B[i][j]',n,k); t.s('return B[n][k];',`C(${n}, ${k}) = ${B[n][k]}. 덧셈 ${add}번 — 재귀판은 호출 ${2*B[n][k]-1}번`); },
 cpx:['Θ(nk) (반복 횟수 (2n − k + 2)(k + 1)/2)','Θ(nk) (표 B)','3.1 bin과 같은 점화식, 계산은 칸마다 한 번'],
 dg:['pascal','dpdc','dpstore'],
 va:{n:'행 수 − 1',k:'열 수 − 1',i:'지금 채우는 행',j:'지금 채우는 열','덧셈 횟수':'B[i−1][j−1] + B[i−1][j] 계산 횟수'},
 key:['표의 뜻: B[i][j] = C(i, j). 점화식은 재귀판과 같음.','윗줄만 보면 되므로 i = 0부터 한 줄씩 채움 (상향식).','시간·공간 Θ(nk). 공간은 3.13 bin_optimized에서 Θ(k)로.'],
 what:['이항계수를 2차원 표에 작은 것부터 채워 계산한다 (파스칼의 삼각형).'],
 syn:[['minimum(i, k)','둘 중 작은 값. j > i인 칸은 C(i, j) = 0이라 계산하지 않음'],['int B[0..n][0..k]','0행~n행, 0열~k열 2차원 배열']],
 ez:[['if (j==0','가장자리 1'],['else B[i][j]','왼쪽 위 + 바로 위'],['return B[n][k];','마지막 칸이 답']]});

add({id:'3-13',ch:3,pg:'p.13',name:'이항계수 (1차원 배열)',en:'Binomial Coefficient (1D)',code:'3-13',
 ex:P=>`bin_optimized(${P.n}, ${P.k}): 배열 B 한 줄을 재사용. 아래 표 = 바깥 반복이 끝날 때마다의 B (2차원 표의 각 행과 같음)`,
 params:nkParams(10), presets:[['C(4, 2)',{n:4,k:2}],['C(6, 3)',{n:6,k:3}],['C(8, 4)',{n:8,k:4}]], check:nkCheck,
 ps:[['int bin_optimized','bin_optimized(n, k):','bin_optimized(n, k):'],[['int B[k+1];','for(int j = 0'],'  B[0..k] ← 0','  B[0..k] ← 0'],['B[0] = 1;','  B[0] ← 1','  B[0] ← 1'],['for(int i = 1','  i = 1 … n:','  for i ← 1 to n:'],['for(j = min(i,k)','    j = min(i, k) … 1 (뒤에서부터):','    for j ← min(i, k) downto 1:'],['B[j] = B[j] + B[j-1];','      B[j] ← B[j] + B[j−1]','      B[j] ← B[j] + B[j−1]'],['return B[k];','  B[k] 반환','  return B[k]']],
 run(t,P){ const {n,k}=P; const B=Array(k+1).fill(''); const H=[]; let i, j;
  const sync=o=>{ setA(t,'B',B,0,Object.assign({ptr:ptrs(k+1,0,[[j,'j']])},o||{})); t.st.t['지나온 B (행 i = i번째 반복 뒤)']={rl:H.map((_,q)=>String(q)),cl:[...Array(k+1).keys()].map(String),v:H.map(r=>r.slice())}; V(t,{n,k,i,j}); };
  sync(); t.s('int bin_optimized',`bin_optimized(${n}, ${k}) 시작`); t.s('int B[k+1];',`배열 B[0..${k}] 하나만 (표 대신)`);
  B.fill(0); sync(); t.s('for(int j = 0',`B[0..${k}] ← 0`); B[0]=1; H.push(B.slice()); sync(); t.h('a','B',0); t.s('B[0] = 1;','B[0] ← 1 → 지금 B = 0행 (C(0, ·))');
  for(i=1;i<=n;i++){ j=undefined; sync(); t.s('for(int i = 1',`i = ${i}: B를 ${i-1}행 → ${i}행으로 바꾼다`);
   for(j=Math.min(i,k);j>0;j--){ const o=B[j]; B[j]=B[j]+B[j-1]; sync({cls:{[j-1]:'cmp'}}); t.h('a','B',j);
    t.s('B[j] = B[j] + B[j-1];',`B[${j}] = B[${j}] + B[${j-1}] = ${o} + ${B[j-1]} = ${B[j]}${i>1&&j>1?` (B[${j-1}]은 아직 ${i-1}행 값이라 맞게 계산됨)`:''}`); }
   j=undefined; H.push(B.slice()); sync(); t.s('for(j = min(i,k)',`j = 0 → 안쪽 반복 끝. 지금 B = ${i}행 [${B.join(', ')}]`); }
  i=undefined; sync({cls:{[k]:'hit'}}); t.s('return B[k];',`C(${n}, ${k}) = ${B[k]}. 공간 Θ(k)만 사용`); },
 cpx:['Θ(nk)','Θ(k) (1차원 배열)','뒤에서부터 갱신해야 B[j−1]이 덮어써지기 전 값(윗줄 값)'],
 dg:['pascal','dpstore'],
 va:{n:'n',k:'k',i:'지금 만드는 행 번호',j:'지금 고치는 칸 (뒤에서 앞으로)'},
 key:['2차원 표의 한 행만 들고 있다가 다음 행으로 덮어씀.','반드시 뒤에서부터(j = min(i, k) … 1): 앞에서부터 하면 B[j−1]이 이미 새 행 값으로 바뀌어 틀림.','시간 Θ(nk), 공간 Θ(k).'],
 what:['이항계수 표를 1차원 배열 하나로 계산한다. 한 행씩 같은 배열 위에 덮어쓴다.'],
 syn:[['int B[k+1];','칸 k + 1개 (0 … k)'],['for(j = min(i,k); j > 0; j--)','j를 줄여 가며 반복 (뒤에서 앞으로)']],
 ez:[['B[0] = 1;','C(i, 0) = 1은 계속 그대로'],['for(j = min(i,k)','뒤에서부터'],['B[j] = B[j] + B[j-1];','윗줄의 j칸 + j−1칸']]});

const FLOYD_W = [[0,1,INF,1,5],[9,0,3,2,INF],[INF,INF,0,4,INF],[INF,INF,2,0,3],[3,INF,INF,INF,0]];
add({id:'3-28',ch:3,pg:'p.28',name:'Floyd 최단 경로 + 경로 출력',en:'Floyd’s Shortest Paths',code:'3-28',
 ex:P=>`정점 ${P.W.length}개 방향 그래프의 모든 쌍 최단 경로. 끝난 뒤 path(${P.q}, ${P.r})로 v${P.q} → v${P.r} 경로의 중간 정점 출력`,
 params:[{k:'W',t:'mat',label:'인접 행렬 W (∞ 또는 inf = 간선 없음)'},{k:'q',t:'int',label:'path 출발 q',min:1,max:7},{k:'r',t:'int',label:'path 도착 r',min:1,max:7}],
 presets:[['교안 예 (정점 5개)',{W:FLOYD_W,q:5,r:3}],['같은 그래프, path(2, 5)',{W:FLOYD_W,q:2,r:5}],['정점 4개',{W:[[0,3,INF,7],[8,0,2,INF],[5,INF,0,1],[2,INF,INF,0]],q:2,r:4}]],
 check:P=>{ const n=P.W.length; if(n<2||n>7) return '정점 수는 2~7로 해 주세요.'; if(P.W.some(r=>r.length!==n)) return 'W는 정사각 행렬이어야 합니다.'; if(P.W.some((r,i)=>r[i]!==0)) return '대각선 W[i][i]는 0이어야 합니다.'; if(P.W.flat().some(x=>x<0)) return '음수 가중치는 이 예제에서 쓰지 않습니다.'; if(P.q>n||P.r>n) return 'q, r은 정점 번호 안이어야 합니다.'; return ''; },
 ps:[['void floyd2','floyd2(n, W, D, P):','floyd2(n, W, D, P):'],['P[i][j] = 0;','  P의 모든 칸 ← 0','  P[i][j] ← 0 for all i, j'],['=D = W;','  D ← W','  D ← W'],['for(k=1','  k = 1 … n:   // k를 거쳐 가는 길 검사','  for k ← 1 to n:'],['for(i=1; i <= n; i++)@@2','    i = 1 … n:','    for i ← 1 to n:'],['for(j=1; j<=n; j++)','      j = 1 … n:','      for j ← 1 to n:'],['if (D[i][k]','        D[i][k] + D[k][j] < D[i][j] 이면','        if D[i][k] + D[k][j] < D[i][j]:'],[['P[i][j] = k;','D[i][j] = D[i][k]'],'          P[i][j] ← k, D[i][j] ← D[i][k] + D[k][j]','          P[i][j] ← k; D[i][j] ← D[i][k] + D[k][j]'],
  ['void path','path(q, r):   // q → r 최단 경로의 중간 정점 출력','path(q, r):'],['if (P[q][r] != 0)','  P[q][r] ≠ 0 이면:','  if P[q][r] ≠ 0:'],['path(q, P[q][r]);','    path(q, P[q][r])','    path(q, P[q][r])'],['cout << " v"','    "v" + P[q][r] 출력','    print "v" + P[q][r]'],['path(P[q][r], r);','    path(P[q][r], r)','    path(P[q][r], r)']],
 run(t,P){ const W=P.W, n=W.length, D=W.map(r=>r.slice()), PP=[...Array(n)].map(()=>Array(n).fill('')), L=lab1(n).map(x=>'v'+x); let upd=0, chk=0;
  const ed=[]; W.forEach((r,i)=>r.forEach((w,j)=>{ if(i!==j&&w<INF) ed.push([i+1,j+1,w]); })); mkGraph(t,circ(n),ed,true); const g=t.st.g;
  const sync=(o={})=>{ t.st.t['D (지금까지의 최단 거리)']={rl:L,cl:L,v:D.map(r=>r.slice())}; t.st.t['P (거쳐 가는 정점, 0 = 바로 감)']={rl:L,cl:L,v:PP.map(r=>r.slice())}; V(t,Object.assign({n},o,{'검사 횟수':chk,'갱신 횟수':upd})); };
  const DK='D (지금까지의 최단 거리)', PK='P (거쳐 가는 정점, 0 = 바로 감)';
  sync(); t.s('void floyd2',`floyd2 시작 — 정점 ${n}개`);
  for(let i=0;i<n;i++) for(let j=0;j<n;j++) PP[i][j]=0; sync(); t.s('P[i][j] = 0;',`P의 ${n*n}칸 전부 0 (아직 거쳐 가는 정점 없음)`);
  t.st.t={}; sync(); t.s('=D = W;','D ← W: 처음엔 "중간 정점 없이 바로 가는" 거리');
  for(let k=1;k<=n;k++){ g.nc={[k]:'in'}; g.cur=null; g.ec={}; sync({k}); t.s('for(k=1',`k = ${k}: 이제 v${k}도 중간에 거쳐 갈 수 있음`);
   for(let i=1;i<=n;i++){ sync({k,i}); t.s('for(i=1; i <= n; i++)@@2',`k = ${k}, i = ${i}: v${i}에서 출발하는 거리 D[${i}][1..${n}]을 v${k} 경유로 줄일 수 있나 검사`);
    for(let j=1;j<=n;j++){ chk++; const a=D[i-1][k-1], b=D[k-1][j-1], c=D[i-1][j-1], via=a+b; g.nc={[k]:'in',[i]:'cmp',[j]:'cmp'}; g.cur=i;
     sync({k,i,j}); t.h('t',DK,i-1,k-1); t.h('t',DK,k-1,j-1); t.h('t',DK,i-1,j-1);
     const better=via<c&&a<INF&&b<INF;
     t.s('if (D[i][k]',`v${i} → v${k} → v${j}: D[${i}][${k}] + D[${k}][${j}] = ${fmt(a)} + ${fmt(b)} = ${a>=INF||b>=INF?'∞':via} ${better?'<':'≥'} D[${i}][${j}] = ${fmt(c)}${better?' → 더 짧음':''}`);
     if(better){ PP[i-1][j-1]=k; upd++; sync({k,i,j}); t.h('t',PK,i-1,j-1); t.s('P[i][j] = k;',`P[${i}][${j}] ← ${k}`); D[i-1][j-1]=via; sync({k,i,j}); t.h('t',DK,i-1,j-1); t.s('D[i][j] = D[i][k]',`D[${i}][${j}] ← ${via}`); } } } }
  g.nc={}; g.cur=null; sync(); t.s('=}@@5',`floyd2 끝: 검사 ${chk}번 = n³ = ${n**3}, 갱신 ${upd}번`);
  const {q,r}=P; const out=[]; const path=[q];
  function pth(a,b){ t.st.stk.push(`path(${a}, ${b})`); g.nc={[a]:'cmp',[b]:'cmp'}; sync({q:a,r:b}); t.s('void path',`path(${a}, ${b}) 호출`);
   const m=PP[a-1][b-1]; t.h('t',PK,a-1,b-1);
   if(m!==0){ t.s('if (P[q][r] != 0)',`P[${a}][${b}] = ${m} ≠ 0 → v${a} → v${b} 사이에 v${m} 경유`); t.s('path(q, P[q][r]);',`앞부분 path(${a}, ${m})`); pth(a,m); g.nc={[a]:'cmp',[b]:'cmp'};
    out.push('v'+m); path.push(m); t.st.out=[out.join(' ')]; sync({q:a,r:b}); t.s('cout << " v"',`" v${m}" 출력`); t.s('path(P[q][r], r);',`뒷부분 path(${m}, ${b})`); pth(m,b); }
   else t.s('if (P[q][r] != 0)',`P[${a}][${b}] = 0 → 바로 가는 게 최단, 출력할 중간 정점 없음`);
   t.st.stk.pop(); }
  pth(q,r); path.push(r); g.nc={}; path.forEach((v,i)=>{ g.nc[v]='in'; if(i) g.ec[ek(true,path[i-1],v)]='tree'; }); sync();
  t.s('$END',`경로: ${path.map(v=>'v'+v).join(' → ')} (길이 D[${q}][${r}] = ${fmt(D[q-1][r-1])}). path가 출력하는 것은 중간 정점${out.length?` "${out.join(' ')}"`:' 없음'}`); },
 cpx:['T(n) = n³ ∈ Θ(n³) (every-case)','Θ(n²) (D, P)','path 출력 Θ(n)'],
 dg:['floyd','dpdc','graph'],
 va:{n:'정점 수',k:'이번에 중간 정점으로 허용하는 v_k',i:'출발 정점',j:'도착 정점','검사 횟수':'D[i][k] + D[k][j] < D[i][j] 검사 횟수','갱신 횟수':'더 짧은 길을 찾아 고친 횟수',q:'path의 출발',r:'path의 도착'},
 key:['D[i][j] = 지금까지 허용한 중간 정점(v1 … vk)만 써서 i → j로 가는 최단 거리.','k를 1부터 n까지 늘리며 "k를 거치면 더 짧은가?"만 검사 → Θ(n³).','P[i][j] = 마지막으로 더 짧게 만든 중간 정점. path()가 재귀로 앞부분·뒷부분을 나눠 중간 정점을 출력.'],
 what:['모든 정점 쌍의 최단 거리를 동적계획으로 구하고, 거쳐 가는 정점을 P에 기록해 경로를 복원한다.'],
 syn:[['D = W;','행렬 전체 복사 (의사 코드)'],['cout << " v" << P[q][r];','C++ 출력: 공백, v, 정점 번호를 이어서 출력'],['index q, r','path의 매개변수 두 개 (교재 표기)']],
 ez:[['=D = W;','처음엔 직접 간선 거리'],['if (D[i][k]','k를 거쳐 가면 더 짧은가'],['P[i][j] = k;','거쳐 간 정점 기록'],['D[i][j] = D[i][k]','더 짧은 거리로 갱신'],['path(q, P[q][r]);','앞 구간'],['path(P[q][r], r);','뒤 구간']]});

add({id:'3-51',ch:3,pg:'p.51',name:'연쇄 행렬 곱셈 + 순서 출력',en:'Chained Matrix Multiplication',code:'3-51',
 ex:P=>`행렬 ${P.d.length-1}개: ${P.d.slice(1).map((x,i)=>`A${i+1}(${P.d[i]}×${x})`).join(' ')}. M[i][j] = A_i … A_j를 곱하는 최소 곱셈 수`,
 params:[{k:'d',t:'list',label:'차원 d₀, d₁, …, dₙ',min:3,max:8}], presets:[['교안 예 (행렬 6개)',{d:[5,2,3,4,6,7,8]}],['행렬 3개',{d:[10,30,5,60]}],['행렬 4개',{d:[40,20,30,10,30]}]],
 ps:[['int minmult','minmult(n, d, P):','minmult(n, d, P):'],['M[i][i] = 0;','  M[i][i] ← 0 (행렬 하나는 곱셈 0번)','  M[i][i] ← 0 for all i'],['for(diagonal = 1','  diagonal = 1 … n−1:','  for diagonal ← 1 to n − 1:'],['for(i = 1; i <= n-diagonal','    i = 1 … n − diagonal:','    for i ← 1 to n − diagonal:'],['^j = i + diagonal;','      j ← i + diagonal','      j ← i + diagonal'],['for(k = i; k <= j-1','      k = i … j−1 중','      for k ← i to j − 1:'],['M[i][j] = min(','        M[i][j] ← min(M[i][k] + M[k+1][j] + d[i−1]·d[k]·d[j])','        M[i][j] ← min(M[i][k] + M[k+1][j] + d[i−1]d[k]d[j])'],['P[i][j] = a value','        P[i][j] ← 최소를 준 k','        P[i][j] ← argmin k'],['return M[1][n];','  M[1][n] 반환','  return M[1][n]'],
  ['void order','order(i, j):   // 최적 괄호 출력','order(i, j):'],['if (i == j) cout','  i = j 이면 "A" + i 출력','  if i = j: print "A" + i'],['^k = P[i][j];','  아니면 k ← P[i][j]','  else: k ← P[i][j]'],[['cout << "(";','order(i,k);','order(k+1,j);','cout << ")";'],'    "(" order(i, k) order(k+1, j) ")" 출력','    print "("; order(i, k); order(k + 1, j); print ")"']],
 run(t,P){ const d=P.d, n=d.length-1, L=lab1(n); const M=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>j>=i?'':null)), PP=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>j>i?'':null)); let ops=0;
  const MK='M[i][j] (최소 곱셈 수)', PK='P[i][j] (나누는 위치 k)';
  const sync=o=>{ t.st.t[MK]={rl:L,cl:L,v:M.map(r=>r.slice())}; t.st.t[PK]={rl:L,cl:L,v:PP.map(r=>r.slice())}; setA(t,'d',d,0); V(t,Object.assign({n},o||{},{'k 검사 횟수':ops})); };
  sync(); t.s('int minmult',`minmult 시작 — 행렬 ${n}개, d = [${d.join(', ')}]`);
  for(let i=0;i<n;i++) M[i][i]=0; sync(); t.s('M[i][i] = 0;','대각선 M[i][i] ← 0 (행렬 하나는 곱할 게 없음)');
  for(let dg=1;dg<=n-1;dg++){ sync({diagonal:dg}); t.s('for(diagonal = 1',`diagonal = ${dg}: 행렬 ${dg+1}개짜리 구간들`);
   for(let i=1;i<=n-dg;i++){ const j=i+dg; sync({diagonal:dg,i,j}); t.h('t',MK,i-1,j-1); t.s('^j = i + diagonal;',`i = ${i}, j = ${j}: A${i} … A${j}`); let best=Infinity, bk=0;
    for(let k=i;k<=j-1;k++){ ops++; const a=M[i-1][k-1], b=M[k][j-1], c=d[i-1]*d[k]*d[j], v=a+b+c; const nb=v<best; if(nb){ best=v; bk=k; M[i-1][j-1]=v; }
     sync({diagonal:dg,i,j,k}); t.h('t',MK,i-1,k-1); t.h('t',MK,k,j-1); t.h('t',MK,i-1,j-1); t.h('a','d',i-1); t.h('a','d',k); t.h('a','d',j);
     t.s('M[i][j] = min(',`k = ${k}: (A${i}…A${k})(A${k+1}…A${j}) → M[${i}][${k}] + M[${k+1}][${j}] + d${i-1}·d${k}·d${j} = ${a} + ${b} + ${d[i-1]}·${d[k]}·${d[j]} = ${v}${nb?(k===i?' (첫 후보)':' → 지금까지 최소'):` (최소 ${best} 그대로)`}`);
     if(nb){ PP[i-1][j-1]=k; sync({diagonal:dg,i,j,k}); t.h('t',PK,i-1,j-1); t.s('P[i][j] = a value',`P[${i}][${j}] ← ${k}`); } } } }
  sync(); t.h('t',MK,0,n-1); t.s('return M[1][n];',`최소 곱셈 수 M[1][${n}] = ${M[0][n-1]} (k 검사 ${ops}번 = (n³ − n)/6)`);
  let out=''; const tb=mkTree(t);
  function ord(i,j,par,sd){ t.st.stk.push(`order(${i}, ${j})`); const id=tb.add(par,i===j?'A'+i:`${i}-${j}`); if(sd) tb.set(id,{sd}); tb.cur(id); V(t,{i,j}); t.s('void order',`order(${i}, ${j})`);
   if(i===j){ out+='A'+i; t.st.out=[out]; tb.set(id,{c:'sol'}); t.s('if (i == j) cout',`i = j = ${i} → "A${i}" 출력`); }
   else { t.s('if (i == j) cout',`i ≠ j → 나눔`); const k=PP[i-1][j-1]; V(t,{i,j,k}); t.h('t',PK,i-1,j-1); t.s('^k = P[i][j];',`k = P[${i}][${j}] = ${k} → (A${i}…A${k})(A${k+1}…A${j})`); tb.set(id,{s:'k='+k,c:'ok'});
    out+='('; t.st.out=[out]; t.s('cout << "(";','"(" 출력'); t.s('order(i,k);',`order(${i}, ${k})`); ord(i,k,id,'L'); tb.cur(id); V(t,{i,j,k}); t.s('order(k+1,j);',`order(${k+1}, ${j})`); ord(k+1,j,id,'R'); tb.cur(id); out+=')'; t.st.out=[out]; V(t,{i,j,k}); t.s('cout << ")";','")" 출력'); }
   t.st.stk.pop(); }
  ord(1,n,null); tb.cur(-1); V(t,{'M[1][n]':M[0][n-1]}); t.s('$END',`최적 순서: ${out}, 곱셈 ${M[0][n-1]}번`); },
 cpx:['Θ(n³) (k 검사 (n³ − n)/6번)','Θ(n²) (M, P)','order 출력 Θ(n)'],
 dg:['chain','dpdc'],
 va:{n:'행렬 개수',diagonal:'j − i (구간 길이 − 1)',i:'구간 시작 행렬',j:'구간 끝 행렬',k:'A_k와 A_{k+1} 사이에서 나눔','k 검사 횟수':'후보 k를 계산한 횟수','M[1][n]':'최소 곱셈 수'},
 key:['M[i][j] = A_i … A_j를 곱하는 최소 곱셈 수. A_i의 크기는 d[i−1] × d[i].','대각선(구간 길이) 순서로 채움: 짧은 구간의 답을 써서 긴 구간을 구함.','P[i][j]에 나누는 위치 k를 적고, order()가 재귀로 괄호를 출력.'],
 what:['여러 행렬을 곱할 때 괄호를 어떻게 칠지(곱셈 순서) 정해 곱셈 횟수를 최소로 만든다.'],
 syn:[['int M[1..n, 1..n]','1~n행, 1~n열 표 (교재 표기)'],['min(…)','k를 바꿔 가며 계산한 값 중 최소 (의사 코드)'],['cout << "A" << i','"A"와 i를 이어서 출력']],
 ez:[['M[i][i] = 0;','행렬 하나는 0번'],['^j = i + diagonal;','구간 끝'],['M[i][j] = min(','k에서 나누는 비용 = 왼쪽 + 오른쪽 + 마지막 곱'],['P[i][j] = a value','최소를 준 k 기록'],['^k = P[i][j];','어디서 나눴나']]});

add({id:'3-61',ch:3,pg:'p.61',name:'이진 탐색 트리 검색',en:'Search Binary Tree',code:'3-61',
 ex:P=>`키 [${P.keys.join(', ')}]를 이 순서로 넣은 BST에서 keyin = <b>${P.key}</b> 찾기`,
 params:[{k:'keys',t:'list',label:'넣는 순서대로 키 (숫자 또는 영어 단어)',min:1,max:12,words:true},{k:'key',t:'word',label:'찾을 키 keyin'}],
 presets:[['키가 있음 (7)',{keys:[10,5,15,3,7,12,18],key:7}],['교안 이름 예 (Ralph)',{keys:['Isabelle','Don','Ralph','Wally','Tom','Ursula'],key:'Ralph'}],['한쪽으로 치우친 트리',{keys:[3,5,7,10,12],key:12}],['키가 없음 (8) — 교재 가정 밖',{keys:[10,5,15,3,7,12,18],key:8}]],
 ps:[['void search','search(tree, keyin, p):','search(tree, keyin, p):'],['=p = tree;','  p ← 루트','  p ← tree'],['found = false;','  found ← false','  found ← false'],['while (!found)','  찾을 때까지 반복:','  while not found:'],[['if (p->key == keyin)','found = true;'],'    p의 키 = keyin 이면 found ← true','    if p.key = keyin: found ← true'],[['else if (keyin < p->key)','p = p->left;'],'    keyin이 작으면 p ← 왼쪽 자식','    else if keyin < p.key: p ← p.left'],['p = p->right;','    크면 p ← 오른쪽 자식','    else: p ← p.right']],
 run(t,P){ const tb=mkTree(t); const nodes=[]; const cmpK=(a,b)=>a<b?-1:a>b?1:0;
  for(const k of P.keys){ if(!nodes.length){ nodes.push({k,id:tb.add(null,String(k)),L:null,R:null}); continue; } let p=nodes[0];
   while(true){ const c=cmpK(k,p.k); if(c===0) break; const s=c<0?'L':'R'; if(p[s]===null){ const nd={k,id:tb.add(p.id,String(k)),L:null,R:null}; tb.set(nd.id,{sd:s}); nodes.push(nd); p[s]=nd; break; } p=p[s]; } }
  const key=P.key; let p=null, found, c=0; const show=()=>V(t,{keyin:key,'p (지금 노드)':p?p.k:(p===null&&found!==undefined?'NULL':undefined),found,'비교 횟수':c});
  show(); t.s('void search',`search 시작 — keyin = ${key}`);
  p=nodes[0]; tb.cur(p.id); show(); t.s('=p = tree;',`p ← 루트 (${p.k})`); found=false; show(); t.s('found = false;','found ← false');
  while(!found){ show(); t.s('while (!found)','아직 못 찾음 → 반복'); c++; tb.set(p.id,{c:'ok'});
   if(cmpK(p.k,key)===0){ show(); t.s('if (p->key == keyin)',`p의 키 ${p.k} = ${key} → 찾음`); found=true; tb.set(p.id,{c:'sol'}); show(); t.s('found = true;','found ← true'); break; }
   const dir=cmpK(key,p.k)<0?'L':'R'; t.s('else if (keyin < p->key)',`${key} ${dir==='L'?'<':'>'} ${p.k} → ${dir==='L'?'왼쪽':'오른쪽'}으로`); p=p[dir]; const an=dir==='L'?'p = p->left;':'p = p->right;';
   if(p===null){ tb.cur(-1); show(); t.s(an,'p ← NULL (그쪽에 자식이 없음). 다음 반복에서 p->key를 읽으면 오류 — 교재 코드는 keyin이 트리에 반드시 있다고 가정'); break; }
   tb.cur(p.id); show(); t.s(an,`p ← ${p.k}`); }
  if(found){ tb.best(p.id); t.s('$END',`찾음: 비교 ${c}번 = 깊이 ${c-1} + 1`); } else t.s('$END',`없음: 비교 ${c}번 뒤 NULL에 도달. 실제 프로그램이면 p == NULL 검사가 필요`); },
 cpx:['비교 횟수 = 찾는 키의 깊이 + 1','Θ(1)','트리 모양에 따라 Θ(lg n) (균형) ~ Θ(n) (한쪽으로 치우침)'],
 dg:['bstcard','obst'],
 va:{keyin:'찾는 키','p (지금 노드)':'지금 보고 있는 노드의 키',found:'찾았나 (true / false)','비교 횟수':'노드 키와 비교한 횟수'},
 key:['BST: 왼쪽 서브트리 < 루트 < 오른쪽 서브트리. 작으면 왼쪽, 크면 오른쪽으로 한 칸.','비교 횟수 = 깊이 + 1 → 같은 키라도 트리 모양에 따라 검색 시간이 다름.','교재 코드는 키가 반드시 있다고 가정 (없으면 p가 NULL이 됨). 마지막 프리셋에서 확인.'],
 what:['이진 탐색 트리에서 루트부터 키를 비교하며 왼쪽/오른쪽으로 내려가 원하는 키의 노드를 찾는다.'],
 syn:[['node_pointer','노드를 가리키는 포인터 (C++의 nodetype*)'],['p->key','p가 가리키는 노드의 key 칸'],['!found','found가 아님 (not)']],
 ez:[['=p = tree;','루트부터'],['if (p->key == keyin)','같으면 찾음'],['p = p->left;','작으면 왼쪽'],['p = p->right;','크면 오른쪽']]});

add({id:'3-69',ch:3,pg:'p.69',name:'최적 이진 탐색 트리',en:'Optimal Binary Search Tree',code:'3-69',
 ex:P=>`키 ${P.keys.map((k,i)=>`${k}(${fmt(P.p[i])})`).join(', ')} — 괄호 = 검색 확률 p. 평균 검색 시간이 최소인 BST를 만든다`,
 params:[{k:'keys',t:'list',label:'키 (정렬 순서, 영어 단어 가능)',min:1,max:6,words:true},{k:'p',t:'list',label:'확률 p (키와 같은 개수)',min:1,max:6,real:true}],
 presets:[['교안 예 (키 4개)',{keys:['Don','Isabelle','Ralph','Wally'],p:[3/8,3/8,1/8,1/8]}],['키 3개',{keys:['A','B','C'],p:[0.7,0.2,0.1]}],['확률이 모두 같음 (5개)',{keys:[1,2,3,4,5],p:[0.2,0.2,0.2,0.2,0.2]}]],
 check:P=>P.keys.length!==P.p.length?'키와 확률의 개수가 같아야 합니다.':(P.p.some(x=>!(x>=0))?'확률은 0 이상이어야 합니다.':''),
 ps:[['void optsearchtree','optsearchtree(n, p, minavg, R):','optsearchtree(n, p, minavg, R):'],[['for(i=1; i<=n; i++)','A[i][i-1] = 0;','A[i][i] = p[i];'],'  i = 1 … n: A[i][i−1] ← 0, A[i][i] ← p[i], R[i][i] ← i','  for i ← 1 to n: A[i][i−1] ← 0; A[i][i] ← p[i]; R[i][i] ← i'],['A[n+1][n] = 0;','  A[n+1][n] ← 0','  A[n+1][n] ← 0'],['for(diagonal=1','  diagonal = 1 … n−1:','  for diagonal ← 1 to n − 1:'],[['for(i=1; i <= n-diagonal','^j = i + diagonal;'],'    i = 1 … n − diagonal, j ← i + diagonal','    for i ← 1 to n − diagonal: j ← i + diagonal'],['A[i][j] = +∞;','      A[i][j] ← ∞','      A[i][j] ← ∞'],['for(k = i; k <= j; k++)','      루트 후보 k = i … j:','      for k ← i to j:'],['float cost','        cost ← A[i][k−1] + A[k+1][j] + (p[i] + … + p[j])','        cost ← A[i][k−1] + A[k+1][j] + Σ p[i..j]'],[['if(cost < A[i][j])','^A[i][j] = cost;','^R[i][j] = k;'],'        더 작으면 A[i][j] ← cost, R[i][j] ← k','        if cost < A[i][j]: A[i][j] ← cost; R[i][j] ← k'],['minavg = A[1][n];','  minavg ← A[1][n]','  minavg ← A[1][n]'],
  ['node_pointer tree','tree(i, j):   // R로 실제 트리 만들기','tree(i, j):'],['^k = R[i][j];','  k ← R[i][j]','  k ← R[i][j]'],[['if(k==0)','return NULL;'],'  k = 0 이면 NULL','  if k = 0: return NULL'],[['p = new nodetype;','p -> key = key[k];'],'  새 노드 p, 키 ← key[k]','  p ← new node(key[k])'],['p -> left = tree','  p.left ← tree(i, k−1)','  p.left ← tree(i, k − 1)'],['p -> right = tree','  p.right ← tree(k+1, j)','  p.right ← tree(k + 1, j)'],['=return p;','  p 반환','  return p']],
 run(t,P){ const keys=P.keys, p=[0,...P.p], n=keys.length; const AK='A[i][j] (평균 검색 시간)', RK='R[i][j] (루트)';
  const A=[...Array(n+2)].map((_,i)=>[...Array(n+1)].map((_,j)=>i>=1&&j>=i-1?'':null)), R=A.map(r=>r.slice()); let i, j, k;
  const sync=o=>{ const rl=[...Array(n+2).keys()].map(String), cl=[...Array(n+1).keys()].map(String); t.st.t[AK]={rl:rl.slice(1),cl,v:A.slice(1).map(r=>r.slice())}; t.st.t[RK]={rl:rl.slice(1),cl,v:R.slice(1).map(r=>r.slice())};
   setA(t,'key',keys,1); setA(t,'p',P.p,1); V(t,Object.assign({n},o||{})); };
  const fA=(a,b)=>t.h('t',AK,a-1,b), fR=(a,b)=>t.h('t',RK,a-1,b);
  sync(); t.s('void optsearchtree',`optsearchtree 시작 — 키 ${n}개`); t.s('float A[1..n+1]',`표 A[1..${n+1}][0..${n}], R도 같은 모양 (빗금 = 쓰지 않는 칸)`);
  for(i=1;i<=n;i++){ A[i][i-1]=0; R[i][i-1]=0; A[i][i]=p[i]; R[i][i]=i; sync({i}); fA(i,i-1); fA(i,i); fR(i,i); t.s('for(i=1; i<=n; i++)',`i = ${i}: 빈 트리 A[${i}][${i-1}] = 0, 키 하나 A[${i}][${i}] = p${i} = ${fmt(p[i])}, 루트 R[${i}][${i}] = ${i}`); }
  A[n+1][n]=0; R[n+1][n]=0; sync(); fA(n+1,n); t.s('A[n+1][n] = 0;',`A[${n+1}][${n}] ← 0 (k = j일 때 쓰는 빈 오른쪽 트리)`);
  for(let dg=1;dg<=n-1;dg++){ sync({diagonal:dg}); t.s('for(diagonal=1',`diagonal = ${dg}: 키 ${dg+1}개짜리 구간`);
   for(i=1;i<=n-dg;i++){ j=i+dg; const sp=p.slice(i,j+1).reduce((a,b)=>a+b,0); sync({diagonal:dg,i,j}); fA(i,j); t.s('^j = i + diagonal;',`구간 [${i}..${j}] = ${keys.slice(i-1,j).join(', ')} (확률 합 ${fmt(sp)})`);
    A[i][j]=INF; sync({diagonal:dg,i,j}); fA(i,j); t.s('A[i][j] = +∞;',`A[${i}][${j}] ← ∞`);
    for(k=i;k<=j;k++){ const a=A[i][k-1], b=A[k+1][j], cost=a+b+sp; sync({diagonal:dg,i,j,k,cost}); fA(i,k-1); fA(k+1,j); fA(i,j);
     t.s('float cost',`루트 = ${keys[k-1]} (k = ${k}): A[${i}][${k-1}] + A[${k+1}][${j}] + ${fmt(sp)} = ${fmt(a)} + ${fmt(b)} + ${fmt(sp)} = ${fmt(cost)}`);
     if(cost<A[i][j]-1e-12){ const old=A[i][j]; A[i][j]=cost; R[i][j]=k; sync({diagonal:dg,i,j,k,cost}); fA(i,j); fR(i,j); t.s('^R[i][j] = k;',`${fmt(cost)} < ${fmt(old)} → A[${i}][${j}] ← ${fmt(cost)}, R[${i}][${j}] ← ${k}`); }
     else t.s('if(cost < A[i][j])',`${fmt(cost)} ≥ ${fmt(A[i][j])} → 그대로`); } } }
  i=j=k=undefined; sync({minavg:A[1][n]}); fA(1,n); t.s('minavg = A[1][n];',`최소 평균 검색 시간 = A[1][${n}] = ${fmt(A[1][n])}`);
  const tb=mkTree(t);
  function tr(a,b,par,sd){ t.st.stk.push(`tree(${a}, ${b})`); const kk=a<=n+1&&b>=0&&R[a]?R[a][b]:0; V(t,{i:a,j:b,k:kk}); t.s('node_pointer tree',`tree(${a}, ${b})`); fR(a,b); t.s('^k = R[i][j];',`k = R[${a}][${b}] = ${kk}`);
   if(!kk){ t.s('return NULL;','k = 0 → 빈 트리 (NULL)'); t.st.stk.pop(); return; }
   t.s('if(k==0)','k ≠ 0 → 노드 만들기'); const id=tb.add(par,String(keys[kk-1]),'',''); if(sd) tb.set(id,{sd}); tb.cur(id); tb.set(id,{c:'ok'}); t.s('p = new nodetype;',`노드 ${keys[kk-1]} 생성`);
   t.s('p -> left = tree',`왼쪽 = tree(${a}, ${kk-1})`); tr(a,kk-1,id,'L'); tb.cur(id); V(t,{i:a,j:b,k:kk}); t.s('p -> right = tree',`오른쪽 = tree(${kk+1}, ${b})`); tr(kk+1,b,id,'R'); tb.cur(id); V(t,{i:a,j:b,k:kk}); t.s('=return p;',`${keys[kk-1]} 서브트리 완성`); t.st.stk.pop(); }
  tr(1,n,null); tb.cur(-1); V(t,{minavg:A[1][n]}); t.s('$END',`최적 BST 완성 (루트 ${keys[R[1][n]-1]}), 평균 검색 시간 ${fmt(A[1][n])}`); },
 cpx:['Θ(n³)','Θ(n²) (A, R)','tree() 재구성 Θ(n)'],
 dg:['obst','bstcard','dpdc'],
 va:{n:'키 개수',diagonal:'j − i',i:'구간 시작',j:'구간 끝',k:'루트 후보',cost:'k를 루트로 했을 때 평균 검색 시간',minavg:'최소 평균 검색 시간 A[1][n]'},
 key:['A[i][j] = 키 i … j로 만든 최적 BST의 평균 검색 시간. R[i][j] = 그때의 루트.','루트 k를 고르면 왼쪽 [i..k−1], 오른쪽 [k+1..j]가 되고, 모든 키가 한 칸씩 깊어지므로 확률 합을 더함.','대각선 순서로 Θ(n³). tree()가 R을 따라 실제 트리를 만듦.'],
 what:['키마다 검색 확률이 주어질 때, 평균 검색 시간이 가장 작은 이진 탐색 트리를 동적계획으로 찾는다.'],
 syn:[['float& minavg','참조 매개변수 (결과)'],['p = new nodetype;','새 노드를 메모리(힙)에 만듦'],['p -> left = tree(i, k-1);','왼쪽 자식 = 재귀로 만든 서브트리']],
 ez:[['A[i][i] = p[i];','키 하나면 비교 1번 × 확률'],['float cost','k를 루트로 했을 때 비용'],['^R[i][j] = k;','최적 루트 기록'],['p -> left = tree','왼쪽 서브트리'],['p -> right = tree','오른쪽 서브트리']]});

const TSP_W = [[0,2,9,INF],[1,0,6,4],[INF,7,0,8],[6,3,INF,0]];
add({id:'3-85',ch:3,pg:'p.85',name:'외판원 문제 (DP)',en:'Traveling Salesperson (DP)',code:'3-85',
 ex:P=>`정점 ${P.W.length}개. D[i][A] = vi에서 출발해 A의 도시를 모두 한 번씩 들르고 v1로 돌아가는 최소 비용`,
 params:[{k:'W',t:'mat',label:'인접 행렬 W (∞ 또는 inf = 간선 없음)'}],
 presets:[['교안 예 (정점 4개)',{W:TSP_W}],['정점 5개',{W:[[0,3,1,5,8],[3,0,6,7,9],[1,6,0,4,2],[5,7,4,0,3],[8,9,2,3,0]]}]],
 check:P=>{ const n=P.W.length; if(n<3||n>5) return '정점 수는 3~5로 해 주세요.'; if(P.W.some(r=>r.length!==n)) return 'W는 정사각 행렬이어야 합니다.'; return ''; },
 ps:[['void travel','travel(n, W, P, minlength):','travel(n, W, P, minlength):'],['D[i][∅] = W[i][1];','  i = 2 … n: D[i][∅] ← W[i][1]','  for i ← 2 to n: D[i][∅] ← W[i][1]'],['for(k=1; k <= n-2','  k = 1 … n−2 (집합 크기):','  for k ← 1 to n − 2:'],['for(all subsets','    원소 k개인 부분집합 A ⊆ V − {v1}마다:','    for each A ⊆ V − {v1}, |A| = k:'],['for(i such that','      i ≠ 1, vi ∉ A 마다:','      for each i ≠ 1, vi ∉ A:'],['D[i][A] = min','        D[i][A] ← min_{vj∈A}(W[i][j] + D[j][A − {vj}])','        D[i][A] ← min_{j∈A}(W[i][j] + D[j][A − {vj}])'],['P[i][A] = value','        P[i][A] ← 최소를 준 j','        P[i][A] ← argmin j'],['D[1][V-{v1}] = min','  D[1][V−{v1}] ← min_{2≤j≤n}(W[1][j] + D[j][V − {v1, vj}])','  D[1][V − {v1}] ← min_j(W[1][j] + D[j][V − {v1, vj}])'],['P[1][V-{v1}] = value','  P[1][V−{v1}] ← 최소를 준 j','  P[1][V − {v1}] ← argmin j'],['minlength = D[1][V-{v1}];','  minlength ← D[1][V − {v1}]','  minlength ← D[1][V − {v1}]']],
 run(t,P){ const W=[[],...P.W.map(r=>[0,...r])], n=P.W.length; const rest=[...Array(n-1)].map((_,q)=>q+2); const subs=[];
  for(let m=0;m<(1<<(n-1));m++){ const A=rest.filter((_,q)=>m>>q&1); subs.push(A); }   subs.sort((a,b)=>a.length-b.length||(a.join(',')<b.join(',')?-1:a.join(',')>b.join(',')?1:0));
  const col=A=>subs.findIndex(s=>s.join()===A.join()); const D=[...Array(n)].map(()=>Array(subs.length).fill('')), PP=D.map(r=>r.slice());
  subs.forEach((A,c)=>{ for(let i=1;i<=n;i++){ const ok=i===1?A.length===n-1:!A.includes(i)&&A.length<n-1; if(!ok){ D[i-1][c]=null; PP[i-1][c]=null; } } });
  const DK='D[i][A]', PK='P[i][A] (다음에 갈 정점)', L=lab1(n).map(x=>'v'+x), CL=subs.map(subName);
  const ed=[]; P.W.forEach((r,i)=>r.forEach((w,j)=>{ if(i!==j&&w<INF) ed.push([i+1,j+1,w]); })); mkGraph(t,circ(n),ed,true); const g=t.st.g;
  const sync=o=>{ t.st.t[DK]={rl:L,cl:CL,v:D.map(r=>r.slice())}; t.st.t[PK]={rl:L,cl:CL,v:PP.map(r=>r.slice())}; V(t,Object.assign({n},o||{})); };
  sync(); t.s('void travel',`travel 시작 — 정점 ${n}개, 열 = v1을 뺀 집합의 부분집합 ${subs.length}개`); t.s('number D[1..n]','표 D, P 준비 (빗금 = 정의되지 않는 칸: vi ∈ A 등)');
  for(let i=2;i<=n;i++){ D[i-1][0]=W[i][1]; g.nc={[i]:'cmp',1:'in'}; sync({i}); t.h('t',DK,i-1,0); t.s('D[i][∅] = W[i][1];',`D[${i}][∅] = W[${i}][1] = ${fmt(W[i][1])} (v${i}에서 바로 v1으로)`); }
  for(let k=1;k<=n-2;k++){ g.nc={}; sync({k}); t.s('for(k=1; k <= n-2',`k = ${k}: 원소 ${k}개인 집합 A`);
   for(const A of subs.filter(s=>s.length===k)){ const c=col(A); sync({k,A:subName(A)}); t.s('for(all subsets',`A = ${subName(A)}`);
    for(let i=2;i<=n;i++){ if(A.includes(i)) continue; let best=INF, bj=0; const parts=[];
     for(const j of A){ const B=A.filter(x=>x!==j), v=W[i][j]+D[j-1][col(B)]; parts.push(`v${j}: W[${i}][${j}] + D[${j}][${subName(B)}] = ${fmt(W[i][j])} + ${fmt(D[j-1][col(B)])} = ${v>=INF?'∞':v}`); if(v<best){ best=v; bj=j; } }
     D[i-1][c]=best>=INF?INF:best; g.nc={[i]:'cmp'}; A.forEach(x=>g.nc[x]='path'); g.nc[1]='in'; sync({k,A:subName(A),i}); t.h('t',DK,i-1,c); A.forEach(j=>t.h('t',DK,j-1,col(A.filter(x=>x!==j))));
     t.s('D[i][A] = min',`D[${i}][${subName(A)}] = min(${parts.join(' ; ')}) = ${fmt(D[i-1][c])}`);
     PP[i-1][c]=bj||'-'; sync({k,A:subName(A),i}); t.h('t',PK,i-1,c); t.s('P[i][A] = value',bj?`P[${i}][${subName(A)}] ← ${bj} (v${i} 다음엔 v${bj}로)`:'갈 수 있는 길이 없음 (∞)'); } } }
  const full=rest, cF=col(full); let best=INF, bj=0; const parts=[];
  for(const j of full){ const B=full.filter(x=>x!==j), v=W[1][j]+D[j-1][col(B)]; parts.push(`v${j}: ${fmt(W[1][j])} + ${fmt(D[j-1][col(B)])} = ${v>=INF?'∞':v}`); if(v<best){ best=v; bj=j; } }
  D[0][cF]=best>=INF?INF:best; g.nc={1:'cmp'}; sync(); t.h('t',DK,0,cF); t.s('D[1][V-{v1}] = min',`D[1][${subName(full)}] = min(${parts.join(' ; ')}) = ${fmt(D[0][cF])}`);
  PP[0][cF]=bj||'-'; sync(); t.h('t',PK,0,cF); t.s('P[1][V-{v1}] = value',`P[1][${subName(full)}] ← ${bj}`);
  V(t,{n,minlength:D[0][cF]}); t.s('minlength = D[1][V-{v1}];',`minlength = ${fmt(D[0][cF])}`);
  if(bj){ const tour=[1]; let cur=1, A=full.slice(); g.nc={1:'in'}; g.ec={};
   while(A.length){ const nx=PP[cur-1][col(A)]; if(!nx||nx==='-') break; g.ec[ek(true,cur,nx)]='tree'; g.nc[nx]='in'; t.h('t',PK,cur-1,col(A)); tour.push(nx); A=A.filter(x=>x!==nx); cur=nx; sync({minlength:D[0][cF]}); t.s('minlength = D[1][V-{v1}];',`경로 복원: P를 따라 다음 정점 v${nx} → 지금까지 ${tour.map(x=>'v'+x).join(' → ')}`); }
   g.ec[ek(true,cur,1)]='tree'; tour.push(1); sync({minlength:D[0][cF]}); t.s('$END',`최적 일주: ${tour.map(x=>'v'+x).join(' → ')}, 길이 ${fmt(D[0][cF])}`); }
  else t.s('$END','해밀턴 회로가 없음 (minlength = ∞)'); },
 cpx:['Θ(n² 2ⁿ)','Θ(n 2ⁿ) (D, P)','모든 순서를 보는 (n − 1)!보다 훨씬 적음 (n = 20이면 약 4억 vs 10¹⁷)'],
 dg:['tspdp','dpdc','graph'],
 va:{n:'정점(도시) 수',k:'집합 A의 원소 수',A:'아직 들를 도시 집합',i:'출발 도시',minlength:'최적 일주 길이'},
 key:['D[vi][A] = vi에서 A의 도시를 한 번씩 다 들르고 v1로 돌아가는 최소 비용.','D[vi][∅] = W[i][1]에서 시작해 |A| = 1, 2, …, n − 2 순서로 채우고 마지막에 D[v1][V − {v1}].','P를 따라가면 최적 경로가 복원됨. 시간 Θ(n²2ⁿ) — 여전히 지수지만 전수조사보다 훨씬 빠름.'],
 what:['모든 도시를 한 번씩 방문하고 출발점으로 돌아오는 최단 일주 경로를 부분집합 단위의 표로 계산한다.'],
 syn:[['A⊆V-{v1}','v1을 뺀 정점 집합의 부분집합'],['min(j:vj∈A)(…)','A에 있는 j를 바꿔 가며 계산한 값 중 최소'],['A-{vj}','A에서 vj를 뺀 집합']],
 ez:[['D[i][∅] = W[i][1];','더 들를 곳 없음 → 바로 v1로'],['D[i][A] = min','다음 도시 j를 골라 보고 가장 싼 것'],['P[i][A] = value','고른 j 기록'],['minlength = D[1][V-{v1}];','v1에서 시작하는 전체 답']]});
