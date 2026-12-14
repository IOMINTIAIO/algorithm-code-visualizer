/* ===== 1장: 알고리즘의 효율·분석·차수 ===== */
const SEQ_P = [['교안 예: x가 4번째 칸', {S:[10,7,11,5,13,8], x:5}], ['최선: x가 첫 칸', {S:[10,7,11,5,13,8], x:10}], ['최악: x가 없음', {S:[10,7,11,5,13,8], x:9}]];
const SORTED13 = [10,12,13,14,18,20,25,27,30,35,40,45,47];
const BIN_P = [['찾음 (18)', {S:SORTED13, x:18}], ['맨 끝 (47)', {S:SORTED13, x:47}], ['없는 값 (26)', {S:SORTED13, x:26}], ['32개 중 61 (최악도 6번)', {S:[...Array(32)].map((_,i)=>i*3+1), x:61}]];
const LISTP = (k,lab,mx) => ({k, t:'list', label:lab, min:1, max:mx||12});
const isSorted = a => a.every((x,i)=>!i||a[i-1]<=x);

add({id:'1-16',ch:1,pg:'p.16',name:'순차 탐색',en:'Sequential Search',code:'1-16',
 ex:P=>`S = [${P.S.join(', ')}] 에서 x = <b>${P.x}</b> 찾기 (교재는 인덱스를 1부터 씀)`,
 params:[LISTP('S','배열 S (쉼표로 구분)',15),{k:'x',t:'num',label:'찾을 값 x'}], presets:SEQ_P,
 ps:[['void seqsearch','seqsearch(n, S, x):   // S[1..n]에서 x의 위치 찾기','seqsearch(n, S, x):'],
  ['location = 1;','  location ← 1 (첫 칸부터)','  location ← 1'],
  ['while (location','  location ≤ n 이고 S[location] ≠ x 인 동안:','  while location ≤ n and S[location] ≠ x:'],
  ['location++;','    location ← location + 1 (다음 칸)','    location ← location + 1'],
  ['if (location > n)','  location > n 이면 (끝까지 못 찾음):','  if location > n:'],
  ['location = 0;','    location ← 0 ("없음")','    location ← 0']],
 run(t,P){ const S=[0,...P.S], n=P.S.length, x=P.x; let loc, c=0;
  const sync=cls=>{ setA(t,'S',P.S,1,{ptr:ptrs(n,1,[[loc,'location']]),cls:cls||{}}); V(t,{n,x,location:loc,'비교 횟수':c}); };
  sync(); t.s('void seqsearch',`seqsearch 시작 — 길이 n = ${n}인 S에서 x = ${x}의 위치를 찾는다`);
  loc=1; sync(); t.h('v','location'); t.s('location = 1;','location ← 1: 첫 칸부터 차례로 본다');
  while(true){
   if(loc>n){ sync(); t.s('while (location',`location ${loc} > n ${n} → 왼쪽 조건이 거짓이라 반복 끝. && 는 왼쪽이 거짓이면 오른쪽을 계산하지 않으므로 범위 밖 S[${loc}]는 읽지 않음`); break; }
   c++; const eq=S[loc]===x; sync({[loc]:eq?'hit':'cmp'}); t.h('a','S',loc);
   if(eq){ t.s('while (location',`location ${loc} ≤ ${n} 이지만 S[${loc}] = ${S[loc]} = x → 조건 거짓, 반복 끝 (찾음)`); break; }
   t.s('while (location',`location ${loc} ≤ ${n} 이고 S[${loc}] = ${S[loc]} ≠ ${x} → 반복 몸체로`);
   loc++; sync(); t.h('v','location'); t.s('location++;',`location ← ${loc}: 다음 칸으로`); }
  if(loc>n){ sync(); t.s('if (location > n)',`location ${loc} > n → 끝까지 봤지만 없음`); loc=0; sync(); t.h('v','location'); t.s('location = 0;','location ← 0: 교재는 1번 칸부터 쓰므로 0을 "없음" 표시로 씀');
   t.s('$END',`결과: location = 0 — x = ${x}: S에 없음. 비교 ${c}번 = n (최악의 경우)`); }
  else { sync({[loc]:'hit'}); t.s('if (location > n)',`location ${loc} ≤ n → 찾았으니 그대로 둠`); t.s('$END',`결과: location = ${loc} (S[${loc}] = ${x}). 비교 ${c}번`); } },
 cpx:['W(n) = n · A(n) = (n + 1)/2 (x가 S에 있을 때) · B(n) = 1','Θ(1) 추가 공간','최악: x가 맨 끝에 있거나 S에 없을 때'],
 dg:['anal','search2'],
 va:{n:'S의 원소 수',x:'찾는 값',location:'지금 보는 칸 번호 → 끝나면 답 (0 = 없음)','비교 횟수':'S[location]과 x를 비교한 횟수'},
 key:['앞에서부터 한 칸씩 x와 비교. 정렬되어 있지 않은 배열에도 쓸 수 있음.','while 조건 순서가 중요: location ≤ n을 먼저 검사해야 범위 밖 S[n+1]을 읽지 않음 (&& 단축 평가).','교재는 인덱스를 1부터 쓰므로 location = 0이 "없음"을 뜻함.','분석: 최악 W(n) = n, 평균 A(n) = (n + 1)/2, 최선 B(n) = 1 → 입력에 따라 횟수가 달라지는 알고리즘.'],
 what:['배열 S에서 x와 같은 값을 앞에서부터 찾아 그 위치를 location에 담는다. 없으면 0.'],
 syn:[['index& location','& = 참조 매개변수. 함수 안에서 바꾼 값이 호출한 쪽 변수에 그대로 반영됨 (결과를 돌려주는 통로)'],['const keytype S[]','const = 함수 안에서 S를 바꾸지 않겠다는 표시 (입력 전용)'],['keytype','키(비교할 값)의 자료형. 정수·문자열 등 무엇이든 가능하다는 뜻의 교재 표기'],['A && B','A 그리고 B. A가 거짓이면 B는 계산하지 않음']],
 ez:[['location = 1;','첫 칸부터 시작'],['while (location','아직 범위 안이고 지금 칸이 x가 아니면 계속'],['location++;','다음 칸으로'],['if (location > n)','끝까지 지나쳤다 = 못 찾음'],['location = 0;','"없음" 표시로 0']]});

