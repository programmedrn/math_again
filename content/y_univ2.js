// 증명 연습 세트: 선형대수, 대수학, 위상 — 단원마다 증명 위주 6문제(성질 복습용 적용 문제 포함)
(function () {
const M = String.raw;
const P = (id, problems) => MATH.extend(id, { problems });

P('u-gauss', [
  { difficulty: 1, kind: '증명', title: M`기본행렬은 가역`,
    problem: M`세 종류의 기본행렬(두 행 교환, 한 행에 $c\ne0$ 곱하기, 한 행의 $c$배를 다른 행에 더하기)이 모두 가역이고, 역행렬도 같은 종류의 기본행렬임을 보여라.`,
    solution: M`기본행렬 $E$를 곱하는 것은 대응하는 행 연산을 하는 것이다. 각 연산은 되돌리는 연산이 있다: 교환은 같은 교환, $c$배는 $\frac1c$배, "$i$행에 $c\cdot j$행 더하기"는 "$-c\cdot j$행 더하기". 되돌리는 연산의 기본행렬 $E'$에 대해 $E'E=EE'=I$.` },
  { difficulty: 2, kind: '증명', title: M`가역 ⟺ 모든 $\mathbf b$에 대해 해가 있다`,
    problem: M`$n\times n$ 행렬 $A$가 가역 ⟺ 모든 $\mathbf b\in\mathbb R^n$에 대해 $A\mathbf x=\mathbf b$가 해를 가진다. 이를 증명하여라.`,
    solution: M`(⇒) $\mathbf x=A^{-1}\mathbf b$.
(⇐) $A\mathbf x=\mathbf e_i$의 해를 $\mathbf c_i$라 하고 $C=[\mathbf c_1\cdots\mathbf c_n]$이면 $AC=I$. 그러면 $\operatorname{rank}A=n$이므로 RREF가 $I$이고 $A$는 가역이며 $C=A^{-1}$. (또는 "$AB=I\Rightarrow BA=I$" 정리를 쓴다.)` },
  { difficulty: 1, kind: '응용', title: M`계수와 해공간`,
    problem: M`$A=\begin{pmatrix}1&2&1\\2&4&3\\3&6&4\end{pmatrix}$의 계수와 $A\mathbf x=\mathbf 0$의 해공간의 기저를 구하여라.`,
    answer: M`계수 $2$, 해공간 $\operatorname{span}\{(-2,1,0)\}$`,
    solution: M`$R_2-2R_1=(0,0,1)$, $R_3-3R_1=(0,0,1)$ ⟹ 영행이 하나 생겨 계수 $2$.
$x+2y+z=0$, $z=0$ ⟹ $x=-2y$. 자유변수 $y$ 하나: 해공간 차원 $3-2=1$, 기저 $(-2,1,0)$.` },
  { difficulty: 1, kind: '증명', title: M`해가 둘이면 무한히 많다`,
    problem: M`$A\mathbf x=\mathbf b$가 서로 다른 두 해를 가지면 해가 무한히 많음을 증명하여라. (그래서 해의 개수는 $0$, $1$, $\infty$뿐이다.)`,
    solution: M`$\mathbf x_1\ne\mathbf x_2$가 해이면 $\mathbf d=\mathbf x_1-\mathbf x_2\ne\mathbf 0$이고 $A\mathbf d=\mathbf 0$. 모든 실수 $t$에 대해 $A(\mathbf x_1+t\mathbf d)=\mathbf b$이고 $t$가 다르면 벡터도 다르다.` },
  { difficulty: 1, kind: '증명', title: M`곱과 전치의 역행렬`,
    problem: M`$A,B$가 가역이면 $(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$임을 증명하여라.`,
    solution: M`$(AB)(B^{-1}A^{-1})=AIA^{-1}=I$, 반대 순서도 같다. 역행렬은 유일하므로 성립.
$(A^{-1})^TA^T=(AA^{-1})^T=I^T=I$, 반대도 같다. (양말을 신고 신발을 신으면, 벗을 때는 신발부터.)` },
  { difficulty: 2, kind: '증명', title: M`상삼각행렬의 역행렬`,
    problem: M`대각성분이 모두 $0$이 아닌 $n\times n$ 상삼각행렬은 가역이고, 그 역행렬도 상삼각행렬임을 증명하여라.`,
    solution: M`각 행을 대각성분으로 나누고, 아래 행부터 위로 "아래 행의 배수를 위 행에서 빼는" 연산만으로 $I$에 도달한다(가역). 같은 연산을 $I$에 적용하면 $A^{-1}$인데, 이 연산들은 "아래 행을 위 행에 더하는" 것과 스칼라배뿐이라 $I$의 대각선 아래에 $0$이 아닌 성분을 만들지 않는다. 따라서 $A^{-1}$은 상삼각.` },
]);

P('u-vspace', [
  { difficulty: 1, kind: '증명', title: M`부분공간의 교집합`,
    problem: M`벡터공간 $V$의 부분공간들의 (임의 개수의) 교집합은 부분공간임을 증명하여라. 합집합은 왜 일반적으로 아닌가?`,
    solution: M`$\mathbf 0$은 모든 $W_i$에 있으므로 교집합은 공집합이 아니다. $u,v\in\bigcap W_i$, $c$ 스칼라이면 각 $W_i$에서 $u+cv\in W_i$, 따라서 교집합에 속한다.
합집합: $\mathbb R^2$의 $x$축과 $y$축의 합집합에서 $(1,0)+(0,1)=(1,1)$은 어느 축에도 없다.` },
  { difficulty: 2, kind: '증명', title: M`공리에서 나오는 성질들`,
    problem: M`벡터공간에서 (1) 영벡터는 유일하다, (2) 각 $v$의 덧셈 역원은 유일하다, (3) $cv=\mathbf 0$이면 $c=0$ 또는 $v=\mathbf 0$임을 증명하여라.`,
    solution: M`(1) $\mathbf 0,\mathbf 0'$이 둘 다 영벡터이면 $\mathbf 0=\mathbf 0+\mathbf 0'=\mathbf 0'$.
(2) $w,w'$가 역원이면 $w=w+(v+w')=(w+v)+w'=w'$.
(3) $c\ne0$이면 $v=1v=\left(\tfrac1cc\right)v=\tfrac1c(cv)=\tfrac1c\mathbf 0=\mathbf 0$ ($c\mathbf 0=\mathbf 0$은 $c\mathbf 0=c(\mathbf 0+\mathbf 0)=c\mathbf 0+c\mathbf 0$에서).` },
  { difficulty: 1, kind: '응용', title: M`함수공간의 부분공간 판정`,
    problem: M`$[0,1]$ 위 연속함수 공간 $C[0,1]$에서 다음이 부분공간인지 판정하여라. (1) $\{f:f(1)=0\}$ (2) $\{f:f(1)=1\}$ (3) $\{f:\int_0^1f=0\}$ (4) $\{f:f\ge0\}$`,
    answer: M`(1) 예 (2) 아니오 (3) 예 (4) 아니오`,
    solution: M`(1) $(f+cg)(1)=0$. (2) 영함수가 없다. (3) 적분의 선형성. (4) $-1\cdot f$가 음수가 될 수 있어 스칼라배에 닫혀 있지 않다.
판정 요령: 조건이 "선형식 $=0$"이면 부분공간, "$=1$"이나 부등식은 대개 아니다.` },
  { difficulty: 2, kind: '증명', title: M`직합의 판정`,
    problem: M`$W_1,W_2$가 $V$의 부분공간일 때, $W_1+W_2$의 모든 원소가 $w_1+w_2$로 **유일하게** 표현되는 것과 $W_1\cap W_2=\{\mathbf 0\}$이 동치임을 증명하여라.`,
    solution: M`(⇐) $w_1+w_2=w_1'+w_2'$이면 $w_1-w_1'=w_2'-w_2\in W_1\cap W_2=\{\mathbf 0\}$.
(⇒) $v\in W_1\cap W_2$이면 $v=v+\mathbf 0=\mathbf 0+v$ 두 표현이 같아야 하므로 $v=\mathbf 0$.` },
  { difficulty: 2, kind: '증명', title: M`피보나치형 수열의 공간`,
    problem: M`실수열 공간에서 $a_{n+2}=a_{n+1}+a_n$을 만족하는 수열 전체 $W$가 부분공간임을 보이고, $(a_n)\mapsto(a_1,a_2)$가 $W\to\mathbb R^2$ 동형사상임을 보여 $\dim W=2$를 결론지어라.`,
    solution: M`점화식이 선형이므로 합과 스칼라배에 닫혀 있고 영수열이 속한다.
사상 $\Phi$는 선형. 단사: $a_1=a_2=0$이면 점화식으로 모든 항이 $0$. 전사: 임의의 $(a_1,a_2)$에서 점화식으로 수열이 하나 정해진다. 따라서 $W\cong\mathbb R^2$.
(그래서 두 개의 "기하수열 해" $\varphi^n$, $\psi^n$을 찾으면 모든 해가 그 일차결합 — 비네 공식.)` },
  { difficulty: 2, kind: '증명', title: M`짝함수 ⊕ 홀함수`,
    problem: M`실수 계수 다항식 공간 $P$에서 짝다항식 $E=\{p:p(-x)=p(x)\}$와 홀다항식 $O=\{p:p(-x)=-p(x)\}$가 부분공간이고 $P=E\oplus O$임을 증명하여라.`,
    solution: M`부분공간: 조건이 선형. 분해: $p(x)=\underbrace{\tfrac{p(x)+p(-x)}2}_{\in E}+\underbrace{\tfrac{p(x)-p(-x)}2}_{\in O}$.
$E\cap O$: $p(x)=p(-x)=-p(x)\Rightarrow p=0$. 위 직합 판정으로 $P=E\oplus O$. (대칭/반대칭 행렬 분해와 같은 구조.)` },
]);

P('u-basis', [
  { difficulty: 1, kind: '증명', title: M`$n$개의 독립 벡터는 기저`,
    problem: M`$\dim V=n$이면 $V$의 일차독립인 $n$개 벡터는 기저이고, $V$를 생성하는 $n$개 벡터도 기저임을 증명하여라.`,
    solution: M`독립인 $\{v_1,\dots,v_n\}$이 $V$를 생성하지 않으면 span 밖의 $w$를 더해도 독립(다음 문제)이라 독립 집합 크기가 $n+1$ — 교환 정리($\le n$)에 모순.
생성하는 $n$개가 종속이면 하나를 빼도 생성하므로 $n-1$개 이하로 생성 — 그러면 $n$개 기저가 독립일 수 없다(교환 정리). 모순.` },
  { difficulty: 1, kind: '증명', title: M`독립 집합의 확장`,
    problem: M`$\{v_1,\dots,v_k\}$가 일차독립이고 $w\notin\operatorname{span}\{v_1,\dots,v_k\}$이면 $\{v_1,\dots,v_k,w\}$도 일차독립임을 증명하여라.`,
    solution: M`$c_1v_1+\cdots+c_kv_k+cw=\mathbf 0$이라 하자. $c\ne0$이면 $w=-\frac1c\sum c_iv_i\in\operatorname{span}$ — 모순. 그러므로 $c=0$이고, 남은 식에서 독립성으로 모든 $c_i=0$.` },
  { difficulty: 1, kind: '응용', title: M`생성 공간의 차원`,
    problem: M`$\operatorname{span}\{(1,1,0),(0,1,1),(1,0,-1)\}$의 차원과 기저를 구하여라.`,
    answer: M`차원 $2$, 기저 $\{(1,1,0),(0,1,1)\}$`,
    solution: M`$(1,0,-1)=(1,1,0)-(0,1,1)$이므로 셋째는 불필요. 앞의 둘은 서로 스칼라배가 아니라 독립.` },
  { difficulty: 2, kind: '증명', title: M`$1,\cos x,\cos2x$는 일차독립`,
    problem: M`함수 $1,\ \cos x,\ \cos2x$가 실함수 공간에서 일차독립임을 증명하여라.`,
    hint: M`항등적으로 $a+b\cos x+c\cos2x=0$이면 세 점에 대입.`,
    solution: M`$x=0$: $a+b+c=0$. $x=\frac\pi2$: $a-c=0$. $x=\pi$: $a-b+c=0$.
첫째−셋째: $2b=0$. 그러면 $a+c=0$, $a=c$ ⟹ $a=c=0$. 모든 계수 $0$.` },
  { difficulty: 2, kind: '증명', title: M`부분공간의 차원`,
    problem: M`$V$가 유한차원이고 $W\subseteq V$가 부분공간이면 $W$도 유한차원이고 $\dim W\le\dim V$, 등호이면 $W=V$임을 증명하여라.`,
    solution: M`$W$의 독립 집합은 $V$에서도 독립이라 크기가 $\le\dim V$. $W$에서 독립 집합을 하나씩 늘리다(위 확장 정리) 더 못 늘리면 그것이 $W$의 기저 — 유한 단계에서 멈춘다. 따라서 $\dim W\le\dim V$.
$\dim W=\dim V=n$이면 $W$의 기저는 $V$의 독립인 $n$개 벡터 — 위 첫 문제로 $V$의 기저, 그래서 $W=V$.` },
  { difficulty: 2, kind: '응용', title: M`조건이 있는 다항식 공간의 기저`,
    problem: M`$P_3$ (3차 이하 다항식)의 부분공간 $W=\{p:p(1)=0\}$의 차원과 기저를 구하여라.`,
    answer: M`$\dim W=3$, 기저 $\{x-1,\ x(x-1),\ x^2(x-1)\}$`,
    solution: M`$p(1)=0\iff p=(x-1)q$, $q\in P_2$. $q\mapsto(x-1)q$는 $P_2\to W$ 동형이므로 $\dim W=3$. $P_2$의 기저 $1,x,x^2$를 옮기면 된다.
(또는: $p\mapsto p(1)$은 $P_3\to\mathbb R$ 전사 선형사상이고 $W$는 그 핵 — 차원 정리로 $4-1=3$.)` },
]);

P('u-linmap', [
  { difficulty: 2, kind: '증명', title: M`단사 ⟺ 독립을 보존`,
    problem: M`선형사상 $T:V\to W$가 단사 ⟺ $V$의 모든 일차독립 집합을 $W$의 일차독립 집합으로 보낸다. 이를 증명하여라.`,
    solution: M`(⇒) $\sum c_iT(v_i)=\mathbf 0\Rightarrow T(\sum c_iv_i)=\mathbf 0\Rightarrow\sum c_iv_i=\mathbf 0$ (핵이 자명) $\Rightarrow c_i=0$.
(⇐) $v\ne\mathbf 0$이면 $\{v\}$는 독립, 그러면 $\{T(v)\}$도 독립이므로 $T(v)\ne\mathbf 0$. 핵이 자명 ⟹ 단사.` },
  { difficulty: 2, kind: '증명', title: M`같은 차원이면 단사 ⟺ 전사`,
    problem: M`$\dim V=\dim W<\infty$이고 $T:V\to W$가 선형이면 $T$가 단사 ⟺ 전사임을 증명하여라. 무한차원에서는 거짓임을 예로 보여라.`,
    solution: M`차원 정리: $\dim V=\dim\ker T+\dim\operatorname{im}T$. 단사 ⟺ $\dim\ker T=0$ ⟺ $\dim\operatorname{im}T=\dim V=\dim W$ ⟺ $\operatorname{im}T=W$ (부분공간의 차원).
반례: 수열 공간의 오른쪽 이동 $(a_1,a_2,\dots)\mapsto(0,a_1,a_2,\dots)$는 단사이지만 전사가 아니다.` },
  { difficulty: 1, kind: '응용', title: M`값 매기기 사상의 핵과 상`,
    problem: M`$T:P_2\to\mathbb R^2$, $T(p)=(p(0),\,p(1))$의 핵과 계수를 구하고 차원 정리를 확인하여라.`,
    answer: M`$\ker T=\operatorname{span}\{x(x-1)\}$, 계수 $2$`,
    solution: M`$p(0)=p(1)=0\iff p=c\,x(x-1)$: 핵 $1$차원. $T(1)=(1,1)$, $T(x)=(0,1)$이 $\mathbb R^2$를 생성하므로 전사, 계수 $2$. $1+2=3=\dim P_2$ ✓.` },
  { difficulty: 1, kind: '증명', title: M`역사상도 선형`,
    problem: M`선형사상 $T:V\to W$가 전단사이면 역사상 $T^{-1}$도 선형임을 증명하여라.`,
    solution: M`$w_1,w_2\in W$, $v_i=T^{-1}(w_i)$. $T(v_1+cv_2)=w_1+cw_2$이므로 $T^{-1}(w_1+cw_2)=v_1+cv_2=T^{-1}(w_1)+cT^{-1}(w_2)$.` },
  { difficulty: 1, kind: '증명', title: M`핵과 상은 부분공간`,
    problem: M`선형사상 $T:V\to W$의 핵 $\ker T$는 $V$의, 상 $\operatorname{im}T$는 $W$의 부분공간임을 증명하여라.`,
    solution: M`$T(\mathbf 0)=T(0\cdot\mathbf 0)=0\cdot T(\mathbf 0)=\mathbf 0$이므로 둘 다 $\mathbf 0$을 포함.
핵: $T(u)=T(v)=\mathbf 0\Rightarrow T(u+cv)=\mathbf 0$. 상: $T(u)+cT(v)=T(u+cv)\in\operatorname{im}T$.` },
  { difficulty: 2, kind: '응용', title: M`사영 행렬`,
    problem: M`직선 $y=x$ 위로의 정사영 $P(x,y)=\left(\frac{x+y}2,\frac{x+y}2\right)$의 행렬을 구하고, $P^2=P$, $\ker P$, $\operatorname{im}P$를 구하여라.`,
    answer: M`$P=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $\ker P=\{y=-x\}$, $\operatorname{im}P=\{y=x\}$`,
    solution: M`열은 $P(1,0)=(\frac12,\frac12)$, $P(0,1)=(\frac12,\frac12)$. $P^2=\frac14\begin{pmatrix}2&2\\2&2\end{pmatrix}=P$ (두 번 사영해도 같다).
핵: $x+y=0$. 상: $y=x$ 직선. $\mathbb R^2=\ker P\oplus\operatorname{im}P$이고 둘이 직교 — 정사영의 특징.` },
]);

P('u-det', [
  { difficulty: 1, kind: '증명', title: M`같은 행이 있으면 행렬식은 0`,
    problem: M`행렬식의 교대 성질(두 행을 바꾸면 부호가 바뀜)만으로, 두 행이 같은 행렬의 행렬식이 $0$임을 보여라. 한 행이 다른 행의 배수일 때도 $0$임을 보여라.`,
    solution: M`같은 두 행을 바꾸면 행렬은 그대로인데 부호가 바뀌어 $D=-D$, $D=0$ ($2\ne0$인 체).
$R_i=cR_j$이면 다중선형성으로 $\det=c\cdot\det(\text{두 행이 같은 행렬})=0$.` },
  { difficulty: 2, kind: '증명', title: M`삼각행렬의 행렬식`,
    problem: M`상삼각행렬의 행렬식은 대각성분의 곱임을 수학적 귀납법으로 증명하여라.`,
    solution: M`$n=1$ 자명. $n$차에서 첫 열로 여인수 전개: 첫 열은 $a_{11}$ 외에 모두 $0$이므로 $\det A=a_{11}\det A_{11}$. $A_{11}$은 $(n-1)$차 상삼각행렬이므로 귀납 가정으로 $a_{22}\cdots a_{nn}$.
(가우스 소거로 상삼각으로 만든 뒤 대각성분을 곱하는 것이 실제로 행렬식을 계산하는 가장 빠른 방법이다.)` },
  { difficulty: 1, kind: '응용', title: M`삼중대각 행렬식`,
    problem: M`$\det\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$를 구하여라.`,
    answer: M`$4$`,
    solution: M`첫 행 전개: $2(4-1)-1(2-0)+0=6-2=4$. ($n\times n$ 같은 꼴은 $D_n=2D_{n-1}-D_{n-2}$로 $D_n=n+1$.)` },
  { difficulty: 1, kind: '증명', title: M`멱등·멱영 행렬의 행렬식`,
    problem: M`(1) $A^2=A$이면 $\det A\in\{0,1\}$, (2) 어떤 $k$에 대해 $A^k=O$이면 $\det A=0$임을 증명하여라.`,
    solution: M`$\det(A^2)=(\det A)^2$. (1) $d^2=d\Rightarrow d=0,1$. (2) $d^k=\det O=0\Rightarrow d=0$.` },
  { difficulty: 1, kind: '응용', title: M`평행육면체의 부피`,
    problem: M`세 벡터 $(1,0,1)$, $(0,2,1)$, $(1,1,3)$이 만드는 평행육면체의 부피를 구하여라.`,
    answer: M`$3$`,
    solution: M`$\left|\det\begin{pmatrix}1&0&1\\0&2&1\\1&1&3\end{pmatrix}\right|=|1(6-1)-0+1(0-2)|=3$.` },
  { difficulty: 2, kind: '증명', title: M`정수 행렬의 역행렬`,
    problem: M`성분이 정수인 정사각행렬 $A$의 역행렬도 성분이 정수일 필요충분조건은 $\det A=\pm1$임을 증명하여라.`,
    hint: M`수반행렬: $A\operatorname{adj}(A)=(\det A)I$, $\operatorname{adj}(A)$의 성분은 여인수(정수).`,
    solution: M`(⇐) $A^{-1}=\frac1{\det A}\operatorname{adj}A=\pm\operatorname{adj}A$, 정수 행렬.
(⇒) $A,A^{-1}$이 정수 행렬이면 $\det A,\det A^{-1}$은 정수이고 곱이 $\det I=1$. 곱해서 $1$인 정수는 $\pm1$뿐.` },
]);

P('u-eigen', [
  { difficulty: 2, kind: '증명', title: M`서로 다른 고유값의 고유벡터는 독립`,
    problem: M`$\lambda_1,\dots,\lambda_k$가 서로 다른 고유값이고 $v_i$가 대응하는 고유벡터이면 $\{v_1,\dots,v_k\}$는 일차독립임을 증명하여라.`,
    solution: M`$k$에 대한 귀납. $\sum_{i=1}^kc_iv_i=\mathbf 0$에 $A$를 적용한 것에서 $\lambda_k$배를 빼면 $\sum_{i<k}c_i(\lambda_i-\lambda_k)v_i=\mathbf 0$.
귀납 가정으로 $c_i(\lambda_i-\lambda_k)=0$, $\lambda_i\ne\lambda_k$이므로 $c_i=0$ ($i<k$). 그러면 $c_kv_k=\mathbf 0$, $c_k=0$.
따름정리: $n\times n$ 행렬이 서로 다른 고유값 $n$개를 가지면 대각화 가능.` },
  { difficulty: 1, kind: '증명', title: M`거듭제곱과 역행렬의 고유값`,
    problem: M`$Av=\lambda v$이면 $A^kv=\lambda^kv$이고, $A$가 가역이면 $\lambda\ne0$이며 $A^{-1}v=\frac1\lambda v$임을 증명하여라.`,
    solution: M`$A^kv=A^{k-1}(\lambda v)=\lambda A^{k-1}v=\cdots=\lambda^kv$.
$\lambda=0$이면 $Av=\mathbf 0$ ($v\ne\mathbf 0$) — 가역 모순. $v=A^{-1}Av=\lambda A^{-1}v$에서 $A^{-1}v=\frac1\lambda v$.` },
  { difficulty: 2, kind: '응용', title: M`대각화로 거듭제곱`,
    problem: M`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$에 대해 $A^n$을 구하여라.`,
    answer: M`$A^n=\dfrac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$`,
    solution: M`고유값 $3$ (고유벡터 $(1,1)$), $1$ (고유벡터 $(1,-1)$). $A=PDP^{-1}$, $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $P^{-1}=\frac12P$.
$A^n=PD^nP^{-1}=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$. 검산 $n=1$: $\frac12\begin{pmatrix}4&2\\2&4\end{pmatrix}=A$ ✓.` },
  { difficulty: 1, kind: '증명', title: M`대각합과 행렬식`,
    problem: M`$2\times2$ 행렬 $A$의 고유값(복소수 포함, 중복 포함)을 $\lambda_1,\lambda_2$라 하면 $\lambda_1+\lambda_2=\operatorname{tr}A$, $\lambda_1\lambda_2=\det A$임을 증명하여라.`,
    solution: M`$\det(A-\lambda I)=\lambda^2-(a+d)\lambda+(ad-bc)=(\lambda-\lambda_1)(\lambda-\lambda_2)$. 계수 비교(근과 계수의 관계). ($n\times n$에서도 특성다항식의 계수 비교로 같은 결과.)` },
  { difficulty: 1, kind: '증명', title: M`삼각행렬의 고유값`,
    problem: M`상삼각행렬의 고유값은 대각성분들임을 증명하여라.`,
    solution: M`$A-\lambda I$도 상삼각이므로 $\det(A-\lambda I)=\prod(a_{ii}-\lambda)$. 근은 $a_{ii}$들.` },
  { difficulty: 2, kind: '응용', title: M`대각화가 안 되는 행렬`,
    problem: M`$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$이 대각화 불가능함을 보이고, $A^n$을 구하여라.`,
    answer: M`$A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$`,
    solution: M`고유값은 $1$ (중복도 $2$). $A-I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$의 핵은 $\operatorname{span}\{(1,0)\}$ — 고유공간이 $1$차원이라 고유벡터 기저가 없다.
$A=I+N$, $N^2=O$, $IN=NI$이므로 이항정리: $A^n=I+nN$. (조르당 표준형의 가장 작은 예.)` },
]);

P('u-inner', [
  { difficulty: 1, kind: '증명', title: M`피타고라스와 평행사변형 법칙`,
    problem: M`내적공간에서 (1) $u\perp v$이면 $\|u+v\|^2=\|u\|^2+\|v\|^2$, (2) $\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2$임을 증명하여라.`,
    solution: M`$\|u\pm v\|^2=\|u\|^2\pm2\langle u,v\rangle+\|v\|^2$ (실내적공간).
(1) $\langle u,v\rangle=0$. (2) 두 식을 더하면 교차항이 사라진다. (평행사변형의 두 대각선 제곱합 = 네 변 제곱합.)` },
  { difficulty: 1, kind: '증명', title: M`정규직교 집합`,
    problem: M`정규직교 집합 $\{e_1,\dots,e_k\}$는 일차독립이고, $v\in\operatorname{span}\{e_i\}$이면 $v=\sum\langle v,e_i\rangle e_i$임을 증명하여라.`,
    solution: M`$\sum c_ie_i=\mathbf 0$과 $e_j$의 내적: $c_j=0$.
$v=\sum c_ie_i$와 $e_j$의 내적: $\langle v,e_j\rangle=c_j$. (좌표를 연립방정식 없이 내적 한 번으로 구한다 — 정규직교 기저가 편한 이유.)` },
  { difficulty: 1, kind: '응용', title: M`그람-슈미트`,
    problem: M`$v_1=(1,1,0)$, $v_2=(1,0,1)$에 그람-슈미트를 적용하여 정규직교 기저를 구하여라.`,
    answer: M`$e_1=\frac1{\sqrt2}(1,1,0)$, $e_2=\frac1{\sqrt6}(1,-1,2)$`,
    solution: M`$e_1=\frac{v_1}{\sqrt2}$. $u_2=v_2-\langle v_2,e_1\rangle e_1=(1,0,1)-\frac12(1,1,0)=\left(\frac12,-\frac12,1\right)$, $\|u_2\|=\sqrt{\frac32}$. $e_2=\frac{(1,-1,2)}{\sqrt6}$. 검산 $e_1\cdot e_2=0$ ✓.` },
  { difficulty: 2, kind: '증명', title: M`대칭행렬의 고유벡터는 직교`,
    problem: M`실대칭행렬 $A$의 서로 다른 고유값 $\lambda\ne\mu$에 대응하는 고유벡터 $u,v$는 직교함을 증명하여라.`,
    solution: M`$\lambda\langle u,v\rangle=\langle Au,v\rangle=(Au)^Tv=u^TA^Tv=u^TAv=\mu\langle u,v\rangle$. $(\lambda-\mu)\langle u,v\rangle=0$이므로 $\langle u,v\rangle=0$. (스펙트럼 정리의 핵심 한 조각.)` },
  { difficulty: 1, kind: '증명', title: M`직교여공간`,
    problem: M`$W^\perp=\{v:\ \forall w\in W,\ \langle v,w\rangle=0\}$이 부분공간이고 $W\cap W^\perp=\{\mathbf 0\}$임을 증명하여라.`,
    solution: M`내적의 선형성으로 $\langle u+cv,w\rangle=0$. $v\in W\cap W^\perp$이면 $\langle v,v\rangle=0$이므로 $v=\mathbf 0$ (양의 정부호).` },
  { difficulty: 2, kind: '응용', title: M`평면 위로의 사영과 거리`,
    problem: M`점 $\mathbf p=(1,2,3)$을 평면 $x+y+z=0$ 위로 정사영한 점과, $\mathbf p$에서 평면까지의 거리를 구하여라.`,
    answer: M`사영 $(-1,0,1)$, 거리 $2\sqrt3$`,
    solution: M`법선 $\mathbf n=(1,1,1)$. $\mathbf p$의 법선 성분 $\frac{\mathbf p\cdot\mathbf n}{\mathbf n\cdot\mathbf n}\mathbf n=\frac63(1,1,1)=(2,2,2)$. 평면 성분 $(1,2,3)-(2,2,2)=(-1,0,1)$. 거리 $\|(2,2,2)\|=2\sqrt3$.` },
]);

P('u-number', [
  { difficulty: 2, kind: '증명', title: M`베주 항등식`,
    problem: M`$a,b$가 동시에 $0$은 아닌 정수이면 $\gcd(a,b)$는 $\{ax+by:x,y\in\mathbb Z\}$의 최소 양의 원소임을 증명하여라.`,
    solution: M`$S$의 양의 원소 중 최소를 $d=ax_0+by_0$이라 하자(정렬성). $a=qd+r$ ($0\le r<d$)이면 $r=a(1-qx_0)+b(-qy_0)\in S$이고 $r<d$이므로 $r=0$: $d\mid a$. 마찬가지로 $d\mid b$.
공약수 $c$는 $c\mid ax_0+by_0=d$. 따라서 $d$는 최대공약수.` },
  { difficulty: 2, kind: '증명', title: M`유클리드 보조정리`,
    problem: M`소수 $p$에 대해 $p\mid ab$이면 $p\mid a$ 또는 $p\mid b$임을 증명하여라. 소수가 아니면 왜 실패하는가?`,
    solution: M`$p\nmid a$이면 $\gcd(p,a)=1$ ($p$의 약수는 $1,p$뿐). 베주: $px+ay=1$. $b$를 곱하면 $b=pbx+aby$, 두 항이 모두 $p$의 배수이므로 $p\mid b$.
반례: $6\mid2\cdot3$이지만 $6\nmid2$, $6\nmid3$. (이 보조정리가 소인수분해 **유일성**의 열쇠.)` },
  { difficulty: 1, kind: '응용', title: M`거듭제곱의 일의 자리`,
    problem: M`$7^{222}$의 일의 자리 숫자를 구하여라.`,
    answer: M`$9$`,
    solution: M`$7^1,7^2,7^3,7^4\equiv7,9,3,1\pmod{10}$, 주기 $4$. $222\equiv2\pmod4$이므로 $9$.` },
  { difficulty: 1, kind: '증명', title: M`$\sqrt n$까지만 확인하면 된다`,
    problem: M`$n>1$이 $\sqrt n$ 이하의 소인수를 갖지 않으면 $n$은 소수임을 증명하여라.`,
    solution: M`$n$이 합성수 $n=ab$ ($1<a\le b$)이면 $a^2\le ab=n$, $a\le\sqrt n$. $a$의 소인수 $p\le a\le\sqrt n$은 $n$의 소인수. 대우.` },
  { difficulty: 1, kind: '증명', title: M`연속된 합성수`,
    problem: M`임의의 $n$에 대해 연속된 $n$개의 합성수가 존재함을 증명하여라. (소수 사이의 간격은 얼마든지 클 수 있다.)`,
    solution: M`$(n+1)!+2,\ (n+1)!+3,\ \dots,\ (n+1)!+(n+1)$. $2\le k\le n+1$이면 $k\mid(n+1)!$이므로 $k\mid(n+1)!+k$이고, 이 수는 $k$보다 크므로 합성수.` },
  { difficulty: 2, kind: '응용', title: M`중국인의 나머지 정리`,
    problem: M`$x\equiv1\pmod4$, $x\equiv2\pmod5$, $x\equiv3\pmod7$을 만족하는 가장 작은 양의 정수를 구하여라.`,
    answer: M`$17$`,
    solution: M`첫 두 조건: $1,5,9,13,17,\dots$ 중 $5$로 나눈 나머지 $2$ ⟹ $17$, 즉 $x\equiv17\pmod{20}$. $17\equiv3\pmod7$ ✓.
법들이 서로소이므로 해는 $\pmod{140}$에서 유일: $x\equiv17\pmod{140}$.` },
]);

P('u-group', [
  { difficulty: 1, kind: '증명', title: M`항등원·역원의 유일성`,
    problem: M`군에서 항등원과 각 원소의 역원은 유일하고, $(ab)^{-1}=b^{-1}a^{-1}$임을 증명하여라.`,
    solution: M`$e,e'$가 항등원이면 $e=ee'=e'$. $b,b'$가 $a$의 역원이면 $b=be=b(ab')=(ba)b'=b'$.
$(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=e$, 역원의 유일성으로 $(ab)^{-1}=b^{-1}a^{-1}$.` },
  { difficulty: 2, kind: '증명', title: M`순환군의 부분군은 순환군`,
    problem: M`순환군 $G=\langle g\rangle$의 모든 부분군 $H$는 순환군임을 증명하여라.`,
    hint: M`$H\ne\{e\}$이면 $g^m\in H$인 최소 양의 정수 $m$을 잡는다.`,
    solution: M`$H=\{e\}$면 자명. 아니면 $g^k\in H$이면 $g^{-k}\in H$이므로 양의 지수가 있고, 최소 $m$을 잡는다. $g^n\in H$에 대해 $n=qm+r$ ($0\le r<m$): $g^r=g^n(g^m)^{-q}\in H$, 최소성으로 $r=0$. 따라서 $H=\langle g^m\rangle$.` },
  { difficulty: 1, kind: '증명', title: M`위수와 나누어떨어짐`,
    problem: M`$|a|=n$이면 $a^m=e\iff n\mid m$임을 증명하여라.`,
    solution: M`(⇐) $m=nk$면 $a^m=(a^n)^k=e$. (⇒) $m=qn+r$ ($0\le r<n$)이면 $e=a^m=(a^n)^qa^r=a^r$. $n$이 최소이므로 $r=0$.` },
  { difficulty: 1, kind: '응용', title: M`$\mathbb Z_{20}$에서의 위수`,
    problem: M`$\mathbb Z_{20}$에서 원소 $8$의 위수와, $8$이 생성하는 부분군을 구하여라.`,
    answer: M`위수 $5$, $\langle8\rangle=\{0,4,8,12,16\}$`,
    solution: M`$|k|=\dfrac{20}{\gcd(k,20)}=\dfrac{20}4=5$. $8,16,24\equiv4,12,20\equiv0$. 부분군은 $\gcd$의 배수 $\langle4\rangle$와 같다.` },
  { difficulty: 1, kind: '증명', title: M`부분군의 교집합과 합집합`,
    problem: M`$H,K$가 $G$의 부분군이면 $H\cap K$도 부분군임을 증명하고, $H\cup K$는 일반적으로 부분군이 아님을 $\mathbb Z$에서 보여라.`,
    solution: M`$e\in H\cap K$. $a,b\in H\cap K\Rightarrow ab^{-1}\in H$, $\in K$.
$2\mathbb Z\cup3\mathbb Z$: $2+3=5$는 어느 쪽에도 없다. (합집합이 부분군 ⟺ 한쪽이 다른 쪽을 포함.)` },
  { difficulty: 2, kind: '증명', title: M`케일리 표의 각 행은 순열`,
    problem: M`유한군 $G$에서 $a$를 고정할 때 $x\mapsto ax$가 $G$의 전단사임을 증명하여라. (그래서 연산표의 각 행·열에는 모든 원소가 정확히 한 번씩 나온다.)`,
    solution: M`단사: $ax=ay\Rightarrow a^{-1}ax=a^{-1}ay\Rightarrow x=y$ (소거법칙). 유한집합에서 자기 자신으로의 단사는 전사. (또는 $y=a(a^{-1}y)$.)
이 관찰이 **케일리 정리**($G$는 대칭군의 부분군과 동형)의 출발점이다.` },
]);

P('u-lagrange', [
  { difficulty: 1, kind: '증명', title: M`소수 위수의 군은 순환군`,
    problem: M`$|G|=p$ (소수)이면 $G$는 순환군이고, $e$가 아닌 모든 원소가 생성원임을 증명하여라.`,
    solution: M`$a\ne e$이면 $\langle a\rangle$은 부분군이고 위수가 $1$보다 크며 라그랑주 정리로 $p$를 나눈다 ⟹ $|\langle a\rangle|=p$, $\langle a\rangle=G$.` },
  { difficulty: 1, kind: '증명', title: M`$a^{|G|}=e$`,
    problem: M`유한군 $G$의 모든 원소 $a$에 대해 $a^{|G|}=e$임을 증명하고, 페르마 소정리를 유도하여라.`,
    solution: M`$|a|=|\langle a\rangle|$은 $|G|$를 나눈다 ⟹ $a^{|G|}=(a^{|a|})^{|G|/|a|}=e$.
$G=\mathbb Z_p^\times$ (위수 $p-1$): $p\nmid a$이면 $a^{p-1}\equiv1\pmod p$. 일반 $\mathbb Z_n^\times$ (위수 $\varphi(n)$)에 쓰면 오일러 정리.` },
  { difficulty: 1, kind: '응용', title: M`오일러 정리`,
    problem: M`$3^{100}$을 $14$로 나눈 나머지를 구하여라.`,
    answer: M`$11$`,
    solution: M`$\gcd(3,14)=1$, $\varphi(14)=6$ ⟹ $3^6\equiv1$. $100=6\cdot16+4$, $3^4=81\equiv81-70=11\pmod{14}$.` },
  { difficulty: 2, kind: '증명', title: M`잉여류는 분할을 이룬다`,
    problem: M`부분군 $H\le G$에 대해 두 좌잉여류 $aH,bH$는 같거나 서로소이고, $|aH|=|H|$임을 증명하여라. (라그랑주 정리의 두 재료)`,
    solution: M`$aH\cap bH\ni x=ah_1=bh_2$이면 $a=bh_2h_1^{-1}\in bH$, 따라서 $aH=b(h_2h_1^{-1}H)=bH$ ($h'H=H$).
$h\mapsto ah$는 $H\to aH$ 전단사(소거법칙). 그래서 $G$는 크기 $|H|$인 조각들로 나뉘고 $|G|=[G:H]\,|H|$.` },
  { difficulty: 1, kind: '증명', title: M`위수가 서로소인 부분군`,
    problem: M`유한 부분군 $H,K\le G$에 대해 $\gcd(|H|,|K|)=1$이면 $H\cap K=\{e\}$임을 증명하여라.`,
    solution: M`$H\cap K$는 $H$와 $K$ 모두의 부분군이므로 그 위수는 $|H|$, $|K|$를 모두 나눈다 ⟹ $1$.` },
  { difficulty: 2, kind: '응용', title: M`$S_3$의 부분군 전부`,
    problem: M`대칭군 $S_3$의 부분군을 모두 나열하여라.`,
    answer: M`$6$개: $\{e\}$, $\langle(12)\rangle$, $\langle(13)\rangle$, $\langle(23)\rangle$, $A_3=\langle(123)\rangle$, $S_3$`,
    solution: M`라그랑주로 위수는 $1,2,3,6$. 위수 $2$: 호환 하나가 생성(세 개). 위수 $3$: 소수 위수라 순환, $3$-순환 $(123),(132)$가 같은 부분군 $A_3$을 생성. 위수 $1,6$은 자명. 총 $6$개.` },
]);

P('u-homo', [
  { difficulty: 1, kind: '증명', title: M`핵은 정규부분군`,
    problem: M`준동형 $\varphi:G\to H$에 대해 $\varphi(e)=e$, $\varphi(a^{-1})=\varphi(a)^{-1}$이고 $\ker\varphi$가 정규부분군임을 증명하여라.`,
    solution: M`$\varphi(e)=\varphi(ee)=\varphi(e)^2$에서 소거: $\varphi(e)=e$. $\varphi(a)\varphi(a^{-1})=\varphi(e)=e$.
$k\in\ker\varphi$, $g\in G$: $\varphi(gkg^{-1})=\varphi(g)e\varphi(g)^{-1}=e$. 부분군임은 $\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}$로.` },
  { difficulty: 1, kind: '증명', title: M`단사 ⟺ 핵이 자명`,
    problem: M`준동형 $\varphi$가 단사 ⟺ $\ker\varphi=\{e\}$임을 증명하여라.`,
    solution: M`(⇒) $\varphi(k)=e=\varphi(e)$이면 $k=e$. (⇐) $\varphi(a)=\varphi(b)\Rightarrow\varphi(ab^{-1})=e\Rightarrow ab^{-1}=e$.` },
  { difficulty: 1, kind: '응용', title: M`$\mathbb Z/n\mathbb Z\cong\mathbb Z_n$`,
    problem: M`$\pi:\mathbb Z\to\mathbb Z_n$, $\pi(k)=k\bmod n$에 제1동형정리를 적용하여 무엇을 얻는지 설명하여라.`,
    solution: M`$\pi$는 전사 준동형, $\ker\pi=n\mathbb Z$. 제1동형정리: $\mathbb Z/n\mathbb Z\cong\mathbb Z_n$. "나머지로 계산한다"는 것이 몫군의 연산이라는 뜻.` },
  { difficulty: 1, kind: '증명', title: M`아벨군의 부분군은 정규`,
    problem: M`아벨군의 모든 부분군은 정규부분군임을 증명하고, 정규가 아닌 부분군의 예를 $S_3$에서 들어라.`,
    solution: M`$gHg^{-1}=\{ghg^{-1}\}=\{h\}=H$.
$S_3$에서 $H=\{e,(12)\}$: $(13)(12)(13)=(23)\notin H$.` },
  { difficulty: 2, kind: '증명', title: M`준동형은 위수를 나눈다`,
    problem: M`준동형 $\varphi:G\to H$와 위수가 유한한 $g$에 대해 $|\varphi(g)|$는 $|g|$를 나눔을 증명하고, 이를 이용해 $\mathbb Z_3\to\mathbb Z_4$ 준동형은 영사상뿐임을 보여라.`,
    solution: M`$\varphi(g)^{|g|}=\varphi(g^{|g|})=e$이므로 위수 정리에 의해 $|\varphi(g)|\mid|g|$.
$\mathbb Z_3$의 원소 위수는 $1,3$, 상의 위수는 $\mathbb Z_4$에서 $1,2,4$ 중 하나이면서 $3$의 약수 ⟹ $1$. 모든 원소가 $0$으로 간다.` },
  { difficulty: 2, kind: '응용', title: M`$\mathbb R/\mathbb Z$는 원`,
    problem: M`$\varphi:(\mathbb R,+)\to(S^1,\cdot)$, $\varphi(t)=e^{2\pi it}$이 전사 준동형임을 보이고 제1동형정리로 $\mathbb R/\mathbb Z\cong S^1$을 얻어라.`,
    solution: M`$\varphi(s+t)=e^{2\pi i(s+t)}=\varphi(s)\varphi(t)$. 단위원의 모든 점은 $e^{i\theta}=\varphi(\theta/2\pi)$. 핵: $e^{2\pi it}=1\iff t\in\mathbb Z$.
그래서 "$0$과 $1$을 붙인 선분" = 원. 시계의 각도·주기 현상의 대수적 표현.` },
]);

P('u-ring', [
  { difficulty: 2, kind: '증명', title: M`유한 정역은 체`,
    problem: M`정역(영인자가 없는 가환환, $1\ne0$)에서 소거법칙이 성립함을 보이고, 유한 정역은 체임을 증명하여라.`,
    solution: M`$ab=ac$, $a\ne0$: $a(b-c)=0$이고 영인자가 없으므로 $b=c$.
$a\ne0$에 대해 $x\mapsto ax$는 소거법칙으로 단사, 유한집합이라 전사 ⟹ $ax=1$인 $x$가 있다. 모든 $0$ 아닌 원소가 역원을 가지므로 체.` },
  { difficulty: 1, kind: '증명', title: M`$\mathbb Z_n$이 체 ⟺ $n$이 소수`,
    problem: M`$\mathbb Z_n$ ($n\ge2$)이 체일 필요충분조건은 $n$이 소수임을 증명하여라.`,
    solution: M`$n=ab$ ($1<a,b<n$)이면 $ab=0$인 영인자 — 체가 아니다. $n$이 소수이면 $1\le a<n$에 대해 $\gcd(a,n)=1$, 베주로 $ax\equiv1$. (또는 정역이고 유한이므로 위 문제.)` },
  { difficulty: 1, kind: '응용', title: M`$\mathbb Z_{10}$의 영인자와 단원`,
    problem: M`$\mathbb Z_{10}$의 영인자와 단원을 모두 구하여라.`,
    answer: M`영인자 $2,4,5,6,8$ / 단원 $1,3,7,9$`,
    solution: M`$\gcd(a,10)>1$이면 영인자(예: $2\cdot5=0$, $4\cdot5=0$, $6\cdot5=0$, $8\cdot5=0$), $\gcd(a,10)=1$이면 단원($3\cdot7=21\equiv1$, $9\cdot9=81\equiv1$). $0$이 아닌 원소는 둘 중 정확히 하나.` },
  { difficulty: 1, kind: '증명', title: M`단원을 포함한 이데알`,
    problem: M`환 $R$의 이데알 $I$가 단원 $u$를 포함하면 $I=R$임을 증명하여라.`,
    solution: M`$1=u^{-1}u\in I$ (이데알은 $R$의 원소를 곱해도 닫힘). 그러면 모든 $r=r\cdot1\in I$.` },
  { difficulty: 1, kind: '증명', title: M`환 준동형의 핵은 이데알`,
    problem: M`환 준동형 $\varphi:R\to S$의 핵이 $R$의 이데알임을 증명하여라.`,
    solution: M`덧셈 부분군: $\varphi(a-b)=\varphi(a)-\varphi(b)=0$. 흡수: $\varphi(ra)=\varphi(r)\cdot0=0$, $\varphi(ar)=0$. (그래서 $R/\ker\varphi\cong\operatorname{im}\varphi$가 환으로 성립한다.)` },
  { difficulty: 2, kind: '응용', title: M`$\mathbb R[x]/(x^2+1)\cong\mathbb C$`,
    problem: M`$\varphi:\mathbb R[x]\to\mathbb C$, $\varphi(p)=p(i)$가 전사 환 준동형이고 $\ker\varphi=(x^2+1)$임을 보여 $\mathbb R[x]/(x^2+1)\cong\mathbb C$를 얻어라.`,
    solution: M`대입은 합·곱을 보존. 전사: $a+bi=\varphi(a+bx)$.
핵: $p(i)=0$이면 실계수이므로 $p(-i)=\overline{p(i)}=0$, 따라서 $(x-i)(x+i)=x^2+1$이 $p$를 나눈다. 역으로 $(x^2+1)$의 배수는 $i$에서 $0$.
의미: 복소수는 "$x^2=-1$로 약속하고 실계수 다항식을 계산하는 것"이다.` },
]);

P('u-metric', [
  { difficulty: 1, kind: '증명', title: M`열린 공은 열린집합`,
    problem: M`거리공간에서 열린 공 $B(x,r)$이 열린집합임을 증명하여라.`,
    solution: M`$y\in B(x,r)$이면 $s=r-d(x,y)>0$. $z\in B(y,s)$이면 $d(x,z)\le d(x,y)+d(y,z)<d(x,y)+s=r$. 따라서 $B(y,s)\subseteq B(x,r)$.` },
  { difficulty: 1, kind: '증명', title: M`열린집합의 연산`,
    problem: M`거리공간에서 열린집합의 임의 합집합과 유한 교집합은 열린집합임을 증명하여라. 유한 조건이 왜 필요한가?`,
    solution: M`합집합: $x$가 어떤 $U_i$에 속하면 $B(x,r)\subseteq U_i\subseteq\bigcup U_j$.
유한 교집합: $x\in U_1\cap\cdots\cap U_n$, 각 $B(x,r_k)\subseteq U_k$. $r=\min r_k>0$ (유한이라 최솟값이 양수)이면 $B(x,r)\subseteq\bigcap U_k$.
무한이면 $\min$이 $\inf=0$일 수 있다: $\bigcap(-\frac1n,\frac1n)=\{0\}$.` },
  { difficulty: 1, kind: '응용', title: M`이산 거리`,
    problem: M`집합 $X$에 $d(x,y)=1$ ($x\ne y$), $d(x,x)=0$을 주면 거리가 됨을 보이고, 모든 부분집합이 열린집합이자 닫힌집합임을 보여라.`,
    solution: M`삼각부등식: $d(x,z)\le1\le d(x,y)+d(y,z)$ ($x\ne z$이면 $y$는 둘 중 하나와 다르다).
$B(x,\frac12)=\{x\}$이므로 한 점이 열린집합, 그 합집합인 모든 부분집합이 열림. 여집합도 열리므로 모두 닫힘. (같은 집합도 거리에 따라 위상이 전혀 다르다.)` },
  { difficulty: 1, kind: '증명', title: M`한 점은 닫힌집합`,
    problem: M`거리공간에서 한 점 집합 $\{x\}$는 닫힌집합임을 증명하여라. 그 결과 유한집합도 닫힌집합이다.`,
    solution: M`$y\ne x$이면 $r=d(x,y)>0$이고 $B(y,r)$은 $x$를 포함하지 않는다. 여집합이 열림. 유한집합은 닫힌집합의 유한 합집합(= 열린집합 유한 교집합의 여집합).` },
  { difficulty: 1, kind: '증명', title: M`극한의 유일성`,
    problem: M`거리공간에서 수열의 극한은 많아야 하나임을 증명하여라.`,
    solution: M`$x_n\to a$, $x_n\to b$이면 $d(a,b)\le d(a,x_n)+d(x_n,b)\to0$. $d(a,b)=0$이므로 $a=b$. (거리의 양의 정부호성이 핵심.)` },
  { difficulty: 2, kind: '응용', title: M`$\mathbb Q$의 내부와 폐포`,
    problem: M`$\mathbb R$에서 $\mathbb Q$의 내부, 폐포, 경계를 구하고 $\mathbb Q$가 열린집합도 닫힌집합도 아님을 보여라.`,
    answer: M`내부 $\varnothing$, 폐포 $\mathbb R$, 경계 $\mathbb R$`,
    solution: M`어떤 구간도 무리수를 포함하므로 $\mathbb Q$는 내부점이 없다 ⟹ 열린집합이 아님. 어떤 구간도 유리수를 포함하므로 모든 실수가 극한점 ⟹ 폐포 $\mathbb R\ne\mathbb Q$, 닫힌집합 아님. 경계 = 폐포 − 내부 = $\mathbb R$.` },
]);

P('u-compact', [
  { difficulty: 1, kind: '증명', title: M`콤팩트 ⟹ 유계`,
    problem: M`거리공간의 콤팩트 부분집합은 유계임을 열린덮개 정의로 증명하여라.`,
    solution: M`$x_0$을 고정하면 $\{B(x_0,n)\}_{n\in\mathbb N}$이 덮개. 유한 부분덮개 $B(x_0,n_1),\dots,B(x_0,n_k)$의 합집합은 $B(x_0,\max n_i)$ — 유계.` },
  { difficulty: 2, kind: '증명', title: M`콤팩트 ⟹ 닫힘`,
    problem: M`거리공간의 콤팩트 부분집합 $K$는 닫힌집합임을 증명하여라.`,
    solution: M`$p\notin K$이면 각 $x\in K$에 대해 $r_x=\frac12d(x,p)$. $\{B(x,r_x)\}$가 $K$를 덮으므로 유한 부분덮개 $x_1,\dots,x_n$. $r=\min r_{x_i}>0$이면 $B(p,r)$은 모든 $B(x_i,r_{x_i})$와 서로소(삼각부등식) — $K$와 서로소. $K^c$가 열림.` },
  { difficulty: 2, kind: '증명', title: M`연속상은 콤팩트`,
    problem: M`$f:X\to Y$가 연속이고 $K\subseteq X$가 콤팩트이면 $f(K)$도 콤팩트임을 증명하고, 최대·최소 정리를 결론지어라.`,
    solution: M`$f(K)$의 열린덮개 $\{V_i\}$에 대해 $\{f^{-1}(V_i)\}$는 $K$의 열린덮개(연속 ⟺ 열린집합의 역상이 열림). 유한 부분덮개 $f^{-1}(V_{i_1}),\dots$의 상 $V_{i_1},\dots$이 $f(K)$를 덮는다.
$Y=\mathbb R$: $f(K)$는 닫힌 유계집합이므로 $\sup$을 포함 — 최댓값.` },
  { difficulty: 1, kind: '응용', title: M`$(0,1]$은 콤팩트가 아니다`,
    problem: M`$(0,1]$의 열린덮개 중 유한 부분덮개가 없는 것을 구체적으로 제시하여라. $[0,1]$에 같은 덮개를 쓰면?`,
    solution: M`$U_n=\left(\frac1n,2\right)$. 모든 $x\in(0,1]$은 어떤 $U_n$에 속한다. 유한개 $U_{n_1},\dots,U_{n_k}$의 합집합은 $\left(\frac1N,2\right)$ ($N=\max n_i$)이라 $\frac1{2N}$을 놓친다.
$[0,1]$: 이 모임은 $0$을 덮지 못해 애초에 덮개가 아니다. $0$을 덮는 집합을 넣는 순간 유한개로 충분해진다.` },
  { difficulty: 2, kind: '증명', title: M`수렴수열과 극한은 콤팩트`,
    problem: M`$x_n\to x$이면 $K=\{x\}\cup\{x_n:n\in\mathbb N\}$은 콤팩트임을 열린덮개 정의로 증명하여라.`,
    solution: M`덮개 $\{U_i\}$에서 $x\in U_{i_0}$. $U_{i_0}$은 열린집합이므로 어떤 $B(x,r)$을 포함하고, $n\ge N$이면 $x_n\in B(x,r)$. 남은 $x_1,\dots,x_{N-1}$을 각각 하나씩 덮는 $N-1$개와 $U_{i_0}$을 합치면 유한 부분덮개.` },
  { difficulty: 2, kind: '응용', title: M`양수 연속함수의 하한`,
    problem: M`$K$가 콤팩트이고 $f:K\to\mathbb R$이 연속이며 모든 점에서 $f>0$이면 $\inf_Kf>0$임을 보여라. $(0,1]$에서 $f(x)=x$는?`,
    solution: M`최대·최소 정리로 최솟값 $f(x_0)$가 존재하고 $f(x_0)>0$이므로 $\inf f=f(x_0)>0$.
$(0,1]$은 콤팩트가 아니고, $f(x)=x>0$이지만 $\inf=0$이 달성되지 않는다. 응용: 콤팩트 집합 위에서는 "항상 양수"가 "일정한 양수 이상"으로 강해진다 — 많은 추정의 출발점.` },
]);
})();
