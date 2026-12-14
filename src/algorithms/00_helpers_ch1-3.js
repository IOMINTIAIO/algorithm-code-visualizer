/* ---------- 중간 범위(1~3장) 공용 도우미 ---------- */
const V = (t,o) => { t.st.v = Object.fromEntries(Object.entries(o).filter(([,x]) => x !== undefined)); };
const setA = (t,k,v,lo,o) => { t.st.a[k] = Object.assign({lo, v:v.slice()}, o||{}); };
const ptrs = (n,lo,pairs) => { const p={}; for(const [i,l] of pairs) if(i!==undefined && i>=lo && i<lo+n) (p[i]=p[i]||[]).push(l); return p; };
function mkSeg(t){ t.st.sg={n:[],cur:-1};
  return { add(p,v,lab,c){ const id=t.st.sg.n.length; t.st.sg.n.push({id,p:p==null?-1:p,v:v.slice(),lab:lab||'',c:c||'wait'}); return id; },
    set(id,o){ Object.assign(t.st.sg.n[id],o); if(o.v) t.st.sg.n[id].v=o.v.slice(); }, cur(id){ t.st.sg.cur=id; } }; }
function circ(n){ const r=n<=4?100:112; return [...Array(n)].map((_,i)=>{ const a=-Math.PI/2+2*Math.PI*i/n; return [i+1, Math.round(160+r*Math.cos(a)), Math.round(150+r*Math.sin(a))]; }); }
const lab1 = n => [...Array(n)].map((_,i)=>String(i+1));
const subName = A => A.length ? '{'+A.join(',')+'}' : '∅';