add({id:'1-20',ch:1,pg:'p.20',name:'이진 탐색 (반복)',en:'Binary Search (iterative)',code:'1-20',
 ex:P=>`정렬된 S (${P.S.length}개)에서 x = <b>${P.x}</b> 찾기. 회색 칸 = 이미 후보에서 빠진 칸`,
 params:[LISTP('S','정렬된 배열 S',40),{k:'x',t:'num',label:'찾을 값 x'}], presets:BIN_P, check:P=>isSorted(P.S)?'':'이진 탐색은 S가 오름차순으로 정렬되어 있어야 합니다.',
 ps:[['void binsearch','binsearch(n, S, x):   // S는 정렬되어 있음','binsearch(n, S, x):   // S sorted'],
  ['low = 1; high = n;','  low ← 1, high ← n','  low ← 1; high ← n'],
  ['location = 0;','  location ← 0','  location ← 0'],
  ['while (low','  low ≤ high 이고 아직 못 찾은 동안:','  while low ≤ high and location = 0:'],
  ['mid = (low','    mid ← ⌊(low + high) / 2⌋ (가운데)','    mid ← ⌊(low + high) / 2⌋'],
  ['if (x == S[mid])','    x = S[mid] 이면 location ← mid','    if x = S[mid]: location ← mid'],
  ['else if (x < S[mid])','    x가 더 작으면 high ← mid − 1 (왼쪽 반)','    else if x < S[mid]: high ← mid − 1'],
  ['else low = mid + 1;','    x가 더 크면 low ← mid + 1 (오른쪽 반)','    else: low ← mid + 1']],
 run(t,P){ const S=[0,...P.S], n=P.S.length, x=P.x; let low, high, mid, loc, c=0;
  const sync=cls=>{ setA(t,'S',P.S,1,{ptr:ptrs(n,1,[[low,'low'],[mid,'mid'],[high,'high']]),rng:low!==undefined?[low,high]:null,cls:cls||{}}); V(t,{n,x,low,high,mid,location:loc,'비교 횟수':c}); };
  sync(); t.s('void binsearch',`binsearch 시작 — 정렬된 S (n = ${n})에서 x = ${x}`);
  low=1; high=n; sync(); t.h('v','low'); t.h('v','high'); t.s('low = 1; high = n;',`후보 구간 = 전체 [${low}..${high}]`);
  loc=0; sync(); t.s('location = 0;','location ← 0 (아직 못 찾음)');
  while(true){
   if(!(low<=high&&loc===0)){ sync(loc?{[loc]:'hit'}:{}); t.s('while (low', loc?`location = ${loc} ≠ 0 → 찾았으니 반복 끝`:`low ${low} > high ${high} → 후보 구간이 비었음, 반복 끝`); break; }
   sync(); t.s('while (low',`low ${low} ≤ high ${high} 이고 location = 0 → 반복`);
   mid=Math.floor((low+high)/2); c++; sync({[mid]:'cmp'}); t.h('v','mid'); t.h('a','S',mid); t.s('mid = (low',`mid = ⌊(${low} + ${high}) / 2⌋ = ${mid} → S[${mid}] = ${S[mid]}, 이 값과 비교`);
   if(x===S[mid]){ loc=mid; sync({[mid]:'hit'}); t.h('v','location'); t.s('if (x == S[mid])',`x = S[${mid}] = ${S[mid]} → location ← ${mid}`); }
   else if(x<S[mid]){ high=mid-1; sync(); t.h('v','high'); t.s('else if (x < S[mid])',`x ${x} < S[${mid}] = ${S[mid]} → 답은 왼쪽 반에만 있을 수 있음 → high ← ${high}`); }
   else { low=mid+1; sync(); t.h('v','low'); t.s('else low = mid + 1;',`x ${x} > S[${mid}] = ${S[mid]} → 오른쪽 반 → low ← ${low}`); } }
  const lg=Math.floor(Math.log2(n))+1;
  t.s('$END', loc?`결과: location = ${loc}. 비교 ${c}번 (최악이라도 ⌊lg ${n}⌋ + 1 = ${lg}번)`:`결과: location = 0 (없음). 비교 ${c}번 (최악 ⌊lg ${n}⌋ + 1 = ${lg}번, 순차 탐색이면 ${n}번)`); },
 cpx:['W(n) = ⌊lg n⌋ + 1 ∈ Θ(lg n)','Θ(1) 추가 공간 (반복판)','비교할 때마다 남은 후보가 절반'],
 dg:['search2','order','anal'],
 va:{n:'S의 원소 수',x:'찾는 값',low:'후보 구간의 왼쪽 끝',high:'후보 구간의 오른쪽 끝',mid:'구간 가운데 = 이번에 비교할 칸',location:'찾은 위치 (0 = 아직 / 없음)','비교 횟수':'x와 S[mid]를 비교한 횟수 (반복 횟수)'},
 key:['S가 정렬되어 있어야 함. 가운데 값과 비교해서 절반을 버림.','후보 구간 [low..high]가 비면(low > high) 없는 것.','최악 비교 횟수 W(n) = ⌊lg n⌋ + 1 → n = 2³²(약 43억)이어도 33번.','2장 location()은 같은 일을 재귀로 하는 분할정복 판.'],
 what:['정렬된 배열의 가운데와 비교해, 찾는 값이 있을 수 있는 절반만 남기며 범위를 줄인다.'],
 syn:[['(low + high) / 2','정수끼리 나누면 소수점 아래를 버림 = 바닥 함수 ⌊ ⌋'],['index','배열 첨자용 정수형 (교재 표기)'],['else if','앞 조건이 거짓일 때만 검사하는 다음 조건']],
 ez:[['low = 1; high = n;','후보 구간을 전체로'],['while (low','구간이 남아 있고 아직 못 찾았으면'],['mid = (low','가운데 칸'],['if (x == S[mid])','같으면 찾음'],['else if (x < S[mid])','작으면 왼쪽 반만 남김'],['else low = mid + 1;','크면 오른쪽 반만 남김']]});

