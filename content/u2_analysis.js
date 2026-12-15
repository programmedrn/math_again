(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u2',
  level: '대학',
  title: '해석학 (실해석 입문)',
  desc: '고교 미적분에서 "받아들였던" 것들을 증명한다. 실수의 완비성, ε-N과 ε-δ, 균등성, 테일러 정리.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'u-complete',
    title: '실수의 완비성',
    summary: '상계와 상한, 완비성 공리, 아르키메데스 성질, 유리수의 조밀성, 축소구간 정리.',
    concept: M`
**상계·상한.** $A\subseteq\mathbb R$에 대해 모든 $a\in A$가 $a\le u$이면 $u$는 상계. 상계 중 가장 작은 것이 상한 $\sup A$ (최소상계). 하한 $\inf A$도 마찬가지.
최댓값은 $A$에 속해야 하지만, 상한은 속하지 않아도 된다: $\sup(0,1)=1$.

**완비성 공리.** 위로 유계인 공집합이 아닌 실수 부분집합은 **상한을 가진다**.
$\mathbb Q$에서는 성립하지 않는다: $\{x\in\mathbb Q:x^2<2\}$는 $\mathbb Q$ 안에 상한이 없다. 이 공리가 $\mathbb R$과 $\mathbb Q$를 가르는 유일한 차이이고, 해석학의 모든 존재 정리(사잇값, 최대·최소, 단조수렴, 볼차노-바이어슈트라스…)의 근원이다.

**상한의 ε-특성화.** $s=\sup A$ ⟺ (i) $s$는 상계, (ii) 모든 $\varepsilon>0$에 대해 $a>s-\varepsilon$인 $a\in A$가 있다.
($s$보다 조금이라도 작은 수는 상계가 아니다.)

**아르키메데스 성질.** 임의의 실수 $x$에 대해 $n>x$인 자연수 $n$이 있다. 동치로, $\varepsilon>0$이면 $\frac1n<\varepsilon$인 $n$이 있다.

**조밀성.** 서로 다른 두 실수 사이에는 유리수와 무리수가 모두 (무한히) 있다.
`,
    proofs: [
      {
        title: '아르키메데스 성질',
        statement: M`임의의 $x\in\mathbb R$에 대해 $n>x$인 $n\in\mathbb N$이 존재한다.`,
        proof: M`
아니라고 하면 모든 $n\in\mathbb N$에 대해 $n\le x$, 즉 $\mathbb N$은 위로 유계. 완비성에 의해 $s=\sup\mathbb N$이 있다.
$s-1$은 상계가 아니므로 $n_0>s-1$인 $n_0\in\mathbb N$이 있다. 그러면 $n_0+1>s$이고 $n_0+1\in\mathbb N$ — $s$가 상계라는 데 모순.`,
      },
      {
        title: '유리수의 조밀성',
        statement: M`$a<b$이면 $a<q<b$인 $q\in\mathbb Q$가 존재한다.`,
        proof: M`
아르키메데스 성질로 $\frac1n<b-a$인 $n$을 잡는다. $m$을 $m>na$인 가장 작은 정수로 잡으면(정수 중 $na$보다 큰 것들의 최소) $m-1\le na<m$.
그러면 $a<\frac mn\le a+\frac1n<a+(b-a)=b$.`,
      },
      {
        title: '상한의 ε-특성화',
        statement: M`$A$의 상계 $s$에 대해, $s=\sup A$ ⟺ 모든 $\varepsilon>0$에 대해 $a>s-\varepsilon$인 $a\in A$가 존재.`,
        proof: M`
($\Rightarrow$) $s-\varepsilon<s$는 최소 상계보다 작으므로 상계가 아니다. 즉 $a>s-\varepsilon$인 $a\in A$가 있다.
($\Leftarrow$) $u$가 상계인데 $u<s$라 하자. $\varepsilon=s-u$로 두면 $a>s-\varepsilon=u$인 $a\in A$가 있어 $u$가 상계라는 데 모순. 따라서 모든 상계 $u\ge s$.`,
      },
    ],
    examples: [
      {
        title: '최댓값이 없는 상한',
        problem: M`$A=\left\{1-\frac1n:n\in\mathbb N\right\}$의 상한과 하한을 구하고 증명하여라.`,
        solution: M`
$\inf A=0$ ($n=1$에서 최솟값). $\sup A=1$을 보이자.
상계: $1-\frac1n<1$. 최소성: $\varepsilon>0$에 대해 아르키메데스로 $\frac1n<\varepsilon$인 $n$을 잡으면 $1-\frac1n>1-\varepsilon$.
$1\notin A$이므로 $A$는 최댓값이 없다.`,
      },
      {
        title: '합의 상한',
        problem: M`공집합이 아니고 위로 유계인 $A,B$에 대해 $A+B=\{a+b\}$라 할 때 $\sup(A+B)=\sup A+\sup B$를 증명하여라.`,
        solution: M`
$s=\sup A,\ t=\sup B$. $a+b\le s+t$이므로 $s+t$는 상계.
$\varepsilon>0$에 대해 $a>s-\frac\varepsilon2$, $b>t-\frac\varepsilon2$인 $a,b$를 잡으면 $a+b>(s+t)-\varepsilon$. ε-특성화에 의해 $\sup(A+B)=s+t$.`,
      },
      {
        title: '$\\sqrt2$의 존재',
        problem: M`$S=\{x>0:x^2<2\}$, $s=\sup S$라 하면 $s^2=2$임을 보여라.`,
        solution: M`
$S$는 $1\in S$로 공집합이 아니고 $2$가 상계이므로 $s$가 존재하며 $1\le s\le2$.

- $s^2<2$라 하자. $0<h<1$이면 $(s+h)^2<s^2+5h$. $h<\frac{2-s^2}5$로 잡으면 $(s+h)^2<2$, 즉 $s+h\in S$ — $s$가 상계라는 데 모순.
- $s^2>2$라 하자. $0<h<s$이면 $(s-h)^2>s^2-4h$. $h<\frac{s^2-2}4$로 잡으면 $(s-h)^2>2$이고, 따라서 모든 $x\in S$에 대해 $x<s-h$ ($x\ge s-h$면 $x^2\ge(s-h)^2>2$). $s-h$가 더 작은 상계 — 모순.

따라서 $s^2=2$. 완비성이 없는 $\mathbb Q$에서는 이 논증이 깨진다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$A=\left\{(-1)^n+\frac1n:n\in\mathbb N\right\}$의 상한과 하한을 구하여라. 각각 $A$에 속하는가?`,
        answer: M`$\sup A=\frac32\in A$, $\inf A=-1\notin A$`,
        solution: M`
짝수 $n$: $1+\frac1n\le\frac32$ ($n=2$에서 최대). 홀수 $n$: $-1+\frac1n\le0$.
따라서 $\max A=\frac32$. 홀수 항은 $-1$보다 크고 $-1$에 한없이 가까워지므로(아르키메데스) $\inf A=-1$, 속하지 않음.`,
      },
      {
        difficulty: 1,
        problem: M`$-A=\{-a:a\in A\}$일 때 $\inf A=-\sup(-A)$임을 보여라. (그래서 하한의 존재는 완비성에서 따로 가정할 필요가 없다.)`,
        solution: M`
$l$이 $A$의 하계 ⟺ $-l$이 $-A$의 상계. 따라서 "가장 큰 하계"는 "가장 작은 상계"에 $-1$을 곱한 것: $\inf A=-\sup(-A)$.`,
      },
      {
        difficulty: 2,
        problem: M`$a<b$이면 $a$와 $b$ 사이에 무리수가 존재함을 보여라.`,
        hint: M`$\frac a{\sqrt2}$와 $\frac b{\sqrt2}$ 사이의 $0$이 아닌 유리수 $q$를 잡자.`,
        solution: M`
유리수의 조밀성으로 $\frac a{\sqrt2}<q<\frac b{\sqrt2}$인 유리수 $q$가 있고, 구간에 유리수가 무한히 많으므로 $q\ne0$으로 잡을 수 있다.
$a<q\sqrt2<b$이고 $q\sqrt2$는 무리수 ($q\sqrt2=r\in\mathbb Q$이면 $\sqrt2=r/q\in\mathbb Q$).`,
      },
      {
        difficulty: 3,
        title: '축소구간 정리',
        problem: M`$I_n=[a_n,b_n]$이 $I_1\supseteq I_2\supseteq\cdots$이면 $\bigcap I_n\ne\varnothing$임을 증명하여라. 열린구간 $(0,\frac1n)$으로는 왜 실패하는가?`,
        hint: M`$A=\{a_n\}$은 모든 $b_m$을 상계로 가진다. $x=\sup A$.`,
        solution: M`
포함 관계에서 $a_n\le a_{n+1}\le b_{n+1}\le b_n$. 임의의 $n,m$에 대해 $a_n\le a_{\max(n,m)}\le b_{\max(n,m)}\le b_m$이므로 각 $b_m$은 $\{a_n\}$의 상계.
$x=\sup\{a_n\}$이면 $a_n\le x$ (상계), $x\le b_m$ (최소 상계). 따라서 모든 $n$에서 $x\in I_n$.
$(0,\frac1n)$: $x>0$이면 아르키메데스로 $\frac1n<x$인 $n$이 있어 $x\notin(0,\frac1n)$. 교집합은 공집합. 닫힌 구간의 "끝점"이 극한점을 붙잡는 역할을 한다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-seqlim',
    title: '수열의 수렴 (ε-N)',
    summary: 'ε-N 정의로 극한 증명, 수렴수열은 유계, 극한의 연산, 단조수렴정리와 $e$.',
    concept: M`
**정의.** $a_n\to L$ ⟺ $\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n\ge N:\ |a_n-L|<\varepsilon$.
"아무리 엄격한 오차 $\varepsilon$을 요구해도, 충분히 뒤의 항들은 모두 그 오차 안에 있다."

**증명 쓰는 법.** (1) 초안: $|a_n-L|$을 $n$에 대한 간단한 식으로 **위에서 누른다** (등호가 아니어도 됨). (2) 그 식 $<\varepsilon$이 되는 $N$을 찾는다. (3) 정식 증명은 "$\varepsilon>0$이 주어졌다. $N=\dots$로 잡자. $n\ge N$이면 …$<\varepsilon$."

**기본 성질.**

- 극한은 유일하다.
- 수렴하는 수열은 유계이다.
- $a_n\to a,\ b_n\to b$이면 $a_n\pm b_n\to a\pm b$, $a_nb_n\to ab$, ($b\ne0$이면) $\frac{a_n}{b_n}\to\frac ab$.
- 부등식 보존: $a_n\le b_n$이면 $a\le b$ (단, $<$는 $\le$로 약해진다).

**단조수렴정리.** 유계인 단조수열은 수렴한다. (증가하면 $\sup$으로.) — 완비성의 직접적 결과.

**$e$의 정의.** $\left(1+\frac1n\right)^n$은 증가하고 위로 유계이므로 수렴하고, 그 극한이 $e$.
`,
    proofs: [
      {
        title: '$\\frac1n\\to0$',
        statement: M`$\displaystyle\lim_{n\to\infty}\frac1n=0$.`,
        proof: M`
$\varepsilon>0$이 주어졌다. 아르키메데스 성질로 $N>\frac1\varepsilon$인 $N$을 잡자.
$n\ge N$이면 $\left|\frac1n-0\right|=\frac1n\le\frac1N<\varepsilon$.`,
      },
      {
        title: '단조수렴정리',
        statement: M`위로 유계인 증가수열 $(a_n)$은 $\sup\{a_n\}$으로 수렴한다.`,
        proof: M`
완비성으로 $s=\sup\{a_n\}$이 존재. $\varepsilon>0$에 대해 ε-특성화로 $a_N>s-\varepsilon$인 $N$이 있다.
$n\ge N$이면 증가성에서 $s-\varepsilon<a_N\le a_n\le s$, 즉 $|a_n-s|<\varepsilon$.`,
      },
      {
        title: '곱의 극한',
        statement: M`$a_n\to a,\ b_n\to b$이면 $a_nb_n\to ab$.`,
        proof: M`
$|a_nb_n-ab|=|a_n(b_n-b)+b(a_n-a)|\le|a_n||b_n-b|+|b||a_n-a|$.
수렴수열은 유계이므로 $|a_n|\le K$ ($K>0$). $\varepsilon>0$에 대해 $n\ge N_1$이면 $|b_n-b|<\frac\varepsilon{2K}$, $n\ge N_2$이면 $|a_n-a|<\frac\varepsilon{2(|b|+1)}$.
$N=\max(N_1,N_2)$이면 $|a_nb_n-ab|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon$.`,
      },
    ],
    examples: [
      {
        title: 'ε-N 증명의 기본형',
        problem: M`ε-N 정의로 $\displaystyle\lim\frac{3n+1}{n+2}=3$을 증명하여라.`,
        solution: M`
초안: $\left|\frac{3n+1}{n+2}-3\right|=\frac5{n+2}<\frac5n$. 이게 $<\varepsilon$이려면 $n>\frac5\varepsilon$.

증명: $\varepsilon>0$이 주어졌다. $N>\frac5\varepsilon$인 자연수 $N$을 잡자. $n\ge N$이면 $\left|\frac{3n+1}{n+2}-3\right|=\frac5{n+2}<\frac5N<\varepsilon$.`,
      },
      {
        title: '단조수렴정리 활용',
        problem: M`$a_1=\sqrt2$, $a_{n+1}=\sqrt{2+a_n}$이 수렴함을 보이고 극한을 구하여라.`,
        solution: M`
**유계**: 귀납법으로 $a_n<2$ ($a_n<2\Rightarrow a_{n+1}<\sqrt4=2$).
**증가**: $a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$.
단조수렴정리로 $a_n\to L$. 점화식의 양변 극한: $L=\sqrt{2+L}$, $L^2-L-2=0$, $L\ge0$이므로 $L=2$.
(수렴함을 먼저 보여야 양변에 극한을 취할 수 있다! 예: $a_{n+1}=2a_n$, $a_1=1$에서 "$L=2L$이라 $L=0$"은 틀림.)`,
      },
      {
        title: '극한이 0이 아니면 멀어진다',
        problem: M`$a_n\to a\ne0$이면 충분히 큰 $n$에서 $|a_n|>\frac{|a|}2$임을 보여라. (몫의 극한 증명에 쓰인다.)`,
        solution: M`
$\varepsilon=\frac{|a|}2>0$으로 정의를 쓰면 $n\ge N$에서 $|a_n-a|<\frac{|a|}2$.
삼각부등식으로 $|a_n|\ge|a|-|a-a_n|>|a|-\frac{|a|}2=\frac{|a|}2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`ε-N 정의로 $\displaystyle\lim\frac n{n^2+1}=0$을 증명하여라.`,
        solution: M`$\frac n{n^2+1}<\frac n{n^2}=\frac1n$. $\varepsilon>0$에 대해 $N>\frac1\varepsilon$이면 $n\ge N$에서 $\frac n{n^2+1}<\frac1n\le\frac1N<\varepsilon$.`,
      },
      {
        difficulty: 1,
        problem: M`$a_n\to a$이면 $|a_n|\to|a|$임을 보이고, 역이 거짓인 예를 들어라.`,
        solution: M`
역삼각부등식 $\big||a_n|-|a|\big|\le|a_n-a|$에서 바로 나온다(같은 $N$을 쓰면 됨).
역의 반례: $a_n=(-1)^n$. $|a_n|=1\to1$이지만 $a_n$은 발산.`,
      },
      {
        difficulty: 2,
        problem: M`$a_n\to a$이면 평균 $\sigma_n=\dfrac{a_1+\cdots+a_n}n\to a$임을 증명하여라. (체사로 평균)`,
        hint: M`앞쪽 유한 개 항과 뒤쪽($|a_k-a|<\frac\varepsilon2$인) 항을 나눠서 다루자.`,
        solution: M`
$|\sigma_n-a|\le\frac1n\sum_{k=1}^n|a_k-a|$. $\varepsilon>0$에 대해 $k>N_1$이면 $|a_k-a|<\frac\varepsilon2$.
$C=\sum_{k=1}^{N_1}|a_k-a|$ (고정된 수)로 두면 $n>N_1$에서 $|\sigma_n-a|\le\frac Cn+\frac{n-N_1}n\cdot\frac\varepsilon2<\frac Cn+\frac\varepsilon2$.
$n>\frac{2C}\varepsilon$이기도 하면 $<\varepsilon$. 따라서 $N=\max\left(N_1,\frac{2C}\varepsilon\right)$보다 큰 $n$에서 성립.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\lim_{n\to\infty}n^{1/n}=1$을 증명하여라.`,
        hint: M`$n^{1/n}=1+h_n$ ($h_n\ge0$)로 두고 이항정리로 $n=(1+h_n)^n\ge\frac{n(n-1)}2h_n^2$.`,
        solution: M`
$n\ge2$에서 $h_n=n^{1/n}-1\ge0$. 이항전개의 한 항만 남기면 $n=(1+h_n)^n\ge\frac{n(n-1)}2h_n^2$.
따라서 $0\le h_n\le\sqrt{\frac2{n-1}}\to0$. 샌드위치로 $h_n\to0$.`,
      },
      {
        difficulty: 3,
        problem: M`$e_n=\left(1+\frac1n\right)^n$이 증가하고 $e_n<3$임을 보여 수렴함을 증명하여라.`,
        hint: M`증가: $n$개의 $\left(1+\frac1n\right)$과 $1$ 하나, 총 $n+1$개에 산술-기하 평균. 유계: 이항전개의 각 항 $\le\frac1{k!}\le\frac1{2^{k-1}}$.`,
        solution: M`
**증가.** 산술-기하 평균으로 $\left[\left(1+\frac1n\right)^n\cdot1\right]^{\frac1{n+1}}\le\frac{n\left(1+\frac1n\right)+1}{n+1}=1+\frac1{n+1}$. 양변을 $n+1$제곱하면 $e_n\le e_{n+1}$.

**유계.** $e_n=\sum_{k=0}^n{}_nC_k\frac1{n^k}$이고 $_nC_k\frac1{n^k}=\frac1{k!}\cdot\frac nn\cdot\frac{n-1}n\cdots\frac{n-k+1}n\le\frac1{k!}$.
$k!\ge2^{k-1}$이므로 $e_n\le1+\sum_{k=1}^n\frac1{2^{k-1}}<1+2=3$.
단조수렴정리로 수렴. 극한을 $e$라 정의한다 ($e\approx2.718$).`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-cauchy',
    title: '부분수열, 볼차노-바이어슈트라스, 코시 수열',
    summary: '단조 부분수열 보조정리, 볼차노-바이어슈트라스 정리, 코시 수열과 실수의 완비성.',
    concept: M`
**부분수열.** $n_1<n_2<\cdots$에 대해 $(a_{n_k})$. 수렴하는 수열의 모든 부분수열은 같은 극한으로 수렴한다. 그래서 "극한이 다른 두 부분수열"을 찾으면 발산의 증거.

**볼차노-바이어슈트라스 정리.** 모든 **유계** 수열은 수렴하는 부분수열을 가진다.

**코시 수열.** $\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ |a_m-a_n|<\varepsilon$.
극한값 $L$을 몰라도 수렴 여부를 판정할 수 있다는 것이 장점.

**코시 판정법.** $\mathbb R$에서 수열이 수렴 ⟺ 코시 수열.
$\mathbb Q$에서는 성립하지 않는다($\sqrt2$의 소수 근사열은 $\mathbb Q$의 코시 수열이지만 $\mathbb Q$ 안에서 수렴하지 않음). "코시 수열이 모두 수렴한다"는 것도 완비성의 한 표현이다.

> 동치인 완비성의 얼굴들: 상한 공리 ⟺ 단조수렴정리 ⟺ 볼차노-바이어슈트라스 ⟺ (코시 완비성 + 아르키메데스) ⟺ 축소구간 정리(+ 아르키메데스).

**축약 수열.** $|a_{n+1}-a_n|\le r|a_n-a_{n-1}|$ ($0<r<1$)이면 코시 수열 — 반복법과 고정점 정리의 기초.
`,
    proofs: [
      {
        title: '단조 부분수열 보조정리',
        statement: M`모든 실수열은 단조인 부분수열을 가진다.`,
        proof: M`
$a_m$이 "봉우리"라는 것은 모든 $n>m$에 대해 $a_m\ge a_n$이라는 뜻이라 하자.

- 봉우리가 무한히 많으면, 봉우리들을 차례로 모은 부분수열은 감소수열.
- 봉우리가 유한 개면, 마지막 봉우리 이후의 $n_1$을 잡는다. $a_{n_1}$은 봉우리가 아니므로 $a_{n_2}>a_{n_1}$인 $n_2>n_1$이 있고, $a_{n_2}$도 봉우리가 아니므로 계속 반복 — 증가 부분수열.`,
      },
      {
        title: '볼차노-바이어슈트라스',
        statement: M`유계 수열은 수렴하는 부분수열을 가진다.`,
        proof: M`보조정리로 단조 부분수열을 잡으면, 그것도 유계이므로 단조수렴정리에 의해 수렴한다.`,
      },
      {
        title: '코시 수열은 수렴한다',
        statement: M`$\mathbb R$의 코시 수열은 수렴한다.`,
        proof: M`
(1) **유계**: $\varepsilon=1$에 대한 $N$을 잡으면 $n\ge N$에서 $|a_n|<|a_N|+1$. 앞의 유한 개와 함께 최댓값으로 누른다.
(2) 볼차노-바이어슈트라스로 $a_{n_k}\to L$인 부분수열이 있다.
(3) $\varepsilon>0$에 대해 $m,n\ge N$이면 $|a_m-a_n|<\frac\varepsilon2$이고, $n_k\ge N$이면서 $|a_{n_k}-L|<\frac\varepsilon2$인 $k$를 잡는다.
$n\ge N$이면 $|a_n-L|\le|a_n-a_{n_k}|+|a_{n_k}-L|<\varepsilon$.`,
      },
    ],
    examples: [
      {
        title: '부분수열로 발산 보이기',
        problem: M`$a_n=(-1)^n+\frac1n$이 발산함을 보이고, 수렴하는 부분수열을 찾아라.`,
        solution: M`$a_{2k}=1+\frac1{2k}\to1$, $a_{2k-1}=-1+\frac1{2k-1}\to-1$. 극한이 다른 두 부분수열이 있으므로 발산. 이 둘이 각각 수렴하는 부분수열이다.`,
      },
      {
        title: '극한을 모르고도 수렴 판정',
        problem: M`$S_n=\sum_{k=1}^n\frac1{k^2}$이 코시 수열임을 보여라.`,
        solution: M`
$m>n\ge2$이면 $\frac1{k^2}<\frac1{k(k-1)}=\frac1{k-1}-\frac1k$이므로
$|S_m-S_n|=\sum_{k=n+1}^m\frac1{k^2}<\frac1n-\frac1m<\frac1n$.
$\varepsilon>0$에 대해 $N>\frac1\varepsilon$이면 $m>n\ge N$에서 $|S_m-S_n|<\varepsilon$. (극한은 $\frac{\pi^2}6$이지만 그걸 몰라도 된다.)`,
      },
      {
        title: '축약 수열',
        problem: M`$|a_{n+1}-a_n|\le r^n$ ($0<r<1$)이면 $(a_n)$은 코시 수열임을 보여라.`,
        solution: M`
$m>n$이면 $|a_m-a_n|\le\sum_{k=n}^{m-1}|a_{k+1}-a_k|\le\sum_{k=n}^\infty r^k=\frac{r^n}{1-r}$.
$r^n\to0$이므로 $\frac{r^N}{1-r}<\varepsilon$인 $N$을 잡으면 된다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$a_n\to L$이면 모든 부분수열 $a_{n_k}\to L$임을 증명하여라.`,
        hint: M`$n_k\ge k$ (귀납법으로 확인).`,
        solution: M`$n_1\ge1$이고 $n_{k+1}>n_k$이므로 $n_k\ge k$. $n\ge N$에서 $|a_n-L|<\varepsilon$이면 $k\ge N$일 때 $n_k\ge k\ge N$이므로 $|a_{n_k}-L|<\varepsilon$.`,
      },
      {
        difficulty: 1,
        problem: M`$H_n=1+\frac12+\cdots+\frac1n$이 코시 수열이 아님을 보여라.`,
        solution: M`$H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac1{2n}=\frac12$. $\varepsilon=\frac12$에 대해 어떤 $N$을 잡아도 $m=2N,\ n=N$이 조건을 깬다.`,
      },
      {
        difficulty: 2,
        problem: M`코시 수열의 한 부분수열이 $L$로 수렴하면 수열 전체가 $L$로 수렴함을 보여라. (위 정리의 3단계를 독립적으로 증명)`,
        solution: M`
$\varepsilon>0$. 코시 조건의 $N$: $m,n\ge N\Rightarrow|a_m-a_n|<\frac\varepsilon2$. 부분수열 수렴으로 $n_k\ge N$이고 $|a_{n_k}-L|<\frac\varepsilon2$인 $k$가 있다.
$n\ge N$이면 $|a_n-L|\le|a_n-a_{n_k}|+|a_{n_k}-L|<\varepsilon$.`,
      },
      {
        difficulty: 3,
        problem: M`$a_1=1$, $a_{n+1}=1+\dfrac1{a_n}$은 수렴함을 보이고 극한을 구하여라. (이 수열은 단조가 아니다!)`,
        hint: M`$a_n\ge1$, 그리고 $a_na_{n-1}=a_{n-1}+1\ge2$. 이를 이용해 $|a_{n+1}-a_n|\le\frac12|a_n-a_{n-1}|$.`,
        answer: M`$\dfrac{1+\sqrt5}2$`,
        solution: M`
귀납법으로 $a_n\ge1$. $a_na_{n-1}=\left(1+\frac1{a_{n-1}}\right)a_{n-1}=a_{n-1}+1\ge2$.
$|a_{n+1}-a_n|=\left|\frac1{a_n}-\frac1{a_{n-1}}\right|=\frac{|a_n-a_{n-1}|}{a_na_{n-1}}\le\frac12|a_n-a_{n-1}|$.
따라서 $|a_{n+1}-a_n|\le\frac1{2^{n-1}}|a_2-a_1|$ — 축약 수열이므로 코시, 수렴. 극한 $L\ge1$은 $L=1+\frac1L$, $L=\frac{1+\sqrt5}2$ (황금비).
($a_n$은 $1,2,\frac32,\frac53,\frac85,\dots$ — 피보나치 수의 비.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-cont',
    title: '연속성 (ε-δ)과 연속함수의 정리들',
    summary: 'ε-δ 연속, 수열 판정법, 사잇값 정리와 최대·최소 정리의 증명.',
    concept: M`
**정의.** $f$가 $a$에서 연속 ⟺ $\forall\varepsilon>0\ \exists\delta>0\ \forall x:\ |x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon$.
$\delta$는 $\varepsilon$과 $a$에 따라 달라져도 된다.

**수열 판정법.** $f$가 $a$에서 연속 ⟺ $a$로 수렴하는 **모든** 수열 $x_n$에 대해 $f(x_n)\to f(a)$.
불연속을 보일 때 특히 편하다: $x_n\to a$인데 $f(x_n)\not\to f(a)$인 수열 하나면 충분.

**연속함수의 대수.** 합, 곱, 몫(분모 $\ne0$), 합성은 연속.

**닫힌 유계 구간 위의 연속함수** — 완비성이 핵심:

- **사잇값 정리.** $f(a)<k<f(b)$이면 $f(c)=k$인 $c\in(a,b)$가 있다.
- **최대·최소 정리.** $f$는 $[a,b]$에서 최댓값과 최솟값을 갖는다.

구간이 열려 있거나($\frac1x$ on $(0,1)$), 유계가 아니거나($x$ on $\mathbb R$), $\mathbb Q$ 위라면 실패한다.
`,
    proofs: [
      {
        title: '연속 ⇒ 수열 판정',
        statement: M`$f$가 $a$에서 연속이고 $x_n\to a$이면 $f(x_n)\to f(a)$.`,
        proof: M`
$\varepsilon>0$에 대해 연속성의 $\delta$를 잡는다. $x_n\to a$이므로 $n\ge N$이면 $|x_n-a|<\delta$.
그러면 $|f(x_n)-f(a)|<\varepsilon$. (역방향은 대우와 $\delta=\frac1n$으로 수열을 만들어 증명한다.)`,
      },
      {
        title: '사잇값 정리',
        statement: M`$f$가 $[a,b]$에서 연속이고 $f(a)<0<f(b)$이면 $f(c)=0$인 $c\in(a,b)$가 있다.`,
        proof: M`
$S=\{x\in[a,b]:f(x)<0\}$, $c=\sup S$ ($a\in S$, $b$가 상계). $f(c)=0$을 보인다.

- $f(c)<0$이면 연속성으로 $[c,c+\delta)$에서 $f<0$ ($c<b$임에 주의). 그러면 $c+\frac\delta2\in S$ — 상계 모순.
- $f(c)>0$이면 $(c-\delta,c]$에서 $f>0$이므로 $S$의 원소는 모두 $\le c-\delta$ — $c-\delta$가 더 작은 상계, 모순.

따라서 $f(c)=0$이고 $f(a),f(b)\ne0$이므로 $c\in(a,b)$. (일반적인 $k$는 $f-k$에 적용.)`,
      },
      {
        title: '최대·최소 정리',
        statement: M`$f$가 $[a,b]$에서 연속이면 최댓값을 갖는다.`,
        proof: M`
(1) **유계**: 아니라면 $|f(x_n)|>n$인 $x_n\in[a,b]$가 있다. BW로 $x_{n_k}\to x\in[a,b]$ (닫힌 구간). 연속성으로 $f(x_{n_k})\to f(x)$인데 $|f(x_{n_k})|>n_k\to\infty$ — 모순.
(2) $M=\sup f([a,b])$. $f(x_n)>M-\frac1n$인 $x_n$을 잡고 BW로 $x_{n_k}\to x$. 그러면 $f(x)=\lim f(x_{n_k})=M$.`,
      },
    ],
    examples: [
      {
        title: 'ε-δ 증명: $x^2$',
        problem: M`$f(x)=x^2$이 모든 $a$에서 연속임을 ε-δ로 증명하여라.`,
        solution: M`
$|x^2-a^2|=|x-a||x+a|$. $|x-a|<1$이면 $|x+a|\le|x-a|+2|a|<2|a|+1$.
$\delta=\min\left(1,\frac\varepsilon{2|a|+1}\right)$로 잡으면 $|x-a|<\delta$에서 $|x^2-a^2|<\frac\varepsilon{2|a|+1}(2|a|+1)=\varepsilon$.
(여기서 $\delta$가 $a$에 의존한다는 점이 다음 단원 "균등연속"의 출발점.)`,
      },
      {
        title: '어디서도 연속이 아닌 함수',
        problem: M`디리클레 함수 $D(x)=1$ ($x\in\mathbb Q$), $0$ ($x\notin\mathbb Q$)가 모든 점에서 불연속임을 보여라.`,
        solution: M`
임의의 $a$에 대해, 조밀성으로 $a$로 수렴하는 유리수열 $q_n$과 무리수열 $r_n$을 잡을 수 있다.
$D(q_n)\to1$, $D(r_n)\to0$이므로 둘 중 적어도 하나는 $D(a)$로 가지 않는다. 수열 판정법에 의해 불연속.`,
      },
      {
        title: '진동하지만 연속',
        problem: M`$f(x)=x\sin\frac1x$ ($x\ne0$), $f(0)=0$은 $0$에서 연속임을 보여라. $g(x)=\sin\frac1x$, $g(0)=0$은?`,
        solution: M`
$|f(x)-0|\le|x|$이므로 $\delta=\varepsilon$.
$g$: $x_n=\frac1{\pi/2+2\pi n}\to0$인데 $g(x_n)=1\not\to0$. 불연속.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f(x)=\frac1x$가 $a>0$에서 연속임을 ε-δ로 증명하여라.`,
        hint: M`$|x-a|<\frac a2$이면 $x>\frac a2$.`,
        solution: M`
$\left|\frac1x-\frac1a\right|=\frac{|x-a|}{xa}$. $|x-a|<\frac a2$이면 $x>\frac a2$이므로 $<\frac{2|x-a|}{a^2}$.
$\delta=\min\left(\frac a2,\frac{a^2\varepsilon}2\right)$.`,
      },
      {
        difficulty: 2,
        title: '고정점',
        problem: M`연속함수 $f:[0,1]\to[0,1]$은 $f(c)=c$인 점 $c$를 가짐을 보여라.`,
        hint: M`$g(x)=f(x)-x$에 사잇값 정리.`,
        solution: M`
$g(0)=f(0)\ge0$, $g(1)=f(1)-1\le0$. 등호면 끝. 아니면 $g(0)>0>g(1)$이고 사잇값 정리로 $g(c)=0$.
(이것은 1차원 브라우어 고정점 정리다.)`,
      },
      {
        difficulty: 2,
        problem: M`홀수 차수의 실계수 다항식은 실근을 가짐을 보여라.`,
        hint: M`최고차항으로 나누면 $x\to\pm\infty$에서 부호가 다르다.`,
        solution: M`
$p(x)=x^n+a_{n-1}x^{n-1}+\cdots+a_0$ ($n$ 홀수, 최고차 계수 $1$로 가정). $x\ne0$에서 $p(x)=x^n\left(1+\frac{a_{n-1}}x+\cdots+\frac{a_0}{x^n}\right)$.
$|x|$가 충분히 크면 괄호 안이 $\frac12$보다 크다. 그런 $R>0$에 대해 $p(R)>0$, $p(-R)<0$ ($n$ 홀수). 사잇값 정리.`,
      },
      {
        difficulty: 3,
        title: '코시 함수방정식',
        problem: M`$f:\mathbb R\to\mathbb R$가 연속이고 모든 $x,y$에 대해 $f(x+y)=f(x)+f(y)$이면 $f(x)=cx$ ($c=f(1)$)임을 보여라.`,
        hint: M`정수 → 유리수 → (연속성과 조밀성) → 실수 순서로.`,
        solution: M`
$f(0)=2f(0)\Rightarrow f(0)=0$, $f(-x)=-f(x)$. 귀납법으로 $f(nx)=nf(x)$ ($n\in\mathbb Z$).
$f(1)=f\left(n\cdot\frac1n\right)=nf\left(\frac1n\right)$이므로 $f\left(\frac mn\right)=mf\left(\frac1n\right)=\frac mnc$. 즉 유리수에서 $f(q)=cq$.
실수 $x$에 대해 $q_n\to x$인 유리수열을 잡으면 연속성으로 $f(x)=\lim f(q_n)=\lim cq_n=cx$.
(연속성이 없으면 이상한 해가 존재한다 — 선택공리 필요.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-unif',
    title: '균등연속과 균등수렴',
    summary: '균등연속의 정의, 하이네-칸토어 정리, 함수열의 점별·균등수렴, 균등극한의 연속성, 바이어슈트라스 M-판정법.',
    concept: M`
**균등연속.** $\forall\varepsilon>0\ \exists\delta>0\ \forall x,y:\ |x-y|<\delta\Rightarrow|f(x)-f(y)|<\varepsilon$.
연속과의 차이: $\delta$가 **점에 의존하지 않고** 하나로 통한다.

- 립시츠 ($|f(x)-f(y)|\le K|x-y|$) ⇒ 균등연속.
- **하이네-칸토어**: 닫힌 유계 구간 위의 연속함수는 균등연속.
- 반례: $x^2$ on $\mathbb R$, $\frac1x$ on $(0,1)$, $\sin\frac1x$ on $(0,1)$.

**함수열의 수렴.**

- 점별: 각 $x$마다 $f_n(x)\to f(x)$ ($N$이 $x$에 의존).
- 균등: $\sup_x|f_n(x)-f(x)|\to0$ ($N$이 $x$에 무관).

**균등수렴이 주는 것.** 연속함수열의 균등극한은 연속. $[a,b]$에서 균등수렴하면 $\int f_n\to\int f$.
점별수렴만으로는 둘 다 실패할 수 있다.

**바이어슈트라스 M-판정법.** $|f_n(x)|\le M_n$ (모든 $x$)이고 $\sum M_n<\infty$이면 $\sum f_n$은 균등수렴.
`,
    proofs: [
      {
        title: '하이네-칸토어 정리',
        statement: M`$f$가 $[a,b]$에서 연속이면 균등연속이다.`,
        proof: M`
아니라고 하자. 어떤 $\varepsilon>0$이 있어서 모든 $n$에 대해 $|x_n-y_n|<\frac1n$이지만 $|f(x_n)-f(y_n)|\ge\varepsilon$인 $x_n,y_n\in[a,b]$가 있다.
BW로 $x_{n_k}\to c\in[a,b]$. $|y_{n_k}-x_{n_k}|<\frac1{n_k}$이므로 $y_{n_k}\to c$도.
연속성으로 $f(x_{n_k})-f(y_{n_k})\to f(c)-f(c)=0$ — $\ge\varepsilon$에 모순.`,
      },
      {
        title: '균등극한은 연속',
        statement: M`각 $f_n$이 $a$에서 연속이고 $f_n\to f$ 균등수렴이면 $f$는 $a$에서 연속.`,
        proof: M`
"$\frac\varepsilon3$ 논법". $\varepsilon>0$. 균등수렴으로 $\sup|f_N-f|<\frac\varepsilon3$인 $N$을 고정. $f_N$의 연속성으로 $|x-a|<\delta\Rightarrow|f_N(x)-f_N(a)|<\frac\varepsilon3$.
그러면 $|f(x)-f(a)|\le|f(x)-f_N(x)|+|f_N(x)-f_N(a)|+|f_N(a)-f(a)|<\varepsilon$.
(첫째 항을 **모든 $x$에서 동시에** 누를 수 있다는 것이 균등성의 역할.)`,
      },
    ],
    examples: [
      {
        title: '균등연속이 아닌 연속함수',
        problem: M`$f(x)=x^2$은 $\mathbb R$에서 균등연속이 아님을 보여라.`,
        solution: M`
$x_n=n+\frac1n$, $y_n=n$이면 $|x_n-y_n|=\frac1n\to0$이지만 $|f(x_n)-f(y_n)|=2+\frac1{n^2}\ge2$.
$\varepsilon=2$에 대해 어떤 $\delta$도 통하지 않는다(그래프가 점점 가팔라짐).`,
      },
      {
        title: '점별수렴 vs 균등수렴',
        problem: M`$f_n(x)=x^n$의 $[0,1]$에서의 극한함수를 구하고 균등수렴하는지 판정하라. $[0,\frac12]$에서는?`,
        solution: M`
극한: $f(x)=0$ ($0\le x<1$), $f(1)=1$. 연속함수들의 극한이 불연속이므로 $[0,1]$에서 균등수렴할 수 없다. (직접: $\sup_{[0,1)}x^n=1$.)
$[0,\frac12]$: $\sup|x^n-0|=\frac1{2^n}\to0$이므로 균등수렴.`,
      },
      {
        title: 'M-판정법',
        problem: M`$\displaystyle f(x)=\sum_{n=1}^\infty\frac{\sin nx}{n^2}$이 $\mathbb R$에서 연속함수임을 보여라.`,
        solution: M`$\left|\frac{\sin nx}{n^2}\right|\le\frac1{n^2}$, $\sum\frac1{n^2}<\infty$. M-판정법으로 균등수렴, 각 항(부분합)이 연속이므로 $f$는 연속.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f(x)=\sqrt x$는 $[0,\infty)$에서 균등연속임을 보여라. (립시츠는 아니다.)`,
        hint: M`$|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$.`,
        solution: M`
$x\ge y\ge0$이면 $(\sqrt x-\sqrt y)^2\le(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)=x-y$. 따라서 $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$, $\delta=\varepsilon^2$.
립시츠 아님: $\frac{\sqrt x-0}{x-0}=\frac1{\sqrt x}\to\infty$ ($x\to0^+$).`,
      },
      {
        difficulty: 1,
        problem: M`$f(x)=\frac1x$는 $(0,1)$에서 연속이지만 균등연속이 아님을 보여라.`,
        solution: M`$x_n=\frac1n,\ y_n=\frac1{n+1}$: $|x_n-y_n|\to0$이지만 $|f(x_n)-f(y_n)|=1$.`,
      },
      {
        difficulty: 2,
        problem: M`$f_n(x)=\dfrac x{1+nx^2}$은 $\mathbb R$에서 $0$으로 균등수렴함을 보여라.`,
        hint: M`$|f_n|$의 최댓값을 미분으로 구하자.`,
        solution: M`
$x>0$에서 $f_n'(x)=\frac{1-nx^2}{(1+nx^2)^2}$이므로 $x=\frac1{\sqrt n}$에서 최대, 값은 $\frac{1}{2\sqrt n}$. 기함수이므로 $\sup|f_n|=\frac1{2\sqrt n}\to0$.`,
      },
      {
        difficulty: 3,
        problem: M`$f_n(x)=nx(1-x^2)^n$은 $[0,1]$에서 $0$으로 점별수렴하지만 $\int_0^1f_n\not\to0$임을 보여라. 무엇을 알 수 있는가?`,
        solution: M`
$x=0,1$에서 $0$. $0<x<1$이면 $r=1-x^2<1$이고 $nr^n\to0$이므로 점별수렴.
$\int_0^1nx(1-x^2)^ndx=\frac n2\int_0^1u^ndu=\frac n{2(n+1)}\to\frac12\ne0$ ($u=1-x^2$).
따라서 균등수렴이 아니다(균등수렴이면 적분의 극한이 극한의 적분과 같아야 함). 극한과 적분의 순서를 바꾸려면 균등수렴 같은 조건이 필요하다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-taylor',
    title: '테일러 정리와 거듭제곱급수',
    summary: '라그랑주 나머지가 있는 테일러 정리, 대표적인 매클로린 급수, 근사와 오차, 수렴반경, $e$의 무리성.',
    concept: M`
**테일러 정리.** $f$가 $n+1$번 미분가능하면, $a$와 $x$ 사이의 어떤 $c$에 대해
$$f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}.$$
마지막 항이 라그랑주 나머지 $R_n(x)$. $n=0$이면 평균값 정리.

**대표 급수** ($a=0$, 매클로린):
$$e^x=\sum_{k\ge0}\frac{x^k}{k!},\quad \sin x=\sum_{k\ge0}\frac{(-1)^kx^{2k+1}}{(2k+1)!},\quad \cos x=\sum_{k\ge0}\frac{(-1)^kx^{2k}}{(2k)!}\quad(\text{모든 }x),$$
$$\ln(1+x)=\sum_{k\ge1}\frac{(-1)^{k+1}x^k}{k}\ (-1<x\le1),\qquad \frac1{1-x}=\sum_{k\ge0}x^k\ (|x|<1).$$

**급수가 함수를 나타낸다** ⟺ $R_n(x)\to0$. (모든 점에서 미분가능해도 성립하지 않을 수 있다: $e^{-1/x^2}$.)

**거듭제곱급수 $\sum c_kx^k$.** 수렴반경 $R$이 있어서 $|x|<R$에서 (절대)수렴, $|x|>R$에서 발산. $\left|\frac{c_{k+1}}{c_k}\right|\to L$이면 $R=\frac1L$. 끝점은 따로 판정.
수렴반경 안에서는 항별 미분·적분이 가능하다.
`,
    proofs: [
      {
        title: '테일러 정리 (라그랑주 나머지)',
        statement: M`$f^{(n+1)}$이 존재하면 $f(x)=P_n(x)+\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$인 $c$가 $a$와 $x$ 사이에 있다. ($P_n$은 $n$차 테일러 다항식)`,
        proof: M`
$x\ne a$를 고정하고 $K$를 $f(x)=P_n(x)+K(x-a)^{n+1}$이 되도록 정한다. 보조함수
$$g(t)=f(x)-\sum_{k=0}^n\frac{f^{(k)}(t)}{k!}(x-t)^k-K(x-t)^{n+1}$$
는 $g(x)=0$, $g(a)=0$ ($K$의 정의). 미분하면 합이 망원으로 소거되어
$g'(t)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n+K(n+1)(x-t)^n$.
롤의 정리로 $g'(c)=0$인 $c$가 $a,x$ 사이에 있고, $(x-c)^n\ne0$이므로 $K=\frac{f^{(n+1)}(c)}{(n+1)!}$.`,
      },
      {
        title: '$e$는 무리수',
        statement: M`$e$는 무리수이다.`,
        proof: M`
$e=\frac pq$ ($p,q$ 자연수)라 하자. $e^x$의 테일러 정리를 $x=1$, $n=q$로 쓰면
$e=\sum_{k=0}^q\frac1{k!}+\frac{e^c}{(q+1)!}$, $0<c<1$.
$2<e<3$이라 $e$는 정수가 아니므로 $q\ge2$.
양변에 $q!$를 곱하면 $q!e-\sum_{k=0}^q\frac{q!}{k!}=\frac{e^c}{q+1}$. 좌변은 정수인데, 우변은 $0<\frac{e^c}{q+1}<\frac3{q+1}\le1$ — 정수일 수 없다.`,
      },
    ],
    examples: [
      {
        title: '$e$의 근사와 오차',
        problem: M`$\displaystyle\sum_{k=0}^n\frac1{k!}$으로 $e$를 근사할 때 오차가 $10^{-6}$ 미만이 되려면 $n$을 얼마로 잡아야 하는가?`,
        solution: M`
오차 $=\frac{e^c}{(n+1)!}<\frac3{(n+1)!}$ ($0<c<1$).
$9!=362880$, $10!=3628800$. $\frac3{10!}<10^{-6}$이므로 $n=9$면 충분 ($n=8$이면 $\frac3{9!}\approx8.3\times10^{-6}$).`,
      },
      {
        title: '$\\sin$의 근사',
        problem: M`$\sin0.1$을 $x-\frac{x^3}6$으로 근사하고 오차의 한계를 구하여라.`,
        solution: M`
$0.1-\frac{0.001}6=0.0998333\ldots$
$\sin$의 4차 계수는 $0$이므로 $P_3=P_4$이고 나머지는 $R_4=\frac{\sin^{(5)}(c)}{5!}x^5$, $|R_4|\le\frac{0.1^5}{120}\approx8.3\times10^{-8}$.`,
      },
      {
        title: '테일러로 극한 계산',
        problem: M`$\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$을 구하여라.`,
        solution: M`
$\sin x=x-\frac{x^3}6+R(x)$, $|R(x)|\le\frac{|x|^5}{120}$. 따라서 $\frac{x-\sin x}{x^3}=\frac16-\frac{R(x)}{x^3}\to\frac16$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\cos x$의 2차 테일러 다항식으로 $\cos0.2$를 근사하고 오차 한계를 구하여라.`,
        answer: M`$0.98$, 오차 $\le\frac{0.2^4}{24}\approx6.7\times10^{-5}$`,
        solution: M`$1-\frac{0.04}2=0.98$. $\cos$의 3차 계수는 $0$이므로 $P_2=P_3$, 나머지 $|R_3|\le\frac{0.2^4}{4!}=\frac{0.0016}{24}\approx6.7\times10^{-5}$. (실제 $\cos0.2=0.980067\ldots$)`,
      },
      {
        difficulty: 2,
        problem: M`거듭제곱급수 $\displaystyle\sum_{k=1}^\infty\frac{x^k}k$의 수렴반경과, 끝점 $x=\pm1$에서의 수렴 여부를 구하여라.`,
        answer: M`$R=1$; $x=1$ 발산, $x=-1$ 수렴`,
        solution: M`
$\frac{1/(k+1)}{1/k}\to1$이므로 $R=1$.
$x=1$: 조화급수, 발산. $x=-1$: $\sum\frac{(-1)^k}k$ — 교대급수(절댓값이 감소하며 $0$으로)이므로 수렴 (값은 $-\ln2$).`,
      },
      {
        difficulty: 2,
        problem: M`$x\ge0$이면 $e^x\ge1+x+\frac{x^2}2$임을 테일러 정리로 보여라.`,
        solution: M`$e^x=1+x+\frac{x^2}2+\frac{e^c}{6}x^3$ ($0\le c\le x$). 나머지가 $\ge0$이므로 성립. (모든 $n$에 대해 $e^x\ge\sum_{k\le n}\frac{x^k}{k!}$도 같은 방법.)`,
      },
      {
        difficulty: 3,
        problem: M`$\ln2=1-\frac12+\frac13-\frac14+\cdots$임을 $\ln(1+x)$의 테일러 나머지를 $x=1$에서 추정해 증명하여라.`,
        hint: M`$f^{(n+1)}(x)=\frac{(-1)^nn!}{(1+x)^{n+1}}$.`,
        solution: M`
$f(x)=\ln(1+x)$의 $f^{(k)}(0)=(-1)^{k+1}(k-1)!$이므로 테일러 다항식은 $\sum_{k=1}^n\frac{(-1)^{k+1}x^k}k$.
$x=1$에서 나머지 $|R_n|=\frac{n!}{(1+c)^{n+1}(n+1)!}\le\frac1{n+1}$ ($0<c<1$) $\to0$.
따라서 $\sum_{k=1}^\infty\frac{(-1)^{k+1}}k=\ln2$.`,
      },
    ],
  },
  ],
});
})();
