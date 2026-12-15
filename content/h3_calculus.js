(function () {
const M = String.raw;
MATH.addCourse({
  id: 'h3',
  level: '고교',
  title: '미적분 (극한·미분·적분)',
  desc: '수열과 함수의 극한, 미분과 그 활용, 적분과 미적분의 기본정리. 대학 해석학의 직관적 출발점.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'h-series',
    title: '수열의 극한과 급수',
    summary: '$\\infty/\\infty$ 꼴, 등비수열의 수렴 조건, 급수의 수렴과 발산, 등비급수.',
    concept: M`
**수열의 극한.** $n$이 한없이 커질 때 $a_n$이 일정한 값 $\alpha$에 한없이 가까워지면 $\lim a_n=\alpha$ (수렴). 그렇지 않으면 발산($\infty$, $-\infty$, 진동).
수렴하는 수열끼리의 합·차·곱·몫(분모 극한 $\ne0$)의 극한은 극한의 합·차·곱·몫.

**자주 쓰는 계산.**

- $\frac\infty\infty$ 꼴: 분모의 최고차항으로 분자·분모를 나눈다.
- $\infty-\infty$ 꼴(무리식): 유리화한다.
- 샌드위치: $a_n\le c_n\le b_n$이고 $\lim a_n=\lim b_n=\alpha$이면 $\lim c_n=\alpha$.

**등비수열 $\{r^n\}$.** $|r|<1$이면 $0$, $r=1$이면 $1$, $r>1$이면 $\infty$, $r\le-1$이면 진동. 즉 수렴 $\iff -1<r\le1$.

**급수.** $\sum_{n=1}^\infty a_n=\lim_{n\to\infty}S_n$ (부분합의 극한).

- $\sum a_n$이 수렴하면 $\lim a_n=0$. **역은 거짓**: $\sum\frac1n$은 발산한다.
- 등비급수 $\sum_{n=1}^\infty ar^{n-1}$: $|r|<1$이면 $\dfrac a{1-r}$로 수렴, $|r|\ge1$이면 ($a\ne0$일 때) 발산.
`,
    proofs: [
      {
        title: '급수가 수렴하면 일반항은 $0$으로',
        statement: M`$\sum a_n$이 수렴하면 $\lim_{n\to\infty}a_n=0$.`,
        proof: M`
$S_n=a_1+\cdots+a_n\to S$라 하자. $n\ge2$에서 $a_n=S_n-S_{n-1}$이고 $S_{n-1}\to S$이므로 $a_n\to S-S=0$.`,
      },
      {
        title: '조화급수의 발산',
        statement: M`$\displaystyle\sum_{n=1}^\infty\frac1n$은 발산한다.`,
        proof: M`
항을 묶어서 아래로 누른다.
$$1+\frac12+\left(\frac13+\frac14\right)+\left(\frac15+\cdots+\frac18\right)+\cdots\ \ge\ 1+\frac12+\frac24+\frac48+\cdots=1+\frac12+\frac12+\frac12+\cdots$$
즉 $S_{2^m}\ge1+\frac m2\to\infty$. 부분합이 증가하면서 위로 유계가 아니므로 발산.`,
      },
    ],
    examples: [
      {
        title: '기본 극한 계산',
        problem: M`(1) $\displaystyle\lim_{n\to\infty}\frac{3n^2+1}{n^2-n}$, (2) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)$을 구하여라.`,
        solution: M`
(1) 분자·분모를 $n^2$으로 나누면 $\dfrac{3+1/n^2}{1-1/n}\to3$.

(2) 유리화: $\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac1{\sqrt{1+1/n}+1}\to\dfrac12$.`,
      },
      {
        title: '지수가 있는 극한',
        problem: M`$\displaystyle\lim_{n\to\infty}\frac{3^{n+1}+2^n}{3^n-1}$을 구하여라.`,
        solution: M`분자·분모를 $3^n$으로 나누면 $\dfrac{3+(2/3)^n}{1-(1/3)^n}\to\dfrac{3+0}{1-0}=3$.`,
      },
      {
        title: '등비급수의 수렴 범위',
        problem: M`급수 $\displaystyle\sum_{n=1}^\infty(x-1)^n$이 수렴하는 $x$의 범위와 그 합을 구하여라.`,
        solution: M`
첫째항 $x-1$, 공비 $x-1$. 첫째항이 $0$ ($x=1$)이면 합 $0$으로 수렴. 아니면 $|x-1|<1$, 즉 $0<x<2$에서 수렴.
합은 $\dfrac{x-1}{1-(x-1)}=\dfrac{x-1}{2-x}$ ($x=1$에서도 이 식은 $0$으로 맞다). 범위: $0<x<2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\displaystyle\lim_{n\to\infty}\frac{2n+1}{\sqrt{4n^2+n}}$을 구하여라.`,
        answer: M`$1$`,
        solution: M`분자·분모를 $n$으로 나누면 $\dfrac{2+1/n}{\sqrt{4+1/n}}\to\dfrac22=1$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle f(r)=\lim_{n\to\infty}\frac{r^n}{1+r^n}$ ($r\ne-1$)을 $r$의 범위에 따라 구하여라. $r=-1$이면 어떻게 되는가?`,
        hint: M`$|r|<1$, $r=1$, $|r|>1$로 나누자. $|r|>1$이면 $r^n$으로 나눈다.`,
        answer: M`$|r|<1$: $0$, $r=1$: $\frac12$, $|r|>1$: $1$. $r=-1$이면 분모가 홀수 번째에 $0$이 되어 정의되지 않음`,
        solution: M`
- $|r|<1$: $r^n\to0$이므로 $0$.
- $r=1$: $\frac12$.
- $|r|>1$: $\dfrac1{(1/r)^n+1}\to1$.
- $r=-1$: $n$이 홀수이면 분모 $1+(-1)=0$이 되므로 수열 자체가 정의되지 않는다.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\sum_{n=1}^\infty\frac1{4n^2-1}$의 값을 구하여라.`,
        hint: M`$4n^2-1=(2n-1)(2n+1)$. 부분분수로 쪼개고 부분합 $S_n$부터 구하자.`,
        answer: M`$\dfrac12$`,
        solution: M`
$\dfrac1{(2n-1)(2n+1)}=\dfrac12\left(\dfrac1{2n-1}-\dfrac1{2n+1}\right)$.
$S_n=\dfrac12\left(1-\dfrac1{2n+1}\right)\to\dfrac12$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\lim_{n\to\infty}\frac{1^2+2^2+\cdots+n^2}{n^3}$을 구하여라.`,
        answer: M`$\dfrac13$`,
        solution: M`$\dfrac{n(n+1)(2n+1)}{6n^3}=\dfrac{(1+1/n)(2+1/n)}6\to\dfrac26=\dfrac13$. (이것이 $\int_0^1x^2dx$와 같은 이유는 정적분 단원에서.)`,
      },
      {
        difficulty: 3,
        problem: M`한 변의 길이가 $1$인 정사각형의 각 변의 중점을 이어 새 정사각형을 만들고, 이를 한없이 반복한다. 모든 정사각형의 둘레의 합을 구하여라.`,
        hint: M`새 정사각형의 한 변은 원래의 $\frac{1}{\sqrt2}$배.`,
        answer: M`$4(2+\sqrt2)$`,
        solution: M`
둘레는 $4,\ \frac4{\sqrt2},\ \frac4{2},\dots$로 공비 $\frac1{\sqrt2}$인 등비수열.
합 $=\dfrac4{1-1/\sqrt2}=\dfrac{4\sqrt2}{\sqrt2-1}=4\sqrt2(\sqrt2+1)=8+4\sqrt2=4(2+\sqrt2)$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-limit',
    title: '함수의 극한과 연속',
    summary: '좌·우극한, $\\frac00$ 꼴, 연속의 정의, 사잇값 정리, 삼각·지수·로그함수의 기본 극한.',
    concept: M`
**함수의 극한.** $x\to a$일 때 $f(x)\to L$. 좌극한 $\lim_{x\to a^-}$과 우극한 $\lim_{x\to a^+}$이 모두 존재하고 같을 때만 극한이 존재한다.
$x=a$에서의 함숫값과는 무관하다 ($f(a)$가 정의되지 않아도 된다).

**$\frac00$ 꼴.** 인수분해·유리화로 $0$이 되는 인수를 약분한다.
$\lim_{x\to a}\frac{f(x)}{g(x)}$가 수렴하고 $g(x)\to0$이면 반드시 $f(x)\to0$ — 미정계수 문제의 핵심.

**연속.** $f$가 $x=a$에서 연속 $\iff$ $\lim_{x\to a}f(x)=f(a)$ (정의됨, 극한 존재, 둘이 같음).

**닫힌 구간의 연속함수.**

- 최대·최소 정리: $[a,b]$에서 연속이면 최댓값과 최솟값을 가진다.
- 사잇값 정리: $[a,b]$에서 연속이고 $f(a)\ne f(b)$이면, 그 사이의 모든 값 $k$에 대해 $f(c)=k$인 $c\in(a,b)$가 있다.
  특히 $f(a)f(b)<0$이면 $f(x)=0$의 근이 $(a,b)$에 있다.

(이 두 정리의 증명에는 실수의 완비성이 필요해서 고교에서는 받아들이고 넘어간다. 대학 **실수의 완비성** 단원에서 증명한다.)

**기본 극한.**
$$\lim_{x\to0}\frac{\sin x}x=1,\qquad \lim_{x\to0}(1+x)^{1/x}=e,\qquad \lim_{x\to0}\frac{e^x-1}x=1,\qquad \lim_{x\to0}\frac{\ln(1+x)}x=1.$$
`,
    proofs: [
      {
        title: '$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$',
        statement: M`$\displaystyle\lim_{x\to0}\frac{\sin x}x=1$ ($x$는 라디안).`,
        proof: M`
$0<x<\frac\pi2$이라 하자. 단위원에서 삼각형 $OAP$, 부채꼴 $OAP$, 삼각형 $OAT$ ($T$는 $A(1,0)$에서의 접선과 $OP$의 교점)의 넓이를 비교하면
$$\frac12\sin x<\frac12x<\frac12\tan x.$$
$\frac12\sin x>0$으로 나누고 역수를 취하면 $\cos x<\dfrac{\sin x}x<1$.
$x\to0^+$이면 $\cos x\to1$이므로 샌드위치 정리에 의해 우극한은 $1$.
$\frac{\sin x}x$는 우함수이므로 좌극한도 $1$.`,
      },
      {
        title: '$\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac12$',
        statement: M`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$.`,
        proof: M`
$\dfrac{1-\cos x}{x^2}=\dfrac{1-\cos^2x}{x^2(1+\cos x)}=\left(\dfrac{\sin x}x\right)^2\cdot\dfrac1{1+\cos x}\to1\cdot\dfrac12$.`,
      },
    ],
    examples: [
      {
        title: '$\\frac00$ 꼴',
        problem: M`(1) $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$, (2) $\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}$을 구하여라.`,
        solution: M`
(1) $\dfrac{(x-2)(x+2)}{x-2}=x+2\to4$.

(2) 유리화: $\dfrac{(1+x)-1}{x(\sqrt{1+x}+1)}=\dfrac1{\sqrt{1+x}+1}\to\dfrac12$.`,
      },
      {
        title: '미정계수',
        problem: M`$\displaystyle\lim_{x\to1}\frac{x^2+ax+b}{x-1}=3$일 때 $a,b$를 구하여라.`,
        solution: M`
분모 $\to0$이고 극한이 존재하므로 분자 $\to0$: $1+a+b=0$, $b=-1-a$.
$x^2+ax-1-a=(x-1)(x+1+a)$이므로 극한은 $2+a=3$. $a=1,\ b=-2$.`,
      },
      {
        title: '연속과 사잇값 정리',
        problem: M`방정식 $x^3+x-1=0$이 열린구간 $(0,1)$에서 실근을 가짐을 보여라.`,
        solution: M`
$f(x)=x^3+x-1$은 다항함수이므로 $[0,1]$에서 연속. $f(0)=-1<0$, $f(1)=1>0$.
사잇값 정리에 의해 $f(c)=0$인 $c\in(0,1)$가 존재한다. ($f'=3x^2+1>0$이라 근은 정확히 하나.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $\displaystyle\lim_{x\to0}\frac{\sin3x}{x}$, (2) $\displaystyle\lim_{x\to0}\frac{\tan x}{x}$를 구하여라.`,
        answer: M`(1) $3$, (2) $1$`,
        solution: M`
(1) $3\cdot\dfrac{\sin3x}{3x}\to3$.
(2) $\dfrac{\sin x}x\cdot\dfrac1{\cos x}\to1$.`,
      },
      {
        difficulty: 1,
        problem: M`$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+2x}-x\right)$을 구하여라.`,
        answer: M`$1$`,
        solution: M`$\dfrac{2x}{\sqrt{x^2+2x}+x}=\dfrac2{\sqrt{1+2/x}+1}\to1$.`,
      },
      {
        difficulty: 2,
        problem: M`(1) $\displaystyle\lim_{x\to0}\frac{\ln(1+2x)}{x}$, (2) $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{\sin x}$를 구하여라.`,
        hint: M`기본 극한의 꼴이 되도록 $2x$, $3x$를 만들어 주자.`,
        answer: M`(1) $2$, (2) $3$`,
        solution: M`
(1) $2\cdot\dfrac{\ln(1+2x)}{2x}\to2$.
(2) $\dfrac{e^{3x}-1}{3x}\cdot3\cdot\dfrac{x}{\sin x}\to3$.`,
      },
      {
        difficulty: 3,
        problem: M`$\displaystyle f(x)=\lim_{n\to\infty}\frac{x^{2n+1}+2x}{x^{2n}+1}$로 정의된 함수의 불연속점을 모두 구하여라.`,
        hint: M`$|x|<1$, $|x|>1$, $x=\pm1$로 나눠 $f(x)$를 먼저 구하자.`,
        answer: M`$x=1,\ x=-1$`,
        solution: M`
- $|x|<1$: $x^{2n}\to0$이므로 $f(x)=2x$.
- $|x|>1$: $x^{2n}$으로 나누면 $\dfrac{x+2x/x^{2n}}{1+1/x^{2n}}\to x$.
- $x=1$: $\frac{3}{2}$. $\ x=-1$: $\frac{-3}2$.

$x=1$에서 좌극한 $2$, 우극한 $1$로 다르므로 불연속. $x=-1$에서 좌극한 $-1$, 우극한 $-2$로 불연속. 나머지 점에서는 다항식이라 연속.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-deriv',
    title: '미분계수와 도함수',
    summary: '미분계수의 정의, 미분가능성과 연속성, 다항함수의 미분, 곱의 미분, 접선의 방정식.',
    concept: M`
**미분계수.**
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}.$$
기하적 의미: 곡선 $y=f(x)$ 위의 점 $(a,f(a))$에서의 접선의 기울기. 물리적 의미: 순간변화율(속도).

**미분가능 $\Rightarrow$ 연속.** 역은 거짓: $|x|$는 $x=0$에서 연속이지만 미분가능하지 않다(좌·우 미분계수 $-1,1$).

**도함수와 공식.** $(x^n)'=nx^{n-1}$, $(c)'=0$, $(cf)'=cf'$, $(f\pm g)'=f'\pm g'$,
$$(fg)'=f'g+fg'.$$

**접선의 방정식.** $y-f(a)=f'(a)(x-a)$.
접점을 모를 때는 접점을 $(t,f(t))$로 두고 조건을 $t$에 대한 방정식으로 푼다.

> 정의를 이용한 문제: $\lim_{h\to0}\frac{f(a+ph)-f(a+qh)}{h}=(p-q)f'(a)$. 분모의 $h$를 맞추는 연습을 해 두자.
`,
    proofs: [
      {
        title: '미분가능하면 연속',
        statement: M`$f$가 $x=a$에서 미분가능하면 $x=a$에서 연속이다.`,
        proof: M`
$x\ne a$일 때 $f(x)-f(a)=\dfrac{f(x)-f(a)}{x-a}\cdot(x-a)$.
$x\to a$이면 $\to f'(a)\cdot0=0$. 따라서 $\lim_{x\to a}f(x)=f(a)$.`,
      },
      {
        title: '곱의 미분법',
        statement: M`$f,g$가 미분가능하면 $(fg)'=f'g+fg'$.`,
        proof: M`
분자에 $f(x)g(x+h)$를 빼고 더한다.
$$\frac{f(x+h)g(x+h)-f(x)g(x)}h=\frac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\frac{g(x+h)-g(x)}h.$$
$h\to0$이면 $g$가 연속이므로(미분가능 ⇒ 연속) $g(x+h)\to g(x)$. 극한은 $f'(x)g(x)+f(x)g'(x)$.`,
      },
      {
        title: '$(x^n)\'=nx^{n-1}$',
        statement: M`자연수 $n$에 대하여 $(x^n)'=nx^{n-1}$.`,
        proof: M`
귀납법. $n=1$이면 $(x)'=1$. $(x^k)'=kx^{k-1}$이라 하면 곱의 미분법으로
$(x^{k+1})'=(x\cdot x^k)'=1\cdot x^k+x\cdot kx^{k-1}=(k+1)x^k$.`,
      },
    ],
    examples: [
      {
        title: '정의를 이용한 극한',
        problem: M`$f'(1)=2$일 때 $\displaystyle\lim_{h\to0}\frac{f(1+2h)-f(1)}{h}$의 값을 구하여라.`,
        solution: M`$\dfrac{f(1+2h)-f(1)}{2h}\cdot2\to f'(1)\cdot2=4$.`,
      },
      {
        title: '곡선 위의 점에서의 접선',
        problem: M`곡선 $y=x^3-3x$ 위의 점 $(2,2)$에서의 접선의 방정식을 구하여라.`,
        solution: M`$y'=3x^2-3$, $x=2$에서 $9$. 접선: $y-2=9(x-2)$, 즉 $y=9x-16$.`,
      },
      {
        title: '미분가능하도록 하는 조건',
        problem: M`$f(x)=\begin{cases}x^2&(x\le1)\\ ax+b&(x>1)\end{cases}$가 $x=1$에서 미분가능하도록 $a,b$를 정하여라.`,
        solution: M`
연속: $1=a+b$. 좌·우 미분계수 일치: 좌 $2x|_{x=1}=2$, 우 $a$이므로 $a=2$. 따라서 $b=-1$.
(미분가능 ⇒ 연속이므로 두 조건이 모두 필요하다.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f'(2)=5$일 때 $\displaystyle\lim_{h\to0}\frac{f(2+3h)-f(2-h)}{h}$의 값을 구하여라.`,
        hint: M`분자에 $f(2)$를 빼고 더하자.`,
        answer: M`$20$`,
        solution: M`$\dfrac{f(2+3h)-f(2)}{h}-\dfrac{f(2-h)-f(2)}{h}\to3f'(2)+f'(2)=4\cdot5=20$.`,
      },
      {
        difficulty: 2,
        problem: M`점 $(1,-3)$에서 곡선 $y=x^2$에 그은 접선의 방정식을 모두 구하여라.`,
        hint: M`$(1,-3)$은 곡선 위의 점이 아니다. 접점을 $(t,t^2)$으로 두자.`,
        answer: M`$y=6x-9,\ y=-2x-1$`,
        solution: M`
접점 $(t,t^2)$에서의 접선: $y=2t(x-t)+t^2=2tx-t^2$. $(1,-3)$을 지나므로 $-3=2t-t^2$, $t^2-2t-3=0$, $t=3$ 또는 $-1$.
$t=3$: $y=6x-9$. $t=-1$: $y=-2x-1$.`,
      },
      {
        difficulty: 2,
        problem: M`$f(x)=(x^2+1)(x^3-2x)$일 때 $f'(1)$의 값을 구하여라.`,
        answer: M`$0$`,
        solution: M`$f'(x)=2x(x^3-2x)+(x^2+1)(3x^2-2)$. $f'(1)=2(-1)+2\cdot1=0$.`,
      },
      {
        difficulty: 3,
        problem: M`$x^{10}$을 $(x-1)^2$으로 나눈 나머지를 구하여라.`,
        hint: M`$f(x)=(x-1)^2Q(x)+ax+b$를 미분하면 $f'(1)=a$. 나머지정리의 "미분 버전".`,
        answer: M`$10x-9$`,
        solution: M`
$x^{10}=(x-1)^2Q(x)+ax+b$. $x=1$: $1=a+b$.
양변을 미분: $10x^9=2(x-1)Q(x)+(x-1)^2Q'(x)+a$. $x=1$: $10=a$. 따라서 $b=-9$, 나머지 $10x-9$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-mvt',
    title: '평균값 정리와 미분의 활용',
    summary: '롤의 정리, 평균값 정리, 증가·감소와 극값, 최대·최소, 실근의 개수, 부등식 증명.',
    concept: M`
**롤의 정리.** $f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능, $f(a)=f(b)$이면 $f'(c)=0$인 $c\in(a,b)$가 존재.

**평균값 정리.** $f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능하면
$$\frac{f(b)-f(a)}{b-a}=f'(c)$$
인 $c\in(a,b)$가 존재. (평균변화율 = 어떤 순간의 순간변화율)

**증가·감소.** 구간에서 $f'>0$이면 증가, $f'<0$이면 감소 (평균값 정리로 증명). 역은 약간 다르다: $x^3$은 증가하지만 $f'(0)=0$.

**극값.** $f'(a)=0$이고 $f'$의 부호가 $+\to-$이면 극대, $-\to+$이면 극소. 증감표를 그리자.

**최대·최소.** 닫힌 구간에서는 "극값 후보 + 양 끝점"을 비교한다.

**방정식·부등식에의 활용.**

- $f(x)=k$의 실근 개수 = $y=f(x)$와 $y=k$의 교점 개수.
- $f(x)\ge g(x)$ 증명 = $h=f-g$의 최솟값 $\ge0$ 보이기.
`,
    proofs: [
      {
        title: '롤의 정리',
        statement: M`$f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능하고 $f(a)=f(b)$이면 $f'(c)=0$인 $c\in(a,b)$가 있다.`,
        proof: M`
$f$가 상수함수이면 모든 점에서 $f'=0$.
아니면 최대·최소 정리에 의해 최댓값 또는 최솟값 중 적어도 하나가 $f(a)$와 다르고, 그 값을 내부의 점 $c$에서 갖는다. 최댓값이라고 하자.
$h>0$이면 $\frac{f(c+h)-f(c)}h\le0$, $h<0$이면 $\ge0$. $h\to0$으로 보내면 $f'(c)\le0$이고 $f'(c)\ge0$, 즉 $f'(c)=0$. (최솟값도 같다.)`,
      },
      {
        title: '평균값 정리',
        statement: M`$f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능하면 $f'(c)=\dfrac{f(b)-f(a)}{b-a}$인 $c\in(a,b)$가 있다.`,
        proof: M`
$f$에서 양 끝점을 잇는 할선을 빼서 롤의 정리 조건을 만든다:
$$g(x)=f(x)-\left[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\right].$$
$g(a)=g(b)=0$이고 $g$는 조건을 만족하므로 $g'(c)=0$인 $c$가 있다. $g'(c)=f'(c)-\frac{f(b)-f(a)}{b-a}$.`,
      },
      {
        title: '도함수가 양수이면 증가',
        statement: M`구간 $I$의 모든 점에서 $f'(x)>0$이면 $f$는 $I$에서 증가한다.`,
        proof: M`
$x_1<x_2$인 $I$의 두 점을 잡자. 평균값 정리에 의해 $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$인 $c\in(x_1,x_2)$가 있다. $f'(c)>0,\ x_2-x_1>0$이므로 $f(x_2)>f(x_1)$.`,
      },
    ],
    examples: [
      {
        title: '극값 구하기',
        problem: M`$f(x)=x^3-3x^2-9x+5$의 극댓값과 극솟값을 구하여라.`,
        solution: M`
$f'(x)=3x^2-6x-9=3(x-3)(x+1)$. 부호: $x<-1$에서 $+$, $-1<x<3$에서 $-$, $x>3$에서 $+$.
극댓값 $f(-1)=-1-3+9+5=10$, 극솟값 $f(3)=27-27-27+5=-22$.`,
      },
      {
        title: '실근의 개수',
        problem: M`방정식 $x^3-3x-k=0$이 서로 다른 세 실근을 갖도록 하는 $k$의 범위를 구하여라.`,
        solution: M`
$g(x)=x^3-3x$와 직선 $y=k$의 교점이 3개이면 된다. $g'=3(x-1)(x+1)$, 극대 $g(-1)=2$, 극소 $g(1)=-2$.
따라서 $-2<k<2$.`,
      },
      {
        title: '부등식 증명',
        problem: M`$x\ge0$일 때 $x^3+16\ge12x$임을 증명하여라.`,
        solution: M`
$h(x)=x^3-12x+16$. $h'(x)=3x^2-12=3(x-2)(x+2)$. $x\ge0$에서 $x=2$일 때 극소이자 최소.
$h(2)=8-24+16=0$이므로 $h(x)\ge0$. (등호는 $x=2$.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f(x)=x^3+ax^2+3x$가 실수 전체에서 증가하도록 하는 $a$의 범위를 구하여라.`,
        hint: M`$f'(x)\ge0$이 모든 $x$에서 성립하면 된다.`,
        answer: M`$-3\le a\le3$`,
        solution: M`$f'=3x^2+2ax+3\ge0$ ⟺ $D/4=a^2-9\le0$ ⟺ $-3\le a\le3$. (등호인 경우도 $f'=0$이 한 점뿐이라 증가.)`,
      },
      {
        difficulty: 1,
        problem: M`$f(x)=x^3$에 대하여 구간 $[0,3]$에서 평균값 정리를 만족하는 $c$를 구하여라.`,
        answer: M`$c=\sqrt3$`,
        solution: M`평균변화율 $\frac{27-0}{3}=9=f'(c)=3c^2$, $c=\sqrt3\in(0,3)$.`,
      },
      {
        difficulty: 2,
        problem: M`한 변이 $12$인 정사각형 철판의 네 귀퉁이에서 한 변이 $x$인 정사각형을 잘라내고 접어 뚜껑 없는 상자를 만든다. 부피의 최댓값을 구하여라.`,
        answer: M`$128$ ($x=2$)`,
        solution: M`
$V=x(12-2x)^2$, $0<x<6$. $V'=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$.
$0<x<6$에서 $V'=0$은 $x=2$뿐이고 부호가 $+\to-$이므로 최대. $V(2)=2\cdot64=128$.`,
      },
      {
        difficulty: 3,
        problem: M`방정식 $2x^3-3x^2-12x+k=0$이 서로 다른 두 양의 실근과 하나의 음의 실근을 갖도록 하는 $k$의 범위를 구하여라.`,
        hint: M`$g(x)=2x^3-3x^2-12x$와 $y=-k$의 교점. $g(0)=0$을 기준으로 양·음을 판단.`,
        answer: M`$0<k<20$`,
        solution: M`
$g'(x)=6(x-2)(x+1)$. 극대 $g(-1)=7$, 극소 $g(2)=-20$, $g(0)=0$이고 $g$는 $(-1,2)$에서 감소.
$y=c\ (=-k)$에 대해: $-20<c<0$이면 세 교점은 $(-\infty,-1)$, $(0,2)$, $(2,\infty)$에 하나씩 → 음근 1, 양근 2.
$0<c<7$이면 $(-1,0)$에 근이 생겨 음근이 2개. 따라서 $-20<-k<0$, 즉 $0<k<20$.`,
      },
      {
        difficulty: 3,
        problem: M`모든 실수 $a,b$에 대하여 $|\sin a-\sin b|\le|a-b|$임을 증명하여라.`,
        hint: M`평균값 정리와 $|\cos c|\le1$.`,
        solution: M`
$a=b$이면 자명. $a\ne b$이면 평균값 정리에 의해 $\sin a-\sin b=\cos c\,(a-b)$인 $c$가 $a,b$ 사이에 있다.
$|\cos c|\le1$이므로 $|\sin a-\sin b|\le|a-b|$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-diff2',
    title: '여러 가지 미분법',
    summary: '지수·로그·삼각함수의 도함수, 몫·합성함수·역함수·음함수·매개변수 미분, 이계도함수와 변곡점.',
    concept: M`
**기본 도함수.**
$$(e^x)'=e^x,\quad (a^x)'=a^x\ln a,\quad (\ln|x|)'=\frac1x,\quad (\sin x)'=\cos x,\quad (\cos x)'=-\sin x,\quad (\tan x)'=\sec^2x.$$

**몫의 미분.** $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$.

**합성함수 (연쇄법칙).** $\{f(g(x))\}'=f'(g(x))\,g'(x)$. 라이프니츠 표기로 $\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}$.

**역함수.** $g=f^{-1}$이면 $g'(b)=\dfrac1{f'(a)}$ ($b=f(a)$, $f'(a)\ne0$).

**음함수.** $F(x,y)=0$의 양변을 $x$로 미분하고, $y$는 $x$의 함수로 보아 연쇄법칙을 쓴다.

**매개변수.** $x=f(t),\ y=g(t)$이면 $\dfrac{dy}{dx}=\dfrac{g'(t)}{f'(t)}$.

**로그미분.** $y=x^x$ 같은 꼴은 양변에 $\ln$을 취한 뒤 미분한다.

**이계도함수.** $f''>0$이면 아래로 볼록, $f''<0$이면 위로 볼록. $f''$의 부호가 바뀌는 점이 변곡점.
`,
    proofs: [
      {
        title: '$(\\sin x)\'=\\cos x$',
        statement: M`$(\sin x)'=\cos x$.`,
        proof: M`
덧셈정리로
$$\frac{\sin(x+h)-\sin x}h=\sin x\cdot\frac{\cos h-1}h+\cos x\cdot\frac{\sin h}h.$$
$\frac{\cos h-1}h=-h\cdot\frac{1-\cos h}{h^2}\to0\cdot\frac12=0$이고 $\frac{\sin h}h\to1$이므로 극한은 $\cos x$.`,
      },
      {
        title: '$(e^x)\'=e^x$와 $(\\ln x)\'=\\frac1x$',
        statement: M`$(e^x)'=e^x$이고, $x>0$에서 $(\ln x)'=\dfrac1x$.`,
        proof: M`
$\dfrac{e^{x+h}-e^x}h=e^x\cdot\dfrac{e^h-1}h\to e^x$ (기본 극한).
$y=\ln x$이면 $x=e^y$. 양변을 $x$로 미분(음함수 미분): $1=e^y\,y'$, $y'=\frac1{e^y}=\frac1x$.`,
      },
      {
        title: '연쇄법칙',
        statement: M`$g$가 $x$에서, $f$가 $g(x)$에서 미분가능하면 $(f\circ g)'(x)=f'(g(x))g'(x)$.`,
        proof: M`
$u=g(x)$, $k=g(x+h)-g(x)$로 두고 보조함수
$\varphi(k)=\dfrac{f(u+k)-f(u)}k$ ($k\ne0$), $\varphi(0)=f'(u)$를 정의하면 $\varphi$는 $k=0$에서 연속이고 모든 $k$에서 $f(u+k)-f(u)=\varphi(k)\,k$.
따라서 $\dfrac{f(g(x+h))-f(g(x))}h=\varphi(k)\cdot\dfrac{g(x+h)-g(x)}h$. $h\to0$이면 $k\to0$이므로 $\to f'(u)g'(x)$.
(보조함수를 쓰는 이유: 단순히 $\frac{\Delta f}{\Delta g}\cdot\frac{\Delta g}{h}$로 쓰면 $\Delta g=0$인 경우에 나눗셈이 불가능하다.)`,
      },
    ],
    examples: [
      {
        title: '곱과 합성',
        problem: M`$y=e^{x^2}\sin x$를 미분하여라.`,
        solution: M`$y'=(e^{x^2})'\sin x+e^{x^2}\cos x=2xe^{x^2}\sin x+e^{x^2}\cos x=e^{x^2}(2x\sin x+\cos x)$.`,
      },
      {
        title: '음함수 미분과 접선',
        problem: M`원 $x^2+y^2=25$ 위의 점 $(3,4)$에서의 접선의 방정식을 구하여라.`,
        solution: M`
$2x+2yy'=0$, $y'=-\frac xy=-\frac34$. 접선: $y-4=-\frac34(x-3)$, 즉 $3x+4y=25$.
(원의 접선 공식 $x_1x+y_1y=r^2$과 일치.)`,
      },
      {
        title: '로그미분',
        problem: M`$y=x^x\ (x>0)$를 미분하여라.`,
        solution: M`$\ln y=x\ln x$. 양변 미분: $\dfrac{y'}y=\ln x+1$. 따라서 $y'=x^x(\ln x+1)$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $y=\ln(x^2+1)$, (2) $y=\tan x=\dfrac{\sin x}{\cos x}$를 미분하여라.`,
        answer: M`(1) $\dfrac{2x}{x^2+1}$, (2) $\dfrac1{\cos^2x}$`,
        solution: M`
(1) 연쇄법칙: $\dfrac1{x^2+1}\cdot2x$.
(2) 몫의 미분: $\dfrac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\dfrac1{\cos^2x}=\sec^2x$.`,
      },
      {
        difficulty: 1,
        problem: M`곡선 $x=t^2,\ y=t^3-3t$ 위에서 $t=2$인 점의 접선의 기울기를 구하여라.`,
        answer: M`$\dfrac94$`,
        solution: M`$\dfrac{dy}{dx}=\dfrac{3t^2-3}{2t}$. $t=2$이면 $\dfrac{9}{4}$.`,
      },
      {
        difficulty: 2,
        problem: M`$f(x)=xe^{-x}$의 극값과 변곡점을 구하여라.`,
        answer: M`극댓값 $\frac1e$ ($x=1$), 변곡점 $\left(2,\frac2{e^2}\right)$`,
        solution: M`
$f'(x)=(1-x)e^{-x}$: $x=1$에서 $+\to-$이므로 극댓값 $f(1)=\frac1e$.
$f''(x)=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}$: $x=2$에서 부호가 바뀌므로 변곡점 $\left(2,\frac2{e^2}\right)$.`,
      },
      {
        difficulty: 2,
        problem: M`원점에서 곡선 $y=\ln x$에 그은 접선의 방정식을 구하여라.`,
        answer: M`$y=\dfrac xe$`,
        solution: M`
접점 $(t,\ln t)$에서의 접선: $y=\frac1t(x-t)+\ln t$. 원점을 지나므로 $0=-1+\ln t$, $t=e$.
접선: $y=\frac1e(x-e)+1=\frac xe$.`,
      },
      {
        difficulty: 3,
        problem: M`$f(x)=x^3+x+1$의 역함수를 $g$라 할 때 $g'(3)$의 값을 구하여라.`,
        hint: M`$g(3)=a$이면 $f(a)=3$. $g'(3)=\frac{1}{f'(a)}$.`,
        answer: M`$\dfrac14$`,
        solution: M`
$f(a)=3$을 풀면 $a^3+a-2=0$, $(a-1)(a^2+a+2)=0$, $a=1$. $f'(1)=3+1=4$.
$f(g(x))=x$를 미분하면 $f'(g(x))g'(x)=1$이므로 $g'(3)=\frac1{f'(1)}=\frac14$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-integral',
    title: '정적분과 미적분의 기본정리',
    summary: '부정적분, 구분구적법(리만 합), 미적분의 기본정리, 정적분으로 정의된 함수, 넓이.',
    concept: M`
**부정적분.** $F'=f$일 때 $\int f(x)\,dx=F(x)+C$. 기본: $\int x^n dx=\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$), $\int\frac1x dx=\ln|x|+C$, $\int e^xdx=e^x+C$, $\int\sin x\,dx=-\cos x+C$, $\int\cos x\,dx=\sin x+C$.

**정적분(구분구적법).** $[a,b]$를 $n$등분하고 $\Delta x=\frac{b-a}n$, $x_k=a+k\Delta x$라 하면
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{k=1}^nf(x_k)\Delta x.$$
$f\ge0$이면 그래프 아래 넓이. 이 정의가 먼저이고, 계산법(기본정리)은 그다음이다.

**미적분의 기본정리.** $f$가 연속이면

1. $\dfrac{d}{dx}\displaystyle\int_a^xf(t)\,dt=f(x)$
2. $F'=f$이면 $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$

즉 "넓이의 변화율 = 높이"이고, 그래서 미분과 적분이 역연산이다.

**성질.** $\int_a^b=-\int_b^a$, $\int_a^b+\int_b^c=\int_a^c$. 우함수면 $\int_{-a}^a f=2\int_0^af$, 기함수면 $0$.

**넓이.** 두 곡선 사이의 넓이 $=\int_a^b|f(x)-g(x)|\,dx$.

**정적분으로 정의된 함수.** $\int_a^xf(t)dt=g(x)$이면 양변을 미분해 $f(x)=g'(x)$, $x=a$를 대입해 $0=g(a)$.
`,
    proofs: [
      {
        title: '미적분의 기본정리 1',
        statement: M`$f$가 연속이면 $G(x)=\displaystyle\int_a^xf(t)\,dt$는 미분가능하고 $G'(x)=f(x)$.`,
        proof: M`
$h>0$이라 하자. $G(x+h)-G(x)=\int_x^{x+h}f(t)\,dt$.
$[x,x+h]$에서 $f$의 최솟값을 $m_h$, 최댓값을 $M_h$라 하면(최대·최소 정리) $m_hh\le\int_x^{x+h}f\le M_hh$, 즉
$$m_h\le\frac{G(x+h)-G(x)}h\le M_h.$$
$f$가 연속이므로 $h\to0^+$이면 $m_h,M_h\to f(x)$. 샌드위치 정리로 우극한이 $f(x)$. $h<0$도 같다.`,
      },
      {
        title: '미적분의 기본정리 2',
        statement: M`$f$가 연속이고 $F'=f$이면 $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`,
        proof: M`
$G(x)=\int_a^xf(t)dt$라 하면 정리 1에 의해 $G'=f=F'$. 따라서 $(G-F)'=0$이고, 평균값 정리에 의해 $G-F$는 상수 $C$.
$G(a)=0$이므로 $C=-F(a)$. $\int_a^bf=G(b)=F(b)+C=F(b)-F(a)$.`,
      },
    ],
    examples: [
      {
        title: '기본 계산',
        problem: M`$\displaystyle\int_0^2(3x^2-2x+1)\,dx$를 구하여라.`,
        solution: M`$\left[x^3-x^2+x\right]_0^2=8-4+2=6$.`,
      },
      {
        title: '구분구적법 ↔ 정적분',
        problem: M`$\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\frac1n\left(\frac kn\right)^2$을 정적분으로 나타내고 값을 구하여라.`,
        solution: M`
$\Delta x=\frac1n$, $x_k=\frac kn$ ($[0,1]$의 $n$등분)이므로 $\displaystyle\int_0^1x^2\,dx=\frac13$.
(수열의 극한 단원의 $\frac{1^2+\cdots+n^2}{n^3}\to\frac13$과 같은 계산이다.)`,
      },
      {
        title: '정적분으로 정의된 함수',
        problem: M`$\displaystyle\int_1^xf(t)\,dt=x^3+ax^2-2$를 만족하는 다항함수 $f(x)$와 상수 $a$를 구하여라.`,
        solution: M`
$x=1$을 대입하면 좌변이 $0$이므로 $0=1+a-2$, $a=1$.
양변을 미분하면 $f(x)=3x^2+2ax=3x^2+2x$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\displaystyle\int_{-1}^2|x|\,dx$를 구하여라.`,
        answer: M`$\dfrac52$`,
        solution: M`$\int_{-1}^0(-x)dx+\int_0^2x\,dx=\frac12+2=\frac52$.`,
      },
      {
        difficulty: 1,
        problem: M`곡선 $y=x^2$과 직선 $y=x+2$로 둘러싸인 부분의 넓이를 구하여라.`,
        answer: M`$\dfrac92$`,
        solution: M`
교점: $x^2=x+2$, $x=-1,2$. 구간에서 $x+2\ge x^2$.
$\int_{-1}^2(x+2-x^2)dx=\left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^2=\frac{10}3-\left(-\frac76\right)=\frac92$.`,
      },
      {
        difficulty: 2,
        problem: M`$f(x)=\displaystyle\int_0^x(t^2-4t+3)\,dt$의 극댓값과 극솟값을 구하여라.`,
        answer: M`극댓값 $\frac43$ ($x=1$), 극솟값 $0$ ($x=3$)`,
        solution: M`
$f'(x)=x^2-4x+3=(x-1)(x-3)$. $x=1$에서 극대, $x=3$에서 극소.
$f(x)=\frac{x^3}3-2x^2+3x$이므로 $f(1)=\frac43$, $f(3)=9-18+9=0$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\frac1{n+k}$을 구하여라.`,
        hint: M`$\frac1{n+k}=\frac1n\cdot\frac1{1+k/n}$.`,
        answer: M`$\ln2$`,
        solution: M`$\displaystyle\sum_{k=1}^n\frac1n\cdot\frac1{1+k/n}\to\int_0^1\frac1{1+x}\,dx=\ln2$.`,
      },
      {
        difficulty: 3,
        problem: M`연속함수 $f$가 모든 실수 $x$에 대하여 $f(x)=x+2\displaystyle\int_0^1f(t)\,dt$를 만족할 때 $f(x)$를 구하여라.`,
        hint: M`$\int_0^1f(t)dt$는 상수다. $c$로 두자.`,
        answer: M`$f(x)=x-1$`,
        solution: M`
$c=\int_0^1f(t)dt$로 두면 $f(x)=x+2c$. 다시 적분하면 $c=\int_0^1(t+2c)dt=\frac12+2c$, $c=-\frac12$.
따라서 $f(x)=x-1$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-intech',
    title: '치환적분과 부분적분, 부피',
    summary: '치환적분, 부분적분, 삼각함수의 적분, 입체의 부피와 회전체.',
    concept: M`
**치환적분.** $x=g(t)$로 두면 $dx=g'(t)\,dt$:
$$\int f(g(t))g'(t)\,dt=\int f(x)\,dx.$$
정적분에서는 **적분 구간도 함께 바꾼다**. 특히 $\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|+C$.

**부분적분.** 곱의 미분법을 거꾸로:
$$\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx.$$
미분할 쪽 $f$는 "로그 → 다항 → 삼각·지수" 순으로 고르면 대체로 편하다.

**삼각함수 적분.** 반각 공식 $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$로 차수를 낮춘다.

**부피.** $x$에서의 단면적이 $S(x)$이면 $V=\int_a^bS(x)\,dx$.
$y=f(x)$를 $x$축 둘레로 회전한 회전체: $V=\pi\int_a^b\{f(x)\}^2dx$.
`,
    proofs: [
      {
        title: '부분적분법',
        statement: M`$f,g$가 미분가능하고 $f',g'$이 연속이면 $\int_a^bfg'\,dx=[fg]_a^b-\int_a^bf'g\,dx$.`,
        proof: M`
$(fg)'=f'g+fg'$의 양변을 $a$부터 $b$까지 적분하면 기본정리에 의해 $[fg]_a^b=\int_a^bf'g+\int_a^bfg'$. 이항하면 된다.`,
      },
      {
        title: '치환적분법',
        statement: M`$f$가 연속, $g'$이 연속이면 $\displaystyle\int_\alpha^\beta f(g(t))g'(t)\,dt=\int_{g(\alpha)}^{g(\beta)}f(x)\,dx$.`,
        proof: M`
$F'=f$인 $F$를 잡으면 연쇄법칙에 의해 $\{F(g(t))\}'=f(g(t))g'(t)$.
기본정리에 의해 좌변 $=F(g(\beta))-F(g(\alpha))$이고, 이는 우변과 같다.`,
      },
    ],
    examples: [
      {
        title: '부분적분',
        problem: M`(1) $\displaystyle\int xe^x\,dx$, (2) $\displaystyle\int_1^e\ln x\,dx$를 구하여라.`,
        solution: M`
(1) $f=x$, $g'=e^x$: $xe^x-\int e^xdx=xe^x-e^x+C$.

(2) $f=\ln x$, $g'=1$: $[x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)=1$.`,
      },
      {
        title: '치환적분',
        problem: M`$\displaystyle\int_0^1x\sqrt{1-x^2}\,dx$를 구하여라.`,
        solution: M`
$u=1-x^2$, $du=-2x\,dx$. $x:0\to1$이면 $u:1\to0$.
$\int_1^0\sqrt u\left(-\frac12\right)du=\frac12\int_0^1u^{1/2}du=\frac12\cdot\frac23=\frac13$.`,
      },
      {
        title: '회전체의 부피',
        problem: M`곡선 $y=\sqrt x$ ($0\le x\le4$)와 $x$축 사이의 부분을 $x$축 둘레로 회전시킨 입체의 부피를 구하여라.`,
        solution: M`$V=\pi\int_0^4(\sqrt x)^2dx=\pi\left[\frac{x^2}2\right]_0^4=8\pi$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\displaystyle\int_0^\pi x\sin x\,dx$를 구하여라.`,
        answer: M`$\pi$`,
        solution: M`$f=x$, $g'=\sin x$: $[-x\cos x]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi$.`,
      },
      {
        difficulty: 1,
        problem: M`(1) $\displaystyle\int_0^1\frac{2x}{x^2+1}\,dx$, (2) $\displaystyle\int_0^{\pi/2}\sin^3x\cos x\,dx$를 구하여라.`,
        answer: M`(1) $\ln2$, (2) $\dfrac14$`,
        solution: M`
(1) $\frac{f'}{f}$ 꼴: $[\ln(x^2+1)]_0^1=\ln2$.
(2) $u=\sin x$: $\int_0^1u^3du=\frac14$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int_0^{\pi/2}\sin^2x\,dx$를 구하여라.`,
        answer: M`$\dfrac\pi4$`,
        solution: M`$\int_0^{\pi/2}\frac{1-\cos2x}2dx=\left[\frac x2-\frac{\sin2x}4\right]_0^{\pi/2}=\frac\pi4$.`,
      },
      {
        difficulty: 3,
        problem: M`$\displaystyle\int_0^\pi e^x\sin x\,dx$를 구하여라.`,
        hint: M`부분적분을 두 번 하면 원래 적분이 다시 나온다. $I$로 두고 방정식을 풀자.`,
        answer: M`$\dfrac{e^\pi+1}2$`,
        solution: M`
$I=\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-\left(e^x\cos x+\int e^x\sin x\,dx\right)$.
$2I=e^x(\sin x-\cos x)$, $I=\frac{e^x(\sin x-\cos x)}2+C$.
$\left[\frac{e^x(\sin x-\cos x)}2\right]_0^\pi=\frac{e^\pi(0+1)}2-\frac{1\cdot(0-1)}2=\frac{e^\pi+1}2$.`,
      },
      {
        difficulty: 3,
        problem: M`반지름이 $r$인 구의 부피가 $\frac43\pi r^3$임을 회전체의 부피로 증명하여라.`,
        answer: M`$\frac43\pi r^3$`,
        solution: M`
반원 $y=\sqrt{r^2-x^2}$ ($-r\le x\le r$)를 $x$축 둘레로 회전시킨다.
$V=\pi\int_{-r}^r(r^2-x^2)dx=2\pi\left[r^2x-\frac{x^3}3\right]_0^r=2\pi\cdot\frac{2r^3}3=\frac43\pi r^3$.`,
      },
    ],
  },
  ],
});
})();