add({id:'1-28',ch:1,pg:'p.28',name:'피보나치 (재귀)',en:'Fibonacci (recursive)',code:'1-28',
 ex:P=>`fib(${P.n}) 계산. 트리 = 함수 호출 하나하나, 노란 칸 = 앞에서 이미 계산했던 값을 또 계산`,
 params:[{k:'n',t:'int',label:'n',min:0,max:8}], presets:[['n = 5 (호출 15번)',{n:5}],['n = 4',{n:4}],['n = 6 (호출 25번)',{n:6}]],
 ps:[['int fib','fib(n):','fib(n):'],['if (n <= 1)','  n ≤ 1 이면','  if n ≤ 1:'],['=return n;','    n 반환 (fib(0) = 0, fib(1) = 1)','    return n'],['return fib(n-1)','  아니면 fib(n−1) + fib(n−2) 반환','  else: return fib(n−1) + fib(n−2)']],
 run(t,P){ const tb=mkTree(t); let calls=0; const seen={};
  function fib(n,par){ calls++; const id=tb.add(par,n); tb.cur(id); const dup=seen[n]||0; seen[n]=dup+1; if(dup) tb.set(id,{c:'dup'});
   t.st.stk.push(`fib(${n})`); V(t,{n,'호출 수':calls});
   t.s('int fib',`fib(${n}) 호출${dup?` — fib(${n})는 앞에서 이미 ${dup}번 계산했는데 또 계산 (중복)`:''}`);
   let r;
   if(n<=1){ t.s('if (n <= 1)',`n = ${n} ≤ 1 → 바로 답을 아는 경우`); r=n; tb.set(id,{s:'='+r}); if(!dup) tb.set(id,{c:'ok'}); t.s('=return n;',`fib(${n}) = ${n} 반환`); }
   else { t.s('if (n <= 1)',`n = ${n} > 1 → fib(${n-1})부터 호출`);
    const a=fib(n-1,id); tb.cur(id); V(t,{n,'fib(n-1)':a,'호출 수':calls}); t.s('return fib(n-1)',`fib(${n-1}) = ${a} 받음 → 이제 fib(${n-2}) 호출`);
    const b=fib(n-2,id); tb.cur(id); r=a+b; tb.set(id,{s:'='+r}); if(!dup) tb.set(id,{c:'ok'}); V(t,{n,'fib(n-1)':a,'fib(n-2)':b,'호출 수':calls});
    t.s('return fib(n-1)',`fib(${n}) = ${a} + ${b} = ${r} 반환`); }
   t.st.stk.pop(); return r; }
  const r=fib(P.n,null); tb.cur(-1); V(t,{'fib(n)':r,'호출 수':calls});
  t.s('$END',`끝: fib(${P.n}) = ${r}. 함수 호출 ${calls}번 — 반복판 fib2는 항 ${P.n+1}개만 계산`); },
 cpx:['호출 수 T(n) > 2^(n/2) → 지수 시간','Θ(n) (재귀 깊이 = 스택 상자 수)','같은 fib(k)를 여러 번 다시 계산'],
 dg:['fibcmp','order'],
 va:{n:'이 호출이 구하는 항 번호','호출 수':'지금까지 fib가 호출된 횟수','fib(n-1)':'첫 번째 재귀 호출이 돌려준 값','fib(n-2)':'두 번째 재귀 호출이 돌려준 값','fib(n)':'최종 답'},
 key:['정의를 그대로 옮긴 재귀: fib(n) = fib(n−1) + fib(n−2).','트리에 같은 값(예: fib(2))이 여러 번 나옴 = 같은 부분 문제를 다시 풂 (노란 칸).','호출 수 T(n) > 2^(n/2) → n이 조금만 커져도 급격히 늘어남. fib2(반복)는 n + 1번.','이 비효율이 3장 동적계획(표에 저장)의 동기.'],
 what:['피보나치 수의 정의를 그대로 재귀로 계산한다. 같은 항을 반복 계산해서 매우 느리다.'],
 syn:[['return a + b','두 재귀 호출이 모두 끝나야 더할 수 있음 → 왼쪽(fib(n−1))을 끝까지 내려간 뒤 오른쪽'],['// recursive','한 줄 주석: 실행되지 않는 설명']],
 ez:[['if (n <= 1)','0이나 1이면 바로 답'],['=return n;','fib(0) = 0, fib(1) = 1'],['return fib(n-1)','앞의 두 항을 각각 재귀로 구해서 더함']]});

