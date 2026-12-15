(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u1',
  level: '대학',
  title: '집합론과 수학의 기초',
  desc: '논리와 증명, 집합·함수·동치관계, 가산성에서 출발해 ZFC 공리계, 정렬집합, 선택공리·초른의 보조정리, 기수·서수 초한산술까지 다룬다.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'u-proof',
    title: '논리와 증명 기법',
    summary: '양화사와 부정, 직접·대우·귀류·경우 나누기, 존재 증명, 강한 귀납법, 비둘기집 원리.',
    concept: M`
**양화사.** $\forall x\,P(x)$ (모든 $x$에 대해), $\exists x\,P(x)$ (어떤 $x$가 존재해서).
**순서가 중요하다**: $\forall x\,\exists y$는 "$y$가 $x$에 따라 달라도 됨", $\exists y\,\forall x$는 "하나의 $y$가 모든 $x$에 통함".

**부정 규칙.** $\lnot\forall x\,P\equiv\exists x\,\lnot P$, $\ \lnot\exists x\,P\equiv\forall x\,\lnot P$, $\ \lnot(p\Rightarrow q)\equiv p\land\lnot q$.
복잡한 정의(수렴, 연속, 균등연속…)를 부정할 때는 양화사를 왼쪽부터 하나씩 뒤집고, 마지막 부등식만 부정한다.

**증명 기법.**

- 직접 증명: 가정에서 출발해 결론으로.
- 대우: $\lnot q\Rightarrow\lnot p$.
- 귀류법: $p\land\lnot q$에서 모순.
- 경우 나누기: 모든 경우를 빠짐없이.
- 존재 증명: 구성적(직접 만들어 보이기) / 비구성적(없다고 하면 모순).
- 강한 귀납법: $P(1),\dots,P(k)$가 모두 참이면 $P(k+1)$이 참임을 보인다.

**비둘기집 원리.** $n+1$개의 물건을 $n$개의 상자에 넣으면 어떤 상자에는 2개 이상 들어간다.

> 대학 수학의 증명은 "정의를 정확히 쓰는 것"에서 절반이 끝난다. 정의를 문장 그대로 외우고, 양화사 구조를 보는 습관을 들이자.
`,
    proofs: [
      {
        title: '소인수분해의 존재 (강한 귀납법)',
        statement: M`$2$ 이상의 모든 자연수는 소수들의 곱으로 나타낼 수 있다.`,
        proof: M`
$n=2$는 소수. $2\le m<n$인 모든 $m$에 대해 성립한다고 가정하자.
$n$이 소수면 끝. 아니면 $n=ab$, $2\le a,b<n$. 가정에 의해 $a,b$는 각각 소수들의 곱이므로 $n$도 그렇다.
(보통의 귀납법으로는 $n-1$에 대한 가정만 있어서 $a,b$에 쓸 수 없다 — 강한 귀납법이 필요한 이유.)`,
      },
      {
        title: '비구성적 존재 증명',
        statement: M`$a^b$가 유리수가 되는 무리수 $a,b$가 존재한다.`,
        proof: M`
$x=\sqrt2^{\sqrt2}$를 생각하자.

- $x$가 유리수면 $a=b=\sqrt2$로 끝.
- $x$가 무리수면 $a=x,\ b=\sqrt2$로 두면 $a^b=\sqrt2^{\sqrt2\cdot\sqrt2}=\sqrt2^2=2$, 유리수.

어느 경우든 존재한다. (어느 쪽인지 몰라도 증명은 완결된다. 실제로 $\sqrt2^{\sqrt2}$는 무리수임이 알려져 있다 — 겔폰트-슈나이더 정리.)`,
      },
    ],
    examples: [
      {
        title: '수렴 정의의 부정',
        problem: M`"$a_n\to L$": $\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-L|<\varepsilon$. 이것의 부정을 쓰고 뜻을 설명하여라.`,
        solution: M`
$\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |a_n-L|\ge\varepsilon$.
뜻: 어떤 고정된 허용 오차 $\varepsilon$이 있어서, 아무리 뒤로 가도(어떤 $N$을 잡아도) 그 뒤에 $L$에서 $\varepsilon$ 이상 떨어진 항이 또 나온다. 즉 $L$에서 멀리 떨어진 항이 무한히 많다.`,
      },
      {
        title: '경우 나누기',
        problem: M`모든 정수 $n$에 대해 $n^3-n$은 $6$의 배수임을 보여라.`,
        solution: M`
$n^3-n=(n-1)n(n+1)$은 연속한 세 정수의 곱.
연속한 두 정수 중 하나는 짝수이므로 $2$의 배수. $n$을 $3$으로 나눈 나머지가 $0,1,2$인 경우 각각 $n,\ n-1,\ n+1$이 $3$의 배수이므로 $3$의 배수. $2,3$이 서로소이므로 $6$의 배수.`,
      },
      {
        title: '강한 귀납법',
        problem: M`$12$ 이상의 모든 자연수는 $4a+5b$ ($a,b\ge0$ 정수) 꼴로 나타낼 수 있음을 보여라.`,
        solution: M`
기초: $12=4\cdot3$, $13=4\cdot2+5$, $14=4+5\cdot2$, $15=5\cdot3$.
$n\ge16$이면 $12\le n-4<n$이므로 가정에 의해 $n-4=4a+5b$, 따라서 $n=4(a+1)+5b$.
(기초를 4개 둔 것은 "4씩 뒤로 가는" 귀납이기 때문.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`실수 전체에서 다음의 참·거짓을 판별하여라. (1) $\forall x\ \exists y:\ x+y=0$ (2) $\exists y\ \forall x:\ x+y=0$`,
        answer: M`(1) 참, (2) 거짓`,
        solution: M`
(1) 각 $x$에 대해 $y=-x$를 잡으면 된다.
(2) 그런 $y$가 있다면 $x=0$일 때 $y=0$, $x=1$일 때 $y=-1$이어야 하므로 모순.`,
      },
      {
        difficulty: 1,
        problem: M`$f$가 $a$에서 연속이라는 ε-δ 정의 "$\forall\varepsilon>0\ \exists\delta>0\ \forall x:\ |x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon$"의 부정을 써라.`,
        answer: M`$\exists\varepsilon>0\ \forall\delta>0\ \exists x:\ |x-a|<\delta\ \land\ |f(x)-f(a)|\ge\varepsilon$`,
        solution: M`양화사를 차례로 뒤집고, 마지막 $p\Rightarrow q$의 부정은 $p\land\lnot q$. 즉 "$a$에 아무리 가까운 범위를 잡아도 함숫값이 $\varepsilon$ 이상 튀는 점이 있다".`,
      },
      {
        difficulty: 2,
        problem: M`$\sqrt2+\sqrt3$은 무리수임을 증명하여라.`,
        hint: M`유리수 $r$이라 가정하고 제곱하면 $\sqrt6$이 유리수가 된다.`,
        solution: M`
$\sqrt2+\sqrt3=r\in\mathbb Q$라 하자. 제곱하면 $5+2\sqrt6=r^2$, $\sqrt6=\frac{r^2-5}2\in\mathbb Q$.
$\sqrt6=\frac mn$ (기약)이면 $m^2=6n^2$이므로 $m$은 짝수, $m=2k$: $2k^2=3n^2$이므로 $n$도 짝수 — 기약에 모순.`,
      },
      {
        difficulty: 3,
        problem: M`$\{1,2,\dots,2n\}$에서 $n+1$개의 수를 고르면, 그중 한 수가 다른 한 수를 나누는 두 수가 반드시 있음을 증명하여라.`,
        hint: M`모든 수를 $2^k\cdot m$ ($m$은 홀수)로 쓰자. 가능한 $m$은 몇 개인가?`,
        solution: M`
각 수를 $2^km$ ($m$ 홀수)로 쓴다. $m\in\{1,3,\dots,2n-1\}$로 $n$가지.
$n+1$개를 골랐으므로 비둘기집 원리에 의해 같은 $m$을 가진 두 수 $2^km,\ 2^lm$ ($k<l$)이 있고, 앞의 것이 뒤의 것을 나눈다.`,
      },
      {
        difficulty: 2,
        problem: M`$\{1,2,\dots,100\}$에서 $51$개의 수를 고르면 서로소인 두 수가 반드시 있음을 증명하여라.`,
        hint: M`$\{1,2\},\{3,4\},\dots,\{99,100\}$의 50쌍.`,
        solution: M`50개의 쌍 $\{2k-1,2k\}$로 나누면 51개 중 두 수가 같은 쌍에 들어간다(비둘기집). 연속한 두 정수는 서로소이다($d\mid n,\ d\mid n+1\Rightarrow d\mid1$).`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-sets',
    title: '집합, 함수, 동치관계',
    summary: '집합 연산과 드모르간, 상과 역상, 단사·전사·전단사, 역함수, 동치관계와 분할.',
    concept: M`
**집합 연산.** $A\cup B,\ A\cap B,\ A\setminus B,\ A^c$, 멱집합 $\mathcal P(A)$, 곱집합 $A\times B=\{(a,b)\}$.
드모르간: $(\bigcup A_i)^c=\bigcap A_i^c$, $(\bigcap A_i)^c=\bigcup A_i^c$.
집합의 등호 $A=B$는 **양방향 포함** $A\subseteq B,\ B\subseteq A$로 증명한다 (원소 추적).

**함수 $f:A\to B$.** 각 $a\in A$에 $B$의 원소 하나를 대응.

- 단사(일대일): $f(a)=f(a')\Rightarrow a=a'$
- 전사(위로): $\forall b\in B\ \exists a:\ f(a)=b$
- 전단사: 둘 다. ⟺ 역함수 $f^{-1}:B\to A$가 존재.

**상과 역상.** $f(S)=\{f(s):s\in S\}$, $f^{-1}(T)=\{a:f(a)\in T\}$ (역함수가 없어도 정의됨).
역상은 모든 연산을 보존한다: $f^{-1}(T_1\cap T_2)=f^{-1}(T_1)\cap f^{-1}(T_2)$ 등. 상은 $\cup$만 보존: $f(S_1\cap S_2)\subseteq f(S_1)\cap f(S_2)$.

**동치관계.** 반사적($a\sim a$), 대칭적, 추이적인 관계. 동치류 $[a]=\{x:x\sim a\}$.
동치관계와 **분할**(서로소이고 합이 전체인 부분집합들의 모임)은 일대일로 대응한다. 몫집합 $A/{\sim}$ = 동치류들의 집합.
`,
    proofs: [
      {
        title: '역함수 존재 ⟺ 전단사',
        statement: M`$f:A\to B$에 대해 $g\circ f=\mathrm{id}_A,\ f\circ g=\mathrm{id}_B$인 $g:B\to A$가 존재할 필요충분조건은 $f$가 전단사인 것이다.`,
        proof: M`
($\Rightarrow$) $f(a)=f(a')$이면 $a=g(f(a))=g(f(a'))=a'$: 단사. $b\in B$에 대해 $a=g(b)$이면 $f(a)=b$: 전사.
($\Leftarrow$) 전사이므로 각 $b$에 $f(a)=b$인 $a$가 있고, 단사이므로 유일하다. $g(b)=a$로 정의하면 $g(f(a))=a$, $f(g(b))=b$.`,
      },
      {
        title: '동치류는 분할을 이룬다',
        statement: M`$\sim$이 $A$ 위의 동치관계이면 두 동치류는 같거나 서로소이고, 모든 동치류의 합집합은 $A$이다.`,
        proof: M`
반사성으로 $a\in[a]$이므로 합집합은 $A$.
$[a]\cap[b]\ne\varnothing$이라 하고 $c$가 공통 원소라 하자: $c\sim a,\ c\sim b$. 대칭·추이성으로 $a\sim b$.
$x\in[a]$이면 $x\sim a\sim b$이므로 $x\in[b]$. 즉 $[a]\subseteq[b]$, 대칭적으로 $[b]\subseteq[a]$.`,
      },
    ],
    examples: [
      {
        title: '상은 교집합을 보존하지 않는다',
        problem: M`$f(S_1\cap S_2)\subseteq f(S_1)\cap f(S_2)$를 증명하고, 등호가 성립하지 않는 예를 들어라. $f$가 단사이면 등호가 성립함도 보여라.`,
        solution: M`
$y\in f(S_1\cap S_2)$이면 $y=f(x)$, $x\in S_1\cap S_2$이므로 $y\in f(S_1)$이고 $y\in f(S_2)$.
반례: $f(x)=x^2$, $S_1=\{-1\}$, $S_2=\{1\}$. 좌변 $f(\varnothing)=\varnothing$, 우변 $\{1\}$.
단사이면: $y=f(x_1)=f(x_2)$, $x_i\in S_i$이면 $x_1=x_2\in S_1\cap S_2$.`,
      },
      {
        title: '합성과 단사·전사',
        problem: M`$f:A\to B,\ g:B\to C$에 대해 (1) $g\circ f$가 단사이면 $f$는 단사, (2) $g\circ f$가 전사이면 $g$는 전사임을 보여라.`,
        solution: M`
(1) $f(a)=f(a')$이면 $g(f(a))=g(f(a'))$이고 $g\circ f$가 단사이므로 $a=a'$.
(2) $c\in C$이면 $g(f(a))=c$인 $a$가 있으므로 $b=f(a)$가 $g(b)=c$를 만족한다.
(주의: $g$가 단사일 필요나 $f$가 전사일 필요는 없다.)`,
      },
      {
        title: '합동 관계',
        problem: M`$\mathbb Z$에서 $a\sim b\iff3\mid a-b$가 동치관계임을 보이고 동치류를 구하여라.`,
        solution: M`
반사: $3\mid0$. 대칭: $3\mid a-b\Rightarrow3\mid b-a$. 추이: $3\mid a-b,\ 3\mid b-c\Rightarrow3\mid a-c$.
동치류: $[0]=3\mathbb Z$, $[1]=3\mathbb Z+1$, $[2]=3\mathbb Z+2$. 몫집합 $\mathbb Z/3\mathbb Z$는 원소가 3개.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f:\mathbb R\to\mathbb R$, $f(x)=2x+3$이 전단사임을 보이고 역함수를 구하여라. $g(x)=x^2$은 단사·전사인가?`,
        answer: M`$f^{-1}(y)=\frac{y-3}2$. $g$는 단사도 전사도 아니다.`,
        solution: M`
단사: $2x+3=2x'+3\Rightarrow x=x'$. 전사: $y$에 대해 $x=\frac{y-3}2$.
$g$: $g(1)=g(-1)$이라 단사 아님, $-1$은 상에 없어 전사 아님. (정의역·공역을 $[0,\infty)$로 바꾸면 전단사.)`,
      },
      {
        difficulty: 2,
        problem: M`$f:A\to B$, $S\subseteq A$, $T\subseteq B$에 대해 (1) $S\subseteq f^{-1}(f(S))$, (2) $f(f^{-1}(T))\subseteq T$를 증명하고, 각각 등호가 항상 성립하게 하는 $f$의 조건을 말하여라.`,
        answer: M`(1) 단사면 항상 등호, (2) 전사면 항상 등호`,
        solution: M`
(1) $s\in S$이면 $f(s)\in f(S)$이므로 $s\in f^{-1}(f(S))$. 단사이면 $f(x)\in f(S)$ ⟹ $f(x)=f(s)$ ⟹ $x=s\in S$.
(2) $y\in f(f^{-1}(T))$이면 $y=f(x)$, $f(x)\in T$. 전사이면 $t\in T$에 대해 $f(x)=t$인 $x\in f^{-1}(T)$가 있다.`,
      },
      {
        difficulty: 2,
        problem: M`$|A|=n$이면 $|\mathcal P(A)|=2^n$임을 증명하여라.`,
        hint: M`부분집합 $S$ ↔ 특성함수 $\chi_S:A\to\{0,1\}$.`,
        solution: M`
$S\mapsto\chi_S$ ($a\in S$이면 $1$, 아니면 $0$)는 $\mathcal P(A)$에서 $\{0,1\}^A$로의 전단사(역사상: $\chi\mapsto\chi^{-1}(1)$).
$A\to\{0,1\}$ 함수는 각 원소마다 2가지이므로 $2^n$개.`,
      },
      {
        difficulty: 2,
        problem: M`$\mathbb R^2$에서 $(a,b)\sim(c,d)\iff a^2+b^2=c^2+d^2$이 동치관계임을 보이고, 동치류를 기하적으로 설명하여라.`,
        answer: M`원점 중심의 원(그리고 원점 하나로 된 집합)`,
        solution: M`
"$\varphi(a,b)=a^2+b^2$의 값이 같다"는 관계이므로 반사·대칭·추이가 등호에서 바로 나온다. (일반적으로 $x\sim y\iff\varphi(x)=\varphi(y)$는 항상 동치관계.)
$(a,b)$의 동치류는 반지름 $\sqrt{a^2+b^2}$인 원점 중심의 원, $(0,0)$의 동치류는 $\{(0,0)\}$.`,
      },
      {
        difficulty: 3,
        problem: M`$f:A\to B$, $g:B\to A$이고 $g\circ f=\mathrm{id}_A$이면 $f$는 단사, $g$는 전사임을 보여라. 이때 $f$가 전사가 아닐 수 있음을 예로 보여라.`,
        solution: M`
$f(a)=f(a')\Rightarrow a=g(f(a))=g(f(a'))=a'$. 임의의 $a\in A$는 $g(f(a))$이므로 $g$는 전사.
예: $A=\{1\}$, $B=\{1,2\}$, $f(1)=1$, $g(1)=g(2)=1$. $g\circ f=\mathrm{id}$이지만 $f$는 전사 아님. ($g$를 $f$의 **왼쪽 역**이라 부른다.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-card',
    title: '가산과 비가산 (칸토어)',
    summary: '대등, 가산집합, $\\mathbb Q$의 가산성, 대각선 논법으로 본 $\\mathbb R$의 비가산성, 칸토어 정리.',
    concept: M`
**대등.** $A$와 $B$ 사이에 전단사가 있으면 $|A|=|B|$. 단사 $A\to B$가 있으면 $|A|\le|B|$.
**슈뢰더-베른슈타인 정리**: $|A|\le|B|$이고 $|B|\le|A|$이면 $|A|=|B|$.

**가산.** $\mathbb N$과 대등하면 가산 무한, 유한이거나 가산 무한이면 가산(countable).

- $\mathbb Z$, $\mathbb N\times\mathbb N$, $\mathbb Q$는 가산.
- 가산집합의 부분집합은 가산. 가산 개의 가산집합의 합집합은 가산.

**비가산.** $\mathbb R$, $(0,1)$, $\{0,1\}^{\mathbb N}$, $\mathcal P(\mathbb N)$은 비가산 — **칸토어의 대각선 논법**.

**칸토어 정리.** 어떤 집합 $A$에 대해서도 $|A|<|\mathcal P(A)|$. 그래서 "가장 큰 무한"은 없다.

> 무한집합의 놀라운 성질: 진부분집합과 대등할 수 있다($\mathbb N\sim$ 짝수 전체, $(0,1)\sim\mathbb R$). 이것이 오히려 무한집합의 정의가 될 수도 있다(데데킨트).
`,
    proofs: [
      {
        title: '$\\mathbb Q$는 가산',
        statement: M`유리수 전체의 집합 $\mathbb Q$는 가산이다.`,
        proof: M`
$\mathbb N\times\mathbb N\to\mathbb N$, $(m,n)\mapsto2^m3^n$은 소인수분해의 유일성에 의해 단사이므로 $\mathbb N\times\mathbb N$은 가산(무한이므로 가산 무한).
양의 유리수 $q$를 기약분수 $\frac mn$으로 쓰면 $q\mapsto(m,n)$은 단사이므로 $\mathbb Q^+$는 가산. $\mathbb Q=\mathbb Q^+\cup\{0\}\cup(-\mathbb Q^+)$도 가산.`,
      },
      {
        title: '칸토어의 대각선 논법',
        statement: M`구간 $(0,1)$은 비가산이다.`,
        proof: M`
가산이라 하고 $x_1,x_2,\dots$로 나열하자. 각 $x_n$을 소수 전개 $0.d_{n1}d_{n2}d_{n3}\cdots$로 쓴다 ($9$가 무한히 반복되는 전개는 쓰지 않아 표현이 유일).
새 수 $y=0.e_1e_2\cdots$를 $e_n=5$ ($d_{nn}\ne5$), $e_n=4$ ($d_{nn}=5$)로 정의하면 $y\in(0,1)$이고 $9$나 $0$이 반복되지 않아 이 표현이 유일하다.
$y$는 $n$번째 자리에서 $x_n$과 다르므로 모든 $n$에 대해 $y\ne x_n$. 나열에 모든 수가 있다는 가정에 모순.`,
      },
      {
        title: '칸토어 정리',
        statement: M`어떤 함수 $f:A\to\mathcal P(A)$도 전사가 아니다. 따라서 $|A|<|\mathcal P(A)|$.`,
        proof: M`
$D=\{a\in A:a\notin f(a)\}$라 하자. $D=f(d)$인 $d$가 있다면

- $d\in D$이면 정의에 의해 $d\notin f(d)=D$.
- $d\notin D$이면 정의에 의해 $d\in f(d)=D$.

어느 쪽도 모순이므로 $D$는 상에 없다. 또한 $a\mapsto\{a\}$는 단사이므로 $|A|\le|\mathcal P(A)|$, 그리고 같지 않다.`,
      },
    ],
    examples: [
      {
        title: '$\\mathbb Z$는 가산',
        problem: M`$\mathbb N=\{1,2,3,\dots\}$에서 $\mathbb Z$로의 전단사를 구체적으로 써라.`,
        solution: M`
$f(n)=\begin{cases}n/2 & n\text{ 짝수}\\ -(n-1)/2 & n\text{ 홀수}\end{cases}$. 즉 $1,2,3,4,5,\dots\mapsto0,1,-1,2,-2,\dots$.`,
      },
      {
        title: '구간과 실수 전체',
        problem: M`(1) $(0,1)$과 $\mathbb R$, (2) $[0,1]$과 $(0,1)$이 대등함을 보여라.`,
        solution: M`
(1) $x\mapsto\tan\left(\pi\left(x-\frac12\right)\right)$은 $(0,1)\to\mathbb R$ 전단사(연속, 순증가, 양 끝에서 $\mp\infty$).

(2) "힐베르트 호텔": $g(0)=\frac12$, $g(1)=\frac13$, $g\left(\frac1n\right)=\frac1{n+2}$ ($n\ge2$), 그 외 $x$는 $g(x)=x$. 이는 $[0,1]\to(0,1)$ 전단사.`,
      },
      {
        title: '$\\mathbb N\\times\\mathbb N$의 명시적 전단사',
        problem: M`$\varphi(m,n)=2^{m-1}(2n-1)$이 $\mathbb N\times\mathbb N\to\mathbb N$ 전단사임을 보여라.`,
        solution: M`
모든 자연수 $k$는 $k=2^a\cdot b$ ($a\ge0$, $b$ 홀수)로 **유일하게** 쓰인다(2로 나눌 수 있는 만큼 나눔).
$m=a+1$, $n=\frac{b+1}2$로 두면 $\varphi(m,n)=k$ (전사), 표현의 유일성에서 단사.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`가산 무한집합의 무한 부분집합은 가산 무한임을 보여라.`,
        hint: M`$A=\{a_1,a_2,\dots\}$, $B\subseteq A$. $B$에 속하는 항을 앞에서부터 차례로 뽑아 번호를 다시 매기자.`,
        solution: M`
$A=\{a_1,a_2,\dots\}$로 나열. $n_1=\min\{n:a_n\in B\}$, $n_{k+1}=\min\{n>n_k:a_n\in B\}$ (정렬성; $B$가 무한이라 항상 존재).
$k\mapsto a_{n_k}$는 $\mathbb N\to B$ 전단사.`,
      },
      {
        difficulty: 2,
        problem: M`무리수 전체의 집합은 비가산임을 보여라.`,
        solution: M`무리수 집합 $I$가 가산이라면 $\mathbb R=\mathbb Q\cup I$는 가산 두 개의 합집합이므로 가산 — $\mathbb R$의 비가산성에 모순.`,
      },
      {
        difficulty: 2,
        problem: M`$\mathbb N$에서 $\{0,1\}$로 가는 함수 전체의 집합(= 무한 이진수열 전체)이 비가산임을 대각선 논법으로 보여라.`,
        solution: M`
가산이라 하고 $s_1,s_2,\dots$로 나열. $t(n)=1-s_n(n)$으로 정의하면 $t$는 모든 $s_n$과 $n$번째 값이 다르다. 모순.
(이 집합은 $\mathcal P(\mathbb N)$과 대등하므로 칸토어 정리의 특수한 경우이기도 하다.)`,
      },
      {
        difficulty: 3,
        title: '초월수의 존재',
        problem: M`정수 계수 다항식의 근이 되는 실수(대수적 수) 전체가 가산임을 보이고, 이로부터 초월수(대수적이지 않은 실수)가 존재함을 결론지어라.`,
        hint: M`차수 $n$, 계수 절댓값 합 $\le h$인 다항식은 유한 개. 각각의 근도 유한 개.`,
        solution: M`
$P_{n,h}$ = 차수 $\le n$이고 계수의 절댓값의 합이 $\le h$인 $0$ 아닌 정수 계수 다항식들의 집합. 계수 선택이 유한하므로 $P_{n,h}$는 유한, 각 다항식의 실근은 $n$개 이하.
대수적 수 전체 $=\bigcup_{n,h\in\mathbb N}\{P_{n,h}\text{의 근}\}$: 가산 개의 유한집합의 합집합이므로 가산.
$\mathbb R$은 비가산이므로 대수적이지 않은 실수가 존재한다 — 사실 "거의 모든" 실수가 초월수다. (칸토어, 1874)`,
      },
    ],
  },
  ],
});
})();
