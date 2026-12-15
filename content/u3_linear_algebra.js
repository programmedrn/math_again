(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u3',
  level: '대학',
  title: '선형대수',
  desc: '연립방정식에서 출발해 벡터공간, 선형사상, 행렬식, 고유값, 내적공간까지.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'u-gauss',
    title: '연립일차방정식과 가우스 소거법',
    summary: '첨가행렬, 기본 행 연산, 기약 행 사다리꼴, 해의 개수, 역행렬 구하기.',
    concept: M`
**행렬 표현.** 연립방정식 $A\mathbf x=\mathbf b$를 첨가행렬 $[A\mid\mathbf b]$로 쓴다.

**기본 행 연산.** (1) 두 행 교환, (2) 한 행에 $0$이 아닌 상수 곱하기, (3) 한 행의 상수배를 다른 행에 더하기. 모두 되돌릴 수 있어서 **해집합을 바꾸지 않는다**.

**기약 행 사다리꼴(RREF).** 각 행의 첫 $0$ 아닌 성분(선행 1, pivot)이 $1$이고, 아래로 갈수록 오른쪽에 있으며, pivot이 있는 열의 다른 성분은 $0$. 모든 행렬은 행 연산으로 유일한 RREF가 된다.

**해의 구조.**

- 마지막 열에 pivot이 있으면(행 $[0\ \cdots\ 0\mid1]$) 해 없음.
- 아니면 pivot이 없는 열의 변수 = **자유변수**. 자유변수가 없으면 해가 하나, 있으면 무수히 많음.
- $\operatorname{rank}A$ = pivot의 개수. 해가 있을 때 자유변수 개수 $=n-\operatorname{rank}A$.
- $A\mathbf x=\mathbf b$의 해 전체 = (특수해 하나) + ($A\mathbf x=\mathbf 0$의 해 전체).

**역행렬.** $[A\mid I]$를 행 연산해서 $[I\mid B]$가 되면 $B=A^{-1}$. $I$가 안 나오면 $A$는 가역이 아니다.
$2\times2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
`,
    proofs: [
      {
        title: '행 연산은 해집합을 보존',
        statement: M`기본 행 연산을 한 연립방정식은 원래 연립방정식과 해집합이 같다.`,
        proof: M`
각 연산은 역연산이 같은 종류의 행 연산이다(교환↔교환, $c$배↔$\frac1c$배, $c$배 더하기↔$c$배 빼기).
원래 식을 만족하는 $\mathbf x$는 새 식들(원래 식들의 일차결합)도 만족한다. 역연산을 쓰면 반대 방향도 같다.`,
      },
      {
        title: '미지수가 많은 동차계',
        statement: M`$m<n$이면 $m\times n$ 동차계 $A\mathbf x=\mathbf 0$은 $\mathbf 0$이 아닌 해를 가진다.`,
        proof: M`
RREF에서 pivot은 각 행에 최대 하나이므로 pivot의 개수 $\le m<n$. 따라서 자유변수가 적어도 하나 있고, 그것을 $1$로 두면 $\mathbf 0$이 아닌 해를 얻는다. (동차계는 항상 해 $\mathbf 0$을 가지므로 불능은 아니다.)`,
      },
    ],
    examples: [
      {
        title: '해가 하나인 경우',
        problem: M`$\begin{cases}x+2y+z=4\\2x+y-z=2\\x-y+2z=2\end{cases}$를 가우스 소거법으로 풀어라.`,
        solution: M`
$R_2-2R_1$: $-3y-3z=-6$ ⟹ $y+z=2$. $R_3-R_1$: $-3y+z=-2$.
두 식을 빼면 $(y+z)-(-3y+z)=4y=4$, $y=1$, $z=1$. 대입하면 $x=4-2-1=1$.
해: $(1,1,1)$.`,
      },
      {
        title: '해가 무수히 많은 경우',
        problem: M`$\begin{cases}x+y+z=1\\x+2y+3z=2\end{cases}$의 해를 매개변수로 나타내어라.`,
        solution: M`
$\left[\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\end{array}\right]\to\left[\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\end{array}\right]\to\left[\begin{array}{ccc|c}1&0&-1&0\\0&1&2&1\end{array}\right]$.
$z=t$ (자유변수): $x=t$, $y=1-2t$. 해 $=(0,1,0)+t(1,-2,1)$ — 특수해 + 동차해.`,
      },
      {
        title: '역행렬 구하기',
        problem: M`$A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$의 역행렬을 $[A\mid I]$의 행 연산으로 구하여라.`,
        solution: M`
$\left[\begin{array}{cc|cc}2&1&1&0\\5&3&0&1\end{array}\right]\xrightarrow{R_2-\frac52R_1}\left[\begin{array}{cc|cc}2&1&1&0\\0&\frac12&-\frac52&1\end{array}\right]\xrightarrow{2R_2}\left[\begin{array}{cc|cc}2&1&1&0\\0&1&-5&2\end{array}\right]$
$\xrightarrow{R_1-R_2,\ \frac12R_1}\left[\begin{array}{cc|cc}1&0&3&-1\\0&1&-5&2\end{array}\right]$. $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ (공식과 일치, $\det A=1$).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\begin{cases}x+y=1\\2x+ky=3\end{cases}$의 해가 (1) 하나일, (2) 없을, (3) 무수히 많을 조건을 구하여라.`,
        answer: M`(1) $k\ne2$, (2) $k=2$, (3) 없음`,
        solution: M`
$R_2-2R_1$: $(k-2)y=1$. $k\ne2$이면 $y=\frac1{k-2}$로 유일. $k=2$이면 $0=1$이 되어 해 없음. 무수히 많아지는 $k$는 없다.`,
      },
      {
        difficulty: 2,
        problem: M`$A=\begin{pmatrix}1&0&1\\0&1&0\\1&0&2\end{pmatrix}$의 역행렬을 구하여라.`,
        answer: M`$\begin{pmatrix}2&0&-1\\0&1&0\\-1&0&1\end{pmatrix}$`,
        solution: M`
$[A\mid I]$에서 $R_3-R_1$: $(0,0,1\mid-1,0,1)$. $R_1-R_3$: $(1,0,0\mid2,0,-1)$. 둘째 행은 그대로.
$A^{-1}=\begin{pmatrix}2&0&-1\\0&1&0\\-1&0&1\end{pmatrix}$. (검산: $AA^{-1}=I$.)`,
      },
      {
        difficulty: 2,
        problem: M`$A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}$의 계수(rank)와 $A\mathbf x=\mathbf 0$의 해공간을 구하여라.`,
        answer: M`rank $2$, 해공간 $\{t(1,-2,1)\}$`,
        solution: M`
$R_2-2R_1=\mathbf 0$, $R_3-R_1=(0,-1,-2)$. RREF: $\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}$. pivot 2개 → rank $2$.
$z=t$: $x=t$, $y=-2t$.`,
      },
      {
        difficulty: 3,
        problem: M`$\mathbf x_p$가 $A\mathbf x=\mathbf b$의 한 해일 때, $A\mathbf x=\mathbf b$의 해 전체가 $\{\mathbf x_p+\mathbf h:A\mathbf h=\mathbf 0\}$임을 증명하여라.`,
        solution: M`
($\supseteq$) $A(\mathbf x_p+\mathbf h)=\mathbf b+\mathbf 0=\mathbf b$.
($\subseteq$) $A\mathbf x=\mathbf b$이면 $\mathbf h=\mathbf x-\mathbf x_p$가 $A\mathbf h=\mathbf b-\mathbf b=\mathbf 0$을 만족하고 $\mathbf x=\mathbf x_p+\mathbf h$.
(선형미분방정식의 "일반해 = 특수해 + 동차해"와 정확히 같은 구조다.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-vspace',
    title: '벡터공간과 부분공간',
    summary: '벡터공간의 공리와 예, 부분공간 판정법, 생성(span), 부분공간의 합과 직합.',
    concept: M`
**벡터공간.** 체 $F$ (보통 $\mathbb R$ 또는 $\mathbb C$) 위의 집합 $V$에 덧셈과 스칼라곱이 있고 8개의 공리(덧셈의 결합·교환, 영벡터, 역원, 스칼라곱의 결합, $1v=v$, 두 분배법칙)를 만족하면 벡터공간.

**예.** $\mathbb R^n$, 다항식 공간 $P_n$ (차수 $\le n$), 행렬 공간 $M_{m\times n}$, 함수 공간 $C[a,b]$, 수열 공간. "화살표"가 아니어도 벡터다.

**부분공간.** $W\subseteq V$가 같은 연산으로 벡터공간. 판정법:
$$W\ne\varnothing\ (\text{보통 }\mathbf 0\in W),\qquad u,v\in W,\ c\in F\Rightarrow u+cv\in W.$$
$\mathbf 0$을 포함하지 않으면 바로 탈락.

**생성.** $\operatorname{span}(S)$ = $S$의 원소들의 (유한) 일차결합 전체. $S$를 포함하는 가장 작은 부분공간.

**합과 직합.** $W_1+W_2=\{w_1+w_2\}$는 부분공간. $W_1\cap W_2=\{\mathbf 0\}$이면 직합 $W_1\oplus W_2$이고, 이때 분해 $v=w_1+w_2$가 유일하다.
교집합은 부분공간이지만 **합집합은 일반적으로 아니다**.
`,
    proofs: [
      {
        title: '공리에서 나오는 기본 성질',
        statement: M`벡터공간에서 $0v=\mathbf 0$이고 $(-1)v=-v$이다.`,
        proof: M`
$0v=(0+0)v=0v+0v$. 양변에 $-(0v)$를 더하면 $\mathbf 0=0v$.
$v+(-1)v=1v+(-1)v=(1-1)v=0v=\mathbf 0$이므로 $(-1)v$는 $v$의 덧셈 역원이고, 역원의 유일성에서 $(-1)v=-v$.`,
      },
      {
        title: '부분공간 판정법',
        statement: M`$V$의 공집합 아닌 부분집합 $W$가 $u+cv\in W$ ($u,v\in W$, $c\in F$)를 만족하면 $W$는 부분공간이다.`,
        proof: M`
$u\in W$를 잡으면 $u+(-1)u=\mathbf 0\in W$. 그러면 $\mathbf 0+cv=cv\in W$ (스칼라곱에 닫힘), $u+1\cdot v\in W$ (덧셈에 닫힘), $-v=(-1)v\in W$ (역원).
나머지 공리(결합·교환·분배 등)는 $V$에서 성립하므로 $W$에서도 저절로 성립한다.`,
      },
      {
        title: 'span은 가장 작은 부분공간',
        statement: M`$\operatorname{span}(S)$는 $S$를 포함하는 부분공간이고, $S$를 포함하는 모든 부분공간에 포함된다.`,
        proof: M`
두 일차결합의 합과 스칼라배는 다시 일차결합이므로 부분공간이고, $s=1\cdot s$이므로 $S$를 포함한다.
$W\supseteq S$인 부분공간은 덧셈·스칼라곱에 닫혀 있으므로 $S$의 모든 일차결합을 포함한다.`,
      },
    ],
    examples: [
      {
        title: '평면은 부분공간인가',
        problem: M`$W_1=\{(x,y,z):x+y-z=0\}$, $W_2=\{(x,y,z):x+y-z=1\}$은 $\mathbb R^3$의 부분공간인가?`,
        solution: M`
$W_1$: $\mathbf 0\in W_1$. $u,v\in W_1$이면 $(u+cv)$의 성분도 $x+y-z=0+c\cdot0=0$을 만족. 부분공간 (원점을 지나는 평면).
$W_2$: $\mathbf 0\notin W_2$이므로 아니다 (원점을 지나지 않는 평면).`,
      },
      {
        title: '다항식 공간의 부분공간',
        problem: M`$W=\{p\in P_2:p(1)=0\}$이 $P_2$의 부분공간임을 보이고, $W$를 생성하는 다항식을 찾아라.`,
        solution: M`
$0(1)=0$이고 $(p+cq)(1)=p(1)+cq(1)=0$. 부분공간.
$p(1)=0$ ⟺ $p(x)=(x-1)(a+bx)$ (인수정리)이므로 $W=\operatorname{span}\{x-1,\ x(x-1)\}$.`,
      },
      {
        title: '합집합은 부분공간이 아니다',
        problem: M`$\mathbb R^2$에서 $x$축과 $y$축의 합집합은 부분공간인가? 두 축의 합 $W_1+W_2$는?`,
        solution: M`
$(1,0)+(0,1)=(1,1)$은 어느 축에도 없으므로 합집합은 덧셈에 닫혀 있지 않다.
$W_1+W_2=\mathbb R^2$이고 $W_1\cap W_2=\{\mathbf 0\}$이므로 $\mathbb R^2=W_1\oplus W_2$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$W=\{(x,y)\in\mathbb R^2:xy\ge0\}$ (제1·3사분면과 축)은 부분공간인가?`,
        answer: M`아니다`,
        solution: M`스칼라곱에는 닫혀 있지만($c^2xy\ge0$) 덧셈에 닫혀 있지 않다: $(1,0)+(0,-1)=(1,-1)$, 곱 $-1<0$.`,
      },
      {
        difficulty: 1,
        problem: M`$n\times n$ 대칭행렬($A^T=A$) 전체가 $M_{n\times n}$의 부분공간임을 보여라.`,
        solution: M`$O^T=O$. $(A+cB)^T=A^T+cB^T=A+cB$.`,
      },
      {
        difficulty: 2,
        problem: M`$W_1\cup W_2$가 부분공간이면 $W_1\subseteq W_2$ 또는 $W_2\subseteq W_1$임을 증명하여라.`,
        hint: M`둘 다 아니라면 $w_1\in W_1\setminus W_2$, $w_2\in W_2\setminus W_1$을 잡고 $w_1+w_2$를 보자.`,
        solution: M`
둘 다 아니라고 하고 위처럼 $w_1,w_2$를 잡는다. $w_1+w_2\in W_1\cup W_2$이어야 한다.
$w_1+w_2\in W_1$이면 $w_2=(w_1+w_2)-w_1\in W_1$ — 모순. $W_2$에 있어도 같은 모순.`,
      },
      {
        difficulty: 3,
        problem: M`$M_{n\times n}=\{\text{대칭행렬}\}\oplus\{\text{반대칭행렬}\}$임을 증명하여라. ($A^T=-A$이면 반대칭)`,
        hint: M`$A=\frac{A+A^T}2+\frac{A-A^T}2$.`,
        solution: M`
합: 위 분해에서 첫 항은 대칭, 둘째 항은 반대칭이므로 모든 $A$가 합으로 표현된다.
교집합: $A^T=A$이고 $A^T=-A$이면 $A=-A$, $A=O$.
따라서 직합. (함수를 짝함수 + 홀함수로 쪼개는 것과 같은 구조.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-basis',
    title: '일차독립, 기저, 차원',
    summary: '일차독립과 종속, 기저와 좌표, 차원의 잘 정의됨(교환 정리), 기저의 확장, 차원 공식.',
    concept: M`
**일차독립.** $c_1v_1+\cdots+c_kv_k=\mathbf 0\Rightarrow c_1=\cdots=c_k=0$.
종속 ⟺ 어떤 $v_i$가 나머지의 일차결합.
$\mathbb R^n$에서 판정: 벡터들을 열로 하는 행렬의 rank가 $k$인지 ($n$개면 $\det\ne0$인지).

**기저.** 일차독립이면서 $V$를 생성하는 집합. 기저가 있으면 모든 $v$는 **유일하게** $v=\sum c_iv_i$로 표현되고, $(c_1,\dots,c_n)$을 좌표라 한다.

**차원.** 기저의 원소 개수 $\dim V$. 이것이 잘 정의되려면 "모든 기저의 크기가 같다"가 필요하다 — **교환 정리**: $V$를 생성하는 $m$개의 벡터가 있으면 일차독립인 집합의 크기는 $m$ 이하.

**따름정리.** $\dim V=n$이면

- $n$개보다 많은 벡터는 종속, 적은 벡터는 생성 불가.
- $n$개의 벡터에 대해: 일차독립 ⟺ 생성 ⟺ 기저. (하나만 확인하면 된다!)
- 일차독립인 집합은 기저로 확장할 수 있다.

**차원 공식.** $\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$ (포함-배제와 닮음).
`,
    proofs: [
      {
        title: '기저에 대한 표현의 유일성',
        statement: M`$\{v_1,\dots,v_n\}$이 기저이면 각 $v\in V$는 $\sum c_iv_i$로 유일하게 표현된다.`,
        proof: M`
생성하므로 표현은 존재. $\sum c_iv_i=\sum d_iv_i$이면 $\sum(c_i-d_i)v_i=\mathbf 0$이고, 일차독립이므로 $c_i=d_i$.`,
      },
      {
        title: '교환 정리',
        statement: M`$V=\operatorname{span}\{w_1,\dots,w_m\}$이면 $V$의 일차독립 집합 $\{u_1,\dots,u_k\}$에 대해 $k\le m$.`,
        proof: M`
각 $u_j=\sum_{i=1}^ma_{ij}w_i$로 쓴다. $k>m$이라 하자. $m\times k$ 동차계 $\sum_ja_{ij}c_j=0$ ($i=1..m$)은 미지수가 식보다 많으므로 $\mathbf 0$ 아닌 해 $(c_1,\dots,c_k)$가 있다(가우스 소거 단원).
그러면 $\sum_jc_ju_j=\sum_i\left(\sum_ja_{ij}c_j\right)w_i=\mathbf 0$ — $u$들의 일차독립에 모순.
따름: 두 기저 $B,B'$에 대해 $|B|\le|B'|$이고 $|B'|\le|B|$. 차원이 잘 정의된다.`,
      },
    ],
    examples: [
      {
        title: '독립 판정',
        problem: M`$(1,1,0),(0,1,1),(1,0,1)$은 $\mathbb R^3$의 기저인가?`,
        solution: M`
$\det\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}=1(1-0)-0+1(1-0)=2\ne0$이므로 일차독립.
$\dim\mathbb R^3=3$이고 3개가 독립이므로 기저 (생성은 따로 확인할 필요 없음).`,
      },
      {
        title: '다른 기저에 대한 좌표',
        problem: M`$P_2$의 기저 $\{1,\ x-1,\ (x-1)^2\}$에 대한 $x^2$의 좌표를 구하여라.`,
        solution: M`
$x^2=((x-1)+1)^2=(x-1)^2+2(x-1)+1$. 좌표 $(1,2,1)$.
(테일러 전개 $f(1)+f'(1)(x-1)+\frac{f''(1)}2(x-1)^2$와 같다.)`,
      },
      {
        title: '해공간의 기저와 차원',
        problem: M`$W=\{(x,y,z,w):x+y+z+w=0,\ x-y=0\}$의 기저와 차원을 구하여라.`,
        solution: M`
$x=y$, $2x+z+w=0$. 자유변수 $z,w$: $x=y=-\frac{z+w}2$.
$z=2,w=0$: $(-1,-1,2,0)$. $z=0,w=2$: $(-1,-1,0,2)$. 이 둘이 기저, $\dim W=2$ ($=4-\operatorname{rank}=4-2$).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$(1,2,3),(4,5,6),(7,8,9)$가 일차종속임을 보이고, 구체적인 종속 관계를 써라.`,
        answer: M`$v_1-2v_2+v_3=\mathbf 0$`,
        solution: M`$(1,2,3)-2(4,5,6)+(7,8,9)=(0,0,0)$. (등차 구조: $v_2-v_1=v_3-v_2$.)`,
      },
      {
        difficulty: 1,
        problem: M`$n\times n$ 대칭행렬 공간의 차원을 구하여라.`,
        answer: M`$\dfrac{n(n+1)}2$`,
        solution: M`대각선 위(포함)의 성분이 자유롭게 정해지고 나머지는 결정된다. 기저: $E_{ii}$ ($n$개), $E_{ij}+E_{ji}$ ($i<j$, $\frac{n(n-1)}2$개). 합 $\frac{n(n+1)}2$.`,
      },
      {
        difficulty: 2,
        problem: M`$\mathbb R^3$의 두 2차원 부분공간(원점을 지나는 두 평면)은 반드시 $\{\mathbf 0\}$이 아닌 교집합을 가짐을 차원 공식으로 보여라.`,
        solution: M`$\dim(W_1\cap W_2)=2+2-\dim(W_1+W_2)\ge4-3=1$. 즉 적어도 직선 하나를 공유한다.`,
      },
      {
        difficulty: 3,
        problem: M`함수 $e^x,\ e^{2x},\ e^{3x}$이 실함수 공간에서 일차독립임을 증명하여라.`,
        hint: M`$ae^x+be^{2x}+ce^{3x}=0$ (모든 $x$)을 $e^{3x}$로 나누고 $x\to\infty$.`,
        solution: M`
$ae^{-2x}+be^{-x}+c=0$에서 $x\to\infty$이면 $c=0$. 남은 식을 $e^{2x}$로 나누면 $ae^{-x}+b=0$, $x\to\infty$로 $b=0$. 그러면 $ae^x=0$, $a=0$.
(일반적으로 서로 다른 $\lambda_i$에 대해 $e^{\lambda_ix}$들은 독립 — 미분연산자의 서로 다른 고유값에 속하는 고유벡터이기 때문.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-linmap',
    title: '선형사상, 핵과 상, 차원 정리',
    summary: '선형사상과 행렬표현, 핵과 상, 단사 ⟺ 핵이 자명, 계수-퇴화차수 정리, 합성과 행렬곱.',
    concept: M`
**선형사상.** $T:V\to W$가 $T(u+cv)=T(u)+cT(v)$. 기저의 상이 정해지면 $T$ 전체가 결정된다.

**행렬표현.** 기저 $B=\{v_j\}$, $C=\{w_i\}$에 대해 $T(v_j)=\sum_ia_{ij}w_i$이면 $[T]_{C\leftarrow B}=(a_{ij})$ — **$j$번째 열 = $T(v_j)$의 좌표**.
합성 ↔ 행렬곱: $[S\circ T]=[S][T]$. 행렬곱의 정의가 이상해 보이는 이유가 바로 이것.

**핵과 상.** $\ker T=\{v:T(v)=\mathbf 0\}$, $\operatorname{im}T=\{T(v)\}$. 둘 다 부분공간.
$T$ 단사 ⟺ $\ker T=\{\mathbf 0\}$.
행렬 $A$에 대해 $\operatorname{im}A$ = 열공간, $\ker A$ = 영공간, $\operatorname{rank}A=\dim\operatorname{im}A$.

**계수-퇴화차수 정리 (차원 정리).**
$$\dim V=\dim\ker T+\dim\operatorname{im}T.$$
따름: $\dim V=\dim W$이면 $T$ 단사 ⟺ 전사 ⟺ 전단사(동형).

**기저 변환.** 같은 사상을 다른 기저로 쓰면 $[T]_{B'}=P^{-1}[T]_BP$ (닮음). 고유값 단원의 대각화는 "가장 단순하게 보이는 기저 찾기"이다.
`,
    proofs: [
      {
        title: '단사 ⟺ 핵이 자명',
        statement: M`선형사상 $T$가 단사 ⟺ $\ker T=\{\mathbf 0\}$.`,
        proof: M`
($\Rightarrow$) $T(v)=\mathbf 0=T(\mathbf 0)$이면 $v=\mathbf 0$.
($\Leftarrow$) $T(u)=T(v)$이면 $T(u-v)=\mathbf 0$이므로 $u-v=\mathbf 0$.`,
      },
      {
        title: '계수-퇴화차수 정리',
        statement: M`$V$가 유한차원이면 $\dim V=\dim\ker T+\dim\operatorname{im}T$.`,
        proof: M`
$\ker T$의 기저 $\{u_1,\dots,u_k\}$를 $V$의 기저 $\{u_1,\dots,u_k,v_1,\dots,v_r\}$로 확장한다. $\{T(v_1),\dots,T(v_r)\}$가 $\operatorname{im}T$의 기저임을 보이면 된다.
**생성**: $T(\sum a_iu_i+\sum b_jv_j)=\sum b_jT(v_j)$.
**독립**: $\sum b_jT(v_j)=\mathbf 0$이면 $\sum b_jv_j\in\ker T$이므로 $\sum b_jv_j=\sum a_iu_i$. 전체가 기저이므로 모든 계수가 $0$.`,
      },
    ],
    examples: [
      {
        title: '핵과 상 구하기',
        problem: M`$T:\mathbb R^3\to\mathbb R^2$, $T(x,y,z)=(x+y,\ y+z)$의 핵과 상을 구하고 차원 정리를 확인하여라.`,
        solution: M`
$\ker$: $x+y=0,\ y+z=0$ ⟹ $(t,-t,t)$, $\dim1$.
상: $T(1,0,0)=(1,0)$, $T(0,0,1)=(0,1)$이므로 $\mathbb R^2$ 전체, $\dim2$. $1+2=3$ ✓.`,
      },
      {
        title: '미분연산자의 행렬',
        problem: M`$D:P_3\to P_3$, $D(p)=p'$의 기저 $\{1,x,x^2,x^3\}$에 대한 행렬과 핵·상을 구하여라.`,
        solution: M`
$D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$을 열로: $\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix}$.
$\ker D$=상수 ($\dim1$), $\operatorname{im}D=P_2$ ($\dim3$). $1+3=4$ ✓. $D^4=O$ (멱영).`,
      },
      {
        title: '회전과 덧셈정리',
        problem: M`평면의 $\theta$ 회전 $R_\theta$의 행렬을 구하고, $R_\alpha R_\beta=R_{\alpha+\beta}$에서 삼각함수의 덧셈정리를 유도하여라.`,
        solution: M`
$R_\theta e_1=(\cos\theta,\sin\theta)$, $R_\theta e_2=(-\sin\theta,\cos\theta)$이므로 $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
$R_\alpha R_\beta$의 $(1,1)$ 성분 $\cos\alpha\cos\beta-\sin\alpha\sin\beta$, $(2,1)$ 성분 $\sin\alpha\cos\beta+\cos\alpha\sin\beta$. 회전을 연달아 하면 $R_{\alpha+\beta}$이므로 덧셈정리가 나온다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$T:\mathbb R^2\to\mathbb R^2$가 선형이고 $T(1,1)=(3,1)$, $T(1,-1)=(1,3)$일 때 표준기저에 대한 $T$의 행렬을 구하여라.`,
        answer: M`$\begin{pmatrix}2&1\\2&-1\end{pmatrix}$`,
        solution: M`
$e_1=\frac12[(1,1)+(1,-1)]$이므로 $T(e_1)=\frac12[(3,1)+(1,3)]=(2,2)$. $e_2=\frac12[(1,1)-(1,-1)]$이므로 $T(e_2)=(1,-1)$. 이것들을 열로.`,
      },
      {
        difficulty: 2,
        problem: M`$T(x,y,z)=(x-y,\ y-z,\ z-x)$의 핵, 상, 계수를 구하여라.`,
        answer: M`$\ker T=\operatorname{span}\{(1,1,1)\}$, $\operatorname{im}T=\{(a,b,c):a+b+c=0\}$, rank $2$`,
        solution: M`
$\ker$: $x=y=z$. 상의 원소는 성분의 합이 $0$이고, 차원 정리로 $\dim\operatorname{im}=3-1=2$이므로 평면 $a+b+c=0$ 전체.`,
      },
      {
        difficulty: 2,
        problem: M`$m<n$인 $m\times n$ 행렬 $A$에 대해 $A\mathbf x=\mathbf 0$이 비자명해를 가짐을 차원 정리로 보여라.`,
        solution: M`$\dim\ker A=n-\operatorname{rank}A\ge n-m>0$. (rank는 $\dim\mathbb R^m=m$ 이하.)`,
      },
      {
        difficulty: 3,
        problem: M`$n\times n$ 정사각행렬 $A,B$에 대해 $AB=I$이면 $BA=I$임을 증명하여라.`,
        hint: M`$B\mathbf x=\mathbf 0$이면 $\mathbf x=AB\mathbf x=\mathbf 0$. $B$는 단사.`,
        solution: M`
$B$는 단사이고 정의역·공역의 차원이 같으므로 차원 정리에 의해 전단사, 즉 역행렬 $B^{-1}$이 있다.
$A=A(BB^{-1})=(AB)B^{-1}=B^{-1}$이므로 $BA=BB^{-1}=I$.
(무한차원에서는 거짓: 수열 공간의 왼쪽 이동·오른쪽 이동.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-det',
    title: '행렬식',
    summary: '행렬식의 성질(다중선형·교대), 여인수 전개, 곱셈 공식, 가역성 판정, 크래머 공식, 부피.',
    concept: M`
**특징짓는 성질.** $\det$는 $n\times n$ 행렬의 함수로서 다음 셋으로 **유일하게** 결정된다.

1. 각 행에 대해 선형 (다중선형)
2. 두 행이 같으면 $0$ (교대) — 따라서 두 행을 바꾸면 부호가 바뀐다
3. $\det I=1$

**행 연산의 효과.** 교환: $\times(-1)$. $c$배: $\times c$. 한 행의 배수 더하기: 변화 없음. 그래서 행 연산으로 삼각행렬을 만들면 계산이 쉽다 (삼각행렬의 det = 대각 성분의 곱).

**여인수 전개.** $\det A=\sum_j(-1)^{i+j}a_{ij}M_{ij}$ (아무 행이나 열로). $2\times2$: $ad-bc$.

**핵심 정리.**

- $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=\frac1{\det A}$.
- $A$ 가역 ⟺ $\det A\ne0$ ⟺ 열(행)들이 일차독립 ⟺ $\operatorname{rank}A=n$.

**기하학적 의미.** $|\det A|$ = 열벡터들이 만드는 평행육면체의 부피 = 선형사상 $A$가 부피를 몇 배 하는가. 부호는 방향(뒤집힘 여부).

**크래머 공식.** $\det A\ne0$이면 $A\mathbf x=\mathbf b$의 해는 $x_i=\dfrac{\det A_i}{\det A}$ ($A_i$: $i$열을 $\mathbf b$로 바꾼 행렬).
`,
    proofs: [
      {
        title: '행 교환은 부호를 바꾼다',
        statement: M`다중선형·교대 성질만으로, 두 행을 바꾸면 행렬식의 부호가 바뀐다.`,
        proof: M`
$i,j$행 자리에 $(u,v)$가 있는 행렬식을 $D(u,v)$로 쓰자(나머지 행 고정). 교대성으로 $D(u+v,u+v)=0$.
다중선형으로 전개: $D(u,u)+D(u,v)+D(v,u)+D(v,v)=0$. 첫째·넷째는 $0$이므로 $D(u,v)=-D(v,u)$.`,
      },
      {
        title: '가역 ⟺ 행렬식이 0이 아님',
        statement: M`$A$가 가역 ⟺ $\det A\ne0$. ($\det(AB)=\det A\det B$는 사용)`,
        proof: M`
($\Rightarrow$) $1=\det I=\det(AA^{-1})=\det A\det A^{-1}$이므로 $\det A\ne0$.
($\Leftarrow$) $A$가 가역이 아니면 행 연산으로 얻은 사다리꼴 $R$에 영행이 있어 $\det R=0$. 행 연산은 행렬식에 $0$이 아닌 수를 곱할 뿐이므로 $\det A=0$. 대우를 취하면 된다.`,
      },
    ],
    examples: [
      {
        title: '3×3 여인수 전개',
        problem: M`$\det\begin{pmatrix}2&1&3\\0&-1&4\\1&2&0\end{pmatrix}$을 구하여라.`,
        solution: M`
첫 행 전개: $2\begin{vmatrix}-1&4\\2&0\end{vmatrix}-1\begin{vmatrix}0&4\\1&0\end{vmatrix}+3\begin{vmatrix}0&-1\\1&2\end{vmatrix}=2(-8)-(-4)+3(1)=-9$.`,
      },
      {
        title: '방데르몽드 행렬식',
        problem: M`$\det\begin{pmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{pmatrix}=(b-a)(c-a)(c-b)$임을 보여라.`,
        solution: M`
$R_2-R_1$, $R_3-R_1$: $\begin{vmatrix}1&a&a^2\\0&b-a&b^2-a^2\\0&c-a&c^2-a^2\end{vmatrix}=(b-a)(c-a)\begin{vmatrix}1&b+a\\1&c+a\end{vmatrix}=(b-a)(c-a)(c-b)$.
그래서 서로 다른 $a,b,c$를 지나는 2차 이하 다항식은 유일하다(라그랑주 보간의 유일성).`,
      },
      {
        title: '넓이로서의 행렬식',
        problem: M`$(3,1)$과 $(1,2)$가 만드는 평행사변형의 넓이를 구하여라.`,
        solution: M`$\left|\det\begin{pmatrix}3&1\\1&2\end{pmatrix}\right|=|6-1|=5$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$3\times3$ 행렬 $A$의 $\det A=5$일 때 $\det(2A)$, $\det(A^{-1})$, $\det(A^TA)$를 구하여라.`,
        answer: M`$40,\ \frac15,\ 25$`,
        solution: M`$\det(2A)=2^3\cdot5=40$ (각 행에서 $2$가 나옴). $\det A^{-1}=\frac15$. $\det(A^TA)=5\cdot5=25$.`,
      },
      {
        difficulty: 1,
        problem: M`크래머 공식으로 $\begin{cases}2x+y=5\\x-y=1\end{cases}$을 풀어라.`,
        answer: M`$x=2,\ y=1$`,
        solution: M`$\det A=-2-1=-3$. $x=\frac{\begin{vmatrix}5&1\\1&-1\end{vmatrix}}{-3}=\frac{-6}{-3}=2$, $y=\frac{\begin{vmatrix}2&5\\1&1\end{vmatrix}}{-3}=\frac{-3}{-3}=1$.`,
      },
      {
        difficulty: 2,
        problem: M`$\det\begin{pmatrix}1&1&1&1\\1&2&2&2\\1&2&3&3\\1&2&3&4\end{pmatrix}$을 구하여라.`,
        hint: M`아래 행에서 바로 위 행을 빼 나가자.`,
        answer: M`$1$`,
        solution: M`$R_4-R_3,\ R_3-R_2,\ R_2-R_1$ (아래부터): $\begin{pmatrix}1&1&1&1\\0&1&1&1\\0&0&1&1\\0&0&0&1\end{pmatrix}$. 상삼각이므로 $1$.`,
      },
      {
        difficulty: 3,
        problem: M`$n$이 홀수이면 $n\times n$ 실 반대칭행렬($A^T=-A$)은 가역이 아님을 보여라.`,
        solution: M`$\det A=\det A^T=\det(-A)=(-1)^n\det A=-\det A$이므로 $\det A=0$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-eigen',
    title: '고유값과 대각화',
    summary: '고유값·고유벡터, 특성다항식, 서로 다른 고유값의 고유벡터는 독립, 대각화와 거듭제곱, 피보나치.',
    concept: M`
**정의.** $A\mathbf v=\lambda\mathbf v$, $\mathbf v\ne\mathbf 0$이면 $\lambda$는 고유값, $\mathbf v$는 고유벡터. "그 방향으로는 늘이기만 한다."

**구하는 법.** $(A-\lambda I)\mathbf v=\mathbf 0$이 비자명해를 가짐 ⟺ $\det(A-\lambda I)=0$ (특성방정식).
고유값을 구한 뒤 각 $\lambda$에 대해 $\ker(A-\lambda I)$ (고유공간)를 구한다.

**유용한 사실.** $\operatorname{tr}A=\sum\lambda_i$, $\det A=\prod\lambda_i$ (복소수 고유값과 중복 포함). 삼각행렬의 고유값은 대각 성분.

**대각화.** $A=PDP^{-1}$ ($D$ 대각) ⟺ $A$가 일차독립인 고유벡터 $n$개를 가짐. 이때 $P$의 열 = 고유벡터, $D$의 대각 = 고유값.

- 서로 다른 고유값이 $n$개면 대각화 가능.
- 중근이면 고유공간의 차원(기하적 중복도)이 대수적 중복도와 같아야 한다.

**왜 유용한가.** $A^k=PD^kP^{-1}$ — 점화식, 마르코프 연쇄, 미분방정식계가 모두 이것으로 풀린다.
`,
    proofs: [
      {
        title: '서로 다른 고유값의 고유벡터는 독립',
        statement: M`$\lambda_1,\dots,\lambda_k$가 서로 다른 고유값이고 $\mathbf v_i$가 각각의 고유벡터이면 $\{\mathbf v_1,\dots,\mathbf v_k\}$는 일차독립이다.`,
        proof: M`
$k$에 대한 귀납법. $k=1$은 $\mathbf v_1\ne\mathbf 0$이므로 자명.
$\sum_{i=1}^kc_i\mathbf v_i=\mathbf 0$이라 하자. $A$를 적용: $\sum c_i\lambda_i\mathbf v_i=\mathbf 0$. 원래 식에 $\lambda_k$를 곱해 빼면 $\sum_{i=1}^{k-1}c_i(\lambda_i-\lambda_k)\mathbf v_i=\mathbf 0$.
귀납 가정으로 $c_i(\lambda_i-\lambda_k)=0$, $\lambda_i\ne\lambda_k$이므로 $c_i=0$ ($i<k$). 그러면 $c_k\mathbf v_k=\mathbf 0$, $c_k=0$.`,
      },
      {
        title: '대각화 판정',
        statement: M`$A$가 대각화 가능 ⟺ $A$의 고유벡터로 이루어진 기저가 존재.`,
        proof: M`
$P=[\mathbf v_1\cdots\mathbf v_n]$, $D=\operatorname{diag}(\lambda_i)$에 대해 $AP=[A\mathbf v_1\cdots A\mathbf v_n]$, $PD=[\lambda_1\mathbf v_1\cdots\lambda_n\mathbf v_n]$.
따라서 $AP=PD$ ⟺ 각 $\mathbf v_i$가 고유벡터(또는 $\mathbf 0$). $P$가 가역 ⟺ $\mathbf v_i$들이 독립. 둘을 합치면 $A=PDP^{-1}$ ⟺ 고유벡터 기저.`,
      },
    ],
    examples: [
      {
        title: '고유값과 고유벡터',
        problem: M`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$의 고유값과 고유벡터를 구하여라.`,
        solution: M`
$\det(A-\lambda I)=(2-\lambda)^2-1=(\lambda-1)(\lambda-3)$.
$\lambda=1$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\mathbf v=\mathbf 0$ ⟹ $\mathbf v=(1,-1)$. $\lambda=3$: $\mathbf v=(1,1)$.
확인: $\operatorname{tr}=4=1+3$, $\det=3=1\cdot3$.`,
      },
      {
        title: '대각화로 거듭제곱',
        problem: M`위의 $A$에 대해 $A^n$을 구하여라.`,
        solution: M`
$P=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $D=\operatorname{diag}(1,3)$, $P^{-1}=\frac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}$.
$A^n=PD^nP^{-1}=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$. ($n=1$이면 $A$ ✓)`,
      },
      {
        title: '대각화 불가능',
        problem: M`$J=\begin{pmatrix}1&1\\0&1\end{pmatrix}$이 대각화 불가능함을 보여라.`,
        solution: M`
고유값은 $1$ (중근). $J-I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$의 핵은 $\operatorname{span}\{(1,0)\}$, 1차원.
독립인 고유벡터가 2개 없으므로 대각화 불가능. (이런 행렬을 다루는 것이 조르당 표준형.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$의 고유값과 고유벡터를 구하여라.`,
        answer: M`$\lambda=2$: $(1,1)$; $\lambda=3$: $(2,1)$`,
        solution: M`
$(4-\lambda)(1-\lambda)+2=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)$.
$\lambda=2$: $\begin{pmatrix}2&-2\\1&-1\end{pmatrix}$ ⟹ $(1,1)$. $\lambda=3$: $\begin{pmatrix}1&-2\\1&-2\end{pmatrix}$ ⟹ $(2,1)$.`,
      },
      {
        difficulty: 1,
        problem: M`$90^\circ$ 회전행렬 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$은 실수 고유값을 갖지 않음을 보이고 그 이유를 기하적으로 설명하여라.`,
        solution: M`$\lambda^2+1=0$, 고유값 $\pm i$. 기하적으로 $90^\circ$ 회전은 방향을 유지하는 ($0$이 아닌) 벡터가 없다.`,
      },
      {
        difficulty: 2,
        title: '비네 공식',
        problem: M`$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$을 이용해 피보나치 수의 일반항 $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$을 유도하여라. ($F_0=0,F_1=1$, $\varphi,\psi=\frac{1\pm\sqrt5}2$)`,
        hint: M`특성방정식 $\lambda^2-\lambda-1=0$. 고유벡터 $(\lambda,1)$. 초기벡터 $(1,0)$을 고유벡터의 결합으로.`,
        solution: M`
$A$의 고유값은 $\lambda^2-\lambda-1=0$의 근 $\varphi,\psi$. 고유벡터는 $(\lambda,1)$: 실제로 $A(\lambda,1)=(\lambda+1,\lambda)=\lambda(\lambda,1)$ (∵ $\lambda^2=\lambda+1$).
$(F_1,F_0)=(1,0)=\frac1{\sqrt5}[(\varphi,1)-(\psi,1)]$ ($\varphi-\psi=\sqrt5$).
$A^n$을 적용하면 $(F_{n+1},F_n)=\frac1{\sqrt5}[\varphi^n(\varphi,1)-\psi^n(\psi,1)]$. 둘째 성분: $F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$.`,
      },
      {
        difficulty: 3,
        problem: M`$A^2=A$인 행렬(사영)의 고유값은 $0$ 또는 $1$뿐이고, $A$는 대각화 가능함을 보여라.`,
        hint: M`$\mathbf v=A\mathbf v+(\mathbf v-A\mathbf v)$. 각각 어느 고유공간에 있는가?`,
        solution: M`
$A\mathbf v=\lambda\mathbf v$이면 $\lambda\mathbf v=A\mathbf v=A^2\mathbf v=\lambda^2\mathbf v$, $\lambda^2=\lambda$.
임의의 $\mathbf v=A\mathbf v+(\mathbf v-A\mathbf v)$에서 $A(A\mathbf v)=A\mathbf v$ (고유값 $1$의 고유공간), $A(\mathbf v-A\mathbf v)=\mathbf 0$ (고유값 $0$). 따라서 $V=E_1+E_0$이고, 두 고유공간의 기저를 합치면 고유벡터 기저 — 대각화 가능.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-inner',
    title: '내적공간, 그람-슈미트, 스펙트럼 정리',
    summary: '내적과 노름, 코시-슈바르츠, 정규직교기저와 그람-슈미트, 정사영과 최소제곱, 대칭행렬의 직교대각화.',
    concept: M`
**내적.** $\langle u,v\rangle$이 (1) 첫 성분에 선형, (2) 대칭 $\langle u,v\rangle=\langle v,u\rangle$, (3) 양의 정부호 $\langle v,v\rangle>0$ ($v\ne\mathbf 0$). 노름 $\|v\|=\sqrt{\langle v,v\rangle}$.
예: $\mathbb R^n$의 점곱, 함수공간의 $\langle f,g\rangle=\int_a^bfg\,dx$.

**코시-슈바르츠.** $|\langle u,v\rangle|\le\|u\|\|v\|$. 그래서 각 $\cos\theta=\frac{\langle u,v\rangle}{\|u\|\|v\|}$를 정의할 수 있다. 삼각부등식도 여기서 나온다.

**정사영.** $v$의 $u$ 방향 성분 $\operatorname{proj}_uv=\dfrac{\langle v,u\rangle}{\langle u,u\rangle}u$. 정규직교기저 $\{e_i\}$를 가진 부분공간 $W$로의 정사영 $\sum\langle v,e_i\rangle e_i$은 $W$에서 $v$에 **가장 가까운** 점이다.

**그람-슈미트.** 독립인 $v_1,v_2,\dots$에서 앞의 방향 성분을 빼며 정규직교기저를 만든다:
$w_k=v_k-\sum_{i<k}\langle v_k,e_i\rangle e_i$, $e_k=\frac{w_k}{\|w_k\|}$.

**최소제곱.** $A\mathbf x=\mathbf b$가 해가 없을 때 $\|A\mathbf x-\mathbf b\|$를 최소화하는 $\hat{\mathbf x}$는 정규방정식 $A^TA\hat{\mathbf x}=A^T\mathbf b$의 해.

**스펙트럼 정리.** 실대칭행렬은 실수 고유값만 가지며, 정규직교 고유벡터 기저로 대각화된다: $A=QDQ^T$ ($Q^TQ=I$).
`,
    proofs: [
      {
        title: '코시-슈바르츠 부등식',
        statement: M`내적공간에서 $|\langle u,v\rangle|\le\|u\|\|v\|$.`,
        proof: M`
$v=\mathbf 0$이면 자명. 아니면 모든 실수 $t$에 대해
$0\le\|u-tv\|^2=\|u\|^2-2t\langle u,v\rangle+t^2\|v\|^2.$
$t$의 이차식이 항상 $\ge0$이므로 판별식 $\le0$: $4\langle u,v\rangle^2-4\|u\|^2\|v\|^2\le0$.
(고교의 코시-슈바르츠는 $\mathbb R^2$ 점곱의 특수한 경우.)`,
      },
      {
        title: '실대칭행렬의 고유값과 고유벡터',
        statement: M`$A$가 실대칭행렬이면 (1) 고유값은 실수이고, (2) 서로 다른 고유값의 고유벡터는 직교한다.`,
        proof: M`
(1) $A\mathbf v=\lambda\mathbf v$ ($\mathbf v\in\mathbb C^n$)라 하자. $\bar{\mathbf v}^TA\mathbf v=\lambda\|\mathbf v\|^2$. 좌변의 켤레는 $\mathbf v^TA\bar{\mathbf v}=(\bar{\mathbf v}^TA^T\mathbf v)^T=\bar{\mathbf v}^TA\mathbf v$ (스칼라, $A$ 실대칭)이므로 좌변은 실수. $\|\mathbf v\|^2>0$이므로 $\lambda$는 실수.
(2) $A\mathbf u=\lambda\mathbf u$, $A\mathbf v=\mu\mathbf v$. $\lambda\langle\mathbf u,\mathbf v\rangle=\langle A\mathbf u,\mathbf v\rangle=\langle\mathbf u,A\mathbf v\rangle=\mu\langle\mathbf u,\mathbf v\rangle$ ($A^T=A$). $\lambda\ne\mu$이므로 $\langle\mathbf u,\mathbf v\rangle=0$.`,
      },
    ],
    examples: [
      {
        title: '그람-슈미트',
        problem: M`$v_1=(1,1,0),\ v_2=(1,0,1)$이 생성하는 평면의 정규직교기저를 구하여라.`,
        solution: M`
$e_1=\frac1{\sqrt2}(1,1,0)$. $\langle v_2,e_1\rangle=\frac1{\sqrt2}$이므로 $w_2=(1,0,1)-\frac12(1,1,0)=\left(\frac12,-\frac12,1\right)$.
$\|w_2\|=\sqrt{\frac32}$, $e_2=\frac1{\sqrt6}(1,-1,2)$. 확인: $e_1\cdot e_2=0$.`,
      },
      {
        title: '정사영과 거리',
        problem: M`$\mathbf b=(1,2,3)$을 직선 $\operatorname{span}\{(1,1,1)\}$에 정사영하고, $\mathbf b$에서 직선까지의 거리를 구하여라.`,
        solution: M`
$\operatorname{proj}=\frac{6}{3}(1,1,1)=(2,2,2)$. 수직 성분 $(1,2,3)-(2,2,2)=(-1,0,1)$, 거리 $\sqrt2$.`,
      },
      {
        title: '최소제곱 직선',
        problem: M`세 점 $(0,0),(1,1),(2,3)$에 가장 잘 맞는 직선 $y=a+bx$를 최소제곱으로 구하여라.`,
        solution: M`
$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$, $\mathbf b=(0,1,3)$. $A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, $A^T\mathbf b=(4,7)$.
$3a+3b=4$, $3a+5b=7$ ⟹ $b=\frac32$, $a=-\frac16$. 직선 $y=-\frac16+\frac32x$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`직교행렬 $Q$ ($Q^TQ=I$)에 대해 $\|Q\mathbf x\|=\|\mathbf x\|$이고 $\det Q=\pm1$임을 보여라.`,
        solution: M`$\|Q\mathbf x\|^2=\mathbf x^TQ^TQ\mathbf x=\mathbf x^T\mathbf x$. $\det(Q^TQ)=(\det Q)^2=1$.`,
      },
      {
        difficulty: 2,
        problem: M`$P_2$에 내적 $\langle f,g\rangle=\int_{-1}^1f(x)g(x)\,dx$를 줄 때, $\{1,x,x^2\}$에 그람-슈미트를 적용하여 직교기저(정규화 생략)를 구하여라.`,
        answer: M`$1,\ x,\ x^2-\frac13$`,
        solution: M`
$\langle x,1\rangle=\int_{-1}^1x\,dx=0$이므로 $x$는 이미 $1$과 직교.
$x^2$: $\langle x^2,1\rangle=\frac23$, $\langle1,1\rangle=2$, $\langle x^2,x\rangle=0$. $x^2-\frac{2/3}2\cdot1=x^2-\frac13$.
(상수배 하면 르장드르 다항식 $P_2=\frac12(3x^2-1)$.)`,
      },
      {
        difficulty: 2,
        problem: M`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$을 직교대각화($A=QDQ^T$)하여라.`,
        answer: M`$Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $D=\operatorname{diag}(1,3)$`,
        solution: M`고유값 $1,3$, 고유벡터 $(1,-1),(1,1)$ — 서로 직교(스펙트럼 정리). 정규화해서 열로 쓰면 $Q$, $Q^{-1}=Q^T$.`,
      },
      {
        difficulty: 3,
        title: '이차곡선의 주축',
        problem: M`곡선 $2x^2+2xy+2y^2=1$이 어떤 곡선인지 판정하고 주축의 방향과 반지름을 구하여라.`,
        hint: M`$\mathbf x^TA\mathbf x$, $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. 고유벡터 좌표로 바꾸면 교차항이 사라진다.`,
        answer: M`타원 $u^2+3v^2=1$; $(1,-1)$ 방향 반지름 $1$, $(1,1)$ 방향 반지름 $\frac1{\sqrt3}$`,
        solution: M`
$\mathbf x=Q\mathbf u$ ($\mathbf u=(u,v)$)로 두면 $\mathbf x^TA\mathbf x=\mathbf u^TD\mathbf u=u^2+3v^2=1$. 고유값이 모두 양수이므로 타원.
$u$축 = $(1,-1)$ 방향(반지름 $1$), $v$축 = $(1,1)$ 방향(반지름 $\frac1{\sqrt3}$). 직교행렬은 길이를 보존하므로 모양은 그대로다.`,
      },
    ],
  },
  ],
});
})();
