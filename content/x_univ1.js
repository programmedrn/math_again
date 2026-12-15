// 보강: 수학의 기초, 해석학 — 개념에서 쓴 정리의 증명과 응용·증명 문제
(function () {
const M = String.raw;
const X = (id, more) => MATH.extend(id, more);

X('u-proof', {
  problems: [
    {
      difficulty: 1, kind: '증명',
      problem: M`모든 정수 $n$에 대해 $n^3-n$은 $6$의 배수임을 증명하라.`,
      solution: M`$n^3-n=(n-1)n(n+1)$은 연속한 세 정수의 곱이다. 연속한 두 정수 중 하나는 짝수, 연속한 세 정수 중 하나는 $3$의 배수이므로 $2\cdot3=6$의 배수.`,
    },
    {
      difficulty: 2, kind: '응용', title: '잘린 체스판 (불변량)',
      problem: M`$8\times8$ 체스판에서 대각선 반대편 두 모서리 칸을 잘라냈다. 남은 $62$칸을 $1\times2$ 도미노 $31$개로 빈틈없이 덮을 수 없음을 증명하라.`,
      hint: M`색을 세어 보자.`,
      solution: M`
대각선 반대 모서리 두 칸은 같은 색(예: 흰색)이다. 남은 판은 흰색 $30$칸, 검은색 $32$칸.
도미노 하나는 항상 흰색 하나와 검은색 하나를 덮으므로 $31$개는 흰색 $31$, 검은색 $31$을 덮는다 — 모순.
"바뀌지 않는 양(불변량)"을 찾는 것은 불가능성 증명의 강력한 도구다.`,
    },
    {
      difficulty: 2, kind: '증명', title: '틀린 귀납법 찾기',
      problem: M`"모든 말은 같은 색이다"의 다음 '증명'에서 틀린 곳을 찾아라.
$n=1$이면 자명. $n$마리 무리가 모두 같은 색이라 하자. $n+1$마리 중 첫 $n$마리는 같은 색이고, 마지막 $n$마리도 같은 색이다. 두 무리가 겹치므로 전체가 같은 색이다.`,
      solution: M`
$n=1\to2$일 때 "첫 $1$마리"와 "마지막 $1$마리"는 겹치지 않는다. 겹침 논증은 $n\ge2$에서만 성립하므로 $P(1)\Rightarrow P(2)$가 증명되지 않았다.
귀납 단계는 **모든** $k\ge1$에서 성립해야 한다는 것을 보여 주는 예.`,
    },
  ],
});

X('u-sets', {
  proofs: [
    {
      title: '역상은 연산을 보존하고, 상은 교집합을 보존하지 않는다',
      statement: M`$f:A\to B$에 대해 $f^{-1}(T_1\cap T_2)=f^{-1}(T_1)\cap f^{-1}(T_2)$, $f^{-1}(T^c)=f^{-1}(T)^c$이고, $f(S_1\cap S_2)\subseteq f(S_1)\cap f(S_2)$ (일반적으로 등호 아님).`,
      proof: M`
$a\in f^{-1}(T_1\cap T_2)\iff f(a)\in T_1\text{ 그리고 }f(a)\in T_2\iff a\in f^{-1}(T_1)\cap f^{-1}(T_2)$. 여집합도 같은 방식 ($f(a)\notin T\iff a\notin f^{-1}(T)$).
$b\in f(S_1\cap S_2)$이면 $b=f(s)$, $s\in S_1\cap S_2$이므로 $b\in f(S_1)\cap f(S_2)$.
등호가 깨지는 예: $f(x)=x^2$, $S_1=\{-1\}$, $S_2=\{1\}$이면 $f(S_1\cap S_2)=\varnothing$, $f(S_1)\cap f(S_2)=\{1\}$. ($f$가 단사이면 등호.)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '시계 산술',
      problem: M`정수에서 $a\sim b\iff12\mid a-b$는 동치관계이다. 동치류는 몇 개인가? 지금 $9$시일 때 $100$시간 뒤의 시각은?`,
      answer: M`$12$개, $1$시`,
      solution: M`동치류는 나머지 $0,1,\dots,11$에 대응하는 $12$개 ($\mathbb Z/12\mathbb Z$). $9+100=109=9\cdot12+1$이므로 $1$시.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$f:A\to B$, $g:B\to C$일 때 (1) $f,g$가 단사이면 $g\circ f$는 단사, (2) $g\circ f$가 전사이면 $g$는 전사, (3) $g\circ f$가 단사이면 $f$는 단사임을 증명하라.`,
      solution: M`
(1) $g(f(a))=g(f(a'))$ ⟹ ($g$ 단사) $f(a)=f(a')$ ⟹ ($f$ 단사) $a=a'$.
(2) $c\in C$이면 $g(f(a))=c$인 $a$가 있으므로 $b=f(a)$가 $g(b)=c$.
(3) $f(a)=f(a')$이면 $g(f(a))=g(f(a'))$이므로 $a=a'$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$A$의 분할 $\{A_i\}$가 주어지면 "$a\sim b\iff a,b$가 같은 $A_i$에 속함"이 동치관계이고 그 동치류가 정확히 $A_i$들임을 보여라.`,
      solution: M`
반사: $a$는 어떤 $A_i$에 속한다(합집합이 $A$). 대칭: 정의상 자명. 추이: $a,b\in A_i$, $b,c\in A_j$이면 $b\in A_i\cap A_j$이므로 서로소 조건에서 $i=j$, 따라서 $a,c\in A_i$.
$a\in A_i$이면 $[a]=\{x:x\in A_i\}=A_i$. (개념의 "동치관계 ⟷ 분할" 대응의 반대 방향.)`,
    },
  ],
});

X('u-card', {
  proofs: [
    {
      title: '$\\mathbb N\\times\\mathbb N$은 가산',
      statement: M`$\varphi(m,n)=2^{m-1}(2n-1)$은 $\mathbb N\times\mathbb N\to\mathbb N$ 전단사이다.`,
      proof: M`
모든 자연수는 "$2$의 거듭제곱 × 홀수"로 유일하게 쓰인다 (소인수분해에서 $2$를 모두 뽑아낸다). $2^{m-1}$이 $2$의 거듭제곱 부분, $2n-1$이 홀수 부분.
(대각선으로 $(1,1),(1,2),(2,1),(1,3),\dots$ 세는 칸토어의 방법도 같은 결론이다.)`,
    },
    {
      title: '가산 개의 가산집합의 합집합은 가산',
      statement: M`각 $A_m$ ($m\in\mathbb N$)이 가산이면 $\bigcup_mA_m$은 가산이다.`,
      proof: M`
각 $A_m$을 $a_{m1},a_{m2},\dots$로 나열한다(유한이면 반복해서 채운다 — 이때 각 $m$마다 나열 하나를 동시에 고르는 데 선택공리(가산 선택)를 쓴다).
$(m,n)\mapsto a_{mn}$은 $\mathbb N\times\mathbb N$에서 합집합으로의 전사이고, $\mathbb N\times\mathbb N$은 가산이므로 합집합은 가산이다 (가산집합에서 전사로 덮이는 집합은 가산).`,
    },
    {
      title: '슈뢰더-베른슈타인 정리',
      statement: M`단사 $f:A\to B$와 단사 $g:B\to A$가 있으면 전단사 $h:A\to B$가 있다.`,
      proof: M`
$C_0=A\setminus g(B)$, $C_{k+1}=g(f(C_k))$, $C=\bigcup_kC_k$로 두고
$h(a)=f(a)$ ($a\in C$), $h(a)=g^{-1}(a)$ ($a\notin C$)로 정의한다. ($a\notin C$이면 $a\notin C_0$이므로 $a\in g(B)$이고 $g$가 단사라 $g^{-1}(a)$가 하나로 정해진다.)
**단사**: 두 경우 안에서는 각각 단사. $a\in C$, $a'\notin C$인데 $f(a)=g^{-1}(a')$이면 $a'=g(f(a))\in g(f(C_k))=C_{k+1}\subseteq C$ — 모순.
**전사**: $b\in B$. $g(b)\notin C$이면 $h(g(b))=b$. $g(b)\in C$이면 $g(b)\notin C_0$이므로 $g(b)\in C_{k+1}=g(f(C_k))$, $g$ 단사로 $b\in f(C_k)$, 즉 $b=f(a)=h(a)$ ($a\in C_k$).`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '증명', title: '힐베르트 호텔',
      problem: M`$[0,1]$에서 $(0,1)$로 가는 전단사를 명시적으로 만들어라.`,
      hint: M`$0,1,\frac12,\frac13,\frac14,\dots$를 두 칸씩 밀어 넣자.`,
      solution: M`
$h(0)=\frac12$, $h(1)=\frac13$, $h\left(\frac1n\right)=\frac1{n+2}$ ($n\ge2$), 나머지 $x$는 $h(x)=x$.
수열 $\{0,1,\frac12,\frac13,\dots\}$을 $\{\frac12,\frac13,\frac14,\dots\}$로 한 칸씩(두 칸) 밀어서 끝점 두 개의 자리를 만든다 — "꽉 찬 무한 호텔에 새 손님 받기".`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`$(0,1)$과 $\mathbb R$이 대등함을 보여라.`,
      answer: M`예: $x\mapsto\tan\left(\pi x-\frac\pi2\right)$`,
      solution: M`$x\mapsto\pi x-\frac\pi2$는 $(0,1)\to\left(-\frac\pi2,\frac\pi2\right)$ 전단사, $\tan$은 $\left(-\frac\pi2,\frac\pi2\right)\to\mathbb R$ 전단사(순증가, 양 끝에서 $\pm\infty$). 합성하면 된다.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$|\mathbb R|=|\mathcal P(\mathbb N)|$임을 슈뢰더-베른슈타인으로 보여라.`,
      hint: M`$\mathbb R\to\mathcal P(\mathbb Q)$: $x\mapsto\{q\in\mathbb Q:q<x\}$. 반대로 $\mathcal P(\mathbb N)\to\mathbb R$: 부분집합 $S$를 소수 $0.d_1d_2\cdots$ ($d_n=1$ if $n\in S$ else $0$)로.`,
      solution: M`
$x\mapsto\{q<x\}$는 단사 (유리수의 조밀성: $x<y$이면 사이에 유리수가 있어 두 집합이 다르다). $|\mathcal P(\mathbb Q)|=|\mathcal P(\mathbb N)|$이므로 $|\mathbb R|\le|\mathcal P(\mathbb N)|$.
$S\mapsto\sum_{n\in S}10^{-n}$은 단사 (숫자가 $0,1$뿐이라 $0.0999\cdots=0.1$ 같은 이중 표현 문제가 없다). 따라서 $|\mathcal P(\mathbb N)|\le|\mathbb R|$. 슈뢰더-베른슈타인으로 등호.`,
    },
  ],
});

X('u-complete', {
  proofs: [
    {
      title: '$\\sqrt2$의 존재',
      statement: M`$x^2=2$인 양의 실수 $x$가 존재한다.`,
      proof: M`
$A=\{t>0:t^2<2\}$는 $1\in A$이고 $2$가 상계(=$t\ge2$면 $t^2\ge4$)이므로 $s=\sup A$가 존재.
$s^2<2$라 하자. $0<h<1$이면 $(s+h)^2\le s^2+h(2s+1)$이므로 $h<\frac{2-s^2}{2s+1}$으로 잡으면 $s+h\in A$ — $s$가 상계라는 데 모순.
$s^2>2$라 하자. $h=\frac{s^2-2}{2s}$이면 $(s-h)^2>s^2-2sh=2$, 그래서 $s-h$도 상계 — 최소상계라는 데 모순. 따라서 $s^2=2$.
(같은 집합을 $\mathbb Q$에서 생각하면 상한이 없다 — 완비성이 정확히 필요한 곳.)`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '증명',
      problem: M`$A,B$가 공집합이 아니고 위로 유계이면 $\sup(A+B)=\sup A+\sup B$임을 증명하라. ($A+B=\{a+b\}$)`,
      solution: M`
$a+b\le\sup A+\sup B$이므로 상계이고 $\sup(A+B)\le\sup A+\sup B$.
$\varepsilon>0$에 대해 $a>\sup A-\frac\varepsilon2$, $b>\sup B-\frac\varepsilon2$인 $a,b$가 있으므로 $a+b>\sup A+\sup B-\varepsilon$. ε-특성화로 등호.`,
    },
    {
      difficulty: 2, kind: '응용', title: '소수 전개',
      problem: M`실수 $x\in[0,1)$의 소수 전개 $0.d_1d_2d_3\cdots$가 존재함을 완비성을 이용해 설명하라.`,
      solution: M`
$d_1=\lfloor10x\rfloor$, $d_2=\lfloor100x\rfloor-10d_1$, …로 정하면 $x_n=0.d_1\cdots d_n$은 $x_n\le x<x_n+10^{-n}$.
$x_n$은 증가하고 위로 유계이므로 $\sup x_n$이 있고, 위 부등식과 아르키메데스 성질로 $\sup x_n=x$. 즉 "무한소수"는 부분 소수들의 상한(극한)이다.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`순서체 $F$가 아르키메데스 성질을 갖지 않으면(어떤 $x$보다 큰 자연수가 없으면) 완비성 공리도 성립하지 않음을 보여라.`,
      solution: M`
$\mathbb N\subseteq F$가 $x$로 위로 유계이므로 완비성이 성립한다면 $s=\sup\mathbb N$이 있다. $s-1$은 상계가 아니므로 $n>s-1$인 $n\in\mathbb N$이 있고, 그러면 $n+1>s$ — $s$가 상계라는 데 모순.
즉 아르키메데스 성질은 완비성에서 나온다 (개념의 증명과 같은 논리의 대우).`,
    },
  ],
});

X('u-seqlim', {
  proofs: [
    {
      title: '극한의 유일성과 수렴수열의 유계성',
      statement: M`수열의 극한은 많아야 하나이고, 수렴하는 수열은 유계이다.`,
      proof: M`
$a_n\to L$, $a_n\to L'$, $L\ne L'$이라 하고 $\varepsilon=\frac{|L-L'|}2$. 충분히 큰 $n$에서 $|L-L'|\le|L-a_n|+|a_n-L'|<2\varepsilon=|L-L'|$ — 모순.
$\varepsilon=1$에 대한 $N$을 잡으면 $n\ge N$에서 $|a_n|<|L|+1$. 따라서 $|a_n|\le\max(|a_1|,\dots,|a_{N-1}|,|L|+1)$.`,
    },
    {
      title: '샌드위치 정리',
      statement: M`$a_n\le c_n\le b_n$이고 $a_n\to L$, $b_n\to L$이면 $c_n\to L$.`,
      proof: M`$\varepsilon>0$에 대해 충분히 큰 $n$에서 $L-\varepsilon<a_n\le c_n\le b_n<L+\varepsilon$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '바빌로니아 제곱근',
      problem: M`$a_1=2$, $a_{n+1}=\frac12\left(a_n+\frac2{a_n}\right)$이 $\sqrt2$로 수렴함을 증명하고 $a_2,a_3,a_4$를 계산하라.`,
      hint: M`산술-기하로 $a_{n+1}\ge\sqrt2$, 그리고 $a_{n+1}-a_n=\frac{2-a_n^2}{2a_n}\le0$.`,
      answer: M`$1.5$, $1.41\overline{6}$, $1.4142157\cdots$`,
      solution: M`
$a_{n+1}\ge\sqrt{a_n\cdot\frac2{a_n}}=\sqrt2$이고, 그러면 $a_{n+1}-a_n=\frac{2-a_n^2}{2a_n}\le0$. 아래로 유계인 감소수열 → 수렴.
극한 $L$은 $L=\frac12\left(L+\frac2L\right)$, $L\ge\sqrt2>0$ ⟹ $L=\sqrt2$.
오차가 매 단계 거의 제곱으로 줄어든다(정확한 자릿수가 두 배씩) — 뉴턴 방법의 특수한 경우.`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`$|r|<1$이면 $r^n\to0$임을 ε-N으로 증명하라.`,
      solution: M`
$r=0$은 자명. $|r|=\frac1{1+h}$ ($h>0$)로 쓰면 베르누이 부등식으로 $|r|^n\le\frac1{1+nh}<\frac1{nh}$.
$\varepsilon>0$이면 $N>\frac1{h\varepsilon}$으로 잡아 $n\ge N$에서 $|r^n|<\varepsilon$.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$a_n>0$이고 $\frac{a_{n+1}}{a_n}\to L<1$이면 $a_n\to0$임을 증명하라. 이를 이용해 $\frac{n^{10}}{2^n}\to0$을 보여라.`,
      solution: M`
$L<r<1$이면 $n\ge N$에서 $a_{n+1}\le ra_n$, 따라서 $a_n\le a_Nr^{n-N}\to0$.
$\frac{a_{n+1}}{a_n}=\frac12\left(1+\frac1n\right)^{10}\to\frac12$. "지수함수는 어떤 다항식보다 빨리 자란다."`,
    },
  ],
});

X('u-cauchy', {
  proofs: [
    {
      title: '축약 수열은 코시 수열',
      statement: M`$0<r<1$이고 모든 $n$에서 $|a_{n+2}-a_{n+1}|\le r|a_{n+1}-a_n|$이면 $(a_n)$은 코시 수열이다.`,
      proof: M`
$d=|a_2-a_1|$이면 $|a_{k+1}-a_k|\le r^{k-1}d$. $m>n$이면
$|a_m-a_n|\le\sum_{k=n}^{m-1}r^{k-1}d<\frac{r^{n-1}d}{1-r}\to0$.
($\varepsilon>0$에 대해 $\frac{r^{N-1}d}{1-r}<\varepsilon$인 $N$을 잡으면 된다.)`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '$\\cos x=x$의 해',
      problem: M`$x_1=1$, $x_{n+1}=\cos x_n$이 수렴함을 보이고, 극한이 $\cos x=x$의 유일한 해임을 설명하라. (계산기로 반복하면 $0.739085\cdots$)`,
      hint: M`$x_n\in[\cos1,1]$이고 이 구간에서 $|\sin t|\le\sin1<1$. 평균값 정리.`,
      solution: M`
$[0,1]$에서 $\cos$의 값은 $[\cos1,1]\subset[0,1]$이므로 $x_n$은 그 안에 머문다.
평균값 정리: $|x_{n+2}-x_{n+1}|=|\cos x_{n+1}-\cos x_n|\le\sin1\cdot|x_{n+1}-x_n|$, $r=\sin1\approx0.84<1$.
축약 수열이므로 코시 → 수렴. 극한 $L$은 연속성으로 $L=\cos L$. 해가 두 개면 $|L-L'|=|\cos L-\cos L'|\le r|L-L'|$이라 $L=L'$.`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`코시 수열은 유계임을 증명하라.`,
      solution: M`$\varepsilon=1$: $n\ge N$이면 $|a_n-a_N|<1$, 즉 $|a_n|<|a_N|+1$. 앞의 유한 개 항과 함께 최댓값을 취한다.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$a_n=\displaystyle\sum_{k=1}^n\frac{\sin k}{k^2}$이 수렴함을 코시 판정법으로 보여라.`,
      solution: M`
$m>n$이면 $|a_m-a_n|\le\sum_{k=n+1}^m\frac1{k^2}<\sum_{k=n+1}^m\left(\frac1{k-1}-\frac1k\right)<\frac1n$.
$N>\frac1\varepsilon$이면 코시 조건이 성립. 극한값을 몰라도 수렴을 보일 수 있다는 것이 코시 판정법의 힘이다.`,
    },
  ],
});

X('u-cont', {
  proofs: [
    {
      title: '수열 판정 ⇒ 연속',
      statement: M`$a$로 수렴하는 모든 수열 $x_n$에 대해 $f(x_n)\to f(a)$이면 $f$는 $a$에서 연속이다.`,
      proof: M`
대우로 보인다. $f$가 $a$에서 불연속이면 어떤 $\varepsilon_0>0$에 대해 모든 $\delta>0$이 실패한다: $|x-a|<\delta$인데 $|f(x)-f(a)|\ge\varepsilon_0$인 $x$가 있다.
$\delta=\frac1n$마다 그런 $x_n$을 고르면 $x_n\to a$인데 $|f(x_n)-f(a)|\ge\varepsilon_0$ — $f(x_n)\not\to f(a)$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '지구 반대편의 같은 기온',
      problem: M`적도 위의 기온 $T(\theta)$ ($\theta$: 경도, $2\pi$ 주기)가 연속이면, 적도 위에 정반대인 두 지점 중 기온이 같은 쌍이 있음을 증명하라.`,
      hint: M`$g(\theta)=T(\theta)-T(\theta+\pi)$.`,
      solution: M`
$g(\theta+\pi)=T(\theta+\pi)-T(\theta+2\pi)=-g(\theta)$. $g(0)$과 $g(\pi)=-g(0)$은 부호가 반대(또는 $0$)이므로 사잇값 정리로 $g(c)=0$인 $c\in[0,\pi]$가 있다.
(2차원 버전: 지구 위에는 기온과 기압이 모두 같은 정반대 두 지점이 있다 — 보르수크-울람 정리.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`디리클레 함수 $D(x)=1$ ($x\in\mathbb Q$), $0$ ($x\notin\mathbb Q$)는 모든 점에서 불연속임을 보여라.`,
      solution: M`
임의의 $a$에 대해, 조밀성으로 $a$로 수렴하는 유리수열 $q_n$과 무리수열 $r_n$이 있다. $D(q_n)\to1$, $D(r_n)\to0$이므로 둘 중 적어도 하나는 $D(a)$로 가지 않는다 — 수열 판정으로 불연속.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$f:[a,b]\to\mathbb R$이 연속이면 $f([a,b])$는 닫힌 구간 $[m,M]$임을 증명하라.`,
      solution: M`
최대·최소 정리로 $m=f(c_1)$, $M=f(c_2)$가 있다. 상은 $[m,M]$에 포함된다.
$m<k<M$이면 $c_1,c_2$ 사이의 닫힌 구간에서 사잇값 정리를 쓰면 $f(c)=k$. 따라서 상은 정확히 $[m,M]$.
("연속함수는 콤팩트·연결 집합을 콤팩트·연결 집합으로 보낸다"의 1차원 판.)`,
    },
  ],
});

X('u-unif', {
  proofs: [
    {
      title: '바이어슈트라스 M-판정법',
      statement: M`$|f_n(x)|\le M_n$ (모든 $x\in D$)이고 $\sum M_n<\infty$이면 $\sum f_n$은 $D$에서 균등수렴한다.`,
      proof: M`
각 $x$에서 $\sum|f_n(x)|\le\sum M_n$이므로 $\sum f_n(x)$는 절대수렴; 합을 $S(x)$, 부분합을 $S_N$이라 하자.
$|S(x)-S_N(x)|=\left|\sum_{n>N}f_n(x)\right|\le\sum_{n>N}M_n$. 우변은 $x$와 무관하고 $N\to\infty$일 때 $0$ (수렴하는 급수의 꼬리). 따라서 $\sup_x|S-S_N|\to0$.`,
    },
    {
      title: '균등수렴과 적분의 교환',
      statement: M`$f_n$이 $[a,b]$에서 연속이고 $f$로 균등수렴하면 $\int_a^bf_n\to\int_a^bf$.`,
      proof: M`
$f$는 연속(균등극한)이라 적분가능. $\left|\int_a^bf_n-\int_a^bf\right|\le\int_a^b|f_n-f|\le(b-a)\sup|f_n-f|\to0$.
점별수렴이면 실패할 수 있다: $f_n=nx(1-x^2)^n$ (위의 문제)은 $0$으로 점별수렴하지만 $\int_0^1f_n=\frac n{2(n+1)}\to\frac12$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '증명',
      problem: M`$f_n(x)=x^n$은 $[0,1]$에서 점별수렴하지만 균등수렴하지 않음을 보여라. $[0,\frac12]$에서는?`,
      solution: M`
극한 $f=0$ ($x<1$), $f(1)=1$은 불연속이므로 (연속함수의 균등극한은 연속) 균등수렴이 아니다. 또는 $\sup_{[0,1)}x^n=1$.
$[0,\frac12]$에서는 $\sup|x^n|=2^{-n}\to0$ → 균등수렴.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$f$가 구간 $I$에서 미분가능하고 $|f'|\le K$이면 $f$는 $I$에서 균등연속임을 보여라. 이로써 $\sin x$, $\sqrt{x^2+1}$이 $\mathbb R$에서 균등연속임을 보여라.`,
      solution: M`
평균값 정리: $|f(x)-f(y)|=|f'(c)||x-y|\le K|x-y|$ (립시츠). $\delta=\frac\varepsilon K$.
$|\cos x|\le1$, $\left|\frac x{\sqrt{x^2+1}}\right|<1$.`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`$\displaystyle F(x)=\sum_{n=1}^\infty\frac{\sin nx}{n^2}$이 $\mathbb R$ 전체에서 연속함수임을 보여라.`,
      solution: M`$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$, $\sum\frac1{n^2}<\infty$ → M-판정법으로 균등수렴. 연속함수의 균등극한이므로 연속. (푸리에 급수가 연속함수를 나타낼 조건을 보이는 전형적 방법.)`,
    },
  ],
});

X('u-taylor', {
  proofs: [
    {
      title: '수렴반경의 존재 (아벨 보조정리)',
      statement: M`$\sum c_kx_0^k$이 수렴하면 $|x|<|x_0|$인 모든 $x$에서 $\sum c_kx^k$은 절대수렴한다. 따라서 수렴하는 $|x|$들의 상한 $R$이 수렴반경이다.`,
      proof: M`
수렴하므로 $c_kx_0^k\to0$, 특히 $|c_kx_0^k|\le B$. $|c_kx^k|=|c_kx_0^k|\left|\frac x{x_0}\right|^k\le Br^k$, $r=\left|\frac x{x_0}\right|<1$.
등비급수와 비교하면 절대수렴. 수렴하는 점들의 절댓값의 상한을 $R$이라 하면 $|x|<R$에서 수렴, $|x|>R$에서 발산.`,
    },
    {
      title: '$e^{-1/x^2}$: 테일러 급수가 함수와 다른 예',
      statement: M`$f(x)=e^{-1/x^2}$ ($x\ne0$), $f(0)=0$은 모든 차수의 도함수가 존재하고 $f^{(k)}(0)=0$이다. 그래서 $0$에서의 테일러 급수는 $0$이지만 $f\ne0$.`,
      proof: M`
$x\ne0$에서 귀납적으로 $f^{(k)}(x)=P_k\left(\frac1x\right)e^{-1/x^2}$ ($P_k$는 다항식).
$t=\frac1x$로 두면 $t^me^{-t^2}\to0$ ($|t|\to\infty$)이므로 $\frac{f^{(k)}(x)-0}{x}=\frac1xP_k\left(\frac1x\right)e^{-1/x^2}\to0$. 귀납적으로 $f^{(k+1)}(0)=0$.
$R_n(x)=f(x)\not\to0$ — 무한번 미분가능만으로는 급수 표현이 보장되지 않는다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '$\\sin x\\approx x-\\frac{x^3}6$의 정확도',
      problem: M`$|x|\le0.5$에서 $\sin x\approx x-\frac{x^3}6$의 오차 한계를 구하여라.`,
      answer: M`$\frac{0.5^5}{120}\approx0.00026$ 이하`,
      solution: M`$x^4$ 항이 $0$이므로 4차 테일러 다항식과 같고, 나머지는 $\frac{|\sin^{(5)}(c)|}{5!}|x|^5\le\frac{0.5^5}{120}\approx2.6\times10^{-4}$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '$e$ 계산하기',
      problem: M`$e\approx\sum_{k=0}^9\frac1{k!}$의 오차가 $10^{-6}$보다 작음을 보여라.`,
      solution: M`라그랑주 나머지: $0<e-\sum_{k=0}^9\frac1{k!}=\frac{e^c}{10!}<\frac3{3628800}<10^{-6}$ ($0<c<1$, $e<3$). 합은 $2.7182815\cdots$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '상대론과 고전역학',
      problem: M`상대론적 운동에너지는 $K=mc^2\left(\frac1{\sqrt{1-v^2/c^2}}-1\right)$이다. $v\ll c$일 때 $K\approx\frac12mv^2$임을 보여라.`,
      solution: M`$(1-u)^{-1/2}=1+\frac12u+\frac38u^2+\cdots$ ($|u|<1$). $u=\frac{v^2}{c^2}$이면 $K=mc^2\left(\frac{v^2}{2c^2}+\frac38\frac{v^4}{c^4}+\cdots\right)=\frac12mv^2+\frac38\frac{mv^4}{c^2}+\cdots$.`,
    },
    {
      difficulty: 3, kind: '증명', title: '라이프니츠 급수',
      problem: M`$\frac1{1+t^2}=1-t^2+t^4-\cdots$을 적분해 $\displaystyle\frac\pi4=1-\frac13+\frac15-\frac17+\cdots$를 증명하라. (끝점 $x=1$에서의 수렴에 주의)`,
      hint: M`유한 등비합: $\frac1{1+t^2}=\sum_{k=0}^{n-1}(-t^2)^k+\frac{(-t^2)^n}{1+t^2}$.`,
      solution: M`
힌트의 식을 $0$부터 $1$까지 적분: $\frac\pi4=\arctan1=\sum_{k=0}^{n-1}\frac{(-1)^k}{2k+1}+(-1)^n\int_0^1\frac{t^{2n}}{1+t^2}dt$.
나머지의 절댓값 $\le\int_0^1t^{2n}dt=\frac1{2n+1}\to0$. 따라서 급수가 $\frac\pi4$로 수렴한다.
(거듭제곱급수의 항별 적분을 수렴반경 끝점까지 쓰지 않고, 나머지를 직접 평가했다.)`,
    },
  ],
});
})();
