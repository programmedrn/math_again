(function () {
const M = String.raw;
MATH.addTopics('ud', [
  // ==================================================================
  // 1. 멱급수 해법, Frobenius 방법과 특수함수
  // ==================================================================
  {
    id: 'd-series',
    title: '멱급수 해법, Frobenius 방법과 특수함수',
    summary: '보통점 주위 멱급수 해법과 Legendre 다항식, 정칙특이점·결정방정식·Frobenius 방법, Bessel 방정식과 제1종 Bessel 함수의 성질.',
    easy: M`상수계수 선형방정식은 $e^{rx}$로 바로 풀리지만, 계수가 $x$에 따라 변하는 $(1-x^2)y''-2xy'+n(n+1)y=0$ 같은 방정식은 초등함수로 닫힌 해가 나오지 않는 경우가 대부분이다.
이때 해를 무한 다항식, 즉 **멱급수** $\sum a_n(x-x_0)^n$로 놓고 계수들 사이의 점화식을 푸는 것이 멱급수 해법이다.

- **보통점(Ordinary Point):** 방정식을 $y''+P(x)y'+Q(x)y=0$으로 정리했을 때 $P,Q$가 멀쩡히 해석적이면, 일반 멱급수만으로 선형독립인 두 해가 깔끔하게 나온다(Legendre 방정식).
- **정칙특이점(Regular Singular Point):** $P$나 $Q$가 $x_0$에서 발산하더라도 $(x-x_0)P$, $(x-x_0)^2Q$가 해석적이면, 일반 멱급수 앞에 $(x-x_0)^r$을 곱하는 **Frobenius 방법**으로 해를 구할 수 있다(Bessel 방정식).
- 이렇게 태어난 Legendre 다항식과 Bessel 함수는 구면·원통 대칭 물리 문제(전자기학·양자역학·진동)에서 사인·코사인의 역할을 대신하는 **특수함수**가 된다.`,
    concept: M`
**보통점과 특이점.** 2계 선형 동차방정식
$$y''+P(x)y'+Q(x)y=0$$
에서 $P(x), Q(x)$가 $x=x_0$ 근방에서 멱급수로 전개될 때(즉 해석적일 때) $x_0$을 **보통점**(ordinary point), 그렇지 않으면 **특이점**(singular point)이라 한다.

- **Fuchs 정리 (보통점):** $x_0$이 보통점이고 $P,Q$의 멱급수가 $|x-x_0|<R$에서 수렴하면, 방정식은 $y(x)=\sum_{n=0}^\infty a_n(x-x_0)^n$ 꼴의 선형독립인 두 해를 가지며 그 수렴반경은 적어도 $R$ 이상이다. 여기서 $a_0=y(x_0),\ a_1=y'(x_0)$가 임의의 상수이고 나머지 $a_n$은 점화식으로 결정된다.

**Legendre 방정식과 Legendre 다항식.**
$$(1-x^2)y''-2xy'+\alpha(\alpha+1)y=0$$
에서 $x=0$은 보통점($R=1$)이다. $y=\sum_{n=0}^\infty a_n x^n$을 대입하면 점화식
$$a_{n+2}=-\frac{(\alpha-n)(\alpha+n+1)}{(n+2)(n+1)}a_n$$
을 얻는다. $\alpha=m\in\mathbb Z_{\ge 0}$이면 짝수 또는 홀수 급수 중 하나가 $m$차 다항식으로 절단된다. 표준화 조건 $P_m(1)=1$을 만족하는 다항식이 **Legendre 다항식** $P_m(x)$이며, **Rodrigues 공식**
$$P_m(x)=\frac{1}{2^m m!}\frac{d^m}{dx^m}\bigl[(x^2-1)^m\bigr]$$
을 만족한다($P_0=1$, $P_1=x$, $P_2=\frac12(3x^2-1)$, $P_3=\frac12(5x^3-3x)$). 또한 $[-1,1]$에서 직교성 $\int_{-1}^1 P_m(x)P_n(x)\,dx=\frac{2}{2n+1}\delta_{mn}$이 성립한다.

**정칙특이점과 Frobenius 방법.** 특이점 $x_0$에서 $p(x)=(x-x_0)P(x)$와 $q(x)=(x-x_0)^2Q(x)$가 모두 $x_0$에서 해석적이면 $x_0$을 **정칙특이점**(regular singular point), 아니면 **비정칙특이점**이라 한다. 편의를 위해 $x_0=0$이라 두고 $x>0$에서 **Frobenius 급수**
$$y(x)=x^r\sum_{n=0}^\infty a_n x^n=\sum_{n=0}^\infty a_n x^{n+r}\quad(a_0\ne 0)$$
를 대입한다. 최저차항 $x^{r-2}$의 계수에서 **결정방정식**(indicial equation)
$$F(r)=r(r-1)+p_0 r+q_0=0\qquad\bigl(p_0=\lim_{x\to 0}xP(x),\ q_0=\lim_{x\to 0}x^2Q(x)\bigr)$$
이 나오며, 두 근 $r_1,r_2$ ($\operatorname{Re}r_1\ge\operatorname{Re}r_2$)를 **지수**(exponents)라 한다.

- **Frobenius 정리 ($x>0$):** $x=0$이 정칙특이점이고 $p,q$가 $|x|<R$에서 해석적이면,
  1. 큰 근 $r_1$에 대해서는 항상 해 $y_1(x)=x^{r_1}\sum_{n=0}^\infty a_n x^n$ ($a_0=1$)이 존재한다($0<x<R$).
  2. $r_1-r_2\notin\mathbb Z_{\ge 0}$이면 작은 근 $r_2$에 대해서도 독립인 해 $y_2(x)=x^{r_2}\sum_{n=0}^\infty b_n x^n$ ($b_0=1$)이 존재한다.
  3. $r_1=r_2$이면 제2해는 $y_2(x)=y_1(x)\ln x + x^{r_1}\sum_{n=1}^\infty c_n x^n$ 꼴이다.
  4. $r_1-r_2=N\in\mathbb Z_{>0}$이면 제2해는 $y_2(x)=C y_1(x)\ln x + x^{r_2}\sum_{n=0}^\infty c_n x^n$ ($c_0=1$) 꼴이며, 상수 $C$는 $0$일 수도 있다.

**Bessel 방정식과 제1종 Bessel 함수.** 차수 $\nu\ge 0$인 **Bessel 방정식**
$$x^2y''+xy'+(x^2-\nu^2)y=0$$
은 $x=0$을 정칙특이점으로 가지며 결정방정식은 $r^2-\nu^2=0$, 즉 $r=\pm\nu$다. $r=\nu$에서 $a_0=\frac{1}{2^\nu\Gamma(\nu+1)}$로 표준화한 해가 **제1종 Bessel 함수**
$$J_\nu(x)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\left(\frac{x}{2}\right)^{2k+\nu}$$
이다($\Gamma(z+1)=z\Gamma(z)$). $\nu\notin\mathbb Z$이면 $J_\nu$와 $J_{-\nu}$가 선형독립이지만, $\nu=n\in\mathbb Z_{\ge 0}$이면 $J_{-n}(x)=(-1)^n J_n(x)$로 종속이 되어 $\ln x$ 항을 포함하는 **제2종 Bessel 함수** $Y_n(x)$가 제2해가 된다.
`,
    proofs: [
      {
        title: M`Frobenius 점화식과 $r_1-r_2\notin\mathbb Z_{\ge 0}$일 때의 형식해 구성`,
        statement: M`$x=0$이 $x^2y''+xp(x)y'+q(x)y=0$의 정칙특이점이고 $p(x)=\sum_{k=0}^\infty p_k x^k$, $q(x)=\sum_{k=0}^\infty q_k x^k$라 하자. 결정방정식 $F(r)=r(r-1)+p_0 r+q_0=0$의 두 근 $r_1,r_2$가 $r_1-r_2\notin\mathbb Z_{\ge 0}$를 만족하면 $r=r_1$과 $r=r_2$ 각각에서 모든 계수 $a_n$이 유일하게 결정된다.`,
        proof: M`
$y(x)=\sum_{n=0}^\infty a_n x^{n+r}$ ($a_0\ne 0$)을 방정식에 대입하고 $x^{n+r}$의 계수를 모은다.
$x^2y''$에서는 $(n+r)(n+r-1)a_n$이 나오고, $xp(x)y'$에서는 $\sum_{k=0}^n p_k(n-k+r)a_{n-k}$, $q(x)y$에서는 $\sum_{k=0}^n q_k a_{n-k}$가 나온다.
$k=0$ 항을 분리하면 $n\ge 0$에 대해
$$\bigl[(n+r)(n+r-1)+p_0(n+r)+q_0\bigr]a_n + \sum_{k=1}^n \bigl[(n-k+r)p_k+q_k\bigr]a_{n-k}=0,$$
즉
$$F(r+n)a_n = -\sum_{k=1}^n \bigl[(n-k+r)p_k+q_k\bigr]a_{n-k}.$$
$n=0$일 때 $F(r)a_0=0$이고 $a_0\ne 0$이므로 결정방정식 $F(r)=0$을 얻는다.
$n\ge 1$에서 $a_n$을 구하려면 $F(r+n)\ne 0$이어야 한다. $F(s)=(s-r_1)(s-r_2)$이므로
$$F(r_1+n)=n(r_1-r_2+n),\qquad F(r_2+n)=n(r_2-r_1+n).$$
$\operatorname{Re}r_1\ge\operatorname{Re}r_2$이므로 모든 $n\ge 1$에 대해 $F(r_1+n)\ne 0$이다(따라서 $r_1$에서는 항상 형식해가 구성된다).
또한 $r_1-r_2\notin\mathbb Z_{\ge 0}$이면 모든 $n\ge 1$에 대해 $r_2-r_1+n\ne 0$이므로 $F(r_2+n)\ne 0$이 되어, $r=r_2$에서도 $a_0=1$로부터 모든 $a_n$이 유일하게 결정된다.`,
      },
      {
        title: 'Legendre 다항식의 직교성',
        statement: M`서로 다른 음이 아닌 정수 $m\ne n$에 대해 $\displaystyle\int_{-1}^1 P_m(x)P_n(x)\,dx=0$이다.`,
        proof: M`
Legendre 방정식은 $\bigl[(1-x^2)y'\bigr]'+n(n+1)y=0$으로 쓸 수 있다.
$P_m,P_n$이 각각 만족하는 방정식에 $P_n,P_m$을 곱해 빼면
$$P_n\bigl[(1-x^2)P_m'\bigr]'-P_m\bigl[(1-x^2)P_n'\bigr]'+\bigl(m(m+1)-n(n+1)\bigr)P_m P_n=0.$$
앞의 두 항은 완전도함수 $\dfrac{d}{dx}\Bigl[(1-x^2)(P_n P_m'-P_m P_n')\Bigr]$이다. 양변을 $[-1,1]$에서 적분하면
$$\Bigl[(1-x^2)(P_n P_m'-P_m P_n')\Bigr]_{-1}^1 + (m-n)(m+n+1)\int_{-1}^1 P_m(x)P_n(x)\,dx=0.$$
$x=\pm 1$에서 $1-x^2=0$이고 $P_m,P_n$은 다항식이므로 경계항은 $0$이다.
$m\ne n$이고 $m,n\ge 0$이므로 $(m-n)(m+n+1)\ne 0$. 따라서 $\int_{-1}^1 P_m(x)P_n(x)\,dx=0$이다.`,
      },
      {
        title: M`제1종 Bessel 함수 $J_\nu(x)$의 전체 수렴성과 미분 항등식`,
        statement: M`임의의 $\nu\ge 0$에 대해 $J_\nu(x)$의 급수는 모든 $x>0$에서 수렴하며, 다음 두 미분 항등식이 성립한다:
$$\frac{d}{dx}\bigl[x^\nu J_\nu(x)\bigr]=x^\nu J_{\nu-1}(x),\qquad \frac{d}{dx}\bigl[x^{-\nu} J_\nu(x)\bigr]=-x^{-\nu} J_{\nu+1}(x).$$`,
        proof: M`
먼저 수렴반경을 본다. $k$번째 항을 $u_k(x)=\dfrac{(-1)^k}{k!\Gamma(k+\nu+1)}(x/2)^{2k+\nu}$라 두면 $\Gamma(z+1)=z\Gamma(z)$에 의해
$$\left|\frac{u_{k+1}(x)}{u_k(x)}\right|=\frac{x^2}{4(k+1)(k+\nu+1)}\to 0\qquad(k\to\infty)$$
이므로 비판정법에 의해 모든 $x>0$에서 절대수렴하며 임의의 유계구간에서 균등수렴한다(항별 미분 가능).
이제 첫 번째 항등식을 보인다:
$$x^\nu J_\nu(x)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\frac{x^{2k+2\nu}}{2^{2k+\nu}}.$$
항별로 미분하고 $2(k+\nu)\big/\Gamma(k+\nu+1)=2/\Gamma(k+\nu)$를 쓰면
$$\frac{d}{dx}\bigl[x^\nu J_\nu(x)\bigr]=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu)}\frac{x^{2k+2\nu-1}}{2^{2k+\nu-1}}=x^\nu\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu)}\left(\frac{x}{2}\right)^{2k+\nu-1}=x^\nu J_{\nu-1}(x).$$
두 번째 항등식은 $x^{-\nu}J_\nu(x)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\frac{x^{2k}}{2^{2k+\nu}}$을 미분한다. $k=0$ 항은 상수이므로 사라지고 $k=m+1$로 지수를 옮기면
$$\frac{d}{dx}\bigl[x^{-\nu} J_\nu(x)\bigr]=\sum_{k=1}^\infty\frac{(-1)^k\cdot 2k}{k!\,\Gamma(k+\nu+1)}\frac{x^{2k-1}}{2^{2k+\nu}}=-x^{-\nu}\sum_{m=0}^\infty\frac{(-1)^m}{m!\,\Gamma(m+\nu+2)}\left(\frac{x}{2}\right)^{2m+\nu+1}=-x^{-\nu}J_{\nu+1}(x).$$`,
      },
      {
        title: M`정수 차수 대칭성 $J_{-n}(x)=(-1)^n J_n(x)$과 반정수 $J_{1/2}(x)$`,
        statement: M`(1) 음이 아닌 정수 $n$에 대해 $J_{-n}(x)=(-1)^n J_n(x)$이다. (2) $x>0$에서 $J_{1/2}(x)=\sqrt{\dfrac{2}{\pi x}}\sin x$이다.`,
        proof: M`
(1) $1/\Gamma(z)$는 $z=0,-1,-2,\dots$에서 $0$인 전해석함수다. 따라서 $J_{-n}(x)$의 급수에서 $k=0,1,\dots,n-1$ 항은 $k-n+1\le 0$이므로 $1/\Gamma(k-n+1)=0$이 되어 모두 소거된다. 남은 $k\ge n$ 항에서 $m=k-n$으로 치환하면
$$J_{-n}(x)=\sum_{k=n}^\infty\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\left(\frac{x}{2}\right)^{2k-n}=\sum_{m=0}^\infty\frac{(-1)^{m+n}}{(m+n)!\,m!}\left(\frac{x}{2}\right)^{2m+n}=(-1)^n J_n(x).$$
(2) $\nu=\frac12$일 때 $\Gamma\!\left(\frac12\right)=\sqrt\pi$와 $\Gamma(z+1)=z\Gamma(z)$를 반복 적용하면
$$\Gamma\!\left(k+\frac32\right)=\left(k+\frac12\right)\left(k-\frac12\right)\cdots\frac12\sqrt\pi=\frac{(2k+1)!}{2^{2k+1}k!}\sqrt\pi.$$
따라서 $k!\,\Gamma\!\left(k+\frac32\right)=\dfrac{(2k+1)!\sqrt\pi}{2^{2k+1}}$이므로
$$J_{1/2}(x)=\sum_{k=0}^\infty\frac{(-1)^k 2^{2k+1}}{(2k+1)!\sqrt\pi}\left(\frac{x}{2}\right)^{2k+1/2}=\sqrt{\frac{2}{\pi x}}\sum_{k=0}^\infty\frac{(-1)^k x^{2k+1}}{(2k+1)!}=\sqrt{\frac{2}{\pi x}}\sin x.$$`,
      },
    ],
    examples: [
      {
        title: M`Airy 방정식 $y''-xy=0$의 멱급수 해`,
        problem: M`Airy 방정식 $y''-xy=0$의 보통점 $x=0$ 주위 멱급수 일반해를 구하여라.`,
        solution: M`
$P(x)=0,\ Q(x)=-x$는 모든 실수에서 해석적이므로 수렴반경은 $\infty$다.
$y=\sum_{n=0}^\infty a_n x^n$을 대입하면
$$\sum_{n=2}^\infty n(n-1)a_n x^{n-2}-\sum_{n=0}^\infty a_n x^{n+1}=0.$$
첫째 급수에서 $k=n-2$, 둘째 급수에서 $k=n+1$로 지수를 맞추면
$$2a_2+\sum_{k=1}^\infty\bigl[(k+2)(k+1)a_{k+2}-a_{k-1}\bigr]x^k=0.$$
따라서 $a_2=0$이고 $a_{k+2}=\dfrac{a_{k-1}}{(k+2)(k+1)}$ ($k\ge 1$)다.
$a_2=a_5=a_8=\cdots=0$이고, $3m$꼴과 $3m+1$꼴을 각각 풀면
$$y_1(x)=1+\frac{x^3}{3\cdot 2}+\frac{x^6}{6\cdot 5\cdot 3\cdot 2}+\cdots=1+\sum_{m=1}^\infty\frac{x^{3m}}{(2\cdot 3)(5\cdot 6)\cdots((3m-1)(3m))},$$
$$y_2(x)=x+\frac{x^4}{4\cdot 3}+\frac{x^7}{7\cdot 6\cdot 4\cdot 3}+\cdots=x+\sum_{m=1}^\infty\frac{x^{3m+1}}{(3\cdot 4)(6\cdot 7)\cdots((3m)(3m+1))}.$$
일반해는 $y=a_0 y_1(x)+a_1 y_2(x)$다.`,
      },
      {
        title: M`Frobenius 방법 ($r_1-r_2\notin\mathbb Z$)`,
        problem: M`$2x^2y''+3xy'-(1+x)y=0$ ($x>0$)의 $x=0$ 주위 두 선형독립 Frobenius 해를 구하여라.`,
        solution: M`
표준형 $y''+\frac{3}{2x}y'-\frac{1+x}{2x^2}y=0$에서 $p(x)=\frac32$, $q(x)=-\frac{1+x}{2}$가 해석적이므로 $x=0$은 정칙특이점이다.
결정방정식은 $F(r)=r(r-1)+\frac32 r-\frac12=r^2+\frac12 r-\frac12=(r+1)\left(r-\frac12\right)=0$이므로 $r_1=\frac12$, $r_2=-1$.
$r_1-r_2=\frac32\notin\mathbb Z$이므로 두 근 모두 순수 Frobenius 급수 해를 준다.
$y=\sum_{n=0}^\infty a_n x^{n+r}$을 대입하면
$$\sum_{n=0}^\infty\bigl[2(n+r)(n+r-1)+3(n+r)-1\bigr]a_n x^{n+r}-\sum_{n=0}^\infty a_n x^{n+r+1}=0.$$
괄호 안은 $2F(n+r)=(2n+2r-1)(n+r+1)$이므로 $n\ge 1$에서
$$a_n=\frac{a_{n-1}}{(2n+2r-1)(n+r+1)}.$$
- $r_1=\frac12$: $a_n=\dfrac{a_{n-1}}{2n(n+3/2)}=\dfrac{a_{n-1}}{n(2n+3)}$ ⟹ $y_1(x)=x^{1/2}\left(1+\frac{x}{5}+\frac{x^2}{70}+\frac{x^3}{1890}+\cdots\right)$.
- $r_2=-1$: $a_n=\dfrac{a_{n-1}}{(2n-3)n}$ ⟹ $y_2(x)=x^{-1}\left(1-x-\frac{x^2}{2}-\frac{x^3}{18}-\cdots\right)$.`,
      },
      {
        title: M`Bessel 미분 항등식을 이용한 적분과 $J_{3/2}(x)$ 계산`,
        problem: M`(1) $\displaystyle\int x^3 J_2(x)\,dx$를 구하여라. (2) $J_{1/2}(x)=\sqrt{\frac{2}{\pi x}}\sin x$로부터 $J_{3/2}(x)$를 유도하여라.`,
        solution: M`
(1) $\dfrac{d}{dx}\bigl[x^\nu J_\nu(x)\bigr]=x^\nu J_{\nu-1}(x)$에서 $\nu=3$으로 두면 $\dfrac{d}{dx}\bigl[x^3 J_3(x)\bigr]=x^3 J_2(x)$다.
따라서 바로
$$\int x^3 J_2(x)\,dx = x^3 J_3(x)+C.$$

(2) $\dfrac{d}{dx}\bigl[x^{-\nu}J_\nu(x)\bigr]=-x^{-\nu}J_{\nu+1}(x)$에 $\nu=\frac12$를 대입하면
$$x^{-1/2}J_{3/2}(x)=-\frac{d}{dx}\bigl[x^{-1/2}J_{1/2}(x)\bigr]=-\sqrt{\frac{2}{\pi}}\frac{d}{dx}\left(\frac{\sin x}{x}\right)=-\sqrt{\frac{2}{\pi}}\frac{x\cos x-\sin x}{x^2}.$$
양변에 $x^{1/2}$를 곱하면
$$J_{3/2}(x)=\sqrt{\frac{2}{\pi x}}\left(\frac{\sin x}{x}-\cos x\right).$$`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`특이점의 분류`,
        problem: M`방정식 $x^2(x-1)^3 y'' + x(x-1)y' + (x+2)y = 0$의 모든 특이점을 찾고, 각각 정칙특이점인지 비정칙특이점인지 판정하여라.`,
        answer: M`$x=0$: 정칙특이점, $x=1$: 비정칙특이점`,
        solution: M`
표준형 $y''+P(x)y'+Q(x)y=0$에서
$$P(x)=\frac{1}{x(x-1)^2},\qquad Q(x)=\frac{x+2}{x^2(x-1)^3}.$$
특이점은 $x=0$과 $x=1$이다.
- $x=0$: $xP(x)=\frac{1}{(x-1)^2}$, $x^2Q(x)=\frac{x+2}{(x-1)^3}$이 모두 $x=0$에서 해석적이므로 **정칙특이점**.
- $x=1$: $(x-1)P(x)=\frac{1}{x(x-1)}$이 $x=1$에서 발산하므로(게다가 $(x-1)^2Q(x)$도 발산) **비정칙특이점**.`,
      },
      {
        difficulty: 1,
        title: M`멱급수로 $y''+y=0$ 풀기`,
        problem: M`$y''+y=0$에 $y=\sum_{n=0}^\infty a_n x^n$을 대입하여 계수 점화식을 구하고, 일반해가 $a_0\cos x+a_1\sin x$임을 확인하여라.`,
        answer: M`$a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$, $y=a_0\cos x+a_1\sin x$`,
        solution: M`
$\sum_{n=0}^\infty\bigl[(n+2)(n+1)a_{n+2}+a_n\bigr]x^n=0$이므로 $a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$.
짝수항은 $a_{2k}=\dfrac{(-1)^k}{(2k)!}a_0$, 홀수항은 $a_{2k+1}=\dfrac{(-1)^k}{(2k+1)!}a_1$이 되어
$$y(x)=a_0\sum_{k=0}^\infty\frac{(-1)^k x^{2k}}{(2k)!}+a_1\sum_{k=0}^\infty\frac{(-1)^k x^{2k+1}}{(2k+1)!}=a_0\cos x+a_1\sin x.$$`,
      },
      {
        difficulty: 1,
        title: M`결정방정식과 지수 구하기`,
        problem: M`$x^2 y''+x(1-x)y'-y=0$에서 $x=0$이 정칙특이점임을 확인하고 결정방정식과 두 지수 $r_1,r_2$를 구하여라.`,
        answer: M`$r^2-1=0$, $r_1=1,\ r_2=-1$`,
        solution: M`
$xP(x)=1-x$ ($p_0=1$), $x^2Q(x)=-1$ ($q_0=-1$)이 모두 다항식이므로 $x=0$은 정칙특이점이다.
결정방정식은 $r(r-1)+1\cdot r-1=r^2-1=0$이므로 $r_1=1$, $r_2=-1$이다.
($r_1-r_2=2\in\mathbb Z_{>0}$이므로 제2해에 $\ln x$ 항이 나타날 수 있다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`보통점 멱급수 해의 수렴반경 하한`,
        problem: M`$(1+x^2)y''+xy'-y=0$의 $x=0$ 주위 멱급수 해의 점화식을 구하고, 임의의 비자명 해의 수렴반경이 정확히 $1$(또는 다항식 해의 경우 $\infty$)임을 보여라.`,
        hint: M`짝수차 해와 홀수차 해를 나누어 보고 비판정법을 적용하자.`,
        solution: M`
$y=\sum_{n=0}^\infty a_n x^n$을 대입하면
$$\sum_{n=0}^\infty (n+2)(n+1)a_{n+2}x^n+\sum_{n=0}^\infty\bigl[n(n-1)+n-1\bigr]a_n x^n=0.$$
즉 $a_{n+2}=-\dfrac{n^2-1}{(n+2)(n+1)}a_n=-\dfrac{n-1}{n+2}a_n$ ($n\ge 0$).
- 홀수항: $n=1$일 때 $a_3=0$이므로 $a_3=a_5=\cdots=0$. 따라서 $y_2(x)=x$는 다항식 해(수렴반경 $\infty$).
- 짝수항: $a_2=\frac12 a_0$, $a_4=-\frac{1}{4}a_2$, 일반적으로 $n=2k\ge 2$에 대해
$$\left|\frac{a_{2k+2}x^{2k+2}}{a_{2k}x^{2k}}\right|=\frac{2k-1}{2k+2}|x|^2\to |x|^2\quad(k\to\infty).$$
따라서 $a_0\ne 0$인 해의 수렴반경은 정확히 $R=1$이다. 이는 복소평면에서 $P(z)=\frac{z}{1+z^2}$의 가장 가까운 특이점이 $z=\pm i$($|z|=1$)인 사실과 일치한다.`,
      },
      {
        difficulty: 2,
        title: M`Frobenius 해법으로 두 독립해 구하기`,
        problem: M`$2xy''+y'+y=0$ ($x>0$)의 $x=0$ 주위 Frobenius 해를 모두 구하고, 초등함수로 닫힌 꼴을 써라.`,
        answer: M`$y_1(x)=\cos\sqrt{2x}$, $y_2(x)=\sin\sqrt{2x}$ (상수배 차이 허용)`,
        solution: M`
$xP(x)=\frac12$, $x^2Q(x)=\frac12 x$이므로 $x=0$은 정칙특이점. 결정방정식은 $r(r-1)+\frac12 r=r\left(r-\frac12\right)=0$ ⟹ $r_1=\frac12,\ r_2=0$.
$y=\sum_{n=0}^\infty a_n x^{n+r}$을 대입하면
$$(n+r)(2n+2r-1)a_n+a_{n-1}=0\quad(n\ge 1).$$
- $r_1=\frac12$: $a_n=\dfrac{-a_{n-1}}{(n+\frac12)(2n)}=\dfrac{-2a_{n-1}}{(2n+1)(2n)}$ ⟹ $a_n=\dfrac{(-1)^n 2^n}{(2n+1)!}a_0$.
  따라서 $y_1(x)=\sum_{n=0}^\infty\dfrac{(-1)^n (2x)^{n+1/2}}{\sqrt 2(2n+1)!}=\dfrac{1}{\sqrt 2}\sin\sqrt{2x}$.
- $r_2=0$: $a_n=\dfrac{-a_{n-1}}{n(2n-1)}=\dfrac{-2a_{n-1}}{(2n)(2n-1)}$ ⟹ $a_n=\dfrac{(-1)^n 2^n}{(2n)!}a_0$.
  따라서 $y_2(x)=\sum_{n=0}^\infty\dfrac{(-1)^n (2x)^n}{(2n)!}=\cos\sqrt{2x}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Legendre 방정식의 짝수·홀수 대칭성`,
        problem: M`Legendre 다항식 $P_n(x)$가 $P_n(-x)=(-1)^n P_n(x)$를 만족함을 Rodrigues 공식 또는 점화식으로 증명하여라.`,
        solution: M`
Rodrigues 공식 $P_n(x)=\dfrac{1}{2^n n!}\dfrac{d^n}{dx^n}\bigl[(x^2-1)^n\bigr]$을 이용한다.
$g(x)=(x^2-1)^n$은 $g(-x)=g(x)$인 우함수다. 연쇄법칙에 의해 우함수를 $1$번 미분하면 기함수, 기함수를 $1$번 미분하면 우함수가 되므로 귀납법으로 모든 $k\ge 0$에 대해
$$g^{(k)}(-x)=(-1)^k g^{(k)}(x).$$
$k=n$을 대입하고 양변을 $2^n n!$로 나누면 $P_n(-x)=(-1)^n P_n(x)$를 얻는다.
(별해: 점화식에서 $a_{k+2}$가 $a_k$에만 의존하므로, $n$이 짝수면 짝수차 항만, 홀수면 홀수차 항만 남는다.)`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Hermite 방정식과 양자 조화진동자의 에너지 양자화`,
        problem: M`Hermite 방정식 $y''-2xy'+2\lambda y=0$에 멱급수 $y=\sum_{n=0}^\infty a_n x^n$을 대입하여 점화식을 구하고, $\lambda\notin\mathbb Z_{\ge 0}$이면 비자명 해가 $x\to\infty$에서 $e^{x^2}$처럼 급성장하여 제곱적분 불가능($\int_{-\infty}^\infty y^2 e^{-x^2}\,dx=\infty$)함을 설명하여라.`,
        hint: M`$e^{x^2}=\sum_{k=0}^\infty \frac{x^{2k}}{k!}$의 계수 비와 점화식 계수 비를 비교하자.`,
        solution: M`
$y=\sum_{n=0}^\infty a_n x^n$을 대입하면
$$(n+2)(n+1)a_{n+2}-2na_n+2\lambda a_n=0\implies a_{n+2}=\frac{2(n-\lambda)}{(n+2)(n+1)}a_n.$$
$\lambda=m\in\mathbb Z_{\ge 0}$이면 $a_{m+2}=0$이 되어 다항식 해(Hermite 다항식 $H_m$)가 나오며, $H_m(x)e^{-x^2/2}$는 $L^2(\mathbb R)$에 속한다.
반면 $\lambda\notin\mathbb Z_{\ge 0}$이면 짝수·홀수 급수 어느 쪽도 절단되지 않는다. 충분히 큰 $n$에 대해
$$\frac{a_{n+2}}{a_n}=\frac{2(n-\lambda)}{(n+2)(n+1)}\sim\frac{2}{n}.$$
이는 $e^{x^2}=\sum_{k=0}^\infty \frac{1}{k!}x^{2k}$의 계수 비 $\frac{c_{2k+2}}{c_{2k}}=\frac{1}{k+1}\sim\frac{2}{2k}$와 같다. 따라서 급수해는 큰 $|x|$에서 $e^{x^2}$ 정도로 발산하므로, 파동함수 $\psi(x)=y(x)e^{-x^2/2}$가 $e^{+x^2/2}$처럼 발산하여 정규화할 수 없다. 이것이 양자 조화진동자의 에너지가 $E_n=\hbar\omega(n+\frac12)$로 양자화되는 수학적 이유다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Bessel 함수의 삼항 점화식과 도함수 공식`,
        problem: M`두 미분 항등식 $(x^\nu J_\nu)'=x^\nu J_{\nu-1}$과 $(x^{-\nu}J_\nu)'=-x^{-\nu}J_{\nu+1}$로부터 다음 두 항등식을 증명하여라.
$$(1)\ J_{\nu-1}(x)+J_{\nu+1}(x)=\frac{2\nu}{x}J_\nu(x),\qquad (2)\ J_{\nu-1}(x)-J_{\nu+1}(x)=2J_\nu'(x).$$`,
        solution: M`
곱의 미분법으로 두 미분 항등식을 전개한다:
$$\nu x^{\nu-1}J_\nu+x^\nu J_\nu'=x^\nu J_{\nu-1}\implies \frac{\nu}{x}J_\nu+J_\nu'=J_{\nu-1},$$
$$-\nu x^{-\nu-1}J_\nu+x^{-\nu}J_\nu'=-x^{-\nu}J_{\nu+1}\implies \frac{\nu}{x}J_\nu-J_\nu'=J_{\nu+1}.$$
이 두 식을 더하면 $J_{\nu-1}(x)+J_{\nu+1}(x)=\dfrac{2\nu}{x}J_\nu(x)$가 나오고,
첫째 식에서 둘째 식을 빼면 $J_{\nu-1}(x)-J_{\nu+1}(x)=2J_\nu'(x)$가 나온다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Frobenius 중근($r_1=r_2=0$)에서 $\ln x$ 항의 출현`,
        problem: M`0차 Bessel 방정식 $xy''+y'+xy=0$ ($x>0$)에 $y(x,r)=\sum_{n=0}^\infty a_n(r)x^{n+r}$ ($a_0=1$)을 대입하고, $r$에 대해 편미분하는 방법($\left.\frac{\partial y}{\partial r}\right|_{r=0}$)으로 제2독립해가 $J_0(x)\ln x+\sum_{k=1}^\infty c_k x^{2k}$ 꼴임을 증명하여라.`,
        hint: M`$L[y(x,r)]=r^2 x^{r-1}$이 되도록 $a_n(r)$을 잡은 뒤 양변을 $r$로 편미분하고 $r=0$을 대입하자.`,
        solution: M`
$L[y]=xy''+y'+xy$라 두고 $y(x,r)=x^r+\sum_{n=1}^\infty a_n(r)x^{n+r}$을 대입하면
$$L[y(x,r)]=r^2 x^{r-1}+(r+1)^2 a_1 x^r+\sum_{n=2}^\infty\bigl[(n+r)^2 a_n+a_{n-2}\bigr]x^{n+r-1}.$$
$a_1(r)=0$과 $a_n(r)=-\dfrac{a_{n-2}(r)}{(n+r)^2}$ ($n\ge 2$)로 정하면 홀수항은 $0$이고
$$a_{2k}(r)=\frac{(-1)^k}{(r+2)^2(r+4)^2\cdots(r+2k)^2}$$
이며, 모든 $r$ ($r>-2$)에 대해 항등식 $L[y(x,r)]=r^2 x^{r-1}$이 성립한다.
$r=0$을 대입하면 $L[y(x,0)]=0$이므로 $y(x,0)=\sum_{k=0}^\infty\frac{(-1)^k x^{2k}}{2^{2k}(k!)^2}=J_0(x)$가 첫 번째 해다.
이제 $L[y(x,r)]=r^2 x^{r-1}$의 양변을 $r$로 편미분하면 선형성에 의해
$$L\!\left[\frac{\partial y}{\partial r}(x,r)\right]=2rx^{r-1}+r^2 x^{r-1}\ln x.$$
여기에 $r=0$을 대입하면 우변이 $0$이므로 $y_2(x)=\left.\dfrac{\partial y}{\partial r}\right|_{r=0}$도 해다. 직접 계산하면
$$y_2(x)=J_0(x)\ln x+\sum_{k=1}^\infty a_{2k}'(0)x^{2k}$$
이고, $\ln|a_{2k}(r)|=-2\sum_{j=1}^k \ln(r+2j)$를 미분하면 $a_{2k}'(0)=-a_{2k}(0)\sum_{j=1}^k\frac{1}{j}=\frac{(-1)^{k+1}H_k}{2^{2k}(k!)^2}$ ($H_k=1+\frac12+\cdots+\frac1k$). 따라서 $y_2$는 $J_0$과 선형독립인 제2해다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`원형 막의 고유진동과 Bessel 방정식`,
        problem: M`반지름 $a$인 원형 북의 방사대칭 진동은 $r^2 R''+rR'+\lambda r^2 R=0$ ($0<r<a$), $R(0)$ 유계, $R(a)=0$으로 기술된다($\lambda>0$). 치환 $x=\sqrt\lambda\,r$로 일반해를 구하고, 고유진동수 $\lambda_n$이 $J_0$의 양의 영점 $\alpha_n$으로 결정됨을 보여라.`,
        solution: M`
$x=\sqrt\lambda\,r$로 치환하면 $\frac{d}{dr}=\sqrt\lambda\frac{d}{dx}$이므로 방정식은
$$x^2\frac{d^2 R}{dx^2}+x\frac{dR}{dx}+x^2 R=0,$$
즉 0차 Bessel 방정식이 된다. 일반해는 $R(r)=c_1 J_0(\sqrt\lambda\,r)+c_2 Y_0(\sqrt\lambda\,r)$이다.
$r\to 0^+$일 때 $Y_0(x)\sim\frac{2}{\pi}\ln x\to -\infty$이므로 $R(0)$이 유계이려면 $c_2=0$이어야 한다.
비자명 해($c_1\ne 0$)가 경계조건 $R(a)=0$을 만족하려면 $J_0(\sqrt\lambda\,a)=0$.
$J_0$의 양의 영점을 $0<\alpha_1<\alpha_2<\cdots$라 하면 고유값은 $\lambda_n=(\alpha_n/a)^2$이고, 대응하는 고유모드는 $R_n(r)=J_0\!\left(\frac{\alpha_n}{a}r\right)$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Rodrigues 공식이 Legendre 방정식을 만족함의 증명`,
        problem: M`$u(x)=(x^2-1)^n$에 대해 $v(x)=u^{(n)}(x)$가 Legendre 방정식 $(1-x^2)v''-2xv'+n(n+1)v=0$을 만족함을 Leibniz 미분 공식으로 증명하여라.`,
        hint: M`$(x^2-1)u'(x)=2nxu(x)$를 $n+1$번 미분하자.`,
        solution: M`
$u(x)=(x^2-1)^n$을 미분하면 $u'(x)=2nx(x^2-1)^{n-1}$이므로
$$(x^2-1)u'(x)-2nx\,u(x)=0.$$
양변을 $x$에 대해 $(n+1)$번 미분한다. Leibniz 공식 $(fg)^{(m)}=\sum_{k=0}^m \binom{m}{k}f^{(k)}g^{(m-k)}$를 각 항에 적용하면, $(x^2-1)$은 2차, $x$는 1차이므로 유한 개의 항만 남는다:
$$\bigl[(x^2-1)u'\bigr]^{(n+1)}=(x^2-1)u^{(n+2)}+2(n+1)x\,u^{(n+1)}+n(n+1)u^{(n)},$$
$$\bigl[2nx\,u\bigr]^{(n+1)}=2nx\,u^{(n+1)}+2n(n+1)u^{(n)}.$$
첫째 식에서 둘째 식을 빼면 $v=u^{(n)}$에 대해
$$(x^2-1)v''+2xv'-n(n+1)v=0,$$
즉 $(1-x^2)v''-2xv'+n(n+1)v=0$을 얻는다. 또한 $P_n(1)=1$은 $(x-1)^n(x+1)^n$의 $n$계 도함수에 $x=1$을 대입하면 $n!\cdot 2^n$만 살아남는 것으로 바로 확인된다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Bessel 함수의 점근 진동성과 영점의 무한성`,
        problem: M`$y(x)$가 $\nu$차 Bessel 방정식의 해일 때 $u(x)=\sqrt{x}\,y(x)$가 만족하는 미분방정식을 유도하고, 이로부터 $J_\nu(x)$가 $(0,\infty)$에서 무한히 많은 양의 영점을 가짐을 논증하여라.`,
        hint: M`충분히 큰 $x$에서 계수 $1-\frac{\nu^2-1/4}{x^2}$가 양의 상수보다 크므로 $\sin(kx)$와 비교(Sturm 비교 정리)하자.`,
        solution: M`
$y=x^{-1/2}u$를 미분하면 $y'=x^{-1/2}u'-\frac12 x^{-3/2}u$, $y''=x^{-1/2}u''-x^{-3/2}u'+\frac34 x^{-5/2}u$.
이를 $x^2y''+xy'+(x^2-\nu^2)y=0$에 대입하고 $x^{3/2}$로 나누면
$$u''+\left(1-\frac{\nu^2-1/4}{x^2}\right)u=0.$$
이제 충분히 큰 $x_0$을 잡아 $x\ge x_0$에서 $q(x)=1-\dfrac{\nu^2-1/4}{x^2}\ge\dfrac14$가 되게 한다.
$v(x)=\sin\frac{x-x_0}{2}$는 $v''+\frac14 v=0$을 만족하며 $x_0$과 $x_0+2\pi$에서 영점을 가진다.
만약 $u(x)>0$이 $[x_0, x_0+2\pi]$에서 영점을 갖지 않는다면, Green 항등식 $\int_{x_0}^{x_0+2\pi}(u''v-uv'')\,dx=[u'v-uv']_{x_0}^{x_0+2\pi}$에서
- 좌변은 $\int_{x_0}^{x_0+2\pi}\left(\frac14 - q(x)\right)uv\,dx \le 0$ (엄격히 $<0$, 왜냐하면 $q>\frac14$인 구간 존재),
- 우변은 $-u(x_0+2\pi)v'(x_0+2\pi)+u(x_0)v'(x_0)=\frac12 u(x_0+2\pi)+\frac12 u(x_0)>0$
이 되어 모순이다. 따라서 길이 $2\pi$인 모든 구간 $[x_0+2k\pi, x_0+2(k+1)\pi]$마다 $u$의 영점, 곧 $J_\nu(x)$의 영점이 적어도 하나 존재하므로 영점은 무한히 많다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 비선형 자율계, 위상평면과 Lyapunov 안정성
  // ==================================================================
  {
    id: 'd-nonlinear',
    title: '비선형 자율계, 위상평면과 Lyapunov 안정성',
    summary: '2차원 선형 자율계의 trace-det 평형점 분류, 야코비안 선형화와 Hartman-Grobman 정리, Lyapunov 직접법, 극한주기궤도와 Poincaré-Bendixson·Bendixson 판정법.',
    easy: M`실제 세계의 미분방정식(진자, 생태계 포식자-피식자, 화학 반응, 신경 진동)은 대부분 **비선형**이라 해를 공식으로 쓸 수 없다.
대신 해를 직접 구하지 않고도 **위상평면(phase plane)** 위의 화살표 흐름만 보고 장기 거동을 읽어내는 정성적(qualitative) 이론을 쓴다.

- **선형화와 야코비안:** 평형점 근처를 현미경으로 확대하면 비선형계도 선형계 $\dot u=Ju$처럼 보인다. 야코비안 행렬 $J$의 고유값만 알면 안장점·마디점·나선점 여부를 즉시 판정한다(단, 고유값 실수부가 $0$인 중심점은 비선형항에 민감하다).
- **Lyapunov 직접법:** 물리에서 마찰이 있으면 에너지가 계속 줄어들어 바닥(평형점)으로 가라앉는다. 방정식을 풀지 않고도 이런 "일반화된 에너지 함수 $V(x)$" 하나만 찾으면 안정성을 증명할 수 있다.
- **극한주기궤도:** 2차원 평면에서는 궤도가 서로 교차할 수 없으므로, 바깥에서 들어오고 안에서도 밀려나는 도넛(환형 영역) 안에 갇힌 궤도는 결국 닫힌 주기 궤도로 수렴할 수밖에 없다(**Poincaré-Bendixson 정리**).`,
    concept: M`
**자율계와 위상평면.** 시간 $t$가 명시적으로 나타나지 않는 연립 ODE $\dot{\mathbf x}=\mathbf f(\mathbf x)$ ($\mathbf x\in\mathbb R^n$, $\mathbf f\in C^1$)를 **자율계**(autonomous system)라 한다. $\mathbf f(\mathbf x^*)=\mathbf 0$인 점 $\mathbf x^*$가 **평형점**(equilibrium / critical point)이다. 해의 유일성에 의해 서로 다른 두 궤적(trajectory)은 위상공간에서 교차할 수 없다.

**2차원 선형 자율계의 trace-det 분류.** $\dot{\mathbf x}=A\mathbf x$ ($A\in\mathbb R^{2\times 2}$)의 특성방정식은 $\lambda^2-\tau\lambda+\Delta=0$이다($\tau=\operatorname{tr}A$, $\Delta=\det A$). 판별식 $D=\tau^2-4\Delta$와 $\tau,\Delta$의 부호에 따라 비퇴화($\Delta\ne 0$) 평형점 $(0,0)$은 완전히 분류된다:

| 조건 | 고유값 | 평형점 유형 | 안정성 |
| :--- | :--- | :--- | :--- |
| $\Delta<0$ | 부호 다른 두 실근 | 안장점(saddle) | 불안정 |
| $\Delta>0,\ \tau^2-4\Delta>0,\ \tau<0$ | 음의 두 실근 | 안정 마디점(stable node) | 점근안정 |
| $\Delta>0,\ \tau^2-4\Delta>0,\ \tau>0$ | 양의 두 실근 | 불안정 마디점(unstable node) | 불안정 |
| $\Delta>0,\ \tau^2-4\Delta<0,\ \tau<0$ | 실수부 음인 켤레복소근 | 안정 나선점(stable spiral) | 점근안정 |
| $\Delta>0,\ \tau^2-4\Delta<0,\ \tau>0$ | 실수부 양인 켤레복소근 | 불안정 나선점(unstable spiral) | 불안정 |
| $\Delta>0,\ \tau=0$ | 순허수근 $\pm i\omega$ | 중심점(center) | (Lyapunov) 안정 |

($\tau^2=4\Delta$일 때는 고유공간의 차원에 따라 성형 마디점 또는 퇴화 마디점이 되며, 안정성은 $\tau$의 부호를 따른다.)

**선형화와 Hartman-Grobman 정리.** 비선형계 $\dot{\mathbf x}=\mathbf f(\mathbf x)$의 평형점 $\mathbf x^*$에서 $\mathbf u=\mathbf x-\mathbf x^*$라 두면
$$\dot{\mathbf u}=J\mathbf u+o(\|\mathbf u\|),\qquad J=D\mathbf f(\mathbf x^*)\ \text{(야코비안 행렬)}.$$
$J$의 모든 고유값의 실수부가 $0$이 아니면 $\mathbf x^*$를 **쌍곡형 평형점**(hyperbolic equilibrium)이라 한다.
- **Hartman-Grobman 정리:** $\mathbf x^*$가 쌍곡형이면, $\mathbf x^*$의 적당한 근방에서 비선형계의 흐름은 선형계 $\dot{\mathbf u}=J\mathbf u$의 흐름과 **위상동형**(conjugate)이다. 따라서 안장점·마디점·나선점과 안정/불안정성은 그대로 보존된다.
- 반면 $J$가 순허수 고유값($\operatorname{Re}\lambda=0$, 예: 선형 중심점)을 가지면 **비쌍곡형**이며, 비선형 고차항에 의해 실제 평형점은 중심·안정 나선·불안정 나선 중 무엇이든 될 수 있다.

**Lyapunov 안정성과 직접법.** 평형점 $\mathbf x^*$에 대해:
- **Lyapunov 안정:** 임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 $\|\mathbf x(0)-\mathbf x^*\|<\delta \implies \forall t\ge 0,\ \|\mathbf x(t)-\mathbf x^*\|<\varepsilon$.
- **점근안정(asymptotically stable):** Lyapunov 안정이면서, 적당한 $\delta_0>0$이 있어 $\|\mathbf x(0)-\mathbf x^*\|<\delta_0 \implies \lim_{t\to\infty}\mathbf x(t)=\mathbf x^*$.

$\mathbf x^*$의 근방 $U$에서 정의된 $C^1$ 함수 $V:U\to\mathbb R$가 $V(\mathbf x^*)=0$이고 $\mathbf x\ne\mathbf x^*$에서 $V(\mathbf x)>0$일 때(양의 정부호), 궤도를 따른 미분 $\dot V(\mathbf x)=\nabla V(\mathbf x)\cdot\mathbf f(\mathbf x)$에 대해:
1. $\dot V(\mathbf x)\le 0$ ($U$에서) $\implies$ $\mathbf x^*$는 **Lyapunov 안정** ($V$를 **Lyapunov 함수**라 한다).
2. $\dot V(\mathbf x)<0$ ($U\setminus\{\mathbf x^*\}$에서) $\implies$ $\mathbf x^*$는 **점근안정**.
3. (**LaSalle 불변원리**) $\dot V\le 0$이고 $\{\mathbf x\in U : \dot V(\mathbf x)=0\}$ 안에 $\mathbf x^*$ 외의 완전한 궤도가 없으면 $\mathbf x^*$는 **점근안정**.

**극한주기궤도와 2차원 전역 정리.** 고립된 닫힌 궤도를 **극한주기궤도**(limit cycle)라 한다.
- **Poincaré-Bendixson 정리 ($\mathbb R^2$):** 2차원 자율계의 한 양의 반궤도 $\gamma^+$가 평형점을 포함하지 않는 유계 닫힌 집합(예: 포획영역 $K$) 안에 머무르면, $\gamma^+$ 자체가 주기궤도이거나 어떤 주기궤도로 수렴한다.
- **Bendixson-Dulac 판정법:** 단일연결 영역 $D\subset\mathbb R^2$에서 $C^1$ 함수 $B(x,y)$가 존재하여 $\operatorname{div}(B\mathbf f)=\frac{\partial(Bf)}{\partial x}+\frac{\partial(Bg)}{\partial y}$가 $D$에서 부호가 일정하고(항등적으로 $0$이 아님), $0$이 아닌 점들이 조밀하면 $D$ 안에는 닫힌 궤도가 존재하지 않는다($B\equiv 1$이 **Bendixson 판정법**).
`,
    proofs: [
      {
        title: M`2차원 선형계의 점근안정성 조건 ($\tau<0$ 그리고 $\Delta>0$)`,
        statement: M`$A\in\mathbb R^{2\times 2}$에 대해 $\dot{\mathbf x}=A\mathbf x$의 원점이 점근안정일 필요충분조건은 $\operatorname{tr}A<0$이고 $\det A>0$이다.`,
        proof: M`
특성방정식 $\lambda^2-\tau\lambda+\Delta=0$의 두 근 $\lambda_1,\lambda_2$에 대해 $\lambda_1+\lambda_2=\tau$, $\lambda_1\lambda_2=\Delta$다.
선형계 $\dot{\mathbf x}=A\mathbf x$의 모든 해는 $e^{\lambda_i t}$와 (중근일 때) $te^{\lambda_i t}$의 선형결합이므로, 모든 해가 $t\to\infty$일 때 $\mathbf 0$으로 수렴할 필요충분조건은 $\operatorname{Re}\lambda_1<0$ 그리고 $\operatorname{Re}\lambda_2<0$이다.
($\Rightarrow$) 두 근이 모두 실수이면 $\lambda_1<0,\ \lambda_2<0$이므로 $\tau=\lambda_1+\lambda_2<0$, $\Delta=\lambda_1\lambda_2>0$.
두 근이 켤레복소근 $\alpha\pm i\beta$ ($\beta\ne 0$)이면 $\alpha<0$이므로 $\tau=2\alpha<0$, $\Delta=\alpha^2+\beta^2>0$.
($\Leftarrow$) $\tau<0,\ \Delta>0$이라 하자.
- 실근인 경우: $\lambda_1\lambda_2=\Delta>0$이므로 두 근은 같은 부호이고, $\lambda_1+\lambda_2=\tau<0$이므로 둘 다 음수다.
- 복소근 $\alpha\pm i\beta$인 경우: $\tau=2\alpha<0$이므로 $\alpha=\operatorname{Re}\lambda_i<0$이다.
어느 경우든 $\operatorname{Re}\lambda_1,\operatorname{Re}\lambda_2<0$이므로 모든 해가 $0$으로 수렴하며 원점은 점근안정이다.`,
      },
      {
        title: 'Lyapunov 직접법 (안정성과 점근안정성 정리)',
        statement: M`$\mathbf f(\mathbf 0)=\mathbf 0$이고 원점 근방 $U$에서 $V\in C^1(U)$가 $V(\mathbf 0)=0$, $V(\mathbf x)>0$ ($\mathbf x\ne\mathbf 0$)를 만족한다 하자. (1) $\dot V\le 0$이면 원점은 Lyapunov 안정이다. (2) $\dot V<0$ ($\mathbf x\ne\mathbf 0$)이면 원점은 점근안정이다.`,
        proof: M`
(1) 임의의 $\varepsilon>0$을 주어 $\overline{B_\varepsilon(\mathbf 0)}\subset U$라 하자. 구면 $S_\varepsilon=\{\mathbf x:\|\mathbf x\|=\varepsilon\}$은 콤팩트이고 $V$는 연속이며 $S_\varepsilon$에서 양수이므로 최솟값
$$m=\min_{\|\mathbf x\|=\varepsilon}V(\mathbf x)>0$$
이 존재한다. $V$가 원점에서 연속이고 $V(\mathbf 0)=0$이므로 $\delta\in(0,\varepsilon)$가 존재하여 $\|\mathbf x\|<\delta\implies V(\mathbf x)<m$.
이제 $\|\mathbf x(0)\|<\delta$인 해 $\mathbf x(t)$를 보자. 궤도가 $B_\varepsilon$ 안에 있는 동안 $\frac{d}{dt}V(\mathbf x(t))=\dot V(\mathbf x(t))\le 0$이므로 $V(\mathbf x(t))\le V(\mathbf x(0))<m$이다. 만약 최초로 $\|\mathbf x(t_1)\|=\varepsilon$이 되는 시각 $t_1>0$이 존재한다면 $V(\mathbf x(t_1))\ge m$이어야 하므로 모순이다. 따라서 모든 $t\ge 0$에서 $\|\mathbf x(t)\|<\varepsilon$이며 원점은 Lyapunov 안정이다.

(2) $\dot V<0$ ($\mathbf x\ne\mathbf 0$)이라 하자. (1)에 의해 어떤 $\delta_0>0$이 있어 $\|\mathbf x(0)\|<\delta_0$이면 모든 $t\ge 0$에서 $\mathbf x(t)\in B_\varepsilon$이다. $V(\mathbf x(t))$는 아래로 $0$에 유계이고 단조감소하므로 극한 $L=\lim_{t\to\infty}V(\mathbf x(t))\ge 0$이 존재한다.
만약 $L>0$이라 가정하자. $V(\mathbf 0)=0$이고 연속이므로 $\eta>0$이 있어 $\|\mathbf x\|<\eta\implies V(\mathbf x)<L$. 그러면 모든 $t\ge 0$에서 $V(\mathbf x(t))\ge L$이므로 $\mathbf x(t)$는 콤팩트 환형영역 $K=\{\mathbf x:\eta\le\|\mathbf x\|\le\varepsilon\}$ 안에 머무른다. $\dot V$는 $K$에서 연속이고 음수이므로 최댓값 $-c=\max_{\mathbf x\in K}\dot V(\mathbf x)<0$ ($c>0$)이 존재한다. 그러면
$$V(\mathbf x(t))=V(\mathbf x(0))+\int_0^t \dot V(\mathbf x(s))\,ds\le V(\mathbf x(0))-ct\to -\infty\quad(t\to\infty),$$
이는 $V\ge 0$에 모순이다. 따라서 $L=0$이다. 그러면 임의의 $r\in(0,\varepsilon)$에 대해 $m_r=\min_{r\le\|\mathbf x\|\le\varepsilon}V(\mathbf x)>0$이므로 충분히 큰 $t$에서 $V(\mathbf x(t))<m_r$, 곧 $\|\mathbf x(t)\|<r$이 되어 $\lim_{t\to\infty}\mathbf x(t)=\mathbf 0$이다.`,
      },
      {
        title: 'Bendixson 발산 판정법',
        statement: M`단일연결 영역 $D\subset\mathbb R^2$에서 $C^1$ 벡터장 $\mathbf f=(f,g)$의 발산 $\operatorname{div}\mathbf f=f_x+g_y$가 $D$에서 부호가 일정하고 $0$이 아니면(예: $f_x+g_y>0$), $D$ 안에는 닫힌 궤도가 존재하지 않는다.`,
        proof: M`
귀류법으로 $D$ 안에 닫힌 궤도 $C$가 존재한다고 가정하자. $C$는 단순 닫힌 곡선이고 $D$가 단일연결이므로 $C$의 내부 영역 $R$도 $D$에 포함된다.
$C$를 반시계방향으로 매개화한 해 $\mathbf x(t)=(x(t),y(t))$ ($0\le t\le T$)에 대해 $dx=f\,dt$, $dy=g\,dt$이므로 선적분
$$\oint_C (f\,dy-g\,dx)=\int_0^T (fg-gf)\,dt=0.$$
한편 Green 정리에 의해
$$\oint_C (-g\,dx+f\,dy)=\iint_R\left(\frac{\partial f}{\partial x}+\frac{\partial g}{\partial y}\right)\,dx\,dy=\iint_R (f_x+g_y)\,dA.$$
가정에 의해 $R$에서 $f_x+g_y>0$ (또는 $<0$)이고 $R$의 넓이가 양수이므로 우변은 $0$이 아니다. $0\ne 0$으로 모순이므로 $D$ 안에는 닫힌 궤도가 없다.`,
      },
      {
        title: '기울기계(Gradient System)에는 닫힌 궤도가 존재하지 않는다',
        statement: M`$V\in C^2(\mathbb R^n)$에 대해 기울기계 $\dot{\mathbf x}=-\nabla V(\mathbf x)$는 비상수 주기해(닫힌 궤도)를 가질 수 없다.`,
        proof: M`
비상수 주기해 $\mathbf x(t)$ (주기 $T>0$)가 존재한다고 가정하자. 궤도를 따른 $V$의 시간 미분은
$$\frac{d}{dt}V(\mathbf x(t))=\nabla V(\mathbf x(t))\cdot\dot{\mathbf x}(t)=-\|\nabla V(\mathbf x(t))\|^2\le 0.$$
주기성 $\mathbf x(T)=\mathbf x(0)$에 의해 양변을 $[0,T]$에서 적분하면
$$0=V(\mathbf x(T))-V(\mathbf x(0))=-\int_0^T \|\nabla V(\mathbf x(t))\|^2\,dt.$$
피적분함수가 연속이고 음이 아니므로 모든 $t\in[0,T]$에서 $\nabla V(\mathbf x(t))=\mathbf 0$, 즉 $\dot{\mathbf x}(t)=\mathbf 0$이다. 이는 $\mathbf x(t)$가 상수해(평형점)라는 뜻이므로 비상수 주기해라는 가정에 모순이다.`,
      },
    ],
    examples: [
      {
        title: '비선형 단진자의 위상평면 분석',
        problem: M`비감쇠 진자 $\ddot\theta+\sin\theta=0$을 1계 연립계로 쓰고 평형점 분류와 제1적분(에너지 보존곡선)을 구하여라.`,
        solution: M`
$x=\theta,\ y=\dot\theta$라 두면 $\dot x=y,\ \dot y=-\sin x$.
평형점은 $(n\pi,0)$ ($n\in\mathbb Z$)이다. 야코비안은
$$J(x,y)=\begin{pmatrix}0 & 1\\ -\cos x & 0\end{pmatrix}.$$
- $x=2k\pi$ (아래쪽 정지점): $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $\tau=0,\ \Delta=1>0$ ⟹ 선형 중심점.
- $x=(2k+1)\pi$ (꼭대기 정지점): $J=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\Delta=-1<0$ ⟹ **안장점**(쌍곡형이므로 비선형계에서도 안장점).
선형 중심점 $(0,0)$이 실제 비선형 중심인지 확인하려면 에너지 함수 $E(x,y)=\frac12 y^2+(1-\cos x)$를 본다.
$$\dot E=y\dot y+(\sin x)\dot x=y(-\sin x)+(\sin x)y=0.$$
따라서 궤도는 등위곡선 $E(x,y)=C$ 위에 놓인다. $0<C<2$일 때 $(0,0)$ 주위의 등위곡선은 닫힌 곡선이므로 $(0,0)$은 실제 **비선형 중심점**(Lyapunov 안정)이다. $C=2$는 $(-\pi,0)$과 $(\pi,0)$을 잇는 분리곡선(separatrix, 이종궤도)이며 $C>2$는 진자가 계속 회전하는 열린 궤도다.`,
      },
      {
        title: 'Lotka-Volterra 포식자-피식자 모형',
        problem: M`$\dot x=x(a-by),\ \dot y=y(-c+dx)$ ($a,b,c,d>0$, 제1사분면 $x,y>0$)의 평형점을 분류하고, 제1적분을 찾아 내부 평형점 주위에 닫힌 궤도가 존재함을 보여라.`,
        solution: M`
평형점은 $(0,0)$과 $\mathbf x^*=(c/d,\ a/b)$이다. 야코비안은
$$J(x,y)=\begin{pmatrix}a-by & -bx\\ dy & -c+dx\end{pmatrix}.$$
- $(0,0)$: $J=\operatorname{diag}(a,-c)$, $\Delta=-ac<0$ ⟹ 안장점.
- $(c/d,\ a/b)$: $J=\begin{pmatrix}0 & -bc/d\\ ad/b & 0\end{pmatrix}$, $\tau=0,\ \Delta=ac>0$ ⟹ 선형 중심점(비쌍곡형).
실제 중심점임을 보이기 위해 $\dfrac{dy}{dx}=\dfrac{y(-c+dx)}{x(a-by)}$를 변수분리하여 적분한다:
$$\left(\frac{a}{y}-b\right)dy=\left(d-\frac{c}{x}\right)dx\implies V(x,y)=dx-c\ln x+by-a\ln y=\text{상수}.$$
$V(x,y)=f(x)+g(y)$에서 $f(x)=dx-c\ln x$는 $x=c/d$에서, $g(y)=by-a\ln y$는 $y=a/b$에서 엄격한 전역 최솟값을 가지며 경계($x,y\to 0^+$ 또는 $\infty$)로 갈 때 $+\infty$로 발산한다. 따라서 $V$의 모든 등위곡선은 $\mathbf x^*$를 둘러싸는 닫힌 곡선이며, 내부 평형점은 비선형 중심점이고 모든 양의 초기값에서 개체수가 주기적으로 진동한다.`,
      },
      {
        title: '극좌표계에서의 극한주기궤도',
        problem: M`$\dot x=x-y-x(x^2+y^2),\ \dot y=x+y-y(x^2+y^2)$을 극좌표 $(r,\theta)$로 변환하여 극한주기궤도를 찾고 안정성을 판정하여라.`,
        solution: M`
$r^2=x^2+y^2$을 미분하면 $r\dot r=x\dot x+y\dot y=(x^2+y^2)-(x^2+y^2)^2=r^2(1-r^2)$이므로
$$\dot r=r(1-r^2).$$
또한 $r^2\dot\theta=x\dot y-y\dot x=x(x+y)-y(x-y)=x^2+y^2=r^2$이므로
$$\dot\theta=1.$$
원점 $r=0$은 불안정 나선점이다($0<r<1$에서 $\dot r>0$).
$r=1$에서는 $\dot r=0,\ \dot\theta=1$이므로 단위원 $x^2+y^2=1$이 반시계방향 주기궤도다.
$0<r<1$에서 $\dot r>0$, $r>1$에서 $\dot r<0$이므로 원점을 제외한 모든 궤도가 $t\to\infty$일 때 단위원으로 수렴한다. 따라서 단위원 $r=1$은 **안정 극한주기궤도**다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`Trace-Det 평면으로 2차원 선형계 분류`,
        problem: M`다음 세 행렬 $A$에 대해 $\dot{\mathbf x}=A\mathbf x$의 원점의 유형과 안정성을 판정하여라.
(1) $A=\begin{pmatrix}-3 & 1\\ 1 & -3\end{pmatrix}$, (2) $A=\begin{pmatrix}1 & 4\\ 2 & -1\end{pmatrix}$, (3) $A=\begin{pmatrix}-1 & 2\\ -2 & -1\end{pmatrix}$.`,
        answer: M`(1) 안정 마디점(점근안정), (2) 안장점(불안정), (3) 안정 나선점(점근안정)`,
        solution: M`
(1) $\tau=-6<0$, $\Delta=8>0$, $\tau^2-4\Delta=36-32=4>0$ ⟹ **안정 마디점**(점근안정).
(2) $\tau=0$, $\Delta=-9<0$ ⟹ **안장점**(불안정).
(3) $\tau=-2<0$, $\Delta=5>0$, $\tau^2-4\Delta=4-20=-16<0$ ⟹ **안정 나선점**(점근안정).`,
      },
      {
        difficulty: 1,
        title: M`비선형계의 평형점과 야코비안 선형화`,
        problem: M`비선형계 $\dot x=x(1-y),\ \dot y=y(x-1)$의 모든 평형점을 구하고, 각 평형점에서 야코비안 선형화로 유형을 판정하여라.`,
        answer: M`$(0,0)$: 안장점(불안정), $(1,1)$: 선형 중심점(제1적분으로 실제 중심)`,
        solution: M`
평형점: $x(1-y)=0,\ y(x-1)=0$ ⟹ $(0,0)$과 $(1,1)$.
야코비안은 $J(x,y)=\begin{pmatrix}1-y & -x\\ y & x-1\end{pmatrix}$.
- $(0,0)$: $J=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $\Delta=-1<0$ ⟹ 안장점(쌍곡형, 불안정).
- $(1,1)$: $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $\tau=0,\ \Delta=1>0$ ⟹ 선형 중심점(Lotka-Volterra 특수형이므로 $x-\ln x+y-\ln y=C$에 의해 실제로 비선형 중심).`,
      },
      {
        difficulty: 1,
        title: M`감쇠 진자의 원점 선형화`,
        problem: M`감쇠 진자 $\ddot\theta+c\dot\theta+\sin\theta=0$ ($c>0$)에서 평형점 $(0,0)$과 $(\pi,0)$의 야코비안을 구하고, $c$의 값에 따른 $(0,0)$의 평형점 유형을 분류하여라.`,
        answer: M`$(\pi,0)$: 안장점; $(0,0)$: $0<c<2$ 안정 나선점, $c=2$ 퇴화 안정 마디점, $c>2$ 안정 마디점`,
        solution: M`
$\dot x=y,\ \dot y=-\sin x-cy$의 야코비안은 $J(x,y)=\begin{pmatrix}0 & 1\\ -\cos x & -c\end{pmatrix}$.
- $(\pi,0)$: $\Delta=-1<0$ ⟹ $c>0$과 무관하게 **안장점**(불안정).
- $(0,0)$: $\tau=-c<0,\ \Delta=1>0$, 판별식 $D=c^2-4$.
  - $0<c<2$: $D<0$ ⟹ **안정 나선점** (부족감쇠).
  - $c=2$: $D=0$, 고유값 $-1$의 기하중복도 $1$ ⟹ **퇴화 안정 마디점** (임계감쇠).
  - $c>2$: $D>0$ ⟹ **안정 마디점** (과감쇠).
  모든 $c>0$에서 쌍곡형이며 점근안정이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`선형화 판정 실패와 Lyapunov 함수로 점근안정 증명`,
        problem: M`비선형계 $\dot x=-y-x^3,\ \dot y=x-y^3$의 원점에서 야코비안 선형화가 점근안정성을 판정하지 못함을 보이고, 적당한 Lyapunov 함수를 구성하여 원점이 점근안정임을 증명하여라.`,
        hint: M`$V(x,y)=x^2+y^2$를 시험해 보자.`,
        solution: M`
원점에서의 야코비안은 $J(0,0)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$으로 고유값이 $\pm i$ (비쌍곡형, 선형 중심점)이므로 선형화만으로는 안정/불안정/중심을 판정할 수 없다.
이제 $V(x,y)=\frac12(x^2+y^2)$라 두자. $V(0,0)=0$이고 $(x,y)\ne(0,0)$에서 $V(x,y)>0$이다.
궤도를 따른 미분은
$$\dot V=x\dot x+y\dot y=x(-y-x^3)+y(x-y^3)=-(x^4+y^4).$$
$(x,y)\ne(0,0)$이면 $\dot V(x,y)=-(x^4+y^4)<0$이므로 Lyapunov 직접법에 의해 원점은 **점근안정**(실제로는 전역 점근안정)이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`비쌍곡형 평형점의 구조적 불안정성`,
        problem: M`$\dot x=-y+\mu x(x^2+y^2),\ \dot y=x+\mu y(x^2+y^2)$는 모든 $\mu\in\mathbb R$에 대해 동일한 선형화(중심점)를 가지지만, $\mu<0$이면 안정 나선점, $\mu=0$이면 중심점, $\mu>0$이면 불안정 나선점임을 증명하여라.`,
        solution: M`
원점의 야코비안은 $\mu$와 무관하게 $J(0,0)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$이다.
$r^2=x^2+y^2$을 미분하면
$$r\dot r=x\dot x+y\dot y=\mu(x^2+y^2)^2=\mu r^4\implies \dot r=\mu r^3.$$
또한 $r^2\dot\theta=x\dot y-y\dot x=x^2+y^2=r^2$이므로 $\dot\theta=1$ (일정한 각속도로 회전).
- $\mu<0$: $r>0$에서 $\dot r<0$이므로 모든 궤도가 원점으로 감겨 들어가는 **안정 나선점**(점근안정).
- $\mu=0$: $\dot r=0$이므로 동심원 궤도를 갖는 **중심점**(Lyapunov 안정).
- $\mu>0$: $r>0$에서 $\dot r>0$이므로 바깥으로 뻗어나가는 **불안정 나선점**(불안정).`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`경쟁종 모형의 평형점과 공존·배타 원리`,
        problem: M`두 종의 경쟁 모형 $\dot x=x(3-x-2y),\ \dot y=y(2-x-y)$ ($x,y\ge 0$)의 모든 평형점을 구하고 야코비안으로 안정성을 판정하여, 장기적으로 어떤 생태적 결과가 나타나는지 설명하여라.`,
        solution: M`
평형점: $(0,0)$, $(3,0)$, $(0,2)$, 그리고 $3-x-2y=0,\ 2-x-y=0$의 해 $(1,1)$.
야코비안 $J(x,y)=\begin{pmatrix}3-2x-2y & -2x\\ -y & 2-x-2y\end{pmatrix}$:
- $(0,0)$: $\operatorname{diag}(3,2)$ ⟹ 불안정 마디점.
- $(3,0)$: $\begin{pmatrix}-3&-6\\0&-1\end{pmatrix}$, 고유값 $-3,-1$ ⟹ **안정 마디점**.
- $(0,2)$: $\begin{pmatrix}-1&0\\-2&-2\end{pmatrix}$, 고유값 $-1,-2$ ⟹ **안정 마디점**.
- $(1,1)$: $\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$, $\tau=-2,\ \Delta=-1<0$ ⟹ **안장점**(불안정).
내부 공존 평형점 $(1,1)$이 안장점이므로 분리곡선 위의 특수한 초기조건을 제외하면 두 종은 공존하지 못하고, 초기 개체수에 따라 한 종이 다른 종을 멸종시킨다($(3,0)$ 또는 $(0,2)$로 수렴 — 경쟁배타 원리).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Bendixson 판정법으로 닫힌 궤도 부재 증명`,
        problem: M`다음 계가 $\mathbb R^2$ 전체에서 닫힌 궤도를 갖지 않음을 증명하여라: $\dot x=y+x^3,\ \dot y=x+y+y^3$.`,
        solution: M`
$\mathbf f(x,y)=(f,g)=(y+x^3,\ x+y+y^3)$의 발산을 계산하면
$$\operatorname{div}\mathbf f=\frac{\partial f}{\partial x}+\frac{\partial g}{\partial y}=3x^2+1+3y^2\ge 1>0.$$
$\mathbb R^2$는 단일연결 영역이고 모든 점에서 $\operatorname{div}\mathbf f>0$이므로, Bendixson 판정법에 의해 $\mathbb R^2$에는 닫힌 궤도가 존재하지 않는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`이차형식 Lyapunov 함수 찾기`,
        problem: M`$\dot x=-2x+y^2,\ \dot y=-y+x^2$의 원점이 점근안정임을 $V(x,y)=x^2+y^2$를 이용해 증명하고, 점근안정 영역의 하한이 되는 원판 $x^2+y^2<r^2$의 반지름 $r$을 하나 구하여라.`,
        hint: M`$\dot V$에서 삼차항 $2xy^2+2x^2y$를 $r^3$으로 상계하자.`,
        solution: M`
$V(x,y)=x^2+y^2$에 대해
$$\dot V=2x(-2x+y^2)+2y(-y+x^2)=-4x^2-2y^2+2xy(x+y).$$
$r=\sqrt{x^2+y^2}$라 두면 $-4x^2-2y^2\le -2r^2$이고, $|x|,|y|\le r$이며 $2|xy|\le r^2$, $|x+y|\le\sqrt 2\,r$이므로
$$|2xy(x+y)|\le\sqrt 2\,r^3.$$
따라서
$$\dot V\le -2r^2+\sqrt 2\,r^3=r^2(\sqrt 2\,r-2).$$
$0<r<\sqrt 2$이면 $\dot V<0$이므로 원점은 점근안정이며, 원판 $x^2+y^2<2$ 내부의 모든 초기점은 원점으로 수렴한다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`감쇠 진자와 LaSalle 불변원리`,
        problem: M`감쇠 진자 $\dot x=y,\ \dot y=-\sin x-cy$ ($c>0$)에 역학적 에너지 $V(x,y)=\frac12 y^2+(1-\cos x)$를 적용하면 $\dot V=-cy^2\le 0$이 되어 엄격한 음의 정부호가 아니다. LaSalle 불변원리를 사용해 $(0,0)$이 점근안정임을 엄밀히 논증하여라.`,
        solution: M`
$U=(-\pi,\pi)\times\mathbb R$에서 $V(0,0)=0$, $(x,y)\ne(0,0)$에서 $V(x,y)>0$이다.
$$\dot V=y(-\sin x-cy)+(\sin x)y=-cy^2\le 0.$$
등위집합 $\Omega_L=\{(x,y)\in U : V(x,y)\le L\}$ ($0<L<2$)는 원점을 포함하는 콤팩트 양의 불변집합이다($\dot V\le 0$이므로 궤도가 밖으로 나가지 못한다).
이제 $\dot V=0$인 집합 $E=\{(x,y)\in\Omega_L : y=0\}$ 안에 포함된 완전한 궤도를 찾자.
$y(t)\equiv 0$이면 $\dot y(t)\equiv 0$이어야 하므로 방정식에서 $-\sin x(t)=0$이 된다. $\Omega_L\subset(-\pi,\pi)\times\mathbb R$에서 $\sin x=0$의 유일한 해는 $x=0$이다.
따라서 $E$ 안에 포함된 최대 불변집합은 단일점 $\{(0,0)\}$뿐이다. LaSalle 불변원리에 의해 $\Omega_L$에서 출발하는 모든 궤도는 $(0,0)$으로 수렴하므로 원점은 점근안정이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`야코비안 선형화의 점근안정성 정리 증명 (대각화 가능 경우)`,
        problem: M`$\dot{\mathbf x}=A\mathbf x+\mathbf g(\mathbf x)$에서 $A\in\mathbb R^{n\times n}$가 대각화 가능(복소 고유값 허용)하고 모든 고유값이 $\operatorname{Re}\lambda_j\le -\alpha<0$을 만족하며 $\lim_{\mathbf x\to\mathbf 0}\frac{\|\mathbf g(\mathbf x)\|}{\|\mathbf x\|}=0$이라 하자. 적당한 이차형식 Lyapunov 함수를 구성하여 원점이 점근안정임을 증명하여라.`,
        hint: M`$P^{-1}AP=\Lambda=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$일 때 $\mathbf y=P^{-1}\mathbf x$로 치환하고 $V(\mathbf y)=\|\mathbf y\|^2=\bar{\mathbf y}^T\mathbf y$를 미분하자.`,
        solution: M`
가역 복소행렬 $P$가 존재하여 $P^{-1}AP=\Lambda=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$이다. $\mathbf y=P^{-1}\mathbf x$라 두면
$$\dot{\mathbf y}=\Lambda\mathbf y+\mathbf h(\mathbf y),\qquad \mathbf h(\mathbf y)=P^{-1}\mathbf g(P\mathbf y)$$
이며 $\|\mathbf h(\mathbf y)\|/\|\mathbf y\|\to 0$ ($\mathbf y\to\mathbf 0$)이다.
$V(\mathbf y)=\|\mathbf y\|^2=\sum_{j=1}^n |y_j|^2=\mathbf y^*\mathbf y$로 두면 $V$는 양의 정부호이고
$$\dot V=\dot{\mathbf y}^*\mathbf y+\mathbf y^*\dot{\mathbf y}=\sum_{j=1}^n(\bar\lambda_j+\lambda_j)|y_j|^2+2\operatorname{Re}(\mathbf y^*\mathbf h(\mathbf y))\le -2\alpha\|\mathbf y\|^2+2\|\mathbf y\|\|\mathbf h(\mathbf y)\|.$$
$\|\mathbf h(\mathbf y)\|\le\frac{\alpha}{2}\|\mathbf y\|$가 되도록 작은 반지름 $r>0$을 잡으면 $0<\|\mathbf y\|<r$에서
$$\dot V\le -2\alpha\|\mathbf y\|^2+\alpha\|\mathbf y\|^2=-\alpha\|\mathbf y\|^2<0.$$
Lyapunov 직접법에 의해 $\mathbf y=\mathbf 0$, 즉 $\mathbf x=\mathbf 0$은 점근안정이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Poincaré-Bendixson 정리와 포획영역 구성`,
        problem: M`비선형계 $\dot x=-y+x(1-x^2-2y^2),\ \dot y=x+y(1-x^2-2y^2)$이 환형 영역 $K=\{(x,y): r_1\le\sqrt{x^2+y^2}\le r_2\}$ 안에 적어도 하나의 닫힌 궤도를 가짐을 적절한 $r_1,r_2$를 잡아 증명하여라.`,
        hint: M`$r\dot r=x\dot x+y\dot y$를 계산해 안쪽 경계에서는 $\dot r>0$, 바깥 경계에서는 $\dot r<0$이 되게 $r_1,r_2$를 잡자.`,
        solution: M`
먼저 평형점을 찾는다. 만약 $(x,y)\ne(0,0)$이 평형점이면 $x\dot y-y\dot x=x^2+y^2=0$이어야 하므로 모순이다. 따라서 유일한 평형점은 원점 $(0,0)$이다.
이제 $r^2=x^2+y^2$을 미분하면
$$r\dot r=x\dot x+y\dot y=(x^2+y^2)(1-x^2-2y^2)=r^2(1-r^2-y^2).$$
$0\le y^2\le r^2$이므로
$$r^2(1-2r^2)\le r\dot r\le r^2(1-r^2).$$
- $r=r_1=\frac12$에서 $1-2r_1^2=\frac12>0$이므로 $\dot r>0$ (모든 궤도가 $K$ 안쪽으로 들어옴).
- $r=r_2=2$ (또는 $r_2=1.1$)에서 $1-r_2^2<0$이므로 $\dot r<0$ (모든 궤도가 $K$ 안쪽으로 들어옴).
따라서 콤팩트 환형영역 $K=\{\frac12\le r\le 2\}$는 양의 불변(포획영역)이고 평형점을 포함하지 않는다. Poincaré-Bendixson 정리에 의해 $K$ 안에는 적어도 하나의 닫힌 궤도가 존재한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Dulac 판정법의 증명과 생태계 응용`,
        problem: M`(1) 단일연결 영역 $D\subset\mathbb R^2$에서 $C^1$ 함수 $B(x,y)$에 대해 $\operatorname{div}(B\mathbf f)$가 부호가 일정하고 $0$이 아니면 $D$ 안에 닫힌 궤도가 없음을 증명하여라. (2) $B(x,y)=\frac{1}{xy}$를 써서 경쟁종 모형 $\dot x=x(a-bx-cy),\ \dot y=y(d-ex-fy)$ ($b,f>0$)가 제1사분면에서 닫힌 궤도를 갖지 않음을 보여라.`,
        solution: M`
(1) 닫힌 궤도 $C$가 내부 영역 $R\subset D$를 둘러싼다고 가정하자. $C$ 위에서 $dx=f\,dt,\ dy=g\,dt$이므로
$$\oint_C \bigl(-Bg\,dx+Bf\,dy\bigr)=\int_0^T B(x(t),y(t))(fg-gf)\,dt=0.$$
한편 Green 정리에 의해 이 선적분은 $\iint_R \operatorname{div}(B\mathbf f)\,dA$와 같고, 피적분함수의 부호가 일정하여 $0$이 아니므로 모순이다.

(2) 제1사분면 $D=\{x>0, y>0\}$은 단일연결이다. $B(x,y)=\dfrac{1}{xy}$을 곱하면
$$Bf=\frac{a}{y}-b\frac{x}{y}-c,\qquad Bg=\frac{d}{x}-e-f\frac{y}{x}.$$
발산을 계산하면
$$\frac{\partial(Bf)}{\partial x}+\frac{\partial(Bg)}{\partial y}=-\frac{b}{y}-\frac{f}{x}<0\qquad(\forall (x,y)\in D).$$
따라서 Dulac 판정법에 의해 제1사분면에는 주기궤도가 존재하지 않는다.`,
      },
    ],
  },

  // ==================================================================
  // 3. Sturm-Liouville 경계값 문제와 고유함수 전개
  // ==================================================================
  {
    id: 'd-sturm',
    title: 'Sturm-Liouville 경계값 문제와 고유함수 전개',
    summary: '이점 경계값 문제와 정칙 Sturm-Liouville 형식, 라그랑주 항등식과 자기수반성, 고유값의 실수성·단순성·가중 직교성, 일반화 푸리에 급수와 Green 함수.',
    easy: M`선형대수에서 대칭행렬(에르미트 행렬) $A$는 아주 좋은 성질을 갖는다: 모든 고유값이 실수이고, 서로 다른 고유값의 고유벡터는 직교하며, 임의의 벡터를 고유벡터들의 선형결합으로 전개할 수 있다.
**Sturm-Liouville(SL) 이론**은 이 스펙트럼 정리를 무한차원 함수공간의 2계 미분연산자로 그대로 옮겨놓은 것이다.

- **자기수반성:** 미분연산자 $Ly=(py')'+qy$에 적당한 경계조건을 붙이면 내적 $\langle Lu,v\rangle=\langle u,Lv\rangle$이 성립해 마치 대칭행렬처럼 행동한다.
- **일반화 푸리에 급수:** 삼각함수 푸리에 급수는 $y''+\lambda y=0$이라는 가장 단순한 SL 문제의 고유함수 전개일 뿐이다. Legendre 다항식 전개, Fourier-Bessel 급수 모두 같은 틀에서 통일된다.
- **Green 함수:** 행렬 방정식 $A\mathbf y=\mathbf f$를 역행렬 $\mathbf y=A^{-1}\mathbf f$로 풀듯, 경계값 문제 $Ly=f$는 적분연산자 $y(x)=\int_a^b G(x,\xi)f(\xi)\,d\xi$로 역연산한다.`,
    concept: M`
**이점 경계값 문제와 정칙 Sturm-Liouville(SL) 형식.** 유한 닫힌구간 $[a,b]$ 위에서 다음 2계 고유값 문제를 생각하자:
$$L[y]+\lambda w(x)y = \frac{d}{dx}\bigl(p(x)y'\bigr)+q(x)y+\lambda w(x)y=0\qquad(a<x<b),$$
분리형 동차 경계조건:
$$\alpha_1 y(a)+\alpha_2 y'(a)=0,\qquad \beta_1 y(b)+\beta_2 y'(b)=0$$
(여기서 $(\alpha_1,\alpha_2)\ne(0,0)$, $(\beta_1,\beta_2)\ne(0,0)$은 실수 상수).
$p\in C^1[a,b]$, $q,w\in C[a,b]$이고 모든 $x\in[a,b]$에서 $p(x)>0,\ w(x)>0$일 때 이를 **정칙(regular) SL 문제**라 한다.
일반 2계 방정식 $a_2(x)y''+a_1(x)y'+a_0(x)y+\lambda r(x)y=0$은 적분인자 $\mu(x)=\frac{1}{a_2(x)}\exp\!\left(\int\frac{a_1(x)}{a_2(x)}\,dx\right)$를 곱하면 항상 SL 형식($p=\mu a_2$, $q=\mu a_0$, $w=\mu r$)으로 바꿀 수 있다.

**라그랑주 항등식과 자기수반성.** 임의의 $u,v\in C^2[a,b]$에 대해 **라그랑주 항등식**
$$uL[v]-vL[u]=\frac{d}{dx}\Bigl[p(x)\bigl(u(x)v'(x)-u'(x)v(x)\bigr)\Bigr]$$
이 성립한다. 적분하면 **Green 공식**
$$\int_a^b\bigl(uL[v]-vL[u]\bigr)\,dx=\Bigl[p(x)\bigl(u(x)v'(x)-u'(x)v(x)\bigr)\Bigr]_a^b.$$
분리형(또는 주기) 경계조건을 만족하는 함수 공간에서 우변의 경계항은 $0$이 되어 $\langle Lu,v\rangle=\langle u,Lv\rangle$가 성립한다(**자기수반성**, self-adjointness).

**정칙 SL 문제의 기본 스펙트럼 정리.** 정칙 SL 문제는 다음 성질을 갖는다:
1. **실수성:** 모든 고유값 $\lambda$는 실수이며, 대응하는 고유함수는 실수함수로 택할 수 있다.
2. **가중 직교성:** 서로 다른 고유값 $\lambda_m\ne\lambda_n$의 고유함수 $\phi_m,\phi_n$은 가중 내적 $\langle f,g\rangle_w=\int_a^b f(x)\overline{g(x)}\,w(x)\,dx$에 대해 직교한다:
$$\int_a^b \phi_m(x)\phi_n(x)\,w(x)\,dx=0\qquad(m\ne n).$$
3. **단순성:** 분리형 경계조건에서 각 고유값의 기하중복도는 $1$이다(독립 고유함수가 상수배까지 유일).
4. **이산성과 완전성:** 고유값은 무한히 많고 아래로 유계이며 $\lambda_1<\lambda_2<\lambda_3<\cdots\to+\infty$로 배열된다. 고유함수 $\phi_n$은 $(a,b)$에서 정확히 $n-1$개의 영점을 가지며, $\{\phi_n\}_{n=1}^\infty$은 가중 공간 $L^2_w(a,b)$의 완전 직교기저를 이룬다.

**일반화 푸리에 급수.** 임의의 $f\in L^2_w(a,b)$는
$$f(x)\sim\sum_{n=1}^\infty c_n \phi_n(x),\qquad c_n=\frac{\langle f,\phi_n\rangle_w}{\|\phi_n\|_w^2}=\frac{\int_a^b f(x)\phi_n(x)w(x)\,dx}{\int_a^b \phi_n(x)^2 w(x)\,dx}$$
로 전개되며, $L^2_w$ 노름으로 수렴하고 Parseval 항등식 $\|f\|_w^2=\sum_{n=1}^\infty |c_n|^2\|\phi_n\|_w^2$이 성립한다.

**경계값 문제의 Green 함수.** 동차 문제 $L[y]=0$ (주어진 동차 경계조건)이 자명해 $y\equiv 0$만 갖는다고 하자($\lambda=0$이 고유값이 아님). 이때 비동차 문제 $L[y]=f(x)$의 유일한 해는 **Green 함수** $G(x,\xi)$를 이용해
$$y(x)=\int_a^b G(x,\xi)f(\xi)\,d\xi$$
로 주어진다. $G(x,\xi)$는 다음 네 조건으로 유일하게 결정된다: (i) $x\ne\xi$에서 $L_x[G]=0$, (ii) $x=a,b$에서 동차 경계조건 만족, (iii) $x=\xi$에서 연속, (iv) $x=\xi$에서 도함수 점프 조건 $\left.\frac{\partial G}{\partial x}\right|_{x=\xi^+}-\left.\frac{\partial G}{\partial x}\right|_{x=\xi^-}=\frac{1}{p(\xi)}$ (즉 형식적으로 $L_x[G(x,\xi)]=\delta(x-\xi)$). 또한 자기수반성에 의해 **대칭성** $G(x,\xi)=G(\xi,x)$가 성립한다.
`,
    proofs: [
      {
        title: '라그랑주 항등식과 일반 2계 방정식의 SL 변환',
        statement: M`(1) $L[y]=(py')'+qy$는 라그랑주 항등식 $uL[v]-vL[u]=[p(uv'-u'v)]'$을 만족한다. (2) $a_2(x)>0$인 $a_2y''+a_1y'+a_0y=0$은 적분인자 $\mu(x)=\frac{1}{a_2}\exp(\int\frac{a_1}{a_2}dx)$로 SL 형식이 된다.`,
        proof: M`
(1) 우변을 곱의 미분법으로 전개한다:
$$\bigl[p(uv'-u'v)\bigr]'=(pu)v''+p'uv'+pu'v'-(pv)u''-p'u'v-pv'u'$$
$$=u(pv''+p'v')-v(pu''+p'u')=u(pv')'-v(pu')'.$$
여기에 $quv-quv=0$을 더하면 $u\bigl[(pv')'+qv\bigr]-v\bigl[(pu')'+qu\bigr]=uL[v]-vL[u]$를 얻는다.

(2) 방정식에 $\mu(x)$를 곱했을 때 $(\mu a_2)'=\mu a_1$이 되도록 하자. $p=\mu a_2$라 두면
$$p'=\mu a_1=\frac{a_1}{a_2}p\implies \frac{p'}{p}=\frac{a_1}{a_2}\implies p(x)=\exp\!\left(\int\frac{a_1(x)}{a_2(x)}\,dx\right)>0.$$
따라서 $\mu(x)=\dfrac{p(x)}{a_2(x)}>0$을 곱하면 $\mu a_2 y''+\mu a_1 y'=(py')'$이 되어 방정식이 $(py')'+\mu a_0 y=0$ 꼴의 SL 형식으로 변환된다.`,
      },
      {
        title: '정칙 SL 문제의 고유값 실수성과 고유함수의 가중 직교성',
        statement: M`정칙 SL 문제 $L[\phi]+\lambda w\phi=0$ (분리형 동차 경계조건)에서 (1) 모든 고유값은 실수이며, (2) 서로 다른 고유값 $\lambda_m\ne\lambda_n$의 고유함수 $\phi_m,\phi_n$은 $\int_a^b \phi_m\phi_n w\,dx=0$을 만족한다.`,
        proof: M`
먼저 경계항을 확인한다. 두 함수 $u,v$가 $x=a$에서 $\alpha_1 y(a)+\alpha_2 y'(a)=0$을 만족하면 행렬식 $W(u,v)(a)=u(a)v'(a)-u'(a)v(a)=0$이다($(\alpha_1,\alpha_2)\ne(0,0)$이 동차 연립방정식의 비자명 해이므로). $x=b$에서도 동일하게 $W(u,v)(b)=0$. 따라서 Green 공식에서
$$\int_a^b \bigl(uL[v]-vL[u]\bigr)\,dx=\bigl[p(uv'-u'v)\bigr]_a^b=0.$$
(1) $\lambda\in\mathbb C$가 고유값이고 $\phi\not\equiv 0$이 대응하는(복소 가능) 고유함수라 하자. $p,q,w,\alpha_i,\beta_i$가 모두 실수이므로 방정식과 경계조건에 켤레복소를 취하면 $L[\bar\phi]+\bar\lambda w\bar\phi=0$이고 $\bar\phi$도 같은 경계조건을 만족한다.
Green 공식에 $u=\phi,\ v=\bar\phi$를 대입하면
$$0=\int_a^b(\phi L[\bar\phi]-\bar\phi L[\phi])\,dx=(\lambda-\bar\lambda)\int_a^b |\phi(x)|^2 w(x)\,dx.$$
$w>0$이고 $\phi\not\equiv 0$이 연속이므로 $\int_a^b |\phi|^2 w\,dx>0$. 따라서 $\lambda=\bar\lambda$, 즉 $\lambda\in\mathbb R$이다.

(2) 이제 $\lambda_m\ne\lambda_n$에 대응하는 실수 고유함수 $\phi_m,\phi_n$을 Green 공식에 대입하면
$$0=\int_a^b(\phi_m L[\phi_n]-\phi_n L[\phi_m])\,dx=(\lambda_m-\lambda_n)\int_a^b \phi_m(x)\phi_n(x)w(x)\,dx.$$
$\lambda_m\ne\lambda_n$이므로 $\int_a^b \phi_m(x)\phi_n(x)w(x)\,dx=0$이다.`,
      },
      {
        title: '고유값의 단순성과 Rayleigh 몫 공식',
        statement: M`정칙 SL 문제에서 (1) 각 고유값 $\lambda$의 고유공간 차원은 $1$이다. (2) 고유함수 $\phi$에 대해 Rayleigh 몫 공식
$$\lambda=\frac{-\bigl[p\phi\phi'\bigr]_a^b+\int_a^b\bigl(p(\phi')^2-q\phi^2\bigr)\,dx}{\int_a^b \phi^2 w\,dx}$$
이 성립한다.`,
        proof: M`
(1) 같은 고유값 $\lambda$에 대응하는 두 고유함수 $\phi_1,\phi_2$를 잡자. 둘 다 $x=a$에서 $\alpha_1 y(a)+\alpha_2 y'(a)=0$을 만족하므로 $x=a$에서의 Wronskian이
$$W(\phi_1,\phi_2)(a)=\phi_1(a)\phi_2'(a)-\phi_1'(a)\phi_2(a)=0$$
이다. 2계 선형 ODE의 두 해의 Wronskian이 한 점에서 $0$이면(Abel 공식에 의해) 모든 점에서 $0$이며 두 해는 선형종속이다. 따라서 고유공간의 차원은 $1$이다.

(2) $(p\phi')'+q\phi+\lambda w\phi=0$의 양변에 $\phi$를 곱해 $[a,b]$에서 적분한다:
$$\lambda\int_a^b \phi^2 w\,dx=-\int_a^b \phi(p\phi')'\,dx-\int_a^b q\phi^2\,dx.$$
첫째 적분에 부분적분을 적용하면 $-\int_a^b \phi(p\phi')'\,dx=-\bigl[p\phi\phi'\bigr]_a^b+\int_a^b p(\phi')^2\,dx$.
$\int_a^b \phi^2 w\,dx>0$으로 나누면 원하는 Rayleigh 몫 공식을 얻는다. 특히 Dirichlet/Neumann 경계조건($\phi=0$ 또는 $\phi'=0$)에서는 경계항이 $0$이므로, $q(x)\le 0$이면 모든 고유값이 $\lambda\ge 0$임을 즉시 알 수 있다.`,
      },
      {
        title: 'Green 함수의 구성과 대칭성 증명',
        statement: M`정칙 SL 연산자 $L[y]=(py')'+qy$에서 $L[y]=0$이 동차 경계조건 아래 자명해만 갖는다고 하자. 왼쪽·오른쪽 경계조건을 각각 만족하는 $L[y]=0$의 비자명 해 $y_1,y_2$에 대해
$$G(x,\xi)=\begin{cases}\dfrac{y_1(x)y_2(\xi)}{p(\xi)W(y_1,y_2)(\xi)} & (a\le x\le\xi),\\[6pt] \dfrac{y_1(\xi)y_2(x)}{p(\xi)W(y_1,y_2)(\xi)} & (\xi\le x\le b)\end{cases}$$
는 Green 함수의 네 조건과 대칭성 $G(x,\xi)=G(\xi,x)$를 만족한다.`,
        proof: M`
먼저 $y_1,y_2$가 선형독립임을 확인한다. 만약 선형종속이면 $y_1$이 양 끝 경계조건을 모두 만족하는 $L[y]=0$의 비자명 해가 되어 가정에 모순이다.
또한 라그랑주 항등식에 $u=y_1,v=y_2$를 대입하면 $L[y_1]=L[y_2]=0$이므로
$$\frac{d}{dx}\bigl[p(x)W(y_1,y_2)(x)\bigr]=0\implies p(x)W(y_1,y_2)(x)=C\ne 0\ \text{(상수)}.$$
따라서 $G(x,\xi)=\frac{1}{C}y_1(x)y_2(\xi)$ ($x\le\xi$), $\frac{1}{C}y_1(\xi)y_2(x)$ ($x\ge\xi$)이며, 분모 $C$가 상수이므로 즉시 **대칭성** $G(x,\xi)=G(\xi,x)$가 성립한다.
이제 네 조건을 검증하자:
(i) $x<\xi$에서 $G$는 $y_1(x)$의 상수배, $x>\xi$에서 $y_2(x)$의 상수배이므로 $L_x[G]=0$.
(ii) $x=a$에서 $y_1$의 경계조건을, $x=b$에서 $y_2$의 경계조건을 만족한다.
(iii) $x\to\xi^-$와 $x\to\xi^+$의 극한이 모두 $\frac{1}{C}y_1(\xi)y_2(\xi)$로 같아 연속이다.
(iv) $x=\xi$에서의 도함수 점프는
$$G_x(\xi^+,\xi)-G_x(\xi^-,\xi)=\frac{y_1(\xi)y_2'(\xi)-y_1'(\xi)y_2(\xi)}{C}=\frac{W(y_1,y_2)(\xi)}{p(\xi)W(y_1,y_2)(\xi)}=\frac{1}{p(\xi)}.$$
끝으로 $y(x)=\int_a^b G(x,\xi)f(\xi)\,d\xi=\frac{y_2(x)}{C}\int_a^x y_1f\,d\xi+\frac{y_1(x)}{C}\int_x^b y_2f\,d\xi$를 두 번 미분하면 $L[y]=f(x)$와 경계조건이 성립함을 바로 확인할 수 있다.`,
      },
    ],
    examples: [
      {
        title: '혼합 경계조건(Dirichlet-Neumann) SL 문제와 고유함수 전개',
        problem: M`$y''+\lambda y=0$ ($0<x<L$), $y(0)=0,\ y'(L)=0$의 모든 고유값과 고유함수를 구하고, $f(x)=1$을 고유함수 급수로 전개하여라.`,
        solution: M`
Rayleigh 몫에서 경계항 $[yy']_0^L=0$이고 $q=0$이므로 $\lambda=\frac{\int_0^L (y')^2\,dx}{\int_0^L y^2\,dx}\ge 0$.
$\lambda=0$이면 $y=Ax+B$, $y(0)=0\implies B=0$, $y'(L)=A=0$이므로 자명해뿐이다.
$\lambda=\mu^2>0$ ($\mu>0$)이면 $y=A\cos(\mu x)+B\sin(\mu x)$.
$y(0)=0\implies A=0$. $y'(L)=B\mu\cos(\mu L)=0$에서 비자명 해 조건은 $\cos(\mu L)=0$, 즉
$$\mu_n=\frac{(2n-1)\pi}{2L},\quad \lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2,\quad \phi_n(x)=\sin\!\left(\frac{(2n-1)\pi x}{2L}\right)\quad(n=1,2,\dots).$$
노름 제곱은 $\int_0^L \sin^2(\mu_n x)\,dx=\frac{L}{2}$이고,
$$\int_0^L 1\cdot\sin(\mu_n x)\,dx=\left[-\frac{\cos(\mu_n x)}{\mu_n}\right]_0^L=\frac{1}{\mu_n}=\frac{2L}{(2n-1)\pi}.$$
따라서 계수 $c_n=\frac{4}{(2n-1)\pi}$이며,
$$1=\frac{4}{\pi}\sum_{n=1}^\infty\frac{1}{2n-1}\sin\!\left(\frac{(2n-1)\pi x}{2L}\right)\qquad(0<x<L).$$`,
      },
      {
        title: '특수함수 방정식의 SL 형식과 가중함수',
        problem: M`Bessel 방정식 $x^2y''+xy'+(\lambda x^2-\nu^2)y=0$과 Laguerre 방정식 $xy''+(1-x)y'+\lambda y=0$을 각각 SL 형식으로 변환하고 직교 가중함수 $w(x)$를 구하여라.`,
        solution: M`
1. **Bessel 방정식:** 양변을 $x$로 나누면 $xy''+y'-\frac{\nu^2}{x}y+\lambda xy=0$, 즉
$$(xy')'-\frac{\nu^2}{x}y+\lambda x\,y=0.$$
따라서 $p(x)=x,\ q(x)=-\frac{\nu^2}{x}$, 직교 가중함수는 $w(x)=x$다. ($x=0$에서 $p(0)=0$이므로 특이 SL 문제이지만 $y(0)$ 유계 조건 아래 $[0,a]$에서 직교성 $\int_0^a J_\nu(\alpha_m x/a)J_\nu(\alpha_n x/a)\,x\,dx=0$이 성립한다.)

2. **Laguerre 방정식:** 적분인자는 $\mu(x)=\frac{1}{x}\exp\!\left(\int\frac{1-x}{x}\,dx\right)=\frac{1}{x}\cdot xe^{-x}=e^{-x}$.
양변에 $e^{-x}$를 곱하면 $xe^{-x}y''+(1-x)e^{-x}y'+\lambda e^{-x}y=0$, 즉
$$(xe^{-x}y')'+\lambda e^{-x}y=0.$$
따라서 $p(x)=xe^{-x},\ q(x)=0$, 가중함수는 $w(x)=e^{-x}$다(구간 $[0,\infty)$).`,
      },
      {
        title: 'Dirichlet 경계값 문제의 Green 함수 구성',
        problem: M`$-y''=f(x)$ ($0<x<1$), $y(0)=0,\ y(1)=0$의 Green 함수 $G(x,\xi)$를 구하고, 이를 이용해 $f(x)=x$일 때의 해를 구하여라.`,
        solution: M`
$L[y]=-y''$ ($p(x)=-1$이므로 주의: 여기서는 부호를 맞춰 $L[y]=y''=-f$로 쓰거나 $G_x(\xi^+,\xi)-G_x(\xi^-,\xi)=-1$로 쓴다).
양수형 $-y''=f$에서 $y_1(x)=x$ ($y_1(0)=0$), $y_2(x)=1-x$ ($y_2(1)=0$)는 동차해다.
$W(y_1,y_2)=x(-1)-1\cdot(1-x)=-1$이고, $L[y]=(-y')'$에서 $p=-1$이므로 $pW=(-1)(-1)=1$. 따라서
$$G(x,\xi)=\begin{cases}x(1-\xi) & (0\le x\le\xi),\\ \xi(1-x) & (\xi\le x\le 1).\end{cases}$$
($G_x(\xi^+,\xi)-G_x(\xi^-,\xi)=-\xi-(1-\xi)=-1=\frac{1}{p(\xi)}$ 확인 완료.)
$f(x)=x$에 대한 해는
$$y(x)=\int_0^1 G(x,\xi)\xi\,d\xi=(1-x)\int_0^x \xi^2\,d\xi+x\int_x^1 (1-\xi)\xi\,d\xi$$
$$=(1-x)\frac{x^3}{3}+x\left[\frac{\xi^2}{2}-\frac{\xi^3}{3}\right]_x^1=\frac{x^3}{3}-\frac{x^4}{3}+x\left(\frac16-\frac{x^2}{2}+\frac{x^3}{3}\right)=\frac{x-x^3}{6}.$$
실제로 $-y''=x$이고 $y(0)=y(1)=0$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`주기 경계조건 SL 문제와 중복도 2`,
        problem: M`$y''+\lambda y=0$ ($-\pi<x<\pi$), 주기 경계조건 $y(-\pi)=y(\pi),\ y'(-\pi)=y'(\pi)$의 모든 고유값과 고유함수를 구하여라.`,
        answer: M`$\lambda_0=0$ ($\phi_0=1$); $\lambda_n=n^2$ ($\cos nx,\ \sin nx$, $n\ge 1$, 중복도 $2$)`,
        solution: M`
Rayleigh 몫에서 $[yy']_{-\pi}^\pi=0$이므로 $\lambda\ge 0$.
- $\lambda=0$: $y=Ax+B$. $y(-\pi)=y(\pi)\implies A=0$. 따라서 $\lambda_0=0$은 고유값이고 $\phi_0(x)=1$.
- $\lambda=\mu^2>0$: $y=A\cos(\mu x)+B\sin(\mu x)$.
  $y(-\pi)=y(\pi)\implies 2B\sin(\mu\pi)=0$,
  $y'(-\pi)=y'(\pi)\implies 2A\mu\sin(\mu\pi)=0$.
  비자명 해 조건은 $\sin(\mu\pi)=0$, 즉 $\mu=n\in\mathbb Z_{>0}$, $\lambda_n=n^2$이다. 이때 $A,B$가 모두 임의이므로 $\cos nx$와 $\sin nx$ 두 개의 독립 고유함수가 나온다(주기 경계조건은 분리형이 아니므로 중복도 2가 가능하다).`,
      },
      {
        difficulty: 1,
        title: M`Chebyshev 방정식의 SL 변환`,
        problem: M`Chebyshev 방정식 $(1-x^2)y''-xy'+n^2y=0$ ($-1<x<1$)을 SL 형식으로 변환하고, Chebyshev 다항식 $T_n(x)=\cos(n\arccos x)$의 직교 가중함수 $w(x)$를 구하여라.`,
        answer: M`$\bigl(\sqrt{1-x^2}\,y'\bigr)'+\dfrac{n^2}{\sqrt{1-x^2}}y=0$, $w(x)=\dfrac{1}{\sqrt{1-x^2}}$`,
        solution: M`
적분인자는 $\mu(x)=\dfrac{1}{1-x^2}\exp\!\left(\int\dfrac{-x}{1-x^2}\,dx\right)=\dfrac{1}{1-x^2}\cdot\sqrt{1-x^2}=\dfrac{1}{\sqrt{1-x^2}}$.
양변에 $\mu(x)$를 곱하면
$$\sqrt{1-x^2}\,y''-\frac{x}{\sqrt{1-x^2}}y'+\frac{n^2}{\sqrt{1-x^2}}y=0\implies \bigl(\sqrt{1-x^2}\,y'\bigr)'+\frac{n^2}{\sqrt{1-x^2}}y=0.$$
따라서 $p(x)=\sqrt{1-x^2}$, 가중함수는 $w(x)=\dfrac{1}{\sqrt{1-x^2}}$이다.`,
      },
      {
        difficulty: 1,
        title: M`Neumann 경계조건 SL 문제`,
        problem: M`$y''+\lambda y=0$ ($0<x<L$), $y'(0)=0,\ y'(L)=0$의 모든 고유값과 고유함수를 구하여라.`,
        answer: M`$\lambda_0=0$ ($\phi_0=1$); $\lambda_n=(n\pi/L)^2$ ($\phi_n=\cos(n\pi x/L)$, $n\ge 1$)`,
        solution: M`
Rayleigh 몫에서 $\lambda\ge 0$.
- $\lambda=0$: $y=Ax+B$. $y'(0)=y'(L)=A=0$이므로 $y=B\ne 0$, 즉 $\lambda_0=0,\ \phi_0(x)=1$.
- $\lambda=\mu^2>0$: $y=A\cos(\mu x)+B\sin(\mu x)$. $y'(0)=B\mu=0\implies B=0$. $y'(L)=-A\mu\sin(\mu L)=0\implies \mu_n=\frac{n\pi}{L}$ ($n=1,2,\dots$).
따라서 $\lambda_n=\left(\frac{n\pi}{L}\right)^2$, $\phi_n(x)=\cos\!\left(\frac{n\pi x}{L}\right)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`주기 경계조건의 자기수반성 조건`,
        problem: M`주기 경계조건 $y(a)=y(b),\ y'(a)=y'(b)$ 아래 연산자 $L[y]=(py')'+qy$가 자기수반이 되기 위한 $p$의 조건이 $p(a)=p(b)$임을 증명하여라.`,
        solution: M`
Green 공식에 의해
$$\int_a^b(uL[v]-vL[u])\,dx=p(b)\bigl(u(b)v'(b)-u'(b)v(b)\bigr)-p(a)\bigl(u(a)v'(a)-u'(a)v(a)\bigr).$$
$u,v$가 주기 경계조건을 만족하면 $u(a)v'(a)-u'(a)v(a)=u(b)v'(b)-u'(b)v(b)=W(a)$이므로 우변은
$$\bigl(p(b)-p(a)\bigr)W(a)$$
가 된다. $p(a)=p(b)$이면 임의의 주기 함수 $u,v$에 대해 우변이 $0$이므로 자기수반이다. 역으로 $W(a)\ne 0$인 주기 함수 쌍(예: $u=1,\ v=\sin\frac{2\pi(x-a)}{b-a}$)을 택하면 $p(b)-p(a)=0$이어야 한다.`,
      },
      {
        difficulty: 2,
        title: M`Robin 경계조건의 고유값 방정식`,
        problem: M`$y''+\lambda y=0$ ($0<x<1$), $y(0)=0,\ y(1)+y'(1)=0$의 고유값이 모두 양수임을 보이고, 고유값 $\lambda=\mu^2$ ($\mu>0$)이 만족하는 초월방정식을 구하여라.`,
        answer: M`$\tan\mu=-\mu$ (모든 고유값은 $\lambda>0$)`,
        solution: M`
Rayleigh 몫 공식에 $y(0)=0,\ y'(1)=-y(1)$을 대입하면
$$\lambda=\frac{-[yy']_0^1+\int_0^1 (y')^2\,dx}{\int_0^1 y^2\,dx}=\frac{y(1)^2+\int_0^1 (y')^2\,dx}{\int_0^1 y^2\,dx}\ge 0.$$
만약 $\lambda=0$이면 $y(1)=0$이고 $y'\equiv 0$이므로 $y\equiv 0$(모순). 따라서 모든 고유값은 $\lambda=\mu^2>0$이다.
$y(0)=0$이므로 $y(x)=\sin(\mu x)$라 두면 $y(1)+y'(1)=0$에서
$$\sin\mu+\mu\cos\mu=0.$$
$\cos\mu=0$이면 $\sin\mu=\pm 1\ne 0$이라 불가능하므로 $\cos\mu\ne 0$. 양변을 $\cos\mu$로 나누면 $\tan\mu=-\mu$다. 그래프 교점을 보면 각 구간 $((n-\frac12)\pi, n\pi)$마다 정확히 하나의 근 $\mu_n$이 존재한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`일반화 푸리에 계수의 최소제곱 성질과 Bessel 부등식`,
        problem: M`정규직교 고유함수열 $\{\psi_n\}_{n=1}^\infty$ ($\langle\psi_m,\psi_n\rangle_w=\delta_{mn}$)과 $f\in L^2_w(a,b)$에 대해, $\left\|f-\sum_{n=1}^N a_n\psi_n\right\|_w^2$을 최소화하는 계수는 $a_n=c_n=\langle f,\psi_n\rangle_w$이며 Bessel 부등식 $\sum_{n=1}^\infty |c_n|^2\le\|f\|_w^2$이 성립함을 증명하여라.`,
        solution: M`
실수(또는 복소) 계수 $a_1,\dots,a_N$에 대해 노름 제곱을 전개하면 정규직교성에 의해
$$\left\|f-\sum_{n=1}^N a_n\psi_n\right\|_w^2=\|f\|_w^2-\sum_{n=1}^N(a_n\bar c_n+\bar a_n c_n)+\sum_{n=1}^N |a_n|^2$$
$$=\|f\|_w^2-\sum_{n=1}^N |c_n|^2+\sum_{n=1}^N |a_n-c_n|^2.$$
마지막 항 $\sum_{n=1}^N |a_n-c_n|^2\ge 0$은 $a_n=c_n$일 때 유일하게 $0$이 되므로 최소제곱 오차를 달성한다.
그때 좌변은 음이 아니므로 모든 $N\ge 1$에 대해 $\sum_{n=1}^N |c_n|^2\le\|f\|_w^2$. $N\to\infty$ 극한을 취하면 Bessel 부등식 $\sum_{n=1}^\infty |c_n|^2\le\|f\|_w^2$을 얻는다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Euler-Cauchy SL 문제 풀기`,
        problem: M`SL 문제 $x^2 y''+xy'+\lambda y=0$ ($1<x<e$), $y(1)=0,\ y(e)=0$을 SL 형식으로 쓰고 모든 고유값·고유함수 및 직교 관계식을 구하여라.`,
        solution: M`
양변을 $x$로 나누면 $(xy')'+\dfrac{\lambda}{x}y=0$이므로 $p(x)=x,\ q(x)=0,\ w(x)=\frac1x$인 정칙 SL 문제다($[1,e]$에서 $p,w>0$).
Rayleigh 몫에서 $\lambda>0$이다. 치환 $t=\ln x$ ($0<t<1$)를 하면 $x\frac{d}{dx}=\frac{d}{dt}$이므로 방정식은
$$\frac{d^2 y}{dt^2}+\lambda y=0,\qquad y(0)=0,\ y(1)=0.$$
따라서 $\lambda_n=n^2\pi^2$, $\phi_n(x)=\sin(n\pi\ln x)$ ($n=1,2,\dots$).
가중함수 $w(x)=\frac1x$에 대한 직교성은
$$\int_1^e \sin(m\pi\ln x)\sin(n\pi\ln x)\,\frac{dx}{x}=\int_0^1\sin(m\pi t)\sin(n\pi t)\,dt=\frac12\delta_{mn}.$$`,
      },
      {
        difficulty: 2,
        title: M`혼합 경계조건의 Green 함수 구하기`,
        problem: M`$-y''+y=f(x)$ ($0<x<1$), $y(0)=0,\ y'(1)=0$의 Green 함수 $G(x,\xi)$를 구하여라.`,
        answer: M`$G(x,\xi)=\dfrac{\sinh x\cosh(1-\xi)}{\cosh 1}$ ($x\le\xi$), $\dfrac{\sinh\xi\cosh(1-x)}{\cosh 1}$ ($x\ge\xi$)`,
        solution: M`
동차방정식 $-y''+y=0$에서:
- $y(0)=0$을 만족하는 해: $y_1(x)=\sinh x$.
- $y'(1)=0$을 만족하는 해: $y_2(x)=\cosh(1-x)$ ($y_2'(x)=-\sinh(1-x)$이므로 $y_2'(1)=0$).
Wronskian은
$$W(y_1,y_2)(x)=\sinh x\bigl(-\sinh(1-x)\bigr)-\cosh x\cosh(1-x)=-\cosh\bigl(x+(1-x)\bigr)=-\cosh 1.$$
연산자 $L[y]=(-y')'+y$에서 $p(x)=-1$이므로 $pW=(-1)(-\cosh 1)=\cosh 1$. 따라서
$$G(x,\xi)=\begin{cases}\dfrac{\sinh x\cosh(1-\xi)}{\cosh 1} & (0\le x\le\xi),\\[6pt] \dfrac{\sinh\xi\cosh(1-x)}{\cosh 1} & (\xi\le x\le 1).\end{cases}$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Dirichlet SL 문제의 고유값 하한`,
        problem: M`정칙 SL 문제 $(py')'+qy+\lambda wy=0$ ($a<x<b$), $y(a)=y(b)=0$에서 모든 고유값 $\lambda$가
$$\lambda\ge\frac{\min_{x\in[a,b]}(-q(x))}{\max_{x\in[a,b]} w(x)}$$
(단, $-q(x)\ge 0$ 가정 시) 또는 더 일반적으로 $\lambda\ge\min_{x\in[a,b]}\left(-\frac{q(x)}{w(x)}\right)$를 만족함을 증명하여라.`,
        hint: M`Rayleigh 몫에서 $p(\phi')^2\ge 0$을 버리고 $-q(x)\ge m w(x)$로 부등식을 세우자.`,
        solution: M`
$y(a)=y(b)=0$이므로 Rayleigh 몫의 경계항은 $0$이고 $p(x)>0$이므로
$$\lambda=\frac{\int_a^b p(x)(\phi'(x))^2\,dx+\int_a^b(-q(x))\phi(x)^2\,dx}{\int_a^b \phi(x)^2 w(x)\,dx}\ge\frac{\int_a^b (-q(x))\phi(x)^2\,dx}{\int_a^b \phi(x)^2 w(x)\,dx}.$$
$m=\min_{x\in[a,b]}\left(-\dfrac{q(x)}{w(x)}\right)$라 두면 모든 $x\in[a,b]$에서 $-q(x)\ge m w(x)$ ($w(x)>0$)이다.
양변에 $\phi(x)^2\ge 0$을 곱해 적분하면 $\int_a^b(-q)\phi^2\,dx\ge m\int_a^b \phi^2 w\,dx$이므로 $\lambda\ge m$이다.
특히 $-q(x)\ge 0$이면 $-q(x)/w(x)\ge \frac{\min(-q)}{\max w}$이므로 첫 번째 부등식도 바로 따른다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Fredholm 대안 (비동차 경계값 문제의 해 존재 조건)`,
        problem: M`정칙 SL 연산자 $L$과 분리형 동차 경계조건에 대해 $\lambda_0$가 고유값이고 $\phi_0$가 대응하는 고유함수라 하자. 비동차 문제 $L[y]+\lambda_0 wy=f(x)$ (동일 경계조건)가 해를 가지려면 반드시 $\displaystyle\int_a^b f(x)\phi_0(x)\,dx=0$이어야 함을 증명하여라.`,
        solution: M`
비동차 문제의 해 $y$가 존재한다고 가정하자. $y$와 $\phi_0$가 모두 동일한 분리형 동차 경계조건을 만족하므로 Green 공식에 의해
$$\int_a^b\bigl(yL[\phi_0]-\phi_0 L[y]\bigr)\,dx=0.$$
여기에 $L[\phi_0]=-\lambda_0 w\phi_0$과 $L[y]=-\lambda_0 wy+f$를 대입하면
$$0=\int_a^b\Bigl(y(-\lambda_0 w\phi_0)-\phi_0(-\lambda_0 wy+f)\Bigr)\,dx=-\int_a^b f(x)\phi_0(x)\,dx.$$
따라서 $\int_a^b f(x)\phi_0(x)\,dx=0$이 필수 조건이다(외력이 고유모드와 직교해야 공명이 일어나지 않는다).`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Green 함수의 쌍선형 전개와 바젤 급수`,
        problem: M`$-y''=f$ ($0<x<1$, $y(0)=y(1)=0$)의 정규직교 고유함수는 $\psi_n(x)=\sqrt 2\sin(n\pi x)$, 고유값은 $\lambda_n=n^2\pi^2$이다. 쌍선형 전개 $G(x,\xi)=\sum_{n=1}^\infty\frac{\psi_n(x)\psi_n(\xi)}{\lambda_n}$을 적분 $\int_0^1 G(x,x)\,dx$에 적용하여 $\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$을 유도하여라.`,
        hint: M`예제에서 구한 $G(x,\xi)=\min(x,\xi)-x\xi$에 $\xi=x$를 대입해 적분하고, 우변을 항별 적분하자.`,
        solution: M`
$y=\sum c_n\psi_n$을 $-y''=f=\sum \langle f,\psi_n\rangle\psi_n$에 대입하면 $\lambda_n c_n=\langle f,\psi_n\rangle$이므로
$$y(x)=\sum_{n=1}^\infty\frac{\langle f,\psi_n\rangle}{\lambda_n}\psi_n(x)=\int_0^1\left(\sum_{n=1}^\infty\frac{\psi_n(x)\psi_n(\xi)}{\lambda_n}\right)f(\xi)\,d\xi,$$
즉 $G(x,\xi)=\sum_{n=1}^\infty\dfrac{2\sin(n\pi x)\sin(n\pi\xi)}{n^2\pi^2}$ (이 급수는 $\sum n^{-2}<\infty$이므로 M-판정법으로 균등수렴한다).
한편 직접 구한 Green 함수는 $G(x,x)=x(1-x)$이다. $\xi=x$를 대입하고 $[0,1]$에서 적분하면
- 좌변: $\displaystyle\int_0^1 x(1-x)\,dx=\frac12-\frac13=\frac16$.
- 우변(균등수렴이므로 항별 적분 가능): $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2\pi^2}\int_0^1 2\sin^2(n\pi x)\,dx=\sum_{n=1}^\infty\frac{1}{n^2\pi^2}$.
따라서 $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Sturm 분리 정리 (영점의 얽힘)`,
        problem: M`$y''+q(x)y=0$ ($q$ 연속)의 선형독립인 두 실수해 $y_1,y_2$에 대해, $y_1$의 연속된 두 영점 $x_1<x_2$ 사이에 $y_2$의 영점이 정확히 하나 존재함을 증명하여라.`,
        hint: M`Wronskian $W(y_1,y_2)=y_1y_2'-y_1'y_2$가 상수($\ne 0$)임을 이용하자.`,
        solution: M`
$y_1''+qy_1=0,\ y_2''+qy_2=0$이므로 $W'=y_1y_2''-y_1''y_2=0$, 즉 $W(x)=y_1(x)y_2'(x)-y_1'(x)y_2(x)=C\ne 0$ (상수, 선형독립이므로).
$x_1<x_2$를 $y_1$의 연속된 두 영점이라 하자. 그러면 $(x_1,x_2)$에서 $y_1$의 부호는 일정하며, 일반성을 잃지 않고 $y_1(x)>0$이라 두자.
$y_1(x_1)=0$이고 $y_1'(x_1)=0$이면 유일성으로 $y_1\equiv 0$이므로 모순. 따라서 $y_1'(x_1)>0$이고 마찬가지로 $y_1'(x_2)<0$이다.
이제 $W$를 $x_1,x_2$에서 평가하면
$$C=W(x_1)=-y_1'(x_1)y_2(x_1),\qquad C=W(x_2)=-y_1'(x_2)y_2(x_2).$$
$y_1'(x_1)>0$과 $y_1'(x_2)<0$의 부호가 반대이고 $C\ne 0$이므로 $y_2(x_1)$과 $y_2(x_2)$도 반드시 반대 부호여야 한다.
사잇값 정리에 의해 $(x_1,x_2)$에 $y_2$의 영점이 **적어도 하나** 존재한다.
만약 $(x_1,x_2)$에 $y_2$의 영점이 둘 이상 있다면, $y_1$과 $y_2$의 역할을 바꿔 같은 논증을 적용할 때 그 사이에 $y_1$의 영점이 있어야 하므로 $x_1,x_2$가 연속된 영점이라는 가정에 모순이다. 따라서 정확히 하나다.`,
      },
    ],
  },

  // ==================================================================
  // 4. 편미분방정식의 분류와 1계 PDE (특성곡선법)
  // ==================================================================
  {
    id: 'd-pde1',
    title: '편미분방정식의 분류와 1계 PDE (특성곡선법)',
    summary: '선형·준선형 PDE와 Hadamard 잘 정립된 문제, 2계 PDE의 타원·포물·쌍곡형 분류와 표준형, 1계 PDE 특성곡선법, 수송방정식과 비선형 보존법칙·충격파.',
    easy: M`상미분방정식(ODE)이 변수 하나($t$)에 대한 변화율이라면, **편미분방정식(PDE)**은 공간($x,y,z$)과 시간($t$)이 얽힌 파동·열·전기장·유체의 법칙을 적는다.
방정식 종류가 워낙 다양하지만, 물리적으로 의미 있는 2계 PDE는 놀랍게도 세 가지 원형으로 갈라진다.

- **타원형·포물형·쌍곡형:** 이차곡선 $Ax^2+2Bxy+Cy^2$의 판별식 $B^2-AC$가 음수(타원), $0$(포물), 양수(쌍곡)이듯, 2계 PDE도 정확히 같은 기준으로 **라플라스(평형)**, **열(확산)**, **파동(전파)**의 세 성질로 분류된다.
- **특성곡선법:** 1계 PDE $au_x+bu_y=c$는 공간 위를 흐르는 곡선(특성곡선)을 따라가면 평범한 ODE $\frac{du}{ds}=c$로 바뀌어 버린다.
- **충격파(Shock Wave):** 파동 속도가 파동 자체의 높이에 의존하는 비선형 방정식($u_t+uu_x=0$)에서는 뒤쪽의 빠른 파동이 앞쪽의 느린 파동을 추월하면서 특성선이 교차하고, 매끄러운 해가 깨지며 **불연속 충격파**가 탄생한다.`,
    concept: M`
**PDE의 기본 분류와 Hadamard 잘 정립된 문제.** 미지함수 $u(x_1,\dots,x_n)$와 그 편도함수의 관계식을 **편미분방정식**(PDE)이라 한다.
- **선형(linear):** $u$와 모든 편도함수에 대해 1차 ($a(x,y)u_x+b(x,y)u_y+c(x,y)u=f(x,y)$).
- **준선형(quasilinear):** 최고계 편도함수에 대해서만 선형 ($a(x,y,u)u_x+b(x,y,u)u_y=c(x,y,u)$).
- **Hadamard의 잘 정립된 문제(well-posed problem):** 다음 세 조건을 모두 만족해야 물리적으로 유의미하다.
  1. **존재성**(existence): 해가 적어도 하나 존재한다.
  2. **유일성**(uniqueness): 해가 오직 하나다.
  3. **안정성**(stability): 초기·경계자료의 작은 변화가 해의 작은 변화만 유발한다(연속의존성).

**2계 선형 PDE의 분류와 표준형.** 2변수 2계 선형 PDE
$$A u_{xx}+2B u_{xy}+C u_{yy}+D u_x+E u_y+F u=G\qquad(A,B,C\text{는 }(x,y)\text{의 함수})$$
의 판별식 $\Delta=B^2-AC$의 부호에 따라 각 점 $(x,y)$에서 다음과 같이 분류한다(비특이 좌표변환 $(\xi,\eta)$ 아래 $\tilde B^2-\tilde A\tilde C=J^2(B^2-AC)$이므로 유형은 **좌표 불변**이다):

| 유형 | 판별식 | 특성 방정식 $A(dy)^2-2B\,dx\,dy+C(dx)^2=0$ | 표준형(Canonical Form) | 대표 방정식 |
| :--- | :--- | :--- | :--- | :--- |
| **쌍곡형**(hyperbolic) | $B^2-AC>0$ | 서로 다른 실수 특성곡선족 2개 ($\xi,\eta$) | $u_{\xi\eta}=\Phi$ 또는 $u_{\alpha\alpha}-u_{\beta\beta}=\Psi$ | 파동방정식 $u_{tt}-c^2u_{xx}=0$ |
| **포물형**(parabolic) | $B^2-AC=0$ | 실수 특성곡선족 1개 ($\xi$) | $u_{\eta\eta}=\Phi$ | 열방정식 $u_t-ku_{xx}=0$ |
| **타원형**(elliptic) | $B^2-AC<0$ | 실수 특성곡선 없음 (켤레복소 $\xi=\alpha\pm i\beta$) | $u_{\alpha\alpha}+u_{\beta\beta}=\Phi$ | 라플라스 방정식 $u_{xx}+u_{yy}=0$ |

**1계 준선형 PDE의 특성곡선법(Method of Characteristics).**
$$a(x,y,u)u_x+b(x,y,u)u_y=c(x,y,u)$$
는 해곡면 $z=u(x,y)$의 법선벡터 $(u_x,u_y,-1)$이 벡터장 $(a,b,c)$와 직교함, 즉 $(a,b,c)$가 해곡면에 접함을 뜻한다. 따라서 **특성 상미분방정식계**
$$\frac{dx}{ds}=a(x,y,u),\qquad \frac{dy}{ds}=b(x,y,u),\qquad \frac{du}{ds}=c(x,y,u)$$
를 초기곡선 $\Gamma:(x_0(\tau),y_0(\tau),u_0(\tau))$에서 출발시켜 푼다. 초기곡선 위에서 **횡단성 조건**(transversality condition)
$$J(\tau)=a(x_0,y_0,u_0)y_0'(\tau)-b(x_0,y_0,u_0)x_0'(\tau)\ne 0$$
이 성립하면 음함수 정리에 의해 $\Gamma$ 근방에서 유일한 국소 $C^1$ 해가 존재한다.

**수송방정식과 비선형 보존법칙(Burgers 방정식·충격파).**
- **선형 수송방정식:** $u_t+cu_x=0,\ u(x,0)=g(x)$의 특성선은 $x-ct=\text{상수}$이므로 해는 $u(x,t)=g(x-ct)$ (파형이 변하지 않고 속도 $c$로 이동).
- **스칼라 보존법칙:** $u_t+\bigl(f(u)\bigr)_x=0$, 특히 **비점성 Burgers 방정식** $u_t+uu_x=0$ ($f(u)=\frac12 u^2$). 특성선 $x=x_0+g(x_0)t$ 위에서 $u$가 상수 $g(x_0)$로 유지된다. $g'(x_0)<0$인 곳이 있으면 유한 시간 $t_b=-\frac{1}{\inf g'(x)}$에 특성선들이 교차하며 $u_x\to -\infty$로 파열(**충격파 형성**)한다.
- **약해(Weak Solution)와 Rankine-Hugoniot 조건:** 불연속 곡선 $x=s(t)$를 경계로 좌우 극한값이 $u_L,u_R$인 구분 매끄러운 함수가 모든 시험함수 $\varphi\in C_c^\infty$에 대해 $\iint (u\varphi_t+f(u)\varphi_x)\,dx\,dt=0$을 만족하려면 충격파 속도 $s'(t)$가
$$s'(t)=\frac{f(u_R)-f(u_L)}{u_R-u_L}=\frac{[f(u)]}{[u]}$$
를 만족해야 한다(Burgers 방정식에서는 $s'(t)=\frac{u_L+u_R}{2}$). 물리적으로 유일한 충격파는 특성선이 충격파로 들어가는 **Lax 엔트로피 조건** $f'(u_L)>s'(t)>f'(u_R)$을 만족한다.
`,
    proofs: [
      {
        title: 'Hadamard 반례: 라플라스 방정식 코시 문제의 비안정성',
        statement: M`라플라스 방정식 $u_{xx}+u_{yy}=0$ ($y>0$)에 초기조건 $u(x,0)=0,\ u_y(x,0)=\frac{1}{n}\sin(nx)$를 부여하면, $n\to\infty$일 때 초기자료는 균등하게 $0$으로 수렴하지만 임의의 $y>0$에서 해 $u_n(x,y)$는 발산한다.`,
        proof: M`
$u_n(x,y)=\dfrac{1}{n^2}\sin(nx)\sinh(ny)$라 두자. 직접 미분하면
$$(u_n)_{xx}+(u_n)_{yy}=-\sin(nx)\sinh(ny)+\sin(nx)\sinh(ny)=0,$$
$$u_n(x,0)=0,\qquad (u_n)_y(x,0)=\frac{1}{n}\sin(nx).$$
$u\equiv 0$은 초기자료 $u(x,0)=0,\ u_y(x,0)=0$의 해다.
$n\to\infty$일 때 초기자료의 차이는
$$\sup_{x\in\mathbb R}|(u_n)_y(x,0)-0|=\frac{1}{n}\to 0$$
으로 얼마든지 작아진다. 그러나 임의의 고정된 $y>0$에 대해 $x=\frac{\pi}{2n}$에서
$$|u_n(\tfrac{\pi}{2n},y)|=\frac{\sinh(ny)}{n^2}\sim\frac{e^{ny}}{2n^2}\to+\infty\qquad(n\to\infty).$$
초기조건의 미세한 섭동이 해를 지수적으로 폭발시키므로 연속의존성이 깨지며, 타원형 PDE의 초기값(코시) 문제는 **잘 정립되지 않은(ill-posed)** 문제다.`,
      },
      {
        title: M`좌표변환 아래 2계 PDE 판별식 $B^2-AC$의 불변성`,
        statement: M`$C^2$ 가역 좌표변환 $\xi=\xi(x,y),\ \eta=\eta(x,y)$ (야코비안 $J=\xi_x\eta_y-\xi_y\eta_x\ne 0$)에 의해 $Au_{xx}+2Bu_{xy}+Cu_{yy}+\cdots$가 $\tilde A u_{\xi\xi}+2\tilde B u_{\xi\eta}+\tilde C u_{\eta\eta}+\cdots$로 변환될 때, $\tilde B^2-\tilde A\tilde C=J^2(B^2-AC)$이다.`,
        proof: M`
연쇄법칙으로 $u_x=u_\xi\xi_x+u_\eta\eta_x$, $u_y=u_\xi\xi_y+u_\eta\eta_y$이고, 한 번 더 미분하여 2계 도함수 계수만 모으면
$$\tilde A=A\xi_x^2+2B\xi_x\xi_y+C\xi_y^2,$$
$$\tilde B=A\xi_x\eta_x+B(\xi_x\eta_y+\xi_y\eta_x)+C\xi_y\eta_y,$$
$$\tilde C=A\eta_x^2+2B\eta_x\eta_y+C\eta_y^2.$$
행렬로 쓰면 주부분(principal symbol) 행렬 $M=\begin{pmatrix}A&B\\B&C\end{pmatrix}$과 야코비안 행렬 $P=\begin{pmatrix}\xi_x&\xi_y\\\eta_x&\eta_y\end{pmatrix}$에 대해
$$\tilde M=\begin{pmatrix}\tilde A & \tilde B\\ \tilde B & \tilde C\end{pmatrix}=P M P^T.$$
양변에 행렬식을 취하면 $\det\tilde M=(\det P)^2\det M$, 즉
$$\tilde A\tilde C-\tilde B^2=J^2(AC-B^2)\implies \tilde B^2-\tilde A\tilde C=J^2(B^2-AC).$$
$J\ne 0$이므로 $J^2>0$이고, 따라서 판별식의 부호(타원/포물/쌍곡)는 모든 비특이 좌표변환에서 불변이다.`,
      },
      {
        title: '1계 준선형 PDE 특성곡선법과 횡단성 조건',
        statement: M`초기곡선 $\Gamma:(x_0(\tau),y_0(\tau),u_0(\tau))$ 위에서 $J(\tau)=a(x_0,y_0,u_0)y_0'(\tau)-b(x_0,y_0,u_0)x_0'(\tau)\ne 0$이면, 특성 ODE계 $\dot x=a,\ \dot y=b,\ \dot u=c$의 해 $(x(s,\tau),y(s,\tau),u(s,\tau))$는 $\Gamma$ 근방에서 $au_x+bu_y=c$의 유일한 $C^1$ 해 $u(x,y)$를 정의한다.`,
        proof: M`
Picard-Lindelöf 정리에 의해 각 $\tau$에서 초기값 $(x_0(\tau),y_0(\tau),u_0(\tau))$를 갖는 특성곡선 $(x(s,\tau),y(s,\tau),u(s,\tau))$가 작은 $|s|$에서 유일하게 존재하며 $C^1$이다.
사상 $(s,\tau)\mapsto(x(s,\tau),y(s,\tau))$의 $s=0$에서의 야코비안 행렬식은
$$\left.\frac{\partial(x,y)}{\partial(s,\tau)}\right|_{s=0}=\det\begin{pmatrix}x_s(0,\tau) & x_\tau(0,\tau)\\ y_s(0,\tau) & y_\tau(0,\tau)\end{pmatrix}=\det\begin{pmatrix}a & x_0'(\tau)\\ b & y_0'(\tau)\end{pmatrix}=a y_0'(\tau)-b x_0'(\tau)=J(\tau)\ne 0.$$
역함수 정리에 의해 $\Gamma$ 근방에서 역함수 $s=s(x,y),\ \tau=\tau(x,y)$가 $C^1$으로 존재한다. 이제 $U(x,y)=u(s(x,y),\tau(x,y))$라 정의하면 $s=0$에서 $U(x_0(\tau),y_0(\tau))=u_0(\tau)$이고, 연쇄법칙에 의해
$$a U_x+b U_y=x_s U_x+y_s U_y=\frac{\partial}{\partial s}U(x(s,\tau),y(s,\tau))=\frac{\partial u}{\partial s}=c(x,y,U).$$
유일성: $v$가 같은 초기조건을 만족하는 또 다른 $C^1$ 해이면 $s\mapsto(x(s,\tau),y(s,\tau),v(x(s,\tau),y(s,\tau)))$가 같은 특성 ODE계와 초기값을 만족하므로 ODE 유일성에 의해 $v=U$이다.`,
      },
      {
        title: 'Rankine-Hugoniot 충격파 속도 공식 유도',
        statement: M`보존법칙 $u_t+(f(u))_x=0$의 약해 $u$가 매끄러운 곡선 $x=s(t)$를 경계로 좌측 $D_L$, 우측 $D_R$에서 각각 $C^1$이고 곡선에서 좌우 극한 $u_L(t),u_R(t)$를 가지면, 충격파 속도는 $s'(t)=\dfrac{f(u_R)-f(u_L)}{u_R-u_L}$이다.`,
        proof: M`
곡선 $x=s(t)$의 한 점을 포함하는 작은 영역 $D=D_L\cup D_R$ 안에 지지집합을 갖는 임의의 시험함수 $\varphi\in C_c^\infty(D)$를 잡자. 약해 정의에 의해
$$0=\iint_D\bigl(u\varphi_t+f(u)\varphi_x\bigr)\,dx\,dt=\iint_{D_L}\bigl(u\varphi_t+f(u)\varphi_x\bigr)\,dx\,dt+\iint_{D_R}\bigl(u\varphi_t+f(u)\varphi_x\bigr)\,dx\,dt.$$
$D_L$에서 $u$는 $C^1$이고 $u_t+f(u)_x=0$을 고전적으로 만족하므로 $(u\varphi)_t+(f(u)\varphi)_x=u\varphi_t+f(u)\varphi_x$.
발산정리(Green 정리)를 $D_L$에 적용하면 $\varphi|_{\partial D}=0$이므로 $x=s(t)$ 위의 선적분만 남는다. $D_L$의 바깥 단위법선은 $\mathbf n_L=\frac{(1,-s'(t))}{\sqrt{1+(s')^2}}$ ($x$방향 $+1$, $t$방향 $-s'$)이고 $d\ell=\sqrt{1+(s')^2}\,dt$이므로
$$\iint_{D_L}\bigl(u\varphi_t+f(u)\varphi_x\bigr)\,dx\,dt=\int\bigl(f(u_L)-s'(t)u_L\bigr)\varphi(s(t),t)\,dt.$$
$D_R$의 바깥 법선은 $\mathbf n_R=-\mathbf n_L$이므로 부호가 반대가 된다. 두 식을 더하면
$$0=\int\Bigl[\bigl(f(u_L)-f(u_R)\bigr)-s'(t)(u_L-u_R)\Bigr]\varphi(s(t),t)\,dt.$$
임의의 $\varphi\in C_c^\infty(D)$에 대해 성립하므로 괄호 안이 항등적으로 $0$이어야 하며, 따라서 $s'(t)=\dfrac{f(u_R)-f(u_L)}{u_R-u_L}$이다.`,
      },
    ],
    examples: [
      {
        title: '가변계수 1계 선형 PDE의 특성곡선법',
        problem: M`$u_t+xu_x=u$ ($t>0,\ x\in\mathbb R$), 초기조건 $u(x,0)=g(x)$를 특성곡선법으로 풀어라.`,
        solution: M`
특성 ODE계는 ($s=t$로 매개화하고 초기곡선 $t=0,\ x=\tau,\ u=g(\tau)$):
$$\frac{dt}{ds}=1,\qquad \frac{dx}{ds}=x,\qquad \frac{du}{ds}=u.$$
초기값 $(0,\tau,g(\tau))$에서 적분하면
$$t=s,\qquad x=\tau e^s=\tau e^t,\qquad u=g(\tau)e^s=g(\tau)e^t.$$
$\tau$를 $(x,t)$로 풀면 $\tau=xe^{-t}$이므로 해는
$$u(x,t)=e^t g(xe^{-t}).$$
검산: $u_t=e^t g(xe^{-t})-xe^{-t}e^t g'(xe^{-t})$, $xu_x=xe^t\cdot e^{-t}g'(xe^{-t})=xg'(xe^{-t})$, 따라서 $u_t+xu_x=u$이고 $u(x,0)=g(x)$.`,
      },
      {
        title: '쌍곡형 2계 PDE의 표준형 변환과 일반해',
        problem: M`$u_{xx}+2u_{xy}-3u_{yy}=0$의 유형을 판정하고, 표준형으로 변환하여 일반해를 구하여라.`,
        solution: M`
$A=1,\ B=1,\ C=-3$이므로 $B^2-AC=1-(-3)=4>0$ (**쌍곡형**).
특성방정식 $(dy)^2-2\,dx\,dy-3(dx)^2=0$을 인수분해하면 $(dy-3\,dx)(dy+dx)=0$이므로 두 특성곡선족은
$$\xi=y-3x,\qquad \eta=y+x.$$
(야코비안 $J=\xi_x\eta_y-\xi_y\eta_x=(-3)(1)-(1)(1)=-4\ne 0$.)
연쇄법칙으로 미분 연산자를 변환하면:
$$\partial_x=-3\partial_\xi+\partial_\eta,\qquad \partial_y=\partial_\xi+\partial_\eta.$$
원래 방정식은 $(\partial_x+3\partial_y)(\partial_x-\partial_y)u=0$인데,
$\partial_x+3\partial_y=4\partial_\eta$, $\partial_x-\partial_y=-4\partial_\xi$이므로 방정식은 간단히
$$-16u_{\xi\eta}=0\implies u_{\xi\eta}=0.$$
$\xi$와 $\eta$에 대해 차례로 적분하면 $u(\xi,\eta)=F(\xi)+G(\eta)$, 즉 일반해는
$$u(x,y)=F(y-3x)+G(y+x)$$
($F,G$는 임의의 $C^2$ 함수).`,
      },
      {
        title: '비점성 Burgers 방정식의 파열시간과 희박파',
        problem: M`비점성 Burgers 방정식 $u_t+uu_x=0$에서 (1) $u(x,0)=\frac{1}{1+x^2}$일 때 최초 충격파 발생 시각 $t_b$를 구하고, (2) 리만 초기값 $u(x,0)=0$ ($x<0$), $1$ ($x>0$)에 대한 연속 희박파(rarefaction wave) 해를 구하여라.`,
        solution: M`
(1) 특성선 $x=\tau+g(\tau)t$ 위에서 $u=g(\tau)$가 상수다. 파열 시각은 $t_b=-\dfrac{1}{\min_{\tau} g'(\tau)}$이다.
$g(\tau)=(1+\tau^2)^{-1}$을 미분하면 $g'(\tau)=-\dfrac{2\tau}{(1+\tau^2)^2}$,
$$g''(\tau)=\frac{6\tau^2-2}{(1+\tau^2)^3}=0\implies \tau=\pm\frac{1}{\sqrt 3}.$$
$\tau=\frac{1}{\sqrt 3}$에서 $g'(\tau)$는 최솟값 $-\dfrac{2/\sqrt 3}{(4/3)^2}=-\dfrac{3\sqrt 3}{8}$을 가진다. 따라서
$$t_b=\frac{8}{3\sqrt 3}.$$

(2) $x<0$에서 출발한 특성선은 $x=\tau$ (수직선, $u=0$), $x>0$에서 출발한 특성선은 $x=\tau+t$ (기울기 $1$, $u=1$)이므로 부채꼴 영역 $0<x<t$가 비어 있다. 원점에서 부채꼴로 퍼지는 특성선 $x=ct$ ($0<c<1$) 위에 $u=c=\frac{x}{t}$를 채우면
$$u(x,t)=\begin{cases}0 & (x\le 0),\\ \dfrac{x}{t} & (0<x<t),\\ 1 & (x\ge t).\end{cases}$$
$0<x<t$에서 $u_t+uu_x=-\frac{x}{t^2}+\frac{x}{t}\cdot\frac{1}{t}=0$이고 전체에서 연속인 약해다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`감쇠가 있는 1계 수송방정식`,
        problem: M`$u_t+3u_x+2u=0$, $u(x,0)=\cos x$를 특성곡선법으로 풀어라.`,
        answer: M`$u(x,t)=e^{-2t}\cos(x-3t)$`,
        solution: M`
특성선 $x(t)=\tau+3t$ 위에서 $v(t)=u(\tau+3t,t)$는 $v'+2v=0,\ v(0)=\cos\tau$를 만족한다.
따라서 $v(t)=e^{-2t}\cos\tau$. $\tau=x-3t$를 대입하면 $u(x,t)=e^{-2t}\cos(x-3t)$.`,
      },
      {
        difficulty: 1,
        title: M`2계 PDE의 영역별 유형 분류 (Tricomi 방정식 포함)`,
        problem: M`다음 세 방정식이 타원형, 포물형, 쌍곡형인 $(x,y)$ 영역을 각각 구하여라.
(1) $u_{xx}+x u_{yy}=0$ (Tricomi 방정식), (2) $u_{xx}+2u_{xy}+u_{yy}+u_x=0$, (3) $y u_{xx}+2xy u_{xy}+x^2 u_{yy}=0$.`,
        answer: M`(1) $x>0$ 타원, $x=0$ 포물, $x<0$ 쌍곡; (2) 전 평면 포물; (3) $x\ne 0$일 때 $0<y<1$ 타원, $y<0$ 또는 $y>1$ 쌍곡, $x=0$·$y=0$·$y=1$ 포물($(0,0)$ 퇴화)`,
        solution: M`
판별식 $\Delta=B^2-AC$를 계산한다:
(1) $A=1,\ B=0,\ C=x\implies \Delta=-x$. 따라서 $x>0$ 타원형, $x=0$ 포물형, $x<0$ 쌍곡형.
(2) $A=1,\ B=1,\ C=1\implies \Delta=1-1=0$. 전 평면에서 **포물형**.
(3) $A=y,\ 2B=2xy\ (B=xy),\ C=x^2\implies \Delta=B^2-AC=x^2y^2-x^2y=x^2y(y-1)$.
- $x=0$ 또는 $y=0$ 또는 $y=1$: $\Delta=0$ (**포물형**, 단 $(0,0)$에서는 주부분이 모두 $0$으로 퇴화).
- $x\ne 0$이고 $y>1$ 또는 $y<0$: $\Delta>0$ (**쌍곡형**).
- $x\ne 0$이고 $0<y<1$: $\Delta<0$ (**타원형**).`,
      },
      {
        difficulty: 1,
        title: M`Euler 동차함수 방정식의 일반해`,
        problem: M`1계 PDE $x u_x+y u_y=n u$ ($x>0$)의 일반해를 특성곡선법으로 구하여라.`,
        answer: M`$u(x,y)=x^n F(y/x)$ ($F$는 임의의 $C^1$ 함수)`,
        solution: M`
특성방정식 $\dfrac{dx}{x}=\dfrac{dy}{y}=\dfrac{du}{nu}$에서:
- 첫째 비: $\ln|y|-\ln|x|=C_1 \implies \dfrac{y}{x}=c_1$.
- 둘째 비: $\ln|u|-n\ln|x|=C_2 \implies \dfrac{u}{x^n}=c_2$.
따라서 일반해는 $\dfrac{u}{x^n}=F\!\left(\dfrac{y}{x}\right)$, 즉 $u(x,y)=x^n F(y/x)$이다(차수 $n$의 동차함수).`,
      },
      {
        difficulty: 2,
        title: M`포물형 2계 PDE의 표준형과 일반해`,
        problem: M`$u_{xx}-2u_{xy}+u_{yy}+u_x-u_y=0$을 표준형으로 변환하고 일반해를 구하여라.`,
        answer: M`$u(x,y)=F(x+y)+e^{-x}G(x+y)$`,
        solution: M`
$A=1,\ B=-1,\ C=1$이므로 $B^2-AC=0$ (**포물형**).
특성방정식 $(dy)^2+2\,dx\,dy+(dx)^2=(dy+dx)^2=0$에서 특성좌표 $\xi=x+y$를 얻고, 독립인 둘째 좌표로 $\eta=x$를 잡는다($J=\xi_x\eta_y-\xi_y\eta_x=-1\ne 0$).
$\partial_x=\partial_\xi+\partial_\eta$, $\partial_y=\partial_\xi$이므로
$$\partial_x-\partial_y=\partial_\eta.$$
원래 방정식은 $(\partial_x-\partial_y)^2 u+(\partial_x-\partial_y)u=0$이므로 표준형은
$$u_{\eta\eta}+u_\eta=0.$$
적분하면 $u_\eta=C_1(\xi)e^{-\eta}$, 한 번 더 적분하면 $u(\xi,\eta)=F(\xi)+e^{-\eta}G(\xi)$.
원래 변수로 돌리면 $u(x,y)=F(x+y)+e^{-x}G(x+y)$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`비동차 수송방정식의 특성 적분 해법`,
        problem: M`비동차 수송방정식 $u_t+cu_x=f(x,t)$, $u(x,0)=g(x)$의 해가
$$u(x,t)=g(x-ct)+\int_0^t f\bigl(x-c(t-s),\,s\bigr)\,ds$$
임을 특성곡선법으로 유도하고, $c=2,\ f(x,t)=xt,\ g(x)=0$일 때의 해를 구하여라.`,
        solution: M`
특성선 $x(s)=\tau+cs$를 따라 $w(s)=u(\tau+cs,s)$라 두면
$$w'(s)=u_t+cu_x=f(\tau+cs,s),\qquad w(0)=g(\tau).$$
$0$부터 $t$까지 적분하면 $u(\tau+ct,t)=g(\tau)+\int_0^t f(\tau+cs,s)\,ds$.
$\tau=x-ct$를 대입하면 $\tau+cs=x-c(t-s)$이므로
$$u(x,t)=g(x-ct)+\int_0^t f\bigl(x-c(t-s),\,s\bigr)\,ds.$$
$c=2,\ f(x,t)=xt,\ g=0$이면
$$u(x,t)=\int_0^t \bigl(x-2(t-s)\bigr)s\,ds=\int_0^t \bigl((x-2t)s+2s^2\bigr)\,ds=(x-2t)\frac{t^2}{2}+\frac{2t^3}{3}=\frac{xt^2}{2}-\frac{t^3}{3}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`비횡단 초기곡선에서의 해 비존재·비유일성`,
        problem: M`1계 PDE $u_x+u_y=1$에 초기곡선 $y=x$를 부여할 때 횡단성 조건이 깨짐을 보이고, (1) $u(x,x)=0$이면 해가 존재하지 않으며, (2) $u(x,x)=x$이면 해가 무수히 많음을 증명하여라.`,
        solution: M`
초기곡선 $\Gamma:(x_0(\tau),y_0(\tau))=(\tau,\tau)$에서 $a=1,\ b=1,\ x_0'=1,\ y_0'=1$이므로 횡단성 야코비안은
$$J(\tau)=a y_0'-b x_0'=1\cdot 1-1\cdot 1=0.$$
즉 $\Gamma$ 자체가 특성곡선($y-x=0$)이다.
특성곡선 $x=\tau+s,\ y=\tau+s$를 따라 방정식은 $\frac{d}{ds}u(s,s)=u_x+u_y=1$을 요구한다.
(1) $u(x,x)=0$이면 $\Gamma$를 따른 방향도함수가 $0$이어야 하므로 $0=1$로 모순 ⟹ 해가 존재하지 않는다.
(2) $u(x,x)=x$이면 $\frac{d}{dx}u(x,x)=1$이 되어 호환 조건을 만족한다. 이때 임의의 $C^1$ 함수 $F$ ($F(0)=0$)에 대해
$$u(x,y)=x+F(y-x)$$
는 $u_x+u_y=(1-F'(y-x))+F'(y-x)=1$과 $u(x,x)=x+F(0)=x$를 모두 만족하므로 해가 무수히 많다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Burgers 방정식의 전역 매끄러운 해 조건과 최초 파열시간`,
        problem: M`비점성 Burgers 방정식 $u_t+uu_x=0$, $u(x,0)=g(x)$ ($g\in C^1(\mathbb R)$ 유계)에서 음함수 관계 $u=g(x-ut)$로부터 $u_x=\dfrac{g'(\tau)}{1+tg'(\tau)}$ ($\tau=x-ut$)를 유도하고, (1) $g'(x)\ge 0$이면 모든 $t\ge 0$에서 전역 $C^1$ 해가 존재하며, (2) $\inf g'<0$이면 최초 파열시각이 $t_b=-\frac{1}{\inf g'}$임을 증명하여라.`,
        solution: M`
특성선 $x=\tau+g(\tau)t$ 위에서 $u=g(\tau)$이므로 음함수 관계 $u(x,t)=g(x-u(x,t)t)$가 성립한다.
양변을 $x$로 편미분하면
$$u_x=g'(\tau)(1-t u_x)\implies u_x\bigl(1+t g'(\tau)\bigr)=g'(\tau)\implies u_x=\frac{g'(\tau)}{1+tg'(\tau)}.$$
(1) 모든 $\tau\in\mathbb R$에서 $g'(\tau)\ge 0$이면 모든 $t\ge 0$에서 $\Phi_t(\tau)=\tau+g(\tau)t$의 도함수 $\Phi_t'(\tau)=1+tg'(\tau)\ge 1>0$이다. 또한 $\lim_{\tau\to\pm\infty}\Phi_t(\tau)=\pm\infty$ ($g$ 유계)이므로 $\Phi_t:\mathbb R\to\mathbb R$는 전단사 $C^1$ 미분동형사상이다. 따라서 모든 $t\ge 0$에서 유일한 전역 $C^1$ 해가 존재한다.
(2) $m=\inf_{\tau\in\mathbb R} g'(\tau)<0$이면 $0\le t<-1/m$에서는 $1+tg'(\tau)\ge 1+tm>0$이므로 특성선이 교차하지 않는다. 반면 $t\to t_b=(-1/m)^-$일 때 $g'(\tau)\approx m$인 특성선 위에서 $1+tg'(\tau)\to 0^+$이 되어 $u_x\to -\infty$로 파열한다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`교통류(LWR) 모형과 충격파 속도`,
        problem: M`고속도로 차량 밀도 $\rho(x,t)\in[0,1]$는 교통류 방정식 $\rho_t+\bigl(\rho(1-\rho)\bigr)_x=0$을 만족한다. 초기에 $x<0$에서 밀도 $\rho_L=\frac14$ (원활), $x>0$에서 밀도 $\rho_R=\frac34$ (정체)일 때, (1) Rankine-Hugoniot 충격파 속도 $s'(t)$를 구하고, (2) Lax 엔트로피 조건을 확인하며 충격파의 물리적 이동 방향을 해석하여라.`,
        solution: M`
유량 함수는 $f(\rho)=\rho(1-\rho)$이고 특성 속도는 $f'(\rho)=1-2\rho$다.
(1) Rankine-Hugoniot 공식에 의해
$$s'(t)=\frac{f(\rho_R)-f(\rho_L)}{\rho_R-\rho_L}=\frac{\frac34\cdot\frac14-\frac14\cdot\frac34}{\frac34-\frac14}=0.$$
(만약 $\rho_R=\frac78$이었다면 $s'=\frac{7/64-12/64}{5/8}=-\frac18<0$으로 정체 끝단이 뒤로 후퇴한다.)
(2) 특성 속도는 좌측 $f'(\rho_L)=1-2(\frac14)=+\frac12$, 우측 $f'(\rho_R)=1-2(\frac34)=-\frac12$이다.
따라서 $f'(\rho_L)=\frac12 > s'=0 > -\frac12=f'(\rho_R)$로 **Lax 엔트로피 조건**을 만족한다. 즉 좌우 특성선 모두 정지한 충격파 $x=0$으로 들어가며, 정체 구간과 원활 구간의 경계가 $x=0$에 머무른 채 유지된다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`상수계수 타원형 PDE의 라플라스 표준형 환원`,
        problem: M`실수 상수 $A>0,\ B,\ C$가 $B^2-AC<0$을 만족할 때, 아핀 좌표변환 $\alpha=a_{11}x+a_{12}y,\ \beta=a_{21}x+a_{22}y$를 명시적으로 구성하여 $Au_{xx}+2Bu_{xy}+Cu_{yy}=0$을 라플라스 방정식 $u_{\alpha\alpha}+u_{\beta\beta}=0$으로 변환할 수 있음을 증명하여라.`,
        hint: M`이차형식 $A\xi^2+2B\xi\eta+C\eta^2$을 완전제곱식으로 묶어 보자.`,
        solution: M`
$D=AC-B^2>0$이라 두자. 연쇄법칙의 행렬 관계 $\tilde M=PMP^T$에서 $PMP^T=cI$가 되도록 변환을 잡으면 된다.
$M=\begin{pmatrix}A&B\\B&C\end{pmatrix}$는 $A>0,\ \det M=D>0$이므로 양의 정부호 대칭행렬이다.
직접 좌표변환
$$\alpha=\frac{\sqrt{D}}{A}x,\qquad \beta=y-\frac{B}{A}x$$
를 택하자. 야코비안 행렬은 $P=\begin{pmatrix}\sqrt{D}/A & 0\\ -B/A & 1\end{pmatrix}$ ($\det P=\frac{\sqrt D}{A}\ne 0$).
$PMP^T$를 직접 계산하면:
- $\tilde A=A\left(\frac{\sqrt D}{A}\right)^2=\frac{D}{A}$,
- $\tilde B=A\left(\frac{\sqrt D}{A}\right)\left(-\frac{B}{A}\right)+B\left(\frac{\sqrt D}{A}\right)(1)=0$,
- $\tilde C=A\left(-\frac{B}{A}\right)^2+2B\left(-\frac{B}{A}\right)(1)+C=\frac{B^2-2B^2+AC}{A}=\frac{D}{A}$.
따라서 원래 방정식은 $\dfrac{D}{A}(u_{\alpha\alpha}+u_{\beta\beta})=0$, 즉 $u_{\alpha\alpha}+u_{\beta\beta}=0$으로 변환된다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Burgers 방정식의 리만 문제와 비유일성·엔트로피 조건`,
        problem: M`비점성 Burgers 방정식 $u_t+\left(\frac12 u^2\right)_x=0$에 초기값 $u(x,0)=0$ ($x<0$), $1$ ($x>0$)을 주었을 때, (1) Rankine-Hugoniot 조건을 만족하는 불연속 약해(팽창 충격파)를 하나 찾고, (2) 왜 이 약해는 Lax 엔트로피 조건에 위배되어 물리적으로 버려지고 희박파가 선택되는지 설명하여라.`,
        solution: M`
(1) 불연속선 $x=st$를 두고 좌측 $u_L=0$, 우측 $u_R=1$로 연결하면 Rankine-Hugoniot 속도는
$$s=\frac{\frac12(1)^2-\frac12(0)^2}{1-0}=\frac12.$$
따라서
$$u_{\text{shock}}(x,t)=\begin{cases}0 & (x<\frac12 t),\\ 1 & (x>\frac12 t)\end{cases}$$
는 보존법칙의 약해다! 즉 약해는 유일하지 않다(희박파 $u_{\text{rare}}$와 $u_{\text{shock}}$ 둘 다 약해).
(2) 특성 속도 $f'(u)=u$를 비교하면 $f'(u_L)=0 < s=\frac12 < 1=f'(u_R)$이다. 이는 Lax 엔트로피 조건 $f'(u_L)>s>f'(u_R)$과 정반대이며, 특성선들이 충격파 $x=\frac12 t$에서 **바깥쪽으로 뿜어져 나오는** 형태다. 즉 초기자료의 정보와 무관하게 충격파가 정보를 새로 만들어내며, 작은 점성 $\nu u_{xx}$을 넣었다가 $\nu\to 0^+$로 보내는 물리적 극한은 $u_{\text{shock}}$이 아니라 연속 희박파로 수렴한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`스칼라 보존법칙의 질량 및 $L^p$ 노름 보존`,
        problem: M`$u\in C^1(\mathbb R\times[0,T])$가 $u_t+(f(u))_x=0$ ($f\in C^1$)의 해이고 각 $t$에서 $x$에 대해 컴팩트 지지를 갖는다고 하자. 임의의 $C^1$ 함수 $\eta:\mathbb R\to\mathbb R$ ($\eta(0)=0$)에 대해 $\displaystyle\int_{-\infty}^\infty \eta(u(x,t))\,dx$가 $t$에 무관한 상수임을 증명하여라.`,
        hint: M`방정식에 $\eta'(u)$를 곱하고 $Q'(u)=\eta'(u)f'(u)$인 엔트로피 유량 $Q(u)$를 정의하자.`,
        solution: M`
방정식 $u_t+f'(u)u_x=0$의 양변에 $\eta'(u)$를 곱하면
$$\eta'(u)u_t+\eta'(u)f'(u)u_x=0.$$
$Q(u)=\int_0^u \eta'(s)f'(s)\,ds$로 정의하면 $Q'(u)=\eta'(u)f'(u)$이고 $Q(0)=0$이므로, 연쇄법칙에 의해
$$\frac{\partial}{\partial t}\bigl[\eta(u)\bigr]+\frac{\partial}{\partial x}\bigl[Q(u)\bigr]=0.$$
양변을 $x\in(-\infty,\infty)$에서 적분한다. $u(\cdot,t)$가 컴팩트 지지를 갖고 $Q(0)=0$이므로 $|x|\to\infty$에서 $Q(u(x,t))=0$이다. 따라서
$$\frac{d}{dt}\int_{-\infty}^\infty \eta(u(x,t))\,dx=-\int_{-\infty}^\infty \frac{\partial}{\partial x}Q(u)\,dx=-\Bigl[Q(u(x,t))\Bigr]_{-\infty}^\infty=0.$$
즉 $\int_{-\infty}^\infty \eta(u(x,t))\,dx$는 시간에 대해 보존된다(특히 $\eta(u)=u$이면 총질량 보존, $\eta(u)=|u|^p$이면 매끄러운 해에서 $L^p$ 노름 보존; 단 충격파 발생 이후에는 엔트로피가 소산된다).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Cole-Hopf 변환: 점성 Burgers 방정식의 선형화`,
        problem: M`양수 함수 $\phi(x,t)>0$가 열방정식 $\phi_t=\nu\phi_{xx}$ ($\nu>0$)의 매끄러운 해일 때, Cole-Hopf 변환 $u(x,t)=-2\nu\dfrac{\phi_x(x,t)}{\phi(x,t)}$로 정의된 $u$가 비선형 점성 Burgers 방정식 $u_t+uu_x=\nu u_{xx}$의 해임을 증명하여라.`,
        hint: M`$u=-2\nu(\ln\phi)_x$로 쓰고 $w=\ln\phi$가 만족하는 방정식을 먼저 구한 뒤 $x$로 미분하자.`,
        solution: M`
$w(x,t)=\ln\phi(x,t)$라 두면 $\phi=e^w$이므로 $\phi_t=w_t e^w$, $\phi_x=w_x e^w$, $\phi_{xx}=(w_{xx}+w_x^2)e^w$이다.
이를 열방정식 $\phi_t=\nu\phi_{xx}$에 대입하고 $e^w>0$으로 나누면
$$w_t=\nu(w_{xx}+w_x^2).$$
이제 양변을 $x$로 편미분한다:
$$w_{xt}=\nu(w_{xxx}+2w_x w_{xx}).$$
정의에 의해 $u=-2\nu w_x$이므로 $w_x=-\dfrac{u}{2\nu}$이다. 이를 대입하면
$$-\frac{1}{2\nu}u_t=\nu\left(-\frac{1}{2\nu}u_{xx}+2\left(-\frac{u}{2\nu}\right)\left(-\frac{u_x}{2\nu}\right)\right)=-\frac{1}{2\nu}u_{xx}+\frac{1}{2\nu}uu_x.$$
양변에 $-2\nu$를 곱하면
$$u_t+uu_x=\nu u_{xx}$$
를 얻는다. 이로써 비선형 점성 Burgers 방정식의 초기값 문제를 열방정식의 닫힌 해로 정확히 풀 수 있다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 파동방정식, 열방정식과 푸리에 해법
  // ==================================================================
  {
    id: 'd-wave-heat',
    title: '파동방정식, 열방정식과 푸리에 해법',
    summary: '1차원 파동방정식의 d\'Alembert 공식·의존영역·에너지 보존, 1차원 열방정식의 열핵·최대원리·유일성, 유한구간 변수분리법과 무한영역 푸리에 변환 해법.',
    easy: M`파동방정식 $u_{tt}=c^2u_{xx}$과 열방정식 $u_t=ku_{xx}$은 겉보기엔 시간 미분이 2계냐 1계냐의 차이뿐이지만, 물리적 성격은 정반대다.

- **파동방정식(쌍곡형):** 정보는 정확히 유한 속도 $c$로 퍼진다. 시각 $t$에 위치 $x$의 흔들림은 오직 과거 구간 $[x-ct, x+ct]$(**의존영역**)에만 의존하고, 총 역학적 에너지는 영원히 보존되며, 초기의 뾰족한 모서리도 사라지지 않고 그대로 이동한다.
- **열방정식(포물형):** 열은 순식간에 전 공간으로 퍼진다(**무한 전파속도**). 대신 초기에 아무리 뾰족하고 불연속한 온도 분포를 주어도 $t>0$이 되는 즉시 무한 번 미분 가능한($C^\infty$) 매끄러운 곡선으로 펴지며, 에너지가 계속 줄어들어 평형으로 가라앉는다.
- **해법의 두 기둥:** 유한한 막대·현에서는 **변수분리법(푸리에 급수)**으로 고유진동 모드들을 더하고, 무한한 직선에서는 **푸리에 변환(열핵 합성곱)** 또는 **d'Alembert 공식**으로 푼다.`,
    concept: M`
**1차원 파동방정식과 d'Alembert 공식.** 무한 직선 위 파동방정식의 코시 문제
$$u_{tt}=c^2 u_{xx}\quad(x\in\mathbb R,\ t>0),\qquad u(x,0)=\phi(x),\quad u_t(x,0)=\psi(x)$$
은 연산자 인수분해 $(\partial_t-c\partial_x)(\partial_t+c\partial_x)u=0$에 의해 일반해 $u(x,t)=F(x+ct)+G(x-ct)$를 가지며, 초기조건을 대입하면 **d'Alembert 공식**을 얻는다:
$$u(x,t)=\frac{1}{2}\bigl[\phi(x+ct)+\phi(x-ct)\bigr]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds.$$
- **의존영역(Domain of Dependence):** 점 $(x,t)$의 해 값은 초기구간 $[x-ct,x+ct]$ 위의 자료에만 의존한다.
- **영향영역(Range of Influence):** 초기점 $x_0$의 섭동은 $|x-x_0|\le ct$ (속도 $c$ 이하) 영역에만 영향을 미친다(**유한 전파속도**).
- **에너지 보존:** $E(t)=\dfrac12\int(u_t^2+c^2 u_x^2)\,dx$은 시간에 대해 일정하다($E'(t)=0$, 유한구간의 동차 Dirichlet/Neumann 조건에서도 동일). 또한 시간 가역적이다($t\mapsto -t$에 불변).

**1차원 열방정식과 열핵(Heat Kernel).** 무한 직선 위 열방정식
$$u_t=k u_{xx}\quad(x\in\mathbb R,\ t>0,\ k>0),\qquad u(x,0)=g(x)$$
에 공간 푸리에 변환 $\hat u(\xi,t)=\int_{-\infty}^\infty u(x,t)e^{-i\xi x}\,dx$을 적용하면 $\hat u_t=-k\xi^2\hat u$이므로 $\hat u(\xi,t)=\hat g(\xi)e^{-k\xi^2 t}$. 역변환(합성곱 정리)으로 얻는 해는 **열핵**(Gauss 핵)
$$K(x,t)=\frac{1}{\sqrt{4\pi kt}}\exp\!\left(-\frac{x^2}{4kt}\right)$$
과의 합성곱이다:
$$u(x,t)=(K(\cdot,t)*g)(x)=\frac{1}{\sqrt{4\pi kt}}\int_{-\infty}^\infty \exp\!\left(-\frac{(x-y)^2}{4kt}\right)g(y)\,dy.$$
- **열방정식의 특성:** (i) $\int_{-\infty}^\infty K(x,t)\,dx=1,\ K>0$ (**양수성 보존·무한 전파속도**), (ii) $g$가 유계 연속이기만 해도 $t>0$에서 $u\in C^\infty$ (**즉각적 평활화**), (iii) 시간 비가역적(역방향 열방정식 $u_t=-ku_{xx}$는 ill-posed).
- **약한 최대원리(Weak Maximum Principle):** 유한 직사각형 $Q_T=[0,L]\times[0,T]$에서 $u\in C^{2,1}(Q_T)$가 $u_t=ku_{xx}$를 만족하면 $u$의 최댓값과 최솟값은 반드시 **포물 경계** $\Gamma_T=(\{0,L\}\times[0,T])\cup([0,L]\times\{0\})$에서 달성된다. 이로부터 초기-경계값 문제의 **유일성과 $L^\infty$ 안정성**이 즉시 따른다.

**유한구간에서의 변수분리법.** $0<x<L,\ t>0$에서 $u(x,t)=X(x)T(t)$로 놓으면 공간 부분은 Sturm-Liouville 고유값 문제 $X''+\lambda X=0$으로 분리된다.
- **열방정식** $u_t=ku_{xx}$, $u(0,t)=u(L,t)=0$, $u(x,0)=f(x)$:
$$u(x,t)=\sum_{n=1}^\infty B_n e^{-k(n\pi/L)^2 t}\sin\!\left(\frac{n\pi x}{L}\right),\qquad B_n=\frac{2}{L}\int_0^L f(x)\sin\!\left(\frac{n\pi x}{L}\right)\,dx.$$
- **파동방정식** $u_{tt}=c^2u_{xx}$, $u(0,t)=u(L,t)=0$, $u(x,0)=\phi(x),\ u_t(x,0)=\psi(x)$:
$$u(x,t)=\sum_{n=1}^\infty\left[A_n\cos\!\left(\frac{n\pi ct}{L}\right)+B_n\sin\!\left(\frac{n\pi ct}{L}\right)\right]\sin\!\left(\frac{n\pi x}{L}\right).$$
- **Neumann 경계조건** ($u_x(0,t)=u_x(L,t)=0$)에서는 $\sin$ 대신 $\cos(n\pi x/L)$ ($n=0,1,2,\dots$, 상수항 포함)을 사용한다. 비동차 상수 경계조건은 정상상태(steady state) $v(x)$를 빼서 $w=u-v$의 동차 문제로 환원한다.

**파동방정식 vs 열방정식 핵심 대조.**

| 성질 | 파동방정식 ($u_{tt}=c^2 u_{xx}$) | 열방정식 ($u_t=k u_{xx}$) |
| :--- | :--- | :--- |
| 전파 속도 | 유한 속도 $c$ (의존영역 $[x-ct,x+ct]$) | 무한 속도 ($K(x,t)>0$ on $\mathbb R$) |
| 정칙성 | 초기 불연속·모서리가 특성선 따라 유지 | $t>0$ 즉시 $C^\infty$ 평활화 |
| 에너지·시간 가역성 | 에너지 보존, 시간 가역($t\mapsto -t$) | $L^2$ 에너지 소산, 시간 비가역(최대원리) |
`,
    proofs: [
      {
        title: 'd\'Alembert 공식의 유도',
        statement: M`$\phi\in C^2(\mathbb R),\ \psi\in C^1(\mathbb R)$일 때 $u_{tt}=c^2u_{xx}$, $u(x,0)=\phi(x),\ u_t(x,0)=\psi(x)$의 유일한 $C^2$ 해는 $u(x,t)=\frac12[\phi(x+ct)+\phi(x-ct)]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds$이다.`,
        proof: M`
특성좌표 $\xi=x+ct,\ \eta=x-ct$를 도입하면 $\partial_x=\partial_\xi+\partial_\eta$, $\partial_t=c(\partial_\xi-\partial_\eta)$이다.
따라서
$$u_{tt}-c^2u_{xx}=c^2(\partial_\xi-\partial_\eta)^2 u-c^2(\partial_\xi+\partial_\eta)^2 u=-4c^2 u_{\xi\eta}=0\implies u_{\xi\eta}=0.$$
일반해는 $u(x,t)=F(x+ct)+G(x-ct)$ ($F,G\in C^2$)이다.
초기조건을 대입하면
$$F(x)+G(x)=\phi(x),\qquad cF'(x)-cG'(x)=\psi(x).$$
둘째 식을 $0$부터 $x$까지 적분하면 $F(x)-G(x)=\dfrac{1}{c}\int_0^x\psi(s)\,ds+K$ ($K$는 상수).
첫째 식과 더하고 빼서 $2$로 나누면
$$F(x)=\frac12\phi(x)+\frac{1}{2c}\int_0^x\psi(s)\,ds+\frac{K}{2},\qquad G(x)=\frac12\phi(x)-\frac{1}{2c}\int_0^x\psi(s)\,ds-\frac{K}{2}.$$
따라서 $u(x,t)=F(x+ct)+G(x-ct)$에서 상수 $\frac{K}{2}$는 상쇄되고
$$u(x,t)=\frac12\bigl[\phi(x+ct)+\phi(x-ct)\bigr]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds.$$
역으로 직접 미분하면 이 함수가 $u_{tt}=c^2u_{xx}$와 초기조건을 만족함을 바로 확인할 수 있다.`,
      },
      {
        title: '파동방정식의 에너지 보존과 해의 유일성',
        statement: M`$[0,L]$에서 $u_{tt}=c^2u_{xx}$가 동차 Dirichlet($u=0$) 또는 Neumann($u_x=0$) 경계조건을 만족하면 에너지 $E(t)=\frac12\int_0^L(u_t^2+c^2u_x^2)\,dx$는 상수이며, 초기-경계값 문제의 $C^2$ 해는 유일하다.`,
        proof: M`
$E(t)$를 $t$로 미분하고 $u_{tt}=c^2u_{xx}$를 대입한 뒤 부분적분한다:
$$E'(t)=\int_0^L\bigl(u_t u_{tt}+c^2 u_x u_{xt}\bigr)\,dx=\int_0^L c^2\bigl(u_t u_{xx}+u_x u_{xt}\bigr)\,dx$$
$$=c^2\int_0^L \frac{\partial}{\partial x}\bigl(u_t u_x\bigr)\,dx=c^2\Bigl[u_t(x,t)u_x(x,t)\Bigr]_0^L.$$
경계 $x=0,L$에서 $u=0$이면 $u_t=0$이고, $u_x=0$이면 그대로 $u_t u_x=0$이므로 경계항은 $0$이다. 따라서 $E'(t)=0$, 즉 $E(t)=E(0)$으로 보존된다.
유일성: 동일한 방정식·초기조건·경계조건을 만족하는 두 해 $u_1,u_2$의 차 $w=u_1-u_2$는 동차 방정식·동차 경계조건과 영 초기조건 $w(x,0)=0,\ w_t(x,0)=0$을 만족한다.
그러면 $w_x(x,0)=0$이므로 $E_w(0)=0$. 에너지 보존에 의해 모든 $t\ge 0$에서 $E_w(t)=\frac12\int_0^L(w_t^2+c^2w_x^2)\,dx=0$이므로 $w_t\equiv 0,\ w_x\equiv 0$, 즉 $w$는 상수다. $w(x,0)=0$이므로 $w\equiv 0$, 곧 $u_1\equiv u_2$이다.`,
      },
      {
        title: '열방정식의 약한 최대원리와 유일성·안정성',
        statement: M`$Q_T=[0,L]\times[0,T]$에서 연속이고 내부에서 $u_t=ku_{xx}$ ($k>0$)를 만족하는 $u$의 최댓값은 포물 경계 $\Gamma_T=(\{0,L\}\times[0,T])\cup([0,L]\times\{0\})$에서 달성된다.`,
        proof: M`
임의의 $\varepsilon>0$에 대해 보조함수 $v(x,t)=u(x,t)+\varepsilon x^2$를 정의하자. 그러면
$$v_t-kv_{xx}=(u_t-ku_{xx})-2k\varepsilon=-2k\varepsilon<0\qquad\text{on }(0,L)\times(0,T].$$
$v$는 콤팩트 집합 $Q_T$에서 연속이므로 어떤 점 $(x_0,t_0)\in Q_T$에서 최댓값을 갖는다.
만약 $(x_0,t_0)\in(0,L)\times(0,T]$ (내부 또는 윗변 $t=T$)라고 가정하자.
- $x_0\in(0,L)$은 내점에서의 극댓점이므로 $v_x(x_0,t_0)=0$이고 $v_{xx}(x_0,t_0)\le 0$이다.
- $t_0\in(0,T)$이면 극댓점이므로 $v_t(x_0,t_0)=0$, $t_0=T$이면 왼쪽에서만 접근하는 최댓점이므로 $v_t(x_0,T)\ge 0$이다.
어느 경우든 $(x_0,t_0)$에서 $v_t-kv_{xx}\ge 0$이 되어 $v_t-kv_{xx}=-2k\varepsilon<0$에 모순이다.
따라서 $v$의 최댓값은 반드시 $\Gamma_T$에서 달성된다. 즉 모든 $(x,t)\in Q_T$에 대해
$$u(x,t)\le v(x,t)\le\max_{\Gamma_T}v\le\max_{\Gamma_T}u+\varepsilon L^2.$$
$\varepsilon\to 0^+$ 극한을 취하면 $\max_{Q_T}u=\max_{\Gamma_T}u$를 얻는다.
$-u$에 적용하면 최소원리 $\min_{Q_T}u=\min_{\Gamma_T}u$도 성립한다.
따라서 두 해 $u_1,u_2$의 차 $w=u_1-u_2$에 대해 $\max_{Q_T}|w|\le\max_{\Gamma_T}|w|$가 성립하며, 이로부터 유일성($w|_{\Gamma_T}=0\implies w\equiv 0$)과 $L^\infty$ 연속의존성(안정성)이 즉시 증명된다.`,
      },
      {
        title: '푸리에 변환으로 열핵(Gauss Kernel) 유도',
        statement: M`적분가능한 초기자료 $g$에 대한 열방정식 $u_t=ku_{xx}$ ($x\in\mathbb R,\ t>0$)의 해는 열핵 $K(x,t)=\dfrac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}$와 $g$의 합성곱 $u(x,t)=(K(\cdot,t)*g)(x)$이다.`,
        proof: M`
$x$에 대한 푸리에 변환 $\hat u(\xi,t)=\int_{-\infty}^\infty u(x,t)e^{-i\xi x}\,dx$을 방정식에 적용하면 $\widehat{u_{xx}}(\xi,t)=-\xi^2\hat u(\xi,t)$이므로
$$\hat u_t(\xi,t)=-k\xi^2\hat u(\xi,t),\qquad \hat u(\xi,0)=\hat g(\xi).$$
$\xi$를 고정한 1계 ODE를 풀면 $\hat u(\xi,t)=\hat g(\xi)e^{-k\xi^2 t}$.
이제 $e^{-k\xi^2 t}$의 역푸리에 변환 $K(x,t)$를 계산하자:
$$K(x,t)=\frac{1}{2\pi}\int_{-\infty}^\infty e^{-k\xi^2 t}e^{i\xi x}\,d\xi=\frac{1}{2\pi}\int_{-\infty}^\infty \exp\!\left[-kt\left(\xi-\frac{ix}{2kt}\right)^2-\frac{x^2}{4kt}\right]\,d\xi.$$
가우스 적분 $\int_{-\infty}^\infty e^{-kt z^2}\,dz=\sqrt{\dfrac{\pi}{kt}}$ (복소 평행이동의 코시 적분정리)을 적용하면
$$K(x,t)=\frac{1}{2\pi}\sqrt{\frac{\pi}{kt}}e^{-x^2/(4kt)}=\frac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}.$$
푸리에 합성곱 정리 $\widehat{K*g}=\hat K\hat g=e^{-k\xi^2 t}\hat g=\hat u$에 의해
$$u(x,t)=(K(\cdot,t)*g)(x)=\frac{1}{\sqrt{4\pi kt}}\int_{-\infty}^\infty e^{-(x-y)^2/(4kt)}g(y)\,dy.$$`,
      },
    ],
    examples: [
      {
        title: '반직선 파동방정식과 기함수 반사법',
        problem: M`반직선 $x>0$에서 $u_{tt}=c^2 u_{xx}$, 고정 끝점 $u(0,t)=0$, 초기조건 $u(x,0)=\phi(x),\ u_t(x,0)=0$ ($x>0$, $\phi(0)=0$)의 해를 d'Alembert 공식으로 구하여라.`,
        solution: M`
$x=0$에서 항상 $u(0,t)=0$이 되도록 $\phi$를 실수 전체의 **기함수** $\phi_{\text{odd}}$로 확장한다:
$$\phi_{\text{odd}}(x)=\begin{cases}\phi(x) & (x\ge 0),\\ -\phi(-x) & (x<0).\end{cases}$$
d'Alembert 공식에 넣으면 $u(x,t)=\frac12\bigl[\phi_{\text{odd}}(x+ct)+\phi_{\text{odd}}(x-ct)\bigr]$.
실제로 $u(0,t)=\frac12[\phi_{\text{odd}}(ct)+\phi_{\text{odd}}(-ct)]=0$이다.
$x>0,\ t>0$에서 $x+ct>0$은 항상 양수이고, $x-ct$의 부호에 따라 해가 갈린다:
$$u(x,t)=\begin{cases}\dfrac12\bigl[\phi(x+ct)+\phi(x-ct)\bigr] & (x\ge ct),\\[6pt] \dfrac12\bigl[\phi(x+ct)-\phi(ct-x)\bigr] & (0<x<ct).\end{cases}$$
물리적으로 $x<ct$인 영역에서는 왼쪽으로 가던 파동이 고정단 $x=0$에 부딪혀 **위상이 뒤집혀(부호 반전)** 오른쪽으로 반사되어 돌아온다.`,
      },
      {
        title: '유한 막대의 열방정식 (Dirichlet 변수분리)',
        problem: M`길이 $L=\pi$인 막대에서 $u_t=ku_{xx}$ ($0<x<\pi,\ t>0$), $u(0,t)=u(\pi,t)=0$, 초기온도 $u(x,0)=x(\pi-x)$의 해를 구하여라.`,
        solution: M`
변수분리 $u(x,t)=X(x)T(t)$에서 $X''+\lambda X=0,\ X(0)=X(\pi)=0$의 고유값·고유함수는 $\lambda_n=n^2$, $X_n(x)=\sin(nx)$ ($n\ge 1$).
$T_n'+kn^2 T_n=0$에서 $T_n(t)=e^{-kn^2 t}$이므로
$$u(x,t)=\sum_{n=1}^\infty B_n e^{-kn^2 t}\sin(nx).$$
초기조건에서 $B_n=\dfrac{2}{\pi}\int_0^\pi x(\pi-x)\sin(nx)\,dx$. 부분적분을 두 번 적용하면
$$\int_0^\pi x(\pi-x)\sin(nx)\,dx=\left[-x(\pi-x)\frac{\cos nx}{n}\right]_0^\pi+\frac{1}{n}\int_0^\pi(\pi-2x)\cos(nx)\,dx$$
$$=\frac{1}{n}\left[(\pi-2x)\frac{\sin nx}{n}\right]_0^\pi+\frac{2}{n^2}\int_0^\pi\sin(nx)\,dx=\frac{2}{n^3}\bigl(1-(-1)^n\bigr).$$
따라서 $n=2m-1$ (홀수)만 살아남아 $B_{2m-1}=\dfrac{8}{\pi(2m-1)^3}$이며,
$$u(x,t)=\frac{8}{\pi}\sum_{m=1}^\infty\frac{e^{-k(2m-1)^2 t}}{(2m-1)^3}\sin\bigl((2m-1)x\bigr).$$`,
      },
      {
        title: '비동차 경계조건의 열방정식 (정상상태 분해)',
        problem: M`$u_t=ku_{xx}$ ($0<x<L,\ t>0$), $u(0,t)=T_1,\ u(L,t)=T_2$, $u(x,0)=f(x)$의 해를 구하여라.`,
        solution: M`
시간에 무관한 정상상태(steady state) 해 $v(x)$는 $v''(x)=0,\ v(0)=T_1,\ v(L)=T_2$를 만족하므로 선형함수
$$v(x)=T_1+\frac{T_2-T_1}{L}x$$
이다. 이제 과도해(transient part) $w(x,t)=u(x,t)-v(x)$를 두면 $w$는 동차 경계조건을 만족한다:
$$w_t=kw_{xx},\qquad w(0,t)=w(L,t)=0,\qquad w(x,0)=f(x)-v(x).$$
변수분리법으로 $w$를 풀면
$$u(x,t)=T_1+\frac{T_2-T_1}{L}x+\sum_{n=1}^\infty B_n e^{-k(n\pi/L)^2 t}\sin\!\left(\frac{n\pi x}{L}\right),$$
여기서 $B_n=\dfrac{2}{L}\int_0^L\bigl(f(x)-v(x)\bigr)\sin\!\left(\frac{n\pi x}{L}\right)\,dx$.
$t\to\infty$일 때 지수항들이 모두 $0$으로 소멸하여 온도 분포는 정상상태 $v(x)$로 수렴한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`d'Alembert 공식 직접 계산`,
        problem: M`파동방정식 $u_{tt}=4u_{xx}$ ($x\in\mathbb R,\ t>0$), $u(x,0)=\sin x,\ u_t(x,0)=\cos x$의 해를 구하여라.`,
        answer: M`$u(x,t)=\sin x\cos(2t)+\dfrac12\cos x\sin(2t)$`,
        solution: M`
$c=2$이므로 d'Alembert 공식에 대입하면
$$u(x,t)=\frac12\bigl[\sin(x+2t)+\sin(x-2t)\bigr]+\frac{1}{4}\int_{x-2t}^{x+2t}\cos s\,ds$$
$$=\sin x\cos(2t)+\frac{1}{4}\bigl[\sin(x+2t)-\sin(x-2t)\bigr]=\sin x\cos(2t)+\frac12\cos x\sin(2t).$$`,
      },
      {
        difficulty: 1,
        title: M`단열 막대(Neumann 경계조건)의 열방정식`,
        problem: M`$u_t=u_{xx}$ ($0<x<\pi,\ t>0$), $u_x(0,t)=u_x(\pi,t)=0$, $u(x,0)=3+2\cos(2x)-5\cos(3x)$의 해를 구하고 $\lim_{t\to\infty}u(x,t)$를 구하여라.`,
        answer: M`$u(x,t)=3+2e^{-4t}\cos(2x)-5e^{-9t}\cos(3x)$, 극한 $3$`,
        solution: M`
Neumann 경계조건의 고유함수는 $\cos(nx)$ ($n=0,1,2,\dots$), 고유값은 $\lambda_n=n^2$이므로 일반해는
$$u(x,t)=A_0+\sum_{n=1}^\infty A_n e^{-n^2 t}\cos(nx).$$
초기조건과 계수를 비교하면 $A_0=3,\ A_2=2,\ A_3=-5$이고 나머지는 $0$이다.
따라서 $u(x,t)=3+2e^{-4t}\cos(2x)-5e^{-9t}\cos(3x)$이며, $t\to\infty$일 때 $u(x,t)\to 3$ (초기 온도의 공간 평균).`,
      },
      {
        difficulty: 1,
        title: M`고정된 현의 파동방정식`,
        problem: M`$u_{tt}=c^2 u_{xx}$ ($0<x<L,\ t>0$), $u(0,t)=u(L,t)=0$, $u(x,0)=\sin\!\left(\frac{\pi x}{L}\right)$, $u_t(x,0)=\sin\!\left(\frac{2\pi x}{L}\right)$의 해를 구하여라.`,
        answer: M`$u(x,t)=\cos\!\left(\dfrac{\pi ct}{L}\right)\sin\!\left(\dfrac{\pi x}{L}\right)+\dfrac{L}{2\pi c}\sin\!\left(\dfrac{2\pi ct}{L}\right)\sin\!\left(\dfrac{2\pi x}{L}\right)$`,
        solution: M`
변수분리 일반해 $u(x,t)=\sum_{n=1}^\infty\left[A_n\cos\!\left(\frac{n\pi ct}{L}\right)+B_n\sin\!\left(\frac{n\pi ct}{L}\right)\right]\sin\!\left(\frac{n\pi x}{L}\right)$에서:
- $u(x,0)=\sum A_n\sin(\frac{n\pi x}{L})=\sin(\frac{\pi x}{L})\implies A_1=1$, 나머지 $A_n=0$.
- $u_t(x,0)=\sum \frac{n\pi c}{L}B_n\sin(\frac{n\pi x}{L})=\sin(\frac{2\pi x}{L})\implies \frac{2\pi c}{L}B_2=1$, 즉 $B_2=\frac{L}{2\pi c}$, 나머지 $B_n=0$.
따라서 원하는 해를 얻는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`파동방정식의 평행사변형 항등식`,
        problem: M`$u_{tt}=c^2u_{xx}$의 해 $u$에 대해, 두 특성선족 $x+ct=\text{상수}$와 $x-ct=\text{상수}$의 교점으로 이루어진 평행사변형의 네 꼭짓점을 반시계방향으로 $A,B,C,D$라 할 때 $u(A)+u(C)=u(B)+u(D)$임을 증명하여라.`,
        solution: M`
일반해는 $u(x,t)=F(\xi)+G(\eta)$ ($\xi=x+ct,\ \eta=x-ct$)이다.
특성선으로 이루어진 평행사변형의 네 꼭짓점은 $(\xi,\eta)$ 좌표에서 직사각형의 네 꼭짓점이다:
$$A=(\xi_1,\eta_1),\quad B=(\xi_2,\eta_1),\quad C=(\xi_2,\eta_2),\quad D=(\xi_1,\eta_2).$$
따라서
$$u(A)+u(C)=\bigl(F(\xi_1)+G(\eta_1)\bigr)+\bigl(F(\xi_2)+G(\eta_2)\bigr)$$
$$=\bigl(F(\xi_2)+G(\eta_1)\bigr)+\bigl(F(\xi_1)+G(\eta_2)\bigr)=u(B)+u(D).$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`단열 막대의 총열량 보존과 에너지 소산`,
        problem: M`$u_t=ku_{xx}$ ($0<x<L,\ t>0$), $u_x(0,t)=u_x(L,t)=0$의 매끄러운 해 $u$에 대해 (1) 총열량 $M(t)=\int_0^L u(x,t)\,dx$이 상수임을 보이고, (2) $\mathcal E(t)=\frac12\int_0^L u(x,t)^2\,dx$가 단조감소함을 증명하여라.`,
        solution: M`
(1) 미적분학의 기본정리와 경계조건으로
$$M'(t)=\int_0^L u_t(x,t)\,dx=k\int_0^L u_{xx}(x,t)\,dx=k\bigl[u_x(L,t)-u_x(0,t)\bigr]=0.$$
따라서 모든 $t\ge 0$에서 $\int_0^L u(x,t)\,dx=\int_0^L u(x,0)\,dx$로 총열량이 보존된다.

(2) 부분적분과 경계조건으로
$$\mathcal E'(t)=\int_0^L u u_t\,dx=k\int_0^L u u_{xx}\,dx=k\bigl[u u_x\bigr]_0^L-k\int_0^L (u_x)^2\,dx=-k\int_0^L (u_x)^2\,dx\le 0.$$
따라서 $\mathcal E(t)$는 단조감소하며(열방정식의 $L^2$ 에너지 소산), 이로부터도 Neumann 열방정식의 유일성이 바로 따라 나온다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`반직선 열방정식과 오차함수(erf) 해`,
        problem: M`반직선 $x>0$에서 $u_t=ku_{xx}$, $u(0,t)=0$, 초기온도 $u(x,0)=1$ ($x>0$)의 해가 오차함수 $\operatorname{erf}(z)=\dfrac{2}{\sqrt\pi}\int_0^z e^{-s^2}\,ds$를 이용해 $u(x,t)=\operatorname{erf}\!\left(\dfrac{x}{\sqrt{4kt}}\right)$로 주어짐을 기함수 확장으로 유도하여라.`,
        solution: M`
$u(0,t)=0$을 만족시키기 위해 초기함수를 기함수 $g_{\text{odd}}(y)=1$ ($y>0$), $-1$ ($y<0$)로 확장하고 열핵 공식에 대입한다:
$$u(x,t)=\frac{1}{\sqrt{4\pi kt}}\left(\int_0^\infty e^{-(x-y)^2/(4kt)}\,dy-\int_{-\infty}^0 e^{-(x-y)^2/(4kt)}\,dy\right).$$
첫째 적분에서 $s=\dfrac{y-x}{\sqrt{4kt}}$ ($dy=\sqrt{4kt}\,ds$), 둘째 적분에서 $s=\dfrac{x-y}{\sqrt{4kt}}$ ($dy=-\sqrt{4kt}\,ds$)로 치환하면
$$u(x,t)=\frac{1}{\sqrt\pi}\left(\int_{-x/\sqrt{4kt}}^\infty e^{-s^2}\,ds-\int_{x/\sqrt{4kt}}^\infty e^{-s^2}\,ds\right)=\frac{1}{\sqrt\pi}\int_{-x/\sqrt{4kt}}^{x/\sqrt{4kt}}e^{-s^2}\,ds.$$
$e^{-s^2}$은 우함수이므로
$$u(x,t)=\frac{2}{\sqrt\pi}\int_0^{x/\sqrt{4kt}}e^{-s^2}\,ds=\operatorname{erf}\!\left(\frac{x}{\sqrt{4kt}}\right).$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`열방정식의 무한 전파속도와 즉각적 평활화`,
        problem: M`연속이고 유계인 초기자료 $g(x)\ge 0$이 어떤 점 $x_0$에서 $g(x_0)>0$을 만족한다 하자. 열핵 해 $u(x,t)=(K(\cdot,t)*g)(x)$에 대해, (1) 임의의 $t>0$과 모든 $x\in\mathbb R$에서 $u(x,t)>0$임을 보이고, (2) $t>0$에서 $u(\cdot,t)\in C^\infty(\mathbb R)$임을 설명하여라.`,
        solution: M`
(1) $g$가 연속이고 $g(x_0)>0$이므로 어떤 $\delta>0$과 $m>0$이 있어 구간 $I=[x_0-\delta, x_0+\delta]$에서 $g(y)\ge m>0$이다.
$K(x-y,t)>0$이고 $g\ge 0$이므로 임의의 $x\in\mathbb R$와 $t>0$에 대해
$$u(x,t)=\int_{-\infty}^\infty K(x-y,t)g(y)\,dy\ge m\int_{x_0-\delta}^{x_0+\delta}K(x-y,t)\,dy>0.$$
즉 $g$가 아주 작은 구간에만 지지를 가져도 아무리 짧은 시간 $t>0$ 뒤에 $x=10^{100}$ 같은 먼 곳에서도 온도가 즉시 양수가 된다(**무한 전파속도**).

(2) 임의의 고정된 $t>0$과 $n\ge 0$에 대해 $\dfrac{\partial^n}{\partial x^n}K(x-y,t)=P_n(x-y,t)e^{-(x-y)^2/(4kt)}$ ($P_n$은 다항식)이며, $x$가 유계구간 $[a,b]$에 있을 때 가우스 지수 감쇠에 의해 지배적분함수가 존재한다. 지배수렴정리(적분기호 아래 미분)에 의해 모든 차수의 편도함수가 존재하고 적분 안으로 들어가므로 $u(\cdot,t)\in C^\infty(\mathbb R)$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`비동차 파동방정식과 Duhamel 원리 (특성삼각형 적분)`,
        problem: M`비동차 파동방정식 $u_{tt}-c^2u_{xx}=f(x,t)$, $u(x,0)=0,\ u_t(x,0)=0$의 해가 특성삼각형 $\Delta(x,t)=\{(y,s): 0\le s\le t,\ x-c(t-s)\le y\le x+c(t-s)\}$ 위의 적분
$$u(x,t)=\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}f(y,s)\,dy\,ds$$
로 주어짐을 Duhamel 원리(또는 직접 미분)로 증명하여라.`,
        solution: M`
Duhamel 원리에 따라, 각 고정된 $s\ge 0$에 대해 $v(x,t;s)$를 동차 파동방정식
$$v_{tt}-c^2v_{xx}=0\quad(t>s),\qquad v(x,s;s)=0,\quad v_t(x,s;s)=f(x,s)$$
의 해로 정의한다. 시간 평행이동 $t-s$와 d'Alembert 공식에 의해
$$v(x,t;s)=\frac{1}{2c}\int_{x-c(t-s)}^{x+c(t-s)}f(y,s)\,dy.$$
이제 $u(x,t)=\int_0^t v(x,t;s)\,ds$로 정의하고 Leibniz 법칙으로 미분하자:
$$u_t(x,t)=v(x,t;t)+\int_0^t v_t(x,t;s)\,ds=0+\int_0^t v_t(x,t;s)\,ds,$$
$$u_{tt}(x,t)=v_t(x,t;t)+\int_0^t v_{tt}(x,t;s)\,ds=f(x,t)+c^2\int_0^t v_{xx}(x,t;s)\,ds=f(x,t)+c^2 u_{xx}(x,t).$$
또한 $u(x,0)=0,\ u_t(x,0)=0$이므로 정확히 비동차 문제의 해다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`역방향 열방정식의 비안정성 (Ill-posedness)`,
        problem: M`역방향 열방정식 $u_t=-ku_{xx}$ ($0<x<\pi,\ t>0,\ k>0$), $u(0,t)=u(\pi,t)=0$이 Hadamard 의미에서 잘 정립되지 않았음을 구체적인 해열 $u_n(x,t)$를 구성하여 증명하여라.`,
        solution: M`
$u_n(x,t)=\dfrac{1}{n}e^{+kn^2 t}\sin(nx)$ ($n=1,2,\dots$)라 두자.
직접 미분하면 $(u_n)_t=kn e^{kn^2 t}\sin(nx)=-k(u_n)_{xx}$이고, $u_n(0,t)=u_n(\pi,t)=0$이다.
초기조건은 $u_n(x,0)=\dfrac{1}{n}\sin(nx)$이므로, $n\to\infty$일 때 영해 $u\equiv 0$의 초기자료와 비교하면
$$\sup_{x\in[0,\pi]}|u_n(x,0)-0|=\frac{1}{n}\to 0.$$
그러나 임의의 양의 시각 $t>0$에서 $x=\frac{\pi}{2n}$일 때
$$|u_n(\tfrac{\pi}{2n},t)|=\frac{1}{n}e^{kn^2 t}\to+\infty\qquad(n\to\infty).$$
초기자료의 고주파 오차가 $e^{kn^2 t}$로 폭발하므로 연속의존성이 성립하지 않으며, 따라서 역방향 열방정식은 잘 정립되지 않은(ill-posed) 문제다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`감쇠 파동방정식의 에너지 소산과 유일성`,
        problem: M`감쇠 파동방정식 $u_{tt}+\alpha u_t=c^2u_{xx}$ ($\alpha>0,\ 0<x<L,\ t>0$)에 동차 경계조건 $u(0,t)=u(L,t)=0$이 주어졌을 때, 에너지 $E(t)=\frac12\int_0^L(u_t^2+c^2u_x^2)\,dx$가 $E'(t)=-\alpha\int_0^L u_t^2\,dx\le 0$을 만족함을 보이고 해의 유일성을 증명하여라.`,
        solution: M`
$E(t)$를 미분하고 $u_{tt}=c^2 u_{xx}-\alpha u_t$를 대입하면
$$E'(t)=\int_0^L\bigl(u_t(c^2u_{xx}-\alpha u_t)+c^2u_x u_{xt}\bigr)\,dx=c^2\int_0^L\frac{\partial}{\partial x}(u_t u_x)\,dx-\alpha\int_0^L u_t^2\,dx.$$
$u(0,t)=u(L,t)=0\implies u_t(0,t)=u_t(L,t)=0$이므로 경계항은 $0$이고
$$E'(t)=-\alpha\int_0^L u_t^2\,dx\le 0.$$
두 해의 차 $w=u_1-u_2$는 동차 방정식·경계조건과 $w(x,0)=w_t(x,0)=0$을 만족하므로 $E_w(0)=0$.
$E_w(t)\ge 0$이면서 $E_w'(t)\le 0$이므로 모든 $t\ge 0$에서 $0\le E_w(t)\le E_w(0)=0$, 즉 $E_w(t)\equiv 0$이다.
따라서 $w_t\equiv 0,\ w_x\equiv 0$이고 $w(x,0)=0$이므로 $w\equiv 0$, 곧 해는 유일하다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`가우스 초기온도의 열방정식 푸리에 변환 해`,
        problem: M`열방정식 $u_t=ku_{xx}$ ($x\in\mathbb R,\ t>0$), $u(x,0)=e^{-ax^2}$ ($a>0$)의 해를 푸리에 변환으로 구하고, $t$가 커질 때 온도의 최대값과 폭(표준편차)이 어떻게 변하는지 서술하여라.`,
        hint: M`$\widehat{e^{-ax^2}}(\xi)=\sqrt{\dfrac{\pi}{a}}e^{-\xi^2/(4a)}$를 이용하자.`,
        solution: M`
초기자료의 푸리에 변환은 $\hat g(\xi)=\sqrt{\dfrac{\pi}{a}}e^{-\xi^2/(4a)}$이다.
따라서
$$\hat u(\xi,t)=\hat g(\xi)e^{-k\xi^2 t}=\sqrt{\frac{\pi}{a}}\exp\!\left(-\left(\frac{1}{4a}+kt\right)\xi^2\right)=\sqrt{\frac{\pi}{a}}\exp\!\left(-\frac{1+4akt}{4a}\xi^2\right).$$
역푸리에 변환 공식을 역으로 적용한다($\frac{1}{4\tilde a}=\frac{1+4akt}{4a}\implies \tilde a=\frac{a}{1+4akt}$):
$$u(x,t)=\sqrt{\frac{\pi}{a}}\cdot\sqrt{\frac{\tilde a}{\pi}}e^{-\tilde a x^2}=\frac{1}{\sqrt{1+4akt}}\exp\!\left(-\frac{ax^2}{1+4akt}\right).$$
물리적 해석: 최댓값(원점 온도)은 $(1+4akt)^{-1/2}\sim t^{-1/2}$로 감소하고, 가우스 분포의 분산은 $\sigma^2(t)=\frac{1}{2a}+2kt$로 시간에 비례해 커지며(폭 $\sigma\sim\sqrt{kt}$), 총열량 $\int_{-\infty}^\infty u(x,t)\,dx=\sqrt{\pi/a}$는 일정하게 보존된다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`국소 에너지 부등식과 파동방정식의 유한 전파속도`,
        problem: M`$u\in C^2$가 $u_{tt}=c^2u_{xx}$의 해이고 $t=0$에서 구간 $[x_0-ct_0, x_0+ct_0]$ 위에서 $u(x,0)=u_t(x,0)=0$이라 하자. 국소 에너지
$$e(t)=\frac12\int_{x_0-c(t_0-t)}^{x_0+c(t_0-t)}\bigl(u_t(x,t)^2+c^2 u_x(x,t)^2\bigr)\,dx\qquad(0\le t<t_0)$$
의 미분 $e'(t)\le 0$을 증명하여, 특성삼각형 내부 전체에서 $u\equiv 0$임을 보여라.`,
        hint: M`Leibniz 적분 미분 공식과 산술-기하 부등식 $2c|u_t u_x|\le u_t^2+c^2u_x^2$를 쓰자.`,
        solution: M`
$a(t)=x_0-c(t_0-t)$, $b(t)=x_0+c(t_0-t)$라 두면 $a'(t)=c,\ b'(t)=-c$이다.
Leibniz 미분 공식으로 $e(t)$를 미분하면
$$e'(t)=\int_{a(t)}^{b(t)}(u_t u_{tt}+c^2u_x u_{xt})\,dx-\frac{c}{2}\bigl(u_t^2+c^2u_x^2\bigr)\Big|_{x=b(t)}-\frac{c}{2}\bigl(u_t^2+c^2u_x^2\bigr)\Big|_{x=a(t)}.$$
앞의 적분은 $u_{tt}=c^2u_{xx}$에 의해 $c^2\bigl[u_t u_x\bigr]_{a(t)}^{b(t)}$이므로
$$e'(t)=\left[c^2 u_t u_x-\frac{c}{2}(u_t^2+c^2u_x^2)\right]_{x=b(t)}+\left[-c^2 u_t u_x-\frac{c}{2}(u_t^2+c^2u_x^2)\right]_{x=a(t)}$$
$$=-\frac{c}{2}\bigl(u_t-cu_x\bigr)^2\Big|_{x=b(t)}-\frac{c}{2}\bigl(u_t+cu_x\bigr)^2\Big|_{x=a(t)}\le 0.$$
가정에 의해 $e(0)=0$이고 $0\le e(t)\le e(0)=0$이므로 모든 $t\in[0,t_0)$에서 $e(t)=0$.
따라서 특성삼각형 내부 전체에서 $u_t\equiv 0,\ u_x\equiv 0$이고 밑변에서 $u=0$이므로 $u\equiv 0$이다. 즉 바깥 영역의 초기자료가 아무리 커도 속도 $c$보다 빨리 내부에 영향을 줄 수 없다.`,
      },
    ],
  },

  // ==================================================================
  // 6. 라플라스 방정식, Green 함수와 약해 입문
  // ==================================================================
  {
    id: 'd-laplace-pde',
    title: '라플라스 방정식, Green 함수와 약해 입문',
    summary: M`라플라스·포아송 방정식과 조화함수의 평균값 성질·최대원리, 직사각형·원판 변수분리와 Poisson 공식, Green 항등식·영상법, Dirichlet 원리와 약해·Sobolev 공간 $H^1$ 입문.`,
    easy: M`열이 충분히 오래 흐르거나 막이 정지해 **평형 상태**($u_t=0$)에 도달하면 **라플라스 방정식** $\Delta u=0$이 남는다.
이 방정식의 해를 **조화함수(harmonic function)**라 부르며, 수학에서 가장 매끄럽고 균형 잡힌 함수들이다.

- **평균값 성질과 최대원리:** 조화함수의 한 점 값은 그 점을 둘러싼 원(구면) 위의 값들의 정확한 **산술평균**이다. 주변 평균과 같으므로 내부에 홀로 우뚝 솟은 봉우리(극댓값)나 골짜기(극솟값)가 있을 수 없고, 최댓값과 최솟값은 반드시 영역의 **경계**에 놓인다.
- **Green 함수와 영상법:** 점전하 하나가 만드는 전기퍼텐셜(기본해)을 경계 밖에 가상의 "거울 전하"를 두어 상쇄시키면(**영상법**), 임의의 외력 $f$와 경계값 $h$에 대한 포아송 방정식 $-\Delta u=f$의 해를 적분 공식으로 단번에 쓸 수 있다.
- **Dirichlet 원리와 약해($H^1$):** 조화함수는 주어진 경계값 아래 **장력 에너지 $\frac12\int|\nabla u|^2\,dx$를 최소화**하는 비눗막 모양이다. 현대 PDE 이론은 미분이 두 번 존재한다는 깐깐한 조건 대신, 부분적분으로 도함수를 시험함수에 넘긴 **약해(Weak Solution)**와 **Sobolev 공간 $H^1$**에서 해의 존재를 보장한다.`,
    concept: M`
**라플라스·포아송 방정식과 경계값 문제.** 열린 유계영역 $\Omega\subset\mathbb R^n$ ($n=2,3$)에서 라플라시안 $\Delta u=\sum_{i=1}^n u_{x_i x_i}$에 대해:
- **라플라스 방정식:** $\Delta u=0$ (해를 **조화함수**라 한다).
- **포아송 방정식:** $-\Delta u=f$ (또는 $\Delta u=f$).
- **Dirichlet 문제:** 경계 $\partial\Omega$에서 함수값 $u=h$ 지정 (해가 유일).
- **Neumann 문제:** 경계 $\partial\Omega$에서 바깥 법선도함수 $\frac{\partial u}{\partial n}=g$ 지정. 발산정리에 의해 **적합성 조건** $\int_\Omega \Delta u\,dx=\int_{\partial\Omega}g\,dS$가 필요하며, 해는 상수 차이까지 유일하다.

**평균값 성질과 최대원리.** $u$가 영역 $\Omega\subset\mathbb R^n$에서 조화함수이면, $\overline{B_r(x_0)}\subset\Omega$인 모든 공에 대해 **평균값 성질(MVP)**이 성립한다:
$$u(x_0)=\frac{1}{|\partial B_r|}\int_{\partial B_r(x_0)}u(y)\,dS_y=\frac{1}{|B_r|}\int_{B_r(x_0)}u(y)\,dy.$$
- **강한 최대원리:** 연결 열린집합 $\Omega$에서 조화함수 $u$가 내점에서 최댓값(또는 최솟값)을 달성하면 $u$는 상수다.
- **약한 최대원리:** 유계 열린집합 $\Omega$에서 $u\in C^2(\Omega)\cap C(\overline\Omega)$가 조화이면 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$, $\min_{\overline\Omega}u=\min_{\partial\Omega}u$. 이로부터 Dirichlet 문제의 **유일성과 안정성**이 즉시 따른다.

**변수분리와 원판 위 Poisson 적분공식.** 반지름 $a$인 원판 $r<a$에서 극좌표 라플라스 방정식 $u_{rr}+\frac1r u_r+\frac{1}{r^2}u_{\theta\theta}=0$, $u(a,\theta)=h(\theta)$를 변수분리하면
$$u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^\infty\left(\frac{r}{a}\right)^n\bigl(a_n\cos n\theta+b_n\sin n\theta\bigr)$$
이며, 푸리에 계수를 대입해 등비급수를 합하면 **Poisson 적분공식**을 얻는다:
$$u(r,\theta)=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{h(\varphi)}{a^2-2ar\cos(\theta-\varphi)+r^2}\,d\varphi\qquad(0\le r<a).$$

**Green 항등식, 기본해와 Green 함수.** 발산정리 $\int_\Omega \operatorname{div}(u\nabla v)\,dx=\int_{\partial\Omega}u\frac{\partial v}{\partial n}\,dS$로부터:
- **Green 제1항등식:** $\displaystyle\int_\Omega u\Delta v\,dx+\int_\Omega \nabla u\cdot\nabla v\,dx=\int_{\partial\Omega}u\frac{\partial v}{\partial n}\,dS$.
- **Green 제2항등식:** $\displaystyle\int_\Omega(u\Delta v-v\Delta u)\,dx=\int_{\partial\Omega}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)\,dS$.

$-\Delta\Phi=\delta_0$을 만족하는 **기본해**(fundamental solution)는 $n=2$에서 $\Phi(x)=-\dfrac{1}{2\pi}\ln|x|$, $n=3$에서 $\Phi(x)=\dfrac{1}{4\pi|x|}$다.
영역 $\Omega$의 **Dirichlet Green 함수** $G(x,y)=\Phi(x-y)-H^x(y)$는 각 고정된 $x\in\Omega$에 대해 보정함수 $H^x(y)$가 $\Delta_y H^x=0$ ($\Omega$), $H^x(y)=\Phi(x-y)$ ($\partial\Omega$)를 만족하도록 정의된다($G(x,y)=0$ on $\partial\Omega$, 대칭성 $G(x,y)=G(y,x)$). 그러면 $-\Delta u=f$ ($\Omega$), $u=h$ ($\partial\Omega$)의 해는
$$u(x)=\int_\Omega G(x,y)f(y)\,dy-\int_{\partial\Omega}h(y)\frac{\partial G}{\partial n_y}(x,y)\,dS_y$$
로 표현된다. 대칭 영역(반공간, 원판/공)에서는 경계 바깥에 대칭점을 두는 **영상법(Method of Images)**으로 $H^x$를 명시적으로 구한다.

**Dirichlet 원리와 약해·Sobolev 공간 $H^1$ 맛보기.** 경계값 $u|_{\partial\Omega}=h$를 갖는 함수들 중 **Dirichlet 에너지** $E[w]=\dfrac12\int_\Omega|\nabla w|^2\,dx$를 최소화하는 함수가 정확히 조화함수 $\Delta u=0$이다.
$-\Delta u=f$ ($u|_{\partial\Omega}=0$)의 양변에 시험함수 $v\in C_c^\infty(\Omega)$를 곱해 부분적분(Green 제1항등식)하면 2계 도함수가 사라진 **약정식화(weak formulation)**
$$\int_\Omega \nabla u\cdot\nabla v\,dx=\int_\Omega fv\,dx$$
를 얻는다. 여기서 **약도함수** $\partial_i u\in L^2(\Omega)$가 존재하는 함수들의 힐베르트 공간
$$H^1(\Omega)=\bigl\{u\in L^2(\Omega) : \nabla u\in L^2(\Omega)\bigr\},\qquad H_0^1(\Omega)=\overline{C_c^\infty(\Omega)}^{\,H^1}$$
위에서 이 방정식을 만족하는 $u\in H_0^1(\Omega)$를 **약해**(weak solution)라 하며, Riesz 표현정리(Lax-Milgram 정리)와 Poincaré 부등식에 의해 임의의 $f\in L^2(\Omega)$에 대해 유일한 약해가 존재한다.
`,
    proofs: [
      {
        title: '조화함수의 평균값 성질 (Mean Value Property)',
        statement: M`$u\in C^2(\Omega)$가 $\Delta u=0$을 만족하고 $\overline{B_R(x_0)}\subset\Omega$이면, 모든 $0<r\le R$에 대해
$$u(x_0)=\frac{1}{|\partial B_r|}\int_{\partial B_r(x_0)}u(y)\,dS_y=\frac{1}{|B_r|}\int_{B_r(x_0)}u(y)\,dy$$
이다.`,
        proof: M`
2차원($\partial B_r$의 길이 $2\pi r$)으로 증명하되 $n$차원에서도 완전히 동일하다.
$\phi(r)=\dfrac{1}{2\pi}\int_0^{2\pi}u(x_0+re^{i\theta})\,d\theta=\dfrac{1}{2\pi r}\int_{\partial B_r(x_0)}u\,dS$ ($0<r\le R$)라 두자.
$r$로 미분하면 $\frac{\partial}{\partial r}u(x_0+re^{i\theta})=\nabla u\cdot\mathbf n=\frac{\partial u}{\partial n}$이므로
$$\phi'(r)=\frac{1}{2\pi}\int_0^{2\pi}\frac{\partial u}{\partial n}(x_0+re^{i\theta})\,d\theta=\frac{1}{2\pi r}\int_{\partial B_r(x_0)}\frac{\partial u}{\partial n}\,dS.$$
발산정리(Green 제1항등식에서 $v=1$)에 의해
$$\phi'(r)=\frac{1}{2\pi r}\iint_{B_r(x_0)}\Delta u(y)\,dy=0.$$
따라서 $\phi(r)$는 $r\in(0,R]$에서 상수다. $u$가 $x_0$에서 연속이므로 $r\to 0^+$ 극한을 취하면 $\lim_{r\to 0^+}\phi(r)=u(x_0)$.
그러므로 모든 $r\in(0,R]$에서 $\phi(r)=u(x_0)$ (구면 평균값 성질).
이제 극좌표로 원판 위를 적분하면
$$\iint_{B_r(x_0)}u(y)\,dy=\int_0^r\left(\int_0^{2\pi}u(x_0+\rho e^{i\theta})\,d\theta\right)\rho\,d\rho=\int_0^r 2\pi u(x_0)\rho\,d\rho=\pi r^2 u(x_0),$$
양변을 원판 넓이 $\pi r^2$로 나누면 공(원판) 평균값 성질도 얻는다.`,
      },
      {
        title: '약한 최대원리와 Dirichlet 문제의 유일성 (두 가지 증명)',
        statement: M`유계 열린집합 $\Omega\subset\mathbb R^n$에서 $u\in C^2(\Omega)\cap C(\overline\Omega)$가 $\Delta u=0$이면 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$이며, 따라서 Dirichlet 문제 $\Delta u=f$ ($\Omega$), $u=h$ ($\partial\Omega$)의 해는 유일하다.`,
        proof: M`
**증명 1 (최대원리):** 임의의 $\varepsilon>0$에 대해 $v(x)=u(x)+\varepsilon|x|^2$라 두면 $\Delta v=\Delta u+2n\varepsilon=2n\varepsilon>0$ ($\Omega$).
만약 $v$가 내점 $x_0\in\Omega$에서 최댓값을 갖는다면 모든 $i$에 대해 $v_{x_i x_i}(x_0)\le 0$이므로 $\Delta v(x_0)\le 0$이 되어 모순이다.
따라서 콤팩트 집합 $\overline\Omega$에서 $v$의 최댓값은 경계 $\partial\Omega$에서 달성된다. $R=\max_{x\in\overline\Omega}|x|$라 두면
$$u(x)\le v(x)\le\max_{\partial\Omega}v\le\max_{\partial\Omega}u+\varepsilon R^2.$$
$\varepsilon\to 0^+$로 보내면 $\max_{\overline\Omega}u=\max_{\partial\Omega}u$. $-u$에도 적용하면 $\min_{\overline\Omega}u=\min_{\partial\Omega}u$.
두 해의 차 $w=u_1-u_2$는 $\Delta w=0,\ w|_{\partial\Omega}=0$이므로 $0=\min_{\partial\Omega}w\le w\le\max_{\partial\Omega}w=0$, 즉 $w\equiv 0$.

**증명 2 (에너지 방법 — Green 제1항등식):** 두 해의 차 $w=u_1-u_2$에 대해 Green 제1항등식($u=v=w$)을 적용하면
$$\int_\Omega |\nabla w|^2\,dx=-\int_\Omega w\Delta w\,dx+\int_{\partial\Omega}w\frac{\partial w}{\partial n}\,dS=0+0=0.$$
따라서 $\nabla w\equiv\mathbf 0$, 즉 각 연결성분에서 $w$는 상수이고 경계에서 $w=0$이므로 $w\equiv 0$이다.`,
      },
      {
        title: 'Green 표현 공식 유도 (3차원)',
        statement: M`유계 영역 $\Omega\subset\mathbb R^3$의 Dirichlet Green 함수 $G(x,y)=\frac{1}{4\pi|x-y|}-H^x(y)$에 대해, $-\Delta u=f$ ($\Omega$), $u=h$ ($\partial\Omega$)의 $C^2(\overline\Omega)$ 해는
$$u(x)=\int_\Omega G(x,y)f(y)\,dy-\int_{\partial\Omega}h(y)\frac{\partial G}{\partial n_y}(x,y)\,dS_y$$
를 만족한다.`,
        proof: M`
고정된 내점 $x\in\Omega$ 주위에서 작은 공 $B_\varepsilon(x)\subset\Omega$을 제거한 영역 $\Omega_\varepsilon=\Omega\setminus\overline{B_\varepsilon(x)}$을 생각하자.
$\Omega_\varepsilon$에서 $y\mapsto G(x,y)$는 조화함수($\Delta_y G=0$)이므로, Green 제2항등식을 $u(y)$와 $G(x,y)$에 적용하면
$$\int_{\Omega_\varepsilon}\bigl(u\Delta_y G-G\Delta_y u\bigr)\,dy=\int_{\partial\Omega}\left(u\frac{\partial G}{\partial n_y}-G\frac{\partial u}{\partial n_y}\right)\,dS_y+\int_{\partial B_\varepsilon(x)}\left(u\frac{\partial G}{\partial n_y}-G\frac{\partial u}{\partial n_y}\right)\,dS_y.$$
좌변은 $\int_{\Omega_\varepsilon}G(x,y)f(y)\,dy$이고, $\partial\Omega$ 위에서는 $G=0,\ u=h$이므로 첫째 경계항은 $\int_{\partial\Omega}h\frac{\partial G}{\partial n_y}\,dS_y$다.
이제 $\partial B_\varepsilon(x)$ 위의 적분을 $\varepsilon\to 0^+$로 보낸다. $\Omega_\varepsilon$의 바깥 법선은 구 안쪽(중심 $x$ 방향), 즉 $-\frac{\partial}{\partial r}$이다($r=|y-x|$).
- $G=\frac{1}{4\pi r}-H^x$는 $\partial B_\varepsilon$에서 $O(\varepsilon^{-1})$이고 면적은 $4\pi\varepsilon^2$이므로 $\int_{\partial B_\varepsilon}G\frac{\partial u}{\partial n}\,dS=O(\varepsilon)\to 0$.
- $\frac{\partial G}{\partial n_y}=-\frac{\partial}{\partial r}\left(\frac{1}{4\pi r}\right)-\frac{\partial H^x}{\partial n_y}=\frac{1}{4\pi\varepsilon^2}+O(1)$이므로
$$\int_{\partial B_\varepsilon(x)}u(y)\frac{\partial G}{\partial n_y}\,dS_y=\frac{1}{4\pi\varepsilon^2}\int_{\partial B_\varepsilon(x)}u(y)\,dS_y+O(\varepsilon^2)\to u(x)\qquad(\varepsilon\to 0^+).$$
따라서 $\varepsilon\to 0^+$ 극한을 취하면 $\int_\Omega G f\,dy=\int_{\partial\Omega}h\frac{\partial G}{\partial n_y}\,dS_y+u(x)$, 이항하면 원하는 Green 표현 공식을 얻는다.`,
      },
      {
        title: 'Dirichlet 원리 (변분법과 조화함수의 동치성)',
        statement: M`유계 영역 $\Omega$에서 허용집합 $\mathcal A=\{w\in C^2(\overline\Omega): w|_{\partial\Omega}=h\}$ 위의 에너지 범함수 $E[w]=\frac12\int_\Omega|\nabla w|^2\,dx$에 대해, $u\in\mathcal A$가 $E$를 최소화할 필요충분조건은 $\Delta u=0$ ($\Omega$)이다.`,
        proof: M`
임의의 $w\in\mathcal A$에 대해 $v=w-u$라 두면 $v\in C^2(\overline\Omega)$이고 $v|_{\partial\Omega}=0$이다.
에너지의 차이를 전개하면
$$E[u+v]=\frac12\int_\Omega|\nabla u+\nabla v|^2\,dx=\frac12\int_\Omega|\nabla u|^2\,dx+\int_\Omega\nabla u\cdot\nabla v\,dx+\frac12\int_\Omega|\nabla v|^2\,dx.$$
Green 제1항등식과 $v|_{\partial\Omega}=0$에 의해 중간 항은
$$\int_\Omega\nabla u\cdot\nabla v\,dx=\int_{\partial\Omega}v\frac{\partial u}{\partial n}\,dS-\int_\Omega v\Delta u\,dx=-\int_\Omega v\Delta u\,dx.$$
($\Leftarrow$) $\Delta u=0$이면 중간 항이 $0$이므로 모든 $v$에 대해 $E[u+v]=E[u]+\frac12\int_\Omega|\nabla v|^2\,dx\ge E[u]$. 즉 $u$는 $E$의 전역 최솟값이다.
($\Rightarrow$) $u$가 $E$의 최솟값이면 임의의 시험함수 $v\in C_c^\infty(\Omega)$와 실수 $\varepsilon$에 대해 $g(\varepsilon)=E[u+\varepsilon v]$는 $\varepsilon=0$에서 최솟값을 가지므로 제1변분이 $0$이다:
$$0=g'(0)=\int_\Omega\nabla u\cdot\nabla v\,dx=-\int_\Omega v\Delta u\,dx.$$
임의의 $v\in C_c^\infty(\Omega)$에 대해 성립하므로 변분법의 기본보조정리에 의해 $\Omega$ 전체에서 $\Delta u=0$이다.`,
      },
    ],
    examples: [
      {
        title: '직사각형 영역에서의 라플라스 방정식 변수분리',
        problem: M`직사각형 $(0,a)\times(0,b)$에서 $\Delta u=0$, $u(0,y)=u(a,y)=u(x,0)=0$, $u(x,b)=f(x)$의 해를 구하여라.`,
        solution: M`
$u(x,y)=X(x)Y(y)$를 대입하면 $\dfrac{X''}{X}=-\dfrac{Y''}{Y}=-\lambda$.
동차 경계조건 $X(0)=X(a)=0$에서 고유값 $\lambda_n=\left(\frac{n\pi}{a}\right)^2$, $X_n(x)=\sin\!\left(\frac{n\pi x}{a}\right)$ ($n=1,2,\dots$).
$Y_n''-\left(\frac{n\pi}{a}\right)^2 Y_n=0$과 $Y_n(0)=0$에서 $Y_n(y)=\sinh\!\left(\frac{n\pi y}{a}\right)$.
중첩하면
$$u(x,y)=\sum_{n=1}^\infty c_n \sinh\!\left(\frac{n\pi y}{a}\right)\sin\!\left(\frac{n\pi x}{a}\right).$$
$y=b$에서 $u(x,b)=f(x)$이므로 푸리에 사인 계수에 의해
$$c_n=\frac{2}{a\sinh(n\pi b/a)}\int_0^a f(x)\sin\!\left(\frac{n\pi x}{a}\right)\,dx.$$`,
      },
      {
        title: '원판에서의 변수분리와 Poisson 적분공식 유도',
        problem: M`원판 $r<a$에서 $\Delta u=0$, $u(a,\theta)=h(\theta)$의 푸리에 급수 해로부터 Poisson 적분공식을 유도하여라.`,
        solution: M`
$u(r,\theta)=R(r)\Theta(\theta)$를 $u_{rr}+\frac1r u_r+\frac{1}{r^2}u_{\theta\theta}=0$에 대입하면 $\Theta''+\lambda\Theta=0$ (주기 $2\pi$이므로 $\lambda=n^2,\ n\ge 0$)과 오일러 방정식 $r^2R''+rR'-n^2R=0$을 얻는다.
$r=0$에서 유계인 해는 $R_0=1$, $R_n=r^n$이므로
$$u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^\infty\left(\frac{r}{a}\right)^n(a_n\cos n\theta+b_n\sin n\theta).$$
$a_n=\frac{1}{\pi}\int_0^{2\pi}h(\varphi)\cos(n\varphi)\,d\varphi$, $b_n=\frac{1}{\pi}\int_0^{2\pi}h(\varphi)\sin(n\varphi)\,d\varphi$를 대입하고 덧셈정리 $\cos n\theta\cos n\varphi+\sin n\theta\sin n\varphi=\cos n(\theta-\varphi)$를 쓰면 ($0\le r<a$에서 균등수렴하므로 합과 적분 교환):
$$u(r,\theta)=\frac{1}{2\pi}\int_0^{2\pi}h(\varphi)\left[1+2\sum_{n=1}^\infty\left(\frac{r}{a}\right)^n\cos n(\theta-\varphi)\right]\,d\varphi.$$
$z=\frac{r}{a}e^{i(\theta-\varphi)}$ ($|z|<1$)라 두면 괄호 안의 Poisson 핵은
$$1+2\operatorname{Re}\sum_{n=1}^\infty z^n=\operatorname{Re}\left(\frac{1+z}{1-z}\right)=\frac{1-|z|^2}{|1-z|^2}=\frac{a^2-r^2}{a^2-2ar\cos(\theta-\varphi)+r^2}.$$
따라서 Poisson 적분공식을 얻는다.`,
      },
      {
        title: M`영상법으로 상반공간 $\mathbb R^3_+$의 Green 함수 구성`,
        problem: M`3차원 상반공간 $\Omega=\{(x_1,x_2,x_3)\in\mathbb R^3 : x_3>0\}$의 Dirichlet Green 함수 $G(x,y)$와 경계값 문제 $\Delta u=0$ ($x_3>0$), $u(y_1,y_2,0)=h(y_1,y_2)$의 Poisson 공식을 구하여라.`,
        solution: M`
점 $x=(x_1,x_2,x_3)\in\Omega$의 평면 $y_3=0$에 대한 거울상(영상점)을 $\tilde x=(x_1,x_2,-x_3)\notin\Omega$라 두자.
경계 $y_3=0$ 위의 모든 점 $y=(y_1,y_2,0)$에 대해 $|x-y|=|\tilde x-y|$이므로, 보정함수를 $H^x(y)=\Phi(\tilde x-y)=\dfrac{1}{4\pi|\tilde x-y|}$로 택하면 $\Omega$에서 $\Delta_y H^x=0$이고 경계에서 $G=0$이다. 즉
$$G(x,y)=\frac{1}{4\pi|x-y|}-\frac{1}{4\pi|\tilde x-y|}.$$
경계 $y_3=0$에서 바깥 법선은 $-y_3$ 방향이므로 $\dfrac{\partial G}{\partial n_y}=-\left.\dfrac{\partial G}{\partial y_3}\right|_{y_3=0}$. 직접 미분하면
$$\frac{\partial}{\partial y_3}\left(\frac{1}{|x-y|}\right)=\frac{x_3-y_3}{|x-y|^3},\qquad \frac{\partial}{\partial y_3}\left(\frac{1}{|\tilde x-y|}\right)=\frac{-x_3-y_3}{|\tilde x-y|^3}.$$
$y_3=0$에서 $|x-y|=|\tilde x-y|$이므로 $\dfrac{\partial G}{\partial n_y}=-\dfrac{x_3}{2\pi|x-y|^3}$.
Green 표현 공식에 대입하면 상반공간의 Poisson 공식
$$u(x_1,x_2,x_3)=\frac{x_3}{2\pi}\iint_{\mathbb R^2}\frac{h(y_1,y_2)}{\bigl((x_1-y_1)^2+(x_2-y_2)^2+x_3^2\bigr)^{3/2}}\,dy_1\,dy_2$$
을 얻는다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`방사대칭 조화함수 (기본해) 구하기`,
        problem: M`원점을 제외한 $\mathbb R^n$ ($n=2,3$)에서 반지름 $r=|x|$에만 의존하는 조화함수 $u(x)=v(r)$의 일반해를 구하여라.`,
        answer: M`$n=2$: $c_1\ln r+c_2$; $n=3$: $\dfrac{c_1}{r}+c_2$`,
        solution: M`
방사대칭 함수에 대한 라플라시안은 $\Delta v(r)=v''(r)+\dfrac{n-1}{r}v'(r)=\dfrac{1}{r^{n-1}}\bigl(r^{n-1}v'(r)\bigr)'=0$이다.
따라서 $r^{n-1}v'(r)=A$ (상수), 즉 $v'(r)=A r^{1-n}$.
- $n=2$: $v'(r)=A/r\implies v(r)=c_1\ln r+c_2$.
- $n=3$: $v'(r)=A/r^2\implies v(r)=c_1/r+c_2$.
적절히 정규화한 $c_1=-\frac{1}{2\pi}$ ($n=2$), $c_1=\frac{1}{4\pi}$ ($n=3$)이 $-\Delta\Phi=\delta_0$의 기본해다.`,
      },
      {
        difficulty: 1,
        title: M`원판 위 Dirichlet 문제의 해와 중심값`,
        problem: M`반지름 $2$인 원판 $r<2$에서 $\Delta u=0$, 경계조건 $u(2,\theta)=3+4\cos\theta-\sin(2\theta)$의 해 $u(r,\theta)$와 원점 값 $u(0,0)$을 구하여라.`,
        answer: M`$u(r,\theta)=3+2r\cos\theta-\dfrac{r^2}{4}\sin(2\theta)$, $u(0,0)=3$`,
        solution: M`
원판 $r<a$의 일반해 $u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^\infty\left(\frac{r}{a}\right)^n(a_n\cos n\theta+b_n\sin n\theta)$에서 $a=2$로 두고 경계조건과 비교한다:
$\frac{a_0}{2}=3$, $a_1=4$, $b_2=-1$, 나머지 계수는 $0$.
따라서
$$u(r,\theta)=3+4\left(\frac{r}{2}\right)\cos\theta-\left(\frac{r}{2}\right)^2\sin(2\theta)=3+2r\cos\theta-\frac{r^2}{4}\sin(2\theta).$$
중심값은 $u(0,0)=3$이며, 이는 평균값 성질 $\frac{1}{2\pi}\int_0^{2\pi}u(2,\theta)\,d\theta=3$과 정확히 일치한다.`,
      },
      {
        difficulty: 1,
        title: M`Neumann 문제의 적합성 조건`,
        problem: M`유계 영역 $\Omega$에서 포아송 방정식 $\Delta u=f$ ($\Omega$), Neumann 경계조건 $\frac{\partial u}{\partial n}=g$ ($\partial\Omega$)이 해를 가지기 위한 필요조건을 유도하고, 반지름 $1$인 원판에서 $\Delta u=4$, $\frac{\partial u}{\partial n}=c$ (상수)가 해를 갖게 하는 $c$ 값을 구하여라.`,
        answer: M`$\displaystyle\int_\Omega f\,dx=\int_{\partial\Omega}g\,dS$, $c=2$`,
        solution: M`
발산정리(Green 제1항등식에 상수함수 $1$ 대입)에 의해
$$\int_\Omega f\,dx=\int_\Omega \Delta u\,dx=\int_{\partial\Omega}\frac{\partial u}{\partial n}\,dS=\int_{\partial\Omega}g\,dS.$$
단위원판 $\Omega=B_1(0)$에서 $\iint_\Omega 4\,dA=4\pi$, $\int_{\partial\Omega}c\,ds=2\pi c$이므로 $2\pi c=4\pi$, 즉 $c=2$여야 해가 존재한다(실제로 $u(r)=r^2+C$가 해다).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`에너지 방법으로 Neumann 문제의 상수차 유일성 증명`,
        problem: M`연결된 유계 영역 $\Omega$에서 $\Delta u=f$ ($\Omega$), $\frac{\partial u}{\partial n}=g$ ($\partial\Omega$)의 두 $C^2(\overline\Omega)$ 해 $u_1,u_2$는 반드시 상수만큼만 다름($u_1-u_2=\text{상수}$)을 증명하여라.`,
        solution: M`
$w=u_1-u_2$라 두면 $\Delta w=0$ ($\Omega$), $\frac{\partial w}{\partial n}=0$ ($\partial\Omega$)이다.
Green 제1항등식에 $u=v=w$를 대입하면
$$\int_\Omega |\nabla w|^2\,dx=-\int_\Omega w\Delta w\,dx+\int_{\partial\Omega}w\frac{\partial w}{\partial n}\,dS=0+0=0.$$
$|\nabla w|^2\ge 0$이고 연속이므로 $\Omega$ 전체에서 $\nabla w\equiv\mathbf 0$이다. $\Omega$가 연결집합이므로 $w$는 상수다, 즉 $u_1(x)=u_2(x)+C$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`조화함수의 Liouville 정리`,
        problem: M`$\mathbb R^n$ 전체에서 조화이고 유계($|u(x)|\le M$)인 함수 $u$는 상수함수임을 공 평균값 성질로 증명하여라.`,
        hint: M`임의의 두 점 $x,y\in\mathbb R^n$에 대해 큰 반지름 $R$의 두 공 $B_R(x)$와 $B_R(y)$의 대칭차집합 부피 비율이 $R\to\infty$일 때 $0$으로 감을 이용하자.`,
        solution: M`
임의의 두 점 $x,y\in\mathbb R^n$을 고정하고 $d=|x-y|$라 두자. 큰 $R>d$에 대해 공 평균값 성질을 적용하면
$$|u(x)-u(y)|=\frac{1}{|B_R|}\left|\int_{B_R(x)}u(z)\,dz-\int_{B_R(y)}u(z)\,dz\right|.$$
교집합 $B_R(x)\cap B_R(y)$ 위 적분은 상쇄되고 대칭차집합 $\Delta_R=(B_R(x)\setminus B_R(y))\cup(B_R(y)\setminus B_R(x))$만 남는다.
삼각부등식에 의해 $B_{R-d}(x)\subset B_R(x)\cap B_R(y)\subset B_R(x)\cup B_R(y)\subset B_{R+d}(x)$이므로
$$|\Delta_R|\le |B_{R+d}|-|B_{R-d}|=\omega_n\bigl((R+d)^n-(R-d)^n\bigr).$$
따라서 $|u|\le M$을 적용하면
$$|u(x)-u(y)|\le M\frac{(R+d)^n-(R-d)^n}{R^n}=M\left[\left(1+\frac{d}{R}\right)^n-\left(1-\frac{d}{R}\right)^n\right]\to 0\quad(R\to\infty).$$
그러므로 $u(x)=u(y)$이고, $x,y$가 임의이므로 $u$는 상수함수다.`,
      },
      {
        difficulty: 2,
        title: M`직사각형에서의 라플라스 방정식 풀이`,
        problem: M`직사각형 $(0,\pi)\times(0,1)$에서 $\Delta u=0$, $u(0,y)=u(\pi,y)=u(x,0)=0$, $u(x,1)=\sin x+3\sin(2x)$의 해를 구하여라.`,
        answer: M`$u(x,y)=\dfrac{\sinh y}{\sinh 1}\sin x+\dfrac{3\sinh(2y)}{\sinh 2}\sin(2x)$`,
        solution: M`
$a=\pi,\ b=1$인 직사각형 변수분리 일반해는
$$u(x,y)=\sum_{n=1}^\infty c_n\sinh(ny)\sin(nx).$$
$y=1$을 대입하면 $\sum_{n=1}^\infty c_n\sinh(n)\sin(nx)=\sin x+3\sin(2x)$.
계수를 비교하면 $c_1=\dfrac{1}{\sinh 1},\ c_2=\dfrac{3}{\sinh 2}$이고 나머지 $c_n=0$이다.
따라서 $u(x,y)=\dfrac{\sinh y}{\sinh 1}\sin x+\dfrac{3\sinh(2y)}{\sinh 2}\sin(2x)$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`제1사분면의 Dirichlet Green 함수 (영상법)`,
        problem: M`2차원 제1사분면 $\Omega=\{(x_1,x_2)\in\mathbb R^2 : x_1>0,\ x_2>0\}$의 Dirichlet Green 함수 $G(x,y)$를 영상법으로 구하여라.`,
        solution: M`
2차원 기본해는 $\Phi(x-y)=-\dfrac{1}{2\pi}\ln|x-y|$이다.
$x=(x_1,x_2)\in\Omega$에 대해 $x_2$축과 $x_1$축 경계에서 모두 $G=0$이 되도록 세 개의 영상점을 배치한다:
- 부호 $(-)$: $x^{(1)}=(-x_1,x_2)$, $x^{(2)}=(x_1,-x_2)$ ($y_1=0$, $y_2=0$ 대칭),
- 부호 $(+)$: $x^{(3)}=(-x_1,-x_2)$ (원점 대칭, 두 축에서의 중복 상쇄 보정).
따라서
$$G(x,y)=-\frac{1}{2\pi}\ln\frac{|x-y|\,|x^{(3)}-y|}{|x^{(1)}-y|\,|x^{(2)}-y|}$$
이다. 검증:
- $x^{(1)},x^{(2)},x^{(3)}\notin\Omega$이므로 보정항은 $\Omega$에서 조화함수.
- $y_1=0$이면 $|x-y|=|x^{(1)}-y|$이고 $|x^{(3)}-y|=|x^{(2)}-y|$이므로 분자=분모 ⟹ $G=0$.
- $y_2=0$이면 $|x-y|=|x^{(2)}-y|$이고 $|x^{(3)}-y|=|x^{(1)}-y|$이므로 분자=분모 ⟹ $G=0$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Dirichlet Green 함수의 대칭성 $G(x,y)=G(y,x)$`,
        problem: M`유계 영역 $\Omega\subset\mathbb R^3$의 Dirichlet Green 함수 $G(x,y)$가 서로 다른 두 내점 $x_1\ne x_2\in\Omega$에 대해 $G(x_1,x_2)=G(x_2,x_1)$을 만족함을 Green 제2항등식으로 증명하여라.`,
        hint: M`$u(y)=G(x_1,y),\ v(y)=G(x_2,y)$에 대해 $\Omega\setminus(\overline{B_\varepsilon(x_1)}\cup\overline{B_\varepsilon(x_2)})$에서 Green 제2항등식을 적용하자.`,
        solution: M`
$u(y)=G(x_1,y),\ v(y)=G(x_2,y)$라 두고, $\Omega_\varepsilon=\Omega\setminus\bigl(\overline{B_\varepsilon(x_1)}\cup\overline{B_\varepsilon(x_2)}\bigr)$ ($\varepsilon<\frac12|x_1-x_2|$)에서 Green 제2항등식을 적용한다.
$\Omega_\varepsilon$에서 $\Delta u=\Delta v=0$이고 $\partial\Omega$에서 $u=v=0$이므로
$$0=\int_{\partial B_\varepsilon(x_1)}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)\,dS+\int_{\partial B_\varepsilon(x_2)}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)\,dS.$$
- $\partial B_\varepsilon(x_1)$ 위에서 $v$는 매끄럽고 $u=\frac{1}{4\pi r}+O(1)$이므로, Green 표현 공식 유도에서 본 것과 똑같이 $\int_{\partial B_\varepsilon(x_1)}u\frac{\partial v}{\partial n}\,dS\to 0$이고 $-\int_{\partial B_\varepsilon(x_1)}v\frac{\partial u}{\partial n}\,dS\to -v(x_1)=-G(x_2,x_1)$.
- 마찬가지로 $\partial B_\varepsilon(x_2)$ 위에서 $\int_{\partial B_\varepsilon(x_2)}u\frac{\partial v}{\partial n}\,dS\to u(x_2)=G(x_1,x_2)$이고 둘째 항은 $0$으로 간다.
$\varepsilon\to 0^+$ 극한을 취하면 $0=-G(x_2,x_1)+G(x_1,x_2)$, 즉 $G(x_1,x_2)=G(x_2,x_1)$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`3차원 공 $B_a(0)$의 Green 함수 (구면 반전 영상법)`,
        problem: M`반지름 $a$인 공 $B_a(0)\subset\mathbb R^3$에서 내점 $x\ne 0$의 구면 반전점 $x^*=\dfrac{a^2}{|x|^2}x$를 이용해 경계 $|y|=a$에서 $|y-x|=\dfrac{|x|}{a}|y-x^*|$임을 증명하고, $B_a(0)$의 Dirichlet Green 함수를 구하여라.`,
        solution: M`
$|y|=a$일 때 양변의 제곱을 비교한다:
$$\frac{|x|^2}{a^2}|y-x^*|^2=\frac{|x|^2}{a^2}\left(|y|^2-2y\cdot\frac{a^2}{|x|^2}x+\frac{a^4}{|x|^4}|x|^2\right)$$
$$=\frac{|x|^2}{a^2}\cdot a^2-2y\cdot x+a^2=|x|^2-2y\cdot x+|y|^2=|y-x|^2.$$
양의 제곱근을 취하면 $|y-x|=\dfrac{|x|}{a}|y-x^*|$이다.
따라서 $|x|<a$일 때 $|x^*|=\dfrac{a^2}{|x|}>a$이므로 $x^*\notin\overline{B_a(0)}$이고, 보정함수 $H^x(y)=\dfrac{a}{4\pi|x|\,|y-x^*|}$는 $B_a(0)$에서 조화이며 $|y|=a$에서 $\dfrac{1}{4\pi|y-x|}$와 일치한다.
그러므로 $B_a(0)$의 Dirichlet Green 함수는 ($x\ne 0$)
$$G(x,y)=\frac{1}{4\pi|x-y|}-\frac{a}{4\pi|x|\,|y-x^*|}$$
이다($x=0$일 때는 $G(0,y)=\frac{1}{4\pi|y|}-\frac{1}{4\pi a}$).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`원판 위 조화함수의 Harnack 부등식`,
        problem: M`원판 $B_a(0)\subset\mathbb R^2$에서 음이 아닌 조화함수 $u\ge 0$ ($u\in C(\overline{B_a})$)에 대해, 모든 $0\le r<a$와 $\theta$에서 Harnack 부등식
$$\frac{a-r}{a+r}u(0)\le u(r,\theta)\le\frac{a+r}{a-r}u(0)$$
이 성립함을 Poisson 적분공식으로 증명하여라.`,
        solution: M`
$0\le r<a$와 임의의 $\theta,\varphi$에 대해 $-1\le\cos(\theta-\varphi)\le 1$이므로 분모는
$$(a-r)^2\le a^2-2ar\cos(\theta-\varphi)+r^2\le (a+r)^2.$$
따라서 Poisson 핵은
$$\frac{a-r}{a+r}=\frac{a^2-r^2}{(a+r)^2}\le\frac{a^2-r^2}{a^2-2ar\cos(\theta-\varphi)+r^2}\le\frac{a^2-r^2}{(a-r)^2}=\frac{a+r}{a-r}.$$
$u(a,\varphi)\ge 0$이므로 이 부등식에 $\dfrac{1}{2\pi}u(a,\varphi)$를 곱해 $[0,2\pi]$에서 적분하면
$$\frac{a-r}{a+r}\left(\frac{1}{2\pi}\int_0^{2\pi}u(a,\varphi)\,d\varphi\right)\le u(r,\theta)\le\frac{a+r}{a-r}\left(\frac{1}{2\pi}\int_0^{2\pi}u(a,\varphi)\,d\varphi\right).$$
평균값 성질에 의해 괄호 안의 적분은 정확히 $u(0)$이므로 원하는 Harnack 부등식을 얻는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`1차원 약도함수와 Sobolev 공간 $H^1(-1,1)$`,
        problem: M`$u(x)=|x|$는 $x=0$에서 고전적으로 미분 불가능하지만, 구간 $(-1,1)$에서 약도함수 $v(x)=\operatorname{sgn}(x)$를 가지며 $u\in H^1(-1,1)$임을 정의로 증명하고, $u\notin H^2(-1,1)$임을 보여라.`,
        hint: M`임의의 $\varphi\in C_c^\infty(-1,1)$에 대해 $\int_{-1}^1 u\varphi'\,dx=-\int_{-1}^1 v\varphi\,dx$를 확인하자. $H^2$ 비소속은 $v$의 약도함수가 존재한다면 $\int_{-1}^1 w\varphi\,dx=2\varphi(0)$이 되어 모순임을 보이자.`,
        solution: M`
임의의 시험함수 $\varphi\in C_c^\infty(-1,1)$에 대해 $\varphi(-1)=\varphi(1)=0$이므로 구간을 $(-1,0)$과 $(0,1)$로 나누어 부분적분한다:
$$\int_{-1}^1 |x|\varphi'(x)\,dx=-\int_{-1}^0 x\varphi'(x)\,dx+\int_0^1 x\varphi'(x)\,dx$$
$$=\Bigl[-x\varphi(x)\Bigr]_{-1}^0+\int_{-1}^0\varphi(x)\,dx+\Bigl[x\varphi(x)\Bigr]_0^1-\int_0^1\varphi(x)\,dx=-\int_{-1}^1\operatorname{sgn}(x)\varphi(x)\,dx.$$
경계항은 모두 $0$이다. 따라서 $u$의 약도함수는 $u'=v=\operatorname{sgn}(x)$이며, $\int_{-1}^1 |x|^2\,dx=\frac23<\infty$, $\int_{-1}^1 |v|^2\,dx=2<\infty$이므로 $u\in H^1(-1,1)$이다.

이제 $u\in H^2(-1,1)$, 즉 $v=\operatorname{sgn}(x)$의 약도함수 $w\in L^2(-1,1)$가 존재한다고 가정하자. 임의의 $\varphi\in C_c^\infty(-1,1)$에 대해
$$-\int_{-1}^1 w\varphi\,dx=\int_{-1}^1 \operatorname{sgn}(x)\varphi'(x)\,dx=-\int_{-1}^0\varphi'(x)\,dx+\int_0^1\varphi'(x)\,dx=-2\varphi(0),$$
즉 $\int_{-1}^1 w(x)\varphi(x)\,dx=2\varphi(0)$이어야 한다(형식적으로 $w=2\delta_0$).
$0$ 근방에서 $\varphi_\varepsilon(0)=1$, $0\le\varphi_\varepsilon\le 1$, $\operatorname{supp}\varphi_\varepsilon\subset(-\varepsilon,\varepsilon)$인 시험함수열을 잡으면 코시-슈바르츠 부등식에 의해
$$2=2\varphi_\varepsilon(0)=\left|\int_{-\varepsilon}^\varepsilon w\varphi_\varepsilon\,dx\right|\le\|w\|_{L^2(-\varepsilon,\varepsilon)}\sqrt{2\varepsilon}\to 0\quad(\varepsilon\to 0^+),$$
이는 $2\le 0$으로 모순이다. 따라서 $u\notin H^2(-1,1)$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`포아송 방정식의 약정식화와 1차원 Poincaré 부등식`,
        problem: M`(1) $u\in C^1[0,1]$가 $u(0)=0$을 만족하면 1차원 Poincaré 부등식 $\displaystyle\int_0^1 u(x)^2\,dx\le\int_0^1 (u'(x))^2\,dx$이 성립함을 증명하여라. (2) 이를 이용해 $-u''=f$ ($u(0)=u(1)=0$)의 약정식화 $\int_0^1 u'v'\,dx=\int_0^1 fv\,dx$의 약해가 $\|u'\|_{L^2}\le\|f\|_{L^2}$를 만족하며 유일함을 보여라.`,
        solution: M`
(1) $u(0)=0$이므로 임의의 $x\in[0,1]$에 대해 $u(x)=\int_0^x u'(t)\,dt$. 코시-슈바르츠 부등식을 적용하면
$$|u(x)|^2=\left(\int_0^x 1\cdot u'(t)\,dt\right)^2\le\left(\int_0^x 1^2\,dt\right)\left(\int_0^x (u'(t))^2\,dt\right)\le x\int_0^1 (u'(t))^2\,dt.$$
양변을 $x\in[0,1]$에서 적분하면
$$\int_0^1 u(x)^2\,dx\le\left(\int_0^1 x\,dx\right)\int_0^1(u'(t))^2\,dt=\frac12\int_0^1 (u')^2\,dx\le\int_0^1 (u')^2\,dx.$$
(실제로 더 날카로운 상수 $\frac12$, 최적으로는 $\frac{1}{\pi^2}$가 성립한다.)

(2) 약정식화에서 시험함수 $v=u\in H_0^1(0,1)$을 대입하고 코시-슈바르츠 부등식과 (1)을 차례로 쓰면
$$\|u'\|_{L^2}^2=\int_0^1 (u')^2\,dx=\int_0^1 fu\,dx\le\|f\|_{L^2}\|u\|_{L^2}\le\|f\|_{L^2}\|u'\|_{L^2}.$$
양변을 $\|u'\|_{L^2}$로 나누면 에너지 추정 $\|u'\|_{L^2}\le\|f\|_{L^2}$ (그리고 $\|u\|_{L^2}\le\|f\|_{L^2}$)을 얻는다.
두 약해 $u_1,u_2$의 차 $w=u_1-u_2$는 $f=0$에 대응하므로 $\|w'\|_{L^2}\le 0$, 따라서 $\|w\|_{L^2}\le\|w'\|_{L^2}=0$, 즉 $u_1=u_2$로 약해는 유일하다.`,
      },
    ],
  },
]);
})();
