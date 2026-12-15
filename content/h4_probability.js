(function () {
const M = String.raw;
MATH.addCourse({
  id: 'h4',
  level: '고교',
  title: '확률과 통계',
  desc: '이항정리, 조건부확률과 독립, 확률분포(이항·정규)와 통계적 추정.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'h-binom',
    title: '이항정리',
    summary: '$(a+b)^n$의 전개, 일반항, 파스칼의 삼각형, 이항계수의 합.',
    concept: M`
**이항정리.**
$$(a+b)^n=\sum_{k=0}^n{}_nC_k\,a^{n-k}b^k={}_nC_0a^n+{}_nC_1a^{n-1}b+\cdots+{}_nC_nb^n.$$
일반항 $_nC_ka^{n-k}b^k$를 세워 원하는 차수가 되는 $k$를 찾는 것이 기본 문제.

**파스칼의 삼각형.** $_nC_r={}_{n-1}C_{r-1}+{}_{n-1}C_r$로 한 줄씩 만들어진다.

**이항계수의 성질.** $(1+x)^n=\sum{}_nC_kx^k$에 $x=1,-1$을 넣으면
$$\sum_{k=0}^n{}_nC_k=2^n,\qquad \sum_{k=0}^n(-1)^k{}_nC_k=0,$$
그래서 짝수 번째 합 = 홀수 번째 합 = $2^{n-1}$.

> 이항정리는 "나머지 구하기"에도 강력하다: $11^{10}=(10+1)^{10}$처럼 나누는 수의 배수 + 작은 수로 쪼갠다.
`,
    proofs: [
      {
        title: '이항정리',
        statement: M`$(a+b)^n=\displaystyle\sum_{k=0}^n{}_nC_ka^{n-k}b^k$.`,
        proof: M`
$(a+b)^n=(a+b)(a+b)\cdots(a+b)$를 전개하면 각 인수에서 $a$ 또는 $b$를 하나씩 골라 곱한 항들의 합이다.
$a^{n-k}b^k$가 되려면 $n$개의 인수 중 $b$를 고를 $k$개를 정하면 되므로 그런 항은 $_nC_k$개. 따라서 계수가 $_nC_k$.`,
      },
      {
        title: '$\\sum k\\,{}_nC_k=n2^{n-1}$',
        statement: M`$\displaystyle\sum_{k=0}^nk\,{}_nC_k=n2^{n-1}$.`,
        proof: M`
**방법 1.** $k\,{}_nC_k=n\,{}_{n-1}C_{k-1}$ (계산으로 확인). 따라서 합 $=n\sum_{k=1}^n{}_{n-1}C_{k-1}=n2^{n-1}$.

**방법 2 (세기).** $n$명 중 위원회를 뽑고 그중 위원장 1명을 정하는 방법의 수. 위원회 크기 $k$로 나누어 세면 좌변, 위원장을 먼저 정하고($n$) 나머지가 들어갈지 말지 정하면($2^{n-1}$) 우변.`,
      },
    ],
    examples: [
      {
        title: '상수항',
        problem: M`$\left(2x-\dfrac1x\right)^6$의 전개식에서 상수항을 구하여라.`,
        solution: M`
일반항: $_6C_k(2x)^{6-k}\left(-\frac1x\right)^k={}_6C_k2^{6-k}(-1)^kx^{6-2k}$.
$6-2k=0$에서 $k=3$: $20\cdot8\cdot(-1)=-160$.`,
      },
      {
        title: '이항계수의 합',
        problem: M`$_{20}C_1+{}_{20}C_3+{}_{20}C_5+\cdots+{}_{20}C_{19}$의 값을 구하여라.`,
        solution: M`
$\sum_k{}_{20}C_k=2^{20}$, $\sum_k(-1)^k{}_{20}C_k=0$. 빼면 홀수 번째 합의 2배가 $2^{20}$이므로 답은 $2^{19}$.`,
      },
      {
        title: '이항정리로 나머지 구하기',
        problem: M`$11^{10}$을 $100$으로 나눈 나머지를 구하여라.`,
        solution: M`
$(10+1)^{10}=\sum_{k=0}^{10}{}_{10}C_k10^k$. $k\ge2$인 항은 $100$의 배수.
남는 항: $k=0$: $1$, $k=1$: $10\cdot10=100$. 따라서 나머지는 $1$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$(x+2)^5$의 전개식에서 $x^3$의 계수를 구하여라.`,
        answer: M`$40$`,
        solution: M`$_5C_2x^32^2$이므로 $10\cdot4=40$.`,
      },
      {
        difficulty: 1,
        problem: M`$(1+x)^n$의 전개식에서 $x^2$의 계수가 $45$일 때 자연수 $n$을 구하여라.`,
        answer: M`$n=10$`,
        solution: M`$_nC_2=\frac{n(n-1)}2=45$, $n^2-n-90=0$, $(n-10)(n+9)=0$, $n=10$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\sum_{k=0}^{10}{}_{10}C_k\,3^k$과 $\displaystyle\sum_{k=0}^{10}(-1)^k{}_{10}C_k\,2^{10-k}$의 값을 각각 구하여라.`,
        hint: M`이항정리를 거꾸로 읽자.`,
        answer: M`$4^{10}$, $1$`,
        solution: M`
첫째: $(1+3)^{10}=4^{10}$.
둘째: $(2-1)^{10}=1$.`,
      },
      {
        difficulty: 3,
        title: '반데르몽드 항등식',
        problem: M`$\displaystyle\sum_{k=0}^n\left({}_nC_k\right)^2={}_{2n}C_n$임을 증명하여라.`,
        hint: M`$(1+x)^n(1+x)^n=(1+x)^{2n}$에서 $x^n$의 계수를 비교하자.`,
        solution: M`
좌변 $(1+x)^n(1+x)^n$에서 $x^n$의 계수는 $\sum_{k=0}^n{}_nC_k\cdot{}_nC_{n-k}=\sum_{k=0}^n({}_nC_k)^2$ (∵ $_nC_{n-k}={}_nC_k$).
우변 $(1+x)^{2n}$에서는 $_{2n}C_n$. 같은 다항식이므로 계수가 같다.
(세기로는: 남자 $n$명, 여자 $n$명 중 $n$명 뽑기를 남자 수 $k$로 분류.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-prob',
    title: '확률, 조건부확률과 독립',
    summary: '확률의 덧셈정리, 여사건, 조건부확률과 곱셈정리, 독립, 독립시행, 베이즈 정리.',
    concept: M`
**확률.** 근원사건이 같은 정도로 일어날 때 $P(A)=\dfrac{n(A)}{n(S)}$. 공리: $0\le P(A)\le1$, $P(S)=1$, 배반사건의 확률은 더해진다.

**덧셈정리.** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. **여사건**: $P(A^c)=1-P(A)$ ("적어도"가 나오면 여사건부터 생각).

**조건부확률.** $B$가 일어났을 때 $A$의 확률
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
곱셈정리: $P(A\cap B)=P(B)P(A\mid B)$.

**독립.** $P(A\cap B)=P(A)P(B)$ (⟺ $P(A\mid B)=P(A)$). 배반과 독립은 다른 개념이다!

**독립시행.** 확률 $p$인 시행을 $n$번 독립 반복할 때 $r$번 성공할 확률 $_nC_rp^r(1-p)^{n-r}$.

**전확률과 베이즈.** $B_1,\dots,B_n$이 표본공간을 나누면
$$P(A)=\sum P(B_i)P(A\mid B_i),\qquad P(B_j\mid A)=\frac{P(B_j)P(A\mid B_j)}{\sum_iP(B_i)P(A\mid B_i)}.$$
`,
    proofs: [
      {
        title: '독립인 사건의 여사건',
        statement: M`$A,B$가 독립이면 $A$와 $B^c$도 독립이다.`,
        proof: M`
$A=(A\cap B)\cup(A\cap B^c)$는 배반이므로 $P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\{1-P(B)\}=P(A)P(B^c)$.`,
      },
      {
        title: '베이즈 정리',
        statement: M`$B_1,\dots,B_n$이 서로 배반이고 합이 $S$, $P(A)>0$이면 $P(B_j\mid A)=\dfrac{P(B_j)P(A\mid B_j)}{\sum_iP(B_i)P(A\mid B_i)}$.`,
        proof: M`
$A=\bigcup(A\cap B_i)$는 배반 합이므로 $P(A)=\sum P(A\cap B_i)=\sum P(B_i)P(A\mid B_i)$.
정의에 의해 $P(B_j\mid A)=\dfrac{P(A\cap B_j)}{P(A)}=\dfrac{P(B_j)P(A\mid B_j)}{P(A)}$.`,
      },
    ],
    examples: [
      {
        title: '덧셈정리',
        problem: M`두 주사위를 던질 때 눈의 합이 $7$이거나 두 눈이 같을 확률을 구하여라.`,
        solution: M`합이 $7$: $6$가지, 같은 눈: $6$가지, 동시에는 불가능(같은 두 눈의 합은 짝수). $\frac{12}{36}=\frac13$.`,
      },
      {
        title: '비복원 추출과 조건부확률',
        problem: M`빨간 공 3개, 흰 공 2개가 든 주머니에서 공을 하나씩 두 번 꺼낸다(꺼낸 공은 넣지 않음). (1) 두 번째 공이 빨간색일 확률, (2) 두 번째가 빨간색일 때 첫 번째도 빨간색일 확률을 구하여라.`,
        solution: M`
(1) 전확률: $\frac35\cdot\frac24+\frac25\cdot\frac34=\frac{6+6}{20}=\frac35$ (첫 번째와 같다 — 대칭성).

(2) $\dfrac{P(\text{빨,빨})}{P(\text{둘째 빨})}=\dfrac{3/10}{3/5}=\dfrac12$.`,
      },
      {
        title: '베이즈: 검사 양성의 의미',
        problem: M`어떤 병의 유병률은 $1\%$이다. 검사는 환자의 $99\%$를 양성으로, 건강한 사람의 $5\%$를 (잘못) 양성으로 판정한다. 양성 판정을 받은 사람이 실제 환자일 확률은?`,
        solution: M`
$P(D)=0.01$, $P(+\mid D)=0.99$, $P(+\mid D^c)=0.05$.
$P(+)=0.01\cdot0.99+0.99\cdot0.05=0.0099+0.0495=0.0594$.
$P(D\mid+)=\dfrac{0.0099}{0.0594}=\dfrac16\approx16.7\%$. 유병률이 낮으면 양성이어도 실제 환자일 확률은 생각보다 낮다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`동전을 5번 던질 때 앞면이 3번 이상 나올 확률을 구하여라.`,
        answer: M`$\dfrac12$`,
        solution: M`$\frac{{}_5C_3+{}_5C_4+{}_5C_5}{2^5}=\frac{10+5+1}{32}=\frac12$. (대칭성: 3번 이상 ↔ 2번 이하.)`,
      },
      {
        difficulty: 1,
        problem: M`두 사건 $A,B$가 독립이고 $P(A)=\frac12,\ P(B)=\frac13$일 때 $P(A\cup B)$와 $P(A^c\cap B^c)$를 구하여라.`,
        answer: M`$\frac23$, $\frac13$`,
        solution: M`$P(A\cup B)=\frac12+\frac13-\frac16=\frac23$. $P(A^c\cap B^c)=1-\frac23=\frac13$ (또는 $\frac12\cdot\frac23$).`,
      },
      {
        difficulty: 2,
        problem: M`4명이 있을 때, 태어난 달이 같은 사람이 적어도 두 명 있을 확률을 구하여라. (각 달에 태어날 확률은 모두 같다고 한다.)`,
        hint: M`여사건: 4명이 모두 다른 달.`,
        answer: M`$\dfrac{41}{96}$`,
        solution: M`
모두 다른 달: $\dfrac{12\cdot11\cdot10\cdot9}{12^4}=\dfrac{11880}{20736}=\dfrac{55}{96}$.
답: $1-\frac{55}{96}=\frac{41}{96}\approx0.43$.`,
      },
      {
        difficulty: 3,
        title: '몬티 홀 문제',
        problem: M`문 3개 중 하나 뒤에 상품이 있다. 내가 문 1을 고르자, 상품 위치를 아는 사회자가 나머지 중 **빈 문** 하나(둘 다 비어 있으면 무작위)를 연다. 문 3이 열렸을 때, 남은 문 2로 바꾸면 이길 확률은?`,
        hint: M`$C_i$ = 상품이 문 $i$에 있음, $O_3$ = 사회자가 문 3을 엶. $P(O_3\mid C_1)=\frac12$, $P(O_3\mid C_2)=1$, $P(O_3\mid C_3)=0$.`,
        answer: M`$\dfrac23$`,
        solution: M`
$P(O_3)=\frac13\cdot\frac12+\frac13\cdot1+\frac13\cdot0=\frac12$.
$P(C_2\mid O_3)=\dfrac{\frac13\cdot1}{\frac12}=\dfrac23$. 바꾸는 것이 두 배 유리하다.`,
      },
      {
        difficulty: 3,
        problem: M`A, B가 A부터 번갈아 주사위를 던져 먼저 $6$의 눈이 나오는 사람이 이긴다. A가 이길 확률은?`,
        hint: M`A의 첫 번째, 세 번째, … 시도에서 이기는 확률의 등비급수. 또는 $p=\frac16+\frac56\cdot\frac56p$.`,
        answer: M`$\dfrac6{11}$`,
        solution: M`
A가 이길 확률을 $p$라 하면, A가 첫 번째에 이기거나($\frac16$), 둘 다 실패한 뒤 처음 상황으로 돌아간다: $p=\frac16+\frac{25}{36}p$.
$\frac{11}{36}p=\frac16$, $p=\frac6{11}$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-dist',
    title: '확률분포와 통계적 추정',
    summary: '기댓값과 분산, 이항분포, 정규분포와 표준화, 표본평균의 분포, 모평균의 신뢰구간.',
    concept: M`
**이산확률변수.** $E(X)=\sum x_ip_i$, $V(X)=E\big((X-m)^2\big)=E(X^2)-\{E(X)\}^2$, $\sigma(X)=\sqrt{V(X)}$.
$E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$. 기댓값은 항상 선형: $E(X+Y)=E(X)+E(Y)$.

**이항분포 $B(n,p)$.** $P(X=r)={}_nC_rp^rq^{n-r}$ ($q=1-p$). $E(X)=np$, $V(X)=npq$.

**정규분포 $N(m,\sigma^2)$.** 평균 $m$을 중심으로 대칭인 종 모양. 표준화 $Z=\dfrac{X-m}\sigma\sim N(0,1)$.
$n$이 충분히 크면 $B(n,p)\approx N(np,npq)$.

**표준정규분포표 (자주 쓰는 값).** $P(0\le Z\le z)$:

- $z=1$: $0.3413$, $\ z=1.5$: $0.4332$, $\ z=2$: $0.4772$, $\ z=2.5$: $0.4938$
- $z=1.96$: $0.4750$, $\ z=2.58$: $0.4951$

**표본평균.** 모평균 $m$, 모표준편차 $\sigma$인 모집단에서 크기 $n$의 표본: $E(\bar X)=m$, $V(\bar X)=\dfrac{\sigma^2}n$. 모집단이 정규분포이거나 $n$이 크면 $\bar X\approx N\!\left(m,\frac{\sigma^2}n\right)$.

**모평균의 신뢰구간.** 신뢰도 $95\%$: $\bar x-1.96\dfrac\sigma{\sqrt n}\le m\le\bar x+1.96\dfrac\sigma{\sqrt n}$ ($99\%$면 $2.58$).
`,
    proofs: [
      {
        title: '분산의 계산 공식',
        statement: M`$V(X)=E(X^2)-\{E(X)\}^2$.`,
        proof: M`
$m=E(X)$라 하면 $V(X)=\sum(x_i-m)^2p_i=\sum x_i^2p_i-2m\sum x_ip_i+m^2\sum p_i=E(X^2)-2m^2+m^2$.`,
      },
      {
        title: '이항분포의 평균과 분산',
        statement: M`$X\sim B(n,p)$이면 $E(X)=np$, $V(X)=np(1-p)$.`,
        proof: M`
$i$번째 시행이 성공이면 $1$, 실패면 $0$인 $X_i$를 두면 $X=X_1+\cdots+X_n$.
$E(X_i)=p$, $E(X_i^2)=p$이므로 $V(X_i)=p-p^2=pq$.
기댓값의 선형성으로 $E(X)=np$. 시행이 독립이면 독립 확률변수의 분산은 더해지므로 $V(X)=npq$.`,
      },
    ],
    examples: [
      {
        title: '주사위 눈의 평균·분산',
        problem: M`주사위 한 개를 던질 때 나오는 눈 $X$의 평균과 분산을 구하여라.`,
        solution: M`
$E(X)=\frac{1+\cdots+6}6=\frac72$, $E(X^2)=\frac{1+4+\cdots+36}6=\frac{91}6$.
$V(X)=\frac{91}6-\frac{49}4=\frac{182-147}{12}=\frac{35}{12}$.`,
      },
      {
        title: '이항분포',
        problem: M`불량률이 $10\%$인 제품 $100$개 중 불량품의 수 $X$의 평균, 분산, 표준편차를 구하여라.`,
        solution: M`$X\sim B(100,0.1)$. $E=10$, $V=100\cdot0.1\cdot0.9=9$, $\sigma=3$.`,
      },
      {
        title: '정규분포',
        problem: M`어느 집단의 키가 $N(170,5^2)$을 따를 때 키가 $175$ 이상인 사람의 비율은?`,
        solution: M`$Z=\frac{175-170}5=1$. $P(Z\ge1)=0.5-0.3413=0.1587$, 약 $15.9\%$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$E(X)=3,\ V(X)=4$일 때 $E(2X+1)$, $V(2X+1)$, $\sigma(-3X)$를 구하여라.`,
        answer: M`$7,\ 16,\ 6$`,
        solution: M`$E(2X+1)=7$, $V(2X+1)=4\cdot4=16$, $\sigma(-3X)=|-3|\cdot2=6$.`,
      },
      {
        difficulty: 2,
        problem: M`동전을 $400$번 던질 때 앞면이 $210$번 이상 나올 확률을 정규분포로 근사하여 구하여라.`,
        answer: M`$0.1587$`,
        solution: M`$X\sim B(400,\frac12)$, $E=200$, $\sigma=\sqrt{100}=10$. $P(X\ge210)\approx P(Z\ge1)=0.1587$.`,
      },
      {
        difficulty: 2,
        problem: M`모집단이 $N(50,10^2)$일 때 크기 $25$인 표본의 표본평균 $\bar X$가 $54$ 이상일 확률은?`,
        answer: M`$0.0228$`,
        solution: M`$\bar X\sim N(50,2^2)$. $Z=\frac{54-50}2=2$. $P(Z\ge2)=0.5-0.4772=0.0228$.`,
      },
      {
        difficulty: 2,
        problem: M`모표준편차가 $10$인 모집단에서 크기 $100$인 표본을 뽑아 표본평균 $72$를 얻었다. 모평균의 $95\%$ 신뢰구간을 구하여라.`,
        answer: M`$70.04\le m\le73.96$`,
        solution: M`$\frac{\sigma}{\sqrt n}=1$. $72\pm1.96$이므로 $70.04\le m\le73.96$.`,
      },
      {
        difficulty: 3,
        title: '처음 성공할 때까지',
        problem: M`성공 확률이 $p\ (0<p\le1)$인 시행을 처음 성공할 때까지 독립적으로 반복한다. 시행 횟수의 기댓값이 $\frac1p$임을 보여라.`,
        hint: M`첫 시행에서 성공하면 1회로 끝, 실패하면 "1회 + 처음부터 다시". $E=p\cdot1+(1-p)(1+E)$.`,
        solution: M`
**방법 1 (조건부).** $E=p\cdot1+(1-p)(1+E)$. 정리하면 $pE=1$, $E=\frac1p$. (단, $E$가 유한함을 전제)

**방법 2 (급수).** $P(N=k)=(1-p)^{k-1}p$. $E=\sum_{k\ge1}k(1-p)^{k-1}p=p\cdot\frac1{(1-(1-p))^2}=\frac1p$. 여기서 $\sum_{k\ge1}kx^{k-1}=\frac1{(1-x)^2}$ ($|x|<1$)은 등비급수를 미분해서 얻는다.

예: 주사위로 6이 나올 때까지 평균 6번.`,
      },
    ],
  },
  ],
});
})();
