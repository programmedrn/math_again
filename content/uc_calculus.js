(function () {
const M = String.raw;
MATH.addCourse({
  id: 'uc',
  level: '대학',
  title: '대학 미적분학 (적분 기법·급수·다변수·벡터 미적분)',
  desc: '고교 미적분의 연장. 적분 기법 심화, 이상적분, 급수 판정법, 극좌표, 편미분과 극값, 중적분, 선적분·면적분과 그린·발산·스토크스 정리.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'c-inttech',
    title: '적분 기법 심화: 삼각치환과 부분분수',
    summary: '역삼각함수의 적분, 삼각치환, 부분분수 분해, 축소 공식(월리스).',
    concept: M`
**역삼각함수.** $(\arcsin x)'=\dfrac1{\sqrt{1-x^2}}$, $(\arctan x)'=\dfrac1{1+x^2}$. 따라서
$$\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C,\qquad \int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C.$$

**삼각치환.** 근호 안을 $\sin^2+\cos^2=1$, $1+\tan^2=\sec^2$로 정리되게 바꾼다.

- $\sqrt{a^2-x^2}$: $x=a\sin\theta$
- $\sqrt{a^2+x^2}$: $x=a\tan\theta$
- $\sqrt{x^2-a^2}$: $x=a\sec\theta$

끝나면 직각삼각형을 그려 $\theta$의 함수를 다시 $x$로 바꾼다.

**부분분수.** 유리함수 $\frac{P}{Q}$ ($\deg P<\deg Q$, 아니면 먼저 나눗셈)는 $Q$의 인수에 따라

- 일차 인수 $(x-a)$: $\frac{A}{x-a}$
- 중복 인수 $(x-a)^k$: $\frac{A_1}{x-a}+\cdots+\frac{A_k}{(x-a)^k}$
- 기약 이차 인수 $x^2+bx+c$: $\frac{Bx+C}{x^2+bx+c}$ → 완전제곱 후 $\ln$과 $\arctan$으로

의 합으로 쪼갤 수 있다. 그래서 **모든 유리함수의 부정적분은 유리함수, $\ln$, $\arctan$으로 표현된다**.

**축소 공식.** $\int\sin^nx\,dx$ 같은 거듭제곱은 부분적분으로 차수를 2씩 낮춘다.
`,
    proofs: [
      {
        title: '월리스 축소 공식',
        statement: M`$I_n=\displaystyle\int_0^{\pi/2}\sin^nx\,dx$이면 $n\ge2$일 때 $I_n=\dfrac{n-1}{n}I_{n-2}$.`,
        proof: M`
$I_n=\int_0^{\pi/2}\sin^{n-1}x\cdot\sin x\,dx$에서 $f=\sin^{n-1}x$, $g'=\sin x$로 부분적분:
$I_n=\left[-\sin^{n-1}x\cos x\right]_0^{\pi/2}+(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx.$
경계항은 $0$. $\cos^2=1-\sin^2$을 쓰면 $I_n=(n-1)(I_{n-2}-I_n)$, 즉 $nI_n=(n-1)I_{n-2}$.
$I_0=\frac\pi2,\ I_1=1$에서 시작하면 모든 $I_n$이 나온다.`,
      },
      {
        title: '$\\int\\sec x\\,dx$',
        statement: M`$\displaystyle\int\sec x\,dx=\ln|\sec x+\tan x|+C$.`,
        proof: M`
분자·분모에 $\sec x+\tan x$를 곱하면 $\dfrac{\sec^2x+\sec x\tan x}{\sec x+\tan x}$.
분자는 분모 $\sec x+\tan x$의 도함수이므로 $\int\frac{f'}{f}=\ln|f|$.
(유도가 아니라 "검증"처럼 보이지만, $t=\tan\frac x2$ 치환으로 부분분수를 써서 정직하게 유도할 수도 있다.)`,
      },
    ],
    examples: [
      {
        title: '삼각치환: 원의 넓이',
        problem: M`$\displaystyle\int_0^1\sqrt{1-x^2}\,dx$를 삼각치환으로 구하여라.`,
        solution: M`
$x=\sin\theta$, $dx=\cos\theta\,d\theta$, $\theta:0\to\frac\pi2$. $\sqrt{1-x^2}=\cos\theta$.
$\int_0^{\pi/2}\cos^2\theta\,d\theta=\int_0^{\pi/2}\frac{1+\cos2\theta}2d\theta=\frac\pi4$. (사분원의 넓이와 일치.)`,
      },
      {
        title: '부분분수: 서로 다른 일차 인수',
        problem: M`$\displaystyle\int\frac{dx}{x^2-1}$을 구하여라.`,
        solution: M`
$\frac1{(x-1)(x+1)}=\frac A{x-1}+\frac B{x+1}$. $1=A(x+1)+B(x-1)$에 $x=1$: $A=\frac12$, $x=-1$: $B=-\frac12$.
$\int=\frac12\ln|x-1|-\frac12\ln|x+1|+C=\frac12\ln\left|\frac{x-1}{x+1}\right|+C$.`,
      },
      {
        title: '기약 이차식',
        problem: M`$\displaystyle\int\frac{2x+3}{x^2+2x+5}\,dx$를 구하여라.`,
        solution: M`
분자를 분모의 도함수 $2x+2$와 나머지로: $2x+3=(2x+2)+1$.
$\int\frac{2x+2}{x^2+2x+5}dx=\ln(x^2+2x+5)$. $\int\frac{dx}{(x+1)^2+4}=\frac12\arctan\frac{x+1}2$.
답: $\ln(x^2+2x+5)+\frac12\arctan\frac{x+1}2+C$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $\displaystyle\int_0^1\frac{dx}{1+x^2}$, (2) $\displaystyle\int_0^{1/2}\frac{dx}{\sqrt{1-x^2}}$을 구하여라.`,
        answer: M`(1) $\dfrac\pi4$, (2) $\dfrac\pi6$`,
        solution: M`(1) $\arctan1-\arctan0=\frac\pi4$. (2) $\arcsin\frac12=\frac\pi6$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int\frac{dx}{x(x+1)^2}$을 구하여라.`,
        hint: M`$\frac Ax+\frac B{x+1}+\frac C{(x+1)^2}$.`,
        answer: M`$\ln\left|\dfrac{x}{x+1}\right|+\dfrac1{x+1}+C$`,
        solution: M`
$1=A(x+1)^2+Bx(x+1)+Cx$. $x=0$: $A=1$. $x=-1$: $C=-1$. $x^2$의 계수: $0=A+B$, $B=-1$.
$\int=\ln|x|-\ln|x+1|+\frac1{x+1}+C$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$을 구하여라.`,
        hint: M`$x=2\tan\theta$.`,
        answer: M`$\dfrac{x}{4\sqrt{x^2+4}}+C$`,
        solution: M`
$dx=2\sec^2\theta\,d\theta$, $(x^2+4)^{3/2}=8\sec^3\theta$. $\int\frac{2\sec^2\theta}{8\sec^3\theta}d\theta=\frac14\int\cos\theta\,d\theta=\frac14\sin\theta$.
$\tan\theta=\frac x2$인 직각삼각형에서 $\sin\theta=\frac x{\sqrt{x^2+4}}$.`,
      },
      {
        difficulty: 3,
        problem: M`$\displaystyle\int_0^{\pi/2}\sin^6x\,dx$와 $\displaystyle\int_0^{\pi/2}\sin^5x\,dx$를 구하여라.`,
        answer: M`$\dfrac{5\pi}{32}$, $\dfrac{8}{15}$`,
        solution: M`
월리스: $I_6=\frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2=\frac{15\pi}{96}=\frac{5\pi}{32}$.
$I_5=\frac45\cdot\frac23\cdot I_1=\frac8{15}$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-improper',
    title: '이상적분과 감마함수',
    summary: '무한 구간과 발산하는 피적분함수의 적분, $p$-적분, 비교판정법, 감마함수.',
    concept: M`
**정의.** 극한으로 정의한다.
$$\int_a^\infty f\,dx=\lim_{b\to\infty}\int_a^bf\,dx,\qquad \int_0^1f\,dx=\lim_{\varepsilon\to0^+}\int_\varepsilon^1f\,dx\ (f\text{가 }0\text{ 근처에서 발산할 때}).$$
극한이 유한하면 수렴. $\int_{-\infty}^\infty$는 두 쪽이 **각각** 수렴해야 한다.

**$p$-적분.**
$$\int_1^\infty\frac{dx}{x^p}\text{ 수렴}\iff p>1,\qquad \int_0^1\frac{dx}{x^p}\text{ 수렴}\iff p<1.$$
$p=1$은 양쪽 모두 발산 ($\ln$).

**비교판정법** ($f,g\ge0$). $0\le f\le g$이고 $\int g$가 수렴하면 $\int f$도 수렴. 극한비교: $\frac fg\to L\in(0,\infty)$이면 함께 수렴·발산.
요령: 문제가 되는 끝(무한대 또는 특이점)에서 $f$가 $x^{-p}$처럼 행동하는지 본다.

**절대수렴.** $\int|f|$가 수렴하면 $\int f$도 수렴.

**감마함수.** $\Gamma(s)=\displaystyle\int_0^\infty x^{s-1}e^{-x}\,dx$ ($s>0$). $\Gamma(s+1)=s\Gamma(s)$, $\Gamma(n+1)=n!$, $\Gamma\!\left(\frac12\right)=\sqrt\pi$. 계승을 실수로 확장한 것.
`,
    proofs: [
      {
        title: '$p$-적분',
        statement: M`$\displaystyle\int_1^\infty\frac{dx}{x^p}$는 $p>1$일 때 $\frac1{p-1}$로 수렴하고 $p\le1$이면 발산한다.`,
        proof: M`
$p\ne1$: $\int_1^bx^{-p}dx=\frac{b^{1-p}-1}{1-p}$. $p>1$이면 $b^{1-p}\to0$이라 $\frac1{p-1}$, $p<1$이면 $\to\infty$.
$p=1$: $\ln b\to\infty$.`,
      },
      {
        title: '감마함수의 점화식',
        statement: M`$s>0$이면 $\Gamma(s+1)=s\Gamma(s)$이고, 따라서 $\Gamma(n+1)=n!$.`,
        proof: M`
부분적분 ($f=x^s$, $g'=e^{-x}$): $\int_\varepsilon^bx^se^{-x}dx=\left[-x^se^{-x}\right]_\varepsilon^b+s\int_\varepsilon^bx^{s-1}e^{-x}dx$.
$b\to\infty$이면 $b^se^{-b}\to0$, $\varepsilon\to0^+$이면 $\varepsilon^se^{-\varepsilon}\to0$ ($s>0$). 따라서 $\Gamma(s+1)=s\Gamma(s)$.
$\Gamma(1)=\int_0^\infty e^{-x}dx=1$이므로 귀납법으로 $\Gamma(n+1)=n!$.`,
      },
    ],
    examples: [
      {
        title: '지수 감쇠',
        problem: M`$\displaystyle\int_0^\infty e^{-x}\,dx$와 $\displaystyle\int_0^\infty xe^{-x}\,dx$를 구하여라.`,
        solution: M`
$\lim_{b\to\infty}[-e^{-x}]_0^b=1$.
부분적분: $[-xe^{-x}]_0^\infty+\int_0^\infty e^{-x}dx=0+1=1$ ($=\Gamma(2)=1!$).`,
      },
      {
        title: '피적분함수가 발산하는 경우',
        problem: M`$\displaystyle\int_0^1\ln x\,dx$를 구하여라.`,
        solution: M`
$\int_\varepsilon^1\ln x\,dx=[x\ln x-x]_\varepsilon^1=-1-\varepsilon\ln\varepsilon+\varepsilon$.
$\varepsilon\ln\varepsilon\to0$ (로피탈 또는 $\varepsilon=e^{-t}$ 치환) 이므로 값은 $-1$.`,
      },
      {
        title: '비교판정',
        problem: M`(1) $\displaystyle\int_1^\infty\frac{\sin^2x}{x^2}dx$, (2) $\displaystyle\int_2^\infty\frac{dx}{\ln x}$의 수렴 여부를 판정하라.`,
        solution: M`
(1) $0\le\frac{\sin^2x}{x^2}\le\frac1{x^2}$이고 $\int_1^\infty\frac{dx}{x^2}$ 수렴 → 수렴.
(2) $x\ge2$에서 $\ln x<x$이므로 $\frac1{\ln x}>\frac1x$이고 $\int_2^\infty\frac{dx}x$ 발산 → 발산.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $\displaystyle\int_1^\infty\frac{dx}{x^3}$, (2) $\displaystyle\int_0^1\frac{dx}{\sqrt x}$를 구하여라.`,
        answer: M`(1) $\dfrac12$, (2) $2$`,
        solution: M`(1) $\left[-\frac1{2x^2}\right]_1^\infty=\frac12$. (2) $[2\sqrt x]_0^1=2$.`,
      },
      {
        difficulty: 1,
        problem: M`$\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^2}$을 구하여라.`,
        answer: M`$\pi$`,
        solution: M`양쪽을 따로: $\int_0^\infty=\lim\arctan b=\frac\pi2$, $\int_{-\infty}^0=\frac\pi2$. 합 $\pi$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int_0^\infty\frac{dx}{x^2+\sqrt x}$이 수렴함을 보여라.`,
        hint: M`$[0,1]$과 $[1,\infty)$로 나눠, 각 끝에서 어느 항이 지배하는지 보자.`,
        solution: M`
$[0,1]$: $\frac1{x^2+\sqrt x}\le\frac1{\sqrt x}$, $p=\frac12<1$ → 수렴.
$[1,\infty)$: $\frac1{x^2+\sqrt x}\le\frac1{x^2}$, $p=2>1$ → 수렴. 둘 다 수렴하므로 수렴.`,
      },
      {
        difficulty: 3,
        problem: M`가우스 적분 $\displaystyle\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}2$ (중적분 단원에서 증명)를 이용해 $\Gamma\!\left(\frac12\right)=\sqrt\pi$와 $\Gamma\!\left(\frac52\right)$를 구하여라.`,
        answer: M`$\Gamma\!\left(\frac12\right)=\sqrt\pi$, $\Gamma\!\left(\frac52\right)=\frac34\sqrt\pi$`,
        solution: M`
$\Gamma\!\left(\frac12\right)=\int_0^\infty x^{-1/2}e^{-x}dx$에 $x=t^2$, $dx=2t\,dt$: $\int_0^\infty\frac1te^{-t^2}2t\,dt=2\int_0^\infty e^{-t^2}dt=\sqrt\pi$.
$\Gamma\!\left(\frac52\right)=\frac32\cdot\frac12\Gamma\!\left(\frac12\right)=\frac34\sqrt\pi$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int_0^\infty\sin x\,dx$는 수렴하는가?`,
        answer: M`발산(진동)`,
        solution: M`$\int_0^b\sin x\,dx=1-\cos b$는 $b\to\infty$일 때 $0$과 $2$ 사이를 진동하므로 극한이 없다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-series',
    title: '급수의 수렴 판정법',
    summary: '비교·극한비교, 적분판정, 비율·근판정, 교대급수 판정, 절대수렴과 조건수렴.',
    concept: M`
**먼저 볼 것.** $a_n\not\to0$이면 바로 발산 (발산 판정).

**양항급수 ($a_n\ge0$).** 부분합이 증가하므로 수렴 ⟺ 부분합이 유계.

- 비교: $0\le a_n\le b_n$, $\sum b_n$ 수렴 ⇒ $\sum a_n$ 수렴.
- 극한비교: $\frac{a_n}{b_n}\to L\in(0,\infty)$이면 함께 수렴·발산.
- 적분판정: $f$가 양수·감소이고 $a_n=f(n)$이면 $\sum a_n$과 $\int_1^\infty f$는 함께 수렴·발산. → $p$-급수 $\sum\frac1{n^p}$는 $p>1$일 때만 수렴.
- 비율판정: $\left|\frac{a_{n+1}}{a_n}\right|\to L$. $L<1$ 수렴, $L>1$ 발산, $L=1$ 판정 불가. ($n!$, $c^n$이 있을 때)
- 근판정: $\sqrt[n]{|a_n|}\to L$. 같은 기준. ($n$제곱 꼴일 때)

**교대급수 판정 (라이프니츠).** $b_n$이 감소하며 $0$으로 가면 $\sum(-1)^{n+1}b_n$은 수렴하고, 오차 $|S-S_n|\le b_{n+1}$.

**절대수렴과 조건수렴.** $\sum|a_n|$이 수렴하면 $\sum a_n$도 수렴(절대수렴). $\sum a_n$은 수렴하지만 $\sum|a_n|$은 발산하면 조건수렴 — 리만 재배열 정리에 의해 항의 순서를 바꾸면 **아무 값**으로나 수렴하게 만들 수 있다.
`,
    proofs: [
      {
        title: '적분판정법',
        statement: M`$f$가 $[1,\infty)$에서 양수·연속·감소이고 $a_n=f(n)$이면, $\sum a_n$이 수렴 ⟺ $\int_1^\infty f(x)dx$가 수렴.`,
        proof: M`
$k\le x\le k+1$에서 $f(k+1)\le f(x)\le f(k)$. 적분하면 $a_{k+1}\le\int_k^{k+1}f\le a_k$. $k=1,\dots,n-1$에 대해 더하면
$$\sum_{k=2}^na_k\le\int_1^nf\le\sum_{k=1}^{n-1}a_k.$$
적분이 수렴하면 왼쪽 부분합이 유계 → 수렴. 급수가 수렴하면 $\int_1^nf$가 유계이고 증가 → 수렴.`,
      },
      {
        title: '비율판정법',
        statement: M`$\left|\frac{a_{n+1}}{a_n}\right|\to L<1$이면 $\sum a_n$은 절대수렴한다.`,
        proof: M`
$L<r<1$인 $r$을 잡으면 어떤 $N$ 이후로 $|a_{n+1}|\le r|a_n|$. 따라서 $n\ge N$에서 $|a_n|\le|a_N|r^{n-N}$.
등비급수 $\sum|a_N|r^{n-N}$이 수렴하므로 비교판정에 의해 $\sum|a_n|$ 수렴.`,
      },
      {
        title: '교대급수 판정법',
        statement: M`$b_n\ge b_{n+1}\ge0$, $b_n\to0$이면 $\sum_{n\ge1}(-1)^{n+1}b_n$은 수렴한다.`,
        proof: M`
$S_{2m+2}=S_{2m}+(b_{2m+1}-b_{2m+2})\ge S_{2m}$ (짝수 부분합 증가), $S_{2m}=b_1-(b_2-b_3)-\cdots-b_{2m}\le b_1$ (유계).
단조수렴정리로 $S_{2m}\to S$. $S_{2m+1}=S_{2m}+b_{2m+1}\to S+0$. 두 부분수열이 같은 극한이므로 $S_n\to S$.`,
      },
    ],
    examples: [
      {
        title: '$p$-급수',
        problem: M`$\sum\frac1{n^2}$과 $\sum\frac1{\sqrt n}$의 수렴 여부를 적분판정으로 판정하라.`,
        solution: M`$f(x)=x^{-p}$는 양수·감소. $\int_1^\infty x^{-2}dx=1$ 수렴 → 수렴. $\int_1^\infty x^{-1/2}dx=\infty$ → 발산.`,
      },
      {
        title: '비율판정',
        problem: M`(1) $\sum\frac{n^2}{2^n}$, (2) $\sum\frac{n!}{n^n}$의 수렴 여부를 판정하라.`,
        solution: M`
(1) $\frac{(n+1)^2/2^{n+1}}{n^2/2^n}=\frac12\left(1+\frac1n\right)^2\to\frac12<1$ → 수렴.
(2) $\frac{(n+1)!/(n+1)^{n+1}}{n!/n^n}=\left(\frac n{n+1}\right)^n=\frac1{(1+1/n)^n}\to\frac1e<1$ → 수렴.`,
      },
      {
        title: '조건수렴',
        problem: M`$\sum_{n\ge1}\frac{(-1)^{n+1}}n$은 절대수렴인가, 조건수렴인가? 처음 $10$항의 합으로 근사할 때 오차 한계는?`,
        solution: M`
$\frac1n$은 감소하며 $0$으로 가므로 교대급수 판정으로 수렴(값 $\ln2$). $\sum\frac1n$은 발산하므로 조건수렴.
오차 $\le b_{11}=\frac1{11}\approx0.09$ — 매우 느리게 수렴한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $\sum\frac1{n^2+n+1}$, (2) $\sum\frac1{\sqrt{n^2+1}}$의 수렴 여부를 판정하라.`,
        answer: M`(1) 수렴, (2) 발산`,
        solution: M`
(1) $\frac1{n^2+n+1}<\frac1{n^2}$ → 수렴.
(2) $\frac{1/\sqrt{n^2+1}}{1/n}\to1$, $\sum\frac1n$ 발산 → 극한비교로 발산.`,
      },
      {
        difficulty: 2,
        problem: M`$\sum_{n\ge2}\frac1{n\ln n}$과 $\sum_{n\ge2}\frac1{n(\ln n)^2}$의 수렴 여부를 판정하라.`,
        hint: M`적분판정, $u=\ln x$.`,
        answer: M`앞은 발산, 뒤는 수렴`,
        solution: M`
$\int_2^\infty\frac{dx}{x\ln x}=[\ln\ln x]_2^\infty=\infty$ → 발산.
$\int_2^\infty\frac{dx}{x(\ln x)^2}=\left[-\frac1{\ln x}\right]_2^\infty=\frac1{\ln2}$ → 수렴.
($\sum\frac1n$보다 "아주 조금" 빨리 줄어드는 것으로는 부족하다는 예.)`,
      },
      {
        difficulty: 2,
        problem: M`$\sum_{n\ge1}(-1)^n\frac{n}{n^2+1}$은 절대수렴·조건수렴·발산 중 무엇인가?`,
        answer: M`조건수렴`,
        solution: M`
$f(x)=\frac x{x^2+1}$, $f'(x)=\frac{1-x^2}{(x^2+1)^2}\le0$ ($x\ge1$)이므로 감소하며 $0$으로 → 교대급수 판정으로 수렴.
$\frac{n/(n^2+1)}{1/n}\to1$이므로 $\sum\frac n{n^2+1}$ 발산 → 조건수렴.`,
      },
      {
        difficulty: 3,
        problem: M`거듭제곱급수 (1) $\sum\frac{x^n}{n!}$, (2) $\sum n!\,x^n$의 수렴반경을 구하여라.`,
        answer: M`(1) $\infty$, (2) $0$`,
        solution: M`
(1) $\left|\frac{x^{n+1}/(n+1)!}{x^n/n!}\right|=\frac{|x|}{n+1}\to0<1$ (모든 $x$) → $R=\infty$.
(2) $x\ne0$이면 $(n+1)|x|\to\infty$ → 발산. $x=0$에서만 수렴, $R=0$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-polar',
    title: '매개곡선과 극좌표',
    summary: '매개곡선의 접선과 호의 길이, 극좌표와 극곡선, 극좌표에서의 넓이와 길이.',
    concept: M`
**매개곡선.** $x=f(t),\ y=g(t)$. 접선의 기울기 $\frac{dy}{dx}=\frac{g'(t)}{f'(t)}$.
호의 길이:
$$L=\int_a^b\sqrt{\left(\tfrac{dx}{dt}\right)^2+\left(\tfrac{dy}{dt}\right)^2}\,dt,\qquad y=f(x)\text{이면 }L=\int_a^b\sqrt{1+f'(x)^2}\,dx.$$

**극좌표.** $x=r\cos\theta$, $y=r\sin\theta$, $r^2=x^2+y^2$. 극곡선 $r=f(\theta)$는 $\theta$를 매개변수로 하는 매개곡선이다.
대표 곡선: 원 $r=a$, $r=2a\sin\theta$; 카디오이드 $r=1+\cos\theta$; 장미 $r=\cos n\theta$; 나선 $r=\theta$.

**극좌표에서의 넓이와 길이.**
$$A=\frac12\int_\alpha^\beta r^2\,d\theta,\qquad L=\int_\alpha^\beta\sqrt{r^2+\left(\tfrac{dr}{d\theta}\right)^2}\,d\theta.$$

> 극곡선 넓이 문제의 대부분은 "$\theta$ 범위를 정확히 잡는 것"이다. 곡선이 한 바퀴를 언제 도는지, 겹치는 부분이 있는지 그림을 그려 확인하자.
`,
    proofs: [
      {
        title: '극좌표 넓이 공식',
        statement: M`$r=f(\theta)\ge0$, $\alpha\le\theta\le\beta$로 둘러싸인 영역의 넓이는 $\frac12\int_\alpha^\beta r^2d\theta$.`,
        proof: M`
$[\alpha,\beta]$를 잘게 나눈다. $[\theta_{k-1},\theta_k]$ 부분은 반지름이 약 $f(\theta_k^*)$, 중심각 $\Delta\theta$인 부채꼴에 가깝고 넓이는 $\frac12f(\theta_k^*)^2\Delta\theta$.
더하면 $\frac12\sum f(\theta_k^*)^2\Delta\theta$ — $\frac12f^2$의 리만 합. $\Delta\theta\to0$이면 정적분.`,
      },
      {
        title: '호의 길이 공식',
        statement: M`$x=f(t),y=g(t)$ ($f',g'$ 연속)의 길이는 $\int_a^b\sqrt{f'(t)^2+g'(t)^2}\,dt$.`,
        proof: M`
곡선 위의 점들을 꺾은선으로 잇는다. $[t_{k-1},t_k]$의 선분 길이는 $\sqrt{(\Delta x)^2+(\Delta y)^2}$.
평균값 정리로 $\Delta x=f'(s_k)\Delta t$, $\Delta y=g'(u_k)\Delta t$ ($s_k,u_k\in[t_{k-1},t_k]$).
꺾은선 길이 $=\sum\sqrt{f'(s_k)^2+g'(u_k)^2}\,\Delta t$. $f',g'$의 균등연속성으로 $s_k,u_k$를 같은 점으로 바꿔도 차이가 $0$으로 가므로 정적분으로 수렴.`,
      },
    ],
    examples: [
      {
        title: '사이클로이드의 길이',
        problem: M`사이클로이드 $x=t-\sin t,\ y=1-\cos t$ ($0\le t\le2\pi$, 반지름 1인 바퀴 위의 한 점의 자취)의 길이를 구하여라.`,
        solution: M`
$x'^2+y'^2=(1-\cos t)^2+\sin^2t=2-2\cos t=4\sin^2\frac t2$.
$L=\int_0^{2\pi}2\sin\frac t2\,dt=\left[-4\cos\frac t2\right]_0^{2\pi}=8$. (바퀴 둘레 $2\pi$보다 길다.)`,
      },
      {
        title: '카디오이드의 넓이',
        problem: M`카디오이드 $r=1+\cos\theta$로 둘러싸인 넓이를 구하여라.`,
        solution: M`
$\frac12\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)d\theta=\frac12(2\pi+0+\pi)=\frac{3\pi}2$.`,
      },
      {
        title: '그래프의 길이',
        problem: M`$y=x^{3/2}$ ($0\le x\le4$)의 길이를 구하여라.`,
        solution: M`
$y'=\frac32x^{1/2}$, $\sqrt{1+\frac94x}$. $\int_0^4\left(1+\frac94x\right)^{1/2}dx=\frac{8}{27}\left[\left(1+\frac94x\right)^{3/2}\right]_0^4=\frac8{27}(10\sqrt{10}-1)$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`극방정식 $r=2\sin\theta$를 직교좌표로 바꾸어 어떤 곡선인지 말하고, 극좌표 넓이 공식으로 넓이를 구하여 확인하라.`,
        answer: M`중심 $(0,1)$, 반지름 $1$인 원; 넓이 $\pi$`,
        solution: M`
양변에 $r$: $r^2=2r\sin\theta$, $x^2+y^2=2y$, $x^2+(y-1)^2=1$.
$\theta:0\to\pi$에 한 바퀴. $\frac12\int_0^\pi4\sin^2\theta\,d\theta=2\cdot\frac\pi2=\pi$ ✓.`,
      },
      {
        difficulty: 2,
        problem: M`네 잎 장미 $r=\cos2\theta$로 둘러싸인 전체 넓이를 구하여라.`,
        answer: M`$\dfrac\pi2$`,
        solution: M`$\theta:0\to2\pi$에서 네 잎을 정확히 한 번씩 그린다. $\frac12\int_0^{2\pi}\cos^22\theta\,d\theta=\frac12\cdot\pi=\frac\pi2$.`,
      },
      {
        difficulty: 2,
        problem: M`곡선 $x=e^t\cos t,\ y=e^t\sin t$ ($0\le t\le1$, 로그 나선)의 길이를 구하여라.`,
        answer: M`$\sqrt2(e-1)$`,
        solution: M`
$x'=e^t(\cos t-\sin t)$, $y'=e^t(\sin t+\cos t)$. $x'^2+y'^2=e^{2t}\cdot2$.
$L=\int_0^1\sqrt2e^tdt=\sqrt2(e-1)$.`,
      },
      {
        difficulty: 3,
        problem: M`카디오이드 $r=1+\cos\theta$의 둘레의 길이를 구하여라.`,
        hint: M`$r^2+r'^2=2+2\cos\theta=4\cos^2\frac\theta2$. 절댓값에 주의.`,
        answer: M`$8$`,
        solution: M`
$L=\int_0^{2\pi}2\left|\cos\frac\theta2\right|d\theta$. $u=\frac\theta2$: $4\int_0^\pi|\cos u|\,du=4\cdot2=8$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-partial',
    title: '편미분, 연쇄법칙, 그래디언트',
    summary: '다변수 극한, 편도함수, 미분가능성과 접평면, 다변수 연쇄법칙, 그래디언트와 방향도함수.',
    concept: M`
**다변수 극한.** $(x,y)\to(a,b)$는 **모든 방향과 경로**로 다가가는 것. 경로마다 극한이 다르면 극한이 없다.

**편도함수.** $f_x=\frac{\partial f}{\partial x}$: $y$를 상수로 보고 $x$로 미분. 이계 편도함수가 연속이면 $f_{xy}=f_{yx}$ (클레로 정리).

**미분가능성.** $f(a+h,b+k)=f(a,b)+f_xh+f_yk+o(\sqrt{h^2+k^2})$ — 일차식(접평면)으로 근사된다는 뜻.

- 편도함수가 존재해도 미분가능하지 않을 수 있다(연속조차 아닐 수 있다).
- 편도함수들이 연속이면 미분가능하다.

접평면: $z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$.

**연쇄법칙.** $z=f(x,y)$, $x=x(t),\ y=y(t)$이면 $\dfrac{dz}{dt}=f_x\dfrac{dx}{dt}+f_y\dfrac{dy}{dt}$.
음함수 $F(x,y)=0$: $\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$.

**그래디언트.** $\nabla f=(f_x,f_y,\dots)$. 단위벡터 $\mathbf u$ 방향의 방향도함수 $D_{\mathbf u}f=\nabla f\cdot\mathbf u$.

- $f$가 가장 빨리 증가하는 방향은 $\nabla f$, 그 변화율은 $|\nabla f|$.
- $\nabla f$는 등위선(등위면)에 수직이다.
`,
    proofs: [
      {
        title: '방향도함수와 그래디언트',
        statement: M`$f$가 미분가능하면 $D_{\mathbf u}f=\nabla f\cdot\mathbf u$이고, $|\mathbf u|=1$인 $\mathbf u$ 중 이 값의 최댓값은 $|\nabla f|$이며 $\mathbf u=\frac{\nabla f}{|\nabla f|}$일 때 얻어진다.`,
        proof: M`
$g(t)=f(\mathbf a+t\mathbf u)$에 연쇄법칙: $g'(0)=f_x u_1+f_y u_2=\nabla f\cdot\mathbf u$.
코시-슈바르츠로 $\nabla f\cdot\mathbf u\le|\nabla f||\mathbf u|=|\nabla f|$, 등호는 $\mathbf u$가 $\nabla f$와 같은 방향일 때.`,
      },
      {
        title: '그래디언트는 등위선에 수직',
        statement: M`곡선 $\mathbf r(t)$가 등위선 $f=c$ 위에 있고 $\mathbf r(t_0)=\mathbf a$이면 $\nabla f(\mathbf a)\cdot\mathbf r'(t_0)=0$.`,
        proof: M`$f(\mathbf r(t))=c$를 $t$로 미분하면 연쇄법칙에 의해 $\nabla f(\mathbf r(t))\cdot\mathbf r'(t)=0$.`,
      },
    ],
    examples: [
      {
        title: '편도함수는 있지만 연속이 아닌 함수',
        problem: M`$f(x,y)=\dfrac{xy}{x^2+y^2}$ ($(x,y)\ne\mathbf 0$), $f(0,0)=0$. 원점에서 극한이 존재하는가? $f_x(0,0)$, $f_y(0,0)$은?`,
        solution: M`
직선 $y=mx$를 따라가면 $f=\frac{m}{1+m^2}$으로 $m$마다 다르다 → 극한 없음, 원점에서 불연속.
하지만 축 위에서는 $f(x,0)=0$, $f(0,y)=0$이므로 $f_x(0,0)=f_y(0,0)=0$. 편도함수의 존재는 거의 아무것도 보장하지 않는다.`,
      },
      {
        title: '접평면',
        problem: M`$z=x^2y+y^3$ 위의 점 $(1,1,2)$에서의 접평면을 구하여라.`,
        solution: M`$f_x=2xy=2$, $f_y=x^2+3y^2=4$. $z=2+2(x-1)+4(y-1)$, 즉 $z=2x+4y-4$.`,
      },
      {
        title: '방향도함수',
        problem: M`$f=x^2+3y^2$의 점 $(1,1)$에서 $(3,4)$ 방향의 방향도함수와, 가장 빠른 증가율 및 그 방향을 구하여라.`,
        solution: M`
$\nabla f=(2x,6y)=(2,6)$. $\mathbf u=\frac15(3,4)$: $D_{\mathbf u}f=\frac{6+24}5=6$.
최대 증가율 $|\nabla f|=\sqrt{40}=2\sqrt{10}$, 방향 $\frac1{\sqrt{10}}(1,3)$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f(x,y)=e^x\sin y$의 $f_x,\ f_y,\ f_{xy},\ f_{yx}$를 구하여라.`,
        answer: M`$e^x\sin y,\ e^x\cos y,\ e^x\cos y,\ e^x\cos y$`,
        solution: M`$f_{xy}=(f_x)_y=e^x\cos y$, $f_{yx}=(f_y)_x=e^x\cos y$ — 클레로 정리와 일치.`,
      },
      {
        difficulty: 1,
        problem: M`$z=x^2+y^2$, $x=t^2$, $y=2t$일 때 $\frac{dz}{dt}$를 연쇄법칙으로 구하고 직접 대입한 결과와 비교하라.`,
        answer: M`$4t^3+8t$`,
        solution: M`$2x\cdot2t+2y\cdot2=4t^3+8t$. 직접: $z=t^4+4t^2$, $z'=4t^3+8t$ ✓.`,
      },
      {
        difficulty: 2,
        problem: M`곡선 $x^3+y^3=6xy$ (데카르트의 잎) 위의 점 $(3,3)$에서의 접선의 기울기를 구하여라.`,
        answer: M`$-1$`,
        solution: M`$F=x^3+y^3-6xy$. $F_x=3x^2-6y=9$, $F_y=3y^2-6x=9$. $\frac{dy}{dx}=-\frac{F_x}{F_y}=-1$.`,
      },
      {
        difficulty: 3,
        title: '오일러의 동차함수 정리',
        problem: M`모든 $t>0$에 대해 $f(tx,ty)=t^nf(x,y)$인 미분가능한 함수는 $xf_x+yf_y=nf$를 만족함을 보여라. $f=x^2+xy$로 확인하라.`,
        hint: M`항등식의 양변을 $t$로 미분하고 $t=1$을 대입.`,
        solution: M`
좌변을 $t$로 미분(연쇄법칙): $xf_x(tx,ty)+yf_y(tx,ty)$. 우변: $nt^{n-1}f(x,y)$. $t=1$을 대입하면 결론.
확인 ($n=2$): $x(2x+y)+y\cdot x=2x^2+2xy=2f$ ✓.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-extrema',
    title: '다변수 극값과 라그랑주 승수',
    summary: '임계점, 이계도함수 판정(헤시안), 닫힌 영역에서의 최대·최소, 라그랑주 승수법.',
    concept: M`
**임계점.** 극값을 갖는 내부의 점(미분가능)에서는 $\nabla f=\mathbf 0$.

**이계도함수 판정.** 임계점에서 $D=f_{xx}f_{yy}-f_{xy}^2$ (헤시안 행렬의 행렬식).

- $D>0,\ f_{xx}>0$: 극소
- $D>0,\ f_{xx}<0$: 극대
- $D<0$: 안장점 (한 방향으로는 극대, 다른 방향으로는 극소)
- $D=0$: 판정 불가

선형대수로 보면: 헤시안(대칭행렬)의 고유값이 모두 양수면 극소, 모두 음수면 극대, 부호가 섞이면 안장점.

**닫힌 유계 영역에서의 최대·최소.** (콤팩트 집합 위의 연속함수이므로 반드시 존재) 후보는 (1) 내부의 임계점, (2) 경계 위의 최대·최소. 모두 비교한다.

**라그랑주 승수법.** 제약 $g(x,y)=c$ 아래에서 $f$의 극값 후보는
$$\nabla f=\lambda\nabla g,\qquad g=c$$
의 해. 기하적 의미: 극값에서 $f$의 등위선이 제약곡선에 **접한다** (두 그래디언트가 평행).
`,
    proofs: [
      {
        title: '라그랑주 승수법',
        statement: M`$f,g$가 $C^1$이고 $\nabla g(\mathbf a)\ne\mathbf 0$일 때, $f$가 곡선 $g=c$ 위에서 $\mathbf a$에서 극값을 가지면 $\nabla f(\mathbf a)=\lambda\nabla g(\mathbf a)$인 $\lambda$가 있다.`,
        proof: M`
$\nabla g(\mathbf a)\ne\mathbf 0$이므로(음함수 정리) $\mathbf a$ 근처에서 곡선 $g=c$를 매끄러운 곡선 $\mathbf r(t)$, $\mathbf r(0)=\mathbf a$, $\mathbf r'(0)\ne\mathbf 0$으로 나타낼 수 있다.
$h(t)=f(\mathbf r(t))$는 $t=0$에서 극값이므로 $h'(0)=\nabla f(\mathbf a)\cdot\mathbf r'(0)=0$.
또 $g(\mathbf r(t))=c$에서 $\nabla g(\mathbf a)\cdot\mathbf r'(0)=0$. 평면에서 같은 $0$ 아닌 벡터 $\mathbf r'(0)$에 수직인 두 벡터는 평행하므로 $\nabla f=\lambda\nabla g$.`,
      },
      {
        title: '이계도함수 판정의 근거',
        statement: M`임계점에서 $f_{xx}=A,\ f_{xy}=B,\ f_{yy}=C$, $AC-B^2>0$, $A>0$이면 이차형식 $Q(h,k)=Ah^2+2Bhk+Ck^2$는 $(h,k)\ne\mathbf 0$에서 양수이다 (그래서 극소).`,
        proof: M`
완전제곱: $Q=A\left(h+\frac BAk\right)^2+\frac{AC-B^2}{A}k^2$. 두 항 모두 $\ge0$이고, $k\ne0$이면 둘째 항이, $k=0$이면 $h\ne0$이라 첫째 항이 양수.
2차 테일러 전개 $f(\mathbf a+\mathbf h)\approx f(\mathbf a)+\frac12Q(\mathbf h)$에서 $f$가 $\mathbf a$ 근처에서 $f(\mathbf a)$보다 크다는 결론이 나온다(나머지항 추정은 생략).`,
      },
    ],
    examples: [
      {
        title: '극소와 안장점',
        problem: M`$f(x,y)=x^3-3x+y^2$의 임계점을 분류하라.`,
        solution: M`
$f_x=3x^2-3=0$, $f_y=2y=0$: $(\pm1,0)$. $f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$.
$(1,0)$: $D=12>0$, $f_{xx}>0$ → 극소 $f=-2$. $(-1,0)$: $D=-12<0$ → 안장점.`,
      },
      {
        title: '라그랑주: 원 위의 최대·최소',
        problem: M`$x^2+y^2=2$ 위에서 $f=xy$의 최댓값과 최솟값을 구하여라.`,
        solution: M`
$(y,x)=\lambda(2x,2y)$. $y=2\lambda x$, $x=2\lambda y$ ⟹ $xy\cdot(1-4\lambda^2)=0$… 정리하면 $x^2=y^2$ (둘 다 0은 제약에 안 맞음).
$x^2=y^2=1$: $(1,1),(-1,-1)$에서 $f=1$ (최대), $(1,-1),(-1,1)$에서 $f=-1$ (최소).`,
      },
      {
        title: '평면까지의 최단거리',
        problem: M`평면 $x+2y+2z=9$ 위에서 원점에 가장 가까운 점을 라그랑주 승수법으로 구하여라.`,
        solution: M`
$f=x^2+y^2+z^2$, $\nabla f=\lambda(1,2,2)$ ⟹ $(x,y,z)=\frac\lambda2(1,2,2)$. 제약에 대입: $\frac\lambda2(1+4+4)=9$, $\lambda=2$.
점 $(1,2,2)$, 거리 $3$ (= $\frac{9}{\sqrt{1+4+4}}$, 점과 평면 거리 공식과 일치).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$f=x^2+xy+y^2-3x$의 임계점과 그 종류, 함숫값을 구하여라.`,
        answer: M`$(2,-1)$에서 극소(최소) $-3$`,
        solution: M`
$2x+y-3=0$, $x+2y=0$ ⟹ $x=2,y=-1$. $D=2\cdot2-1=3>0$, $f_{xx}=2>0$ → 극소.
$f=4-2+1-6=-3$.`,
      },
      {
        difficulty: 2,
        problem: M`원판 $x^2+y^2\le4$에서 $f=x^2+y^2-2x$의 최댓값과 최솟값을 구하여라.`,
        answer: M`최댓값 $8$ ($(-2,0)$), 최솟값 $-1$ ($(1,0)$)`,
        solution: M`
내부: $\nabla f=(2x-2,2y)=\mathbf 0$ → $(1,0)$, $f=-1$.
경계: $x^2+y^2=4$이면 $f=4-2x$, $x\in[-2,2]$ → 최대 $8$ ($x=-2$), 최소 $0$ ($x=2$).
비교: 최댓값 $8$, 최솟값 $-1$.`,
      },
      {
        difficulty: 2,
        problem: M`$f=x^4+y^4$는 원점에서 $D=0$이다. 원점이 극소임을 직접 보이고, $g=x^4-y^4$와 비교하라.`,
        solution: M`
$f\ge0=f(0,0)$이므로 최소. $g$는 $x$축 위에서 양수, $y$축 위에서 음수이므로 원점은 안장점. 두 경우 모두 $D=0$ — 판정법이 아무것도 말해 주지 않는다.`,
      },
      {
        difficulty: 3,
        problem: M`양수 $x,y,z$가 $x+y+z=3$을 만족할 때 $xyz$의 최댓값을 라그랑주 승수법으로 구하고, 산술-기하 평균 부등식과의 관계를 말하여라.`,
        answer: M`$1$ ($x=y=z=1$)`,
        solution: M`
$(yz,xz,xy)=\lambda(1,1,1)$ ⟹ $yz=xz=xy$. 양수이므로 $x=y=z=1$, $xyz=1$.
경계($x\to0$ 등)에서는 $xyz\to0$이므로 이것이 최대. 즉 $\sqrt[3]{xyz}\le\frac{x+y+z}3$ — 3변수 산술-기하 평균.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-double',
    title: '이중적분과 극좌표 변환',
    summary: '이중적분과 푸비니 정리, 일반 영역과 적분 순서 바꾸기, 극좌표 변환, 가우스 적분.',
    concept: M`
**정의.** 영역을 작은 사각형으로 나눠 $\sum f(x_i^*,y_j^*)\Delta A$의 극한. $f\ge0$이면 그래프 아래 부피.

**푸비니 정리.** 연속함수면 반복적분으로 계산하고 순서를 바꿔도 된다:
$$\iint_{[a,b]\times[c,d]}f\,dA=\int_a^b\!\!\int_c^df\,dy\,dx=\int_c^d\!\!\int_a^bf\,dx\,dy.$$

**일반 영역.**

- 유형 I: $a\le x\le b$, $g_1(x)\le y\le g_2(x)$ → $\int_a^b\int_{g_1}^{g_2}f\,dy\,dx$
- 유형 II: $c\le y\le d$, $h_1(y)\le x\le h_2(y)$

**순서 바꾸기.** 안쪽 적분이 초등함수로 안 될 때($e^{y^2}$, $\frac{\sin x}{x}$ 등) 영역을 그려 순서를 바꾸면 풀리는 경우가 많다.

**극좌표.** 원·부채꼴 영역, $x^2+y^2$이 들어간 피적분함수에 쓴다:
$$dA=r\,dr\,d\theta.$$
**$r$을 빠뜨리지 말 것!**

**응용.** 넓이 $\iint1\,dA$, 부피, 평균값 $\frac1{A}\iint f$, 질량중심 $\bar y=\frac1A\iint y\,dA$.
`,
    proofs: [
      {
        title: '극좌표의 넓이 요소',
        statement: M`극좌표 직사각형 $r\le r'\le r+\Delta r$, $\theta\le\theta'\le\theta+\Delta\theta$의 넓이는 $\bar r\,\Delta r\,\Delta\theta$ ($\bar r=r+\frac{\Delta r}2$).`,
        proof: M`
큰 부채꼴에서 작은 부채꼴을 뺀다: $\frac12(r+\Delta r)^2\Delta\theta-\frac12r^2\Delta\theta=\frac12(2r\Delta r+\Delta r^2)\Delta\theta=\left(r+\frac{\Delta r}2\right)\Delta r\Delta\theta$.
리만 합의 극한에서 $dA=r\,dr\,d\theta$. (변수변환 단원의 야코비안 $\left|\frac{\partial(x,y)}{\partial(r,\theta)}\right|=r$과 같은 결과.)`,
      },
      {
        title: '가우스 적분',
        statement: M`$\displaystyle\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$.`,
        proof: M`
$I=\int_{-\infty}^\infty e^{-x^2}dx$ (수렴: $|x|\ge1$에서 $e^{-x^2}\le e^{-|x|}$). 제곱해서 이중적분으로:
$$I^2=\int\!\!\int_{\mathbb R^2}e^{-(x^2+y^2)}dA=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi.$$
$I>0$이므로 $I=\sqrt\pi$. (1차원에서는 원시함수가 초등함수가 아니지만, 2차원 극좌표에서는 $r$이 곱해져 풀린다. 정규분포의 정규화 상수 $\frac1{\sqrt{2\pi}}$의 출처.)`,
      },
    ],
    examples: [
      {
        title: '직사각형 영역',
        problem: M`$\displaystyle\iint_R(x+2y)\,dA$, $R=[0,1]\times[0,2]$를 구하여라.`,
        solution: M`$\int_0^1\int_0^2(x+2y)\,dy\,dx=\int_0^1[xy+y^2]_0^2dx=\int_0^1(2x+4)dx=5$.`,
      },
      {
        title: '순서 바꾸기',
        problem: M`$\displaystyle\int_0^1\!\!\int_x^1e^{y^2}\,dy\,dx$를 구하여라.`,
        solution: M`
안쪽 적분이 불가능. 영역: $0\le x\le y\le1$ = $\{0\le y\le1,\ 0\le x\le y\}$.
$\int_0^1\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\frac{e-1}2$.`,
      },
      {
        title: '극좌표',
        problem: M`단위원판 $D$에서 $\displaystyle\iint_D(x^2+y^2)\,dA$를 구하여라.`,
        solution: M`$\int_0^{2\pi}\int_0^1r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac14=\frac\pi2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$y=x^2$과 $y=x$ 사이의 영역 $D$에서 $\displaystyle\iint_Dx\,dA$를 구하여라.`,
        answer: M`$\dfrac1{12}$`,
        solution: M`$0\le x\le1$, $x^2\le y\le x$. $\int_0^1x(x-x^2)dx=\frac13-\frac14=\frac1{12}$.`,
      },
      {
        difficulty: 2,
        problem: M`$\displaystyle\int_0^1\!\!\int_{\sqrt y}^1\sqrt{x^3+1}\,dx\,dy$를 구하여라.`,
        hint: M`영역은 $0\le y\le x^2$, $0\le x\le1$.`,
        answer: M`$\dfrac29(2\sqrt2-1)$`,
        solution: M`
순서를 바꾸면 $\int_0^1\int_0^{x^2}\sqrt{x^3+1}\,dy\,dx=\int_0^1x^2\sqrt{x^3+1}\,dx=\frac29\left[(x^3+1)^{3/2}\right]_0^1=\frac29(2\sqrt2-1)$.`,
      },
      {
        difficulty: 2,
        problem: M`이중적분과 극좌표로 반지름 $a$인 구의 부피를 구하여라.`,
        answer: M`$\dfrac43\pi a^3$`,
        solution: M`
위쪽 반구 $z=\sqrt{a^2-r^2}$의 부피의 2배: $2\int_0^{2\pi}\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta=2\cdot2\pi\cdot\left[-\frac13(a^2-r^2)^{3/2}\right]_0^a=\frac43\pi a^3$.`,
      },
      {
        difficulty: 3,
        problem: M`반원판 $x^2+y^2\le1,\ y\ge0$ (밀도 균일)의 질량중심을 구하여라.`,
        answer: M`$\left(0,\dfrac4{3\pi}\right)$`,
        solution: M`
대칭으로 $\bar x=0$. 넓이 $\frac\pi2$. $\iint y\,dA=\int_0^\pi\int_0^1r\sin\theta\cdot r\,dr\,d\theta=\frac13\cdot2=\frac23$.
$\bar y=\frac{2/3}{\pi/2}=\frac4{3\pi}\approx0.42$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-triple',
    title: '삼중적분과 변수변환 (야코비안)',
    summary: '삼중적분, 원기둥좌표와 구면좌표, 일반 변수변환과 야코비안.',
    concept: M`
**삼중적분.** $\iiint_Ef\,dV$, 반복적분으로 계산(푸비니). $f=1$이면 부피.

**원기둥좌표.** $(r,\theta,z)$: $dV=r\,dr\,d\theta\,dz$. 축 대칭인 영역(원기둥, 원뿔, 포물면)에.

**구면좌표.** $x=\rho\sin\varphi\cos\theta$, $y=\rho\sin\varphi\sin\theta$, $z=\rho\cos\varphi$ ($\varphi$: $z$축에서 잰 각, $0\le\varphi\le\pi$):
$$dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.$$

**일반 변수변환.** $x=x(u,v),\ y=y(u,v)$가 일대일이고 미분가능하면
$$\iint_Rf\,dx\,dy=\iint_Sf(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv,\qquad \frac{\partial(x,y)}{\partial(u,v)}=\det\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix}.$$
야코비안의 절댓값 = 변환이 넓이(부피)를 국소적으로 몇 배 하는가. 선형대수의 "$|\det A|$ = 부피 배율"이 각 점에서 성립한다는 뜻이다.
`,
    proofs: [
      {
        title: '선형변환과 넓이',
        statement: M`선형변환 $T(\mathbf u)=A\mathbf u$는 모든 영역의 넓이를 $|\det A|$배 한다.`,
        proof: M`
단위정사각형은 $A$의 두 열벡터가 만드는 평행사변형으로 가고, 그 넓이는 $|\det A|$ (행렬식 단원).
선형변환은 평행이동과 확대를 보존하므로 임의의 작은 정사각형도 같은 비율로 변한다. 영역을 작은 정사각형으로 근사하고 극한을 취하면 결론이 나온다.
일반 변환은 각 점 근처에서 그 점의 야코비 행렬(미분)로 근사되므로 $|\det|$가 국소 배율이 된다 — 변수변환 공식의 핵심.`,
      },
      {
        title: '구면좌표의 야코비안',
        statement: M`구면좌표에서 $\left|\dfrac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}\right|=\rho^2\sin\varphi$.`,
        proof: M`
$$\det\begin{pmatrix}\sin\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\\sin\varphi\sin\theta&\rho\cos\varphi\sin\theta&\rho\sin\varphi\cos\theta\\\cos\varphi&-\rho\sin\varphi&0\end{pmatrix}$$
셋째 행으로 전개: $\cos\varphi\cdot(\rho^2\sin\varphi\cos\varphi)(\cos^2\theta+\sin^2\theta)+\rho\sin\varphi\cdot(\rho\sin^2\varphi)(\cos^2\theta+\sin^2\theta)$
$=\rho^2\sin\varphi(\cos^2\varphi+\sin^2\varphi)=\rho^2\sin\varphi$. ($0\le\varphi\le\pi$에서 $\ge0$.)`,
      },
    ],
    examples: [
      {
        title: '기본 삼중적분',
        problem: M`$\displaystyle\iiint_{[0,1]^3}xyz\,dV$를 구하여라.`,
        solution: M`변수가 분리되므로 $\left(\int_0^1x\,dx\right)^3=\frac18$.`,
      },
      {
        title: '구면좌표로 구의 부피',
        problem: M`반지름 $a$인 구의 부피를 구면좌표로 구하여라.`,
        solution: M`$\int_0^{2\pi}\int_0^\pi\int_0^a\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac{a^3}3=\frac43\pi a^3$.`,
      },
      {
        title: '타원의 넓이',
        problem: M`변수변환 $x=ar\cos\theta,\ y=br\sin\theta$로 타원 $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$의 넓이를 구하여라.`,
        solution: M`
야코비안: $\det\begin{pmatrix}a\cos\theta&-ar\sin\theta\\b\sin\theta&br\cos\theta\end{pmatrix}=abr$. 영역은 $0\le r\le1$, $0\le\theta\le2\pi$.
$\int_0^{2\pi}\int_0^1abr\,dr\,d\theta=\pi ab$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`원뿔 $z=\sqrt{x^2+y^2}$과 평면 $z=1$로 둘러싸인 영역의 부피를 원기둥좌표로 구하여라.`,
        answer: M`$\dfrac\pi3$`,
        solution: M`$r\le z\le1$, $0\le r\le1$. $\int_0^{2\pi}\int_0^1(1-r)r\,dr\,d\theta=2\pi\left(\frac12-\frac13\right)=\frac\pi3$ (원뿔 부피 공식 $\frac13\pi\cdot1^2\cdot1$과 일치).`,
      },
      {
        difficulty: 2,
        problem: M`단위구 $B$에서 $\displaystyle\iiint_B(x^2+y^2+z^2)\,dV$를 구하여라.`,
        answer: M`$\dfrac{4\pi}5$`,
        solution: M`$\int_0^{2\pi}\int_0^\pi\int_0^1\rho^2\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac15=\frac{4\pi}5$.`,
      },
      {
        difficulty: 2,
        problem: M`$u=x+y,\ v=x-y$로 변환하여 $\displaystyle\iint_R(x+y)^2\,dA$, $R=\{|x|+|y|\le1\}$을 구하여라.`,
        hint: M`$R$은 $|u|\le1,\ |v|\le1$이 된다. $\frac{\partial(x,y)}{\partial(u,v)}$는 $\frac{\partial(u,v)}{\partial(x,y)}$의 역수.`,
        answer: M`$\dfrac23$`,
        solution: M`
$\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2$이므로 $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12$.
$\int_{-1}^1\int_{-1}^1u^2\cdot\frac12\,du\,dv=\frac12\cdot\frac23\cdot2=\frac23$.`,
      },
      {
        difficulty: 3,
        problem: M`타원체 $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\le1$의 부피를 변수변환으로 구하여라.`,
        answer: M`$\dfrac43\pi abc$`,
        solution: M`$x=au,\ y=bv,\ z=cw$ (야코비안 $abc$)로 단위구로 바뀐다. 부피 $=abc\cdot\frac43\pi$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-line',
    title: '선적분, 보존장, 그린 정리',
    summary: '스칼라·벡터 선적분, 선적분의 기본정리, 보존장 판정, 그린 정리.',
    concept: M`
**선적분.** 곡선 $C:\mathbf r(t)$, $a\le t\le b$.

- 스칼라: $\int_Cf\,ds=\int_a^bf(\mathbf r(t))|\mathbf r'(t)|\,dt$ (곡선 모양 철사의 질량 등). 방향 무관.
- 벡터장: $\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_CP\,dx+Q\,dy$ (힘이 한 일). 방향을 바꾸면 부호가 바뀐다.

**선적분의 기본정리.** $\mathbf F=\nabla f$이면 $\int_C\mathbf F\cdot d\mathbf r=f(\text{끝})-f(\text{시작})$. 경로와 무관하고, 닫힌 곡선이면 $0$.

**보존장 판정.** $\mathbf F=(P,Q)$가 단순연결(구멍 없는) 영역에서 $C^1$이면
$$\mathbf F\text{가 보존장 }(\exists f,\ \nabla f=\mathbf F)\iff \frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.$$
구멍이 있으면 ⇐가 깨진다 (예시 3).

**그린 정리.** $C$가 영역 $D$의 경계이고 반시계 방향이면
$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA.$$
경계를 한 바퀴 도는 순환 = 내부의 미소 회전들의 합. 넓이: $A=\frac12\oint_Cx\,dy-y\,dx$ (구적기의 원리).
`,
    proofs: [
      {
        title: '선적분의 기본정리',
        statement: M`$f$가 $C^1$이고 $C$가 $\mathbf r(a)=A$에서 $\mathbf r(b)=B$로 가는 매끄러운 곡선이면 $\int_C\nabla f\cdot d\mathbf r=f(B)-f(A)$.`,
        proof: M`
연쇄법칙으로 $\frac d{dt}f(\mathbf r(t))=\nabla f(\mathbf r(t))\cdot\mathbf r'(t)$. 따라서
$\int_a^b\nabla f(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_a^b\frac d{dt}f(\mathbf r(t))\,dt=f(\mathbf r(b))-f(\mathbf r(a))$ (1변수 미적분의 기본정리).`,
      },
      {
        title: '그린 정리 (단순한 영역)',
        statement: M`$D=\{a\le x\le b,\ g_1(x)\le y\le g_2(x)\}$이면 $\oint_CP\,dx=-\iint_D\frac{\partial P}{\partial y}\,dA$. (같은 방식으로 $\oint Q\,dy=\iint Q_x\,dA$.)`,
        proof: M`
우변: $-\int_a^b\int_{g_1}^{g_2}P_y\,dy\,dx=-\int_a^b[P(x,g_2(x))-P(x,g_1(x))]\,dx$.
좌변: 경계를 아래 곡선(왼→오), 오른쪽 수직선, 위 곡선(오→왼), 왼쪽 수직선으로 나눈다. 수직선 위에서는 $dx=0$.
아래: $\int_a^bP(x,g_1(x))dx$, 위: $-\int_a^bP(x,g_2(x))dx$. 합이 우변과 같다.
두 유형 모두인 영역에 대해 둘을 더하면 그린 정리. 일반 영역은 이런 조각들로 나누면 내부 경계의 선적분이 상쇄된다.`,
      },
    ],
    examples: [
      {
        title: '벡터장의 선적분과 지름길',
        problem: M`$\mathbf F=(y,x)$, $C:\mathbf r(t)=(t,t^2)$ ($0\le t\le1$)일 때 $\int_C\mathbf F\cdot d\mathbf r$을 직접 계산하고, 퍼텐셜로 확인하라.`,
        solution: M`
직접: $\int_0^1(t^2\cdot1+t\cdot2t)\,dt=\int_0^13t^2dt=1$.
$\mathbf F=\nabla(xy)$이므로 $f(1,1)-f(0,0)=1$ ✓. 어떤 경로든 답은 $1$.`,
      },
      {
        title: '그린 정리',
        problem: M`단위원 $C$ (반시계)에 대해 $\oint_C-y\,dx+x\,dy$를 구하여라.`,
        solution: M`$Q_x-P_y=1-(-1)=2$. $\iint_D2\,dA=2\pi$. (직접: $\mathbf r=(\cos t,\sin t)$, $\int_0^{2\pi}(\sin^2t+\cos^2t)dt=2\pi$ ✓.)`,
      },
      {
        title: '구멍이 있으면',
        problem: M`$\mathbf F=\left(\dfrac{-y}{x^2+y^2},\dfrac{x}{x^2+y^2}\right)$은 $P_y=Q_x$를 만족함을 보이고, 단위원을 따라 $\oint\mathbf F\cdot d\mathbf r$을 구하여라. 왜 모순이 아닌가?`,
        solution: M`
계산하면 $P_y=Q_x=\frac{y^2-x^2}{(x^2+y^2)^2}$. 그러나 단위원에서 $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t=1$이므로 $\oint=2\pi\ne0$.
$\mathbf F$는 원점에서 정의되지 않고, 정의역 $\mathbb R^2\setminus\{\mathbf 0\}$은 단순연결이 아니다. 국소적으로는 $\mathbf F=\nabla\theta$ (편각)이지만 $\theta$는 한 바퀴 돌면 $2\pi$ 늘어나 전역 퍼텐셜이 없다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\mathbf F=(2xy,\ x^2+3y^2)$이 보존장임을 보이고 퍼텐셜을 구한 뒤, $(0,0)$에서 $(1,2)$까지의 선적분을 구하여라.`,
        answer: M`$f=x^2y+y^3$, 값 $10$`,
        solution: M`
$P_y=2x=Q_x$. $f_x=2xy$ ⟹ $f=x^2y+h(y)$, $f_y=x^2+h'=x^2+3y^2$ ⟹ $h=y^3$.
$f(1,2)-f(0,0)=2+8=10$.`,
      },
      {
        difficulty: 1,
        problem: M`선분 $C$: $(0,0)$에서 $(1,1)$까지에 대해 $\int_C(x+y)\,ds$를 구하여라.`,
        answer: M`$\sqrt2$`,
        solution: M`$\mathbf r=(t,t)$, $|\mathbf r'|=\sqrt2$. $\int_0^12t\sqrt2\,dt=\sqrt2$.`,
      },
      {
        difficulty: 2,
        problem: M`그린 정리의 넓이 공식 $A=\frac12\oint x\,dy-y\,dx$로 타원 $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$의 넓이를 구하여라.`,
        answer: M`$\pi ab$`,
        solution: M`$x=a\cos t,\ y=b\sin t$: $x\,dy-y\,dx=(ab\cos^2t+ab\sin^2t)dt$. $\frac12\int_0^{2\pi}ab\,dt=\pi ab$.`,
      },
      {
        difficulty: 2,
        problem: M`$C$가 정사각형 $[0,1]^2$의 경계(반시계)일 때 $\oint_C(x^2-y)\,dx+(y^2+x)\,dy$를 구하여라.`,
        answer: M`$2$`,
        solution: M`$Q_x-P_y=1-(-1)=2$. $\iint2\,dA=2$. (네 변을 따로 계산하는 것보다 훨씬 빠르다.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'c-surface',
    title: '면적분, 발산 정리, 스토크스 정리',
    summary: '발산과 회전, 매개곡면과 넓이, 유속(면적분), 발산 정리, 스토크스 정리.',
    concept: M`
**발산과 회전.** $\mathbf F=(P,Q,R)$, $\nabla=(\partial_x,\partial_y,\partial_z)$.
$$\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=P_x+Q_y+R_z,\qquad \operatorname{curl}\mathbf F=\nabla\times\mathbf F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y).$$
발산 = 한 점에서 퍼져 나가는 정도(샘), 회전 = 한 점 주위로 도는 정도(소용돌이).
항등식: $\nabla\times(\nabla f)=\mathbf 0$, $\nabla\cdot(\nabla\times\mathbf F)=0$.

**매개곡면.** $\mathbf r(u,v)$. 넓이 요소 $dS=|\mathbf r_u\times\mathbf r_v|\,du\,dv$, 법선 $\mathbf n=\frac{\mathbf r_u\times\mathbf r_v}{|\mathbf r_u\times\mathbf r_v|}$.
그래프 $z=g(x,y)$이면 $dS=\sqrt{1+g_x^2+g_y^2}\,dA$.

**유속.** $\iint_S\mathbf F\cdot\mathbf n\,dS$ = 곡면을 통과하는 흐름의 양.

**발산 정리 (가우스).** 닫힌 곡면 $S$가 영역 $E$를 감싸고 $\mathbf n$이 바깥쪽이면
$$\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_E\nabla\cdot\mathbf F\,dV.$$

**스토크스 정리.** 곡면 $S$의 경계 곡선 $C$ (방향은 오른손 법칙)에 대해
$$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS.$$

> 미적분학의 기본정리, 선적분의 기본정리, 그린, 스토크스, 발산 정리는 모두 "경계에서의 적분 = 내부에서 도함수의 적분"이라는 하나의 원리(일반화된 스토크스 정리)다.
`,
    proofs: [
      {
        title: '$\\nabla\\times\\nabla f=\\mathbf 0$, $\\nabla\\cdot(\\nabla\\times\\mathbf F)=0$',
        statement: M`$C^2$인 $f$와 $\mathbf F$에 대해 $\operatorname{curl}(\nabla f)=\mathbf 0$이고 $\operatorname{div}(\operatorname{curl}\mathbf F)=0$.`,
        proof: M`
$\nabla\times\nabla f=(f_{zy}-f_{yz},\ f_{xz}-f_{zx},\ f_{yx}-f_{xy})=\mathbf 0$ (클레로).
$\nabla\cdot(\nabla\times\mathbf F)=(R_y-Q_z)_x+(P_z-R_x)_y+(Q_x-P_y)_z=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}=0$.
따름: 보존장은 회전이 없고, 회전장은 샘이 없다.`,
      },
      {
        title: '발산 정리 (직육면체)',
        statement: M`$E=[a_1,b_1]\times[a_2,b_2]\times[a_3,b_3]$, $\mathbf F=(0,0,R)$이면 $\iint_{\partial E}\mathbf F\cdot\mathbf n\,dS=\iiint_ER_z\,dV$.`,
        proof: M`
옆면 4개에서는 $\mathbf n$이 수평이라 $\mathbf F\cdot\mathbf n=0$. 윗면 ($z=b_3$, $\mathbf n=\mathbf k$)과 아랫면 ($z=a_3$, $\mathbf n=-\mathbf k$)만 남는다:
$\iint[R(x,y,b_3)-R(x,y,a_3)]\,dx\,dy=\iint\int_{a_3}^{b_3}R_z\,dz\,dx\,dy$ (1변수 기본정리).
$P,Q$ 성분도 같으므로 더하면 직육면체에서 성립. 일반 영역은 작은 상자들로 나누면 내부 면의 유속이 서로 상쇄된다.`,
      },
    ],
    examples: [
      {
        title: '구의 겉넓이',
        problem: M`$\mathbf r(\varphi,\theta)=(a\sin\varphi\cos\theta,\ a\sin\varphi\sin\theta,\ a\cos\varphi)$로 반지름 $a$인 구의 겉넓이를 구하여라.`,
        solution: M`
계산하면 $|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sin\varphi$.
$\int_0^{2\pi}\int_0^\pi a^2\sin\varphi\,d\varphi\,d\theta=4\pi a^2$.`,
      },
      {
        title: '발산 정리 확인',
        problem: M`$\mathbf F=(x,y,z)$가 반지름 $a$인 구면 밖으로 나가는 유속을 직접, 그리고 발산 정리로 구하여라.`,
        solution: M`
직접: 구면에서 $\mathbf n=\frac{(x,y,z)}a$, $\mathbf F\cdot\mathbf n=\frac{x^2+y^2+z^2}a=a$. 유속 $=a\cdot4\pi a^2=4\pi a^3$.
발산 정리: $\nabla\cdot\mathbf F=3$, $3\cdot\frac43\pi a^3=4\pi a^3$ ✓.`,
      },
      {
        title: '스토크스 정리 확인',
        problem: M`$\mathbf F=(-y,x,0)$, $S$: 위쪽 단위반구 $z=\sqrt{1-x^2-y^2}$ (법선 위쪽)에 대해 스토크스 정리를 확인하라.`,
        solution: M`
경계는 $xy$평면의 단위원(반시계): $\oint=2\pi$ (그린 단원 예시).
$\nabla\times\mathbf F=(0,0,2)$. $\iint_S(0,0,2)\cdot\mathbf n\,dS$에서 $n_z\,dS$는 $xy$평면에 사영한 넓이 요소 $dA$이므로 $=2\cdot\pi=2\pi$ ✓.
(반구 대신 원판을 써도 답이 같다 — 경계만 같으면 곡면은 상관없다.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\mathbf F=(x^2y,\ yz,\ xz^2)$의 발산과 회전을 구하여라.`,
        answer: M`$\nabla\cdot\mathbf F=2xy+z+2xz$, $\nabla\times\mathbf F=(-y,\ -z^2,\ -x^2)$`,
        solution: M`
발산: $2xy+z+2xz$.
회전: $(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=(0-y,\ 0-z^2,\ 0-x^2)$.`,
      },
      {
        difficulty: 1,
        problem: M`$\mathbf F=(yz,xz,xy)$가 보존장인지 판정하고 퍼텐셜을 구하여라.`,
        answer: M`보존장, $f=xyz$`,
        solution: M`$\nabla\times\mathbf F=(x-x,\ y-y,\ z-z)=\mathbf 0$ (공간 전체가 단순연결). $f=xyz$이면 $\nabla f=\mathbf F$.`,
      },
      {
        difficulty: 2,
        problem: M`단위정육면체 $[0,1]^3$의 표면 밖으로 나가는 $\mathbf F=(x,y^2,z)$의 유속을 구하여라.`,
        answer: M`$3$`,
        solution: M`발산 정리: $\nabla\cdot\mathbf F=2+2y$. $\iiint(2+2y)\,dV=2+2\cdot\frac12=3$. (면 6개를 따로 계산하는 것과 비교해 보자.)`,
      },
      {
        difficulty: 3,
        title: '가우스 법칙',
        problem: M`$\mathbf F=\dfrac{\mathbf r}{|\mathbf r|^3}$ (원점의 점전하가 만드는 전기장)에 대해 (1) 원점 밖에서 $\nabla\cdot\mathbf F=0$, (2) 원점 중심 구면을 통과하는 유속은 반지름과 무관하게 $4\pi$임을 보여라. 왜 발산 정리와 모순이 아닌가?`,
        solution: M`
(1) $P=\frac x{\rho^3}$이면 $P_x=\frac1{\rho^3}-\frac{3x^2}{\rho^5}$. 세 성분을 더하면 $\frac3{\rho^3}-\frac{3\rho^2}{\rho^5}=0$.
(2) 반지름 $a$인 구면에서 $\mathbf F\cdot\mathbf n=\frac1{a^2}$, 넓이 $4\pi a^2$ → $4\pi$.
$\mathbf F$는 원점에서 정의되지 않으므로 구 내부 전체에 발산 정리를 쓸 수 없다. 모든 "샘"이 원점 한 점에 몰려 있는 것 — 선적분 단원의 $\frac{(-y,x)}{x^2+y^2}$와 같은 현상.`,
      },
    ],
  },
  ],
});
})();
