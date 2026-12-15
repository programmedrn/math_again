// 보강: 선형대수, 대수학, 위상 입문 — 개념에서 쓴 정리의 증명과 응용·증명 문제
(function () {
const M = String.raw;
const X = (id, more) => MATH.extend(id, more);

X('u-gauss', {
  proofs: [
    {
      title: '$[A\\mid I]\\to[I\\mid B]$이면 $B=A^{-1}$',
      statement: M`행 연산으로 $[A\mid I]$를 $[I\mid B]$로 만들 수 있으면 $B=A^{-1}$이다.`,
      proof: M`
각 기본 행 연산은 왼쪽에 기본행렬 $E$를 곱하는 것과 같다(단위행렬에 같은 연산을 한 행렬). 그리고 $E$는 가역이다(되돌리는 연산).
연산들을 $E_k\cdots E_1=:B$라 하면 $B[A\mid I]=[BA\mid B]=[I\mid B]$. 따라서 $BA=I$.
$B$는 가역행렬들의 곱이므로 가역이고, $A=B^{-1}$, 즉 $AB=I$도 성립한다.`,
    },
    {
      title: '$2\\times2$ 역행렬 공식',
      statement: M`$ad-bc\ne0$이면 $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
      proof: M`$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}$. 반대 순서도 같다. 양변을 $ad-bc$로 나눈다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '화학 반응식',
      problem: M`프로페인 연소 반응 $x\,\mathrm{C_3H_8}+y\,\mathrm{O_2}\to z\,\mathrm{CO_2}+w\,\mathrm{H_2O}$의 계수를 연립일차방정식으로 맞춰라 (가장 작은 자연수).`,
      answer: M`$1,5,3,4$`,
      solution: M`
원자 보존: C: $3x=z$, H: $8x=2w$, O: $2y=2z+w$. 동차계이고 미지수 4개, 식 3개이므로 자유변수 1개.
$x=t$: $z=3t$, $w=4t$, $y=\frac{6t+4t}2=5t$. $t=1$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '교통 흐름',
      problem: M`교차로 $A,B,C$가 일방통행으로 $A\to B$ ($x_1$), $B\to C$ ($x_2$), $C\to A$ ($x_3$)로 이어져 있다. 바깥에서 $A$로 $300$대/시 들어오고 $B$에서 $100$대/시, $C$에서 $200$대/시 나간다. 각 교차로에서 (들어온 양)=(나간 양)일 때 가능한 흐름을 구하고 $x_3$의 최솟값을 구하여라.`,
      answer: M`$(x_1,x_2,x_3)=(300+t,\ 200+t,\ t)$, $t\ge0$; 최솟값 $0$`,
      solution: M`
$A$: $300+x_3=x_1$. $B$: $x_1=100+x_2$. $C$: $x_2=200+x_3$. (셋째 식은 앞 두 식에서 나온다 — rank 2.)
$x_3=t$를 자유변수로: $x_1=300+t$, $x_2=200+t$. 일방통행이라 $t\ge0$이고, 순환 흐름 $t$는 마음대로 더할 수 있다 — 동차해.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$n\times n$ 행렬 $A$에 대해 다음이 동치임을 보여라: (1) $A\mathbf x=\mathbf 0$의 해는 $\mathbf 0$뿐, (2) $A$의 RREF는 $I$, (3) $A$는 가역.`,
      solution: M`
(1)⇒(2): 자유변수가 없으므로 모든 열에 pivot이 있고, 정사각행렬이라 RREF는 $I$.
(2)⇒(3): $[A\mid I]\to[I\mid B]$이므로 위 증명에 의해 가역.
(3)⇒(1): $A\mathbf x=\mathbf 0$이면 $\mathbf x=A^{-1}\mathbf 0=\mathbf 0$.`,
    },
  ],
});

X('u-vspace', {
  problems: [
    {
      difficulty: 1, kind: '응용', title: '미분방정식의 해공간',
      problem: M`$y''+y=0$의 해 전체는 $C^2(\mathbb R)$의 부분공간이지만 $y''+y=1$의 해 전체는 부분공간이 아님을 보여라.`,
      solution: M`
$y_1,y_2$가 해이면 $(y_1+cy_2)''+(y_1+cy_2)=0+c\cdot0=0$ — 선형 동차방정식이기 때문. $0$도 해.
$y''+y=1$은 $0$이 해가 아니다($0\ne1$). 해집합은 "부분공간 + 특수해 $1$"인 평행이동(아핀 공간).`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$W_1+W_2$는 $W_1\cup W_2$를 포함하는 가장 작은 부분공간임을 증명하라.`,
      solution: M`
부분공간: $(w_1+w_2)+c(w_1'+w_2')=(w_1+cw_1')+(w_2+cw_2')$. $w_1=w_1+\mathbf0$이므로 $W_1\cup W_2\subseteq W_1+W_2$.
$W_1\cup W_2$를 포함하는 부분공간 $U$는 덧셈에 닫혀 있으므로 $w_1+w_2\in U$. 따라서 $W_1+W_2\subseteq U$.`,
    },
    {
      difficulty: 2,
      problem: M`다음 중 $\mathbb R^3$의 부분공간인 것을 모두 고르고 이유를 말하라. (1) $\{x+y+z=0\}$ (2) $\{x+y+z=1\}$ (3) $\{x=y^2\}$ (4) $\{(t,2t,3t)\}$ (5) $\{xyz=0\}$`,
      answer: M`(1), (4)`,
      solution: M`
(1) 원점을 지나는 평면 (동차 일차방정식의 해). (4) 원점을 지나는 직선 = $\operatorname{span}\{(1,2,3)\}$.
(2) $\mathbf0$ 없음. (3) $(1,1,0)$은 있지만 $2$배 $(2,2,0)$은 $2\ne4$. (5) 세 좌표평면의 합집합: $(1,1,0)+(0,0,1)=(1,1,1)$ 탈락.`,
    },
  ],
});

X('u-basis', {
  proofs: [
    {
      title: '차원 공식',
      statement: M`유한차원에서 $\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$.`,
      proof: M`
$W_1\cap W_2$의 기저 $u_1,\dots,u_k$를 $W_1$의 기저 $u_i,v_1,\dots,v_p$로, $W_2$의 기저 $u_i,w_1,\dots,w_q$로 확장한다.
$\{u_i,v_j,w_l\}$이 $W_1+W_2$의 기저임을 보이면 $k+p+q=(k+p)+(k+q)-k$가 된다.
생성은 분명하다. 독립: $\sum a_iu_i+\sum b_jv_j=-\sum c_lw_l$이면 좌변은 $W_1$, 우변은 $W_2$에 속하므로 $\sum c_lw_l\in W_1\cap W_2$, 즉 $\sum c_lw_l=\sum d_iu_i$. $\{u_i,w_l\}$이 독립이므로 $c_l=0$. 그러면 $\{u_i,v_j\}$의 독립성으로 $a_i=b_j=0$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '다른 기저로 보기',
      problem: M`$P_2$에서 $\{1,\ x-1,\ (x-1)^2\}$이 기저임을 보이고, $x^2$의 이 기저에 대한 좌표를 구하여라.`,
      answer: M`$(1,2,1)$`,
      solution: M`
차수가 $0,1,2$인 세 다항식이라 독립이고 $\dim P_2=3$이므로 기저.
$x^2=((x-1)+1)^2=1+2(x-1)+(x-1)^2$. ($x=1$에서의 테일러 전개 계수 $f(1),f'(1),\frac{f''(1)}2$와 같다.)`,
    },
    {
      difficulty: 2, kind: '응용', title: '라그랑주 보간 기저',
      problem: M`$L_0=\frac{(x-1)(x-2)}2$, $L_1=-x(x-2)$, $L_2=\frac{x(x-1)}2$가 $P_2$의 기저이고, $p\in P_2$의 좌표가 $(p(0),p(1),p(2))$임을 보여라.`,
      solution: M`
$L_i(j)=1$ ($i=j$), $0$ ($i\ne j$)임을 대입으로 확인. $\sum c_iL_i=0$이면 $x=j$를 넣어 $c_j=0$ — 독립, $3$개이므로 기저.
$q=\sum p(i)L_i$는 $q(j)=p(j)$ ($j=0,1,2$)이고, $p-q$는 근이 $3$개인 $2$차 이하 다항식이라 $0$.`,
    },
    {
      difficulty: 3, kind: '응용', title: '마방진의 공간',
      problem: M`행·열·두 대각선의 합이 모두 같은 $3\times3$ 실수 행렬(마방진) 전체 $W$는 부분공간이고 $\dim W=3$이다. 상수 마방진 $J$(모든 성분 1), $\begin{pmatrix}1&-1&0\\-1&0&1\\0&1&-1\end{pmatrix}$, $\begin{pmatrix}0&1&-1\\-1&0&1\\1&-1&0\end{pmatrix}$이 $W$에 속하고 일차독립임을 확인하라. (차원이 $3$이라는 것을 받아들이면 이것이 기저다.)`,
      solution: M`
조건이 모두 "합이 같다"는 동차 일차식이라 $W$는 부분공간.
둘째 행렬: 행합 $0,0,0$, 열합 $0,0,0$, 대각 $1+0-1=0$, 반대각 $0+0+0=0$ ✓. 셋째도 같은 방식으로 모두 $0$ ✓.
독립: $aJ+bB+cC=0$의 $(1,1)$ 성분 $a+b=0$, $(1,2)$ 성분 $a-b+c=0$, $(1,3)$ 성분 $a-c=0$ ⟹ $a=b=c=0$.
(로슈 마방진 $\begin{pmatrix}2&7&6\\9&5&1\\4&3&8\end{pmatrix}=5J-3B-C$… 직접 확인해 보자: $(1,1)$: $5-3=2$ ✓, $(1,2)$: $5+3-1=7$ ✓, $(1,3)$: $5+1=6$ ✓.)`,
    },
  ],
});

X('u-linmap', {
  proofs: [
    {
      title: '기저 변환 공식',
      statement: M`$P$를 새 기저 $B'$의 벡터들의 $B$-좌표를 열로 하는 행렬이라 하면 $[v]_B=P[v]_{B'}$이고 $[T]_{B'}=P^{-1}[T]_BP$.`,
      proof: M`
$B'=\{v_j'\}$, $v_j'=\sum_ip_{ij}v_i$. $v=\sum c_jv_j'=\sum_i\left(\sum_jp_{ij}c_j\right)v_i$이므로 $[v]_B=P[v]_{B'}$.
$[T(v)]_B=[T]_B[v]_B=[T]_BP[v]_{B'}$이고 $[T(v)]_{B'}=P^{-1}[T(v)]_B$. 따라서 $[T(v)]_{B'}=P^{-1}[T]_BP[v]_{B'}$ — 이것이 $[T]_{B'}$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '미분 연산자',
      problem: M`$D:P_3\to P_3$, $D(p)=p'$의 기저 $\{1,x,x^2,x^3\}$에 대한 행렬과 핵, 상을 구하고 차원 정리를 확인하라.`,
      answer: M`$\ker D$=상수(차원 1), $\operatorname{im}D=P_2$ (차원 3)`,
      solution: M`
$D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$ → 열이 $(0,0,0,0),(1,0,0,0),(0,2,0,0),(0,0,3,0)$.
$1+3=4=\dim P_3$ ✓. $D^4=0$ (멱영) — 고유값은 $0$뿐이고 대각화 불가능.`,
    },
    {
      difficulty: 2, kind: '응용', title: '그래픽스 변환',
      problem: M`평면에서 원점 중심 $90^\circ$ 회전 $R$ 후 $x$축 대칭 $S$를 하는 변환과, 순서를 바꾼 변환의 행렬을 구하고 비교하라.`,
      answer: M`$SR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ ($y=-x$ 대칭), $RS=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ($y=x$ 대칭)`,
      solution: M`
$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. "$R$ 다음 $S$"는 $SR$ (오른쪽부터 작용).
결과가 다르다 — 행렬곱이 비가환인 것은 변환의 순서가 중요하기 때문이다.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$임을 증명하라.`,
      solution: M`
$\operatorname{im}(AB)=A(\operatorname{im}B)\subseteq\operatorname{im}A$이므로 $\operatorname{rank}AB\le\operatorname{rank}A$.
$A$를 $\operatorname{im}B$에 제한한 사상의 상이 $\operatorname{im}AB$이므로 그 차원은 정의역 차원 $\operatorname{rank}B$ 이하 (차원 정리).`,
    },
  ],
});

X('u-det', {
  proofs: [
    {
      title: '$\\det(AB)=\\det A\\det B$',
      statement: M`$n\times n$ 행렬 $A,B$에 대해 $\det(AB)=\det A\det B$.`,
      proof: M`
$A$가 가역이 아니면 $AB$도 아니므로(상이 $\operatorname{im}A$에 포함되어 rank $<n$) 양변이 $0$.
$A$가 가역이면 $A=E_1\cdots E_k$ (기본행렬의 곱). 기본행렬 $E$에 대해 $\det(EM)=\det E\det M$임은 행 연산의 효과 그 자체다 (교환 $-1$, $c$배 $c$, 더하기 $1$).
따라서 $\det(AB)=\det E_1\cdots\det E_k\det B=\det A\det B$.`,
    },
    {
      title: '크래머 공식',
      statement: M`$\det A\ne0$이면 $A\mathbf x=\mathbf b$의 해는 $x_i=\frac{\det A_i}{\det A}$.`,
      proof: M`
$I_i(\mathbf x)$를 단위행렬의 $i$열을 $\mathbf x$로 바꾼 행렬이라 하면 $\det I_i(\mathbf x)=x_i$ (그 행으로 전개).
$AI_i(\mathbf x)$의 열은 $A\mathbf e_j$ ($j\ne i$)와 $A\mathbf x=\mathbf b$이므로 $AI_i(\mathbf x)=A_i$.
곱셈 공식: $\det A\cdot x_i=\det A_i$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '넓이와 일직선',
      problem: M`(1) 세 점 $(1,2),(4,3),(2,7)$이 이루는 삼각형의 넓이를 행렬식으로 구하라. (2) 세 점 $(1,1),(3,5),(5,9)$가 일직선 위에 있음을 행렬식으로 보여라.`,
      answer: M`(1) $7$, (2) 행렬식 $0$`,
      solution: M`
(1) 변 벡터 $(3,1)$, $(1,5)$: $\frac12|15-1|=7$.
(2) $\det\begin{pmatrix}1&1&1\\3&5&1\\5&9&1\end{pmatrix}=1(5-9)-1(3-5)+1(27-25)=0$. (넓이 $0$ ⟺ 일직선.)`,
    },
    {
      difficulty: 2, kind: '증명', title: '방데르몽드 행렬식',
      problem: M`$\det\begin{pmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{pmatrix}=(b-a)(c-a)(c-b)$임을 증명하고, 서로 다른 세 점을 지나는 $2$차 이하 다항식이 유일한 이유를 설명하라.`,
      solution: M`
둘째·셋째 행에서 첫째 행을 빼면 $\begin{pmatrix}b-a&b^2-a^2\\c-a&c^2-a^2\end{pmatrix}$의 행렬식 $=(b-a)(c-a)\det\begin{pmatrix}1&b+a\\1&c+a\end{pmatrix}=(b-a)(c-a)(c-b)$.
$p=r+sx+tx^2$이 $(a,y_1),(b,y_2),(c,y_3)$을 지날 조건은 이 행렬을 계수로 한 연립방정식이고, 점들이 서로 다르면 행렬식 $\ne0$이라 해가 유일하다.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$A$가 가역이면 $\det(A^{-1})=\frac1{\det A}$, 닮은 행렬($B=P^{-1}AP$)은 행렬식이 같음을 보여라.`,
      solution: M`$\det A\det A^{-1}=\det I=1$. $\det B=\det P^{-1}\det A\det P=\det A$. 그래서 행렬식은 "선형사상의" 성질(기저와 무관)이다.`,
    },
  ],
});

X('u-eigen', {
  proofs: [
    {
      title: '대각합과 행렬식은 고유값의 합과 곱',
      statement: M`$n\times n$ 행렬 $A$의 (복소, 중복 포함) 고유값을 $\lambda_1,\dots,\lambda_n$이라 하면 $\operatorname{tr}A=\sum\lambda_i$, $\det A=\prod\lambda_i$.`,
      proof: M`
$p(t)=\det(tI-A)=\prod(t-\lambda_i)$ (대수학의 기본정리).
$t=0$: $\det(-A)=(-1)^n\det A=\prod(-\lambda_i)$ ⟹ $\det A=\prod\lambda_i$.
$t^{n-1}$의 계수: 우변은 $-\sum\lambda_i$. 좌변의 행렬식 전개에서 $t^{n-1}$은 대각 성분의 곱 $\prod(t-a_{ii})$에서만 나오므로(다른 항은 대각 성분을 둘 이상 빠뜨린다) $-\sum a_{ii}$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '날씨의 마르코프 연쇄',
      problem: M`맑은 날 다음 날 맑을 확률 $0.9$, 비 올 확률 $0.1$. 비 온 날 다음 날 맑을 확률 $0.5$. 전이행렬의 고유값을 구하고, 아주 먼 미래에 맑은 날의 비율을 구하여라.`,
      answer: M`고유값 $1,\ 0.4$; 맑은 날 비율 $\frac56$`,
      solution: M`
상태 벡터 $(s,r)$에 대해 $P=\begin{pmatrix}0.9&0.5\\0.1&0.5\end{pmatrix}$ (열의 합이 1).
$\operatorname{tr}=1.4$, $\det=0.4$ → 고유값 $1$과 $0.4$.
$\lambda=1$의 고유벡터: $-0.1s+0.5r=0$ ⟹ $(5,1)$, 정규화 $\left(\frac56,\frac16\right)$.
$P^n=Q\operatorname{diag}(1,0.4^n)Q^{-1}$이고 $0.4^n\to0$이므로 어떤 날씨에서 시작해도 이 분포로 수렴한다.`,
    },
    {
      difficulty: 2, kind: '증명', title: '$2\\times2$ 케일리-해밀턴',
      problem: M`$2\times2$ 행렬 $A$에 대해 $A^2-(\operatorname{tr}A)A+(\det A)I=O$임을 직접 계산으로 증명하고, 이를 이용해 $\begin{pmatrix}1&1\\1&0\end{pmatrix}^5$을 구하여라.`,
      answer: M`$\begin{pmatrix}8&5\\5&3\end{pmatrix}$`,
      solution: M`
$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: $A^2=\begin{pmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{pmatrix}$. $(a+d)A$를 빼고 $(ad-bc)I$를 더하면 $O$.
$A^2=A+I$ (tr $1$, det $-1$). $A^3=A^2+A=2A+I$, $A^4=2A^2+A=3A+2I$, $A^5=3A^2+2A=5A+3I$ — 피보나치 수가 나온다.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$A,B$가 $n\times n$이면 $AB$와 $BA$는 같은 $0$ 아닌 고유값을 가짐을 증명하라.`,
      solution: M`
$AB\mathbf v=\lambda\mathbf v$, $\lambda\ne0$, $\mathbf v\ne\mathbf0$. $\mathbf w=B\mathbf v$라 하면 $BA\mathbf w=B(AB\mathbf v)=\lambda\mathbf w$.
$\mathbf w\ne\mathbf0$: 만약 $B\mathbf v=\mathbf0$이면 $\lambda\mathbf v=AB\mathbf v=\mathbf0$ — 모순. 대칭적으로 반대도 성립.`,
    },
  ],
});

X('u-inner', {
  proofs: [
    {
      title: '정사영은 가장 가까운 점',
      statement: M`$W$가 정규직교기저 $e_1,\dots,e_k$를 가지면 $p=\sum\langle v,e_i\rangle e_i$는 $W$의 모든 $w$에 대해 $\|v-p\|\le\|v-w\|$를 만족한다.`,
      proof: M`
$\langle v-p,e_j\rangle=\langle v,e_j\rangle-\langle v,e_j\rangle=0$이므로 $v-p\perp W$.
$w\in W$이면 $p-w\in W$이므로 피타고라스: $\|v-w\|^2=\|v-p\|^2+\|p-w\|^2\ge\|v-p\|^2$.`,
    },
    {
      title: '정규방정식',
      statement: M`$\|A\mathbf x-\mathbf b\|$를 최소화하는 $\hat{\mathbf x}$는 $A^TA\hat{\mathbf x}=A^T\mathbf b$를 만족한다.`,
      proof: M`
$A\hat{\mathbf x}$는 열공간 $W=\operatorname{im}A$에서 $\mathbf b$에 가장 가까운 점, 즉 정사영이다. 위 정리에 의해 $\mathbf b-A\hat{\mathbf x}\perp W$.
$W$는 $A$의 열들로 생성되므로 각 열과의 내적이 $0$: $A^T(\mathbf b-A\hat{\mathbf x})=\mathbf0$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '직선 맞춤 (최소제곱)',
      problem: M`데이터 $(0,1),\ (1,3),\ (2,4)$에 가장 잘 맞는(오차 제곱합 최소) 직선 $y=a+bx$를 구하여라.`,
      answer: M`$y=\frac76+\frac32x$`,
      solution: M`
$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$, $\mathbf b=(1,3,4)$. $A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, $A^T\mathbf b=(8,11)$.
$3a+3b=8$, $3a+5b=11$ ⟹ $b=\frac32$, $a=\frac76$. 통계의 회귀직선이 바로 이것이다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '푸리에 계수',
      problem: M`$C[-\pi,\pi]$에 $\langle f,g\rangle=\int_{-\pi}^\pi fg\,dx$를 주자. $f(x)=x$에 가장 가까운 $c\sin x$ 꼴의 함수를 구하여라.`,
      answer: M`$2\sin x$`,
      solution: M`
$c=\frac{\langle x,\sin x\rangle}{\langle\sin x,\sin x\rangle}=\frac{2\pi}{\pi}=2$. ($\int_{-\pi}^\pi x\sin x\,dx=2\pi$, $\int\sin^2=\pi$.)
$\{\sin nx,\cos nx\}$는 서로 직교하므로, 각 방향의 정사영을 더한 것이 푸리에 급수 $x\sim2\left(\sin x-\frac{\sin2x}2+\frac{\sin3x}3-\cdots\right)$.`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`코시-슈바르츠에서 삼각부등식 $\|u+v\|\le\|u\|+\|v\|$를 유도하라.`,
      solution: M`$\|u+v\|^2=\|u\|^2+2\langle u,v\rangle+\|v\|^2\le\|u\|^2+2\|u\|\|v\|+\|v\|^2=(\|u\|+\|v\|)^2$.`,
    },
  ],
});

X('u-number', {
  proofs: [
    {
      title: '소인수분해의 유일성',
      statement: M`$2$ 이상의 자연수의 소인수분해는 순서를 무시하면 유일하다.`,
      proof: M`
최소 반례 $n=p_1\cdots p_r=q_1\cdots q_s$를 생각하자. $p_1\mid q_1\cdots q_s$이므로 유클리드 보조정리(반복 적용)로 $p_1\mid q_j$인 $j$가 있고, $q_j$가 소수이므로 $p_1=q_j$.
양변에서 지우면 더 작은 수 $\frac n{p_1}$의 두 분해가 되어, 최소성에 의해 같다. 따라서 $n$의 두 분해도 같다 — 모순.`,
    },
    {
      title: '중국인의 나머지 정리',
      statement: M`$\gcd(m,n)=1$이면 $x\equiv a\pmod m$, $x\equiv b\pmod n$은 $\bmod\ mn$으로 유일한 해를 가진다.`,
      proof: M`
베주: $mu+nv=1$. $x=a\cdot nv+b\cdot mu$로 두면 $nv\equiv1\pmod m$, $mu\equiv0\pmod m$이므로 $x\equiv a\pmod m$. 같은 방식으로 $x\equiv b\pmod n$.
두 해 $x,x'$이면 $m\mid x-x'$, $n\mid x-x'$, 서로소이므로 $mn\mid x-x'$ (유클리드 보조정리). 셋 이상은 귀납.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '손자산경의 문제',
      problem: M`"$3$으로 나누면 $2$가 남고, $5$로 나누면 $3$이 남고, $7$로 나누면 $2$가 남는 수"를 $105$ 이하에서 구하여라.`,
      answer: M`$23$`,
      solution: M`$7$로 나눈 나머지 $2$, $3$으로 나눈 나머지 $2$ ⟹ $x\equiv2\pmod{21}$: $2,23,44,65,86$. $5$로 나눈 나머지 $3$인 것은 $23$.`,
    },
    {
      difficulty: 2, kind: '응용', title: 'RSA 암호 (작은 예)',
      problem: M`$p=5$, $q=11$, $n=55$, 공개 지수 $e=3$. (1) 비밀 지수 $d$ ($ed\equiv1\pmod{40}$)를 구하라. (2) 평문 $m=2$의 암호문 $c=m^e\bmod55$를 구하고, $c^d\equiv m\pmod{55}$임을 확인하라.`,
      answer: M`$d=27$, $c=8$`,
      solution: M`
$\varphi(55)=4\cdot10=40$. $3\cdot27=81=2\cdot40+1$ ⟹ $d=27$.
$c=2^3=8$. $8^{27}=2^{81}=(2^{40})^2\cdot2\equiv2\pmod{55}$ (오일러 정리).
일반적으로 $m^{ed}=m^{1+k\varphi(n)}\equiv m$. $n$의 소인수분해를 모르면 $\varphi(n)$을 알 수 없어서 $d$를 구하기 어렵다 — 이것이 보안의 근거.`,
    },
    {
      difficulty: 2, kind: '증명', title: 'ISBN 검사 숫자',
      problem: M`ISBN-10은 숫자 $d_1\cdots d_{10}$이 $\sum_{i=1}^{10}i\,d_i\equiv0\pmod{11}$을 만족한다. 숫자 하나를 잘못 쓰거나, 이웃한 두 숫자를 바꿔 쓰면 반드시 검출됨을 증명하라.`,
      solution: M`
한 자리 $d_i\to d_i'$: 합이 $i(d_i'-d_i)$만큼 변한다. $11$은 소수이고 $1\le i\le10$, $0<|d_i'-d_i|\le9$이므로 $11\nmid i(d_i'-d_i)$.
이웃 $d_i,d_{i+1}$ 교환: 변화량 $i d_{i+1}+(i+1)d_i-id_i-(i+1)d_{i+1}=d_i-d_{i+1}$, 서로 다르면 $11$의 배수가 아니다.
(법이 소수라서 유클리드 보조정리가 작동한다. $10$을 법으로 썼다면 실패한다.)`,
    },
  ],
});

X('u-group', {
  proofs: [
    {
      title: '위수의 성질',
      statement: M`$|a|=n$이면 $a^m=e\iff n\mid m$. 또 $|a^k|=\frac n{\gcd(n,k)}$.`,
      proof: M`
$m=nq+r$ ($0\le r<n$): $a^m=(a^n)^qa^r=a^r$. 이것이 $e$이면 최소성에 의해 $r=0$.
$(a^k)^j=e\iff n\mid kj\iff\frac n{\gcd(n,k)}\mid\frac k{\gcd(n,k)}j\iff\frac n{\gcd(n,k)}\mid j$ (서로소이므로). 최소인 $j$는 $\frac n{\gcd(n,k)}$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '카드 섞기',
      problem: M`카드 $5$장을 섞는 방법 $\sigma=(1\,2\,3)(4\,5)$ (1번 자리→2번 자리 …)를 반복하면 몇 번 만에 처음 순서로 돌아오는가? $\tau=(1\,2\,3\,4\,5)$이면?`,
      answer: M`$6$번, $5$번`,
      solution: M`서로소인 순환들의 위수의 최소공배수: $\operatorname{lcm}(3,2)=6$, $\tau$는 $5$. (실제 "완전 셔플"로 52장을 몇 번 섞으면 원래대로 오는지도 같은 방법으로 계산한다: 8번.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`군에서 $|a|=|a^{-1}|$이고 $|ab|=|ba|$임을 증명하라.`,
      solution: M`
$a^n=e\iff(a^{-1})^n=(a^n)^{-1}=e$.
$ba=a^{-1}(ab)a$ (켤레)이고 $(a^{-1}xa)^n=a^{-1}x^na$이므로 $(ba)^n=e\iff(ab)^n=e$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '정삼각형의 대칭',
      problem: M`정삼각형의 대칭(회전 $3$개, 반사 $3$개)이 이루는 군 $D_3$의 원소를 꼭짓점의 치환으로 써서 $S_3$과 같음을 보이고, 비가환임을 보여라.`,
      solution: M`
꼭짓점 $1,2,3$: 회전 $e,(1\,2\,3),(1\,3\,2)$, 반사 $(2\,3),(1\,3),(1\,2)$ (각 꼭짓점을 고정하는 대칭축). 치환이 $3!=6$개 모두 나온다.
$(1\,2)(1\,2\,3)$과 $(1\,2\,3)(1\,2)$를 계산하면 각각 $(2\,3)$, $(1\,3)$ (오른쪽부터 적용)으로 다르다 — 위수가 가장 작은 비가환군.`,
    },
  ],
});

X('u-lagrange', {
  problems: [
    {
      difficulty: 1, kind: '응용',
      problem: M`$2^{100}$을 $13$으로 나눈 나머지를 페르마 소정리로 구하여라.`,
      answer: M`$3$`,
      solution: M`$2^{12}\equiv1\pmod{13}$. $100=8\cdot12+4$이므로 $2^{100}\equiv2^4=16\equiv3$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '원시근',
      problem: M`$\mathbb Z_7^\times$이 $3$으로 생성되는 순환군임을 보이고, $\mathbb Z_8^\times$은 순환군이 아님을 보여라.`,
      solution: M`
$3^1,\dots,3^6\equiv3,2,6,4,5,1\pmod7$ — 모두 나온다.
$\mathbb Z_8^\times=\{1,3,5,7\}$에서 $3^2=9\equiv1$, $5^2\equiv1$, $7^2\equiv1$ — 위수 $4$인 원소가 없다 ($\cong\mathbb Z_2\times\mathbb Z_2$).`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`위수가 짝수인 유한군에는 위수 $2$인 원소가 있음을 증명하라.`,
      solution: M`
$a\ne a^{-1}$인 원소들은 $\{a,a^{-1}\}$ 쌍으로 묶이므로 짝수 개. 나머지 $\{a:a=a^{-1}\}$의 개수도 짝수이고 $e$가 속하므로 $e$ 아닌 원소가 적어도 하나 있다. 그 원소는 $a^2=e$, $a\ne e$.
(코시 정리: 소수 $p\mid|G|$이면 위수 $p$인 원소가 있다 — 라그랑주의 부분적인 역.)`,
    },
  ],
});

X('u-homo', {
  proofs: [
    {
      title: '몫군의 연산은 잘 정의된다',
      statement: M`$N\trianglelefteq G$이면 $aN=a'N$, $bN=b'N$일 때 $abN=a'b'N$.`,
      proof: M`
$a'=an_1$, $b'=bn_2$ ($n_i\in N$). $a'b'=an_1bn_2=ab(b^{-1}n_1b)n_2$.
정규성으로 $b^{-1}n_1b\in N$이므로 $a'b'\in abN$. 결합·항등원 $eN$·역원 $a^{-1}N$은 $G$에서 물려받는다.
(정규가 아니면 실패: $S_3$, $H=\{e,(1\,2)\}$에서 대표원을 바꾸면 곱의 잉여류가 달라진다.)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '행렬식과 $SL_n$',
      problem: M`$\det:GL_n(\mathbb R)\to\mathbb R^\times$가 전사 준동형임을 보이고 제1동형정리로 $GL_n/SL_n$을 구하여라.`,
      answer: M`$GL_n(\mathbb R)/SL_n(\mathbb R)\cong\mathbb R^\times$`,
      solution: M`$\det(AB)=\det A\det B$이고 $\operatorname{diag}(c,1,\dots,1)$의 행렬식이 $c$이므로 전사. 핵은 $\det=1$인 행렬 $SL_n$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '지수함수는 동형사상',
      problem: M`$\exp:(\mathbb R,+)\to(\mathbb R_{>0},\cdot)$가 동형사상임을 보여라. $(\mathbb Q,+)$와 $(\mathbb Q_{>0},\cdot)$은 동형인가?`,
      answer: M`동형 / 아니다`,
      solution: M`
$e^{x+y}=e^xe^y$, 역사상 $\ln$. 로그표가 곱셈을 덧셈으로 바꿔 주던 원리.
$(\mathbb Q,+)$에서는 모든 원소가 $2$로 나눠진다($x=2\cdot\frac x2$). 동형 $\varphi$가 있다면 $2=\varphi(x)=\varphi\left(\frac x2\right)^2$, 즉 $\sqrt2\in\mathbb Q$ — 모순.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`준동형 $\mathbb Z_m\to\mathbb Z_n$의 개수가 $\gcd(m,n)$임을 증명하라.`,
      solution: M`
준동형은 $\varphi(1)=k$로 결정된다 (순환군). 잘 정의되려면 $m\cdot k\equiv0\pmod n$, 즉 $n\mid mk$ ⟺ $\frac n{d}\mid k$ ($d=\gcd(m,n)$).
$\mathbb Z_n$에서 $\frac nd$의 배수는 $d$개. 각각 실제로 준동형을 준다.`,
    },
  ],
});

X('u-ring', {
  proofs: [
    {
      title: '$\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$',
      statement: M`$\varphi:\mathbb R[x]\to\mathbb C$, $\varphi(p)=p(i)$는 전사 환 준동형이고 $\ker\varphi=(x^2+1)$. 따라서 $\mathbb R[x]/(x^2+1)\cong\mathbb C$.`,
      proof: M`
대입은 덧셈과 곱셈을 보존한다. $a+bx\mapsto a+bi$이므로 전사.
$p(i)=0$이면 실계수이므로 $p(-i)=\overline{p(i)}=0$ (켤레근), 따라서 $(x-i)(x+i)=x^2+1$이 $p$를 나눈다. 역으로 $(x^2+1)$의 원소는 $i$에서 $0$.
환의 제1동형정리 $R/\ker\varphi\cong\operatorname{im}\varphi$ (군의 경우와 같은 증명, 곱셈만 추가로 확인).`,
    },
    {
      title: '$R/I$가 체 ⟺ $I$가 극대 이데알',
      statement: M`가환환 $R$ (항등원 있음)과 이데알 $I\ne R$에 대해 $R/I$가 체 ⟺ $I\subsetneq J\subsetneq R$인 이데알 $J$가 없다.`,
      proof: M`
(⇐) $a\notin I$이면 $J=I+Ra$는 $I$를 진포함하는 이데알이므로 $J=R\ni1$: $1=i+ra$, 즉 $\bar r\bar a=\bar1$. 모든 $\bar a\ne\bar0$이 단원.
(⇒) $I\subsetneq J$이고 $a\in J\setminus I$이면 $\bar a$가 단원: $ra-1\in I\subseteq J$. $ra\in J$이므로 $1\in J$, $J=R$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용',
      problem: M`$\mathbb Z_7$에서 $3x+4=2$를 풀어라.`,
      answer: M`$x=4$`,
      solution: M`$3x=-2=5$. $3^{-1}=5$ ($15\equiv1$). $x=25\equiv4$. 검산: $12+4=16\equiv2$ ✓.`,
    },
    {
      difficulty: 2, kind: '증명', title: '신입생의 꿈',
      problem: M`소수 $p$에 대해 $\mathbb Z_p$ 계수 다항식환에서 $(a+b)^p=a^p+b^p$임을 증명하고, $\mathbb Z_2[x]$에서 $(x+1)^4=x^4+1$임을 확인하라.`,
      solution: M`
이항정리에서 $0<k<p$이면 $p\mid\binom pk=\frac{p!}{k!(p-k)!}$ (분자의 $p$가 분모에서 약분되지 않는다). 그래서 가운데 항이 모두 $0$.
$(x+1)^4=((x+1)^2)^2=(x^2+1)^2=x^4+1$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`체 $F$의 이데알은 $\{0\}$과 $F$뿐임을 보이고, 체에서 다른 환으로 가는 (0이 아닌) 환 준동형은 단사임을 보여라.`,
      solution: M`
$I\ne\{0\}$이면 $a\ne0\in I$, $1=a^{-1}a\in I$, 따라서 모든 $r=r\cdot1\in I$.
준동형의 핵은 이데알이고 $1\mapsto1\ne0$이면 핵은 $F$가 아니므로 $\{0\}$ — 단사.`,
    },
  ],
});

X('u-metric', {
  problems: [
    {
      difficulty: 1, kind: '응용', title: '해밍 거리와 오류 정정',
      problem: M`길이 $n$인 비트열 사이의 해밍 거리(다른 자리의 개수)가 거리임을 보이고, 부호 $\{000,111\}$이 한 비트 오류를 정정할 수 있는 이유를 설명하라.`,
      solution: M`
$d(x,z)\le d(x,y)+d(y,z)$: $x,z$가 다른 자리에서는 $x\ne y$이거나 $y\ne z$이다.
두 부호어의 거리가 $3$이므로 한 비트 오류가 난 문자열은 원래 부호어와 거리 $1$, 다른 부호어와 거리 $2$ — 가장 가까운 부호어로 복원하면 정확하다. (일반적으로 최소거리 $2t+1$이면 $t$개 오류 정정.)`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`거리공간에서 $|d(x,z)-d(y,z)|\le d(x,y)$임을 보이고, 고정된 $z$에 대해 $x\mapsto d(x,z)$가 연속임을 보여라.`,
      solution: M`삼각부등식 $d(x,z)\le d(x,y)+d(y,z)$와 $x,y$를 바꾼 식. 립시츠 상수 $1$이므로 $\delta=\varepsilon$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\mathbb R^2$에서 $d_\infty\le d_2\le d_1\le2d_\infty$임을 보이고, 세 거리가 같은 열린집합을 정의함을 설명하라.`,
      solution: M`
$\max(|a|,|b|)\le\sqrt{a^2+b^2}\le|a|+|b|\le2\max(|a|,|b|)$.
따라서 한 거리의 공 안에 다른 거리의 공이 들어간다 ($B_{d_1}(x,r)\subseteq B_{d_2}(x,r)\subseteq B_{d_\infty}(x,r)\subseteq B_{d_1}(x,2r)$). "모든 점 주위에 공이 들어간다"는 열린집합의 정의가 세 거리에서 같아진다.`,
    },
  ],
});

X('u-compact', {
  proofs: [
    {
      title: '콤팩트 거리공간 위의 연속함수는 균등연속',
      statement: M`$(K,d)$가 콤팩트이고 $f:K\to\mathbb R$이 연속이면 $f$는 균등연속이다.`,
      proof: M`
$\varepsilon>0$. 각 $x$에 대해 $d(x,y)<2\delta_x\Rightarrow|f(x)-f(y)|<\frac\varepsilon2$인 $\delta_x$를 잡는다.
$\{B(x,\delta_x)\}$는 열린 덮개이므로 유한 부분덮개 $B(x_i,\delta_{x_i})$ ($i=1..k$). $\delta=\min\delta_{x_i}$.
$d(y,z)<\delta$이면 $y\in B(x_i,\delta_{x_i})$인 $i$가 있고 $d(z,x_i)<\delta+\delta_{x_i}\le2\delta_{x_i}$. 따라서 $|f(y)-f(z)|\le|f(y)-f(x_i)|+|f(x_i)-f(z)|<\varepsilon$.
유한 개의 $\delta$ 중 최솟값을 취할 수 있다는 것이 콤팩트성의 핵심이다.`,
    },
    {
      title: '하이네-보렐 ($\\mathbb R^n$)',
      statement: M`$\mathbb R^n$의 닫힌 유계 집합은 콤팩트이다.`,
      proof: M`
점열 콤팩트성을 보인다. 유계 수열 $\mathbf x_k=(x_k^1,\dots,x_k^n)$의 첫 좌표는 유계 실수열이라 볼차노-바이어슈트라스로 수렴 부분수열이 있다. 그 부분수열에서 둘째 좌표의 수렴 부분수열을 또 뽑는다. $n$번 반복하면 모든 좌표가 수렴하는 부분수열 — $\mathbb R^n$에서 수렴.
집합이 닫혀 있으므로 극한이 집합 안에 있다. 거리공간에서는 점열 콤팩트 ⟺ 콤팩트.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '최댓값의 존재',
      problem: M`단위원 $x^2+y^2=1$ 위에서 $f=x+2y$의 최댓값이 존재하는 이유를 말하고, 그 값을 구하여라.`,
      answer: M`$\sqrt5$`,
      solution: M`
단위원은 닫혀 있고 유계 → 콤팩트, $f$는 연속 → 최댓값 존재. (존재가 먼저 보장되어야 라그랑주 승수법의 후보 중에서 최대를 고르는 것이 정당하다.)
코시-슈바르츠: $x+2y\le\sqrt5\sqrt{x^2+y^2}=\sqrt5$, 등호는 $(x,y)=\frac1{\sqrt5}(1,2)$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\mathbb R^n$에서 콤팩트 집합 $K$와 닫힌 집합 $F$가 서로소이면 $\inf\{|x-y|:x\in K,y\in F\}>0$임을 증명하라. 둘 다 닫혀 있기만 하면 실패함을 예로 보여라.`,
      solution: M`
$g(x)=\inf_{y\in F}|x-y|$는 연속(립시츠 1)이고, $F$가 닫혀 있으므로 $x\notin F$이면 $g(x)>0$. $K$ 위에서 최솟값을 가지므로 그 최솟값 $>0$.
반례: $F_1=\{(x,0)\}$, $F_2=\{(x,\frac1x):x>0\}$. 둘 다 닫혀 있고 서로소지만 거리가 $0$으로 다가간다.`,
    },
    {
      difficulty: 2, kind: '증명', title: '축소 콤팩트 집합',
      problem: M`$K_1\supseteq K_2\supseteq\cdots$가 공집합이 아닌 콤팩트 집합이면 $\bigcap K_n\ne\varnothing$임을 증명하라.`,
      solution: M`
교집합이 비어 있다면 $\{K_1\setminus K_n\}$ (콤팩트는 닫혀 있으므로 $K_1$ 안의 열린집합)이 $K_1$을 덮는다. 유한 부분덮개가 있고, 증가하는 열이므로 하나의 $K_1\setminus K_N$이 $K_1$ 전체 — $K_N=\varnothing$, 모순.
(축소구간 정리의 일반화. 열린 구간 $(0,\frac1n)$이면 실패한다.)`,
    },
  ],
});
})();
