(function () {
const M = String.raw;
MATH.addCourse({
  id: 'ud',
  level: '대학',
  title: '미분방정식과 편미분방정식 (ODE·PDE)',
  desc: '1·2계 상미분방정식, 라플라스 변환, 급수해·비선형 위상평면·Sturm-Liouville부터 파동·열·라플라스 편미분방정식까지 다룬다.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'd-separable',
    title: '변수분리형과 모델링',
    summary: '미분방정식의 용어, 변수분리형 풀이, 지수 성장·감쇠, 뉴턴 냉각, 로지스틱 모델, 폭발과 비유일성.',
    concept: M`
**용어.** 미지함수 $y(x)$와 그 도함수의 관계식. 가장 높은 도함수의 차수가 **계수**(order). 초기조건 $y(x_0)=y_0$이 붙으면 **초기값 문제**. 상수 $C$를 포함한 해의 족이 **일반해**.

**변수분리형.** $\dfrac{dy}{dx}=g(x)h(y)$ 꼴이면
$$\int\frac{dy}{h(y)}=\int g(x)\,dx.$$
$h(y_0)=0$인 상수해 $y\equiv y_0$를 나눗셈 과정에서 잃어버리지 않도록 따로 챙긴다.

**대표 모델.**

- 지수 성장/감쇠: $y'=ky$ ⟹ $y=y_0e^{kt}$. 방사성 붕괴, 복리, 세균 증식.
- 뉴턴 냉각: $T'=-k(T-T_{\text{주변}})$ ⟹ $T=T_{\text{주변}}+(T_0-T_{\text{주변}})e^{-kt}$.
- 로지스틱: $P'=rP\left(1-\frac PK\right)$ ⟹ $P=\dfrac{K}{1+Ae^{-rt}}$. 처음엔 지수 성장, 결국 수용력 $K$로 수렴.

**주의할 현상.**

- 해가 유한 시간에 발산할 수 있다: $y'=y^2,\ y(0)=1$ ⟹ $y=\frac1{1-x}$ ($x\to1$에서 폭발).
- 해가 유일하지 않을 수 있다: $y'=3y^{2/3},\ y(0)=0$은 $y=0$과 $y=x^3$ 둘 다 해. (언제 유일한지는 '존재와 유일성' 단원에서.)
`,
    proofs: [
      {
        title: '$y\'=ky$의 해는 $Ce^{kx}$뿐이다',
        statement: M`$y$가 $\mathbb R$에서 미분가능하고 $y'=ky$이면 어떤 상수 $C$에 대해 $y=Ce^{kx}$.`,
        proof: M`
$u(x)=y(x)e^{-kx}$라 두면 $u'=y'e^{-kx}-kye^{-kx}=(y'-ky)e^{-kx}=0$.
도함수가 $0$이므로 (평균값 정리) $u$는 상수 $C$. 따라서 $y=Ce^{kx}$.
(변수분리로 $\frac{dy}y=k\,dx$를 하면 $y\ne0$을 가정하게 되는데, 이 증명은 그런 가정이 없다.)`,
      },
      {
        title: '변수분리법의 정당화',
        statement: M`$h$가 연속이고 $h(y)\ne0$인 구간에서, $H'(y)=\frac1{h(y)}$, $G'(x)=g(x)$이면 $y'=g(x)h(y)$의 해는 정확히 $H(y)=G(x)+C$를 만족하는 함수들이다.`,
        proof: M`
($\Rightarrow$) $y$가 해이면 $\frac d{dx}H(y(x))=H'(y)y'=\frac{y'}{h(y)}=g(x)=G'(x)$. 도함수가 같으므로 $H(y)=G(x)+C$.
($\Leftarrow$) $H(y(x))=G(x)+C$를 미분하면 $\frac{y'}{h(y)}=g(x)$.
"$dy$와 $dx$를 양변으로 옮기는" 형식적 조작은 결국 연쇄법칙을 쓴 것이다.`,
      },
    ],
    examples: [
      {
        title: '뉴턴 냉각',
        problem: M`실온 $20^\circ$인 방에서 $90^\circ$인 커피가 $10$분 뒤 $60^\circ$가 되었다. $30^\circ$가 되는 것은 처음부터 몇 분 뒤인가?`,
        solution: M`
$T-20=70e^{-kt}$. $t=10$: $40=70e^{-10k}$ ⟹ $k=\frac{\ln(7/4)}{10}$.
$10=70e^{-kt}$ ⟹ $t=\frac{\ln7}{k}=10\cdot\frac{\ln7}{\ln(7/4)}\approx10\cdot\frac{1.946}{0.560}\approx34.8$분.`,
      },
      {
        title: '로지스틱 방정식 풀기',
        problem: M`$P'=rP\left(1-\frac PK\right)$, $P(0)=P_0$ ($0<P_0<K$)를 풀어라.`,
        solution: M`
분리: $\int\frac{K\,dP}{P(K-P)}=\int r\,dt$. 부분분수 $\frac{K}{P(K-P)}=\frac1P+\frac1{K-P}$.
$\ln\frac{P}{K-P}=rt+c$ ⟹ $\frac P{K-P}=Be^{rt}$, $B=\frac{P_0}{K-P_0}$.
$P$에 대해 풀면 $P=\dfrac{K}{1+Ae^{-rt}}$, $A=\frac{K-P_0}{P_0}$. $t\to\infty$이면 $P\to K$.`,
      },
      {
        title: '폭발하는 해',
        problem: M`$y'=y^2$, $y(0)=1$을 풀고 해가 정의되는 최대 구간을 구하여라.`,
        solution: M`
$-\frac1y=x+C$, $y(0)=1$에서 $C=-1$. $y=\frac1{1-x}$.
초기점 $x=0$을 포함하는 최대 구간은 $(-\infty,1)$. $f(y)=y^2$은 아주 매끄러운데도 해가 유한 시간에 무한대로 간다 — 비선형 방정식에서는 흔한 일.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$y'=xy$, $y(0)=2$를 풀어라.`,
        answer: M`$y=2e^{x^2/2}$`,
        solution: M`$\ln|y|=\frac{x^2}2+C$, $y=Ae^{x^2/2}$, $A=2$.`,
      },
      {
        difficulty: 1,
        problem: M`탄소-14의 반감기는 약 $5730$년이다. 어떤 유물에 처음 양의 $25\%$가 남아 있다면 몇 년 전 것인가?`,
        answer: M`약 $11460$년`,
        solution: M`$25\%=\left(\frac12\right)^2$이므로 반감기 두 번, $2\times5730=11460$년. (일반적으로 $t=\frac{5730}{\ln2}\ln\frac{1}{0.25}$.)`,
      },
      {
        difficulty: 2,
        problem: M`$P'=0.5P\left(1-\frac P{100}\right)$, $P(0)=10$. $P=50$이 되는 시각은?`,
        answer: M`$t=2\ln9\approx4.39$`,
        solution: M`
$A=\frac{100-10}{10}=9$, $P=\frac{100}{1+9e^{-t/2}}$. $P=50$ ⟺ $9e^{-t/2}=1$ ⟺ $t=2\ln9$.`,
      },
      {
        difficulty: 2,
        problem: M`$y'=1+y^2$, $y(0)=0$을 풀어라. 해는 어디까지 존재하는가?`,
        answer: M`$y=\tan x$, $\left(-\frac\pi2,\frac\pi2\right)$`,
        solution: M`$\arctan y=x+C$, $C=0$. $y=\tan x$는 $x=\pm\frac\pi2$에서 발산.`,
      },
      {
        difficulty: 3,
        problem: M`$y'=3y^{2/3}$, $y(0)=0$의 해가 무한히 많음을 보여라.`,
        hint: M`잠시 $0$에 머물다가 출발하는 해를 생각하자.`,
        solution: M`
임의의 $a\ge0$에 대해 $y_a(x)=0$ ($x\le a$), $y_a(x)=(x-a)^3$ ($x>a$).
$x>a$에서 $y_a'=3(x-a)^2=3\left((x-a)^3\right)^{2/3}$ ✓, $x<a$에서 $0=0$ ✓, $x=a$에서 양쪽 도함수가 $0$으로 같아 미분가능.
$f(y)=3y^{2/3}$이 $y=0$에서 립시츠가 아니기 때문에 생기는 현상.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-linear1',
    title: '1계 선형 방정식과 적분인자',
    summary: '$y\'+p(x)y=q(x)$의 적분인자 풀이, 해의 구조, 혼합 문제와 RL 회로, 베르누이 방정식.',
    concept: M`
**1계 선형 방정식.** $y'+p(x)y=q(x)$.

**적분인자.** $\mu(x)=e^{\int p\,dx}$를 곱하면 좌변이 곱의 미분이 된다:
$$(\mu y)'=\mu q\quad\Longrightarrow\quad y=\frac1\mu\left(\int\mu q\,dx+C\right).$$

**해의 구조.** 일반해 $=$ (특수해 하나) $+$ (동차방정식 $y'+py=0$의 일반해 $Ce^{-\int p}$).
선형대수의 "연립방정식의 해 = 특수해 + 영공간"과 같은 구조다. 2계 선형 방정식에서도 그대로 반복된다.

**응용.**

- 혼합 문제: (소금의 양)$'$ = (들어오는 속도) − (나가는 속도), 나가는 속도 = 농도 × 유출량.
- RL 회로: $LI'+RI=E$.

**베르누이 방정식.** $y'+p(x)y=q(x)y^n$ ($n\ne0,1$). $v=y^{1-n}$으로 바꾸면 $v$에 관한 선형 방정식
$$v'+(1-n)p\,v=(1-n)q.$$

**동차형.** $y'=F\!\left(\frac yx\right)$이면 $v=\frac yx$ ($y=xv$, $y'=v+xv'$)로 변수분리형이 된다.
`,
    proofs: [
      {
        title: '적분인자 공식',
        statement: M`$p,q$가 구간 $I$에서 연속이면 $y'+py=q$, $y(x_0)=y_0$의 해는 $I$ 전체에서 유일하게 존재하고, $\mu=e^{\int_{x_0}^xp}$에 대해 $y=\frac1\mu\left(y_0+\int_{x_0}^x\mu q\right)$.`,
        proof: M`
$\mu'=p\mu$, $\mu>0$. 임의의 해 $y$에 대해 $(\mu y)'=\mu y'+p\mu y=\mu(y'+py)=\mu q$.
양변을 $x_0$부터 적분하면 $\mu(x)y(x)-1\cdot y_0=\int_{x_0}^x\mu q$. 따라서 해는 반드시 이 공식의 꼴이다(유일성).
역으로 이 공식으로 정의한 $y$는 위 계산을 거꾸로 하면 방정식을 만족한다(존재). 비선형과 달리 폭발 없이 $I$ 전체에서 존재한다.`,
      },
      {
        title: '해의 구조 (중첩)',
        statement: M`$y_p$가 $y'+py=q$의 한 해이면, 모든 해는 $y=y_p+y_h$ ($y_h$는 $y'+py=0$의 해) 꼴이다.`,
        proof: M`
$L[y]=y'+py$는 선형: $L[ay+bz]=aL[y]+bL[z]$.
$y$가 해이면 $L[y-y_p]=q-q=0$이므로 $y-y_p$는 동차해. 역으로 $L[y_p+y_h]=q+0=q$.`,
      },
    ],
    examples: [
      {
        title: '기본 적분인자',
        problem: M`$y'+2y=e^x$의 일반해를 구하여라.`,
        solution: M`
$\mu=e^{2x}$. $(e^{2x}y)'=e^{3x}$ ⟹ $e^{2x}y=\frac13e^{3x}+C$ ⟹ $y=\frac13e^x+Ce^{-2x}$.
($\frac13e^x$가 특수해, $Ce^{-2x}$가 동차해.)`,
      },
      {
        title: '혼합 문제',
        problem: M`$100$L의 맹물이 든 탱크에 소금물($0.5$g/L)이 분당 $2$L로 들어오고, 잘 섞인 물이 분당 $2$L로 나간다. $t$분 뒤 소금의 양 $x(t)$는?`,
        solution: M`
들어옴: $2\times0.5=1$g/분. 나감: $\frac{x}{100}\times2=\frac x{50}$g/분.
$x'+\frac x{50}=1$, $x(0)=0$. $\mu=e^{t/50}$: $x=50+Ce^{-t/50}$, $C=-50$.
$x=50\left(1-e^{-t/50}\right)$ → 장기적으로 $50$g (농도 $0.5$g/L, 유입 농도와 같다).`,
      },
      {
        title: '베르누이',
        problem: M`$y'+y=y^2$을 풀어라.`,
        solution: M`
$n=2$, $v=y^{-1}$. $v'=-y^{-2}y'=-y^{-2}(y^2-y)=-1+v$ ⟹ $v'-v=-1$.
$v=1+Ce^x$이므로 $y=\dfrac1{1+Ce^x}$ (그리고 상수해 $y=0$). — 로지스틱 방정식과 같은 꼴.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$y'-y=x$, $y(0)=0$을 풀어라.`,
        answer: M`$y=e^x-x-1$`,
        solution: M`
$\mu=e^{-x}$. $(e^{-x}y)'=xe^{-x}$, $\int xe^{-x}dx=-(x+1)e^{-x}$.
$y=-(x+1)+Ce^x$, $C=1$.`,
      },
      {
        difficulty: 1,
        problem: M`$x>0$에서 $y'+\frac yx=x^2$의 일반해를 구하여라.`,
        answer: M`$y=\dfrac{x^3}4+\dfrac Cx$`,
        solution: M`$\mu=e^{\ln x}=x$. $(xy)'=x^3$ ⟹ $xy=\frac{x^4}4+C$.`,
      },
      {
        difficulty: 2,
        problem: M`RL 회로 $LI'+RI=E$ ($L,R,E$ 상수), $I(0)=0$을 풀고 $t\to\infty$일 때의 전류를 구하여라.`,
        answer: M`$I=\dfrac ER\left(1-e^{-Rt/L}\right)\to\dfrac ER$`,
        solution: M`$I'+\frac RLI=\frac EL$. 상수 특수해 $\frac ER$, 동차해 $Ce^{-Rt/L}$. $I(0)=0$에서 $C=-\frac ER$. 시상수는 $\frac LR$.`,
      },
      {
        difficulty: 2,
        problem: M`$xy'-2y=x^3$, $y(1)=0$ ($x>0$)을 풀어라.`,
        answer: M`$y=x^3-x^2$`,
        solution: M`$y'-\frac2xy=x^2$, $\mu=x^{-2}$. $\left(\frac y{x^2}\right)'=1$ ⟹ $y=x^3+Cx^2$, $C=-1$.`,
      },
      {
        difficulty: 3,
        problem: M`동차형 $y'=\dfrac{x+y}{x}$ ($x>0$)를 $v=\frac yx$로 풀고, 같은 식을 선형 방정식으로도 풀어 비교하라.`,
        answer: M`$y=x\ln x+Cx$`,
        solution: M`
$v+xv'=1+v$ ⟹ $v'=\frac1x$ ⟹ $v=\ln x+C$ ⟹ $y=x\ln x+Cx$.
선형으로: $y'-\frac yx=1$, $\mu=\frac1x$, $\left(\frac yx\right)'=\frac1x$ — 같은 결과.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-exact',
    title: '완전방정식과 적분인자',
    summary: '$M\\,dx+N\\,dy=0$의 완전성 판정, 퍼텐셜 함수 찾기, $x$만 또는 $y$만의 적분인자.',
    concept: M`
**완전방정식.** $M(x,y)\,dx+N(x,y)\,dy=0$에서 $F_x=M,\ F_y=N$인 $F$가 있으면, 해는 등위선
$$F(x,y)=C.$$
($y=y(x)$가 해이면 $\frac{d}{dx}F(x,y(x))=M+Ny'=0$.)

**판정.** 직사각형(단순연결) 영역에서 $M,N$이 $C^1$이면
$$\text{완전}\iff\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$
벡터 미적분의 "보존장 판정"과 같은 내용이다: $(M,N)$이 보존장이고 $F$가 그 퍼텐셜.

**$F$ 찾기.** $F=\int M\,dx+h(y)$로 두고, $F_y=N$에서 $h'(y)$를 정한다. ($h'$에 $x$가 남으면 계산 실수다.)

**적분인자.** 완전이 아니면 $\mu$를 곱해 완전하게 만든다. 일반적으로 찾기 어렵지만 다음 두 경우는 쉽다.

- $\dfrac{M_y-N_x}{N}$이 $x$만의 함수 $g(x)$이면 $\mu=e^{\int g\,dx}$.
- $\dfrac{N_x-M_y}{M}$이 $y$만의 함수 $h(y)$이면 $\mu=e^{\int h\,dy}$.

1계 선형 방정식의 적분인자 $e^{\int p}$는 첫째 경우의 특별한 예다.
`,
    proofs: [
      {
        title: '완전성 판정 (충분조건)',
        statement: M`직사각형 $R$에서 $M,N\in C^1$, $M_y=N_x$이면 $F_x=M,\ F_y=N$인 $F$가 존재한다.`,
        proof: M`
$(x_0,y_0)\in R$을 고정하고 $F(x,y)=\int_{x_0}^xM(t,y)\,dt+\int_{y_0}^yN(x_0,s)\,ds$로 정의.
$F_x=M(x,y)$ (미적분 기본정리).
$F_y=\int_{x_0}^xM_y(t,y)\,dt+N(x_0,y)=\int_{x_0}^xN_x(t,y)\,dt+N(x_0,y)=N(x,y)-N(x_0,y)+N(x_0,y)=N$.
(적분 기호 안 미분은 $M_y$의 연속성으로 정당화된다.) 필요조건 $M_y=F_{xy}=F_{yx}=N_x$는 클레로 정리.`,
      },
      {
        title: '$x$만의 적분인자',
        statement: M`$\dfrac{M_y-N_x}{N}=g(x)$이면 $\mu=e^{\int g\,dx}$를 곱한 방정식은 완전하다.`,
        proof: M`
$\mu=\mu(x)$이므로 $(\mu M)_y=\mu M_y$, $(\mu N)_x=\mu'N+\mu N_x=\mu gN+\mu N_x$.
$gN=M_y-N_x$이므로 $(\mu N)_x=\mu(M_y-N_x)+\mu N_x=\mu M_y=(\mu M)_y$.`,
      },
    ],
    examples: [
      {
        title: '완전방정식',
        problem: M`$(2xy+3)\,dx+(x^2-1)\,dy=0$을 풀어라.`,
        solution: M`
$M_y=2x=N_x$ → 완전. $F=\int(2xy+3)dx=x^2y+3x+h(y)$.
$F_y=x^2+h'(y)=x^2-1$ ⟹ $h=-y$. 해: $x^2y+3x-y=C$ (즉 $y=\frac{C-3x}{x^2-1}$).`,
      },
      {
        title: '$x$만의 적분인자',
        problem: M`$(3xy+y^2)\,dx+(x^2+xy)\,dy=0$을 풀어라.`,
        solution: M`
$M_y=3x+2y$, $N_x=2x+y$. $\frac{M_y-N_x}{N}=\frac{x+y}{x(x+y)}=\frac1x$ ⟹ $\mu=x$.
$(3x^2y+xy^2)dx+(x^3+x^2y)dy=0$: $F=x^3y+\frac12x^2y^2$. ($F_y=x^3+x^2y$ ✓)
해: $x^3y+\frac12x^2y^2=C$.`,
      },
      {
        title: '$y$만의 적분인자',
        problem: M`$y\,dx+(2x-ye^y)\,dy=0$을 풀어라.`,
        solution: M`
$M_y=1$, $N_x=2$. $\frac{N_x-M_y}{M}=\frac1y$ ⟹ $\mu=y$.
$y^2dx+(2xy-y^2e^y)dy=0$: $F=xy^2+h(y)$, $F_y=2xy+h'=2xy-y^2e^y$.
$h=-\int y^2e^ydy=-(y^2-2y+2)e^y$. 해: $xy^2-(y^2-2y+2)e^y=C$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$(2x+y)\,dx+(x+2y)\,dy=0$을 풀어라.`,
        answer: M`$x^2+xy+y^2=C$`,
        solution: M`$M_y=1=N_x$. $F=x^2+xy+h(y)$, $F_y=x+h'=x+2y$ ⟹ $h=y^2$. (해 곡선은 타원들이다.)`,
      },
      {
        difficulty: 1,
        problem: M`$(y\cos x+2xe^y)\,dx+(\sin x+x^2e^y-1)\,dy=0$을 풀어라.`,
        answer: M`$y\sin x+x^2e^y-y=C$`,
        solution: M`$M_y=\cos x+2xe^y=N_x$. $F=y\sin x+x^2e^y+h(y)$, $F_y=\sin x+x^2e^y+h'$ ⟹ $h'=-1$.`,
      },
      {
        difficulty: 2,
        problem: M`1계 선형 방정식 $y'+p(x)y=q(x)$를 $(py-q)\,dx+dy=0$으로 쓰고, $x$만의 적분인자를 구하면 $e^{\int p\,dx}$임을 보여라.`,
        solution: M`$M=py-q$, $N=1$. $\frac{M_y-N_x}{N}=p(x)$ — $x$만의 함수. 따라서 $\mu=e^{\int p}$. 선형 방정식의 적분인자는 완전방정식 이론의 특수한 경우다.`,
      },
      {
        difficulty: 2,
        problem: M`$(x^2+y^2+x)\,dx+xy\,dy=0$을 풀어라.`,
        hint: M`$\frac{M_y-N_x}{N}$을 계산해 보자.`,
        answer: M`$\dfrac{x^4}4+\dfrac{x^2y^2}2+\dfrac{x^3}3=C$`,
        solution: M`
$M_y=2y$, $N_x=y$. $\frac{2y-y}{xy}=\frac1x$ ⟹ $\mu=x$.
$(x^3+xy^2+x^2)dx+x^2y\,dy=0$: $F=\frac{x^4}4+\frac{x^2y^2}2+\frac{x^3}3$, $F_y=x^2y$ ✓.`,
      },
      {
        difficulty: 3,
        problem: M`$-y\,dx+x\,dy=0$은 완전이 아니다. $\mu=\frac1{x^2}$, $\frac1{y^2}$, $\frac1{x^2+y^2}$이 모두 적분인자임을 보이고 각각의 해를 비교하라.`,
        solution: M`
$\frac1{x^2}$: $-\frac y{x^2}dx+\frac1xdy=d\!\left(\frac yx\right)$ → $\frac yx=C$.
$\frac1{y^2}$: $d\!\left(-\frac xy\right)$ → $\frac xy=C$.
$\frac1{x^2+y^2}$: $d\!\left(\arctan\frac yx\right)$ (편각 $\theta$) → $\theta=C$.
셋 다 "원점을 지나는 직선"이라는 같은 해 곡선을 준다. 적분인자는 유일하지 않다. (셋째는 벡터 미적분의 $\frac{(-y,x)}{x^2+y^2}$ 예와 같은 장이다.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-const',
    title: '2계 상수계수 선형 방정식',
    summary: '해공간이 2차원인 이유, 특성방정식(서로 다른 실근·중근·복소근), 론스키안, 감쇠 진동.',
    concept: M`
**2계 선형 동차.** $y''+p(x)y'+q(x)y=0$. 해들의 집합은 **2차원 벡터공간**이다 (존재·유일성 정리 + 선형성). 그래서 일차독립인 해 두 개 $y_1,y_2$를 찾으면 일반해는 $c_1y_1+c_2y_2$.

**론스키안.** $W(y_1,y_2)=y_1y_2'-y_1'y_2$. 두 해에 대해 $W\ne0$ (한 점에서라도) ⟺ 일차독립.

**상수계수.** $ay''+by'+cy=0$에 $y=e^{rx}$를 넣으면 특성방정식 $ar^2+br+c=0$.

- 서로 다른 실근 $r_1,r_2$: $y=c_1e^{r_1x}+c_2e^{r_2x}$
- 중근 $r$: $y=(c_1+c_2x)e^{rx}$
- 복소근 $\alpha\pm\beta i$: $y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)$ (오일러 공식 $e^{i\theta}=\cos\theta+i\sin\theta$의 실수부·허수부)

**용수철-질량계.** $my''+cy'+ky=0$.

- $c=0$: 단순조화진동, 각진동수 $\omega_0=\sqrt{k/m}$
- $c^2<4mk$: 부족감쇠 (진동하며 감쇠)
- $c^2=4mk$: 임계감쇠 (가장 빨리 평형으로)
- $c^2>4mk$: 과감쇠 (진동 없이 감쇠)

**오일러-코시 방정식.** $x^2y''+axy'+by=0$은 $y=x^r$을 넣어 $r(r-1)+ar+b=0$으로 푼다.
`,
    proofs: [
      {
        title: '중근일 때 $xe^{rx}$도 해',
        statement: M`$L[y]=y''+by'+cy$의 특성다항식 $p(r)=r^2+br+c$가 중근 $r_0$을 가지면 $xe^{r_0x}$는 $L[y]=0$의 해이다.`,
        proof: M`
모든 $r$에 대해 $L[e^{rx}]=p(r)e^{rx}$. 양변을 $r$로 미분한다. $L$은 $x$에 대한 미분이므로 $r$에 대한 미분과 교환된다:
$$L[xe^{rx}]=\frac{\partial}{\partial r}L[e^{rx}]=p'(r)e^{rx}+xp(r)e^{rx}.$$
중근이면 $p(r_0)=p'(r_0)=0$이므로 $L[xe^{r_0x}]=0$.
$e^{r_0x}$와 $xe^{r_0x}$의 론스키안은 $e^{2r_0x}\ne0$이므로 일차독립.`,
      },
      {
        title: '아벨 공식',
        statement: M`$y_1,y_2$가 $y''+p(x)y'+q(x)y=0$의 해이면 $W(x)=W(x_0)e^{-\int_{x_0}^xp}$. 따라서 $W$는 항상 $0$이거나 결코 $0$이 아니다.`,
        proof: M`
$W'=y_1y_2''-y_1''y_2$. $y_i''=-py_i'-qy_i$를 대입하면
$W'=y_1(-py_2'-qy_2)-(-py_1'-qy_1)y_2=-p(y_1y_2'-y_1'y_2)=-pW$.
1계 선형 방정식이므로 $W=W(x_0)e^{-\int p}$. 지수함수는 $0$이 아니다.`,
      },
    ],
    examples: [
      {
        title: '서로 다른 실근',
        problem: M`$y''-3y'+2y=0$, $y(0)=0$, $y'(0)=1$을 풀어라.`,
        solution: M`
$r^2-3r+2=0$, $r=1,2$. $y=Ae^x+Be^{2x}$.
$A+B=0$, $A+2B=1$ ⟹ $B=1,\ A=-1$. $y=e^{2x}-e^x$.`,
      },
      {
        title: '복소근: 감쇠 진동',
        problem: M`$y''+2y'+5y=0$, $y(0)=1$, $y'(0)=-1$을 풀어라.`,
        solution: M`
$r=-1\pm2i$. $y=e^{-x}(A\cos2x+B\sin2x)$. $y(0)=A=1$.
$y'(0)=-A+2B=-1$ ⟹ $B=0$. $y=e^{-x}\cos2x$ — 진폭 $e^{-x}$로 줄어드는 진동.`,
      },
      {
        title: '오일러-코시',
        problem: M`$x>0$에서 $x^2y''-2xy'+2y=0$의 일반해를 구하여라.`,
        solution: M`$y=x^r$: $r(r-1)-2r+2=r^2-3r+2=0$, $r=1,2$. $y=c_1x+c_2x^2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $y''+4y'+4y=0$, (2) $y''-y=0$의 일반해를 구하여라.`,
        answer: M`(1) $(c_1+c_2x)e^{-2x}$, (2) $c_1e^x+c_2e^{-x}$ (또는 $c_1\cosh x+c_2\sinh x$)`,
        solution: M`(1) $(r+2)^2=0$, 중근. (2) $r=\pm1$.`,
      },
      {
        difficulty: 1,
        problem: M`$y''+9y=0$, $y(0)=1$, $y'(0)=3$을 풀고 진폭을 구하여라.`,
        answer: M`$y=\cos3x+\sin3x=\sqrt2\sin\left(3x+\frac\pi4\right)$, 진폭 $\sqrt2$`,
        solution: M`$y=A\cos3x+B\sin3x$, $A=1$, $3B=3$.`,
      },
      {
        difficulty: 2,
        problem: M`$y''+cy'+4y=0$ ($c\ge0$)이 진동하지 않는 $c$의 범위와 임계감쇠 값을 구하여라.`,
        answer: M`$c\ge4$, 임계감쇠 $c=4$`,
        solution: M`판별식 $c^2-16\ge0$이면 실근(진동 없음). $c=4$에서 중근 $r=-2$.`,
      },
      {
        difficulty: 2,
        problem: M`$e^x$와 $e^{2x}$의 론스키안을 구하고, 이 둘을 해로 갖는 상수계수 방정식을 구하여라.`,
        answer: M`$W=e^{3x}$, $y''-3y'+2y=0$`,
        solution: M`$W=e^x\cdot2e^{2x}-e^x\cdot e^{2x}=e^{3x}$. 특성근이 $1,2$이므로 $(r-1)(r-2)=r^2-3r+2$.`,
      },
      {
        difficulty: 3,
        problem: M`$y_1=x$가 $x^2y''-x(x+2)y'+(x+2)y=0$ ($x>0$)의 해임을 확인하고, $y=xv$로 두어 둘째 해를 구하여라 (계수 낮추기).`,
        answer: M`$y_2=xe^x$`,
        solution: M`
확인: $0-x(x+2)+(x+2)x=0$ ✓.
$y=xv$: $y'=v+xv'$, $y''=2v'+xv''$. 대입하면 $x^3v''+(2x^2-x^2(x+2))v'+(\cdots)v$; $v$의 계수는 $y_1$이 해이므로 $0$.
$x^3v''-x^3v'=0$ ⟹ $v''=v'$ ⟹ $v'=e^x$, $v=e^x$. $y_2=xe^x$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-nonhom',
    title: '비동차 방정식: 미정계수법과 매개변수변환법',
    summary: '일반해 = 특수해 + 동차해, 미정계수법과 공명, 매개변수변환법, 강제진동.',
    concept: M`
**구조.** $y''+py'+qy=g(x)$의 일반해 $=y_p+c_1y_1+c_2y_2$.

**미정계수법** (상수계수, $g$가 다항식·지수·사인·코사인과 그 곱일 때). $g$와 같은 꼴로 $y_p$를 추측한다.

| $g(x)$ | $y_p$의 추측 |
|---|---|
| $n$차 다항식 | $n$차 다항식 |
| $e^{ax}$ | $Ae^{ax}$ |
| $\cos bx$ 또는 $\sin bx$ | $A\cos bx+B\sin bx$ |

**수정 규칙:** 추측이 동차해와 겹치면 $x$를 곱한다(겹치지 않을 때까지, 최대 $x^2$).

**공명.** $y''+\omega^2y=\cos\omega x$처럼 외력의 진동수가 고유진동수와 같으면 $y_p=\frac{x}{2\omega}\sin\omega x$ — 진폭이 한없이 커진다.

**매개변수변환법** (어떤 $g$에도, 계수가 상수가 아니어도). 동차해 $y_1,y_2$를 알 때 $y_p=u_1y_1+u_2y_2$,
$$u_1'=-\frac{y_2g}{W},\qquad u_2'=\frac{y_1g}{W}.$$
`,
    proofs: [
      {
        title: '매개변수변환 공식',
        statement: M`$y_1,y_2$가 $y''+py'+qy=0$의 일차독립인 해이고 $W=y_1y_2'-y_1'y_2$일 때, 위 공식의 $u_1,u_2$에 대해 $y_p=u_1y_1+u_2y_2$는 $y''+py'+qy=g$의 해이다.`,
        proof: M`
$u_1,u_2$에 조건 $u_1'y_1+u_2'y_2=0$ ($\ast$)을 추가로 요구한다. 그러면 $y_p'=u_1y_1'+u_2y_2'$.
$y_p''=u_1y_1''+u_2y_2''+u_1'y_1'+u_2'y_2'$.
대입: $y_p''+py_p'+qy_p=u_1(y_1''+py_1'+qy_1)+u_2(\cdots)+u_1'y_1'+u_2'y_2'=u_1'y_1'+u_2'y_2'$.
따라서 $u_1'y_1'+u_2'y_2'=g$ ($\ast\ast$)이면 된다. ($\ast$),($\ast\ast$)는 $u_1',u_2'$에 대한 연립방정식이고, 계수행렬의 행렬식이 $W\ne0$이므로 크라메르 공식으로 위 공식이 나온다.`,
      },
      {
        title: '공명 해',
        statement: M`$y''+y=\cos x$의 한 특수해는 $\frac x2\sin x$이다.`,
        proof: M`
$A\cos x+B\sin x$는 동차해라서 대입하면 $0$이 된다. 그래서 $x$를 곱한 $y_p=x(A\cos x+B\sin x)$로 추측.
$y_p''+y_p=2(-A\sin x+B\cos x)$ (계산하면 $x$가 붙은 항은 상쇄된다). $=\cos x$ ⟹ $A=0$, $B=\frac12$.
검산: $y=\frac x2\sin x$, $y''=\cos x-\frac x2\sin x$, $y''+y=\cos x$ ✓.`,
      },
    ],
    examples: [
      {
        title: '미정계수법: 다항식',
        problem: M`$y''+4y=8x^2$, $y(0)=0$, $y'(0)=0$을 풀어라.`,
        solution: M`
$y_p=Ax^2+Bx+C$: $2A+4(Ax^2+Bx+C)=8x^2$ ⟹ $A=2$, $B=0$, $2A+4C=0$, $C=-1$.
$y=c_1\cos2x+c_2\sin2x+2x^2-1$. $y(0)=c_1-1=0$, $y'(0)=2c_2=0$.
$y=\cos2x+2x^2-1$.`,
      },
      {
        title: '공명',
        problem: M`$y''+y=\cos x$, $y(0)=0$, $y'(0)=0$을 풀고 해의 모양을 설명하라.`,
        solution: M`
일반해 $c_1\cos x+c_2\sin x+\frac x2\sin x$. $y(0)=c_1=0$, $y'(0)=c_2=0$.
$y=\frac x2\sin x$ — 진동하면서 진폭이 $\frac x2$로 선형 증가. 다리나 건물이 고유진동수에 맞는 외력에 무너지는 원리의 단순 모형.`,
      },
      {
        title: '매개변수변환법',
        problem: M`$y''+y=\sec x$ ($|x|<\frac\pi2$)를 풀어라.`,
        solution: M`
$\sec x$는 미정계수법이 안 되는 꼴. $y_1=\cos x$, $y_2=\sin x$, $W=1$.
$u_1'=-\sin x\sec x=-\tan x$ ⟹ $u_1=\ln\cos x$. $u_2'=\cos x\sec x=1$ ⟹ $u_2=x$.
$y=c_1\cos x+c_2\sin x+\cos x\ln\cos x+x\sin x$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$y''-y'-2y=4x$의 일반해를 구하여라.`,
        answer: M`$y=c_1e^{2x}+c_2e^{-x}-2x+1$`,
        solution: M`$y_p=Ax+B$: $-A-2Ax-2B=4x$ ⟹ $A=-2$, $2-2B=0$, $B=1$.`,
      },
      {
        difficulty: 2,
        problem: M`$y''-3y'+2y=e^x$의 특수해를 구하여라.`,
        hint: M`$e^x$는 동차해다.`,
        answer: M`$y_p=-xe^x$`,
        solution: M`
$y_p=Axe^x$: $y'=A(1+x)e^x$, $y''=A(2+x)e^x$.
$A[(2+x)-3(1+x)+2x]e^x=-Ae^x=e^x$ ⟹ $A=-1$.`,
      },
      {
        difficulty: 2,
        problem: M`$\omega\ne\omega_0$일 때 $y''+\omega_0^2y=\cos\omega x$의 특수해를 구하고, $\omega\to\omega_0$일 때 어떻게 되는지 말하라.`,
        answer: M`$y_p=\dfrac{\cos\omega x}{\omega_0^2-\omega^2}$`,
        solution: M`
$y_p=A\cos\omega x$: $(\omega_0^2-\omega^2)A=1$. (사인 항은 필요 없다 — 감쇠항 $y'$이 없기 때문.)
$\omega\to\omega_0$이면 진폭 $\frac1{|\omega_0^2-\omega^2|}\to\infty$ — 공명.`,
      },
      {
        difficulty: 3,
        problem: M`매개변수변환법으로 $y''+y=\tan x$ ($|x|<\frac\pi2$)의 특수해를 구하여라.`,
        answer: M`$y_p=-\cos x\ln(\sec x+\tan x)$`,
        solution: M`
$u_1'=-\sin x\tan x=-\frac{1-\cos^2x}{\cos x}=-\sec x+\cos x$ ⟹ $u_1=-\ln(\sec x+\tan x)+\sin x$.
$u_2'=\cos x\tan x=\sin x$ ⟹ $u_2=-\cos x$.
$y_p=\cos x(-\ln(\sec x+\tan x)+\sin x)-\sin x\cos x=-\cos x\ln(\sec x+\tan x)$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-system',
    title: '연립 선형 방정식과 행렬지수',
    summary: '$\\mathbf x\'=A\\mathbf x$를 고유값으로 풀기, 행렬지수 $e^{At}$, 평형점의 분류(안장·마디·나선·중심).',
    concept: M`
**연립 1계 선형.** $\mathbf x'=A\mathbf x$ ($A$는 $n\times n$ 상수행렬). 고계 방정식도 이 꼴로 바꿀 수 있다: $y''+py'+qy=0$은 $x_1=y,\ x_2=y'$로
$$\mathbf x'=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\mathbf x.$$
이 행렬의 특성다항식이 $r^2+pr+q$ — 앞 단원의 특성방정식과 같다.

**고유값 풀이.** $A\mathbf v=\lambda\mathbf v$이면 $\mathbf x=e^{\lambda t}\mathbf v$가 해. $A$가 일차독립인 고유벡터 $n$개를 가지면
$$\mathbf x=c_1e^{\lambda_1t}\mathbf v_1+\cdots+c_ne^{\lambda_nt}\mathbf v_n.$$
복소 고유값 $\alpha\pm\beta i$이면 복소해의 실수부·허수부를 쓴다.

**행렬지수.** $e^{At}=\sum_{k\ge0}\frac{(At)^k}{k!}$. $\frac{d}{dt}e^{At}=Ae^{At}$이므로 $\mathbf x(t)=e^{At}\mathbf x(0)$이 초기값 문제의 해.
$A=PDP^{-1}$ (대각화)이면 $e^{At}=Pe^{Dt}P^{-1}$, $e^{Dt}=\operatorname{diag}(e^{\lambda_it})$.

**평면에서 평형점 $\mathbf 0$의 분류.** $\tau=\operatorname{tr}A$, $\Delta=\det A$.

- $\Delta<0$: 안장점 (불안정)
- $\Delta>0$, $\tau^2\ge4\Delta$: 마디 ($\tau<0$ 안정, $\tau>0$ 불안정)
- $\Delta>0$, $\tau^2<4\Delta$: 나선 ($\tau<0$ 안정, $\tau>0$ 불안정), $\tau=0$이면 중심 (닫힌 궤도)
`,
    proofs: [
      {
        title: '고유벡터 해',
        statement: M`$A\mathbf v=\lambda\mathbf v$이면 $\mathbf x(t)=e^{\lambda t}\mathbf v$는 $\mathbf x'=A\mathbf x$의 해이다.`,
        proof: M`$\mathbf x'=\lambda e^{\lambda t}\mathbf v=e^{\lambda t}(A\mathbf v)=A(e^{\lambda t}\mathbf v)=A\mathbf x$.`,
      },
      {
        title: '대각화와 행렬지수',
        statement: M`$A=PDP^{-1}$이면 $e^{At}=Pe^{Dt}P^{-1}$.`,
        proof: M`
$(PDP^{-1})^k=PD^kP^{-1}$ (가운데 $P^{-1}P$가 상쇄). 따라서
$e^{At}=\sum\frac{t^k}{k!}PD^kP^{-1}=P\left(\sum\frac{t^kD^k}{k!}\right)P^{-1}=Pe^{Dt}P^{-1}$.
대각행렬의 거듭제곱은 대각성분의 거듭제곱이므로 $e^{Dt}=\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})$.
(급수가 수렴하고 항별 미분이 되는 것은 행렬 노름으로 보인다: $\|A^k\|\le\|A\|^k$.)`,
      },
    ],
    examples: [
      {
        title: '서로 다른 실수 고유값',
        problem: M`$\mathbf x'=\begin{pmatrix}4&-2\\1&1\end{pmatrix}\mathbf x$, $\mathbf x(0)=\begin{pmatrix}3\\2\end{pmatrix}$을 풀어라.`,
        solution: M`
$\lambda^2-5\lambda+6=0$, $\lambda=2,3$.
$\lambda=2$: $\begin{pmatrix}2&-2\\1&-1\end{pmatrix}\mathbf v=\mathbf 0$ ⟹ $\mathbf v_1=(1,1)$. $\lambda=3$: $\begin{pmatrix}1&-2\\1&-2\end{pmatrix}$ ⟹ $\mathbf v_2=(2,1)$.
$c_1(1,1)+c_2(2,1)=(3,2)$ ⟹ $c_1=c_2=1$.
$\mathbf x=e^{2t}\begin{pmatrix}1\\1\end{pmatrix}+e^{3t}\begin{pmatrix}2\\1\end{pmatrix}$. ($\Delta=6>0$, $\tau=5>0$: 불안정 마디.)`,
      },
      {
        title: '회전: 중심',
        problem: M`$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$에 대해 $e^{At}$를 구하여라.`,
        solution: M`
$A^2=-I$이므로 급수의 짝수 항은 $(-1)^k\frac{t^{2k}}{(2k)!}I$, 홀수 항은 $(-1)^k\frac{t^{2k+1}}{(2k+1)!}A$.
$e^{At}=\cos t\,I+\sin t\,A=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$ — 회전행렬. 궤도는 원 (중심, $\tau=0,\Delta=1$). $y''+y=0$을 연립으로 쓴 것.`,
      },
      {
        title: '대각화되지 않는 경우',
        problem: M`$A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$에 대해 $e^{At}$를 구하여라.`,
        solution: M`
$A=-I+N$, $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2=0$. $-I$와 $N$은 교환하므로
$e^{At}=e^{-t}e^{Nt}=e^{-t}(I+Nt)=e^{-t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$.
$te^{-t}$ 항이 생긴다 — 2계 방정식의 중근 해 $xe^{rx}$와 같은 현상.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\mathbf x'=\begin{pmatrix}1&1\\4&1\end{pmatrix}\mathbf x$의 일반해를 구하고 평형점의 종류를 말하라.`,
        answer: M`$c_1e^{3t}(1,2)+c_2e^{-t}(1,-2)$, 안장점`,
        solution: M`$\lambda^2-2\lambda-3=0$, $\lambda=3,-1$. $\lambda=3$: $(1,2)$, $\lambda=-1$: $(1,-2)$. $\Delta=-3<0$ → 안장점.`,
      },
      {
        difficulty: 1,
        problem: M`$\tau,\Delta$로 다음 평형점을 분류하라. (1) $\begin{pmatrix}-2&1\\1&-2\end{pmatrix}$, (2) $\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}$.`,
        answer: M`(1) 안정 마디, (2) 안정 나선`,
        solution: M`
(1) $\tau=-4$, $\Delta=3$, $\tau^2=16\ge12$ → 안정 마디 (고유값 $-1,-3$).
(2) $\tau=-2$, $\Delta=5$, $\tau^2=4<20$ → 안정 나선 (고유값 $-1\pm2i$).`,
      },
      {
        difficulty: 2,
        problem: M`$y''+3y'+2y=0$을 연립 1계 방정식으로 바꾸고, 행렬의 고유값이 특성방정식의 근과 같음을 확인하라.`,
        solution: M`$A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$, $\det(A-\lambda I)=\lambda(\lambda+3)+2=\lambda^2+3\lambda+2$. 근 $-1,-2$ — 특성방정식 $r^2+3r+2=0$과 같다.`,
      },
      {
        difficulty: 3,
        problem: M`$\mathbf x'=\begin{pmatrix}1&-1\\1&1\end{pmatrix}\mathbf x$의 실수 일반해를 구하여라.`,
        hint: M`$\lambda=1+i$의 고유벡터로 복소해를 만들고 실수부·허수부를 취하자.`,
        answer: M`$e^t\left[c_1\begin{pmatrix}\cos t\\\sin t\end{pmatrix}+c_2\begin{pmatrix}-\sin t\\\cos t\end{pmatrix}\right]$`,
        solution: M`
$\lambda^2-2\lambda+2=0$, $\lambda=1\pm i$. $\lambda=1+i$: $\begin{pmatrix}-i&-1\\1&-i\end{pmatrix}\mathbf v=\mathbf 0$ ⟹ $\mathbf v=(1,-i)$.
$e^{(1+i)t}(1,-i)=e^t(\cos t+i\sin t)(1,-i)=e^t\left[(\cos t,\sin t)+i(\sin t,-\cos t)\right]$.
실수부와 허수부가 각각 실수해. (허수부에 $-1$을 곱해 위의 꼴로 썼다.) 불안정 나선.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-laplace',
    title: '라플라스 변환',
    summary: '정의와 기본 변환표, 도함수의 변환, 이동 정리, 부분분수로 역변환, 초기값 문제 풀이.',
    concept: M`
**정의.** $\mathcal L\{f\}(s)=F(s)=\displaystyle\int_0^\infty e^{-st}f(t)\,dt$. 미분방정식을 **대수방정식**으로 바꾸는 도구.

**기본 변환표.**

| $f(t)$ | $F(s)$ |
|---|---|
| $1$ | $\dfrac1s$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ |
| $e^{at}$ | $\dfrac1{s-a}$ |
| $\cos bt$ | $\dfrac{s}{s^2+b^2}$ |
| $\sin bt$ | $\dfrac{b}{s^2+b^2}$ |

**성질.**

- 선형성: $\mathcal L\{af+bg\}=aF+bG$
- 도함수: $\mathcal L\{f'\}=sF-f(0)$, $\mathcal L\{f''\}=s^2F-sf(0)-f'(0)$
- $s$-이동: $\mathcal L\{e^{at}f(t)\}=F(s-a)$
- $\mathcal L\{tf(t)\}=-F'(s)$

**풀이 순서.** (1) 양변을 변환 (초기조건이 자동으로 들어간다) → (2) $Y(s)$에 대해 풀기 → (3) 부분분수로 쪼개 표를 거꾸로 읽기.

> 장점: 초기조건이 처음부터 들어가므로 일반해를 구한 뒤 상수를 정하는 단계가 없다. 계단함수·충격(델타) 같은 불연속 외력도 자연스럽게 다룬다.
`,
    proofs: [
      {
        title: '도함수의 변환',
        statement: M`$f$가 연속이고 $|f(t)|\le Me^{ct}$, $f'$이 구간별 연속이면 $s>c$에서 $\mathcal L\{f'\}=s\mathcal L\{f\}-f(0)$.`,
        proof: M`
부분적분: $\int_0^be^{-st}f'(t)\,dt=\left[e^{-st}f(t)\right]_0^b+s\int_0^be^{-st}f(t)\,dt$.
$|e^{-sb}f(b)|\le Me^{-(s-c)b}\to0$. 따라서 $b\to\infty$이면 $-f(0)+sF(s)$.
반복하면 $\mathcal L\{f''\}=s(sF-f(0))-f'(0)$.`,
      },
      {
        title: '기본 변환과 이동 정리',
        statement: M`$\mathcal L\{e^{at}\}=\frac1{s-a}$ ($s>a$), $\mathcal L\{e^{at}f(t)\}=F(s-a)$.`,
        proof: M`
$\int_0^\infty e^{-st}e^{at}dt=\int_0^\infty e^{-(s-a)t}dt=\frac1{s-a}$ ($s>a$).
$\int_0^\infty e^{-st}e^{at}f(t)\,dt=\int_0^\infty e^{-(s-a)t}f(t)\,dt=F(s-a)$.
(덤: $\cos bt=\operatorname{Re}e^{ibt}$이므로 $\frac1{s-ib}=\frac{s+ib}{s^2+b^2}$의 실수부·허수부가 $\cos,\sin$의 변환.)`,
      },
    ],
    examples: [
      {
        title: '1계 초기값 문제',
        problem: M`$y'+2y=e^{-t}$, $y(0)=1$을 라플라스 변환으로 풀어라.`,
        solution: M`
$sY-1+2Y=\frac1{s+1}$ ⟹ $(s+2)Y=1+\frac1{s+1}=\frac{s+2}{s+1}$ ⟹ $Y=\frac1{s+1}$.
$y=e^{-t}$. (검산: $-e^{-t}+2e^{-t}=e^{-t}$ ✓)`,
      },
      {
        title: '2계 초기값 문제',
        problem: M`$y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$을 풀어라.`,
        solution: M`
$s^2Y-s+3(sY-1)+2Y=0$ ⟹ $Y=\frac{s+3}{(s+1)(s+2)}=\frac2{s+1}-\frac1{s+2}$.
$y=2e^{-t}-e^{-2t}$. ($y(0)=1$, $y'(0)=-2+2=0$ ✓)`,
      },
      {
        title: '비동차',
        problem: M`$y''+y=1$, $y(0)=0$, $y'(0)=0$을 풀어라.`,
        solution: M`
$(s^2+1)Y=\frac1s$ ⟹ $Y=\frac1{s(s^2+1)}=\frac1s-\frac s{s^2+1}$.
$y=1-\cos t$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`(1) $\mathcal L\{t^2\}$, (2) $\mathcal L\{e^{3t}\sin2t\}$, (3) $\mathcal L\{3-2e^{t}\}$를 구하여라.`,
        answer: M`(1) $\frac2{s^3}$, (2) $\frac2{(s-3)^2+4}$, (3) $\frac3s-\frac2{s-1}$`,
        solution: M`(2)는 $\mathcal L\{\sin2t\}=\frac2{s^2+4}$에 $s\to s-3$ 이동.`,
      },
      {
        difficulty: 1,
        problem: M`$\mathcal L^{-1}\left\{\dfrac1{s^2(s+1)}\right\}$을 구하여라.`,
        answer: M`$t-1+e^{-t}$`,
        solution: M`
$\frac1{s^2(s+1)}=\frac As+\frac B{s^2}+\frac C{s+1}$. $1=As(s+1)+B(s+1)+Cs^2$.
$s=0$: $B=1$. $s=-1$: $C=1$. $s^2$ 계수: $A+C=0$, $A=-1$.`,
      },
      {
        difficulty: 2,
        problem: M`$y''-2y'+y=0$, $y(0)=0$, $y'(0)=1$을 라플라스 변환으로 풀어라.`,
        answer: M`$y=te^t$`,
        solution: M`$(s^2-2s+1)Y=1$ ⟹ $Y=\frac1{(s-1)^2}$. $\mathcal L\{t\}=\frac1{s^2}$에 $s$-이동: $te^t$. 중근 해가 자연스럽게 나온다.`,
      },
      {
        difficulty: 2,
        problem: M`$\mathcal L\{tf(t)\}=-F'(s)$를 이용해 $\mathcal L\{t\sin t\}$를 구하여라.`,
        answer: M`$\dfrac{2s}{(s^2+1)^2}$`,
        solution: M`$F=\frac1{s^2+1}$, $-F'=\frac{2s}{(s^2+1)^2}$.`,
      },
      {
        difficulty: 3,
        problem: M`공명: $y''+y=2\cos t$, $y(0)=0$, $y'(0)=0$을 라플라스 변환으로 풀어라.`,
        hint: M`$\frac{2s}{(s^2+1)^2}$를 바로 앞 문제에서 봤다.`,
        answer: M`$y=t\sin t$`,
        solution: M`$(s^2+1)Y=\frac{2s}{s^2+1}$ ⟹ $Y=\frac{2s}{(s^2+1)^2}=\mathcal L\{t\sin t\}$. 비동차 단원의 $\frac x2\sin x$ (외력 $\cos x$)의 2배와 일치.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'd-exist',
    title: '해의 존재와 유일성 (피카르-린델뢰프)',
    summary: '립시츠 조건, 적분방정식으로 바꾸기, 피카르 반복, 그론월 부등식과 유일성, 존재 구간.',
    concept: M`
**질문.** $y'=f(x,y)$, $y(x_0)=y_0$에 해가 있는가? 하나뿐인가? 앞에서 본 $y'=3y^{2/3}$ (해가 무한히 많음), $y'=y^2$ (유한 시간 폭발)이 보여주듯 당연하지 않다.

**립시츠 조건.** $|f(x,y_1)-f(x,y_2)|\le K|y_1-y_2|$. $f_y$가 연속이면 닫힌 직사각형에서 립시츠다(평균값 정리). $\sqrt{|y|}$, $y^{2/3}$은 $y=0$에서 립시츠가 아니다.

**피카르-린델뢰프 정리.** $R=\{|x-x_0|\le a,\ |y-y_0|\le b\}$에서 $f$가 연속이고 $y$에 대해 립시츠이며 $|f|\le M$이면, $h=\min\left(a,\frac bM\right)$에 대해 $|x-x_0|\le h$에서 해가 **유일하게 존재**한다.

**적분방정식.** 초기값 문제는
$$y(x)=y_0+\int_{x_0}^xf(t,y(t))\,dt$$
와 동치다(미적분 기본정리).

**피카르 반복.** $\varphi_0=y_0$, $\varphi_{n+1}(x)=y_0+\int_{x_0}^xf(t,\varphi_n(t))\,dt$. 이 함수열이 해로 균등수렴한다. (해석학의 바나흐 고정점 정리, 축소사상의 응용.)

**그론월 부등식.** $u\ge0$ 연속, $u(x)\le C+K\int_{x_0}^xu$ ($x\ge x_0$)이면 $u(x)\le Ce^{K(x-x_0)}$. 유일성과 "초기값에 연속적으로 의존함"의 핵심 도구.
`,
    proofs: [
      {
        title: '그론월 부등식',
        statement: M`$u\ge0$이 연속이고 $x\ge x_0$에서 $u(x)\le C+K\int_{x_0}^xu(t)\,dt$ ($K\ge0$)이면 $u(x)\le Ce^{K(x-x_0)}$.`,
        proof: M`
$U(x)=C+K\int_{x_0}^xu$라 두면 $u\le U$, $U'=Ku\le KU$.
$(e^{-K(x-x_0)}U)'=e^{-K(x-x_0)}(U'-KU)\le0$이므로 감소: $e^{-K(x-x_0)}U(x)\le U(x_0)=C$.
따라서 $u(x)\le U(x)\le Ce^{K(x-x_0)}$.`,
      },
      {
        title: '유일성',
        statement: M`$f$가 $y$에 대해 립시츠(상수 $K$)이면 $y'=f(x,y)$, $y(x_0)=y_0$의 해는 많아야 하나이다.`,
        proof: M`
두 해 $y_1,y_2$에 대해 $u=|y_1-y_2|$. 적분방정식에서
$u(x)=\left|\int_{x_0}^x[f(t,y_1)-f(t,y_2)]\,dt\right|\le K\int_{x_0}^xu(t)\,dt$ ($x\ge x_0$).
그론월에서 $C=0$이므로 $u\le0$, 즉 $y_1=y_2$. ($x<x_0$ 쪽도 대칭.)`,
      },
      {
        title: '존재 (피카르 반복의 수렴)',
        statement: M`피카르-린델뢰프의 가정 아래 피카르 반복 $\varphi_n$은 $|x-x_0|\le h$에서 균등수렴하고, 극한은 해이다.`,
        proof: M`
(1) $h\le\frac bM$이므로 귀납적으로 $|\varphi_n-y_0|\le M|x-x_0|\le b$ — 반복이 $R$을 벗어나지 않는다.
(2) 귀납법으로 $|\varphi_{n+1}(x)-\varphi_n(x)|\le\frac{MK^n|x-x_0|^{n+1}}{(n+1)!}$:
$|\varphi_{n+1}-\varphi_n|\le\int K|\varphi_n-\varphi_{n-1}|\le K\int\frac{MK^{n-1}|t-x_0|^n}{n!}dt$.
(3) $\sum\frac{MK^nh^{n+1}}{(n+1)!}<\infty$이므로 바이어슈트라스 M-판정으로 $\varphi_n=\varphi_0+\sum(\varphi_{k+1}-\varphi_k)$가 균등수렴. 극한 $\varphi$는 연속.
(4) $|f(t,\varphi_n)-f(t,\varphi)|\le K|\varphi_n-\varphi|\to0$ 균등이므로 적분과 극한을 교환하면 $\varphi=y_0+\int f(t,\varphi)$.`,
      },
    ],
    examples: [
      {
        title: '피카르 반복 = 테일러 급수',
        problem: M`$y'=y$, $y(0)=1$에 피카르 반복을 적용하라.`,
        solution: M`
$\varphi_0=1$, $\varphi_1=1+\int_0^x1=1+x$, $\varphi_2=1+\int_0^x(1+t)dt=1+x+\frac{x^2}2$, …
$\varphi_n=\sum_{k=0}^n\frac{x^k}{k!}\to e^x$.`,
      },
      {
        title: '피카르 반복과 정확한 해',
        problem: M`$y'=2x(1+y)$, $y(0)=0$의 피카르 반복 $\varphi_1,\varphi_2,\varphi_3$을 구하고 정확한 해와 비교하라.`,
        solution: M`
$\varphi_1=\int_0^x2t\,dt=x^2$. $\varphi_2=\int_0^x2t(1+t^2)dt=x^2+\frac{x^4}2$. $\varphi_3=\int_0^x2t\left(1+t^2+\frac{t^4}2\right)dt=x^2+\frac{x^4}2+\frac{x^6}6$.
정확한 해 (변수분리): $\ln(1+y)=x^2$, $y=e^{x^2}-1=x^2+\frac{x^4}{2!}+\frac{x^6}{3!}+\cdots$ — 반복이 테일러 전개를 한 항씩 맞춰 간다.`,
      },
      {
        title: '립시츠가 아닐 때',
        problem: M`$y'=\sqrt{|y|}$, $y(0)=0$의 해를 두 개 이상 찾고, 정리의 어느 가정이 깨지는지 말하라.`,
        solution: M`
$y=0$과 $y=\frac{x^2}4$ ($x\ge0$), $y=0$ ($x<0$). 확인: $\left(\frac{x^2}4\right)'=\frac x2=\sqrt{\frac{x^2}4}$ ✓.
$f(y)=\sqrt{|y|}$는 연속이지만 $\frac{|f(y)-f(0)|}{|y|}=\frac1{\sqrt{|y|}}\to\infty$ — 원점 근처에서 립시츠가 아니다. (연속성만으로는 존재는 보장되지만(페아노 정리) 유일성은 안 된다.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`다음 초기값 문제를 적분방정식으로 바꾸어라: $y'=x^2+y^2$, $y(1)=2$.`,
        answer: M`$y(x)=2+\displaystyle\int_1^x\left(t^2+y(t)^2\right)dt$`,
        solution: M`양변을 $1$부터 $x$까지 적분하고 $y(1)=2$를 쓴다. 역으로 이 식을 미분하면 원래 방정식, $x=1$을 넣으면 초기조건.`,
      },
      {
        difficulty: 2,
        problem: M`$y'=y^2$, $y(0)=1$에 직사각형 $|x|\le1,\ |y-1|\le1$로 피카르-린델뢰프를 적용하면 보장되는 구간은? 실제 해의 존재 구간과 비교하라.`,
        answer: M`$|x|\le\frac14$; 실제 해 $\frac1{1-x}$는 $x<1$에서 존재`,
        solution: M`
$|f|=y^2\le4=M$, $h=\min\left(1,\frac14\right)=\frac14$. 립시츠 상수 $K=\max|2y|=4$.
정리는 보수적인 하한을 줄 뿐이다. 실제 해 $\frac1{1-x}$는 오른쪽으로 $x=1$까지 간다.`,
      },
      {
        difficulty: 2,
        problem: M`$y'=x+y$, $y(0)=1$의 피카르 반복 $\varphi_1,\varphi_2$를 구하고 정확한 해와 비교하라.`,
        answer: M`$\varphi_1=1+x+\frac{x^2}2$, $\varphi_2=1+x+x^2+\frac{x^3}6$; 정확한 해 $2e^x-x-1$`,
        solution: M`
$\varphi_1=1+\int_0^x(t+1)dt=1+x+\frac{x^2}2$. $\varphi_2=1+\int_0^x\left(1+2t+\frac{t^2}2\right)dt=1+x+x^2+\frac{x^3}6$.
정확한 해: $y'-y=x$ ⟹ $y=Ce^x-x-1$, $C=2$. $2e^x-x-1=1+x+x^2+\frac{x^3}3+\cdots$ — $\varphi_2$는 $x^2$항까지 맞는다.`,
      },
      {
        difficulty: 3,
        title: '초기값에 대한 연속 의존성',
        problem: M`$f$가 립시츠 상수 $K$를 가질 때, $y'=f(x,y)$의 두 해 $y_1,y_2$가 $|y_1(x_0)-y_2(x_0)|=\delta$이면 $x\ge x_0$에서 $|y_1(x)-y_2(x)|\le\delta e^{K(x-x_0)}$임을 보여라.`,
        solution: M`
$u=|y_1-y_2|$. 적분방정식의 차를 취하면 $u(x)\le\delta+\int_{x_0}^xK\,u(t)\,dt$.
그론월 부등식에서 $C=\delta$: $u\le\delta e^{K(x-x_0)}$.
의미: 초기값의 작은 오차는 유한 시간 안에서 작게 유지된다(하지만 지수적으로 커질 수 있다 — 혼돈계의 예측 한계).`,
      },
    ],
  },
  ],
});
})();
