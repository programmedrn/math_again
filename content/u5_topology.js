(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u5',
  level: '대학',
  title: '위상수학 (일반위상·기본군 입문)',
  desc: '거리공간에서 출발해 위상공간·부분/곱/상위상, 연결성, 분리공리(Urysohn·Tietze), Tychonoff, Baire 범주정리, 기본군과 피복공간까지 다룬다.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'u-metric',
    title: '거리공간, 열린집합과 닫힌집합',
    summary: '거리의 공리와 예, 열린 공, 열린집합·닫힌집합, 수렴과 연속의 열린집합 표현.',
    concept: M`
**거리공간.** 집합 $X$와 $d:X\times X\to[0,\infty)$가

1. $d(x,y)=0\iff x=y$
2. $d(x,y)=d(y,x)$
3. $d(x,z)\le d(x,y)+d(y,z)$ (삼각부등식)

를 만족하면 거리공간.

**예.** $\mathbb R^2$에서 유클리드 $d_2$, 택시 $d_1=|x_1-y_1|+|x_2-y_2|$, 최대 $d_\infty=\max|x_i-y_i|$ (단위공이 원, 마름모, 정사각형).
이산 거리 ($x\ne y$이면 $1$). 함수공간 $C[a,b]$의 $d(f,g)=\sup|f-g|$ (이 거리에서의 수렴 = 균등수렴).

**열린 공.** $B(x,r)=\{y:d(x,y)<r\}$.

**열린집합.** $U$의 모든 점 $x$에 대해 $B(x,r)\subseteq U$인 $r>0$이 있다. "모든 점이 내부점."
**닫힌집합.** 여집합이 열린집합. ⟺ $U$ 안의 수렴하는 수열의 극한이 항상 $U$에 있다.
열림과 닫힘은 반대말이 아니다: $[0,1)$은 둘 다 아니고, $\varnothing,X$는 둘 다다.

**연산.** 열린집합의 임의의 합집합, 유한 교집합은 열린집합. (무한 교집합은 아닐 수 있음.) 닫힌집합은 반대로.

**연속의 위상적 정의.** $f:X\to Y$가 연속 ⟺ 모든 열린집합 $V\subseteq Y$에 대해 $f^{-1}(V)$가 열린집합.
ε-δ가 사라지고 "열린집합"만 남는다 — 이것이 위상공간으로 일반화하는 출발점이다.
`,
    proofs: [
      {
        title: '열린 공은 열린집합',
        statement: M`거리공간에서 $B(x,r)$은 열린집합이다.`,
        proof: M`
$y\in B(x,r)$이면 $s=r-d(x,y)>0$. $z\in B(y,s)$이면 삼각부등식으로 $d(x,z)\le d(x,y)+d(y,z)<d(x,y)+s=r$.
따라서 $B(y,s)\subseteq B(x,r)$.`,
      },
      {
        title: '합집합과 교집합',
        statement: M`열린집합들의 임의의 합집합과 유한 교집합은 열린집합이다.`,
        proof: M`
**합집합**: $x\in\bigcup U_\alpha$이면 어떤 $U_\alpha\ni x$에 대해 $B(x,r)\subseteq U_\alpha\subseteq\bigcup U_\alpha$.
**유한 교집합**: $x\in U_1\cap\cdots\cap U_n$이면 각각 $B(x,r_i)\subseteq U_i$. $r=\min r_i>0$ (유한 개라서 양수)이면 $B(x,r)\subseteq\bigcap U_i$.
무한이면 $\min$이 $\inf=0$이 될 수 있어서 실패한다.`,
      },
      {
        title: '연속 ⟺ 열린집합의 역상이 열린집합',
        statement: M`$f:X\to Y$에 대해 ε-δ 연속(모든 점에서) ⟺ 모든 열린 $V\subseteq Y$에 대해 $f^{-1}(V)$가 열린집합.`,
        proof: M`
($\Rightarrow$) $x\in f^{-1}(V)$. $V$가 열려 있으므로 $B(f(x),\varepsilon)\subseteq V$. 연속성으로 $f(B(x,\delta))\subseteq B(f(x),\varepsilon)\subseteq V$, 즉 $B(x,\delta)\subseteq f^{-1}(V)$.
($\Leftarrow$) $x$와 $\varepsilon$이 주어지면 $V=B(f(x),\varepsilon)$은 열린 공이므로 열려 있고, $f^{-1}(V)$는 $x$를 포함하는 열린집합. $B(x,\delta)\subseteq f^{-1}(V)$인 $\delta$가 바로 그것.`,
      },
    ],
    examples: [
      {
        title: '세 가지 거리의 단위공',
        problem: M`$\mathbb R^2$에서 $d_1,d_2,d_\infty$에 대한 단위 열린 공 $B(\mathbf 0,1)$을 그리고, $d_\infty\le d_2\le d_1\le2d_\infty$를 보여라.`,
        solution: M`
$d_1$: $|x|+|y|<1$ (마름모), $d_2$: 원판, $d_\infty$: $\max(|x|,|y|)<1$ (정사각형).
$\max(|a|,|b|)\le\sqrt{a^2+b^2}\le|a|+|b|\le2\max(|a|,|b|)$.
서로를 상수배로 누르므로 세 거리는 **같은 열린집합**들을 정의한다(동치인 거리).`,
      },
      {
        title: '이산 거리',
        problem: M`이산 거리공간에서 모든 부분집합은 열린집합이자 닫힌집합임을 보여라.`,
        solution: M`
$B\left(x,\frac12\right)=\{x\}$이므로 모든 점이 내부점, 모든 집합이 열려 있다. 여집합도 열려 있으므로 모든 집합이 닫혀 있다.
그래서 이산 공간에서는 모든 함수 $f:X\to Y$가 연속이다.`,
      },
      {
        title: '열림도 닫힘도 아닌 집합',
        problem: M`$\mathbb R$에서 $[0,1)$이 열린집합도 닫힌집합도 아님을 보여라.`,
        solution: M`
열려 있지 않음: $0$을 중심으로 하는 어떤 공 $(-r,r)$도 음수를 포함한다.
닫혀 있지 않음: $1-\frac1n\in[0,1)$이 $1\notin[0,1)$로 수렴한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`택시 거리 $d_1(\mathbf x,\mathbf y)=|x_1-y_1|+|x_2-y_2|$가 거리 공리를 만족함을 보여라.`,
        solution: M`
1, 2는 절댓값의 성질에서 바로 나온다. 삼각부등식: 성분마다 $|x_i-z_i|\le|x_i-y_i|+|y_i-z_i|$이고 두 성분을 더하면 된다.`,
      },
      {
        difficulty: 1,
        problem: M`$\bigcap_{n=1}^\infty\left(-\frac1n,\frac1n\right)$을 구하고, 열린집합의 무한 교집합이 열린집합이 아닐 수 있음을 확인하여라.`,
        answer: M`$\{0\}$, 열린집합이 아님`,
        solution: M`$x\ne0$이면 $\frac1n<|x|$인 $n$이 있어 교집합에 없다. $\{0\}$은 어떤 $(-r,r)$도 포함하지 않으므로 열린집합이 아니다.`,
      },
      {
        difficulty: 2,
        problem: M`닫힌 공 $\bar B(x,r)=\{y:d(x,y)\le r\}$은 닫힌집합임을 보여라.`,
        solution: M`
여집합이 열려 있음을 보인다. $d(x,z)>r$이면 $s=d(x,z)-r>0$. $w\in B(z,s)$이면 $d(x,w)\ge d(x,z)-d(z,w)>d(x,z)-s=r$. 따라서 $B(z,s)$는 여집합에 포함.`,
      },
      {
        difficulty: 3,
        problem: M`거리공간에서 $F$가 닫힌집합 ⟺ $F$의 원소로 이루어진 수열이 수렴하면 그 극한이 $F$에 속함을 증명하여라.`,
        solution: M`
($\Rightarrow$) $x_n\in F$, $x_n\to x$인데 $x\notin F$라 하자. $F^c$가 열려 있으므로 $B(x,r)\subseteq F^c$. 수렴성으로 어떤 $x_n\in B(x,r)\subseteq F^c$ — 모순.
($\Leftarrow$) $F^c$가 열려 있지 않다면, 어떤 $x\in F^c$에 대해 모든 $B\left(x,\frac1n\right)$이 $F$와 만난다. 그 점 $x_n\in F$를 고르면 $x_n\to x\notin F$ — 가정에 모순.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-compact',
    title: '콤팩트성',
    summary: '열린 덮개와 콤팩트, 점열 콤팩트, 하이네-보렐 정리, 연속함수의 콤팩트 상과 최대·최소 정리의 일반화.',
    concept: M`
**열린 덮개.** 합집합이 $K$를 포함하는 열린집합들의 모임.

**콤팩트.** $K$의 **모든** 열린 덮개가 유한 부분덮개를 가진다.
직관: "무한한 것을 유한하게 다룰 수 있다." 국소적인 성질(각 점 근처에서 유계, 근처에서 $\delta$가 존재…)을 전역적인 성질로 바꿔 준다.

**거리공간에서의 동치.** 콤팩트 ⟺ 점열 콤팩트(모든 수열이 $K$ 안으로 수렴하는 부분수열을 가짐).

**하이네-보렐 정리.** $\mathbb R^n$의 부분집합이 콤팩트 ⟺ 닫혀 있고 유계.
무한차원(예: $C[0,1]$, $\ell^2$)에서는 "닫힘 + 유계"로 충분하지 않다.

**연속함수와 콤팩트성.**

- 콤팩트 집합의 연속 상은 콤팩트.
- 따라서 콤팩트 집합 위의 실연속함수는 최댓값·최솟값을 가진다 (고교 최대·최소 정리의 일반화).
- 콤팩트 거리공간 위의 연속함수는 균등연속 (하이네-칸토어의 일반화).

> 해석학에서 $[a,b]$가 특별했던 이유가 사실은 "콤팩트"였기 때문이다.
`,
    proofs: [
      {
        title: '콤팩트 ⇒ 닫힘 + 유계',
        statement: M`거리공간의 콤팩트 부분집합 $K$는 유계이고 닫힌집합이다.`,
        proof: M`
**유계**: 한 점 $p$에 대해 $\{B(p,n)\}_{n\in\mathbb N}$은 덮개. 유한 부분덮개의 최대 반지름 $N$에 대해 $K\subseteq B(p,N)$.
**닫힘**: $x\notin K$라 하자. $U_n=\{y:d(x,y)>\frac1n\}$은 열린집합이고 $\bigcup U_n=X\setminus\{x\}\supseteq K$. 유한 부분덮개는 $U_N$ 하나로 줄어들므로 $K\subseteq U_N$, 즉 $B\left(x,\frac1N\right)\cap K=\varnothing$. 따라서 $K^c$는 열린집합.`,
      },
      {
        title: '$[a,b]$는 콤팩트',
        statement: M`$\mathbb R$의 닫힌 구간 $[a,b]$는 콤팩트이다.`,
        proof: M`
열린 덮개 $\mathcal U$에 대해 $S=\{x\in[a,b]:[a,x]\text{는 유한 개로 덮인다}\}$, $c=\sup S$ ($a\in S$).
$c$를 포함하는 $U\in\mathcal U$가 있고 $(c-\varepsilon,c+\varepsilon)\subseteq U$. ε-특성화로 $x\in S$, $x>c-\varepsilon$를 잡으면 $[a,x]$의 유한 덮개에 $U$를 더해 $[a,\min(c+\frac\varepsilon2,b)]$가 유한 개로 덮인다.
따라서 $c=b$이고 ($c<b$면 $c$보다 큰 원소가 $S$에 있어 모순) $b\in S$.`,
      },
      {
        title: '연속 상은 콤팩트',
        statement: M`$f:X\to Y$가 연속이고 $K\subseteq X$가 콤팩트이면 $f(K)$는 콤팩트이다.`,
        proof: M`
$\{V_\alpha\}$가 $f(K)$의 열린 덮개이면 $\{f^{-1}(V_\alpha)\}$는 $K$의 열린 덮개(연속성). 유한 부분덮개 $f^{-1}(V_1),\dots,f^{-1}(V_n)$을 잡으면 $V_1,\dots,V_n$이 $f(K)$를 덮는다.
따름: $f:K\to\mathbb R$이면 $f(K)$는 $\mathbb R$의 콤팩트 집합 — 닫힌 유계이므로 $\sup$이 $f(K)$에 속한다. 즉 최댓값.`,
      },
    ],
    examples: [
      {
        title: '열린 구간은 콤팩트가 아니다',
        problem: M`$(0,1)$의 열린 덮개 중 유한 부분덮개를 갖지 않는 것을 찾아라.`,
        solution: M`
$U_n=\left(\frac1n,1\right)$. 합집합은 $(0,1)$. 유한 개를 고르면 가장 큰 $n=N$에 대해 합은 $\left(\frac1N,1\right)$이고 $\frac1{2N}$을 놓친다.`,
      },
      {
        title: '수렴하는 수열과 극한',
        problem: M`$K=\{0\}\cup\left\{\frac1n:n\in\mathbb N\right\}$은 콤팩트임을 정의로 보여라.`,
        solution: M`
열린 덮개가 주어지면 $0\in U_0$인 $U_0$가 있고 $(-\varepsilon,\varepsilon)\subseteq U_0$. $\frac1n<\varepsilon$인 $n$ (유한 개 빼고 전부)은 $U_0$에 있다.
남은 유한 개의 점 $\frac1n$ ($n\le\frac1\varepsilon$)은 각각 덮개의 원소 하나씩으로 덮는다. 합쳐서 유한 부분덮개.`,
      },
      {
        title: '무한차원에서는 닫힌 유계여도 콤팩트가 아니다',
        problem: M`$\ell^2$ (제곱합이 유한한 수열들, $d(x,y)=\sqrt{\sum(x_i-y_i)^2}$)의 단위 닫힌 공이 콤팩트가 아님을 보여라.`,
        solution: M`
$e_n=(0,\dots,0,1,0,\dots)$ ($n$번째만 $1$)은 모두 단위 공 안에 있고, $n\ne m$이면 $d(e_n,e_m)=\sqrt2$.
어떤 부분수열도 코시 수열이 아니므로 수렴하지 않는다 — 점열 콤팩트가 아니다. 하이네-보렐은 $\mathbb R^n$ (유한차원)에서만 성립.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`콤팩트 집합의 닫힌 부분집합은 콤팩트임을 보여라.`,
        hint: M`$F\subseteq K$의 열린 덮개에 $F^c$를 추가하면 $K$의 덮개.`,
        solution: M`$\{U_\alpha\}$가 $F$를 덮으면 $\{U_\alpha\}\cup\{F^c\}$는 $K$의 열린 덮개. 유한 부분덮개에서 $F^c$를 빼면 $F$를 덮는다.`,
      },
      {
        difficulty: 1,
        problem: M`$\mathbb Z$와 $\mathbb Q\cap[0,1]$은 $\mathbb R$에서 콤팩트인가? 하이네-보렐로 판정하라.`,
        answer: M`둘 다 아니다`,
        solution: M`$\mathbb Z$는 유계가 아니다. $\mathbb Q\cap[0,1]$은 유계지만 닫혀 있지 않다($\frac{\sqrt2}2$로 수렴하는 유리수열).`,
      },
      {
        difficulty: 2,
        problem: M`$K\subseteq\mathbb R^n$이 콤팩트이고 $f:K\to\mathbb R$가 연속이면 $f$는 최솟값을 가짐을 보여라. 또한 콤팩트가 아닌 정의역에서의 반례를 들어라.`,
        solution: M`
$-f$에 최댓값 정리를 적용하거나, $f(K)$가 닫힌 유계이므로 $\inf f(K)\in f(K)$.
반례: $f(x)=x$ on $(0,1)$ (최솟값 없음), $f(x)=e^x$ on $\mathbb R$ (최솟값 없음).`,
      },
      {
        difficulty: 3,
        problem: M`$(K,d)$가 콤팩트 거리공간이고 $f:K\to\mathbb R$이 연속이면 균등연속임을 보여라.`,
        hint: M`해석학의 하이네-칸토어 증명에서 BW를 점열 콤팩트성으로 바꾸면 된다.`,
        solution: M`
아니라면 $\varepsilon>0$과 $d(x_n,y_n)<\frac1n$, $|f(x_n)-f(y_n)|\ge\varepsilon$인 $x_n,y_n$이 있다.
점열 콤팩트성으로 $x_{n_k}\to c\in K$, 그리고 $d(y_{n_k},c)\le d(y_{n_k},x_{n_k})+d(x_{n_k},c)\to0$.
연속성으로 $|f(x_{n_k})-f(y_{n_k})|\to|f(c)-f(c)|=0$ — 모순.`,
      },
    ],
  },
  ],
});
})();