const DGMID = {
anal:`<div class="card"><h5>시간 복잡도 분석의 네 가지 (교안 1장)</h5><table><tr><th>이름</th><th>뜻</th><th>예</th></tr>
<tr><td><b>T(n)</b> every-case</td><td>입력 크기만 같으면 항상 같은 횟수</td><td>sum: n번 덧셈 · exchangesort: n(n−1)/2번 비교</td></tr>
<tr><td><b>W(n)</b> worst</td><td>가장 많이 걸리는 입력</td><td>순차 탐색: x가 없거나 맨 끝 → n</td></tr>
<tr><td><b>A(n)</b> average</td><td>모든 입력의 평균 (확률 가정 필요)</td><td>순차 탐색(x가 있을 때): (n + 1)/2</td></tr>
<tr><td><b>B(n)</b> best</td><td>가장 적게 걸리는 입력</td><td>순차 탐색: x가 첫 칸 → 1</td></tr></table>
<div class="note2">세는 것 = <b>기본 연산</b>(비교·덧셈 등) 횟수. 입력 크기 n에 대한 함수로 나타냄.</div></div>`,
order:`<div class="card"><h5>차수(order) — 커지는 속도 순서</h5><div class="row" style="flex-wrap:wrap"><span class="bx g">Θ(1)</span><span class="ar">&lt;</span><span class="bx g">Θ(lg n)</span><span class="ar">&lt;</span><span class="bx">Θ(n)</span><span class="ar">&lt;</span><span class="bx">Θ(n lg n)</span><span class="ar">&lt;</span><span class="bx y">Θ(n²)</span><span class="ar">&lt;</span><span class="bx y">Θ(n³)</span><span class="ar">&lt;</span><span class="bx c">Θ(2ⁿ)</span><span class="ar">&lt;</span><span class="bx c">Θ(n!)</span></div>
<table style="margin-top:8px"><tr><td><b>O(f(n))</b></td><td>상한: 충분히 큰 n에서 c·f(n) 이하</td></tr><tr><td><b>Ω(f(n))</b></td><td>하한: 충분히 큰 n에서 c·f(n) 이상</td></tr><tr><td><b>Θ(f(n))</b></td><td>O와 Ω 둘 다 = 같은 차수</td></tr></table>
<div class="note2">홈 화면의 "증가 속도 그래프"에서 n을 바꿔 가며 비교해 볼 수 있음.</div></div>`,
search2:`<div class="card"><h5>순차 탐색 vs 이진 탐색</h5><table><tr><th></th><th>순차 (1.1)</th><th>이진 (1.5 · 2.1)</th></tr><tr><td>입력 조건</td><td>아무 순서</td><td><b>정렬</b>되어 있어야 함</td></tr><tr><td>최악 비교</td><td>n</td><td>⌊lg n⌋ + 1</td></tr><tr><td>n = 1,024</td><td>1,024번</td><td>11번</td></tr><tr><td>n = 2³²</td><td>약 43억 번</td><td>33번</td></tr></table>
<div class="note2">이진 탐색은 한 번 비교할 때마다 남은 범위가 절반 → lg n.</div></div>`,
fibcmp:`<div class="card"><h5>피보나치: 재귀(1.6) vs 반복(1.7)</h5><table><tr><th>n</th><th>재귀 fib 호출 수</th><th>반복 fib2 계산 항 수</th></tr><tr><td>10</td><td>177</td><td>11</td></tr><tr><td>20</td><td>21,891</td><td>21</td></tr><tr><td>30</td><td>2,692,537</td><td>31</td></tr></table>
<div class="note2">재귀판은 같은 fib(k)를 계속 다시 계산 → 호출 수 T(n) &gt; 2<sup>n/2</sup>. 반복판은 표 f에 적어 두고 재사용 → n + 1. (3장 동적계획의 출발점)</div></div>`,
dc:`<div class="card"><h5>분할정복(Divide-and-Conquer) 3단계</h5><div class="row"><span class="bx g">① 분할<br><small>작은 문제로 나눔</small></span><span class="ar">→</span><span class="bx y">② 정복<br><small>작은 문제를 재귀로 풂</small></span><span class="ar">→</span><span class="bx t">③ 통합<br><small>답을 합침 (필요하면)</small></span></div>
<div class="note2">하향식(top-down). 이진 탐색은 통합 단계가 없고, 합병 정렬은 통합(merge)이 핵심, 빠른 정렬은 분할(partition)이 핵심.<br>쓰지 말아야 할 때: 크기 n을 거의 n짜리 둘로 나누거나(→ 지수 시간), n/c짜리 n개로 나눌 때.</div></div>`,
sorts:`<div class="card"><h5>정렬 알고리즘 비교 (교안 1·2장)</h5><table><tr><th></th><th>교환 정렬</th><th>합병 정렬</th><th>빠른 정렬</th></tr>
<tr><td>최악 W(n)</td><td>n(n−1)/2</td><td>n lg n − (n − 1)</td><td>n(n−1)/2 (이미 정렬된 입력)</td></tr>
<tr><td>평균 A(n)</td><td>n(n−1)/2</td><td>Θ(n lg n)</td><td>≈ 1.38 (n+1) lg n</td></tr>
<tr><td>추가 공간</td><td>없음 (제자리)</td><td>2.2: 약 2n · 2.4: n (U 하나)</td><td>없음 (제자리, 재귀 스택만)</td></tr>
<tr><td>핵심 동작</td><td>i번째 자리에 최솟값</td><td>합병(merge)</td><td>분할(partition)</td></tr></table></div>`,
dpdc:`<div class="card"><h5>분할정복 vs 동적계획(DP)</h5><table><tr><th></th><th>분할정복 (2장)</th><th>동적계획 (3장)</th></tr><tr><td>방향</td><td>하향식 (큰 문제 → 작은 문제)</td><td>상향식 (작은 문제부터 표를 채움)</td></tr><tr><td>부분 문제</td><td>서로 겹치지 않을 때 좋음</td><td>겹칠 때 좋음 (한 번 풀고 표에 저장)</td></tr><tr><td>예</td><td>합병 정렬, 빠른 정렬</td><td>이항계수, Floyd, 연쇄 행렬 곱셈</td></tr></table>
<div class="note2"><b>최적의 원칙</b>(principle of optimality): 최적해 안의 부분해도 그 부분 문제의 최적해. 최적화 문제에 DP를 쓰려면 이 성질이 성립해야 함.</div></div>`,
pascal:`<div class="card"><h5>이항계수 = 파스칼의 삼각형</h5><div class="row"><span class="bx">B[i−1][j−1]</span><span class="ar">+</span><span class="bx">B[i−1][j]</span><span class="ar">→</span><span class="bx g">B[i][j]</span></div>
<div class="note2">C(n, k) = C(n−1, k−1) + C(n−1, k) (0 &lt; k &lt; n), C(n, 0) = C(n, n) = 1. 바로 윗줄 두 칸만 보면 되므로 한 줄씩 위에서 아래로 채움.</div></div>`,
floyd:`<div class="card"><h5>Floyd: k번 정점을 거쳐 가면 더 짧은가?</h5><div class="row"><span class="bx">vi</span><span class="ar">— D[i][k] →</span><span class="bx g">vk</span><span class="ar">— D[k][j] →</span><span class="bx">vj</span></div>
<div class="note2">D<sup>(k)</sup>[i][j] = min(D<sup>(k−1)</sup>[i][j], D<sup>(k−1)</sup>[i][k] + D<sup>(k−1)</sup>[k][j]). k = 1 … n 순서로 "중간에 쓸 수 있는 정점"을 하나씩 늘림. 더 짧아지면 P[i][j] = k 로 기록 → path()로 경로 복원.</div></div>`,
chain:`<div class="card"><h5>연쇄 행렬 곱셈: 대각선 순서로 채움</h5><div class="row"><span class="bx">M[i][k]</span><span class="ar">+</span><span class="bx">M[k+1][j]</span><span class="ar">+</span><span class="bx y">d<sub>i−1</sub>·d<sub>k</sub>·d<sub>j</sub></span><span class="ar">→ 최소 →</span><span class="bx g">M[i][j]</span></div>
<div class="note2">A<sub>i</sub>의 크기 = d<sub>i−1</sub> × d<sub>i</sub>. diagonal = j − i = 1 (두 개 곱) → 2 → … → n − 1 (전체). 마지막에 A<sub>k</sub>와 A<sub>k+1</sub> 사이를 나누는 k를 P[i][j]에 기록.</div></div>`,
obst:`<div class="card"><h5>최적 이진 탐색 트리</h5><div class="row"><span class="bx">A[i][k−1] (왼쪽)</span><span class="ar">+</span><span class="bx">A[k+1][j] (오른쪽)</span><span class="ar">+</span><span class="bx y">p<sub>i</sub> + … + p<sub>j</sub></span><span class="ar">→ 최소 →</span><span class="bx g">A[i][j]</span></div>
<div class="note2">k = 루트 후보. 루트 아래로 한 칸씩 내려가므로 구간의 모든 키가 비교 1번씩 더 → 확률 합을 더함. 평균 검색 시간 = Σ (깊이 + 1) × p.</div></div>`,
tspdp:`<div class="card"><h5>외판원 문제 DP</h5><div class="row"><span class="bx">vi</span><span class="ar">— W[i][j] →</span><span class="bx g">vj ∈ A</span><span class="ar">— D[j][A − {vj}] →</span><span class="bx">… → v1</span></div>
<div class="note2">D[vi][A] = A의 도시를 한 번씩 모두 거쳐 v1로 돌아가는 최소 비용. D[vi][∅] = W[i][1]. 집합 A의 크기 k = 1, 2, …, n − 2 순서로 채우고 마지막에 D[v1][V − {v1}]. 시간 Θ(n²2ⁿ), 공간 Θ(n2ⁿ).</div></div>`,
bstcard:`<div class="card"><h5>이진 탐색 트리(BST)</h5><div class="row"><span class="bx">왼쪽 서브트리 &lt; 루트</span><span class="bx g">루트</span><span class="bx">루트 &lt; 오른쪽 서브트리</span></div>
<div class="note2">찾는 키가 작으면 왼쪽, 크면 오른쪽으로 한 칸. 비교 횟수 = 깊이 + 1. 같은 키들도 넣는 순서에 따라 트리 모양(→ 탐색 시간)이 달라짐 → 3.5절 최적 이진 탐색 트리의 동기.</div></div>`};
