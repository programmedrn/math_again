(function () {
const M = String.raw;
MATH.addCourse({
  id: 'h2',
  level: '고교',
  title: '대수 (지수·로그·삼각함수·수열)',
  desc: '지수와 로그, 삼각함수, 수열의 합, 점화식과 수학적 귀납법.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'h-explog',
    title: '지수와 로그, 지수·로그함수',
    summary: '지수법칙, 로그의 성질과 밑 변환, 지수·로그 방정식과 부등식, 상용로그.',
    concept: M`
**지수법칙** ($a,b>0$, $x,y$ 실수): $a^xa^y=a^{x+y}$, $(a^x)^y=a^{xy}$, $(ab)^x=a^xb^x$, $a^{-x}=\frac1{a^x}$, $a^{m/n}=\sqrt[n]{a^m}$.

**로그.** $a>0,\ a\ne1,\ N>0$일 때 $a^x=N \iff x=\log_aN$. 성질:
$$\log_aMN=\log_aM+\log_aN,\quad \log_a\frac MN=\log_aM-\log_aN,\quad \log_aM^k=k\log_aM,$$
$$\text{밑 변환: }\ \log_ab=\frac{\log_cb}{\log_ca},\qquad \log_ab\cdot\log_bc=\log_ac,\qquad a^{\log_ab}=b.$$

**지수·로그함수.** $y=a^x$와 $y=\log_ax$는 서로 역함수이고 그래프는 $y=x$에 대해 대칭.
$a>1$이면 증가함수, $0<a<1$이면 감소함수. 그래서

- $a>1$: $a^{f}<a^{g}\iff f<g$, $\ \log_af<\log_ag\iff 0<f<g$
- $0<a<1$: **부등호 방향이 바뀐다**.

> 로그 방정식·부등식은 **진수 조건(진수 $>0$)** 을 먼저 적어 두는 습관이 중요하다.

**상용로그.** $\log N=n+\alpha$ ($n$ 정수, $0\le\alpha<1$)이면 $N\ge1$일 때 $N$은 $n+1$자리 수이고, $10^\alpha$가 최고 자리 숫자를 결정한다.
`,
    proofs: [
      {
        title: '곱의 로그',
        statement: M`$\log_aMN=\log_aM+\log_aN$.`,
        proof: M`
$\log_aM=x,\ \log_aN=y$로 두면 $M=a^x,\ N=a^y$.
$MN=a^xa^y=a^{x+y}$이므로 로그의 정의에 의해 $\log_aMN=x+y$.`,
      },
      {
        title: '밑 변환 공식',
        statement: M`$a,c>0$, $a\ne1,\ c\ne1$, $b>0$이면 $\log_ab=\dfrac{\log_cb}{\log_ca}$.`,
        proof: M`
$\log_ab=x$이면 $a^x=b$. 양변에 $\log_c$를 취하면 $x\log_ca=\log_cb$.
$a\ne1$이므로 $\log_ca\ne0$이고, 나누면 $x=\dfrac{\log_cb}{\log_ca}$.`,
      },
    ],
    examples: [
      {
        title: '밑 변환 활용',
        problem: M`$2^x=3,\ 3^y=4$일 때 $xy$의 값을 구하여라.`,
        solution: M`$x=\log_23,\ y=\log_34$이므로 $xy=\log_23\cdot\log_34=\log_24=2$.`,
      },
      {
        title: '치환하는 지수방정식',
        problem: M`방정식 $4^x-3\cdot2^{x+1}+8=0$을 풀어라.`,
        solution: M`
$t=2^x\ (t>0)$로 두면 $4^x=t^2$, $2^{x+1}=2t$. 따라서 $t^2-6t+8=0$, $(t-2)(t-4)=0$.
$t=2\Rightarrow x=1$, $t=4\Rightarrow x=2$. 답: $x=1,2$.`,
      },
      {
        title: '로그부등식',
        problem: M`부등식 $\log_2(x-1)+\log_2(x+1)\le3$을 풀어라.`,
        solution: M`
진수 조건: $x-1>0,\ x+1>0 \Rightarrow x>1$.
$\log_2(x^2-1)\le3=\log_28$이고 밑이 1보다 크므로 $x^2-1\le8$, $-3\le x\le3$.
진수 조건과 합치면 $1<x\le3$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\log_212-\log_23+\log_416$의 값을 구하여라.`,
        answer: M`$4$`,
        hint: M`$\log_416=\log_4 4^2$.`,
        solution: M`$\log_2\frac{12}3=\log_24=2$, $\log_416=2$. 합은 $4$.`,
      },
      {
        difficulty: 1,
        problem: M`부등식 $\left(\dfrac13\right)^{x^2}>\left(\dfrac13\right)^{2x+3}$을 풀어라.`,
        hint: M`밑이 1보다 작으면 부등호가 바뀐다.`,
        answer: M`$-1<x<3$`,
        solution: M`밑 $\frac13<1$이므로 $x^2<2x+3$, $(x-3)(x+1)<0$, $-1<x<3$.`,
      },
      {
        difficulty: 2,
        problem: M`$\log2=0.3010,\ \log3=0.4771$일 때 $3^{20}$은 몇 자리 수이고, 최고 자리 숫자는 무엇인가?`,
        hint: M`$\log3^{20}=9.542$. 정수 부분이 자릿수, 소수 부분 $0.542$를 $\log3,\log4$와 비교.`,
        answer: M`$10$자리, 최고 자리 숫자 $3$`,
        solution: M`
$\log3^{20}=20\times0.4771=9.542$. 정수 부분이 $9$이므로 $10$자리.
소수 부분 $0.542$는 $\log3=0.4771$과 $\log4=2\log2=0.6020$ 사이이므로 $3\times10^9\le3^{20}<4\times10^9$. 최고 자리 숫자는 $3$.
(실제로 $3^{20}=3486784401$.)`,
      },
      {
        difficulty: 3,
        problem: M`방정식 $x^{\log x}=100x$ ($x>0$)를 풀어라.`,
        hint: M`양변에 상용로그를 취하고 $t=\log x$로 치환.`,
        answer: M`$x=100$ 또는 $x=\dfrac1{10}$`,
        solution: M`
양변에 $\log$: $(\log x)^2=2+\log x$. $t=\log x$이면 $t^2-t-2=0$, $(t-2)(t+1)=0$.
$t=2\Rightarrow x=100$, $t=-1\Rightarrow x=\frac1{10}$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-trig',
    title: '삼각함수와 삼각법',
    summary: '호도법, 단위원 정의, 그래프와 주기, 사인·코사인 법칙, 덧셈정리.',
    concept: M`
**호도법.** $180^\circ=\pi$ (라디안). 반지름 $r$, 중심각 $\theta$인 부채꼴의 호의 길이 $l=r\theta$, 넓이 $S=\frac12r^2\theta$.

**정의.** 단위원 위의 점 $P(x,y)$가 $x$축 양의 방향과 이루는 각이 $\theta$이면 $\cos\theta=x,\ \sin\theta=y,\ \tan\theta=\frac yx$.
따라서 $\sin^2\theta+\cos^2\theta=1$, $\tan\theta=\frac{\sin\theta}{\cos\theta}$.

**그래프.** $y=a\sin(bx+c)+d$: 진폭 $|a|$, 주기 $\frac{2\pi}{|b|}$, 최대 $|a|+d$, 최소 $-|a|+d$. $\tan$의 주기는 $\pi$.

**각의 변환.** $\sin(-\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$, $\sin(\pi-\theta)=\sin\theta$, $\sin\left(\frac\pi2-\theta\right)=\cos\theta$ 등.

**삼각형** (외접원 반지름 $R$):
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R \quad(\text{사인법칙}),\qquad a^2=b^2+c^2-2bc\cos A\quad(\text{코사인법칙}),$$
넓이 $S=\frac12bc\sin A$.

**덧셈정리.**
$$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,\qquad \cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta.$$
배각: $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=\cos^2\theta-\sin^2\theta=1-2\sin^2\theta$.
`,
    proofs: [
      {
        title: '코사인 법칙',
        statement: M`삼각형 $ABC$에서 $a^2=b^2+c^2-2bc\cos A$.`,
        proof: M`
$A$를 원점, $AB$를 $x$축 위에 두면 $B(c,0)$, $C(b\cos A,\ b\sin A)$.
$a^2=BC^2=(b\cos A-c)^2+(b\sin A)^2=b^2(\cos^2A+\sin^2A)-2bc\cos A+c^2=b^2+c^2-2bc\cos A.$`,
      },
      {
        title: '코사인의 덧셈정리',
        statement: M`$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`,
        proof: M`
단위원 위의 두 점 $P(\cos\alpha,\sin\alpha)$, $Q(\cos\beta,\sin\beta)$의 거리를 두 가지로 구한다.

- 좌표로: $PQ^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$.
- $\angle POQ=\alpha-\beta$이므로 코사인 법칙으로: $PQ^2=1+1-2\cos(\alpha-\beta)$.

비교하면 결론이 나온다. 나머지 공식은 $\beta\to-\beta$, $\alpha\to\frac\pi2-\alpha$ 치환으로 얻는다.`,
      },
    ],
    examples: [
      {
        title: '$\\sin\\theta+\\cos\\theta$가 주어질 때',
        problem: M`$\sin\theta+\cos\theta=\frac12$일 때 $\sin\theta\cos\theta$와 $\sin^3\theta+\cos^3\theta$의 값을 구하여라.`,
        solution: M`
양변을 제곱하면 $1+2\sin\theta\cos\theta=\frac14$, $\sin\theta\cos\theta=-\frac38$.
$\sin^3\theta+\cos^3\theta=(s+c)^3-3sc(s+c)=\frac18+\frac98\cdot\frac12=\frac18+\frac9{16}=\frac{11}{16}$.`,
      },
      {
        title: '코사인 법칙과 넓이',
        problem: M`세 변의 길이가 $7,5,3$인 삼각형의 가장 큰 각의 크기와 넓이를 구하여라.`,
        solution: M`
가장 긴 변 $a=7$의 대각 $A$: $\cos A=\dfrac{5^2+3^2-7^2}{2\cdot5\cdot3}=\dfrac{-15}{30}=-\dfrac12$, $A=120^\circ$.
넓이 $=\frac12\cdot5\cdot3\cdot\sin120^\circ=\dfrac{15\sqrt3}4$.`,
      },
      {
        title: '배각을 이용한 방정식',
        problem: M`$0\le x<2\pi$에서 $\sin2x=\cos x$를 풀어라.`,
        solution: M`
$2\sin x\cos x-\cos x=0 \Rightarrow \cos x(2\sin x-1)=0$.
$\cos x=0\Rightarrow x=\frac\pi2,\frac{3\pi}2$; $\sin x=\frac12\Rightarrow x=\frac\pi6,\frac{5\pi}6$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$0\le x<2\pi$에서 $2\cos^2x-\sin x-1=0$을 풀어라.`,
        hint: M`$\cos^2x=1-\sin^2x$로 바꿔 $\sin x$의 이차방정식으로.`,
        answer: M`$x=\frac\pi6,\ \frac{5\pi}6,\ \frac{3\pi}2$`,
        solution: M`
$2(1-\sin^2x)-\sin x-1=0 \Rightarrow 2\sin^2x+\sin x-1=0 \Rightarrow (2\sin x-1)(\sin x+1)=0$.
$\sin x=\frac12$: $\frac\pi6,\frac{5\pi}6$. $\sin x=-1$: $\frac{3\pi}2$.`,
      },
      {
        difficulty: 1,
        problem: M`$\cos15^\circ$의 값을 구하여라.`,
        answer: M`$\dfrac{\sqrt6+\sqrt2}4$`,
        hint: M`$15^\circ=45^\circ-30^\circ$.`,
        solution: M`$\cos(45^\circ-30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2+\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt6+\sqrt2}4$.`,
      },
      {
        difficulty: 2,
        problem: M`함수 $y=\sin^2x+2\cos x+1$의 최댓값과 최솟값을 구하여라.`,
        hint: M`$t=\cos x\ (-1\le t\le1)$로 치환한 이차함수의 제한된 범위 최대·최소.`,
        answer: M`최댓값 $3$, 최솟값 $-1$`,
        solution: M`
$y=1-t^2+2t+1=-(t-1)^2+3$, $-1\le t\le1$.
$t=1$에서 최댓값 $3$, $t=-1$에서 최솟값 $-4+3=-1$.`,
      },
      {
        difficulty: 2,
        problem: M`삼각형 $ABC$에서 $A=60^\circ$, $a=6$일 때 외접원의 반지름 $R$을 구하여라.`,
        answer: M`$2\sqrt3$`,
        solution: M`사인법칙 $2R=\dfrac{a}{\sin A}=\dfrac{6}{\sqrt3/2}=4\sqrt3$, $R=2\sqrt3$.`,
      },
      {
        difficulty: 3,
        problem: M`삼각형 $ABC$에서 $a\cos A=b\cos B$가 성립하면 이 삼각형은 어떤 삼각형인가?`,
        hint: M`코사인 법칙으로 $\cos A,\cos B$를 변의 길이로 바꾸고 인수분해.`,
        answer: M`$a=b$인 이등변삼각형 또는 $C=90^\circ$인 직각삼각형`,
        solution: M`
$a\cdot\dfrac{b^2+c^2-a^2}{2bc}=b\cdot\dfrac{a^2+c^2-b^2}{2ac}$. 양변에 $2abc$를 곱하면
$a^2(b^2+c^2-a^2)=b^2(a^2+c^2-b^2) \Rightarrow c^2(a^2-b^2)=a^4-b^4=(a^2-b^2)(a^2+b^2)$.
따라서 $(a^2-b^2)(c^2-a^2-b^2)=0$: $a=b$ 또는 $c^2=a^2+b^2$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-seq',
    title: '등차·등비수열과 합 $\\Sigma$',
    summary: '일반항과 합의 공식, 시그마의 성질, 자연수 거듭제곱의 합, 망원급수.',
    concept: M`
**등차수열.** $a_n=a+(n-1)d$, 합 $S_n=\dfrac{n(a_1+a_n)}2=\dfrac{n\{2a+(n-1)d\}}2$. 세 수 $a,b,c$가 등차 $\iff 2b=a+c$.

**등비수열.** $a_n=ar^{n-1}$, 합 $S_n=\dfrac{a(r^n-1)}{r-1}$ ($r\ne1$). 세 수가 등비 $\iff b^2=ac$.

**합과 일반항.** $a_1=S_1$, $a_n=S_n-S_{n-1}$ ($n\ge2$).

**$\Sigma$의 성질.** $\sum(a_k\pm b_k)=\sum a_k\pm\sum b_k$, $\sum ca_k=c\sum a_k$, $\sum_{k=1}^n c=cn$. (곱이나 나눗셈은 분리되지 않는다!)

**거듭제곱의 합.**
$$\sum_{k=1}^nk=\frac{n(n+1)}2,\quad \sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6,\quad \sum_{k=1}^nk^3=\left\{\frac{n(n+1)}2\right\}^2.$$

**망원(소거) 합.** $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$처럼 차로 쪼개면 중간 항이 사라진다.
`,
    proofs: [
      {
        title: '등비수열의 합',
        statement: M`$r\ne1$이면 $a+ar+\cdots+ar^{n-1}=\dfrac{a(r^n-1)}{r-1}$.`,
        proof: M`
$S=a+ar+\cdots+ar^{n-1}$, $rS=ar+\cdots+ar^{n-1}+ar^n$.
빼면 $rS-S=ar^n-a$, 즉 $(r-1)S=a(r^n-1)$. $r\ne1$이므로 나누면 된다.`,
      },
      {
        title: '제곱의 합',
        statement: M`$\displaystyle\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6$.`,
        proof: M`
항등식 $(k+1)^3-k^3=3k^2+3k+1$을 $k=1,\dots,n$에 대해 더한다. 좌변은 망원합으로 $(n+1)^3-1$.
$$(n+1)^3-1=3\sum k^2+3\cdot\frac{n(n+1)}2+n.$$
정리하면 $3\sum k^2=(n+1)^3-(n+1)-\frac{3n(n+1)}2=(n+1)\left(n^2+2n-\frac{3n}2\right)=\frac{n(n+1)(2n+1)}2$.`,
      },
    ],
    examples: [
      {
        title: '등차수열의 합',
        problem: M`등차수열 $\{a_n\}$에서 $a_3=7,\ a_7=19$일 때 첫째항부터 제$20$항까지의 합을 구하여라.`,
        solution: M`
$a_7-a_3=4d=12$, $d=3$, $a_1=7-6=1$.
$S_{20}=\dfrac{20\{2\cdot1+19\cdot3\}}2=10\cdot59=590$.`,
      },
      {
        title: '부분분수와 망원합',
        problem: M`$\displaystyle\sum_{k=1}^n\frac1{k(k+1)}$을 구하여라.`,
        solution: M`
$\sum\left(\frac1k-\frac1{k+1}\right)=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}=\frac n{n+1}$.`,
      },
      {
        title: '합에서 일반항 구하기',
        problem: M`수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합이 $S_n=n^2+2n+1$일 때 $a_n$을 구하여라.`,
        solution: M`
$a_1=S_1=4$. $n\ge2$이면 $a_n=S_n-S_{n-1}=(n^2+2n+1)-((n-1)^2+2(n-1)+1)=2n+1$.
$2\cdot1+1=3\ne4$이므로 $a_1=4$, $a_n=2n+1\ (n\ge2)$. 상수항이 있으면 첫째항이 따로 노는 것에 주의.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`등비수열 $\{a_n\}$에서 $a_2=6,\ a_5=48$일 때 $S_{10}$을 구하여라. (공비는 실수)`,
        answer: M`$3069$`,
        solution: M`$r^3=8$, $r=2$, $a_1=3$. $S_{10}=\dfrac{3(2^{10}-1)}{2-1}=3\cdot1023=3069$.`,
      },
      {
        difficulty: 1,
        problem: M`$\displaystyle\sum_{k=1}^{10}(2k-1)^2$의 값을 구하여라.`,
        hint: M`전개해서 $\sum k^2,\sum k$ 공식을 쓰자.`,
        answer: M`$1330$`,
        solution: M`$\sum(4k^2-4k+1)=4\cdot385-4\cdot55+10=1540-220+10=1330$.`,
      },
      {
        difficulty: 2,
        problem: M`등차수열을 이루는 세 수의 합이 $15$, 곱이 $80$일 때 세 수를 구하여라.`,
        hint: M`세 수를 $a-d,\ a,\ a+d$로 두면 계산이 쉽다.`,
        answer: M`$2,5,8$`,
        solution: M`합 $3a=15$, $a=5$. 곱 $5(25-d^2)=80$, $d^2=9$, $d=\pm3$. 세 수는 $2,5,8$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\sum_{k=1}^{99}\frac1{\sqrt k+\sqrt{k+1}}$의 값을 구하여라.`,
        hint: M`분모를 유리화하자.`,
        answer: M`$9$`,
        solution: M`$\dfrac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$. 망원합으로 $\sqrt{100}-\sqrt1=9$.`,
      },
      {
        difficulty: 3,
        problem: M`$\displaystyle S_n=\sum_{k=1}^nk\cdot2^k$을 구하여라.`,
        hint: M`등비수열의 합을 유도할 때처럼 $2S_n-S_n$을 계산하자.`,
        answer: M`$(n-1)2^{n+1}+2$`,
        solution: M`
$S_n=1\cdot2+2\cdot2^2+\cdots+n2^n$, $2S_n=1\cdot2^2+\cdots+(n-1)2^n+n2^{n+1}$.
빼면 $2S_n-S_n=-(2+2^2+\cdots+2^n)+n2^{n+1}=-(2^{n+1}-2)+n2^{n+1}$.
따라서 $S_n=(n-1)2^{n+1}+2$. (검산: $n=2$일 때 $2+8=10$ ✓)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-induct',
    title: '점화식과 수학적 귀납법',
    summary: '귀납적 정의와 점화식 풀이, 수학적 귀납법으로 등식·부등식·배수 증명.',
    concept: M`
**귀납적 정의.** 첫째항과 이웃한 항 사이의 관계(점화식)로 수열을 정의한다.

- $a_{n+1}=a_n+f(n)$: $a_n=a_1+\sum_{k=1}^{n-1}f(k)$
- $a_{n+1}=a_nf(n)$: $a_n=a_1\prod_{k=1}^{n-1}f(k)$
- $a_{n+1}=pa_n+q$ ($p\ne1$): $\alpha=p\alpha+q$인 $\alpha$를 찾으면 $a_{n+1}-\alpha=p(a_n-\alpha)$ → 등비수열.

**수학적 귀납법.** 자연수 $n$에 대한 명제 $P(n)$이 모든 $n$에서 참임을 보이려면

1. (기초) $P(1)$이 참이다.
2. (귀납 단계) $P(k)$가 참이라고 가정하면 $P(k+1)$도 참이다.

$n\ge m$부터 성립함을 보일 때는 기초 단계를 $P(m)$으로 바꾼다.

> 귀납 단계의 요령: $P(k+1)$의 식 안에서 $P(k)$의 모양을 **찾아내서** 가정을 쓴다. 가정을 쓰지 않았다면 뭔가 잘못된 것이다.

**왜 성립하나?** 자연수의 정렬성(공집합이 아닌 자연수 집합에는 최솟값이 있다)과 동치다. $P(n)$이 거짓인 $n$이 있다면 그중 최소인 $n_0$를 잡자. $n_0\ne1$이고 $P(n_0-1)$은 참이므로 귀납 단계에 의해 $P(n_0)$도 참 — 모순.
`,
    proofs: [
      {
        title: '홀수의 합',
        statement: M`모든 자연수 $n$에 대하여 $1+3+5+\cdots+(2n-1)=n^2$.`,
        proof: M`
(기초) $n=1$: $1=1^2$.
(귀납) $n=k$에서 성립한다고 하자. $1+3+\cdots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2$. 따라서 $n=k+1$에서도 성립.`,
      },
      {
        title: '베르누이 부등식',
        statement: M`$h>-1$이면 모든 자연수 $n$에 대해 $(1+h)^n\ge1+nh$.`,
        proof: M`
(기초) $n=1$: 등호.
(귀납) $(1+h)^k\ge1+kh$라 하자. $1+h>0$이므로 양변에 곱해도 부등호 유지:
$(1+h)^{k+1}\ge(1+kh)(1+h)=1+(k+1)h+kh^2\ge1+(k+1)h$.`,
      },
    ],
    examples: [
      {
        title: '계차형 점화식',
        problem: M`$a_1=1,\ a_{n+1}=a_n+2n$으로 정의된 수열의 일반항을 구하여라.`,
        solution: M`
$a_n=a_1+\sum_{k=1}^{n-1}2k=1+2\cdot\dfrac{(n-1)n}2=n^2-n+1$. (검산: $a_2=3$, 공식도 $3$ ✓)`,
      },
      {
        title: '$a_{n+1}=pa_n+q$ 꼴',
        problem: M`$a_1=1,\ a_{n+1}=2a_n+1$의 일반항을 구하여라.`,
        solution: M`
$\alpha=2\alpha+1$에서 $\alpha=-1$. 따라서 $a_{n+1}+1=2(a_n+1)$이고 $\{a_n+1\}$은 첫째항 $2$, 공비 $2$인 등비수열.
$a_n+1=2^n$, $a_n=2^n-1$. (하노이 탑의 최소 이동 횟수가 바로 이 수열이다.)`,
      },
      {
        title: '배수의 귀납법 증명',
        problem: M`모든 자연수 $n$에 대하여 $4^n-1$은 $3$의 배수임을 증명하여라.`,
        solution: M`
(기초) $4-1=3$.
(귀납) $4^k-1=3m$이라 하자. $4^{k+1}-1=4\cdot4^k-1=4(3m+1)-1=12m+3=3(4m+1)$. 따라서 $3$의 배수.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$a_1=2,\ a_{n+1}=3a_n-2$의 일반항을 구하여라.`,
        answer: M`$a_n=3^{n-1}+1$`,
        hint: M`$\alpha=3\alpha-2$를 풀면 $\alpha=1$.`,
        solution: M`$a_{n+1}-1=3(a_n-1)$, $a_1-1=1$이므로 $a_n-1=3^{n-1}$.`,
      },
      {
        difficulty: 2,
        problem: M`수학적 귀납법으로 $\displaystyle\sum_{k=1}^nk^3=\left\{\frac{n(n+1)}2\right\}^2$을 증명하여라.`,
        hint: M`$n=k+1$일 때 $\left\{\frac{k(k+1)}2\right\}^2+(k+1)^3$을 $(k+1)^2$으로 묶자.`,
        solution: M`
(기초) $n=1$: $1=1$.
(귀납) $\left\{\frac{k(k+1)}2\right\}^2+(k+1)^3=\frac{(k+1)^2}4\{k^2+4(k+1)\}=\frac{(k+1)^2(k+2)^2}4$. 이는 $n=k+1$일 때의 우변.`,
      },
      {
        difficulty: 2,
        problem: M`$n\ge5$인 모든 자연수에 대하여 $2^n>n^2$임을 증명하여라.`,
        hint: M`$2^{k+1}=2\cdot2^k>2k^2$이고, $2k^2\ge(k+1)^2$은 $k\ge3$이면 성립.`,
        solution: M`
(기초) $n=5$: $32>25$.
(귀납) $k\ge5$에서 $2^k>k^2$이라 하자. $2^{k+1}>2k^2$.
$2k^2-(k+1)^2=k^2-2k-1=(k-1)^2-2>0$ ($k\ge5$). 따라서 $2^{k+1}>(k+1)^2$.`,
      },
      {
        difficulty: 3,
        title: '카시니 항등식',
        problem: M`피보나치 수열 $F_1=F_2=1,\ F_{n+1}=F_n+F_{n-1}$에 대하여, $n\ge2$일 때 $F_{n+1}F_{n-1}-F_n^2=(-1)^n$임을 증명하여라.`,
        hint: M`$F_{n+2}F_n-F_{n+1}^2$에서 $F_{n+2}=F_{n+1}+F_n$을 대입하고, $F_{n+1}-F_n=F_{n-1}$을 쓰자.`,
        solution: M`
(기초) $n=2$: $F_3F_1-F_2^2=2-1=1=(-1)^2$.
(귀납) $n$에서 성립한다고 하자.
$F_{n+2}F_n-F_{n+1}^2=(F_{n+1}+F_n)F_n-F_{n+1}^2=F_n^2-F_{n+1}(F_{n+1}-F_n)=F_n^2-F_{n+1}F_{n-1}=-(-1)^n=(-1)^{n+1}.$`,
      },
    ],
  },
  ],
});
})();
