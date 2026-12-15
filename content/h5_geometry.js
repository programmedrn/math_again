(function () {
const M = String.raw;
MATH.addCourse({
  id: 'h5',
  level: '고교',
  title: '기하와 벡터',
  desc: '이차곡선, 평면벡터와 내적, 공간좌표와 직선·평면의 방정식. 선형대수의 직관적 기초.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'h-conic',
    title: '이차곡선: 포물선·타원·쌍곡선',
    summary: '초점과 준선으로 정의한 이차곡선, 표준형, 접선의 방정식.',
    concept: M`
**포물선.** 초점 $F$와 준선 $l$에 이르는 거리가 같은 점의 자취.
$y^2=4px$: 초점 $(p,0)$, 준선 $x=-p$. ($x^2=4py$: 초점 $(0,p)$, 준선 $y=-p$.)

**타원.** 두 초점까지 거리의 합이 일정($2a$)한 점의 자취.
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a>b>0):\quad \text{초점 }(\pm c,0),\ c^2=a^2-b^2,\ \text{장축 }2a,\ \text{단축 }2b.$$

**쌍곡선.** 두 초점까지 거리의 차가 일정($2a$)한 점의 자취.
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1:\quad \text{초점 }(\pm c,0),\ c^2=a^2+b^2,\ \text{점근선 }y=\pm\frac bax.$$

**접선.** 곡선 위의 점 $(x_1,y_1)$에서의 접선 — "$x^2\to x_1x$, $y^2\to y_1y$, $2x\to x+x_1$"로 바꾼다:

- 포물선 $y^2=4px$: $y_1y=2p(x+x_1)$
- 타원: $\dfrac{x_1x}{a^2}+\dfrac{y_1y}{b^2}=1$, 쌍곡선: $\dfrac{x_1x}{a^2}-\dfrac{y_1y}{b^2}=1$

기울기 $m$인 접선: 포물선 $y=mx+\frac pm$, 타원 $y=mx\pm\sqrt{a^2m^2+b^2}$, 쌍곡선 $y=mx\pm\sqrt{a^2m^2-b^2}$.

> 초점이 나오는 문제는 대부분 **정의(거리)** 로 푸는 것이 빠르다. 좌표 계산은 최후의 수단.
`,
    proofs: [
      {
        title: '타원의 방정식',
        statement: M`두 초점 $F(c,0),F'(-c,0)$까지 거리의 합이 $2a$ ($a>c>0$)인 점의 자취는 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ ($b^2=a^2-c^2$)이다.`,
        proof: M`
$\sqrt{(x-c)^2+y^2}+\sqrt{(x+c)^2+y^2}=2a$. 한 근호를 이항해 제곱하면
$(x+c)^2+y^2=4a^2-4a\sqrt{(x-c)^2+y^2}+(x-c)^2+y^2$, 즉 $a\sqrt{(x-c)^2+y^2}=a^2-cx$.
다시 제곱: $a^2(x^2-2cx+c^2+y^2)=a^4-2a^2cx+c^2x^2$ ⟹ $(a^2-c^2)x^2+a^2y^2=a^2(a^2-c^2)$.
$b^2=a^2-c^2$로 두고 $a^2b^2$으로 나누면 된다. (역으로 이 방정식 위의 점은 조건을 만족함도 확인할 수 있다.)`,
      },
      {
        title: '타원의 접선',
        statement: M`타원 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 위의 점 $(x_1,y_1)$에서의 접선은 $\dfrac{x_1x}{a^2}+\dfrac{y_1y}{b^2}=1$.`,
        proof: M`
음함수 미분: $\frac{2x}{a^2}+\frac{2yy'}{b^2}=0$이므로 $y_1\ne0$이면 기울기 $-\frac{b^2x_1}{a^2y_1}$.
접선 $y-y_1=-\frac{b^2x_1}{a^2y_1}(x-x_1)$의 양변에 $\frac{y_1}{b^2}$을 곱해 정리하면 $\frac{x_1x}{a^2}+\frac{y_1y}{b^2}=\frac{x_1^2}{a^2}+\frac{y_1^2}{b^2}=1$.
$y_1=0$이면 점은 $(\pm a,0)$이고 접선 $x=\pm a$도 같은 식으로 표현된다.`,
      },
    ],
    examples: [
      {
        title: '포물선의 정의',
        problem: M`포물선 $y^2=8x$ 위의 점 $P$에서 초점까지의 거리가 $5$일 때 $P$의 $x$좌표를 구하여라.`,
        solution: M`$4p=8$, $p=2$: 초점 $(2,0)$, 준선 $x=-2$. 정의에 의해 $PF=$ ($P$에서 준선까지 거리) $=x+2=5$, $x=3$.`,
      },
      {
        title: '타원의 초점',
        problem: M`타원 $\dfrac{x^2}{25}+\dfrac{y^2}9=1$의 초점을 구하고, 타원 위의 점 $P$에 대해 $PF+PF'$을 구하여라.`,
        solution: M`$c^2=25-9=16$, 초점 $(\pm4,0)$. $PF+PF'=2a=10$.`,
      },
      {
        title: '쌍곡선의 초점과 점근선',
        problem: M`쌍곡선 $\dfrac{x^2}{16}-\dfrac{y^2}9=1$의 초점과 점근선을 구하여라.`,
        solution: M`$c^2=16+9=25$: 초점 $(\pm5,0)$. 점근선 $y=\pm\frac34x$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`초점이 $(0,3)$이고 준선이 $y=-3$인 포물선의 방정식을 구하여라.`,
        answer: M`$x^2=12y$`,
        solution: M`$\sqrt{x^2+(y-3)^2}=|y+3|$. 제곱하면 $x^2-6y=6y$, $x^2=12y$.`,
      },
      {
        difficulty: 1,
        problem: M`두 초점이 $(\pm3,0)$이고 장축의 길이가 $10$인 타원의 방정식을 구하여라.`,
        answer: M`$\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$`,
        solution: M`$a=5,\ c=3$, $b^2=25-9=16$.`,
      },
      {
        difficulty: 2,
        problem: M`타원 $\dfrac{x^2}4+y^2=1$ 위의 점 $\left(\sqrt2,\dfrac{\sqrt2}2\right)$에서의 접선의 방정식을 구하여라.`,
        answer: M`$x+2y=2\sqrt2$`,
        solution: M`$\frac{\sqrt2x}4+\frac{\sqrt2}2y=1$. 양변에 $2\sqrt2$를 곱하면 $x+2y=2\sqrt2$.`,
      },
      {
        difficulty: 3,
        problem: M`기울기가 $m$인 직선이 타원 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$에 접하면 $y=mx\pm\sqrt{a^2m^2+b^2}$임을 보여라.`,
        hint: M`$y=mx+n$을 대입한 $x$의 이차방정식의 판별식이 $0$.`,
        solution: M`
$b^2x^2+a^2(mx+n)^2=a^2b^2$ ⟹ $(b^2+a^2m^2)x^2+2a^2mnx+a^2(n^2-b^2)=0$.
$D/4=a^4m^2n^2-(b^2+a^2m^2)a^2(n^2-b^2)=a^2b^2(a^2m^2+b^2-n^2)=0$.
따라서 $n^2=a^2m^2+b^2$, $n=\pm\sqrt{a^2m^2+b^2}$.`,
      },
      {
        difficulty: 3,
        problem: M`쌍곡선 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ 위의 임의의 점에서 두 점근선까지의 거리의 곱이 일정함을 보이고 그 값을 구하여라.`,
        answer: M`$\dfrac{a^2b^2}{a^2+b^2}$`,
        solution: M`
점근선: $bx-ay=0$, $bx+ay=0$. 점 $(x,y)$에서의 거리의 곱은
$\dfrac{|bx-ay|}{\sqrt{a^2+b^2}}\cdot\dfrac{|bx+ay|}{\sqrt{a^2+b^2}}=\dfrac{|b^2x^2-a^2y^2|}{a^2+b^2}$.
쌍곡선 위에서 $b^2x^2-a^2y^2=a^2b^2$이므로 곱은 $\dfrac{a^2b^2}{a^2+b^2}$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-vector',
    title: '평면벡터와 내적',
    summary: '벡터의 연산, 위치벡터와 내분점, 성분, 내적과 수직 조건, 벡터로 하는 기하 증명.',
    concept: M`
**벡터.** 크기와 방향을 가진 양. 덧셈(평행사변형/삼각형 법칙), 실수배. $\vec a\parallel\vec b\iff\vec b=k\vec a$.

**위치벡터.** 원점 $O$를 시점으로 고정: $\overrightarrow{AB}=\vec b-\vec a$.
$AB$를 $m:n$으로 내분하는 점: $\dfrac{m\vec b+n\vec a}{m+n}$. 삼각형의 무게중심: $\dfrac{\vec a+\vec b+\vec c}3$.

**성분.** $\vec a=(a_1,a_2)$이면 $|\vec a|=\sqrt{a_1^2+a_2^2}$.

**내적.** 두 벡터가 이루는 각이 $\theta$ ($0\le\theta\le\pi$)일 때
$$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2.$$
성질: $\vec a\cdot\vec a=|\vec a|^2$, 교환·분배법칙. $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$ (영벡터가 아닐 때).

> 길이가 나오면 **제곱해서 내적으로**: $|\vec a+\vec b|^2=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2$.

**넓이.** $\triangle=\frac12\sqrt{|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2}=\frac12|a_1b_2-a_2b_1|$.
`,
    proofs: [
      {
        title: '내적의 성분 표현',
        statement: M`$\vec a=(a_1,a_2),\ \vec b=(b_1,b_2)$이면 $|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2$.`,
        proof: M`
$\vec a=\overrightarrow{OA},\ \vec b=\overrightarrow{OB}$인 삼각형 $OAB$에 코사인 법칙: $|\vec b-\vec a|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\theta$.
좌변 $=(b_1-a_1)^2+(b_2-a_2)^2=|\vec a|^2+|\vec b|^2-2(a_1b_1+a_2b_2)$. 비교하면 된다.`,
      },
      {
        title: '내분점의 위치벡터',
        statement: M`선분 $AB$를 $m:n$으로 내분하는 점 $P$의 위치벡터는 $\vec p=\dfrac{m\vec b+n\vec a}{m+n}$.`,
        proof: M`
$\overrightarrow{AP}=\frac m{m+n}\overrightarrow{AB}$이므로 $\vec p=\vec a+\frac m{m+n}(\vec b-\vec a)=\frac{(m+n)\vec a+m\vec b-m\vec a}{m+n}=\frac{m\vec b+n\vec a}{m+n}$.`,
      },
    ],
    examples: [
      {
        title: '사잇각',
        problem: M`$\vec a=(1,2),\ \vec b=(3,-1)$이 이루는 각 $\theta$에 대해 $\cos\theta$를 구하여라.`,
        solution: M`$\vec a\cdot\vec b=3-2=1$, $|\vec a|=\sqrt5$, $|\vec b|=\sqrt{10}$. $\cos\theta=\frac1{\sqrt{50}}=\frac{\sqrt2}{10}$.`,
      },
      {
        title: '길이 → 제곱 → 내적',
        problem: M`$|\vec a|=2,\ |\vec b|=3,\ |\vec a+\vec b|=4$일 때 $\vec a\cdot\vec b$와 $|\vec a-\vec b|$를 구하여라.`,
        solution: M`
$16=4+2\vec a\cdot\vec b+9$이므로 $\vec a\cdot\vec b=\frac32$.
$|\vec a-\vec b|^2=4-3+9=10$, $|\vec a-\vec b|=\sqrt{10}$.`,
      },
      {
        title: '벡터로 구한 넓이',
        problem: M`세 점 $A(0,0),\ B(3,1),\ C(1,4)$를 꼭짓점으로 하는 삼각형의 넓이를 구하여라.`,
        solution: M`$\overrightarrow{AB}=(3,1)$, $\overrightarrow{AC}=(1,4)$. 넓이 $=\frac12|3\cdot4-1\cdot1|=\frac{11}2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\vec a=(2,k)$와 $\vec b=(k-1,3)$이 서로 수직일 때 $k$를 구하여라.`,
        answer: M`$k=\dfrac25$`,
        solution: M`$2(k-1)+3k=0$, $5k=2$.`,
      },
      {
        difficulty: 1,
        problem: M`한 변의 길이가 $2$인 정삼각형 $ABC$에서 $\overrightarrow{AB}\cdot\overrightarrow{AC}$와 $\overrightarrow{AB}\cdot\overrightarrow{BC}$를 구하여라.`,
        hint: M`두 벡터의 **시점을 맞춰야** 사잇각이 보인다. $\overrightarrow{AB}$와 $\overrightarrow{BC}$의 사잇각은 $120^\circ$.`,
        answer: M`$2,\ -2$`,
        solution: M`$2\cdot2\cos60^\circ=2$. $\overrightarrow{AB}$와 $\overrightarrow{BC}$가 이루는 각은 $180^\circ-60^\circ=120^\circ$이므로 $2\cdot2\cos120^\circ=-2$.`,
      },
      {
        difficulty: 2,
        problem: M`평행사변형 법칙 $|\vec a+\vec b|^2+|\vec a-\vec b|^2=2(|\vec a|^2+|\vec b|^2)$을 증명하고, 이를 이용해 삼각형의 중선정리 $AB^2+AC^2=2(AM^2+BM^2)$ ($M$은 $BC$의 중점)를 유도하여라.`,
        hint: M`$M$을 원점으로 두고 $\vec b=\overrightarrow{MB}$, $\overrightarrow{MC}=-\vec b$, $\vec a=\overrightarrow{MA}$.`,
        solution: M`
전개하면 좌변 $=(|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2)+(|\vec a|^2-2\vec a\cdot\vec b+|\vec b|^2)=2|\vec a|^2+2|\vec b|^2$.
중선정리: $M$을 시점으로 $\vec a=\overrightarrow{MA}$, $\vec b=\overrightarrow{MB}$이면 $\overrightarrow{MC}=-\vec b$.
$\overrightarrow{BA}=\vec a-\vec b$, $\overrightarrow{CA}=\vec a+\vec b$이므로 $AB^2+AC^2=2(AM^2+BM^2)$.`,
      },
      {
        difficulty: 3,
        title: '수심의 존재',
        problem: M`삼각형의 세 꼭짓점에서 대변에 내린 수선은 한 점에서 만남을 벡터로 증명하여라.`,
        hint: M`$A,B$에서 내린 수선의 교점 $H$를 잡고 $(\vec h-\vec a)\cdot(\vec b-\vec c)=0$, $(\vec h-\vec b)\cdot(\vec c-\vec a)=0$을 더해 보자.`,
        solution: M`
$A$에서 $BC$에 내린 수선과 $B$에서 $CA$에 내린 수선은 평행하지 않으므로 한 점 $H$에서 만난다.
$(\vec h-\vec a)\cdot(\vec b-\vec c)=0$: $\vec h\cdot\vec b-\vec h\cdot\vec c-\vec a\cdot\vec b+\vec a\cdot\vec c=0$
$(\vec h-\vec b)\cdot(\vec c-\vec a)=0$: $\vec h\cdot\vec c-\vec h\cdot\vec a-\vec b\cdot\vec c+\vec a\cdot\vec b=0$
더하면 $\vec h\cdot\vec b-\vec h\cdot\vec a+\vec a\cdot\vec c-\vec b\cdot\vec c=0$, 즉 $(\vec h-\vec c)\cdot(\vec b-\vec a)=0$.
따라서 $CH\perp AB$이고, $C$에서 내린 수선도 $H$를 지난다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'h-space',
    title: '공간좌표, 직선과 평면',
    summary: '공간에서의 거리와 구, 공간벡터, 직선과 평면의 방정식, 점과 평면 사이 거리, 정사영.',
    concept: M`
**공간좌표.** 두 점 사이 거리 $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$. 내분점 공식은 평면과 같다.
구: $(x-a)^2+(y-b)^2+(z-c)^2=r^2$.

**공간벡터의 내적.** $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a||\vec b|\cos\theta$.

**직선.** 점 $A(x_1,y_1,z_1)$을 지나고 방향벡터 $\vec u=(l,m,n)$:
$$\frac{x-x_1}l=\frac{y-y_1}m=\frac{z-z_1}n\ (=t).$$

**평면.** 점 $A$를 지나고 법선벡터 $\vec n=(a,b,c)$: $a(x-x_1)+b(y-y_1)+c(z-z_1)=0$, 즉 $ax+by+cz+d=0$.
절편이 $p,q,r$이면 $\frac xp+\frac yq+\frac zr=1$.

**거리.** 점 $(x_0,y_0,z_0)$에서 평면 $ax+by+cz+d=0$까지 $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.

**각.** 두 평면의 각 = 법선벡터의 각(예각으로). 직선과 평면의 각 $\theta$: $\sin\theta=\frac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}$.

**정사영.** 넓이 $S$인 도형을 이루는 각이 $\theta$인 평면에 정사영하면 넓이는 $S\cos\theta$.

**삼수선 정리.** 평면 밖의 점 $P$, 평면 위의 직선 $l$, $P$에서 평면에 내린 수선의 발 $O$, $O$에서 $l$에 내린 수선의 발 $H$이면 $PH\perp l$.
`,
    proofs: [
      {
        title: '점과 평면 사이의 거리',
        statement: M`점 $P(x_0,y_0,z_0)$에서 평면 $\pi:ax+by+cz+d=0$까지의 거리는 $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.`,
        proof: M`
평면 위의 한 점 $Q(x_1,y_1,z_1)$을 잡으면 $ax_1+by_1+cz_1=-d$.
거리는 $\overrightarrow{QP}$를 법선 $\vec n=(a,b,c)$ 방향으로 정사영한 길이:
$$\frac{|\overrightarrow{QP}\cdot\vec n|}{|\vec n|}=\frac{|a(x_0-x_1)+b(y_0-y_1)+c(z_0-z_1)|}{\sqrt{a^2+b^2+c^2}}=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$`,
      },
      {
        title: '삼수선 정리',
        statement: M`$PO\perp\alpha$, $l\subset\alpha$, $OH\perp l$ ($H\in l$)이면 $PH\perp l$.`,
        proof: M`
$l$의 방향벡터를 $\vec u$라 하자. $PO\perp\alpha$이므로 $\overrightarrow{PO}\cdot\vec u=0$, 가정에서 $\overrightarrow{OH}\cdot\vec u=0$.
$\overrightarrow{PH}=\overrightarrow{PO}+\overrightarrow{OH}$이므로 $\overrightarrow{PH}\cdot\vec u=0$.`,
      },
    ],
    examples: [
      {
        title: '구의 방정식',
        problem: M`$x^2+y^2+z^2-2x+4y-6z=0$이 나타내는 구의 중심과 반지름을 구하여라.`,
        solution: M`완전제곱: $(x-1)^2+(y+2)^2+(z-3)^2=1+4+9=14$. 중심 $(1,-2,3)$, 반지름 $\sqrt{14}$.`,
      },
      {
        title: '세 점을 지나는 평면',
        problem: M`세 점 $(1,0,0),(0,2,0),(0,0,3)$을 지나는 평면의 방정식과, 원점에서 이 평면까지의 거리를 구하여라.`,
        solution: M`
절편형: $x+\frac y2+\frac z3=1$, 즉 $6x+3y+2z=6$.
거리: $\frac{|-6|}{\sqrt{36+9+4}}=\frac67$.`,
      },
      {
        title: '직선과 평면의 교점',
        problem: M`직선 $\dfrac{x-1}2=y+1=\dfrac z{-2}$와 평면 $x+y+z=3$의 교점을 구하여라.`,
        solution: M`
직선 위의 점: $(1+2t,\ -1+t,\ -2t)$. 대입: $1+2t-1+t-2t=t=3$.
교점 $(7,2,-6)$. (검산: $7+2-6=3$ ✓)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`점 $(1,1,1)$에서 평면 $2x-y+2z=9$까지의 거리를 구하여라.`,
        answer: M`$2$`,
        solution: M`$\frac{|2-1+2-9|}{\sqrt{4+1+4}}=\frac63=2$.`,
      },
      {
        difficulty: 1,
        problem: M`두 평면 $x+y=0$, $y+z=0$이 이루는 각의 크기를 구하여라.`,
        answer: M`$60^\circ$`,
        solution: M`법선 $(1,1,0),(0,1,1)$: $\cos\theta=\frac1{\sqrt2\sqrt2}=\frac12$, $\theta=60^\circ$.`,
      },
      {
        difficulty: 2,
        problem: M`평면 $\alpha$ 위의 넓이 $6$인 삼각형을, $\alpha$와 $60^\circ$의 각을 이루는 평면 $\beta$에 정사영한 도형의 넓이를 구하여라.`,
        answer: M`$3$`,
        solution: M`$6\cos60^\circ=3$.`,
      },
      {
        difficulty: 3,
        problem: M`한 모서리의 길이가 $6$인 정사면체 $ABCD$에서 두 면 $ABC$와 $BCD$가 이루는 각을 $\theta$라 할 때 $\cos\theta$를 구하여라.`,
        hint: M`$BC$의 중점 $M$을 잡으면 $AM\perp BC$, $DM\perp BC$이므로 $\theta=\angle AMD$.`,
        answer: M`$\dfrac13$`,
        solution: M`
$AM=DM=\frac{\sqrt3}2\cdot6=3\sqrt3$, $AD=6$. 코사인 법칙:
$\cos\theta=\dfrac{27+27-36}{2\cdot27}=\dfrac{18}{54}=\dfrac13$.`,
      },
    ],
  },
  ],
});
})();
