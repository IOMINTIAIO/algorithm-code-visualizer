/* ===== 2장: 분할정복 (+ 행렬 곱셈) ===== */
const SORT_P = [['교안 그림 예 (8개)',{S:[27,10,12,20,25,13,15,22]}],['역순 8개',{S:[8,7,6,5,4,3,2,1]}],['이미 정렬',{S:[1,2,3,4,5,6,7,8]}],['홀수 개 (7개)',{S:[5,3,8,1,9,2,7]}]];

add({id:'2-53',ch:2,pg:'p.53',name:'행렬 곱셈 (표준)',en:'Matrix Multiplication',code:'2-53',
 ex:P=>`${P.A.length}×${P.A.length} 행렬 곱 C = A × B. C[i][j] = A의 i행 · B의 j열`,
 params:[{k:'A',t:'mat',label:'행렬 A (행은 줄바꿈 또는 ;)'},{k:'B',t:'mat',label:'행렬 B'}],
 presets:[['2×2 예',{A:[[2,3],[4,1]],B:[[5,7],[6,8]]}],['3×3 예',{A:[[1,2,3],[4,5,6],[7,8,9]],B:[[1,0,2],[0,1,0],[1,0,1]]}]],
 check:P=>{ const n=P.A.length; if(n<1||n>4) return 'n은 1~4로 해 주세요.'; if(P.B.length!==n||[...P.A,...P.B].some(r=>r.length!==n)) return 'A와 B는 같은 크기의 정사각 행렬이어야 합니다.'; if([...P.A,...P.B].flat().some(x=>x>=INF)) return '∞는 쓸 수 없습니다.'; return ''; },
 ps:[['void matrixmult','matrixmult(n, A, B, C):','matrixmult(n, A, B, C):'],['for (i = 1','  i = 1 … n:','  for i ← 1 to n:'],['for (j = 1','    j = 1 … n:','    for j ← 1 to n:'],['C[i][j] = 0;','      C[i][j] ← 0','      C[i][j] ← 0'],['for (k = 1','      k = 1 … n:','      for k ← 1 to n:'],['C[i][j] = C[i][j] +','        C[i][j] ← C[i][j] + A[i][k] × B[k][j]','        C[i][j] ← C[i][j] + A[i][k]·B[k][j]']],
 run(t,P){ const A=P.A, B=P.B, n=A.length, C=[...Array(n)].map(()=>Array(n).fill('')), L=lab1(n); let mul=0;
  const sync=(i,j,k)=>{ t.st.t['A']={rl:L,cl:L,v:A.map(r=>r.slice())}; t.st.t['B']={rl:L,cl:L,v:B.map(r=>r.slice())}; t.st.t['C']={rl:L,cl:L,v:C.map(r=>r.slice())}; V(t,{n,i,j,k,'곱셈 횟수':mul}); };
  sync(); t.s('void matrixmult',`${n}×${n} 행렬 곱 시작`);
  for(let i=1;i<=n;i++){ sync(i); t.s('for (i = 1',`i = ${i}: C의 ${i}행을 만든다`);
   for(let j=1;j<=n;j++){ sync(i,j); t.s('for (j = 1',`j = ${j}: C[${i}][${j}] = A의 ${i}행 · B의 ${j}열`);
    C[i-1][j-1]=0; sync(i,j); t.h('t','C',i-1,j-1); t.s('C[i][j] = 0;',`C[${i}][${j}] ← 0`);
    for(let k=1;k<=n;k++){ const a=A[i-1][k-1], b=B[k-1][j-1], old=C[i-1][j-1]; C[i-1][j-1]=old+a*b; mul++; sync(i,j,k); t.h('t','A',i-1,k-1); t.h('t','B',k-1,j-1); t.h('t','C',i-1,j-1);
     t.s('C[i][j] = C[i][j] +',`k = ${k}: C[${i}][${j}] = ${old} + A[${i}][${k}] × B[${k}][${j}] = ${old} + ${a}×${b} = ${C[i-1][j-1]}`); } } }
  sync(); t.s('$END',`끝: 곱셈 ${mul}번 = n³ = ${n**3}`); },
 cpx:['T(n) = n³ (곱셈 횟수, every-case) ∈ Θ(n³)','Θ(n²) (결과 C)','Strassen 방법은 Θ(n^2.81) (교안 2장 참고)'],
 dg:['order','anal'],
 va:{n:'행렬 크기 (n × n)',i:'만드는 C의 행',j:'만드는 C의 열',k:'곱해서 더하는 짝 번호 (A의 열 = B의 행)','곱셈 횟수':'기본 연산(곱셈) 횟수'},
 key:['C[i][j] = Σ A[i][k] × B[k][j] (k = 1 … n). 3중 반복.','곱셈 횟수 T(n) = n³ → every-case Θ(n³).','청록 칸 = 지금 곱하는 A[i][k]와 B[k][j].'],
 what:['두 n×n 행렬을 정의대로 곱한다: C의 각 칸은 A의 한 행과 B의 한 열을 짝지어 곱해 더한 값.'],
 syn:[['const number A[][]','2차원 배열 (행렬). const = 바꾸지 않는 입력'],['C[i][j]','i행 j열 칸']],
 ez:[['C[i][j] = 0;','이 칸의 합을 0에서 시작'],['C[i][j] = C[i][j] +','짝 하나를 곱해 누적']]});