add({id:'1-34',ch:1,pg:'p.34',name:'피보나치 (반복)',en:'Fibonacci (iterative)',code:'1-34',
 ex:P=>`fib2(${P.n}): 배열 f에 작은 항부터 적어 나감`,
 params:[{k:'n',t:'int',label:'n',min:0,max:40}], presets:[['n = 5',{n:5}],['n = 10',{n:10}],['n = 30 (재귀판이면 호출 약 270만 번)',{n:30}]],
 ps:[['int fib2','fib2(n):','fib2(n):'],['int f[0..n];','  배열 f[0..n] 준비','  f[0..n] ← new array'],['f[0] = 0;','  f[0] ← 0','  f[0] ← 0'],['if (n > 0)','  n > 0 이면:','  if n > 0:'],['f[1] = 1;','    f[1] ← 1','    f[1] ← 1'],['for (i = 2','    i = 2 … n:','    for i ← 2 to n:'],['f[i] = f[i-1]','      f[i] ← f[i−1] + f[i−2]','      f[i] ← f[i−1] + f[i−2]'],['return f[n];','  f[n] 반환','  return f[n]']],
 run(t,P){ const n=P.n, f=Array(n+1).fill(''); let i, cnt=0;
  const sync=(o)=>{ setA(t,'f',f,0,Object.assign({ptr:ptrs(n+1,0,[[i,'i']])},o||{})); V(t,{n,i,'계산한 항':cnt}); };
  sync(); t.s('int fib2',`fib2(${n}) 시작`); t.s('int f[0..n];',`배열 f[0..${n}] 준비 (${n+1}칸, 아직 비어 있음)`);
  f[0]=0; cnt++; sync(); t.h('a','f',0); t.s('f[0] = 0;','f[0] ← 0');
  if(n>0){ t.s('if (n > 0)',`n = ${n} > 0 → 안으로`); f[1]=1; cnt++; sync(); t.h('a','f',1); t.s('f[1] = 1;','f[1] ← 1');
   for(i=2;i<=n;i++){ sync(); t.s('for (i = 2',`i = ${i} ≤ ${n} → 반복`); f[i]=f[i-1]+f[i-2]; cnt++; sync({cls:{[i-1]:'cmp',[i-2]:'cmp'}}); t.h('a','f',i);
    t.s('f[i] = f[i-1]',`f[${i}] = f[${i-1}] + f[${i-2}] = ${f[i-1]} + ${f[i-2]} = ${f[i]} (앞에서 적어 둔 값을 꺼내 씀)`); }
   sync(); t.s('for (i = 2',`i = ${i} > ${n} → 반복 끝`); }
  else t.s('if (n > 0)','n = 0 → 건너뜀');
  i=undefined; sync({cls:{[n]:'hit'}}); t.s('return f[n];',`f[${n}] = ${f[n]} 반환. 계산한 항 ${cnt}개 → T(n) = n + 1`); },
 cpx:['T(n) = n + 1 ∈ Θ(n)','Θ(n) (배열 f)','각 항을 정확히 한 번씩 계산'],
 dg:['fibcmp','order'],
 va:{n:'구하려는 항 번호',i:'지금 채우는 칸 번호','계산한 항':'지금까지 값을 정한 f의 칸 수'},
 key:['작은 항부터 배열 f에 적어 두고, 다음 항은 바로 앞 두 칸을 꺼내 더함.','재귀판(1.6)과 답은 같지만 계산은 n + 1번 → 지수 → 선형.','"계산한 값을 표에 저장해 재사용" = 3장 동적계획의 아이디어.'],
 what:['피보나치 수를 0번째 항부터 차례로 배열에 채워, 각 항을 한 번씩만 계산한다.'],
 syn:[['int f[0..n]','첨자 0부터 n까지 n + 1칸짜리 배열 (교재의 의사 코드 표기)'],['for (i = 2; i <= n; i++)','i를 2부터 n까지 1씩 늘리며 반복']],
 ez:[['f[0] = 0;','첫 항'],['f[1] = 1;','둘째 항'],['f[i] = f[i-1]','바로 앞 두 항을 더함'],['return f[n];','n번째 항이 답']]});

