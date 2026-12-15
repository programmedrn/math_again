(function () {
const M = String.raw;
MATH.addCourse({
  id: 'h1',
  level: '고교',
  title: '고1 수학 (다항식·방정식·명제·경우의 수)',
  desc: '모든 고교 수학의 바탕. 다항식 계산, 이차방정식과 이차함수, 명제와 증명, 경우의 수.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'h-poly',
    title: '다항식의 나눗셈과 나머지정리',
    summary: '다항식 나눗셈 $A=BQ+R$, 나머지정리와 인수정리, 항등식.',
    concept: M`
**다항식의 나눗셈.** 다항식 $A(x)$를 $0$이 아닌 다항식 $B(x)$로 나누면
$$A(x)=B(x)Q(x)+R(x),\qquad \deg R<\deg B$$
를 만족하는 몫 $Q$와 나머지 $R$이 **하나만** 존재한다. 일차식으로 나누면 나머지는 상수, 이차식으로 나누면 나머지는 일차 이하($ax+b$ 꼴)다.

**항등식.** $x$에 어떤 값을 넣어도 성립하는 등식. 양변의 같은 차수 계수가 같다(계수비교법). 미지수를 구할 때는 계산이 편한 값을 대입해도 된다(수치대입법).

**나머지정리.** 다항식 $f(x)$를 $x-a$로 나눈 나머지는 $f(a)$이다.
일반적으로 $ax+b$로 나눈 나머지는 $f\!\left(-\tfrac{b}{a}\right)$.

**인수정리.** $f(a)=0 \iff f(x)$가 $x-a$로 나누어떨어진다 $\iff$ $x-a$가 $f(x)$의 인수.

> 핵심 요령: 나머지를 묻는 문제는 "나머지를 $R(x)=ax+b$처럼 미지수로 두고, 나누는 식이 $0$이 되는 $x$를 대입"하는 것이 거의 전부다.

**조립제법**은 일차식 $x-a$로 나눌 때 계수만으로 몫과 나머지를 빨리 구하는 방법이다. 반복해서 쓰면 $f(x)$를 $(x-a)$의 거듭제곱으로 전개할 수 있다.
`,
    proofs: [
      {
        title: '나머지정리',
        statement: M`다항식 $f(x)$를 $x-a$로 나눈 나머지는 $f(a)$이다.`,
        proof: M`
나눗셈 정리에 의해 $f(x)=(x-a)Q(x)+R$ 이고, 나누는 식이 일차이므로 $\deg R<1$, 즉 $R$은 상수다.
이 식은 항등식이므로 $x=a$를 대입하면 $f(a)=0\cdot Q(a)+R=R$.`,
      },
      {
        title: '몫과 나머지의 유일성',
        statement: M`$A=BQ_1+R_1=BQ_2+R_2$ 이고 $\deg R_1,\deg R_2<\deg B$ 이면 $Q_1=Q_2,\ R_1=R_2$이다.`,
        proof: M`
빼면 $B(Q_1-Q_2)=R_2-R_1$.
만약 $Q_1\ne Q_2$이면 좌변의 차수는 $\deg B+\deg(Q_1-Q_2)\ge \deg B$.
그런데 우변의 차수는 $\deg B$보다 작으므로 모순이다. 따라서 $Q_1=Q_2$이고, 그러면 $R_2-R_1=0$.`,
      },
    ],
    examples: [
      {
        title: '이차식으로 나눈 나머지',
        problem: M`다항식 $f(x)$를 $x-1$로 나눈 나머지는 $3$, $x+2$로 나눈 나머지는 $-3$이다. $f(x)$를 $(x-1)(x+2)$로 나눈 나머지를 구하여라.`,
        solution: M`
이차식으로 나눈 나머지는 일차 이하이므로 $f(x)=(x-1)(x+2)Q(x)+ax+b$ 로 둔다.

- $x=1$ 대입: $f(1)=a+b=3$
- $x=-2$ 대입: $f(-2)=-2a+b=-3$

빼면 $3a=6$, $a=2$, $b=1$. 따라서 나머지는 $2x+1$.`,
      },
      {
        title: '큰 거듭제곱의 나머지',
        problem: M`$x^{10}+x^5$을 $x^2-1$로 나눈 나머지를 구하여라.`,
        solution: M`
$x^{10}+x^5=(x^2-1)Q(x)+ax+b$ 로 두고 $x^2-1=0$의 근 $x=\pm1$을 대입한다.

- $x=1$: $2=a+b$
- $x=-1$: $1-1=0=-a+b$

따라서 $a=b=1$, 나머지는 $x+1$.`,
      },
      {
        title: '인수정리로 계수 결정',
        problem: M`$f(x)=x^3+ax^2+bx-6$이 $(x-1)(x-2)$로 나누어떨어질 때 $a,b$를 구하고 $f(x)$를 인수분해하여라.`,
        solution: M`
인수정리에 의해 $f(1)=0,\ f(2)=0$.

- $f(1)=1+a+b-6=0 \Rightarrow a+b=5$
- $f(2)=8+4a+2b-6=0 \Rightarrow 2a+b=-1$

빼면 $a=-6$, $b=11$. $f(x)=x^3-6x^2+11x-6$이고, 상수항을 맞추면 $f(x)=(x-1)(x-2)(x-3)$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$x^3-2x^2+ax+5$를 $x-2$로 나눈 나머지가 $7$일 때 상수 $a$의 값을 구하여라.`,
        hint: M`나머지정리: $x=2$를 대입한 값이 나머지다.`,
        answer: M`$a=1$`,
        solution: M`$f(2)=8-8+2a+5=2a+5=7$ 이므로 $a=1$.`,
      },
      {
        difficulty: 2,
        problem: M`다항식 $f(x)$를 $(x-1)^2$으로 나눈 나머지는 $2x+1$, $x-2$로 나눈 나머지는 $4$이다. $f(x)$를 $(x-1)^2(x-2)$로 나눈 나머지를 구하여라.`,
        hint: M`삼차식으로 나눈 나머지 $R(x)$는 이차 이하다. $R(x)$를 다시 $(x-1)^2$으로 나누면 나머지가 $2x+1$이어야 하므로 $R(x)=a(x-1)^2+2x+1$로 둘 수 있다.`,
        answer: M`$-x^2+4x$`,
        solution: M`
$f(x)=(x-1)^2(x-2)Q(x)+R(x)$, $\deg R\le 2$.
$f(x)$를 $(x-1)^2$으로 나눈 나머지는 $R(x)$를 $(x-1)^2$으로 나눈 나머지와 같으므로 $R(x)=a(x-1)^2+2x+1$.

$f(2)=R(2)=a+5=4$ 에서 $a=-1$. 따라서 $R(x)=-(x-1)^2+2x+1=-x^2+4x$.

검산: $R(2)=-4+8=4$ ✓.`,
      },
      {
        difficulty: 2,
        problem: M`등식 $x^3+1=a(x-1)^3+b(x-1)^2+c(x-1)+d$ 가 $x$에 대한 항등식일 때 $a,b,c,d$를 구하여라.`,
        hint: M`$t=x-1$로 치환하거나, 조립제법을 $x=1$로 반복해서 적용해 보자.`,
        answer: M`$a=1,\ b=3,\ c=3,\ d=2$`,
        solution: M`
$t=x-1$이면 $x=t+1$이고 $x^3+1=(t+1)^3+1=t^3+3t^2+3t+2$.
따라서 $a=1,\ b=3,\ c=3,\ d=2$.

(조립제법으로 $x^3+1$을 $x-1$로 나눈 나머지가 $d$, 그 몫을 다시 $x-1$로 나눈 나머지가 $c$, … 로 구해도 같다.)`,
      },
      {
        difficulty: 3,
        problem: M`$x^{100}$을 $x^2+x+1$로 나눈 나머지를 구하여라.`,
        hint: M`$x^3-1=(x-1)(x^2+x+1)$. 즉 $x^2+x+1$로 나눌 때는 $x^3$을 $1$처럼 다룰 수 있다.`,
        answer: M`$x$`,
        solution: M`
$x^{100}-x=x(x^{99}-1)=x\big((x^3)^{33}-1\big)$이고, $y^{33}-1$은 $y-1$로 나누어떨어지므로 $x^{99}-1$은 $x^3-1$로 나누어떨어진다.
$x^3-1=(x-1)(x^2+x+1)$이므로 $x^{100}-x$는 $x^2+x+1$로 나누어떨어진다.

즉 $x^{100}=(x^2+x+1)Q(x)+x$ 이고, $\deg x<2$이므로 나머지는 $x$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-complex',
    title: '복소수와 이차방정식',
    summary: '복소수 계산, 판별식, 근과 계수의 관계, 실계수 방정식의 켤레근.',
    concept: M`
**복소수.** $i^2=-1$인 $i$를 도입해 $a+bi$ ($a,b$ 실수) 꼴의 수를 복소수라 한다. $a+bi=c+di \iff a=c,\ b=d$.
켤레복소수 $\overline{a+bi}=a-bi$. 성질: $\overline{z+w}=\bar z+\bar w$, $\overline{zw}=\bar z\,\bar w$, $z\bar z=a^2+b^2\ge0$.
분모의 $i$는 켤레를 곱해 없앤다. $i$의 거듭제곱은 $i,-1,-i,1$이 주기 $4$로 반복된다.

**이차방정식 $ax^2+bx+c=0$ ($a\ne0$, 실계수).** 근의 공식
$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.$$
판별식 $D=b^2-4ac$: $D>0$ 서로 다른 두 실근, $D=0$ 중근, $D<0$ 서로 다른 두 허근.
($b=2b'$이면 $D/4=b'^2-ac$를 쓰면 편하다.)

**근과 계수의 관계.** 두 근 $\alpha,\beta$에 대해
$$\alpha+\beta=-\frac ba,\qquad \alpha\beta=\frac ca.$$
대칭식은 모두 $\alpha+\beta,\ \alpha\beta$로 표현된다: $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$, $\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$.

**켤레근.** 계수가 모두 실수인 다항방정식이 허근 $p+qi$를 가지면 $p-qi$도 근이다.
`,
    proofs: [
      {
        title: '근과 계수의 관계',
        statement: M`$ax^2+bx+c=0$의 두 근이 $\alpha,\beta$이면 $\alpha+\beta=-\dfrac ba,\ \alpha\beta=\dfrac ca$.`,
        proof: M`
$\alpha,\beta$가 근이므로 인수정리에 의해 $ax^2+bx+c=a(x-\alpha)(x-\beta)$ 가 항등식이다(중근이면 $\alpha=\beta$).
우변을 전개하면 $ax^2-a(\alpha+\beta)x+a\alpha\beta$. 계수를 비교하면 $b=-a(\alpha+\beta)$, $c=a\alpha\beta$.`,
      },
      {
        title: '실계수 방정식의 켤레근',
        statement: M`$f(x)=a_nx^n+\cdots+a_0$의 계수가 모두 실수이고 $f(z)=0$이면 $f(\bar z)=0$이다.`,
        proof: M`
켤레의 성질 $\overline{z+w}=\bar z+\bar w$, $\overline{zw}=\bar z\bar w$를 반복 적용하면 $\overline{z^k}=\bar z^{\,k}$.
계수가 실수이므로 $\overline{a_k}=a_k$. 따라서
$$f(\bar z)=\sum a_k\bar z^{\,k}=\sum \overline{a_k z^k}=\overline{f(z)}=\bar 0=0.$$`,
      },
    ],
    examples: [
      {
        title: '대칭식의 값',
        problem: M`$x^2-3x+1=0$의 두 근을 $\alpha,\beta$라 할 때 $\alpha^2+\beta^2$, $\alpha^3+\beta^3$의 값을 구하여라.`,
        solution: M`
근과 계수의 관계: $\alpha+\beta=3$, $\alpha\beta=1$.

- $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=9-2=7$
- $\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)=27-9=18$`,
      },
      {
        title: '복소수 계산과 거듭제곱',
        problem: M`$\left(\dfrac{1+i}{1-i}\right)^{2026}$의 값을 구하여라.`,
        solution: M`
분모의 켤레를 곱하면 $\dfrac{1+i}{1-i}=\dfrac{(1+i)^2}{(1-i)(1+i)}=\dfrac{2i}{2}=i$.
$2026=4\cdot506+2$이므로 $i^{2026}=i^2=-1$.`,
      },
      {
        title: '켤레근 이용',
        problem: M`실수 $a,b$에 대해 삼차방정식 $x^3+ax^2+bx+10=0$의 한 근이 $1+2i$일 때 $a,b$와 나머지 두 근을 구하여라.`,
        solution: M`
계수가 실수이므로 $1-2i$도 근. 두 근의 합 $2$, 곱 $5$이므로 $x^2-2x+5$가 인수다.
나머지 근을 $r$이라 하면 $x^3+ax^2+bx+10=(x^2-2x+5)(x-r)$. 상수항 비교: $-5r=10$, $r=-2$.
$(x^2-2x+5)(x+2)=x^3+x+10$ 이므로 $a=0,\ b=1$. 나머지 근은 $1-2i,\ -2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$x$에 대한 이차방정식 $x^2+2(k-1)x+k^2-3=0$이 실근을 갖도록 하는 실수 $k$의 범위를 구하여라.`,
        hint: M`짝수 계수이므로 $D/4=b'^2-ac\ge0$.`,
        answer: M`$k\le 2$`,
        solution: M`$D/4=(k-1)^2-(k^2-3)=-2k+4\ge0$ 에서 $k\le2$.`,
      },
      {
        difficulty: 1,
        problem: M`$x^2-x+3=0$의 두 근을 $\alpha,\beta$라 할 때, $\dfrac1\alpha,\ \dfrac1\beta$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 구하여라.`,
        hint: M`새 두 근의 합과 곱을 $\alpha+\beta,\ \alpha\beta$로 나타내자.`,
        answer: M`$x^2-\dfrac13x+\dfrac13=0$`,
        solution: M`
$\alpha+\beta=1,\ \alpha\beta=3$.
합: $\dfrac1\alpha+\dfrac1\beta=\dfrac{\alpha+\beta}{\alpha\beta}=\dfrac13$, 곱: $\dfrac1{\alpha\beta}=\dfrac13$.
따라서 $x^2-\dfrac13x+\dfrac13=0$ (양변에 3을 곱해 $3x^2-x+1=0$이라 써도 같은 근).`,
      },
      {
        difficulty: 2,
        problem: M`복소수 $z$가 $z+2\bar z=3-i$를 만족할 때 $z^8$의 값을 구하여라.`,
        hint: M`$z=a+bi$로 두고 실수부·허수부를 비교하자. $(1+i)^2=2i$.`,
        answer: M`$16$`,
        solution: M`
$z=a+bi$이면 $z+2\bar z=3a-bi=3-i$이므로 $a=1,\ b=1$, $z=1+i$.
$z^2=2i$, $z^8=(2i)^4=16i^4=16$.`,
      },
      {
        difficulty: 3,
        problem: M`$\omega$가 $x^2+x+1=0$의 한 근일 때 $1+\omega+\omega^2+\cdots+\omega^{100}$을 간단히 하여라.`,
        hint: M`$\omega^3=1$이고 $1+\omega+\omega^2=0$. 세 개씩 묶어 보자.`,
        answer: M`$1+\omega\ (=-\omega^2)$`,
        solution: M`
$\omega^3-1=(\omega-1)(\omega^2+\omega+1)=0$ 이므로 $\omega^3=1$.
항은 $\omega^0$부터 $\omega^{100}$까지 $101$개. 앞의 $99$개는 $(1+\omega+\omega^2)$가 $33$번 반복되므로 합이 $0$.
남은 $\omega^{99}+\omega^{100}=1+\omega=-\omega^2$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-quadfunc',
    title: '이차함수와 이차부등식',
    summary: '꼭짓점 꼴, 제한된 범위의 최대·최소, 이차부등식, 그래프와 직선의 위치 관계.',
    concept: M`
**표준형.** 완전제곱식으로 바꾸면
$$y=ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{b^2-4ac}{4a}.$$
꼭짓점은 $\left(-\frac b{2a},\ -\frac{D}{4a}\right)$, 축은 $x=-\frac b{2a}$. $a>0$이면 아래로 볼록.

**제한된 범위 $p\le x\le q$에서의 최대·최소.** 꼭짓점의 $x$좌표가 범위 안에 있는지 먼저 본다. 후보는 "꼭짓점과 양 끝점" 세 곳뿐이다.

**이차방정식·부등식과 그래프.** $ax^2+bx+c=0$의 실근은 그래프와 $x$축의 교점의 $x$좌표다. $a>0$, 두 근 $\alpha<\beta$일 때

- $ax^2+bx+c>0 \iff x<\alpha$ 또는 $x>\beta$
- $ax^2+bx+c<0 \iff \alpha<x<\beta$

**항상 성립하는 부등식.** $a>0$일 때 모든 실수 $x$에 대해 $ax^2+bx+c>0 \iff D<0$.

**직선과의 위치 관계.** $y=f(x)$와 $y=mx+n$을 연립한 이차방정식의 판별식이 $D>0$이면 두 점에서 만나고, $D=0$이면 접하고, $D<0$이면 만나지 않는다.
`,
    proofs: [
      {
        title: '항상 양수일 조건',
        statement: M`$a>0$일 때, 모든 실수 $x$에 대하여 $ax^2+bx+c>0$일 필요충분조건은 $b^2-4ac<0$이다.`,
        proof: M`
표준형에서 $ax^2+bx+c=a\left(x+\frac b{2a}\right)^2-\frac{D}{4a}$ 이고 $D=b^2-4ac$.
첫 항은 $0$ 이상이고 $x=-\frac b{2a}$에서 $0$이 되므로, 최솟값은 $-\frac{D}{4a}$.

모든 $x$에서 양수 $\iff$ 최솟값 $>0$ $\iff -\frac D{4a}>0 \iff D<0$ ($a>0$이므로).`,
      },
    ],
    examples: [
      {
        title: '제한된 범위의 최대·최소',
        problem: M`$0\le x\le3$에서 $f(x)=x^2-4x+1$의 최댓값과 최솟값을 구하여라.`,
        solution: M`
$f(x)=(x-2)^2-3$. 꼭짓점 $x=2$는 범위 안에 있으므로 최솟값은 $f(2)=-3$.
양 끝: $f(0)=1$, $f(3)=-2$. 최댓값은 축에서 더 먼 끝점인 $f(0)=1$.`,
      },
      {
        title: '연립 이차부등식',
        problem: M`연립부등식 $\begin{cases}x^2-x-6\le0\\ x^2-1>0\end{cases}$을 풀어라.`,
        solution: M`
- $x^2-x-6=(x-3)(x+2)\le0 \Rightarrow -2\le x\le3$
- $x^2-1>0 \Rightarrow x<-1$ 또는 $x>1$

공통 범위: $-2\le x<-1$ 또는 $1<x\le3$.`,
      },
      {
        title: '포물선과 직선',
        problem: M`포물선 $y=x^2$과 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 $k$의 범위와, 접할 때의 $k$를 구하여라.`,
        solution: M`
연립하면 $x^2-x-k=0$, $D=1+4k$.
두 점에서 만남: $D>0 \Rightarrow k>-\frac14$. 접함: $k=-\frac14$ (접점 $x=\frac12$).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`모든 실수 $x$에 대하여 $x^2+2kx+k+6>0$이 성립하도록 하는 $k$의 범위를 구하여라.`,
        hint: M`최고차 계수가 양수이므로 $D<0$.`,
        answer: M`$-2<k<3$`,
        solution: M`$D/4=k^2-(k+6)<0 \Rightarrow (k-3)(k+2)<0 \Rightarrow -2<k<3$.`,
      },
      {
        difficulty: 1,
        problem: M`둘레의 길이가 $20$인 직사각형의 넓이의 최댓값을 구하여라.`,
        hint: M`가로를 $x$라 하면 세로는 $10-x$.`,
        answer: M`$25$`,
        solution: M`넓이 $S=x(10-x)=-(x-5)^2+25$ ($0<x<10$). 최댓값은 $x=5$일 때 $25$ (정사각형).`,
      },
      {
        difficulty: 2,
        problem: M`이차부등식 $x^2+ax+b<0$의 해가 $-1<x<4$일 때, 부등식 $bx^2+ax+1>0$의 해를 구하여라.`,
        hint: M`해가 $-1<x<4$라는 것은 $x^2+ax+b=(x+1)(x-4)$라는 뜻이다.`,
        answer: M`$-1<x<\dfrac14$`,
        solution: M`
$(x+1)(x-4)=x^2-3x-4$이므로 $a=-3,\ b=-4$.
$-4x^2-3x+1>0 \iff 4x^2+3x-1<0 \iff (4x-1)(x+1)<0 \iff -1<x<\frac14$.`,
      },
      {
        difficulty: 3,
        problem: M`$0\le x\le2$에서 $f(x)=x^2-2ax+3$의 최솟값을 $m(a)$라 하자. $m(a)$를 $a$에 대한 식으로 나타내고, $m(a)=-1$이 되는 $a$를 구하여라.`,
        hint: M`축 $x=a$가 구간 $[0,2]$의 왼쪽·안·오른쪽 중 어디에 있는지로 나눈다.`,
        answer: M`$m(a)=\begin{cases}3 & (a<0)\\ 3-a^2 & (0\le a\le2)\\ 7-4a & (a>2)\end{cases}$, $\ a=2$`,
        solution: M`
$f(x)=(x-a)^2+3-a^2$, 축은 $x=a$.

- $a<0$: 구간에서 증가하므로 $m=f(0)=3$.
- $0\le a\le2$: 꼭짓점에서 최소, $m=3-a^2$.
- $a>2$: 구간에서 감소하므로 $m=f(2)=7-4a$.

$m(a)=-1$: 첫째 경우는 불가능. 둘째: $3-a^2=-1\Rightarrow a=2$ (범위 안, $a=-2$는 범위 밖). 셋째: $7-4a=-1\Rightarrow a=2$인데 $a>2$가 아니므로 제외. 답은 $a=2$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-logic',
    title: '명제와 증명, 절대부등식',
    summary: '역·이·대우, 필요·충분조건, 대우법과 귀류법, 산술-기하 평균과 코시-슈바르츠 부등식.',
    concept: M`
**명제와 조건.** 참·거짓을 판별할 수 있는 문장이 명제. 조건 $p$의 진리집합을 $P$라 하면
"$p\Rightarrow q$가 참" $\iff P\subset Q$.

**역·이·대우.** $p\to q$에 대해 역은 $q\to p$, 이는 $\sim p\to\sim q$, 대우는 $\sim q\to\sim p$.
명제와 그 **대우는 참·거짓이 항상 같다** ($P\subset Q \iff Q^c\subset P^c$). 역과 이는 그렇지 않다.

**필요조건·충분조건.** $p\Rightarrow q$일 때 $p$는 $q$이기 위한 충분조건, $q$는 $p$이기 위한 필요조건. 양쪽이면 필요충분조건($p\iff q$).

**증명법.**

- 대우법: $p\Rightarrow q$ 대신 $\sim q\Rightarrow\sim p$를 보인다.
- 귀류법: 결론을 부정하면 모순이 생김을 보인다.

**절대부등식.** 모든 실수(또는 주어진 범위)에서 성립하는 부등식.

- 산술-기하 평균: $a,b>0$이면 $\dfrac{a+b}2\ge\sqrt{ab}$ (등호는 $a=b$).
- 코시-슈바르츠: $(a^2+b^2)(x^2+y^2)\ge(ax+by)^2$ (등호는 $a:b=x:y$).

> 최솟값 문제에 산술-기하를 쓸 때는 반드시 **등호가 성립하는 값이 실제로 가능한지** 확인해야 한다.
`,
    proofs: [
      {
        title: '$\\sqrt2$는 무리수 (귀류법)',
        statement: M`$\sqrt2$는 유리수가 아니다.`,
        proof: M`
$\sqrt2=\dfrac mn$ (서로소인 자연수 $m,n$)이라 가정하자. 양변을 제곱하면 $m^2=2n^2$, 즉 $m^2$은 짝수.
$m$이 홀수면 $m^2$도 홀수이므로 $m$은 짝수다. $m=2k$로 두면 $4k^2=2n^2$, $n^2=2k^2$이 되어 $n$도 짝수.
$m,n$이 모두 짝수이므로 서로소라는 가정에 모순. 따라서 $\sqrt2$는 무리수.`,
      },
      {
        title: '산술-기하 평균 부등식',
        statement: M`$a,b>0$이면 $\dfrac{a+b}{2}\ge\sqrt{ab}$이고, 등호는 $a=b$일 때만 성립한다.`,
        proof: M`
$\dfrac{a+b}2-\sqrt{ab}=\dfrac{(\sqrt a)^2-2\sqrt a\sqrt b+(\sqrt b)^2}{2}=\dfrac{(\sqrt a-\sqrt b)^2}2\ge0.$
등호는 $\sqrt a=\sqrt b$, 즉 $a=b$일 때만 성립한다.`,
      },
      {
        title: '코시-슈바르츠 부등식',
        statement: M`실수 $a,b,x,y$에 대하여 $(a^2+b^2)(x^2+y^2)\ge(ax+by)^2$.`,
        proof: M`
전개해서 빼면
$(a^2+b^2)(x^2+y^2)-(ax+by)^2=a^2y^2-2abxy+b^2x^2=(ay-bx)^2\ge0.$
등호는 $ay=bx$일 때.`,
      },
    ],
    examples: [
      {
        title: '대우를 이용한 증명',
        problem: M`정수 $n$에 대하여 "$n^2$이 짝수이면 $n$은 짝수이다"를 증명하여라.`,
        solution: M`
대우 "$n$이 홀수이면 $n^2$은 홀수이다"를 보이면 된다.
$n=2k+1$이면 $n^2=4k^2+4k+1=2(2k^2+2k)+1$로 홀수. 대우가 참이므로 원래 명제도 참.`,
      },
      {
        title: '산술-기하 평균으로 최솟값',
        problem: M`$x>0$일 때 $x+\dfrac4x$의 최솟값을 구하여라.`,
        solution: M`
$x>0,\ \frac4x>0$이므로 $x+\dfrac4x\ge2\sqrt{x\cdot\dfrac4x}=4$.
등호는 $x=\dfrac4x$, 즉 $x=2$일 때 성립하고 이 값은 가능하므로 최솟값은 $4$.`,
      },
      {
        title: '충분조건이 되는 범위',
        problem: M`조건 $p:\ |x-1|<2$가 조건 $q:\ x>k$이기 위한 충분조건이 되도록 하는 실수 $k$의 범위를 구하여라.`,
        solution: M`
$P=\{x\mid -1<x<3\}$, $Q=\{x\mid x>k\}$. 충분조건 $\iff P\subset Q$.
$(-1,3)\subset(k,\infty)$이려면 $k\le-1$ ($k=-1$이어도 $-1$은 $P$에 없으므로 포함됨).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`실수 $x,y$에 대하여 "$x+y>2$이면 $x>1$ 또는 $y>1$이다"를 증명하여라.`,
        hint: M`대우를 쓰자. "또는"의 부정은 "그리고".`,
        solution: M`
대우는 "$x\le1$ 그리고 $y\le1$이면 $x+y\le2$이다". 두 부등식을 더하면 $x+y\le2$이므로 대우가 참. 따라서 원래 명제도 참.`,
      },
      {
        difficulty: 2,
        problem: M`양수 $a,b$가 $a+b=1$을 만족할 때 $\dfrac1a+\dfrac1b$의 최솟값을 구하여라.`,
        hint: M`$(a+b)\left(\frac1a+\frac1b\right)$를 전개해 보자.`,
        answer: M`$4$`,
        solution: M`
$\dfrac1a+\dfrac1b=(a+b)\left(\dfrac1a+\dfrac1b\right)=2+\dfrac ba+\dfrac ab\ge2+2\sqrt{\dfrac ba\cdot\dfrac ab}=4.$
등호는 $\frac ba=\frac ab$, 즉 $a=b=\frac12$일 때. 최솟값 $4$.`,
      },
      {
        difficulty: 2,
        problem: M`실수 $x,y$가 $x^2+y^2=5$를 만족할 때 $2x+y$의 최댓값과 그때의 $x,y$를 구하여라.`,
        hint: M`코시-슈바르츠: $(2^2+1^2)(x^2+y^2)\ge(2x+y)^2$.`,
        answer: M`최댓값 $5$ ($x=2,\ y=1$)`,
        solution: M`
$(4+1)(x^2+y^2)=25\ge(2x+y)^2$ 이므로 $-5\le2x+y\le5$.
등호는 $x:y=2:1$이고 $2x+y=5$일 때, 즉 $x=2,\ y=1$ ($x^2+y^2=5$ ✓). 최댓값 $5$.`,
      },
      {
        difficulty: 3,
        title: '유클리드의 정리',
        problem: M`소수는 무한히 많음을 귀류법으로 증명하여라.`,
        hint: M`소수가 $p_1,\dots,p_n$뿐이라고 가정하고 $N=p_1p_2\cdots p_n+1$을 생각하자.`,
        solution: M`
소수가 유한 개 $p_1,\dots,p_n$뿐이라고 가정하자. $N=p_1\cdots p_n+1>1$이므로 $N$은 어떤 소수 $p$로 나누어떨어진다(1보다 큰 자연수는 소인수를 가진다).
가정에 의해 $p=p_i$인 $i$가 있다. $p_i\mid N$이고 $p_i\mid p_1\cdots p_n$이므로 $p_i\mid N-p_1\cdots p_n=1$. 이는 $p_i\ge2$에 모순.`,
      },
      {
        difficulty: 3,
        problem: M`$\log_2 3$이 무리수임을 증명하여라.`,
        hint: M`$\log_23=\frac mn$ ($m,n$ 자연수)이면 $2^m=3^n$. 홀짝을 보자.`,
        solution: M`
$\log_23>0$이므로 유리수라면 자연수 $m,n$으로 $\log_23=\frac mn$. 그러면 $2^{m/n}=3$, 즉 $2^m=3^n$.
$m\ge1$이므로 좌변은 짝수, 우변은 홀수. 모순이므로 $\log_23$은 무리수.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-count',
    title: '경우의 수: 순열과 조합',
    summary: '합·곱의 법칙, 순열 $_nP_r$, 조합 $_nC_r$, 원순열, 중복조합 $_nH_r$, 포함-배제.',
    concept: M`
**합의 법칙 / 곱의 법칙.** 동시에 일어나지 않는 두 사건의 경우의 수는 더하고, 잇따라 일어나는 사건은 곱한다.

**순열.** 서로 다른 $n$개에서 $r$개를 골라 **일렬로 나열**: $_nP_r=\dfrac{n!}{(n-r)!}$.

**조합.** 서로 다른 $n$개에서 순서 없이 $r$개를 **고르기**: $_nC_r=\dfrac{n!}{r!(n-r)!}$. 성질: $_nC_r={}_nC_{n-r}$, $_nC_r={}_{n-1}C_{r-1}+{}_{n-1}C_r$.

**원순열.** 서로 다른 $n$개를 원형으로 배열: $(n-1)!$ (회전해서 같은 것은 하나로 본다).

**중복순열.** $n$종류에서 중복을 허락해 $r$개 나열: $n^r$.

**중복조합.** $n$종류에서 중복을 허락해 $r$개 고르기: $_nH_r={}_{n+r-1}C_r$. 방정식 $x_1+\cdots+x_n=r$의 음이 아닌 정수해의 개수와 같다.

**포함-배제.** $|A\cup B|=|A|+|B|-|A\cap B|$, 세 집합이면 $|A\cup B\cup C|=\sum|A|-\sum|A\cap B|+|A\cap B\cap C|$.

> 이웃하는 것은 **묶어서** 하나로, 이웃하지 않는 것은 나머지를 먼저 세우고 **사이에 끼워 넣는다**.
`,
    proofs: [
      {
        title: '조합의 공식',
        statement: M`$_nC_r=\dfrac{_nP_r}{r!}=\dfrac{n!}{r!(n-r)!}$.`,
        proof: M`
$n$개에서 $r$개를 골라 나열하는 일($_nP_r$가지)을 두 단계로 나눈다: 먼저 $r$개를 고르고($_nC_r$가지) 고른 $r$개를 나열한다($r!$가지).
곱의 법칙에 의해 $_nP_r={}_nC_r\cdot r!$.`,
      },
      {
        title: '파스칼의 법칙',
        statement: M`$1\le r\le n-1$일 때 $_nC_r={}_{n-1}C_{r-1}+{}_{n-1}C_r$.`,
        proof: M`
$n$개 중 특정한 원소 $a$를 하나 정한다. $r$개를 고르는 방법은

- $a$를 포함: 나머지 $n-1$개에서 $r-1$개 → $_{n-1}C_{r-1}$
- $a$를 포함하지 않음: 나머지 $n-1$개에서 $r$개 → $_{n-1}C_r$

두 경우는 겹치지 않으므로 합의 법칙에 의해 성립.`,
      },
      {
        title: '중복조합의 공식',
        statement: M`$x_1+x_2+\cdots+x_n=r$의 음이 아닌 정수해의 개수는 $_{n+r-1}C_r$이다.`,
        proof: M`
해 하나를 "공 $r$개와 칸막이 $n-1$개를 일렬로 늘어놓은 것"과 일대일로 대응시킨다. 칸막이 사이의 공의 개수가 차례로 $x_1,\dots,x_n$이다.
전체 $n+r-1$자리 중 공의 자리 $r$개를 고르면 배열이 정해지므로 $_{n+r-1}C_r$.`,
      },
    ],
    examples: [
      {
        title: '이웃하지 않게 세우기',
        problem: M`남학생 4명, 여학생 3명을 일렬로 세울 때 여학생끼리 서로 이웃하지 않게 세우는 방법의 수를 구하여라.`,
        solution: M`
남학생 4명을 먼저 세운다: $4!=24$.
남학생 사이와 양 끝의 빈자리 5곳 중 3곳에 여학생을 순서대로 넣는다: $_5P_3=60$.
따라서 $24\times60=1440$.`,
      },
      {
        title: '방정식의 정수해',
        problem: M`$x+y+z=10$을 만족하는 (1) 음이 아닌 정수해, (2) 양의 정수해의 개수를 구하여라.`,
        solution: M`
(1) $_3H_{10}={}_{12}C_{10}={}_{12}C_2=66$.

(2) $x=x'+1$ 등으로 두면 $x'+y'+z'=7$ ($x',y',z'\ge0$). $_3H_7={}_9C_7={}_9C_2=36$.`,
      },
      {
        title: '원순열',
        problem: M`6명이 원탁에 앉을 때, 특정한 두 사람 A, B가 이웃하게 앉는 방법의 수를 구하여라.`,
        solution: M`
A, B를 한 묶음으로 보면 5명의 원순열: $(5-1)!=24$. 묶음 안에서 A, B의 순서 $2$가지.
따라서 $24\times2=48$. (참고: 전체 원순열은 $5!=120$.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`숫자 $1,2,3,4,5$를 중복 없이 사용하여 만들 수 있는 세 자리 짝수의 개수를 구하여라.`,
        hint: M`일의 자리부터 정하자.`,
        answer: M`$24$`,
        solution: M`일의 자리는 $2$ 또는 $4$ ($2$가지), 나머지 두 자리는 남은 4개 중 2개를 나열 $_4P_2=12$. $2\times12=24$.`,
      },
      {
        difficulty: 2,
        problem: M`좌표평면에서 $(0,0)$에서 $(4,3)$까지 오른쪽 또는 위쪽으로 한 칸씩 움직이는 최단 경로 중, 점 $(2,1)$을 지나지 **않는** 경로의 수를 구하여라.`,
        hint: M`전체 경로 수에서 $(2,1)$을 지나는 경로 수를 빼자. 경로는 "오른쪽 $a$번, 위 $b$번"의 배열이다.`,
        answer: M`$17$`,
        solution: M`
전체: 7번 이동 중 위쪽 3번의 위치 → $_7C_3=35$.
$(2,1)$을 지남: $(0,0)\to(2,1)$은 $_3C_1=3$, $(2,1)\to(4,3)$은 $_4C_2=6$, 곱하면 $18$.
따라서 $35-18=17$.`,
      },
      {
        difficulty: 2,
        problem: M`같은 사과 5개를 세 사람에게 남김없이 나누어 줄 때, 각 사람이 적어도 1개씩 받는 방법의 수를 구하여라.`,
        hint: M`먼저 1개씩 나눠 주고 남은 것을 중복조합으로.`,
        answer: M`$6$`,
        solution: M`먼저 한 개씩 주면 남은 2개를 3명에게 나눈다: $_3H_2={}_4C_2=6$.`,
      },
      {
        difficulty: 3,
        problem: M`서로 다른 공 5개를 서로 다른 상자 3개에 넣을 때, 빈 상자가 없도록 넣는 방법의 수를 구하여라.`,
        hint: M`전체 $3^5$에서 "어떤 상자가 비는" 경우를 포함-배제로 빼자.`,
        answer: M`$150$`,
        solution: M`
$A_i$ = 상자 $i$가 비어 있는 경우. 전체 $3^5=243$.
$|A_i|=2^5=32$ (3개), $|A_i\cap A_j|=1^5=1$ (3개), $|A_1\cap A_2\cap A_3|=0$.
$|A_1\cup A_2\cup A_3|=3\cdot32-3\cdot1+0=93$. 답은 $243-93=150$.`,
      },
    ],
  },
  ],
});
})();