add({id:'2-5',ch:2,pg:'p.5',name:'이진 탐색 (재귀)',en:'Binary Search (recursive)',code:'2-5',
 ex:P=>`location(1, ${P.S.length}) — 정렬된 S에서 x = <b>${P.x}</b>. x와 S는 전역 변수라 매개변수는 low, high뿐`,
 params:[LISTP('S','정렬된 배열 S',40),{k:'x',t:'num',label:'찾을 값 x'}], presets:BIN_P, check:P=>isSorted(P.S)?'':'이진 탐색은 S가 오름차순으로 정렬되어 있어야 합니다.',
 ps:[['index location','location(low, high):','location(low, high):'],['if (low > high)','  low > high 이면 0 (없음)','  if low > high: return 0'],['mid = ⎣','  아니면 mid ← ⌊(low + high) / 2⌋','  else: mid ← ⌊(low + high) / 2⌋'],[['if (x == S[mid])','return mid;'],'    x = S[mid] → mid 반환','    if x = S[mid]: return mid'],[['else if (x < S[mid])','return location(low'],'    x < S[mid] → location(low, mid − 1) 반환','    else if x < S[mid]: return location(low, mid − 1)'],['return location(mid+1','    x > S[mid] → location(mid + 1, high) 반환','    else: return location(mid + 1, high)'],['locationout =','호출: locationout ← location(1, n)','locationout ← location(1, n)']],
 run(t,P){ const S=[0,...P.S], n=P.S.length, x=P.x; let c=0;
  const sync=(low,high,mid,cls)=>{ setA(t,'S',P.S,1,{ptr:ptrs(n,1,[[low,'low'],[mid,'mid'],[high,'high']]),rng:low!==undefined?[low,high]:null,cls:cls||{}}); };
  sync(); V(t,{n,x}); t.s('locationout =',`location(1, ${n}) 호출로 시작`);
  function loc(low,high){ t.st.stk.push(`location(${low}, ${high})`); sync(low,high); V(t,{low,high,x,'비교 횟수':c});
   t.s('index location',`location(${low}, ${high}) — S[${low}..${high}]에서 찾기 (재귀 깊이 ${t.st.stk.length})`); let r;
   if(low>high){ t.s('if (low > high)',`low ${low} > high ${high} → 구간이 빔`); r=0; t.s('return 0;','0 반환 (못 찾음)'); }
   else { t.s('if (low > high)',`low ${low} ≤ high ${high} → else`); const mid=Math.floor((low+high)/2); c++; sync(low,high,mid,{[mid]:'cmp'}); V(t,{low,high,mid,x,'비교 횟수':c}); t.h('v','mid');
    t.s('mid = ⎣',`mid = ⌊(${low} + ${high}) / 2⌋ = ${mid}, S[${mid}] = ${S[mid]}`);
    if(x===S[mid]){ sync(low,high,mid,{[mid]:'hit'}); t.s('if (x == S[mid])',`x = S[${mid}] → 찾음`); r=mid; t.s('return mid;',`${mid} 반환`); }
    else if(x<S[mid]){ t.s('else if (x < S[mid])',`x ${x} < ${S[mid]} → 왼쪽 반 [${low}..${mid-1}]만 보면 됨`); t.s('return location(low',`location(${low}, ${mid-1}) 호출`); r=loc(low,mid-1); sync(low,high,mid); V(t,{low,high,mid,x,'비교 횟수':c}); t.s('return location(low',`아래 호출이 돌려준 값(${r})을 그대로 반환 (꼬리 재귀: 돌아와서 할 일이 없음)`); }
    else { t.s('return location(mid+1',`x ${x} > ${S[mid]} → 오른쪽 반 [${mid+1}..${high}], location(${mid+1}, ${high}) 호출`); r=loc(mid+1,high); sync(low,high,mid); V(t,{low,high,mid,x,'비교 횟수':c}); t.s('return location(mid+1',`아래 호출이 돌려준 값(${r})을 그대로 반환 (꼬리 재귀)`); } }
   t.st.stk.pop(); return r; }
  const r=loc(1,n); sync(undefined,undefined,undefined,r?{[r]:'hit'}:{}); V(t,{locationout:r,'비교 횟수':c});
  t.s('locationout =',`locationout = ${r}${r?'':' (없음)'}. 비교 ${c}번 — 반복판 binsearch와 같음`); },
 cpx:['W(n) = ⌊lg n⌋ + 1 ∈ Θ(lg n)','Θ(lg n) (재귀 스택)','꼬리 재귀라 반복문으로 바꾸면 공간 Θ(1)'],
 dg:['dc','search2'],
 va:{n:'S의 원소 수',x:'찾는 값 (전역)',low:'이 호출의 구간 왼쪽 끝',high:'이 호출의 구간 오른쪽 끝',mid:'가운데 칸','비교 횟수':'x와 S[mid] 비교 횟수',locationout:'최종 답'},
 key:['분할정복으로 본 이진 탐색: 분할(가운데 기준 절반) → 정복(한쪽 반만 재귀) → 통합 없음.','x, S는 바뀌지 않으므로 전역으로 두고 low, high만 넘김 (재귀 호출마다 복사 안 함).','꼬리 재귀: 재귀 호출 결과를 그대로 반환만 함 → 반복문(1.5)으로 쉽게 바꿀 수 있음.'],
 what:['이진 탐색을 재귀 함수로 쓴 판. 찾는 값이 있을 수 있는 절반 구간에 대해 자기 자신을 다시 호출한다.'],
 syn:[['⎣(low + high) / 2⎦','바닥 함수: 소수점 아래 버림'],['index location(index low, index high)','반환형 index, 매개변수 low·high'],['locationout = location(1, n);','처음 호출 (main 쪽)']],
 ez:[['if (low > high)','구간이 비었으면 없음'],['mid = ⎣','가운데 칸'],['return location(low','왼쪽 반에서 다시 찾음'],['return location(mid+1','오른쪽 반에서 다시 찾음']]});