add({id:'1-46',ch:1,pg:'p.46',name:'배열 원소의 합',en:'Add Array Members',code:'1-46',
 ex:P=>`S = [${P.S.join(', ')}] 의 합. 입력 값과 상관없이 덧셈은 항상 n번 (every-case)`,
 params:[LISTP('S','배열 S',15)], presets:[['교안식 예 (6개)',{S:[10,7,11,5,13,8]}],['1 ~ 10',{S:[1,2,3,4,5,6,7,8,9,10]}]],
 ps:[['number sum','sum(n, S):','sum(n, S):'],['result = 0;','  result ← 0','  result ← 0'],['for (i = 1','  i = 1 … n:','  for i ← 1 to n:'],['result = result + S[i];','    result ← result + S[i]','    result ← result + S[i]'],['return result;','  result 반환','  return result']],
 run(t,P){ const S=[0,...P.S], n=P.S.length; let i, result, c=0;
  const sync=o=>{ const cls={}; if(i) for(let q=1;q<i&&q<=n;q++) cls[q]='done'; setA(t,'S',P.S,1,Object.assign({ptr:ptrs(n,1,[[i,'i']]),cls},o||{})); V(t,{n,i,result,'덧셈 횟수':c}); };
  sync(); t.s('number sum',`sum 시작 — n = ${n}`); result=0; sync(); t.h('v','result'); t.s('result = 0;','result ← 0');
  for(i=1;i<=n;i++){ sync(); t.s('for (i = 1',`i = ${i} ≤ ${n} → 반복`); const old=result; result+=S[i]; c++; sync({cls:Object.assign(Object.fromEntries([...Array(i-1)].map((_,q)=>[q+1,'done'])),{[i]:'cmp'})}); t.h('v','result'); t.h('a','S',i);
   t.s('result = result + S[i];',`result = ${old} + S[${i}] (${S[i]}) = ${result}`); }
  sync(); t.s('for (i = 1',`i = ${i} > ${n} → 반복 끝`); i=undefined; sync(); t.s('return result;',`합 = ${result}. 덧셈 ${c}번 = n → T(n) = n`); },
 cpx:['T(n) = n (every-case)','Θ(1)','어떤 값이 들어와도 덧셈 n번'],
 dg:['anal','order'],
 va:{n:'원소 수',i:'지금 더하는 칸 번호',result:'지금까지의 합','덧셈 횟수':'기본 연산(덧셈) 횟수'},
 key:['기본 연산 = 덧셈. 반복이 n번이므로 T(n) = n.','값이 무엇이든 항상 같은 횟수 → every-case 분석이 가능한 예.','입력 크기 = 원소 수 n.'],
 what:['배열 S의 원소를 처음부터 끝까지 더한다.'],
 syn:[['number','실수/정수 같은 "수" 자료형을 뜻하는 교재 표기'],['result = result + S[i]','오른쪽을 먼저 계산한 뒤 왼쪽 변수에 저장']],
 ez:[['result = 0;','합을 0에서 시작'],['for (i = 1','1번 칸부터 n번 칸까지'],['result = result + S[i];','지금 칸 값을 합에 더함'],['return result;','합을 돌려줌']]});

