(function () {
const M = String.raw;
MATH.addTopics('u5', [
  // ==================================================================
  // 1. 위상공간, 기저와 부분·곱·상위상
  // ==================================================================
  {
    id: 'u-topspace',
    title: '위상공간, 기저와 부분·곱·상위상',
    summary: '위상공리와 기본 위상(이산·비이산·여유한), 기저·부분기저, 폐포·내부·경계·극한점, Hausdorff 공간, 연속·위상동형, 부분·곱·상위상과 대표 곡면.',
    easy: M`거리공간에서 "연속"을 정의해 보니 정작 거리 숫자 $d(x,y)$는 사라지고 **"열린집합의 역상이 열린집합"**이라는 조건만 남았다. 위상공간은 자(거리)를 아예 치워 버리고 **"무엇을 열린집합으로 부를 것인가"**라는 규칙만 공리로 남긴 구조다.

- **기저와 부분기저:** 모든 열린집합을 다 나열하기는 불가능하므로, 레고 블록(기저) 몇 개만 정해 두고 그것들을 합집합해서 전체 위상을 만든다.
- **Hausdorff($T_2$) 조건:** 위상이 너무 거칠면 수열이 서로 다른 두 점으로 동시에 수렴하는 기괴한 일이 생긴다. "서로 다른 두 점을 겹치지 않는 열린 주머니로 가를 수 있다"는 최소한의 정상성 조건이다.
- **부분·곱·상위상:** 기존 위상공간을 **자르고**(부분공간), **곱하고**(곱공간), **풀로 붙여서**(상공간) 새 공간을 만든다. 정사각형의 마주 보는 변을 붙이면 원환면, 꼬아서 붙이면 뫼비우스 띠가 나온다.`,
    concept: M`
**위상공리.** 집합 $X$의 부분집합족 $\mathcal T\subseteq\mathcal P(X)$가 다음 세 공리를 만족하면 $(X,\mathcal T)$를 **위상공간**, $\mathcal T$의 원소를 **열린집합**이라 한다.
1. $\varnothing\in\mathcal T,\ X\in\mathcal T$.
2. 임의의 족 $\{U_\alpha\}_{\alpha\in I}\subseteq\mathcal T$에 대해 $\bigcup_{\alpha\in I}U_\alpha\in\mathcal T$.
3. 유한 개 $U_1,\dots,U_n\in\mathcal T$에 대해 $\bigcap_{k=1}^n U_k\in\mathcal T$.

같은 집합 $X$ 위의 두 위상에 대해 $\mathcal T_1\subseteq\mathcal T_2$이면 $\mathcal T_2$가 더 **세밀하다(finer)**, $\mathcal T_1$이 더 **거칠다(coarser)**고 한다. 대표 예로 **이산위상** $\mathcal P(X)$ (가장 세밀), **비이산위상** $\{\varnothing,X\}$ (가장 거침), **여유한(cofinite) 위상** $\mathcal T_f=\{U\subseteq X: U=\varnothing\text{ 또는 }X\setminus U\text{가 유한}\}$이 있다.

**기저와 부분기저.** $\mathcal B\subseteq\mathcal P(X)$가 (i) $\bigcup_{B\in\mathcal B}B=X$이고 (ii) 임의의 $B_1,B_2\in\mathcal B$와 $x\in B_1\cap B_2$에 대해 $x\in B_3\subseteq B_1\cap B_2$인 $B_3\in\mathcal B$가 존재하면, $\mathcal B$의 원소들의 임의의 합집합들로 이루어진 모임이 $X$의 위상을 이루며 $\mathcal B$를 **기저(basis)**라 한다. $\bigcup_{S\in\mathcal S}S=X$인 모임 $\mathcal S$의 유한 교집합들로 기저를 만들 때 $\mathcal S$를 **부분기저(subbasis)**라 한다.

**폐포·내부·경계·극한점.** $A\subseteq X$에 대해:
- **내부(interior):** $A^\circ=\operatorname{Int}(A)=\bigcup\{U\in\mathcal T: U\subseteq A\}$ ($A$에 포함된 가장 큰 열린집합).
- **폐포(closure):** $\overline{A}=\operatorname{Cl}(A)=\bigcap\{F\text{ 닫힘}: A\subseteq F\}$ ($A$를 포함하는 가장 작은 닫힌집합). $x\in\overline{A}\iff x$의 모든 열린근방이 $A$와 만난다.
- **경계(boundary):** $\partial A=\overline{A}\cap\overline{X\setminus A}=\overline{A}\setminus A^\circ$.
- **극한점(limit point):** $x$의 모든 열린근방 $U$가 $(U\setminus\{x\})\cap A\ne\varnothing$을 만족할 때 $x\in A'$. 항상 $\overline{A}=A\cup A'$.

**Hausdorff($T_2$) 공간.** 서로 다른 두 점 $x\ne y$에 대해 $x\in U$, $y\in V$, $U\cap V=\varnothing$인 열린집합 $U,V$가 존재한다. Hausdorff 공간에서는 한점집합 $\{x\}$가 닫혀 있고, 수열의 극한이 존재하면 유일하다.

**연속과 위상동형.** $f:X\to Y$가 **연속** $\iff$ 모든 열린집합 $V\subseteq Y$에 대해 $f^{-1}(V)$가 열림 $\iff$ 모든 $A\subseteq X$에 대해 $f(\overline{A})\subseteq\overline{f(A)}$. 전단사 $f$에 대해 $f$와 $f^{-1}$가 모두 연속이면 **위상동형사상(homeomorphism)**이라 하고 $X\cong Y$로 쓴다.

**세 가지 핵심 구성법.**
- **부분공간 위상:** $Y\subseteq X$에 대해 $\mathcal T_Y=\{U\cap Y: U\in\mathcal T_X\}$. 포함사상 $i:Y\hookrightarrow X$를 연속으로 만드는 가장 거친 위상.
- **곱위상(Product topology):** $\prod_{\alpha\in J}X_\alpha$에서 모든 사영 $\pi_\alpha$를 연속으로 만드는 가장 거친 위상. 기저는 $\prod U_\alpha$ 중 **유한 개를 제외한 모든 $\alpha$에서 $U_\alpha=X_\alpha$**인 것들이다(모든 $\alpha$에서 임의의 열린집합을 허용하면 **상자위상(box topology)**).
- **상위상(Quotient topology):** 전사 $q:X\to Y$에 대해 $V\subseteq Y$ 열림 $\iff q^{-1}(V)$ 열림으로 정의($q$를 연속으로 만드는 가장 세밀한 위상). 동치관계 $\sim$에 의한 $X/{\sim}$에 상위상을 주면 정사각형 $[0,1]^2$의 변을 붙여 원환면 $T^2$, 뫼비우스 띠, 클라인 병을, $S^2$의 대척점을 붙여 실사영평면 $\mathbb R P^2$를 얻는다.
`,
    proofs: [
      {
        title: '기저 판정 정리',
        statement: M`집합 $X$의 부분집합족 $\mathcal B$가 (i) $\bigcup_{B\in\mathcal B}B=X$, (ii) $B_1,B_2\in\mathcal B,\ x\in B_1\cap B_2\implies \exists B_3\in\mathcal B$ such that $x\in B_3\subseteq B_1\cap B_2$를 만족하면, $\mathcal T=\{U\subseteq X:\forall x\in U,\ \exists B\in\mathcal B,\ x\in B\subseteq U\}$는 $X$의 위상이다.`,
        proof: M`
1. **$\varnothing, X\in\mathcal T$:** $\varnothing$은 공허하게 참이다. 임의의 $x\in X$에 대해 (i)에 의해 $x\in B\subseteq X$인 $B\in\mathcal B$가 있으므로 $X\in\mathcal T$.
2. **임의의 합집합:** $\{U_\alpha\}\subseteq\mathcal T$이고 $x\in\bigcup_\alpha U_\alpha$이면 어떤 $\alpha$에 대해 $x\in U_\alpha$. 따라서 $x\in B\subseteq U_\alpha\subseteq\bigcup_\alpha U_\alpha$인 $B\in\mathcal B$가 존재하므로 $\bigcup_\alpha U_\alpha\in\mathcal T$.
3. **유한 교집합:** 두 개 $U_1,U_2\in\mathcal T$에 대해 보이면 귀납법으로 충분하다. $x\in U_1\cap U_2$이면 $x\in B_1\subseteq U_1$, $x\in B_2\subseteq U_2$인 $B_1,B_2\in\mathcal B$가 존재한다. $x\in B_1\cap B_2$이므로 조건 (ii)에 의해 $x\in B_3\subseteq B_1\cap B_2\subseteq U_1\cap U_2$인 $B_3\in\mathcal B$가 존재한다. 따라서 $U_1\cap U_2\in\mathcal T$.

또한 $U\in\mathcal T$는 곧 $U=\bigcup\{B\in\mathcal B:B\subseteq U\}$와 동치이므로 $\mathcal T$는 $\mathcal B$ 원소들의 임의의 합집합 전체와 같다.`,
      },
      {
        title: '연속성의 동치 조건',
        statement: M`함수 $f:X\to Y$에 대해 다음 네 조건은 모두 동치다. (1) 모든 열린 $V\subseteq Y$에 대해 $f^{-1}(V)$가 열림, (2) 모든 닫힌 $F\subseteq Y$에 대해 $f^{-1}(F)$가 닫힘, (3) 모든 $A\subseteq X$에 대해 $f(\overline{A})\subseteq\overline{f(A)}$, (4) $Y$의 부분기저 $\mathcal S$의 모든 원소 $S$에 대해 $f^{-1}(S)$가 열림.`,
        proof: M`
**(1)$\implies$(2):** $F$가 닫혀 있으면 $Y\setminus F$가 열려 있고, $f^{-1}(Y\setminus F)=X\setminus f^{-1}(F)$가 열려 있으므로 $f^{-1}(F)$는 닫힌집합이다.

**(2)$\implies$(3):** $\overline{f(A)}$는 $Y$의 닫힌집합이므로 (2)에 의해 $f^{-1}(\overline{f(A)})$는 $X$의 닫힌집합이다. 이 집합은 $A$를 포함하므로 가장 작은 닫힌집합인 $\overline{A}$도 포함해야 한다: $\overline{A}\subseteq f^{-1}(\overline{f(A)})$. 양변에 $f$를 취하면 $f(\overline{A})\subseteq\overline{f(A)}$.

**(3)$\implies$(1):** $V\subseteq Y$가 열려 있으면 $F=Y\setminus V$는 닫혀 있다. $A=f^{-1}(F)$라 두면 $f(\overline{A})\subseteq\overline{f(A)}\subseteq\overline{F}=F$이므로 $\overline{A}\subseteq f^{-1}(F)=A$. 즉 $A$는 닫혀 있고 $f^{-1}(V)=X\setminus A$는 열려 있다.

**(1)$\iff$(4):** (1)$\implies$(4)는 자명하다. 반대로 (4)를 가정하자. 임의의 열린집합 $V\subseteq Y$는 부분기저 원소들의 유한 교집합들의 합집합 $V=\bigcup_\alpha\bigcap_{i=1}^{n_\alpha}S_{\alpha,i}$로 쓸 수 있다. 역상은 합집합과 교집합을 모두 보존하므로
$$f^{-1}(V)=\bigcup_\alpha\bigcap_{i=1}^{n_\alpha}f^{-1}(S_{\alpha,i})$$
이고, 각 $f^{-1}(S_{\alpha,i})$가 열려 있으므로 위상공리에 의해 $f^{-1}(V)$도 열려 있다.`,
      },
      {
        title: 'Hausdorff 공간의 닫힌 대각선 특성화와 극한의 유일성',
        statement: M`위상공간 $X$가 Hausdorff($T_2$)일 필요충분조건은 대각선 $\Delta=\{(x,x):x\in X\}$가 곱공간 $X\times X$에서 닫힌집합인 것이다. 또한 $X$가 Hausdorff이면 수렴하는 수열의 극한은 유일하다.`,
        proof: M`
**($\Rightarrow$):** $(x,y)\notin\Delta$이면 $x\ne y$다. $X$가 Hausdorff이므로 $x\in U$, $y\in V$, $U\cap V=\varnothing$인 열린집합 $U,V$가 존재한다. 그러면 $U\times V$는 $(x,y)$의 열린근방이고, $(z,z)\in U\times V$이면 $z\in U\cap V=\varnothing$으로 모순이므로 $(U\times V)\cap\Delta=\varnothing$이다. 따라서 $(X\times X)\setminus\Delta$는 열려 있고 $\Delta$는 닫혀 있다.

**($\Leftarrow$):** $x\ne y$이면 $(x,y)\notin\Delta$. $(X\times X)\setminus\Delta$가 열려 있으므로 곱위상의 기저 원소 $U\times V$가 존재하여 $(x,y)\in U\times V\subseteq(X\times X)\setminus\Delta$다. 즉 $x\in U$, $y\in V$이고 $U\cap V=\varnothing$이므로 $X$는 Hausdorff다.

**극한의 유일성:** 수열 $(x_n)$이 서로 다른 두 점 $x\ne y$로 동시에 수렴한다고 가정하자. 서로소 열린근방 $U\ni x$, $V\ni y$를 잡으면 $n\ge N_1\implies x_n\in U$, $n\ge N_2\implies x_n\in V$인 $N_1,N_2$가 존재한다. $n=\max(N_1,N_2)$에 대해 $x_n\in U\cap V=\varnothing$으로 모순이다.`,
      },
      {
        title: '상위상의 보편성질 (Universal Property)',
        statement: M`$q:X\to Y$가 상사상(quotient map)일 때, 임의의 위상공간 $Z$에 대해 함수 $g:Y\to Z$가 연속일 필요충분조건은 합성함수 $g\circ q:X\to Z$가 연속인 것이다.`,
        proof: M`
**($\Rightarrow$):** $g$와 $q$가 모두 연속이므로 합성함수 $g\circ q$는 연속이다.

**($\Leftarrow$):** $g\circ q:X\to Z$가 연속이라 가정하자. $Z$의 임의의 열린집합 $W$를 잡으면, $g\circ q$의 연속성에 의해
$$q^{-1}(g^{-1}(W))=(g\circ q)^{-1}(W)$$
는 $X$의 열린집합이다. $q$가 상사상이므로 ($V\subseteq Y$가 열림 $\iff q^{-1}(V)$가 열림) $g^{-1}(W)$는 $Y$의 열린집합이다. 따라서 $g:Y\to Z$는 연속이다.

특히 동치관계 $\sim$에 대해 $f:X\to Z$가 연속이고 $x\sim x'\implies f(x)=f(x')$이면, 잘 정의된 유도사상 $\tilde f:X/{\sim}\to Z$ ($\tilde f([x])=f(x)$)가 유일하게 존재하며 자동으로 연속이다.`,
      },
    ],
    examples: [
      {
        title: M`여유한 위상 $(\mathbb R,\mathcal T_f)$의 병리적 성질`,
        problem: M`실수 집합 $\mathbb R$에 여유한 위상 $\mathcal T_f$를 줄 때, (1) 임의의 무한 부분집합 $A$의 폐포를 구하고, (2) 수열 $x_n=n$의 극한을 모두 구하여라.`,
        solution: M`
(1) $\mathcal T_f$에서 닫힌집합은 $\mathbb R$ 전체와 유한집합들뿐이다. $A$가 무한집합이므로 $A$를 포함하는 유한집합은 존재하지 않는다. 따라서 $A$를 포함하는 유일한 닫힌집합은 $\mathbb R$이고, $\overline{A}=\mathbb R$이다.

(2) 임의의 실수 $c\in\mathbb R$와 $c$를 포함하는 비어있지 않은 열린집합 $U\in\mathcal T_f$를 잡자. $\mathbb R\setminus U$는 유한집합이므로 $M=\max(\{0\}\cup(\mathbb R\setminus U))$를 잡으면 $n>M$인 모든 자연수에 대해 $x_n=n\in U$이다. 따라서 수열 $(n)$은 **모든 실수 $c\in\mathbb R$로 동시에 수렴**한다! 이는 $(\mathbb R,\mathcal T_f)$가 Hausdorff가 아니기 때문이다(공집합이 아닌 두 열린집합의 여집합 합집합은 유한하므로 두 열린집합은 결코 서로소가 될 수 없다).`,
      },
      {
        title: M`Sorgenfrey 직선(하한위상) $\mathbb R_\ell$`,
        problem: M`$\mathcal B=\{[a,b): a<b,\ a,b\in\mathbb R\}$가 $\mathbb R$의 위상의 기저임을 보이고, $\mathbb R_\ell$이 보통위상보다 엄격히 세밀하며 $[a,b)$가 열린집합이자 닫힌집합임을 보여라.`,
        solution: M`
임의의 $x\in\mathbb R$에 대해 $x\in[x,x+1)$이므로 덮개 조건이 성립한다. 두 반열린구간의 교집합 $[a,b)\cap[c,d)$는 비어있거나 $[\max(a,c),\min(b,d))\in\mathcal B$이므로 기저 공리를 만족한다.

보통위상의 열린구간 $(a,b)=\bigcup_{n>[2/(b-a)]}[a+\frac1n,b)$는 $\mathcal B$ 원소들의 합집합이므로 $\mathcal T_{\text{std}}\subseteq\mathcal T_\ell$이다. 반면 $[0,1)\in\mathcal T_\ell\setminus\mathcal T_{\text{std}}$이므로 엄격히 세밀하다.

또한 $\mathbb R\setminus[a,b)=(-\infty,a)\cup[b,\infty)=\bigcup_{n=1}^\infty[a-n,a)\cup\bigcup_{n=1}^\infty[b,b+n)$은 열려 있으므로 $[a,b)$는 닫힌집합이기도 하다(clopen).`,
      },
      {
        title: '정사각형의 변을 붙여 만드는 상공간',
        problem: M`$I=[0,1]$에 대해 $I\times I$의 경계 변을 동일시하여 (1) 원환면 $T^2$, (2) 뫼비우스 띠 $M$, (3) 실사영평면 $\mathbb R P^2$를 상공간으로 표현하고, $T^2\cong S^1\times S^1$을 확인하여라.`,
        solution: M`
(1) **원환면:** $(0,y)\sim(1,y)$와 $(x,0)\sim(x,1)$로 동일시한다. 사상 $f:I\times I\to S^1\times S^1$, $f(x,y)=(e^{2\pi ix},e^{2\pi iy})$는 연속 전사이고, $f(x,y)=f(x',y')\iff (x,y)\sim(x',y')$다. 상위상의 보편성질로 연속 전단사 $\tilde f:(I\times I)/{\sim}\to S^1\times S^1$을 얻는다. $(I\times I)/{\sim}$은 콤팩트이고 $S^1\times S^1$은 Hausdorff이므로 $\tilde f$는 위상동형이다.

(2) **뫼비우스 띠:** 좌우 변만 방향을 반대로 붙여 $(0,y)\sim(1,1-y)$로 정의한다. 상하 변은 붙이지 않아 경계가 하나의 원($S^1$)이 된다.

(3) **실사영평면 $\mathbb R P^2$:** $(0,y)\sim(1,1-y)$와 $(x,0)\sim(1-x,1)$을 동시에 적용한다. 이는 닫힌 원판 $D^2$의 경계 $\partial D^2=S^1$에서 대척점 $z\sim -z$를 붙인 것($D^2/{\sim}$)과 동형이며, $S^2$ 전체에서 $p\sim -p$를 붙인 $S^2/{\sim}$과도 위상동형이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`유한집합 위 위상 판정과 폐포·내부·경계`,
        problem: M`$X=\{a,b,c\}$ 위의 모임 $\mathcal T=\{\varnothing,\{a\},\{a,b\},\{a,c\},X\}$가 위상인지 확인하고, $A=\{b\}$와 $B=\{a,b\}$의 내부, 폐포, 경계, 극한점 집합을 모두 구하여라.`,
        answer: M`위상이다. $A^\circ=\varnothing,\ \overline{A}=\{b\},\ \partial A=\{b\},\ A'=\varnothing$; $B^\circ=\{a,b\},\ \overline{B}=X,\ \partial B=\{c\},\ B'=\{b,c\}$`,
        solution: M`
$\varnothing,X\in\mathcal T$이고, $\{a,b\}\cap\{a,c\}=\{a\}\in\mathcal T$, $\{a,b\}\cup\{a,c\}=X\in\mathcal T$ 등 합집합·교집합에 닫혀 있으므로 위상이다.
닫힌집합족(여집합들)은 $\{\varnothing,\{c\},\{b\},\{b,c\},X\}$다.
- $A=\{b\}$: 내부 $A^\circ=\varnothing$, 폐포 $\overline{A}=\{b\}$, 경계 $\partial A=\{b\}\setminus\varnothing=\{b\}$. $a$의 열린근방 $\{a\}$, $b$의 열린근방 $\{a,b\}$, $c$의 열린근방 $\{a,c\}$가 모두 $(U\setminus\{x\})\cap\{b\}=\varnothing$이므로 $A'=\varnothing$.
- $B=\{a,b\}$: 열려 있으므로 $B^\circ=\{a,b\}$. $B$를 포함하는 닫힌집합은 $X$뿐이므로 $\overline{B}=X$, $\partial B=\{c\}$. $a$의 근방 $\{a\}$는 $B\setminus\{a\}=\{b\}$와 만나지 않아 $a\notin B'$; $b$의 최소 열린근방 $\{a,b\}$는 $a\in B\setminus\{b\}$를 포함하고 $c$의 최소 열린근방 $\{a,c\}$는 $a\in B\setminus\{c\}$를 포함하므로 $B'=\{b,c\}$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`폐포와 극한점의 관계 $\overline{A}=A\cup A'$`,
        problem: M`임의의 위상공간 $X$와 부분집합 $A\subseteq X$에 대해 $\overline{A}=A\cup A'$임을 증명하여라.`,
        solution: M`
($\supseteq$) $A\subseteq\overline{A}$는 자명하다. $x\in A'$이면 $x$의 모든 열린근방 $U$가 $(U\setminus\{x\})\cap A\ne\varnothing$, 따라서 $U\cap A\ne\varnothing$을 만족하므로 $x\in\overline{A}$. 즉 $A\cup A'\subseteq\overline{A}$.

($\subseteq$) $x\in\overline{A}$라 하자. $x\in A$이면 $x\in A\cup A'$이다. 만약 $x\notin A$이면, $x$의 임의의 열린근방 $U$에 대해 $U\cap A\ne\varnothing$이고 $x\notin A$이므로 $(U\setminus\{x\})\cap A=U\cap A\ne\varnothing$이다. 따라서 $x\in A'\subseteq A\cup A'$.`,
      },
      {
        difficulty: 1,
        title: M`여유한 위상에서의 연속함수 판정`,
        problem: M`$X=(\mathbb R,\mathcal T_f)$ (여유한 위상)에서 $X$로의 함수 $f(x)=x^2$과 $g(x)=\sin x$가 연속인지 각각 판정하여라.`,
        answer: M`$f(x)=x^2$은 연속, $g(x)=\sin x$는 불연속`,
        solution: M`
여유한 위상에서 $h:X\to X$가 연속일 필요충분조건은 모든 유한집합(닫힌집합)의 역상이 유한하거나 $\mathbb R$ 전체인 것이다.
- $f(x)=x^2$: 임의의 $y\in\mathbb R$에 대해 $f^{-1}(\{y\})$는 많아야 $2$개의 점을 가지므로 유한집합의 역상은 항상 유한하다. 따라서 $f$는 연속이다.
- $g(x)=\sin x$: $\{0\}$은 닫힌집합이지만 $g^{-1}(\{0\})=\{n\pi:n\in\mathbb Z\}$는 $\mathbb R$ 전체도 아니고 유한집합도 아닌 무한집합이므로 닫혀 있지 않다. 따라서 $g$는 불연속이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`붙이기 보조정리 (Pasting Lemma)`,
        problem: M`위상공간 $X=A\cup B$에서 $A,B$가 모두 닫힌집합이고, $f:A\to Y$, $g:B\to Y$가 연속이며 $A\cap B$ 위에서 $f(x)=g(x)$이면, $h(x)=f(x)\ (x\in A),\ g(x)\ (x\in B)$로 정의된 $h:X\to Y$가 연속임을 증명하여라.`,
        hint: M`닫힌집합 $F\subseteq Y$의 역상 $h^{-1}(F)$를 $f^{-1}(F)$와 $g^{-1}(F)$의 합집합으로 쓰자.`,
        solution: M`
$Y$의 임의의 닫힌집합 $F$를 잡자. 정의에 의해
$$h^{-1}(F)=f^{-1}(F)\cup g^{-1}(F).$$
$f:A\to Y$가 연속이므로 $f^{-1}(F)$는 부분공간 $A$에서 닫힌집합이다. $A$ 자체가 $X$에서 닫혀 있으므로 $f^{-1}(F)$는 $X$에서도 닫힌집합이다. 마찬가지로 $g^{-1}(F)$도 $X$에서 닫힌집합이다.
두 닫힌집합의 합집합 $h^{-1}(F)$는 $X$에서 닫혀 있으므로 $h$는 연속이다. (참고: $A,B$가 모두 열린집합이어도 같은 논리로 성립한다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`곱위상의 보편성질`,
        problem: M`임의의 위상공간족 $\{X_\alpha\}_{\alpha\in J}$의 곱공간 $P=\prod_{\alpha\in J}X_\alpha$에 곱위상을 줄 때, $f:Z\to P$가 연속일 필요충분조건은 모든 $\alpha\in J$에 대해 성분함수 $f_\alpha=\pi_\alpha\circ f:Z\to X_\alpha$가 연속인 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) 각 사영 $\pi_\alpha:P\to X_\alpha$는 곱위상의 정의상 연속이므로, $f$가 연속이면 합성 $f_\alpha=\pi_\alpha\circ f$도 연속이다.

($\Leftarrow$) 곱위상의 부분기저는 $\mathcal S=\{\pi_\alpha^{-1}(U_\alpha):\alpha\in J,\ U_\alpha\subseteq X_\alpha\text{ 열림}\}$이다. 연속성의 부분기저 판정법에 의해 각 부분기저 원소의 역상이 열려 있음을 보이면 된다. 임의의 $\pi_\alpha^{-1}(U_\alpha)\in\mathcal S$에 대해
$$f^{-1}(\pi_\alpha^{-1}(U_\alpha))=(\pi_\alpha\circ f)^{-1}(U_\alpha)=f_\alpha^{-1}(U_\alpha)$$
이고, $f_\alpha$가 연속이므로 이는 $Z$에서 열린집합이다. 따라서 $f$는 연속이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`부분공간에서의 폐포 공식`,
        problem: M`위상공간 $X$의 부분공간 $Y$와 $A\subseteq Y$에 대해, $Y$에서의 폐포가 $\operatorname{Cl}_Y(A)=\overline{A}\cap Y$임을 증명하여라.`,
        solution: M`
($\subseteq$) $\overline{A}$는 $X$의 닫힌집합이므로 $\overline{A}\cap Y$는 $Y$의 닫힌집합이고 $A\subseteq\overline{A}\cap Y$다. $\operatorname{Cl}_Y(A)$는 $A$를 포함하는 $Y$의 가장 작은 닫힌집합이므로 $\operatorname{Cl}_Y(A)\subseteq\overline{A}\cap Y$.

($\supseteq$) $\operatorname{Cl}_Y(A)$는 $Y$의 닫힌집합이므로 $X$의 닫힌집합 $F$가 존재하여 $\operatorname{Cl}_Y(A)=F\cap Y$다. $A\subseteq\operatorname{Cl}_Y(A)\subseteq F$이고 $F$가 $X$에서 닫혀 있으므로 $\overline{A}\subseteq F$. 양변에 $Y$를 교집합하면 $\overline{A}\cap Y\subseteq F\cap Y=\operatorname{Cl}_Y(A)$.`,
      },
      {
        difficulty: 2,
        title: M`구면사영과 위상동형 구성`,
        problem: M`(1) $(0,1)\cong\mathbb R$인 명시적 위상동형사상을 구하고, (2) 북극 $N=(0,1)\in S^1$을 뺀 $S^1\setminus\{N\}$과 $\mathbb R$ 사이의 구면사영(stereographic projection) 위상동형사상 및 역함수를 구하여라.`,
        answer: M`(1) $f(x)=\tan\left(\pi\left(x-\frac12\right)\right)$, (2) $\varphi(x,y)=\dfrac{x}{1-y}$, $\varphi^{-1}(t)=\left(\dfrac{2t}{t^2+1},\dfrac{t^2-1}{t^2+1}\right)$`,
        solution: M`
(1) $f(x)=\tan\left(\pi\left(x-\frac12\right)\right)$는 $(0,1)\to\mathbb R$의 연속 전단사이고 역함수 $f^{-1}(y)=\frac12+\frac1\pi\arctan y$도 연속이므로 위상동형이다.

(2) $N=(0,1)$과 $(x,y)\in S^1\setminus\{N\}$을 지나는 직선이 $x$축($y=0$)과 만나는 점 $(t,0)$을 구하면 닮음비로 $\frac{t}{1}=\frac{x}{1-y}$, 즉 $\varphi(x,y)=\frac{x}{1-y}$.
역으로 $x=t(1-y)$를 $x^2+y^2=1$에 대입하면 $t^2(1-y)^2+(y-1)(y+1)=0$. $y\ne 1$이므로 $1-y$로 나누면 $t^2(1-y)=1+y\implies y=\frac{t^2-1}{t^2+1}$, $x=t(1-y)=\frac{2t}{t^2+1}$. $\varphi$와 $\varphi^{-1}$ 모두 분모가 $0$이 되지 않는 유리함수이므로 연속이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$\mathbb R^\omega$에서 곱위상 vs 상자위상`,
        problem: M`대각사상 $f:\mathbb R\to\mathbb R^\omega$, $f(t)=(t,t,t,\dots)$가 $\mathbb R^\omega$에 (1) 곱위상을 주었을 때는 연속이지만, (2) 상자위상을 주었을 때는 $t=0$에서 불연속임을 증명하여라.`,
        hint: M`상자위상에서 열린집합 $B=\prod_{n=1}^\infty\left(-\frac1n,\frac1n\right)$의 역상을 구하자.`,
        solution: M`
(1) 곱위상에서는 보편성질에 의해 각 성분함수 $\pi_n\circ f(t)=t$가 연속이면 $f$가 연속이다. 항등함수 $\mathrm{id}_{\mathbb R}$은 연속이므로 $f$는 연속이다.

(2) 상자위상에서 $B=\prod_{n=1}^\infty\left(-\frac1n,\frac1n\right)$은 $f(0)=(0,0,\dots)$을 포함하는 열린집합이다. 그러나
$$f^{-1}(B)=\left\{t\in\mathbb R:\forall n\ge 1,\ |t|<\frac1n\right\}=\{0\}$$
은 $\mathbb R$의 보통위상에서 열린집합이 아니다. 따라서 $f$는 상자위상에서 불연속이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Hausdorff 공간으로 가는 연속함수의 일치집합과 확장 유일성`,
        problem: M`$f,g:X\to Y$가 연속이고 $Y$가 Hausdorff 공간이면, 일치집합 $E=\{x\in X: f(x)=g(x)\}$는 $X$의 닫힌집합임을 증명하여라. 이를 이용해 조밀부분집합 $D\subseteq X$에서 $f|_D=g|_D$이면 $X$ 전체에서 $f=g$임을 보여라.`,
        solution: M`
사상 $h:X\to Y\times Y$를 $h(x)=(f(x),g(x))$로 정의하면 곱위상의 보편성질에 의해 $h$는 연속이다. $Y$가 Hausdorff이므로 대각선 $\Delta_Y=\{(y,y):y\in Y\}$는 $Y\times Y$의 닫힌집합이다. 따라서 $E=h^{-1}(\Delta_Y)$는 $X$의 닫힌집합이다.

(직접 증명도 가능하다: $x\notin E$이면 $f(x)\ne g(x)$이므로 서로소 열린근방 $U\ni f(x)$, $V\ni g(x)$를 잡으면 $W=f^{-1}(U)\cap g^{-1}(V)$는 $x$의 열린근방이고 $W\cap E=\varnothing$이다.)

이제 $D$가 $X$에서 조밀하고 $D\subseteq E$라 하자. $E$가 닫혀 있으므로 $X=\overline{D}\subseteq\overline{E}=E$, 즉 $E=X$이므로 모든 $x\in X$에서 $f(x)=g(x)$다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`열린·닫힌 전사 연속사상은 상사상`,
        problem: M`연속 전사사상 $q:X\to Y$가 열린사상(또는 닫힌사상)이면 상사상임을 증명하고, 역으로 상사상이지만 열린사상도 닫힌사상도 아닌 반례를 들어라.`,
        hint: M`$q$가 전사이므로 $q(q^{-1}(V))=V$가 성립한다.`,
        solution: M`
$q$가 열린 연속 전사사상이라 하자. $V\subseteq Y$에 대해 $q^{-1}(V)$가 $X$에서 열려 있으면, $q$가 열린사상이고 전사이므로 $V=q(q^{-1}(V))$는 $Y$에서 열린집합이다. 반대로 $V$가 열려 있으면 $q$가 연속이므로 $q^{-1}(V)$가 열려 있다. 따라서 $q$는 상사상이다. (닫힌사상인 경우도 닫힌집합의 여집합을 취하면 동일하게 $F=q(q^{-1}(F))$로 성립한다.)

**반례:** $X=[0,1]\cup[2,3]\subseteq\mathbb R$, $Y=[0,2]$에 대해 $q(x)=x$ ($x\in[0,1]$), $q(x)=x-1$ ($x\in[2,3]$)이라 두자. $q$는 콤팩트에서 Hausdorff로의 연속 전사이므로 닫힌사상(따라서 상사상)이지만 열린사상은 아니다($[0,1]$은 $X$에서 열려 있으나 상 $[0,1]$은 $Y$에서 열려 있지 않음).
열린사상도 닫힌사상도 아닌 상사상을 만들려면 $X=([0,1]\times\{0\})\cup([1,2]\times\{1\})$ 대신, $X=\mathbb R$에서 $[0,\infty)$를 한 점으로, $(-\infty,-1)$을 그대로 두되, 더 간단히 $\pi_1:\mathbb R^2\to\mathbb R$의 부분공간 $A=\{(x,y):x\ge 0\text{ 또는 }y=0\}$으로의 제한을 보자:
- $A$에서 $q(x,y)=x$는 연속 전사이고, $q^{-1}(V)$ 열림 $\implies V=q(q^{-1}(V)\cap(\mathbb R\times\{0\}))$가 열림이므로 상사상이다.
- $U=A\cap\{(x,y):y>0\}$는 $A$에서 열려 있으나 $q(U)=[0,\infty)$는 열려 있지 않다(열린사상 아님).
- $F=\{(x,1/x):x>0\}$는 $A$에서 닫혀 있으나 $q(F)=(0,\infty)$는 닫혀 있지 않다(닫힌사상 아님).`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`상공간 동형 판정: $[0,1]/\{0,1\}\cong S^1$과 $D^2/\partial D^2\cong S^2$`,
        problem: M`콤팩트 공간에서 Hausdorff 공간으로의 연속 전단사는 위상동형임을 이용해 (1) $[0,1]/\{0,1\}\cong S^1$, (2) $D^2/\partial D^2\cong S^2$를 증명하여라.`,
        solution: M`
(1) $f:[0,1]\to S^1$, $f(t)=e^{2\pi it}$는 연속 전사이고 $f(t)=f(s)\iff t=s$ 또는 $\{t,s\}=\{0,1\}$이다. 상위상의 보편성질에 의해 연속 전단사 $\tilde f:[0,1]/\{0,1\}\to S^1$이 유도된다. $[0,1]$이 콤팩트이므로 연속상 $[0,1]/\{0,1\}$도 콤팩트이고, $S^1\subseteq\mathbb R^2$는 Hausdorff이므로 $\tilde f$는 위상동형이다.

(2) $D^2=\{(x,y):x^2+y^2\le 1\}$에서 $S^2=\{(u,v,w):u^2+v^2+w^2=1\}$로의 사상을 극좌표 $(r,\theta)$ ($0\le r\le 1$)로
$$g(r\cos\theta,r\sin\theta)=(\sin(\pi r)\cos\theta,\ \sin(\pi r)\sin\theta,\ -\cos(\pi r))$$
로 정의하자. $r=0$이면 $(0,0,-1)$ (남극), $r=1$ ($\partial D^2$ 전체)이면 $(0,0,1)$ (북극)으로 가고, $0<r<1$에서는 위도·경도 대응으로 일대일 전사다. $g$는 연속 전사이고 정확히 $\partial D^2$만 한 점으로 묶으므로 유도사상 $\tilde g:D^2/\partial D^2\to S^2$는 콤팩트에서 Hausdorff로의 연속 전단사, 즉 위상동형이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Hausdorff 성질의 유전성과 곱 보존성`,
        problem: M`Hausdorff 공간의 임의의 부분공간은 Hausdorff이며, Hausdorff 공간들의 임의의 곱공간 $\prod_{\alpha\in J}X_\alpha$ (곱위상)도 Hausdorff임을 증명하여라.`,
        solution: M`
**부분공간:** $Y\subseteq X$이고 $x,y\in Y$ ($x\ne y$)라 하자. $X$가 Hausdorff이므로 서로소 열린집합 $U\ni x$, $V\ni y$가 존재한다. 그러면 $U\cap Y$, $V\cap Y$는 $Y$에서 서로소인 열린집합이고 각각 $x,y$를 포함한다.

**임의의 곱공간:** $\mathbf x=(x_\alpha)$, $\mathbf y=(y_\alpha)\in\prod_{\alpha\in J}X_\alpha$가 $\mathbf x\ne\mathbf y$이면, 어떤 지표 $\beta\in J$에 대해 $x_\beta\ne y_\beta$다. $X_\beta$가 Hausdorff이므로 $X_\beta$에 서로소인 열린집합 $U_\beta\ni x_\beta$, $V_\beta\ni y_\beta$가 존재한다. 사영 $\pi_\beta$는 연속이므로 $\pi_\beta^{-1}(U_\beta)$와 $\pi_\beta^{-1}(V_\beta)$는 곱공간의 서로소인 열린집합이며 각각 $\mathbf x,\mathbf y$를 포함한다. 따라서 곱공간은 Hausdorff다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 연결성과 경로연결성
  // ==================================================================
  {
    id: 'u-connected',
    title: '연결성과 경로연결성',
    summary: '연결공간과 분리, 연속상의 연결성 보존과 일반화된 중간값 정리, 실수선의 연결부분집합=구간, 연결성분, 경로연결성, 국소연결성, 위상수학자의 사인곡선.',
    easy: M`"공간이 한 덩어리로 붙어 있다"를 위상적으로 어떻게 말할까? **서로소이고 비어있지 않은 두 열린집합으로 쪼갤 수 없으면 연결공간**이다.

- **중간값 정리의 본질:** 고교 미적분에서 배운 중간값 정리는 실수의 특수한 기적이 아니라, **"연결집합의 연속상은 연결이고, $\mathbb R$의 연결집합은 구간뿐"**이라는 두 줄짜리 위상 정리의 따름정리다.
- **연결 vs 경로연결:** 두 점을 연속인 길(경로)로 이을 수 있으면 경로연결이다. 경로연결이면 당연히 한 덩어리(연결)지만, 역은 거짓이다! **위상수학자의 사인곡선**은 $x\to 0$에서 무한히 빠르게 진동해서 한 덩어리로 붙어 있긴 하지만, 유한한 시간 안에 곡선을 타고 $y$축으로 넘어올 수 없다.
- **국소연결성:** 아무리 가까이 확대해도 작은 연결 근방이 잡히면 국소연결이다. 유클리드 공간의 열린집합은 국소경로연결이어서 "연결 $\iff$ 경로연결"이 성립한다.`,
    concept: M`
**분리와 연결공간.** 위상공간 $X$의 **분리(separation)**는 $X=U\cup V$, $U\cap V=\varnothing$을 만족하는 비어있지 않은 열린집합 쌍 $(U,V)$다. 분리가 존재하지 않으면 $X$를 **연결(connected)**이라 한다. 다음은 모두 동치다:
1. $X$는 연결공간이다.
2. $X$에서 열린집합이자 닫힌집합(clopen)은 $\varnothing$과 $X$뿐이다.
3. 모든 연속함수 $f:X\to\{0,1\}$ (이산위상)은 상수함수다.

**연결성의 보존과 구성.**
- **연속상:** $f:X\to Y$가 연속이고 $X$가 연결이면 $f(X)$도 연결이다.
- **일반화된 중간값 정리:** $X$가 연결이고 $f:X\to\mathbb R$이 연속이면 $f(a)<r<f(b)$인 모든 $r$에 대해 $f(c)=r$인 $c\in X$가 존재한다.
- **합집합:** 공통점을 갖는 연결부분집합족 $\{A_\alpha\}$ ($\bigcap A_\alpha\ne\varnothing$)의 합집합 $\bigcup A_\alpha$는 연결이다.
- **폐포:** $A$가 연결이고 $A\subseteq B\subseteq\overline{A}$이면 $B$도 연결이다.
- **곱:** 연결공간들의 유한곱 및 임의곱 $\prod_{\alpha\in J}X_\alpha$ (곱위상)는 연결이다.

**$\mathbb R$의 연결부분집합.** $A\subseteq\mathbb R$가 연결일 필요충분조건은 $A$가 **구간(볼록집합)**인 것이다: $a,b\in A,\ a<c<b\implies c\in A$. (실수의 완비성 공리가 핵심이다.)

**연결성분(Connected Components).** $x\sim y\iff x,y$를 모두 포함하는 연결부분집합이 존재한다로 정의한 동치류를 **연결성분**이라 한다. 각 연결성분은 극대 연결부분집합이며 **항상 닫힌집합**이지만, 열려 있을 필요는 없다(예: $\mathbb Q$의 연결성분은 한점집합 $\{q\}$들이며 열려 있지 않다).

**경로연결성과 경로성분.** $x,y\in X$에 대해 연속함수 $\gamma:[0,1]\to X$가 $\gamma(0)=x,\ \gamma(1)=y$를 만족하면 $\gamma$를 $x$에서 $y$로의 **경로(path)**라 한다. 모든 두 점을 경로로 이을 수 있으면 **경로연결(path-connected)**.
- 경로연결 $\implies$ 연결. 역은 거짓: **위상수학자의 사인곡선** $\overline{S}=\{(x,\sin(1/x)):0<x\le 1\}\cup(\{0\}\times[-1,1])$은 연결이지만 경로연결이 아니다.
- 경로성분은 경로연결인 극대 부분집합이며, 닫혀 있을 필요도 없다($\overline{S}$의 경로성분 $S$는 닫혀 있지 않음).

**국소연결성과 국소경로연결성.** $X$가 $x$에서 **국소연결(locally connected)**이라는 것은 $x$의 모든 열린근방 $U$에 대해 $x\in V\subseteq U$인 **연결 열린근방** $V$가 존재하는 것이다(국소경로연결도 동일하게 정의).
- $X$가 국소연결 $\iff$ 모든 열린집합 $U\subseteq X$의 연결성분이 $X$에서 열려 있다.
- 국소경로연결 공간에서는 연결성분과 경로성분이 일치한다. 특히 $\mathbb R^n$의 열린 부분집합에서는 **연결 $\iff$ 경로연결**.
`,
    proofs: [
      {
        title: '연속상의 연결성 보존과 일반화된 중간값 정리',
        statement: M`$f:X\to Y$가 연속이고 $X$가 연결이면 $f(X)$도 연결이다. 특히 $Y=\mathbb R$일 때 $f(a)<r<f(b)$이면 $f(c)=r$인 $c\in X$가 존재한다.`,
        proof: M`
공역을 $f(X)$로 축소한 $g:X\to f(X)$도 연속 전사다. 만약 $f(X)=U\cup V$가 $f(X)$의 분리라면, $U,V$는 $f(X)$에서 비어있지 않은 서로소 열린집합이다.
$g$가 연속이고 전사이므로 $g^{-1}(U)$와 $g^{-1}(V)$는 $X$에서 비어있지 않은 서로소 열린집합이며, $g^{-1}(U)\cup g^{-1}(V)=g^{-1}(f(X))=X$다. 이는 $X$가 연결이라는 가정에 모순이므로 $f(X)$는 연결이다.

**일반화된 중간값 정리:** 만약 $f(c)=r$인 $c\in X$가 없다면 $U=f(X)\cap(-\infty,r)$과 $V=f(X)\cap(r,\infty)$는 $f(a)\in U$, $f(b)\in V$이므로 비어있지 않고, 서로소이며 합집합이 $f(X)$인 열린집합들이 되어 $f(X)$의 분리가 된다 — 모순. 따라서 $f(c)=r$인 $c\in X$가 존재한다.`,
      },
      {
        title: M`$\mathbb R$의 연결부분집합은 구간뿐이다`,
        statement: M`$A\subseteq\mathbb R$가 연결일 필요충분조건은 $A$가 구간(즉 $a,b\in A,\ a<c<b\implies c\in A$)인 것이다.`,
        proof: M`
**($\Rightarrow$):** $A$가 구간이 아니라면 $a,b\in A$와 $a<c<b$가 존재하여 $c\notin A$다. 그러면 $U=A\cap(-\infty,c)$와 $V=A\cap(c,\infty)$는 $a\in U$, $b\in V$이므로 비어있지 않고 서로소인 $A$의 열린집합들이며 $A=U\cup V$이므로 $A$는 비연결이다.

**($\Leftarrow$):** $A$가 구간인데 분리 $A=U\cup V$를 가진다고 가정하자. $a\in U$, $b\in V$를 잡자(일반성을 잃지 않고 $a<b$). $A$가 구간이므로 $[a,b]\subseteq A$.
집합 $S=U\cap[a,b]$는 $a\in S$이므로 비어있지 않고 $b$로 위로 유계이므로 완비성 공리에 의해 상한 $c=\sup S\in[a,b]\subseteq A$가 존재한다.
- 만약 $c\in U$이면 $U$가 $A$에서 열려 있으므로 $c<b$이고 $(c-\varepsilon,c+\varepsilon)\cap[a,b]\subseteq U$인 $\varepsilon>0$이 존재한다. 그러면 $c+\frac\varepsilon2\in S$가 되어 $c=\sup S$에 모순이다($c=b$는 $b\in V$이므로 불가).
- 만약 $c\in V$이면 $V$가 $A$에서 열려 있으므로 $a<c$이고 $(c-\varepsilon,c+\varepsilon)\cap[a,b]\subseteq V$인 $\varepsilon>0$이 존재한다. 그러면 $S\subseteq[a,c-\varepsilon]$가 되어 상한 $c$보다 작은 상계 $c-\varepsilon$이 생겨 모순이다.

어느 경우도 모순이므로 $A$는 연결이다.`,
      },
      {
        title: '연결집합의 폐포와 공통점 합집합',
        statement: M`(1) $A$가 연결이고 $A\subseteq B\subseteq\overline{A}$이면 $B$도 연결이다. (2) $\{A_\alpha\}$가 연결부분집합족이고 $\bigcap_\alpha A_\alpha\ne\varnothing$이면 $\bigcup_\alpha A_\alpha$도 연결이다.`,
        proof: M`
**(1)** $B=U\cup V$가 $B$의 분리라 하자. $A\subseteq B$는 연결이고 $A=(A\cap U)\cup(A\cap V)$이므로 $A$는 한쪽에 완전히 포함되어야 한다. 일반성을 잃지 않고 $A\subseteq U$라 하자.
$V$는 $B$에서 비어있지 않으므로 $x\in V$를 잡자. $V$는 $B$에서 열려 있으므로 $X$의 열린집합 $W$가 있어 $V=W\cap B$다. 그러면 $x\in W$이고 $W\cap A\subseteq V\cap U=\varnothing$이므로 $x\notin\overline{A}$다. 이는 $x\in B\subseteq\overline{A}$에 모순이다. 따라서 $B$는 연결이다.

**(2)** $p\in\bigcap_\alpha A_\alpha$를 하나 고정하고 $Y=\bigcup_\alpha A_\alpha$라 하자. $Y=U\cup V$가 분리라면 $p$는 $U$ 또는 $V$ 중 하나에 속한다(예: $p\in U$). 각 $A_\alpha$는 연결이므로 $A_\alpha\subseteq U$ 또는 $A_\alpha\subseteq V$인데, $p\in A_\alpha\cap U$이므로 모든 $\alpha$에 대해 $A_\alpha\subseteq U$다. 따라서 $Y=\bigcup_\alpha A_\alpha\subseteq U$가 되어 $V=\varnothing$으로 모순이다.`,
      },
      {
        title: '국소연결 공간의 특성화와 국소경로연결 연결공간',
        statement: M`(1) $X$가 국소연결일 필요충분조건은 모든 열린집합 $U\subseteq X$의 각 연결성분이 $X$에서 열린집합인 것이다. (2) 국소경로연결 공간이 연결이면 경로연결이다.`,
        proof: M`
**(1) ($\Rightarrow$):** $U\subseteq X$가 열려 있고 $C$가 $U$의 한 연결성분이라 하자. 임의의 $x\in C$에 대해 $U$는 $x$의 열린근방이므로, 국소연결성에 의해 $x\in V\subseteq U$인 연결 열린집합 $V$가 존재한다. $C$는 $x$를 포함하는 $U$의 극대 연결집합이므로 $V\subseteq C$. 따라서 $C$는 $X$에서 열린집합이다.

**(1) ($\Leftarrow$):** 임의의 $x\in X$와 열린근방 $U\ni x$를 잡자. $x$를 포함하는 $U$의 연결성분 $C$는 가정에 의해 $X$에서 열린집합이며 $x\in C\subseteq U$인 연결 열린근방이다. 따라서 $X$는 국소연결이다.

**(2):** 국소경로연결 공간 $X$에서도 같은 논리로 모든 경로성분은 열린집합이다. 임의의 경로성분 $P$에 대해 $X\setminus P$는 나머지 경로성분들의 합집합이므로 역시 열린집합이다. 즉 $P$는 비어있지 않은 열린-닫힌(clopen) 집합이다. $X$가 연결이므로 $P=X$, 즉 $X$는 경로연결이다.`,
      },
    ],
    examples: [
      {
        title: M`위상수학자의 사인곡선 $\overline{S}$`,
        problem: M`$S=\{(x,\sin(1/x)):0<x\le 1\}$에 대해 $\overline{S}=S\cup(\{0\}\times[-1,1])$이 연결이지만 경로연결이 아님을 증명하여라.`,
        solution: M`
**연결성:** $S$는 연결구간 $(0,1]$의 연속상($x\mapsto(x,\sin(1/x))$)이므로 연결이다. 따라서 폐포 $\overline{S}$도 연결이다.

**경로연결 아님:** $(0,0)\in\overline{S}$과 $(1,\sin 1)\in S$를 잇는 연속경로 $f(t)=(x(t),y(t))$ ($t\in[0,1]$)가 존재한다고 가정하자. $A=\{t\in[0,1]:x(t)=0\}=x^{-1}(\{0\})$는 $[0,1]$의 닫힌집합이고 $0\in A$, $1\notin A$이므로 $b=\sup A\in A$이고 $0\le b<1$이다.
$f$가 $t=b$에서 연속이므로 $\delta>0$이 존재하여 $b\le t<b+\delta\implies |y(t)-y(b)|<\frac12$이다.
한편 $t_0\in(b,b+\delta)$를 잡으면 $x(t_0)>0$이고 $x(b)=0$이므로 중간값 정리에 의해 $x([b,t_0])\supseteq[0,x(t_0)]$이다. 충분히 큰 자연수 $n$을 잡으면 $u_n=\frac{1}{2n\pi+\pi/2}$와 $v_n=\frac{1}{2n\pi-\pi/2}$가 모두 $(0,x(t_0))$ 안에 들어, $x(t_1)=u_n,\ x(t_2)=v_n$인 $t_1,t_2\in(b,t_0)$가 존재한다.
그러면 $y(t_1)=\sin(1/u_n)=1$, $y(t_2)=\sin(1/v_n)=-1$이므로 $|y(t_1)-y(t_2)|=2$인데, 삼각부등식으로 $|y(t_1)-y(t_2)|\le|y(t_1)-y(b)|+|y(b)-y(t_2)|<1$이 되어 모순이다.`,
      },
      {
        title: '절단점을 이용한 비위상동형 판정',
        problem: M`$[0,1]$, $(0,1)$, $S^1$ 중 어느 두 개도 서로 위상동형이 아님을 연결성을 이용해 증명하여라.`,
        solution: M`
위상동형 $h:X\to Y$가 있으면 임의의 $p\in X$에 대해 $X\setminus\{p\}\cong Y\setminus\{h(p)\}$이므로, 한 점을 제거했을 때 연결이 유지되는 점(비절단점)의 개수는 위상적 불변량이다.
- $S^1$: 어느 한 점을 제거해도 $(0,1)$과 동형이므로 **모든 점**에서 제거 후 연결이다.
- $(0,1)$: 어느 한 점 $p$를 제거해도 $(0,p)\cup(p,1)$로 **항상 비연결**이 된다(비절단점 $0$개).
- $[0,1]$: 양 끝점 $0,1$을 제거하면 연결이고, 내부 점을 제거하면 비연결이다(비절단점 정확히 $2$개).

비절단점의 개수가 각각 무한($S^1$), $0$개($(0,1)$), $2$개($[0,1]$)로 모두 다르므로 어느 둘도 위상동형이 아니다.`,
      },
      {
        title: '빗 공간(Comb Space): 경로연결이나 국소연결이 아닌 공간',
        problem: M`$K=\left(\{0\}\times[0,1]\right)\cup\left([0,1]\times\{0\}\right)\cup\bigcup_{n=1}^\infty\left(\left\{\frac1n\right\}\times[0,1]\right)\subseteq\mathbb R^2$가 경로연결이지만 $(0,1)$에서 국소연결이 아님을 보여라.`,
        solution: M`
**경로연결성:** $K$의 임의의 점은 수직 선분을 따라 바닥 $[0,1]\times\{0\}$로 내려온 뒤 바닥을 따라 $(0,0)$으로 이동할 수 있으므로 모든 점이 $(0,0)$과 경로로 이어진다. 따라서 $K$는 경로연결이다.

**국소연결 아님:** $p=(0,1)$의 열린근방 $U=K\cap B(p,\frac12)$를 잡자. 만약 $p\in V\subseteq U$인 연결 열린근방 $V$가 있다면, 충분히 큰 $n$에 대해 $(\frac1n,1)\in V$이다. 그러나 $U$는 바닥 $y=0$과 만나지 않으므로, $a\in(\frac1{n+1},\frac1n)$을 잡으면 $V\cap\{x<a\}$와 $V\cap\{x>a\}$는 각각 $p$와 $(\frac1n,1)$을 포함하는 $V$의 분리가 되어 모순이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 공간들의 연결성과 연결성분 수`,
        problem: M`다음 공간들의 연결성분 개수를 구하여라: (1) $\mathbb Q$, (2) $\mathbb R\setminus\{0\}$, (3) $\mathbb R^2\setminus\{(0,0)\}$, (4) $GL_n(\mathbb R)=\{A\in M_n(\mathbb R):\det A\ne 0\}$.`,
        answer: M`(1) 가산무한 개(각 한점집합), (2) $2$개, (3) $1$개(연결), (4) $2$개($\det>0$과 $\det<0$)`,
        solution: M`
(1) 임의의 두 유리수 $p<q$ 사이에 무리수 $r$이 있으므로 $\{x\in\mathbb Q:x<r\}$와 $\{x\in\mathbb Q:x>r\}$로 분리된다. 따라서 연결성분은 한점집합 $\{q\}$들뿐이다.
(2) $(-\infty,0)$과 $(0,\infty)$ 두 구간이 연결성분이다.
(3) 임의의 두 점 $p,q\ne(0,0)$은 원점을 피하는 선분 또는 꺾은선으로 이을 수 있어 경로연결, 즉 연결성분 $1$개.
(4) $\det:GL_n(\mathbb R)\to\mathbb R\setminus\{0\}$이 연속 전사이므로 최소 $2$개의 성분($GL_n^+$, $GL_n^-$)이 있다. 실제로 기본행연산(가우스 소거)의 연속 경로로 $\det A>0$인 행렬은 $I_n$으로, $\det A<0$인 행렬은 $\operatorname{diag}(-1,1,\dots,1)$로 이을 수 있어 정확히 $2$개다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`이산공간 $\{0,1\}$로의 연속함수로 연결성 판정`,
        problem: M`위상공간 $X$가 연결일 필요충분조건은 이산위상을 준 $\{0,1\}$로의 모든 연속함수 $f:X\to\{0,1\}$가 상수함수인 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) $f:X\to\{0,1\}$가 연속이고 상수함수가 아니라면 $U=f^{-1}(\{0\})$과 $V=f^{-1}(\{1\})$은 비어있지 않고 서로소이며 합집합이 $X$인 열린집합들이므로 $X$의 분리가 되어 모순이다.

($\Leftarrow$) $X=U\cup V$가 분리라면 $x\in U$일 때 $f(x)=0$, $x\in V$일 때 $f(x)=1$로 정의하자. $\{0\},\{1\}$의 역상이 각각 열린집합 $U,V$이므로 $f$는 연속이지만 상수함수가 아니므로 모순이다.`,
      },
      {
        difficulty: 1,
        title: M`하한위상 $\mathbb R_\ell$과 여유한 위상 $(\mathbb R,\mathcal T_f)$의 연결성`,
        problem: M`(1) Sorgenfrey 직선 $\mathbb R_\ell$과 (2) 여유한 위상 $(\mathbb R,\mathcal T_f)$의 연결 여부를 판정하고, 각각의 연결성분을 모두 구하여라.`,
        answer: M`(1) 비연결, 연결성분은 각 한점집합 $\{x\}$ (완전비연결); (2) 연결, 연결성분은 $\mathbb R$ 전체`,
        solution: M`
(1) 임의의 두 실수 $a<b$에 대해 $U=(-\infty,b)$와 $V=[b,\infty)$는 $\mathbb R_\ell$에서 서로소인 열린집합이고 $a\in U,\ b\in V$다. 따라서 두 점 이상을 포함하는 어떤 부분집합도 연결이 아니며, 연결성분은 한점집합 $\{x\}$들뿐이다.

(2) $(\mathbb R,\mathcal T_f)$에서 비어있지 않은 두 열린집합 $U,V$의 여집합은 유한하므로 $\mathbb R\setminus(U\cap V)=(\mathbb R\setminus U)\cup(\mathbb R\setminus V)$도 유한하다. $\mathbb R$은 무한집합이므로 $U\cap V\ne\varnothing$이다. 즉 서로소인 비어있지 않은 열린집합 쌍 자체가 존재하지 않으므로 연결공간이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`경로연결 $\implies$ 연결`,
        problem: M`위상공간 $X$가 경로연결이면 연결임을 증명하여라.`,
        solution: M`
$X=U\cup V$가 분리라고 가정하자. $a\in U$, $b\in V$를 잡으면 경로연결성에 의해 $\gamma(0)=a$, $\gamma(1)=b$인 연속경로 $\gamma:[0,1]\to X$가 존재한다.
$[0,1]$은 연결이고 $\gamma$가 연속이므로 $\gamma([0,1])$도 연결이다. 그런데 $a\in\gamma([0,1])\cap U$와 $b\in\gamma([0,1])\cap V$이므로 $\gamma([0,1])\cap U$와 $\gamma([0,1])\cap V$가 $\gamma([0,1])$의 분리를 이루어 모순이다. 따라서 $X$는 연결이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`1차원 Brouwer 부동점 정리와 1차원 Borsuk-Ulam 정리`,
        problem: M`연결성과 중간값 정리를 이용해 다음을 증명하여라. (1) 연속함수 $f:[0,1]\to[0,1]$는 $f(c)=c$인 부동점을 가진다. (2) 연속함수 $g:S^1\to\mathbb R$에 대해 $g(x)=g(-x)$인 대척점 $x\in S^1$이 존재한다.`,
        solution: M`
(1) $h(x)=f(x)-x$는 $[0,1]$에서 연속이며 $h(0)=f(0)\ge 0$, $h(1)=f(1)-1\le 0$이다. $h(0)=0$ 또는 $h(1)=0$이면 끝점이 부동점이고, $h(0)>0>h(1)$이면 중간값 정리에 의해 $h(c)=0$, 즉 $f(c)=c$인 $c\in(0,1)$이 존재한다.

(2) $k:S^1\to\mathbb R$을 $k(x)=g(x)-g(-x)$로 정의하면 연속이고 $k(-x)=-k(x)$다. 임의의 $p\in S^1$에 대해 $k(p)=0$이면 끝이다. $k(p)\ne 0$이면 $k(p)$와 $k(-p)=-k(p)$는 부호가 반대다. $S^1$은 연결이므로 일반화된 중간값 정리에 의해 $k(x)=0$, 즉 $g(x)=g(-x)$인 $x\in S^1$이 존재한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`연결공간 두 개의 곱은 연결`,
        problem: M`$X$와 $Y$가 연결공간이면 곱공간 $X\times Y$도 연결임을 증명하여라.`,
        hint: M`한 점 $(a,b)\in X\times Y$를 고정하고 "L자 모양" $(X\times\{b\})\cup(\{x\}\times Y)$들의 합집합으로 쓰자.`,
        solution: M`
$X=\varnothing$ 또는 $Y=\varnothing$이면 자명하다. $(a,b)\in X\times Y$를 하나 고정하자.
각 $x\in X$에 대해 $T_x=(X\times\{b\})\cup(\{x\}\times Y)$라 두자. $X\times\{b\}\cong X$와 $\{x\}\times Y\cong Y$는 모두 연결이고 공통점 $(x,b)$를 가지므로 $T_x$는 연결이다.
이제 모든 $x\in X$에 대해 $(a,b)\in T_x$이므로 $\bigcap_{x\in X}T_x\ne\varnothing$이다. 공통점을 갖는 연결집합족의 합집합은 연결이므로
$$X\times Y=\bigcup_{x\in X}T_x$$
는 연결이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`연결성분은 항상 닫힌집합이다`,
        problem: M`위상공간 $X$의 모든 연결성분 $C$는 닫힌집합임을 증명하여라. 또 연결성분이 열려 있지 않은 구체적 예를 제시하여라.`,
        solution: M`
$C$가 연결성분이면 $C$는 연결이므로 폐포 $\overline{C}$도 연결이다. $C\subseteq\overline{C}$이고 $C$는 극대 연결부분집합이므로 $\overline{C}=C$, 즉 $C$는 닫힌집합이다.

열려 있지 않은 예: $X=\mathbb Q$ (보통위상)의 연결성분은 $\{q\}$ ($q\in\mathbb Q$)인데, $q$를 포함하는 임의의 열린구간 $(q-\varepsilon,q+\varepsilon)\cap\mathbb Q$는 무수히 많은 유리수를 포함하므로 $\{q\}$는 열려 있지 않다.`,
      },
      {
        difficulty: 2,
        title: M`한 점 제거로 구별하는 그래프 공간`,
        problem: M`$\mathbb R^2$의 부분공간 $T=([-1,1]\times\{0\})\cup(\{0\}\times[-1,0])$ (T자 모양)와 $K=([-1,1]\times\{0\})\cup(\{0\}\times[-1,1])$ (십자 모양)에 대해, 한 점 $p$를 제거했을 때 얻어지는 연결성분 개수의 최댓값을 각각 구하고, 두 공간이 위상동형이 아님을 확인하여라.`,
        answer: M`$T$는 최대 $3$개, $K$는 최대 $4$개이므로 위상동형이 아니다`,
        solution: M`
- $T$에서 원점 $(0,0)$을 제거하면 $[-1,0)\times\{0\}$, $(0,1]\times\{0\}$, $\{0\}\times[-1,0)$의 $3$개 연결성분이 나온다. 다른 점을 제거하면 $1$개(끝점) 또는 $2$개(내부점)이므로 최댓값은 $3$.
- $K$에서 원점 $(0,0)$을 제거하면 $4$개의 반열린 선분으로 갈라져 연결성분이 $4$개다.
위상동형사상은 한 점을 제거했을 때의 연결성분 개수의 최댓값을 보존하므로 $T\not\cong K$다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$\mathbb R^n$의 열린집합에서는 연결 $\iff$ 경로연결`,
        problem: M`$\mathbb R^n$의 열린 부분집합 $U$에 대해 $U$가 연결일 필요충분조건은 $U$가 경로연결인 것임을 증명하여라.`,
        solution: M`
경로연결 $\implies$ 연결은 일반 공간에서 성립한다. 이제 $U$가 연결인 열린집합이라 하자.
$x_0\in U$를 고정하고 $P=\{x\in U: x_0\text{에서 }x\text{로 가는 }U\text{ 안의 경로가 존재}\}$라 두자.
1. $P$는 열림: $x\in P$이면 $U$가 열려 있으므로 $B(x,r)\subseteq U$인 열린 공이 존재한다. 공은 볼록하므로 임의의 $y\in B(x,r)$은 $x$와 선분으로 이어지고, 따라서 $x_0\to x\to y$ 경로가 존재해 $B(x,r)\subseteq P$다.
2. $U\setminus P$도 열림: $z\in U\setminus P$이면 $B(z,r)\subseteq U$인 공을 잡는다. 만약 어떤 $w\in B(z,r)\cap P$가 있으면 $x_0\to w\to z$ 경로가 생겨 $z\in P$로 모순이다. 따라서 $B(z,r)\subseteq U\setminus P$.

$x_0\in P$이므로 $P\ne\varnothing$이고 $U=P\cup(U\setminus P)$는 두 서로소 열린집합의 합집합이다. $U$가 연결이므로 $U\setminus P=\varnothing$, 즉 $P=U$이므로 $U$는 경로연결이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$\mathbb R^n$ ($n\ge 2$)에서 가산 개의 점을 빼도 경로연결`,
        problem: M`$n\ge 2$이고 $C\subseteq\mathbb R^n$이 가산집합일 때, $\mathbb R^n\setminus C$가 경로연결임을 증명하여라.`,
        hint: M`두 점 $x,y\in\mathbb R^n\setminus C$를 이을 때, 중간 점 $z$를 직선 $xy$에 수직인 초평면 위에서 고르자.`,
        solution: M`
$x,y\in\mathbb R^n\setminus C$ ($x\ne y$)를 잡자. $n\ge 2$이므로 $x$와 $y$를 지나지 않는 직선 $L\subseteq\mathbb R^n$이 존재한다(예: $x,y$의 중점을 지나고 $y-x$에 수직인 직선).
$L$은 비가산 개의 점을 가진다. 각 $z\in L$에 대해 $x$와 $z$를 잇는 선분 $\overline{xz}$와 $z$와 $y$를 잇는 선분 $\overline{zy}$의 합집합을 $P_z=\overline{xz}\cup\overline{zy}$라 하자.
서로 다른 $z_1\ne z_2\in L$에 대해 $P_{z_1}\cap P_{z_2}=\{x,y\}$이다(두 직선이 한 점 $x$ 또는 $y$ 외에 더 만나면 같은 직선이 되어 $z_1,z_2\in L$과 모순; 단 $L$이 $x,y$를 지나지 않도록 선택).
$C$는 가산집합이고 $x,y\notin C$이므로, $P_z\cap C\ne\varnothing$인 $z\in L$은 많아야 가산 개다. $L$은 비가산이므로 $P_{z_0}\cap C=\varnothing$인 $z_0\in L$이 존재하며, $P_{z_0}$가 $\mathbb R^n\setminus C$ 안에서 $x$와 $y$를 잇는 경로다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`연결공간들의 임의의 곱은 연결이다`,
        problem: M`$\{X_\alpha\}_{\alpha\in J}$가 비어있지 않은 연결공간족일 때, 곱공간 $X=\prod_{\alpha\in J}X_\alpha$ (곱위상)가 연결임을 증명하여라.`,
        hint: M`기준점 $\mathbf a=(a_\alpha)\in X$를 고정하고, $\mathbf a$와 유한 개 좌표만 다른 점들의 집합 $D$가 연결이면서 $X$에서 조밀함을 보이자.`,
        solution: M`
기준점 $\mathbf a=(a_\alpha)\in X$를 고정하자. 각 유한부분집합 $F\subseteq J$에 대해
$$X_F=\{\mathbf x\in X: \alpha\notin F\implies x_\alpha=a_\alpha\}$$
라 두면 $X_F\cong\prod_{\alpha\in F}X_\alpha$이다. 유한곱의 연결성에 의해 각 $X_F$는 연결이다.
모든 유한 $F\subseteq J$에 대해 $\mathbf a\in X_F$이므로 공통점을 갖는 연결집합들의 합집합 $D=\bigcup_{F\text{ 유한}}X_F$는 연결이다.

이제 $D$가 $X$에서 조밀함을 보이자. 곱위상의 임의의 비어있지 않은 기저 열린집합 $B=\prod_{\alpha\in J}U_\alpha$를 잡으면, $U_\alpha\ne X_\alpha$인 지표들의 집합 $F$는 유한하다. $\alpha\in F$일 때는 $x_\alpha\in U_\alpha$를 택하고 $\alpha\notin F$일 때는 $x_\alpha=a_\alpha\in X_\alpha=U_\alpha$로 두면 $\mathbf x\in B\cap X_F\subseteq B\cap D$다.
따라서 $\overline{D}=X$이고, 연결집합의 폐포는 연결이므로 $X$는 연결이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`연결 닫힌집합 감소열의 교집합: 콤팩트성의 역할`,
        problem: M`(1) $\mathbb R^2$에서 비어있지 않은 닫힌 연결집합들의 감소열 $C_1\supseteq C_2\supseteq\cdots$의 교집합이 비연결인 반례를 들어라. (2) 각 $C_n$이 **콤팩트 Hausdorff 공간 $X$의 비어있지 않은 닫힌 연결부분집합**이면 $C=\bigcap_{n=1}^\infty C_n$이 비어있지 않고 연결임을 증명하여라.`,
        hint: M`(2) $C\subseteq U\cup V$ (서로소 열린집합)이면 유한교차성질에 의해 어떤 $N$에 대해 $C_N\subseteq U\cup V$가 된다.`,
        solution: M`
(1) **반례:** $C_n=\{(x,y)\in\mathbb R^2: |x|\ge 1,\ y\ge 0\}\cup\{(x,y):|x|\le 1,\ y\ge n\}$이라 두자. 각 $C_n$은 두 반띠를 높이 $n$ 이상에서 이어 붙여 닫힌 연결집합이지만, $\bigcap_{n=1}^\infty C_n=\{(x,y):|x|\ge 1,\ y\ge 0\}$은 $x\le -1$과 $x\ge 1$ 두 조각으로 비연결이다.

(2) **콤팩트 경우:** 콤팩트 공간에서 비어있지 않은 닫힌집합 감소열의 교집합 $C=\bigcap C_n$은 유한교차성질에 의해 비어있지 않다. 만약 $C$가 비연결이라면 $C=(C\cap U_0)\cup(C\cap V_0)$인 $X$의 열린집합들이 있고, $C_1'=C\cap U_0$와 $C_2'=C\cap V_0$는 $C$의 닫힌집합(따라서 콤팩트 Hausdorff 공간 $X$의 서로소 닫힌집합)이다.
콤팩트 Hausdorff 공간은 정규($T_4$)이므로 $C_1'\subseteq U$, $C_2'\subseteq V$, $U\cap V=\varnothing$인 $X$의 열린집합 $U,V$가 존재한다.
이제 닫힌집합 $F_n=C_n\setminus(U\cup V)$들을 보면 $\bigcap_{n=1}^\infty F_n=C\setminus(U\cup V)=\varnothing$이다. $X$의 콤팩트성(FIP 대우)에 의해 어떤 $N$에 대해 $F_N=\varnothing$, 즉 $C_N\subseteq U\cup V$다. 그런데 $C_1'\subseteq C_N\cap U$와 $C_2'\subseteq C_N\cap V$가 모두 비어있지 않으므로 $C_N$이 비연결이 되어 모순이다. 따라서 $C$는 연결이다.`,
      },
    ],
  },

  // ==================================================================
  // 3. 가산공리, 분리공리와 Urysohn·Tietze 정리
  // ==================================================================
  {
    id: 'u-separation',
    title: '가산공리, 분리공리와 Urysohn·Tietze 정리',
    summary: '제1·제2가산, 가분·Lindelöf 공간, 분리공리 계층(T1~T4), 콤팩트 Hausdorff의 정규성, Urysohn 보조정리, Tietze 확장정리, Urysohn 거리화 정리.',
    easy: M`일반 위상공간은 너무 자유로워서 거리공간에서 당연하던 성질(수열로 폐포 판정, 실수값 연속함수의 존재 등)이 다 무너질 수 있다. 여기에 질서를 주는 두 축이 **가산공리**와 **분리공리**다.

- **가산공리:** "열린집합이 얼마나 얌전한가"를 잰다. 제1가산이면 수열이 폐포와 연속성을 완전히 잡아내고, 제2가산이면 공간 전체가 가산 개의 블록으로 통제된다.
- **분리공리($T_1\to T_2\to T_3\to T_4$):** 점과 점($T_2$), 점과 닫힌집합($T_3$), 닫힌집합과 닫힌집합($T_4$)을 서로소 열린집합으로 갈라놓는 강도 계층이다.
- **Urysohn & Tietze의 기적:** 정규($T_4$) 공간에서는 순수한 열린집합 공리만으로 **실수값 연속함수**를 뚝딱 만들어 낼 수 있고(Urysohn), 닫힌 부분집합 위 연속함수를 공간 전체로 매끄럽게 확장할 수 있다(Tietze). 심지어 제2가산+$T_3$이면 아예 거리공간이 된다(Urysohn 거리화 정리)!`,
    concept: M`
**가산공리(Countability Axioms).**
- **제1가산(First-countable):** 모든 점 $x\in X$가 가산 국소기저 $\{B_n\}$을 가진다(임의의 열린근방 $U\ni x$에 대해 $x\in B_n\subseteq U$). 제1가산 공간에서는 수열이 폐포($x\in\overline{A}\iff\exists x_n\in A,\ x_n\to x$)와 연속성을 완전히 특성화한다.
- **제2가산(Second-countable):** 위상 전체에 가산 기저가 존재한다.
- **가분(Separable):** 가산 조밀부분집합이 존재한다.
- **Lindelöf:** 모든 열린덮개가 가산 부분덮개를 가진다.

일반 공간에서 **제2가산 $\implies$ 제1가산, 가분, Lindelöf**이며, **거리공간에서는 제2가산 $\iff$ 가분 $\iff$ Lindelöf**가 모두 동치다.

**분리공리(Separation Axioms).** (Munkres 규약에 따라 정칙과 정규에 $T_1$을 포함한다.)
- **$T_1$:** 모든 한점집합 $\{x\}$가 닫힌집합이다.
- **$T_2$ (Hausdorff):** 서로 다른 두 점 $x\ne y$에 서로소 열린근방 $U\ni x,\ V\ni y$가 존재한다.
- **$T_3$ (정칙, Regular):** $T_1$이고, 점 $x$와 $x\notin F$인 닫힌집합 $F$를 서로소 열린집합으로 분리할 수 있다($\iff x\in U$ 열림이면 $x\in V\subseteq\overline{V}\subseteq U$인 열린 $V$ 존재).
- **$T_4$ (정규, Normal):** $T_1$이고, 서로소인 두 닫힌집합 $A,B$를 서로소 열린집합으로 분리할 수 있다($\iff A\subseteq U$ 열림이면 $A\subseteq V\subseteq\overline{V}\subseteq U$인 열린 $V$ 존재).

함의 관계: **거리공간 $\implies$ 정규($T_4$) $\implies$ 정칙($T_3$) $\implies$ Hausdorff($T_2$) $\implies T_1$**. 또한 **콤팩트 Hausdorff $\implies T_4$**, **제2가산 + $T_3$ $\implies T_4$**이다. 정칙성은 부분공간·곱공간에 유전되지만, 정규성은 닫힌 부분공간에만 유전되며 곱에서 깨질 수 있다(예: Sorgenfrey 평면 $\mathbb R_\ell^2$).

**Urysohn 보조정리(Urysohn's Lemma).** $X$가 정규($T_4$) 공간이고 $A,B\subseteq X$가 서로소인 닫힌집합이면, 모든 $x\in A$에서 $f(x)=0$, 모든 $x\in B$에서 $f(x)=1$인 연속함수 $f:X\to[0,1]$가 존재한다.

**Tietze 확장정리(Tietze Extension Theorem).** $X$가 정규($T_4$)이고 $A\subseteq X$가 닫힌집합일 때, 임의의 연속함수 $f:A\to[a,b]$ (또는 $f:A\to\mathbb R$)는 $X$ 전체로 정의된 연속함수 $F:X\to[a,b]$ (또는 $F:X\to\mathbb R$)로 확장($F|_A=f$)할 수 있다.

**Urysohn 거리화 정리(Urysohn Metrization Theorem).** 정칙($T_3$)이고 제2가산인 위상공간 $X$는 거리화 가능하다(즉 위상을 유도하는 거리 $d$가 존재한다). 증명 핵심: $X$가 정규이므로 가산 기저 쌍 $(B_n,B_m)$ ($\overline{B_n}\subseteq B_m$)마다 Urysohn 함수 $f_{n,m}:X\to[0,1]$을 잡아 힐베르트 큐브 $[0,1]^\omega$ (거리공간) 안으로 위상매장한다.
`,
    proofs: [
      {
        title: M`콤팩트 Hausdorff 공간은 정규($T_4$)이다`,
        statement: M`콤팩트 Hausdorff 공간 $X$는 정규($T_4$) 공간이다.`,
        proof: M`
**1단계 (정칙성 $T_3$):** $F\subseteq X$가 닫힌집합이고 $x\notin F$라 하자. 각 $y\in F$에 대해 $x\ne y$이므로 Hausdorff 성질로 서로소 열린집합 $U_y\ni x$, $V_y\ni y$를 잡는다.
$F$는 콤팩트 공간의 닫힌 부분집합이므로 콤팩트이고, $\{V_y\}_{y\in F}$는 $F$의 열린덮개다. 유한 부분덮개 $V_{y_1},\dots,V_{y_n}$을 택하여
$$U=\bigcap_{i=1}^n U_{y_i},\qquad V=\bigcup_{i=1}^n V_{y_i}$$
라 두면 $U,V$는 서로소인 열린집합이고 $x\in U,\ F\subseteq V$다. 따라서 $X$는 정칙이다.

**2단계 (정규성 $T_4$):** $A,B\subseteq X$가 서로소인 닫힌집합이라 하자. 각 $x\in A$에 대해 $x\notin B$이므로 1단계에 의해 서로소 열린집합 $U_x\ni x$, $V_x\supseteq B$가 존재한다.
$A$도 콤팩트이므로 덮개 $\{U_x\}_{x\in A}$의 유한 부분덮개 $U_{x_1},\dots,U_{x_m}$을 택하여
$$U=\bigcup_{j=1}^m U_{x_j},\qquad V=\bigcap_{j=1}^m V_{x_j}$$
라 두면 $U,V$는 서로소인 열린집합이고 $A\subseteq U,\ B\subseteq V$다. 따라서 $X$는 정규다.`,
      },
      {
        title: M`제2가산 정칙($T_3$) 공간은 정규($T_4$)이다`,
        statement: M`정칙($T_3$)이고 제2가산인 위상공간 $X$는 정규($T_4$)이다.`,
        proof: M`
$A,B\subseteq X$를 서로소인 닫힌집합이라 하자.
각 $x\in A$에 대해 $x\in X\setminus B$ (열림)이므로 정칙성에 의해 $x\in U_x\subseteq\overline{U_x}\subseteq X\setminus B$인 열린집합 $U_x$가 존재한다. $X$가 제2가산이므로 기저 원소로 대체해 $U_x$들을 가산 기저의 원소로 고를 수 있고, 따라서 $A$를 덮는 가산 열린집합족 $\{U_n\}_{n=1}^\infty$이 존재하여 모든 $n$에 대해 $\overline{U_n}\cap B=\varnothing$이다.
마찬가지로 $B$를 덮는 가산 열린집합족 $\{V_n\}_{n=1}^\infty$이 존재하여 모든 $n$에 대해 $\overline{V_n}\cap A=\varnothing$이다.

이제 각 $n\ge 1$에 대해
$$U_n'=U_n\setminus\bigcup_{k=1}^n\overline{V_k},\qquad V_n'=V_n\setminus\bigcup_{k=1}^n\overline{U_k}$$
로 정의하고 $U=\bigcup_{n=1}^\infty U_n'$, $V=\bigcup_{n=1}^\infty V_n'$이라 두자.
1. 유한 개의 닫힌집합의 합집합을 뺐으므로 $U_n',V_n'$은 열려 있고 $U,V$도 열려 있다.
2. 모든 $k$에 대해 $A\cap\overline{V_k}=\varnothing$이므로 $A\subseteq\bigcup U_n'=U$. 마찬가지로 $B\subseteq V$.
3. $U\cap V=\varnothing$: 만약 $z\in U_n'\cap V_m'$이라면, $n\le m$일 때 $z\in U_n\subseteq\overline{U_n}$인데 $V_m'$의 정의에서 $\overline{U_n}$을 뺐으므로 모순이다. $m<n$이어도 $z\in V_m\subseteq\overline{V_m}$이 $U_n'$의 정의와 모순이다.

따라서 $U,V$가 $A,B$를 분리하므로 $X$는 정규다.`,
      },
      {
        title: 'Urysohn 보조정리 (Urysohn\'s Lemma)',
        statement: M`정규($T_4$) 공간 $X$의 서로소 닫힌집합 $A,B$에 대해 $f(A)=\{0\},\ f(B)=\{1\}$인 연속함수 $f:X\to[0,1]$가 존재한다.`,
        proof: M`
**1단계 (이진 유리수 인덱싱):** $P=\mathbb Q\cap[0,1]$ (또는 이진 유리수 $D=\{k/2^n:0\le k\le 2^n\}$)에 대해 $p<q\implies\overline{U_p}\subseteq U_q$를 만족하는 열린집합족 $\{U_p\}$을 구성한다.
먼저 $U_1=X\setminus B$로 두고, $A\subseteq U_1$이므로 정규성에 의해 $A\subseteq U_0\subseteq\overline{U_0}\subseteq U_1$인 열린집합 $U_0$을 잡는다.
귀납적으로 분모 $2^{n-1}$까지의 $U_p$가 구성되었을 때, 각 홀수 $2k+1$에 대해 $p=\frac{k}{2^{n-1}}<\frac{2k+1}{2^n}<q=\frac{k+1}{2^{n-1}}$에서 $\overline{U_p}\subseteq U_q$이므로 정규성을 써서
$$\overline{U_p}\subseteq U_{(2k+1)/2^n}\subseteq\overline{U_{(2k+1)/2^n}}\subseteq U_q$$
인 열린집합을 끼워 넣는다. 편의를 위해 $p>1$이면 $U_p=X$, $p<0$이면 $U_p=\varnothing$으로 둔다.

**2단계 (함수 정의):** $f(x)=\inf\{p\in D: x\in U_p\}$로 정의한다.
- $x\in A\implies\forall p\ge 0,\ x\in U_p\implies f(x)=0$.
- $x\in B\implies\forall p\le 1,\ x\notin U_p\implies f(x)=1$.
- 항상 $0\le f(x)\le 1$이고, $x\in\overline{U_r}\implies f(x)\le r$, $x\notin U_r\implies f(x)\ge r$이 성립한다.

**3단계 (연속성):** 임의의 $x_0\in X$와 열린구간 $(c,d)\ni f(x_0)$를 잡자. $D$가 조밀하므로 $c<p<f(x_0)<q<d$인 $p,q\in D$가 존재한다.
$f(x_0)<q\implies x_0\in U_q$이고, $f(x_0)>p\implies x_0\notin\overline{U_p}$다. 따라서 $W=U_q\setminus\overline{U_p}$는 $x_0$의 열린근방이다.
임의의 $x\in W$에 대해 $x\in U_q\subseteq\overline{U_q}\implies f(x)\le q<d$, 그리고 $x\notin\overline{U_p}\supseteq U_p\implies f(x)\ge p>c$. 즉 $f(W)\subseteq(c,d)$이므로 $f$는 연속이다.`,
      },
      {
        title: 'Tietze 확장정리 (유계 경우)',
        statement: M`정규($T_4$) 공간 $X$의 닫힌 부분집합 $A$와 연속함수 $f:A\to[-1,1]$에 대해 $F|_A=f$인 연속함수 $F:X\to[-1,1]$가 존재한다.`,
        proof: M`
**핵심 보조정리:** $h:A\to[-r,r]$가 연속이면 연속함수 $g:X\to[-r/3,r/3]$가 존재하여 모든 $a\in A$에서 $|h(a)-g(a)|\le\frac23 r$이다.
*(증명)* $B_1=h^{-1}([-r,-r/3])$와 $B_2=h^{-1}([r/3,r])$은 $A$에서 닫혀 있고 $A$가 $X$에서 닫혀 있으므로 $X$의 서로소 닫힌집합이다. Urysohn 보조정리(치역을 $[-r/3,r/3]$으로 선형조정)에 의해 $g(B_1)=\{-r/3\}$, $g(B_2)=\{r/3\}$인 연속함수 $g:X\to[-r/3,r/3]$가 존재한다. $a\in B_1$, $a\in B_2$, $|h(a)|<r/3$ 세 경우 모두 $|h(a)-g(a)|\le\frac23 r$을 쉽게 확인한다.

**귀납적 급수 구성:** $h_0=f$ ($r_0=1$)로 시작해 보조정리를 반복 적용한다:
- $g_1:X\to[-1/3,1/3]$이 있어 $A$ 위에서 $|f-g_1|\le 2/3$.
- $h_1=f-g_1|_A$ ($r_1=2/3$)에 적용해 $|g_2|\le\frac13(\frac23)$, $|f-g_1-g_2|\le(\frac23)^2$.
- 일반적으로 $n\ge 1$마다 $|g_n(x)|\le\frac13\left(\frac23\right)^{n-1}$이고 $A$ 위에서 $\left|f(a)-\sum_{k=1}^n g_k(a)\right|\le\left(\frac23\right)^n$인 연속함수 $g_n:X\to\mathbb R$을 얻는다.

**균등수렴:** Weierstrass $M$-판정법으로 $\sum_{n=1}^\infty\frac13\left(\frac23\right)^{n-1}=1$이므로 $F(x)=\sum_{n=1}^\infty g_n(x)$는 $X$ 전체에서 균등수렴한다. 연속함수들의 균등극한이므로 $F$는 연속이고, $|F(x)|\le 1$이며, $A$ 위에서는 $|f(a)-F(a)|=\lim_{n\to\infty}|f(a)-\sum_{k=1}^n g_k(a)|=0$이므로 $F|_A=f$다.`,
      },
    ],
    examples: [
      {
        title: '거리공간의 정규성과 명시적 Urysohn 함수',
        problem: M`거리공간 $(X,d)$에서 서로소인 비어있지 않은 닫힌집합 $A,B$에 대해 $f(x)=\dfrac{d(x,A)}{d(x,A)+d(x,B)}$가 $A$에서 $0$, $B$에서 $1$인 연속함수임을 보이고, 이를 통해 거리공간이 정규($T_4$)임을 확인하여라.`,
        solution: M`
집합까지의 거리 함수 $x\mapsto d(x,A)=\inf_{a\in A}d(x,a)$는 삼각부등식으로 $|d(x,A)-d(y,A)|\le d(x,y)$ (1-립시츠 연속)이다.
$A$가 닫힌집합이므로 $d(x,A)=0\iff x\in\overline{A}=A$. 마찬가지로 $d(x,B)=0\iff x\in B$.
$A\cap B=\varnothing$이므로 모든 $x\in X$에서 분모 $d(x,A)+d(x,B)>0$이다. 따라서 $f$는 연속이고 $f(A)=\{0\}$, $f(B)=\{1\}$이다.
이제 $U=f^{-1}([0,1/2))$와 $V=f^{-1}((1/2,1])$로 두면 $A\subseteq U$, $B\subseteq V$인 서로소 열린집합이 되므로 $(X,d)$는 정규공간이다.`,
      },
      {
        title: M`Sorgenfrey 평면 $\mathbb R_\ell^2$: 정규성은 곱에서 보존되지 않는다`,
        problem: M`Sorgenfrey 직선 $\mathbb R_\ell$은 정규·Lindelöf이지만 제2가산이 아님을 확인하고, 곱공간 $\mathbb R_\ell^2=\mathbb R_\ell\times\mathbb R_\ell$이 Lindelöf가 아님을 보여라.`,
        solution: M`
**$\mathbb R_\ell$이 제2가산이 아님:** $\mathcal B$가 $\mathbb R_\ell$의 임의의 기저라 하자. 각 실수 $x\in\mathbb R$에 대해 $x\in B_x\subseteq[x,x+1)$인 $B_x\in\mathcal B$가 존재해야 한다. 그러면 $\inf B_x=x$이므로 $x\ne y\implies B_x\ne B_y$다. 따라서 $|\mathcal B|\ge|\mathbb R|$로 비가산이다(한편 $\mathbb Q$가 조밀하므로 가분이다!).

**$\mathbb R_\ell^2$가 Lindelöf가 아님:** 반대각선 $L=\{(x,-x):x\in\mathbb R\}$을 보자. 각 점 $(x,-x)\in L$에 대해 $U_x=[x,x+1)\times[-x,-x+1)$은 $L$과 정확히 한 점 $(x,-x)$에서만 만난다. 또한 $L$은 $\mathbb R_\ell^2$의 닫힌집합이다.
이제 열린덮개 $\mathcal U=\{\mathbb R_\ell^2\setminus L\}\cup\{U_x:x\in\mathbb R\}$을 잡으면, 각 점 $(x,-x)\in L$은 오직 $U_x$로만 덮이므로 $\mathcal U$에서 단 하나도 뺄 수 없다. $L$이 비가산이므로 가산 부분덮개가 존재하지 않는다. (같은 반대각선 논법 + 범주/기수 비교로 $\mathbb R_\ell^2$가 정규가 아님도 보일 수 있다.)`,
      },
      {
        title: 'Urysohn 거리화 정리의 매장 구성 아이디어',
        problem: M`제2가산 정칙($T_3$) 공간 $X$가 힐베르트 큐브 $[0,1]^\omega$ (곱위상)에 어떻게 위상매장되는지 핵심 단계를 정리하여라.`,
        solution: M`
1. $X$는 제2가산 + $T_3$이므로 정규($T_4$)이며 가산 기저 $\{B_n\}_{n=1}^\infty$을 가진다.
2. $\overline{B_n}\subseteq B_m$을 만족하는 쌍 $(n,m)$들의 모임은 가산이다. 각 쌍 $(n,m)$마다 서로소 닫힌집합 $\overline{B_n}$과 $X\setminus B_m$을 분리하는 Urysohn 함수 $f_{n,m}:X\to[0,1]$ ($f_{n,m}(\overline{B_n})=\{1\}$, $f_{n,m}(X\setminus B_m)=\{0\}$)을 만든다. 이를 일렬로 나열해 $\{g_k\}_{k=1}^\infty$이라 하자.
3. **점과 닫힌집합 분리:** 임의의 $x_0\in X$와 열린근방 $U\ni x_0$에 대해 $x_0\in B_m\subseteq U$를 잡고, 정칙성으로 $x_0\in B_n\subseteq\overline{B_n}\subseteq B_m$을 잡으면 $g_k(x_0)=1$이고 $X\setminus U$ 위에서 $g_k\equiv 0$인 $g_k$가 존재한다.
4. $F:X\to[0,1]^\omega$, $F(x)=(g_1(x),g_2(x),\dots)$는 연속이고(성분별 연속), $T_1$+점분리로 단사이며, 위 3번 성질에 의해 열린집합의 상이 $F(X)$에서 열려 있어 위상매장이다. $[0,1]^\omega$는 거리 $D(\mathbf x,\mathbf y)=\sup_k\frac{|x_k-y_k|}{k}$로 거리화되므로 $X$도 거리화 가능하다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 위상공간들의 분리공리와 제2가산성 분류`,
        problem: M`비가산집합 $\mathbb R$에 다음 위상을 줄 때, 각각이 $T_1, T_2, T_3, T_4$ 및 제2가산인지 판정하여라: (1) 이산위상, (2) 비이산위상, (3) 여유한 위상 $\mathcal T_f$, (4) 보통위상.`,
        answer: M`(1) $T_1\sim T_4$ 모두 참, 제2가산 거짓; (2) 모두 거짓(단 제2가산은 참); (3) $T_1$만 참, $T_2\sim T_4$·제2가산 모두 거짓; (4) 모두 참`,
        solution: M`
(1) 이산위상: 이산거리에서 유도되므로 $T_1\sim T_4$ 모두 참. 그러나 모든 한점집합 $\{x\}$가 기저에 포함되어야 하므로 비가산 기저가 필요해 제2가산은 거짓.
(2) 비이산위상: 한점집합이 닫혀 있지 않아 $T_1$부터 실패. 위상 자체가 유한(2개)이므로 제2가산은 참.
(3) 여유한 위상: 한점집합의 여집합은 여유한이므로 $T_1$은 참. 비어있지 않은 두 열린집합은 항상 만나므로 $T_2$ 실패(따라서 $T_3,T_4$도 실패). 기저가 가산이라면 모든 한점집합의 여집합을 표현할 수 없어(또는 $\bigcap\{U\in\mathcal B:x\in U\}=\{x\}$가 가산 교집합이 되어 여집합이 가산이 됨, 모순) 제2가산도 거짓.
(4) 보통위상: 거리공간이므로 $T_1\sim T_4$ 참, 유리수 끝점 열린구간 $\{(p,q):p,q\in\mathbb Q\}$이 가산 기저이므로 제2가산 참.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`제1가산 공간의 수열 폐포 판정법`,
        problem: M`제1가산 공간 $X$와 $A\subseteq X$에 대해 $x\in\overline{A}\iff A$ 안의 수열 $(x_n)$이 존재하여 $x_n\to x$임을 증명하여라.`,
        solution: M`
($\Leftarrow$) 일반 위상공간에서 항상 성립한다: $x_n\in A,\ x_n\to x$이면 $x$의 모든 열린근방 $U$가 충분히 큰 $n$에 대해 $x_n\in U\cap A$를 포함하므로 $x\in\overline{A}$.

($\Rightarrow$) $x$의 가산 국소기저 $\{B_n\}_{n=1}^\infty$을 잡자. $V_n=B_1\cap\cdots\cap B_n$으로 두면 $V_1\supseteq V_2\supseteq\cdots$는 중첩된 가산 국소기저다.
$x\in\overline{A}$이므로 각 $V_n$이 $A$와 만나며, $x_n\in V_n\cap A$를 하나씩 고르자. 임의의 열린근방 $U\ni x$에 대해 $B_N\subseteq U$인 $N$이 존재하므로, 모든 $n\ge N$에서 $x_n\in V_n\subseteq B_N\subseteq U$다. 따라서 $x_n\to x$.`,
      },
      {
        difficulty: 1,
        title: M`거리공간에서 Urysohn 함수의 명시적 계산`,
        problem: M`$\mathbb R$ (보통거리)에서 $A=[-2,-1]$, $B=[1,2]$에 대해 $f(x)=\dfrac{d(x,A)}{d(x,A)+d(x,B)}$를 구간별로 명시적으로 구하여라.`,
        answer: M`$x<-2$: $\dfrac{-x-2}{-2x-1}$, $[-2,-1]$: $0$, $(-1,1)$: $\dfrac{x+1}{2}$, $[1,2]$: $1$, $x>2$: $\dfrac{x+1}{2x-1}$`,
        solution: M`
$d(x,A)=\inf_{a\in[-2,-1]}|x-a|$, $d(x,B)=\inf_{b\in[1,2]}|x-b|$를 구간별로 계산한다.
- $x<-2$: $d(x,A)=-2-x$, $d(x,B)=1-x$이므로 $f(x)=\dfrac{-2-x}{(-2-x)+(1-x)}=\dfrac{-x-2}{-2x-1}$.
- $-2\le x\le -1$: $d(x,A)=0$이므로 $f(x)=0$.
- $-1<x<1$: $d(x,A)=x+1$, $d(x,B)=1-x$이므로 $f(x)=\dfrac{x+1}{2}$.
- $1\le x\le 2$: $d(x,B)=0$이므로 $f(x)=1$.
- $x>2$: $d(x,A)=x+1$, $d(x,B)=x-2$이므로 $f(x)=\dfrac{x+1}{2x-1}$.
모든 경계점 $x=-2,-1,1,2$에서 좌우 극한이 일치하며 $f(A)=\{0\},\ f(B)=\{1\}$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`제2가산 $\implies$ 가분 및 Lindelöf`,
        problem: M`제2가산 위상공간 $X$는 가분공간이자 Lindelöf 공간임을 증명하여라.`,
        solution: M`
$\mathcal B=\{B_n\}_{n=1}^\infty$을 $X$의 비어있지 않은 원소들로 이루어진 가산 기저라 하자.

**가분성:** 각 $B_n$에서 점 $x_n\in B_n$을 하나씩 골라 $D=\{x_n:n\in\mathbb N\}$이라 두자. $D$는 가산이며, 임의의 비어있지 않은 열린집합 $U$는 어떤 $B_n$을 포함하므로 $x_n\in U\cap D$. 즉 $D$는 조밀하다.

**Lindelöf:** $\mathcal U$가 $X$의 임의의 열린덮개라 하자. 각 $x\in X$에 대해 $x\in U_x\in\mathcal U$가 있고 기저 정의에 의해 $x\in B_{n(x)}\subseteq U_x$인 $B_{n(x)}\in\mathcal B$가 존재한다.
이렇게 나타나는 기저 원소들의 모임 $\mathcal B'=\{B_{n(x)}:x\in X\}\subseteq\mathcal B$는 가산이다. 각 $B\in\mathcal B'$마다 $B\subseteq U_B$인 덮개 원소 $U_B\in\mathcal U$를 하나씩 고르면 $\{U_B:B\in\mathcal B'\}$는 $\mathcal U$의 가산 부분덮개다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`거리공간에서 제2가산 $\iff$ 가분 $\iff$ Lindelöf`,
        problem: M`거리공간 $(X,d)$에서 제2가산, 가분, Lindelöf 세 성질이 서로 동치임을 증명하여라.`,
        solution: M`
제2가산 $\implies$ 가분, Lindelöf는 일반 위상공간에서 성립한다.

**가분 $\implies$ 제2가산:** 가산 조밀부분집합 $D\subseteq X$가 있다고 하자. 모임 $\mathcal B=\{B(a,q): a\in D,\ q\in\mathbb Q_{>0}\}$는 가산이다. 임의의 열린집합 $U$와 $x\in U$에 대해 $B(x,r)\subseteq U$인 $r>0$이 존재한다. 유리수 $q\in(0,r/2)$를 잡고 $D$의 조밀성으로 $a\in D\cap B(x,q)$를 고르면, $x\in B(a,q)$이고 임의의 $y\in B(a,q)$에 대해 $d(x,y)\le d(x,a)+d(a,y)<2q<r$이므로 $B(a,q)\subseteq B(x,r)\subseteq U$. 즉 $\mathcal B$는 가산 기저다.

**Lindelöf $\implies$ 가분:** 각 자연수 $n\ge 1$에 대해 $\{B(x,1/n):x\in X\}$는 $X$의 열린덮개다. Lindelöf 성질로 가산 부분덮개 $\{B(x_{n,k},1/n):k\in\mathbb N\}$을 얻는다. $D=\{x_{n,k}:n,k\in\mathbb N\}$은 가산이고, 임의의 $x\in X$와 $\varepsilon>0$에 대해 $1/n<\varepsilon$인 $n$을 잡으면 어떤 $k$에 대해 $x\in B(x_{n,k},1/n)$, 즉 $d(x,x_{n,k})<\varepsilon$이므로 $D$는 조밀하다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`정규($T_4$) 공간의 폐포 근방 특성화`,
        problem: M`$T_1$ 공간 $X$가 정규($T_4$)일 필요충분조건은 닫힌집합 $A$와 이를 포함하는 열린집합 $U$에 대해 $A\subseteq V\subseteq\overline{V}\subseteq U$인 열린집합 $V$가 존재하는 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) $A$가 닫힌집합이고 $A\subseteq U$ (열림)이면 $B=X\setminus U$는 $A$와 서로소인 닫힌집합이다. 정규성에 의해 $A\subseteq V$, $B\subseteq W$, $V\cap W=\varnothing$인 열린집합 $V,W$가 존재한다. $V\subseteq X\setminus W$이고 $X\setminus W$가 닫혀 있으므로 $\overline{V}\subseteq X\setminus W\subseteq X\setminus B=U$.

($\Leftarrow$) $A,B$가 서로소인 닫힌집합이면 $U=X\setminus B$는 $A$를 포함하는 열린집합이다. 가정에 의해 $A\subseteq V\subseteq\overline{V}\subseteq X\setminus B$인 열린집합 $V$가 존재한다. $W=X\setminus\overline{V}$로 두면 $V,W$는 서로소인 열린집합이고 $A\subseteq V$, $B\subseteq W$다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Tietze 확장정리의 비유계($\mathbb R$) 버전`,
        problem: M`유계 Tietze 확장정리(치역 $[-1,1]$)를 이용해 정규공간 $X$의 닫힌집합 $A$ 위 연속함수 $f:A\to\mathbb R$이 연속확장 $F:X\to\mathbb R$을 가짐을 증명하여라.`,
        hint: M`$\mathbb R\cong(-1,1)$ 위상동형을 쓴 뒤, 확장함수가 $\pm 1$에 도달하는 닫힌집합을 Urysohn 함수로 깎아내자.`,
        solution: M`
위상동형 $\varphi:\mathbb R\to(-1,1)$ (예: $\varphi(y)=\frac{y}{1+|y|}$)을 합성해 $g=\varphi\circ f:A\to(-1,1)\subseteq[-1,1]$를 얻는다. 유계 Tietze 확장정리로 연속확장 $G:X\to[-1,1]$ ($G|_A=g$)를 구한다.
$D=G^{-1}(\{-1,1\})$은 $X$의 닫힌집합이고, $G(A)=g(A)\subseteq(-1,1)$이므로 $A\cap D=\varnothing$이다.
Urysohn 보조정리에 의해 $\psi(A)=\{1\}$, $\psi(D)=\{0\}$인 연속함수 $\psi:X\to[0,1]$을 잡자.
이제 $H(x)=\psi(x)G(x)$로 정의하면 $H$는 연속이고, $A$ 위에서 $H(a)=1\cdot g(a)=g(a)$이며, 모든 $x\in X$에서 $|H(x)|<1$이다($x\in D$이면 $H(x)=0$, $x\notin D$이면 $|G(x)|<1$이고 $|\psi(x)|\le 1$).
따라서 $F=\varphi^{-1}\circ H:X\to\mathbb R$는 원하는 연속확장이다.`,
      },
      {
        difficulty: 2,
        title: M`여가산 위상(Cocountable Topology)의 성질`,
        problem: M`비가산집합 $X$에 여가산 위상 $\mathcal T_c=\{U\subseteq X: U=\varnothing\text{ 또는 }X\setminus U\text{가 가산}\}$을 줄 때, (1) 수렴하는 수열을 특성화하고, (2) 제1가산·$T_1$·$T_2$ 여부를 판정하여라.`,
        answer: M`(1) 결국 상수인 수열(eventually constant)만 수렴; (2) $T_1$만 참, 제1가산·$T_2$ 모두 거짓`,
        solution: M`
(1) 수열 $(x_n)$이 $x$로 수렴한다고 하자. $C=\{x_n: x_n\ne x\}$는 가산집합이므로 $U=X\setminus C$는 $x$를 포함하는 열린집합이다. 수렴성에 의해 $N$이 존재하여 $n\ge N\implies x_n\in U$, 즉 $x_n=x$다. 따라서 결국 상수인 수열만 수렴한다.

(2) 한점집합의 여집합은 여가산이므로 $T_1$은 참이다. 비어있지 않은 두 열린집합의 교집합은 여집합이 가산이므로 비어있을 수 없어 $T_2$는 거짓이다.
만약 $x$에 가산 국소기저 $\{B_n\}$이 있다면 $\bigcap_{n=1}^\infty B_n$의 여집합 $\bigcup(X\setminus B_n)$은 가산이므로 비가산집합 $X$에는 $y\in(\bigcap B_n)\setminus\{x\}$가 존재한다. 그러면 $U=X\setminus\{y\}$는 $x$의 열린근방이지만 어떤 $B_n$도 $U$에 포함되지 않아 모순이다. 따라서 제1가산이 아니다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`정칙성($T_3$)의 유전성과 곱 보존성`,
        problem: M`정칙($T_3$) 공간의 임의의 부분공간과 정칙 공간들의 임의의 곱공간 $\prod_{\alpha\in J}X_\alpha$가 모두 정칙임을 증명하여라.`,
        solution: M`
**부분공간:** $Y\subseteq X$이고 $y\in Y$, $B\subseteq Y$가 $y\notin B$인 $Y$의 닫힌집합이라 하자. $B=\overline{B}\cap Y$이므로 $y\notin\overline{B}$다. $X$가 $T_3$이므로 서로소 열린집합 $U\ni y$, $V\supseteq\overline{B}$가 존재하고, $U\cap Y$와 $V\cap Y$가 $Y$에서 $y$와 $B$를 분리한다. ($T_1$도 자명히 유전.)

**임의의 곱공간:** $T_1$은 곱에서 보존된다($\{\mathbf x\}=\bigcap_\alpha\pi_\alpha^{-1}(\{x_\alpha\})$ 닫힘). 이제 $\mathbf x\in U$ ($U$ 열림)에 대해 $\mathbf x\in V\subseteq\overline{V}\subseteq U$인 열린집합 $V$를 찾자.
곱위상의 기저 원소 $\prod_\alpha U_\alpha$가 있어 $\mathbf x\in\prod_\alpha U_\alpha\subseteq U$이고 $U_\alpha\ne X_\alpha$인 지표집합 $F$는 유한하다.
각 $\alpha\in F$에 대해 $X_\alpha$가 정칙이므로 $x_\alpha\in V_\alpha\subseteq\overline{V_\alpha}\subseteq U_\alpha$인 열린집합 $V_\alpha$를 고르고, $\alpha\notin F$이면 $V_\alpha=X_\alpha$로 둔다.
$V=\prod_\alpha V_\alpha$라 하면 $V$는 $\mathbf x$의 열린근방이고, 곱공간의 폐포 성질 $\overline{\prod V_\alpha}=\prod\overline{V_\alpha}$에 의해 $\mathbf x\in V\subseteq\overline{V}=\prod\overline{V_\alpha}\subseteq\prod U_\alpha\subseteq U$다. 따라서 곱공간은 정칙이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Urysohn 보조정리의 역`,
        problem: M`$T_1$ 공간 $X$에서 임의의 서로소 닫힌집합 $A,B$에 대해 $f(A)=\{0\},\ f(B)=\{1\}$인 연속함수 $f:X\to[0,1]$가 존재하면 $X$는 정규($T_4$) 공간임을 증명하여라.`,
        solution: M`
임의의 서로소 닫힌집합 $A,B\subseteq X$에 대해 가정에 의해 $f(A)=\{0\},\ f(B)=\{1\}$인 연속함수 $f:X\to[0,1]$가 존재한다.
$[0,1]$에서 $[0,1/2)$과 $(1/2,1]$은 서로소인 열린집합이므로
$$U=f^{-1}([0,1/2)),\qquad V=f^{-1}((1/2,1])$$
은 $X$에서 서로소인 열린집합이고 $A\subseteq U$, $B\subseteq V$다. $X$가 $T_1$이므로 $X$는 정규($T_4$) 공간이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$K$-위상 $\mathbb R_K$: Hausdorff($T_2$)이나 정칙($T_3$)이 아닌 공간`,
        problem: M`$K=\{1/n:n\in\mathbb N\}$이라 하고, $\mathbb R$ 위에 기저 $\{(a,b)\}\cup\{(a,b)\setminus K\}$로 생성되는 $K$-위상 $\mathbb R_K$를 주자. $\mathbb R_K$가 Hausdorff이지만 정칙($T_3$)이 아님을 증명하여라.`,
        hint: M`$K$는 $\mathbb R_K$에서 닫힌집합이지만, $0\notin K$와 $K$를 서로소 열린집합으로 분리할 수 없다.`,
        solution: M`
**Hausdorff:** $\mathbb R_K$는 $\mathbb R$의 보통위상보다 세밀하므로, 보통위상에서 서로 다른 두 점을 분리하는 열린집합이 $\mathbb R_K$에서도 그대로 열려 있다. 따라서 $\mathbb R_K$는 Hausdorff다.

**정칙 아님:** $\mathbb R\setminus K=(-\infty,0)\cup((0,\infty)\setminus K)\cup((-1,1)\setminus K)$는 열려 있으므로 $K$는 $\mathbb R_K$의 닫힌집합이고 $0\notin K$다.
만약 $0\in U$, $K\subseteq V$인 서로소 열린집합 $U,V\in\mathcal T_K$가 있다고 가정하자. $0\in U$이므로 기저 원소 $(-a,a)\setminus K\subseteq U$ ($a>0$)가 존재한다.
$1/n<a$인 자연수 $n$을 하나 고르자. $1/n\in K\subseteq V$이므로 $1/n$을 포함하는 기저 원소 $B\subseteq V$가 존재한다. $1/n\in K$이므로 $B$는 $(c,d)\setminus K$ 꼴일 수 없고 반드시 보통 열린구간 $(c,d)$ ($c<1/n<d$)여야 한다.
이제 $z\in(\max(c,0),1/n)\setminus K$를 잡으면 $z\in(-a,a)\setminus K\subseteq U$이면서 동시에 $z\in(c,d)\subseteq V$이므로 $U\cap V\ne\varnothing$ — 모순! 따라서 $\mathbb R_K$는 정칙이 아니다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`정규공간의 유한 단위분할 (Partition of Unity)`,
        problem: M`정규($T_4$) 공간 $X$의 유한 열린덮개 $\{U_1,\dots,U_n\}$에 대해, 연속함수 $\phi_1,\dots,\phi_n:X\to[0,1]$이 존재하여 모든 $i$에서 $\operatorname{supp}(\phi_i)=\overline{\{x:\phi_i(x)>0\}}\subseteq U_i$이고 $\sum_{i=1}^n\phi_i(x)=1$임을 증명하여라.`,
        hint: M`먼저 덮개를 축소(shrinking lemma)해 $\overline{V_i}\subseteq U_i$인 열린덮개 $\{V_i\}$를 만들고 Urysohn 함수를 적용하자.`,
        solution: M`
**1단계 (축소 보조정리):** $A_1=X\setminus(U_2\cup\cdots\cup U_n)$은 닫힌집합이고 $A_1\subseteq U_1$이다. 정규성에 의해 $A_1\subseteq V_1\subseteq\overline{V_1}\subseteq U_1$인 열린집합 $V_1$을 잡으면 $\{V_1,U_2,\dots,U_n\}$도 $X$의 열린덮개다. 이를 $i=2,\dots,n$에 반복하면 $\overline{V_i}\subseteq U_i$인 열린덮개 $\{V_1,\dots,V_n\}$을 얻는다.
같은 과정을 한 번 더 적용해 $\overline{W_i}\subseteq V_i\subseteq\overline{V_i}\subseteq U_i$인 열린덮개 $\{W_1,\dots,W_n\}$을 잡는다.

**2단계 (단위분할 구성):** 각 $i$에 대해 서로소 닫힌집합 $\overline{W_i}$와 $X\setminus V_i$를 분리하는 Urysohn 함수 $\psi_i:X\to[0,1]$ ($\psi_i(\overline{W_i})=\{1\}$, $\psi_i(X\setminus V_i)=\{0\}$)을 구한다.
$\{x:\psi_i(x)>0\}\subseteq V_i$이므로 $\operatorname{supp}(\psi_i)\subseteq\overline{V_i}\subseteq U_i$다. 또한 $\{W_i\}$가 $X$를 덮으므로 모든 $x\in X$에서 $\Psi(x)=\sum_{i=1}^n\psi_i(x)\ge 1>0$이다.
따라서 $\phi_i(x)=\dfrac{\psi_i(x)}{\Psi(x)}$로 정의하면 각 $\phi_i:X\to[0,1]$은 연속이고 $\operatorname{supp}(\phi_i)=\operatorname{supp}(\psi_i)\subseteq U_i$이며 $\sum_{i=1}^n\phi_i(x)=1$이다.`,
      },
    ],
  },

  // ==================================================================
  // 4. 콤팩트성 심화, 국소콤팩트와 Tychonoff 정리
  // ==================================================================
  {
    id: 'u-tychonoff',
    title: '콤팩트성 심화, 국소콤팩트와 Tychonoff 정리',
    summary: '콤팩트·극한점 콤팩트·수열 콤팩트의 관계, Lebesgue 수 보조정리, 튜브 보조정리와 유한곱 콤팩트성, 국소콤팩트와 1점 콤팩트화, 유한교차성질(FIP)과 Tychonoff 정리.',
    easy: M`거리공간에서는 "열린 덮개가 유한해진다"(콤팩트)와 "수열이 수렴 부분수열을 가진다"(수열 콤팩트)가 똑같다. 일반 위상공간으로 나오면 이 개념들이 미묘하게 갈라지고, 곱공간·무한곱의 콤팩트성을 다루는 강력한 도구들이 필요해진다.

- **튜브 보조정리:** 콤팩트 기둥 $\{x_0\}\times Y$를 덮는 열린집합은 반드시 그 기둥을 통째로 감싸는 "얇은 튜브" $W\times Y$를 품는다. 이것이 유한곱 콤팩트성 증명의 엔진이다.
- **1점 콤팩트화(Alexandroff):** $\mathbb R^2$처럼 콤팩트가 아닌 공간에 "무한대 점 $\infty$" 딱 하나를 찍어 주머니 입구를 묶어 버리면 구면 $S^2$ 같은 콤팩트 공간이 된다.
- **Tychonoff 정리:** 콤팩트 공간들을 **비가산 개를 포함해 아무리 많이 곱해도** 곱위상에서는 여전히 콤팩트다! 일반위상수학에서 가장 강력하고 깊은 정리이며, 실제로 집합론의 **선택공리(AC)**와 동치다.`,
    concept: M`
**콤팩트성의 세 변형.**
- **콤팩트(Compact):** 모든 열린덮개가 유한 부분덮개를 가진다.
- **극한점 콤팩트(Limit point compact):** 모든 무한 부분집합이 적어도 하나의 극한점을 가진다.
- **수열 콤팩트(Sequentially compact):** 모든 수열이 수렴하는 부분수열을 가진다.

일반 위상공간에서는 **콤팩트 $\implies$ 극한점 콤팩트**만 성립하며(수열 콤팩트와 콤팩트는 서로 함의하지 않음), **거리공간에서는 세 개념이 모두 동치**이며 **완비(complete) + 완전유계(totally bounded)**와도 동치다.

**Lebesgue 수 보조정리(Lebesgue Number Lemma).** 콤팩트 거리공간 $(X,d)$의 임의의 열린덮개 $\mathcal U$에 대해 양수 $\delta>0$ (**Lebesgue 수**)가 존재하여, 지름 $\operatorname{diam}(A)<\delta$인 모든 부분집합 $A\subseteq X$가 어떤 $U\in\mathcal U$에 포함된다. (이로부터 콤팩트 거리공간 위 연속함수의 균등연속성이 즉각 나온다.)

**튜브 보조정리(Tube Lemma)와 유한곱.** $X,Y$가 위상공간이고 $Y$가 콤팩트일 때, 한 조각 $\{x_0\}\times Y$를 포함하는 열린집합 $N\subseteq X\times Y$가 있으면 $x_0$의 열린근방 $W\subseteq X$가 존재하여 $W\times Y\subseteq N$이다. 이로부터 **유한 개의 콤팩트 공간의 곱은 콤팩트**다.

**국소콤팩트성과 1점 콤팩트화(Alexandroff Compactification).**
- **국소콤팩트(Locally compact):** 각 점 $x\in X$가 어떤 콤팩트 부분집합 $C$의 내부에 포함된다($x\in U\subseteq C$, $U$ 열림). Hausdorff 공간에서는 이는 모든 열린근방 $V\ni x$ 안에 $x\in U\subseteq\overline{U}\subseteq V$이고 $\overline{U}$가 콤팩트인 열린근방 $U$가 존재하는 것과 동치다.
- **1점 콤팩트화:** 콤팩트가 아닌 공간 $X$에 새 점 $\infty\notin X$를 붙여 $X^*=X\cup\{\infty\}$라 하고, 열린집합을 (i) $X$의 열린집합들과 (ii) $X^*\setminus C$ ($C\subseteq X$는 콤팩트 닫힌집합)로 정의한다.
- $X^*$는 항상 콤팩트이고 $X$를 조밀 열린 부분공간으로 포함하며, **$X^*$가 Hausdorff일 필요충분조건은 $X$가 국소콤팩트 Hausdorff인 것**이다. 대표 예: $(\mathbb R^n)^*\cong S^n$.

**유한교차성질(FIP: Finite Intersection Property).** 부분집합족 $\mathcal C$의 임의의 유한 부분족의 교집합이 비어있지 않으면 $\mathcal C$가 FIP를 가진다고 한다. 드 모르간 법칙에 의해
$$X\text{가 콤팩트}\iff\text{FIP를 갖는 모든 닫힌집합족 }\mathcal C\text{에 대해 }\bigcap_{C\in\mathcal C}C\ne\varnothing.$$

**Tychonoff 정리.** 콤팩트 위상공간들의 임의의 족 $\{X_\alpha\}_{\alpha\in J}$에 대해 곱공간 $\prod_{\alpha\in J}X_\alpha$는 **곱위상**에서 콤팩트이다. (상자위상에서는 거짓이다.) 증명에는 Zorn의 보조정리(선택공리)가 본질적으로 사용된다.
`,
    proofs: [
      {
        title: 'Lebesgue 수 보조정리',
        statement: M`콤팩트 거리공간 $(X,d)$의 임의의 열린덮개 $\mathcal U$에 대해 $\delta>0$가 존재하여, $\operatorname{diam}(A)<\delta$인 모든 부분집합 $A\subseteq X$가 어떤 $U\in\mathcal U$에 포함된다.`,
        proof: M`
$X\in\mathcal U$이면 임의의 $\delta>0$이 성립한다. 그렇지 않다고 하자.
$X$가 콤팩트이므로 $\mathcal U$에서 유한 부분덮개 $\{U_1,\dots,U_n\}$을 뽑는다. 각 $i=1,\dots,n$에 대해 $C_i=X\setminus U_i$는 비어있지 않은 닫힌집합이다. 함수 $f:X\to\mathbb R$을
$$f(x)=\frac1n\sum_{i=1}^n d(x,C_i)$$
로 정의하자.
1. 각 $x\mapsto d(x,C_i)$가 연속이므로 $f$는 연속이다.
2. 임의의 $x\in X$에 대해 $x\in U_k$인 $k$가 있고, $U_k$가 열려 있으므로 $B(x,\varepsilon)\subseteq U_k$인 $\varepsilon>0$이 존재한다. 그러면 $d(x,C_k)\ge\varepsilon>0$이므로 $f(x)\ge\frac{\varepsilon}{n}>0$이다.
3. $X$가 콤팩트이므로 $f$는 최솟값 $\delta=\min_{x\in X}f(x)>0$을 달성한다.

이제 $\operatorname{diam}(A)<\delta$인 비어있지 않은 $A\subseteq X$를 잡자. 한 점 $x_0\in A$를 고르면 $A\subseteq B(x_0,\delta)$다. 평균 $f(x_0)\ge\delta$이므로 어떤 $m\in\{1,\dots,n\}$에 대해 $d(x_0,C_m)\ge\delta$여야 한다. 따라서 $A\subseteq B(x_0,\delta)\subseteq X\setminus C_m=U_m$이다.`,
      },
      {
        title: '튜브 보조정리와 유한곱 콤팩트성',
        statement: M`(1) $Y$가 콤팩트이고 $\{x_0\}\times Y\subseteq N$ ($N$ 열림)이면 $x_0\in W$인 열린집합 $W\subseteq X$가 있어 $W\times Y\subseteq N$이다. (2) $X,Y$가 콤팩트이면 $X\times Y$도 콤팩트다.`,
        proof: M`
**(1) 튜브 보조정리:** 각 $y\in Y$에 대해 $(x_0,y)\in N$이므로 곱위상의 기저 원소 $U_y\times V_y$가 존재하여 $(x_0,y)\in U_y\times V_y\subseteq N$이다.
$\{V_y\}_{y\in Y}$는 콤팩트 공간 $Y$의 열린덮개이므로 유한 부분덮개 $V_{y_1},\dots,V_{y_n}$을 뽑는다. 이제
$$W=\bigcap_{i=1}^n U_{y_i}$$
라 두면 $W$는 $x_0$를 포함하는 열린집합이다(유한 교집합). 임의의 $(x,y)\in W\times Y$에 대해 $y\in V_{y_k}$인 $k$가 있고 $x\in W\subseteq U_{y_k}$이므로 $(x,y)\in U_{y_k}\times V_{y_k}\subseteq N$. 따라서 $W\times Y\subseteq N$.

**(2) 유한곱 콤팩트성:** $\mathcal A$가 $X\times Y$의 열린덮개라 하자. 각 $x\in X$에 대해 조각 $\{x\}\times Y\cong Y$는 콤팩트이므로 $\mathcal A$의 유한 개 원소 $A_{x,1},\dots,A_{x,m_x}$로 덮인다.
$N_x=\bigcup_{j=1}^{m_x}A_{x,j}$는 $\{x\}\times Y$를 포함하는 열린집합이므로 튜브 보조정리에 의해 $x\in W_x$이고 $W_x\times Y\subseteq N_x$인 열린집합 $W_x\subseteq X$가 존재한다.
$\{W_x\}_{x\in X}$는 콤팩트 공간 $X$의 열린덮개이므로 유한 부분덮개 $W_{x_1},\dots,W_{x_r}$을 가진다. 그러면 $X\times Y=\bigcup_{i=1}^r(W_{x_i}\times Y)\subseteq\bigcup_{i=1}^r N_{x_i}$이므로, $N_{x_1},\dots,N_{x_r}$을 이루는 유한 개의 $\mathcal A$ 원소들이 $X\times Y$ 전체를 덮는다.`,
      },
      {
        title: '유한교차성질(FIP) 동치와 1점 콤팩트화의 Hausdorff 조건',
        statement: M`(1) $X$가 콤팩트 $\iff$ FIP를 갖는 모든 닫힌집합족 $\mathcal C$에 대해 $\bigcap\mathcal C\ne\varnothing$. (2) 1점 콤팩트화 $X^*=X\cup\{\infty\}$는 항상 콤팩트이며, $X^*$가 Hausdorff $\iff X$가 국소콤팩트 Hausdorff다.`,
        proof: M`
**(1)** 열린집합족 $\mathcal U$와 닫힌집합족 $\mathcal C=\{X\setminus U:U\in\mathcal U\}$는 드 모르간 법칙으로 일대일 대응한다:
$$\bigcup_{U\in\mathcal U}U=X\iff\bigcap_{C\in\mathcal C}C=\varnothing,\qquad \bigcup_{i=1}^n U_i=X\iff\bigcap_{i=1}^n C_i=\varnothing.$$
따라서 "모든 열린덮개가 유한 부분덮개를 가진다"의 대우 명제가 정확히 "교집합이 공집합인 닫힌집합족은 유한 교집합이 공집합인 부분족을 가진다", 즉 "FIP를 갖는 닫힌집합족은 교집합이 비어있지 않다"와 동치다.

**(2) $X^*$의 콤팩트성:** $\mathcal U$가 $X^*$의 열린덮개이면 $\infty\in U_0\in\mathcal U$인 $U_0$가 있다. 정의상 $C=X^*\setminus U_0$는 $X$의 콤팩트 닫힌부분집합이므로 $\mathcal U$의 유한 개 원소 $U_1,\dots,U_n$이 $C$를 덮는다. 그러면 $\{U_0,U_1,\dots,U_n\}$이 $X^*$의 유한 부분덮개다.

**Hausdorff 조건:** ($\Rightarrow$) $X^*$가 Hausdorff이면 부분공간 $X$도 Hausdorff다. 임의의 $x\in X$에 대해 $x\ne\infty$이므로 서로소 열린집합 $U\ni x$, $V\ni\infty$가 존재한다. $C=X^*\setminus V$는 $X$의 콤팩트 닫힌집합이고 $x\in U\subseteq C$이므로 $X$는 국소콤팩트다.
($\Leftarrow$) $X$가 국소콤팩트 Hausdorff라 하자. 두 점 $x,y\in X$는 $X$의 열린집합으로 분리된다. $x\in X$와 $\infty$의 경우, 국소콤팩트성에 의해 $x\in U\subseteq C$인 열린집합 $U$와 콤팩트집합 $C\subseteq X$가 존재한다. $X$가 Hausdorff이므로 콤팩트집합 $C$는 $X$에서 닫혀 있고, 따라서 $V=X^*\setminus C$는 $\infty$의 열린근방이며 $U\cap V=\varnothing$이다.`,
      },
      {
        title: 'Tychonoff 정리 (FIP와 Zorn의 보조정리)',
        statement: M`콤팩트 공간들의 임의의 족 $\{X_\alpha\}_{\alpha\in J}$에 대해 곱공간 $X=\prod_{\alpha\in J}X_\alpha$는 곱위상에서 콤팩트이다.`,
        proof: M`
**1단계 (극대 FIP 족의 존재):** $X$의 닫힌부분집합족 $\mathcal A$가 FIP를 가진다고 하자. $\mathcal A$를 포함하는 $X$의 모든 (닫혀 있지 않아도 되는) FIP 부분집합족들의 모임 $\mathfrak F$에 포함관계 $\subseteq$로 부분순서를 준다.
$\mathfrak F$ 안의 임의의 전순서 사슬 $\{\mathcal D_\lambda\}$의 합집합 $\bigcup_\lambda\mathcal D_\lambda$는 여전히 FIP를 가지므로(유한 개 원소는 하나의 $\mathcal D_\lambda$에 모두 들어간다) 상계가 된다. Zorn의 보조정리에 의해 $\mathcal A$를 포함하는 **극대 FIP 족 $\mathcal D$**가 존재한다.

**2단계 ($\mathcal D$의 닫힘 성질):** 극대성에 의해 (i) $\mathcal D$는 유한 교집합에 닫혀 있고, (ii) $B\subseteq X$가 모든 $D\in\mathcal D$와 만나면 $B\in\mathcal D$다($\mathcal D\cup\{B\}$의 유한 교집합이 모두 비어있지 않기 때문).

**3단계 (좌표별 극한점 구성):** 각 $\alpha\in J$에 대해 $\{\overline{\pi_\alpha(D)}: D\in\mathcal D\}$는 $X_\alpha$의 FIP 닫힌집합족이다. $X_\alpha$가 콤팩트이므로 $x_\alpha\in\bigcap_{D\in\mathcal D}\overline{\pi_\alpha(D)}$인 점 $x_\alpha\in X_\alpha$를 (선택공리로) 하나씩 고르고 $\mathbf x=(x_\alpha)_{\alpha\in J}\in X$라 하자.

**4단계 ($\mathbf x\in\bigcap_{A\in\mathcal A}A$ 확인):** 임의의 $\alpha\in J$와 $x_\alpha$의 열린근방 $U_\alpha\subseteq X_\alpha$에 대해, $x_\alpha\in\overline{\pi_\alpha(D)}$이므로 모든 $D\in\mathcal D$에 대해 $U_\alpha\cap\pi_\alpha(D)\ne\varnothing$, 즉 $\pi_\alpha^{-1}(U_\alpha)\cap D\ne\varnothing$이다.
2단계 (ii)에 의해 $\pi_\alpha^{-1}(U_\alpha)\in\mathcal D$이고, 2단계 (i)에 의해 $\mathbf x$를 포함하는 임의의 곱위상 기저 원소 $B=\bigcap_{i=1}^n\pi_{\alpha_i}^{-1}(U_{\alpha_i})$도 $\mathcal D$에 속한다.
$\mathcal D$가 FIP를 가지므로 $B$는 모든 $D\in\mathcal D$와 만나고, 따라서 $\mathbf x\in\overline{D}$이다. 특히 $\mathcal A\subseteq\mathcal D$의 원소들은 닫힌집합이므로 $\mathbf x\in\bigcap_{A\in\mathcal A}\overline{A}=\bigcap_{A\in\mathcal A}A\ne\varnothing$이다. FIP 특성화에 의해 $X$는 콤팩트다.`,
      },
    ],
    examples: [
      {
        title: M`$\mathbb R^n$과 $(0,1)$의 1점 콤팩트화`,
        problem: M`(1) $(\mathbb R^n)^*\cong S^n$, (2) $(0,1)^*\cong S^1$임을 보여라.`,
        solution: M`
(1) 북극 $N=(0,\dots,0,1)\in S^n\subseteq\mathbb R^{n+1}$에 대해 구면사영 $\varphi:S^n\setminus\{N\}\to\mathbb R^n$은 위상동형이다. 역함수 $\varphi^{-1}:\mathbb R^n\to S^n\setminus\{N\}$을 $f(\infty)=N$으로 확장해 $f:(\mathbb R^n)^*\to S^n$을 정의하자.
$f$는 전단사이고 $f$가 연속임을 보이면 된다(콤팩트 $\to$ Hausdorff 연속 전단사는 위상동형):
- $N\notin V$인 $S^n$의 열린집합 $V$는 $S^n\setminus\{N\}$에서 열려 있으므로 $f^{-1}(V)=\varphi(V)$는 $\mathbb R^n$에서 열려 있다.
- $N\in V$인 $S^n$의 열린집합 $V$에 대해 $S^n\setminus V$는 $S^n\setminus\{N\}$의 콤팩트 부분집합이므로 $C=\varphi(S^n\setminus V)$는 $\mathbb R^n$의 콤팩트 닫힌집합이다. 따라서 $f^{-1}(V)=(\mathbb R^n)^*\setminus C$는 $(\mathbb R^n)^*$에서 열려 있다.
고로 $(\mathbb R^n)^*\cong S^n$.

(2) $(0,1)\cong\mathbb R$이므로 1점 콤팩트화의 유일성(위상동형인 공간의 1점 콤팩트화는 위상동형)에 의해 $(0,1)^*\cong\mathbb R^*\cong S^1$이다. (참고: $(0,1)$에 두 점을 붙여 콤팩트화한 $[0,1]$은 2점 콤팩트화다.)`,
      },
      {
        title: '튜브 보조정리에서 콤팩트성이 빠지면 실패한다',
        problem: M`$X=Y=\mathbb R$에서 $N=\{(x,y)\in\mathbb R^2: |xy|<1\}$은 $\{0\}\times\mathbb R$을 포함하는 열린집합이지만, 어떤 $\varepsilon>0$에 대해서도 $(-\varepsilon,\varepsilon)\times\mathbb R\subseteq N$이 성립하지 않음을 보여라.`,
        solution: M`
$g(x,y)=|xy|$는 연속이므로 $N=g^{-1}([0,1))$은 열린집합이고, $x=0$이면 $|0\cdot y|=0<1$이므로 $\{0\}\times\mathbb R\subseteq N$이다.
그러나 임의의 $\varepsilon>0$에 대해 $x=\frac\varepsilon2\in(-\varepsilon,\varepsilon)$과 $y=\frac{4}{\varepsilon}\in\mathbb R$을 잡으면 $|xy|=2\ge 1$이므로 $(x,y)\notin N$이다.
$\mathbb R$이 콤팩트가 아니기 때문에 각 $y$마다 잡히는 폭 $\delta_y$가 $|y|\to\infty$일 때 $0$으로 쪼그라들어 양의 하한을 가질 수 없다.`,
      },
      {
        title: '칸토어 공간과 힐베르트 큐브의 콤팩트성 vs 상자위상',
        problem: M`Tychonoff 정리를 이용해 (1) 칸토어 공간 $\{0,1\}^{\mathbb N}$과 힐베르트 큐브 $[0,1]^\omega$가 곱위상에서 콤팩트임을 확인하고, (2) $[0,1]^\omega$에 상자위상을 주면 콤팩트가 아님을 보여라.`,
        solution: M`
(1) 유한 이산공간 $\{0,1\}$과 닫힌구간 $[0,1]$은 모두 콤팩트다. Tychonoff 정리에 의해 가산곱 $\{0,1\}^{\mathbb N}$과 $[0,1]^\omega$는 곱위상에서 콤팩트다. (참고: $\{0,1\}^{\mathbb N}$은 삼진 칸토어 집합과 위상동형이다.)

(2) $[0,1]^\omega$에 상자위상을 주자. 각 $n\ge 1$에 대해 $x^{(n)}=(0,\dots,0,1,0,\dots)$ ($n$번째만 $1$)로 이루어진 무한집합 $A=\{x^{(n)}:n\ge 1\}$을 보자. 임의의 점 $\mathbf y=(y_1,y_2,\dots)\in[0,1]^\omega$에 대해, $U_n=[0,1]\setminus\{1\}=[0,1)$ (만약 $y_n<1$) 또는 $U_n=(\frac12,1]$ (만약 $y_n=1$)으로 잡고 $U=\prod_{n=1}^\infty U_n$을 만들자.
만약 $y_k=1$인 $k$가 $2$개 이상이면 $U$는 $A$의 어떤 점도 포함하지 않고, $y_k=1$인 $k$가 $1$개 이하이면 $U$는 많아야 $x^{(k)}$ 하나만 포함한다. 즉 $A$는 극한점을 전혀 갖지 않으므로 극한점 콤팩트가 아니며, 따라서 상자위상에서 콤팩트가 아니다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`국소콤팩트 판정과 1점 콤팩트화`,
        problem: M`(1) $(0,1]$, $\mathbb Z$, $\mathbb Q$, $\mathbb R^2$ 중 국소콤팩트인 공간을 모두 고르고, (2) 이산공간 $\mathbb N$의 1점 콤팩트화 $\mathbb N^*$이 $\mathbb R$의 부분공간 $\{0\}\cup\{1/n:n\in\mathbb N\}$과 위상동형임을 확인하여라.`,
        answer: M`(1) $(0,1],\ \mathbb Z,\ \mathbb R^2$는 국소콤팩트, $\mathbb Q$는 아님; (2) $f(n)=1/n,\ f(\infty)=0$이 위상동형`,
        solution: M`
(1) $(0,1]$의 각 점 $x$는 닫힌구간 $[x/2,1]\subseteq(0,1]$이라는 콤팩트 근방을 가진다. $\mathbb Z$는 이산공간이므로 $\{n\}$이 콤팩트 열린근방. $\mathbb R^2$는 닫힌 공 $\overline{B}(x,1)$이 콤팩트 근방.
반면 $\mathbb Q$는 임의의 $q\in\mathbb Q$의 열린근방이 $(q-\varepsilon,q+\varepsilon)\cap\mathbb Q$를 포함하고, 그 안에 무리수로 수렴하는 유리수열이 있어 어떤 콤팩트 부분집합도 내부를 가질 수 없다(국소콤팩트 아님).

(2) $K=\{0\}\cup\{1/n:n\in\mathbb N\}$은 $\mathbb R$의 콤팩트 Hausdorff 부분공간이다. $f:\mathbb N^*\to K$를 $f(n)=1/n$, $f(\infty)=0$으로 두면 전단사다. $\mathbb N^*$에서 $\infty$의 열린근방은 유한집합을 뺀 여집합($\mathbb N$의 콤팩트 집합은 유한집합뿐)이고, $K$에서 $0$의 열린근방도 유한 개의 $1/n$을 뺀 여집합이므로 $f$는 위상동형이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`콤팩트 $\to$ Hausdorff 연속 전단사는 위상동형`,
        problem: M`$X$가 콤팩트이고 $Y$가 Hausdorff일 때, 연속 전단사 $f:X\to Y$는 반드시 위상동형임을 증명하여라.`,
        solution: M`
$f^{-1}$이 연속임을 보이기 위해, 임의의 닫힌집합 $F\subseteq X$에 대해 $f(F)$가 $Y$에서 닫힌집합임을 보이면 충분하다($f$가 닫힌사상).
$F$는 콤팩트 공간 $X$의 닫힌 부분집합이므로 콤팩트다. $f$가 연속이므로 $f(F)$는 $Y$의 콤팩트 부분집합이다. $Y$가 Hausdorff이므로 콤팩트 부분집합 $f(F)$는 반드시 $Y$에서 닫힌집합이다. 따라서 $f$는 닫힌 전단사 연속사상, 즉 위상동형이다.`,
      },
      {
        difficulty: 1,
        title: M`열린덮개의 최대 Lebesgue 수 계산`,
        problem: M`콤팩트 거리공간 $[0,1]$ (보통거리)의 열린덮개 $\mathcal U=\{[0,2/3),\ (1/3,1]\}$에 대해, Lebesgue 수의 상한(최대 가능한 $\delta$)을 구하여라.`,
        answer: M`$\delta=\dfrac13$`,
        solution: M`
$\operatorname{diam}(A)<\frac13$인 임의의 비어있지 않은 $A\subseteq[0,1]$를 보자.
만약 $A\not\subseteq[0,2/3)$이면 $b\in A$가 있어 $b\ge 2/3$이다. 그러면 모든 $x\in A$에 대해 $|b-x|\le\operatorname{diam}(A)<\frac13$이므로 $x>b-\frac13\ge\frac13$, 즉 $A\subseteq(1/3,1]$이다. 따라서 $\delta=\frac13$은 Lebesgue 수다.
반면 임의의 $\delta>\frac13$에 대해 $A=[\frac13,\frac23]$은 $\operatorname{diam}(A)=\frac13<\delta$이지만 $[0,2/3)$에도 $(1/3,1]$에도 포함되지 않는다. 따라서 최대 Lebesgue 수는 $\frac13$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`콤팩트 $\implies$ 극한점 콤팩트`,
        problem: M`콤팩트 위상공간 $X$는 극한점 콤팩트임을 증명하여라.`,
        solution: M`
대우를 증명하자: 무한 부분집합 $A\subseteq X$가 극한점을 하나도 갖지 않는다고 가정하자.
1. $A'=\varnothing$이므로 $\overline{A}=A\cup A'=A$, 즉 $A$는 닫힌집합이다.
2. 임의의 $a\in A$에 대해 $a\notin A'$이므로 $(U_a\setminus\{a\})\cap A=\varnothing$, 즉 $U_a\cap A=\{a\}$인 열린근방 $U_a\ni a$가 존재한다.
이제 모임 $\mathcal U=\{X\setminus A\}\cup\{U_a:a\in A\}$는 $X$의 열린덮개다. 각 점 $a\in A$는 오직 $U_a$에만 속하므로 $\mathcal U$에서 $U_a$를 하나라도 빼면 $a$가 덮이지 않는다. $A$가 무한집합이므로 $\mathcal U$는 유한 부분덮개를 갖지 않아 $X$의 콤팩트성에 모순이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`거리공간에서 완비 + 완전유계 $\iff$ 수열 콤팩트`,
        problem: M`거리공간 $(X,d)$가 수열 콤팩트일 필요충분조건은 $X$가 완비(complete)이고 완전유계(totally bounded)인 것임을 증명하여라.`,
        hint: M`($\Leftarrow$) 반지름 $1/k$ 유한 덮개를 반복 선택해 코시 부분수열을 추출하자.`,
        solution: M`
**($\Rightarrow$):**
- **완비성:** 코시 수열 $(x_n)$은 수열 콤팩트성에 의해 수렴하는 부분수열 $x_{n_k}\to x$를 가진다. 코시 수열이 수렴 부분수열을 가지면 원래 수열 전체도 $x$로 수렴한다.
- **완전유계:** 어떤 $\varepsilon>0$에 대해 유한 개의 $\varepsilon$-공으로 덮이지 않는다고 가정하자. $x_1\in X$를 고르고, 귀납적으로 $x_{n+1}\in X\setminus\bigcup_{k=1}^n B(x_k,\varepsilon)$을 고르면 $i\ne j\implies d(x_i,x_j)\ge\varepsilon$인 수열 $(x_n)$을 얻는다. 어떤 부분수열도 코시가 아니므로 수렴할 수 없어 모순이다.

**($\Leftarrow$):** 임의의 수열 $(x_n)$이 주어졌다 하자.
- $k=1$: 완전유계이므로 유한 개의 반지름 $1$ 공들이 $X$를 덮고, 그중 하나 $B_1$에 무한히 많은 항이 속한다. 그 첨자 집합을 $I_1$이라 하자.
- 귀납적으로 $I_{k-1}$의 항들을 반지름 $1/k$인 유한 개의 공으로 덮으면 무한히 많은 항을 담는 공 $B_k$가 있고 첨자 부분집합 $I_k\subseteq I_{k-1}$을 얻는다.
이제 $n_1\in I_1$, $n_2\in I_2$ ($n_2>n_1$), ..., $n_k\in I_k$ ($n_k>n_{k-1}$)을 고르자. $j\ge i\ge k$이면 $x_{n_i},x_{n_j}\in B_k$이므로 $d(x_{n_i},x_{n_j})<\frac2k$. 따라서 $(x_{n_k})$는 코시 수열이고, 완비성에 의해 $X$ 안의 점으로 수렴한다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`콤팩트 거리공간의 등거리 자기사상은 전사다`,
        problem: M`콤팩트 거리공간 $(X,d)$에서 $f:X\to X$가 등거리사상(모든 $x,y$에 대해 $d(f(x),f(y))=d(x,y)$)이면 $f$는 반드시 전사임을 증명하여라.`,
        hint: M`$y\notin f(X)$라 가정하고 궤도 $y, f(y), f^2(y),\dots$ 사이의 거리를 계산하자.`,
        solution: M`
$f$는 등거리사상이므로 연속이고 단사다. $X$가 콤팩트이므로 $f(X)$도 콤팩트, 따라서 닫힌집합이다.
만약 $y\in X\setminus f(X)$가 존재한다고 가정하자. $f(X)$가 닫혀 있으므로 $r=d(y,f(X))>0$이다.
수열 $y_0=y$, $y_n=f^n(y)$ ($n\ge 1$)을 정의하자. 임의의 $m>n\ge 0$에 대해 등거리 성질을 $n$번 반복 적용하면
$$d(y_m,y_n)=d(f^n(y_{m-n}),f^n(y))=d(y_{m-n},y).$$
그런데 $m-n\ge 1$이므로 $y_{m-n}=f(y_{m-n-1})\in f(X)$이고, 따라서 $d(y_m,y_n)\ge d(y,f(X))=r>0$이다.
이 수열 $(y_n)$은 서로 다른 두 항의 거리가 항상 $r$ 이상이므로 수렴하는 부분수열을 가질 수 없어 $X$의 콤팩트성(수열 콤팩트성)에 모순이다. 따라서 $f(X)=X$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`국소콤팩트 Hausdorff 공간은 정칙($T_3$)이다`,
        problem: M`국소콤팩트 Hausdorff 공간 $X$는 정칙($T_3$) 공간임을 1점 콤팩트화를 이용해 증명하여라.`,
        solution: M`
$X$가 이미 콤팩트이면 콤팩트 Hausdorff $\implies$ 정규($T_4$) $\implies$ 정칙($T_3$)이다.
$X$가 콤팩트가 아니면 1점 콤팩트화 $X^*=X\cup\{\infty\}$를 생각한다. $X$가 국소콤팩트 Hausdorff이므로 $X^*$는 콤팩트 Hausdorff 공간이고, 따라서 정규($T_4$), 특히 정칙($T_3$)이다.
정칙성은 임의의 부분공간에 유전되므로, $X^*$의 부분공간인 $X$ 역시 정칙($T_3$)이다.`,
      },
      {
        difficulty: 2,
        title: M`극한점 콤팩트이지만 콤팩트가 아닌 공간`,
        problem: M`$Y=\{0,1\}$에 비이산위상을 주고 $\mathbb N$에 이산위상을 줄 때, 곱공간 $X=\mathbb N\times Y$가 (1) 콤팩트인지, (2) 극한점 콤팩트인지, (3) 수열 콤팩트인지 각각 판정하여라.`,
        answer: M`(1) 콤팩트 아님, (2) 극한점 콤팩트 참, (3) 수열 콤팩트 거짓`,
        solution: M`
$X$의 열린집합들은 $\{n\}\times Y$들의 합집합 꼴뿐이다.
(1) **콤팩트 아님:** $\{\{n\}\times Y: n\in\mathbb N\}$은 서로소인 무한 열린덮개이므로 유한 부분덮개가 없다.
(2) **극한점 콤팩트 참:** 임의의 비어있지 않은 부분집합 $A\subseteq X$에서 한 점 $(n,0)\in A$ (또는 $(n,1)\in A$)를 잡으면, 다른 점 $(n,1)$ (또는 $(n,0)$)의 최소 열린근방은 $\{n\}\times Y$이므로 $(n,1)$은 $A$의 극한점이다! 즉 모든 비어있지 않은 부분집합이 극한점을 가진다.
(3) **수열 콤팩트 거짓:** 수열 $x_n=(n,0)$은 어떤 점 $(m,y)$의 열린근방 $\{m\}\times Y$에도 많아야 $1$개 항만 들어가므로 수렴하는 부분수열이 존재하지 않는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`일반화된 튜브 보조정리 (Wallace 정리)`,
        problem: M`$A\subseteq X$, $B\subseteq Y$가 각각 콤팩트 부분공간이고 $N\subseteq X\times Y$가 $A\times B\subseteq N$인 열린집합이면, $A\subseteq U$, $B\subseteq V$인 열린집합 $U\subseteq X,\ V\subseteq Y$가 존재하여 $U\times V\subseteq N$임을 증명하여라.`,
        hint: M`각 $a\in A$에 대해 튜브 보조정리를 적용한 뒤 $A$의 콤팩트성을 쓰자.`,
        solution: M`
각 $a\in A$에 대해 $\{a\}\times B\subseteq N$이고 $B$가 콤팩트이므로, 튜브 보조정리(또는 $B$의 유한 덮개)에 의해 $a\in U_a$ (열림)와 $B\subseteq V_a$ (열림)가 존재하여 $U_a\times V_a\subseteq N$이다.
(자세히: 각 $b\in B$마다 $(a,b)\in U_{a,b}\times V_{a,b}\subseteq N$을 잡고 $B$의 유한 부분덮개 $V_{a,b_1},\dots,V_{a,b_k}$를 택해 $U_a=\bigcap U_{a,b_i}$, $V_a=\bigcup V_{a,b_i}$라 두면 된다.)

이제 $\{U_a\}_{a\in A}$는 콤팩트 집합 $A$의 열린덮개이므로 유한 부분덮개 $U_{a_1},\dots,U_{a_m}$을 택하자.
$$U=\bigcup_{j=1}^m U_{a_j},\qquad V=\bigcap_{j=1}^m V_{a_j}$$
로 두면 $U,V$는 각각 $A,B$를 포함하는 열린집합이고, 임의의 $(x,y)\in U\times V$에 대해 $x\in U_{a_j}$인 $j$가 있으며 $y\in V\subseteq V_{a_j}$이므로 $(x,y)\in U_{a_j}\times V_{a_j}\subseteq N$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`콤팩트 인자의 사영은 닫힌사상이다`,
        problem: M`$Y$가 콤팩트 위상공간일 때, 제1사영 $\pi_1:X\times Y\to X$가 닫힌사상(닫힌집합의 상이 닫힘)임을 튜브 보조정리로 증명하여라.`,
        solution: M`
$C\subseteq X\times Y$가 닫힌집합이라 하자. $\pi_1(C)$가 $X$에서 닫혀 있음을 보이기 위해 여집합 $X\setminus\pi_1(C)$가 열려 있음을 보이자.
$x_0\in X\setminus\pi_1(C)$를 잡으면 모든 $y\in Y$에 대해 $(x_0,y)\notin C$, 즉 $\{x_0\}\times Y\subseteq(X\times Y)\setminus C$다.
$N=(X\times Y)\setminus C$는 열린집합이고 $Y$가 콤팩트이므로 튜브 보조정리에 의해 $x_0$의 열린근방 $W\subseteq X$가 존재하여 $W\times Y\subseteq N=(X\times Y)\setminus C$다.
이는 $(W\times Y)\cap C=\varnothing$, 즉 $W\cap\pi_1(C)=\varnothing$을 뜻하므로 $x_0\in W\subseteq X\setminus\pi_1(C)$다. 따라서 $\pi_1(C)$는 닫힌집합이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`위상적 닫힌 그래프 정리`,
        problem: M`$Y$가 콤팩트 Hausdorff 공간일 때, 함수 $f:X\to Y$가 연속일 필요충분조건은 그래프 $\Gamma_f=\{(x,f(x)):x\in X\}$가 $X\times Y$에서 닫힌집합인 것임을 증명하여라.`,
        hint: M`($\Leftarrow$) $F\subseteq Y$가 닫힌집합일 때 $f^{-1}(F)=\pi_1(\Gamma_f\cap(X\times F))$이고 $\pi_1$은 닫힌사상이다.`,
        solution: M`
**($\Rightarrow$):** $f$가 연속이고 $Y$가 Hausdorff라 하자. $h:X\times Y\to Y\times Y$를 $h(x,y)=(f(x),y)$로 정의하면 연속이고 $\Gamma_f=h^{-1}(\Delta_Y)$다. $Y$가 Hausdorff이므로 대각선 $\Delta_Y$가 닫혀 있고 따라서 $\Gamma_f$는 닫힌집합이다. (이 방향에는 $Y$의 콤팩트성이 필요 없다.)

**($\Leftarrow$):** $\Gamma_f$가 $X\times Y$에서 닫혀 있다고 가정하자. $Y$의 임의의 닫힌집합 $F$에 대해
$$f^{-1}(F)=\{x\in X:(x,f(x))\in\Gamma_f\cap(X\times F)\}=\pi_1(\Gamma_f\cap(X\times F))$$
이다. $\Gamma_f$와 $X\times F$가 모두 $X\times Y$에서 닫혀 있으므로 교집합 $\Gamma_f\cap(X\times F)$도 닫힌집합이다. $Y$가 콤팩트이므로 사영 $\pi_1:X\times Y\to X$는 닫힌사상이고, 따라서 $f^{-1}(F)$는 $X$의 닫힌집합이다. 즉 $f$는 연속이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Tychonoff 정리의 조합론 응용: De Bruijn–Erdős 그래프 채색 정리`,
        problem: M`무한 그래프 $G=(V,E)$의 모든 유한 유도 부분그래프가 $k$-채색 가능(인접한 두 꼭짓점이 다른 색을 갖도록 $\{1,\dots,k\}$로 색칠 가능)이면, $G$ 전체도 $k$-채색 가능함을 Tychonoff 정리로 증명하여라.`,
        hint: M`색칠 공간 $X=\{1,\dots,k\}^V$에 곱위상을 주고 각 변 $e=\{u,v\}$에 대한 조건 집합 $C_e$에 FIP를 적용하자.`,
        solution: M`
유한집합 $K=\{1,\dots,k\}$에 이산위상을 주면 $K$는 콤팩트다. Tychonoff 정리에 의해 모든 색칠 함수들의 공간 $X=K^V=\prod_{v\in V}K$는 곱위상에서 콤팩트다.
각 변 $e=\{u,v\}\in E$에 대해 올바른 색칠의 부분집합
$$C_e=\{c\in X: c(u)\ne c(v)\}$$
을 정의하자. 사영 $\pi_u,\pi_v:X\to K$는 연속이고 $K$는 이산(Hausdorff)이므로 $C_e=(\pi_u,\pi_v)^{-1}((K\times K)\setminus\Delta_K)$는 $X$의 닫힌집합이다.

이제 가족 $\{C_e\}_{e\in E}$가 FIP를 가짐을 확인하자. 임의의 유한 개 변 $e_1,\dots,e_m\in E$을 고르고 그 끝점들로 이루어진 유한 꼭짓점 집합 $V_0\subseteq V$를 잡자. 가정에 의해 $V_0$ 위 유도 부분그래프는 올바른 $k$-채색 $c_0:V_0\to K$를 가진다. 나머지 꼭짓점 $v\notin V_0$에는 임의로 색 $1$을 배정해 $c\in X$로 확장하면 $c\in\bigcap_{i=1}^m C_{e_i}\ne\varnothing$이다.
$X$가 콤팩트이므로 FIP 특성화에 의해 $\bigcap_{e\in E}C_e\ne\varnothing$이며, 이 교집합의 원소가 바로 $G$ 전체의 올바른 $k$-채색이다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 완비거리공간, Baire 범주정리와 함수공간
  // ==================================================================
  {
    id: 'u-baire',
    title: '완비거리공간, Baire 범주정리와 함수공간',
    summary: '완비거리공간과 완비화, Banach 축소사상정리, Baire 범주정리와 어디서도 미분불가능한 연속함수, 점별·균등·콤팩트-열린 위상, 동등연속성과 Arzelà-Ascoli 정리.',
    easy: M`해석학과 미분방정식의 존재성 정리들(해가 존재한다, 극한함수가 존재한다)은 사실 대부분 **완비거리공간** 위에서 돌아가는 위상 정리들이다.

- **완비성과 Banach 축소사상:** 코시 수열이 빠진 구멍 없이 내부로 수렴하는 공간이 완비거리공간이다. 이런 공간에서 거리를 일정 비율($c<1$)로 줄이는 변환 $T$를 계속 적용하면 **무조건 단 하나의 고정점으로 수렴**한다(미분방정식 해의 존재·유일성 증명의 핵심).
- **Baire 범주정리:** 완비거리공간은 "속이 텅 빈 얇은 조각들"을 가산 개 모아 놓아도 결코 채워지지 않는다. 이 놀라운 정리 하나로 "$C[0,1]$에서 **전형적인 연속함수는 단 한 점에서도 미분 불가능하다**"를 구체적 식 없이 단숨에 증명한다!
- **함수공간과 Arzelà-Ascoli:** 함수들의 공간 $C(X,Y)$에서는 "닫힘 + 유계"만으로 콤팩트가 되지 않는다. 함수들이 다 같이 들쭉날쭉하지 않도록 **동등연속성(equicontinuity)**까지 묶어 주어야 비로소 콤팩트가 된다.`,
    concept: M`
**완비거리공간과 완비화.** 거리공간 $(X,d)$에서 모든 코시 수열이 $X$의 점으로 수렴하면 **완비(complete)**라 한다. 완비성은 위상적 성질이 아니라 **거리적 성질**이다(예: $(0,1)\cong\mathbb R$이지만 $(0,1)$은 비완비, $\mathbb R$은 완비).
- **완비화 정리(Completion):** 임의의 거리공간 $(X,d)$는 어떤 완비거리공간 $(\tilde X,\tilde d)$에 조밀하게 등거리 매장되며, 이러한 완비화는 등거리동형을 제외하고 유일하다(코시 수열의 동치류로 구성하거나 $C_b(X,\mathbb R)$ 안으로의 Kuratowski 매장 $x\mapsto d(\cdot,x)-d(\cdot,x_0)$의 폐포로 구성).
- **Cantor 교집합 정리:** 완비거리공간에서 $\operatorname{diam}(F_n)\to 0$인 비어있지 않은 닫힌집합 감소열 $F_1\supseteq F_2\supseteq\cdots$의 교집합 $\bigcap_{n=1}^\infty F_n$은 정확히 한 점이다.

**Banach 축소사상정리(Banach Fixed-Point Theorem).** 비어있지 않은 완비거리공간 $(X,d)$에서 $T:X\to X$가 상수 $0\le c<1$에 대해 $d(Tx,Ty)\le c\,d(x,y)$를 만족(**축소사상, contraction**)하면, $T$는 유일한 부동점 $x^*=Tx^*$를 가지며, 임의의 $x_0\in X$에서 $x_{n+1}=Tx_n$은 $x^*$로 수렴하고 오차 한계
$$d(x_n,x^*)\le\frac{c^n}{1-c}d(x_1,x_0)$$
이 성립한다.

**Baire 범주정리(Baire Category Theorem).** $X$가 완비거리공간(또는 국소콤팩트 Hausdorff 공간)이면 다음 두 동치 명제가 성립한다:
1. 가산 개의 **조밀한 열린집합** $U_1,U_2,\dots$의 교집합 $\bigcap_{n=1}^\infty U_n$은 여전히 $X$에서 **조밀**하다.
2. 내부가 빈 닫힌집합(어디서도 조밀하지 않은 집합, nowhere dense)들의 가산 합집합 $\bigcup_{n=1}^\infty F_n$은 내부가 비어 있다. 특히 $X$는 그러한 집합들의 가산 합집합(제1범주/빈약집합, meager set)이 될 수 없다.

응용으로 $(C[0,1],d_\infty)$에서 어디서도 미분불가능한 연속함수들의 집합은 조밀한 $G_\delta$-집합(가산 개의 조밀 열린집합의 교집합)이다.

**함수공간의 세 가지 위상.** $Y^X$ (또는 $C(X,Y)$) 위에서:
- **점별수렴 위상(Pointwise topology):** 곱공간 $\prod_{x\in X}Y$의 곱위상.
- **균등수렴 위상(Uniform topology):** 유계거리 $\bar d(y_1,y_2)=\min(d(y_1,y_2),1)$에 대해 $\bar\rho(f,g)=\sup_{x\in X}\bar d(f(x),g(x))$. $(Y,d)$가 완비이면 $(C_b(X,Y),d_\infty)$도 완비다.
- **콤팩트-열린 위상(Compact-open topology):** 콤팩트 $K\subseteq X$와 열린 $U\subseteq Y$에 대해 $S(K,U)=\{f\in C(X,Y):f(K)\subseteq U\}$를 부분기저로 하는 위상. $Y$가 거리공간이면 **콤팩트 위 균등수렴 위상**과 정확히 일치한다.

**동등연속성과 Arzelà-Ascoli 정리.** 함수족 $\mathcal F\subseteq C(X,Y)$가 $x_0\in X$에서 **동등연속(equicontinuous)**이란, 임의의 $\varepsilon>0$에 대해 $x_0$의 근방 $U$가 존재하여 **모든 $f\in\mathcal F$와 모든 $x\in U$**에 대해 $d_Y(f(x),f(x_0))<\varepsilon$인 것이다.
- **Arzelà-Ascoli 정리:** $X$가 콤팩트 공간일 때, $\mathcal F\subseteq C(X,\mathbb R^n)$이 균등위상에서 **상대콤팩트**($\overline{\mathcal F}$가 콤팩트)일 필요충분조건은 $\mathcal F$가 (i) 각 점 $x\in X$에서 유계(**점별 유계**)이고, (ii) 모든 점에서 **동등연속**인 것이다.
`,
    proofs: [
      {
        title: 'Banach 축소사상정리',
        statement: M`비어있지 않은 완비거리공간 $(X,d)$에서 $d(Tx,Ty)\le c\,d(x,y)$ ($0\le c<1$)이면 $T$는 유일한 부동점 $x^*$를 가지며 임의의 $x_0$에서 $x_n=T^n x_0\to x^*$이고 $d(x_n,x^*)\le\dfrac{c^n}{1-c}d(x_1,x_0)$이다.`,
        proof: M`
**1단계 (코시 수열):** 임의의 $x_0\in X$에서 $x_{n+1}=Tx_n$이라 두자. 귀납법으로 $d(x_{n+1},x_n)\le c^n d(x_1,x_0)$이다. 그러면 $m>n$에 대해 삼각부등식으로
$$d(x_m,x_n)\le\sum_{k=n}^{m-1}d(x_{k+1},x_k)\le d(x_1,x_0)\sum_{k=n}^{m-1}c^k<\frac{c^n}{1-c}d(x_1,x_0).$$
$0\le c<1$이므로 $n\to\infty$일 때 우변이 $0$으로 가며, $(x_n)$은 코시 수열이다.

**2단계 (존재성과 오차평가):** $X$가 완비이므로 $x_n\to x^*\in X$인 극한 $x^*$가 존재한다. $T$는 $c$-립시츠이므로 연속이고, 따라서
$$Tx^*=T\left(\lim_{n\to\infty}x_n\right)=\lim_{n\to\infty}Tx_n=\lim_{n\to\infty}x_{n+1}=x^*.$$
또한 위 부등식에서 $m\to\infty$ 극한을 취하면 $d(x^*,x_n)\le\dfrac{c^n}{1-c}d(x_1,x_0)$을 얻는다.

**3단계 (유일성):** $x^*,y^*$가 모두 부동점이면 $d(x^*,y^*)=d(Tx^*,Ty^*)\le c\,d(x^*,y^*)$. 따라서 $(1-c)d(x^*,y^*)\le 0$이고 $1-c>0$이므로 $d(x^*,y^*)=0$, 즉 $x^*=y^*$다.`,
      },
      {
        title: 'Baire 범주정리 (완비거리공간)',
        statement: M`완비거리공간 $(X,d)$에서 조밀한 열린집합들의 가산족 $\{U_n\}_{n=1}^\infty$에 대해 교집합 $\bigcap_{n=1}^\infty U_n$은 $X$에서 조밀하다.`,
        proof: M`
임의의 비어있지 않은 열린집합 $W\subseteq X$에 대해 $W\cap\bigcap_{n=1}^\infty U_n\ne\varnothing$임을 보이면 충분하다.
- $U_1$이 조밀하므로 $W\cap U_1\ne\varnothing$이다. $W\cap U_1$은 열려 있으므로 $x_1\in W\cap U_1$과 $0<r_1<1$을 잡아 닫힌 공 $\overline{B}(x_1,r_1)\subseteq W\cap U_1$이 되도록 한다.
- 귀납적으로 $\overline{B}(x_{n-1},r_{n-1})$이 주어졌을 때, $U_n$이 조밀하므로 열린 공 $B(x_{n-1},r_{n-1})$과 $U_n$의 교집합은 비어있지 않은 열린집합이다. 따라서 $x_n\in B(x_{n-1},r_{n-1})\cap U_n$과 $0<r_n<\frac1n$을 잡아
$$\overline{B}(x_n,r_n)\subseteq B(x_{n-1},r_{n-1})\cap U_n\subseteq\overline{B}(x_{n-1},r_{n-1})$$
이 되게 한다.

이제 $F_n=\overline{B}(x_n,r_n)$들은 비어있지 않은 닫힌집합의 감소열이고 $\operatorname{diam}(F_n)\le 2r_n<\frac2n\to 0$이다.
$X$가 완비이므로 Cantor 교집합 정리(수열 $(x_n)$이 코시이므로 극한 $x\in X$가 존재하고 모든 $n$에서 $x\in F_n$)에 의해 $x\in\bigcap_{n=1}^\infty F_n$이 존재한다.
모든 $n\ge 1$에 대해 $x\in F_n\subseteq W\cap U_n$이므로 $x\in W\cap\bigcap_{n=1}^\infty U_n\ne\varnothing$. 따라서 $\bigcap_{n=1}^\infty U_n$은 조밀하다.`,
      },
      {
        title: '콤팩트-열린 위상과 콤팩트 위 균등수렴 위상의 일치성',
        statement: M`$(Y,d)$가 거리공간일 때, $C(X,Y)$ 위의 콤팩트-열린 위상 $\mathcal T_{co}$는 콤팩트 위 균등수렴 위상 $\mathcal T_{cu}$ (기저 $B_K(f,\varepsilon)=\{g:\sup_{x\in K}d(f(x),g(x))<\varepsilon\}$)와 일치한다.`,
        proof: M`
**($\mathcal T_{co}\subseteq\mathcal T_{cu}$):** 부분기저 원소 $S(K,U)$와 $f\in S(K,U)$를 잡자. $f(K)\subseteq U$는 콤팩트 집합이고 $Y\setminus U$는 닫힌집합이며 서로소이므로 $\varepsilon=d(f(K),Y\setminus U)>0$이다($U=Y$이면 자명).
임의의 $g\in B_K(f,\varepsilon)$와 $x\in K$에 대해 $d(f(x),g(x))<\varepsilon\le d(f(x),Y\setminus U)$이므로 $g(x)\in U$, 즉 $g\in S(K,U)$. 따라서 $B_K(f,\varepsilon)\subseteq S(K,U)$이므로 $S(K,U)\in\mathcal T_{cu}$.

**($\mathcal T_{cu}\subseteq\mathcal T_{co}$):** $B_K(f,\varepsilon)$을 잡자. 각 $x\in K$에 대해 $V_x=B(f(x),\varepsilon/3)$이라 두면 $f^{-1}(V_x)\cap K$는 $K$에서 열려 있다. 더 정확히, $f$의 연속성으로 각 $x\in K$에 대해 $x$의 열린근방 $W_x$가 있어 $f(W_x)\subseteq B(f(x),\varepsilon/3)$인데, $K$가 콤팩트이므로 덮개 $\{f^{-1}(B(f(x),\varepsilon/3))\}_{x\in K}$ 대신 $C_x=K\cap f^{-1}(\overline{B}(f(x),\varepsilon/4))$를 쓰자.
각 $x\in K$의 열린근방 $K\cap f^{-1}(B(f(x),\varepsilon/4))$들이 콤팩트 집합 $K$를 덮으므로 유한 개 $x_1,\dots,x_n\in K$로 덮이고, 따라서 닫힌(고로 콤팩트) 부분집합 $K_i=K\cap f^{-1}(\overline{B}(f(x_i),\varepsilon/4))$들도 $K=\bigcup_{i=1}^n K_i$를 이룬다.
이제 $U_i=B(f(x_i),\varepsilon/2)$라 두고
$$W=\bigcap_{i=1}^n S(K_i,U_i)\in\mathcal T_{co}$$
을 잡자. $f(K_i)\subseteq\overline{B}(f(x_i),\varepsilon/4)\subseteq U_i$이므로 $f\in W$. 임의의 $g\in W$와 $x\in K$에 대해 $x\in K_i$인 $i$가 있고, $f(x)\in\overline{B}(f(x_i),\varepsilon/4)$와 $g(x)\in B(f(x_i),\varepsilon/2)$이므로 삼각부등식으로 $d(f(x),g(x))<\frac34\varepsilon<\varepsilon$이다. 따라서 $\sup_{x\in K}d(f(x),g(x))\le\frac34\varepsilon<\varepsilon$, 즉 $f\in W\subseteq B_K(f,\varepsilon)$.`,
      },
      {
        title: 'Arzelà–Ascoli 정리 (콤팩트 거리공간)',
        statement: M`콤팩트 거리공간 $(X,d)$ 위의 연속함수족 $\mathcal F\subseteq (C(X,\mathbb R),d_\infty)$가 상대콤팩트($\overline{\mathcal F}$가 콤팩트)일 필요충분조건은 $\mathcal F$가 점별 유계이고 동등연속인 것이다.`,
        proof: M`
**($\Rightarrow$):** $\overline{\mathcal F}$가 콤팩트이므로 완전유계다. 임의의 $\varepsilon>0$에 대해 유한 개의 $f_1,\dots,f_m\in\mathcal F$가 있어 $\mathcal F\subseteq\bigcup_{i=1}^m B_\infty(f_i,\varepsilon/3)$.
- **점별 유계:** 각 $x\in X$에서 임의의 $f\in\mathcal F$는 어떤 $f_i$와 거리 $<\varepsilon/3$이므로 $|f(x)|\le\max_i|f_i(x)|+\varepsilon/3$.
- **동등연속:** 각 $f_i$가 연속이므로 $x_0$의 근방 $U_i$가 있어 $x\in U_i\implies |f_i(x)-f_i(x_0)|<\varepsilon/3$. $U=\bigcap_{i=1}^m U_i$ 위에서는 임의의 $f\in\mathcal F$ (적당한 $f_i$와 거리 $<\varepsilon/3$)에 대해 $|f(x)-f(x_0)|\le|f(x)-f_i(x)|+|f_i(x)-f_i(x_0)|+|f_i(x_0)-f(x_0)|<\varepsilon$.

**($\Leftarrow$):** 거리공간에서 $\overline{\mathcal F}$가 콤팩트임을 보이려면 $\mathcal F$의 임의의 수열 $(f_n)$이 균등수렴하는 부분수열을 가짐을 보이면 충분하다($C(X,\mathbb R)$이 완비이므로 코시 부분수열이면 끝).
1. **대각선 논법:** $X$는 콤팩트 거리공간이므로 가산 조밀부분집합 $D=\{x_1,x_2,\dots\}$을 가진다. 점별 유계이므로 $(f_n(x_1))$은 유계 실수열이고 Bolzano-Weierstrass 정리로 수렴 부분수열 $(f_{1,k})$을 얻는다. 귀납적으로 $(f_{m,k})$을 $(f_{m-1,k})$의 부분수열로 뽑아 $x_m$에서 수렴하게 한 뒤, 대각 부분수열 $g_k=f_{k,k}$를 택하면 **모든 $x\in D$에서 $(g_k(x))$가 수렴**한다.
2. **균등 코시 확인:** 임의의 $\varepsilon>0$을 주자. 동등연속성에 의해 각 $x\in X$마다 $y\in U_x\implies \sup_k|g_k(y)-g_k(x)|<\varepsilon/3$인 열린근방 $U_x$가 있다. $X$의 콤팩트성으로 유한 부분덮개 $U_{p_1},\dots,U_{p_r}$을 뽑고, $D$의 조밀성으로 각 $U_{p_i}$ 안에서 점 $q_i\in D\cap U_{p_i}$를 고른다.
유한 개의 점 $q_1,\dots,q_r\in D$에서 $(g_k(q_i))$가 수렴하므로 $N$이 존재하여 $j,k\ge N$이면 모든 $i=1,\dots,r$에서 $|g_j(q_i)-g_k(q_i)|<\varepsilon/3$이다.
이제 임의의 $x\in X$는 어떤 $U_{p_i}$에 속하므로 ($q_i\in U_{p_i}$도 함께 속함), $j,k\ge N$일 때
$$|g_j(x)-g_k(x)|\le|g_j(x)-g_j(p_i)|+|g_j(p_i)-g_j(q_i)|+|g_j(q_i)-g_k(q_i)|+|g_k(q_i)-g_k(p_i)|+|g_k(p_i)-g_k(x)|<\frac{5}{3}\varepsilon$$
(초기 반경을 $\varepsilon/5$로 잡으면 $<\varepsilon$). 따라서 $(g_k)$는 균등 코시 수열이고 $C(X,\mathbb R)$의 완비성에 의해 균등수렴한다.`,
      },
    ],
    examples: [
      {
        title: M`$(C[0,1], d_1)$의 비완비성 vs $(C[0,1], d_\infty)$의 완비성`,
        problem: M`$C[0,1]$ 위에 $d_1(f,g)=\int_0^1|f(x)-g(x)|\,dx$를 주면 완비가 아니지만, $d_\infty(f,g)=\sup_{x\in[0,1]}|f(x)-g(x)|$를 주면 완비임을 보여라.`,
        solution: M`
**$d_1$의 비완비성:** $n\ge 2$에 대해 구간 $[0,\frac12]$에서 $0$, $[\frac12+\frac1n,1]$에서 $1$, 그리고 $[\frac12,\frac12+\frac1n]$에서 직선으로 잇는 연속함수 $f_n\in C[0,1]$을 잡자. $m>n$이면 $d_1(f_m,f_n)\le\frac{1}{2n}\to 0$이므로 $(f_n)$은 $d_1$-코시 수열이다.
만약 $f_n\to f\in C[0,1]$이면 $[0,\frac12]$에서 $f\equiv 0$, $(\frac12,1]$에서 $f\equiv 1$이어야 하는데 이는 $x=\frac12$에서 불연속이므로 모순이다. (이 공간의 완비화가 바로 르베그 공간 $L^1[0,1]$이다.)

**$d_\infty$의 완비성:** $(f_n)$이 $d_\infty$-코시이면 각 $x\in[0,1]$에서 $(f_n(x))$가 $\mathbb R$의 코시 수열이므로 점별극한 $f(x)$가 존재한다. $|f_m(x)-f_n(x)|<\varepsilon$에서 $m\to\infty$를 취하면 $|f(x)-f_n(x)|\le\varepsilon$이므로 $f_n\to f$ 균등수렴하며, 연속함수의 균등극한 $f$는 연속이다.`,
      },
      {
        title: M`Baire 범주정리로 $\mathbb R$의 비가산성과 $\mathbb Q$의 비-$G_\delta$성 증명`,
        problem: M`Baire 범주정리를 이용해 (1) $\mathbb R$이 비가산임을 보이고, (2) $\mathbb Q$가 가산 개의 열린집합의 교집합($G_\delta$)이 될 수 없음을 증명하여라.`,
        solution: M`
(1) 만약 $\mathbb R=\{r_1,r_2,\dots\}$가 가산이라면 각 한점집합 $F_n=\{r_n\}$은 내부가 빈 닫힌집합이다. 그러나 $\mathbb R=\bigcup_{n=1}^\infty F_n$의 내부는 $\mathbb R\ne\varnothing$이므로 완비거리공간 $\mathbb R$에 대한 Baire 범주정리에 모순이다.

(2) 만약 $\mathbb Q=\bigcap_{n=1}^\infty U_n$ ($U_n$은 열린집합)이라 가정하자. $\mathbb Q$가 $\mathbb R$에서 조밀하고 $\mathbb Q\subseteq U_n$이므로 각 $U_n$은 조밀한 열린집합이다.
한편 각 유리수 $q\in\mathbb Q$에 대해 $V_q=\mathbb R\setminus\{q\}$ 역시 조밀한 열린집합이고 가산 개다. Baire 범주정리에 의해 가산 교집합
$$\left(\bigcap_{n=1}^\infty U_n\right)\cap\left(\bigcap_{q\in\mathbb Q}V_q\right)=\mathbb Q\cap(\mathbb R\setminus\mathbb Q)=\varnothing$$
이 $\mathbb R$에서 조밀해야 하므로 모순이다! 따라서 $\mathbb Q$는 $G_\delta$-집합이 아니다.`,
      },
      {
        title: 'Arzelà–Ascoli 판정 예시: 유계 도함수족 vs 단항식족',
        problem: M`$C[0,1]$에서 (1) $\mathcal F_1=\{f\in C^1[0,1]: |f(0)|\le 1,\ \sup_{x\in[0,1]}|f'(x)|\le M\}$이 상대콤팩트임을 보이고, (2) $\mathcal F_2=\{x^n:n\ge 1\}$은 점별 유계이지만 동등연속이 아니므로 상대콤팩트가 아님을 보여라.`,
        solution: M`
(1) 임의의 $f\in\mathcal F_1$과 $x,y\in[0,1]$에 대해 평균값 정리로 $|f(x)-f(y)|\le M|x-y|$.
- **점별 유계:** $|f(x)|\le|f(0)|+M|x-0|\le 1+M$.
- **동등연속:** 임의의 $\varepsilon>0$에 대해 $\delta=\varepsilon/(M+1)$을 잡으면 $|x-y|<\delta\implies |f(x)-f(y)|<\varepsilon$이 모든 $f\in\mathcal F_1$에 동시에 성립한다.
따라서 Arzelà–Ascoli 정리에 의해 $\overline{\mathcal F_1}$은 $C[0,1]$에서 콤팩트다.

(2) $\mathcal F_2=\{x^n\}$은 모든 $x\in[0,1]$에서 $|x^n|\le 1$로 점별 유계다. 그러나 $x_0=1$ 근처에서 임의의 $\delta\in(0,1)$에 대해 $1-\delta/2$에서 $f_n(1)-f_n(1-\delta/2)=1-(1-\delta/2)^n\to 1$ ($n\to\infty$)이므로 $x_0=1$에서 동등연속이 아니다. 실제로 점별극한이 불연속함수여서 어떤 부분수열도 균등수렴하지 않는다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`축소사상 반복의 오차 한계 추정`,
        problem: M`$T:\mathbb R\to\mathbb R$, $T(x)=\frac12\cos x$가 축소사상임을 확인하고 축소상수 $c$를 구하여라. $x_0=0$에서 시작할 때 $|x_n-x^*|\le 10^{-3}$을 보장하는 최소 정수 $n$을 Banach 오차공식으로 구하여라.`,
        answer: M`$c=\dfrac12$, $n=10$ (오차 한계 $\dfrac{(1/2)^n}{1-1/2}\cdot\dfrac12=2^{-n}\le 10^{-3}\implies n\ge 10$)`,
        solution: M`
$|T'(x)|=\left|-\frac12\sin x\right|\le\frac12$이므로 평균값 정리에 의해 모든 $x,y\in\mathbb R$에서 $|Tx-Ty|\le\frac12|x-y|$. 즉 축소상수 $c=\frac12$이다.
$x_0=0$이면 $x_1=T(0)=\frac12$이므로 $|x_1-x_0|=\frac12$. Banach 오차 공식으로
$$|x_n-x^*|\le\frac{c^n}{1-c}|x_1-x_0|=\frac{(1/2)^n}{1/2}\cdot\frac12=2^{-n}.$$
$2^{-9}=\frac{1}{512}>10^{-3}$이고 $2^{-10}=\frac{1}{1024}<10^{-3}$이므로 보장되는 최소 정수는 $n=10$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`완비거리공간의 부분집합이 완비 $\iff$ 닫힌집합`,
        problem: M`완비거리공간 $(X,d)$의 부분공간 $(A,d)$가 완비일 필요충분조건은 $A$가 $X$에서 닫힌집합인 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) $A$가 완비라 하자. $x\in\overline{A}$이면 $x_n\to x$인 수열 $(x_n)\subseteq A$가 존재한다. 수렴수열은 코시 수열이므로 $(x_n)$은 $A$의 코시 수열이고, $A$의 완비성에 의해 어떤 $a\in A$로 수렴한다. 극한의 유일성으로 $x=a\in A$. 따라서 $A$는 닫힌집합이다.

($\Leftarrow$) $A$가 닫힌집합이고 $(x_n)$이 $A$의 코시 수열이라 하자. $(x_n)$은 완비공간 $X$의 코시 수열이기도 하므로 $x\in X$로 수렴한다. $A$가 닫혀 있으므로 $x\in\overline{A}=A$. 따라서 $A$는 완비다.`,
      },
      {
        difficulty: 1,
        title: M`함수열의 점별·콤팩트 위 균등·전체 균등수렴 비교`,
        problem: M`다음 두 함수열에 대해 (i) 점별수렴, (ii) 콤팩트 위 균등수렴(콤팩트-열린 위상), (iii) 전체 균등수렴 여부를 판정하여라: (1) $f_n(x)=x^n$ on $[0,1)$, (2) $g_n(x)=\dfrac{x}{n}$ on $\mathbb R$.`,
        answer: M`(1) (i) 참, (ii) 참, (iii) 거짓; (2) (i) 참, (ii) 참, (iii) 거짓`,
        solution: M`
(1) $x\in[0,1)$에서 $x^n\to 0$ (점별수렴 참). 임의의 콤팩트 집합 $K\subseteq[0,1)$은 상한 $r=\max K<1$을 가지므로 $\sup_{x\in K}|x^n|=r^n\to 0$ (콤팩트 위 균등수렴 참). 그러나 $\sup_{x\in[0,1)}|x^n|=1\not\to 0$ (전체 균등수렴 거짓).

(2) 모든 $x\in\mathbb R$에서 $\frac{x}{n}\to 0$ (점별수렴 참). 임의의 콤팩트 $K\subseteq\mathbb R$은 유계($|x|\le M$)이므로 $\sup_{x\in K}|x/n|\le M/n\to 0$ (콤팩트 위 균등수렴 참). 그러나 $\sup_{x\in\mathbb R}|x/n|=\infty$ (전체 균등수렴 거짓).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Cantor 교집합 정리와 지름 조건의 필요성`,
        problem: M`완비거리공간 $(X,d)$에서 비어있지 않은 닫힌집합 감소열 $F_1\supseteq F_2\supseteq\cdots$가 $\operatorname{diam}(F_n)\to 0$을 만족하면 $\bigcap_{n=1}^\infty F_n$은 정확히 한 점임을 증명하고, $\operatorname{diam}(F_n)\to 0$ 조건이 없으면 실패하는 반례를 들어라.`,
        solution: M`
각 $F_n$에서 점 $x_n\in F_n$을 고르자. $m\ge n$이면 $x_m,x_n\in F_n$이므로 $d(x_m,x_n)\le\operatorname{diam}(F_n)\to 0$. 즉 $(x_n)$은 코시 수열이고 완비성에 의해 극한 $x\in X$로 수렴한다.
임의의 고정된 $N$에 대해 모든 $n\ge N$에서 $x_n\in F_N$이고 $F_N$이 닫혀 있으므로 $x\in F_N$. 따라서 $x\in\bigcap_{n=1}^\infty F_n$.
만약 $y\in\bigcap_{n=1}^\infty F_n$이 또 있다면 모든 $n$에 대해 $d(x,y)\le\operatorname{diam}(F_n)\to 0$이므로 $x=y$다.

**반례 ($\operatorname{diam}\not\to 0$):** 완비공간 $\mathbb R$에서 $F_n=[n,\infty)$는 비어있지 않은 닫힌 감소열이지만 $\operatorname{diam}(F_n)=\infty$이고 $\bigcap_{n=1}^\infty[n,\infty)=\varnothing$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유계 연속함수 공간 $C_b(X,Y)$의 완비성`,
        problem: M`$X$가 위상공간이고 $(Y,d)$가 완비거리공간일 때, 유계 연속함수들의 공간 $C_b(X,Y)$에 균등거리 $d_\infty(f,g)=\sup_{x\in X}d(f(x),g(x))$를 주면 완비거리공간임을 증명하여라.`,
        solution: M`
$(f_n)$을 $C_b(X,Y)$의 코시 수열이라 하자.
1. **점별극한:** 임의의 $x\in X$에 대해 $d(f_n(x),f_m(x))\le d_\infty(f_n,f_m)\to 0$이므로 $(f_n(x))$는 $Y$의 코시 수열이고, $Y$의 완비성에 의해 극한 $f(x)=\lim_{n\to\infty}f_n(x)\in Y$가 존재한다.
2. **균등수렴 및 유계성:** 임의의 $\varepsilon>0$에 대해 $n,m\ge N\implies d_\infty(f_n,f_m)<\varepsilon/2$인 $N$을 잡자. 각 $x\in X$에서 $d(f_n(x),f_m(x))<\varepsilon/2$에 $m\to\infty$ 극한을 취하면 $d(f_n(x),f(x))\le\varepsilon/2<\varepsilon$, 즉 $d_\infty(f_n,f)\le\varepsilon/2<\varepsilon$. 따라서 $f_n\to f$ 균등수렴하며 $f$는 유계다($f_N$이 유계이고 거리가 유한).
3. **연속성:** 임의의 $x_0\in X$와 $\varepsilon>0$에 대해 $d_\infty(f_N,f)<\varepsilon/3$인 $N$을 고른다. $f_N$이 연속이므로 $x_0$의 열린근방 $U$가 있어 $x\in U\implies d(f_N(x),f_N(x_0))<\varepsilon/3$. 그러면 $x\in U$일 때 삼각부등식으로 $d(f(x),f(x_0))<\varepsilon/3+\varepsilon/3+\varepsilon/3=\varepsilon$. 고로 $f\in C_b(X,Y)$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Banach 축소사상정리로 Picard–Lindelöf ODE 존재·유일성 증명`,
        problem: M`$F:[t_0-a,t_0+a]\times[y_0-b,y_0+b]\to\mathbb R$가 연속이고 $|F|\le M$이며 $y$에 대해 립시츠 조건 $|F(t,y_1)-F(t,y_2)|\le L|y_1-y_2|$를 만족한다 하자. 충분히 작은 $h>0$에 대해 초기값 문제 $y'=F(t,y),\ y(t_0)=y_0$가 $[t_0-h,t_0+h]$ 위에서 유일한 $C^1$ 해를 가짐을 증명하여라.`,
        hint: M`적분연산자 $(Ty)(t)=y_0+\int_{t_0}^t F(s,y(s))\,ds$가 닫힌 공 $X=\{y\in C[t_0-h,t_0+h]:\|y-y_0\|_\infty\le b\}$ 위의 축소사상이 되도록 $h$를 고르자.`,
        solution: M`
$h>0$을 $h\le a$, $Mh\le b$, $Lh<1$이 되도록 선택하고 $I=[t_0-h,t_0+h]$라 두자.
$X=\{y\in C(I): \|y-y_0\|_\infty\le b\}$는 완비거리공간 $(C(I),d_\infty)$의 닫힌 부분집합이므로 완비거리공간이다.
적분연산자 $(Ty)(t)=y_0+\int_{t_0}^t F(s,y(s))\,ds$를 정의하자.
1. **$T(X)\subseteq X$:** $y\in X$이면 $Ty\in C(I)$이고 $|(Ty)(t)-y_0|\le\left|\int_{t_0}^t M\,ds\right|\le Mh\le b$.
2. **축소사상:** $y_1,y_2\in X$에 대해
$$|(Ty_1)(t)-(Ty_2)(t)|\le\left|\int_{t_0}^t L|y_1(s)-y_2(s)|\,ds\right|\le Lh\,d_\infty(y_1,y_2).$$
$Lh<1$이므로 $T$는 $X$ 위의 축소사상이다. Banach 축소사상정리에 의해 유일한 부동점 $y^*\in X$ ($y^*=Ty^*$)가 존재하며, 미적분학의 기본정리에 의해 이는 정확히 초기값 문제 $y'=F(t,y),\ y(t_0)=y_0$의 유일한 $C^1$ 해와 동치다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`고립점이 없는 완비거리공간은 비가산이다`,
        problem: M`비어있지 않은 완비거리공간 $(X,d)$가 고립점(열린 한점집합 $\{x\}$)을 갖지 않으면 $X$는 반드시 비가산임을 Baire 범주정리로 증명하여라.`,
        solution: M`
만약 $X=\{x_1,x_2,\dots\}$가 가산이라고 가정하자. 각 $n$에 대해 $U_n=X\setminus\{x_n\}$은 열린집합이다($\{x_n\}$이 닫힘).
$x_n$이 고립점이 아니므로 $x_n$의 임의의 열린근방은 $x_n$ 외의 다른 점을 포함하고, 따라서 $U_n$은 $X$에서 **조밀한 열린집합**이다.
Baire 범주정리에 의해 가산 교집합 $\bigcap_{n=1}^\infty U_n$은 $X$에서 조밀해야 하므로 특히 비어있지 않아야 한다($X\ne\varnothing$). 그러나 $\bigcap_{n=1}^\infty(X\setminus\{x_n\})=X\setminus X=\varnothing$이므로 모순이다. 따라서 $X$는 비가산이다. (따름정리: 칸토어 집합은 비가산이다.)`,
      },
      {
        difficulty: 2,
        title: M`콤팩트-열린 위상에서 평가사상의 연속성`,
        problem: M`평가사상 $e:C(X,Y)\times X\to Y$, $e(f,x)=f(x)$에 대해, (1) $X$가 국소콤팩트 Hausdorff이고 $C(X,Y)$에 콤팩트-열린 위상을 주면 $e$가 연속임을 보이고, (2) $C(\mathbb R,\mathbb R)$의 부분기저 원소 $S([0,1],(-1,1))$에 속하는 함수의 조건을 부등식으로 써라.`,
        answer: M`(1) $X$의 국소콤팩트성으로 $x\in V\subseteq\overline{V}\subseteq f^{-1}(U)$ ($\overline{V}$ 콤팩트)를 잡아 $S(\overline{V},U)\times V$가 $e^{-1}(U)$에 포함됨; (2) 모든 $x\in[0,1]$에 대해 $|f(x)|<1$`,
        solution: M`
(1) $(f,x)\in C(X,Y)\times X$와 $f(x)\in U$ ($Y$의 열린집합)가 주어졌다 하자. $f$가 연속이므로 $f^{-1}(U)$는 $x$의 열린근방이다. $X$가 국소콤팩트 Hausdorff이므로 $x\in V\subseteq C\subseteq f^{-1}(U)$인 열린근방 $V$와 콤팩트 부분집합 $C$가 존재한다.
그러면 $S(C,U)\times V$는 $(f,x)$의 열린근방이고, 임의의 $(g,y)\in S(C,U)\times V$에 대해 $y\in V\subseteq C$이고 $g(C)\subseteq U$이므로 $e(g,y)=g(y)\in U$다. 따라서 $e$는 연속이다.

(2) 정의에 의해 $f\in S([0,1],(-1,1))\iff f([0,1])\subseteq(-1,1)\iff\forall x\in[0,1],\ |f(x)|<1$ (연속이고 $[0,1]$이 콤팩트이므로 $\max_{x\in[0,1]}|f(x)|<1$과 동치).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`연속함수의 점별극한의 불연속점 집합과 디리클레 함수`,
        problem: M`Baire 범주정리를 이용해, 모든 실수에서 불연속인 디리클레 함수 $D(x)=\mathbf 1_{\mathbb Q}(x)$가 연속함수열 $f_n:\mathbb R\to\mathbb R$의 점별극한이 될 수 없음을 증명하여라.`,
        hint: M`$f_n\to f$가 점별수렴할 때, 진동이 $\le\varepsilon$인 점들의 닫힌집합 $F_{N,\varepsilon}=\{x:\forall m,n\ge N,\ |f_m(x)-f_n(x)|\le\varepsilon\}$들의 합집합에 Baire 범주정리를 적용해 $f$의 연속점이 조밀함을 보이자.`,
        solution: M`
연속함수열 $f_n:\mathbb R\to\mathbb R$이 $f$로 점별수렴하면 **$f$의 연속점 집합이 $\mathbb R$에서 조밀함**(Baire 제1계급 정리)을 보이면 $D$는 어디서도 연속이 아니므로 끝난다.
임의의 $\varepsilon>0$과 열린구간 $I\subseteq\mathbb R$에 대해, $x\in I$에서 진동이 $\le 4\varepsilon$인 열린부분구간 $J\subseteq I$를 찾자.
각 $N\in\mathbb N$에 대해
$$E_N=\{x\in\mathbb R:\forall m,n\ge N,\ |f_m(x)-f_n(x)|\le\varepsilon\}$$
은 연속함수들의 부등식으로 정의된 닫힌집합들의 교집합이므로 닫힌집합이고, 점별수렴에 의해 $\mathbb R=\bigcup_{N=1}^\infty E_N$이다.
완비공간 $\overline{I}$에 Baire 범주정리를 적용하면 어떤 $N$에 대해 $E_N\cap I$가 비어있지 않은 열린구간 $J_1\subseteq I$을 포함한다.
$f_N$이 연속이므로 $J_1$ 안에 더 작은 열린구간 $J\subseteq J_1$을 잡아 $x,y\in J\implies|f_N(x)-f_N(y)|<\varepsilon$이 되게 하자.
그러면 모든 $x\in J$에서 $|f(x)-f_N(x)|=\lim_{m\to\infty}|f_m(x)-f_N(x)|\le\varepsilon$이므로, 임의의 $x,y\in J$에 대해 $|f(x)-f(y)|\le 3\varepsilon<4\varepsilon$이다.
즉 각 $k\in\mathbb N$에 대해 $V_k=\{x\in\mathbb R:\exists\text{ 열린구간 }J\ni x,\ \sup_{u,v\in J}|f(u)-f(v)|<1/k\}$는 조밀한 열린집합이다! Baire 범주정리에 의해 $\bigcap_{k=1}^\infty V_k$ (정확히 $f$의 연속점 집합)는 $\mathbb R$에서 조밀하다. 따라서 어디서도 연속이 아닌 디리클레 함수는 연속함수열의 점별극한이 될 수 없다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`어디서도 미분불가능한 연속함수의 존재성 (Baire 범주정리)`,
        problem: M`완비거리공간 $(C[0,1],d_\infty)$에서 집합
$$E_n=\left\{f\in C[0,1]: \exists x\in\left[0,1-\frac1n\right],\ \forall h\in\left(0,\frac1n\right],\ \left|\frac{f(x+h)-f(x)}{h}\right|\le n\right\}$$
이 닫힌집합이고 내부가 비어 있음(어디서도 조밀하지 않음)을 보여, $[0,1)$의 어느 점에서도 우미분계수를 갖지 않는 연속함수가 조밀하게 존재함을 증명하여라.`,
        hint: M`닫힘은 점열 콤팩트성($[0,1-1/n]$)으로, 내부가 빔은 임의의 $f$를 기울기 $>n$인 톱니(조각선형) 함수로 근사해 보이자.`,
        solution: M`
1. **$E_n$이 닫힌집합:** 수열 $(f_k)\subseteq E_n$이 $f\in C[0,1]$로 균등수렴한다 하자. 각 $k$마다 $x_k\in[0,1-1/n]$이 있어 모든 $h\in(0,1/n]$에서 $|f_k(x_k+h)-f_k(x_k)|\le nh$. $[0,1-1/n]$이 콤팩트이므로 부분수열 $x_{k_j}\to x\in[0,1-1/n]$을 뽑는다. 균등수렴 + 연속성에 의해 $j\to\infty$를 취하면 $|f(x+h)-f(x)|\le nh$가 모든 $h\in(0,1/n]$에서 성립하므로 $f\in E_n$.

2. **$E_n$의 내부가 비어 있음 (여집합이 조밀):** 임의의 $f\in C[0,1]$과 $\varepsilon>0$을 주자. Weierstrass 근사정리(또는 구간 분할 선형보간)로 $\|f-p\|_\infty<\varepsilon/2$인 조각선형함수 $p$를 잡는다. $p$의 모든 선분 기울기의 최댓값을 $M$이라 하자.
이제 진폭 $\varepsilon/2$이고 기울기가 $\pm K$ ($K>M+n$)인 톱니파 함수 $\psi$ (주기 $\frac{\varepsilon}{K}<\frac1n$)를 잡으면 $g=p+\psi\in C[0,1]$는 $\|f-g\|_\infty\le\|f-p\|_\infty+\|\psi\|_\infty<\varepsilon$을 만족하고, 모든 $x\in[0,1-1/n]$에서 충분히 작은 $h\in(0,1/n]$ (같은 선분 위)에 대해
$$\left|\frac{g(x+h)-g(x)}{h}\right|\ge K-M>n$$
이므로 $g\notin E_n$이다. 따라서 $U_n=C[0,1]\setminus E_n$은 조밀한 열린집합이다.

3. **결론:** Baire 범주정리에 의해 $\bigcap_{n=1}^\infty U_n$은 $C[0,1]$에서 조밀하다. 만약 $f$가 어떤 $x\in[0,1)$에서 유한 우미분계수를 가지면 $\left|\frac{f(x+h)-f(x)}{h}\right|$가 $h>0$ 근처에서 유계이므로 충분히 큰 $n$에 대해 $f\in E_n$이 된다. 따라서 $\bigcap_{n=1}^\infty U_n$의 모든 함수는 $[0,1)$의 어느 점에서도 미분 불가능하다!`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`거듭제곱 축소사상과 Volterra 적분방정식`,
        problem: M`완비거리공간 $(X,d)$의 사상 $T:X\to X$에 대해 어떤 자연수 $k\ge 1$에 대해 $T^k$가 축소사상이면 $T$도 유일한 부동점을 가짐을 증명하여라. 이를 이용해 연속함수 $g\in C[0,1]$과 연속 핵 $K\in C([0,1]^2)$에 대해 Volterra 적분방정식 $f(x)=g(x)+\int_0^x K(x,t)f(t)\,dt$가 $C[0,1]$에 유일한 해를 가짐을 보여라.`,
        hint: M`귀납법으로 $|(T^n f_1)(x)-(T^n f_2)(x)|\le\dfrac{(Mx)^n}{n!}d_\infty(f_1,f_2)$를 보이자.`,
        solution: M`
**1단계 ($T^k$ 축소 $\implies T$ 유일 부동점):** Banach 정리에 의해 $T^k$는 유일한 부동점 $x^*$를 가진다($T^k x^*=x^*$). 그러면 $T^k(Tx^*)=T(T^k x^*)=Tx^*$이므로 $Tx^*$도 $T^k$의 부동점이다. 유일성에 의해 $Tx^*=x^*$, 즉 $x^*$는 $T$의 부동점이다. 또한 $T$의 모든 부동점은 $T^k$의 부동점이므로 유일하다.

**2단계 (Volterra 방정식):** $(Tf)(x)=g(x)+\int_0^x K(x,t)f(t)\,dt$를 완비공간 $(C[0,1],d_\infty)$ 위에 정의하고 $M=\max_{[0,1]^2}|K(x,t)|$라 두자.
귀납법으로 모든 $n\ge 1$과 $x\in[0,1]$에 대해
$$|(T^n f_1)(x)-(T^n f_2)(x)|\le\frac{(Mx)^n}{n!}d_\infty(f_1,f_2)$$
임을 보인다: $n=1$일 때 $|(Tf_1)(x)-(Tf_2)(x)|\le\int_0^x M\,d_\infty(f_1,f_2)\,dt=Mx\,d_\infty(f_1,f_2)$. $n$에서 성립하면
$$|(T^{n+1}f_1)(x)-(T^{n+1}f_2)(x)|\le\int_0^x M\frac{(Mt)^n}{n!}d_\infty(f_1,f_2)\,dt=\frac{(Mx)^{n+1}}{(n+1)!}d_\infty(f_1,f_2).$$
따라서 $d_\infty(T^n f_1,T^n f_2)\le\dfrac{M^n}{n!}d_\infty(f_1,f_2)$. $\lim_{n\to\infty}\frac{M^n}{n!}=0$이므로 충분히 큰 $k$에 대해 $\frac{M^k}{k!}<1$, 즉 $T^k$는 축소사상이다. 1단계에 의해 Volterra 적분방정식은 $C[0,1]$에 유일한 해를 가진다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Arzelà–Ascoli 정리로 적분연산자의 콤팩트성 증명`,
        problem: M`연속 핵 $k\in C([0,1]^2)$에 대해 Fredholm 적분연산자 $(Kf)(x)=\int_0^1 k(x,y)f(y)\,dy$를 $C[0,1]\to C[0,1]$ 위에 정의하자. 유계집합 $B=\{f\in C[0,1]:\|f\|_\infty\le 1\}$의 상 $K(B)$가 $(C[0,1],d_\infty)$에서 상대콤팩트임을 Arzelà–Ascoli 정리로 증명하여라.`,
        solution: M`
$[0,1]^2$은 콤팩트이므로 연속함수 $k$는 유계($|k(x,y)|\le M$)이고 **균등연속**이다.
1. **점별 유계:** 임의의 $f\in B$와 $x\in[0,1]$에 대해
$$|(Kf)(x)|\le\int_0^1|k(x,y)||f(y)|\,dy\le\int_0^1 M\cdot 1\,dy=M.$$
2. **동등연속:** 임의의 $\varepsilon>0$이 주어졌을 때, $k$의 균등연속성에 의해 $\delta>0$이 존재하여 $|x_1-x_2|<\delta$이면 모든 $y\in[0,1]$에 대해 $|k(x_1,y)-k(x_2,y)|<\varepsilon$이다. 그러면 모든 $f\in B$와 $|x_1-x_2|<\delta$에 대해
$$|(Kf)(x_1)-(Kf)(x_2)|\le\int_0^1|k(x_1,y)-k(x_2,y)||f(y)|\,dy\le\int_0^1\varepsilon\cdot 1\,dy=\varepsilon.$$
따라서 $K(B)$는 점별 유계이고 동등연속이므로 Arzelà–Ascoli 정리에 의해 $\overline{K(B)}$는 $C[0,1]$에서 콤팩트다. (이것이 함수해석학에서 Fredholm 적분연산자가 "콤팩트 연산자"인 이유다.)`,
      },
    ],
  },

  // ==================================================================
  // 6. 기본군과 피복공간 입문
  // ==================================================================
  {
    id: 'u-fundgroup',
    title: '기본군과 피복공간 입문',
    summary: '경로 호모토피, 기본군 π1(X,x0)과 유도준동형, 호모토피 동치·변형수축, 피복공간과 경로·호모토피 들기, π1(S1)≅Z, Brouwer 부동점 정리, 대수학의 기본정리, Seifert-van Kampen 개요.',
    easy: M`연결성이나 콤팩트성만으로는 2차원 원판 $D^2$과 원환면 $T^2$, 또는 $\mathbb R^2$와 $\mathbb R^3$이 위상동형이 아니라는 사실을 증명하기가 매우 어렵다. **대수적 위상수학**의 아이디어는 천재적이다: **위상공간에 군(Group)이라는 대수적 지문을 붙여 구별한다!**

- **기본군 $\pi_1(X,x_0)$:** 한 점 $x_0$에서 출발해 돌아오는 모든 닫힌 고리(루프)를 모은 뒤, 고무줄처럼 끊지 않고 연속으로 겹칠 수 있는 고리들을 같은 것으로 묶는다. 구멍이 없으면 모든 고리가 한 점으로 오그라들어 $\pi_1=\{0\}$이 되고, 구멍이 있으면 고리가 구멍에 걸려 몇 바퀴 감겼는지를 세는 군이 나온다.
- **피복공간(Covering Space):** 원 $S^1$ 위의 고리가 몇 바퀴 감겼는지 세려면, 원 위에 무한 나선계단 $\mathbb R$을 얹어 놓고 고리를 나선계단 위로 "들어 올려(lifting)" 끝점이 몇 층에 도착했는지 읽으면 된다! 이것이 $\pi_1(S^1)\cong\mathbb Z$의 본질이다.
- **위력:** 겨우 $\pi_1(S^1)\cong\mathbb Z\ne 0=\pi_1(D^2)$ 하나만 알면, **2차원 Brouwer 부동점 정리**와 **대수학의 기본정리**가 단 몇 줄 만에 증명된다.`,
    concept: M`
**호모토피와 경로 호모토피.** 두 연속사상 $f,g:X\to Y$ 사이에 연속사상 $H:X\times[0,1]\to Y$가 존재하여 $H(x,0)=f(x),\ H(x,1)=g(x)$이면 $f$와 $g$는 **호모토피 동치($f\simeq g$)**라 한다.
특히 $x_0$에서 $x_1$으로 가는 두 경로 $f,g:[0,1]\to X$에 대해 끝점을 고정하는 호모토피($H(0,t)=x_0,\ H(1,t)=x_1$)가 존재하면 **경로 호모토피 동치($f\simeq_p g$)**라 한다.

**경로 곱과 기본군 $\pi_1(X,x_0)$.** $f(1)=g(0)$인 두 경로의 연결곱 $(f*g)(s)=f(2s)\ (0\le s\le\frac12),\ g(2s-1)\ (\frac12\le s\le 1)$과 역경로 $\bar f(s)=f(1-s)$를 정의한다. $x_0$에 기저를 둔 루프($f(0)=f(1)=x_0$)들의 경로 호모토피 동치류 $[f]$들의 집합에 $[f]\cdot[g]=[f*g]$를 주면 군이 되며, 이를 **기본군(fundamental group)** $\pi_1(X,x_0)$이라 한다(항등원 $[e_{x_0}]$, 역원 $[\bar f]$).
- 기저점 변경: $x_0$에서 $x_1$로의 경로 $\alpha$는 군 동형 $\hat\alpha([f])=[\bar\alpha*f*\alpha]:\pi_1(X,x_0)\xrightarrow{\sim}\pi_1(X,x_1)$을 유도한다.
- **유도준동형:** 연속사상 $h:(X,x_0)\to(Y,y_0)$은 군 준동형 $h_*:\pi_1(X,x_0)\to\pi_1(Y,y_0)$, $h_*([f])=[h\circ f]$를 유도한다. 함자성 $(k\circ h)_*=k_*\circ h_*$, $(\mathrm{id})_*=\mathrm{id}$가 성립하므로 위상동형이면 기본군이 동형이다.

**호모토피 동치와 변형수축.** $f:X\to Y,\ g:Y\to X$가 $g\circ f\simeq\mathrm{id}_X,\ f\circ g\simeq\mathrm{id}_Y$를 만족하면 $X\simeq Y$ (**호모토피 동치**)이고 기본군이 동형이다.
- 부분공간 $A\subseteq X$에 대해 $r:X\to A$가 $r|_A=\mathrm{id}_A$이면 **수축(retraction)**; 추가로 $i\circ r\simeq\mathrm{id}_X$ (rel $A$)이면 **변형수축(deformation retraction)**이며 $i_*:\pi_1(A,a_0)\xrightarrow{\sim}\pi_1(X,a_0)$는 동형이다.
- 한 점으로 변형수축(또는 호모토피 동치)되는 공간을 **축약가능(contractible)**이라 하며, 경로연결이고 $\pi_1(X)=0$인 공간을 **단순연결(simply connected)**이라 한다. 곱공간: $\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y)$.

**피복공간과 들기 성질.** 연속 전사 $p:E\to B$가 모든 $b\in B$에 대해 $p^{-1}(U)=\bigsqcup_{\alpha}V_\alpha$ (각 $p|_{V_\alpha}:V_\alpha\to U$가 위상동형)인 열린근방 $U\ni b$를 가지면 **피복사상(covering map)**이라 한다.
- **경로 들기(Path lifting):** $p(e_0)=b_0$일 때 $b_0$에서 출발하는 모든 경로 $f:I\to B$는 $e_0$에서 출발하는 유일한 들기 경로 $\tilde f:I\to E$ ($p\circ\tilde f=f$)를 가진다.
- **호모토피 들기(Homotopy lifting):** 경로 호모토피 $F:I\times I\to B$도 유일한 들기 $\tilde F:I\times I\to E$를 가지며, 따라서 동치인 루프의 들기는 같은 끝점을 가진다.
- **$\pi_1(S^1,1)\cong\mathbb Z$:** 피복사상 $p:\mathbb R\to S^1$, $p(s)=e^{2\pi is}$에서 루프 $[f]$의 들기 $\tilde f$ ($\tilde f(0)=0$)의 끝점 $\tilde f(1)\in\mathbb Z$ (**감김수**)가 군 동형을 준다.

**핵심 응용과 Seifert–van Kampen 개요.**
- **Brouwer 부동점 정리 ($n=2$):** 수축 $r:D^2\to S^1$이 있으면 $\mathbb Z\hookrightarrow 0\twoheadrightarrow\mathbb Z$가 되어 모순 $\implies$ 모든 연속 $f:D^2\to D^2$는 부동점을 가진다.
- **대수학의 기본정리(FTA):** $p(z)=z^n+a_{n-1}z^{n-1}+\cdots+a_0$ ($n\ge 1$)에 영점이 없으면 큰 원 위 $n$바퀴 루프가 영점을 피해 $0$바퀴로 수축되어 $\mathbb Z$에서 $n=0$ 모순.
- **Seifert–van Kampen 정리 개요:** $X=U\cup V$ ($U,V$ 열린집합, $U\cap V$ 경로연결, $x_0\in U\cap V$)일 때 $\pi_1(X,x_0)\cong\pi_1(U,x_0)*_{\pi_1(U\cap V,x_0)}\pi_1(V,x_0)$ (아말감화 자유곱). 특히 $U,V$가 단순연결이면 $X$도 단순연결(예: $S^n,\ n\ge 2$), $U\cap V$가 단순연결이면 자유곱 $\pi_1(U)*\pi_1(V)$ (예: $\pi_1(S^1\vee S^1)\cong\mathbb Z*\mathbb Z=F_2$).
`,
    proofs: [
      {
        title: M`기본군 $\pi_1(X,x_0)$의 군 공리와 유도준동형의 함자성`,
        statement: M`경로 곱 연산 $[f]\cdot[g]=[f*g]$는 잘 정의되어 $\pi_1(X,x_0)$을 군으로 만들며, 연속사상 $h:(X,x_0)\to(Y,y_0)$에 대해 $h_*([f])=[h\circ f]$는 군 준동형이고 $(k\circ h)_*=k_*\circ h_*$이다.`,
        proof: M`
**1단계 (잘 정의됨):** $f\simeq_p f'$ (호모토피 $F$)이고 $g\simeq_p g'$ (호모토피 $G$)이면
$$H(s,t)=\begin{cases}F(2s,t) & (0\le s\le\frac12)\\ G(2s-1,t) & (\frac12\le s\le 1)\end{cases}$$
은 $s=\frac12$에서 일치하므로 붙이기 보조정리에 의해 연속이며 $f*g\simeq_p f'*g'$를 준다.

**2단계 (군 공리 — 선형 재매개화):**
- **결합법칙:** $(f*g)*h$는 $[0,\frac14],[\frac14,\frac12],[\frac12,1]$에서 $f,g,h$를 지나고, $f*(g*h)$는 $[0,\frac12],[\frac12,\frac34],[\frac34,1]$에서 지난다. 구간 분점을 직선으로 옮기는 조각선형 재매개화 $\phi_t:[0,1]\to[0,1]$ (예: $\phi_0=\mathrm{id}$, $\phi_1$이 $\frac14\mapsto\frac12,\ \frac12\mapsto\frac34$로 보냄)에 대해 $H(s,t)=(f*(g*h))(\phi_t(s))$가 $((f*g)*h)\simeq_p(f*(g*h))$를 준다.
- **항등원:** 상수경로 $e_{x_0}$에 대해 $f*e_{x_0}$는 $[0,\frac12]$에서 $f$를 지나고 $[\frac12,1]$에서 멈춰 있다. 마찬가지로 $[0,\frac{1+t}{2}]$에서 $f$를 지나고 나머지에 멈추는 재매개화로 $f*e_{x_0}\simeq_p f$, $e_{x_0}*f\simeq_p f$.
- **역원:** $\bar f(s)=f(1-s)$에 대해 $H(s,t)$를 $[0,\frac{1-t}{2}]$에서 $f(2s)$, $[\frac{1-t}{2},\frac{1+t}{2}]$에서 상수 $f(1-t)$, $[\frac{1+t}{2},1]$에서 $f(2-2s)$로 정의하면 $H(\cdot,0)=f*\bar f$, $H(\cdot,1)=e_{x_0}$이므로 $f*\bar f\simeq_p e_{x_0}$ (대칭적으로 $\bar f*f\simeq_p e_{x_0}$).

**3단계 (유도준동형과 함자성):** $F$가 $f\simeq_p f'$이면 $h\circ F$가 $h\circ f\simeq_p h\circ f'$이므로 $h_*$는 잘 정의된다. 또한 $h\circ(f*g)=(h\circ f)*(h\circ g)$이므로 $h_*([f]\cdot[g])=h_*([f])\cdot h_*([g])$. 합성 $(k\circ h)_*([f])=[(k\circ h)\circ f]=[k\circ(h\circ f)]=k_*(h_*([f]))$, 그리고 $\mathrm{id}_*([f])=[f]$다.`,
      },
      {
        title: '피복공간의 경로 들기와 호모토피 들기 정리',
        statement: M`피복사상 $p:E\to B$와 $p(e_0)=b_0$에 대해, (1) $f(0)=b_0$인 모든 경로 $f:I\to B$는 $\tilde f(0)=e_0$인 유일한 들기 경로 $\tilde f:I\to E$를 가진다. (2) $F(0,0)=b_0$인 연속사상 $F:I\times I\to B$도 $\tilde F(0,0)=e_0$인 유일한 들기 $\tilde F:I\times I\to E$를 가진다.`,
        proof: M`
**(1) 경로 들기:** $B$의 균등피복 열린집합들의 역상 $\{f^{-1}(U)\}$은 콤팩트 거리공간 $I=[0,1]$의 열린덮개다. Lebesgue 수 보조정리에 의해 분할 $0=s_0<s_1<\cdots<s_n=1$이 존재하여 각 소구간 $[s_i,s_{i+1}]$의 상 $f([s_i,s_{i+1}])$가 하나의 균등피복 열린집합 $U_i$에 포함된다.
- $\tilde f(0)=e_0$으로 시작한다.
- 귀납적으로 $\tilde f$가 $[0,s_i]$까지 정의되었다 하자. $\tilde f(s_i)\in p^{-1}(U_i)=\bigsqcup V_\alpha$이므로 $\tilde f(s_i)$가 속한 유일한 조각 $V_{\alpha_i}$가 존재하며 $p_i=p|_{V_{\alpha_i}}:V_{\alpha_i}\to U_i$는 위상동형이다.
- $[s_i,s_{i+1}]$ 위에서 $\tilde f(s)=p_i^{-1}(f(s))$로 정의하면 붙이기 보조정리에 의해 연속이고 $p\circ\tilde f=f$다.
- **유일성:** 다른 들기 $\tilde g$가 있어도 $[s_i,s_{i+1}]$은 연결이므로 $\tilde g([s_i,s_{i+1}])$는 서로소 열린조각 $V_\alpha$들 중 시작점 $\tilde g(s_i)=\tilde f(s_i)$를 포함하는 $V_{\alpha_i}$ 안에 머물러야 하고, $p_i$가 단사이므로 $\tilde g=\tilde f$다.

**(2) 호모토피 들기:** $I\times I$도 콤팩트 거리공간이므로 Lebesgue 수 보조정리로 격자 $0=s_0<\cdots<s_m=1$, $0=t_0<\cdots<t_n=1$을 잡아 각 작은 사각형 $R_{i,j}=[s_i,s_{i+1}]\times[t_j,t_{j+1}]$의 $F$-상이 하나의 균등피복 열린집합 $U_{i,j}$에 들어가게 한다.
먼저 왼쪽 변 $\{0\}\times I$와 아래 변 $I\times\{0\}$을 경로 들기로 유일하게 든 뒤, 사각형 $R_{i,j}$들을 $(0,0),(1,0),\dots,(m-1,0),(0,1),\dots$ 순서로 하나씩 채운다. 각 단계에서 $R_{i,j}$와 이미 정의된 영역의 교집합은 연결(변 하나 또는 L자 모양)이므로 하나의 열린조각 $V$에 놓이고 $p|_V^{-1}\circ F$로 유일하게 연속 확장된다.
특히 $F$가 경로 호모토피이면 양쪽 세로변 $F(0,t)=b_0$, $F(1,t)=b_1$이 상수이므로 이산 올(fiber) $p^{-1}(b_0), p^{-1}(b_1)$ 안의 연결상인 $\tilde F(0,t), \tilde F(1,t)$도 상수다. 즉 $\tilde F$는 들기 경로들 사이의 경로 호모토피다.`,
      },
      {
        title: M`원의 기본군 $\pi_1(S^1, 1)\cong\mathbb Z$`,
        statement: M`피복사상 $p:\mathbb R\to S^1$, $p(s)=e^{2\pi is}$에 대해, 각 루프 $[f]\in\pi_1(S^1,1)$을 $\tilde f(0)=0$인 유일한 들기 경로 $\tilde f$의 끝점 $\phi([f])=\tilde f(1)\in\mathbb Z$로 보내는 사상 $\phi:\pi_1(S^1,1)\to\mathbb Z$는 군 동형이다.`,
        proof: M`
1. **잘 정의됨:** $p^{-1}(1)=\mathbb Z$이므로 $\tilde f(1)\in\mathbb Z$다. $f\simeq_p g$이면 호모토피 들기 정리에 의해 $\tilde f\simeq_p\tilde g$이므로 끝점이 같다($\tilde f(1)=\tilde g(1)$). 따라서 $\phi$는 잘 정의된다.

2. **군 준동형:** $[f],[g]\in\pi_1(S^1,1)$에 대해 $\tilde f(0)=0,\ \tilde f(1)=n$, 그리고 $\tilde g(0)=0,\ \tilde g(1)=m$이라 하자. 평행이동 경로 $\tilde g_n(s)=\tilde g(s)+n$은 $\tilde g_n(0)=n$이고 $p(\tilde g_n(s))=e^{2\pi i(\tilde g(s)+n)}=e^{2\pi i\tilde g(s)}=g(s)$다.
따라서 연결경로 $\tilde h=\tilde f*\tilde g_n$은 $\tilde h(0)=0$이고 $p\circ\tilde h=f*g$이므로 경로 들기의 유일성에 의해 $f*g$의 들기이다. 그 끝점은 $\tilde h(1)=\tilde g_n(1)=n+m$, 즉 $\phi([f]\cdot[g])=\phi([f])+\phi([g])$.

3. **전사:** 임의의 $n\in\mathbb Z$에 대해 $\tilde\omega_n(s)=ns$라 두고 $\omega_n=p\circ\tilde\omega_n$ ($\omega_n(s)=e^{2\pi ins}$)라 하면 $\omega_n$은 $1$에 기저를 둔 루프이고 $\phi([\omega_n])=\tilde\omega_n(1)=n$.

4. **단사:** $\phi([f])=0$이면 $\tilde f(0)=\tilde f(1)=0$이다. $\mathbb R$은 볼록하므로 선형 호모토피 $\tilde H(s,t)=(1-t)\tilde f(s)$는 $\mathbb R$ 안에서 $\tilde f\simeq_p e_0$를 준다. $p$를 합성한 $H=p\circ\tilde H$는 $S^1$ 안에서 $f\simeq_p e_1$을 주므로 $[f]=[e_1]$ (항등원)이다. 따라서 $\phi$는 동형이다.`,
      },
      {
        title: '원판 수축 부존재와 2차원 Brouwer 부동점 정리',
        statement: M`(1) 닫힌 원판 $D^2$에서 경계 $S^1$로의 연속 수축 $r:D^2\to S^1$은 존재하지 않는다. (2) 모든 연속사상 $f:D^2\to D^2$는 $f(x)=x$인 부동점을 가진다.`,
        proof: M`
**(1) 수축 부존재:** 수축 $r:D^2\to S^1$ ($r\circ i=\mathrm{id}_{S^1}$, 여기서 $i:S^1\hookrightarrow D^2$는 포함사상)가 존재한다고 가정하자. 기본군의 함자성을 기저점 $x_0=(1,0)$에서 적용하면
$$r_*\circ i_*=(r\circ i)_*=(\mathrm{id}_{S^1})_*=\mathrm{id}_{\pi_1(S^1,x_0)}.$$
따라서 $i_*:\pi_1(S^1,x_0)\to\pi_1(D^2,x_0)$는 단사여야 한다. 그러나 $\pi_1(S^1,x_0)\cong\mathbb Z$이고, $D^2$는 볼록(축약가능)하므로 $\pi_1(D^2,x_0)=\{0\}$이다. 비자명군 $\mathbb Z$에서 자명군 $\{0\}$으로의 단사 준동형은 존재하지 않으므로 모순이다.

**(2) Brouwer 부동점 정리 ($n=2$):** 연속사상 $f:D^2\to D^2$가 모든 $x\in D^2$에서 $f(x)\ne x$라고 가정하자. 각 $x\in D^2$에 대해 $f(x)$에서 출발해 $x$를 지나가는 반직선이 경계 $S^1$과 만나는 유일한 점을 $r(x)\in S^1$로 정의하자.
구체적으로 $v(x)=x-f(x)\ne 0$에 대해 $r(x)=f(x)+t(x)v(x)$에서 $\|r(x)\|^2=1$ ($t(x)>0$)을 풀면 이차방정식의 양근 공식으로 $t(x)$가 $x$와 $f(x)$의 연속함수임을 얻고, 따라서 $r:D^2\to S^1$은 연속이다.
또한 $x\in S^1$이면 $r(x)=x$이므로 $r$은 $D^2$에서 $S^1$로의 수축이 되어 (1)에 모순이다. 따라서 $f(x)=x$인 $x\in D^2$가 반드시 존재한다.`,
      },
    ],
    examples: [
      {
        title: '변형수축과 곱공간의 기본군 계산',
        problem: M`다음 공간들의 기본군을 구하여라: (1) 구멍 뚫린 평면 $\mathbb R^2\setminus\{(0,0)\}$, (2) 뫼비우스 띠 $M$, (3) 원환면 $T^2=S^1\times S^1$.`,
        solution: M`
(1) **$\mathbb R^2\setminus\{0\}$:** $H(\mathbf x,t)=(1-t)\mathbf x+t\frac{\mathbf x}{\|\mathbf x\|}$는 $\mathbb R^2\setminus\{0\}$에서 $S^1$로의 강한 변형수축이다($H(\mathbf x,t)$는 $\mathbf x$ 방향 양의 스칼라배이므로 $0$을 지나지 않음). 따라서 $\pi_1(\mathbb R^2\setminus\{0\})\cong\pi_1(S^1)\cong\mathbb Z$.

(2) **뫼비우스 띠 $M$:** $[0,1]\times[-1,1]$에서 $(0,y)\sim(1,-y)$로 붙인 상공간에서, 중심원 $C=\{[(x,0)]\}\cong S^1$으로의 직선 수축 $H([(x,y)],t)=[(x,(1-t)y)]$는 동치관계와 양립($(0,(1-t)y)\sim(1,-(1-t)y)$)하므로 잘 정의된 변형수축이다. 따라서 $\pi_1(M)\cong\pi_1(S^1)\cong\mathbb Z$.

(3) **원환면 $T^2=S^1\times S^1$:** 곱공간의 기본군 정리로 $\pi_1(T^2)\cong\pi_1(S^1)\times\pi_1(S^1)\cong\mathbb Z\times\mathbb Z$.`,
      },
      {
        title: '대수학의 기본정리 (Fundamental Theorem of Algebra)의 위상적 증명',
        problem: M`복소계수 비상수 다항식 $p(z)=z^n+a_{n-1}z^{n-1}+\cdots+a_0$ ($n\ge 1$)이 $\mathbb C$에 적어도 하나의 근을 가짐을 $\pi_1(S^1)\cong\mathbb Z$를 이용해 증명하여라.`,
        solution: M`
$p(z)\ne 0$이 모든 $z\in\mathbb C$에서 성립한다고 가정하자.
1. **작은 원에서의 수축:** 각 $r\ge 0$에 대해 루프 $f_r:I\to S^1$을
$$f_r(s)=\frac{p(r e^{2\pi is})/|p(r e^{2\pi is})|}{p(r)/|p(r)|}$$
로 정의하자. $p$가 $0$이 되지 않으므로 $(s,r)\mapsto f_r(s)$는 연속이다. $r$을 $R$에서 $0$으로 연속 변화시키면 $f_R\simeq_p f_0=e_1$ (상수루프)이므로 $\pi_1(S^1,1)$에서 $[f_R]=0$이다.

2. **큰 원에서의 최고차항 지배:** 충분히 큰 $R>\max\left(1,\sum_{k=0}^{n-1}|a_k|\right)$을 잡으면, $|z|=R$이고 $t\in[0,1]$일 때
$$|z^n|=R^n>R^{n-1}\sum_{k=0}^{n-1}|a_k|\ge t\left|\sum_{k=0}^{n-1}a_k z^k\right|$$
이므로 $p_t(z)=z^n+t(a_{n-1}z^{n-1}+\cdots+a_0)$는 $|z|=R$ 위에서 결코 $0$이 되지 않는다!
따라서 $H(s,t)=\dfrac{p_t(R e^{2\pi is})/|p_t(R e^{2\pi is})|}{p_t(R)/|p_t(R)|}$는 $f_R$ ($t=1$)과 $\omega_n(s)=e^{2\pi ins}$ ($t=0$) 사이의 경로 호모토피다.
그러므로 $\pi_1(S^1,1)\cong\mathbb Z$에서 $0=[f_R]=[\omega_n]=n\ge 1$이 되어 모순이다! 고로 $p(z)=0$인 복소근이 존재한다.`,
      },
      {
        title: M`Seifert–van Kampen 정리의 대표 적용: $S^n$ ($n\ge 2$)과 $S^1\vee S^1$`,
        problem: M`Seifert–van Kampen 정리를 이용해 (1) $n\ge 2$일 때 $S^n$이 단순연결($\pi_1(S^n)=0$)임을 보이고, (2) 8자 공간 $S^1\vee S^1$의 기본군이 비가환 자유군 $F_2=\mathbb Z*\mathbb Z$임을 설명하여라.`,
        solution: M`
(1) **$S^n$ ($n\ge 2$):** 북극 $N$과 남극 $S$을 각각 뺀 열린집합 $U=S^n\setminus\{N\}\cong\mathbb R^n$과 $V=S^n\setminus\{S\}\cong\mathbb R^n$을 잡자. $S^n=U\cup V$이고 교집합 $U\cap V\cong\mathbb R^n\setminus\{0\}$은 $n\ge 2$이므로 경로연결이다!
$U$와 $V$가 모두 축약가능($\pi_1(U)=\pi_1(V)=0$)하므로 Seifert–van Kampen 정리에 의해 $\pi_1(S^n)\cong 0*_{\pi_1(U\cap V)}0=\{0\}$이다. (주의: $n=1$일 때는 $S^1\setminus\{N,S\}$가 두 조각으로 비연결이라 정리를 쓸 수 없다!)

(2) **8자 공간 $S^1\vee S^1$:** 두 원 $A,B$가 한 점 $x_0$에서 만난다. $A$에 $B$의 작은 열린호 일부를 붙인 열린집합 $U$와 $B$에 $A$의 작은 열린호 일부를 붙인 열린집합 $V$를 잡으면, $U\simeq A\cong S^1$, $V\simeq B\cong S^1$, 그리고 $U\cap V$는 $x_0$을 중심으로 하는 십자 모양으로 축약가능($\pi_1(U\cap V)=0$)이다.
따라서 $\pi_1(S^1\vee S^1)\cong\pi_1(U)*_{\{0\}}\pi_1(V)\cong\mathbb Z*\mathbb Z=F_2$. 특히 $\pi_1(S^1\vee S^1)$은 비가환이므로 $T^2$ ($\pi_1\cong\mathbb Z^2$, 가환)와 호모토피 동치가 아니다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 공간들의 기본군 구하기`,
        problem: M`다음 공간들의 기본군을 구하여라: (1) $\mathbb R^n$, (2) $S^1$, (3) $S^2$, (4) $T^2=S^1\times S^1$, (5) $\mathbb R^2\setminus\{0\}$, (6) $\mathbb R^3\setminus\{0\}$.`,
        answer: M`(1) $0$, (2) $\mathbb Z$, (3) $0$, (4) $\mathbb Z\times\mathbb Z$, (5) $\mathbb Z$, (6) $0$`,
        solution: M`
(1) $\mathbb R^n$은 볼록(축약가능)이므로 $0$.
(2) $\pi_1(S^1)\cong\mathbb Z$.
(3) $S^2$는 Seifert–van Kampen 정리에 의해 단순연결, 즉 $0$.
(4) $\pi_1(S^1\times S^1)\cong\pi_1(S^1)\times\pi_1(S^1)\cong\mathbb Z\times\mathbb Z$.
(5) $\mathbb R^2\setminus\{0\}$은 $S^1$으로 변형수축하므로 $\mathbb Z$.
(6) $\mathbb R^3\setminus\{0\}$은 $S^2$로 변형수축($H(\mathbf x,t)=(1-t)\mathbf x+t\frac{\mathbf x}{\|\mathbf x\|}$)하므로 $\pi_1(S^2)=0$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`볼록 집합은 축약가능하며 단순연결이다`,
        problem: M`$\mathbb R^n$의 비어있지 않은 볼록 부분집합 $C$는 한 점으로 변형수축(축약가능)하므로 모든 $x_0\in C$에 대해 $\pi_1(C,x_0)=\{0\}$임을 증명하여라.`,
        solution: M`
$x_0\in C$를 하나 고정하자. $C$가 볼록하므로 임의의 $x\in C$와 $t\in[0,1]$에 대해 $H(x,t)=(1-t)x+tx_0\in C$다.
$H:C\times[0,1]\to C$는 연속이고 $H(x,0)=x$, $H(x,1)=x_0$, $H(x_0,t)=x_0$이므로 $C$는 $\{x_0\}$으로 강한 변형수축한다.
임의의 루프 $f:I\to C$ ($f(0)=f(1)=x_0$)에 대해 $F(s,t)=(1-t)f(s)+tx_0$가 $f\simeq_p e_{x_0}$를 직접 주므로 $\pi_1(C,x_0)=\{0\}$이다. 또한 $C$는 선분으로 경로연결이므로 단순연결이다.`,
      },
      {
        difficulty: 1,
        title: M`지수 피복사상에서의 경로 들기와 감김수 계산`,
        problem: M`피복사상 $p:\mathbb R\to S^1$, $p(s)=e^{2\pi is}$에서 루프 $f(s)=e^{6\pi is}$와 $g(s)=e^{-4\pi is}$에 대해, (1) $\tilde f(0)=0$인 들기 $\tilde f$와 $\tilde g(0)=0$인 들기 $\tilde g$를 구하고, (2) 곱 루프 $f*g$의 $\tilde h(0)=0$인 들기와 감김수 $\phi([f*g])$를 구하여라.`,
        answer: M`(1) $\tilde f(s)=3s$, $\tilde g(s)=-2s$; (2) $\tilde h(s)=6s\ (0\le s\le\frac12),\ 5-4s\ (\frac12\le s\le 1)$, 감김수 $1$`,
        solution: M`
(1) $p(3s)=e^{6\pi is}=f(s)$이고 $\tilde f(0)=0$이므로 유일성에 의해 $\tilde f(s)=3s$. 마찬가지로 $p(-2s)=e^{-4\pi is}=g(s)$이고 $\tilde g(0)=0$이므로 $\tilde g(s)=-2s$.

(2) $0\le s\le\frac12$에서는 $f(2s)=e^{12\pi is}$의 들기 $\tilde h(s)=6s$ ($\tilde h(0)=0,\ \tilde h(\frac12)=3$).
$\frac12\le s\le 1$에서는 $g(2s-1)=e^{-4\pi i(2s-1)}$을 $3$에서 시작하도록 들어 올리면 $\tilde h(s)=3-2(2s-1)=5-4s$.
끝점은 $\tilde h(1)=5-4=1$이므로 감김수는 $\phi([f*g])=3+(-2)=1$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`기저점 변경 동형 $\hat\alpha:\pi_1(X,x_0)\xrightarrow{\sim}\pi_1(X,x_1)$`,
        problem: M`$\alpha$가 $x_0$에서 $x_1$으로 가는 경로일 때, $\hat\alpha([f])=[\bar\alpha*f*\alpha]$가 군 동형 $\pi_1(X,x_0)\xrightarrow{\sim}\pi_1(X,x_1)$임을 증명하여라.`,
        solution: M`
1. **잘 정의됨:** $\bar\alpha$는 $x_1\to x_0$, $f$는 $x_0\to x_0$, $\alpha$는 $x_0\to x_1$이므로 $\bar\alpha*f*\alpha$는 $x_1$에 기저를 둔 루프이고, 경로 곱의 호모토피 불변성에 의해 $[f]$에만 의존한다.
2. **군 준동형:**
$$\hat\alpha([f])\cdot\hat\alpha([g])=[\bar\alpha*f*\alpha*\bar\alpha*g*\alpha]=[\bar\alpha*f*e_{x_0}*g*\alpha]=[\bar\alpha*(f*g)*\alpha]=\hat\alpha([f]\cdot[g]).$$
3. **역사상:** 반대 방향 경로 $\bar\alpha$에 대한 사상 $\widehat{\bar\alpha}([h])=[\alpha*h*\bar\alpha]$를 합성하면
$$\widehat{\bar\alpha}(\hat\alpha([f]))=[\alpha*\bar\alpha*f*\alpha*\bar\alpha]=[f],\qquad \hat\alpha(\widehat{\bar\alpha}([h]))=[h].$$
따라서 $\hat\alpha$는 군 동형이다. (경로연결 공간에서는 모든 기저점의 기본군이 서로 동형이다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`곱공간의 기본군 정리`,
        problem: M`위상공간 $X,Y$와 기저점 $(x_0,y_0)\in X\times Y$에 대해 사상 $\Phi([f])=((\pi_1)_*([f]),(\pi_2)_*([f]))$가 군 동형 $\pi_1(X\times Y,(x_0,y_0))\xrightarrow{\sim}\pi_1(X,x_0)\times\pi_1(Y,y_0)$임을 증명하여라.`,
        solution: M`
사영 $\pi_1:X\times Y\to X$, $\pi_2:X\times Y\to Y$는 연속이므로 $(\pi_1)_*,(\pi_2)_*$는 군 준동형이고, 따라서 $\Phi$도 군 준동형이다.
- **전사:** $([g],[h])\in\pi_1(X,x_0)\times\pi_1(Y,y_0)$에 대해 $f(s)=(g(s),h(s))$로 정의하면 곱위상의 보편성질로 $f$는 연속 루프이고 $\Phi([f])=([g],[h])$.
- **단사:** $\Phi([f])=([e_{x_0}],[e_{y_0}])$이면 $f=(g,h)$에 대해 경로 호모토피 $G:g\simeq_p e_{x_0}$와 $H:h\simeq_p e_{y_0}$가 각각 존재한다. 그러면 $F(s,t)=(G(s,t),H(s,t))$는 $X\times Y$에서 $f\simeq_p e_{(x_0,y_0)}$를 주는 연속 경로 호모토피이므로 $[f]=[e_{(x_0,y_0)}]$이다.
고로 $\Phi$는 군 동형이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`수축과 변형수축이 기본군에 미치는 영향`,
        problem: M`$i:A\hookrightarrow X$를 포함사상, $a_0\in A$라 하자. (1) 수축 $r:X\to A$가 존재하면 $i_*:\pi_1(A,a_0)\to\pi_1(X,a_0)$는 단사이고 $r_*$는 전사임을 보이고, (2) $H:X\times I\to X$가 $A$로의 강한 변형수축($H(a,t)=a$)이면 $i_*$가 동형임을 증명하여라.`,
        solution: M`
(1) $r\circ i=\mathrm{id}_A$이므로 함자성에 의해 $r_*\circ i_*=(\mathrm{id}_A)_*=\mathrm{id}_{\pi_1(A,a_0)}$다. 합성이 항등사상이므로 오른쪽 사상 $i_*$는 단사, 왼쪽 사상 $r_*$는 전사다.

(2) $H(x,0)=x$, $H(x,1)=i(r(x))$, $H(a,t)=a$ ($a\in A$)라 하자. 임의의 루프 $[f]\in\pi_1(X,a_0)$에 대해 $F(s,t)=H(f(s),t)$로 두면 $F(0,t)=H(a_0,t)=a_0$, $F(1,t)=H(a_0,t)=a_0$이므로 $F$는 $f$와 $i\circ r\circ f$ 사이의 경로 호모토피다.
즉 $i_*(r_*([f]))=[i\circ r\circ f]=[f]$, 다시 말해 $i_*\circ r_*=\mathrm{id}_{\pi_1(X,a_0)}$이다. (1)과 합치면 $i_*$와 $r_*$는 서로 역동형사상이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`기본군으로 $\mathbb R^2\not\cong\mathbb R^3$ 증명하기`,
        problem: M`$\mathbb R^2$와 $\mathbb R^3$이 위상동형이 아님을 기본군을 이용해 증명하여라.`,
        solution: M`
위상동형 $h:\mathbb R^2\to\mathbb R^3$이 존재한다고 가정하고 $p=h(\mathbf 0)\in\mathbb R^3$이라 두자.
$h$를 $\mathbb R^2\setminus\{\mathbf 0\}$으로 제한하면 위상동형
$$\mathbb R^2\setminus\{\mathbf 0\}\cong\mathbb R^3\setminus\{p\}\cong\mathbb R^3\setminus\{\mathbf 0\}$$
을 얻는다. 따라서 두 공간의 기본군이 동형이어야 한다.
그러나 $\mathbb R^2\setminus\{\mathbf 0\}$은 $S^1$로 변형수축하므로 $\pi_1(\mathbb R^2\setminus\{\mathbf 0\})\cong\mathbb Z$인 반면, $\mathbb R^3\setminus\{\mathbf 0\}$은 $S^2$로 변형수축하므로 $\pi_1(\mathbb R^3\setminus\{\mathbf 0\})\cong\pi_1(S^2)=\{0\}$이다. $\mathbb Z\not\cong\{0\}$이므로 모순이다. 따라서 $\mathbb R^2\not\cong\mathbb R^3$.`,
      },
      {
        difficulty: 2,
        title: M`구멍 둘 뚫린 평면과 한 점 빠진 원환면의 기본군`,
        problem: M`(1) $\mathbb R^2\setminus\{(-1,0),(1,0)\}$과 (2) 한 점을 제거한 원환면 $T^2\setminus\{p\}$가 모두 8자 공간 $S^1\vee S^1$로 변형수축함을 기하적으로 설명하고, 두 공간의 기본군을 구하여라.`,
        answer: M`둘 다 $\pi_1\cong F_2=\mathbb Z*\mathbb Z$ (생성원 $2$개인 자유군)`,
        solution: M`
(1) 두 점 $(-1,0),(1,0)$을 중심으로 반지름 $1$인 두 원이 원점 $(0,0)$에서 접해 $S^1\vee S^1$을 이룬다. 두 원 내부의 영역은 각각 중심에서 바깥으로, 두 원 외부의 영역은 안쪽으로 수축시키면 $\mathbb R^2\setminus\{(-1,0),(1,0)\}$이 $S^1\vee S^1$로 변형수축한다.

(2) 원환면 $T^2$는 정사각형 $I^2$의 마주 보는 변을 붙여 얻는다. 정사각형의 정중앙 점 $p=(\frac12,\frac12)$을 제거하면, $I^2\setminus\{p\}$는 중심 $p$에서 방사형으로 밀어 경계 $\partial I^2$로 변형수축한다. 상사상 아래 $\partial I^2$의 네 꼭짓점은 한 점으로, 가로·세로 쌍은 두 개의 원으로 붙으므로 $\partial I^2/{\sim}\cong S^1\vee S^1$이다.
따라서 두 공간 모두 기본군이 $\pi_1(S^1\vee S^1)\cong F_2$다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`피복사상의 유도준동형 $p_*$는 단사다`,
        problem: M`피복사상 $p:(E,e_0)\to(B,b_0)$가 유도하는 준동형 $p_*:\pi_1(E,e_0)\to\pi_1(B,b_0)$는 단사임을 증명하여라.`,
        solution: M`
$\ker(p_*)$가 자명함을 보이자. $[\tilde f]\in\pi_1(E,e_0)$가 $p_*([\tilde f])=[p\circ\tilde f]=[e_{b_0}]$을 만족한다 하자.
그러면 $B$에서 $p\circ\tilde f\simeq_p e_{b_0}$인 경로 호모토피 $F:I\times I\to B$가 존재한다($F(s,0)=p(\tilde f(s)),\ F(s,1)=b_0,\ F(0,t)=F(1,t)=b_0$).
호모토피 들기 정리에 의해 $\tilde F(0,0)=e_0$인 유일한 들기 $\tilde F:I\times I\to E$가 존재한다.
- 아래 변 $\tilde F(\cdot,0)$은 $p\circ\tilde f$의 $e_0$-들기이므로 유일성에 의해 $\tilde F(\cdot,0)=\tilde f$다.
- 세로변 $\tilde F(0,t), \tilde F(1,t)$와 윗변 $\tilde F(s,1)$은 상수경로 $e_{b_0}$의 들기이므로 연결성에 의해 이산 올 $p^{-1}(b_0)$ 안에서 상수다. 특히 $\tilde F(0,t)=e_0$, $\tilde F(s,1)=\tilde F(0,1)=e_0$, $\tilde F(1,t)=\tilde F(1,0)=\tilde f(1)=e_0$.
따라서 $\tilde F$는 $E$ 안에서 $\tilde f\simeq_p e_{e_0}$를 주는 경로 호모토피이고 $[\tilde f]=[e_{e_0}]$이다. 고로 $p_*$는 단사다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`실사영평면의 기본군 $\pi_1(\mathbb R P^2)\cong\mathbb Z/2\mathbb Z$`,
        problem: M`대척점을 동일시하는 상사상 $q:S^2\to\mathbb R P^2=S^2/{\sim}$이 2겹 피복사상임을 확인하고, $S^2$가 단순연결임을 이용해 $\pi_1(\mathbb R P^2)\cong\mathbb Z/2\mathbb Z$임을 증명하여라.`,
        hint: M`들기 대응 $\phi:\pi_1(\mathbb R P^2,b_0)\to q^{-1}(b_0)=\{e_0,-e_0\}$가 전단사임을 보이자.`,
        solution: M`
1. **2겹 피복사상:** 임의의 $x\in S^2$에 대해 반지름 $1$보다 작은 열린 구면 모자(반구보다 작은 열린공) $V\ni x$를 잡으면 $V\cap(-V)=\varnothing$이다. $q$는 열린사상이므로 $U=q(V)$는 $b=q(x)$의 열린근방이고 $q^{-1}(U)=V\sqcup(-V)$이며 $q|_V, q|_{-V}$는 $U$로의 위상동형이다.

2. **들기 대응 $\phi$:** $e_0\in S^2$, $b_0=q(e_0)$이라 두자. 올은 $q^{-1}(b_0)=\{e_0,-e_0\}$ 두 점이다. 루프 $[f]\in\pi_1(\mathbb R P^2,b_0)$를 $e_0$에서 들어 올린 경로의 끝점 $\phi([f])=\tilde f(1)\in\{e_0,-e_0\}$은 호모토피 들기 정리에 의해 잘 정의된다.
- **전사:** $S^2$는 경로연결이므로 $e_0$에서 $-e_0$으로 가는 경로 $\gamma$가 있고 $q\circ\gamma$는 $b_0$에서의 루프이며 $\phi([q\circ\gamma])=-e_0$. 상수루프는 $\phi([e_{b_0}])=e_0$.
- **단사:** $\phi([f])=\phi([g])$이면 두 들기 경로 $\tilde f,\tilde g$는 시작점($e_0$)과 끝점이 모두 같다. $S^2$가 단순연결이므로 $\tilde f\simeq_p\tilde g$이고($\tilde f*\bar{\tilde g}$가 단순연결 공간의 루프이므로 널-호모토픽), $q$를 합성하면 $f\simeq_p g$, 즉 $[f]=[g]$.

따라서 $|\pi_1(\mathbb R P^2,b_0)|=|q^{-1}(b_0)|=2$이다. 위수 $2$인 군은 동형을 제외하고 유일하므로 $\pi_1(\mathbb R P^2)\cong\mathbb Z/2\mathbb Z$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`기함수의 차수와 2차원 Borsuk–Ulam 정리`,
        problem: M`(1) 연속사상 $h:S^1\to S^1$이 기함수($h(-x)=-h(x)$)이면 유도준동형 $h_*:\pi_1(S^1)\to\pi_1(S^1)$이 영사상이 아님(실제로 홀수 배수)을 증명하여라. (2) 이를 이용해 모든 연속사상 $g:S^2\to\mathbb R^2$에 대해 $g(x)=g(-x)$인 $x\in S^2$가 존재함(2차원 Borsuk–Ulam 정리)을 증명하여라.`,
        hint: M`(1) $h$를 $S^1$의 상반원 경로 $s\mapsto e^{\pi is}$에 적용한 뒤 지수 피복사상으로 들어 올리자. (2) $g(x)\ne g(-x)$이면 $S^2$의 적도 $S^1$과 북반구 $D^2$에서 모순을 끌어내자.`,
        solution: M`
**(1) 기함수의 유도준동형:** 일반성을 잃지 않고 회전해 $h(1)=1$이라 하자. 원의 표준 루프 $\omega(s)=e^{2\pi is}$ ($0\le s\le 1$)를 보면 $\omega(s+\frac12)=-\omega(s)$다.
$f=h\circ\omega$의 $\tilde f(0)=0$인 들기 $\tilde f:[0,1]\to\mathbb R$을 잡자. $h$가 기함수이므로 모든 $s\in[0,\frac12]$에서
$$p(\tilde f(s+1/2))=h(\omega(s+1/2))=h(-\omega(s))=-h(\omega(s))=p(\tilde f(s)+1/2).$$
따라서 $\tilde f(s+\frac12)-\tilde f(s)\in\mathbb Z+\frac12$인데, 연속이고 연결구간 $[0,\frac12]$에 정의되어 있으므로 어떤 정수 $k$에 대해 상수 $k+\frac12$이다!
$s=0$과 $s=\frac12$을 대입해 더하면
$$\tilde f(1)-\tilde f(0)=\left(\tilde f(1)-\tilde f\left(\frac12\right)\right)+\left(\tilde f\left(\frac12\right)-\tilde f(0)\right)=2k+1$$
(홀수!). 따라서 $h_*(1)=2k+1\ne 0$이다.

**(2) 2차원 Borsuk–Ulam 정리:** 모든 $x\in S^2$에서 $g(x)\ne g(-x)$라고 가정하고, 연속사상 $H:S^2\to S^1$을
$$H(x)=\frac{g(x)-g(-x)}{\|g(x)-g(-x)\|}$$
로 정의하자. 그러면 $H(-x)=-H(x)$ (기함수)이다.
$H$를 적도 $S^1\subseteq S^2$로 제한한 $h=H|_{S^1}:S^1\to S^1$은 기함수이므로 (1)에 의해 $h_*\ne 0$이다.
한편 $h$는 북반구 $D^2_+\subseteq S^2$ 전체로 확장되는 $H|_{D^2_+}:D^2_+\to S^1$을 가지므로, $h=H|_{D^2_+}\circ i$ ($i:S^1\hookrightarrow D^2_+$)이고 함자성에 의해 $h_*=(H|_{D^2_+})_*\circ i_*$가 $\pi_1(D^2_+)=\{0\}$을 거쳐가 $h_*=0$이 되어 모순이다! 따라서 $g(x)=g(-x)$인 $x\in S^2$가 존재한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`단순연결 공간의 경로 유일성 특성화`,
        problem: M`경로연결 공간 $X$가 단순연결일 필요충분조건은, 임의의 두 점 $x_0,x_1\in X$에 대해 $x_0$에서 $x_1$으로 가는 임의의 두 경로 $f,g$가 서로 경로 호모토피 동치($f\simeq_p g$)인 것임을 증명하여라.`,
        solution: M`
**($\Rightarrow$):** $X$가 단순연결이고 $f,g$가 $x_0$에서 $x_1$으로 가는 두 경로라 하자. 그러면 $f*\bar g$는 $x_0$에 기저를 둔 루프다. $\pi_1(X,x_0)=\{0\}$이므로 $[f*\bar g]=[e_{x_0}]$, 즉 $f*\bar g\simeq_p e_{x_0}$이다.
양쪽 오른쪽에 경로 $g$를 곱하면
$$f\simeq_p f*e_{x_1}\simeq_p f*(\bar g*g)\simeq_p(f*\bar g)*g\simeq_p e_{x_0}*g\simeq_p g.$$

**($\Leftarrow$):** 임의의 $x_0\in X$와 $x_0$에 기저를 둔 루프 $f$를 잡자. $f$와 상수경로 $e_{x_0}$은 모두 $x_0$에서 $x_0$으로 가는 경로이므로 가정에 의해 $f\simeq_p e_{x_0}$, 즉 $[f]=[e_{x_0}]$이다. 따라서 $\pi_1(X,x_0)=\{0\}$이고, $X$가 경로연결이므로 단순연결이다.`,
      },
    ],
  },
]);
})();