add({id:'2-16',ch:2,pg:'p.16',name:'합병 정렬',en:'Mergesort',code:'2-16',
 ex:P=>`S = [${P.S.join(', ')}]. 위 그림 = 재귀 호출(나눈 배열), 정렬이 끝난 칸은 초록`,
 params:[LISTP('S','배열 S',12)], presets:SORT_P,
 ps:[['void mergesort','mergesort(n, S):','mergesort(n, S):'],['if (n > 1)','  n > 1 이면:','  if n > 1:'],['const int h','    h ← ⌊n/2⌋, m ← n − h','    h ← ⌊n/2⌋; m ← n − h'],[['copy S[1] through','copy S[h+1]'],'    U ← S[1..h], V ← S[h+1..n] 복사','    U ← S[1..h]; V ← S[h+1..n]'],['mergesort(h, U);','    mergesort(h, U)   // 왼쪽 반 정렬','    mergesort(h, U)'],['mergesort(m, V);','    mergesort(m, V)   // 오른쪽 반 정렬','    mergesort(m, V)'],['merge(h, m, U, V, S);','    merge(h, m, U, V, S)   // 합치기','    merge(h, m, U, V, S)'],
  ['void merge(','merge(h, m, U, V, S):','merge(h, m, U, V, S):'],['i = 1; j = 1; k = 1;','  i, j, k ← 1','  i ← 1; j ← 1; k ← 1'],['while (i <= h','  U와 V 모두 남은 동안:','  while i ≤ h and j ≤ m:'],[['if (U[i] < V[j])','S[k] = U[i];','=i++;'],'    U[i] < V[j] 이면 S[k] ← U[i], i++','    if U[i] < V[j]: S[k] ← U[i]; i ← i + 1'],[['S[k] = V[j];','=j++;'],'    아니면 S[k] ← V[j], j++','    else: S[k] ← V[j]; j ← j + 1'],['=k++;','    k++','    k ← k + 1'],[['if (i > h)','copy V[j] through'],'  U를 다 썼으면 V의 나머지를 S 뒤에 복사','  if i > h: S[k..h+m] ← V[j..m]'],['copy U[i] through','  아니면 U의 나머지를 복사','  else: S[k..h+m] ← U[i..h]']],
 run(t,P){ const sg=mkSeg(t); let cmp=0, calls=0;
  function ms(S,par,nm){ const n=S.length; calls++; const id=sg.add(par,S,nm); sg.cur(id); t.st.stk.push(`mergesort(${n}, ${nm})`);
   const show=(o={})=>{ t.st.a={}; setA(t,'S (이 호출)',o.S||S,1,o.So||{}); if(o.U) setA(t,'U',o.U,1,o.Uo||{}); if(o.V) setA(t,'V',o.V,1,o.Vo||{}); };
   show(); V(t,{n,'비교 횟수':cmp}); t.s('void mergesort',`mergesort(${n}) 호출 — [${S.join(', ')}]`);
   if(n<=1){ t.s('if (n > 1)',`n = ${n} → 원소가 하나뿐이라 이미 정렬됨. 할 일 없음`); sg.set(id,{c:'done'}); t.st.stk.pop(); return S; }
   t.s('if (n > 1)',`n = ${n} > 1 → 반으로 나눈다`); const h=Math.floor(n/2), m=n-h; V(t,{n,h,m,'비교 횟수':cmp}); t.s('const int h',`h = ⌊${n}/2⌋ = ${h}, m = ${n} − ${h} = ${m}`);
   const U=S.slice(0,h), Vv=S.slice(h); show({U}); t.s('copy S[1] through',`U ← S[1..${h}] = [${U.join(', ')}] (새 배열에 복사)`); show({U,V:Vv}); t.s('copy S[h+1]',`V ← S[${h+1}..${n}] = [${Vv.join(', ')}]`);
   t.s('mergesort(h, U);','왼쪽 반 U를 정렬하러 재귀 호출'); const Us=ms(U,id,'U'); sg.cur(id); show({U:Us,Uo:{cls:Object.fromEntries(Us.map((_,q)=>[q+1,'done']))},V:Vv}); V(t,{n,h,m,'비교 횟수':cmp});
   t.s('mergesort(m, V);',`U = [${Us.join(', ')}] 정렬 끝 → 이제 오른쪽 반 V를 정렬하러 호출`); const Vs=ms(Vv,id,'V'); sg.cur(id);
   const dn=a=>({cls:Object.fromEntries(a.map((_,q)=>[q+1,'done']))}); show({U:Us,Uo:dn(Us),V:Vs,Vo:dn(Vs)}); V(t,{n,h,m,'비교 횟수':cmp});
   t.s('merge(h, m, U, V, S);',`V = [${Vs.join(', ')}] 정렬 끝 → 정렬된 두 반을 S로 합병`);
   const R=S.slice(); let i=1,j=1,k=1; t.st.stk.push(`merge(${h}, ${m}, U, V, S)`);
   const sh=(f)=>{ const uc={},vc={},sc={}; for(let q=1;q<i;q++) uc[q]='done'; for(let q=1;q<j;q++) vc[q]='done'; for(let q=1;q<k;q++) sc[q]='done'; if(f) Object.assign(f.u?uc:{},f.u||{}), Object.assign(vc,f.v||{});
     show({S:R,So:{ptr:ptrs(n,1,[[k,'k']]),cls:sc},U:Us,Uo:{ptr:ptrs(h,1,[[i,'i']]),cls:Object.assign(uc,(f&&f.u)||{})},V:Vs,Vo:{ptr:ptrs(m,1,[[j,'j']]),cls:vc}}); V(t,{h,m,i,j,k,'비교 횟수':cmp}); };
   sh(); t.s('void merge(',`merge: 정렬된 U와 V를 앞에서부터 비교하며 S에 차례로 넣는다`); t.s('i = 1; j = 1; k = 1;','i, j, k ← 1 (세 배열의 맨 앞)');
   while(i<=h&&j<=m){ sh(); t.s('while (i <= h',`i ${i} ≤ ${h} 이고 j ${j} ≤ ${m} → 둘 다 남음`); cmp++;
    if(Us[i-1]<Vs[j-1]){ sh({u:{[i]:'cmp'},v:{[j]:'cmp'}}); t.h('a','U',i); t.h('a','V',j); t.s('if (U[i] < V[j])',`U[${i}] = ${Us[i-1]} < V[${j}] = ${Vs[j-1]} → U 쪽이 작음`);
     R[k-1]=Us[i-1]; sh(); t.h('a','S (이 호출)',k); t.s('S[k] = U[i];',`S[${k}] ← ${Us[i-1]}`); i++; sh(); t.s('=i++;',`i → ${i}`); }
    else { sh({u:{[i]:'cmp'},v:{[j]:'cmp'}}); t.h('a','U',i); t.h('a','V',j); t.s('if (U[i] < V[j])',`U[${i}] = ${Us[i-1]} ≥ V[${j}] = ${Vs[j-1]} → else (V 쪽)`);
     R[k-1]=Vs[j-1]; sh(); t.h('a','S (이 호출)',k); t.s('S[k] = V[j];',`S[${k}] ← ${Vs[j-1]}`); j++; sh(); t.s('=j++;',`j → ${j}`); }
    k++; sh(); t.s('=k++;',`k → ${k}`); }
   sh(); t.s('while (i <= h', i>h?`i ${i} > h ${h} → U를 다 씀, 반복 끝`:`j ${j} > m ${m} → V를 다 씀, 반복 끝`);
   if(i>h){ t.s('if (i > h)','i > h → V의 남은 것을 S 뒤에 그대로'); while(j<=m){ R[k-1]=Vs[j-1]; j++; k++; } sh(); t.s('copy V[j] through',`복사 끝 → S = [${R.join(', ')}] (비교 없이)`); }
   else { t.s('if (i > h)','i ≤ h → else: U의 남은 것을 S 뒤에'); while(i<=h){ R[k-1]=Us[i-1]; i++; k++; } sh(); t.s('copy U[i] through',`복사 끝 → S = [${R.join(', ')}]`); }
   t.st.stk.pop(); sg.set(id,{v:R,c:'done'}); t.st.stk.pop(); return R; }
  const R=ms(P.S,null,'S'); sg.cur(-1); t.st.a={}; setA(t,'S (이 호출)',R,1,{cls:Object.fromEntries(R.map((_,q)=>[q+1,'done']))}); V(t,{n:R.length,'비교 횟수':cmp,'호출 수':calls});
  const n=R.length, W=n*Math.ceil(Math.log2(n))-(2**Math.ceil(Math.log2(n)))+1;
  t.s('$END',`정렬 끝: [${R.join(', ')}]. 합병 비교 ${cmp}번 (n = ${n}의 최악 W(n) = ${W}), mergesort 호출 ${calls}번`); },
 cpx:['W(n) = n lg n − (n − 1) ∈ Θ(n lg n) (n = 2ᵏ일 때)','추가 배열 약 2n개 (U, V를 호출마다 새로 만듦)','merge 한 번 최악 비교 h + m − 1'],
 dg:['dc','sorts'],
 va:{n:'이 호출이 정렬하는 원소 수',h:'왼쪽 반 크기 ⌊n/2⌋',m:'오른쪽 반 크기 n − h',i:'U에서 다음에 볼 칸',j:'V에서 다음에 볼 칸',k:'S에서 다음에 채울 칸','비교 횟수':'merge의 U[i] < V[j] 비교 횟수 (전체 누적)','호출 수':'mergesort 호출 횟수'},
 key:['분할: 반으로 나눔 → 정복: 각각 재귀로 정렬 → 통합: merge로 합침.','merge는 두 배열의 맨 앞끼리 비교해 작은 쪽을 내려 보냄. 한쪽이 끝나면 나머지는 비교 없이 복사.','최악 비교 W(n) = n lg n − (n − 1). 호출마다 U, V를 새로 만들어 추가 공간이 큼 → 2.4의 mergesort2가 개선.'],
 what:['배열을 반으로 나눠 각각 재귀로 정렬한 뒤, 정렬된 두 반을 하나로 합병한다.'],
 syn:[['const int h = ⎣n/2⎦, m = n - h;','상수 두 개를 한 줄에 선언'],['keytype U[1..h], V[1..m];','호출할 때마다 새 지역 배열 두 개 (→ 추가 메모리)'],['copy … through … to …','범위 복사를 뜻하는 의사 코드']],
 ez:[['if (n > 1)','원소가 2개 이상일 때만 나눔'],['const int h','왼쪽 크기 h, 오른쪽 크기 m'],['mergesort(h, U);','왼쪽 반 정렬'],['mergesort(m, V);','오른쪽 반 정렬'],['merge(h, m, U, V, S);','둘을 합침'],['if (U[i] < V[j])','두 맨 앞 중 작은 것'],['copy V[j] through','남은 것은 그대로 뒤에']]});