add({id:'1-48',ch:1,pg:'p.48',name:'교환 정렬',en:'Exchange Sort',code:'1-48',
 ex:P=>`S = [${P.S.join(', ')}] 정렬. i번째 자리에 남은 것 중 가장 작은 값이 오도록 뒤 원소들과 비교·교환`,
 params:[LISTP('S','배열 S',10)], presets:[['기본 예 (6개)',{S:[10,7,11,5,13,8]}],['이미 정렬 (교환 0번)',{S:[1,2,3,4,5,6]}],['역순 (교환 최대 15번)',{S:[6,5,4,3,2,1]}]],
 ps:[['void exchangesort','exchangesort(n, S):','exchangesort(n, S):'],['for (i = 1','  i = 1 … n−1:','  for i ← 1 to n − 1:'],['for (j = i+1','    j = i+1 … n:','    for j ← i + 1 to n:'],['if (S[i] > S[j])','      S[i] > S[j] 이면','      if S[i] > S[j]:'],['exchange S[i]','        S[i]와 S[j]를 바꿈','        swap S[i], S[j]']],
 run(t,P){ const S=[0,...P.S], n=P.S.length; let i, j, cmp=0, sw=0;
  const sync=o=>{ const cls={}; if(i) for(let q=1;q<i;q++) cls[q]='done'; Object.assign(cls,o||{}); setA(t,'S',S.slice(1),1,{ptr:ptrs(n,1,[[i,'i'],[j,'j']]),cls,bars:true}); V(t,{n,i,j,'비교 횟수':cmp,'교환 횟수':sw}); };
  sync(); t.s('void exchangesort',`exchangesort 시작 — n = ${n}`);
  for(i=1;i<=n-1;i++){ j=undefined; sync(); t.s('for (i = 1',`i = ${i}: S[${i}] 자리에 S[${i}..${n}] 중 가장 작은 값을 모은다`);
   for(j=i+1;j<=n;j++){ cmp++; const gt=S[i]>S[j]; sync({[i]:'cmp',[j]:'cmp'}); t.h('a','S',i); t.h('a','S',j);
    t.s('if (S[i] > S[j])',`S[${i}] = ${S[i]} ${gt?'>':'≤'} S[${j}] = ${S[j]} → ${gt?'바꿔야 함':'그대로'}`);
    if(gt){ [S[i],S[j]]=[S[j],S[i]]; sw++; sync({[i]:'swap',[j]:'swap'}); t.s('exchange S[i]',`교환 → S[${i}] = ${S[i]}, S[${j}] = ${S[j]}`); } }
   j=undefined; sync({[i]:'done'}); t.s('for (j = i+1',`j = ${n+1} > n → 안쪽 반복 끝. S[${i}] = ${S[i]} 확정`); }
  i=n+1; j=undefined; sync(); i=undefined; V(t,{n,'비교 횟수':cmp,'교환 횟수':sw}); t.s('$END',`정렬 끝: [${S.slice(1).join(', ')}]. 비교 ${cmp}번 = n(n−1)/2 = ${n*(n-1)/2} (항상), 교환 ${sw}번`); },
 cpx:['T(n) = n(n − 1)/2 비교 (every-case) ∈ Θ(n²)','Θ(1) (제자리 정렬)','교환 횟수는 입력에 따라 0 ~ n(n − 1)/2'],
 dg:['anal','sorts','order'],
 va:{n:'원소 수',i:'값을 확정할 자리',j:'S[i]와 비교하는 뒤쪽 칸','비교 횟수':'S[i] > S[j] 비교 횟수 (기본 연산)','교환 횟수':'실제로 바꾼 횟수'},
 key:['바깥 i 한 바퀴가 끝나면 S[i]에 남은 것 중 최솟값이 들어감 (초록 = 확정).','비교 횟수는 입력과 상관없이 n(n − 1)/2 → every-case Θ(n²).','교환 횟수: 이미 정렬이면 0, 역순이면 n(n − 1)/2 (최악).'],
 what:['i번째 자리와 그 뒤의 모든 원소를 비교해, 더 작은 값이 나오면 바꾸는 방식으로 정렬한다.'],
 syn:[['exchange S[i] and S[j]','두 칸의 값을 맞바꿈 (의사 코드 표기, 실제 코드는 임시 변수 사용)'],['for (j = i+1; …)','안쪽 반복은 i 바로 다음 칸부터']],
 ez:[['for (i = 1','값을 확정할 자리 i'],['for (j = i+1','i 뒤의 칸들을 하나씩'],['if (S[i] > S[j])','뒤쪽이 더 작으면'],['exchange S[i]','맞바꿈']]});
