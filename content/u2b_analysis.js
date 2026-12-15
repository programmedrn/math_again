(function () {
const M = String.raw;
MATH.addTopics('u2', [
  // ==================================================================
  // 1. 미분, 평균값 정리와 로피탈 법칙
  // ==================================================================
  {
    id: 'u-diff',
    title: '미분, 평균값 정리와 로피탈 법칙',
    summary: '미분가능성과 선형근사, 연쇄·역함수 정리, 롤·평균값·코시 정리, 다르부 정리, 로피탈 법칙의 엄밀한 증명.',
    easy: M`고교 미적분에서 미분은 "접선의 기울기"로 배웠다. 해석학에서는 미분을 **"함수를 한 점 근처에서 일차함수로 가장 잘 근사할 수 있는가"**로 본다.

- **평균값 정리(MVT):** 서울에서 부산까지 평균 시속 $80\text{ km}$로 갔으면, 도중에 속도계가 정확히 $80$을 가리킨 순간이 반드시 있다. 미분 정보($f'$)에서 함수의 전체 변화($f(b)-f(a)$)를 뽑아내는 유일한 다리다.
- **다르부 정리:** 도함수 $f'$는 불연속일 수도 있지만, 연속함수처럼 **중간값을 건너뛰지는 못한다**. 그래서 계단함수는 어떤 함수의 도함수도 될 수 없다.
- **로피탈 법칙:** 코시 평균값 정리의 따름정리다. $0/0$이나 $\infty/\infty$ 꼴에서 $f'/g'$의 극한이 존재할 때만 쓸 수 있으며, 극한이 없다고 해서 원래 극한도 없는 건 아니다.`,
    concept: M`
**미분가능성과 선형근사.** 열린구간 $I$ 위 함수 $f:I\to\mathbb R$가 $c\in I$에서 **미분가능**하다는 것은 극한
$$f'(c)=\lim_{x\to c}\frac{f(x)-f(c)}{x-c}$$
이 유한하게 존재하는 것이다. 이는 다음 **카라테오도리(Carathéodory) 특성화**와 동치다: $c$에서 연속인 함수 $\varphi:I\to\mathbb R$가 존재하여 모든 $x\in I$에서
$$f(x)-f(c)=\varphi(x)(x-c)$$
를 만족한다(이때 $\varphi(c)=f'(c)$). 즉 $f(x)=f(c)+f'(c)(x-c)+o(|x-c|)$로 선형근사된다. 이 관점은 연쇄법칙 증명에서 $0$으로 나누는 함정을 완벽히 피해 준다.

**연쇄법칙과 역함수 미분 정리.**
- **연쇄법칙:** $g$가 $c$에서, $f$가 $g(c)$에서 미분가능하면 $(f\circ g)'(c)=f'(g(c))g'(c)$.
- **역함수 정리 (1차원):** 구간 $I$에서 $f$가 연속이고 단사이며, $c\in I$에서 $f'(c)\ne 0$이면 $f^{-1}$는 $y_0=f(c)$에서 미분가능하고
$$(f^{-1})'(y_0)=\frac{1}{f'(c)}.$$

**페르마 정리와 평균값 정리 계열.**
- **페르마 정리:** $f$가 내점 $c\in(a,b)$에서 극값을 가지고 $c$에서 미분가능하면 $f'(c)=0$.
- **롤의 정리:** $f\in C[a,b]$가 $(a,b)$에서 미분가능하고 $f(a)=f(b)$이면 $f'(c)=0$인 $c\in(a,b)$가 존재한다.
- **코시 평균값 정리:** $f,g\in C[a,b]$가 $(a,b)$에서 미분가능하면 $(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c)$인 $c\in(a,b)$가 존재한다. 특히 $g(x)=x$로 두면 **라그랑주 평균값 정리(MVT)**:
$$f(b)-f(a)=f'(c)(b-a).$$

**다르부(Darboux) 정리.** $f$가 $[a,b]$에서 미분가능할 때, $f'(a)$와 $f'(b)$ 사이의 임의의 값 $k$에 대해 $f'(c)=k$인 $c\in(a,b)$가 존재한다. 즉 도함수는 연속이 아닐 수 있어도 **사잇값 성질**을 가지며, 따라서 점프 불연속점(제1종 불연속점)을 가질 수 없다.

**로피탈 법칙.** $(a,b)$에서 $f,g$가 미분가능하고 $g'(x)\ne 0$이라 하자. $\lim_{x\to a^+}\frac{f'(x)}{g'(x)}=L\in[-\infty,\infty]$이고 다음 중 하나가 성립하면 $\lim_{x\to a^+}\frac{f(x)}{g(x)}=L$이다:
1. ($0/0$ 꼴) $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$,
2. ($\cdot/\infty$ 꼴) $\lim_{x\to a^+}|g(x)|=\infty$ (분자 $f(x)$의 발산은 가정하지 않아도 된다).

> 주의: (i) $0/0$ 또는 $\cdot/\infty$ 부정형인지 먼저 확인해야 한다. (ii) $\frac{f'}{g'}$의 극한이 존재하지 않는다고 해서 $\frac{f}{g}$의 극한이 없는 것은 아니다.
`,
    proofs: [
      {
        title: '연쇄법칙 (카라테오도리 특성화)',
        statement: M`$g$가 $c$에서 미분가능하고 $f$가 $g(c)$에서 미분가능하면 $f\circ g$는 $c$에서 미분가능하고 $(f\circ g)'(c)=f'(g(c))g'(c)$이다.`,
        proof: M`
먼저 카라테오도리 특성화를 확인하자. $f$가 $d=g(c)$에서 미분가능하면
$$\psi(y)=\begin{cases}\dfrac{f(y)-f(d)}{y-d} & (y\ne d),\\ f'(d) & (y=d)\end{cases}$$
로 정의할 때 $\psi$는 $d$에서 연속이고 모든 $y$에 대해 $f(y)-f(d)=\psi(y)(y-d)$가 성립한다.

마찬가지로 $g$에 대해 $c$에서 연속인 $\varphi$가 있어 $g(x)-g(c)=\varphi(x)(x-c)$이고 $\varphi(c)=g'(c)$다.
이제 $y=g(x)$를 대입하면
$$f(g(x))-f(g(c))=\psi(g(x))(g(x)-g(c))=\psi(g(x))\varphi(x)(x-c).$$
$g$가 $c$에서 미분가능하므로 연속이고, 따라서 합성함수 $\psi\circ g$는 $c$에서 연속이다. 그러므로 $x\to c$일 때
$$\frac{f(g(x))-f(g(c))}{x-c}=\psi(g(x))\varphi(x)\to \psi(g(c))\varphi(c)=f'(g(c))g'(c).$$
$g(x)=g(c)$인 점들이 $c$ 근처에 무한히 몰려 있어도 $0$으로 나누지 않고 완벽히 성립한다.`,
      },
      {
        title: '롤의 정리와 코시 평균값 정리',
        statement: M`$f,g\in C[a,b]$가 $(a,b)$에서 미분가능하면 $(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c)$인 $c\in(a,b)$가 존재한다.`,
        proof: M`
**1단계 (페르마 정리).** $h$가 내점 $c\in(a,b)$에서 극댓값을 가지면 충분히 작은 $|t|$에 대해 $h(c+t)\le h(c)$. 따라서 $t>0$일 때 $\frac{h(c+t)-h(c)}{t}\le 0$이고 $t<0$일 때 $\ge 0$이다. 미분가능성에 의해 좌·우극한이 모두 $h'(c)$이므로 $h'(c)\le 0$이면서 $h'(c)\ge 0$, 즉 $h'(c)=0$.

**2단계 (롤의 정리).** $h\in C[a,b]$가 $(a,b)$에서 미분가능하고 $h(a)=h(b)$라 하자. $h$가 상수이면 임의의 $c\in(a,b)$에서 $h'(c)=0$. 상수가 아니면 최대·최소 정리에 의해 최댓값 또는 최솟값이 개구간 $(a,b)$의 내점 $c$에서 달성되며, 페르마 정리에 의해 $h'(c)=0$.

**3단계 (코시 평균값 정리).** 보조함수
$$h(x)=(f(b)-f(a))g(x)-(g(b)-g(a))f(x)$$
를 두면 $h\in C[a,b]$이고 $(a,b)$에서 미분가능하며,
$$h(a)=f(b)g(a)-g(b)f(a)=h(b).$$
롤의 정리를 $h$에 적용하면 $h'(c)=0$인 $c\in(a,b)$가 존재하며, 이것이 곧 $(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c)$다. $g(x)=x$로 두면 라그랑주 평균값 정리가 된다.`,
      },
      {
        title: '다르부 정리 (도함수의 사잇값 성질)',
        statement: M`$f$가 $[a,b]$에서 미분가능하고 $f'(a)<k<f'(b)$이면 $f'(c)=k$인 $c\in(a,b)$가 존재한다.`,
        proof: M`
$g(x)=f(x)-kx$라 두면 $g$는 $[a,b]$에서 미분가능(따라서 연속)이고 $g'(a)=f'(a)-k<0$, $g'(b)=f'(b)-k>0$이다.
$g'(a)=\lim_{x\to a^+}\frac{g(x)-g(a)}{x-a}<0$이므로 $a$에 충분히 가까운 $x_1\in(a,b)$에서 $g(x_1)<g(a)$다. 따라서 최솟값은 $a$에서 달성되지 않는다.
마찬가지로 $g'(b)=\lim_{x\to b^-}\frac{g(x)-g(b)}{x-b}>0$이므로 $b$에 충분히 가까운 $x_2\in(a,b)$에서 $g(x_2)<g(b)$가 되어 최솟값은 $b$에서도 달성되지 않는다.
최대·최소 정리에 의해 $g$는 $[a,b]$에서 최솟값을 가지며, 그 점 $c$는 반드시 내점 $c\in(a,b)$여야 한다. 페르마 정리에 의해 $g'(c)=0$, 즉 $f'(c)=k$다. ($f'(a)>k>f'(b)$인 경우는 $-f$에 적용하면 된다.)`,
      },
      {
        title: M`로피탈 법칙 ($0/0$ 꼴)`,
        statement: M`$(a,b)$에서 $f,g$가 미분가능하고 $g'(x)\ne 0$이며, $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$이고 $\lim_{x\to a^+}\frac{f'(x)}{g'(x)}=L\in\mathbb R$이면 $\lim_{x\to a^+}\frac{f(x)}{g(x)}=L$이다.`,
        proof: M`
$f(a)=g(a)=0$으로 정의하면 $f,g$는 $[a,b)$에서 연속이다. 임의의 $x\in(a,b)$에 대해 롤의 정리(대우)로 $g(x)\ne g(a)=0$이다($g(x)=0$이면 사이에 $g'=0$인 점이 생겨 모순).
이제 $[a,x]$에 코시 평균값 정리를 적용하면 $c_x\in(a,x)$가 존재하여
$$\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c_x)}{g'(c_x)}.$$
임의의 $\varepsilon>0$에 대해, $\lim_{t\to a^+}\frac{f'(t)}{g'(t)}=L$이므로 $\delta>0$이 존재하여 $a<t<a+\delta$이면 $\left|\frac{f'(t)}{g'(t)}-L\right|<\varepsilon$이다.
그러면 $a<x<a+\delta$일 때 $a<c_x<x<a+\delta$이므로
$$\left|\frac{f(x)}{g(x)}-L\right|=\left|\frac{f'(c_x)}{g'(c_x)}-L\right|<\varepsilon.$$
따라서 $\lim_{x\to a^+}\frac{f(x)}{g(x)}=L$이다. ($L=\pm\infty$인 경우도 동일하게 부등식 $>M$으로 증명된다.)`,
      },
    ],
    examples: [
      {
        title: '도함수가 불연속인 미분가능 함수',
        problem: M`$f(x)=x^2\sin\frac1x$ ($x\ne 0$), $f(0)=0$이 $\mathbb R$ 전체에서 미분가능하지만 $f'$는 $x=0$에서 불연속임을 보여라.`,
        solution: M`
$x\ne 0$에서는 곱·합성 미분으로 $f'(x)=2x\sin\frac1x-\cos\frac1x$.
$x=0$에서는 정의로 직접 계산한다:
$$f'(0)=\lim_{h\to 0}\frac{h^2\sin(1/h)-0}{h}=\lim_{h\to 0}h\sin\frac1h=0$$
($|h\sin(1/h)|\le|h|\to 0$). 따라서 $f$는 모든 실수에서 미분가능하다.
그러나 $x\to 0$일 때 $2x\sin\frac1x\to 0$이지만 $-\cos\frac1x$는 $[-1,1]$ 사이를 진동하므로 $\lim_{x\to 0}f'(x)$가 존재하지 않는다.
그럼에도 $f'$는 다르부 정리에 의해 $0$ 근처에서 $[-1,1]$의 모든 값을 빠짐없이 취한다(제2종 불연속).`,
      },
      {
        title: '평균값 정리로 핵심 부등식 증명',
        problem: M`임의의 $x>0$에 대해 $\dfrac{x}{1+x}<\ln(1+x)<x$이고, 모든 $x,y\in\mathbb R$에 대해 $|\sin x-\sin y|\le|x-y|$임을 증명하여라.`,
        solution: M`
1. $f(t)=\ln(1+t)$에 $[0,x]$ 위 평균값 정리를 적용하면 $c\in(0,x)$가 존재하여
$$\frac{\ln(1+x)-\ln 1}{x-0}=f'(c)=\frac{1}{1+c}.$$
$0<c<x$이므로 $\frac{1}{1+x}<\frac{1}{1+c}<1$. 양변에 $x>0$을 곱하면 $\frac{x}{1+x}<\ln(1+x)<x$.

2. $x=y$이면 자명하다. $x\ne y$이면 $x$와 $y$ 사이의 구간에 $\sin t$의 평균값 정리를 적용한다: 어떤 $c$가 있어
$$|\sin x-\sin y|=|\cos c|\cdot|x-y|\le |x-y|.$$`,
      },
      {
        title: '로피탈 법칙의 역은 성립하지 않는다',
        problem: M`다음 두 극한에서 원래 함수 비의 극한은 존재하지만, 로피탈 법칙을 적용한 도함수 비의 극한은 존재하지 않음을 보여라. (1) $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}$, (2) $\displaystyle\lim_{x\to 0}\frac{x^2\sin(1/x)}{\sin x}$.`,
        solution: M`
(1) $\dfrac{x+\sin x}{x}=1+\dfrac{\sin x}{x}\to 1$ ($x\to\infty$).
하지만 분자·분모를 미분하면 $\dfrac{1+\cos x}{1}=1+\cos x$로, $x\to\infty$일 때 $0$과 $2$ 사이를 진동하며 극한이 없다.

(2) $\dfrac{x^2\sin(1/x)}{\sin x}=\dfrac{x}{\sin x}\cdot x\sin\dfrac1x\to 1\cdot 0=0$ ($x\to 0$).
하지만 도함수의 비는 $\dfrac{2x\sin(1/x)-\cos(1/x)}{\cos x}$로, $x\to 0$일 때 $-\cos(1/x)$ 때문에 발산한다.
로피탈 법칙은 **충분조건**일 뿐 필요조건이 아니다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$|x|^3$의 고계 미분가능성`,
        problem: M`$f(x)=|x|^3$에 대해 $f'(0),\ f''(0)$을 구하고 $f'''(0)$이 존재하는지 판정하여라.`,
        answer: M`$f'(0)=0$, $f''(0)=0$, $f'''(0)$은 존재하지 않음`,
        solution: M`
$x>0$이면 $f(x)=x^3$, $x<0$이면 $f(x)=-x^3$.
$f'(0)=\lim_{h\to 0}\frac{|h|^3}{h}=\lim_{h\to 0}h|h|=0$. 따라서 $f'(x)=3x|x|$.
$f''(0)=\lim_{h\to 0}\frac{3h|h|}{h}=\lim_{h\to 0}3|h|=0$. 따라서 $f''(x)=6|x|$.
$f'''(0)$을 구하려 하면 우극한은 $\lim_{h\to 0^+}\frac{6h}{h}=6$, 좌극한은 $\lim_{h\to 0^-}\frac{-6h}{h}=-6$으로 달라 존재하지 않는다. 즉 $f\in C^2(\mathbb R)\setminus C^3(\mathbb R)$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`미분가능 $\implies$ 연속`,
        problem: M`$f$가 $c$에서 미분가능하면 $c$에서 연속임을 증명하고, 역은 성립하지 않음을 반례로 보여라.`,
        solution: M`
$x\ne c$일 때 $f(x)-f(c)=\dfrac{f(x)-f(c)}{x-c}(x-c)$.
$x\to c$ 극한을 취하면 $\lim_{x\to c}(f(x)-f(c))=f'(c)\cdot 0=0$, 즉 $\lim_{x\to c}f(x)=f(c)$이므로 $f$는 $c$에서 연속이다.
역의 반례: $f(x)=|x|$는 $x=0$에서 연속이지만 좌미분계수 $-1$, 우미분계수 $+1$이 달라 미분 불가능하다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`평균값 정리로 제곱근 부등식 보이기`,
        problem: M`모든 $x>0$에 대해 $1+\dfrac{x}{2\sqrt{1+x}}<\sqrt{1+x}<1+\dfrac{x}{2}$임을 증명하여라.`,
        solution: M`
$f(t)=\sqrt{1+t}$에 구간 $[0,x]$ 위 평균값 정리를 적용하면 $c\in(0,x)$가 존재하여
$$\frac{\sqrt{1+x}-1}{x}=f'(c)=\frac{1}{2\sqrt{1+c}}.$$
$0<c<x$이므로 $\dfrac{1}{2\sqrt{1+x}}<\dfrac{1}{2\sqrt{1+c}}<\dfrac12$. 양변에 $x>0$을 곱하고 $1$을 더하면 원하는 부등식을 얻는다.`,
      },
      {
        difficulty: 2,
        title: M`역함수의 1계·2계 도함수`,
        problem: M`$f(x)=x^3+x+1$은 $\mathbb R$에서 역함수 $g=f^{-1}$를 가짐을 보이고, $g'(3)$과 $g''(3)$을 구하여라.`,
        answer: M`$g'(3)=\dfrac14$, $g''(3)=-\dfrac{3}{32}$`,
        solution: M`
$f'(x)=3x^2+1\ge 1>0$이므로 $f$는 순증가(단사)이고 $\lim_{x\to\pm\infty}f(x)=\pm\infty$이므로 전사다. 따라서 역함수 $g$가 존재하고 모든 점에서 미분가능하다.
$f(1)=3$이므로 $g(3)=1$. 역함수 미분 공식으로
$$g'(3)=\frac{1}{f'(1)}=\frac{1}{3(1)^2+1}=\frac14.$$
$g'(f(x))f'(x)=1$을 한 번 더 미분하면 $g''(f(x))(f'(x))^2+g'(f(x))f''(x)=0$, 즉
$$g''(f(x))=-\frac{f''(x)}{(f'(x))^3}.$$
$f''(x)=6x$이므로 $x=1$을 대입하면 $g''(3)=-\dfrac{6}{4^3}=-\dfrac{3}{32}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$f'\equiv 0 \implies$ 상수함수`,
        problem: M`구간 $I$에서 $f'(x)=0$이면 $f$는 $I$에서 상수함수임을 증명하여라. 정의역이 구간이 아닐 때 실패하는 반례도 들어라.`,
        solution: M`
임의의 두 점 $x_1<x_2$ ($x_1,x_2\in I$)를 잡으면 $I$가 구간이므로 $[x_1,x_2]\subseteq I$.
$[x_1,x_2]$에 평균값 정리를 적용하면 $c\in(x_1,x_2)$가 있어 $f(x_2)-f(x_1)=f'(c)(x_2-x_1)=0$, 즉 $f(x_1)=f(x_2)$. 따라서 $f$는 상수함수다.
반례: $D=(-1,0)\cup(0,1)$에서 $f(x)=\operatorname{sgn}(x)$ ($x<0$이면 $-1$, $x>0$이면 $+1$). $D$의 모든 점에서 $f'(x)=0$이지만 상수함수가 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유계 도함수 $\implies$ 립시츠 연속`,
        problem: M`구간 $I$에서 $f$가 미분가능하고 모든 $x\in I$에 대해 $|f'(x)|\le M$이면 $f$는 $I$에서 균등연속임을 증명하여라. 역은 성립하는가?`,
        solution: M`
임의의 $x,y\in I$ ($x\ne y$)에 대해 $x,y$ 사이 구간에 평균값 정리를 쓰면 $c$가 존재하여
$$|f(x)-f(y)|=|f'(c)||x-y|\le M|x-y|.$$
즉 $f$는 상수 $M$의 립시츠 연속이다. 임의의 $\varepsilon>0$에 대해 $\delta=\frac{\varepsilon}{M+1}$로 잡으면 $|x-y|<\delta\implies |f(x)-f(y)|<\varepsilon$이므로 균등연속이다.
역은 거짓: $f(x)=\sqrt{x}$는 $[0,1]$에서 연속이므로 균등연속이지만, $f'(x)=\frac{1}{2\sqrt{x}}$은 $(0,1]$에서 유계가 아니다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`롤의 정리로 실근의 최대 개수 판정`,
        problem: M`임의의 실수 $a,b$에 대해 방정식 $x^3+3x+a=0$은 정확히 하나의 실근을, $e^x=ax+b$ ($a,b\in\mathbb R$)는 많아야 두 개의 실근을 가짐을 증명하여라.`,
        solution: M`
1. $p(x)=x^3+3x+a$는 $\lim_{x\to\pm\infty}p(x)=\pm\infty$이므로 사잇값 정리에 의해 적어도 하나의 실근을 가진다. 만약 서로 다른 두 실근 $r_1<r_2$가 있다면 롤의 정리에 의해 $p'(c)=0$인 $c\in(r_1,r_2)$가 있어야 하지만, $p'(x)=3x^2+3\ge 3>0$이므로 모순. 따라서 실근은 정확히 하나다.
2. $q(x)=e^x-ax-b$가 서로 다른 세 실근 $r_1<r_2<r_3$를 가진다고 가정하자. 롤의 정리를 $[r_1,r_2]$와 $[r_2,r_3]$에 적용하면 $q'(c_1)=q'(c_2)=0$인 $c_1<c_2$가 존재한다. 다시 $[c_1,c_2]$에 롤의 정리를 적용하면 $q''(d)=0$인 $d$가 있어야 하지만, $q''(x)=e^x>0$이므로 모순. 따라서 실근은 많아야 두 개다.`,
      },
      {
        difficulty: 2,
        title: M`로피탈 법칙으로 부정형 극한 계산`,
        problem: M`다음 극한을 구하여라. (1) $\displaystyle\lim_{x\to 0^+}x^x$, (2) $\displaystyle\lim_{x\to 0}\frac{\tan x-x}{x^3}$.`,
        answer: M`(1) $1$, (2) $\dfrac13$`,
        solution: M`
(1) $x>0$일 때 $\ln(x^x)=x\ln x=\dfrac{\ln x}{1/x}$ ($\infty/\infty$ 꼴). 로피탈 법칙으로
$$\lim_{x\to 0^+}\frac{\ln x}{1/x}=\lim_{x\to 0^+}\frac{1/x}{-1/x^2}=\lim_{x\to 0^+}(-x)=0.$$
지수함수의 연속성으로 $\lim_{x\to 0^+}x^x=e^0=1$.

(2) $0/0$ 꼴이므로 로피탈 법칙을 적용하면
$$\lim_{x\to 0}\frac{\tan x-x}{x^3}=\lim_{x\to 0}\frac{\sec^2 x-1}{3x^2}=\lim_{x\to 0}\frac{\tan^2 x}{3x^2}=\frac13\left(\lim_{x\to 0}\frac{\tan x}{x}\right)^2=\frac13.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`점프 불연속 함수는 도함수가 될 수 없다`,
        problem: M`$g(x)=\begin{cases}0 & (x<0)\\ 1 & (x\ge 0)\end{cases}$에 대해 $f'(x)=g(x)$를 모든 $x\in\mathbb R$에서 만족하는 함수 $f$가 존재하지 않음을 증명하여라.`,
        hint: M`다르부 정리를 $[-1,1]$에 적용하자.`,
        solution: M`
만약 모든 $x\in\mathbb R$에서 $f'(x)=g(x)$인 $f$가 존재한다면, $f$는 $[-1,1]$에서 미분가능하고 $f'(-1)=0$, $f'(1)=1$이다.
다르부 정리에 의해 $0$과 $1$ 사이의 값 $k=\frac12$에 대해 $f'(c)=\frac12$인 $c\in(-1,1)$가 존재해야 한다.
그러나 $g$의 치역은 $\{0,1\}$뿐이므로 모순이다. 일반적으로 도함수는 좌·우극한이 모두 유한하게 존재하면서 서로 다른 점프 불연속점을 가질 수 없다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`도함수의 극한이 존재하면 그 점에서 미분가능`,
        problem: M`$f$가 $[a,b]$에서 연속이고 $(a,b)$에서 미분가능하며, $\lim_{x\to a^+}f'(x)=L\in\mathbb R$이 존재하면 우미분계수 $f'_+(a)$가 존재하고 $f'_+(a)=L$임을 증명하여라.`,
        hint: M`$[a,x]$에 평균값 정리를 적용한다.`,
        solution: M`
임의의 $x\in(a,b)$에 대해 $f$는 $[a,x]$에서 연속이고 $(a,x)$에서 미분가능하므로 평균값 정리에 의해 $c_x\in(a,x)$가 존재하여
$$\frac{f(x)-f(a)}{x-a}=f'(c_x).$$
임의의 $\varepsilon>0$에 대해 $\lim_{t\to a^+}f'(t)=L$이므로 $\delta>0$이 있어 $a<t<a+\delta\implies |f'(t)-L|<\varepsilon$이다.
그러면 $a<x<a+\delta$일 때 $a<c_x<x<a+\delta$이므로 $\left|\frac{f(x)-f(a)}{x-a}-L\right|=|f'(c_x)-L|<\varepsilon$.
따라서 $f'_+(a)=\lim_{x\to a^+}\frac{f(x)-f(a)}{x-a}=L$이다. (이로부터 도함수는 제거가능 불연속점도 가질 수 없음을 알 수 있다.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`축약 사상과 고정점 정리`,
        problem: M`$f:[a,b]\to[a,b]$가 미분가능하고 모든 $x\in[a,b]$에서 $|f'(x)|\le k<1$이라 하자. $x_0\in[a,b]$에서 $x_{n+1}=f(x_n)$으로 정의된 수열이 $[a,b]$의 유일한 고정점 $x^*$로 수렴함을 증명하여라.`,
        hint: M`$|f(x)-f(y)|\le k|x-y|$를 보인 뒤 $(x_n)$이 코시 수열임을 보이자.`,
        solution: M`
평균값 정리에 의해 임의의 $x,y\in[a,b]$에서 $|f(x)-f(y)|\le k|x-y|$.
귀납법으로 $|x_{n+1}-x_n|\le k^n|x_1-x_0|$. 그러면 $m>n$일 때 삼각부등식으로
$$|x_m-x_n|\le\sum_{j=n}^{m-1}|x_{j+1}-x_j|\le|x_1-x_0|\sum_{j=n}^{m-1}k^j\le\frac{k^n}{1-k}|x_1-x_0|\to 0.$$
따라서 $(x_n)$은 코시 수열이므로 어떤 $x^*\in[a,b]$로 수렴한다($[a,b]$는 닫힌 구간). $f$는 연속이므로 $x^*=\lim x_{n+1}=\lim f(x_n)=f(x^*)$.
유일성: $f(y^*)=y^*$이면 $|x^*-y^*|=|f(x^*)-f(y^*)|\le k|x^*-y^*|$. $k<1$이므로 $|x^*-y^*|=0$, 즉 $x^*=y^*$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$\lim_{x\to\infty}(f(x)+f'(x))=L \implies f(x)\to L$`,
        problem: M`$f$가 $(0,\infty)$에서 미분가능하고 $\lim_{x\to\infty}(f(x)+f'(x))=L\in\mathbb R$이면 $\lim_{x\to\infty}f(x)=L$이고 $\lim_{x\to\infty}f'(x)=0$임을 로피탈 법칙($\cdot/\infty$ 꼴)을 이용해 증명하여라.`,
        hint: M`$f(x)=\dfrac{e^x f(x)}{e^x}$로 써 보자.`,
        solution: M`
$f(x)=\dfrac{e^x f(x)}{e^x}$로 쓰자. 분모 $g(x)=e^x$는 $x\to\infty$일 때 $+\infty$로 발산하고 $g'(x)=e^x>0$이다.
도함수의 비를 계산하면
$$\frac{(e^x f(x))'}{(e^x)'}=\frac{e^x(f(x)+f'(x))}{e^x}=f(x)+f'(x)\to L\quad(x\to\infty).$$
분모가 $+\infty$로 발산하므로 ($\cdot/\infty$ 꼴) 로피탈 법칙에 의해
$$\lim_{x\to\infty}f(x)=\lim_{x\to\infty}\frac{e^x f(x)}{e^x}=L.$$
따라서 $\lim_{x\to\infty}f'(x)=\lim_{x\to\infty}((f(x)+f'(x))-f(x))=L-L=0$이다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 리만 적분과 미적분학의 기본정리
  // ==================================================================
  {
    id: 'u-riemann',
    title: '리만 적분과 미적분학의 기본정리',
    summary: '다르부 상합·하합, 적분가능성 ε-판정법, 연속·단조함수의 적분가능성, 미적분학 기본정리 I·II, 특이적분 판정법.',
    easy: M`고교 시절 적분은 "미분의 역연산"으로 계산했지만, 해석학에서 리만 적분은 먼저 **넓이(상합과 하합의 극한)**로 독립적으로 정의한다.

- **다르부 상합·하합:** 구간을 잘게 쪼개 각 조각의 최댓값으로 쌓은 직사각형 합이 상합 $U$, 최솟값으로 쌓은 합이 하합 $L$이다. 쪼갤수록 틈 $U-L$이 아무리 작게도 줄어들면 "리만 적분가능"하다.
- **미적분학의 기본정리(FTC):** 넓이 함수 $F(x)=\int_a^x f(t)\,dt$를 미분하면 원래 함수 $f(x)$가 나온다! 전혀 별개로 정의된 "접선(미분)"과 "넓이(적분)"가 서로 역연산임을 밝히는 기적의 다리다.
- **특이적분:** 구간이 무한대이거나 함수가 발산할 때는 유한 구간 적분의 극한으로 정의하며, 급수와 꼭 닮은 비교·디리클레 판정법으로 수렴을 가린다.`,
    concept: M`
**분할과 다르부 상합·하합.** 닫힌 구간 $[a,b]$의 **분할** $P=\{x_0,x_1,\dots,x_n\}$ ($a=x_0<x_1<\dots<x_n=b$)에 대해 $\Delta x_i=x_i-x_{i-1}$. 유계함수 $f:[a,b]\to\mathbb R$에 대해
$$M_i=\sup_{x\in[x_{i-1},x_i]}f(x),\qquad m_i=\inf_{x\in[x_{i-1},x_i]}f(x)$$
라 두면 **상합**과 **하합**은 $U(f,P)=\sum_{i=1}^n M_i\Delta x_i$, $L(f,P)=\sum_{i=1}^n m_i\Delta x_i$다.
분할 $P'$가 $P\subseteq P'$를 만족하면(**세분**), $L(f,P)\le L(f,P')\le U(f,P')\le U(f,P)$이다. 임의의 두 분할 $P,Q$에 대해서도 공통 세분 $P\cup Q$를 통해 $L(f,P)\le U(f,Q)$.

**리만 적분가능성과 다르부 $\varepsilon$-판정법.**
$$\overline{\int_a^b}f=\inf_P U(f,P)\quad(\text{상적분}),\qquad \underline{\int_a^b}f=\sup_P L(f,P)\quad(\text{하적분}).$$
항상 $\underline{\int_a^b}f\le\overline{\int_a^b}f$이며, 등호가 성립할 때 $f$는 **리만 적분가능**($f\in\mathcal R[a,b]$)이라 하고 공통값을 $\int_a^b f(x)\,dx$로 쓴다.
- **다르부 $\varepsilon$-판정법:** $f\in\mathcal R[a,b] \iff \forall\varepsilon>0\ \exists P:\ U(f,P)-L(f,P)<\varepsilon$.
- **적분가능한 대표 클래스:** $[a,b]$에서 연속인 함수, $[a,b]$에서 단조인 함수는 모두 $\mathcal R[a,b]$에 속한다.
- **기본 성질:** $f,g\in\mathcal R[a,b]$이면 $\alpha f+\beta g,\ fg,\ |f|\in\mathcal R[a,b]$이고, $a<c<b$이면 $\int_a^b f=\int_a^c f+\int_c^b f$, $f\le g\implies \int_a^b f\le\int_a^b g$.

**미적분학의 기본정리 (FTC).**
- **FTC I:** $f\in\mathcal R[a,b]$에 대해 $F(x)=\int_a^x f(t)\,dt$는 $[a,b]$에서 연속(사실 립시츠 연속)이며, $f$가 $c\in[a,b]$에서 연속이면 $F$는 $c$에서 미분가능하고 $F'(c)=f(c)$.
- **FTC II:** $f\in\mathcal R[a,b]$이고 $[a,b]$에서 $G'(x)=f(x)$인 원시함수 $G$가 존재하면 $\int_a^b f(x)\,dx=G(b)-G(a)$.

**적분의 평균값 정리와 치환·부분적분.**
- **제1평균값 정리:** $f\in C[a,b]$, $g\in\mathcal R[a,b]$이고 $g\ge 0$이면 $\int_a^b f(x)g(x)\,dx=f(c)\int_a^b g(x)\,dx$인 $c\in[a,b]$가 존재한다.
- **부분적분:** $f,g\in C^1[a,b]$이면 $\int_a^b f(x)g'(x)\,dx=[f(x)g(x)]_a^b-\int_a^b f'(x)g(x)\,dx$.
- **치환적분:** $\varphi\in C^1[\alpha,\beta]$, $f$가 $\varphi([\alpha,\beta])$에서 연속이면 $\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt=\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,dx$.

**특이적분과 수렴판정법.** $\int_a^\infty f(x)\,dx=\lim_{R\to\infty}\int_a^R f(x)\,dx$ (유한 구간 끝점 특이점도 동일하게 일측 극한으로 정의).
- **비교판정법:** $0\le f(x)\le g(x)$일 때 $\int_a^\infty g<\infty\implies\int_a^\infty f<\infty$.
- **절대수렴:** $\int_a^\infty |f|<\infty\implies \int_a^\infty f$ 수렴 (코시 판정법 이용).
- **디리클레 판정법:** $G(R)=\int_a^R g(x)\,dx$가 $[a,\infty)$에서 유계이고 $f\in C^1[a,\infty)$가 $f(x)\downarrow 0$이면 $\int_a^\infty f(x)g(x)\,dx$는 수렴한다.
`,
    proofs: [
      {
        title: M`다르부 $\varepsilon$-판정법`,
        statement: M`유계함수 $f:[a,b]\to\mathbb R$가 리만 적분가능할 필요충분조건은 임의의 $\varepsilon>0$에 대해 $U(f,P)-L(f,P)<\varepsilon$인 분할 $P$가 존재하는 것이다.`,
        proof: M`
($\Rightarrow$) $I=\overline{\int_a^b}f=\underline{\int_a^b}f$라 하자. 상한·하한의 정의에 의해 임의의 $\varepsilon>0$에 대해
$$U(f,P_1)<I+\frac{\varepsilon}{2},\qquad L(f,P_2)>I-\frac{\varepsilon}{2}$$
인 분할 $P_1,P_2$가 존재한다. 공통 세분 $P=P_1\cup P_2$를 잡으면
$$U(f,P)-L(f,P)\le U(f,P_1)-L(f,P_2)<\left(I+\frac{\varepsilon}{2}\right)-\left(I-\frac{\varepsilon}{2}\right)=\varepsilon.$$

($\Leftarrow$) 임의의 $\varepsilon>0$에 대해 $U(f,P)-L(f,P)<\varepsilon$인 분할 $P$를 잡으면
$$0\le \overline{\int_a^b}f-\underline{\int_a^b}f\le U(f,P)-L(f,P)<\varepsilon.$$
$\varepsilon>0$이 임의이므로 $\overline{\int_a^b}f=\underline{\int_a^b}f$, 즉 $f\in\mathcal R[a,b]$.`,
      },
      {
        title: '연속함수의 리만 적분가능성',
        statement: M`$f\in C[a,b]$이면 $f\in\mathcal R[a,b]$이다.`,
        proof: M`
하이네-칸토어 정리에 의해 $f$는 닫힌 구간 $[a,b]$에서 균등연속이다.
임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 $|x-y|<\delta\implies |f(x)-f(y)|<\dfrac{\varepsilon}{b-a}$이다.
분할 $P=\{x_0,\dots,x_n\}$을 모든 $\Delta x_i<\delta$가 되도록 잡자(예: 균등분할 $n>\frac{b-a}{\delta}$).
각 닫힌 부분구간 $[x_{i-1},x_i]$에서 $f$는 연속이므로 최댓값 $M_i=f(u_i)$와 최솟값 $m_i=f(v_i)$를 가진다. $|u_i-v_i|\le\Delta x_i<\delta$이므로 $M_i-m_i=f(u_i)-f(v_i)<\dfrac{\varepsilon}{b-a}$.
따라서
$$U(f,P)-L(f,P)=\sum_{i=1}^n (M_i-m_i)\Delta x_i<\frac{\varepsilon}{b-a}\sum_{i=1}^n\Delta x_i=\varepsilon.$$
다르부 $\varepsilon$-판정법에 의해 $f\in\mathcal R[a,b]$이다.`,
      },
      {
        title: '미적분학의 기본정리 I · II',
        statement: M`$f\in\mathcal R[a,b]$에 대해 (I) $F(x)=\int_a^x f(t)\,dt$는 $f$의 연속점 $c$에서 $F'(c)=f(c)$를 만족하고, (II) $[a,b]$에서 $G'=f$이면 $\int_a^b f=G(b)-G(a)$이다.`,
        proof: M`
**(I)** $f$가 $c$에서 연속이므로 임의의 $\varepsilon>0$에 대해 $\delta>0$이 있어 $|t-c|<\delta\implies |f(t)-f(c)|<\varepsilon$이다. $0<|h|<\delta$일 때
$$\left|\frac{F(c+h)-F(c)}{h}-f(c)\right|=\left|\frac{1}{h}\int_c^{c+h}(f(t)-f(c))\,dt\right|\le\frac{1}{|h|}\cdot\varepsilon|h|=\varepsilon.$$
따라서 $F'(c)=f(c)$이다.

**(II)** 임의의 분할 $P=\{x_0,\dots,x_n\}$에 대해 각 $[x_{i-1},x_i]$에서 평균값 정리를 $G$에 적용하면 $t_i\in(x_{i-1},x_i)$가 존재하여 $G(x_i)-G(x_{i-1})=G'(t_i)\Delta x_i=f(t_i)\Delta x_i$.
$m_i\le f(t_i)\le M_i$이므로 $i=1,\dots,n$에 대해 더하면
$$L(f,P)\le \sum_{i=1}^n (G(x_i)-G(x_{i-1}))=G(b)-G(a)\le U(f,P).$$
모든 분할 $P$에 대해 성립하므로 $\underline{\int_a^b}f\le G(b)-G(a)\le\overline{\int_a^b}f$. $f\in\mathcal R[a,b]$이므로 $\int_a^b f=G(b)-G(a)$.`,
      },
      {
        title: '특이적분의 디리클레 판정법',
        statement: M`$f\in C^1[a,\infty)$가 단조감소하며 $\lim_{x\to\infty}f(x)=0$이고, $g$가 각 유한구간에서 연속이며 $G(x)=\int_a^x g(t)\,dt$가 유계($|G(x)|\le M$)이면 $\int_a^\infty f(x)g(x)\,dx$는 수렴한다.`,
        proof: M`
코시 판정법을 쓰자. 임의의 $a\le A<B$에 대해 부분적분($G'=g$)을 적용하면
$$\int_A^B f(x)g(x)\,dx=[f(x)G(x)]_A^B-\int_A^B f'(x)G(x)\,dx.$$
$f$가 단조감소하므로 $f'(x)\le 0$, 즉 $|f'(x)|=-f'(x)$이고 $f(x)\ge 0$이다. $|G(x)|\le M$을 이용해 평가하면
$$\begin{aligned}
\left|\int_A^B f(x)g(x)\,dx\right| &\le M f(B)+M f(A)+M\int_A^B (-f'(x))\,dx \\
&= M f(B)+M f(A)+M(f(A)-f(B))=2M f(A).
\end{aligned}$$
$\lim_{A\to\infty}f(A)=0$이므로 임의의 $\varepsilon>0$에 대해 $R_0$가 존재하여 $R_0\le A<B\implies 2Mf(A)<\varepsilon$.
따라서 $\int_a^R f(x)g(x)\,dx$는 $R\to\infty$일 때 코시 조건을 만족하므로 수렴한다.`,
      },
    ],
    examples: [
      {
        title: '디리클레 함수 vs 토마에(Thomae) 함수',
        problem: M`디리클레 함수 $D(x)=1_{\mathbb Q}(x)$는 $[0,1]$에서 리만 적분 불가능하지만, 토마에 함수 $T(x)=\begin{cases}1/q & (x=p/q\text{ 기약분수}, q>0)\\ 0 & (x\notin\mathbb Q)\end{cases}$는 적분가능하고 $\int_0^1 T(x)\,dx=0$임을 보여라.`,
        solution: M`
**디리클레 함수:** 모든 부분구간 $[x_{i-1},x_i]$에는 유리수와 무리수가 모두 있으므로 $M_i=1,\ m_i=0$. 따라서 모든 분할 $P$에 대해 $U(D,P)=1$, $L(D,P)=0$. $\overline{\int}D=1\ne 0=\underline{\int}D$이므로 적분 불가능하다.

**토마에 함수:** 모든 부분구간에 무리수가 있으므로 $m_i=0$, 즉 $L(T,P)=0$.
임의의 $\varepsilon>0$에 대해 $S_\varepsilon=\{x\in[0,1]: T(x)\ge\frac{\varepsilon}{2}\}$를 생각하자. $1/q\ge\varepsilon/2\iff q\le 2/\varepsilon$이므로 $S_\varepsilon$는 **유한집합**이다(원소 개수를 $N$이라 하자).
분할 $P$를 잡되, $S_\varepsilon$의 각 점을 길이 $<\frac{\varepsilon}{2N}$인 부분구간들로 덮고, 나머지 부분구간에는 $S_\varepsilon$의 점이 없게 하자.
그러면 $S_\varepsilon$와 만나는 구간들의 기여는 $\le 1\cdot N\cdot\frac{\varepsilon}{2N}=\frac{\varepsilon}{2}$(점 하나가 경계에 있으면 최대 $2$구간이므로 길이를 $\frac{\varepsilon}{4N}$로 잡으면 확실), 나머지 구간에서는 $M_i<\frac{\varepsilon}{2}$이므로 기여는 $<\frac{\varepsilon}{2}\cdot 1=\frac{\varepsilon}{2}$.
합하면 $U(T,P)<\varepsilon$. 따라서 $T\in\mathcal R[0,1]$이고 $\int_0^1 T=0$이다.`,
      },
      {
        title: '적분의 평균값 정리 활용',
        problem: M`$\displaystyle\lim_{n\to\infty}\int_0^1 \frac{x^n}{1+x}\,dx=0$임을 적분의 제1평균값 정리(또는 비교 부등식)로 보이고, $\displaystyle\lim_{n\to\infty}n\int_0^1 \frac{x^n}{1+x}\,dx=\frac12$임을 구하여라.`,
        solution: M`
1. $0\le\frac{x^n}{1+x}\le x^n$이므로 $0\le\int_0^1 \frac{x^n}{1+x}\,dx\le\int_0^1 x^n\,dx=\frac{1}{n+1}\to 0$.
2. 부분적분을 쓰자: $u=\frac{1}{1+x}$, $dv=x^n\,dx$로 두면
$$n\int_0^1\frac{x^n}{1+x}\,dx=\frac{n}{n+1}\left[\frac{x^{n+1}}{1+x}\right]_0^1+\frac{n}{n+1}\int_0^1\frac{x^{n+1}}{(1+x)^2}\,dx.$$
첫 항은 $\frac{n}{n+1}\cdot\frac12\to\frac12$. 둘째 항의 적분은 $0\le\int_0^1\frac{x^{n+1}}{(1+x)^2}\,dx\le\int_0^1 x^{n+1}\,dx=\frac{1}{n+2}\to 0$.
따라서 극한은 $\frac12$이다.`,
      },
      {
        title: M`디리클레 적분 $\int_1^\infty \frac{\sin x}{x}\,dx$의 조건수렴`,
        problem: M`$\displaystyle\int_1^\infty \frac{\sin x}{x}\,dx$는 수렴하지만 절대수렴하지는 않음을 증명하여라.`,
        solution: M`
**수렴성:** $f(x)=\frac1x$는 $[1,\infty)$에서 $C^1$이고 단조감소하며 $0$으로 수렴한다. $g(x)=\sin x$는 $\left|\int_1^R \sin t\,dt\right|=|\cos 1-\cos R|\le 2$로 유계다. 디리클레 판정법에 의해 $\int_1^\infty\frac{\sin x}{x}\,dx$는 수렴한다.

**절대발산:** 각 $k\in\mathbb N$에 대해 구간 $[k\pi,(k+1)\pi]$에서
$$\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx\ge\frac{1}{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx=\frac{2}{(k+1)\pi}.$$
따라서
$$\int_\pi^{(N+1)\pi}\frac{|\sin x|}{x}\,dx\ge\frac{2}{\pi}\sum_{k=1}^N\frac{1}{k+1}\to\infty\quad(N\to\infty).$$
조화급수가 발산하므로 절대수렴하지 않는다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`다르부 합으로 $\int_0^1 x^2\,dx$ 직접 계산`,
        problem: M`균등분할 $P_n=\{0,\frac1n,\frac2n,\dots,1\}$에 대해 $f(x)=x^2$의 상합 $U(f,P_n)$과 하합 $L(f,P_n)$을 구하고, $\int_0^1 x^2\,dx=\frac13$임을 보여라.`,
        answer: M`$U(f,P_n)=\dfrac{(n+1)(2n+1)}{6n^2}$, $L(f,P_n)=\dfrac{(n-1)(2n-1)}{6n^2}$, 적분값 $\dfrac13$`,
        solution: M`
$f(x)=x^2$은 $[0,1]$에서 증가하므로 $M_k=(k/n)^2$, $m_k=((k-1)/n)^2$, $\Delta x_k=\frac1n$.
$$U(f,P_n)=\frac{1}{n^3}\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6n^3}=\frac{(n+1)(2n+1)}{6n^2}\to\frac13,$$
$$L(f,P_n)=\frac{1}{n^3}\sum_{k=0}^{n-1} k^2=\frac{(n-1)(2n-1)}{6n^2}\to\frac13.$$
$U(f,P_n)-L(f,P_n)=\frac1n\to 0$이므로 $f\in\mathcal R[0,1]$이고 $\int_0^1 x^2\,dx=\frac13$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`단조함수의 리만 적분가능성`,
        problem: M`$f:[a,b]\to\mathbb R$가 단조증가함수이면 $f\in\mathcal R[a,b]$임을 다르부 $\varepsilon$-판정법으로 증명하여라.`,
        solution: M`
$f(a)=f(b)$이면 상수함수이므로 자명하다. $f(b)>f(a)$라 하자.
균등분할 $P_n$ ($\Delta x_i=\frac{b-a}{n}$)을 잡으면 $f$가 증가하므로 $M_i=f(x_i)$, $m_i=f(x_{i-1})$.
따라서 망원합이 된다:
$$U(f,P_n)-L(f,P_n)=\frac{b-a}{n}\sum_{i=1}^n (f(x_i)-f(x_{i-1}))=\frac{(b-a)(f(b)-f(a))}{n}.$$
임의의 $\varepsilon>0$에 대해 $n>\frac{(b-a)(f(b)-f(a))}{\varepsilon}$을 잡으면 $U(f,P_n)-L(f,P_n)<\varepsilon$. 다르부 $\varepsilon$-판정법으로 $f\in\mathcal R[a,b]$.`,
      },
      {
        difficulty: 1,
        title: M`적분 상·하한에 변수가 있는 함수의 미분`,
        problem: M`$G(x)=\displaystyle\int_{x^2}^{x^3}\sin(t^2)\,dt$의 도함수 $G'(x)$를 구하여라.`,
        answer: M`$G'(x)=3x^2\sin(x^6)-2x\sin(x^4)$`,
        solution: M`
$F(u)=\int_0^u \sin(t^2)\,dt$라 두면 피적분함수가 연속이므로 FTC I에 의해 $F'(u)=\sin(u^2)$.
$G(x)=F(x^3)-F(x^2)$이므로 연쇄법칙에 의해
$$G'(x)=F'(x^3)\cdot 3x^2-F'(x^2)\cdot 2x=3x^2\sin(x^6)-2x\sin(x^4).$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유한 개의 점 변경과 리만 적분`,
        problem: M`$f\in\mathcal R[a,b]$이고 $g:[a,b]\to\mathbb R$가 유한 개의 점을 제외하고 $g(x)=f(x)$이면 $g\in\mathcal R[a,b]$이고 $\int_a^b g=\int_a^b f$임을 증명하여라.`,
        solution: M`
선형성에 의해 $h=g-f$가 한 점 $c\in[a,b]$에서만 $h(c)=K\ne 0$이고 나머지에서 $0$일 때 $\int_a^b h=0$임을 보이면 충분하다(유한 개의 점은 귀납법).
$K>0$이라 가정하자($K<0$은 $-h$에 적용). 모든 부분구간에 $h=0$인 점이 있으므로 $L(h,P)=0$.
$c$를 포함하는 부분구간은 많아야 두 개이므로, 임의의 $\varepsilon>0$에 대해 $c$와 인접한 부분구간의 길이를 $\frac{\varepsilon}{2K}$보다 작게 분할 $P$를 잡으면
$$0\le U(h,P)\le K\cdot 2\cdot\frac{\varepsilon}{2K}=\varepsilon.$$
따라서 $h\in\mathcal R[a,b]$이고 $\int_a^b h=0$, 즉 $g=f+h\in\mathcal R[a,b]$이고 $\int_a^b g=\int_a^b f$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$f\in\mathcal R[a,b] \implies |f|\in\mathcal R[a,b]$`,
        problem: M`$f\in\mathcal R[a,b]$이면 $|f|\in\mathcal R[a,b]$이고 $\left|\int_a^b f\right|\le\int_a^b|f|$임을 증명하여라. 역은 거짓임을 반례로 보여라.`,
        hint: M`부분구간 위에서 $\sup|f|-\inf|f|\le \sup f-\inf f$를 보이자.`,
        solution: M`
임의의 부분구간 $I_i$ 위 두 점 $x,y$에 대해 삼각부등식으로 $||f(x)|-|f(y)||\le |f(x)-f(y)|\le M_i(f)-m_i(f)$.
$x,y\in I_i$에 대해 상한을 취하면 $M_i(|f|)-m_i(|f|)\le M_i(f)-m_i(f)$.
따라서 모든 분할 $P$에서 $U(|f|,P)-L(|f|,P)\le U(f,P)-L(f,P)$. 다르부 $\varepsilon$-판정법으로 $|f|\in\mathcal R[a,b]$.
$-|f|\le f\le |f|$이므로 적분의 단조성으로 $-\int_a^b|f|\le\int_a^b f\le\int_a^b|f|$, 즉 $\left|\int_a^b f\right|\le\int_a^b|f|$.
역의 반례: $f(x)=1$ ($x\in\mathbb Q$), $-1$ ($x\notin\mathbb Q$). $|f|\equiv 1\in\mathcal R[0,1]$이지만 $f\notin\mathcal R[0,1]$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`리만합으로 수열의 극한 계산`,
        problem: M`다음 두 극한을 정적분으로 바꾸어 구하여라. (1) $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n \frac{n}{n^2+k^2}$, (2) $\displaystyle\lim_{n\to\infty}\left(\frac{(2n)!}{n!\,n^n}\right)^{1/n}$.`,
        answer: M`(1) $\dfrac{\pi}{4}$, (2) $\dfrac{4}{e}$`,
        solution: M`
(1) $\sum_{k=1}^n\frac{n}{n^2+k^2}=\frac1n\sum_{k=1}^n\frac{1}{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=[\arctan x]_0^1=\frac{\pi}{4}$.

(2) $a_n=\left(\prod_{k=1}^n\frac{n+k}{n}\right)^{1/n}$에 자연로그를 취하면
$$\ln a_n=\frac1n\sum_{k=1}^n\ln\left(1+\frac{k}{n}\right)\to\int_0^1\ln(1+x)\,dx=[(1+x)\ln(1+x)-x]_0^1=2\ln 2-1=\ln\frac{4}{e}.$$
따라서 $\lim_{n\to\infty}a_n=\frac{4}{e}$.`,
      },
      {
        difficulty: 2,
        title: M`특이적분의 수렴 범위 판정`,
        problem: M`$q>0$일 때 특이적분 $\displaystyle\int_0^\infty\frac{dx}{x^p(1+x^q)}$가 수렴하기 위한 실수 $p$의 필요충분조건을 구하여라.`,
        answer: M`$1-q<p<1$`,
        solution: M`
$x=1$에서 적분을 둘로 나눈다: $I_1=\int_0^1\frac{dx}{x^p(1+x^q)}$, $I_2=\int_1^\infty\frac{dx}{x^p(1+x^q)}$.
- $[0,1]$에서 $1\le 1+x^q\le 2$이므로 $\frac{1}{2x^p}\le \frac{1}{x^p(1+x^q)}\le\frac{1}{x^p}$. 비교판정법으로 $I_1$ 수렴 $\iff \int_0^1 x^{-p}\,dx$ 수렴 $\iff p<1$.
- $[1,\infty)$에서 $x^q\le 1+x^q\le 2x^q$이므로 $\frac{1}{2x^{p+q}}\le \frac{1}{x^p(1+x^q)}\le\frac{1}{x^{p+q}}$. 비교판정법으로 $I_2$ 수렴 $\iff p+q>1\iff p>1-q$.
따라서 전체 적분이 수렴할 필요충분조건은 $1-q<p<1$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`음이 아닌 연속함수의 적분이 $0$이면 항등적으로 $0$`,
        problem: M`$f\in C[a,b]$가 모든 $x\in[a,b]$에서 $f(x)\ge 0$이고 $\int_a^b f(x)\,dx=0$이면 $f\equiv 0$임을 증명하여라. 연속 가정이 빠지면 어떻게 되는가?`,
        solution: M`
만약 어떤 $c\in[a,b]$에서 $f(c)>0$이라 하자. 연속성에 의해 $\delta>0$이 존재하여 $[a,b]\cap[c-\delta,c+\delta]$에 포함되는 길이 $L>0$인 닫힌 구간 $J$ 위에서 모든 $x\in J$에 대해 $f(x)>\frac{f(c)}{2}$이다.
$f\ge 0$이므로
$$\int_a^b f(x)\,dx\ge\int_J f(x)\,dx\ge\frac{f(c)}{2}\cdot L>0,$$
모순이다. 따라서 모든 $x\in[a,b]$에서 $f(x)=0$.
연속 가정이 빠지면 거짓: 한 점에서만 $1$이고 나머지에서 $0$인 함수(또는 토마에 함수)는 음이 아니고 적분이 $0$이지만 항등적으로 $0$은 아니다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`리만 적분가능 함수의 곱도 적분가능`,
        problem: M`$f,g\in\mathcal R[a,b]$이면 먼저 $f^2\in\mathcal R[a,b]$임을 보이고, 이를 이용해 $fg\in\mathcal R[a,b]$임을 증명하여라.`,
        hint: M`$|f(x)|\le K$일 때 $|f(x)^2-f(y)^2|\le 2K|f(x)-f(y)|$, 그리고 $fg=\frac14((f+g)^2-(f-g)^2)$.`,
        solution: M`
$f$는 유계이므로 $|f(x)|\le K$인 $K>0$이 있다. 부분구간 $I_i$ 위 임의의 $x,y$에 대해
$$|f(x)^2-f(y)^2|=|f(x)+f(y)||f(x)-f(y)|\le 2K(M_i(f)-m_i(f)).$$
$x,y\in I_i$에 대해 상한을 취하면 $M_i(f^2)-m_i(f^2)\le 2K(M_i(f)-m_i(f))$.
따라서 임의의 분할 $P$에 대해 $U(f^2,P)-L(f^2,P)\le 2K(U(f,P)-L(f,P))$. 다르부 $\varepsilon$-판정법으로 $f^2\in\mathcal R[a,b]$.
이제 $f,g\in\mathcal R[a,b]$이면 $f+g,\ f-g\in\mathcal R[a,b]$이므로 $(f+g)^2,\ (f-g)^2\in\mathcal R[a,b]$.
따라서 $fg=\frac14\left((f+g)^2-(f-g)^2\right)\in\mathcal R[a,b]$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`적분의 코시-슈바르츠 부등식`,
        problem: M`$f,g\in\mathcal R[a,b]$에 대해 $\left(\int_a^b f(x)g(x)\,dx\right)^2\le\left(\int_a^b f(x)^2\,dx\right)\left(\int_a^b g(x)^2\,dx\right)$를 증명하고, $h>0$ 연속일 때 $\left(\int_a^b h\right)\left(\int_a^b \frac1h\right)\ge(b-a)^2$임을 보여라.`,
        solution: M`
임의의 실수 $t$에 대해 $(f(x)+tg(x))^2\ge 0$이므로
$$0\le\int_a^b(f(x)+tg(x))^2\,dx=t^2\int_a^b g^2+2t\int_a^b fg+\int_a^b f^2.$$
$\int_a^b g^2=0$이면 $t\to\pm\infty$에서 $2t\int_a^b fg+\int_a^b f^2\ge 0$이 모든 $t$에서 성립해야 하므로 $\int_a^b fg=0$, 부등식 성립.
$\int_a^b g^2>0$이면 $t$에 대한 이차식이 항상 $\ge 0$이므로 판별식 $\Delta/4\le 0$, 즉
$$\left(\int_a^b fg\right)^2\le\left(\int_a^b f^2\right)\left(\int_a^b g^2\right).$$
응용: $f=\sqrt{h}$, $g=\frac{1}{\sqrt{h}}$를 대입하면 $(b-a)^2=\left(\int_a^b 1\,dx\right)^2\le\left(\int_a^b h\right)\left(\int_a^b\frac1h\right)$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`프레넬(Fresnel) 적분의 수렴성`,
        problem: M`피적분함수가 $0$으로 수렴하지 않는데도 특이적분 $\displaystyle\int_0^\infty \sin(x^2)\,dx$가 수렴함을 증명하여라.`,
        hint: M`$[0,1]$과 $[1,\infty)$로 나누고 $[1,\infty)$에서 $t=x^2$로 치환하자.`,
        solution: M`
$\int_0^1 \sin(x^2)\,dx$는 연속함수의 유한구간 적분이므로 유한하다.
$[1,R]$에서 $t=x^2$ ($dx=\frac{dt}{2\sqrt{t}}$)로 치환하면
$$\int_1^R \sin(x^2)\,dx=\frac12\int_1^{R^2}\frac{\sin t}{\sqrt{t}}\,dt.$$
$f(t)=t^{-1/2}$는 $[1,\infty)$에서 $C^1$이고 단조감소하며 $0$으로 수렴하고, $g(t)=\sin t$의 부정적분은 유계다.
디리클레 판정법에 의해 $\int_1^\infty\frac{\sin t}{\sqrt{t}}\,dt$가 수렴하므로 $\int_0^\infty\sin(x^2)\,dx$도 수렴한다. (급수와 달리 특이적분은 $f(x)\to 0$ 없이도 수렴할 수 있다!)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`적분의 제2평균값 정리 (보네 정리)`,
        problem: M`$f\in C[a,b]$이고 $g\in C^1[a,b]$가 단조증가하며 $g(x)\ge 0$이면, 어떤 $\xi\in[a,b]$가 존재하여 $\displaystyle\int_a^b f(x)g(x)\,dx=g(b)\int_\xi^b f(x)\,dx$임을 증명하여라.`,
        hint: M`$F(x)=\int_x^b f(t)\,dt$로 두고 부분적분한 뒤 $F$의 최댓값·최솟값으로 끼워 넣자.`,
        solution: M`
$F(x)=\int_x^b f(t)\,dt$로 두면 $F\in C^1[a,b]$, $F(b)=0$, $F'(x)=-f(x)$다. 부분적분으로
$$\int_a^b f(x)g(x)\,dx=-\int_a^b F'(x)g(x)\,dx=[-F(x)g(x)]_a^b+\int_a^b F(x)g'(x)\,dx=g(a)F(a)+\int_a^b F(x)g'(x)\,dx.$$
$m=\min_{[a,b]}F$, $M=\max_{[a,b]}F$라 하자. $g(a)\ge 0$이고 $g'(x)\ge 0$이므로
$$m\left(g(a)+\int_a^b g'(x)\,dx\right)\le g(a)F(a)+\int_a^b F(x)g'(x)\,dx\le M\left(g(a)+\int_a^b g'(x)\,dx\right).$$
FTC II로 $g(a)+\int_a^b g'(x)\,dx=g(b)$이므로 $m g(b)\le\int_a^b f(x)g(x)\,dx\le M g(b)$.
$g(b)=0$이면 $g\equiv 0$이므로 임의의 $\xi$에서 성립한다. $g(b)>0$이면 $m\le\frac{1}{g(b)}\int_a^b fg\le M$이고, $F$가 연속이므로 사잇값 정리에 의해 $F(\xi)=\frac{1}{g(b)}\int_a^b fg$인 $\xi\in[a,b]$가 존재한다.`,
      },
    ],
  },

  // ==================================================================
  // 3. 상극한·하극한과 급수의 수렴 판정
  // ==================================================================
  {
    id: 'u-limsup',
    title: '상극한·하극한과 급수의 수렴 판정',
    summary: 'limsup·liminf의 정의와 특성화, 코시 급수판정, 근·비율 판정법, 아벨 부분합과 디리클레·아벨 판정법, 리만 재배열 정리.',
    easy: M`수열이 진동해서 극한이 없을 때도 "어디까지 치솟고 어디까지 내려앉는가"는 언제나 말할 수 있다. 그게 바로 **상극한($\limsup$)**과 **하극한($\liminf$)**이다.

- **$\limsup$와 $\liminf$:** $n$번째 이후 꼬리들의 최댓값(상한)이 내려가며 수렴하는 곳이 $\limsup$, 최솟값(하한)이 올라가며 수렴하는 곳이 $\liminf$다. 수열이 수렴한다는 건 이 천장과 바닥이 한 점에서 만난다는 뜻이다.
- **근판정법 vs 비율판정법:** 둘 다 기하급수와 비교하는 판정법이지만, $\limsup$를 쓰는 코시 근판정법이 비율판정법보다 본질적으로 더 강하다.
- **아벨 부분합:** 부분적분의 수열 버전이다. 진동하는 급수($\sum\frac{\sin n\theta}{n}$ 등)의 수렴을 잡는 핵심 도구다.
- **리만 재배열 정리:** 절대수렴하지 않는 조건수렴 급수는 항의 순서만 바꾸면 **내가 원하는 어떤 실수 값으로도** 합을 바꿀 수 있다!`,
    concept: M`
**상극한과 하극한.** 실수열 $(a_n)$에 대해 꼬리 상한 $u_n=\sup_{k\ge n}a_k$는 단조감소하고, 꼬리 하한 $l_n=\inf_{k\ge n}a_k$는 단조증가하므로 확장실수 $[-\infty,\infty]$에서 극한이 항상 존재한다:
$$\limsup_{n\to\infty}a_n=\lim_{n\to\infty}\sup_{k\ge n}a_k=\inf_{n\ge 1}\sup_{k\ge n}a_k,\qquad \liminf_{n\to\infty}a_n=\lim_{n\to\infty}\inf_{k\ge n}a_k=\sup_{n\ge 1}\inf_{k\ge n}a_k.$$
- **집적값(부분수열 극한) 특성화:** $S$를 $(a_n)$의 부분수열 극한들(확장실수 포함)의 집합이라 하면 $S\ne\varnothing$이고 $\limsup a_n=\max S$, $\liminf a_n=\min S$.
- **$\varepsilon$-특성화:** $L=\limsup a_n\in\mathbb R \iff$ 모든 $\varepsilon>0$에 대해 (i) 충분히 큰 모든 $n$에서 $a_n<L+\varepsilon$, (ii) 무한히 많은 $n$에서 $a_n>L-\varepsilon$.
- **수렴 판정:** $\lim a_n=L\in\mathbb R \iff \limsup a_n=\liminf a_n=L$.

**급수의 수렴과 절대·조건수렴.** 부분합 $s_N=\sum_{n=1}^N a_n$의 수렴이 급수 $\sum a_n$의 수렴이다.
- **코시 판정법:** $\sum a_n$ 수렴 $\iff \forall\varepsilon>0\ \exists N\ \forall m\ge n\ge N:\ \left|\sum_{k=n}^m a_k\right|<\varepsilon$. 특히 수렴하면 $a_n\to 0$.
- **절대수렴과 조건수렴:** $\sum|a_n|<\infty$이면 **절대수렴**(항상 수렴하며, 임의로 재배열해도 같은 합). $\sum a_n$은 수렴하지만 $\sum|a_n|=\infty$이면 **조건수렴**.

**근판정법(코시-아다마르)과 비율판정법.**
- **근판정법:** $\alpha=\limsup_{n\to\infty}|a_n|^{1/n}$일 때, $\alpha<1\implies$ 절대수렴, $\alpha>1\implies$ 발산, $\alpha=1\implies$ 판정 불가. 멱급수 $\sum a_n x^n$의 수렴반경은 $R=1/\alpha$.
- **비율판정법:** $a_n\ne 0$일 때 $\limsup\left|\frac{a_{n+1}}{a_n}\right|<1\implies$ 절대수렴, $\liminf\left|\frac{a_{n+1}}{a_n}\right|>1\implies$ 발산.
- **힘의 비교:** 항상 $\liminf\left|\frac{a_{n+1}}{a_n}\right|\le\liminf|a_n|^{1/n}\le\limsup|a_n|^{1/n}\le\limsup\left|\frac{a_{n+1}}{a_n}\right|$이므로, 비율판정법이 결론을 내리면 근판정법도 반드시 같은 결론을 내린다(역은 거짓).

**아벨 부분합과 디리클레·아벨 판정법.** $A_n=\sum_{k=1}^n a_k$ ($A_0=0$)일 때 **아벨 부분합 공식**:
$$\sum_{k=m}^n a_k b_k = A_n b_n - A_{m-1}b_m + \sum_{k=m}^{n-1} A_k(b_k-b_{k+1}).$$
- **디리클레 판정법:** 부분합 $(A_n)$이 유계이고 $b_n\downarrow 0$이면 $\sum a_n b_n$은 수렴한다. (라이프니츠 교대급수 판정법은 $a_n=(-1)^n$인 특수 경우.)
- **아벨 판정법:** $\sum a_n$이 수렴하고 $(b_n)$이 단조유계이면 $\sum a_n b_n$은 수렴한다.

**리만 재배열 정리.** $\sum a_n$이 조건수렴하면, 임의의 확장실수 $L\in[-\infty,\infty]$에 대해 합이 $L$이 되도록 하는 재배열 $\sum a_{\sigma(n)}$이 존재한다(진동 발산도 가능).
`,
    proofs: [
      {
        title: M`$\limsup$의 $\varepsilon$-특성화와 수열 수렴 동치`,
        statement: M`유계수열 $(a_n)$에 대해 $L=\limsup a_n$일 필요충분조건은 모든 $\varepsilon>0$에 대해 (i) $a_n<L+\varepsilon$이 결국 성립하고, (ii) $a_n>L-\varepsilon$인 $n$이 무한히 많은 것이다. 또한 $(a_n)$이 $L$로 수렴할 필요충분조건은 $\limsup a_n=\liminf a_n=L$이다.`,
        proof: M`
$u_n=\sup_{k\ge n}a_k$라 두면 $u_n\downarrow L$.
($\Rightarrow$) 임의의 $\varepsilon>0$에 대해 $u_n\to L$이므로 $N$이 있어 $n\ge N\implies L\le u_n<L+\varepsilon$. 그러면 모든 $k\ge N$에서 $a_k\le u_N<L+\varepsilon$ — (i) 성립.
또한 임의의 $n$에 대해 $u_n\ge L>L-\varepsilon$이므로 상한의 정의상 $a_k>L-\varepsilon$인 $k\ge n$이 존재한다. $n$을 계속 키우면 이러한 $k$가 무한히 많다 — (ii) 성립.

($\Leftarrow$) (i)에 의해 $k\ge N\implies a_k<L+\varepsilon$이므로 $u_N\le L+\varepsilon$, 따라서 $\limsup a_n\le L+\varepsilon$.
(ii)에 의해 모든 $n$에 대해 $k\ge n$이 있어 $a_k>L-\varepsilon$이므로 $u_n\ge L-\varepsilon$, 따라서 $\limsup a_n\ge L-\varepsilon$.
$\varepsilon>0$이 임의이므로 $\limsup a_n=L$.

**수렴 동치:** $a_n\to L$이면 $\varepsilon$-특성화가 $\limsup,\liminf$ 둘 다에 대해 성립하므로 둘 다 $L$. 반대로 $\limsup a_n=\liminf a_n=L$이면 임의의 $\varepsilon>0$에 대해 $a_n<L+\varepsilon$이 $n\ge N_1$에서, $a_n>L-\varepsilon$이 $n\ge N_2$에서 성립하므로 $n\ge\max(N_1,N_2)$에서 $|a_n-L|<\varepsilon$.`,
      },
      {
        title: '코시 근판정법',
        statement: M`$\alpha=\limsup_{n\to\infty}|a_n|^{1/n}$일 때, $\alpha<1$이면 $\sum a_n$은 절대수렴하고, $\alpha>1$이면 발산한다.`,
        proof: M`
**$\alpha<1$인 경우:** $\alpha<r<1$인 $r$을 고르자. $\limsup$의 $\varepsilon$-특성화에 의해 어떤 $N$ 이후 모든 $n\ge N$에서 $|a_n|^{1/n}<r$, 즉 $|a_n|<r^n$이다.
$0<r<1$이므로 기하급수 $\sum_{n=N}^\infty r^n$이 수렴하고, 비교판정법에 의해 $\sum|a_n|$이 수렴한다.

**$\alpha>1$인 경우:** $\limsup|a_n|^{1/n}>1$이므로 무한히 많은 $n$에 대해 $|a_n|^{1/n}>1$, 즉 $|a_n|>1$이다.
따라서 일반항 $a_n$이 $0$으로 수렴하지 않으므로 $\sum a_n$은 발산한다.`,
      },
      {
        title: '아벨 부분합 공식과 디리클레 판정법',
        statement: M`$A_n=\sum_{k=1}^n a_k$가 $|A_n|\le M$으로 유계이고 $b_n\downarrow 0$이면 $\sum_{n=1}^\infty a_n b_n$은 수렴한다.`,
        proof: M`
**아벨 부분합:** $a_k=A_k-A_{k-1}$ ($A_0=0$)을 대입해 재배치하면
$$\begin{aligned}
\sum_{k=m}^n a_k b_k &= \sum_{k=m}^n (A_k-A_{k-1})b_k = \sum_{k=m}^n A_k b_k - \sum_{k=m-1}^{n-1} A_k b_{k+1} \\
&= A_n b_n - A_{m-1}b_m + \sum_{k=m}^{n-1} A_k(b_k-b_{k+1}).
\end{aligned}$$
**디리클레 판정법:** $b_k\ge b_{k+1}\ge 0$이고 $|A_k|\le M$이므로 삼각부등식과 망원합으로
$$\left|\sum_{k=m}^n a_k b_k\right|\le M b_n + M b_m + M\sum_{k=m}^{n-1}(b_k-b_{k+1})=M b_n + M b_m + M(b_m-b_n)=2M b_m.$$
$b_m\to 0$이므로 임의의 $\varepsilon>0$에 대해 $N$을 $m\ge N\implies 2M b_m<\varepsilon$이 되게 잡으면 코시 판정법에 의해 $\sum a_n b_n$은 수렴한다.`,
      },
      {
        title: '리만 재배열 정리',
        statement: M`$\sum a_n$이 조건수렴하면, 임의의 $L\in\mathbb R$에 대해 $\sum a_{\sigma(n)}=L$이 되는 전단사 $\sigma:\mathbb N\to\mathbb N$이 존재한다.`,
        proof: M`
양의 항(및 $0$)만 순서대로 모은 수열을 $(p_k)$ ($p_k\ge 0$), 음의 항의 절댓값만 모은 수열을 $(q_k)$ ($q_k>0$)라 하자.
$p_k$와 $q_k$는 모두 $0$으로 수렴하고($a_n\to 0$), **$\sum p_k=\infty$이면서 $\sum q_k=\infty$**이다.
(만약 둘 다 유한하면 $\sum|a_n|=\sum p_k+\sum q_k<\infty$로 모순; 하나만 유한하면 $\sum a_n$이 $\pm\infty$로 발산해 모순.)

이제 목표값 $L$을 향해 탐욕적으로 항을 고른다:
1. $p_1,p_2,\dots,p_{n_1}$을 순서대로 더해 부분합이 처음으로 $L$을 **초과**할 때 멈춘다($\sum p_k=\infty$이므로 가능).
2. 거기에 $-q_1,\dots,-q_{m_1}$을 순서대로 더해 부분합이 처음으로 $L$ **미만**이 될 때 멈춘다($\sum q_k=\infty$이므로 가능).
3. 남은 $p_k$로 다시 $L$을 처음으로 초과하게 만들고, 남은 $-q_k$로 다시 $L$ 미만이 되게 하는 과정을 무한히 반복한다.

모든 $p_k$와 $q_k$는 한 번씩 빠짐없이 쓰이므로 정당한 재배열이다.
방향이 바뀔 때마다 부분합과 $L$의 차이는 직전에 더한 항의 절댓값($p_{n_j}$ 또는 $q_{m_j}$) 이하이고, 두 전환점 사이의 부분합은 단조롭게 움직이므로 양쪽 끝점 사이에 놓인다.
$p_k\to 0,\ q_k\to 0$이므로 재배열된 부분합은 $L$로 수렴한다.`,
      },
    ],
    examples: [
      {
        title: M`진동 수열의 $\limsup$와 $\liminf$`,
        problem: M`$a_n=(-1)^n\left(2-\frac1n\right)+\sin\left(\frac{n\pi}{2}\right)$의 모든 부분수열 극한과 $\limsup a_n,\ \liminf a_n$을 구하여라.`,
        solution: M`
$n$을 $4$로 나눈 나머지에 따라 $4$개의 부분수열로 나누어 보자:
- $n=4k$: $a_{4k}=+(2-\frac{1}{4k})+0\to 2$.
- $n=4k+1$: $a_{4k+1}=-(2-\frac{1}{4k+1})+1\to -1$.
- $n=4k+2$: $a_{4k+2}=+(2-\frac{1}{4k+2})+0\to 2$.
- $n=4k+3$: $a_{4k+3}=-(2-\frac{1}{4k+3})-1\to -3$.
이 네 부분수열이 전체 자연수를 덮으므로 부분수열 극한 집합은 $\{-3,-1,2\}$뿐이다.
따라서 $\limsup_{n\to\infty}a_n=2$, $\liminf_{n\to\infty}a_n=-3$.`,
      },
      {
        title: '근판정법은 되지만 비율판정법은 실패하는 급수',
        problem: M`$a_{2k}=2^{-2k}$, $a_{2k+1}=3^{-(2k+1)}$ ($k=0,1,2,\dots$)에 대해 비율판정법은 판정 불가하지만 근판정법으로 $\sum a_n$의 수렴을 보일 수 있음을 확인하여라.`,
        solution: M`
**근판정법:** $n=2k>0$이면 $a_n^{1/n}=\frac12$, $n=2k+1$이면 $a_n^{1/n}=\frac13$.
따라서 $\limsup_{n\to\infty}a_n^{1/n}=\frac12<1$이므로 $\sum a_n$은 수렴한다.

**비율판정법:**
$$\frac{a_{2k+1}}{a_{2k}}=\frac{3^{-(2k+1)}}{2^{-2k}}=\frac13\left(\frac23\right)^{2k}\to 0,\qquad \frac{a_{2k+2}}{a_{2k+1}}=\frac{2^{-(2k+2)}}{3^{-(2k+1)}}=\frac34\left(\frac32\right)^{2k}\to\infty.$$
따라서 $\liminf\frac{a_{n+1}}{a_n}=0<1<\infty=\limsup\frac{a_{n+1}}{a_n}$이어서 비율판정법으로는 아무 결론도 못 내린다.`,
      },
      {
        title: '디리클레 판정법으로 푸리에형 급수 수렴 보이기',
        problem: M`$\theta\notin 2\pi\mathbb Z$일 때 $\displaystyle\sum_{n=1}^\infty \frac{\sin(n\theta)}{n}$과 $\displaystyle\sum_{n=1}^\infty \frac{\cos(n\theta)}{n}$이 수렴함을 증명하여라.`,
        solution: M`
$b_n=\frac1n\downarrow 0$이다. 이제 $A_N=\sum_{k=1}^N e^{ik\theta}$의 유계성을 보이자.
$\theta\notin 2\pi\mathbb Z$이므로 $e^{i\theta}\ne 1$이고, 등비급수 합 공식으로
$$|A_N|=\left|\frac{e^{i\theta}(1-e^{iN\theta})}{1-e^{i\theta}}\right|\le\frac{2}{|1-e^{i\theta}|}=\frac{1}{|\sin(\theta/2)|}.$$
실수부와 허수부 모두 같은 상계로 유계다:
$$\left|\sum_{k=1}^N \cos(k\theta)\right|\le\frac{1}{|\sin(\theta/2)|},\qquad \left|\sum_{k=1}^N \sin(k\theta)\right|\le\frac{1}{|\sin(\theta/2)|}.$$
디리클레 판정법에 의해 두 급수 모두 수렴한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 수열의 $\limsup, \liminf$ 계산`,
        problem: M`(1) $a_n=(-1)^n\dfrac{2n+1}{n+1}$, (2) $b_n=\cos\left(\dfrac{n\pi}{3}\right)+\dfrac{(-1)^n}{n}$의 $\limsup$과 $\liminf$를 구하여라.`,
        answer: M`(1) $\limsup=2,\ \liminf=-2$, (2) $\limsup=1,\ \liminf=-1$`,
        solution: M`
(1) 짝수 항은 $\frac{2n+1}{n+1}\to 2$, 홀수 항은 $-\frac{2n+1}{n+1}\to -2$. 따라서 $\limsup a_n=2$, $\liminf a_n=-2$.
(2) $\frac{(-1)^n}{n}\to 0$이고 $\cos\left(\frac{n\pi}{3}\right)$는 주기 $6$으로 $\left\{\frac12,-\frac12,-1,-\frac12,\frac12,1\right\}$을 반복한다. 따라서 부분수열 극한은 $\{-1,-\frac12,\frac12,1\}$이고 $\limsup b_n=1$, $\liminf b_n=-1$.`,
      },
      {
        difficulty: 1,
        title: M`근·비율 판정법 적용`,
        problem: M`다음 급수의 수렴·발산을 판정하여라. (1) $\displaystyle\sum_{n=1}^\infty \frac{n!}{n^n}$, (2) $\displaystyle\sum_{n=1}^\infty \left(\frac{n}{n+1}\right)^{n^2}$.`,
        answer: M`(1) 수렴, (2) 수렴`,
        solution: M`
(1) 비율판정법: $\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\left(\dfrac{n}{n+1}\right)^n=\dfrac{1}{(1+1/n)^n}\to\dfrac1e<1$. 따라서 수렴.
(2) 근판정법: $a_n^{1/n}=\left(\dfrac{n}{n+1}\right)^n\to\dfrac1e<1$. 따라서 수렴.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`상극한의 준가법성`,
        problem: M`유계수열 $(a_n),(b_n)$에 대해 $\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n$임을 증명하고, 등호가 성립하지 않는 예를 들어라.`,
        solution: M`
각 $n$에 대해 $k\ge n$이면 $a_k+b_k\le\sup_{j\ge n}a_j+\sup_{j\ge n}b_j$. 좌변에 $k\ge n$ 상한을 취하면
$$\sup_{k\ge n}(a_k+b_k)\le\sup_{j\ge n}a_j+\sup_{j\ge n}b_j.$$
$n\to\infty$ 극한을 취하면 $\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n$.
반례: $a_n=(-1)^n$, $b_n=(-1)^{n+1}$. $a_n+b_n=0$이므로 좌변은 $0$이지만, 우변은 $1+1=2$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`절대수렴 $\implies$ 수렴 및 재배열 불변성`,
        problem: M`$\sum|a_n|<\infty$이면 $\sum a_n$이 수렴하고, 임의의 전단사 $\sigma:\mathbb N\to\mathbb N$에 대해 $\sum a_{\sigma(n)}=\sum a_n$임을 증명하여라.`,
        solution: M`
**수렴성:** 삼각부등식으로 $\left|\sum_{k=n}^m a_k\right|\le\sum_{k=n}^m |a_k|$. $\sum|a_k|$가 코시 조건을 만족하므로 $\sum a_k$도 코시 조건을 만족해 수렴한다.
**재배열 불변:** $S=\sum_{k=1}^\infty a_k$라 하자. 임의의 $\varepsilon>0$에 대해 $\sum_{k=N+1}^\infty |a_k|<\frac{\varepsilon}{2}$이고 $\left|\sum_{k=1}^N a_k-S\right|<\frac{\varepsilon}{2}$인 $N$을 잡자.
$\sigma$가 전단사이므로 $\{1,\dots,N\}\subseteq\{\sigma(1),\dots,\sigma(M)\}$이 되는 $M$이 존재한다. 그러면 $m\ge M$일 때 $\sum_{j=1}^m a_{\sigma(j)}-\sum_{k=1}^N a_k$는 모두 인덱스 $>N$인 항들의 합이므로
$$\left|\sum_{j=1}^m a_{\sigma(j)}-S\right|\le\left|\sum_{k=1}^N a_k-S\right|+\sum_{k=N+1}^\infty|a_k|<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`교대 $p$-급수의 수렴 분류`,
        problem: M`실수 $p$의 값에 따라 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^p}$이 절대수렴·조건수렴·발산하는 범위를 분류하고 이유를 밝혀라.`,
        answer: M`$p>1$ 절대수렴, $0<p\le 1$ 조건수렴, $p\le 0$ 발산`,
        solution: M`
- $p>1$: $\sum\frac{1}{n^p}$이 수렴하므로 절대수렴.
- $0<p\le 1$: $\frac{1}{n^p}\downarrow 0$이므로 교대급수 판정법(디리클레 판정법)으로 수렴하지만, $\sum\frac{1}{n^p}=\infty$이므로 조건수렴.
- $p\le 0$: $\left|\frac{(-1)^{n-1}}{n^p}\right|=n^{-p}\ge 1\not\to 0$이므로 일반항 판정법에 의해 발산.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`코시 응집 판정법과 로그 급수`,
        problem: M`$a_n\downarrow 0$일 때 $\sum_{n=1}^\infty a_n$ 수렴 $\iff \sum_{k=0}^\infty 2^k a_{2^k}$ 수렴임을 증명하고, 이를 이용해 $\sum_{n=2}^\infty\frac{1}{n(\ln n)^p}$의 수렴 범위를 구하여라.`,
        answer: M`$p>1$일 때 수렴, $p\le 1$일 때 발산`,
        solution: M`
$a_n$이 단조감소하므로 각 $k\ge 0$에 대해 $2^k a_{2^{k+1}}\le\sum_{n=2^k}^{2^{k+1}-1}a_n\le 2^k a_{2^k}$.
부분합을 취하면
$$\frac12\sum_{k=1}^{m+1}2^k a_{2^k}\le\sum_{n=1}^{2^{m+1}-1}a_n\le\sum_{k=0}^m 2^k a_{2^k}.$$
음이 아닌 항의 급수이므로 부분합 유계성 동치에 의해 두 급수의 수렴성이 같다.
응용: $a_n=\frac{1}{n(\ln n)^p}$ ($n\ge 2$)은 $p>0$일 때 단조감소($p\le 0$이면 $\ge \frac1n$로 발산).
$$2^k a_{2^k}=\frac{2^k}{2^k(k\ln 2)^p}=\frac{1}{(\ln 2)^p}\cdot\frac{1}{k^p}$$
이므로 $p>1$일 때만 수렴한다.`,
      },
      {
        difficulty: 2,
        title: M`코시-아다마르 공식으로 수렴반경 구하기`,
        problem: M`다음 두 멱급수의 수렴반경 $R$을 구하여라. (1) $\displaystyle\sum_{n=0}^\infty \frac{(2n)!}{(n!)^2}x^n$, (2) $\displaystyle\sum_{n=1}^\infty 2^{(-1)^n n}x^n$.`,
        answer: M`(1) $R=\dfrac14$, (2) $R=\dfrac12$`,
        solution: M`
(1) $a_n=\frac{(2n)!}{(n!)^2}$에 대해 $\frac{a_{n+1}}{a_n}=\frac{(2n+2)(2n+1)}{(n+1)^2}=\frac{2(2n+1)}{n+1}\to 4$. 따라서 $R=\frac14$.
(2) $|a_n|^{1/n}=2^{(-1)^n}$은 짝수 $n$에서 $2$, 홀수 $n$에서 $\frac12$.
따라서 $\limsup_{n\to\infty}|a_n|^{1/n}=2$이고, 코시-아다마르 공식으로 $R=\frac12$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`아벨 판정법`,
        problem: M`$\sum_{n=1}^\infty a_n$이 수렴하고 $(b_n)$이 단조유계이면 $\sum_{n=1}^\infty a_n b_n$이 수렴함을 디리클레 판정법으로 증명하여라.`,
        hint: M`$b=\lim b_n$이라 두고 $c_n=b_n-b$ (또는 $b-b_n$)로 쓰자.`,
        solution: M`
$(b_n)$은 단조유계이므로 단조수렴정리에 의해 유한 극한 $b=\lim_{n\to\infty}b_n$을 가진다.
$(b_n)$이 단조감소라 하자(단조증가면 $-b_n$에 적용). 그러면 $c_n=b_n-b$는 $c_n\downarrow 0$이다.
또한 $\sum a_n$이 수렴하므로 부분합 $A_n=\sum_{k=1}^n a_k$는 유계다.
디리클레 판정법에 의해 $\sum a_n c_n$이 수렴하고, $\sum a_n b=b\sum a_n$도 수렴하므로
$$\sum_{n=1}^\infty a_n b_n=\sum_{n=1}^\infty a_n c_n + b\sum_{n=1}^\infty a_n$$
도 수렴한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`근-비율 부등식과 $\lim (n!)^{1/n}/n=1/e$`,
        problem: M`양수열 $(a_n)$에 대해 $\liminf\dfrac{a_{n+1}}{a_n}\le\liminf a_n^{1/n}\le\limsup a_n^{1/n}\le\limsup\dfrac{a_{n+1}}{a_n}$임을 증명하고, 이를 이용해 $\lim_{n\to\infty}\dfrac{(n!)^{1/n}}{n}=\dfrac1e$을 구하여라.`,
        hint: M`$\limsup\frac{a_{n+1}}{a_n}<\beta$이면 $n\ge N$에서 $a_n\le a_N \beta^{n-N}$.`,
        solution: M`
가장 오른쪽 부등식만 증명하면 나머지는 $1/a_n$에 적용해 얻는다. $L=\limsup\frac{a_{n+1}}{a_n}<\infty$라 하자($\infty$이면 자명).
임의의 $\beta>L$에 대해 $N$이 존재하여 $k\ge N\implies \frac{a_{k+1}}{a_k}<\beta$.
곱하면 모든 $n>N$에 대해 $a_n<a_N \beta^{n-N}=(a_N\beta^{-N})\beta^n$.
$1/n$제곱을 취하면 $a_n^{1/n}<(a_N\beta^{-N})^{1/n}\beta$. $n\to\infty$일 때 $(a_N\beta^{-N})^{1/n}\to 1$이므로 $\limsup a_n^{1/n}\le\beta$. $\beta>L$이 임의이므로 $\limsup a_n^{1/n}\le L$.

응용: $a_n=\frac{n!}{n^n}$이라 두면 $\frac{a_{n+1}}{a_n}=\left(\frac{n}{n+1}\right)^n\to\frac1e$.
위의 부등식에 의해 $\lim a_n^{1/n}=\lim\frac{(n!)^{1/n}}{n}=\frac1e$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`단조 수렴 급수의 꼬리 속도: $na_n\to 0$`,
        problem: M`$a_n\downarrow 0$이고 $\sum_{n=1}^\infty a_n$이 수렴하면 $\lim_{n\to\infty}na_n=0$임을 증명하여라. 역이 성립하지 않음을 반례로 보여라.`,
        hint: M`$\sum_{k=m+1}^{2m}a_k\ge m a_{2m}$을 쓰자.`,
        solution: M`
$\sum a_n$이 수렴하므로 코시 판정법에 의해 $\lim_{m\to\infty}\sum_{k=m+1}^{2m}a_k=0$이다.
$a_k$가 단조감소하므로 $0\le m a_{2m}\le\sum_{k=m+1}^{2m}a_k\to 0$, 따라서 $2m a_{2m}\to 0$.
홀수 항에 대해서는 $(2m+1)a_{2m+1}\le (2m+1)a_{2m}=\frac{2m+1}{2m}(2m a_{2m})\to 0$.
짝수·홀수 부분수열이 모두 $0$으로 수렴하므로 $n a_n\to 0$.
역의 반례: $a_n=\frac{1}{n\ln n}$ ($n\ge 2$)은 $n a_n=\frac{1}{\ln n}\to 0$이지만 $\sum a_n$은 발산한다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`교대조화급수의 구체적 재배열 합`,
        problem: M`교대조화급수 $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}=\ln 2$에서 양수 $2$개, 음수 $1$개씩 묶어 재배열한 급수
$$\left(1+\frac13-\frac12\right)+\left(\frac15+\frac17-\frac14\right)+\left(\frac19+\frac1{11}-\frac16\right)+\cdots$$
의 합이 $\dfrac32\ln 2$임을 증명하여라.`,
        hint: M`조화수 $H_m=\sum_{k=1}^m\frac1k$로 부분합 $S_{3n}$을 나타내고 $A_{2m}=H_{2m}-H_m\to\ln 2$를 쓰자.`,
        solution: M`
$H_m=\sum_{k=1}^m\frac1k$, $A_{2m}=\sum_{k=1}^{2m}\frac{(-1)^{k-1}}{k}=H_{2m}-2\sum_{j=1}^m\frac{1}{2j}=H_{2m}-H_m$이라 두면 $A_{2m}\to\ln 2$.
재배열 급수의 $3n$번째 부분합은 처음 $2n$개의 홀수 역수 합에서 처음 $n$개의 짝수 역수 합을 뺀 것이다:
$$S_{3n}=\sum_{k=1}^{2n}\frac{1}{2k-1}-\sum_{j=1}^n\frac{1}{2j}=\left(H_{4n}-\frac12 H_{2n}\right)-\frac12 H_n=(H_{4n}-H_{2n})+\frac12(H_{2n}-H_n)=A_{4n}+\frac12 A_{2n}.$$
$n\to\infty$이면 $S_{3n}\to\ln 2+\frac12\ln 2=\frac32\ln 2$.
또한 $S_{3n+1}-S_{3n}=\frac{1}{4n+1}\to 0$, $S_{3n+2}-S_{3n}=\frac{1}{4n+1}+\frac{1}{4n+3}\to 0$이므로 전체 부분합 $S_N\to\frac32\ln 2$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`체사로 평균의 $\limsup$·$\liminf$ 부등식`,
        problem: M`유계수열 $(a_n)$의 산술평균 $\sigma_n=\dfrac{1}{n}\sum_{k=1}^n a_k$에 대해 $\liminf a_n\le\liminf\sigma_n\le\limsup\sigma_n\le\limsup a_n$임을 증명하여라.`,
        hint: M`$k\ge N$에서 $a_k<L+\varepsilon$이 성립하도록 $N$을 고정하고 $\sigma_n$을 $k\le N$과 $k>N$으로 쪼개자.`,
        solution: M`
$\limsup\sigma_n\le\limsup a_n$만 보이면 $-a_n$에 적용해 왼쪽 부등식도 얻는다.
$L=\limsup a_n$이라 하자. 임의의 $\varepsilon>0$에 대해 $N$이 존재하여 $k>N\implies a_k<L+\varepsilon$.
그러면 $n>N$일 때
$$\sigma_n=\frac{1}{n}\sum_{k=1}^N a_k+\frac{1}{n}\sum_{k=N+1}^n a_k < \frac{1}{n}\sum_{k=1}^N a_k+\frac{n-N}{n}(L+\varepsilon).$$
$N$을 고정하고 $n\to\infty$ 상극한을 취하면 첫 항은 $0$, $\frac{n-N}{n}\to 1$이므로 $\limsup_{n\to\infty}\sigma_n\le L+\varepsilon$.
$\varepsilon>0$이 임의이므로 $\limsup\sigma_n\le L=\limsup a_n$. (따름정리: $a_n\to L\implies \sigma_n\to L$.)`,
      },
    ],
  },

  // ==================================================================
  // 4. 실수의 위상과 콤팩트 집합
  // ==================================================================
  {
    id: 'u-realtop',
    title: '실수의 위상과 콤팩트 집합',
    summary: '열린·닫힌집합·집적점·폐포·내부, 열린집합 구조 정리, 칸토어 집합, 하이네-보렐 정리, 연결집합=구간.',
    easy: M`구간 $(a,b)$와 $[a,b]$의 차이를 임의의 실수 부분집합으로 확장한 것이 **실수의 위상**이다.

- **열린집합과 닫힌집합:** 모든 점이 좌우로 여유 공간($\varepsilon$-근방)을 가지면 열린집합, 수렴하는 수열의 극한을 절대 바깥으로 놓치지 않으면 닫힌집합이다.
- **하이네-보렐 정리:** $\mathbb R$에서 "유계이고 닫혀 있다"는 것은 **어떤 무한 열린덮개를 씌워도 유한 개만으로 다 덮을 수 있다(콤팩트)**는 뜻과 정확히 같다. 최대·최소 정리와 균등연속의 진짜 원천이다.
- **칸토어 집합:** 구간 $[0,1]$에서 가운데 $1/3$을 끝없이 파내고 남은 먼지 같은 집합이다. 길이는 $0$이고 구간을 하나도 품지 못하지만, 놀랍게도 실수 전체와 같은 크기의 **비가산 집합**이다.
- **연결집합:** 두 동강으로 쪼갤 수 없는 $\mathbb R$의 부분집합은 오직 **구간**뿐이다.`,
    concept: M`
**열린집합, 닫힌집합, 내부·폐포·집적점.** $x\in\mathbb R$의 $\varepsilon$-근방은 $B(x,\varepsilon)=(x-\varepsilon,x+\varepsilon)$이다. 부분집합 $E\subseteq\mathbb R$에 대해:
- **열린집합(open):** 모든 $x\in E$에 대해 $B(x,\varepsilon)\subseteq E$인 $\varepsilon>0$이 존재. 임의의 합집합과 유한 교집합은 열린집합이다.
- **닫힌집합(closed):** 여집합 $E^c=\mathbb R\setminus E$가 열린집합. 동치로, $E$ 안의 모든 수렴수열의 극한이 $E$에 속한다. 임의의 교집합과 유한 합집합은 닫힌집합이다.
- **내부($E^\circ$):** $B(x,\varepsilon)\subseteq E$인 점(내점)들의 집합 ($E$에 포함된 최대 열린집합).
- **집적점($E'$):** 모든 $\varepsilon>0$에 대해 $(B(x,\varepsilon)\setminus\{x\})\cap E\ne\varnothing$인 점 $x$들의 집합. $E$가 닫혀 있을 필요충분조건은 $E'\subseteq E$다.
- **폐포($\overline E$):** $\overline E=E\cup E'$ ($E$를 포함하는 최소 닫힌집합). **경계** $\partial E=\overline E\setminus E^\circ$.

**$\mathbb R$의 열린집합 구조 정리.** 공집합이 아닌 모든 열린집합 $U\subseteq\mathbb R$는 많아야 가산 개의 **서로소 열린구간들의 합집합**으로 유일하게 표현된다.

**칸토어(Cantor) 집합 $C$.** $C_0=[0,1]$에서 시작해, $C_{n-1}$을 이루는 각 닫힌 구간의 가운데 열린 $1/3$을 제거해 $C_n$을 만들고 $C=\bigcap_{n=0}^\infty C_n$으로 정의한다.
- $C_n$은 길이 $3^{-n}$인 $2^n$개의 닫힌 구간들의 합집합이며 총 길이는 $(2/3)^n\to 0$.
- $C$는 **콤팩트**, **완전집합**(닫혀 있고 모든 점이 집적점: $C=C'$), **내부가 공집합**($C^\circ=\varnothing$), **총 길이(측도) $0$**, 그러면서 **$3$진 전개 $\{0,2\}^{\mathbb N}$에 대응되어 비가산**이다.

**콤팩트성과 하이네-보렐(Heine-Borel) 정리.** $K\subseteq\mathbb R$의 **열린덮개**는 $K\subseteq\bigcup_{\alpha\in A}U_\alpha$인 열린집합족 $\{U_\alpha\}$다. 모든 열린덮개가 유한 부분덮개를 가지면 $K$를 **콤팩트(compact)**라 한다.
- **하이네-보렐 정리:** $K\subseteq\mathbb R$에 대해 다음은 모두 동치다:
  1. $K$는 **콤팩트**(열린덮개 콤팩트)이다.
  2. $K$는 **유계이고 닫혀 있다**.
  3. $K$는 **수열 콤팩트**이다($K$ 안의 모든 수열이 $K$의 점으로 수렴하는 부분수열을 가진다).
- **연속상 정리:** $K$가 콤팩트이고 $f:K\to\mathbb R$가 연속이면 $f(K)$도 콤팩트다(최대·최소 정리의 본질).

**연결집합과 구간.** $E\subseteq\mathbb R$가 **비연결**이라는 것은 두 열린집합 $U,V$가 존재하여 $E\subseteq U\cup V$, $E\cap U\ne\varnothing$, $E\cap V\ne\varnothing$, $(E\cap U)\cap(E\cap V)=\varnothing$인 것이다. 그렇지 않으면 **연결(connected)**이라 한다.
- **정리:** $E\subseteq\mathbb R$가 연결집합 $\iff E$는 **구간**이다($x,y\in E,\ x<z<y\implies z\in E$). 연속함수는 연결집합을 연결집합으로 보내므로 사잇값 정리가 즉각 따라온다.
`,
    proofs: [
      {
        title: M`$\mathbb R$의 열린집합 구조 정리`,
        statement: M`공집합이 아닌 모든 열린집합 $U\subseteq\mathbb R$는 많아야 가산 개의 서로소 열린구간들의 합집합이다.`,
        proof: M`
각 $x\in U$에 대해 $x$를 포함하고 $U$ 안에 들어가는 열린구간들의 합집합
$$I_x=\bigcup\{(a,b): x\in(a,b)\subseteq U\}$$
을 생각하자. $U$가 열려 있으므로 $(a,b)$는 적어도 하나 존재하고, $I_x$는 $a_x=\inf\{a:(a,x]\subseteq U\}$, $b_x=\sup\{b:[x,b)\subseteq U\}$에 대해 열린구간 $(a_x,b_x)\subseteq U$이다(무한대 허용).

두 점 $x,y\in U$에 대해 $I_x\cap I_y\ne\varnothing$이면 $I_x\cup I_y$도 $x,y$를 모두 포함하는 $U$ 안의 열린구간이므로 최대성에 의해 $I_x=I_x\cup I_y=I_y$다. 따라서 서로 다른 $I_x$들은 쌍마다 서로소이고 $U=\bigcup_{x\in U}I_x$.

각 서로소 열린구간 $I$는 비어 있지 않으므로 유리수의 조밀성에 의해 유리수 $q_I\in I\cap\mathbb Q$를 하나씩 고를 수 있다. 구간들이 서로소이므로 대응 $I\mapsto q_I$는 단사이고, $\mathbb Q$가 가산이므로 구간들의 개수도 많아야 가산 개다.`,
      },
      {
        title: '칸토어 집합의 비가산성과 내부 공집합',
        statement: M`칸토어 집합 $C=\bigcap_{n=0}^\infty C_n$은 비가산이고, 내부가 공집합이며, 제거된 구간들의 총 길이는 $1$이다.`,
        proof: M`
**$3$진 전개 특성화:** $[0,1]$의 수는 $x=\sum_{k=1}^\infty \frac{d_k}{3^k}$ ($d_k\in\{0,1,2\}$)로 쓸 수 있다. 첫 단계에서 제거되는 $(1/3,2/3)$는 첫 자리가 반드시 $1$인 점들이다(끝점 $1/3=0.0222\dots_3$, $2/3=0.2000\dots_3$는 $0$과 $2$만으로 표현 가능). 귀납적으로
$$C=\left\{\sum_{k=1}^\infty\frac{d_k}{3^k}: d_k\in\{0,2\}\right\}.$$
**비가산성:** $f:C\to[0,1]$을 $f\left(\sum_{k=1}^\infty\frac{2b_k}{3^k}\right)=\sum_{k=1}^\infty\frac{b_k}{2^k}$ ($b_k\in\{0,1\}$)로 정의하자. $C$의 각 원소는 $0,2$만으로 이루어진 $3$진 전개가 유일하므로 $f$는 잘 정의되고, 모든 $y\in[0,1]$이 $2$진 전개를 가지므로 $f$는 전사다. $[0,1]$이 비가산이므로 $C$도 비가산이다.

**내부 공집합:** $C$가 길이 $\ell>0$인 열린구간 $(a,b)$를 포함한다면, 모든 $n$에 대해 $(a,b)\subseteq C_n$이어야 한다. 그러나 $C_n$의 각 연결 성분 길이는 $3^{-n}$이므로 $3^{-n}<\ell$인 $n$에서 모순이다. 따라서 $C^\circ=\varnothing$.

**총 길이:** $n$단계에서 제거하는 구간은 길이 $3^{-n}$인 것이 $2^{n-1}$개이므로 총 제거 길이는 $\sum_{n=1}^\infty \frac{2^{n-1}}{3^n}=\frac{1/3}{1-2/3}=1$.`,
      },
      {
        title: '하이네-보렐 정리',
        statement: M`$K\subseteq\mathbb R$가 콤팩트일 필요충분조건은 $K$가 유계이고 닫혀 있는 것이다.`,
        proof: M`
**($\Rightarrow$) $K$ 콤팩트 $\implies$ 유계·닫힘:**
- *유계:* $\{(-n,n): n\in\mathbb N\}$은 $K$의 열린덮개이므로 유한 부분덮개가 있고, 그 중 최대 $N$에 대해 $K\subseteq(-N,N)$.
- *닫힘:* $x\notin K$를 고정하자. 각 $y\in K$에 대해 $r_y=\frac12|y-x|>0$이라 두면 $U_y=B(y,r_y)$들은 $K$의 열린덮개다. 유한 부분덮개 $U_{y_1},\dots,U_{y_m}$을 고르고 $r=\min_{1\le i\le m}r_{y_i}>0$이라 두면 $B(x,r)$은 모든 $U_{y_i}$와 서로소이므로 $B(x,r)\subseteq K^c$. 따라서 $K^c$는 열려 있고 $K$는 닫혀 있다.

**($\Leftarrow$) $K$ 유계·닫힘 $\implies$ 콤팩트:**
먼저 닫힌 구간 $[a,b]$가 콤팩트임을 보이자. $\mathcal U$를 $[a,b]$의 열린덮개라 하고
$$S=\{x\in[a,b]: [a,x]\text{가 }\mathcal U\text{의 유한 부분덮개를 가짐}\}$$
라 두자. $a\in S$이고 $b$가 상계이므로 $s=\sup S\in[a,b]$가 존재한다.
$s\in U_0$인 $U_0\in\mathcal U$를 고르자. $U_0$가 열려 있으므로 $(s-\delta,s+\delta)\subseteq U_0$인 $\delta>0$이 있다.
$s=\sup S$이므로 $s-\delta<x_0\le s$인 $x_0\in S$가 존재한다($s=a$이면 $x_0=a$). $[a,x_0]$의 유한 부분덮개에 $U_0$를 추가하면 $[a,s]$는 물론, $s<b$일 때 $s+\frac\delta 2$까지도 덮으므로 $s=\sup S$에 모순이다. 따라서 $s=b$이고 $b\in S$, 즉 $[a,b]$는 콤팩트다.

이제 임의의 유계 닫힌집합 $K\subseteq[a,b]$와 그 열린덮개 $\mathcal U$에 대해 $\mathcal U\cup\{K^c\}$는 $[a,b]$의 열린덮개다. 여기서 유한 부분덮개를 뽑고 $K^c$를 빼면 $K$의 유한 부분덮개를 얻는다.`,
      },
      {
        title: M`$\mathbb R$의 연결집합은 구간뿐`,
        statement: M`$E\subseteq\mathbb R$가 연결집합일 필요충분조건은 $x,y\in E$이고 $x<z<y$일 때 항상 $z\in E$인 것(즉 $E$가 구간)이다.`,
        proof: M`
**($\Rightarrow$)** $x,y\in E$이고 $x<z<y$인데 $z\notin E$라 하자. 그러면 $U=(-\infty,z)$, $V=(z,\infty)$는 서로소 열린집합이고 $x\in E\cap U$, $y\in E\cap V$, $E\subseteq U\cup V$이므로 $E$는 비연결이다 — 모순.

**($\Leftarrow$)** $E$가 구간 성질을 만족하는데 비연결이라 가정하자. 즉 $E\subseteq U\cup V$, $E\cap U\ne\varnothing$, $E\cap V\ne\varnothing$, $(E\cap U)\cap(E\cap V)=\varnothing$인 열린집합 $U,V$가 있다.
$a\in E\cap U$, $b\in E\cap V$를 고르고 일반성을 잃지 않고 $a<b$라 하자. $E$가 구간 성질을 가지므로 $[a,b]\subseteq E$.
$A=[a,b]\cap U$는 $a\in A$로 공집합이 아니고 $b$로 위로 유계이므로 $c=\sup A\in[a,b]\subseteq E$가 존재한다.
- $c\in U$이면 $U$가 열려 있어 $(c-\delta,c+\delta)\subseteq U$. $c<b$($b\in V$이고 $E\cap U\cap V=\varnothing$)이므로 $c$보다 큰 $A$의 원소가 생겨 $c=\sup A$에 모순.
- $c\in V$이면 $V$가 열려 있어 $(c-\delta,c+\delta)\subseteq V$. 그러면 $(c-\delta,c]$에는 $A$의 원소가 전혀 없어 $c-\delta$가 $A$의 더 작은 상계가 되므로 모순($a\in U$이므로 $c>a$).
어느 경우도 모순이므로 $E$는 연결집합이다.`,
      },
    ],
    examples: [
      {
        title: '내부·폐포·집적점·경계 구하기',
        problem: M`$A=\mathbb Q\cap(0,1)$, $B=\left\{\frac1n: n\in\mathbb N\right\}$, $C=(0,1)\cup\{2\}$ 각각의 내부, 집적점, 폐포, 경계를 구하여라.`,
        solution: M`
- $A=\mathbb Q\cap(0,1)$: 어떤 열린구간에도 무리수가 있으므로 $A^\circ=\varnothing$. 유리수의 조밀성으로 $A'=[0,1]$, $\overline A=[0,1]$, $\partial A=[0,1]$.
- $B=\{1/n\}$: 각 점은 고립점이고 $0$만 집적점이다. $B^\circ=\varnothing$, $B'=\{0\}$, $\overline B=B\cup\{0\}$, $\partial B=B\cup\{0\}$.
- $C=(0,1)\cup\{2\}$: $2$는 고립점이므로 집적점이 아니다. $C^\circ=(0,1)$, $C'=[0,1]$, $\overline C=[0,1]\cup\{2\}$, $\partial C=\{0,1,2\}$.`,
      },
      {
        title: '유한 부분덮개가 없는 열린덮개 구성',
        problem: M`$(0,1)$과 $[0,\infty)$가 콤팩트가 아님을 정의(열린덮개)만으로 직접 보여라.`,
        solution: M`
- $(0,1)$: 열린덮개 $\mathcal U=\left\{\left(\frac1n,1\right): n\ge 2\right\}$를 잡자. 임의의 $x\in(0,1)$에 대해 $\frac1n<x$인 $n$이 있으므로 덮개다. 그러나 임의의 유한 부분족 $\left\{\left(\frac{1}{n_1},1\right),\dots,\left(\frac{1}{n_k},1\right)\right\}$의 합집합은 $N=\max n_i$에 대해 $\left(\frac1N,1\right)$뿐이므로 $\frac{1}{2N}\in(0,1)$을 덮지 못한다.
- $[0,\infty)$: 열린덮개 $\{(-1,n): n\in\mathbb N\}$의 임의의 유한 부분족 합집합은 $(-1,N)$ 꼴이므로 $N\in[0,\infty)$을 덮지 못한다.`,
      },
      {
        title: '끝점이 아닌 칸토어 집합의 원소',
        problem: M`$\dfrac14$은 칸토어 집합 $C$에 속하지만, 구성 과정에서 제거되는 어느 열린구간의 끝점도 아님을 보여라.`,
        solution: M`
기하급수 공식으로
$$\sum_{k=1}^\infty\frac{2}{3^{2k}}=\frac{2/9}{1-1/9}=\frac{2/9}{8/9}=\frac14.$$
따라서 $\frac14$은 $3$진 전개 $0.020202\dots_3$을 가지며, 자릿수가 $0$과 $2$로만 이루어졌으므로 $\frac14\in C$이다.
한편 $n$단계에서 제거되는 구간들의 끝점은 모두 분모가 $3^n$인 분수 $\frac{m}{3^n}$ 꼴이다. 만약 $\frac14=\frac{m}{3^n}$이면 $3^n=4m$이 되어 좌변은 홀수, 우변은 짝수로 모순이다. 따라서 $\frac14$은 어떤 제거 구간의 끝점도 아니다. (사실 끝점 전체는 가산 개뿐이므로 $C$의 거의 모든 점이 끝점이 아니다!)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`집합의 내부·집적점·폐포·경계`,
        problem: M`$E=\left\{(-1)^n+\dfrac1n: n\in\mathbb N\right\}$의 내부 $E^\circ$, 집적점 집합 $E'$, 폐포 $\overline E$, 경계 $\partial E$를 구하여라.`,
        answer: M`$E^\circ=\varnothing$, $E'=\{-1,1\}$, $\overline E=E\cup\{-1,1\}$, $\partial E=E\cup\{-1,1\}$`,
        solution: M`
$E$는 가산집합이므로 비어 있지 않은 열린구간을 포함할 수 없어 $E^\circ=\varnothing$.
짝수 항 $1+\frac1{2k}\to 1$, 홀수 항 $-1+\frac1{2k-1}\to -1$이므로 집적점은 $-1$과 $1$뿐이다: $E'=\{-1,1\}$.
따라서 $\overline E=E\cup E'=E\cup\{-1,1\}$, $\partial E=\overline E\setminus E^\circ=\overline E$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`닫힌집합 $\iff$ 모든 집적점을 포함`,
        problem: M`$E\subseteq\mathbb R$가 닫힌집합일 필요충분조건은 $E'\subseteq E$임을 증명하여라.`,
        solution: M`
($\Rightarrow$) $E$가 닫혀 있으므로 $E^c$는 열린집합이다. $x\notin E$이면 $x\in E^c$이므로 $B(x,\varepsilon)\subseteq E^c$, 즉 $B(x,\varepsilon)\cap E=\varnothing$인 $\varepsilon>0$이 있다. 따라서 $x\notin E'$. 대우로 $E'\subseteq E$.
($\Leftarrow$) $E'\subseteq E$라 가정하자. 임의의 $x\in E^c$에 대해 $x\notin E'$이므로 $(B(x,\varepsilon)\setminus\{x\})\cap E=\varnothing$인 $\varepsilon>0$이 있다. $x\notin E$이므로 $B(x,\varepsilon)\cap E=\varnothing$, 즉 $B(x,\varepsilon)\subseteq E^c$. 따라서 $E^c$가 열려 있고 $E$는 닫혀 있다.`,
      },
      {
        difficulty: 1,
        title: M`콤팩트성과 연결성 판별`,
        problem: M`다음 각 집합이 콤팩트인지, 연결인지 각각 판별하여라: (1) $[0,1]\cap\mathbb Q$, (2) $\{0\}\cup\left\{\frac1n:n\in\mathbb N\right\}$, (3) $\bigcap_{n=1}^\infty\left(-\frac1n,1+\frac1n\right)$, (4) $[0,\infty)$.`,
        answer: M`(1) 둘 다 아님, (2) 콤팩트·비연결, (3) 콤팩트·연결, (4) 비콤팩트·연결`,
        solution: M`
(1) 닫혀 있지 않아($\sqrt2/2$가 집적점이지만 불포함) 비콤팩트, 구간이 아니므로 비연결.
(2) 유계이고 유일한 집적점 $0$을 포함하므로 닫힘 $\implies$ 콤팩트. 구간이 아니므로 비연결.
(3) 교집합은 닫힌 구간 $[0,1]$이다. 유계·닫힘이므로 콤팩트, 구간이므로 연결.
(4) 유계가 아니므로 비콤팩트, 구간이므로 연결.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`폐포는 $E$를 포함하는 최소의 닫힌집합`,
        problem: M`$\overline E=E\cup E'$가 닫힌집합이고, $E\subseteq F$인 모든 닫힌집합 $F$에 대해 $\overline E\subseteq F$임을 증명하여라.`,
        solution: M`
먼저 $\overline E$가 닫혀 있음을 보이자. $x\notin E\cup E'$이면 $x\notin E$이고 $x\notin E'$이므로 $B(x,\varepsilon)\cap E=\varnothing$인 $\varepsilon>0$이 있다.
$B(x,\varepsilon)$의 임의의 점 $y$는 $B(x,\varepsilon)$ 자체가 $y$의 열린근방이면서 $E$와 만나지 않으므로 $y\notin E'$이다. 따라서 $B(x,\varepsilon)\cap(E\cup E')=\varnothing$, 즉 $(\overline E)^c$는 열려 있고 $\overline E$는 닫혀 있다.
다음으로 $E\subseteq F$이고 $F$가 닫혀 있으면 $E'\subseteq F'\subseteq F$이므로 $\overline E=E\cup E'\subseteq F$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`집적점 집합 $E'$는 항상 닫혀 있다`,
        problem: M`임의의 $E\subseteq\mathbb R$에 대해 집적점 집합 $E'$는 닫힌집합임을 증명하여라.`,
        solution: M`
$x\in(E')'$라 하자. $x\in E'$임을 보이면 된다. 임의의 $\varepsilon>0$에 대해 $x\in(E')'$이므로 $(B(x,\varepsilon)\setminus\{x\})\cap E'\ne\varnothing$, 즉 $y\in E'$가 존재하여 $0<|y-x|<\varepsilon$.
이제 $\delta=\min(|y-x|,\ \varepsilon-|y-x|)>0$이라 두자. $y\in E'$이므로 $(B(y,\delta)\setminus\{y\})\cap E\ne\varnothing$인 점 $z\in E$가 존재한다.
그러면 $|z-x|\le |z-y|+|y-x|<\delta+|y-x|\le\varepsilon$이고, $|z-y|<\delta\le |y-x|$이므로 $z\ne x$다.
따라서 $z\in(B(x,\varepsilon)\setminus\{x\})\cap E$가 되어 $x\in E'$. 즉 $(E')'\subseteq E'$이므로 $E'$는 닫혀 있다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`콤팩트 집합의 연속상과 최대·최소 정리`,
        problem: M`$K\subseteq\mathbb R$가 콤팩트이고 $f:K\to\mathbb R$가 연속이면 $f(K)$가 콤팩트임을 열린덮개로 증명하고, 이로부터 최대·최소 정리를 도출하여라.`,
        solution: M`
$\{V_\alpha\}$를 $f(K)$의 열린덮개라 하자. $f$가 연속이므로 각 역상 $f^{-1}(V_\alpha)$는 $K$에서 상대열린집합, 즉 $f^{-1}(V_\alpha)=K\cap U_\alpha$인 열린집합 $U_\alpha\subseteq\mathbb R$가 존재한다.
그러면 $\{U_\alpha\}$는 $K$의 열린덮개이므로 콤팩트성에 의해 유한 부분덮개 $U_{\alpha_1},\dots,U_{\alpha_m}$이 존재한다.
따라서 $f(K)\subseteq V_{\alpha_1}\cup\cdots\cup V_{\alpha_m}$이므로 $f(K)$는 콤팩트다.
하이네-보렐 정리에 의해 $f(K)$는 유계이고 닫혀 있다. 공집합이 아니면 $M=\sup f(K)$와 $m=\inf f(K)$가 존재하며, 상한·하한은 폐포에 속하는데 $f(K)$가 닫혀 있으므로 $M,m\in f(K)$다. 즉 최댓값과 최솟값이 달성된다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`칸토어 교집합 정리`,
        problem: M`$K_1\supseteq K_2\supseteq\cdots$가 공집합이 아닌 콤팩트 집합열이면 $\bigcap_{n=1}^\infty K_n\ne\varnothing$임을 열린덮개 콤팩트성으로 증명하여라.`,
        hint: M`교집합이 공집합이라 가정하고 $U_n=K_n^c$를 덮개로 쓰자.`,
        solution: M`
만약 $\bigcap_{n=1}^\infty K_n=\varnothing$이라 가정하자. 드모르간 법칙으로
$$K_1\subseteq\mathbb R=\left(\bigcap_{n=1}^\infty K_n\right)^c=\bigcup_{n=1}^\infty K_n^c.$$
각 $K_n$이 닫혀 있으므로 $\{K_n^c\}_{n=1}^\infty$는 $K_1$의 열린덮개다. $K_1$이 콤팩트이므로 유한 부분덮개 $K_{n_1}^c,\dots,K_{n_m}^c$가 존재한다.
$N=\max(n_1,\dots,n_m)$이라 두면 $K_N\subseteq K_{n_i}$이므로 $K_1\subseteq\bigcup_{i=1}^m K_{n_i}^c=K_N^c$, 즉 $K_1\cap K_N=\varnothing$.
그러나 $K_N\subseteq K_1$이므로 $K_N=\varnothing$이 되어 모순이다. 따라서 $\bigcap_{n=1}^\infty K_n\ne\varnothing$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`린델뢰프(Lindelöf) 정리`,
        problem: M`임의의 $E\subseteq\mathbb R$와 $E$의 열린덮개 $\mathcal U$에 대해, $\mathcal U$는 많아야 가산 개의 원소로 이루어진 부분덮개를 가짐을 증명하여라.`,
        hint: M`양 끝점이 유리수인 열린구간 $(p,q)$ 전체는 가산 개다.`,
        solution: M`
양 끝점이 유리수인 열린구간들의 모임 $\mathcal B=\{(p,q): p,q\in\mathbb Q,\ p<q\}$는 $\mathbb Q\times\mathbb Q$의 부분집합과 일대일 대응되므로 가산집합이다.
각 $x\in E$에 대해 $x\in U_x\in\mathcal U$를 고르고, $U_x$가 열려 있으므로 유리수의 조밀성에 의해 $x\in(p_x,q_x)\subseteq U_x$인 $(p_x,q_x)\in\mathcal B$를 고른다.
이렇게 뽑힌 구간들의 모임 $\mathcal B'\subseteq\mathcal B$는 가산집합이다. 각 $I\in\mathcal B'$마다 $I\subseteq U_I$인 $U_I\in\mathcal U$를 하나씩 선택하면 $\{U_I: I\in\mathcal B'\}$는 $E$를 덮는 $\mathcal U$의 가산 부분덮개다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`서로소 콤팩트 집합 사이의 양의 거리`,
        problem: M`공집합이 아닌 서로소 콤팩트 집합 $A,B\subseteq\mathbb R$에 대해 $d(A,B)=\inf\{|a-b|: a\in A,\ b\in B\}>0$이고, $|a_0-b_0|=d(A,B)$인 $a_0\in A,\ b_0\in B$가 존재함을 증명하여라. 둘 다 닫힌 집합이기만 하면 실패하는 반례도 들어라.`,
        solution: M`
하한의 정의로 $|a_n-b_n|\to d(A,B)$인 수열 $a_n\in A,\ b_n\in B$를 고르자.
$A$가 콤팩트(수열 콤팩트)이므로 $a_{n_k}\to a_0\in A$인 부분수열이 있고, 그에 대응하는 $(b_{n_k})$는 $B$가 콤팩트이므로 다시 부분수열 $b_{n_{k_j}}\to b_0\in B$를 가진다.
그러면 $|a_0-b_0|=\lim_{j\to\infty}|a_{n_{k_j}}-b_{n_{k_j}}|=d(A,B)$.
$A\cap B=\varnothing$이므로 $a_0\ne b_0$, 따라서 $d(A,B)=|a_0-b_0|>0$.
반례(둘 다 닫힘, 비유계): $A=\mathbb N$, $B=\left\{n+\frac{1}{n+1}: n\in\mathbb N\right\}$. 둘 다 고립점으로만 이루어져 닫힌 집합이고 서로소이지만 $d(A,B)=0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`무한 유계집합은 집적점을 가진다`,
        problem: M`유계인 무한집합 $E\subseteq\mathbb R$는 적어도 하나의 집적점을 가짐을 증명하여라.`,
        hint: M`집적점이 없다고 가정하고 유한 부분덮개를 찾거나, $E$에서 서로 다른 점들의 수열을 뽑자.`,
        solution: M`
$E$가 무한집합이므로 서로 다른 점들로 이루어진 수열 $(x_n)$ ($x_n\in E$, $m\ne n\implies x_m\ne x_n$)을 뽑을 수 있다.
$E$가 유계이므로 $(x_n)$은 유계수열이고, 볼차노-바이어슈트라스 정리에 의해 어떤 $L\in\mathbb R$로 수렴하는 부분수열 $(x_{n_k})$가 존재한다.
임의의 $\varepsilon>0$에 대해 $K$가 존재하여 $k\ge K\implies |x_{n_k}-L|<\varepsilon$. 항들이 모두 서로 다르므로 $x_{n_k}=L$인 항은 많아야 하나이고, 따라서 $x_{n_k}\in(B(L,\varepsilon)\setminus\{L\})\cap E$인 $k$가 반드시 존재한다. 그러므로 $L\in E'$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`공집합 아닌 완전집합은 비가산이다`,
        problem: M`$P\subseteq\mathbb R$가 공집합이 아닌 **완전집합**(닫혀 있고 고립점이 없음: $P=P'$)이면 $P$는 비가산임을 증명하여라.`,
        hint: M`$P$가 가산이라 가정하고 $P=\{x_1,x_2,\dots\}$의 각 점을 피해 축소 닫힌구간열을 만들자.`,
        solution: M`
$P$가 가산이라고 가정하고 $P=\{x_1,x_2,\dots\}$라 나열하자(고립점이 없으므로 무한집합).
귀납적으로 닫힌 구간 $I_n=[a_n,b_n]$ ($n\ge 1$)을 다음 조건을 만족하게 구성한다:
(1) $I_n\cap P\ne\varnothing$이고 $I_n$의 내부에 $P$의 점이 있다, (2) $I_{n+1}\subseteq I_n$, (3) $x_n\notin I_n$.
- $n=1$: $P$가 무한하므로 $x_1$이 아닌 점 $y_1\in P$를 고르고, $x_1$을 피하도록 $y_1$ 중심의 충분히 작은 닫힌 구간 $I_1$을 잡는다.
- $n\to n+1$: $I_n^\circ$ 안에 $P$의 점 $p$가 있다. $p$는 $P$의 집적점이므로 $I_n^\circ$ 안에 $p$와 다른 $P$의 점 $q$도 있다. 둘 중 적어도 하나는 $x_{n+1}$이 아니므로 그 점을 $y_{n+1}$이라 하고, $I_{n+1}\subseteq I_n^\circ$이면서 $x_{n+1}\notin I_{n+1}$이 되도록 $y_{n+1}$ 중심의 작은 닫힌 구간 $I_{n+1}$을 잡는다.

이제 $K_n=I_n\cap P$는 공집합이 아닌 닫힌 유계집합(콤팩트)이고 $K_1\supseteq K_2\supseteq\cdots$이다. 칸토어 교집합 정리에 의해 $z\in\bigcap_{n=1}^\infty K_n\subseteq P$가 존재한다. 그러나 모든 $n$에 대해 $x_n\notin I_n$이므로 $z\ne x_n$ — $P=\{x_1,x_2,\dots\}$에 모순이다! 따라서 $P$는 비가산이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`칸토어 집합의 민코프스키 합: $C+C=[0,2]$`,
        problem: M`칸토어 집합 $C$에 대해 $C+C=\{x+y: x,y\in C\}=[0,2]$임을 증명하여라. (측도 $0$인 두 집합을 더했는데 길이 $2$인 구간 전체가 나온다!)`,
        hint: M`임의의 $u\in[0,1]$의 $3$진 전개 자릿수 $d_k\in\{0,1,2\}$를 $a_k+b_k=d_k$ ($a_k,b_k\in\{0,1\}$)로 쪼개 보자.`,
        solution: M`
$C\subseteq[0,1]$이므로 $C+C\subseteq[0,2]$는 자명하다.
반대로 임의의 $t\in[0,2]$를 잡고 $u=\frac t2\in[0,1]$이라 두자. $u$를 $3$진 전개로 쓰면
$$u=\sum_{k=1}^\infty\frac{d_k}{3^k},\qquad d_k\in\{0,1,2\}.$$
각 $k\in\mathbb N$에 대해 $a_k,b_k\in\{0,1\}$을 $a_k+b_k=d_k$가 되도록 고른다:
- $d_k=0$이면 $(a_k,b_k)=(0,0)$,
- $d_k=1$이면 $(a_k,b_k)=(1,0)$,
- $d_k=2$이면 $(a_k,b_k)=(1,1)$.
이제 $x=\sum_{k=1}^\infty\frac{2a_k}{3^k}$, $y=\sum_{k=1}^\infty\frac{2b_k}{3^k}$라 두면 $2a_k,2b_k\in\{0,2\}$이므로 $x,y\in C$이다.
그리고
$$x+y=\sum_{k=1}^\infty\frac{2(a_k+b_k)}{3^k}=2\sum_{k=1}^\infty\frac{d_k}{3^k}=2u=t.$$
따라서 $[0,2]\subseteq C+C$, 즉 $C+C=[0,2]$이다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 함수열·함수급수의 미분과 적분 교환
  // ==================================================================
  {
    id: 'u-funcseries',
    title: '함수열·함수급수의 미분과 적분 교환',
    summary: '균등수렴과 적분·미분 교환 정리, 디니 정리, 바이어슈트라스 다항식 근사 정리(베른슈타인 다항식), 멱급수 항별 미적분과 아벨 극한정리.',
    easy: M`해석학에서 가장 자주 묻는 실전 질문은 **"극한 $\lim$과 적분 $\int$ 또는 미분 $\frac{d}{dx}$의 순서를 바꿔도 되는가?"**다.

- **적분은 너그럽다:** $f_n\to f$가 **균등수렴**하기만 하면 극한과 리만 적분을 자유롭게 바꿀 수 있다. 점별수렴만으로는 좁고 뾰족한 혹이 생겨 넓이가 사라지거나 살아남는 반례가 생긴다.
- **미분은 까다롭다:** $f_n\to f$가 균등수렴해도 도함수 $f_n'$은 마구 흔들릴 수 있다($\frac{\sin nx}{n}$). 미분과 극한을 바꾸려면 **도함수열 $f_n'$ 쪽이 균등수렴**해야 한다!
- **디니 정리:** 함수열이 한쪽 방향으로만 움직이며(단조) 연속함수로 수렴하면, 닫힌 구간에서는 점별수렴이 자동으로 균등수렴으로 승격된다.
- **바이어슈트라스 근사 & 아벨 정리:** 닫힌 구간의 모든 연속함수는 다항식으로 원하는 만큼 균등근사할 수 있고, 멱급수는 수렴구간 경계에서 수렴할 때 경계값까지 연속으로 이어진다.`,
    concept: M`
**적분과 극한의 교환.** $f_n\in\mathcal R[a,b]$이고 $f_n\rightrightarrows f$ ($[a,b]$에서 균등수렴)이면 $f\in\mathcal R[a,b]$이고
$$\lim_{n\to\infty}\int_a^b f_n(x)\,dx=\int_a^b f(x)\,dx.$$
함수급수에 적용하면, $\sum_{n=1}^\infty f_n$이 $[a,b]$에서 균등수렴하고 각 $f_n\in\mathcal R[a,b]$이면 **항별적분** $\int_a^b\sum_{n=1}^\infty f_n=\sum_{n=1}^\infty\int_a^b f_n$이 성립한다.

**미분과 극한의 교환.** $[a,b]$에서 미분가능한 함수열 $(f_n)$에 대해
1. 어떤 한 점 $x_0\in[a,b]$에서 $(f_n(x_0))$가 수렴하고,
2. 도함수열 $(f_n')$이 $[a,b]$에서 어떤 함수 $g$로 **균등수렴**하면,

$(f_n)$은 $[a,b]$에서 어떤 미분가능한 함수 $f$로 균등수렴하며 모든 $x\in[a,b]$에서 $f'(x)=g(x)$, 즉 $\left(\lim f_n\right)'=\lim f_n'$이다.
> 주의: $f_n\rightrightarrows f$만으로는 $f_n'\to f'$가 보장되지 않는다. 대표 반례: $f_n(x)=\frac{\sin(nx)}{n}\rightrightarrows 0$이지만 $f_n'(0)=1\ne 0$.

**디니(Dini) 정리.** $K\subseteq\mathbb R$가 콤팩트(예: $[a,b]$)이고, $f_n,f\in C(K)$이며 모든 $x\in K$에서 $f_n(x)\downarrow f(x)$ (또는 $f_n(x)\uparrow f(x)$)로 점별수렴하면, $f_n\rightrightarrows f$ ($K$에서 균등수렴)이다. 세 조건(**콤팩트성, 단조성, 극한 $f$의 연속성**) 중 하나라도 빠지면 거짓이다.

**바이어슈트라스 다항식 근사 정리.** 임의의 $f\in C[a,b]$와 $\varepsilon>0$에 대해 $\|f-p\|_\infty<\varepsilon$인 다항식 $p$가 존재한다.
- **베른슈타인(Bernstein) 다항식** ($[0,1]$ 위):
$$B_n(f;x)=\sum_{k=0}^n f\left(\frac{k}{n}\right)\binom{n}{k}x^k(1-x)^{n-k}.$$
확률론적으로는 $X\sim\operatorname{Bin}(n,x)$일 때 $B_n(f;x)=\mathbb E[f(X/n)]$이며, 분산 $\operatorname{Var}(X/n)=\frac{x(1-x)}{n}\le\frac{1}{4n}$이 $0$으로 가므로(약한 대수의 법칙) $B_n(f)\rightrightarrows f$가 증명된다.

**멱급수의 항별 미적분과 아벨 극한정리.** 멱급수 $f(x)=\sum_{n=0}^\infty a_n x^n$의 수렴반경이 $R>0$이면:
- 임의의 $0<r<R$에 대해 $[-r,r]$에서 균등수렴한다(M-판정법).
- $(-R,R)$에서 무한 번 미분가능하며, 도함수 급수 $\sum_{n=1}^\infty n a_n x^{n-1}$과 적분 급수 $\sum_{n=0}^\infty \frac{a_n}{n+1}x^{n+1}$의 수렴반경도 똑같이 $R$이고 항별 미분·적분이 성립한다.
- **아벨 극한정리:** $\sum_{n=0}^\infty a_n=S$가 수렴하면 $f(x)=\sum_{n=0}^\infty a_n x^n$은 $[0,1]$에서 균등수렴하고 $\lim_{x\to 1^-}f(x)=S$이다.
`,
    proofs: [
      {
        title: '균등수렴 하에서 리만 적분과 극한의 교환',
        statement: M`$f_n\in\mathcal R[a,b]$이고 $f_n\rightrightarrows f$ on $[a,b]$이면 $f\in\mathcal R[a,b]$이고 $\lim_{n\to\infty}\int_a^b f_n=\int_a^b f$이다.`,
        proof: M`
**1단계 ($f\in\mathcal R[a,b]$).** 임의의 $\varepsilon>0$에 대해 균등수렴으로 $N$을 잡아 $\|f_N-f\|_\infty<\frac{\varepsilon}{3(b-a)}$가 되게 하자. 그러면 모든 $x\in[a,b]$에서 $f_N(x)-\frac{\varepsilon}{3(b-a)}<f(x)<f_N(x)+\frac{\varepsilon}{3(b-a)}$.
$f_N\in\mathcal R[a,b]$이므로 다르부 $\varepsilon$-판정법으로 $U(f_N,P)-L(f_N,P)<\frac{\varepsilon}{3}$인 분할 $P$를 잡자. 그러면
$$U(f,P)\le U(f_N,P)+\frac{\varepsilon}{3},\qquad L(f,P)\ge L(f_N,P)-\frac{\varepsilon}{3},$$
따라서 $U(f,P)-L(f,P)\le U(f_N,P)-L(f_N,P)+\frac{2\varepsilon}{3}<\varepsilon$. 다르부 $\varepsilon$-판정법으로 $f\in\mathcal R[a,b]$이다.

**2단계 (적분값 수렴).**
$$\left|\int_a^b f_n(x)\,dx-\int_a^b f(x)\,dx\right|\le\int_a^b|f_n(x)-f(x)|\,dx\le (b-a)\|f_n-f\|_\infty\to 0.$$`,
      },
      {
        title: '미분과 극한의 교환 정리',
        statement: M`$f_n$이 $[a,b]$에서 미분가능하고, 어떤 $x_0\in[a,b]$에서 $(f_n(x_0))$가 수렴하며, $f_n'\rightrightarrows g$ on $[a,b]$이면 $f_n\rightrightarrows f$인 미분가능 함수 $f$가 존재하고 $f'=g$이다.`,
        proof: M`
**1단계 ($f_n$의 균등수렴).** 임의의 $x\in[a,b]$와 $n,m$에 대해 $f_n-f_m$에 $x$와 $x_0$ 사이 구간 위 평균값 정리를 적용하면
$$|(f_n(x)-f_m(x))-(f_n(x_0)-f_m(x_0))|=|f_n'(t)-f_m'(t)||x-x_0|\le(b-a)\|f_n'-f_m'\|_\infty.$$
따라서 $\|f_n-f_m\|_\infty\le |f_n(x_0)-f_m(x_0)|+(b-a)\|f_n'-f_m'\|_\infty$. $(f_n(x_0))$와 $(f_n')$이 모두 코시이므로 $(f_n)$은 균등 코시이고, 어떤 $f$로 균등수렴한다.

**2단계 ($f'(c)=g(c)$).** $c\in[a,b]$를 고정하고 $x\ne c$에 대해 $\varphi_n(x)=\frac{f_n(x)-f_n(c)}{x-c}$, $\varphi(x)=\frac{f(x)-f(c)}{x-c}$라 두자.
$f_n-f_m$에 평균값 정리를 적용하면 $|\varphi_n(x)-\varphi_m(x)|=|f_n'(t)-f_m'(t)|\le\|f_n'-f_m'\|_\infty$.
임의의 $\varepsilon>0$에 대해 $N$을 잡아 $n,m\ge N\implies \|f_n'-f_m'\|_\infty<\frac{\varepsilon}{3}$이고 $|f_N'(c)-g(c)|<\frac{\varepsilon}{3}$이 되게 하자.
위 부등식에서 $n=N$으로 두고 $m\to\infty$를 취하면 모든 $x\ne c$에 대해 $|\varphi(x)-\varphi_N(x)|\le\frac{\varepsilon}{3}$.
이제 $f_N$이 $c$에서 미분가능하므로 $\delta>0$이 존재하여 $0<|x-c|<\delta\implies |\varphi_N(x)-f_N'(c)|<\frac{\varepsilon}{3}$.
삼각부등식으로 $0<|x-c|<\delta$일 때
$$|\varphi(x)-g(c)|\le|\varphi(x)-\varphi_N(x)|+|\varphi_N(x)-f_N'(c)|+|f_N'(c)-g(c)|<\varepsilon.$$
따라서 $f'(c)=g(c)$이다.`,
      },
      {
        title: '디니(Dini) 정리',
        statement: M`콤팩트 집합 $K\subseteq\mathbb R$ 위에서 $f_n,f\in C(K)$이고 모든 $x\in K$에서 $f_n(x)\downarrow f(x)$이면 $f_n\rightrightarrows f$이다.`,
        proof: M`
$g_n=f_n-f$라 두면 $g_n\in C(K)$이고 모든 $x\in K$에서 $g_n(x)\downarrow 0$이다.
임의의 $\varepsilon>0$을 고정하고 각 $n$에 대해 $U_n=\{x\in K: g_n(x)<\varepsilon\}$라 두자.
$g_n$이 연속이므로 $U_n$은 $K$에서 상대열린집합이다. $g_n$이 단조감소하므로 $U_1\subseteq U_2\subseteq\cdots$이다.
또한 모든 $x\in K$에서 $g_n(x)\to 0$이므로 $x\in U_n$인 $n$이 존재하여 $K=\bigcup_{n=1}^\infty U_n$이다.
$K$가 콤팩트이므로 유한 부분덮개 $U_{n_1},\dots,U_{n_m}$이 존재한다. $N=\max(n_1,\dots,n_m)$이라 두면 $U_{n_i}\subseteq U_N$이므로 $K=U_N$.
따라서 모든 $n\ge N$과 모든 $x\in K$에 대해 $0\le g_n(x)\le g_N(x)<\varepsilon$, 즉 $\|f_n-f\|_\infty<\varepsilon$이다.`,
      },
      {
        title: '아벨(Abel) 극한정리',
        statement: M`급수 $\sum_{n=0}^\infty a_n=S$가 수렴하면 멱급수 $f(x)=\sum_{n=0}^\infty a_n x^n$은 $(-1,1)$에서 수렴하고 $\lim_{x\to 1^-}f(x)=S$이다.`,
        proof: M`
부분합을 $s_n=\sum_{k=0}^n a_k$ ($s_{-1}=0$)라 두자. $s_n\to S$이므로 $(a_n)$은 유계이고, 따라서 $0\le x<1$에서 $\sum a_n x^n$은 절대수렴한다.
아벨 부분합으로 $0\le x<1$일 때
$$\sum_{k=0}^N a_k x^k = \sum_{k=0}^N (s_k-s_{k-1})x^k = s_N x^N + (1-x)\sum_{k=0}^{N-1} s_k x^k.$$
$N\to\infty$이면 $s_N\to S$이고 $x^N\to 0$이므로 $f(x)=(1-x)\sum_{k=0}^\infty s_k x^k$.
한편 $(1-x)\sum_{k=0}^\infty x^k=1$이므로 $S=(1-x)\sum_{k=0}^\infty S x^k$이고,
$$|f(x)-S|=(1-x)\left|\sum_{k=0}^\infty (s_k-S)x^k\right|.$$
임의의 $\varepsilon>0$에 대해 $N$을 잡아 $k>N\implies |s_k-S|<\frac{\varepsilon}{2}$가 되게 하자. 그러면 $0\le x<1$에서
$$|f(x)-S|\le (1-x)\sum_{k=0}^N |s_k-S| + (1-x)\cdot\frac{\varepsilon}{2}\sum_{k=N+1}^\infty x^k \le (1-x)M + \frac{\varepsilon}{2},$$
여기서 $M=\sum_{k=0}^N |s_k-S|$. $1-\frac{\varepsilon}{2(M+1)}<x<1$이면 $|f(x)-S|<\varepsilon$이므로 $\lim_{x\to 1^-}f(x)=S$.`,
      },
    ],
    examples: [
      {
        title: '점별수렴에서 적분·미분 교환이 깨지는 반례',
        problem: M`(1) $f_n(x)=n^2 x(1-x)^n$ on $[0,1]$은 $\lim\int_0^1 f_n\ne\int_0^1\lim f_n$임을, (2) $g_n(x)=\frac{\sin(nx)}{n}$은 균등수렴하지만 $g_n'(0)\not\to g'(0)$임을 보여라.`,
        solution: M`
(1) $x=0$ 또는 $x=1$이면 $f_n(x)=0$. $0<x<1$이면 $0<1-x<1$이므로 $\lim_{n\to\infty}n^2 x(1-x)^n=0$. 즉 $f_n\to 0$ 점별수렴하고 $\int_0^1 0\,dx=0$.
그러나 치환 $u=1-x$로 계산하면
$$\int_0^1 f_n(x)\,dx=n^2\int_0^1(1-u)u^n\,du=n^2\left(\frac{1}{n+1}-\frac{1}{n+2}\right)=\frac{n^2}{(n+1)(n+2)}\to 1\ne 0.$$
($f_n(1/n)\approx n/e\to\infty$로 혹이 솟아 균등수렴이 깨진다.)

(2) $|g_n(x)|\le\frac1n\to 0$이므로 $g_n\rightrightarrows 0$이다. 그러나 $g_n'(x)=\cos(nx)$이므로 $g_n'(0)=1\not\to 0=g'(0)$.`,
      },
      {
        title: M`항별적분과 아벨 정리로 $\ln 2$와 $\pi/4$ 급수 증명`,
        problem: M`$\displaystyle\ln 2=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}$과 $\displaystyle\frac{\pi}{4}=\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}$을 엄밀하게 증명하여라.`,
        solution: M`
$|t|<1$에서 기하급수 $\frac{1}{1+t}=\sum_{n=0}^\infty (-1)^n t^n$은 임의의 $[-r,r]$ ($0<r<1$)에서 균등수렴한다.
따라서 임의의 $x\in(-1,1)$에 대해 $[0,x]$ 위에서 항별적분이 가능하다:
$$\ln(1+x)=\int_0^x\frac{dt}{1+t}=\sum_{n=0}^\infty(-1)^n\frac{x^{n+1}}{n+1}=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}x^n.$$
교대조화급수 $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}$은 교대급수 판정법으로 수렴하므로, 아벨 극한정리와 $\ln(1+x)$의 $x=1$ 연속성에 의해
$$\ln 2=\lim_{x\to 1^-}\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}.$$
같은 방식으로 $\frac{1}{1+t^2}=\sum_{n=0}^\infty(-1)^n t^{2n}$을 $[0,x]$ ($|x|<1$)에서 항별적분하면 $\arctan x=\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}x^{2n+1}$. $x=1$에서 교대급수가 수렴하므로 아벨 정리로 $\frac{\pi}{4}=\arctan 1=\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}$.`,
      },
      {
        title: M`베른슈타인 다항식의 $1,\ t,\ t^2$ 계산`,
        problem: M`$B_n(f;x)=\sum_{k=0}^n f\left(\frac kn\right)\binom{n}{k}x^k(1-x)^{n-k}$에 대해 $B_n(1;x)=1$, $B_n(t;x)=x$, $B_n(t^2;x)=x^2+\dfrac{x(1-x)}{n}$임을 증명하여라.`,
        solution: M`
이항정리 $\sum_{k=0}^n\binom{n}{k}p^k q^{n-k}=(p+q)^n$에 $p=x,\ q=1-x$를 넣으면 $B_n(1;x)=1$.
양변을 $p$로 미분하고 $p$를 곱하면 $\sum_{k=0}^n k\binom{n}{k}p^k q^{n-k}=np(p+q)^{n-1}$. $p=x, q=1-x$를 대입하고 $n$으로 나누면 $B_n(t;x)=x$.
한 번 더 $p$로 미분해 $p^2$를 곱하면 $\sum_{k=0}^n k(k-1)\binom{n}{k}p^k q^{n-k}=n(n-1)p^2(p+q)^{n-2}$.
따라서 $\sum k^2\binom{n}{k}x^k(1-x)^{n-k}=n(n-1)x^2+nx$이고, $n^2$으로 나누면
$$B_n(t^2;x)=\frac{n-1}{n}x^2+\frac{x}{n}=x^2+\frac{x(1-x)}{n}.$$
이 세 등식에서 바로 $\sum_{k=0}^n\left(\frac kn-x\right)^2\binom{n}{k}x^k(1-x)^{n-k}=\frac{x(1-x)}{n}\le\frac{1}{4n}$이 나온다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`삼각급수의 항별 미분 가능성`,
        problem: M`$f(x)=\displaystyle\sum_{n=1}^\infty\frac{\sin(nx)}{n^3}$이 $\mathbb R$ 전체에서 $C^1$임을 보이고 $f'(x)$를 급수로 나타내어라.`,
        answer: M`$f'(x)=\displaystyle\sum_{n=1}^\infty\frac{\cos(nx)}{n^2}$`,
        solution: M`
$f_n(x)=\frac{\sin(nx)}{n^3}$의 도함수는 $f_n'(x)=\frac{\cos(nx)}{n^2}$.
모든 $x\in\mathbb R$에 대해 $|f_n'(x)|\le\frac{1}{n^2}$이고 $\sum\frac{1}{n^2}<\infty$이므로 바이어슈트라스 M-판정법에 의해 $\sum f_n'$은 $\mathbb R$ 전체에서 균등수렴한다(또한 각 $f_n'$이 연속이므로 합도 연속).
$x=0$에서 $\sum f_n(0)=0$이 수렴하므로 미분-극한 교환 정리에 의해 모든 $x\in\mathbb R$에서 $f'(x)=\sum_{n=1}^\infty\frac{\cos(nx)}{n^2}$이고 $f\in C^1(\mathbb R)$.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`멱급수 항별 미분으로 급수 합 구하기`,
        problem: M`$|x|<1$일 때 항별 미분을 이용해 $\displaystyle\sum_{n=1}^\infty n x^n$과 $\displaystyle\sum_{n=1}^\infty n^2 x^n$의 닫힌 식을 구하여라.`,
        answer: M`$\dfrac{x}{(1-x)^2}$, $\dfrac{x(1+x)}{(1-x)^3}$`,
        solution: M`
$|x|<1$에서 $\sum_{n=0}^\infty x^n=\frac{1}{1-x}$의 수렴반경은 $1$이므로 항별 미분이 가능하다.
한 번 미분하면 $\sum_{n=1}^\infty n x^{n-1}=\frac{1}{(1-x)^2}$, 양변에 $x$를 곱하면
$$\sum_{n=1}^\infty n x^n=\frac{x}{(1-x)^2}.$$
다시 미분하고 $x$를 곱하면
$$\sum_{n=1}^\infty n^2 x^n = x\frac{d}{dx}\left(\frac{x}{(1-x)^2}\right)=x\cdot\frac{(1-x)^2+2x(1-x)}{(1-x)^4}=\frac{x(1+x)}{(1-x)^3}.$$`,
      },
      {
        difficulty: 1,
        title: M`디니 정리가 적용되지 않는 예 분석`,
        problem: M`$[0,1]$ 위에서 $f_n(x)=x^n$은 단조감소하며 점별수렴하지만 균등수렴하지 않는다. 디니 정리의 어느 가정이 깨지는지 설명하여라.`,
        answer: M`점별 극한함수 $f$가 $x=1$에서 불연속`,
        solution: M`
$[0,1]$은 콤팩트이고, 각 $f_n(x)=x^n$은 연속이며 $x\in[0,1]$에서 $f_{n+1}(x)\le f_n(x)$로 단조감소한다.
그러나 점별 극한은 $f(x)=0$ ($0\le x<1$), $f(1)=1$로 **$x=1$에서 불연속**이다.
디니 정리의 "극한함수 $f$가 연속"이라는 가정이 깨졌으므로 균등수렴이 보장되지 않으며, 실제로 $\sup_{x\in[0,1]}|f_n(x)-f(x)|=1\not\to 0$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`함수급수의 항별적분 정리`,
        problem: M`각 $u_n\in\mathcal R[a,b]$이고 $\sum_{n=1}^\infty u_n$이 $[a,b]$에서 균등수렴하면 합 $S(x)=\sum_{n=1}^\infty u_n(x)$이 $\mathcal R[a,b]$에 속하고 $\int_a^b S(x)\,dx=\sum_{n=1}^\infty\int_a^b u_n(x)\,dx$임을 증명하여라.`,
        solution: M`
부분합 $S_N(x)=\sum_{n=1}^N u_n(x)$을 두자. 리만 적분가능 함수의 유한합이므로 $S_N\in\mathcal R[a,b]$이고 적분의 선형성에 의해 $\int_a^b S_N=\sum_{n=1}^N\int_a^b u_n$.
가정에 의해 $S_N\rightrightarrows S$ on $[a,b]$이므로 적분-극한 교환 정리에 의해 $S\in\mathcal R[a,b]$이고
$$\int_a^b S(x)\,dx=\lim_{N\to\infty}\int_a^b S_N(x)\,dx=\lim_{N\to\infty}\sum_{n=1}^N\int_a^b u_n(x)\,dx=\sum_{n=1}^\infty\int_a^b u_n(x)\,dx.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`항별적분으로 $\int_0^1 \frac{\ln(1+x)}{x}\,dx$ 계산`,
        problem: M`$\displaystyle\int_0^1\frac{\ln(1+x)}{x}\,dx=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^2}$임을 증명하여라. ($\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$을 인정하면 이 적분값은 $\frac{\pi^2}{12}$이다.)`,
        hint: M`교대급수 오차 평가로 $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}x^{n-1}$이 $[0,1]$ 전체에서 균등수렴함을 보이자.`,
        solution: M`
$x\in(0,1]$에서 $\frac{\ln(1+x)}{x}=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}x^{n-1}$이며, $x=0$에서는 연속 확장값 $1$과 급수값 $1$이 일치한다.
임의의 $x\in[0,1]$에 대해 이 급수는 항의 절댓값이 단조감소하는 교대급수이므로, $N$번째 부분합 $S_N(x)$의 오차는 첫 버린 항 이하이다:
$$\left|\frac{\ln(1+x)}{x}-S_N(x)\right|\le\frac{x^N}{N+1}\le\frac{1}{N+1}\to 0.$$
따라서 $[0,1]$ **전체에서 균등수렴**한다! 항별적분 정리에 의해
$$\int_0^1\frac{\ln(1+x)}{x}\,dx=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}\int_0^1 x^{n-1}\,dx=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^2}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`리만 제타 함수 $\zeta(s)$의 무한 미분가능성`,
        problem: M`$\zeta(s)=\displaystyle\sum_{n=1}^\infty n^{-s}$가 $(1,\infty)$에서 무한 번 미분가능하고 $\zeta^{(k)}(s)=(-1)^k\sum_{n=1}^\infty (\ln n)^k n^{-s}$임을 증명하여라.`,
        solution: M`
임의의 $\delta>0$을 고정하고 구간 $[1+\delta,\infty)$에서 생각하자.
$u_n(s)=n^{-s}=e^{-s\ln n}$의 $k$계 도함수는 $u_n^{(k)}(s)=(-1)^k(\ln n)^k n^{-s}$.
$s\ge 1+\delta$일 때 $|u_n^{(k)}(s)|\le (\ln n)^k n^{-(1+\delta)}$이다.
충분히 큰 $n$에 대해 $(\ln n)^k < n^{\delta/2}$이므로 $|u_n^{(k)}(s)|\le n^{-(1+\delta/2)}$.
$\sum n^{-(1+\delta/2)}<\infty$이므로 M-판정법에 의해 $\sum u_n^{(k)}(s)$는 $[1+\delta,\infty)$에서 균등수렴한다.
미분-극한 교환 정리를 귀납적으로 적용하면 $[1+\delta,\infty)$에서 $\zeta^{(k)}(s)=\sum u_n^{(k)}(s)$. $\delta>0$이 임의이므로 $(1,\infty)$ 전체에서 성립한다.`,
      },
      {
        difficulty: 2,
        title: M`멱급수의 콤팩트 부분구간 균등수렴`,
        problem: M`$\sum_{n=0}^\infty a_n x^n$의 수렴반경이 $R>0$일 때, 임의의 $0<r<R$에 대해 급수가 $[-r,r]$에서 균등수렴함을 증명하고, $(-R,R)$ 전체에서는 균등수렴하지 않을 수 있음을 예로 보여라.`,
        solution: M`
$r<r_1<R$인 $r_1$을 잡으면 $\sum a_n r_1^n$이 수렴하므로 $|a_n r_1^n|\le M$인 상수 $M$이 있다.
그러면 모든 $x\in[-r,r]$에 대해
$$|a_n x^n|\le |a_n|r^n = |a_n r_1^n|\left(\frac{r}{r_1}\right)^n \le M\left(\frac{r}{r_1}\right)^n.$$
$0<r/r_1<1$이므로 $\sum M(r/r_1)^n<\infty$이고, M-판정법에 의해 $[-r,r]$에서 균등수렴한다.
반례: $\sum_{n=0}^\infty x^n$ ($R=1$). $(-1,1)$에서 $N$번째 나머지 $\left|\frac{x^{N+1}}{1-x}\right|$은 $x\to 1^-$일 때 $\infty$로 발산하므로 $(-1,1)$에서는 균등수렴하지 않는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`모멘트가 모두 $0$인 연속함수는 $0$`,
        problem: M`$f\in C[0,1]$이 모든 정수 $n=0,1,2,\dots$에 대해 $\displaystyle\int_0^1 f(x)x^n\,dx=0$이면 $f\equiv 0$임을 바이어슈트라스 근사 정리로 증명하여라.`,
        hint: M`모든 다항식 $p$에 대해 $\int_0^1 f(x)p(x)\,dx=0$이고, $p$를 $f$에 균등근사시키자.`,
        solution: M`
적분의 선형성에 의해 모든 다항식 $p$에 대해 $\int_0^1 f(x)p(x)\,dx=0$이다.
바이어슈트라스 근사 정리에 의해 $p_k\rightrightarrows f$ ($[0,1]$)인 다항식열 $(p_k)$가 존재한다.
$f$가 유계이므로 $f\cdot p_k\rightrightarrows f^2$ on $[0,1]$. 적분-극한 교환 정리에 의해
$$\int_0^1 f(x)^2\,dx=\lim_{k\to\infty}\int_0^1 f(x)p_k(x)\,dx=0.$$
$f^2\ge 0$이고 연속이므로 $f^2\equiv 0$, 즉 $f\equiv 0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`베른슈타인 다항식으로 바이어슈트라스 정리 증명`,
        problem: M`$f\in C[0,1]$일 때 베른슈타인 다항식 $B_n(f;x)=\sum_{k=0}^n f\left(\frac kn\right)\binom{n}{k}x^k(1-x)^{n-k}$가 $[0,1]$에서 $f$로 균등수렴함을 증명하여라.`,
        hint: M`$\sum_{k=0}^n\left(\frac kn-x\right)^2\binom{n}{k}x^k(1-x)^{n-k}=\frac{x(1-x)}{n}\le\frac{1}{4n}$과 균등연속성을 결합하자.`,
        solution: M`
$f\in C[0,1]$이므로 유계($|f(x)|\le M$)이고 균등연속이다. 임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 $|t-x|<\delta\implies |f(t)-f(x)|<\frac{\varepsilon}{2}$이다.
$p_{n,k}(x)=\binom{n}{k}x^k(1-x)^{n-k}\ge 0$이고 $\sum_{k=0}^n p_{n,k}(x)=1$이므로
$$|B_n(f;x)-f(x)|\le\sum_{k=0}^n\left|f\left(\frac kn\right)-f(x)\right|p_{n,k}(x).$$
인덱스 $k$를 $A=\left\{k: \left|\frac kn-x\right|<\delta\right\}$와 $B=\left\{k: \left|\frac kn-x\right|\ge\delta\right\}$로 나누자.
- $k\in A$: $\left|f\left(\frac kn\right)-f(x)\right|<\frac{\varepsilon}{2}$이므로 합은 $<\frac{\varepsilon}{2}\sum p_{n,k}(x)=\frac{\varepsilon}{2}$.
- $k\in B$: $\left|f\left(\frac kn\right)-f(x)\right|\le 2M$이고 $1\le\frac{1}{\delta^2}\left(\frac kn-x\right)^2$이므로
$$\sum_{k\in B}\left|f\left(\frac kn\right)-f(x)\right|p_{n,k}(x)\le\frac{2M}{\delta^2}\sum_{k=0}^n\left(\frac kn-x\right)^2 p_{n,k}(x)=\frac{2M}{\delta^2}\cdot\frac{x(1-x)}{n}\le\frac{M}{2n\delta^2}.$$
$n>\frac{M}{\varepsilon\delta^2}$을 택하면 모든 $x\in[0,1]$에서 $|B_n(f;x)-f(x)|<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon$. 따라서 $B_n(f)\rightrightarrows f$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`어디서도 미분불가능한 연속함수 (바이어슈트라스형)`,
        problem: M`주기 $2$인 톱니함수 $\phi(x)=|x|$ ($-1\le x\le 1$)로 $f(x)=\displaystyle\sum_{n=0}^\infty\left(\frac34\right)^n\phi(4^n x)$를 정의하자. $f$는 $\mathbb R$ 전체에서 연속이지만 어느 점에서도 미분가능하지 않음을 증명하여라.`,
        hint: M`$x$를 고정하고 $\delta_m=\pm\frac12 4^{-m}$을 $4^m x$와 $4^m(x+\delta_m)$ 사이에 정수가 없도록 고르자.`,
        solution: M`
**연속성:** $|\phi(t)|\le 1$이므로 $\left|\left(\frac34\right)^n\phi(4^n x)\right|\le\left(\frac34\right)^n$. M-판정법에 의해 급수는 균등수렴하고 각 항이 연속이므로 $f\in C(\mathbb R)$.

**어디서도 미분불가능:** 임의의 $x\in\mathbb R$와 자연수 $m$을 고정하고, $\delta_m=\pm\frac12 4^{-m}$의 부호를 $4^m x$와 $4^m(x+\delta_m)$ 사이에 정수가 들어가지 않도록 선택한다($|4^m\delta_m|=\frac12$이므로 항상 가능).
$\gamma_n=\dfrac{\phi(4^n(x+\delta_m))-\phi(4^n x)}{\delta_m}$이라 두자.
- $n>m$: $4^n\delta_m=\pm 2\cdot 4^{n-m-1}$은 짝수 정수이고 $\phi$의 주기가 $2$이므로 $\gamma_n=0$.
- $n=m$: $4^m x$와 $4^m(x+\delta_m)$ 사이에 정수가 없어 그 구간에서 $\phi$의 기울기가 $\pm 1$로 일정하므로 $|\gamma_m|=4^m$.
- $0\le n<m$: $|\phi(u)-\phi(v)|\le |u-v|$이므로 $|\gamma_n|\le 4^n$.
따라서
$$\left|\frac{f(x+\delta_m)-f(x)}{\delta_m}\right|=\left|\sum_{n=0}^m\left(\frac34\right)^n\gamma_n\right|\ge 3^m-\sum_{n=0}^{m-1}3^n=3^m-\frac{3^m-1}{2}=\frac{3^m+1}{2}\to\infty.$$
$\delta_m\to 0$인데 차분몫이 발산하므로 $f$는 $x$에서 미분불가능하다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`디니 정리의 세 가정 각각의 필요성`,
        problem: M`디니 정리에서 (a) 단조성, (b) 정의역의 콤팩트성, (c) 극한함수의 연속성 중 각각 하나만 제거했을 때 균등수렴이 실패하는 반례를 모두 구성하여라.`,
        solution: M`
- **(a) 단조성 제거:** $[0,1]$ 위에서 $f_n(x)=nxe^{-nx}$ (또는 지지집합이 $[0,2/n]$이고 높이 $1$인 텐트 함수). 각 $f_n$과 극한 $f\equiv 0$이 연속이고 $[0,1]$이 콤팩트하지만, $\max f_n=f_n(1/n)=e^{-1}\not\to 0$이므로 균등수렴하지 않는다.
- **(b) 콤팩트성 제거:** $(0,1)$ 위에서 $f_n(x)=x^n$. $f_n\downarrow 0$이고 극한 $f\equiv 0$은 $(0,1)$에서 연속이지만, $\sup_{(0,1)}x^n=1\not\to 0$.
- **(c) 극한 연속성 제거:** $[0,1]$ 위에서 $f_n(x)=x^n$. 콤팩트하고 단조감소하지만 극한 $f(x)=1_{\{1\}}(x)$가 불연속이어서 균등수렴하지 않는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`아벨 정리의 역과 양항 타우버(Tauber) 정리`,
        problem: M`(1) $\lim_{x\to 1^-}\sum_{n=0}^\infty a_n x^n=S$가 존재해도 $\sum a_n$이 발산할 수 있음을 반례로 보이고, (2) 모든 $a_n\ge 0$이면 역이 성립함($\sum a_n=S$)을 증명하여라.`,
        solution: M`
(1) 반례: $a_n=(-1)^n$. $|x|<1$에서 $\sum_{n=0}^\infty(-1)^n x^n=\frac{1}{1+x}\to\frac12$ ($x\to 1^-$)이지만 $\sum(-1)^n$은 발산한다.

(2) $a_n\ge 0$이라 하자. 임의의 $N$과 $x\in(0,1)$에 대해
$$\sum_{n=0}^N a_n x^n\le\sum_{n=0}^\infty a_n x^n=f(x).$$
$N$을 고정하고 $x\to 1^-$ 극한을 취하면 $\sum_{n=0}^N a_n\le\lim_{x\to 1^-}f(x)=S$.
$a_n\ge 0$이므로 부분합은 증가하고 $S$로 위로 유계다. 따라서 $\sum_{n=0}^\infty a_n=T\le S$가 수렴한다.
이제 아벨 극한정리를 거꾸로 적용하면 $S=\lim_{x\to 1^-}f(x)=T$, 즉 $\sum_{n=0}^\infty a_n=S$이다.`,
      },
    ],
  },

  // ==================================================================
  // 6. 볼록함수, 유계변동함수와 리만-스틸체스 적분
  // ==================================================================
  {
    id: 'u-bv-rs',
    title: '볼록함수, 유계변동함수와 리만-스틸체스 적분',
    summary: '볼록함수·좌/우도함수·젠센 부등식, 유계변동함수와 조르당 분해, 측도 0과 르베그 리만적분 판정정리, 리만-스틸체스 적분.',
    easy: M`리만 적분의 한계를 깊이 이해하고, 연속 적분과 이산 급수를 하나로 통합하는 실해석의 핵심 도구들을 다룬다.

- **볼록함수:** 그래프 위 두 점을 이은 선분이 늘 그래프 위에 놓이는 함수다. 미분을 가정하지 않아도 열린구간에서 자동으로 연속이며 좌·우도함수가 모두 존재한다. **젠센 부등식**은 산술-기하, 영(Young), 횔더 부등식의 공통 뿌리다.
- **유계변동함수($BV$):** 구간 전체에서 함수가 오르내린 **총 이동 거리(전변동)**가 유한한 함수다. 조르당 분해정리에 의해 모든 $BV$ 함수는 단조증가함수 두 개의 차로 쪼개진다.
- **르베그의 리만 적분가능성 판정정리:** 유계함수가 리만 적분가능할 정확한 조건은 "불연속점들을 아무리 작은 총 길이의 열린구간들로도 덮을 수 있는가(측도 $0$)"다.
- **리만-스틸체스 적분 $\int_a^b f\,d\alpha$:** 구간 길이 $\Delta x_i$ 대신 가중치 변화량 $\Delta\alpha_i$를 곱해 적분한다. $\alpha$가 매끄러우면 보통 적분, 계단함수면 유한합이 되어 **적분과 급수를 하나의 공식**으로 다룬다.`,
    concept: M`
**볼록함수와 젠센 부등식.** 구간 $I$ 위 함수 $f:I\to\mathbb R$가 모든 $x,y\in I$와 $\lambda\in[0,1]$에 대해
$$f(\lambda x+(1-\lambda)y)\le \lambda f(x)+(1-\lambda)f(y)$$
를 만족하면 **볼록(convex)**이라 한다.
- **할선 기울기의 단조성:** $x_1<x_2<x_3$이면 $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}\le\dfrac{f(x_3)-f(x_1)}{x_3-x_1}\le\dfrac{f(x_3)-f(x_2)}{x_3-x_2}$.
- **정칙성:** 볼록함수는 열린구간 $(a,b)$의 모든 점에서 좌도함수 $f'_-(x)$와 우도함수 $f'_+(x)$가 유한하게 존재하며, $x<y\implies f'_-(x)\le f'_+(x)\le f'_-(y)\le f'_+(y)$이다. 따라서 $(a,b)$에서 **연속**(나아가 임의의 닫힌 부분구간에서 립시츠 연속)이고 미분불가능점은 많아야 가산 개다. $f\in C^2(I)$이면 볼록 $\iff f''\ge 0$.
- **젠센(Jensen) 부등식:** $f$가 볼록이고 $\lambda_k\ge 0,\ \sum_{k=1}^n\lambda_k=1$이면 $f\left(\sum_{k=1}^n\lambda_k x_k\right)\le\sum_{k=1}^n\lambda_k f(x_k)$. 적분형: $g\in\mathcal R[a,b]$이면 $f\left(\frac{1}{b-a}\int_a^b g(x)\,dx\right)\le\frac{1}{b-a}\int_a^b f(g(x))\,dx$.

**유계변동함수와 조르당 분해정리.** $f:[a,b]\to\mathbb R$의 분할 $P=\{x_0,\dots,x_n\}$에 대한 변동합은 $V(f,P)=\sum_{i=1}^n |f(x_i)-f(x_{i-1})|$, **전변동**은 $V_a^b(f)=\sup_P V(f,P)$다. $V_a^b(f)<\infty$이면 $f\in BV[a,b]$라 한다.
- 단조함수($V_a^b(f)=|f(b)-f(a)|$), 립시츠 함수, $C^1[a,b]$ 함수($V_a^b(f)=\int_a^b|f'|$)는 모두 $BV[a,b]$에 속한다.
- **조르당 분해정리:** $f\in BV[a,b] \iff f=g-h$인 두 단조증가함수 $g,h$가 존재한다(구체적으로 $g(x)=V_a^x(f)$, $h(x)=V_a^x(f)-f(x)$). 따라서 $BV$ 함수는 불연속점이 많아야 가산 개이고 모두 제1종 불연속이다.

**측도 $0$과 르베그의 리만 적분가능성 판정정리.** $E\subseteq\mathbb R$가 **측도 $0$(measure zero)**이라는 것은 임의의 $\varepsilon>0$에 대해 가산 개의 열린구간족 $\{(a_k,b_k)\}_{k=1}^\infty$가 존재하여 $E\subseteq\bigcup_{k=1}^\infty (a_k,b_k)$이고 $\sum_{k=1}^\infty (b_k-a_k)<\varepsilon$인 것이다. 가산집합과 칸토어 집합은 모두 측도 $0$이다.
- **르베그 판정정리:** 유계함수 $f:[a,b]\to\mathbb R$가 리만 적분가능할 필요충분조건은 $f$의 불연속점 집합 $D_f$가 **측도 $0$**인 것이다.

**리만-스틸체스(Riemann-Stieltjes) 적분.** 단조증가함수 $\alpha:[a,b]\to\mathbb R$와 유계함수 $f:[a,b]\to\mathbb R$에 대해, $\Delta\alpha_i=\alpha(x_i)-\alpha(x_{i-1})\ge 0$을 가중치로 써서 상합·하합을 정의한다:
$$U(f,\alpha,P)=\sum_{i=1}^n M_i\Delta\alpha_i,\qquad L(f,\alpha,P)=\sum_{i=1}^n m_i\Delta\alpha_i.$$
$\inf_P U=\sup_P L$일 때 $f\in\mathcal R(\alpha)$라 하고 공통값을 $\int_a^b f\,d\alpha$로 쓴다($\alpha\in BV[a,b]$는 조르당 분해로 확장).
- $f\in C[a,b]$이고 $\alpha\in BV[a,b]$이면 항상 $f\in\mathcal R(\alpha)$.
- **부분적분:** $f\in\mathcal R(\alpha)\iff \alpha\in\mathcal R(f)$이고 $\int_a^b f\,d\alpha+\int_a^b \alpha\,df=f(b)\alpha(b)-f(a)\alpha(a)$.
- **환원 공식:** (i) $\alpha\in C^1[a,b],\ f\in\mathcal R[a,b]$이면 $\int_a^b f\,d\alpha=\int_a^b f(x)\alpha'(x)\,dx$. (ii) $\alpha$가 점 $c_1,\dots,c_m$에서 도약 $\Delta\alpha_k$를 가지는 계단함수이고 $f$가 각 $c_k$에서 연속이면 $\int_a^b f\,d\alpha=\sum_{k=1}^m f(c_k)\Delta\alpha_k$.
`,
    proofs: [
      {
        title: '볼록함수의 할선 기울기 단조성과 연속성',
        statement: M`볼록함수 $f:(a,b)\to\mathbb R$는 모든 점에서 유한한 좌·우도함수 $f'_-(x)\le f'_+(x)$를 가지며 $(a,b)$에서 연속이다.`,
        proof: M`
**1단계 (할선 기울기 부등식).** $x_1<x_2<x_3$이면 $x_2=\lambda x_1+(1-\lambda)x_3$ ($\lambda=\frac{x_3-x_2}{x_3-x_1}\in(0,1)$). 볼록성 $f(x_2)\le \lambda f(x_1)+(1-\lambda)f(x_3)$를 정리하면
$$(x_3-x_1)f(x_2)\le (x_3-x_2)f(x_1)+(x_2-x_1)f(x_3).$$
양변에서 $(x_3-x_1)f(x_1)$을 빼면 $(x_3-x_1)(f(x_2)-f(x_1))\le (x_2-x_1)(f(x_3)-f(x_1))$, 즉 $\frac{f(x_2)-f(x_1)}{x_2-x_1}\le\frac{f(x_3)-f(x_1)}{x_3-x_1}$.
마찬가지로 $(x_3-x_1)f(x_3)$을 빼면 $\frac{f(x_3)-f(x_1)}{x_3-x_1}\le\frac{f(x_3)-f(x_2)}{x_3-x_2}$를 얻는다.

**2단계 (좌·우도함수와 연속성).** $c\in(a,b)$를 고정하자. 1단계에 의해 $h>0$일 때 $\phi(h)=\frac{f(c+h)-f(c)}{h}$는 $h$가 감소함에 따라 단조감소하고, 임의의 $h'<0$에 대해 $\frac{f(c+h')-f(c)}{h'}\le \phi(h)$로 아래로 유계다.
따라서 단조수렴정리에 의해 유한 극한 $f'_+(c)=\lim_{h\to 0^+}\phi(h)$가 존재한다.
마찬가지로 $h<0$일 때 $\phi(h)$는 $h\to 0^-$에 따라 단조증가하고 $f'_+(c)$로 위로 유계이므로 유한 극한 $f'_-(c)$가 존재하며 $f'_-(c)\le f'_+(c)$다.
좌·우도함수가 모두 유한하므로 $f(c+h)-f(c)=h\phi(h)\to 0$ ($h\to 0^\pm$), 즉 $f$는 $c$에서 연속이다.`,
      },
      {
        title: '조르당(Jordan) 분해정리',
        statement: M`$f\in BV[a,b]$일 필요충분조건은 두 단조증가함수 $g,h:[a,b]\to\mathbb R$가 존재하여 $f=g-h$로 표현되는 것이다.`,
        proof: M`
**($\Leftarrow$)** 단조증가함수는 $V_a^b(g)=g(b)-g(a)<\infty$로 $BV[a,b]$에 속하고, 삼각부등식으로 $V_a^b(g-h)\le V_a^b(g)+V_a^b(h)<\infty$이다.

**($\Rightarrow$)** $f\in BV[a,b]$라 하자. 각 $x\in[a,b]$에 대해 $g(x)=V_a^x(f)$ ($g(a)=0$)로 정의하고 $h(x)=g(x)-f(x)$라 두자. 그러면 $f=g-h$이다.
전변동의 구간가법성 $V_a^y(f)=V_a^x(f)+V_x^y(f)$ ($a\le x<y\le b$)을 이용하자(분할에 $x$를 추가하면 변동합이 감소하지 않음에서 즉시 성립).
1. $x<y$이면 $g(y)-g(x)=V_x^y(f)\ge 0$이므로 $g$는 단조증가다.
2. $x<y$이면 $V_x^y(f)\ge |f(y)-f(x)|\ge f(y)-f(x)$이므로
$$h(y)-h(x)=(g(y)-g(x))-(f(y)-f(x))=V_x^y(f)-(f(y)-f(x))\ge 0,$$
따라서 $h$도 단조증가다.`,
      },
      {
        title: '리만-스틸체스 부분적분 공식',
        statement: M`$f,\alpha:[a,b]\to\mathbb R$에 대해 $f\in\mathcal R(\alpha)$이면 $\alpha\in\mathcal R(f)$이고 $\int_a^b f\,d\alpha+\int_a^b \alpha\,df=f(b)\alpha(b)-f(a)\alpha(a)$이다.`,
        proof: M`
리만-스틸체스 합(표본점 버전)으로 증명하는 것이 가장 깔끔하다. 임의의 분할 $P=\{x_0,\dots,x_n\}$과 표본점 $t_i\in[x_{i-1},x_i]$에 대해 $S(\alpha,f,P,\{t_i\})=\sum_{i=1}^n\alpha(t_i)(f(x_i)-f(x_{i-1}))$을 아벨 부분합으로 변형하자.
$t_0=a$, $t_{n+1}=b$로 놓으면 $f(x_i)\alpha(t_i)-f(x_{i-1})\alpha(t_i)$의 합은 다음과 같이 재배열된다:
$$\begin{aligned}
\sum_{i=1}^n \alpha(t_i)(f(x_i)-f(x_{i-1}))
&= f(b)\alpha(b)-f(a)\alpha(a) \\
&\quad - \left[f(b)(\alpha(b)-\alpha(t_n))+\sum_{i=1}^{n-1}f(x_i)(\alpha(t_{i+1})-\alpha(t_i))+f(a)(\alpha(t_1)-\alpha(a))\right].
\end{aligned}$$
대괄호 안의 식은 분할 $Q=\{a,t_1,t_2,\dots,t_n,b\}$(중복점 제거)에 대해 표본점을 원래 분할점 $x_i\in[t_i,t_{i+1}]$로 잡은 $f$의 $\alpha$에 대한 리만-스틸체스 합 $S(f,\alpha,Q,\{x_i\})$와 정확히 일치한다!
$P$를 충분히 세분하면 $Q$도 세분되므로($\text{mesh}(Q)\le 2\,\text{mesh}(P)$), $f\in\mathcal R(\alpha)$일 때 $S(f,\alpha,Q,\{x_i\})\to\int_a^b f\,d\alpha$이고, 따라서
$$S(\alpha,f,P,\{t_i\})\to f(b)\alpha(b)-f(a)\alpha(a)-\int_a^b f\,d\alpha.$$`,
      },
      {
        title: M`$\alpha\in C^1[a,b]$일 때 리만-스틸체스 적분의 환원`,
        statement: M`$f\in\mathcal R[a,b]$이고 $\alpha\in C^1[a,b]$이면 $f\in\mathcal R(\alpha)$이고 $\int_a^b f\,d\alpha=\int_a^b f(x)\alpha'(x)\,dx$이다.`,
        proof: M`
$f$는 유계($|f(x)|\le M$)이고 $f\alpha'\in\mathcal R[a,b]$이다. 임의의 $\varepsilon>0$을 고정하자.
$\alpha'\in C[a,b]$는 균등연속이므로 $\delta>0$이 존재하여 $|s-t|<\delta\implies |\alpha'(s)-\alpha'(t)|<\varepsilon$이다.
분할 $P=\{x_0,\dots,x_n\}$의 각 구간 길이가 $<\delta$가 되게 잡고 임의의 표본점 $t_i\in[x_{i-1},x_i]$를 고르자.
각 $[x_{i-1},x_i]$에서 $\alpha$에 평균값 정리를 적용하면 $s_i\in(x_{i-1},x_i)$가 있어 $\Delta\alpha_i=\alpha(x_i)-\alpha(x_{i-1})=\alpha'(s_i)\Delta x_i$이다.
그러면 $|s_i-t_i|<\delta$이므로
$$\begin{aligned}
\left|\sum_{i=1}^n f(t_i)\Delta\alpha_i-\sum_{i=1}^n f(t_i)\alpha'(t_i)\Delta x_i\right|
&=\left|\sum_{i=1}^n f(t_i)(\alpha'(s_i)-\alpha'(t_i))\Delta x_i\right| \\
&\le M\varepsilon\sum_{i=1}^n\Delta x_i = M(b-a)\varepsilon.
\end{aligned}$$
$P$를 충분히 세분하면 두 번째 합은 $\int_a^b f(x)\alpha'(x)\,dx$에 $\varepsilon$ 이내로 가까워지므로, $\sum f(t_i)\Delta\alpha_i$는 $\int_a^b f(x)\alpha'(x)\,dx$로 수렴한다.`,
      },
    ],
    examples: [
      {
        title: '젠센 부등식으로 AM-GM과 영(Young) 부등식 유도',
        problem: M`오목함수 $\ln x$에 젠센 부등식을 적용해 (1) 가중 AM-GM 부등식 $a^\lambda b^{1-\lambda}\le \lambda a+(1-\lambda)b$, (2) 영 부등식 $uv\le \dfrac{u^p}{p}+\dfrac{v^q}{q}$ ($u,v>0,\ \frac1p+\frac1q=1,\ p>1$)를 증명하여라.`,
        solution: M`
$f(x)=-\ln x$는 $(0,\infty)$에서 $f''(x)=\frac{1}{x^2}>0$이므로 볼록함수다.
(1) $a,b>0$, $\lambda\in(0,1)$에 대해 젠센 부등식을 적용하면
$$-\ln(\lambda a+(1-\lambda)b)\le -\lambda\ln a-(1-\lambda)\ln b=-\ln(a^\lambda b^{1-\lambda}).$$
양변에 $-1$을 곱하고 지수함수를 취하면 $a^\lambda b^{1-\lambda}\le \lambda a+(1-\lambda)b$.

(2) 위 식에 $\lambda=\frac1p$, $1-\lambda=\frac1q$, $a=u^p$, $b=v^q$를 대입하면 바로
$$uv=(u^p)^{1/p}(v^q)^{1/q}\le\frac{u^p}{p}+\frac{v^q}{q}.$$`,
      },
      {
        title: M`연속이지만 유계변동이 아닌 함수 vs $BV$ 함수`,
        problem: M`$[0,1]$ 위에서 $f(x)=x\sin\frac{\pi}{x}$ ($f(0)=0$)는 연속이지만 $BV[0,1]$에 속하지 않고, $g(x)=x^2\sin\frac{\pi}{x}$ ($g(0)=0$)는 $BV[0,1]$에 속함을 보여라.`,
        solution: M`
**$f\notin BV[0,1]$:** $x_k=\frac{2}{2k+1}$ ($k=0,1,\dots,N$)이라 두면 $\sin(\pi/x_k)=\sin((k+\frac12)\pi)=(-1)^k$이므로 $f(x_k)=\frac{2(-1)^k}{2k+1}$.
분할 $P_N=\{0,x_N,x_{N-1},\dots,x_1,1\}$에 대한 변동합은
$$V(f,P_N)\ge\sum_{k=1}^N |f(x_{k-1})-f(x_k)|=\sum_{k=1}^N\left(\frac{2}{2k-1}+\frac{2}{2k+1}\right)>4\sum_{k=1}^N\frac{1}{2k+1}\to\infty.$$
따라서 $V_0^1(f)=\infty$, 즉 $f\notin BV[0,1]$이다.

**$g\in BV[0,1]$:** $x>0$에서 $g'(x)=2x\sin\frac{\pi}{x}-\pi\cos\frac{\pi}{x}$이므로 $|g'(x)|\le 2+\pi$로 유계이고 $g'(0)=0$이다. 평균값 정리에 의해 $g$는 상수 $2+\pi$의 립시츠 함수이므로 모든 분할 $P$에서 $V(g,P)\le (2+\pi)(1-0)=2+\pi$, 즉 $g\in BV[0,1]$이다.`,
      },
      {
        title: '연속 함수와 계단함수가 섞인 리만-스틸체스 적분',
        problem: M`$\displaystyle\int_0^3 x\,d(x^2+\lfloor x\rfloor)$의 값을 계산하여라.`,
        solution: M`
적분자(integrator)에 대한 선형성으로 둘로 나눈다:
$$\int_0^3 x\,d(x^2+\lfloor x\rfloor)=\int_0^3 x\,d(x^2)+\int_0^3 x\,d\lfloor x\rfloor.$$
1. $\alpha_1(x)=x^2\in C^1[0,3]$이므로 $\int_0^3 x\,d(x^2)=\int_0^3 x\cdot 2x\,dx=\left[\frac23 x^3\right]_0^3=18$.
2. $\alpha_2(x)=\lfloor x\rfloor$는 $[0,3]$에서 $x=1,2,3$에서 각각 $+1$씩 도약하는 계단함수다($x=0$에서는 우연속이므로 도약 없음). $f(x)=x$가 연속이므로
$$\int_0^3 x\,d\lfloor x\rfloor=f(1)\cdot 1+f(2)\cdot 1+f(3)\cdot 1=1+2+3=6.$$
따라서 전체 적분값은 $18+6=24$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`다항함수의 전변동 계산`,
        problem: M`$f(x)=x^3-3x$의 구간 $[-2,2]$ 위 전변동 $V_{-2}^2(f)$를 구하여라.`,
        answer: M`$12$`,
        solution: M`
$f'(x)=3x^2-3=3(x+1)(x-1)$이므로 $[-2,-1]$에서 증가, $[-1,1]$에서 감소, $[1,2]$에서 증가한다.
단조 구간별 변동량의 합으로 계산하면
$$V_{-2}^2(f)=|f(-1)-f(-2)|+|f(1)-f(-1)|+|f(2)-f(1)|=|2-(-2)|+|-2-2|+|2-(-2)|=4+4+4=12.$$`,
      },
      {
        difficulty: 1,
        title: M`기본 리만-스틸체스 적분 계산`,
        problem: M`다음 두 리만-스틸체스 적분을 계산하여라. (1) $\displaystyle\int_0^2(x^2+1)\,d\lfloor x\rfloor$, (2) $\displaystyle\int_0^1 e^x\,d(x^2)$.`,
        answer: M`(1) $7$, (2) $2$`,
        solution: M`
(1) $\lfloor x\rfloor$는 $[0,2]$에서 $x=1,2$에서 도약 $+1$을 가지므로
$$\int_0^2(x^2+1)\,d\lfloor x\rfloor=(1^2+1)\cdot 1+(2^2+1)\cdot 1=2+5=7.$$
(2) $\alpha(x)=x^2\in C^1[0,1]$이므로 부분적분을 쓰면
$$\int_0^1 e^x\,d(x^2)=\int_0^1 2xe^x\,dx=2\left[xe^x-e^x\right]_0^1=2(0-(-1))=2.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`가산집합은 측도 $0$이다`,
        problem: M`모든 가산집합 $E=\{x_1,x_2,\dots\}\subseteq\mathbb R$은 측도 $0$임을 증명하고, 르베그 판정정리를 써서 토마에 함수가 $[0,1]$에서 리만 적분가능함을 한 줄로 결론지어라.`,
        solution: M`
임의의 $\varepsilon>0$을 주자. 각 $k\in\mathbb N$에 대해 열린구간 $I_k=\left(x_k-\dfrac{\varepsilon}{2^{k+2}},\ x_k+\dfrac{\varepsilon}{2^{k+2}}\right)$을 잡으면 $E\subseteq\bigcup_{k=1}^\infty I_k$이고 총 길이는
$$\sum_{k=1}^\infty |I_k|=\sum_{k=1}^\infty\frac{\varepsilon}{2^{k+1}}=\frac{\varepsilon}{2}<\varepsilon.$$
따라서 $E$는 측도 $0$이다.
토마에 함수 $T$는 무리수에서 연속이고 유리수에서만 불연속이므로 $D_T=\mathbb Q\cap[0,1]$은 가산집합, 즉 측도 $0$이다. 유계이므로 르베그 판정정리에 의해 $T\in\mathcal R[0,1]$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`이산 젠센 부등식의 귀납법 증명`,
        problem: M`볼록함수 $f:I\to\mathbb R$에 대해 $\lambda_k\ge 0$, $\sum_{k=1}^n\lambda_k=1$이면 $f\left(\sum_{k=1}^n\lambda_k x_k\right)\le\sum_{k=1}^n\lambda_k f(x_k)$임을 수학적 귀납법으로 증명하여라.`,
        solution: M`
$n=1$은 자명하고 $n=2$는 볼록함수의 정의다. $n$에서 성립한다고 가정하고 $n+1$을 보이자.
$\lambda_{n+1}=1$이면 나머지가 모두 $0$이므로 자명하다. $0\le\lambda_{n+1}<1$이면 $s=1-\lambda_{n+1}=\sum_{k=1}^n\lambda_k>0$이라 두자.
$y=\sum_{k=1}^n\frac{\lambda_k}{s}x_k$라 하면 $\sum_{k=1}^n\frac{\lambda_k}{s}=1$이므로 $y\in I$이고, $n=2$ 볼록성과 귀납 가정을 차례로 쓰면
$$f\left(\sum_{k=1}^{n+1}\lambda_k x_k\right)=f(s y+\lambda_{n+1}x_{n+1})\le s f(y)+\lambda_{n+1}f(x_{n+1})\le s\sum_{k=1}^n\frac{\lambda_k}{s}f(x_k)+\lambda_{n+1}f(x_{n+1})=\sum_{k=1}^{n+1}\lambda_k f(x_k).$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`적분형 젠센 부등식과 $L^p$ 평균 부등식`,
        problem: M`$f\in\mathcal R[a,b]$가 $f(x)\ge 0$이고 $p\ge 1$일 때, 젠센 부등식을 이용해 $\left(\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx\right)^p\le\dfrac{1}{b-a}\displaystyle\int_a^b f(x)^p\,dx$임을 증명하여라.`,
        solution: M`
$\varphi(t)=t^p$ ($t\ge 0$)은 $p\ge 1$일 때 $\varphi''(t)=p(p-1)t^{p-2}\ge 0$이므로 볼록함수다.
균등분할 $x_k=a+\frac{k(b-a)}{n}$ ($k=1,\dots,n$)과 가중치 $\lambda_k=\frac1n$에 이산 젠센 부등식을 적용하면
$$\left(\frac1n\sum_{k=1}^n f(x_k)\right)^p\le\frac1n\sum_{k=1}^n f(x_k)^p.$$
$f, f^p\in\mathcal R[a,b]$이므로 $n\to\infty$ 극한을 취하면 리만합이 평균 적분으로 수렴하여
$$\left(\frac{1}{b-a}\int_a^b f(x)\,dx\right)^p\le\frac{1}{b-a}\int_a^b f(x)^p\,dx.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$C^1$ 함수의 전변동 공식: $V_a^b(f)=\int_a^b|f'|$`,
        problem: M`$f\in C^1[a,b]$이면 $f\in BV[a,b]$이고 $V_a^b(f)=\displaystyle\int_a^b |f'(x)|\,dx$임을 증명하여라.`,
        hint: M`$V(f,P)\le \int_a^b |f'|$는 FTC로 바로 나오고, 반대 부등식은 평균값 정리와 균등연속을 쓰자.`,
        solution: M`
**($\le$)** 임의의 분할 $P=\{x_0,\dots,x_n\}$에 대해 FTC II로
$$V(f,P)=\sum_{i=1}^n|f(x_i)-f(x_{i-1})|=\sum_{i=1}^n\left|\int_{x_{i-1}}^{x_i}f'(t)\,dt\right|\le\sum_{i=1}^n\int_{x_{i-1}}^{x_i}|f'(t)|\,dt=\int_a^b|f'(t)|\,dt.$$
상한을 취하면 $V_a^b(f)\le\int_a^b|f'|$.

**($\ge$)** 임의의 $\varepsilon>0$에 대해 $|f'|$의 균등연속성으로 $\delta>0$을 잡아 $|s-t|<\delta\implies ||f'(s)|-|f'(t)||<\frac{\varepsilon}{b-a}$가 되게 하자.
모든 $\Delta x_i<\delta$인 분할 $P$를 잡으면 각 구간에서 평균값 정리로 $f(x_i)-f(x_{i-1})=f'(c_i)\Delta x_i$인 $c_i\in(x_{i-1},x_i)$가 있다. 그러면
$$\int_a^b|f'(t)|\,dt=\sum_{i=1}^n\int_{x_{i-1}}^{x_i}|f'(t)|\,dt\le\sum_{i=1}^n\left(|f'(c_i)|+\frac{\varepsilon}{b-a}\right)\Delta x_i=V(f,P)+\varepsilon\le V_a^b(f)+\varepsilon.$$
$\varepsilon\to 0$으로 보내면 $\int_a^b|f'|\le V_a^b(f)$. 따라서 등호가 성립한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$BV[a,b]$의 대수 구조 (합과 곱)`,
        problem: M`$f,g\in BV[a,b]$이면 $f+g$와 $fg$도 $BV[a,b]$에 속함을 증명하여라.`,
        solution: M`
먼저 모든 $h\in BV[a,b]$는 유계다: $|h(x)|\le |h(a)|+|h(x)-h(a)|\le |h(a)|+V_a^b(h)$.
따라서 $|f(x)|\le M$, $|g(x)|\le N$인 상수 $M,N$이 존재한다.
임의의 분할 $P=\{x_0,\dots,x_n\}$에 대해:
1. $|(f+g)(x_i)-(f+g)(x_{i-1})|\le |f(x_i)-f(x_{i-1})|+|g(x_i)-g(x_{i-1})|$이므로 $V_a^b(f+g)\le V_a^b(f)+V_a^b(g)<\infty$.
2. $|f(x_i)g(x_i)-f(x_{i-1})g(x_{i-1})|\le |f(x_i)||g(x_i)-g(x_{i-1})|+|g(x_{i-1})||f(x_i)-f(x_{i-1})|\le M|g(x_i)-g(x_{i-1})|+N|f(x_i)-f(x_{i-1})|$.
합하고 상한을 취하면 $V_a^b(fg)\le M V_a^b(g)+N V_a^b(f)<\infty$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`공통 불연속점에서의 리만-스틸체스 적분 실패`,
        problem: M`$[-1,1]$에서 $f(x)=\alpha(x)=\begin{cases}0 & (x<0)\\ 1 & (x\ge 0)\end{cases}$일 때 $\displaystyle\int_{-1}^1 f\,d\alpha$가 존재하지 않음을 상합과 하합으로 증명하여라.`,
        solution: M`
임의의 분할 $P=\{x_0,\dots,x_n\}$에 대해 두 경우로 나누자.
- $0\in P$, 즉 $x_k=0$인 경우: $[x_{k-1},0]$에서 $\Delta\alpha_k=\alpha(0)-\alpha(x_{k-1})=1$, 그리고 나머지 모든 구간에서 $\Delta\alpha_i=0$이다. $[x_{k-1},0]$ 위에서 $M_k=1$($f(0)=1$), $m_k=0$($f(x_{k-1})=0$)이므로 $U(f,\alpha,P)=1$, $L(f,\alpha,P)=0$.
- $0\notin P$, 즉 $0\in(x_{k-1},x_k)$인 경우: $[x_{k-1},x_k]$에서만 $\Delta\alpha_k=1$이고 역시 $M_k=1,\ m_k=0$이므로 $U(f,\alpha,P)=1$, $L(f,\alpha,P)=0$.
모든 분할 $P$에서 $U(f,\alpha,P)-L(f,\alpha,P)=1$이므로 $f\notin\mathcal R(\alpha)$다. (일반적으로 $f$와 $\alpha$가 같은 점에서 같은 방향으로 불연속이면 스틸체스 적분이 존재하지 않는다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`볼록함수의 국소 립시츠성과 미분불가능점의 가산성`,
        problem: M`볼록함수 $f:(a,b)\to\mathbb R$가 임의의 닫힌 부분구간 $[c,d]\subset(a,b)$에서 립시츠 연속이고, $(a,b)$에서 $f$가 미분불가능한 점의 집합이 많아야 가산 개임을 증명하여라.`,
        hint: M`$a<c'<c<d<d'<b$를 잡고 할선 기울기를 $f'_+(c')$와 $f'_-(d')$로 묶자. 미분불가능점 $x$마다 열린구간 $(f'_-(x),f'_+(x))$를 대응시키자.`,
        solution: M`
**국소 립시츠:** $a<c'<c<d<d'<b$를 잡자. 임의의 $x,y\in[c,d]$ ($x<y$)에 대해 할선 기울기 단조성으로
$$f'_+(c')\le\frac{f(x)-f(c')}{x-c'}\le\frac{f(y)-f(x)}{y-x}\le\frac{f(d')-f(y)}{d'-y}\le f'_-(d').$$
$K=\max(|f'_+(c')|,|f'_-(d')|)$이라 두면 $|f(y)-f(x)|\le K|y-x|$ — 즉 $[c,d]$에서 립시츠 연속이다.

**미분불가능점의 가산성:** $x\in(a,b)$에서 $f$가 미분불가능할 필요충분조건은 $f'_-(x)<f'_+(x)$이므로 열린구간 $I_x=(f'_-(x),f'_+(x))$가 비어 있지 않다.
$x<y$이면 $f'_+(x)\le f'_-(y)$이므로 서로 다른 두 미분불가능점 $x\ne y$에 대해 $I_x\cap I_y=\varnothing$이다.
각 $I_x$ 안에 유리수 $q_x\in I_x\cap\mathbb Q$를 하나씩 고르면 단사 대응이 되어 미분불가능점 집합은 많아야 가산 개다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`유계변동함수는 불연속점이 가산 개이고 리만 적분가능`,
        problem: M`모든 $f\in BV[a,b]$는 불연속점이 많아야 가산 개이고, 따라서 리만 적분가능함을 증명하여라.`,
        solution: M`
조르당 분해정리에 의해 $f=g-h$ ($g,h$ 단조증가)로 쓸 수 있다.
단조증가함수 $g$의 각 점 $c\in(a,b)$에서 좌극한 $g(c^-)=\sup_{x<c}g(x)$와 우극한 $g(c^+)=\inf_{x>c}g(x)$가 존재하며 $g(c^-)\le g(c)\le g(c^+)$다.
$g$가 $c$에서 불연속 $\iff g(c^-)<g(c^+)$이므로 열린구간 $J_c=(g(c^-),g(c^+))$가 비어 있지 않고, 단조성에 의해 서로 다른 불연속점 $c_1<c_2$에 대해 $J_{c_1}\cap J_{c_2}=\varnothing$이다.
각 $J_c$마다 유리수를 하나씩 대응시키면 $g$의 불연속점은 많아야 가산 개다.
$h$도 마찬가지이므로 $f=g-h$의 불연속점 집합 $D_f\subseteq D_g\cup D_h$는 많아야 가산 개(측도 $0$)다. 또한 $f$는 유계이므로 르베그 판정정리(또는 $g,h\in\mathcal R[a,b]$의 차)에 의해 $f\in\mathcal R[a,b]$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`리만-스틸체스 적분으로 오일러 합 공식 유도`,
        problem: M`$f\in C^1[1,n]$ ($n\in\mathbb N$)일 때 리만-스틸체스 부분적분을 이용해 **오일러 합 공식**
$$\sum_{k=1}^n f(k)=f(1)+\int_1^n f(x)\,dx+\int_1^n (x-\lfloor x\rfloor)f'(x)\,dx$$
을 증명하여라.`,
        hint: M`$\int_1^n f(x)\,d\lfloor x\rfloor=\sum_{k=2}^n f(k)$에 부분적분을 적용하자.`,
        solution: M`
$[1,n]$에서 $\lfloor x\rfloor$는 $x=1$에서 우연속이고 $x=2,3,\dots,n$에서 각각 $+1$씩 도약하므로
$$\sum_{k=2}^n f(k)=\int_1^n f(x)\,d\lfloor x\rfloor.$$
리만-스틸체스 부분적분을 적용하면($\lfloor n\rfloor=n,\ \lfloor 1\rfloor=1$)
$$\int_1^n f(x)\,d\lfloor x\rfloor = nf(n)-f(1)-\int_1^n \lfloor x\rfloor f'(x)\,dx.$$
한편 보통의 부분적분으로 $\int_1^n x f'(x)\,dx=nf(n)-f(1)-\int_1^n f(x)\,dx$이므로 $nf(n)-f(1)=\int_1^n f(x)\,dx+\int_1^n x f'(x)\,dx$를 대입하면
$$\sum_{k=2}^n f(k)=\int_1^n f(x)\,dx+\int_1^n (x-\lfloor x\rfloor)f'(x)\,dx.$$
양변에 $f(1)$을 더하면 오일러 합 공식을 얻는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`르베그 판정정리 ($\Rightarrow$): 리만 적분가능이면 불연속점은 측도 $0$`,
        problem: M`유계함수 $f\in\mathcal R[a,b]$의 점 $x$에서의 **진동(oscillation)**을 $\omega_f(x)=\inf_{\delta>0}\left(\sup_{I_\delta}f-\inf_{I_\delta}f\right)$ ($I_\delta=[a,b]\cap(x-\delta,x+\delta)$)라 하자. (1) $f$가 $x$에서 불연속 $\iff \omega_f(x)>0$임을 보이고, (2) 각 $k\in\mathbb N$에 대해 $D_{1/k}=\{x\in[a,b]: \omega_f(x)\ge 1/k\}$가 측도 $0$임을 증명하여 $D_f=\bigcup_{k=1}^\infty D_{1/k}$가 측도 $0$임을 보여라.`,
        hint: M`주어진 $\varepsilon>0$에 대해 $U(f,P)-L(f,P)<\frac{\varepsilon}{2k}$인 분할 $P$를 잡자. $D_{1/k}$의 점들 중 분할점은 유한 개이고, 나머지 점들은 $M_i-m_i\ge 1/k$인 부분구간 안에 있다.`,
        solution: M`
(1) $f$가 $x$에서 연속 $\iff \forall\varepsilon>0\ \exists\delta>0:\ \sup_{I_\delta}f-\inf_{I_\delta}f<\varepsilon \iff \omega_f(x)=0$. 따라서 불연속 $\iff \omega_f(x)>0$, 즉 $D_f=\bigcup_{k=1}^\infty D_{1/k}$.

(2) $k\in\mathbb N$과 $\varepsilon>0$을 고정하자. $f\in\mathcal R[a,b]$이므로 $U(f,P)-L(f,P)<\frac{\varepsilon}{2k}$인 분할 $P=\{x_0,\dots,x_n\}$이 존재한다.
$D_{1/k}$의 점들은 두 부류로 나뉜다:
- 분할점 $P$ 자체에 속한 점들: 유한 개($\le n+1$)이므로 총 길이 $<\frac{\varepsilon}{2}$인 열린구간들로 덮을 수 있다.
- 열린 부분구간 $(x_{i-1},x_i)$ 안에 들어가는 점들: 만약 $x\in D_{1/k}\cap(x_{i-1},x_i)$이면 $(x_{i-1},x_i)$가 $x$의 근방이므로 $M_i-m_i\ge\omega_f(x)\ge\frac1k$다.
이러한 인덱스들의 집합을 $J$라 하면
$$\frac{1}{k}\sum_{i\in J}\Delta x_i\le\sum_{i\in J}(M_i-m_i)\Delta x_i\le U(f,P)-L(f,P)<\frac{\varepsilon}{2k},$$
따라서 $\sum_{i\in J}\Delta x_i<\frac{\varepsilon}{2}$이다. 즉 $D_{1/k}$ 전체를 총 길이 $<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon$인 열린구간들로 덮을 수 있어 $D_{1/k}$는 측도 $0$이다.
측도 $0$인 집합의 가산 합집합은 측도 $0$이므로($\varepsilon/2^k$ 덮개), $D_f=\bigcup_{k=1}^\infty D_{1/k}$도 측도 $0$이다.`,
      },
    ],
  },

  // ==================================================================
  // 7. 푸리에 급수와 직교 전개
  // ==================================================================
  {
    id: 'u-fourier',
    title: '푸리에 급수와 직교 전개',
    summary: '삼각계 직교성과 푸리에 계수, L² 최적근사·베셀 부등식, 리만-르베그 보조정리, 디리클레·페예르 핵과 파세발 등식.',
    easy: M`푸리에 급수는 복잡한 주기함수를 **가장 단순한 진동들($\cos nx, \sin nx$ 또는 $e^{inx}$)의 합으로 분해**하는 기술이다. 음악 소리를 기본음과 배음으로 쪼개는 것과 완전히 같다.

- **직교성과 $L^2$ 최적근사:** $\cos nx, \sin nx$들은 내적 관점에서 서로 수직(직교)이다. 그래서 푸리에 계수는 벡터를 직교기저에 정사영하는 공식과 똑같고, $N$차 부분합 $S_N f$는 $N$차 이하 삼각다항식 중 제곱평균 오차($L^2$)를 최소화하는 **최적 근사**다.
- **점별 수렴 vs 체사로 평균:** 놀랍게도 연속함수라도 푸리에 급수 $S_N f$가 어떤 점에서 발산할 수 있다(디리클레 핵이 음수도 가지며 크게 진동하기 때문). 반면 조각별 매끄러우면 점별 수렴하고, 부분합의 산술평균 $\sigma_N f$(페예르 핵, 항상 양수!)를 취하면 **모든 연속 주기함수에 균등수렴**한다!
- **파세발 등식:** 피타고라스 정리의 무한차원 버전이다. 함수의 에너지(제곱 적분)가 푸리에 계수 제곱의 총합과 같으며, 이 하나로 $\sum\frac{1}{n^2}=\frac{\pi^2}{6}$ 같은 난해한 급수 합들이 술술 풀린다.`,
    concept: M`
**내적, 삼각계 직교성과 푸리에 계수.** 주기 $2\pi$인 리만 적분가능 복소(또는 실수) 함수 공간에서 내적과 $L^2$-노름을
$$\langle f,g\rangle=\frac{1}{2\pi}\int_{-\pi}^\pi f(x)\overline{g(x)}\,dx,\qquad \|f\|_2=\sqrt{\langle f,f\rangle}$$
로 정의한다. 복소 지수계 $\{e_n(x)=e^{inx}\}_{n\in\mathbb Z}$는 **정규직교계**다: $\langle e_n,e_m\rangle=\delta_{nm}$.
**푸리에 급수**와 **푸리에 계수**는 (복소형 / 실수형):
$$f(x)\sim\sum_{n=-\infty}^\infty \hat f(n)e^{inx}=\frac{a_0}{2}+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx),$$
$$\hat f(n)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x)e^{-inx}\,dx,\quad a_n=\frac{1}{\pi}\int_{-\pi}^\pi f(x)\cos nx\,dx,\quad b_n=\frac{1}{\pi}\int_{-\pi}^\pi f(x)\sin nx\,dx.$$
$N$차 부분합은 $S_N f(x)=\sum_{n=-N}^N \hat f(n)e^{inx}=\frac{a_0}{2}+\sum_{n=1}^N(a_n\cos nx+b_n\sin nx)$이다.

**$L^2$ 최적근사, 베셀 부등식과 리만-르베그 보조정리.**
- **최적근사:** 임의의 $N$차 삼각다항식 $T_N(x)=\sum_{n=-N}^N c_n e^{inx}$에 대해 $\|f-T_N\|_2^2=\|f-S_N f\|_2^2+\sum_{n=-N}^N|\hat f(n)-c_n|^2$이므로 $T_N=S_N f$일 때 오차가 최소다.
- **베셀(Bessel) 부등식:** $\sum_{n=-\infty}^\infty |\hat f(n)|^2=\frac{a_0^2}{4}+\frac12\sum_{n=1}^\infty(a_n^2+b_n^2)\le\|f\|_2^2$.
- **리만-르베그(Riemann-Lebesgue) 보조정리:** $f\in\mathcal R[-\pi,\pi]$이면 $\lim_{|n|\to\infty}\hat f(n)=0$ (즉 $a_n\to 0,\ b_n\to 0$).

**디리클레 핵과 점별 수렴.** $S_N f(x)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x-t)D_N(t)\,dt$, 여기서 **디리클레 핵**은
$$D_N(t)=\sum_{n=-N}^N e^{int}=\frac{\sin\left(\left(N+\frac12\right)t\right)}{\sin(t/2)}\quad(t\notin 2\pi\mathbb Z),\qquad \frac{1}{2\pi}\int_{-\pi}^\pi D_N(t)\,dt=1.$$
- **디니(Dini) 점별 수렴 정리:** 어떤 $s$와 $\delta>0$에 대해 $\int_0^\delta\frac{|f(x+t)+f(x-t)-2s|}{t}\,dt<\infty$이면 $S_N f(x)\to s$. 특히 $f$가 **조각별 $C^1$**이면 모든 점에서 $S_N f(x)\to\frac{f(x^+)+f(x^-)}{2}$로 수렴한다(연속점에서는 $f(x)$, 점프점에서는 좌·우극한의 평균; 점프 근처에서는 약 $9\%$의 오버슈트인 **깁스 현상**이 남는다).

**페예르(Fejér) 핵과 균등근사.** 부분합의 체사로 평균 $\sigma_N f=\frac{1}{N+1}\sum_{k=0}^N S_k f$는 **페예르 핵**과의 합성곱 $\sigma_N f(x)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x-t)K_N(t)\,dt$이다:
$$K_N(t)=\frac{1}{N+1}\sum_{k=0}^N D_k(t)=\frac{1}{N+1}\left(\frac{\sin\left(\frac{N+1}{2}t\right)}{\sin(t/2)}\right)^2\ge 0.$$
$K_N\ge 0$ (양수성!), 적분 $1$, $0$ 바깥에서 균등 $0$ 수렴(**좋은 핵 / 단위근사**) 덕분에 **페예르 정리**가 성립한다: 모든 연속 $2\pi$-주기함수 $f\in C(\mathbb T)$에 대해 $\sigma_N f\rightrightarrows f$ (균등수렴).

**파세발(Parseval) 등식.** $f\in\mathcal R[-\pi,\pi]$이면 $\|S_N f-f\|_2\to 0$이고
$$\frac{1}{2\pi}\int_{-\pi}^\pi |f(x)|^2\,dx=\sum_{n=-\infty}^\infty|\hat f(n)|^2=\frac{a_0^2}{4}+\frac12\sum_{n=1}^\infty(a_n^2+b_n^2).$$
`,
    proofs: [
      {
        title: M`$L^2$ 최적근사, 베셀 부등식과 리만-르베그 보조정리`,
        statement: M`$f\in\mathcal R[-\pi,\pi]$와 임의의 $N$차 삼각다항식 $T_N=\sum_{n=-N}^N c_n e_n$에 대해 $\|f-T_N\|_2^2=\|f\|_2^2-\sum_{n=-N}^N|\hat f(n)|^2+\sum_{n=-N}^N|\hat f(n)-c_n|^2$이며, 따라서 $\sum_{n=-\infty}^\infty|\hat f(n)|^2\le\|f\|_2^2$이고 $\lim_{|n|\to\infty}\hat f(n)=0$이다.`,
        proof: M`
정규직교성 $\langle e_n,e_m\rangle=\delta_{nm}$과 $\langle f,e_n\rangle=\hat f(n)$을 이용해 내적을 전개한다:
$$\begin{aligned}
\|f-T_N\|_2^2 &= \langle f-T_N,f-T_N\rangle = \|f\|_2^2 - \sum_{n=-N}^N \overline{c_n}\hat f(n) - \sum_{n=-N}^N c_n\overline{\hat f(n)} + \sum_{n=-N}^N |c_n|^2 \\
&= \|f\|_2^2 - \sum_{n=-N}^N |\hat f(n)|^2 + \sum_{n=-N}^N |\hat f(n)-c_n|^2.
\end{aligned}$$
마지막 항은 $\ge 0$이고 $c_n=\hat f(n)$ ($T_N=S_N f$)일 때 정확히 $0$이므로 $S_N f$가 유일한 $L^2$ 최적근사다.
또한 $T_N=S_N f$를 대입하면 $0\le\|f-S_N f\|_2^2=\|f\|_2^2-\sum_{n=-N}^N|\hat f(n)|^2$, 즉 $\sum_{n=-N}^N|\hat f(n)|^2\le\|f\|_2^2$.
$N\to\infty$를 취하면 **베셀 부등식** $\sum_{n=-\infty}^\infty|\hat f(n)|^2\le\|f\|_2^2<\infty$를 얻는다.
수렴 급수의 일반항은 $0$으로 수렴하므로 **리만-르베그 보조정리** $\lim_{|n|\to\infty}\hat f(n)=0$이 즉각 따라온다!`,
      },
      {
        title: '디니(Dini) 점별 수렴 정리',
        statement: M`$2\pi$-주기함수 $f\in\mathcal R[-\pi,\pi]$에 대해 어떤 $x,s$와 $\delta\in(0,\pi)$가 존재하여 $\displaystyle\int_0^\delta\frac{|f(x+t)+f(x-t)-2s|}{t}\,dt<\infty$이면 $\lim_{N\to\infty}S_N f(x)=s$이다.`,
        proof: M`
디리클레 핵의 짝수성과 $\frac{1}{2\pi}\int_{-\pi}^\pi D_N(t)\,dt=1$을 쓰면
$$S_N f(x)-s=\frac{1}{2\pi}\int_{-\pi}^\pi (f(x-t)-s)D_N(t)\,dt=\frac{1}{2\pi}\int_0^\pi (f(x+t)+f(x-t)-2s)\frac{\sin\left(\left(N+\frac12\right)t\right)}{\sin(t/2)}\,dt.$$
$\sin\left(\left(N+\frac12\right)t\right)=\sin(Nt)\cos(t/2)+\cos(Nt)\sin(t/2)$로 전개하면
$$S_N f(x)-s=\frac{1}{2\pi}\int_0^\pi g(t)\sin(Nt)\,dt+\frac{1}{2\pi}\int_0^\pi h(t)\cos(Nt)\,dt,$$
여기서 $h(t)=f(x+t)+f(x-t)-2s$는 유계 적분가능하고, $g(t)=\dfrac{f(x+t)+f(x-t)-2s}{\sin(t/2)}\cos(t/2)$이다.
$t\in(0,\pi]$에서 $\frac{t}{\pi}\le\sin\frac t2\le\frac t2$이므로 디니 조건에 의해 $\int_0^\pi|g(t)|\,dt<\infty$다(구체적으로는 임의의 $\varepsilon>0$에 대해 $\eta\in(0,\delta)$를 $\int_0^\eta|g(t)|\,dt<\varepsilon$이 되게 잡고, $[\eta,\pi]$ 위에서 $g$는 유계 리만 적분가능이므로 리만-르베그 보조정리에 의해 $\int_\eta^\pi g(t)\sin(Nt)\,dt\to 0$).
$\int_0^\pi h(t)\cos(Nt)\,dt\to 0$도 리만-르베그 보조정리로 성립하므로 $\lim_{N\to\infty}(S_N f(x)-s)=0$이다.`,
      },
      {
        title: '페예르(Fejér) 정리 (연속 주기함수의 균등근사)',
        statement: M`연속 $2\pi$-주기함수 $f\in C(\mathbb T)$에 대해 푸리에 부분합의 체사로 평균 $\sigma_N f$는 $\mathbb R$ 전체에서 $f$로 균등수렴한다.`,
        proof: M`
페예르 핵 $K_N(t)=\frac{1}{N+1}\left(\frac{\sin\frac{N+1}{2}t}{\sin(t/2)}\right)^2$은 다음 세 성질(**좋은 핵**)을 가진다:
1. $K_N(t)\ge 0$ (양수성),
2. $\frac{1}{2\pi}\int_{-\pi}^\pi K_N(t)\,dt=\frac{1}{N+1}\sum_{k=0}^N 1=1$,
3. 임의의 $\delta\in(0,\pi)$에 대해 $\delta\le|t|\le\pi$이면 $\sin^2(t/2)\ge\sin^2(\delta/2)$이므로
$$0\le K_N(t)\le\frac{1}{(N+1)\sin^2(\delta/2)}\to 0\quad(N\to\infty\text{ 일 때 균등}).$$

이제 임의의 $\varepsilon>0$을 고정하자. $f$는 연속 주기함수이므로 유계($|f(x)|\le M$)이고 $\mathbb R$ 전체에서 균등연속이다. 따라서 $\delta\in(0,\pi)$가 존재하여 $|t|<\delta\implies |f(x-t)-f(x)|<\frac{\varepsilon}{2}$ (모든 $x$에 대해)이다.
성질 1, 2를 써서 적분을 $|t|<\delta$와 $\delta\le|t|\le\pi$로 쪼개자:
$$\begin{aligned}
|\sigma_N f(x)-f(x)| &= \left|\frac{1}{2\pi}\int_{-\pi}^\pi (f(x-t)-f(x))K_N(t)\,dt\right| \\
&\le \frac{1}{2\pi}\int_{|t|<\delta}|f(x-t)-f(x)|K_N(t)\,dt + \frac{1}{2\pi}\int_{\delta\le|t|\le\pi}2M K_N(t)\,dt \\
&< \frac{\varepsilon}{2}\cdot 1 + \frac{2M}{(N+1)\sin^2(\delta/2)}.
\end{aligned}$$
$N$을 $\frac{2M}{(N+1)\sin^2(\delta/2)}<\frac{\varepsilon}{2}$이 되도록 잡으면 모든 $x\in\mathbb R$에서 $|\sigma_N f(x)-f(x)|<\varepsilon$. 따라서 $\sigma_N f\rightrightarrows f$이다.`,
      },
      {
        title: M`파세발(Parseval) 등식 ($f\in C(\mathbb T)$)`,
        statement: M`$f\in C(\mathbb T)$이면 $\lim_{N\to\infty}\|f-S_N f\|_2=0$이고 $\displaystyle\frac{1}{2\pi}\int_{-\pi}^\pi |f(x)|^2\,dx=\sum_{n=-\infty}^\infty|\hat f(n)|^2$이다.`,
        proof: M`
임의의 $\varepsilon>0$을 주자. 페예르 정리에 의해 $\sigma_M f$는 $M$차 삼각다항식이면서 $\|f-\sigma_M f\|_\infty<\varepsilon$인 $M$이 존재한다.
그러면 $\|f-\sigma_M f\|_2\le\|f-\sigma_M f\|_\infty<\varepsilon$이다.
이제 모든 $N\ge M$에 대해 $\sigma_M f$도 차수 $\le N$인 삼각다항식이므로, $S_N f$의 $L^2$ 최적근사 성질에 의해
$$\|f-S_N f\|_2\le\|f-\sigma_M f\|_2<\varepsilon.$$
따라서 $\lim_{N\to\infty}\|f-S_N f\|_2^2=0$이다.
한편 정리 1에서 보인 직교 분해 공식 $\|f-S_N f\|_2^2=\|f\|_2^2-\sum_{n=-N}^N|\hat f(n)|^2$에 $N\to\infty$를 취하면
$$\|f\|_2^2=\lim_{N\to\infty}\sum_{n=-N}^N|\hat f(n)|^2=\sum_{n=-\infty}^\infty|\hat f(n)|^2.$$
(일반 $f\in\mathcal R[-\pi,\pi]$도 연속함수로 $L^2$ 근사하여 동일하게 성립한다.)`,
      },
    ],
    examples: [
      {
        title: M`톱니파 $f(x)=x$의 푸리에 급수와 바젤 문제 ($\sum 1/n^2=\pi^2/6$)`,
        problem: M`$(-\pi,\pi)$에서 $f(x)=x$로 정의된 $2\pi$-주기함수의 푸리에 급수를 구하고, 파세발 등식을 이용해 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$을 증명하여라.`,
        solution: M`
$f(x)=x$는 기함수이므로 모든 $a_n=0$이다. $n\ge 1$에 대해 부분적분으로
$$b_n=\frac{2}{\pi}\int_0^\pi x\sin(nx)\,dx=\frac{2}{\pi}\left[-\frac{x\cos(nx)}{n}+\frac{\sin(nx)}{n^2}\right]_0^\pi=\frac{2(-1)^{n-1}}{n}.$$
따라서 $x\sim 2\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}\sin(nx)$이다(조각별 $C^1$이므로 $(-\pi,\pi)$에서 점별 수렴, $x=\pm\pi$에서는 $0$으로 수렴).
이제 파세발 등식을 적용하자:
$$\frac{1}{2\pi}\int_{-\pi}^\pi x^2\,dx=\frac{\pi^2}{3}=\frac12\sum_{n=1}^\infty b_n^2=\frac12\sum_{n=1}^\infty\frac{4}{n^2}=2\sum_{n=1}^\infty\frac{1}{n^2}.$$
양변을 $2$로 나누면 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$을 얻는다.`,
      },
      {
        title: M`삼각파 $f(x)=|x|$의 푸리에 급수와 급수 합 응용`,
        problem: M`$[-\pi,\pi]$에서 $f(x)=|x|$의 푸리에 급수를 구하고, 이를 이용해 $\sum_{k=0}^\infty\frac{1}{(2k+1)^2}=\frac{\pi^2}{8}$과 $\sum_{k=0}^\infty\frac{1}{(2k+1)^4}=\frac{\pi^4}{96}$을 구하여라.`,
        solution: M`
$f(x)=|x|$는 우함수이므로 $b_n=0$.
$$a_0=\frac{2}{\pi}\int_0^\pi x\,dx=\pi,\qquad a_n=\frac{2}{\pi}\int_0^\pi x\cos(nx)\,dx=\frac{2}{\pi}\left[\frac{x\sin(nx)}{n}+\frac{\cos(nx)}{n^2}\right]_0^\pi=\frac{2((-1)^n-1)}{\pi n^2}.$$
짝수 $n$에서 $a_n=0$, 홀수 $n=2k+1$에서 $a_{2k+1}=-\frac{4}{\pi(2k+1)^2}$.
$f$는 연속이고 조각별 $C^1$이며 급수가 M-판정법으로 균등수렴하므로 모든 $x\in[-\pi,\pi]$에서
$$|x|=\frac{\pi}{2}-\frac{4}{\pi}\sum_{k=0}^\infty\frac{\cos((2k+1)x)}{(2k+1)^2}.$$
1. $x=0$ 대입: $0=\frac{\pi}{2}-\frac{4}{\pi}\sum_{k=0}^\infty\frac{1}{(2k+1)^2}\implies\sum_{k=0}^\infty\frac{1}{(2k+1)^2}=\frac{\pi^2}{8}$.
2. 파세발 등식: $\frac{\pi^2}{3}=\frac{\pi^2}{4}+\frac12\sum_{k=0}^\infty\frac{16}{\pi^2(2k+1)^4}\implies\frac{8}{\pi^2}\sum_{k=0}^\infty\frac{1}{(2k+1)^4}=\frac{\pi^2}{12}\implies\sum_{k=0}^\infty\frac{1}{(2k+1)^4}=\frac{\pi^4}{96}$.`,
      },
      {
        title: M`구형파 $\operatorname{sgn}(x)$의 푸리에 급수와 불연속점 수렴`,
        problem: M`$(-\pi,\pi)$에서 $f(x)=\operatorname{sgn}(x)$ ($x>0$이면 $1$, $x<0$이면 $-1$, $x=0$이면 $0$)의 푸리에 급수를 구하고, 각 점에서의 수렴값을 디니 정리로 확인하여라.`,
        solution: M`
기함수이므로 $a_n=0$. $n\ge 1$에 대해
$$b_n=\frac{2}{\pi}\int_0^\pi \sin(nx)\,dx=\frac{2(1-(-1)^n)}{\pi n}=\begin{cases}\dfrac{4}{\pi n} & (n\text{ 홀수}),\\ 0 & (n\text{ 짝수}).\end{cases}$$
따라서 $f(x)\sim\dfrac{4}{\pi}\sum_{k=0}^\infty\dfrac{\sin((2k+1)x)}{2k+1}$이다.
$f$는 조각별 $C^1$이므로 $(0,\pi)$에서는 $+1$, $(-\pi,0)$에서는 $-1$로 수렴하고, 점프 불연속점 $x=0$과 $x=\pm\pi$에서는 좌·우극한의 평균 $\frac{1+(-1)}{2}=0$으로 수렴한다(실제로 각 항 $\sin((2k+1)x)$가 $0$이다). $x=\frac{\pi}{2}$를 대입하면 라이프니츠 공식 $\frac{\pi}{4}=\sum_{k=0}^\infty\frac{(-1)^k}{2k+1}$을 다시 얻는다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$f(x)=x^2$의 푸리에 급수와 급수 합`,
        problem: M`$[-\pi,\pi]$에서 $f(x)=x^2$의 푸리에 급수를 구하고, $x=\pi$와 $x=0$을 대입해 $\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$과 $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^2}=\frac{\pi^2}{12}$를 구하여라.`,
        answer: M`$x^2=\dfrac{\pi^2}{3}+4\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos(nx)$`,
        solution: M`
우함수이므로 $b_n=0$. $a_0=\frac{2}{\pi}\int_0^\pi x^2\,dx=\frac{2\pi^2}{3}$이므로 $\frac{a_0}{2}=\frac{\pi^2}{3}$.
부분적분을 두 번 쓰면
$$a_n=\frac{2}{\pi}\int_0^\pi x^2\cos(nx)\,dx=\frac{2}{\pi}\left[\frac{x^2\sin nx}{n}+\frac{2x\cos nx}{n^2}-\frac{2\sin nx}{n^3}\right]_0^\pi=\frac{4(-1)^n}{n^2}.$$
$f$는 연속이고 조각별 $C^1$이므로 모든 $x\in[-\pi,\pi]$에서 $x^2=\frac{\pi^2}{3}+4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos(nx)$.
- $x=\pi$: $\pi^2=\frac{\pi^2}{3}+4\sum_{n=1}^\infty\frac{1}{n^2}\implies \sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$.
- $x=0$: $0=\frac{\pi^2}{3}+4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\implies \sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^2}=\frac{\pi^2}{12}$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`삼각계 $\{1,\cos nx,\sin nx\}$의 직교성 증명`,
        problem: M`임의의 자연수 $m,n$에 대해 $\int_{-\pi}^\pi \cos(mx)\cos(nx)\,dx=\pi\delta_{mn}$, $\int_{-\pi}^\pi \sin(mx)\sin(nx)\,dx=\pi\delta_{mn}$, $\int_{-\pi}^\pi \cos(mx)\sin(nx)\,dx=0$임을 직접 증명하여라.`,
        solution: M`
1. 곱을 합으로 바꾸는 공식 $\cos(mx)\cos(nx)=\frac12(\cos(m-n)x+\cos(m+n)x)$를 적분한다. $m\ne n$이면 $m\pm n\ne 0$이므로 각 항의 적분이 $0$이다. $m=n$이면 $\frac12\int_{-\pi}^\pi(1+\cos 2nx)\,dx=\pi$.
2. $\sin(mx)\sin(nx)=\frac12(\cos(m-n)x-\cos(m+n)x)$를 적분하면 $m\ne n$일 때 $0$, $m=n$일 때 $\frac12\int_{-\pi}^\pi(1-\cos 2nx)\,dx=\pi$.
3. $\cos(mx)\sin(nx)$는 기함수이므로 대칭구간 $[-\pi,\pi]$에서의 적분은 $0$이다.`,
      },
      {
        difficulty: 1,
        title: M`$f(x)=|\sin x|$의 푸리에 급수`,
        problem: M`$[-\pi,\pi]$에서 $f(x)=|\sin x|$의 푸리에 급수를 구하여라.`,
        answer: M`$|\sin x|=\dfrac{2}{\pi}-\dfrac{4}{\pi}\displaystyle\sum_{k=1}^\infty\frac{\cos(2kx)}{4k^2-1}$`,
        solution: M`
우함수이므로 $b_n=0$. $a_0=\frac{2}{\pi}\int_0^\pi\sin x\,dx=\frac{4}{\pi}$, 즉 $\frac{a_0}{2}=\frac{2}{\pi}$.
$n=1$: $a_1=\frac{2}{\pi}\int_0^\pi\sin x\cos x\,dx=0$.
$n\ge 2$:
$$a_n=\frac{1}{\pi}\int_0^\pi(\sin(n+1)x-\sin(n-1)x)\,dx=\frac{1}{\pi}\left[\frac{-\cos(n+1)x}{n+1}+\frac{\cos(n-1)x}{n-1}\right]_0^\pi.$$
홀수 $n$이면 $n\pm 1$이 짝수이므로 $a_n=0$. 짝수 $n=2k$이면 $n\pm 1$이 홀수이므로
$$a_{2k}=\frac{2}{\pi}\left(\frac{1}{2k+1}-\frac{1}{2k-1}\right)=-\frac{4}{\pi(4k^2-1)}.$$
따라서 $|\sin x|=\frac{2}{\pi}-\frac{4}{\pi}\sum_{k=1}^\infty\frac{\cos(2kx)}{4k^2-1}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`복소 푸리에 계수와 실수 푸리에 계수의 관계`,
        problem: M`실함수 $f\in\mathcal R[-\pi,\pi]$의 복소 푸리에 계수 $\hat f(n)$과 실수 계수 $a_n,b_n$ 사이에 $\hat f(0)=\frac{a_0}{2}$, $\hat f(n)=\frac{a_n-ib_n}{2}$ ($n\ge 1$), $\hat f(-n)=\overline{\hat f(n)}$이 성립하고, 두 형태의 부분합 $S_N f$가 완전히 일치함을 증명하여라.`,
        solution: M`
오일러 공식 $e^{-inx}=\cos(nx)-i\sin(nx)$을 대입하면
$$\hat f(n)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x)(\cos nx-i\sin nx)\,dx=\frac{a_n-ib_n}{2}\quad(n\ge 1),$$
$n=0$이면 $\hat f(0)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x)\,dx=\frac{a_0}{2}$.
$f$가 실함수이므로 $\hat f(-n)=\frac{1}{2\pi}\int_{-\pi}^\pi f(x)e^{inx}\,dx=\overline{\hat f(n)}=\frac{a_n+ib_n}{2}$이다.
따라서 $n\ge 1$에 대해
$$\hat f(n)e^{inx}+\hat f(-n)e^{-inx}=\frac{a_n-ib_n}{2}(\cos nx+i\sin nx)+\frac{a_n+ib_n}{2}(\cos nx-i\sin nx)=a_n\cos nx+b_n\sin nx.$$
$n=1,\dots,N$을 합하고 $\hat f(0)=\frac{a_0}{2}$을 더하면 두 부분합이 정확히 같다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`파세발 등식으로 $\sum_{n=1}^\infty \frac{1}{n^4}=\frac{\pi^4}{90}$ 유도`,
        problem: M`문제 1에서 구한 $f(x)=x^2$의 푸리에 급수에 파세발 등식을 적용하여 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^4}=\frac{\pi^4}{90}$을 증명하여라.`,
        answer: M`$\dfrac{\pi^4}{90}$`,
        solution: M`
$f(x)=x^2$의 푸리에 계수는 $a_0=\frac{2\pi^2}{3}$, $a_n=\frac{4(-1)^n}{n^2}$, $b_n=0$이다.
파세발 등식의 좌변은
$$\frac{1}{2\pi}\int_{-\pi}^\pi x^4\,dx=\frac{1}{2\pi}\cdot\frac{2\pi^5}{5}=\frac{\pi^4}{5}.$$
우변은
$$\frac{a_0^2}{4}+\frac12\sum_{n=1}^\infty a_n^2=\frac{\pi^4}{9}+\frac12\sum_{n=1}^\infty\frac{16}{n^4}=\frac{\pi^4}{9}+8\sum_{n=1}^\infty\frac{1}{n^4}.$$
양변을 등치시키면 $8\sum_{n=1}^\infty\frac{1}{n^4}=\pi^4\left(\frac15-\frac19\right)=\frac{4\pi^4}{45}$, 즉 $\sum_{n=1}^\infty\frac{1}{n^4}=\frac{\pi^4}{90}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`함수의 매끄러움과 푸리에 계수의 감소 속도`,
        problem: M`$2\pi$-주기함수 $f\in C^k(\mathbb T)$이면 모든 $n\in\mathbb Z$에 대해 $\widehat{f^{(k)}}(n)=(in)^k\hat f(n)$이고, $k\ge 2$이면 $f$의 푸리에 급수가 $\mathbb R$ 전체에서 $f$로 절대·균등수렴함을 증명하여라.`,
        solution: M`
$k=1$일 때 부분적분과 주기성($f(\pi)=f(-\pi)$)으로
$$\widehat{f'}(n)=\frac{1}{2\pi}\int_{-\pi}^\pi f'(x)e^{-inx}\,dx=\frac{1}{2\pi}\left[f(x)e^{-inx}\right]_{-\pi}^\pi+\frac{in}{2\pi}\int_{-\pi}^\pi f(x)e^{-inx}\,dx=in\,\hat f(n).$$
귀납법으로 $\widehat{f^{(k)}}(n)=(in)^k\hat f(n)$이다.
$f^{(k)}$가 연속이므로 유계($|f^{(k)}(x)|\le M$)이고 따라서 $|\widehat{f^{(k)}}(n)|\le M$. 즉 $n\ne 0$일 때
$$|\hat f(n)|\le\frac{M}{|n|^k}.$$
$k\ge 2$이면 $\sum_{n\ne 0}\frac{M}{|n|^k}<\infty$이므로 바이어슈트라스 M-판정법에 의해 $S_N f$가 어떤 연속함수 $g$로 균등수렴한다. 그러면 체사로 평균 $\sigma_N f$도 같은 $g$로 수렴하고, 페예르 정리에 의해 $\sigma_N f\rightrightarrows f$이므로 $g=f$, 즉 $S_N f\rightrightarrows f$이다.`,
      },
      {
        difficulty: 2,
        title: M`$e^{ax}$의 복소 푸리에 급수와 $\sum\frac{1}{n^2+a^2}$ 공식`,
        problem: M`$a\in\mathbb R\setminus\{0\}$일 때 $(-\pi,\pi)$에서 $f(x)=e^{ax}$의 복소 푸리에 계수 $\hat f(n)$을 구하고, $x=\pi$에서의 점별 수렴을 이용해 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2+a^2}=\frac{\pi\coth(\pi a)}{2a}-\frac{1}{2a^2}$임을 보여라.`,
        answer: M`$\hat f(n)=\dfrac{(-1)^n\sinh(\pi a)}{\pi(a-in)}$`,
        solution: M`
$$\hat f(n)=\frac{1}{2\pi}\int_{-\pi}^\pi e^{(a-in)x}\,dx=\frac{e^{(a-in)\pi}-e^{-(a-in)\pi}}{2\pi(a-in)}=\frac{(-1)^n\sinh(\pi a)}{\pi(a-in)}=\frac{(-1)^n\sinh(\pi a)(a+in)}{\pi(a^2+n^2)}.$$
$f$는 조각별 $C^1$이고 $x=\pi$에서 좌극한 $e^{\pi a}$, 우극한 $e^{-\pi a}$를 가지므로 디니 정리에 의해 $x=\pi$에서 푸리에 급수는 평균 $\frac{e^{\pi a}+e^{-\pi a}}{2}=\cosh(\pi a)$로 수렴한다.
$e^{in\pi}=(-1)^n$을 대입하고 대칭 항($n$과 $-n$)을 묶으면 허수부가 상쇄되어
$$\cosh(\pi a)=\lim_{N\to\infty}\sum_{n=-N}^N\hat f(n)(-1)^n=\frac{\sinh(\pi a)}{\pi}\left(\frac{1}{a}+2a\sum_{n=1}^\infty\frac{1}{n^2+a^2}\right).$$
정리하면 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2+a^2}=\frac{\pi\coth(\pi a)}{2a}-\frac{1}{2a^2}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`푸리에 계수의 유일성 정리`,
        problem: M`연속 $2\pi$-주기함수 $f,g\in C(\mathbb T)$가 모든 $n\in\mathbb Z$에 대해 $\hat f(n)=\hat g(n)$을 만족하면 $f\equiv g$임을 증명하여라.`,
        solution: M`
$h=f-g\in C(\mathbb T)$라 두면 모든 $n\in\mathbb Z$에 대해 $\hat h(n)=0$이다.
따라서 모든 $N$에 대해 부분합 $S_N h\equiv 0$이고 체사로 평균 $\sigma_N h\equiv 0$이다.
페예르 정리에 의해 $\sigma_N h\rightrightarrows h$이므로 $h\equiv 0$, 즉 $f\equiv g$이다. (파세발 등식을 써서 $\|h\|_2^2=\sum|\hat h(n)|^2=0\implies h\equiv 0$으로도 즉시 증명된다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`디리클레 핵의 $L^1$-노름 발산`,
        problem: M`디리클레 핵 $D_N(t)=\dfrac{\sin\left(\left(N+\frac12\right)t\right)}{\sin(t/2)}$의 $L^1$-노름(르베그 상수)이 $\displaystyle\frac{1}{2\pi}\int_{-\pi}^\pi |D_N(t)|\,dt\ge\frac{4}{\pi^2}\ln(N+1)\to\infty$임을 증명하여라.`,
        hint: M`$0<t\le\pi$에서 $\sin(t/2)\le t/2$를 쓰고 $u=\left(N+\frac12\right)t$로 치환하자.`,
        solution: M`
$D_N$은 짝수 함수이고 $t\in(0,\pi]$에서 $0<\sin(t/2)\le t/2$이므로
$$\frac{1}{2\pi}\int_{-\pi}^\pi|D_N(t)|\,dt=\frac{1}{\pi}\int_0^\pi\frac{\left|\sin\left(\left(N+\frac12\right)t\right)\right|}{\sin(t/2)}\,dt\ge\frac{2}{\pi}\int_0^\pi\frac{\left|\sin\left(\left(N+\frac12\right)t\right)\right|}{t}\,dt.$$
$u=\left(N+\frac12\right)t$로 치환하고 $[0,N\pi]$를 길이 $\pi$인 $N$개 구간으로 쪼개면
$$\begin{aligned}
\frac{2}{\pi}\int_0^{(N+\frac12)\pi}\frac{|\sin u|}{u}\,du &\ge \frac{2}{\pi}\sum_{k=0}^{N-1}\int_{k\pi}^{(k+1)\pi}\frac{|\sin u|}{(k+1)\pi}\,du \\
&= \frac{2}{\pi}\sum_{k=0}^{N-1}\frac{2}{(k+1)\pi}=\frac{4}{\pi^2}\sum_{k=1}^N\frac{1}{k}\ge\frac{4}{\pi^2}\ln(N+1)\to\infty.
\end{aligned}$$
(함수해석의 균등유계성 원리와 결합하면, 이 발산이 곧 푸리에 급수가 발산하는 연속함수의 존재로 이어진다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`페예르 핵의 닫힌 공식 유도`,
        problem: M`$D_k(t)=\dfrac{\sin\left(\left(k+\frac12\right)t\right)}{\sin(t/2)}$로부터 페예르 핵이 $t\notin 2\pi\mathbb Z$에서 $K_N(t)=\dfrac{1}{N+1}\displaystyle\sum_{k=0}^N D_k(t)=\dfrac{1}{N+1}\left(\dfrac{\sin\left(\frac{N+1}{2}t\right)}{\sin(t/2)}\right)^2$임을 증명하여라.`,
        hint: M`삼각함수 곱-차 공식 $2\sin(t/2)\sin\left(\left(k+\frac12\right)t\right)=\cos(kt)-\cos((k+1)t)$의 망원합을 쓰자.`,
        solution: M`
$t\notin 2\pi\mathbb Z$이면 $\sin(t/2)\ne 0$. 각 $k=0,1,\dots,N$에 대해
$$2\sin\frac{t}{2}\sin\left(\left(k+\frac12\right)t\right)=\cos(kt)-\cos((k+1)t).$$
$k=0$부터 $N$까지 모두 더하면 망원합이 되어
$$2\sin\frac{t}{2}\sum_{k=0}^N\sin\left(\left(k+\frac12\right)t\right)=\cos 0-\cos((N+1)t)=1-\cos((N+1)t)=2\sin^2\left(\frac{N+1}{2}t\right).$$
양변을 $2(N+1)\sin^2(t/2)$로 나누면
$$K_N(t)=\frac{1}{N+1}\sum_{k=0}^N\frac{\sin\left(\left(k+\frac12\right)t\right)}{\sin(t/2)}=\frac{1}{N+1}\left(\frac{\sin\left(\frac{N+1}{2}t\right)}{\sin(t/2)}\right)^2.$$`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`비르팅거(Wirtinger) 부등식`,
        problem: M`$f\in C^1(\mathbb T)$가 $\displaystyle\int_{-\pi}^\pi f(x)\,dx=0$을 만족하면 $\displaystyle\int_{-\pi}^\pi |f(x)|^2\,dx\le\int_{-\pi}^\pi |f'(x)|^2\,dx$임을 파세발 등식으로 증명하고, 등호가 성립하는 함수의 꼴을 구하여라.`,
        answer: M`등호 조건: $f(x)=A\cos x+B\sin x$`,
        solution: M`
$\int_{-\pi}^\pi f=0$이므로 $\hat f(0)=0$이다. 또한 문제 6에 의해 $\widehat{f'}(n)=in\,\hat f(n)$이므로 $|\widehat{f'}(n)|^2=n^2|\hat f(n)|^2$.
$f$와 $f'$에 각각 파세발 등식을 적용하면
$$\frac{1}{2\pi}\int_{-\pi}^\pi |f(x)|^2\,dx=\sum_{n\ne 0}|\hat f(n)|^2\le\sum_{n\ne 0}n^2|\hat f(n)|^2=\sum_{n=-\infty}^\infty|\widehat{f'}(n)|^2=\frac{1}{2\pi}\int_{-\pi}^\pi |f'(x)|^2\,dx.$$
양변에 $2\pi$를 곱하면 원하는 부등식을 얻는다.
등호가 성립할 필요충분조건은 모든 $|n|\ge 2$에서 $(n^2-1)|\hat f(n)|^2=0$, 즉 $\hat f(n)=0$ ($|n|\ge 2$)이다. 유일성 정리에 의해 $f(x)=\hat f(1)e^{ix}+\hat f(-1)e^{-ix}=A\cos x+B\sin x$ 꼴뿐이다. (이 부등식이 곧 평면의 등주 부등식 $4\pi A\le L^2$의 핵심 증명 도구다!)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`원 위 열방정식의 푸리에 급수 해와 매끄러움`,
        problem: M`초기 온도 $f\in C(\mathbb T)$에 대해 $u(x,t)=\displaystyle\sum_{n=-\infty}^\infty \hat f(n)e^{-n^2 t}e^{inx}$ ($t>0$)로 정의하자. 모든 $t>0$에 대해 $u(x,t)$가 $x,t$에 관해 무한 번 미분가능하고 열방정식 $u_t=u_{xx}$를 만족하며, $\lim_{t\to 0^+}\|u(\cdot,t)-f\|_2=0$임을 증명하여라.`,
        hint: M`임의의 $t_0>0$에 대해 $t\ge t_0$일 때 $n^{2k}e^{-n^2 t}\le n^{2k}e^{-n^2 t_0}$에 M-판정법을 적용하자.`,
        solution: M`
**1단계 ($C^\infty$ 및 열방정식):** 임의의 $t_0>0$과 자연수 $k,m$을 고정하자. $|\hat f(n)|\le\|f\|_\infty=M$이다.
일반항 $u_n(x,t)=\hat f(n)e^{-n^2 t}e^{inx}$을 $x$로 $k$번, $t$로 $m$번 편미분하면
$$\left|\frac{\partial^{k+m} u_n}{\partial x^k\partial t^m}\right|=|\hat f(n)||n|^{k+2m}e^{-n^2 t}\le M|n|^{k+2m}e^{-n^2 t_0}\quad(t\ge t_0).$$
지수 감소 $e^{-n^2 t_0}$가 다항식 성장을 압도하므로 $\sum_{n=-\infty}^\infty M|n|^{k+2m}e^{-n^2 t_0}<\infty$다. M-판정법에 의해 모든 편도함수 급수가 $\mathbb R\times[t_0,\infty)$에서 균등수렴하므로 항별 편미분이 허용된다. 따라서 $u\in C^\infty(\mathbb R\times(0,\infty))$이고
$$u_t=\sum_{n=-\infty}^\infty (-n^2)\hat f(n)e^{-n^2 t}e^{inx}=\sum_{n=-\infty}^\infty (in)^2\hat f(n)e^{-n^2 t}e^{inx}=u_{xx}.$$

**2단계 (초기조건의 $L^2$ 수렴):** 파세발 등식으로
$$\|u(\cdot,t)-f\|_2^2=\sum_{n=-\infty}^\infty |\hat f(n)|^2(1-e^{-n^2 t})^2.$$
임의의 $\varepsilon>0$에 대해 $\sum_{|n|>N}|\hat f(n)|^2<\frac{\varepsilon}{2}$인 $N$을 고르자($\sum|\hat f(n)|^2<\infty$). 그러면 $0\le 1-e^{-n^2 t}\le 1$이므로
$$\|u(\cdot,t)-f\|_2^2\le\sum_{|n|\le N}|\hat f(n)|^2(1-e^{-n^2 t})^2+\frac{\varepsilon}{2}.$$
유한합은 $t\to 0^+$일 때 $0$으로 가므로 충분히 작은 $t>0$에 대해 $\|u(\cdot,t)-f\|_2^2<\varepsilon$, 즉 $\lim_{t\to 0^+}\|u(\cdot,t)-f\|_2=0$이다.`,
      },
    ],
  },
]);
})();