add({id:'2-28',ch:2,pg:'p.28',name:'합병 정렬 2 (공간 개선)',en:'Mergesort 2 (in-place indices)',code:'2-28',
 ex:P=>`전역 배열 S = [${P.S.join(', ')}]. 배열을 나눠 복사하지 않고 구간 [low..high]만 넘김`,
 params:[LISTP('S','배열 S',12)], presets:SORT_P,
 ps:[['void mergesort2','mergesort2(low, high):','mergesort2(low, high):'],['if (low < high)','  low < high 이면:','  if low < high:'],['mid = ⎣(low + high)/2⎦;','    mid ← ⌊(low + high)/2⌋','    mid ← ⌊(low + high)/2⌋'],['mergesort2(low, mid);','    mergesort2(low, mid)','    mergesort2(low, mid)'],['mergesort2(mid+1, high);','    mergesort2(mid + 1, high)','    mergesort2(mid + 1, high)'],['merge2(low, mid, high);','    merge2(low, mid, high)','    merge2(low, mid, high)'],['=mergesort2(1, n);','호출: mergesort2(1, n)','mergesort2(1, n)'],
  ['void merge2','merge2(low, mid, high):   // 지역 배열 U 하나','merge2(low, mid, high):'],['i = low; j = mid + 1; k = low;','  i ← low, j ← mid + 1, k ← low','  i ← low; j ← mid + 1; k ← low'],['while (i <= mid','  두 구간 모두 남은 동안:','  while i ≤ mid and j ≤ high:'],[['if (S[i] < S[j])','U[k] = S[i];','=i++;'],'    S[i] < S[j] 이면 U[k] ← S[i], i++','    if S[i] < S[j]: U[k] ← S[i]; i ← i + 1'],[['U[k] = S[j];','=j++;'],'    아니면 U[k] ← S[j], j++','    else: U[k] ← S[j]; j ← j + 1'],['=k++;','    k++','    k ← k + 1'],[['if (i > mid)','move S[j] through'],'  왼쪽이 끝났으면 오른쪽 나머지를 U로','  if i > mid: U[k..high] ← S[j..high]'],['move S[i] through','  아니면 왼쪽 나머지를 U로','  else: U[k..high] ← S[i..mid]'],['move U[low] through','  U[low..high]를 S[low..high]로 되돌려 놓음','  S[low..high] ← U[low..high]']],
 run(t,P){ const S=[0,...P.S], n=P.S.length, sg=mkSeg(t); let cmp=0, calls=0; const sorted=new Set();
  const showS=(o={})=>{ const cls={}; sorted.forEach(q=>cls[q]='done'); Object.assign(cls,o.cls||{}); setA(t,'S',S.slice(1),1,{bars:true,rng:o.rng||null,ptr:o.ptr||{},cls}); };
  showS(); V(t,{n}); t.s('=mergesort2(1, n);',`mergesort2(1, ${n}) 호출로 시작 (S는 전역)`);
  function ms(low,high,par){ calls++; const id=sg.add(par,S.slice(low,high+1),`[${low}..${high}]`); sg.cur(id); t.st.stk.push(`mergesort2(${low}, ${high})`); delete t.st.a['U'];
   showS({rng:[low,high]}); V(t,{low,high,'비교 횟수':cmp}); t.s('void mergesort2',`mergesort2(${low}, ${high}) — S[${low}..${high}] 정렬`);
   if(!(low<high)){ sorted.add(low); showS({rng:[low,high]}); t.s('if (low < high)',`low ${low} = high → 한 칸짜리, 할 일 없음`); sg.set(id,{c:'done'}); t.st.stk.pop(); return; }
   t.s('if (low < high)',`low ${low} < high ${high} → 나눔`); const mid=Math.floor((low+high)/2); V(t,{low,high,mid,'비교 횟수':cmp}); t.s('mid = ⎣(low + high)/2⎦;',`mid = ⌊(${low} + ${high})/2⌋ = ${mid}`);
   t.s('mergesort2(low, mid);',`왼쪽 [${low}..${mid}] 정렬 호출`); ms(low,mid,id); sg.cur(id); delete t.st.a['U']; showS({rng:[low,high]}); V(t,{low,high,mid,'비교 횟수':cmp});
   t.s('mergesort2(mid+1, high);',`오른쪽 [${mid+1}..${high}] 정렬 호출`); ms(mid+1,high,id); sg.cur(id); delete t.st.a['U']; showS({rng:[low,high]}); V(t,{low,high,mid,'비교 횟수':cmp});
   t.s('merge2(low, mid, high);',`두 구간이 각각 정렬됨 → merge2(${low}, ${mid}, ${high})`);
   t.st.stk.push(`merge2(${low}, ${mid}, ${high})`); const U=Array(high-low+1).fill(''); let i=low, j=mid+1, k=low;
   const sh=(c)=>{ showS({rng:[low,high],ptr:ptrs(n,1,[[i<=mid?i:undefined,'i'],[j<=high?j:undefined,'j']]),cls:c||{}}); setA(t,'U',U,low,{ptr:ptrs(U.length,low,[[k<=high?k:undefined,'k']])}); V(t,{low,mid,high,i,j,k,'비교 횟수':cmp}); };
   sh(); t.s('void merge2',`merge2: 왼쪽 S[${low}..${mid}]와 오른쪽 S[${mid+1}..${high}]를 U에 합친다`); t.s('keytype U[low..high];',`지역 배열 U[${low}..${high}] 하나만 만듦`);
   t.s('i = low; j = mid + 1; k = low;',`i ← ${i}, j ← ${j}, k ← ${k}`);
   while(i<=mid&&j<=high){ sh(); t.s('while (i <= mid',`i ${i} ≤ ${mid} 이고 j ${j} ≤ ${high} → 비교`); cmp++;
    if(S[i]<S[j]){ sh({[i]:'cmp',[j]:'cmp'}); t.h('a','S',i); t.h('a','S',j); t.s('if (S[i] < S[j])',`S[${i}] = ${S[i]} < S[${j}] = ${S[j]} → 왼쪽 것`); U[k-low]=S[i]; sh(); t.h('a','U',k); t.s('U[k] = S[i];',`U[${k}] ← ${S[i]}`); i++; sh(); t.s('=i++;',`i → ${i}`); }
    else { sh({[i]:'cmp',[j]:'cmp'}); t.h('a','S',i); t.h('a','S',j); t.s('if (S[i] < S[j])',`S[${i}] = ${S[i]} ≥ S[${j}] = ${S[j]} → else (오른쪽 것)`); U[k-low]=S[j]; sh(); t.h('a','U',k); t.s('U[k] = S[j];',`U[${k}] ← ${S[j]}`); j++; sh(); t.s('=j++;',`j → ${j}`); }
    k++; sh(); t.s('=k++;',`k → ${k}`); }
   sh(); t.s('while (i <= mid', i>mid?`i ${i} > mid ${mid} → 왼쪽을 다 씀`:`j ${j} > high ${high} → 오른쪽을 다 씀`);
   if(i>mid){ t.s('if (i > mid)','오른쪽에 남은 것을 U 뒤로'); while(j<=high){ U[k-low]=S[j]; j++; k++; } sh(); t.s('move S[j] through',`U = [${U.join(', ')}]`); }
   else { t.s('if (i > mid)','else: 왼쪽에 남은 것을 U 뒤로'); while(i<=mid){ U[k-low]=S[i]; i++; k++; } sh(); t.s('move S[i] through',`U = [${U.join(', ')}]`); }
   for(let q=low;q<=high;q++){ S[q]=U[q-low]; sorted.add(q); } i=j=k=undefined; sh(); t.s('move U[low] through',`U를 S[${low}..${high}]에 되돌려 놓음 → S[${low}..${high}] = [${S.slice(low,high+1).join(', ')}]`);
   t.st.stk.pop(); sg.set(id,{v:S.slice(low,high+1),c:'done'}); t.st.stk.pop(); }
  ms(1,n,null); sg.cur(-1); delete t.st.a['U']; showS(); V(t,{n,'비교 횟수':cmp,'호출 수':calls}); t.s('=mergesort2(1, n);',`정렬 끝: [${S.slice(1).join(', ')}]. 비교 ${cmp}번 (mergesort와 같음), 추가 배열은 merge2의 U 하나`); },
 cpx:['W(n) ∈ Θ(n lg n) (비교 횟수는 mergesort와 같음)','추가 배열 n개 (merge2의 U)','U, V를 호출마다 만들지 않고 구간 인덱스만 넘김'],
 dg:['dc','sorts'],
 va:{n:'전체 원소 수',low:'이 호출 구간의 왼쪽 끝',high:'이 호출 구간의 오른쪽 끝',mid:'가운데 (왼쪽 구간의 끝)',i:'왼쪽 구간에서 다음에 볼 칸',j:'오른쪽 구간에서 다음에 볼 칸',k:'U에서 다음에 채울 칸','비교 횟수':'S[i] < S[j] 비교 횟수 (전체 누적)','호출 수':'mergesort2 호출 횟수'},
 key:['mergesort와 같은 분할정복이지만 S를 전역으로 두고 구간 [low..high]만 넘김.','merge2는 지역 배열 U 하나에 합친 뒤 S로 되돌려 놓음.','비교 횟수는 같고 추가 공간만 줄어듦.'],
 what:['합병 정렬과 같은 일을 하되, 배열을 복사해 넘기지 않고 구간의 양 끝 인덱스만 넘겨 메모리를 줄인 판.'],
 syn:[['keytype U[low..high]','첨자가 low부터 high까지인 지역 배열'],['move … to …','범위 복사 (의사 코드)']],
 ez:[['if (low < high)','두 칸 이상일 때만'],['mid = ⎣(low + high)/2⎦;','가운데'],['merge2(low, mid, high);','정렬된 두 구간을 합침'],['if (S[i] < S[j])','두 구간 맨 앞 중 작은 것'],['move U[low] through','합친 결과를 S로']]});

add({id:'2-38',ch:2,pg:'p.38',name:'빠른 정렬',en:'Quicksort',code:'2-38',
 ex:P=>`S = [${P.S.join(', ')}]. 보라 = pivot, 청록 = pivot보다 작은 구역 (S[low+1..j])`,
 params:[LISTP('S','배열 S',12)], presets:[['교안 예 (8개)',{S:[15,22,13,27,12,10,20,25]}],['이미 정렬 (최악)',{S:[1,2,3,4,5,6,7,8]}],['역순',{S:[8,7,6,5,4,3,2,1]}],['같은 값 섞임',{S:[5,3,5,1,5,2]}]],
 ps:[['void quicksort','quicksort(low, high):','quicksort(low, high):'],['if (low < high)','  low < high 이면:','  if low < high:'],['partition(low, high, pivotpoint);','    partition(low, high, pivotpoint)   // 분할','    partition(low, high, pivotpoint)'],['quicksort(low, pivotpoint-1);','    quicksort(low, pivotpoint − 1)','    quicksort(low, pivotpoint − 1)'],['quicksort(pivotpoint+1, high);','    quicksort(pivotpoint + 1, high)','    quicksort(pivotpoint + 1, high)'],['quicksort(1, n)','호출: quicksort(1, n)','quicksort(1, n)'],
  ['void partition','partition(low, high, pivotpoint):','partition(low, high, pivotpoint):'],['pivotitem = S[low];','  pivotitem ← S[low]   // 첫 원소가 기준','  pivotitem ← S[low]'],['^j = low;','  j ← low','  j ← low'],[['for(i = low + 1','if (S[i] < pivotitem)'],'  i = low+1 … high: S[i] < pivotitem 이면','  for i ← low + 1 to high: if S[i] < pivotitem:'],[['^j++;','exchange S[i] and S[j];'],'    j++, S[i]와 S[j] 교환','    j ← j + 1; swap S[i], S[j]'],['pivotpoint = j;','  pivotpoint ← j','  pivotpoint ← j'],['exchange S[low] and S[pivotpoint];','  S[low]와 S[pivotpoint] 교환 (pivot 제자리로)','  swap S[low], S[pivotpoint]']],
 run(t,P){ const S=[0,...P.S], n=P.S.length, sg=mkSeg(t); let cmp=0, sw=0; const fixed=new Set();
  const showS=(o={})=>{ const cls={}; fixed.forEach(q=>cls[q]='done'); Object.assign(cls,o.cls||{}); setA(t,'S',S.slice(1),1,{bars:true,rng:o.rng||null,ptr:o.ptr||{},cls}); };
  showS(); V(t,{n}); t.s('quicksort(1, n)',`quicksort(1, ${n}) 호출로 시작 (S는 전역)`);
  function qs(low,high,par){ const id=sg.add(par,low<=high?S.slice(low,high+1):[],`[${low}..${high}]`); sg.cur(id); t.st.stk.push(`quicksort(${low}, ${high})`);
   showS({rng:[low,high]}); V(t,{low,high,'비교 횟수':cmp,'교환 횟수':sw}); t.s('void quicksort',`quicksort(${low}, ${high})${low>high?' — 빈 구간':` — S[${low}..${high}] 정렬`}`);
   if(!(low<high)){ if(low===high) fixed.add(low); showS({rng:[low,high]}); t.s('if (low < high)',low===high?`한 칸짜리 → 이미 제자리`:`low ${low} > high ${high} → 빈 구간, 할 일 없음`); sg.set(id,{c:'done'}); t.st.stk.pop(); return; }
   t.s('if (low < high)',`low ${low} < high ${high} → 분할부터`);
   t.s('partition(low, high, pivotpoint);',`partition(${low}, ${high}) 호출`);
   t.st.stk.push(`partition(${low}, ${high})`); let pivot=S[low], j=low, i, pvs;
   const sh=(c)=>{ const cls={[low]:'pivot'}; for(let q=low+1;q<=j;q++) cls[q]='small'; Object.assign(cls,c||{}); showS({rng:[low,high],ptr:ptrs(n,1,[[i,'i'],[j,'j']]),cls}); V(t,{low,high,pivotitem:pvs,i,j,'비교 횟수':cmp,'교환 횟수':sw}); };
   i=undefined; j=undefined; sh({[low]:'pivot'}); t.s('void partition',`partition: S[${low}..${high}]를 pivot 기준 작은 쪽 / 큰 쪽으로 나눔`);
   pvs=pivot; sh(); t.h('v','pivotitem'); t.s('pivotitem = S[low];',`pivotitem ← S[${low}] = ${pivot} (첫 원소가 기준)`);
   j=low; sh(); t.h('v','j'); t.s('^j = low;',`j ← ${low}: 작은 구역의 끝 (아직 비어 있음)`);
   for(i=low+1;i<=high;i++){ cmp++; const lt=S[i]<pivot; sh({[i]:'cmp'}); t.h('a','S',i); t.s('if (S[i] < pivotitem)',`i = ${i}: S[${i}] = ${S[i]} ${lt?'<':'≥'} pivot ${pivot} → ${lt?'작은 구역으로 보냄':'그대로 (큰 쪽)'}`);
    if(lt){ j++; sh({[i]:'cmp'}); t.h('v','j'); t.s('^j++;',`j → ${j}`); if(i!==j){ [S[i],S[j]]=[S[j],S[i]]; sw++; } sh({[i]:'swap',[j]:'swap'}); t.s('exchange S[i] and S[j];',i===j?`i = j = ${i} → 자기 자신과 교환 (변화 없음)`:`S[${i}] ↔ S[${j}] → S[${j}] = ${S[j]}: 작은 구역에 들어감`); } }
   i=undefined; sh(); t.s('for(i = low + 1',`i = ${high+1} > high → 반복 끝. S[${low+1}..${j}]는 pivot보다 작음`);
   const pp=j; V(t,{low,high,pivotitem:pivot,j,pivotpoint:pp,'비교 횟수':cmp,'교환 횟수':sw}); t.s('pivotpoint = j;',`pivotpoint ← ${pp}`);
   if(pp!==low){ [S[low],S[pp]]=[S[pp],S[low]]; sw++; } fixed.add(pp); showS({rng:[low,high],cls:{[pp]:'pivot'}}); V(t,{low,high,pivotpoint:pp,'비교 횟수':cmp,'교환 횟수':sw});
   t.s('exchange S[low] and S[pivotpoint];',`S[${low}] ↔ S[${pp}] → pivot(값 ${pivot})의 자리가 ${pp}번으로 확정. 왼쪽은 모두 작고 오른쪽은 모두 크거나 같음`);
   t.st.stk.pop(); sg.set(id,{v:S.slice(low,high+1),piv:pp-low,c:'part'});
   V(t,{low,high,pivotpoint:pp,'비교 횟수':cmp,'교환 횟수':sw}); t.s('quicksort(low, pivotpoint-1);',`왼쪽 [${low}..${pp-1}] 정렬 호출`); qs(low,pp-1,id); sg.cur(id); showS({rng:[low,high]}); V(t,{low,high,pivotpoint:pp,'비교 횟수':cmp,'교환 횟수':sw});
   t.s('quicksort(pivotpoint+1, high);',`오른쪽 [${pp+1}..${high}] 정렬 호출`); qs(pp+1,high,id); sg.cur(id); sg.set(id,{v:S.slice(low,high+1),c:'done'}); t.st.stk.pop(); }
  qs(1,n,null); sg.cur(-1); for(let q=1;q<=n;q++) fixed.add(q); showS(); V(t,{n,'비교 횟수':cmp,'교환 횟수':sw});
  t.s('quicksort(1, n)',`정렬 끝: [${S.slice(1).join(', ')}]. 비교 ${cmp}번 (최악 n(n−1)/2 = ${n*(n-1)/2}), 교환 ${sw}번`); },
 cpx:['W(n) = n(n − 1)/2 ∈ Θ(n²) (이미 정렬된 입력) · A(n) ≈ 1.38(n + 1) lg n ∈ Θ(n lg n)','제자리 정렬 (추가 배열 없음), 재귀 스택만','partition 한 번의 비교 = high − low = n − 1'],
 dg:['dc','sorts'],
 va:{n:'전체 원소 수',low:'이 호출 구간의 왼쪽 끝',high:'이 호출 구간의 오른쪽 끝',pivotitem:'기준값 (구간의 첫 원소)',i:'지금 pivot과 비교하는 칸',j:'pivot보다 작은 구역의 마지막 칸',pivotpoint:'pivot이 들어갈 최종 위치','비교 횟수':'S[i] < pivotitem 비교 횟수 (누적)','교환 횟수':'실제로 값을 바꾼 횟수 (누적)'},
 key:['분할(partition)이 핵심: 첫 원소를 pivot으로, 작은 값은 앞으로 모으고 마지막에 pivot을 그 사이(pivotpoint)에 넣음.','pivot은 그 자리에서 확정 → 왼쪽·오른쪽을 따로 재귀 정렬. 통합 단계 없음.','이미 정렬된 입력이 최악: 한쪽이 빈 구간이 되어 n(n − 1)/2 비교. 평균은 Θ(n lg n).'],
 what:['기준값(pivot)보다 작은 것은 왼쪽, 큰 것은 오른쪽으로 나눈 뒤, 양쪽을 각각 재귀로 정렬한다.'],
 syn:[['index& pivotpoint','참조 매개변수: partition이 정한 pivot 위치를 quicksort에 돌려줌'],['exchange S[i] and S[j]','두 칸 맞바꿈 (의사 코드)']],
 ez:[['partition(low, high, pivotpoint);','먼저 나누고'],['quicksort(low, pivotpoint-1);','pivot 왼쪽 정렬'],['quicksort(pivotpoint+1, high);','pivot 오른쪽 정렬'],['pivotitem = S[low];','첫 원소가 기준'],['if (S[i] < pivotitem)','기준보다 작으면'],['exchange S[i] and S[j];','작은 구역 끝으로 보냄'],['exchange S[low] and S[pivotpoint];','기준을 제자리로']]});
