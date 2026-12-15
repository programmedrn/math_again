(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u7',
  level: '대학',
  title: '실해석학 (측도론·함수해석 입문)',
  desc: '리만 적분의 한계를 넘어 르베그 측도·적분, Fubini와 Radon-Nikodym, Lp 공간, 바나흐·힐베르트 공간의 핵심 정리를 다룬다.',
  topics: [
  // ==================================================================
  // 1. 르베그 외측도와 가측집합
  // ==================================================================
  {
    id: 'u-leb-meas',
    title: '르베그 외측도와 가측집합',
    summary: 'σ-대수와 Borel 집합, 르베그 외측도 m*, Carathéodory 가측 조건, 가산가법성·정칙성, Vitali 비가측집합과 Cantor 집합.',
    easy: M`고교 적분에서 길이·넓이는 구간이나 다각형처럼 반듯한 도형에만 정의됐다. 그런데 유리수 집합 $\mathbb Q\cap[0,1]$이나 칸토어 집합처럼 구멍이 무한히 뚫린 집합의 "길이"는 어떻게 재야 할까?

- **르베그 외측도($m^*$):** 임의의 집합 $E$를 가산 개의 열린구간들로 덮고, 그 구간 길이의 합 중 가장 작은 값(하한)을 $E$의 바깥 길이로 정의한다. 모든 부분집합에 정의되지만, 지나치게 병적인 집합에서는 덧셈 법칙이 깨진다.
- **Carathéodory 조건:** 집합 $E$가 임의의 시험집합 $A$를 깔끔하게 둘로 갈라 $m^*(A)=m^*(A\cap E)+m^*(A\cap E^c)$를 만족할 때만 "가측(measurable)"이라 부른다. 이 기준을 통과한 집합들은 합·교·여집합과 가산 연산에 닫힌 $\sigma$-대수를 이룬다.
- **Vitali 집합과 Cantor 집합:** 선택공리를 쓰면 길이를 일관되게 매길 수 없는 비가측집합(Vitali 집합)이 존재한다. 반면 Cantor 집합은 비가산 개의 점을 가지면서도 측도가 $0$인 놀라운 닫힌집합이다.`,
    concept: M`
**$\sigma$-대수와 Borel 집합.** 집합 $X$의 부분집합족 $\mathcal M\subset\mathcal P(X)$가 다음을 만족하면 **$\sigma$-대수**($\sigma$-algebra)라 한다:
1. $\varnothing\in\mathcal M$,
2. $E\in\mathcal M\implies E^c\in\mathcal M$,
3. $E_1,E_2,\dots\in\mathcal M\implies \bigcup_{n=1}^\infty E_n\in\mathcal M$.
드모르간 법칙에 의해 $\sigma$-대수는 가산교집합과 차집합에도 닫혀 있다. $\mathbb R^d$의 모든 열린집합을 포함하는 최소의 $\sigma$-대수를 **Borel $\sigma$-대수** $\mathcal B(\mathbb R^d)$라 하고, 그 원소를 **Borel 집합**이라 한다. 열린집합의 가산교집합인 $G_\delta$ 집합과 닫힌집합의 가산합집합인 $F_\sigma$ 집합은 모두 Borel 집합이다.

**르베그 외측도(Lebesgue Outer Measure).** $\mathbb R$의 임의의 부분집합 $E$에 대해, 열린구간 $I_k=(a_k,b_k)$의 길이 $\ell(I_k)=b_k-a_k$를 사용하여 **르베그 외측도**를
$$m^*(E)=\inf\left\{\sum_{k=1}^\infty \ell(I_k) : E\subset\bigcup_{k=1}^\infty I_k,\ I_k=(a_k,b_k)\right\}$$
로 정의한다($\mathbb R^d$에서는 열린 직육면체 $Q_k$의 부피 $\operatorname{vol}(Q_k)$로 대체한다). $m^*$는 다음 성질을 가진다:
- **영집합과 단조성:** $m^*(\varnothing)=0$이고, $A\subset B\implies m^*(A)\le m^*(B)$.
- **가산준가법성(Countable Subadditivity):** $m^*\!\left(\bigcup_{n=1}^\infty E_n\right)\le \sum_{n=1}^\infty m^*(E_n)$.
- **구간의 길이와 평행이동 불변성:** 임의의 구간 $I$에 대해 $m^*(I)=\ell(I)$이며, 임의의 $t\in\mathbb R$에 대해 $m^*(E+t)=m^*(E)$이다.

**Carathéodory 가측 조건과 르베그 측도.** $E\subset\mathbb R$가 임의의 시험집합 $A\subset\mathbb R$에 대해
$$m^*(A)=m^*(A\cap E)+m^*(A\cap E^c)$$
를 만족할 때 $E$를 **르베그 가측(Lebesgue measurable)**이라 한다(가산준가법성에 의해 $\ge$ 방향만 확인하면 충분하다). 르베그 가측집합 전체의 모임 $\mathcal L$은 다음을 만족한다:
1. $\mathcal L$은 $\sigma$-대수이며 $\mathcal B(\mathbb R)\subsetneq \mathcal L$이다.
2. **완비성(Completeness):** $m^*(N)=0$이면 $N\in\mathcal L$이고 $N$의 모든 부분집합도 $\mathcal L$에 속한다.
3. **가산가법성(Countable Additivity):** 쌍마다 서로소인 $E_n\in\mathcal L$에 대해 $m\!\left(\bigsqcup_{n=1}^\infty E_n\right)=\sum_{n=1}^\infty m(E_n)$이다(여기서 $m=m^*|_{\mathcal L}$).
4. **측도의 연속성:** $E_1\subset E_2\subset\cdots\in\mathcal L$이면 $m(\bigcup E_n)=\lim_{n\to\infty}m(E_n)$. 반대로 $E_1\supset E_2\supset\cdots\in\mathcal L$이고 $m(E_1)<\infty$이면 $m(\bigcap E_n)=\lim_{n\to\infty}m(E_n)$.

**정칙성(Regularity)과 근사.** $E\subset\mathbb R$가 르베그 가측인 것은 다음 각각과 동치다:
- **(외정칙성)** 임의의 $\varepsilon>0$에 대해 $E\subset U$이고 $m^*(U\setminus E)<\varepsilon$인 열린집합 $U$가 존재한다.
- **(내정칙성)** 임의의 $\varepsilon>0$에 대해 $F\subset E$이고 $m^*(E\setminus F)<\varepsilon$인 닫힌집합 $F$가 존재한다.
- **($G_\delta$/$F_\sigma$ 근사)** $E\subset G$, $m(G\setminus E)=0$인 $G_\delta$ 집합 $G$가 존재하며(또는 $F\subset E$, $m(E\setminus F)=0$인 $F_\sigma$ 집합 $F$가 존재).
특히 가측집합 $E$에 대해 $m(E)=\inf\{m(U): E\subset U,\ U\text{ 열린}\}=\sup\{m(K): K\subset E,\ K\text{ 콤팩트}\}$가 성립한다.

**Cantor 집합과 Vitali 비가측집합.** Cantor 삼진집합 $C\subset[0,1]$은 닫힌집합이면서 비가산($|C|=|\mathbb R|$)이지만 $m(C)=0$이다. 반면 선택공리를 이용해 $\mathbb R/\mathbb Q$에서 각 동치류의 대표원을 $[0,1]$ 안에 하나씩 뽑아 만든 **Vitali 집합** $V$는 $V\notin\mathcal L$이다. 즉 $\mathbb R$의 모든 부분집합 위에 평행이동 불변이고 가산가법적인 비자명 측도를 정의할 수는 없다.
`,
    proofs: [
      {
        title: M`닫힌구간 $[a,b]$의 르베그 외측도는 $b-a$이다`,
        statement: M`임의의 실수 $a\le b$에 대해 $m^*([a,b])=b-a$이다.`,
        proof: M`
**1단계 ($m^*([a,b])\le b-a$).** 임의의 $\varepsilon>0$에 대해 $[a,b]\subset(a-\varepsilon/2,\, b+\varepsilon/2)$이므로
$$m^*([a,b])\le (b+\varepsilon/2)-(a-\varepsilon/2)=b-a+\varepsilon.$$
$\varepsilon\to 0^+$를 취하면 $m^*([a,b])\le b-a$이다.

**2단계 ($m^*([a,b])\ge b-a$).** $[a,b]\subset\bigcup_{k=1}^\infty I_k$인 임의의 열린구간 덮개 $\{I_k\}$를 잡자. Heine-Borel 정리에 의해 $[a,b]$는 콤팩트하므로 유한 부분덮개 $I_{k_1},\dots,I_{k_n}$이 존재한다.
유한 덮개에 대해 $\sum_{j=1}^n \ell(I_{k_j})\ge b-a$임을 $n$에 대한 귀납법으로 보인다.
$n=1$이면 $[a,b]\subset I_{k_1}=(c,d)$이므로 $c<a\le b<d$, 즉 $d-c>b-a$.
일반적으로 $a\in I_{j_1}=(a_1,b_1)$인 구간을 택한다. $b_1>b$이면 이미 $\ell(I_{j_1})>b-a$로 끝난다. $b_1\le b$이면 $b_1\in[a,b]$이므로 $b_1\in I_{j_2}=(a_2,b_2)$인 구간을 택한다. 같은 과정을 반복하면 중복된 구간이 나올 수 없으므로 유한 번 만에 $b_m>b$에 도달하며($a_1<a$, $a_{r+1}<b_r$ for $1\le r<m$),
$$\sum_{j=1}^n \ell(I_{k_j})\ge \sum_{r=1}^m (b_r-a_r)=b_m-a_1+\sum_{r=1}^{m-1}(b_r-a_{r+1})>b-a.$$
따라서 $\sum_{k=1}^\infty \ell(I_k)\ge \sum_{j=1}^n \ell(I_{k_j})\ge b-a$이며, 모든 덮개에 대해 하한을 취하면 $m^*([a,b])\ge b-a$이다.`,
      },
      {
        title: M`Carathéodory 가측집합족 $\mathcal L$의 $\sigma$-대수 구조와 가산가법성`,
        statement: M`Carathéodory 조건을 만족하는 집합족 $\mathcal L$은 $\sigma$-대수이며, $m=m^*|_{\mathcal L}$는 가산가법적이다.`,
        proof: M`
**1단계 (여집합과 유한합집합).** 조건 $m^*(A)=m^*(A\cap E)+m^*(A\cap E^c)$는 $E$와 $E^c$에 대칭이므로 $E\in\mathcal L\implies E^c\in\mathcal L$이고 자명하게 $\varnothing\in\mathcal L$이다.
$E_1,E_2\in\mathcal L$이라 하자. 임의의 $A\subset\mathbb R$에 $E_1$의 가측성을 먼저 적용하고, $A\cap E_1^c$에 $E_2$의 가측성을 적용하면
$$m^*(A)=m^*(A\cap E_1)+m^*(A\cap E_1^c\cap E_2)+m^*(A\cap (E_1\cup E_2)^c).$$
한편 $(A\cap E_1)\cup(A\cap E_1^c\cap E_2)=A\cap(E_1\cup E_2)$이므로 준가법성에 의해
$$m^*(A)\ge m^*(A\cap(E_1\cup E_2))+m^*(A\cap(E_1\cup E_2)^c).$$
따라서 $E_1\cup E_2\in\mathcal L$이며, $\mathcal L$은 대수(algebra)이다.

**2단계 (유한가법성).** $E_1,\dots,E_n\in\mathcal L$이 쌍마다 서로소이면, 귀납법으로 임의의 $A$에 대해
$$m^*\!\left(A\cap \bigsqcup_{k=1}^n E_k\right)=\sum_{k=1}^n m^*(A\cap E_k)$$
가 성립한다($n=2$일 때 $A'=A\cap(E_1\cup E_2)$에 $E_1$의 가측성을 적용).

**3단계 (가산합집합과 가산가법성).** $F_1,F_2,\dots\in\mathcal L$이 주어졌을 때 서로소화 $E_1=F_1$, $E_k=F_k\setminus\bigcup_{j<k}F_j\in\mathcal L$를 두면 $\bigcup_{k=1}^\infty F_k=\bigsqcup_{k=1}^\infty E_k=:E$이다.
$S_n=\bigsqcup_{k=1}^n E_k\in\mathcal L$에 대해 $S_n\subset E\implies E^c\subset S_n^c$이므로, 임의의 $A$에 대해
$$m^*(A)=m^*(A\cap S_n)+m^*(A\cap S_n^c)\ge \sum_{k=1}^n m^*(A\cap E_k)+m^*(A\cap E^c).$$
$n\to\infty$를 취하고 가산준가법성을 쓰면
$$m^*(A)\ge \sum_{k=1}^\infty m^*(A\cap E_k)+m^*(A\cap E^c)\ge m^*(A\cap E)+m^*(A\cap E^c)\ge m^*(A).$$
모든 부등호가 등호가 되므로 $E\in\mathcal L$이다. 또한 $A=E$를 대입하면 $m^*(E)=\sum_{k=1}^\infty m^*(E_k)$가 되어 가산가법성이 증명된다.`,
      },
      {
        title: '르베그 가측집합의 외정칙성과 내정칙성',
        statement: M`$E\in\mathcal L$이면 임의의 $\varepsilon>0$에 대해 $F\subset E\subset U$이고 $m(U\setminus E)<\varepsilon$, $m(E\setminus F)<\varepsilon$인 닫힌집합 $F$와 열린집합 $U$가 존재한다.`,
        proof: M`
**1단계 (외정칙성, 유한측도 경우).** $m(E)<\infty$라 하자. 외측도 정의에 의해 $E\subset U:=\bigcup_{k=1}^\infty I_k$ ($I_k$ 열린구간)이고 $\sum_{k=1}^\infty\ell(I_k)<m(E)+\varepsilon$인 덮개가 존재한다. $U$는 열린집합이므로 Borel(따라서 가측)이고 $m(U)\le\sum\ell(I_k)<m(E)+\varepsilon$이다. $E\in\mathcal L$이고 $m(E)<\infty$이므로
$$m(U\setminus E)=m(U)-m(E)<\varepsilon.$$

**2단계 (외정칙성, 일반 경우).** $E_n=E\cap[-n,n]$이라 두면 $m(E_n)\le 2n<\infty$이고 $E=\bigcup_{n=1}^\infty E_n$이다. 1단계에 의해 각 $n$마다 $E_n\subset U_n$ ($U_n$ 열린)이고 $m(U_n\setminus E_n)<\varepsilon/2^n$이 되게 잡는다. $U=\bigcup_{n=1}^\infty U_n$은 열린집합이고 $U\setminus E\subset \bigcup_{n=1}^\infty (U_n\setminus E_n)$이므로
$$m(U\setminus E)\le \sum_{n=1}^\infty m(U_n\setminus E_n)<\sum_{n=1}^\infty \frac{\varepsilon}{2^n}=\varepsilon.$$

**3단계 (내정칙성).** $E^c\in\mathcal L$에 외정칙성을 적용하면 $E^c\subset V$ ($V$ 열린)이고 $m(V\setminus E^c)<\varepsilon$인 $V$가 존재한다. $F:=V^c$는 닫힌집합이고 $F\subset E$이며, $E\setminus F=E\cap V=V\setminus E^c$이므로 $m(E\setminus F)<\varepsilon$이다.`,
      },
      {
        title: 'Vitali 비가측집합의 존재성',
        statement: M`선택공리를 가정하면 $[0,1]$의 부분집합 중 르베그 가측이 아닌 집합 $V$가 존재한다.`,
        proof: M`
$[0,1]$ 위에 동치관계 $x\sim y \iff x-y\in\mathbb Q$를 정의하자. 선택공리에 의해 각 동치류에서 정확히 하나의 원소를 골라 모은 집합을 $V\subset[0,1]$이라 하자.
유리수 집합 $\mathbb Q\cap[-1,1]$은 가산이므로 $\{r_1,r_2,\dots\}$로 나열하고, 평행이동 $V_k=V+r_k$를 생각한다.

**1단계 (쌍마다 서로소).** 만약 $z\in V_j\cap V_k$이면 $z=v_1+r_j=v_2+r_k$ ($v_1,v_2\in V$)이므로 $v_1-v_2=r_k-r_j\in\mathbb Q$, 즉 $v_1\sim v_2$이다. $V$는 동치류당 원소가 하나뿐이므로 $v_1=v_2$이고 따라서 $r_j=r_k$, $j=k$이다.

**2단계 (포함 관계).** 임의의 $x\in[0,1]$에 대해 $x\sim v$인 $v\in V$가 유일하게 존재한다. 이때 $r=x-v\in\mathbb Q\cap[-1,1]$이므로 $x=v+r\in\bigcup_{k=1}^\infty V_k$이다. 또한 각 $V_k\subset[-1,2]$이므로
$$[0,1]\subset\bigsqcup_{k=1}^\infty V_k\subset[-1,2].$$

**3단계 (모순 도출).** 만약 $V\in\mathcal L$이면 평행이동 불변성에 의해 모든 $V_k\in\mathcal L$이고 $m(V_k)=m(V)$이다. 가산가법성과 단조성을 적용하면
$$1=m([0,1])\le \sum_{k=1}^\infty m(V_k)=\sum_{k=1}^\infty m(V)\le m([-1,2])=3.$$
그러나 $m(V)=0$이면 가운데 합이 $0$이 되어 $1\le 0$으로 모순이고, $m(V)>0$이면 가운데 합이 $\infty$가 되어 $\infty\le 3$으로 모순이다. 따라서 $V\notin\mathcal L$이다.`,
      },
    ],
    examples: [
      {
        title: '가산집합과 Cantor 삼진집합의 측도는 0이다',
        problem: M`임의의 가산집합 $A=\{a_1,a_2,\dots\}\subset\mathbb R$과 Cantor 삼진집합 $C\subset[0,1]$의 르베그 측도가 모두 $0$임을 보여라.`,
        solution: M`
1. **가산집합:** 임의의 $\varepsilon>0$에 대해 각 $a_k$를 열린구간 $I_k=(a_k-\frac{\varepsilon}{2^{k+1}},\,a_k+\frac{\varepsilon}{2^{k+1}})$로 덮으면 $A\subset\bigcup_{k=1}^\infty I_k$이고
$$m^*(A)\le \sum_{k=1}^\infty \ell(I_k)=\sum_{k=1}^\infty \frac{\varepsilon}{2^k}=\varepsilon.$$
$\varepsilon>0$이 임의이므로 $m^*(A)=0$이고, 완비성에 의해 $A\in\mathcal L$, $m(A)=0$이다. 특히 $m(\mathbb Q)=0$.

2. **Cantor 집합:** $C_0=[0,1]$에서 가운데 열린 $1/3$ 구간을 반복 제거해 얻는 닫힌집합열 $C_0\supset C_1\supset C_2\supset\cdots$에 대해 $C=\bigcap_{n=0}^\infty C_n$이다. $C_n$은 길이 $3^{-n}$인 서로소 닫힌구간 $2^n$개의 합집합이므로 $m(C_n)=(2/3)^n$이다. $m(C_0)=1<\infty$이므로 측도의 위에서의 연속성에 의해
$$m(C)=\lim_{n\to\infty}m(C_n)=\lim_{n\to\infty}\left(\frac23\right)^n=0.$$
한편 $C$의 원소는 삼진전개에서 자릿수 $\{0,2\}$만 쓰는 수들이므로 $2^{\mathbb N}$과 일대일 대응되어 비가산이다. 즉 "비가산"과 "측도가 양수"는 전혀 다르다.`,
      },
      {
        title: 'Fat Cantor 집합 (내부가 비어 있지만 양의 측도를 갖는 닫힌집합)',
        problem: M`구간 $[0,1]$에서 $n$번째 단계마다 남은 $2^{n-1}$개의 닫힌구간 각각의 가운데에서 길이 $\dfrac{\alpha}{4^n}$ ($0<\alpha<1$)인 열린구간을 제거하여 얻은 집합 $C_\alpha$가 닫혀 있고 내부가 비어 있으며 $m(C_\alpha)=1-\dfrac{\alpha}{2}>0$임을 보여라.`,
        solution: M`
$n$번째 단계에서 제거되는 열린구간의 총길이는 $2^{n-1}\cdot\dfrac{\alpha}{4^n}=\dfrac{\alpha}{2^{n+1}}$이다.
제거된 모든 열린구간들의 합집합 $U$는 쌍마다 서로소이므로
$$m(U)=\sum_{n=1}^\infty \frac{\alpha}{2^{n+1}}=\frac{\alpha}{2}.$$
$C_\alpha=[0,1]\setminus U$는 닫힌집합(따라서 Borel 가측)이며
$$m(C_\alpha)=m([0,1])-m(U)=1-\frac{\alpha}{2}>0.$$
이제 $C_\alpha$의 내부가 비어 있음을 보이자. $n$단계 후 남은 각 닫힌구간의 길이 $l_n$은 $2^n l_n = m(C_{\alpha,n})\le 1$이므로 $l_n\le 2^{-n}\to 0$이다. 따라서 어떤 비어 있지 않은 열린구간 $(a,b)\subset[0,1]$도 충분히 큰 $n$에 대해 $2^{-n}<b-a$가 되어 $C_{\alpha,n}$ 안에 완전히 포함될 수 없다. 즉 $C_\alpha^\circ=\varnothing$이다.`,
      },
      {
        title: '영집합의 완비성과 Borel 대 Lebesgue의 차이',
        problem: M`$m^*(N)=0$이면 $N\in\mathcal L$임을 직접 증명하고, 이를 통해 $\mathcal B(\mathbb R)\subsetneq \mathcal L$인 이유를 기수(cardinality) 관점에서 설명하여라.`,
        solution: M`
**1단계 ($m^*(N)=0 \implies N\in\mathcal L$).** 임의의 시험집합 $A\subset\mathbb R$에 대해 $A\cap N\subset N$이므로 단조성에 의해 $m^*(A\cap N)\le m^*(N)=0$, 즉 $m^*(A\cap N)=0$이다. 또 $A\cap N^c\subset A$이므로 $m^*(A\cap N^c)\le m^*(A)$. 따라서
$$m^*(A\cap N)+m^*(A\cap N^c)=0+m^*(A\cap N^c)\le m^*(A).$$
역부등식은 준가법성으로 항상 성립하므로 $N\in\mathcal L$이다.

**2단계 ($\mathcal B(\mathbb R)\subsetneq\mathcal L$).** Cantor 집합 $C$는 $m(C)=0$이므로 $C$의 모든 부분집합 $S\subset C$는 $m^*(S)=0$이 되어 $\mathcal L$에 속한다. $|C|=\mathfrak c=2^{\aleph_0}$이므로 $|\mathcal L|\ge |\mathcal P(C)|=2^{\mathfrak c}$이다. 반면 $\mathcal B(\mathbb R)$는 가산 개의 유리수 끝점 열린구간에서 초한귀납법으로 생성되므로 $|\mathcal B(\mathbb R)|=\mathfrak c<2^{\mathfrak c}$이다. 따라서 르베그 가측이지만 Borel 집합이 아닌 집합이 반드시 존재한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`구간과 유리수 집합의 조합 측도 계산`,
        problem: M`집합 $E=\bigl(([0,3]\setminus\mathbb Q)\cup(\mathbb Q\cap[-10,10])\bigr)\setminus(1,2)$가 르베그 가측임을 밝히고 $m(E)$를 구하여라.`,
        answer: M`$2$`,
        solution: M`
$[0,3]$, $(1,2)$, $[-10,10]$은 구간(Borel 집합)이고 $\mathbb Q$는 가산집합(따라서 $F_\sigma$ Borel 집합)이므로 $E\in\mathcal B(\mathbb R)\subset\mathcal L$이다.
$[0,3]\setminus(1,2)=[0,1]\cup[2,3]$은 길이 합이 $2$이다. $E$는 $[0,1]\cup[2,3]$에서 가산집합을 빼고 가산집합을 더한 집합이므로 대칭차 $E\triangle([0,1]\cup[2,3])\subset\mathbb Q$의 측도가 $0$이다.
따라서 $m(E)=m([0,1]\cup[2,3])=1+1=2$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`외측도의 스케일링과 평행이동 불변성`,
        problem: M`임의의 $E\subset\mathbb R$와 실수 $c\in\mathbb R,\ t\in\mathbb R$에 대해 $m^*(cE+t)=|c|\,m^*(E)$임을 증명하여라($0\cdot\infty=0$으로 약속한다).`,
        solution: M`
$c=0$이면 $cE+t=\{t\}$ 또는 $\varnothing$이므로 양변이 모두 $0$이다.
$c\ne 0$이라 하자. 열린구간 $I=(a,b)$에 대해 $cI+t$도 열린구간이며 길이는 $\ell(cI+t)=|c|(b-a)=|c|\ell(I)$이다.
$E\subset\bigcup_{k=1}^\infty I_k$이면 $cE+t\subset\bigcup_{k=1}^\infty (cI_k+t)$이므로
$$m^*(cE+t)\le \sum_{k=1}^\infty \ell(cI_k+t)=|c|\sum_{k=1}^\infty \ell(I_k).$$
우변의 하한을 취하면 $m^*(cE+t)\le |c|m^*(E)$이다.
역으로 이 부등식을 집합 $E'=cE+t$와 상수 $c^{-1},\ -c^{-1}t$에 적용하면 $E=c^{-1}E'-c^{-1}t$이므로 $m^*(E)\le |c|^{-1}m^*(cE+t)$, 즉 $|c|m^*(E)\le m^*(cE+t)$를 얻는다.`,
      },
      {
        difficulty: 1,
        title: M`측도의 연속성 적용과 $m(E_1)<\infty$ 조건의 필요성`,
        problem: M`(1) $E_n=\left[0,\,1+\frac{1}{n}\right]\setminus\left(\frac{1}{n},\,\frac{1}{2}\right)$일 때 $m\!\left(\bigcap_{n=1}^\infty E_n\right)$과 $m\!\left(\bigcup_{n=1}^\infty E_n\right)$을 구하여라. (2) $F_n=[n,\infty)$에 대해 $\lim_{n\to\infty}m(F_n)$과 $m\!\left(\bigcap_{n=1}^\infty F_n\right)$을 비교하여라.`,
        answer: M`(1) $\bigcap E_n=\{0\}\cup[\frac12,1]$ 측도 $\frac12$, $\bigcup E_n=[0,2]$ 측도 $2$ (2) $\infty \ne 0$`,
        solution: M`
(1) $x\in\bigcap_{n=1}^\infty E_n$이려면 모든 $n\ge 1$에 대해 $0\le x\le 1+\frac1n$이고 $x\notin(\frac1n,\frac12)$이어야 하므로 $x\in[0,1]$이면서 $x\notin(0,\frac12)$이다. 즉 $\bigcap_{n=1}^\infty E_n=\{0\}\cup[\frac12,1]$이고 측도는 $\frac12$이다.
한편 $E_1=[0,2]$이고 $E_n\subset[0,2]$이므로 $\bigcup_{n=1}^\infty E_n=[0,2]$, 측도는 $2$이다.

(2) $F_1\supset F_2\supset\cdots$이고 각 $m(F_n)=\infty$이므로 $\lim_{n\to\infty}m(F_n)=\infty$이다. 반면 $\bigcap_{n=1}^\infty F_n=\varnothing$이므로 $m(\bigcap F_n)=0$이다. 측도의 위에서의 연속성에서 $m(F_1)<\infty$ 가정이 필수적임을 보여준다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`대칭차의 측도가 0이면 가측성과 측도가 보존된다`,
        problem: M`$E\in\mathcal L$이고 $m^*(E\triangle F)=0$이면 $F\in\mathcal L$이고 $m(F)=m(E)$임을 증명하여라.`,
        solution: M`
$E\setminus F\subset E\triangle F$와 $F\setminus E\subset E\triangle F$는 모두 외측도가 $0$이므로 완비성에 의해 $\mathcal L$에 속하고 측도가 $0$이다.
이제 $F=(E\setminus(E\setminus F))\cup(F\setminus E)$로 쓸 수 있으므로 $\mathcal L$의 닫힘 성질에 의해 $F\in\mathcal L$이다.
또한 $E\subset F\cup(E\setminus F)$에서 $m(E)\le m(F)+m(E\setminus F)=m(F)$이고, 대칭적으로 $m(F)\le m(E)$이므로 $m(F)=m(E)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`모든 Borel 집합은 르베그 가측이다`,
        problem: M`임의의 반직선 $(a,\infty)$가 Carathéodory 조건을 만족함을 직접 보여 $\mathcal B(\mathbb R)\subset\mathcal L$임을 증명하여라.`,
        hint: M`시험집합 $A$를 덮는 열린구간 $I_k$를 $I_k\cap(a,\infty)$와 $I_k\cap(-\infty,a]$로 쪼개자.`,
        solution: M`
$\mathcal L$은 $\sigma$-대수이고 $\mathcal B(\mathbb R)$은 모든 반직선 $(a,\infty)$에 의해 생성되므로, 임의의 $a\in\mathbb R$에 대해 $E=(a,\infty)\in\mathcal L$임만 보이면 충분하다.
임의의 $A\subset\mathbb R$를 잡자. $m^*(A)=\infty$이면 자명하므로 $m^*(A)<\infty$라 가정한다.
임의의 $\varepsilon>0$에 대해 $A\subset\bigcup_{k=1}^\infty I_k$ ($I_k$ 열린구간)이고 $\sum_{k=1}^\infty \ell(I_k)<m^*(A)+\varepsilon$인 덮개를 택한다.
각 $k$에 대해 $I_k'=I_k\cap(a,\infty)$와 $I_k''=I_k\cap(-\infty,a]$로 두면 $I_k',I_k''$는 (공집합이거나) 구간이고 $\ell(I_k')+\ell(I_k'')=\ell(I_k)$이다. 또한 $A\cap E\subset\bigcup_k I_k'$이고 $A\cap E^c\subset\bigcup_k I_k''$이므로
$$m^*(A\cap E)+m^*(A\cap E^c)\le \sum_{k=1}^\infty m^*(I_k')+\sum_{k=1}^\infty m^*(I_k'')=\sum_{k=1}^\infty \ell(I_k)<m^*(A)+\varepsilon.$$
$\varepsilon\to 0^+$를 취하면 $m^*(A\cap E)+m^*(A\cap E^c)\le m^*(A)$, 즉 $E\in\mathcal L$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`일반화 Fat Cantor 집합의 측도와 위상적 성질`,
        problem: M`수열 $\{\beta_n\}_{n=1}^\infty$이 $0<\beta_n<1$이고 $\sum_{n=1}^\infty 2^{n-1}\beta_n < 1$을 만족할 때, $[0,1]$에서 $n$단계마다 남은 $2^{n-1}$개의 닫힌구간 각각의 정중앙에서 길이 $\beta_n$인 열린구간을 제거하여 집합 $K$를 만든다. $\beta_n=\dfrac{1}{4^n}$일 때 $m(K)$를 구하고, $K$가 어디서도 조밀하지 않은(nowhere dense) 닫힌집합임을 보여라.`,
        answer: M`$m(K)=\dfrac12$`,
        solution: M`
$n$단계에서 제거되는 $2^{n-1}$개의 열린구간은 서로소이며, 길이의 합은 $2^{n-1}\cdot\dfrac{1}{4^n}=\dfrac{1}{2^{n+1}}$이다.
제거된 모든 열린구간의 합집합 $U$는 쌍마다 서로소인 열린구간들의 가산합집합이므로
$$m(U)=\sum_{n=1}^\infty \frac{1}{2^{n+1}}=\frac12.$$
따라서 $K=[0,1]\setminus U$는 닫힌집합이고 $m(K)=1-\frac12=\frac12$이다.

$n$단계 후 남아 있는 $2^n$개의 닫힌구간은 모두 길이가 같고, 각 길이를 $l_n$이라 하면 $2^n l_n=1-\sum_{j=1}^n \frac{1}{2^{j+1}}=\frac12+\frac{1}{2^{n+1}}<1$이므로 $l_n<2^{-n}$이다.
따라서 임의의 비어 있지 않은 열린구간 $(a,b)\subset[0,1]$에 대해 $2^{-n}<b-a$가 되도록 $n$을 잡으면 $(a,b)$는 어느 하나의 잔여 닫힌구간에도 포함될 수 없으므로 반드시 $U$의 점을 포함한다. 즉 $K$는 닫혀 있고 내부가 비어 있으므로($(\overline{K})^\circ=K^\circ=\varnothing$) 어디서도 조밀하지 않다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`임의의 집합에 대한 $G_\delta$ 외포(Measurable Cover)`,
        problem: M`임의의 집합 $E\subset\mathbb R$ (가측이 아니어도 됨)에 대해 $E\subset G$이고 $m^*(E)=m(G)$인 $G_\delta$ 집합 $G$가 존재함을 증명하여라.`,
        solution: M`
$m^*(E)=\infty$이면 $G=\mathbb R$로 두면 된다. $m^*(E)<\infty$라 하자.
각 $n\in\mathbb N$에 대해 외측도 정의에 의해 $E\subset U_n$ ($U_n$ 열린집합)이고 $m(U_n)<m^*(E)+\frac1n$인 열린집합 $U_n$을 고를 수 있다.
이제 $G=\bigcap_{n=1}^\infty U_n$으로 두면 $G$는 $G_\delta$ 집합(따라서 Borel 가측)이고 $E\subset G\subset U_n$이다.
단조성에 의해 모든 $n\ge 1$에 대해
$$m^*(E)\le m(G)\le m(U_n)<m^*(E)+\frac1n.$$
$n\to\infty$를 취하면 $m(G)=m^*(E)$를 얻는다. (주의: $E$가 비가측이면 $m(G\setminus E)=0$은 성립하지 않고, 대신 $m^*(G\setminus E)>0$이 된다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`외정칙성으로부터 가측성 역추론`,
        problem: M`$E\subset\mathbb R$에 대해 임의의 $\varepsilon>0$마다 $E\subset U$ ($U$ 열린)이고 $m^*(U\setminus E)<\varepsilon$인 열린집합 $U$가 존재하면 $E\in\mathcal L$임을 증명하여라.`,
        solution: M`
각 $n\in\mathbb N$에 대해 $E\subset U_n$ ($U_n$ 열린)이고 $m^*(U_n\setminus E)<\frac1n$인 $U_n$을 택하자.
$G=\bigcap_{n=1}^\infty U_n$으로 두면 $G\in\mathcal B(\mathbb R)\subset\mathcal L$이고 $E\subset G$이다.
또한 모든 $n$에 대해 $G\setminus E\subset U_n\setminus E$이므로
$$m^*(G\setminus E)\le m^*(U_n\setminus E)<\frac1n.$$
따라서 $m^*(G\setminus E)=0$이고, 완비성에 의해 $G\setminus E\in\mathcal L$이다.
그러므로 $E=G\setminus(G\setminus E)\in\mathcal L$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Borel-Cantelli 보조정리',
        problem: M`가측집합열 $\{E_n\}_{n=1}^\infty\subset\mathcal L$이 $\displaystyle\sum_{n=1}^\infty m(E_n)<\infty$를 만족하면, 무한히 많은 $E_n$에 속하는 점들의 집합 $\limsup_{n\to\infty} E_n = \bigcap_{N=1}^\infty \bigcup_{n=N}^\infty E_n$의 측도가 $0$임을 증명하고, 이를 이용해 임의의 $\alpha>2$에 대해 $|x-p/q|<q^{-\alpha}$를 만족하는 유리수 $p/q$가 무한히 많은 실수 $x\in[0,1]$의 집합은 측도가 $0$임을 보여라.`,
        hint: M`$q$를 고정하고 분자 $p\in\{0,1,\dots,q\}$에 대한 구간들의 합집합을 $E_q$로 둔다.`,
        solution: M`
**1단계 (Borel-Cantelli 보조정리).** $A=\limsup E_n=\bigcap_{N=1}^\infty \bigcup_{n=N}^\infty E_n$이라 하자. 임의의 $N\ge 1$에 대해 $A\subset \bigcup_{n=N}^\infty E_n$이므로
$$m(A)\le m\!\left(\bigcup_{n=N}^\infty E_n\right)\le \sum_{n=N}^\infty m(E_n).$$
급수 $\sum_{n=1}^\infty m(E_n)$이 수렴하므로 $N\to\infty$일 때 꼬리합 $\sum_{n=N}^\infty m(E_n)\to 0$이다. 따라서 $m(A)=0$.

**2단계 (디오판토스 근사 응용).** 각 $q\ge 1$에 대해
$$E_q=\bigcup_{p=0}^q \left(\frac pq-\frac{1}{q^\alpha},\,\frac pq+\frac{1}{q^\alpha}\right)\cap[0,1]$$
라 두면 $m(E_q)\le (q+1)\cdot \frac{2}{q^\alpha}\le \frac{4}{q^{\alpha-1}}$이다. $\alpha>2$이므로 $\alpha-1>1$이고 $\sum_{q=1}^\infty m(E_q)\le 4\sum_{q=1}^\infty q^{-(\alpha-1)}<\infty$이다. Borel-Cantelli 보조정리에 의해 $m(\limsup_{q\to\infty}E_q)=0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Steinhaus 정리 (차집합의 내점)',
        problem: M`$E\in\mathcal L$이고 $0<m(E)<\infty$이면 차집합 $E-E=\{x-y : x,y\in E\}$가 원점의 열린근방 $(-\delta,\delta)$를 포함함을 증명하여라.`,
        hint: M`외정칙성으로 $E\subset U$이고 $m(U)<\frac43 m(E)$인 열린집합 $U$를 잡고, $U$의 구성 열린구간 중 하나 $I$에서 $m(E\cap I)>\frac34 m(I)$임을 이용하자.`,
        solution: M`
외정칙성에 의해 $E\subset U$ ($U$ 열린)이고 $m(U)<\frac43 m(E)$인 열린집합 $U$가 존재한다.
$\mathbb R$의 열린집합 $U$는 가산 개의 서로소 열린구간들의 합집합 $U=\bigsqcup_k I_k$로 쓸 수 있다.
만약 모든 $k$에 대해 $m(E\cap I_k)\le \frac34 m(I_k)$이면 합했을 때 $m(E)\le \frac34 m(U)<m(E)$가 되어 모순이다. 따라서 $m(E\cap I)>\frac34 m(I)$인 열린구간 $I=(a,b)$가 존재한다.

이제 $A=E\cap I$라 하고 $\delta=\frac12(b-a)>0$라 두자. 임의의 $t\in(-\delta,\delta)$에 대해 $A\cap(A+t)\ne\varnothing$임을 보이면 $t\in E-E$가 되어 증명이 끝난다.
만약 $A\cap(A+t)=\varnothing$이라면, $A\cup(A+t)\subset I\cup(I+t)$이고 $I\cup(I+t)$는 길이 $(b-a)+|t|<\frac32(b-a)$인 구간이므로
$$\frac32(b-a) < 2m(A) = m(A)+m(A+t) = m(A\cup(A+t)) \le m(I\cup(I+t)) < \frac32(b-a),$$
모순이다! 따라서 모든 $t\in(-\delta,\delta)$에 대해 $A\cap(A+t)\ne\varnothing$, 즉 $(-\delta,\delta)\subset E-E$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '유한 외측도 집합의 가측성 판정법',
        problem: M`$E\subset\mathbb R$가 유한 외측도를 갖는 가측집합 $B$ 안에 포함될 때($E\subset B\in\mathcal L$, $m(B)<\infty$), $E\in\mathcal L \iff m^*(E)+m^*(B\setminus E)=m(B)$임을 증명하여라.`,
        hint: M`$E\subset G$인 $G_\delta$ 외포를 이용해 $m(G)=m^*(E)$를 쓰고, $G\subset B$가 되도록 $G\cap B$로 교체하자.`,
        solution: M`
$(\implies)$ $E\in\mathcal L$이면 $B=(B\cap E)\sqcup(B\setminus E)$이므로 가법성에 의해 자명하다.

$(\Longleftarrow)$ $m^*(E)+m^*(B\setminus E)=m(B)<\infty$라 가정하자. 문제 7의 $G_\delta$ 외포 정리에 의해 $E\subset G_0$이고 $m(G_0)=m^*(E)$인 가측집합 $G_0$가 존재한다. $G=G_0\cap B\in\mathcal L$이라 두면 $E\subset G\subset B$이고 $m^*(E)\le m(G)\le m(G_0)=m^*(E)$이므로 $m(G)=m^*(E)$이다.
이제 $B\setminus E=(B\setminus G)\sqcup(G\setminus E)$에서 $B\setminus G\in\mathcal L$이므로 Carathéodory 가측 조건을 $A=B\setminus E$와 가측집합 $B\setminus G$에 적용하면
$$m^*(B\setminus E)=m^*((B\setminus E)\cap(B\setminus G))+m^*((B\setminus E)\cap G)=m(B\setminus G)+m^*(G\setminus E).$$
양변에 $m(G)=m^*(E)$를 더하면 $m(G)+m(B\setminus G)=m(B)$이므로
$$m(B)=m^*(E)+m^*(B\setminus E)=m(B)+m^*(G\setminus E).$$
$m(B)<\infty$이므로 소거하여 $m^*(G\setminus E)=0$을 얻는다. 완비성에 의해 $G\setminus E\in\mathcal L$이고, 따라서 $E=G\setminus(G\setminus E)\in\mathcal L$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '양의 외측도를 갖는 모든 집합은 비가측 부분집합을 포함한다',
        problem: M`$m^*(E)>0$인 임의의 집합 $E\subset\mathbb R$는 르베그 비가측 부분집합을 포함함을 증명하여라.`,
        hint: M`$E=\bigcup_{n\in\mathbb Z}(E\cap[n,n+1])$이므로 $E\subset[0,1]$인 경우로 환원한 뒤 Vitali 동치류를 $E$ 안에서 택하자.`,
        solution: M`
$E=\bigcup_{n\in\mathbb Z}(E\cap[n,n+1])$이므로 가산준가법성에 의해 어떤 $n$에 대해 $m^*(E\cap[n,n+1])>0$이다. 평행이동 불변성에 의해 일반성을 잃지 않고 $E\subset[0,1]$이고 $m^*(E)>0$이라 가정하자.

$E$ 위에 동치관계 $x\sim y \iff x-y\in\mathbb Q$를 주고, 선택공리로 각 동치류에서 대표원 하나씩을 뽑은 집합을 $A\subset E$라 하자. 유리수 $\{r_k\}_{k=1}^\infty=\mathbb Q\cap[-1,1]$에 대해 $A_k=A+r_k$는 쌍마다 서로소이며, 임의의 $x\in E$는 어떤 $a\in A$와 $r_k\in\mathbb Q\cap[-1,1]$에 대해 $x=a+r_k$이므로
$$E\subset \bigsqcup_{k=1}^\infty A_k \subset [-1,2].$$
만약 $A\in\mathcal L$이라면 $m(A_k)=m(A)$이고:
- $m(A)=0$이면 $m^*(E)\le \sum_{k=1}^\infty m(A_k)=0$이 되어 $m^*(E)>0$에 모순이다.
- $m(A)>0$이면 $\sum_{k=1}^\infty m(A_k)=\infty\le m([-1,2])=3$이 되어 모순이다.
따라서 $A\subset E$는 르베그 비가측 집합이다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 가측함수와 수렴의 종류 (Egorov·Lusin)
  // ==================================================================
  {
    id: 'u-meas-func',
    title: '가측함수와 수렴의 종류 (Egorov·Lusin)',
    summary: '가측함수의 동치정의와 극한 보존성, 단순함수 근사정리, 거의 모든 곳(a.e.), Egorov 정리, Lusin 정리, 측도수렴과 Riesz 부분수열.',
    easy: M`리만 적분에서는 정의역을 가로(x축)로 잘게 쪼개지만, 르베그 적분에서는 **치역(y축)을 가로선으로 잘라** 함수값이 특정 높이에 들어가는 x들의 집합의 측도를 잰다. 이 작업이 가능하려면 치역 구간의 역상이 모두 가측집합이어야 하는데, 그런 함수가 바로 **가측함수**다.

- **단순함수 근사:** 유한 개의 값만 취하는 계단 모양(단순함수)을 아래서부터 차곡차곡 쌓아 임의의 비음 가측함수를 극한으로 완벽히 근사할 수 있다.
- **거의 모든 곳(a.e.):** 측도가 $0$인 집합 위에서 일어나는 일은 적분에 아무 영향을 주지 않는다. 가측함수는 영집합 위에서 값을 바꿔도 여전히 가측이다.
- **Littlewood의 세 원리 중 둘:** 유한측도 위에서 (1) 가측함수는 아주 작은 예외 집합만 빼면 연속함수와 같다(**Lusin 정리**), (2) 점별 수렴하는 함수열은 아주 작은 예외 집합만 빼면 균등수렴한다(**Egorov 정리**).
- **측도수렴:** 점마다 수렴하지 않더라도 오차가 큰 영역의 측도가 $0$으로 줄어드는 수렴이며, 항상 a.e. 수렴하는 부분수열을 품고 있다(**Riesz 정리**).`,
    concept: M`
**가측함수의 정의와 동치조건.** 가측집합 $E\in\mathcal L$ 위에 정의된 확장실수값 함수 $f:E\to[-\infty,\infty]$에 대해 다음 조건은 모두 동치이며, 이를 만족할 때 $f$를 **(르베그) 가측함수**라 한다:
1. 모든 $a\in\mathbb R$에 대해 $\{x\in E : f(x)>a\}\in\mathcal L$,
2. 모든 $a\in\mathbb R$에 대해 $\{x\in E : f(x)\ge a\}\in\mathcal L$,
3. 모든 $a\in\mathbb R$에 대해 $\{x\in E : f(x)<a\}\in\mathcal L$,
4. 모든 $a\in\mathbb R$에 대해 $\{x\in E : f(x)\le a\}\in\mathcal L$.
유한실수값 함수 $f:E\to\mathbb R$의 경우 이는 모든 열린집합(또는 모든 Borel 집합) $B$에 대해 $f^{-1}(B)\in\mathcal L$임과 동치다. ($\mathcal L$ 대신 $\mathcal B(\mathbb R)$을 요구하면 **Borel 가측함수**라 한다.)

**연산과 극한의 보존성.** $f,g$가 가측이면 $af+bg$, $fg$, $|f|$, $f^+=\max(f,0)$, $f^-=\max(-f,0)$도 가측이다(단 $\infty-\infty$ 부정형이 생기지 않을 때). 연속함수 $\Phi:\mathbb R\to\mathbb R$와 르베그 가측함수 $f$의 합성 $\Phi\circ f$는 가측이지만, 역순 $f\circ\Phi$는 일반적으로 가측이 아닐 수 있다(Borel 가측이면 보존).
또한 가측함수열 $\{f_n\}$에 대해
$$\sup_n f_n,\quad \inf_n f_n,\quad \limsup_{n\to\infty} f_n,\quad \liminf_{n\to\infty} f_n$$
이 모두 가측이다. 특히 점별극한 $\lim_{n\to\infty}f_n$이 존재하면 그 극한도 가측이다.

**거의 모든 곳(a.e.)과 단순함수 근사.** 어떤 성질이 측도 $0$인 집합 $N$을 제외한 모든 $x\in E\setminus N$에서 성립할 때 **거의 모든 곳에서(almost everywhere, a.e.)** 성립한다고 한다. 완비성에 의해 $f$가 가측이고 $f=g$ a.e.이면 $g$도 가측이다.
**단순함수(Simple Function)**는 유한 개의 실수값 $c_1,\dots,c_k$만 취하는 가측함수 $\varphi=\sum_{i=1}^k c_i\chi_{E_i}$이다.
- **단순함수 근사정리:** 임의의 비음 가측함수 $f:E\to[0,\infty]$에 대해 $0\le\varphi_1\le\varphi_2\le\cdots\le f$이고 $\varphi_n\to f$ 점별수렴하는 단순함수열 $\{\varphi_n\}$이 존재한다. $f$가 유계이면 이 수렴은 균등수렴이다. 일반 가측함수는 $f=f^+-f^-$로 분해하면 $|\varphi_n|\le|f|$, $\varphi_n\to f$인 단순함수열을 얻는다.

**Egorov 정리와 Lusin 정리.**
- **Egorov 정리:** $m(E)<\infty$이고 유한 가측함수열 $f_n\to f$ a.e. on $E$이면, 임의의 $\varepsilon>0$에 대해 $F\subset E$, $m(E\setminus F)<\varepsilon$인 가측(닫힌)집합 $F$가 존재하여 $f_n\to f$가 $F$ 위에서 **균등수렴**한다.
- **Lusin 정리:** $f:\mathbb R\to\mathbb R$가 가측이고 $E\in\mathcal L$ ($m(E)<\infty$)이면, 임의의 $\varepsilon>0$에 대해 닫힌집합 $F\subset E$가 존재하여 $m(E\setminus F)<\varepsilon$이고 제한함수 $f|_F:F\to\mathbb R$가 연속이다. (더 나아가 $\mathbb R$ 전체에서 연속이고 $\sup|g|\le\sup|f|$인 $g\in C(\mathbb R)$이 있어 $m(\{x\in E:f(x)\ne g(x)\})<\varepsilon$이다.)

**측도수렴(Convergence in Measure).** $f_n,f$가 $E$ 위 유한 가측함수일 때, 임의의 $\eta>0$에 대해
$$\lim_{n\to\infty} m(\{x\in E : |f_n(x)-f(x)|\ge\eta\})=0$$
이면 $f_n$이 $f$로 **측도수렴**한다($f_n\xrightarrow{m}f$)고 한다.
- 유한측도 집합에서는 $f_n\to f\text{ a.e.} \implies f_n\xrightarrow{m}f$ (역은 거짓: 타자기 수열).
- **Riesz 정리:** 임의의 측도공간에서 $f_n\xrightarrow{m}f$이면 부분수열 $\{f_{n_k}\}$가 존재하여 $f_{n_k}\to f$ a.e.이다(실제로는 거의 균등수렴).
`,
    proofs: [
      {
        title: '가측함수의 동치정의와 상극한·점별극한의 가측성',
        statement: M`가측함수열 $\{f_n\}$에 대해 $\sup_n f_n$, $\inf_n f_n$, $\limsup_n f_n$, $\liminf_n f_n$이 모두 가측이다.`,
        proof: M`
**1단계 (동치조건).** 모든 $a\in\mathbb R$에 대해 $\{f>a\}\in\mathcal L$이라 하자. 그러면
$$\{f\ge a\}=\bigcap_{k=1}^\infty \left\{f>a-\frac1k\right\}\in\mathcal L,\quad \{f<a\}=\{f\ge a\}^c\in\mathcal L,\quad \{f\le a\}=\{f>a\}^c\in\mathcal L.$$
반대로 $\{f\le a\}\in\mathcal L$이면 $\{f>a\}=\{f\le a\}^c\in\mathcal L$이며, $\{f<a\}\in\mathcal L$이면 $\{f\ge a\}=\{f<a\}^c\in\mathcal L$이고 $\{f>a\}=\bigcup_{k=1}^\infty \{f\ge a+\frac1k\}\in\mathcal L$이다. 네 조건은 모두 동치다.

**2단계 ($\sup, \inf, \limsup, \liminf$).** $g(x)=\sup_{n\ge 1} f_n(x)$라 하면 임의의 $a\in\mathbb R$에 대해
$$\{x : \sup_n f_n(x) > a\} = \bigcup_{n=1}^\infty \{x : f_n(x) > a\}\in\mathcal L$$
이므로 $\sup_n f_n$은 가측이다. $\inf_n f_n = -\sup_n(-f_n)$도 가측이다.
따라서 각 $k\ge 1$에 대해 $g_k=\sup_{n\ge k} f_n$이 가측이고,
$$\limsup_{n\to\infty} f_n = \inf_{k\ge 1} g_k$$
역시 가측이다. 마찬가지로 $\liminf_{n\to\infty} f_n = \sup_{k\ge 1}\inf_{n\ge k} f_n$도 가측이다. 점별극한 $\lim f_n$이 존재하면 이는 $\limsup f_n$과 일치하므로 가측이다.`,
      },
      {
        title: '단순함수 근사정리 (이진 분할 구성)',
        statement: M`$f:E\to[0,\infty]$가 가측이면 $0\le\varphi_1\le\varphi_2\le\cdots\le f$이고 모든 점에서 $\lim_{n\to\infty}\varphi_n(x)=f(x)$인 단순함수열 $\{\varphi_n\}$이 존재한다. $f$가 유계이면 균등수렴한다.`,
        proof: M`
각 $n\in\mathbb N$에 대해 구간 $[0,n)$을 길이 $2^{-n}$인 $n2^n$개의 반열린구간으로 나누어 가측집합
$$E_{n,k}=\left\{x\in E : \frac{k-1}{2^n}\le f(x)<\frac{k}{2^n}\right\}\quad (1\le k\le n2^n),\qquad F_n=\{x\in E : f(x)\ge n\}$$
을 정의하고, 단순함수
$$\varphi_n(x)=\sum_{k=1}^{n2^n}\frac{k-1}{2^n}\chi_{E_{n,k}}(x)+n\chi_{F_n}(x)$$
를 놓는다. 각 집합이 가측이고 유한 합이므로 $\varphi_n$은 비음 단순함수이며 $0\le\varphi_n(x)\le f(x)$이다.

**1단계 (단조성 $\varphi_n\le\varphi_{n+1}$).** $x\in E_{n,k}$이면 $\frac{2k-2}{2^{n+1}}\le f(x)<\frac{2k}{2^{n+1}}$이므로 $x\in E_{n+1,2k-1}$ 또는 $E_{n+1,2k}$이다. 전자에서는 $\varphi_{n+1}(x)=\frac{2k-2}{2^{n+1}}=\varphi_n(x)$이고 후자에서는 $\varphi_{n+1}(x)=\frac{2k-1}{2^{n+1}}>\varphi_n(x)$이다. $x\in F_n$이면 $f(x)\ge n$이므로 $\varphi_{n+1}(x)\ge n=\varphi_n(x)$이다. 따라서 항상 $\varphi_n\le\varphi_{n+1}$이다.

**2단계 (수렴성).** $f(x)<\infty$이면 $n>f(x)$인 모든 $n$에서 $x\notin F_n$이므로
$$0\le f(x)-\varphi_n(x)<\frac{1}{2^n}\to 0.$$
$f(x)=\infty$이면 모든 $n$에 대해 $\varphi_n(x)=n\to\infty=f(x)$이다.
특히 $f(x)\le M<\infty$로 유계이면 $n>M$인 모든 $n$에 대해 $\sup_{x\in E}|f(x)-\varphi_n(x)|\le 2^{-n}\to 0$이므로 균등수렴한다.`,
      },
      {
        title: 'Egorov 정리',
        statement: M`$m(E)<\infty$이고 유한 가측함수열 $f_n\to f$ a.e. on $E$이면, 임의의 $\varepsilon>0$에 대해 $m(E\setminus F)<\varepsilon$이고 $F$ 위에서 $f_n\to f$가 균등수렴하는 가측집합 $F\subset E$가 존재한다.`,
        proof: M`
$f_n\to f$가 성립하지 않는 영집합을 $E$에서 미리 제거해도 무방하므로 모든 $x\in E$에서 $f_n(x)\to f(x)$라 가정하자.
각 $k,N\in\mathbb N$에 대해
$$E_N^k = \bigcup_{n=N}^\infty \left\{x\in E : |f_n(x)-f(x)|\ge \frac1k\right\}$$
라 두자. 고정된 $k$에 대해 $E_1^k\supset E_2^k\supset\cdots$이고, 모든 $x\in E$에서 $f_n(x)\to f(x)$이므로 $\bigcap_{N=1}^\infty E_N^k=\varnothing$이다.
$m(E)<\infty$이므로 측도의 위에서의 연속성에 의해
$$\lim_{N\to\infty} m(E_N^k)=m\!\left(\bigcap_{N=1}^\infty E_N^k\right)=0.$$
따라서 각 $k\in\mathbb N$마다 $m(E_{N_k}^k)<\dfrac{\varepsilon}{2^k}$이 되는 $N_k\in\mathbb N$을 고를 수 있다.

이제 $F=E\setminus \bigcup_{k=1}^\infty E_{N_k}^k$로 놓자. 그러면 $F\in\mathcal L$이고
$$m(E\setminus F)=m\!\left(\bigcup_{k=1}^\infty E_{N_k}^k\right)\le \sum_{k=1}^\infty m(E_{N_k}^k)<\sum_{k=1}^\infty\frac{\varepsilon}{2^k}=\varepsilon.$$
임의의 $\delta>0$에 대해 $\frac1k<\delta$인 $k$를 택하면, $x\in F$는 $x\notin E_{N_k}^k$이므로 모든 $n\ge N_k$에 대해 $|f_n(x)-f(x)|<\frac1k<\delta$이다. $N_k$는 $x$에 무관하므로 $f_n\to f$는 $F$ 위에서 균등수렴한다. (내정칙성으로 $F$를 닫힌집합으로 줄일 수도 있다.)`,
      },
      {
        title: M`Riesz 부분수열 정리 (측도수렴 $\implies$ a.e. 수렴 부분수열)`,
        statement: M`$E\in\mathcal L$ 위에서 $f_n\xrightarrow{m}f$이면 부분수열 $\{f_{n_k}\}$가 존재하여 $f_{n_k}\to f$ a.e. on $E$이다.`,
        proof: M`
측도수렴 정의에 의해 각 $k\in\mathbb N$마다 $\eta=2^{-k}$에 대응하는 인덱스 $n_k$ ($n_1<n_2<\cdots$)를 골라
$$E_k:=\left\{x\in E : |f_{n_k}(x)-f(x)|\ge 2^{-k}\right\},\qquad m(E_k)<2^{-k}$$
가 되게 할 수 있다.
그러면 $\sum_{k=1}^\infty m(E_k)<\sum_{k=1}^\infty 2^{-k}=1<\infty$이므로, Borel-Cantelli 보조정리에 의해 $N:=\limsup_{k\to\infty} E_k=\bigcap_{M=1}^\infty \bigcup_{k=M}^\infty E_k$는 $m(N)=0$이다.

이제 $x\in E\setminus N$을 임의로 잡자. $x\notin N$이므로 어떤 $M\in\mathbb N$이 존재하여 모든 $k\ge M$에 대해 $x\notin E_k$, 즉
$$|f_{n_k}(x)-f(x)|<2^{-k}$$
가 성립한다. $k\to\infty$일 때 $2^{-k}\to 0$이므로 $f_{n_k}(x)\to f(x)$이다.
(더 나아가 $B_M=\bigcup_{k=M}^\infty E_k$는 $m(B_M)<\sum_{k=M}^\infty 2^{-k}=2^{1-M}\to 0$이고 $E\setminus B_M$에서 균등수렴하므로 실제로 거의 균등수렴한다.)`,
      },
    ],
    examples: [
      {
        title: '타자기 수열(Typewriter Sequence): 측도수렴하지만 모든 점에서 발산',
        problem: M`각 $n\ge 1$을 $n=2^k+j$ ($k\ge 0$, $0\le j<2^k$)로 유일하게 나타내고 $[0,1]$ 위에서 $f_n=\chi_{[j/2^k,\,(j+1)/2^k]}$라 정의하자. $f_n\xrightarrow{m}0$이지만 모든 $x\in[0,1]$에서 $\lim_{n\to\infty}f_n(x)$가 존재하지 않음을 보여라.`,
        solution: M`
임의의 $\eta\in(0,1]$에 대해 $\{x\in[0,1]:|f_n(x)-0|\ge\eta\}=[j/2^k,(j+1)/2^k]$이므로
$$m(\{x:|f_n(x)|\ge\eta\})=\frac{1}{2^k}\to 0\qquad (n\to\infty,\text{ 즉 }k\to\infty).$$
($\eta>1$이면 집합이 공집합이므로 측도 $0$.) 따라서 $f_n\xrightarrow{m}0$이다.

반면 임의의 $x\in[0,1]$를 고정하자. 각 $k\ge 1$마다 $[0,1]$을 길이 $2^{-k}$인 $2^k$개의 구간으로 덮으므로 $x$를 포함하는 구간($f_n(x)=1$)과 포함하지 않는 구간($f_n(x)=0$)이 모두 존재한다. 따라서 $\limsup_{n\to\infty}f_n(x)=1$이고 $\liminf_{n\to\infty}f_n(x)=0$이어서 단 한 점에서도 점별수렴하지 않는다.
한편 Riesz 정리에 따라 부분수열 $f_{2^k}=\chi_{[0,2^{-k}]}$를 택하면 $x\in(0,1]$에서 $0$으로 수렴하므로 a.e. 수렴한다.`,
      },
      {
        title: 'Egorov 정리에서 유한측도 가정의 필요성',
        problem: M`$\mathbb R$ 위에서 $f_n=\chi_{[n,n+1]}$일 때 $f_n\to 0$ 점별수렴하지만 Egorov 정리의 결론(거의 균등수렴)도, 측도수렴도 성립하지 않음을 보여라.`,
        solution: M`
임의의 $x\in\mathbb R$에 대해 $n>x$이면 $x\notin[n,n+1]$이므로 $f_n(x)=0$이다. 즉 모든 $x\in\mathbb R$에서 $f_n(x)\to 0$이다.
그러나 $\eta=\frac12$에 대해 $m(\{x\in\mathbb R:|f_n(x)|\ge\frac12\})=m([n,n+1])=1\not\to 0$이므로 $f_n\not\xrightarrow{m}0$이다.
또한 만약 $m(\mathbb R\setminus F)<1$인 가측집합 $F$가 있다면, 모든 $n$에 대해 $m([n,n+1]\cap F)=m([n,n+1])-m([n,n+1]\setminus F)\ge 1-m(\mathbb R\setminus F)>0$이므로 $[n,n+1]\cap F\ne\varnothing$이다. 따라서 모든 $n$에 대해 $\sup_{x\in F}|f_n(x)-0|=1$이 되어 $F$ 위에서 균등수렴할 수 없다. 이는 $m(E)<\infty$ 가정이 필수적임을 보여준다.`,
      },
      {
        title: 'Lusin 정리의 적용: 디리클레 함수의 연속 근사',
        problem: M`$[0,1]$ 위 디리클레 함수 $f=\chi_{\mathbb Q\cap[0,1]}$는 모든 점에서 불연속이지만, 임의의 $\varepsilon>0$에 대해 $m([0,1]\setminus F)<\varepsilon$이고 $f|_F$가 연속인 닫힌집합 $F\subset[0,1]$을 명시적으로 구성하여라.`,
        solution: M`
$\mathbb Q\cap[0,1]=\{q_1,q_2,\dots\}$로 나열하자. 임의의 $\varepsilon>0$에 대해 열린집합
$$U=\bigcup_{k=1}^\infty \left(q_k-\frac{\varepsilon}{2^{k+1}},\,q_k+\frac{\varepsilon}{2^{k+1}}\right)$$
를 잡으면 $m(U)\le \sum_{k=1}^\infty \frac{\varepsilon}{2^k}=\varepsilon$이고 $\mathbb Q\cap[0,1]\subset U$이다.
이제 $F=[0,1]\setminus U$로 두면 $F$는 닫힌집합이고 $m([0,1]\setminus F)\le m(U)\le\varepsilon$이다(엄밀히 $<\varepsilon$을 원하면 $\varepsilon/2$로 대체).
$F$에는 유리수가 하나도 없으므로 모든 $x\in F$에서 $f(x)=0$이다. 즉 제한함수 $f|_F\equiv 0$은 상수함수이므로 $F$ 위에서 완벽히 연속이다.
> 주의: Lusin 정리는 "$f$가 $F$의 점들에서(원래 정의역 기준으로) 연속"이라는 뜻이 아니라, **제한함수 $f|_F$가 부분공간 위상에서 연속**이라는 뜻이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        kind: '증명',
        title: '유한 가측함수의 합과 곱은 가측이다',
        problem: M`$f,g:E\to\mathbb R$가 가측함수이면 $f+g$와 $fg$가 모두 가측임을 증명하여라.`,
        solution: M`
**합 $f+g$:** 임의의 $a\in\mathbb R$에 대해 $f(x)+g(x)<a \iff f(x)<a-g(x)$이다. 유리수의 조밀성에 의해 이는 어떤 유리수 $q\in\mathbb Q$가 존재하여 $f(x)<q<a-g(x)$임과 동치다. 따라서
$$\{f+g<a\}=\bigcup_{q\in\mathbb Q}\bigl(\{f<q\}\cap\{g<a-q\}\bigr)\in\mathcal L$$
(가산합집합과 교집합). 그러므로 $f+g$는 가측이다.

**곱 $fg$:** 먼저 $h$가 가측이면 $h^2$이 가측임을 확인한다: $a<0$이면 $\{h^2>a\}=E\in\mathcal L$, $a\ge 0$이면 $\{h^2>a\}=\{h>\sqrt a\}\cup\{h<-\sqrt a\}\in\mathcal L$.
이제 항등식 $fg=\frac14\bigl((f+g)^2-(f-g)^2\bigr)$를 쓰면 $fg$도 가측이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '연속함수와 가측함수의 합성',
        problem: M`$f:E\to\mathbb R$가 르베그 가측이고 $\Phi:\mathbb R\to\mathbb R$가 연속이면 합성함수 $\Phi\circ f$는 르베그 가측임을 증명하여라.`,
        solution: M`
임의의 열린집합 $U\subset\mathbb R$에 대해 $\Phi$가 연속이므로 $\Phi^{-1}(U)$는 $\mathbb R$의 열린집합이다.
그런데 $(\Phi\circ f)^{-1}(U)=f^{-1}(\Phi^{-1}(U))$이고, $f$가 가측이므로 모든 열린집합의 $f$-역상은 $\mathcal L$에 속한다.
따라서 모든 열린집합 $U$에 대해 $(\Phi\circ f)^{-1}(U)\in\mathcal L$이며, 특히 $U=(a,\infty)$를 취하면 $\{\Phi\circ f>a\}\in\mathcal L$이므로 $\Phi\circ f$는 가측이다.`,
      },
      {
        difficulty: 1,
        title: '단순함수 근사의 명시적 계산',
        problem: M`$[0,2]$ 위 함수 $f(x)=x$에 대해 단순함수 근사정리의 이진 분할 구성 $\varphi_n$을 적용할 때 $\varphi_1(x)$와 $\varphi_2(x)$를 구간별 식으로 쓰고 $\sup_{x\in[0,2]}|f(x)-\varphi_2(x)|$를 구하여라.`,
        answer: M`$\sup_{x\in[0,2]}|x-\varphi_2(x)|=\dfrac14$`,
        solution: M`
정의에 따라 $n=1$일 때 $[0,1)$을 길이 $1/2$로 자르고 $x\ge 1$에서 $1$로 자른다:
$$\varphi_1(x)=\begin{cases}0 & (0\le x<\tfrac12),\\ \tfrac12 & (\tfrac12\le x<1),\\ 1 & (1\le x\le 2).\end{cases}$$
$n=2$일 때 $[0,2)$를 길이 $1/4$인 $8$개 구간으로 자르고 $x=2$에서 $2$를 취한다:
$$\varphi_2(x)=\frac{k-1}{4}\quad\left(\frac{k-1}{4}\le x<\frac{k}{4},\ 1\le k\le 8\right),\qquad \varphi_2(2)=2.$$
각 반열린구간 $[\frac{k-1}{4},\frac{k}{4})$ 위에서 $0\le x-\varphi_2(x)<\frac14$이고, 끝점 $x\to(\frac{k}{4})^-$에서 오차가 $\frac14$에 임의로 가까워지므로 $\sup_{x\in[0,2]}|x-\varphi_2(x)|=\frac14$이다.`,
      },
      {
        difficulty: 1,
        title: '함수열의 점별수렴·균등수렴·측도수렴 판정',
        problem: M`$[0,\infty)$ 위에서 $f_n(x)=\dfrac{n x}{1+n^2 x^2}$일 때, (1) 점별극한 $f(x)$를 구하고, (2) $[0,\infty)$에서 균등수렴하는지, (3) $[0,\infty)$에서 측도수렴하는지 판정하여라.`,
        answer: M`(1) $f\equiv 0$, (2) 균등수렴 안 함, (3) 측도수렴함`,
        solution: M`
(1) $x=0$이면 $f_n(0)=0$. $x>0$이면 $f_n(x)=\frac{x/n}{n^{-2}+x^2}\to 0$. 따라서 모든 $x\ge 0$에서 $f_n(x)\to 0$.

(2) $x_n=1/n$에서 $f_n(1/n)=\frac12$이므로 $\sup_{x\ge 0}|f_n(x)|=\frac12\not\to 0$. 따라서 균등수렴하지 않는다.

(3) 임의의 $\eta>0$에 대해 $f_n(x)\ge\eta \iff \eta n^2 x^2 - nx + \eta \le 0$. $\eta>\frac12$이면 공집합이므로 측도 $0$. $0<\eta\le\frac12$이면 두 근의 차는 $\frac{\sqrt{n^2-4\eta^2 n^2}}{\eta n^2}=\frac{\sqrt{1-4\eta^2}}{\eta n}\to 0$. 따라서 $m(\{x\ge 0:f_n(x)\ge\eta\})\le \frac{1}{\eta n}\to 0$이므로 $f_n\xrightarrow{m}0$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '유한측도에서 a.e. 수렴은 측도수렴을 함의한다',
        problem: M`$m(E)<\infty$이고 유한 가측함수열 $f_n\to f$ a.e. on $E$이면 $f_n\xrightarrow{m}f$임을 증명하여라.`,
        solution: M`
임의의 $\eta>0$를 고정하고
$$A_n=\{x\in E : |f_n(x)-f(x)|\ge\eta\},\qquad B_N=\bigcup_{n=N}^\infty A_n$$
이라 하자. 그러면 $B_1\supset B_2\supset\cdots$이고 $m(B_1)\le m(E)<\infty$이다.
만약 $x\in\bigcap_{N=1}^\infty B_N$이면 무한히 많은 $n$에 대해 $|f_n(x)-f(x)|\ge\eta$이므로 $f_n(x)\not\to f(x)$이다.
가정에 의해 이러한 점들의 집합은 측도가 $0$이므로 $m(\bigcap_{N=1}^\infty B_N)=0$이다.
측도의 위에서의 연속성에 의해
$$0\le \limsup_{n\to\infty} m(A_n)\le \lim_{N\to\infty} m(B_N)=m\!\left(\bigcap_{N=1}^\infty B_N\right)=0.$$
따라서 $\lim_{n\to\infty}m(A_n)=0$, 즉 $f_n\xrightarrow{m}f$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '측도수렴 극한의 a.e. 유일성과 선형성',
        problem: M`$f_n\xrightarrow{m}f$이고 $f_n\xrightarrow{m}g$이면 $f=g$ a.e.임을 증명하여라.`,
        solution: M`
임의의 $k\in\mathbb N$에 대해 삼각부등식 $|f-g|\le |f-f_n|+|f_n-g|$로부터
$$\left\{|f-g|\ge\frac1k\right\}\subset \left\{|f-f_n|\ge\frac{1}{2k}\right\}\cup\left\{|f_n-g|\ge\frac{1}{2k}\right\}$$
이다. 따라서 모든 $n$에 대해
$$m\!\left(\left\{|f-g|\ge\frac1k\right\}\right)\le m\!\left(\left\{|f-f_n|\ge\frac{1}{2k}\right\}\right)+m\!\left(\left\{|f_n-g|\ge\frac{1}{2k}\right\}\right).$$
$n\to\infty$를 취하면 우변이 $0$으로 수렴하므로 $m(\{|f-g|\ge 1/k\})=0$이다.
이제 $\{f\ne g\}=\bigcup_{k=1}^\infty \{|f-g|\ge 1/k\}$이므로 가산준가법성에 의해 $m(\{f\ne g\})=0$, 즉 $f=g$ a.e.이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '단조함수는 Borel 가측이다',
        problem: M`임의의 단조증가 함수 $f:\mathbb R\to\mathbb R$는 Borel 가측임을 증명하여라.`,
        solution: M`
임의의 $a\in\mathbb R$에 대해 $E_a=\{x\in\mathbb R : f(x)>a\}$라 하자.
$E_a=\varnothing$이거나 $E_a=\mathbb R$이면 자명하게 Borel 집합이다. 그렇지 않으면 $c=\inf E_a\in\mathbb R$가 존재한다.
$f$가 단조증가하므로 $x>c$이면 어떤 $y\in E_a$가 있어 $c\le y<x$이고 $f(x)\ge f(y)>a$, 즉 $x\in E_a$이다. 반대로 $x<c$이면 $x\notin E_a$이다.
따라서 $E_a$는 $(c,\infty)$ 또는 $[c,\infty)$ 중 하나이며, 두 집합 모두 Borel 집합이다. 그러므로 $f$는 Borel 가측이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '거의 균등수렴은 a.e. 수렴과 측도수렴을 모두 함의한다',
        problem: M`함수열 $\{f_n\}$이 $E$ 위에서 $f$로 **거의 균등수렴**(임의의 $\varepsilon>0$마다 $m(E\setminus F)<\varepsilon$인 가측집합 $F$ 위에서 균등수렴)하면 $f_n\to f$ a.e.이고 동시에 $f_n\xrightarrow{m}f$임을 증명하여라(단 $m(E)=\infty$일 수도 있다).`,
        solution: M`
**1단계 (a.e. 수렴).** 각 $k\in\mathbb N$에 대해 $m(E\setminus F_k)<\frac1k$이고 $F_k$ 위에서 $f_n\to f$가 균등수렴하는 가측집합 $F_k\subset E$를 잡자.
$N=E\setminus \bigcup_{k=1}^\infty F_k = \bigcap_{k=1}^\infty (E\setminus F_k)$이라 두면 모든 $k$에 대해 $m(N)\le m(E\setminus F_k)<\frac1k$이므로 $m(N)=0$이다.
임의의 $x\in E\setminus N$은 어떤 $F_k$에 속하므로 $f_n(x)\to f(x)$이다.

**2단계 (측도수렴).** 임의의 $\eta>0$와 $\varepsilon>0$를 잡자. $m(E\setminus F)<\varepsilon$이고 $F$ 위에서 $f_n\to f$ 균등수렴하는 $F$를 택한다. 그러면 어떤 $N$이 존재하여 $n\ge N$일 때 모든 $x\in F$에서 $|f_n(x)-f(x)|<\eta$이다.
즉 $n\ge N$이면 $\{x\in E:|f_n(x)-f(x)|\ge\eta\}\subset E\setminus F$이므로
$$m(\{x\in E:|f_n(x)-f(x)|\ge\eta\})\le m(E\setminus F)<\varepsilon.$$
$\varepsilon>0$이 임의이므로 $f_n\xrightarrow{m}f$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Lusin 정리의 증명',
        problem: M`$m(E)<\infty$이고 $f:E\to\mathbb R$가 가측함수이면, 임의의 $\varepsilon>0$에 대해 닫힌집합 $F\subset E$가 존재하여 $m(E\setminus F)<\varepsilon$이고 $f|_F$가 연속임을 증명하여라.`,
        hint: M`먼저 단순함수에 대해 내정칙성으로 서로소 닫힌집합을 잡아 증명한 뒤, 단순함수 근사와 Egorov 정리를 결합하자.`,
        solution: M`
**1단계 (단순함수 경우).** $\varphi=\sum_{j=1}^k c_j\chi_{E_j}$ ($E=\bigsqcup_{j=1}^k E_j$)라 하자. 내정칙성에 의해 각 $j$마다 닫힌집합 $F_j\subset E_j$를 $m(E_j\setminus F_j)<\frac{\varepsilon}{k}$가 되게 고른다. $F=\bigcup_{j=1}^k F_j$는 닫힌집합이고 $m(E\setminus F)<\varepsilon$이다. 서로소인 유한 개의 닫힌집합 $F_1,\dots,F_k$ 위에서 각각 상수이므로 $F_j$들은 $F$의 상대 위상에서 열린집합이기도 하며, 따라서 $\varphi|_F$는 연속이다.

**2단계 (일반 가측함수).** 단순함수 근사정리에 의해 모든 점에서 $\varphi_n\to f$인 단순함수열 $\{\varphi_n\}$을 택한다.
1단계에 의해 각 $n\ge 1$마다 닫힌집합 $F_n\subset E$가 존재하여 $m(E\setminus F_n)<\frac{\varepsilon}{2^{n+1}}$이고 $\varphi_n|_{F_n}$이 연속이다.
또한 Egorov 정리에 의해 닫힌집합 $F_0\subset E$가 존재하여 $m(E\setminus F_0)<\frac{\varepsilon}{2}$이고 $F_0$ 위에서 $\varphi_n\to f$가 균등수렴한다.

이제 $F=\bigcap_{n=0}^\infty F_n$으로 두면 $F$는 닫힌집합이고
$$m(E\setminus F)\le m(E\setminus F_0)+\sum_{n=1}^\infty m(E\setminus F_n)<\frac{\varepsilon}{2}+\sum_{n=1}^\infty \frac{\varepsilon}{2^{n+1}}=\varepsilon.$$
각 $\varphi_n|_F$는 연속이고 $F\subset F_0$ 위에서 $\varphi_n|_F\to f|_F$가 균등수렴하므로 극한함수 $f|_F$는 $F$ 위에서 연속이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '부분수열 판정법과 연속함수 합성의 측도수렴 보존',
        problem: M`$m(E)<\infty$일 때 다음을 증명하여라. (1) $f_n\xrightarrow{m}f$인 것은 $\{f_n\}$의 모든 부분수열이 $f$로 a.e. 수렴하는 부분부분수열을 가짐과 동치다. (2) $f_n\xrightarrow{m}f$이고 $g:\mathbb R\to\mathbb R$가 연속이면 $g\circ f_n\xrightarrow{m}g\circ f$이다.`,
        hint: M`(1)의 역방향은 귀류법과 Riesz 정리를 쓰고, (2)는 (1)을 이용하면 깔끔하게 증명된다.`,
        solution: M`
**(1) 증명:** $(\implies)$ $f_n\xrightarrow{m}f$이면 모든 부분수열 $\{f_{n_k}\}$도 $f$로 측도수렴하므로 Riesz 정리에 의해 a.e. 수렴하는 부분부분수열을 가진다.
$(\Longleftarrow)$ 귀류법으로 $f_n\not\xrightarrow{m}f$라 가정하자. 그러면 어떤 $\eta>0,\ \delta>0$와 부분수열 $\{f_{n_k}\}$가 존재하여 모든 $k$에 대해 $m(\{|f_{n_k}-f|\ge\eta\})\ge\delta$이다. 가정에 의해 $\{f_{n_k}\}$는 $f$로 a.e. 수렴하는 부분부분수열 $\{f_{n_{k_j}}\}$을 가진다. 그런데 $m(E)<\infty$이므로 a.e. 수렴은 측도수렴을 함의하여 $m(\{|f_{n_{k_j}}-f|\ge\eta\})\to 0$이 되며, 이는 $\ge\delta$에 모순이다. (참고: $m(E)=\infty$이면 $f_n=\chi_{[n,n+1]}$이 반례가 되어 역방향이 실패한다.)

**(2) 증명:** $\{g\circ f_n\}$의 임의의 부분수열 $\{g\circ f_{n_k}\}$를 잡자. $f_{n_k}\xrightarrow{m}f$이므로 Riesz 정리에 의해 $f_{n_{k_j}}\to f$ a.e.인 부분부분수열이 존재한다. $g$가 연속이므로 $g(f_{n_{k_j}})\to g(f)$ a.e.이다. $m(E)<\infty$이므로 (1)에 의해 $g\circ f_n\xrightarrow{m}g\circ f$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '연속함수와 르베그 가측함수의 역순 합성은 비가측일 수 있다',
        problem: M`Cantor-Lebesgue 함수 $c:[0,1]\to[0,1]$을 이용해 위상동형사상 $\psi(x)=\frac12(x+c(x)):[0,1]\to[0,1]$을 만들 때, 르베그 가측이지만 Borel 집합이 아닌 집합 $A$와 연속함수 $\psi$의 합성 $\chi_A\circ\psi$가 르베그 비가측이 되도록 구성하여라.`,
        hint: M`$\psi(C)$의 측도가 $\frac12>0$임을 보인 뒤, $\psi(C)$ 안의 비가측 부분집합 $N$의 역상 $A=\psi^{-1}(N)\subset C$를 생각하자.`,
        solution: M`
Cantor-Lebesgue 함수 $c:[0,1]\to[0,1]$은 연속이고 단조증가하며 $c(0)=0,\ c(1)=1$이고 Cantor 집합 $C$의 여집합 $[0,1]\setminus C$의 각 열린구간에서 상수이다.
따라서 $\psi(x)=\frac12(x+c(x))$는 연속이고 순증가이며 $\psi(0)=0,\ \psi(1)=1$이므로 $[0,1]\to[0,1]$ 위상동형사상이다.

$[0,1]\setminus C=\bigsqcup_{k=1}^\infty I_k$라 하면 각 $I_k$에서 $c$가 상수이므로 $m(\psi(I_k))=\frac12 m(I_k)$이다. 따라서
$$m(\psi([0,1]\setminus C))=\frac12 m([0,1]\setminus C)=\frac12 \implies m(\psi(C))=1-\frac12=\frac12>0.$$
단원 1의 결과에 의해 양의 측도를 갖는 집합 $\psi(C)$는 비가측 부분집합 $N\subset\psi(C)$을 포함한다.
이제 $A=\psi^{-1}(N)\subset C$라 두자. $m(C)=0$이므로 완비성에 의해 $A\in\mathcal L$이고, 따라서 지시함수 $f=\chi_A$는 르베그 가측이다.
그러나 연속함수 $\psi^{-1}$와 합성한 $f\circ\psi^{-1}=\chi_A\circ\psi^{-1}=\chi_{\psi(A)}=\chi_N$은 $\{f\circ\psi^{-1}>\frac12\}=N\notin\mathcal L$이므로 르베그 비가측이다. (또한 $A\in\mathcal L\setminus\mathcal B(\mathbb R)$이다: 만약 $A$가 Borel이면 위상동형사상 $\psi$의 상 $N=\psi(A)$도 Borel이어서 가측이 되어 모순.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '미분가능 함수의 도함수는 Borel 가측이며, 가측함수의 극한 집합도 가측이다',
        problem: M`(1) 함수열 $\{f_n\}$이 가측일 때, 극한 $\lim_{n\to\infty}f_n(x)$가 유한하게 존재하는 점들의 집합 $S$가 가측임을 보여라. (2) $\mathbb R$ 전체에서 미분가능한 함수 $f$의 도함수 $f'$는 (연속이 아닐 수 있어도) Borel 가측임을 증명하여라.`,
        solution: M`
(1) $\lim_{n\to\infty}f_n(x)$가 유한하게 존재할 필요충분조건은 $\limsup_{n\to\infty}f_n(x)=\liminf_{n\to\infty}f_n(x)\in\mathbb R$이다.
$u=\limsup f_n$, $l=\liminf f_n$은 모두 가측이므로 $\{u\in\mathbb R\}=\bigcup_{k=1}^\infty \{-k<u<k\}\in\mathcal L$이고, 두 유한 가측함수의 차 $u-l$이 $0$인 집합
$$S=\{x : -\infty<l(x)=u(x)<\infty\} = \{-\infty<l<\infty\}\cap\{-\infty<u<\infty\}\cap\{u-l=0\}$$
은 가측이다.

(2) $f$가 $\mathbb R$에서 미분가능하므로 연속이고, 각 $n\in\mathbb N$에 대해 차분몫
$$g_n(x)=\frac{f(x+1/n)-f(x)}{1/n}$$
도 연속(따라서 Borel 가측)이다. 모든 $x\in\mathbb R$에서 $f'(x)=\lim_{n\to\infty}g_n(x)$이므로 Borel 가측함수열의 점별극한인 $f'$는 Borel 가측이다.`,
      },
    ],
  },

  // ==================================================================
  // 3. 르베그 적분과 3대 수렴정리
  // ==================================================================
  {
    id: 'u-leb-int',
    title: '르베그 적분과 3대 수렴정리',
    summary: '단순·비음·일반 가측함수의 르베그 적분, 단조수렴정리(MCT), Fatou 보조정리, 지배수렴정리(DCT), 매개변수 적분의 미분, 리만 적분과의 관계.',
    easy: M`리만 적분은 불연속점이 조금만 많아도(예: 유리수에서 $1$, 무리수에서 $0$) 망가지고, 극한과 적분을 바꾸려면 까다로운 "균등수렴"을 요구한다. 르베그 적분은 이 두 한계를 단번에 해결한다.

- **3단계 정의:** 먼저 단순함수(계단)의 넓이를 정의하고 $\to$ 비음 가측함수는 아래에서 올라가는 단순함수들의 적분 상한으로 정의하며 $\to$ 일반 함수는 양의 부분 $f^+$와 음의 부분 $f^-$로 갈라 $\int f = \int f^+ - \int f^-$로 정의한다.
- **3대 수렴정리:** 극한과 적분의 순서를 바꿀 수 있게 해 주는 실해석학의 엔진이다. (1) **MCT**는 아래에서 단조증가할 때, (2) **Fatou**는 비음이기만 하면 하극한 부등식을 보장하고, (3) **DCT**는 하나의 적분가능한 "지붕 함수 $g$" 아래에 갇혀 있으면 점별수렴만으로 $\lim\int f_n = \int\lim f_n$이 성립함을 보장한다.
- **리만 적분과의 관계:** 닫힌 유계구간에서 유계함수가 리만 적분가능할 필요충분조건은 불연속점 집합의 르베그 측도가 $0$인 것이며, 이때 두 적분값은 같다.`,
    concept: M`
**르베그 적분의 3단계 구성.** 측도공간 $(X,\mathcal M,\mu)$ (특히 $\mathbb R$ 위 르베그 측도 $m$)에서 적분을 다음 순서로 정의한다($0\cdot\infty=0$으로 약속한다):
1. **비음 단순함수:** 표준표현 $\varphi=\sum_{i=1}^k c_i\chi_{E_i}$ ($c_i\ge 0$, $E_i\in\mathcal M$ 서로소)에 대해
   $$\int_X \varphi\,d\mu = \sum_{i=1}^k c_i\,\mu(E_i)\in[0,\infty].$$
   표현 방식에 무관하며 비음 선형성과 단조성을 가진다.
2. **비음 가측함수 $f:X\to[0,\infty]$:**
   $$\int_X f\,d\mu = \sup\left\{\int_X \varphi\,d\mu : 0\le\varphi\le f,\ \varphi\text{는 단순함수}\right\}\in[0,\infty].$$
   $E\in\mathcal M$ 위의 적분은 $\int_E f\,d\mu:=\int_X f\chi_E\,d\mu$로 정의한다.
3. **일반 가측함수 $f:X\to[-\infty,\infty]$:** $f^+:=\max(f,0)$, $f^-:=\max(-f,0)$라 하면 $f=f^+-f^-$, $|f|=f^++f^-$. $\int_X f^+\,d\mu$와 $\int_X f^-\,d\mu$가 **모두 유한**할 때(즉 $\int_X |f|\,d\mu<\infty$) $f$를 **르베그 적분가능**($f\in L^1(\mu)$)이라 하고
   $$\int_X f\,d\mu = \int_X f^+\,d\mu - \int_X f^-\,d\mu$$
   로 정의한다. 복소수값 함수는 실수부와 허수부로 나누어 정의하며, $|f|\in L^1(\mu)$일 때 $\left|\int f\,d\mu\right|\le\int |f|\,d\mu$가 성립한다.

**기본 성질.**
- **선형성과 단조성:** $f,g\in L^1(\mu)$, $a,b\in\mathbb R$이면 $af+bg\in L^1(\mu)$이고 $\int(af+bg)=a\int f+b\int g$. $f\le g$ a.e.이면 $\int f\le\int g$.
- **영집합 불변성과 소멸:** $f=g$ a.e.이면 $\int f=\int g$. 특히 $f\ge 0$일 때 $\int_X f\,d\mu=0 \iff f=0\text{ a.e.}$이고, $\int_X |f|\,d\mu<\infty \implies |f|<\infty\text{ a.e.}$이다.
- **Chebyshev(Markov) 부등식:** $f$가 가측이고 $\lambda>0$이면 $\mu(\{|f|\ge\lambda\})\le \frac{1}{\lambda}\int_X |f|\,d\mu$.
- **적분의 절대연속성:** $f\in L^1(\mu)$이면 임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 $\mu(E)<\delta \implies \int_E |f|\,d\mu<\varepsilon$이다.

**3대 수렴정리.**
- **단조수렴정리(MCT, Beppo Levi):** 비음 가측함수열 $0\le f_1\le f_2\le\cdots$가 $f$로 a.e. 수렴하면
  $$\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu \in [0,\infty].$$
  따름정리로 비음 가측함수열 $\{u_k\}$에 대해 $\int_X \sum_{k=1}^\infty u_k\,d\mu = \sum_{k=1}^\infty \int_X u_k\,d\mu$ (급수-적분 교환).
- **Fatou 보조정리:** 비음 가측함수열 $f_n\ge 0$에 대해
  $$\int_X \left(\liminf_{n\to\infty} f_n\right)d\mu \le \liminf_{n\to\infty}\int_X f_n\,d\mu.$$
- **르베그 지배수렴정리(DCT):** 가측함수열 $\{f_n\}$이 $f_n\to f$ a.e.이고, 적분가능한 비음 함수 $g\in L^1(\mu)$가 존재하여 모든 $n$에 대해 $|f_n|\le g$ a.e.이면 $f_n,f\in L^1(\mu)$이고
  $$\lim_{n\to\infty}\int_X |f_n-f|\,d\mu = 0,\qquad \lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu.$$

**매개변수 포함 적분의 연속·미분(Leibniz 법칙)과 리만 적분.**
- $F(t)=\int_X f(x,t)\,d\mu(x)$에서 $t\mapsto f(x,t)$가 연속(또는 미분가능)이고 지배함수 $|f(x,t)|\le g(x)\in L^1$ (또는 $|\partial_t f(x,t)|\le g(x)\in L^1$)가 존재하면 DCT에 의해 $F$는 연속(또는 미분가능하며 $F'(t)=\int_X \partial_t f(x,t)\,d\mu(x)$)이다.
- **리만 적분과의 관계:** 유계함수 $f:[a,b]\to\mathbb R$가 리만 적분가능 $\iff$ $f$의 불연속점 집합 $D_f$가 $m(D_f)=0$ (**Lebesgue 판정법**). 이때 $f$는 르베그 적분가능하고 두 적분값이 일치한다. 단, 이상 리만 적분($\int_0^\infty \frac{\sin x}{x}\,dx$)은 조건수렴할 수 있어 르베그 적분가능($|f|\in L^1$)과 구분된다.
`,
    proofs: [
      {
        title: '단조수렴정리 (Monotone Convergence Theorem, MCT)',
        statement: M`비음 가측함수열 $0\le f_1\le f_2\le\cdots$가 $f(x)=\lim_{n\to\infty}f_n(x)$로 수렴하면 $\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu$이다.`,
        proof: M`
$f_1\le f_2\le\cdots\le f$이므로 단조성에 의해 $\int f_1\le \int f_2\le\cdots\le \int f$이다. 따라서 극한 $L:=\lim_{n\to\infty}\int f_n\,d\mu\in[0,\infty]$가 존재하며 $L\le\int f\,d\mu$이다.

역부등식 $\int f\,d\mu\le L$을 보이자. $0\le\varphi\le f$인 임의의 단순함수 $\varphi$와 임의의 상수 $c\in(0,1)$을 고정한다. 가측집합열
$$E_n=\{x\in X : f_n(x)\ge c\,\varphi(x)\}$$
을 정의하면 $f_n$이 단조증가하므로 $E_1\subset E_2\subset\cdots$이다. 또한 임의의 $x\in X$에 대해:
- $\varphi(x)=0$이면 $f_1(x)\ge 0=c\varphi(x)$이므로 $x\in E_1$.
- $\varphi(x)>0$이면 $c\varphi(x)<\varphi(x)\le f(x)=\lim_{n\to\infty}f_n(x)$이므로 충분히 큰 $n$에서 $f_n(x)\ge c\varphi(x)$, 즉 $x\in E_n$.
따라서 $\bigcup_{n=1}^\infty E_n = X$이다.

각 $n$에 대해 $f_n\ge f_n\chi_{E_n}\ge c\,\varphi\chi_{E_n}$이므로
$$\int_X f_n\,d\mu \ge c\int_{E_n}\varphi\,d\mu.$$
$\varphi=\sum_{i=1}^k a_i\chi_{A_i}$라 쓰면 $\int_{E_n}\varphi\,d\mu=\sum_{i=1}^k a_i\,\mu(A_i\cap E_n)$이다. $A_i\cap E_n\uparrow A_i$이므로 측도의 아래에서의 연속성에 의해 $n\to\infty$일 때 $\mu(A_i\cap E_n)\to\mu(A_i)$이다. 따라서
$$L=\lim_{n\to\infty}\int_X f_n\,d\mu \ge c\sum_{i=1}^k a_i\,\mu(A_i) = c\int_X \varphi\,d\mu.$$
먼저 $c\to 1^-$을 취하면 $L\ge\int_X \varphi\,d\mu$이고, 이어 $0\le\varphi\le f$인 모든 단순함수 $\varphi$에 대해 상한을 취하면 $L\ge\int_X f\,d\mu$를 얻는다.`,
      },
      {
        title: 'Fatou 보조정리',
        statement: M`비음 가측함수열 $\{f_n\}$ ($f_n\ge 0$)에 대해 $\displaystyle\int_X \left(\liminf_{n\to\infty} f_n\right)d\mu \le \liminf_{n\to\infty}\int_X f_n\,d\mu$이다.`,
        proof: M`
각 $k\in\mathbb N$에 대해
$$g_k(x)=\inf_{n\ge k} f_n(x)$$
라 두자. 각 $f_n\ge 0$이 가측이므로 $g_k\ge 0$도 가측이며, $0\le g_1\le g_2\le\cdots$이고 정의에 의해 $\lim_{k\to\infty} g_k(x)=\liminf_{n\to\infty} f_n(x)$이다.
한편 모든 $n\ge k$에 대해 $g_k\le f_n$이므로 적분의 단조성에 의해 $\int_X g_k\,d\mu \le \int_X f_n\,d\mu$이다. 우변에서 $n\ge k$에 대한 하한을 취하면
$$\int_X g_k\,d\mu \le \inf_{n\ge k}\int_X f_n\,d\mu.$$
이제 양변에 $k\to\infty$ 극한을 취한다. 좌변에는 단조수렴정리(MCT)가 적용되어 $\lim_{k\to\infty}\int_X g_k\,d\mu = \int_X (\liminf_{n\to\infty} f_n)\,d\mu$가 되고, 우변의 극한은 정의상 $\liminf_{n\to\infty}\int_X f_n\,d\mu$이다. 따라서 원하는 부등식을 얻는다.`,
      },
      {
        title: '르베그 지배수렴정리 (Dominated Convergence Theorem, DCT)',
        statement: M`가측함수열 $\{f_n\}$이 $f_n\to f$ a.e.이고, 어떤 $g\in L^1(\mu)$에 대해 모든 $n$에서 $|f_n|\le g$ a.e.이면 $f_n,f\in L^1(\mu)$이고 $\lim_{n\to\infty}\int_X |f_n-f|\,d\mu=0$, 특히 $\lim_{n\to\infty}\int_X f_n\,d\mu=\int_X f\,d\mu$이다.`,
        proof: M`
가정이 깨지는 가산 개의 영집합의 합집합 $N$을 제거하면 $\mu(N)=0$이고, $X\setminus N$에서 모든 $n$에 대해 $|f_n|\le g<\infty$ 및 $f_n\to f$가 성립한다. 따라서 $|f|\le g$ a.e.이므로 $f_n,f\in L^1(\mu)$이다.

이제 비음 가측함수열
$$h_n = 2g - |f_n - f|$$
를 생각하자. 삼각부등식 $|f_n-f|\le |f_n|+|f|\le 2g$에 의해 $h_n\ge 0$ a.e.이고, $n\to\infty$일 때 $h_n\to 2g$ a.e.이다.
Fatou 보조정리를 $\{h_n\}$에 적용하면
$$\int_X 2g\,d\mu = \int_X \left(\liminf_{n\to\infty} h_n\right)d\mu \le \liminf_{n\to\infty}\int_X (2g - |f_n-f|)\,d\mu.$$
$g\in L^1(\mu)$이므로 $\int_X 2g\,d\mu<\infty$이고 선형성에 의해 우변은
$$\int_X 2g\,d\mu + \liminf_{n\to\infty}\left(-\int_X |f_n-f|\,d\mu\right) = \int_X 2g\,d\mu - \limsup_{n\to\infty}\int_X |f_n-f|\,d\mu$$
이다. 양변에서 유한값 $\int_X 2g\,d\mu$를 빼면 $\limsup_{n\to\infty}\int_X |f_n-f|\,d\mu \le 0$을 얻는다.
적분값은 항상 $\ge 0$이므로 $\lim_{n\to\infty}\int_X |f_n-f|\,d\mu = 0$이다. 마지막으로
$$\left|\int_X f_n\,d\mu - \int_X f\,d\mu\right| \le \int_X |f_n-f|\,d\mu \to 0$$
이므로 $\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu$이다.`,
      },
      {
        title: '리만 적분가능성의 Lebesgue 판정법과 르베그 적분과의 일치',
        statement: M`유계함수 $f:[a,b]\to\mathbb R$가 리만 적분가능할 필요충분조건은 불연속점 집합 $D_f$가 $m(D_f)=0$인 것이며, 이때 $f$는 르베그 적분가능하고 $(R)\int_a^b f(x)\,dx = \int_{[a,b]} f\,dm$이다.`,
        proof: M`
$[a,b]$의 분할열 $\{P_k\}$를 $P_1\subset P_2\subset\cdots$이고 메시 $\|P_k\|\to 0$이 되도록 잡자(예: 이진 분할). $P_k$의 부분구간 $I_j=[x_{j-1},x_j]$ 위에서 $M_j=\sup_{I_j}f$, $m_j=\inf_{I_j}f$라 두고 계단함수
$$U_k(x)=\sum_j M_j\chi_{[x_{j-1},x_j)}(x),\qquad L_k(x)=\sum_j m_j\chi_{[x_{j-1},x_j)}(x)$$
를 정의한다(끝점 $b$에서의 값은 무시해도 영집합). 그러면 $L_1\le L_2\le\cdots\le f\le\cdots\le U_2\le U_1$이고, 각 $k$에 대해 $\int U_k\,dm=U(f,P_k)$ (다르부 상합), $\int L_k\,dm=L(f,P_k)$ (다르부 하합)이다.

점별극한 $L(x)=\lim_{k\to\infty}L_k(x)$, $U(x)=\lim_{k\to\infty}U_k(x)$가 존재하며 $L\le f\le U$이다. $f$가 유계이므로 상수 함수로 지배되어 DCT에 의해
$$\int_{[a,b]} L\,dm = \lim_{k\to\infty} L(f,P_k) = \underline{\int_a^b} f,\qquad \int_{[a,b]} U\,dm = \lim_{k\to\infty} U(f,P_k) = \overline{\int_a^b} f.$$
여기서 핵심 관찰: 분할점 전체의 가산집합 $P=\bigcup_{k=1}^\infty P_k$ ($m(P)=0$) 바깥의 점 $x\in[a,b]\setminus P$에서는 $U(x)=L(x) \iff f$가 $x$에서 연속이다(진동 $\omega_f(x)=U(x)-L(x)=0$과 동치).

따라서 다음이 동치다:
$$f\text{ 리만 적분가능} \iff \overline{\int_a^b}f=\underline{\int_a^b}f \iff \int_{[a,b]}(U-L)\,dm=0 \iff U=L\text{ a.e.} \iff m(D_f)=0.$$
이때 $L=f=U$ a.e.이므로 완비성에 의해 $f$는 르베그 가측이고 $\int_{[a,b]}f\,dm=\int_{[a,b]}U\,dm=(R)\int_a^b f(x)\,dx$이다.`,
      },
    ],
    examples: [
      {
        title: 'DCT를 이용한 극한 적분 계산',
        problem: M`극한 $\displaystyle\lim_{n\to\infty}\int_0^n \left(1-\frac{x}{n}\right)^n e^{x/2}\,dx$의 값을 구하여라.`,
        solution: M`
적분 구간을 $[0,\infty)$로 통일하기 위해 $f_n(x)=\chi_{[0,n]}(x)\left(1-\frac{x}{n}\right)^n e^{x/2}$라 두자.
임의의 고정된 $x\ge 0$에 대해 $n\ge x$이면 $\chi_{[0,n]}(x)=1$이고 $\lim_{n\to\infty}\left(1-\frac{x}{n}\right)^n = e^{-x}$이므로
$$\lim_{n\to\infty} f_n(x) = e^{-x}\cdot e^{x/2} = e^{-x/2}.$$
이제 지배함수를 찾자. 모든 $t\in\mathbb R$에 대해 $1+t\le e^t$이므로, $0\le x\le n$일 때 $0\le 1-\frac{x}{n}\le e^{-x/n}$이고 양변을 $n$제곱하면 $\left(1-\frac{x}{n}\right)^n \le e^{-x}$이다. 따라서 모든 $n\ge 1$과 $x\ge 0$에 대해
$$0\le f_n(x)\le e^{-x}\cdot e^{x/2}=e^{-x/2}=:g(x).$$
$\int_0^\infty e^{-x/2}\,dx = [-2e^{-x/2}]_0^\infty = 2 < \infty$이므로 $g\in L^1([0,\infty))$이다.
DCT에 의해 극한과 적분을 교환할 수 있으므로
$$\lim_{n\to\infty}\int_0^n \left(1-\frac{x}{n}\right)^n e^{x/2}\,dx = \int_0^\infty e^{-x/2}\,dx = 2.$$`,
      },
      {
        title: 'Fatou 보조정리의 엄격한 부등호와 질량 탈출 현상',
        problem: M`다음 두 비음 함수열에서 Fatou 부등식이 엄격하게 성립함($<$)을 확인하고, 질량이 어디로 사라지는지 해석하여라: (1) $f_n = n\chi_{(0,1/n)}$, (2) $f_n = \chi_{[n,n+1]}$ (모두 $\mathbb R$ 위).`,
        solution: M`
(1) 모든 $x\in\mathbb R$에 대해 $x\le 0$이면 $f_n(x)=0$, $x>0$이면 $n>1/x$일 때 $f_n(x)=0$이므로 점별극한은 $f\equiv 0$이다.
따라서 $\int_{\mathbb R} (\liminf f_n)\,dm = 0$이지만, 모든 $n$에 대해 $\int_{\mathbb R} f_n\,dm = n\cdot\frac1n = 1$이므로 $\liminf\int f_n\,dm = 1 > 0$이다. (폭이 $0$으로 줄고 높이가 $\infty$로 치솟는 **질량 집중** 현상.)

(2) 모든 $x\in\mathbb R$에 대해 $n>x$이면 $f_n(x)=0$이므로 점별극한은 $f\equiv 0$이다.
그러나 모든 $n$에 대해 $\int_{\mathbb R} f_n\,dm = 1$이므로 $0 = \int (\liminf f_n) < \liminf\int f_n = 1$이다. (넓이 $1$인 블록이 무한대로 도망가는 **질량 탈출** 현상.)
두 경우 모두 공통의 적분가능한 지배함수 $g\in L^1(\mathbb R)$가 존재하지 않아 DCT가 적용되지 않는다.`,
      },
      {
        title: '매개변수 포함 적분의 미분으로 Dirichlet 적분 계산',
        problem: M`$t>0$에 대해 $F(t)=\displaystyle\int_0^\infty e^{-tx}\frac{\sin x}{x}\,dx$가 $(0,\infty)$에서 미분가능함을 DCT로 정당화하고, $F'(t)$를 계산하여 $F(t)=\dfrac{\pi}{2}-\arctan t$임을 보여라.`,
        solution: M`
임의의 $a>0$을 고정하고 $t\in[a,\infty)$에서 생각하자. $f(x,t)=e^{-tx}\frac{\sin x}{x}$는 $x>0$에서 $t$에 대해 편미분 가능하고
$$\frac{\partial f}{\partial t}(x,t) = -e^{-tx}\sin x.$$
임의의 $t\ge a$와 $x>0$에 대해
$$\left|\frac{\partial f}{\partial t}(x,t)\right| = e^{-tx}|\sin x| \le e^{-ax}=:g(x)$$
이며, $\int_0^\infty e^{-ax}\,dx = \frac1a < \infty$이므로 $g\in L^1(0,\infty)$이다.
평균값 정리에 의해 $\left|\frac{f(x,t+h)-f(x,t)}{h}\right|=\left|\partial_t f(x,\xi)\right|\le e^{-ax}$ (단 $t+h\ge a$)이므로 DCT에 의해 적분 안으로 미분을 넣을 수 있다:
$$F'(t) = -\int_0^\infty e^{-tx}\sin x\,dx = -\frac{1}{1+t^2}.$$
(부분적분 두 번 또는 $\operatorname{Im}\int_0^\infty e^{(-t+i)x}\,dx = \operatorname{Im}\frac{1}{t-i}=\frac{1}{1+t^2}$.)
따라서 어떤 상수 $C$에 대해 $F(t)=C-\arctan t$이다.
한편 $|e^{-tx}\frac{\sin x}{x}|\le e^{-tx}$이므로 $|F(t)|\le \int_0^\infty e^{-tx}\,dx=\frac1t\to 0$ ($t\to\infty$).
$\lim_{t\to\infty}(C-\arctan t)=C-\frac\pi 2=0$이므로 $C=\frac\pi 2$, 즉 $F(t)=\frac\pi 2-\arctan t$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`디리클레형 함수의 르베그 적분 계산`,
        problem: M`$[0,2]$ 위에서 $f(x)=\begin{cases}x^2 & (x\notin\mathbb Q)\\ 100 & (x\in\mathbb Q)\end{cases}$일 때, $f$가 리만 적분가능한지 판정하고 르베그 적분 $\displaystyle\int_{[0,2]} f\,dm$을 구하여라.`,
        answer: M`리만 적분 불가능, $\displaystyle\int_{[0,2]} f\,dm = \dfrac83$`,
        solution: M`
$[0,2]$의 모든 점에서 유리수와 무리수가 조밀하므로 $x^2=100$인 점이 $[0,2]$에 없어 $f$는 $[0,2]$의 모든 점에서 불연속이다. 불연속점 집합이 $[0,2]$ 전체(측도 $2>0$)이므로 리만 적분 불가능하다.
반면 $g(x)=x^2$와 비교하면 $\{x\in[0,2]:f(x)\ne g(x)\}=\mathbb Q\cap[0,2]$의 측도가 $0$이므로 $f=g$ a.e.이다. 따라서 $f$는 르베그 적분가능하고
$$\int_{[0,2]} f\,dm = \int_{[0,2]} x^2\,dm = \int_0^2 x^2\,dx = \frac83.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`Chebyshev(Markov) 부등식과 영적분 특성화`,
        problem: M`비음 가측함수 $f:X\to[0,\infty]$에 대해 다음을 증명하여라. (1) 모든 $\lambda>0$에 대해 $\mu(\{f\ge\lambda\})\le\dfrac{1}{\lambda}\int_X f\,d\mu$. (2) $\int_X f\,d\mu=0 \iff f=0\text{ a.e.}$`,
        solution: M`
(1) $E_\lambda=\{x\in X: f(x)\ge\lambda\}$라 하면 $f\ge \lambda\chi_{E_\lambda}$이다. 적분의 단조성에 의해
$$\int_X f\,d\mu \ge \int_X \lambda\chi_{E_\lambda}\,d\mu = \lambda\,\mu(E_\lambda).$$
양변을 $\lambda>0$으로 나누면 Chebyshev 부등식을 얻는다.

(2) $(\Longleftarrow)$ $f=0$ a.e.이면 $0\le\varphi\le f$인 단순함수 $\varphi$도 $\varphi=0$ a.e.이므로 $\int\varphi=0$, 따라서 $\int f=0$.
$(\implies)$ $\int_X f\,d\mu=0$이라 하자. $\{f>0\}=\bigcup_{n=1}^\infty \{f\ge 1/n\}$이고, (1)에 의해 각 $n$마다 $\mu(\{f\ge 1/n\})\le n\int_X f\,d\mu=0$이다. 가산준가법성에 의해 $\mu(\{f>0\})=0$, 즉 $f=0$ a.e.이다.`,
      },
      {
        difficulty: 1,
        title: 'MCT로 급수와 적분 교환하기',
        problem: M`단조수렴정리를 이용하여 $\displaystyle\int_0^1 \frac{-\ln x}{1-x}\,dx = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$임을 정당화하여라.`,
        answer: M`$\dfrac{\pi^2}{6}$`,
        solution: M`
$x\in(0,1)$에서 $-\ln x>0$이고 $\dfrac{1}{1-x}=\sum_{k=0}^\infty x^k$이므로
$$\frac{-\ln x}{1-x} = \sum_{k=0}^\infty (-\ln x)\,x^k.$$
각 항 $u_k(x)=(-\ln x)x^k$는 $(0,1)$에서 비음 가측함수이다. MCT의 급수 따름정리에 의해 적분과 무한급수를 교환할 수 있다:
$$\int_0^1 \frac{-\ln x}{1-x}\,dx = \sum_{k=0}^\infty \int_0^1 (-\ln x)x^k\,dx.$$
부분적분(또는 $x=e^{-t}$ 치환)으로 $\int_0^1 (-\ln x)x^k\,dx = \int_0^\infty t e^{-(k+1)t}\,dt = \dfrac{1}{(k+1)^2}$이다.
$n=k+1$로 치환하면 적분값은 $\sum_{n=1}^\infty \dfrac{1}{n^2}=\dfrac{\pi^2}{6}$이다.`,
      },
      {
        difficulty: 2,
        title: 'DCT로 극한 계산하기',
        problem: M`다음 극한을 구하고 극한-적분 교환을 엄밀히 정당화하여라: $\displaystyle\lim_{n\to\infty}\int_0^\infty \frac{n\sin(x/n)}{x(1+x^2)}\,dx$.`,
        answer: M`$\dfrac{\pi}{2}$`,
        solution: M`
$f_n(x)=\dfrac{n\sin(x/n)}{x(1+x^2)}$ ($x>0$)라 두자.
임의의 고정된 $x>0$에 대해 $n\to\infty$일 때 $\dfrac{\sin(x/n)}{x/n}\to 1$이므로
$$\lim_{n\to\infty} f_n(x) = \frac{1}{1+x^2}.$$
모든 $u\ge 0$에 대해 $|\sin u|\le u$이므로 $x>0$에서 $|\sin(x/n)|\le x/n$, 즉
$$|f_n(x)| \le \frac{n(x/n)}{x(1+x^2)} = \frac{1}{1+x^2}=:g(x).$$
$\int_0^\infty \frac{1}{1+x^2}\,dx = [\arctan x]_0^\infty = \frac{\pi}{2} < \infty$이므로 $g\in L^1(0,\infty)$이다.
DCT에 의해
$$\lim_{n\to\infty}\int_0^\infty f_n(x)\,dx = \int_0^\infty \frac{1}{1+x^2}\,dx = \frac{\pi}{2}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '적분의 절대연속성',
        problem: M`$f\in L^1(\mu)$이면 임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여, $\mu(E)<\delta$인 모든 가측집합 $E\in\mathcal M$에 대해 $\displaystyle\int_E |f|\,d\mu < \varepsilon$임을 증명하여라.`,
        hint: M`절단함수 $g_n=\min(|f|, n)$에 MCT 또는 DCT를 적용하여 $\int(|f|-g_n)<\varepsilon/2$인 $n$을 잡자.`,
        solution: M`
$|f|\in L^1(\mu)$에 대해 절단함수 $g_n=\min(|f|,n)$을 두면 $0\le g_1\le g_2\le\cdots\le |f|$이고 $g_n\to |f|$ 점별수렴한다.
MCT에 의해 $\lim_{n\to\infty}\int_X g_n\,d\mu = \int_X |f|\,d\mu < \infty$이다.
따라서 임의의 $\varepsilon>0$에 대해 $\int_X (|f|-g_N)\,d\mu < \frac{\varepsilon}{2}$가 되는 $N\in\mathbb N$이 존재한다.

이제 $\delta=\dfrac{\varepsilon}{2N}>0$이라 두자. $\mu(E)<\delta$인 임의의 $E\in\mathcal M$에 대해 $|f|=(|f|-g_N)+g_N\le (|f|-g_N)+N$이므로
$$\int_E |f|\,d\mu \le \int_E (|f|-g_N)\,d\mu + \int_E N\,d\mu \le \int_X (|f|-g_N)\,d\mu + N\mu(E) < \frac{\varepsilon}{2} + N\cdot\frac{\varepsilon}{2N} = \varepsilon.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '이상 리만 적분과 르베그 적분의 차이',
        problem: M`함수 $f(x)=\dfrac{\sin x}{x}$는 $[0,\infty)$ 위에서 이상 리만 적분 $\lim_{R\to\infty}\int_0^R \frac{\sin x}{x}\,dx$가 수렴하지만 르베그 적분가능하지 않음($f\notin L^1(0,\infty)$)을 증명하여라.`,
        solution: M`
르베그 적분가능하려면 $\int_0^\infty |f(x)|\,dx < \infty$여야 한다. 각 $k\in\mathbb N$에 대해 구간 $[k\pi,(k+1)\pi]$ 위에서 $x\le (k+1)\pi$이므로
$$\int_0^\infty \left|\frac{\sin x}{x}\right|\,dx = \sum_{k=0}^\infty \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx \ge \sum_{k=0}^\infty \frac{1}{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx = \sum_{k=0}^\infty \frac{2}{(k+1)\pi} = \infty.$$
(조화급수의 발산.) 따라서 $\frac{\sin x}{x}\notin L^1(0,\infty)$이다.
반면 이상 리만 적분은 $R\to\infty$일 때 교대급수 성격으로 부분적분 $\int_1^R \frac{\sin x}{x}\,dx = \left[-\frac{\cos x}{x}\right]_1^R - \int_1^R \frac{\cos x}{x^2}\,dx$가 절대수렴하여 유한값($\frac\pi 2$)으로 수렴한다. 이는 르베그 적분이 본질적으로 **절대적분**임을 보여준다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '매개변수 포함 적분의 연속성과 미분가능성 (일반 정리)',
        problem: M`$f:X\times(a,b)\to\mathbb R$가 각 $t\in(a,b)$마다 $x\mapsto f(x,t)$가 가측이고, a.e. $x\in X$에 대해 $t\mapsto f(x,t)$가 미분가능하며, 적분가능 함수 $g\in L^1(\mu)$가 존재하여 모든 $t\in(a,b)$와 a.e. $x$에서 $|\partial_t f(x,t)|\le g(x)$라 하자. $F(t)=\int_X f(x,t)\,d\mu(x)$가 유한하다면 $F$는 $(a,b)$에서 미분가능하고 $F'(t)=\int_X \partial_t f(x,t)\,d\mu(x)$임을 증명하여라.`,
        solution: M`
임의의 $t_0\in(a,b)$와 $h_n\to 0$ ($h_n\ne 0$, $t_0+h_n\in(a,b)$)인 임의의 수열 $\{h_n\}$을 잡자.
차분몫 함수열
$$\psi_n(x)=\frac{f(x,t_0+h_n)-f(x,t_0)}{h_n}$$
은 각 $n$마다 가측이며 a.e. $x\in X$에서 $\lim_{n\to\infty}\psi_n(x)=\partial_t f(x,t_0)$이다.
또한 a.e. $x\in X$에 대해 $t\mapsto f(x,t)$가 미분가능하므로 평균값 정리에 의해 $t_0$와 $t_0+h_n$ 사이의 어떤 $\xi_n(x)$가 존재하여
$$|\psi_n(x)| = |\partial_t f(x,\xi_n(x))| \le g(x).$$
$g\in L^1(\mu)$이므로 DCT에 의해 $\partial_t f(\cdot,t_0)\in L^1(\mu)$이고
$$\lim_{n\to\infty}\frac{F(t_0+h_n)-F(t_0)}{h_n} = \lim_{n\to\infty}\int_X \psi_n(x)\,d\mu(x) = \int_X \partial_t f(x,t_0)\,d\mu(x).$$
$h_n\to 0$이 임의의 수열이므로 $F'(t_0)=\int_X \partial_t f(x,t_0)\,d\mu(x)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '일반화 지배수렴정리 (변하는 지배함수열)',
        problem: M`가측함수열 $\{f_n\},\{g_n\}$이 $f_n\to f$ a.e., $g_n\to g$ a.e., $|f_n|\le g_n$ a.e.를 만족하고 $g_n,g\in L^1(\mu)$이며 $\lim_{n\to\infty}\int_X g_n\,d\mu = \int_X g\,d\mu$이면 $\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu$임을 증명하여라.`,
        hint: M`$g_n + f_n \ge 0$과 $g_n - f_n \ge 0$에 각각 Fatou 보조정리를 적용하자.`,
        solution: M`
$|f_n|\le g_n$ a.e.이므로 $g_n+f_n\ge 0$ a.e.이고 $g_n-f_n\ge 0$ a.e.이다.
먼저 $g_n+f_n$에 Fatou 보조정리를 적용하면
$$\int_X (g+f)\,d\mu \le \liminf_{n\to\infty}\int_X (g_n+f_n)\,d\mu = \int_X g\,d\mu + \liminf_{n\to\infty}\int_X f_n\,d\mu.$$
$\int g\,d\mu<\infty$를 소거하면 $\int_X f\,d\mu \le \liminf_{n\to\infty}\int_X f_n\,d\mu$이다.

다음으로 $g_n-f_n$에 Fatou 보조정리를 적용하면
$$\int_X (g-f)\,d\mu \le \liminf_{n\to\infty}\int_X (g_n-f_n)\,d\mu = \int_X g\,d\mu - \limsup_{n\to\infty}\int_X f_n\,d\mu.$$
$\int g\,d\mu$를 소거하면 $\limsup_{n\to\infty}\int_X f_n\,d\mu \le \int_X f\,d\mu$이다.
두 부등식을 합치면 $\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Scheffé 보조정리',
        problem: M`$f_n,f\in L^1(\mu)$가 비음($f_n\ge 0,\ f\ge 0$)이고 $f_n\to f$ a.e.일 때, $\displaystyle\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu \iff \lim_{n\to\infty}\int_X |f_n-f|\,d\mu = 0$임을 증명하여라.`,
        hint: M`$(f-f_n)^+ = \max(f-f_n, 0)$가 $0\le (f-f_n)^+\le f$로 지배됨에 주목하자!`,
        solution: M`
$(\Longleftarrow)$ 삼각부등식 $\left|\int f_n - \int f\right|\le \int |f_n-f|\to 0$으로 자명하다.

$(\implies)$ 모든 실수 $a,b$에 대해 $|a-b|=(a-b)+2(b-a)^+$이므로 $a=f_n,\ b=f$를 대입하면
$$|f_n-f| = (f_n-f) + 2(f-f_n)^+.$$
$f_n\ge 0,\ f\ge 0$이므로 $0\le (f-f_n)^+ \le f\in L^1(\mu)$이고, $f_n\to f$ a.e.이므로 $(f-f_n)^+\to 0$ a.e.이다.
DCT에 의해 $\lim_{n\to\infty}\int_X (f-f_n)^+\,d\mu = 0$이다.
따라서
$$\lim_{n\to\infty}\int_X |f_n-f|\,d\mu = \lim_{n\to\infty}\left(\int_X f_n\,d\mu - \int_X f\,d\mu\right) + 2\lim_{n\to\infty}\int_X (f-f_n)^+\,d\mu = 0 + 0 = 0.$$
(확률론에서 밀도함수열 $f_n\to f$ a.e.이면 자동으로 $\int f_n=1=\int f$이므로 자동으로 $L^1$ 수렴한다!)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '단조감소 수렴정리와 유한 적분 가정의 필요성',
        problem: M`가측함수열 $f_1\ge f_2\ge\cdots\ge 0$이 $f_n\to f$ a.e.이고 $\int_X f_1\,d\mu < \infty$이면 $\lim_{n\to\infty}\int_X f_n\,d\mu = \int_X f\,d\mu$임을 증명하고, $\int_X f_1\,d\mu < \infty$ 가정이 빠지면 실패하는 반례를 제시하여라.`,
        solution: M`
**증명:** $0\le f_n\le f_1$이고 $f_1\in L^1(\mu)$이므로 $g=f_1$을 지배함수로 하여 DCT를 바로 적용하면 $\lim\int f_n = \int f$이다. (또는 $h_n=f_1-f_n\ge 0$이 $f_1-f$로 단조증가하므로 MCT를 적용한 뒤 $\int f_1<\infty$를 소거해도 된다.)

**반례:** $\mathbb R$ 위에서 $f_n = \chi_{[n,\infty)}$라 하자. 그러면 $f_1\ge f_2\ge\cdots\ge 0$이고 모든 $x\in\mathbb R$에서 $f_n(x)\to 0$이지만, 모든 $n$에 대해 $\int_{\mathbb R} f_n\,dm = \infty \ne 0 = \int_{\mathbb R} 0\,dm$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Riemann-Lebesgue 보조정리 ($L^1(\mathbb R)$ 버전)`,
        problem: M`$f\in L^1(\mathbb R)$이면 $\displaystyle\lim_{|\xi|\to\infty}\int_{-\infty}^\infty f(x)e^{-i\xi x}\,dx = 0$임을 증명하여라.`,
        hint: M`먼저 구간 지시함수 $\chi_{[a,b]}$에 대해 직접 계산하고, 유한 선형결합(계단함수)이 $L^1(\mathbb R)$에서 조밀함을 이용하자.`,
        solution: M`
**1단계 (구간 지시함수).** $f=\chi_{[a,b]}$이면 $\xi\ne 0$에 대해
$$\left|\int_a^b e^{-i\xi x}\,dx\right| = \left|\frac{e^{-i\xi b}-e^{-i\xi a}}{-i\xi}\right| \le \frac{2}{|\xi|} \to 0\qquad (|\xi|\to\infty).$$
선형성에 의해 유한 개의 구간 지시함수의 선형결합(계단함수) $s$에 대해서도 $\lim_{|\xi|\to\infty}\int s(x)e^{-i\xi x}\,dx=0$이다.

**2단계 (일반 $f\in L^1(\mathbb R)$ 근사).** 임의의 $\varepsilon>0$를 잡자. 단순함수 근사정리와 가측집합의 외정칙성에 의해(열린집합은 가산 개의 구간 합집합이고 꼬리부분 측도는 임의로 작음), $\int_{\mathbb R}|f-s|\,dm < \frac{\varepsilon}{2}$인 계단함수 $s$가 존재한다.
1단계에 의해 $M>0$이 존재하여 $|\xi|>M \implies \left|\int s(x)e^{-i\xi x}\,dx\right| < \frac{\varepsilon}{2}$이다.
따라서 $|\xi|>M$이면
$$\left|\int_{\mathbb R} f(x)e^{-i\xi x}\,dx\right| \le \int_{\mathbb R} |f(x)-s(x)|\,dx + \left|\int_{\mathbb R} s(x)e^{-i\xi x}\,dx\right| < \frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.$$`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Vitali 수렴정리 (유한측도·균등적분가능성)',
        problem: M`유한측도공간($\mu(X)<\infty$)에서 $\{f_n\}\subset L^1(\mu)$가 $f_n\to f$ a.e.이고 **균등적분가능**(임의의 $\varepsilon>0$마다 $\delta>0$이 있어 $\mu(E)<\delta \implies \sup_n\int_E |f_n|\,d\mu<\varepsilon$)이면 $f\in L^1(\mu)$이고 $\lim_{n\to\infty}\int_X |f_n-f|\,d\mu=0$임을 증명하여라.`,
        hint: M`Egorov 정리로 작은 예외집합 $E$ 바깥에서 균등수렴하게 만들고, $E$ 위에서는 균등적분가능성과 Fatou 보조정리를 결합하자.`,
        solution: M`
임의의 $\varepsilon>0$를 잡자. 균등적분가능성에 의해 $\delta>0$이 존재하여 $\mu(E)<\delta$인 모든 $E\in\mathcal M$에 대해 $\sup_n\int_E |f_n|\,d\mu < \frac{\varepsilon}{4}$이다.
Fatou 보조정리에 의해 $\mu(E)<\delta$이면 $\int_E |f|\,d\mu \le \liminf_{n\to\infty}\int_E |f_n|\,d\mu \le \frac{\varepsilon}{4}$도 성립한다. (먼저 $X$가 유한측도이므로 Egorov와 결합해 $f\in L^1$도 즉시 나온다: 아래 $F$ 위에서 $|f_n-f|\le 1$이면 $|f|\le |f_N|+1\in L^1(F)$, 그리고 $E$ 위에서는 $\int_E |f|\le \frac{\varepsilon}{4}$.)

이제 Egorov 정리에 의해 $F\subset X$를 $\mu(X\setminus F)<\delta$이고 $F$ 위에서 $f_n\to f$ 균등수렴하도록 택한다. $E=X\setminus F$라 두면
$$\int_X |f_n-f|\,d\mu = \int_F |f_n-f|\,d\mu + \int_E |f_n-f|\,d\mu \le \int_F |f_n-f|\,d\mu + \int_E |f_n|\,d\mu + \int_E |f|\,d\mu.$$
$F$ 위에서 균등수렴하고 $\mu(F)<\infty$이므로 충분히 큰 $N$에 대해 $n\ge N$이면 $\sup_{x\in F}|f_n(x)-f(x)|<\frac{\varepsilon}{2(\mu(F)+1)}$이고 따라서 $\int_F |f_n-f|\,d\mu < \frac{\varepsilon}{2}$이다.
그러므로 $n\ge N$일 때
$$\int_X |f_n-f|\,d\mu < \frac{\varepsilon}{2} + \frac{\varepsilon}{4} + \frac{\varepsilon}{4} = \varepsilon.$$`,
      },
    ],
  },

  // ==================================================================
  // 4. 르베그 미분정리와 절대연속함수
  // ==================================================================
  {
    id: 'u-leb-diff',
    title: '르베그 미분정리와 절대연속함수',
    summary: 'Vitali 덮개 보조정리, Hardy-Littlewood 극대함수와 약-(1,1) 부등식, 르베그 미분정리, 단조·유계변동함수의 a.e. 미분가능성, 절대연속함수와 미적분학의 기본정리.',
    easy: M`미적분학의 기본정리(FTC)는 두 얼굴을 가진다: (1) 적분한 함수를 미분하면 원래 함수가 나오는가($\frac{d}{dx}\int_a^x f = f$)? (2) 미분한 함수를 적분하면 원래 함수가 복원되는가($\int_a^b F' = F(b)-F(a)$)? 르베그 적분의 세계에서 이 두 질문의 정확한 답이 이 단원의 핵심이다.

- **르베그 미분정리:** $f\in L^1_{\text{loc}}$이면 거의 모든 점 $x$에서 작은 공 위 평균값 $\frac{1}{m(B(x,r))}\int_{B(x,r)} f$가 $f(x)$로 수렴한다! 즉 (1)은 연속성 없이도 $L^1$ 함수 전체에서 a.e. 성립한다. 이를 증명하는 핵심 도구가 **Vitali 덮개 보조정리**와 **Hardy-Littlewood 극대함수**다.
- **단조·유계변동함수:** 단조함수는 불연속점이 많아도 거의 모든 점에서 미분가능하다(Lebesgue 정리). 하지만 Cantor 함수처럼 $F'=0$ a.e.이면서 값이 $0$에서 $1$로 올라가는 함수 때문에 (2)는 연속·단조만으로는 실패한다.
- **절대연속함수(AC):** "작은 구간들의 길이 합이 작으면 함숫값 변화량의 합도 작다"는 조건으로, 미적분학의 기본정리 (2)가 성립하기 위한 **정확한 필요충분조건**이다.`,
    concept: M`
**Vitali 덮개 보조정리와 Hardy-Littlewood 극대함수.**
- **유한 Vitali 덮개 보조정리:** $\mathbb R^d$의 유한 개의 열린공 $B_1,\dots,B_N$이 주어졌을 때, 쌍마다 서로소인 부분족 $B_{i_1},\dots,B_{i_k}$가 존재하여
  $$m\!\left(\bigcup_{j=1}^N B_j\right) \le 3^d \sum_{l=1}^k m(B_{i_l})$$
  (실제로 $\bigcup_{j=1}^N B_j \subset \bigcup_{l=1}^k 3B_{i_l}$, 여기서 $3B$는 같은 중심에 반지름이 $3$배인 공).
- **Hardy-Littlewood 극대함수:** $f\in L^1_{\text{loc}}(\mathbb R^d)$에 대해
  $$(Mf)(x) = \sup_{r>0} \frac{1}{m(B(x,r))}\int_{B(x,r)} |f(y)|\,dy.$$
  $Mf$는 하반연속(따라서 Borel 가측)이며 다음 **약-$(1,1)$ 부등식**을 만족한다: 모든 $f\in L^1(\mathbb R^d)$와 $\alpha>0$에 대해
  $$m(\{x\in\mathbb R^d : (Mf)(x)>\alpha\}) \le \frac{3^d}{\alpha}\|f\|_{L^1}.$$
  (단, $f\not\equiv 0$이면 $Mf\notin L^1(\mathbb R^d)$이지만 $1<p\le\infty$에서는 $\|Mf\|_p\le C_{p,d}\|f\|_p$가 성립한다.)

**르베그 미분정리(Lebesgue Differentiation Theorem).** $f\in L^1_{\text{loc}}(\mathbb R^d)$이면 거의 모든 $x\in\mathbb R^d$에 대해
$$\lim_{r\to 0^+}\frac{1}{m(B(x,r))}\int_{B(x,r)} |f(y)-f(x)|\,dy = 0$$
이 성립한다. 이 조건을 만족하는 점 $x$를 $f$의 **르베그 점(Lebesgue point)**이라 하며, 특히 르베그 점에서는 $\lim_{r\to 0^+}\frac{1}{m(B(x,r))}\int_{B(x,r)} f(y)\,dy = f(x)$이다.
- **따름정리 (1차원 FTC I):** $f\in L^1[a,b]$에 대해 $F(x)=\int_a^x f(t)\,dt$라 하면 $F'(x)=f(x)$ a.e.이다.
- **따름정리 (르베그 밀도 정리):** $E\in\mathcal L(\mathbb R^d)$에 대해 $f=\chi_E$를 적용하면, a.e. $x\in E$에서 밀도 $\lim_{r\to 0}\frac{m(E\cap B(x,r))}{m(B(x,r))}=1$이고 a.e. $x\notin E$에서 밀도는 $0$이다.

**유계변동함수(BV)와 단조함수의 미분.** $[a,b]$ 위 함수 $f$의 **전변동(Total Variation)**은 모든 분할 $P: a=x_0<x_1<\cdots<x_n=b$에 대한 상한
$$V_a^b(f) = \sup_P \sum_{k=1}^n |f(x_k)-f(x_{k-1})|$$
이다. $V_a^b(f)<\infty$일 때 $f\in BV[a,b]$라 한다.
- **Jordan 분해:** $f\in BV[a,b] \iff f=g-h$ ($g,h$는 단조증가함수). 구체적으로 $g(x)=V_a^x(f)$, $h(x)=V_a^x(f)-f(x)$로 잡을 수 있다.
- **Lebesgue 단조함수 미분 정리:** 단조함수(따라서 모든 $f\in BV[a,b]$)는 $[a,b]$의 **거의 모든 점에서 미분가능**하며, 단조증가 $f$에 대해 $f'\in L^1[a,b]$이고
  $$\int_a^b f'(x)\,dx \le f(b)-f(a)$$
  가 성립한다. (부등호는 엄격할 수 있다: Cantor 함수는 $f'=0$ a.e.이지만 $f(1)-f(0)=1$.)

**절대연속함수(AC)와 르베그 미적분학의 기본정리.** $F:[a,b]\to\mathbb R$가 **절대연속**($F\in AC[a,b]$)이란, 임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 서로소인 유한 개의 열린구간들 $\{(a_k,b_k)\}_{k=1}^N\subset[a,b]$가 $\sum_{k=1}^N (b_k-a_k)<\delta$를 만족하면 항상
$$\sum_{k=1}^N |F(b_k)-F(a_k)| < \varepsilon$$
이 성립하는 것이다. 함수 공간의 포함 계층은
$$C^1[a,b] \subsetneq \operatorname{Lip}[a,b] \subsetneq AC[a,b] \subsetneq C[a,b]\cap BV[a,b] \subsetneq C[a,b].$$
- **르베그 FTC II:** $F\in AC[a,b] \iff$ $F$는 a.e. 미분가능하고 $F'\in L^1[a,b]$이며 모든 $x\in[a,b]$에 대해
  $$F(x)-F(a)=\int_a^x F'(t)\,dt.$$
`,
    proofs: [
      {
        title: '유한 Vitali 덮개 보조정리',
        statement: M`$\mathbb R^d$의 유한 개의 열린공 $B_1,\dots,B_N$에 대해 쌍마다 서로소인 부분족 $B_{i_1},\dots,B_{i_k}$가 존재하여 $\bigcup_{j=1}^N B_j \subset \bigcup_{l=1}^k 3B_{i_l}$이고, 따라서 $m\!\left(\bigcup_{j=1}^N B_j\right) \le 3^d\sum_{l=1}^k m(B_{i_l})$이다.`,
        proof: M`
탐욕 알고리즘(greedy selection)으로 공을 뽑는다.
1. $B_1,\dots,B_N$ 중 반지름이 가장 큰 공 하나를 골라 $B_{i_1}$이라 한다.
2. 이미 고른 $B_{i_1},\dots,B_{i_l}$과 모두 서로소인 남은 공들 중 반지름이 가장 큰 공을 골라 $B_{i_{l+1}}$이라 한다.
3. 공이 유한 개이므로 이 과정은 유한 단계 $k$에서 멈춘다.

선택된 $B_{i_1},\dots,B_{i_k}$는 구성상 쌍마다 서로소이다. 이제 임의의 공 $B_j$가 어떤 $3B_{i_l}$에 포함됨을 보이자.
$B_j$가 선택된 공 중 하나이면 자명하다. $B_j$가 선택되지 않았다면, 탐욕 알고리즘의 성질에 의해 $B_j$는 자기보다 반지름이 크거나 같은 어떤 선택된 공 $B_{i_l}$과 반드시 만나야 한다($r(B_j)\le r(B_{i_l})$이고 $B_j\cap B_{i_l}\ne\varnothing$).
교점 $z\in B_j\cap B_{i_l}$를 잡으면, $B_j$의 중심 $x_j$와 $B_{i_l}$의 중심 $c_l$에 대해 임의의 $y\in B_j$는 삼각부등식으로
$$|y-c_l|\le |y-x_j|+|x_j-z|+|z-c_l| < r(B_j)+r(B_j)+r(B_{i_l}) \le 3r(B_{i_l}).$$
즉 $B_j\subset 3B_{i_l}$이다. 따라서 $\bigcup_{j=1}^N B_j\subset \bigcup_{l=1}^k 3B_{i_l}$이며, $\mathbb R^d$에서 $m(3B)=3^d m(B)$이므로
$$m\!\left(\bigcup_{j=1}^N B_j\right)\le \sum_{l=1}^k m(3B_{i_l}) = 3^d\sum_{l=1}^k m(B_{i_l}).$$`,
      },
      {
        title: 'Hardy-Littlewood 극대함수의 약-(1,1) 부등식',
        statement: M`$f\in L^1(\mathbb R^d)$와 임의의 $\alpha>0$에 대해 $m(\{x\in\mathbb R^d : (Mf)(x)>\alpha\}) \le \dfrac{3^d}{\alpha}\|f\|_{L^1}$이다.`,
        proof: M`
$E_\alpha=\{x\in\mathbb R^d : (Mf)(x)>\alpha\}$라 하자. 먼저 $E_\alpha$가 열린집합임을 확인하자: $x\in E_\alpha$이면 어떤 $r>0$에서 $\frac{1}{m(B(x,r))}\int_{B(x,r)}|f|>\alpha$인데, 충분히 작은 $\delta>0$에 대해 $y\in B(x,\delta)$이면 $B(x,r)\subset B(y,r+\delta)$이고 $\frac{m(B(x,r))}{m(B(y,r+\delta))}=\left(\frac{r}{r+\delta}\right)^d\to 1$이므로 $(Mf)(y)>\alpha$가 된다. 따라서 $E_\alpha$는 열린집합(가측)이다.

임의의 콤팩트 부분집합 $K\subset E_\alpha$를 잡자. 각 $x\in K$에 대해 $(Mf)(x)>\alpha$이므로 어떤 $r_x>0$이 존재하여 $B_x=B(x,r_x)$가
$$\frac{1}{m(B_x)}\int_{B_x}|f(y)|\,dy > \alpha \iff m(B_x) < \frac{1}{\alpha}\int_{B_x}|f(y)|\,dy$$
를 만족한다. $\{B_x : x\in K\}$는 $K$의 열린덮개이므로 콤팩트성에 의해 유한 부분덮개 $B_1,\dots,B_N$이 존재한다.
유한 Vitali 덮개 보조정리를 적용하면 쌍마다 서로소인 $B_{i_1},\dots,B_{i_k}$가 있어
$$m(K)\le m\!\left(\bigcup_{j=1}^N B_j\right) \le 3^d\sum_{l=1}^k m(B_{i_l}) < \frac{3^d}{\alpha}\sum_{l=1}^k \int_{B_{i_l}}|f(y)|\,dy.$$
$B_{i_1},\dots,B_{i_k}$가 쌍마다 서로소이므로 우변의 적분 합은 $\int_{\bigsqcup B_{i_l}}|f|\le \int_{\mathbb R^d}|f|=\|f\|_{L^1}$ 이하이다.
따라서 모든 콤팩트 $K\subset E_\alpha$에 대해 $m(K)\le \frac{3^d}{\alpha}\|f\|_{L^1}$이며, 내정칙성($m(E_\alpha)=\sup_{K\subset E_\alpha}m(K)$)에 의해 원하는 부등식이 성립한다.`,
      },
      {
        title: '르베그 미분정리 (Lebesgue Differentiation Theorem)',
        statement: M`$f\in L^1_{\text{loc}}(\mathbb R^d)$이면 거의 모든 $x\in\mathbb R^d$에 대해 $\displaystyle\lim_{r\to 0^+}\frac{1}{m(B(x,r))}\int_{B(x,r)}|f(y)-f(x)|\,dy = 0$이다.`,
        proof: M`
국소 성질이므로 $f$에 큰 공의 지시함수를 곱해 $f\in L^1(\mathbb R^d)$인 경우를 보이면 충분하다($\mathbb R^d$를 가산 개의 공으로 덮고 가산합집합을 취함).
각 $x\in\mathbb R^d$에 대해 진동량
$$E_f(x) = \limsup_{r\to 0^+}\frac{1}{m(B(x,r))}\int_{B(x,r)}|f(y)-f(x)|\,dy$$
라 두자. 임의의 $\alpha>0$에 대해 $m(\{x : E_f(x)>\alpha\})=0$임을 보이면 $m(\{E_f>0\})=m(\bigcup_{k=1}^\infty\{E_f>1/k\})=0$으로 증명이 끝난다.

연속함수 $g\in C_c(\mathbb R^d)$에 대해서는 $g$가 모든 점에서 연속이므로 $E_g(x)\equiv 0$이다.
임의의 $\varepsilon>0$에 대해 $C_c(\mathbb R^d)$가 $L^1(\mathbb R^d)$에서 조밀하므로 $\|f-g\|_{L^1}<\varepsilon$인 $g\in C_c(\mathbb R^d)$를 택할 수 있다.
$h=f-g$라 하면 삼각부등식에 의해
$$\frac{1}{m(B(x,r))}\int_{B(x,r)}|f(y)-f(x)|\,dy \le \frac{1}{m(B(x,r))}\int_{B(x,r)}|h(y)|\,dy + |h(x)| + \frac{1}{m(B(x,r))}\int_{B(x,r)}|g(y)-g(x)|\,dy.$$
$r\to 0^+$ 상극한을 취하면 마지막 항은 $E_g(x)=0$이므로 사라져 $E_f(x)\le (Mh)(x)+|h(x)|$이다.
따라서 $\{E_f>\alpha\}\subset \{Mh>\alpha/2\}\cup\{|h|>\alpha/2\}$이고, Hardy-Littlewood 약-$(1,1)$ 부등식과 Chebyshev 부등식을 적용하면
$$m(\{E_f>\alpha\}) \le m(\{Mh>\alpha/2\}) + m(\{|h|>\alpha/2\}) \le \frac{2\cdot 3^d}{\alpha}\|h\|_{L^1} + \frac{2}{\alpha}\|h\|_{L^1} = \frac{2(3^d+1)}{\alpha}\varepsilon.$$
$\varepsilon>0$이 임의이므로 $m(\{E_f>\alpha\})=0$이다.`,
      },
      {
        title: M`르베그 미적분학의 기본정리 ($AC[a,b]$ 특성화)`,
        statement: M`$F:[a,b]\to\mathbb R$가 절대연속($F\in AC[a,b]$)일 필요충분조건은 $F$가 a.e. 미분가능하고 $F'\in L^1[a,b]$이며 모든 $x\in[a,b]$에 대해 $F(x)-F(a)=\int_a^x F'(t)\,dt$인 것이다.`,
        proof: M`
**$(\Longleftarrow)$ 방향:** $F(x)=F(a)+\int_a^x f(t)\,dt$ ($f\in L^1[a,b]$)라 하자. 르베그 미분정리에 의해 $F'=f$ a.e.이다. 임의의 $\varepsilon>0$에 대해 적분의 절대연속성에 의해 $\delta>0$이 존재하여 $m(E)<\delta \implies \int_E |f|<\varepsilon$이다. 서로소인 구간들 $\{(a_k,b_k)\}_{k=1}^N$이 $\sum(b_k-a_k)<\delta$이면 $E=\bigsqcup_{k=1}^N (a_k,b_k)$의 측도가 $<\delta$이므로
$$\sum_{k=1}^N |F(b_k)-F(a_k)| = \sum_{k=1}^N \left|\int_{a_k}^{b_k} f(t)\,dt\right| \le \int_E |f(t)|\,dt < \varepsilon.$$
따라서 $F\in AC[a,b]$이다.

**$(\implies)$ 방향:** 먼저 $F\in AC[a,b]\implies F\in BV[a,b]$임을 확인한다: $\varepsilon=1$에 대응하는 $\delta>0$을 잡고 $[a,b]$를 길이 $<\delta$인 $M$개의 부분구간으로 나누면 각 부분구간에서 $F$의 전변동은 $\le 1$이므로 $V_a^b(F)\le M<\infty$이다.
따라서 Jordan 분해와 Lebesgue 단조함수 미분 정리에 의해 $F$는 a.e. 미분가능하고 $F'\in L^1[a,b]$이다.

이제 $G(x)=F(x)-\int_a^x F'(t)\,dt$라 두자. $(\Longleftarrow)$ 방향에 의해 $\int_a^x F'$도 절대연속이므로 $G\in AC[a,b]$이고, 르베그 미분정리에 의해 $G'(x)=F'(x)-F'(x)=0$ a.e.이다.
**보조주장:** $G\in AC[a,b]$이고 $G'=0$ a.e.이면 $G$는 상수함수다.
임의의 $c\in(a,b]$와 $\varepsilon>0$을 고정하자. $G\in AC$이므로 $\varepsilon$에 대응하는 $\delta>0$을 택한다. $E=\{x\in(a,c): G'(x)=0\}$은 $m(E)=c-a$이다. 임의의 $\eta>0$에 대해 각 $x\in E$마다 $h_x>0$이 임의로 작게 존재하여 $[x,x+h_x]\subset[a,c]$이고 $|G(x+h_x)-G(x)|\le \eta h_x$이다.
Vitali 덮개 정리(무한 버전)에 의해 유한 개의 서로소 닫힌구간 $I_k=[x_k,y_k]$ ($k=1,\dots,N$, $a\le x_1<y_1\le x_2<\cdots\le y_N\le c$)가 존재하여 $|G(y_k)-G(x_k)|\le\eta(y_k-x_k)$이고 남은 여집합의 총길이 $(x_1-a)+\sum_{k=1}^{N-1}(x_{k+1}-y_k)+(c-y_N)<\delta$이다.
그러면 삼각부등식과 절대연속성에 의해
$$|G(c)-G(a)| \le \sum_{k=1}^N |G(y_k)-G(x_k)| + \left(|G(x_1)-G(a)|+\sum_{k=1}^{N-1}|G(x_{k+1})-G(y_k)|+|G(c)-G(y_N)|\right) \le \eta(c-a) + \varepsilon.$$
$\eta\to 0^+$, $\varepsilon\to 0^+$를 취하면 $G(c)=G(a)$, 즉 $F(c)-F(a)=\int_a^c F'(t)\,dt$이다.`,
      },
    ],
    examples: [
      {
        title: M`유계변동성 판별: $x\sin(1/x)$ 대 $x^2\sin(1/x)$`,
        problem: M`$[0,1]$ 위에서 $f(x)=x\sin(\pi/x)$ ($x>0$, $f(0)=0$)는 연속이지만 유계변동이 아님을 보이고, $g(x)=x^2\sin(\pi/x)$ ($x>0$, $g(0)=0$)는 유계변동임을 보여라.`,
        solution: M`
1. **$f\notin BV[0,1]$:** $t_k=\dfrac{2}{2k+1}$ ($k=1,2,\dots,n$)을 분할점으로 잡으면 $\sin(\pi/t_k)=\sin\!\left((k+\tfrac12)\pi\right)=(-1)^k$이므로 $f(t_k)=(-1)^k \dfrac{2}{2k+1}$이다.
분할 $0<t_n<t_{n-1}<\cdots<t_1<1$에 대한 변동 합은
$$\sum_{k=1}^{n-1}|f(t_k)-f(t_{k+1})| = \sum_{k=1}^{n-1}\left(\frac{2}{2k+1}+\frac{2}{2k+3}\right) \ge \sum_{k=1}^{n-1}\frac{2}{2k+1}.$$
$n\to\infty$일 때 조화급수처럼 발산하므로 $V_0^1(f)=\infty$, 즉 $f\notin BV[0,1]$이다.

2. **$g\in BV[0,1]$:** $x>0$에서 $g'(x)=2x\sin(\pi/x)-\pi\cos(\pi/x)$이므로 모든 $x\in(0,1]$에 대해 $|g'(x)|\le 2+\pi$이다. 평균값 정리에 의해 임의의 분할에서 $|g(x_k)-g(x_{k-1})|\le (2+\pi)(x_k-x_{k-1})$이므로 $V_0^1(g)\le 2+\pi<\infty$이다(실제로 립시츠 연속이며 따라서 $AC[0,1]$에도 속한다).`,
      },
      {
        title: 'Cantor-Lebesgue 함수 (악마의 계단): 연속·단조이지만 AC가 아니다',
        problem: M`Cantor-Lebesgue 함수 $c:[0,1]\to[0,1]$이 연속이고 단조증가하며 $c'(x)=0$ a.e.이지만 $c\notin AC[0,1]$임을 보여라.`,
        solution: M`
Cantor 집합 $C$의 각 점 $x=\sum_{k=1}^\infty \frac{a_k}{3^k}$ ($a_k\in\{0,2\}$)에 대해 $c(x)=\sum_{k=1}^\infty \frac{a_k/2}{2^k}$로 정의하고, $C$의 여집합 $[0,1]\setminus C$의 각 제거된 열린구간 $(u,v)$에서는 양 끝점 값이 같으므로($c(u)=c(v)$) 그 상숫값으로 채워 $c:[0,1]\to[0,1]$을 얻는다.
- $c$는 $[0,1]$에서 연속이고 단조증가하며 $c(0)=0,\ c(1)=1$이다.
- $[0,1]\setminus C$는 열린구간들의 합집합이고 각 열린구간 위에서 $c$가 상수이므로 모든 $x\in[0,1]\setminus C$에서 $c'(x)=0$이다. 그런데 $m(C)=0$이므로 $c'(x)=0$ a.e.이다.
- 따라서 $\int_0^1 c'(x)\,dx = 0 \ne 1 = c(1)-c(0)$이다. 르베그 FTC II에 의해 $c$는 절대연속일 수 없다! (직접 봐도, $C$를 총길이 $<\delta$인 유한 개의 닫힌구간 $C_n$으로 덮었을 때 그 구간들 위에서 $c$의 총변동은 항상 $1$이다.)`,
      },
      {
        title: M`Hardy-Littlewood 극대함수의 명시적 계산과 $Mf\notin L^1$`,
        problem: M`$\mathbb R$ 위에서 $f=\chi_{[0,1]}$의 극대함수 $(Mf)(x)$를 모든 $x\in\mathbb R$에 대해 구하고, $Mf\notin L^1(\mathbb R)$임을 확인하여라.`,
        solution: M`
1차원 공은 $B(x,r)=(x-r,x+r)$ ($m(B(x,r))=2r$)이므로 $(Mf)(x)=\sup_{r>0}\dfrac{m([0,1]\cap(x-r,x+r))}{2r}$이다.
- **$x\in[0,1]$:** 내점 $x\in(0,1)$에서는 $r=\min(x,1-x)>0$일 때 $(x-r,x+r)\subset[0,1]$이므로 평균이 $1$이 되어 $(Mf)(x)=1$이다. 끝점 $x=0$에서는 $0<r\le 1$일 때 $\frac{m([0,1]\cap(-r,r))}{2r}=\frac{r}{2r}=\frac12$이고 $r>1$일 때 $\frac{1}{2r}<\frac12$이므로 $(Mf)(0)=\frac12$이며, 대칭성에 의해 $(Mf)(1)=\frac12$이다.
- **$x>1$:** $r\le x-1$이면 교집합이 공집합. $x-1<r\le x$이면 평균은 $\frac{r-(x-1)}{2r}=\frac12-\frac{x-1}{2r}$로 $r$에 대해 증가하여 $r=x$에서 최대값 $\frac{1}{2x}$를 갖는다. $r>x$이면 $\frac{1}{2r}<\frac{1}{2x}$. 따라서 $x>1$에서 $(Mf)(x)=\dfrac{1}{2x}$.
- **$x<0$:** 대칭성에 의해 $(Mf)(x)=\dfrac{1}{2(1-x)}$.

종합하면
$$(Mf)(x)=\begin{cases}\dfrac{1}{2(1-x)} & (x<0),\\ \tfrac12 & (x=0,1),\\ 1 & (0<x<1),\\ \dfrac{1}{2x} & (x>1).\end{cases}$$
$x>1$에서 $(Mf)(x)=\frac{1}{2x}$이므로 $\int_1^\infty (Mf)(x)\,dx=\infty$, 즉 $Mf\notin L^1(\mathbb R)$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '전변동 계산과 Jordan 분해 구하기',
        problem: M`$[0,2\pi]$ 위 함수 $f(x)=\sin x$의 전변동 $V_0^{2\pi}(f)$를 구하고, $f=g-h$ ($g,h$ 단조증가)인 명시적 Jordan 분해를 작성하여라.`,
        answer: M`$V_0^{2\pi}(\sin x)=4$`,
        solution: M`
$f\in C^1[0,2\pi]$이므로 $V_0^{2\pi}(f)=\int_0^{2\pi}|f'(x)|\,dx=\int_0^{2\pi}|\cos x|\,dx$이다.
$[0,\frac\pi 2]$에서 $\sin x$가 $0\to 1$ ($+1$), $[\frac\pi 2,\frac{3\pi}{2}]$에서 $1\to -1$ ($-2$), $[\frac{3\pi}{2},2\pi]$에서 $-1\to 0$ ($+1$)이므로 전변동은 $1+2+1=4$이다.
Jordan 분해는 $g(x)=V_0^x(f)=\int_0^x|\cos t|\,dt$와 $h(x)=g(x)-f(x)=\int_0^x(|\cos t|-\cos t)\,dt$로 주면 $g,h$ 모두 단조증가(도함수가 각각 $|\cos x|\ge 0$, $|\cos x|-\cos x\ge 0$)이고 $f=g-h$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '립시츠 함수는 절대연속이고, 절대연속이면 균등연속·유계변동이다',
        problem: M`$[a,b]$ 위에서 다음 포함관계를 증명하여라: $\operatorname{Lip}[a,b]\subset AC[a,b]\subset C[a,b]\cap BV[a,b]$.`,
        solution: M`
1. **$\operatorname{Lip}\subset AC$:** $|f(x)-f(y)|\le M|x-y|$ ($M>0$)라 하자. 임의의 $\varepsilon>0$에 대해 $\delta=\frac{\varepsilon}{M}$을 택하면 서로소인 구간들 $\{(a_k,b_k)\}$가 $\sum(b_k-a_k)<\delta$일 때
$$\sum |f(b_k)-f(a_k)| \le M\sum (b_k-a_k) < M\delta = \varepsilon.$$

2. **$AC\subset C$:** 절대연속 정의에서 구간을 $N=1$개만 쓰면 곧바로 균등연속(따라서 연속)의 정의가 된다.

3. **$AC\subset BV$:** $\varepsilon=1$에 대응하는 $\delta>0$을 잡자. $[a,b]$의 임의의 분할 $P$에 구간 $[a,b]$를 길이 $<\delta$인 $K$개의 고정 부분구간으로 나누는 점들을 추가하여 $P'$을 만들면 $V(f,P)\le V(f,P')$이다. $K$개의 각 고정 부분구간 안에서 $P'$의 소구간 길이 합이 $<\delta$이므로 변동 합은 $\le 1$이다. 따라서 $V(f,P)\le K$, 즉 $V_a^b(f)\le K<\infty$이다.`,
      },
      {
        difficulty: 1,
        title: M`유계변동성과 절대연속성 판별 ($x^\alpha$)`,
        problem: M`$[0,1]$ 위에서 $f(x)=\sqrt{x}$가 립시츠 연속인지, 절대연속인지 판별하고 $V_0^1(f)$를 구하여라.`,
        answer: M`립시츠 아님, 절대연속임, $V_0^1(\sqrt x)=1$`,
        solution: M`
$f'(x)=\frac{1}{2\sqrt x}$은 $(0,1]$에서 비유계이므로 $f$는 립시츠 연속이 아니다($\frac{|f(h)-f(0)|}{h}=\frac{1}{\sqrt h}\to\infty$).
그러나 $f'(x)=\frac{1}{2\sqrt x}\in L^1[0,1]$이고 모든 $x\in[0,1]$에 대해 $\int_0^x \frac{1}{2\sqrt t}\,dt = \sqrt x = f(x)-f(0)$이므로 르베그 FTC II에 의해 $f\in AC[0,1]$이다.
또한 $f$가 단조증가하므로 $V_0^1(f)=f(1)-f(0)=1$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '유계변동함수의 합과 곱도 유계변동이다',
        problem: M`$f,g\in BV[a,b]$이면 $f+g\in BV[a,b]$이고 $fg\in BV[a,b]$임을 증명하여라.`,
        solution: M`
임의의 분할 $P: a=x_0<\cdots<x_n=b$에 대해 삼각부등식으로 $\sum|(f+g)(x_k)-(f+g)(x_{k-1})|\le V_a^b(f)+V_a^b(g)<\infty$이므로 $f+g\in BV[a,b]$이다.
곱 $fg$를 위해 먼저 $f\in BV[a,b]$가 유계임을 확인한다: 임의의 $x\in[a,b]$에 대해 $|f(x)-f(a)|\le V_a^b(f)$이므로 $\|f\|_\infty \le |f(a)|+V_a^b(f)=:M_f<\infty$. 마찬가지로 $\|g\|_\infty\le M_g<\infty$.
이제
$$|f(x_k)g(x_k)-f(x_{k-1})g(x_{k-1})| \le |f(x_k)||g(x_k)-g(x_{k-1})| + |g(x_{k-1})||f(x_k)-f(x_{k-1})|$$
를 $k=1,\dots,n$에 대해 합하면
$$V_a^b(fg) \le M_f V_a^b(g) + M_g V_a^b(f) < \infty.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '단조증가함수에 대한 적분 부등식',
        problem: M`$f:[a,b]\to\mathbb R$가 단조증가이고 a.e. 미분가능함이 알려져 있을 때, Fatou 보조정리를 이용해 $f'\in L^1[a,b]$이고 $\displaystyle\int_a^b f'(x)\,dx \le f(b)-f(a)$임을 증명하여라.`,
        hint: M`$x>b$에서 $f(x)=f(b)$로 연장하고 차분몫 $g_n(x)=n\bigl(f(x+1/n)-f(x)\bigr)\ge 0$을 적분한 뒤 Fatou를 적용하자.`,
        solution: M`
$x>b$에서 $f(x):=f(b)$로 연장하자. 각 $n\in\mathbb N$에 대해
$$g_n(x) = n\left(f\!\left(x+\frac1n\right)-f(x)\right)\quad (x\in[a,b])$$
라 두면 $f$가 단조증가하므로 $g_n\ge 0$이고 가측이며 a.e. $x\in[a,b]$에서 $g_n(x)\to f'(x)$이다.
Fatou 보조정리와 치환적분을 적용하면
$$\int_a^b f'(x)\,dx \le \liminf_{n\to\infty}\int_a^b n\left(f\!\left(x+\frac1n\right)-f(x)\right)dx = \liminf_{n\to\infty}\left(n\int_b^{b+1/n}f(t)\,dt - n\int_a^{a+1/n}f(t)\,dt\right).$$
$t\in[b,b+1/n]$에서 $f(t)=f(b)$이고 $t\in[a,a+1/n]$에서 단조성으로 $f(t)\ge f(a)$이므로 우변의 각 항은 $\le f(b)-f(a)$이다.
따라서 $\int_a^b f'(x)\,dx \le f(b)-f(a) < \infty$이고 $f'\ge 0$이므로 $f'\in L^1[a,b]$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '르베그 밀도 정리 (Lebesgue Density Theorem)',
        problem: M`$E\in\mathcal L(\mathbb R^d)$에 대해, a.e. $x\in E$에서는 $\lim_{r\to 0^+}\dfrac{m(E\cap B(x,r))}{m(B(x,r))}=1$이고 a.e. $x\notin E$에서는 극한이 $0$임을 증명하여라. 이로부터 모든 구간 $I$에 대해 $m(E\cap I)=\frac12 m(I)$인 가측집합 $E\subset\mathbb R$가 존재하지 않음을 보여라.`,
        solution: M`
$f=\chi_E\in L^1_{\text{loc}}(\mathbb R^d)$에 르베그 미분정리를 적용하면 거의 모든 $x\in\mathbb R^d$에 대해
$$\lim_{r\to 0^+}\frac{m(E\cap B(x,r))}{m(B(x,r))} = \lim_{r\to 0^+}\frac{1}{m(B(x,r))}\int_{B(x,r)}\chi_E(y)\,dy = \chi_E(x).$$
따라서 a.e. $x\in E$에서는 밀도가 $1$, a.e. $x\notin E$에서는 밀도가 $0$이다.

만약 모든 구간 $I$에 대해 $m(E\cap I)=\frac12 m(I)$인 가측집합 $E$가 존재한다면, 모든 $x\in\mathbb R$과 $r>0$에 대해 $\frac{m(E\cap(x-r,x+r))}{2r}=\frac12$이 되어 모든 점에서 밀도가 $\frac12$가 된다. 이는 거의 모든 점에서 밀도가 $0$ 또는 $1$이어야 한다는 르베그 밀도 정리에 모순이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '절대연속함수는 영집합을 영집합으로 보낸다 (Lusin N 성질)',
        problem: M`$F\in AC[a,b]$이고 $E\subset[a,b]$가 $m(E)=0$이면 $m(F(E))=0$임을 증명하여라. (참고: Cantor 함수는 $m(C)=0$이지만 $m(c(C))=m([0,1])=1$이므로 이 성질이 깨진다.)`,
        solution: M`
임의의 $\varepsilon>0$을 잡자. $F\in AC[a,b]$이므로 $\delta>0$이 존재하여 서로소 열린구간들 $\{(a_k,b_k)\}$가 $\sum(b_k-a_k)<\delta$를 만족하면 $\sum|F(b_k)-F(a_k)|<\varepsilon$이다(가산 합에서도 유한 부분합의 극한으로 $\le\varepsilon$이 성립한다).
$m(E)=0$이므로 외정칙성에 의해 $E\subset U$이고 $m(U)<\delta$인 열린집합 $U\subset\mathbb R$가 존재한다.
$U\cap(a,b)$는 가산 개의 서로소 열린구간들의 합집합 $\bigsqcup_{k=1}^\infty (a_k,b_k)$로 쓰이며 $\sum_{k=1}^\infty (b_k-a_k)\le m(U)<\delta$이다.

$F$가 닫힌구간 $[a_k,b_k]$에서 연속이므로 최댓값 $M_k=F(u_k)$와 최솟값 $m_k=F(v_k)$를 가지며, $F([a_k,b_k])=[m_k,M_k]$이고 길이는 $|F(u_k)-F(v_k)|$이다.
$[u_k,v_k]$ (또는 $[v_k,u_k]$)들은 서로소 열린구간 $(a_k,b_k)$ 안에 들어 있으므로 서로소이며 총길이가 $\sum|u_k-v_k|\le \sum(b_k-a_k)<\delta$이다.
따라서 $E\setminus\{a,b\}\subset \bigcup_{k=1}^\infty [a_k,b_k]$이므로
$$m^*(F(E)) \le \sum_{k=1}^\infty m(F([a_k,b_k])) = \sum_{k=1}^\infty |F(u_k)-F(v_k)| \le \varepsilon.$$
$\varepsilon>0$이 임의이므로 $m^*(F(E))=0$, 즉 $m(F(E))=0$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '절대연속함수에 대한 부분적분 공식',
        problem: M`$F,G\in AC[a,b]$이면 곱 $FG\in AC[a,b]$이고 다음 부분적분 공식이 성립함을 증명하여라: $\displaystyle\int_a^b F(x)G'(x)\,dx = F(b)G(b)-F(a)G(a)-\int_a^b F'(x)G(x)\,dx$.`,
        solution: M`
**1단계 ($FG\in AC[a,b]$).** $F,G$는 $[a,b]$에서 연속이므로 유계이다($|F|\le M,\ |G|\le M$). 임의의 $\varepsilon>0$에 대해 $F,G\in AC[a,b]$로부터 $\delta>0$을 잡아 $\sum(b_k-a_k)<\delta$일 때 $\sum|F(b_k)-F(a_k)|<\frac{\varepsilon}{2M}$ 및 $\sum|G(b_k)-G(a_k)|<\frac{\varepsilon}{2M}$이 되게 한다. 그러면
$$\sum |F(b_k)G(b_k)-F(a_k)G(a_k)| \le M\sum|G(b_k)-G(a_k)| + M\sum|F(b_k)-F(a_k)| < \varepsilon.$$
따라서 $FG\in AC[a,b]$이다.

**2단계 (부분적분).** $F,G$가 a.e. 미분가능하므로 곱의 미분법에 의해 a.e. $x\in[a,b]$에서 $(FG)'(x)=F'(x)G(x)+F(x)G'(x)$이다. $F,G$가 유계이고 $F',G'\in L^1[a,b]$이므로 $F'G, FG'\in L^1[a,b]$이다.
$FG\in AC[a,b]$에 르베그 FTC II를 적용하면
$$F(b)G(b)-F(a)G(a)=\int_a^b (FG)'(x)\,dx = \int_a^b F'(x)G(x)\,dx + \int_a^b F(x)G'(x)\,dx.$$
이항하면 원하는 공식을 얻는다.`,
      },
      {
        difficulty: 3,
        title: '절대연속함수의 전변동은 도함수 절댓값의 적분과 같다',
        problem: M`$F\in AC[a,b]$이면 $V_a^b(F)=\displaystyle\int_a^b |F'(x)|\,dx$임을 증명하고, $F(x)=\int_0^x t\cos(\pi t)\,dt$의 $[0,1]$ 위 전변동을 구하여라.`,
        answer: M`$V_0^1(F)=\dfrac{1}{\pi}$`,
        solution: M`
**1단계 (증명).** 임의의 분할 $P:a=x_0<\cdots<x_n=b$에 대해 FTC II로 $F(x_k)-F(x_{k-1})=\int_{x_{k-1}}^{x_k}F'(t)\,dt$이므로
$$\sum_{k=1}^n |F(x_k)-F(x_{k-1})| \le \sum_{k=1}^n \int_{x_{k-1}}^{x_k}|F'(t)|\,dt = \int_a^b |F'(t)|\,dt \implies V_a^b(F)\le\int_a^b |F'(t)|\,dt.$$
역부등식을 위해 $v(x)=V_a^x(F)$라 두자. $v$는 단조증가이며 $x<y$일 때 $|F(y)-F(x)|\le v(y)-v(x)$이다.
a.e. $x\in(a,b)$에서 $F'(x)$와 $v'(x)$가 모두 존재하고, $|F(x+h)-F(x)|/h \le (v(x+h)-v(x))/h$에서 $h\to 0^+$를 취하면 $|F'(x)|\le v'(x)$ a.e.이다.
단조증가함수 $v$에 문제 5의 부등식을 적용하면
$$\int_a^b |F'(x)|\,dx \le \int_a^b v'(x)\,dx \le v(b)-v(a) = V_a^b(F).$$
따라서 $V_a^b(F)=\int_a^b |F'(x)|\,dx$이다.

**2단계 (계산).** $F'(t)=t\cos(\pi t)$는 $[0,\frac12]$에서 $\ge 0$, $[\frac12,1]$에서 $\le 0$이다. 부정적분 $H(t)=\int t\cos(\pi t)\,dt = \dfrac{t\sin(\pi t)}{\pi}+\dfrac{\cos(\pi t)}{\pi^2}$에 대해 $H(0)=\frac{1}{\pi^2}$, $H(\frac12)=\frac{1}{2\pi}$, $H(1)=-\frac{1}{\pi^2}$이므로
$$V_0^1(F)=\int_0^{1/2}t\cos(\pi t)\,dt - \int_{1/2}^1 t\cos(\pi t)\,dt = \left(H\!\left(\frac12\right)-H(0)\right)-\left(H(1)-H\!\left(\frac12\right)\right)=2H\!\left(\frac12\right)-H(0)-H(1)=\frac{1}{\pi}.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`영이 아닌 $L^1$ 함수의 Hardy-Littlewood 극대함수는 절대 $L^1$에 속하지 않는다`,
        problem: M`$f\in L^1(\mathbb R^d)$가 $m(\{f\ne 0\})>0$을 만족하면, 어떤 상수 $c>0$와 $R>0$이 존재하여 $|x|\ge R$인 모든 $x$에 대해 $(Mf)(x)\ge \dfrac{c}{|x|^d}$임을 보이고, 따라서 $Mf\notin L^1(\mathbb R^d)$임을 증명하여라.`,
        solution: M`
$\|f\|_{L^1}>0$이므로 단조수렴정리에 의해 충분히 큰 $R>0$이 존재하여
$$I:=\int_{B(0,R)} |f(y)|\,dy > 0.$$
이제 $|x|\ge R$인 임의의 $x\in\mathbb R^d$를 잡자. 반지름 $r=|x|+R \le 2|x|$인 공 $B(x,r)$은 삼각부등식 $|y-x|\le |y|+|x|<R+|x|=r$에 의해 $B(0,R)$을 완전히 포함한다.
따라서
$$(Mf)(x) \ge \frac{1}{m(B(x,r))}\int_{B(x,r)}|f(y)|\,dy \ge \frac{1}{\omega_d (2|x|)^d}\int_{B(0,R)}|f(y)|\,dy = \frac{I}{2^d \omega_d}\,\frac{1}{|x|^d}$$
이다(여기서 $\omega_d=m(B(0,1))$). $c=\frac{I}{2^d\omega_d}>0$로 두면 $|x|\ge R$에서 $(Mf)(x)\ge c|x|^{-d}$이다.
극좌표 적분으로 $\int_{|x|\ge R}|x|^{-d}\,dx = d\omega_d\int_R^\infty \rho^{-d}\rho^{d-1}\,d\rho = d\omega_d\int_R^\infty \frac{d\rho}{\rho}=\infty$이므로 $Mf\notin L^1(\mathbb R^d)$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '볼록함수의 국소 립시츠성과 a.e. 미분가능성',
        problem: M`열린구간 $(a,b)$ 위 볼록함수 $\varphi:(a,b)\to\mathbb R$는 임의의 닫힌부분구간 $[c,d]\subset(a,b)$에서 립시츠 연속이고, 모든 점에서 좌·우미분계수 $\varphi'_-,\varphi'_+$가 존재하며 단조증가하므로, 가산 개의 점을 제외한 모든 점에서 미분가능함을 증명하여라.`,
        hint: M`볼록성에 의해 할선의 기울기 $\frac{\varphi(y)-\varphi(x)}{y-x}$가 각 변수에 대해 단조증가함을 이용하자.`,
        solution: M`
**1단계 (할선 기울기의 단조성).** $a<x_1<x_2<x_3<b$일 때 $x_2=(1-t)x_1+tx_3$ ($t=\frac{x_2-x_1}{x_3-x_1}\in(0,1)$)이므로 볼록성 $\varphi(x_2)\le(1-t)\varphi(x_1)+t\varphi(x_3)$을 정리하면
$$\frac{\varphi(x_2)-\varphi(x_1)}{x_2-x_1} \le \frac{\varphi(x_3)-\varphi(x_1)}{x_3-x_1} \le \frac{\varphi(x_3)-\varphi(x_2)}{x_3-x_2}.$$

**2단계 (국소 립시츠성).** $[c,d]\subset(a,b)$에 대해 $a<c'<c<d<d'<b$인 $c',d'$을 잡자. 임의의 $x,y\in[c,d]$ ($x<y$)에 대해 1단계의 부등식을 연쇄 적용하면
$$\frac{\varphi(c)-\varphi(c')}{c-c'} \le \frac{\varphi(y)-\varphi(x)}{y-x} \le \frac{\varphi(d')-\varphi(d)}{d'-d}.$$
양 끝이 유한 상수이므로 $M=\max\!\left(\left|\frac{\varphi(c)-\varphi(c')}{c-c'}\right|,\left|\frac{\varphi(d')-\varphi(d)}{d'-d}\right|\right)$에 대해 $|\varphi(y)-\varphi(x)|\le M|y-x|$, 즉 $\varphi\in\operatorname{Lip}[c,d]\subset AC[c,d]$이다.

**3단계 (가산 개 예외점 제외 미분가능).** 고정된 $x\in(a,b)$에서 $h\downarrow 0$일 때 $\frac{\varphi(x+h)-\varphi(x)}{h}$는 단조감소하고 아래로 유계이므로 $\varphi'_+(x)$가 존재하며, 마찬가지로 $\varphi'_-(x)$가 존재하고 $x<y$이면
$$\varphi'_-(x)\le \varphi'_+(x)\le \frac{\varphi(y)-\varphi(x)}{y-x}\le \varphi'_-(y)\le \varphi'_+(y).$$
따라서 $\varphi'_+$는 단조증가함수이고, 단조함수의 불연속점 집합은 많아야 가산이다. $\varphi'_+$가 연속인 점 $x$에서는 $t\uparrow x$를 취해 $\varphi'_+(x)=\lim_{t\uparrow x}\varphi'_+(t)\le \varphi'_-(x)\le \varphi'_+(x)$이므로 $\varphi'_-(x)=\varphi'_+(x)$, 즉 $\varphi$가 미분가능하다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$\mathbb R$ 위 $L^1$ 함수의 적분이 모든 구간에서 0이면 $f=0$ a.e.`,
        problem: M`$f\in L^1_{\text{loc}}(\mathbb R)$가 모든 구간 $[a,b]$에 대해 $\displaystyle\int_a^b f(x)\,dx = 0$을 만족하면 $f=0$ a.e.임을 르베그 미분정리를 써서 증명하고, 구간 대신 "모든 가측집합 $E$에 대해 $\int_E f=0$" 조건만으로 르베그 미분정리 없이 증명하는 방법도 비교하여라.`,
        solution: M`
**방법 1 (르베그 미분정리 이용 — 구간 조건만으로 충분).** 임의의 $x\in\mathbb R$과 $r>0$에 대해 구간 $(x-r,x+r)$ 위 적분이 $0$이므로
$$\frac{1}{2r}\int_{x-r}^{x+r} f(y)\,dy = 0.$$
르베그 미분정리에 의해 거의 모든 $x\in\mathbb R$에서 좌변의 $r\to 0^+$ 극한은 $f(x)$이다. 따라서 $f(x)=0$ a.e.이다.

**방법 2 (가측집합 조건 — 미분정리 불필요).** 모든 가측집합 $E$에 대해 $\int_E f=0$이면 $E_+=\{f>0\}$와 $E_-=\{f<0\}$를 대입할 수 있다. $\int_{E_+} f=0$이고 $f>0$ on $E_+$이므로 $m(E_+)=0$이며, 마찬가지로 $m(E_-)=0$이다. 따라서 $f=0$ a.e.이다. (방법 1은 훨씬 약한 "구간" 조건만으로 같은 결론을 이끌어내며, 실제로 이는 구간들이 $\mathcal B(\mathbb R)$을 생성한다는 사실과 르베그 미분정리의 위력을 보여준다.)`,
      },
    ],
  },

  // ==================================================================
  // 5. 곱측도(Fubini-Tonelli)와 Radon-Nikodym 정리
  // ==================================================================
  {
    id: 'u-fubini-rn',
    title: '곱측도(Fubini-Tonelli)와 Radon-Nikodym 정리',
    summary: '추상측도공간, 부호측도와 Hahn·Jordan 분해정리, 절대연속성·상호특이성, Radon-Nikodym 정리와 Lebesgue 분해, 곱측도와 Tonelli·Fubini 정리.',
    easy: M`이제 직선 $\mathbb R$의 길이에서 벗어나, 임의의 집합 위에 추상 측도를 얹고 두 가지 거대한 질문을 던진다. (1) **한 측도를 다른 측도에 대해 "미분"(밀도함수로 표현)할 수 있는가?** (2) **이중적분을 반복적분으로 바꿔 계산해도 되는가?**

- **부호측도와 Hahn·Jordan 분해:** 전하량처럼 양수와 음수를 모두 갖는 측도(부호측도)도 공간을 양의 영역 $P$와 음의 영역 $N$으로 깔끔하게 쪼갤 수 있고(**Hahn 분해**), 두 양측도의 차 $\nu=\nu^+-\nu^-$로 유일하게 분해된다(**Jordan 분해**).
- **Radon-Nikodym 정리:** $\mu(E)=0\implies\nu(E)=0$ (절대연속, $\nu\ll\mu$)이기만 하면, 확률밀도함수처럼 $d\nu = f\,d\mu$를 만족하는 가측함수 $f=\frac{d\nu}{d\mu}$가 존재한다! 일반 측도는 절대연속 부분과 서로 겹치지 않는 특이 부분($\nu_s\perp\mu$)의 합으로 갈라진다(**Lebesgue 분해**).
- **Tonelli와 Fubini 정리:** 비음 함수($f\ge 0$)는 적분 순서를 언제나 자유롭게 바꿀 수 있다(**Tonelli**). 일반 함수는 먼저 Tonelli로 $\iint |f|<\infty$임을 확인한 뒤 적분 순서를 바꾼다(**Fubini**). 절댓값 적분이 발산하면 순서에 따라 답이 달라질 수 있다.`,
    concept: M`
**추상측도공간과 부호측도.** 가측공간 $(X,\mathcal M)$ 위의 **측도** $\mu:\mathcal M\to[0,\infty]$는 $\mu(\varnothing)=0$이고 가산가법적인 집합함수다. $X=\bigcup_{n=1}^\infty X_n$ ($\mu(X_n)<\infty$)이면 **$\sigma$-유한($\sigma$-finite)**이라 한다.
**부호측도(Signed Measure)** $\nu:\mathcal M\to[-\infty,\infty]$는 (i) $\nu(\varnothing)=0$, (ii) $+\infty$와 $-\infty$ 중 많아야 하나만 취함, (iii) 쌍마다 서로소인 $E_n\in\mathcal M$에 대해 $\nu(\bigsqcup E_n)=\sum\nu(E_n)$ (우변이 유한하면 절대수렴)을 만족한다.

**Hahn·Jordan 분해정리.** $P\in\mathcal M$의 모든 가측 부분집합 $E\subset P$에 대해 $\nu(E)\ge 0$이면 $P$를 **양집합**, $\nu(E)\le 0$이면 **음집합**이라 한다.
- **Hahn 분해정리:** 임의의 부호측도 $\nu$에 대해 $X=P\sqcup N$인 양집합 $P$와 음집합 $N$이 존재한다(영집합을 제외하고 유일).
- **Jordan 분해정리:** 두 양측도 $\nu^+(E)=\nu(E\cap P)$, $\nu^-(E)=-\nu(E\cap N)$을 정의하면 $\nu=\nu^+-\nu^-$이고 $\nu^+\perp\nu^-$이다(이러한 분해는 유일). **전변동측도(Total Variation Measure)**는 $|\nu|=\nu^++\nu^-$이며, $|\nu|(E)=\sup\sum_k |\nu(E_k)|$ (유한 가측분할에 대한 상한)이다.

**절대연속성, 상호특이성과 Radon-Nikodym 정리.**
- **상호특이성($\nu\perp\mu$):** $X=A\sqcup B$인 가측집합 $A,B$가 존재하여 $|\nu|(A)=0$이고 $\mu(B)=0$이다.
- **절대연속성($\nu\ll\mu$):** $\mu(E)=0\implies\nu(E)=0$. 유한 부호측도 $\nu$의 경우 이는 "임의의 $\varepsilon>0$마다 $\delta>0$이 있어 $\mu(E)<\delta\implies|\nu|(E)<\varepsilon$"과 동치다.
- **Lebesgue-Radon-Nikodym 정리:** $(X,\mathcal M,\mu)$가 $\sigma$-유한 양측도이고 $\nu$가 $\sigma$-유한 부호측도이면, 유일한 두 $\sigma$-유한 부호측도 $\nu_a,\nu_s$가 존재하여
  $$\nu = \nu_a + \nu_s,\qquad \nu_a\ll\mu,\qquad \nu_s\perp\mu$$
  이며(Lebesgue 분해), 확장적분가능 함수 $f$가 $\mu$-a.e. 유일하게 존재하여 모든 $E\in\mathcal M$에 대해
  $$\nu_a(E)=\int_E f\,d\mu.$$
  특히 $\nu\ll\mu$이면 $\nu_s=0$이고 $f=\dfrac{d\nu}{d\mu}$를 **Radon-Nikodym 도함수**라 한다.

**곱측도와 Tonelli·Fubini 정리.** 두 $\sigma$-유한 측도공간 $(X,\mathcal M,\mu)$와 $(Y,\mathcal N,\nu)$에 대해, 가측 직사각형 $A\times B$ ($A\in\mathcal M,\ B\in\mathcal N$)가 생성하는 곱 $\sigma$-대수 $\mathcal M\otimes\mathcal N$ 위에 $\pi(A\times B)=\mu(A)\nu(B)$를 만족하는 **곱측도(Product Measure)** $\pi=\mu\times\nu$가 유일하게 존재한다.
- **Tonelli 정리 ($f\ge 0$):** $f:X\times Y\to[0,\infty]$가 $\mathcal M\otimes\mathcal N$-가측이면, $x\mapsto\int_Y f(x,y)\,d\nu(y)$는 $\mathcal M$-가측, $y\mapsto\int_X f(x,y)\,d\mu(x)$는 $\mathcal N$-가측이며
  $$\int_{X\times Y} f\,d(\mu\times\nu) = \int_X\left(\int_Y f(x,y)\,d\nu(y)\right)d\mu(x) = \int_Y\left(\int_X f(x,y)\,d\mu(x)\right)d\nu(y).$$
- **Fubini 정리 ($f\in L^1(\mu\times\nu)$):** $f\in L^1(\mu\times\nu)$이면 a.e. $x$에 대해 $f(x,\cdot)\in L^1(\nu)$, a.e. $y$에 대해 $f(\cdot,y)\in L^1(\mu)$이고 위 세 적분이 모두 유한하게 일치한다.

> 실전 워크플로우: 먼저 $|f|\ge 0$에 **Tonelli**를 적용해 한쪽 반복적분 $\int_X\int_Y |f|\,d\nu\,d\mu<\infty$를 확인한 뒤, 그로부터 $f\in L^1(\mu\times\nu)$를 결론내고 **Fubini**로 적분 순서를 교환한다!
`,
    proofs: [
      {
        title: 'Hahn 분해정리',
        statement: M`$(X,\mathcal M)$ 위의 부호측도 $\nu$에 대해 $X=P\sqcup N$이 되는 양집합 $P$와 음집합 $N$이 존재한다.`,
        proof: M`
일반성을 잃지 않고 $\nu$가 $+\infty$를 취하지 않는다고 가정하자($-\infty$를 취하지 않으면 $-\nu$에 적용).
$X$의 모든 양집합들의 모임 $\mathcal P$에 대해($\varnothing\in\mathcal P$이므로 비어 있지 않음)
$$s := \sup\{\nu(A) : A\in\mathcal P\} \in [0,\infty].$$
먼저 양집합의 가산합집합도 양집합임을 확인하자: $A_1,A_2,\dots\in\mathcal P$이면 $B_1=A_1$, $B_k=A_k\setminus\bigcup_{j<k}A_j\subset A_k$는 서로소 양집합이므로 임의의 $E\subset\bigcup A_k$에 대해 $\nu(E)=\sum_{k=1}^\infty \nu(E\cap B_k)\ge 0$이다.

각 $k\ge 1$에 대해 $\nu(A_k)\to s$가 되는 $A_k\in\mathcal P$를 택하고 $P:=\bigcup_{k=1}^\infty A_k$라 두면 $P\in\mathcal P$이다.
$P\setminus A_k\subset P$이므로 $\nu(P\setminus A_k)\ge 0$이고 따라서 $\nu(P)=\nu(A_k)+\nu(P\setminus A_k)\ge\nu(A_k)$. 극한을 취하면 $\nu(P)\ge s$, 즉 $\nu(P)=s<\infty$이다($\nu$가 $+\infty$를 취하지 않으므로).

이제 $N:=X\setminus P$가 음집합임을 귀류법으로 보인다. 만약 $N$이 음집합이 아니라면 $\nu(E_0)>0$인 $E_0\subset N$이 존재한다.
$E_0$가 양집합일 수는 없다(그러면 $P\sqcup E_0\in\mathcal P$이고 $\nu(P\sqcup E_0)=s+\nu(E_0)>s$로 모순).
따라서 $E_0$는 음의 측도를 갖는 부분집합을 포함한다. 귀납적으로 $n_k\in\mathbb N$을 다음과 같이 고른다: $E_{k-1}$의 부분집합 중 $\nu(F)\le -1/n$이 되는 최소의 자연수 $n_k$를 택하고, 그러한 $F_k\subset E_{k-1}$ ($\nu(F_k)\le -1/n_k$)을 골라 $E_k=E_{k-1}\setminus F_k$라 둔다.
그러면 $\nu(E_k)=\nu(E_{k-1})-\nu(F_k)\ge \nu(E_{k-1})+1/n_k > 0$이므로 과정이 중단되지 않고 계속된다.

$A:=E_0\setminus\bigsqcup_{k=1}^\infty F_k = \bigcap_{k=0}^\infty E_k \subset N$이라 하자. $\nu(E_0)=\nu(A)+\sum_{k=1}^\infty \nu(F_k)$이고 $\nu(A)<\infty$, $\nu(E_0)>0$이므로 $\sum_{k=1}^\infty \nu(F_k)>-\infty$, 즉 $\sum_{k=1}^\infty \frac{1}{n_k}<\infty$이고 $n_k\to\infty$이다.
그러면 $\nu(A)=\nu(E_0)-\sum_{k=1}^\infty\nu(F_k)\ge \nu(E_0)>0$이다. 한편 임의의 $G\subset A$에 대해 모든 $k$에서 $G\subset E_{k-1}$이므로 $n_k$의 최소성에 의해 $\nu(G)>-\frac{1}{n_k-1}\to 0$, 즉 $\nu(G)\ge 0$이다!
이는 $A\subset N$이 $\nu(A)>0$인 양집합임을 뜻하므로 $P\sqcup A\in\mathcal P$가 $\nu(P\sqcup A)=s+\nu(A)>s$가 되어 모순이다. 따라서 $N$은 음집합이다.`,
      },
      {
        title: 'Jordan 분해정리와 전변동측도의 최소성',
        statement: M`부호측도 $\nu$에 대해 $\nu=\nu^+-\nu^-$, $\nu^+\perp\nu^-$를 만족하는 양측도 $\nu^+,\nu^-$가 유일하게 존재하며, $\nu=\mu_1-\mu_2$인 임의의 양측도 $\mu_1,\mu_2$에 대해 $\nu^+\le\mu_1$, $\nu^-\le\mu_2$이다.`,
        proof: M`
**1단계 (존재성).** Hahn 분해 $X=P\sqcup N$을 택하고 $\nu^+(E)=\nu(E\cap P)$, $\nu^-(E)=-\nu(E\cap N)$으로 정의한다. $P$는 양집합, $N$은 음집합이므로 $\nu^+,\nu^-\ge 0$이고 가산가법적이다. 또한 $\nu^+(N)=0$, $\nu^-(P)=0$이므로 $\nu^+\perp\nu^-$이며 $\nu(E)=\nu(E\cap P)+\nu(E\cap N)=\nu^+(E)-\nu^-(E)$이다.

**2단계 (최소성).** $\nu=\mu_1-\mu_2$ ($\mu_1,\mu_2$ 양측도)라 하자. 임의의 $E\in\mathcal M$에 대해
$$\nu^+(E)=\nu(E\cap P)=\mu_1(E\cap P)-\mu_2(E\cap P)\le \mu_1(E\cap P)\le \mu_1(E).$$
마찬가지로 $\nu^-(E)=-\nu(E\cap N)=\mu_2(E\cap N)-\mu_1(E\cap N)\le \mu_2(E)$.

**3단계 (유일성).** $\nu=\mu_1-\mu_2$이고 $\mu_1\perp\mu_2$라 하자. 그러면 $X=A\sqcup B$가 존재하여 $\mu_1(B)=0$, $\mu_2(A)=0$이다.
그러면 $A$는 $\nu$의 양집합($E\subset A\implies \nu(E)=\mu_1(E)\ge 0$)이고 $B$는 $\nu$의 음집합($E\subset B\implies \nu(E)=-\mu_2(E)\le 0$)이다.
이제 $P\setminus A\subset P\cap B$는 양집합이면서 음집합이므로 임의의 $E\subset P\setminus A$에서 $\nu(E)=0$이고, 마찬가지로 $A\setminus P\subset A\cap N$에서도 $\nu=0$이다. 따라서 모든 $E\in\mathcal M$에 대해
$$\mu_1(E)=\mu_1(E\cap A)=\nu(E\cap A)=\nu(E\cap P)=\nu^+(E),$$
동일하게 $\mu_2(E)=\nu^-(E)$이다.`,
      },
      {
        title: M`Radon-Nikodym 정리와 Lebesgue 분해 (von Neumann의 $L^2$ 증명)`,
        statement: M`유한 양측도 $\mu,\nu$에 대해 $\nu=\nu_a+\nu_s$ ($\nu_a\ll\mu$, $\nu_s\perp\mu$)이고 $\nu_a(E)=\int_E f\,d\mu$인 비음 가측함수 $f\in L^1(\mu)$가 존재한다. ($\sigma$-유한 및 부호측도 경우는 분해와 합으로 즉시 확장된다.)`,
        proof: M`
유한 양측도 $\lambda:=\mu+\nu$를 정의하자. 힐베르트 공간 $L^2(\lambda)$ 위에서 선형범함수
$$\Lambda(g) = \int_X g\,d\nu\qquad (g\in L^2(\lambda))$$
를 생각한다. $\nu\le\lambda$이고 Cauchy-Schwarz 부등식에 의해
$$|\Lambda(g)| \le \int_X |g|\,d\nu \le \int_X |g|\,d\lambda \le \sqrt{\lambda(X)}\,\|g\|_{L^2(\lambda)}$$
이므로 $\Lambda$는 $L^2(\lambda)$ 위의 유계선형범함수다.

힐베르트 공간의 Riesz 표현정리에 의해 유일한 $h\in L^2(\lambda)$가 존재하여 모든 $g\in L^2(\lambda)$에 대해
$$\int_X g\,d\nu = \int_X g h\,d\lambda.$$
임의의 $E\in\mathcal M$에 대해 $g=\chi_E$를 대입하면 $0\le \nu(E)=\int_E h\,d\lambda \le \lambda(E)=\int_E 1\,d\lambda$이므로 $0\le h\le 1$ $\lambda$-a.e.이다(영집합 수정으로 모든 점에서 $0\le h(x)\le 1$로 둘 수 있다).

이제 위 등식을 $\lambda=\mu+\nu$로 전개하면 모든 $g\in L^2(\lambda)$ (및 MCT로 모든 비음 가측함수 $g$)에 대해
$$\int_X g(1-h)\,d\nu = \int_X gh\,d\mu.$$
가측집합 $A=\{x: 0\le h(x)<1\}$과 $B=\{x: h(x)=1\}$으로 공간을 분할한다($X=A\sqcup B$).
- $g=\chi_B$를 대입하면 $0 = \int_B (1-h)\,d\nu = \int_B 1\,d\mu = \mu(B)$, 즉 $\mu(B)=0$이다.
- 이제 $\nu_a(E):=\nu(E\cap A)$, $\nu_s(E):=\nu(E\cap B)$라 두면 $\nu=\nu_a+\nu_s$이고 $\nu_s(A)=0,\ \mu(B)=0$이므로 $\nu_s\perp\mu$이다.
- 임의의 $E\in\mathcal M$에 대해 $g_n = \chi_{E\cap A}(1+h+h^2+\cdots+h^{n-1})$을 대입하면 $(1-h)g_n=\chi_{E\cap A}(1-h^n)$이므로
  $$\int_{E\cap A}(1-h^n)\,d\nu = \int_{E\cap A} h(1+h+\cdots+h^{n-1})\,d\mu.$$
$x\in A$에서 $0\le h(x)<1$이므로 $n\to\infty$일 때 좌변 피적분함수는 $1$로, 우변 피적분함수는 $f(x):=\dfrac{h(x)}{1-h(x)}\chi_A(x)\ge 0$로 단조증가 수렴한다.
MCT에 의해 $\nu_a(E)=\nu(E\cap A)=\int_E f\,d\mu$이며, $E=X$를 대입하면 $\int_X f\,d\mu=\nu_a(X)\le\nu(X)<\infty$이므로 $f\in L^1(\mu)$이고 $\nu_a\ll\mu$이다.

유일성: $\nu=\nu_a+\nu_s=\tilde\nu_a+\tilde\nu_s$이면 $\nu_a-\tilde\nu_a=\tilde\nu_s-\nu_s$는 $\mu$에 대해 절대연속이면서 동시에 상호특이이므로 $0$이다.`,
      },
      {
        title: 'Tonelli 정리와 Fubini 정리의 증명 개요 (단조류 논증)',
        statement: M`$\sigma$-유한 측도공간 $(X,\mathcal M,\mu)$, $(Y,\mathcal N,\nu)$에서 비음 가측함수 $f\ge 0$ (Tonelli) 및 $f\in L^1(\mu\times\nu)$ (Fubini)에 대해 곱적분과 두 반복적분이 모두 일치한다.`,
        proof: M`
**1단계 (단면 가측성과 지시함수 $\chi_E$ — 유한측도 경우).** 먼저 $\mu(X)<\infty,\ \nu(Y)<\infty$라 가정하자. 다음 조건을 만족하는 $E\in\mathcal M\otimes\mathcal N$들의 모임 $\mathcal C$를 생각한다:
(i) 모든 $x\in X$에 대해 단면 $E_x=\{y:(x,y)\in E\}\in\mathcal N$이고 $x\mapsto\nu(E_x)$는 $\mathcal M$-가측,
(ii) 모든 $y\in Y$에 대해 단면 $E^y=\{x:(x,y)\in E\}\in\mathcal M$이고 $y\mapsto\mu(E^y)$는 $\mathcal N$-가측,
(iii) $(\mu\times\nu)(E)=\int_X \nu(E_x)\,d\mu(x) = \int_Y \mu(E^y)\,d\nu(y)$.

가측 직사각형 $A\times B$에 대해서는 $(A\times B)_x=B$ ($x\in A$) 또는 $\varnothing$ ($x\notin A$)이므로 $\nu((A\times B)_x)=\nu(B)\chi_A(x)$가 되어 (i)–(iii)가 자명히 성립한다. 또한 유한 개의 서로소 직사각형 합집합(대수 $\mathcal A$)에도 선형성으로 성립한다.
유한측도 가정하에 $\mathcal C$는 증가열 합집합(MCT)과 감소열 교집합(DCT, 상수 $\nu(Y)<\infty$ 지배)에 닫힌 **단조류(monotone class)**이다.
단조류 정리(Monotone Class Lemma)에 의해 $\mathcal M\otimes\mathcal N=\sigma(\mathcal A)\subset\mathcal C$, 즉 모든 $E\in\mathcal M\otimes\mathcal N$에 대해 지시함수 $\chi_E$의 Tonelli 등식이 성립한다.

**2단계 ($\sigma$-유한 확장과 비음 가측함수 — Tonelli).** $X=\bigcup X_m,\ Y=\bigcup Y_n$ ($\mu(X_m),\nu(Y_n)<\infty$, 증가열)이라 두면 $E\cap(X_m\times Y_n)$에 1단계를 적용하고 MCT를 취해 일반 $\sigma$-유한 공간의 모든 $\chi_E$로 확장된다.
선형성에 의해 비음 단순함수 $\varphi=\sum c_i\chi_{E_i}$에 성립한다.
임의의 비음 가측함수 $f\ge 0$에 대해 $0\le\varphi_n\uparrow f$인 단순함수열을 잡으면 각 $x$에서 $\int_Y \varphi_n(x,y)\,d\nu(y)\uparrow \int_Y f(x,y)\,d\nu(y)$ (MCT)이므로 극한함수도 $\mathcal M$-가측이고, 다시 외측 적분에 MCT를 적용하면 Tonelli 등식을 얻는다.

**3단계 (일반 $f\in L^1(\mu\times\nu)$ — Fubini).** $f=f^+-f^-$로 분해하면 $f^+,f^-\ge 0$이고 $\int f^\pm\,d(\mu\times\nu)\le\int|f|\,d(\mu\times\nu)<\infty$이다.
Tonelli 정리에 의해 $\int_X \left(\int_Y |f(x,y)|\,d\nu(y)\right)d\mu(x)=\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$이므로, $\mu$-a.e. $x\in X$에 대해 $\int_Y |f(x,y)|\,d\nu(y)<\infty$, 즉 $f(x,\cdot)\in L^1(\nu)$이다.
이제 $f^+$와 $f^-$에 각각 Tonelli 정리를 적용한 유한 값들을 빼면 Fubini 등식이 완성된다.`,
      },
    ],
    examples: [
      {
        title: 'Fubini 정리의 반례: 적분 순서에 따라 부호가 뒤집히는 함수',
        problem: M`정사각형 $[0,1]^2$ 위에서 $f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$ ($(x,y)\ne(0,0)$)에 대해 두 반복적분 $\int_0^1\!\int_0^1 f(x,y)\,dy\,dx$와 $\int_0^1\!\int_0^1 f(x,y)\,dx\,dy$를 계산하고, 왜 Fubini 정리가 위배되지 않는지 설명하여라.`,
        solution: M`
편미분을 확인하면 $\dfrac{\partial}{\partial y}\!\left(\dfrac{y}{x^2+y^2}\right)=\dfrac{(x^2+y^2)-2y^2}{(x^2+y^2)^2}=\dfrac{x^2-y^2}{(x^2+y^2)^2}=f(x,y)$이다.
따라서 고정된 $x\in(0,1]$에 대해
$$\int_0^1 f(x,y)\,dy = \left[\frac{y}{x^2+y^2}\right]_{y=0}^{y=1} = \frac{1}{x^2+1}.$$
이제 $x$로 적분하면
$$\int_0^1\left(\int_0^1 f(x,y)\,dy\right)dx = \int_0^1 \frac{1}{1+x^2}\,dx = \frac{\pi}{4}.$$
반면 $f(y,x)=-f(x,y)$인 반대칭성이 있으므로 $x$를 먼저 적분하면
$$\int_0^1\left(\int_0^1 f(x,y)\,dx\right)dy = -\frac{\pi}{4}.$$
두 값이 다른 이유는 $f\notin L^1([0,1]^2)$이기 때문이다. 실제로 $0<y<x<1$ 영역에서만 적분해도
$$\int_0^1\int_0^x \frac{x^2-y^2}{(x^2+y^2)^2}\,dy\,dx = \int_0^1 \left[\frac{y}{x^2+y^2}\right]_0^x dx = \int_0^1 \frac{1}{2x}\,dx = \infty.$$
따라서 $\iint_{[0,1]^2}|f|=\infty$이므로 Fubini 정리의 가정이 성립하지 않는다.`,
      },
      {
        title: 'Tonelli 정리의 응용: 가우스 적분과 층별 적분 공식',
        problem: M`Tonelli 정리를 이용해 다음 두 공식을 유도하여라. (1) $f:X\to[0,\infty]$ 가측, $p>0$일 때 $\displaystyle\int_X f^p\,d\mu = \int_0^\infty p\lambda^{p-1}\mu(\{f>\lambda\})\,d\lambda$. (2) $\displaystyle\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$.`,
        solution: M`
(1) **층별 적분 공식(Layer Cake Representation):** 각 $x\in X$에 대해 $f(x)^p = \int_0^{f(x)} p\lambda^{p-1}\,d\lambda = \int_0^\infty p\lambda^{p-1}\chi_{\{f(x)>\lambda\}}\,d\lambda$이다.
피적분함수 $p\lambda^{p-1}\chi_{\{(x,\lambda): f(x)>\lambda\}}\ge 0$는 곱가측이고 비음이므로 Tonelli 정리를 적용하면
$$\int_X f(x)^p\,d\mu(x) = \int_0^\infty p\lambda^{p-1}\left(\int_X \chi_{\{f(x)>\lambda\}}\,d\mu(x)\right)d\lambda = \int_0^\infty p\lambda^{p-1}\mu(\{f>\lambda\})\,d\lambda.$$

(2) **가우스 적분:** $I=\int_{\mathbb R} e^{-x^2}\,dx > 0$이라 하자. $e^{-(x^2+y^2)}\ge 0$에 Tonelli 정리와 극좌표 변환을 적용하면
$$I^2 = \left(\int_{\mathbb R} e^{-x^2}\,dx\right)\left(\int_{\mathbb R} e^{-y^2}\,dy\right) = \iint_{\mathbb R^2} e^{-(x^2+y^2)}\,dx\,dy = \int_0^{2\pi}\int_0^\infty e^{-r^2} r\,dr\,d\theta = 2\pi\cdot\frac12 = \pi.$$
따라서 $I=\sqrt\pi$이다.`,
      },
      {
        title: 'Lebesgue 분해와 Radon-Nikodym 도함수 계산',
        problem: M`$[0,1]$의 Borel $\sigma$-대수 위에서 $\mu=m$ (르베그 측도)이고, $\nu(E)=\int_E (2x+1)\,dm(x) + 3\delta_{1/2}(E) + \mu_C(E)$라 하자(여기서 $\delta_{1/2}$는 $1/2$에서의 Dirac 측도, $\mu_C$는 Cantor-Lebesgue 함수에 대응하는 Cantor 측도). $\nu$의 $\mu$에 대한 Lebesgue 분해와 Radon-Nikodym 도함수를 구하여라.`,
        solution: M`
- $\nu_1(E)=\int_E (2x+1)\,dm(x)$는 $2x+1\in L^1([0,1])$이므로 분명히 $\nu_1\ll m$이다.
- $\delta_{1/2}$는 한점집합 $\{1/2\}$에 집중되어 있고 $m(\{1/2\})=0$이므로 $\delta_{1/2}\perp m$이다.
- Cantor 측도 $\mu_C$는 Cantor 집합 $C$에 집중되어 있고($\mu_C([0,1]\setminus C)=0$) $m(C)=0$이므로 $\mu_C\perp m$이다.
따라서 $\nu_s:=\delta_{1/2}+\mu_C$는 집합 $B=\{1/2\}\cup C$ ($m(B)=0$)에 집중되어 $\nu_s\perp m$이다.

Lebesgue 분해의 유일성에 의해
$$\nu_a = \nu_1,\qquad \nu_s = 3\delta_{1/2}+\mu_C,\qquad \frac{d\nu_a}{dm}(x)=2x+1\quad (m\text{-a.e.}).$$
(참고: $\delta_{1/2}$는 이산적 특이측도, $\mu_C$는 점질량이 없는 연속 특이측도(singular continuous)이다.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '밀도로 정의된 부호측도의 Hahn·Jordan 분해와 전변동',
        problem: M`$[-1,2]$ 위에서 $\nu(E)=\displaystyle\int_E (x^2-x)\,dm(x)$로 정의된 부호측도 $\nu$의 Hahn 분해 $(P,N)$, Jordan 분해 $(\nu^+,\nu^-)$, 그리고 전변동 $|\nu|([-1,2])$를 구하여라.`,
        answer: M`$P=[-1,0]\cup[1,2]$, $N=(0,1)$, $|\nu|([-1,2])=\dfrac{11}{6}$`,
        solution: M`
$f(x)=x^2-x=x(x-1)$은 $[-1,0]\cup[1,2]$에서 $\ge 0$, $(0,1)$에서 $<0$이다.
따라서 Hahn 분해는 $P=[-1,0]\cup[1,2]$, $N=(0,1)$이다(끝점 $0,1$은 영집합이므로 어느 쪽에 넣어도 무방).
Jordan 분해는 $\nu^+(E)=\int_E (x^2-x)^+\,dx$, $\nu^-(E)=\int_E (x^2-x)^-\,dx$이고 전변동측도는 $|\nu|(E)=\int_E |x^2-x|\,dx$이다.
직접 적분하면:
- $\int_{-1}^0 (x^2-x)\,dx = \left[\frac{x^3}{3}-\frac{x^2}{2}\right]_{-1}^0 = \frac13+\frac12=\frac56$,
- $\int_0^1 (x-x^2)\,dx = \frac12-\frac13=\frac16$,
- $\int_1^2 (x^2-x)\,dx = \left(\frac83-2\right)-\left(\frac13-\frac12\right)=\frac23+\frac16=\frac56$.
따라서 $|\nu|([-1,2])=\frac56+\frac16+\frac56=\dfrac{11}{6}$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`$\nu\ll\mu$와 $\nu\perp\mu$가 동시에 성립하면 $\nu=0$`,
        problem: M`부호측도 $\nu$와 양측도 $\mu$가 동시에 $\nu\ll\mu$이고 $\nu\perp\mu$를 만족하면 $\nu\equiv 0$임을 증명하여라.`,
        solution: M`
$\nu\perp\mu$이므로 $X=A\sqcup B$인 가측집합 $A,B\in\mathcal M$가 존재하여 $|\nu|(A)=0$이고 $\mu(B)=0$이다.
임의의 가측집합 $E\in\mathcal M$에 대해 $E=(E\cap A)\sqcup(E\cap B)$이다.
- $E\cap A\subset A$이므로 $|\nu(E\cap A)|\le |\nu|(E\cap A)\le |\nu|(A)=0$, 즉 $\nu(E\cap A)=0$.
- $E\cap B\subset B$이므로 $\mu(E\cap B)\le\mu(B)=0$이고, $\nu\ll\mu$이므로 $\nu(E\cap B)=0$.
따라서 $\nu(E)=\nu(E\cap A)+\nu(E\cap B)=0$이다.`,
      },
      {
        difficulty: 1,
        title: '곱측도에서 함수 그래프의 2차원 르베그 측도는 0이다',
        problem: M`가측함수 $f:\mathbb R\to\mathbb R$의 그래프 $\Gamma_f=\{(x,f(x)) : x\in\mathbb R\}\subset\mathbb R^2$가 가측임을 보이고 Tonelli 정리를 써서 $m_2(\Gamma_f)=0$임을 보여라.`,
        answer: M`$m_2(\Gamma_f)=0$`,
        solution: M`
사상 $\Phi(x,y)=f(x)-y$는 가측함수 $f(x)$와 연속함수 $y$의 차이므로 $\mathbb R^2$ 위에서 가측이고, $\Gamma_f=\Phi^{-1}(\{0\})$이므로 가측집합이다.
임의의 고정된 $x\in\mathbb R$에 대해 단면 $(\Gamma_f)_x=\{y\in\mathbb R: y=f(x)\}=\{f(x)\}$는 한점집합이므로 $m_1((\Gamma_f)_x)=0$이다.
Tonelli 정리에 의해
$$m_2(\Gamma_f)=\int_{\mathbb R} m_1((\Gamma_f)_x)\,dm_1(x)=\int_{\mathbb R} 0\,dm_1(x)=0.$$`,
      },
      {
        difficulty: 1,
        title: M`이산공간($\mathbb N\times\mathbb N$)에서의 Fubini 반례`,
        problem: M`셈측도가 주어진 $\mathbb N\times\mathbb N$ 위에서 $a_{m,n}=\begin{cases}1 & (m=n)\\ -1 & (m=n+1)\\ 0 & (\text{그 외})\end{cases}$일 때, $\sum_{m=1}^\infty\sum_{n=1}^\infty a_{m,n}$과 $\sum_{n=1}^\infty\sum_{m=1}^\infty a_{m,n}$을 각각 계산하고 비교하여라.`,
        answer: M`$\sum_m\sum_n a_{m,n}=1$, $\sum_n\sum_m a_{m,n}=0$`,
        solution: M`
- $m$을 고정하고 $n$에 대해 합하면: $m=1$일 때 $a_{1,1}=1$만 남고 합은 $1$; $m\ge 2$일 때 $a_{m,m}+a_{m,m-1}=1+(-1)=0$이다. 따라서 $\sum_{m=1}^\infty\left(\sum_{n=1}^\infty a_{m,n}\right)=1+0+0+\cdots=1$.
- $n$을 고정하고 $m$에 대해 합하면: 모든 $n\ge 1$에 대해 $a_{n,n}+a_{n+1,n}=1+(-1)=0$이다. 따라서 $\sum_{n=1}^\infty\left(\sum_{m=1}^\infty a_{m,n}\right)=0+0+\cdots=0$.
한편 $\sum_{m,n}|a_{m,n}|=\infty$이므로 $a\notin\ell^1(\mathbb N\times\mathbb N)$이어서 Fubini 정리가 적용되지 않는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유한 부호측도의 절대연속성 $\varepsilon$-$\delta$ 특성화`,
        problem: M`유한 부호측도 $\nu$와 양측도 $\mu$에 대해 $\nu\ll\mu$일 필요충분조건은, 임의의 $\varepsilon>0$마다 $\delta>0$이 존재하여 $\mu(E)<\delta \implies |\nu|(E)<\varepsilon$인 것임을 증명하여라.`,
        hint: M`$(\implies)$ 방향은 귀류법으로 $\mu(E_n)<2^{-n}$이면서 $|\nu|(E_n)\ge\varepsilon_0$인 수열을 잡고 $\limsup E_n$에 Borel-Cantelli와 측도 연속성을 적용하자.`,
        solution: M`
$(\Longleftarrow)$ $\mu(E)=0$이면 모든 $\delta>0$에 대해 $\mu(E)<\delta$이므로 모든 $\varepsilon>0$에 대해 $|\nu(E)|\le|\nu|(E)<\varepsilon$, 즉 $\nu(E)=0$이다.

$(\implies)$ 먼저 $\nu\ll\mu \implies |\nu|\ll\mu$임을 확인한다: Hahn 분해 $X=P\sqcup N$에서 $\mu(E)=0$이면 $\mu(E\cap P)=\mu(E\cap N)=0$이므로 $|\nu|(E)=\nu(E\cap P)-\nu(E\cap N)=0$.
이제 결론이 거짓이라 가정하자. 그러면 어떤 $\varepsilon_0>0$과 집합열 $\{E_n\}\subset\mathcal M$이 존재하여 $\mu(E_n)<2^{-n}$이면서 $|\nu|(E_n)\ge\varepsilon_0$이다.
$A=\limsup_{n\to\infty} E_n = \bigcap_{N=1}^\infty \bigcup_{n=N}^\infty E_n$이라 두자.
$\sum_{n=1}^\infty \mu(E_n)<\sum_{n=1}^\infty 2^{-n}=1<\infty$이므로 Borel-Cantelli 보조정리에 의해 $\mu(A)=0$이다.
반면 $|\nu|$는 유한 양측도($|\nu|(X)<\infty$)이므로 위에서의 연속성에 의해
$$|\nu|(A)=\lim_{N\to\infty}|\nu|\!\left(\bigcup_{n=N}^\infty E_n\right)\ge \limsup_{n\to\infty}|\nu|(E_n)\ge \varepsilon_0 > 0.$$
이는 $\mu(A)=0$이면서 $|\nu|(A)>0$이므로 $|\nu|\ll\mu$에 모순이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: 'Radon-Nikodym 도함수의 연쇄법칙과 역수 공식',
        problem: M`$\sigma$-유한 양측도 $\mu,\nu,\lambda$가 $\lambda\ll\nu\ll\mu$를 만족할 때, (1) 모든 비음 가측함수 $g$에 대해 $\int_X g\,d\nu = \int_X g\frac{d\nu}{d\mu}\,d\mu$임을 보이고, (2) 연쇄법칙 $\dfrac{d\lambda}{d\mu}=\dfrac{d\lambda}{d\nu}\cdot\dfrac{d\nu}{d\mu}$ ($\mu$-a.e.)를 증명하여라.`,
        solution: M`
(1) $f=\frac{d\nu}{d\mu}\ge 0$라 하자. $g=\chi_E$에 대해 $\int_X \chi_E\,d\nu=\nu(E)=\int_E f\,d\mu=\int_X \chi_E f\,d\mu$가 성립한다. 선형성으로 비음 단순함수 $\varphi$에 성립하고, 일반 비음 가측함수 $g\ge 0$에 대해서는 $0\le\varphi_n\uparrow g$인 단순함수열을 잡아 양변에 MCT를 적용하면 $\int_X g\,d\nu = \int_X gf\,d\mu$를 얻는다.

(2) $\lambda\ll\nu$이므로 $h=\frac{d\lambda}{d\nu}\ge 0$가 존재하여 모든 $E\in\mathcal M$에 대해 $\lambda(E)=\int_E h\,d\nu=\int_X (\chi_E h)\,d\nu$이다.
(1)을 비음 가측함수 $g=\chi_E h$에 적용하면
$$\lambda(E)=\int_X (\chi_E h)\,d\nu = \int_X \chi_E\, h\frac{d\nu}{d\mu}\,d\mu = \int_E \left(\frac{d\lambda}{d\nu}\frac{d\nu}{d\mu}\right)d\mu.$$
$\lambda\ll\mu$는 추이적으로 자명하고 Radon-Nikodym 도함수는 $\mu$-a.e. 유일하므로 $\dfrac{d\lambda}{d\mu}=\dfrac{d\lambda}{d\nu}\cdot\dfrac{d\nu}{d\mu}$ ($\mu$-a.e.)이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Fubini 정리로 Dirichlet 적분 $\int_0^\infty \frac{\sin x}{x}\,dx=\frac\pi 2$ 계산`,
        problem: M`임의의 $R>0$에 대해 영역 $[0,R]\times[0,\infty)$ 위에서 $f(x,y)=e^{-xy}\sin x$에 Fubini 정리를 적용하여 $\displaystyle\lim_{R\to\infty}\int_0^R \frac{\sin x}{x}\,dx = \frac{\pi}{2}$임을 보여라.`,
        hint: M`먼저 Tonelli로 $\int_0^R\!\int_0^\infty |e^{-xy}\sin x|\,dy\,dx<\infty$를 보인 뒤, $x$적분을 먼저 수행하자.`,
        solution: M`
고정된 $R>0$에 대해 $[0,R]\times[0,\infty)$ 위에서 $|e^{-xy}\sin x|\le e^{-xy}x$ ($|\sin x|\le x$)이므로 Tonelli 정리로
$$\int_0^R\int_0^\infty |e^{-xy}\sin x|\,dy\,dx \le \int_0^R x\left(\int_0^\infty e^{-xy}\,dy\right)dx = \int_0^R 1\,dx = R < \infty.$$
따라서 $f\in L^1([0,R]\times[0,\infty))$이며 Fubini 정리를 적용할 수 있다.
- $y$로 먼저 적분하면 $\int_0^\infty e^{-xy}\sin x\,dy = \frac{\sin x}{x}$이므로 좌변은 $\int_0^R \frac{\sin x}{x}\,dx$.
- $x$로 먼저 적분하면(부분적분 두 번):
  $$\int_0^R e^{-xy}\sin x\,dx = \frac{1}{1+y^2} - \frac{e^{-Ry}(y\sin R+\cos R)}{1+y^2}.$$
따라서
$$\int_0^R \frac{\sin x}{x}\,dx = \int_0^\infty \frac{dy}{1+y^2} - \int_0^\infty \frac{e^{-Ry}(y\sin R+\cos R)}{1+y^2}\,dy = \frac{\pi}{2} - I(R).$$
여기서 $|I(R)|\le \int_0^\infty e^{-Ry}\frac{y+1}{1+y^2}\,dy \le 2\int_0^\infty e^{-Ry}\,dy = \frac{2}{R}\to 0$ ($R\to\infty$)이다(또는 DCT로 $I(R)\to 0$). 그러므로 $\lim_{R\to\infty}\int_0^R \frac{\sin x}{x}\,dx = \frac{\pi}{2}$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$\sigma$-유한성이 깨질 때 Tonelli 정리와 Radon-Nikodym 정리의 실패 반례`,
        problem: M`$X=[0,1]$ 위에 $\mu=m$ (르베그 측도)와 $\nu=\#$ (셈측도)를 둘 때, 다음 두 반례를 확인하여라. (1) $X\times X$ 위 대각선 $\Delta=\{(x,x):x\in[0,1]\}$에서 Tonelli 등식이 깨짐. (2) $\mu\ll\nu$이지만 $\mu(E)=\int_E f\,d\nu$인 가측함수 $f$가 존재하지 않음.`,
        solution: M`
(1) **Tonelli 반례:** $\Delta$는 닫힌집합이므로 $\mathcal B([0,1])\otimes\mathcal B([0,1])$-가측이고 $\chi_\Delta\ge 0$이다.
- 각 $x\in[0,1]$에 대해 $\Delta_x=\{x\}$이므로 셈측도로 $\nu(\Delta_x)=1$, 따라서 $\int_0^1\left(\int_0^1 \chi_\Delta\,d\nu(y)\right)dm(x)=\int_0^1 1\,dm(x)=1$.
- 각 $y\in[0,1]$에 대해 $\Delta^y=\{y\}$이므로 르베그 측도로 $m(\Delta^y)=0$, 따라서 $\int_0^1\left(\int_0^1 \chi_\Delta\,dm(x)\right)d\nu(y)=\int_0^1 0\,d\nu(y)=0$.
$1\ne 0$으로 반복적분이 다르다. 원인은 $[0,1]$ 위 셈측도 $\nu$가 $\sigma$-유한이 아니기 때문이다.

(2) **Radon-Nikodym 반례:** $\nu(E)=0\iff E=\varnothing \implies m(E)=0$이므로 $m\ll\nu$이다. 만약 모든 Borel 집합 $E$에 대해 $m(E)=\int_E f\,d\nu = \sum_{x\in E} f(x)$인 함수 $f\ge 0$가 존재한다면, 한점집합 $E=\{x\}$를 대입해 $f(x)=m(\{x\})=0$이 모든 $x\in[0,1]$에서 성립해야 한다. 그러면 $1=m([0,1])=\int_{[0,1]} 0\,d\nu=0$이 되어 모순이다. 역시 $\nu$가 $\sigma$-유한이 아니기 때문이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '복소측도의 전변동과 극분해 (Polar Decomposition)',
        problem: M`복소측도 $\nu:\mathcal M\to\mathbb C$ (가산가법적 집합함수)의 전변동측도 $|\nu|$가 유한 양측도이고 $\nu\ll|\nu|$임을 바탕으로, Radon-Nikodym 도함수 $h=\dfrac{d\nu}{d|\nu|}$가 $|\nu|$-a.e.에서 $|h(x)|=1$을 만족함을 증명하여라.`,
        hint: M`임의의 $r>0$에 대해 $A_r=\{|h|<r\}$에서 $|\nu|(A_r)\le r|\nu|(A_r)$을 유도하고, $B_R=\{|h|>R\}$에서는 분할을 잡거나 평균을 보자.`,
        solution: M`
$\nu=\nu_1+i\nu_2$ ($\nu_1,\nu_2$는 유한 실부호측도)이고 $\nu\ll|\nu|$이므로 Radon-Nikodym 정리에 의해 $h\in L^1(|\nu|)$가 존재하여 모든 $E\in\mathcal M$에 대해 $\nu(E)=\int_E h\,d|\nu|$이다.

**1단계 ($|h|\le 1$ $|\nu|$-a.e.).** 임의의 $E\in\mathcal M$에 대해 $|\nu(E)|\le|\nu|(E)$이므로
$$\left|\frac{1}{|\nu|(E)}\int_E h\,d|\nu|\right|\le 1\quad (|\nu|(E)>0).$$
만약 $|\nu|(\{|h|>1\})>0$이면 어떤 열린원판 $D(z_0,r)\subset\{z\in\mathbb C:|z|>1\}$ (즉 $|z_0|-r>1$)에 대해 $E=h^{-1}(D(z_0,r))$가 $|\nu|(E)>0$을 만족한다($\{|z|>1\}$은 가산 개의 그런 원판으로 덮이므로). 그러면
$$\left|\frac{1}{|\nu|(E)}\int_E h\,d|\nu| - z_0\right| = \left|\frac{1}{|\nu|(E)}\int_E (h-z_0)\,d|\nu|\right| \le r \implies \left|\frac{1}{|\nu|(E)}\int_E h\,d|\nu|\right|\ge |z_0|-r > 1,$$
모순이다! 따라서 $|h|\le 1$ $|\nu|$-a.e.이다.

**2단계 ($|h|\ge 1$ $|\nu|$-a.e.).** 임의의 $r\in(0,1)$에 대해 $A_r=\{x : |h(x)|\le r\}$라 하자. $A_r$의 임의의 가측 분할 $A_r=\bigsqcup_k E_k$에 대해
$$\sum_k |\nu(E_k)| = \sum_k \left|\int_{E_k} h\,d|\nu|\right| \le \sum_k \int_{E_k} r\,d|\nu| = r\,|\nu|(A_r).$$
모든 분할에 대해 상한을 취하면 $|\nu|(A_r)\le r|\nu|(A_r)$이다. $r<1$이고 $|\nu|(A_r)<\infty$이므로 $|\nu|(A_r)=0$이다.
$\{|h|<1\}=\bigcup_{n=2}^\infty A_{1-1/n}$이므로 $|\nu|(\{|h|<1\})=0$, 즉 $|h|=1$ $|\nu|$-a.e.이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Minkowski 적분 부등식',
        problem: M`$\sigma$-유한 측도공간 $(X,\mu),(Y,\nu)$와 $1\le p<\infty$, 비음 곱가측함수 $f:X\times Y\to[0,\infty]$에 대해 다음 Minkowski 적분 부등식을 증명하여라:
$$\left(\int_X \left(\int_Y f(x,y)\,d\nu(y)\right)^p d\mu(x)\right)^{1/p} \le \int_Y \left(\int_X f(x,y)^p\,d\mu(x)\right)^{1/p} d\nu(y).$$`,
        hint: M`$F(x)=\int_Y f(x,y)\,d\nu(y)$로 두고 $\int_X F^p\,d\mu = \int_X F(x)^{p-1}\left(\int_Y f(x,y)\,d\nu(y)\right)d\mu(x)$에 Tonelli와 Hölder 부등식을 적용하자.`,
        solution: M`
$p=1$이면 Tonelli 정리에 의해 등호가 성립한다. 이제 $1<p<\infty$이고 우변이 유한하다고 가정하자($\infty$이면 자명).
$F(x)=\int_Y f(x,y)\,d\nu(y)$라 두고, 먼저 $F\in L^p(\mu)$라 가정하자(일반적으로는 절단함수 $f_n=\min(f,n)\chi_{X_n\times Y_n}$에 대해 보인 뒤 MCT로 $n\to\infty$를 취한다).
$\frac1p+\frac1q=1$ ($q=\frac{p}{p-1}$)이라 하자. Tonelli 정리와 Hölder 부등식을 차례로 적용하면
$$\begin{aligned}
\int_X F(x)^p\,d\mu(x) &= \int_X F(x)^{p-1}\left(\int_Y f(x,y)\,d\nu(y)\right)d\mu(x) \\
&= \int_Y \left(\int_X f(x,y)F(x)^{p-1}\,d\mu(x)\right)d\nu(y) \\
&\le \int_Y \left(\int_X f(x,y)^p\,d\mu(x)\right)^{1/p} \left(\int_X F(x)^{(p-1)q}\,d\mu(x)\right)^{1/q} d\nu(y).
\end{aligned}$$
$(p-1)q=p$이므로 우변의 두 번째 인자는 $\|F\|_p^{p/q}=\|F\|_p^{p-1}$이다.
$\|F\|_p=0$이면 자명하고, $0<\|F\|_p<\infty$이면 양변을 $\|F\|_p^{p-1}$로 나누어 원하는 부등식을 얻는다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Tonelli·Fubini 정리로 베타-감마 항등식 증명',
        problem: M`$a>0,\ b>0$에 대해 $\Gamma(a)=\int_0^\infty t^{a-1}e^{-t}\,dt$이고 $B(a,b)=\int_0^1 u^{a-1}(1-u)^{b-1}\,du$일 때, Tonelli 정리와 변수변환을 이용해 $B(a,b)=\dfrac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$임을 증명하여라.`,
        solution: M`
$x>0,\ y>0$에서 $x^{a-1}y^{b-1}e^{-(x+y)}>0$이므로 Tonelli 정리에 의해
$$\Gamma(a)\Gamma(b) = \iint_{(0,\infty)^2} x^{a-1}y^{b-1}e^{-(x+y)}\,dx\,dy.$$
미분동형사상 $\Phi:(0,\infty)\times(0,1)\to(0,\infty)^2$, $(s,u)\mapsto (x,y)=(su,\, s(1-u))$를 적용하자.
야코비 행렬식은
$$\det\begin{pmatrix}u & s\\ 1-u & -s\end{pmatrix} = -su - s(1-u) = -s \implies |\det D\Phi| = s.$$
변수변환 공식과 Tonelli 정리를 다시 적용하면
$$\begin{aligned}
\Gamma(a)\Gamma(b) &= \int_0^1\int_0^\infty (su)^{a-1}(s(1-u))^{b-1} e^{-s}\cdot s\,ds\,du \\
&= \left(\int_0^\infty s^{a+b-1}e^{-s}\,ds\right)\left(\int_0^1 u^{a-1}(1-u)^{b-1}\,du\right) = \Gamma(a+b)B(a,b).
\end{aligned}$$
양변을 $\Gamma(a+b)>0$으로 나누면 $B(a,b)=\dfrac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Lebesgue-Stieltjes 측도와 절대연속함수의 연결',
        problem: M`단조증가 연속함수 $F:[a,b]\to\mathbb R$가 유도하는 Borel 측도 $\mu_F((c,d])=F(d)-F(c)$에 대해, $F\in AC[a,b] \iff \mu_F\ll m$임을 증명하고, 이때 Radon-Nikodym 도함수 $\dfrac{d\mu_F}{dm}$가 $F'$ ($m$-a.e.)와 일치함을 보여라.`,
        solution: M`
**$(\implies)$:** $F\in AC[a,b]$이면 르베그 FTC II에 의해 $F'\in L^1[a,b]$이고 모든 구간 $(c,d]\subset[a,b]$에 대해
$$\mu_F((c,d])=F(d)-F(c)=\int_c^d F'(t)\,dt = \int_{(c,d]} F'\,dm.$$
두 유한 Borel 측도 $\mu_F$와 $\nu(E):=\int_E F'\,dm$가 반열린구간 $(c,d]$ (및 $\{a\}$에서 둘 다 $0$) 위에서 일치하므로 $\pi$-$\lambda$ 정리(또는 외정칙성)에 의해 모든 Borel 집합 $E$에서 $\mu_F(E)=\int_E F'\,dm$이다. 따라서 $\mu_F\ll m$이고 $\frac{d\mu_F}{dm}=F'$ ($m$-a.e.)이다.

**$(\Longleftarrow)$:** $\mu_F\ll m$이면 Radon-Nikodym 정리에 의해 $f=\frac{d\mu_F}{dm}\in L^1[a,b]$ ($f\ge 0$)가 존재하여 모든 $x\in[a,b]$에 대해
$$F(x)-F(a)=\mu_F((a,x])=\int_a^x f(t)\,dt.$$
르베그 FTC II의 $(\Longleftarrow)$ 방향에 의해 $F\in AC[a,b]$이고 $F'=f=\frac{d\mu_F}{dm}$ ($m$-a.e.)이다.`,
      },
    ],
  },

  // ==================================================================
  // 6. L^p 공간과 쌍대성
  // ==================================================================
  {
    id: 'u-lp-space',
    title: M`$L^p$ 공간과 쌍대성`,
    summary: 'Lp 노름과 본질적 상한, Young·Hölder·Minkowski 부등식, Riesz-Fischer 완비성, 조밀부분공간, Riesz 표현정리 (Lp)*≅Lq, 합성곱과 근사항등원.',
    easy: M`유클리드 공간 $\mathbb R^n$에서 벡터의 길이를 $(\sum |x_i|^p)^{1/p}$로 재듯, 함수의 크기를 $(\int |f|^p\,d\mu)^{1/p}$로 재는 함수공간이 **$L^p$ 공간**이다. 여기서 a.e. 같은 두 함수는 하나의 원소(동치류)로 묶는다.

- **핵심 3부등식:** 실수 부등식 **Young** $\to$ 곱의 적분을 제어하는 **Hölder**(Cauchy-Schwarz의 일반화) $\to$ 삼각부등식 **Minkowski** 순으로 도미노처럼 증명된다.
- **완비성 (Riesz-Fischer):** 리만 적분 공간이나 $C[a,b]$에 $L^p$ 노름을 주면 구멍이 숭숭 뚫려 있지만, 르베그 적분으로 만든 $L^p(\mu)$는 모든 코시 수열이 수렴하는 완벽한 **Banach 공간**이다.
- **쌍대성:** $1\le p<\infty$일 때 $L^p$ 위의 연속 선형범함수는 모두 켤레지수 $q$ ($\frac1p+\frac1q=1$)에 속하는 $g\in L^q$와의 적분 $\int fg\,d\mu$로 유일하게 표현된다($(L^p)^*\cong L^q$). 단, $p=\infty$에서는 깨진다!
- **합성곱과 근사항등원:** 거친 $L^p$ 함수에 부드러운 종 모양 함수 $\phi_\varepsilon$를 합성곱($f*\phi_\varepsilon$)하면 매끄러운 $C^\infty$ 함수가 되어 원래 함수로 $L^p$ 수렴한다.`,
    concept: M`
**$L^p$ 공간의 정의.** 측도공간 $(X,\mathcal M,\mu)$ 위에서 a.e. 같은 가측함수들을 동일시한 동치류들의 공간으로, $1\le p<\infty$에 대해
$$\|f\|_p = \left(\int_X |f|^p\,d\mu\right)^{1/p},\qquad L^p(\mu)=\{f : \|f\|_p<\infty\}$$
를 정의한다. $p=\infty$일 때는 **본질적 상한(Essential Supremum)**
$$\|f\|_\infty = \operatorname{ess\,sup}_{x\in X}|f(x)| = \inf\{M\ge 0 : \mu(\{|f|>M\})=0\}$$
으로 정의하고 $L^\infty(\mu)=\{f : \|f\|_\infty<\infty\}$라 한다. ($0<p<1$에서는 삼각부등식이 실패하여 노름공간이 아니다.)

**Young, Hölder, Minkowski 부등식.** $1\le p\le\infty$의 **켤레지수(Hölder Conjugate)** $q$는 $\dfrac1p+\dfrac1q=1$ ($p=1\leftrightarrow q=\infty$)을 만족한다.
- **Young 부등식:** $a,b\ge 0$, $1<p<\infty$, $\frac1p+\frac1q=1$이면 $ab\le \dfrac{a^p}{p}+\dfrac{b^q}{q}$ (등호는 $a^p=b^q$).
- **Hölder 부등식:** $f\in L^p(\mu),\ g\in L^q(\mu)$이면 $fg\in L^1(\mu)$이고
  $$\|fg\|_1 = \int_X |fg|\,d\mu \le \|f\|_p \|g\|_q.$$
  ($p=q=2$일 때 Cauchy-Schwarz 부등식.)
- **Minkowski 부등식 (삼각부등식):** $1\le p\le\infty$이고 $f,g\in L^p(\mu)$이면
  $$\|f+g\|_p \le \|f\|_p + \|g\|_p.$$

**완비성과 조밀부분공간.**
- **Riesz-Fischer 정리:** 모든 $1\le p\le\infty$에 대해 $(L^p(\mu), \|\cdot\|_p)$는 완비노름공간(**Banach 공간**)이다. 특히 $f_n\to f$ in $L^p$이면 $f_{n_k}\to f$ a.e.인 부분수열이 존재한다.
- **조밀부분공간 ($1\le p<\infty$):** 유한측도 지지집합을 갖는 단순함수 전체는 $L^p(\mu)$에서 조밀하다. $\mathbb R^d$의 르베그 측도에서는 $C_c(\mathbb R^d)$와 $C_c^\infty(\mathbb R^d)$가 $L^p(\mathbb R^d)$ ($1\le p<\infty$)에서 조밀하며, $L^p(\mathbb R^d)$는 **가분(separable)**이다. 반면 $L^\infty(\mathbb R^d)$는 가분하지 않으며 $C_c$도 조밀하지 않다.
- **포함관계:** 유한측도($\mu(X)<\infty$)에서는 $1\le p<q\le\infty \implies L^q\subset L^p$ (Hölder 적용). 셈측도 $\ell^p$에서는 반대($\ell^p\subset\ell^q$). $\mathbb R$의 르베그 측도에서는 어떤 포함관계도 성립하지 않는다.

**쌍대공간: Riesz 표현정리.** $1\le p<\infty$, $\frac1p+\frac1q=1$이고 $(X,\mathcal M,\mu)$가 $\sigma$-유한(단 $1<p<\infty$이면 임의 측도공간에서도 성립)일 때, 사상
$$\Phi: L^q(\mu)\to (L^p(\mu))^*,\qquad (\Phi g)(f)=\int_X fg\,d\mu$$
는 등거리 동형사상(isometric isomorphism)이다: $\|\Phi g\|_{(L^p)^*}=\|g\|_q$. 즉 $(L^p)^*\cong L^q$.
- $1<p<\infty$이면 $(L^p)^{**}\cong L^p$ (**반사적, reflexive**).
- $p=1$이면 $(L^1)^*\cong L^\infty$, 그러나 $(L^\infty)^*\supsetneq L^1$ (따라서 $L^1$과 $L^\infty$는 비반사적).

**합성곱(Convolution)과 근사항등원.** $\mathbb R^d$ 위 두 함수의 **합성곱**은 $(f*g)(x)=\int_{\mathbb R^d} f(x-y)g(y)\,dy$이다.
- **Young 합성곱 부등식:** $1\le p,q,r\le\infty$이고 $\dfrac1p+\dfrac1q=1+\dfrac1r$이면 $\|f*g\|_r\le \|f\|_p\|g\|_q$. 특히 $f\in L^p,\ g\in L^1$이면 $\|f*g\|_p\le\|f\|_p\|g\|_1$.
- **근사항등원(Approximate Identity):** $\phi\in L^1(\mathbb R^d)$가 $\int\phi=1$을 만족할 때 $\phi_\varepsilon(x)=\varepsilon^{-d}\phi(x/\varepsilon)$라 두면, 모든 $f\in L^p(\mathbb R^d)$ ($1\le p<\infty$)에 대해 $\lim_{\varepsilon\to 0^+}\|f*\phi_\varepsilon - f\|_p = 0$이다. 특히 $\phi\in C_c^\infty(\mathbb R^d)$를 택하면 $f*\phi_\varepsilon\in C^\infty(\mathbb R^d)$이므로 매끄러운 함수의 조밀성이 즉시 얻어진다.
`,
    proofs: [
      {
        title: 'Young 부등식과 Hölder 부등식',
        statement: M`$1<p<\infty$, $\frac1p+\frac1q=1$일 때 $f\in L^p(\mu),\ g\in L^q(\mu)$이면 $\int_X |fg|\,d\mu \le \|f\|_p\|g\|_q$이다.`,
        proof: M`
**1단계 (Young 부등식).** $a,b>0$에 대해 로그함수 $\ln t$는 $(0,\infty)$에서 오목(concave)하므로 $\frac1p+\frac1q=1$에 대해
$$\ln\!\left(\frac{a^p}{p}+\frac{b^q}{q}\right) \ge \frac1p\ln(a^p) + \frac1q\ln(b^q) = \ln a + \ln b = \ln(ab).$$
지수함수를 취하면 $ab\le \dfrac{a^p}{p}+\dfrac{b^q}{q}$이다($a=0$ 또는 $b=0$이면 자명). $\ln$이 엄격히 오목하므로 등호는 $a^p=b^q$일 때만 성립한다.

**2단계 (Hölder 부등식).** $\|f\|_p=0$ 또는 $\|g\|_q=0$이면 $fg=0$ a.e.이므로 양변이 모두 $0$이다.
$\|f\|_p>0,\ \|g\|_q>0$이라 하자. 정규화된 함수 $\tilde f=\dfrac{|f|}{\|f\|_p}$, $\tilde g=\dfrac{|g|}{\|g\|_q}$를 두면 $\|\tilde f\|_p=\|\tilde g\|_q=1$이다.
각 점 $x\in X$에서 $a=\tilde f(x),\ b=\tilde g(x)$에 Young 부등식을 적용하면
$$\frac{|f(x)g(x)|}{\|f\|_p\|g\|_q} = \tilde f(x)\tilde g(x) \le \frac{\tilde f(x)^p}{p} + \frac{\tilde g(x)^q}{q}.$$
양변을 $X$ 위에서 적분하면
$$\frac{1}{\|f\|_p\|g\|_q}\int_X |fg|\,d\mu \le \frac1p\int_X \tilde f^p\,d\mu + \frac1q\int_X \tilde g^q\,d\mu = \frac1p\cdot 1 + \frac1q\cdot 1 = 1.$$
양변에 $\|f\|_p\|g\|_q$를 곱하면 Hölder 부등식을 얻는다. ($p=1, q=\infty$인 경우는 $|f(x)g(x)|\le |f(x)|\|g\|_\infty$ a.e.를 적분해 즉시 성립한다.)`,
      },
      {
        title: M`Minkowski 부등식 ($1\le p\le\infty$)`,
        statement: M`$1\le p\le\infty$이고 $f,g\in L^p(\mu)$이면 $\|f+g\|_p\le\|f\|_p+\|g\|_p$이다.`,
        proof: M`
$p=1$이면 $|f+g|\le |f|+|g|$를 적분해 자명하다. $p=\infty$이면 $|f|\le\|f\|_\infty$ a.e.와 $|g|\le\|g\|_\infty$ a.e.로부터 $|f+g|\le\|f\|_\infty+\|g\|_\infty$ a.e.이므로 $\|f+g\|_\infty\le\|f\|_\infty+\|g\|_\infty$이다.

이제 $1<p<\infty$라 하자. 먼저 $|f+g|^p \le (2\max(|f|,|g|))^p \le 2^p(|f|^p+|g|^p)$이므로 $f+g\in L^p(\mu)$, 즉 $\|f+g\|_p<\infty$이다.
$\|f+g\|_p=0$이면 자명하므로 $\|f+g\|_p>0$이라 가정한다.
삼각부등식을 써서
$$|f+g|^p = |f+g|\cdot|f+g|^{p-1} \le |f|\cdot|f+g|^{p-1} + |g|\cdot|f+g|^{p-1}.$$
양변을 적분하고 각 항에 켤레지수 $q=\frac{p}{p-1}$의 Hölder 부등식을 적용하면 ($(p-1)q=p$에 주의)
$$\begin{aligned}
\int_X |f+g|^p\,d\mu &\le \|f\|_p\left(\int_X |f+g|^{(p-1)q}\,d\mu\right)^{1/q} + \|g\|_p\left(\int_X |f+g|^{(p-1)q}\,d\mu\right)^{1/q} \\
&= (\|f\|_p+\|g\|_p)\,\|f+g\|_p^{p/q}.
\end{aligned}$$
양변을 $0<\|f+g\|_p^{p/q}<\infty$로 나누면 $p - \frac pq = p(1-\frac1q) = 1$이므로 $\|f+g\|_p \le \|f\|_p+\|g\|_p$를 얻는다.`,
      },
      {
        title: M`Riesz-Fischer 정리 ($L^p(\mu)$의 완비성)`,
        statement: M`모든 $1\le p\le\infty$에 대해 $(L^p(\mu),\|\cdot\|_p)$는 완비노름공간(Banach 공간)이다.`,
        proof: M`
**경우 1 ($1\le p<\infty$).** 코시 수열 $\{f_n\}\subset L^p(\mu)$를 잡자. 코시 수열은 수렴하는 부분수열을 가지면 전체가 같은 극한으로 수렴하므로, 빠르게 수렴하는 부분수열 $\{f_{n_k}\}$를
$$\|f_{n_{k+1}} - f_{n_k}\|_p < 2^{-k}\qquad (k=1,2,\dots)$$
가 되도록 택한다.
이제 비음 가측함수 $G_K(x) = |f_{n_1}(x)| + \sum_{k=1}^K |f_{n_{k+1}}(x)-f_{n_k}(x)|$와 그 단조극한 $G(x)=\lim_{K\to\infty}G_K(x)$를 두자.
Minkowski 부등식에 의해 모든 $K$에 대해
$$\|G_K\|_p \le \|f_{n_1}\|_p + \sum_{k=1}^K \|f_{n_{k+1}}-f_{n_k}\|_p < \|f_{n_1}\|_p + 1.$$
$G_K^p\uparrow G^p$에 MCT를 적용하면 $\|G\|_p\le \|f_{n_1}\|_p+1<\infty$이므로 $G(x)<\infty$ a.e.이다.

따라서 $G(x)<\infty$인 거의 모든 $x$에서 급수 $f_{n_1}(x)+\sum_{k=1}^\infty (f_{n_{k+1}}(x)-f_{n_k}(x))$는 절대수렴하므로 극한 $f(x)=\lim_{k\to\infty}f_{n_k}(x)$가 a.e. 존재한다(예외 영집합에서는 $0$으로 정의).
또한 $|f_{n_k}(x)|\le G(x)$ a.e.이므로 $|f(x)|\le G(x)$ a.e., 즉 $f\in L^p(\mu)$이고 $|f-f_{n_k}|^p\le (2G)^p\in L^1(\mu)$이다.
DCT에 의해 $\lim_{k\to\infty}\int_X |f-f_{n_k}|^p\,d\mu = 0$, 즉 $f_{n_k}\to f$ in $L^p(\mu)$이다. 코시 성질로부터 전체 수열 $f_n\to f$ in $L^p(\mu)$이다.

**경우 2 ($p=\infty$).** 코시 수열 $\{f_n\}\subset L^\infty(\mu)$에 대해 예외 영집합 $N_n=\{|f_n|>\|f_n\|_\infty\}$과 $N_{m,n}=\{|f_m-f_n|>\|f_m-f_n\|_\infty\}$들의 가산합집합 $N$은 $\mu(N)=0$이다.
$X\setminus N$ 위에서 $\{f_n\}$은 균등 코시 수열이므로 균등극한 $f$가 존재하고($N$에서는 $0$), $\sup_{x\in X\setminus N}|f_n(x)-f(x)|\to 0$, 즉 $\|f_n-f\|_\infty\to 0$이다.`,
      },
      {
        title: M`Riesz 표현정리: $(L^p(\mu))^*\cong L^q(\mu)$ ($1\le p<\infty$, 유한·$\sigma$-유한 측도)`,
        statement: M`$(X,\mathcal M,\mu)$가 $\sigma$-유한이고 $1\le p<\infty$, $\frac1p+\frac1q=1$일 때, 모든 $\Lambda\in(L^p(\mu))^*$에 대해 유일한 $g\in L^q(\mu)$가 존재하여 $\Lambda(f)=\int_X fg\,d\mu$이고 $\|\Lambda\|=\|g\|_q$이다.`,
        proof: M`
유한측도 $\mu(X)<\infty$ 경우를 먼저 증명한다. ($\sigma$-유한 경우는 $X_n\uparrow X$ 위에서 구한 $g_n$들의 유일성으로 하나의 $g$로 이어 붙인 뒤 MCT로 $\|g\|_q\le\|\Lambda\|$를 확인한다.)

**1단계 (노름 하한과 유일성).** $g\in L^q(\mu)$가 주어지면 Hölder 부등식에 의해 $|\Phi_g(f)|=|\int fg|\le \|g\|_q\|f\|_p$이므로 $\|\Phi_g\|\le\|g\|_q$이다.
반대 부등식 $\|\Phi_g\|\ge\|g\|_q$:
- $1<p<\infty$이면 $f=|g|^{q-1}\operatorname{sgn}(\bar g)$ ($g\ne 0$)를 대입하면 $\|f\|_p=\|g\|_q^{q/p}=\|g\|_q^{q-1}$이고 $\Phi_g(f)=\int |g|^q=\|g\|_q^q=\|g\|_q\|f\|_p$이므로 $\|\Phi_g\|\ge\|g\|_q$.
- $p=1, q=\infty$이면 임의의 $\varepsilon>0$에 대해 $E=\{|g|\ge\|g\|_\infty-\varepsilon\}$가 $0<\mu(E)<\infty$이므로 $f=\chi_E\operatorname{sgn}(\bar g)$를 대입해 $\|\Phi_g\|\ge\|g\|_\infty-\varepsilon$.
이로써 $\Phi:L^q\to(L^p)^*$는 등거리 단사다.

**2단계 (전사성 — Radon-Nikodym 정리 적용).** 임의의 $\Lambda\in(L^p(\mu))^*$가 주어졌을 때, 실수값 경우(복소값은 실·허수부 분리)로 집합함수
$$\nu(E):=\Lambda(\chi_E)\qquad (E\in\mathcal M)$$
를 정의하자($\mu(X)<\infty$이므로 $\chi_E\in L^p$).
- **가산가법성:** 쌍마다 서로소인 $E_n\in\mathcal M$에 대해 $E=\bigsqcup_{n=1}^\infty E_n$, $S_N=\bigsqcup_{n=1}^N E_n$이라 두면 $\|\chi_E-\chi_{S_N}\|_p = \mu\!\left(\bigsqcup_{n>N}E_n\right)^{1/p}\to 0$ (유한측도 및 $p<\infty$!). $\Lambda$의 연속성에 의해 $\nu(E)=\lim_{N\to\infty}\Lambda(\chi_{S_N})=\sum_{n=1}^\infty\nu(E_n)$이다.
- **절대연속성:** $\mu(E)=0$이면 $\chi_E=0$ in $L^p$이므로 $\nu(E)=\Lambda(0)=0$, 즉 $\nu\ll\mu$이다.

Radon-Nikodym 정리에 의해 $g\in L^1(\mu)$가 존재하여 모든 $E\in\mathcal M$에 대해 $\Lambda(\chi_E)=\nu(E)=\int_E g\,d\mu$이다. 선형성에 의해 모든 단순함수 $\varphi$에 대해 $\Lambda(\varphi)=\int_X \varphi g\,d\mu$이다.

**3단계 ($g\in L^q(\mu)$ 및 전체 $L^p$ 확장).**
- $1<p<\infty$: 절단 $g_n=g\chi_{\{|g|\le n\}}$에 대해 시험함수 $f_n=|g_n|^{q-1}\operatorname{sgn}(g_n)\in L^\infty\subset L^p$를 단순함수로 근사해(DCT로 적분 통과) 대입하면
  $$\int_X |g_n|^q\,d\mu = \int_X f_n g\,d\mu = \Lambda(f_n) \le \|\Lambda\|\,\|f_n\|_p = \|\Lambda\|\left(\int_X |g_n|^q\,d\mu\right)^{1/p}.$$
  양변을 나누면 $\|g_n\|_q\le\|\Lambda\|$이고, $n\to\infty$에 MCT를 적용하면 $\|g\|_q\le\|\Lambda\|<\infty$이다.
- $p=1, q=\infty$: $E=\{|g|>\|\Lambda\|+\varepsilon\}$에서 $f=\chi_E\operatorname{sgn}(g)$를 쓰면 $(\|\Lambda\|+\varepsilon)\mu(E)\le\int_E |g|=\Lambda(f)\le\|\Lambda\|\mu(E)$이므로 $\mu(E)=0$, 즉 $\|g\|_\infty\le\|\Lambda\|$.
마지막으로 단순함수가 $L^p(\mu)$에서 조밀하고 $\Lambda$와 $\Phi_g$가 모두 연속 선형범함수이므로 모든 $f\in L^p(\mu)$에서 $\Lambda(f)=\int_X fg\,d\mu$이다.`,
      },
    ],
    examples: [
      {
        title: M`$L^p$ 공간 사이의 포함관계 비교 (유한측도, $\ell^p$, $\mathbb R$)`,
        problem: M`다음 세 경우에서 $L^p$와 $L^q$ ($1\le p<q<\infty$) 사이의 포함관계를 판정하고, $\mathbb R$ 위에서는 어느 쪽 포함도 성립하지 않음을 함수로 보여라: (1) 유한측도 $\mu(X)<\infty$, (2) 셈측도 $\ell^p$, (3) $(\mathbb R, m)$.`,
        solution: M`
(1) **유한측도 ($L^q\subset L^p$):** $r=q/p>1$과 그 켤레 $r'=q/(q-p)$에 대해 $|f|^p\cdot 1$에 Hölder 부등식을 적용하면
$$\int_X |f|^p\,d\mu \le \left(\int_X (|f|^p)^{q/p}\,d\mu\right)^{p/q}\left(\int_X 1\,d\mu\right)^{1-p/q} = \|f\|_q^p\,\mu(X)^{1-p/q}.$$
따라서 $\|f\|_p \le \mu(X)^{\frac1p-\frac1q}\|f\|_q$이며 $L^q(\mu)\subset L^p(\mu)$이다.

(2) **셈측도 ($\ell^p\subset\ell^q$):** $x=\{x_k\}\in\ell^p$이면 모든 $k$에서 $|x_k|\le\|x\|_p$이므로 $\left|\frac{x_k}{\|x\|_p}\right|\le 1$이다. $q>p$이므로 $\left|\frac{x_k}{\|x\|_p}\right|^q \le \left|\frac{x_k}{\|x\|_p}\right|^p$이고, 합하면 $\|x\|_q\le\|x\|_p$이다. 즉 $\ell^p\subset\ell^q$.

(3) **$(\mathbb R,m)$ (포함관계 없음):**
- $f(x)=x^{-\alpha}\chi_{(0,1]}(x)$: $f\in L^p\iff \alpha p<1\iff p<1/\alpha$. 따라서 $\alpha\in(1/q, 1/p)$를 택하면 $f\in L^p(\mathbb R)\setminus L^q(\mathbb R)$.
- $g(x)=x^{-\beta}\chi_{[1,\infty)}(x)$: $g\in L^p\iff \beta p>1\iff p>1/\beta$. 따라서 $\beta\in(1/q, 1/p)$를 택하면 $g\in L^q(\mathbb R)\setminus L^p(\mathbb R)$.`,
      },
      {
        title: M`$L^\infty[0,1]$은 가분하지 않으며, $C_c(\mathbb R)$는 $L^\infty(\mathbb R)$에서 조밀하지 않다`,
        problem: M`$L^\infty[0,1]$에 가산 조밀부분집합이 존재하지 않음을 증명하여라.`,
        solution: M`
각 $t\in(0,1)$에 대해 지시함수 $f_t = \chi_{[0,t]}\in L^\infty[0,1]$을 생각하자.
서로 다른 두 수 $0<s<t<1$에 대해 $f_t-f_s = \chi_{(s,t]}$는 양의 측도 $t-s>0$ 위에서 값 $1$을 취하므로
$$\|f_t - f_s\|_\infty = 1.$$
따라서 반지름 $\frac12$인 열린공들의 모임 $\{B_\infty(f_t, \frac12) : t\in(0,1)\}$은 **비가산 개의 쌍마다 서로소인 열린공**들이다.
만약 $L^\infty[0,1]$에 조밀부분집합 $D$가 있다면 각 열린공 $B_\infty(f_t,\frac12)$마다 $D$의 원소가 적어도 하나 들어가야 하므로 $|D|\ge |(0,1)|=\mathfrak c$, 즉 $D$는 가산일 수 없다.
또한 연속함수의 $L^\infty$ 극한은 a.e. 연속함수와 같아야 하므로(균등수렴 극한), 점프가 있는 $\chi_{[0,1/2]}$는 $C[0,1]$로 $L^\infty$-근사할 수 없다.`,
      },
      {
        title: M`근사항등원과 평행이동의 $L^p$ 연속성`,
        problem: M`$f\in L^p(\mathbb R^d)$ ($1\le p<\infty$)와 $\phi\in L^1(\mathbb R^d)$, $\int_{\mathbb R^d}\phi=1$, $\phi_\varepsilon(x)=\varepsilon^{-d}\phi(x/\varepsilon)$에 대해 $\lim_{\varepsilon\to 0^+}\|f*\phi_\varepsilon - f\|_p = 0$임을 증명하여라.`,
        solution: M`
먼저 $f\in L^p(\mathbb R^d)$ ($1\le p<\infty$)에 대해 평행이동 $(\tau_h f)(x)=f(x-h)$가 $\lim_{h\to 0}\|\tau_h f - f\|_p=0$을 만족함을 사용한다($C_c(\mathbb R^d)$의 균등연속성과 $L^p$ 조밀성으로 증명).
$\int_{\mathbb R^d}\phi_\varepsilon(y)\,dy = \int_{\mathbb R^d}\phi(z)\,dz = 1$이므로
$$(f*\phi_\varepsilon)(x)-f(x) = \int_{\mathbb R^d} (f(x-y)-f(x))\phi_\varepsilon(y)\,dy = \int_{\mathbb R^d} (f(x-\varepsilon z)-f(x))\phi(z)\,dz.$$
Minkowski 적분 부등식을 적용하면
$$\|f*\phi_\varepsilon - f\|_p \le \int_{\mathbb R^d} \|\tau_{\varepsilon z} f - f\|_p\,|\phi(z)|\,dz.$$
각 고정된 $z\in\mathbb R^d$에 대해 $\varepsilon\to 0^+$일 때 $\|\tau_{\varepsilon z} f - f\|_p\to 0$이다.
또한 모든 $\varepsilon,z$에 대해 $\|\tau_{\varepsilon z} f - f\|_p \le 2\|f\|_p$이므로 피적분함수는 $2\|f\|_p|\phi(z)|\in L^1(\mathbb R^d)$로 지배된다.
DCT에 의해 $\lim_{\varepsilon\to 0^+}\|f*\phi_\varepsilon - f\|_p = 0$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`함수의 $L^p$ 속함 범위와 노름 계산`,
        problem: M`$(0,\infty)$ 위에서 $f(x)=\dfrac{1}{\sqrt{x}(1+x)}$가 $L^p(0,\infty)$에 속하기 위한 $p\in[1,\infty]$의 범위를 구하고, $p=1$일 때 $\|f\|_1$을 계산하여라.`,
        answer: M`$p\in(\frac23, 2)$ 중 노름공간 범위인 $1\le p<2$, $\|f\|_1=\pi$`,
        solution: M`
$f$는 $(0,\infty)$에서 연속이고 양수이다.
- $x\to 0^+$ 근처에서 $f(x)^p \sim x^{-p/2}$이므로 $\int_0^1 f(x)^p\,dx<\infty \iff \frac p2 < 1 \iff p<2$.
- $x\to\infty$ 근처에서 $f(x)^p \sim x^{-3p/2}$이므로 $\int_1^\infty f(x)^p\,dx<\infty \iff \frac{3p}{2}>1 \iff p>\frac23$.
$1\le p\le\infty$ 범위에서 두 조건을 동시에 만족하는 범위는 $1\le p<2$이다($p=\infty$에서는 $x\to 0^+$에서 발산하여 $f\notin L^\infty$).
$p=1$일 때 $x=t^2$ ($dx=2t\,dt$)로 치환하면
$$\|f\|_1 = \int_0^\infty \frac{dx}{\sqrt{x}(1+x)} = \int_0^\infty \frac{2t\,dt}{t(1+t^2)} = 2[\arctan t]_0^\infty = \pi.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '일반화 Hölder 부등식과 로그 볼록성 (보간 부등식)',
        problem: M`(1) $1\le p,q,r\le\infty$가 $\frac1r=\frac1p+\frac1q$를 만족할 때 $\|fg\|_r \le \|f\|_p\|g\|_q$임을 증명하여라. (2) $1\le p_0<p<p_1\le\infty$이고 $\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1}$ ($\theta\in(0,1)$)이면 $\|f\|_p \le \|f\|_{p_0}^{1-\theta}\|f\|_{p_1}^\theta$임을 증명하여라.`,
        solution: M`
(1) $r=\infty$이면 $p=q=\infty$로 자명하다. $r<\infty$일 때 $p'=p/r\ge 1$, $q'=q/r\ge 1$은 $\frac{1}{p'}+\frac{1}{q'}=1$을 만족한다. $|f|^r$과 $|g|^r$에 기본 Hölder 부등식을 적용하면
$$\int |fg|^r = \int |f|^r |g|^r \le \left(\int |f|^{rp'}\right)^{1/p'}\left(\int |g|^{rq'}\right)^{1/q'} = \|f\|_p^r \|g\|_q^r.$$
양변의 $1/r$제곱을 취하면 $\|fg\|_r\le\|f\|_p\|g\|_q$이다.

(2) $|f| = |f|^{1-\theta}\cdot |f|^\theta$로 분해하고, $p_a = \frac{p_0}{1-\theta},\ p_b = \frac{p_1}{\theta}$라 두면 $\frac{1}{p_a}+\frac{1}{p_b}=\frac{1-\theta}{p_0}+\frac{\theta}{p_1}=\frac1p$이다.
(1)의 일반화 Hölder 부등식을 적용하면
$$\|f\|_p \le \bigl\||f|^{1-\theta}\bigr\|_{p_0/(1-\theta)} \bigl\||f|^\theta\bigr\|_{p_1/\theta} = \|f\|_{p_0}^{1-\theta}\|f\|_{p_1}^\theta.$$`,
      },
      {
        difficulty: 1,
        title: 'Riesz 표현정리를 이용한 선형범함수 노름 계산',
        problem: M`$L^3([0,1])$ 위의 선형범함수 $\Lambda(f)=\displaystyle\int_0^1 x\,f(x)\,dx$의 작용소 노름 $\|\Lambda\|_{(L^3)^*}$를 구하여라.`,
        answer: M`$\left(\dfrac{2}{5}\right)^{2/3}$`,
        solution: M`
$p=3$의 켤레지수는 $q=\dfrac{3}{2}$이다. Riesz 표현정리에 의해 $\Lambda(f)=\int_0^1 f(x)g(x)\,dx$ ($g(x)=x$)의 노름은 정확히 $\|g\|_{L^{3/2}([0,1])}$과 같다:
$$\|\Lambda\| = \|x\|_{3/2} = \left(\int_0^1 x^{3/2}\,dx\right)^{2/3} = \left[\frac{2}{5}x^{5/2}\right]_0^1{}^{2/3} = \left(\frac{2}{5}\right)^{2/3}.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`$0<p<1$에서는 Minkowski 부등식이 성립하지 않는다`,
        problem: M`$0<p<1$일 때 $[0,1]$ 위의 두 함수를 골라 $\|f+g\|_p > \|f\|_p+\|g\|_p$임을 보여, $L^p$ ($0<p<1$)가 노름공간이 아님을 확인하여라.`,
        solution: M`
$f=\chi_{[0,1/2]}$, $g=\chi_{[1/2,1]}$로 두자. 그러면 $f+g=\chi_{[0,1]}$ (a.e.)이다.
$$\|f\|_p = \left(\frac12\right)^{1/p},\qquad \|g\|_p = \left(\frac12\right)^{1/p},\qquad \|f+g\|_p = 1.$$
$0<p<1$이면 $\frac1p>1$이므로 $2^{1-1/p}<1$이고 따라서
$$\|f\|_p + \|g\|_p = 2\cdot 2^{-1/p} = 2^{1-1/p} < 1 = \|f+g\|_p.$$
삼각부등식이 정반대로 깨지므로 $\|\cdot\|_p$는 노름이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$L^p$ 수렴은 측도수렴을 함의한다 (역은 거짓)`,
        problem: M`$1\le p<\infty$이고 $f_n\to f$ in $L^p(\mu)$이면 $f_n\xrightarrow{\mu}f$임을 증명하고, 역이 성립하지 않는 반례를 $[0,1]$ 위에서 들어라.`,
        solution: M`
**증명:** 임의의 $\eta>0$에 대해 Chebyshev 부등식을 $|f_n-f|^p$에 적용하면
$$\mu(\{|f_n-f|\ge\eta\}) = \mu(\{|f_n-f|^p\ge\eta^p\}) \le \frac{1}{\eta^p}\int_X |f_n-f|^p\,d\mu = \frac{\|f_n-f\|_p^p}{\eta^p}.$$
$n\to\infty$일 때 $\|f_n-f\|_p\to 0$이므로 $\mu(\{|f_n-f|\ge\eta\})\to 0$, 즉 $f_n\xrightarrow{\mu}f$이다.

**역의 반례:** $[0,1]$ 위에서 $f_n = n^{1/p}\chi_{[0,1/n]}$이라 하자. 임의의 $\eta>0$에 대해 $m(\{|f_n|\ge\eta\})\le \frac1n\to 0$이므로 $f_n\xrightarrow{m}0$ (심지어 $f_n\to 0$ a.e.)이지만, 모든 $n$에 대해 $\|f_n\|_p^p = n\cdot\frac1n = 1$이므로 $L^p$ 수렴하지 않는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유한측도에서 $\lim_{p\to\infty}\|f\|_p = \|f\|_\infty$`,
        problem: M`$\mu(X)<\infty$이고 $f\in L^\infty(\mu)$이면 $\displaystyle\lim_{p\to\infty}\|f\|_p = \|f\|_\infty$임을 증명하여라.`,
        solution: M`
$\|f\|_\infty=0$이면 $f=0$ a.e.이므로 자명하다. $M=\|f\|_\infty>0$이라 하자.
**상극한 부등식:** $|f|\le M$ a.e.이므로 모든 $p\ge 1$에 대해 $\|f\|_p \le M\,\mu(X)^{1/p}$. $p\to\infty$일 때 $\mu(X)^{1/p}\to 1$이므로 $\limsup_{p\to\infty}\|f\|_p\le M$.

**하극한 부등식:** 임의의 $\varepsilon\in(0,M)$에 대해 $E_\varepsilon=\{x\in X: |f(x)|\ge M-\varepsilon\}$이라 두면 본질적 상한의 정의에 의해 $\mu(E_\varepsilon)>0$이다. 그러면
$$\|f\|_p \ge \left(\int_{E_\varepsilon} |f|^p\,d\mu\right)^{1/p} \ge (M-\varepsilon)\,\mu(E_\varepsilon)^{1/p}.$$
$p\to\infty$일 때 $\mu(E_\varepsilon)^{1/p}\to 1$이므로 $\liminf_{p\to\infty}\|f\|_p \ge M-\varepsilon$.
$\varepsilon\to 0^+$를 취하면 $\liminf_{p\to\infty}\|f\|_p\ge M$, 따라서 $\lim_{p\to\infty}\|f\|_p = \|f\|_\infty$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`평행이동의 $L^p$ 연속성`,
        problem: M`$1\le p<\infty$이고 $f\in L^p(\mathbb R^d)$일 때, $(\tau_h f)(x)=f(x-h)$에 대해 $\lim_{h\to 0}\|\tau_h f - f\|_p = 0$임을 증명하여라($C_c(\mathbb R^d)$의 조밀성을 사용할 수 있다). $p=\infty$에서 실패하는 반례도 들어라.`,
        solution: M`
임의의 $\varepsilon>0$을 잡자. $C_c(\mathbb R^d)$가 $L^p(\mathbb R^d)$에서 조밀하므로 $\|f-g\|_p < \frac{\varepsilon}{3}$인 $g\in C_c(\mathbb R^d)$가 존재한다.
평행이동 불변성에 의해 $\|\tau_h f - \tau_h g\|_p = \|f-g\|_p < \frac{\varepsilon}{3}$이므로 삼각부등식으로
$$\|\tau_h f - f\|_p \le \|\tau_h f - \tau_h g\|_p + \|\tau_h g - g\|_p + \|g-f\|_p < \frac{2\varepsilon}{3} + \|\tau_h g - g\|_p.$$
$g\in C_c(\mathbb R^d)$의 지지집합을 포함하는 유계 공 $B(0,R)$을 잡으면, $|h|\le 1$일 때 $\tau_h g - g$는 $B(0,R+1)$ 안에서만 $0$이 아니다. 또한 $g$는 균등연속이므로 충분히 작은 $\delta\in(0,1]$이 있어 $|h|<\delta \implies \sup_x |g(x-h)-g(x)| < \frac{\varepsilon}{3 m(B(0,R+1))^{1/p}}$이다.
그러면 $|h|<\delta$일 때 $\|\tau_h g - g\|_p < \frac{\varepsilon}{3}$, 따라서 $\|\tau_h f - f\|_p < \varepsilon$이다.

$p=\infty$ 반례: $f=\chi_{[0,1]}\in L^\infty(\mathbb R)$는 임의의 $h\ne 0$ ($|h|<1$)에 대해 $\|\tau_h f - f\|_\infty = 1\not\to 0$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$f\in L^p,\ g\in L^q$의 합성곱은 $C_0(\mathbb R^d)$에 속한다`,
        problem: M`$1<p<\infty$, $\frac1p+\frac1q=1$이고 $f\in L^p(\mathbb R^d)$, $g\in L^q(\mathbb R^d)$이면 합성곱 $(f*g)(x)=\int_{\mathbb R^d}f(x-y)g(y)\,dy$가 모든 점에서 유한하게 정의되고, 균등연속이며, $\lim_{|x|\to\infty}(f*g)(x)=0$ ($f*g\in C_0(\mathbb R^d)$)임을 증명하여라. ($p=1,\ q=\infty$일 때 $C_0$가 실패하는 반례도 들어라.)`,
        solution: M`
**1단계 (유계성과 균등연속성).** 평행이동과 반전 불변성에 의해 $\|f(x-\cdot)\|_p=\|f\|_p$이므로 Hölder 부등식으로
$$|(f*g)(x)| \le \int_{\mathbb R^d} |f(x-y)g(y)|\,dy \le \|f\|_p\|g\|_q < \infty.$$
또한 임의의 $x,h\in\mathbb R^d$에 대해
$$|(f*g)(x+h)-(f*g)(x)| \le \int_{\mathbb R^d} |f(x+h-y)-f(x-y)||g(y)|\,dy \le \|\tau_{-h} f - f\|_p \|g\|_q.$$
$1<p<\infty$이므로 $h\to 0$일 때 $\|\tau_{-h}f-f\|_p\to 0$이고 우변이 $x$에 무관하므로 $f*g$는 균등연속이다.

**2단계 (무한대에서 $0$으로 수렴).** $1<p,q<\infty$이므로 $C_c(\mathbb R^d)$의 조밀성에 의해 $f_n\to f$ in $L^p$, $g_n\to g$ in $L^q$인 $f_n,g_n\in C_c(\mathbb R^d)$를 택한다. 각 $f_n*g_n$은 콤팩트 지지집합을 가지므로($\operatorname{supp}(f_n*g_n)\subset\operatorname{supp}f_n+\operatorname{supp}g_n$) $C_0(\mathbb R^d)$에 속하며,
$$\|f*g - f_n*g_n\|_\infty \le \|f-f_n\|_p\|g\|_q + \|f_n\|_p\|g-g_n\|_q \to 0.$$
$C_0(\mathbb R^d)$는 균등노름에 대해 닫혀 있으므로 $f*g\in C_0(\mathbb R^d)$이다.

**반례 ($p=1,\ q=\infty$):** $f\in L^1(\mathbb R^d)$ ($\int f=1$), $g\equiv 1\in L^\infty(\mathbb R^d)$이면 $(f*g)(x)\equiv 1$이므로 균등연속이지만 무한대에서 $0$으로 가지 않는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Young 합성곱 부등식',
        problem: M`$1\le p,q,r\le\infty$가 $\dfrac1p+\dfrac1q=1+\dfrac1r$을 만족하고 $f\in L^p(\mathbb R^d),\ g\in L^q(\mathbb R^d)$이면 $f*g\in L^r(\mathbb R^d)$이고 $\|f*g\|_r \le \|f\|_p\|g\|_q$임을 증명하여라.`,
        hint: M`$\frac1r + \left(1-\frac1p\right) + \left(1-\frac1q\right) = 1$을 이용해 피적분함수 $|f(x-y)||g(y)|$를 세 조각으로 쪼개어 3항 Hölder 부등식을 적용하자.`,
        solution: M`
$r=\infty$이면 $\frac1p+\frac1q=1$이므로 기본 Hölder 부등식으로 자명하다. $r<\infty$라 하자.
조건 $\frac1p+\frac1q=1+\frac1r$로부터 세 비음 지수 $\frac1r$, $\frac{1}{p'}=1-\frac1p$, $\frac{1}{q'}=1-\frac1q$의 합이 정확히 $1$이다:
$$\frac1r + \frac{1}{p'} + \frac{1}{q'} = \frac1r + 2 - \left(\frac1p+\frac1q\right) = 1.$$
또한 $\frac pr + \frac{p}{q'}=p\left(\frac1r+1-\frac1q\right)=1$, $\frac qr+\frac{q}{p'}=1$이다.
따라서 피적분함수를 세 인자로 분해하면
$$|f(x-y)||g(y)| = \bigl(|f(x-y)|^p |g(y)|^q\bigr)^{1/r} \cdot |f(x-y)|^{p/q'} \cdot |g(y)|^{q/p'}.$$
3항 Hölder 부등식(지수 $r, q', p'$)을 $y$에 대한 적분에 적용하면
$$|(f*g)(x)| \le \left(\int |f(x-y)|^p|g(y)|^q\,dy\right)^{1/r} \left(\int |f(x-y)|^p\,dy\right)^{1/q'} \left(\int |g(y)|^q\,dy\right)^{1/p'}.$$
우변의 두 번째와 세 번째 인자는 각각 $\|f\|_p^{p/q'}=\|f\|_p^{1-p/r}$과 $\|g\|_q^{q/p'}=\|g\|_q^{1-q/r}$이다.
양변을 $r$제곱하여 $x$에 대해 적분하고 Tonelli 정리를 쓰면
$$\|f*g\|_r^r \le \|f\|_p^{r-p}\|g\|_q^{r-q}\iint |f(x-y)|^p|g(y)|^q\,dx\,dy = \|f\|_p^{r-p}\|g\|_q^{r-q}\cdot \|f\|_p^p\|g\|_q^q = (\|f\|_p\|g\|_q)^r.$$
$1/r$제곱을 취하면 $\|f*g\|_r\le\|f\|_p\|g\|_q$를 얻는다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`a.e. 수렴 + 노름 수렴 $\implies L^p$ 수렴 (Riesz-Scheffé 정리)`,
        problem: M`$1\le p<\infty$이고 $f_n,f\in L^p(\mu)$가 $f_n\to f$ a.e.이면서 $\lim_{n\to\infty}\|f_n\|_p = \|f\|_p$를 만족하면 $\lim_{n\to\infty}\|f_n-f\|_p = 0$임을 증명하여라.`,
        hint: M`$|f_n-f|^p \le 2^{p-1}(|f_n|^p+|f|^p)$이므로 $2^{p-1}(|f_n|^p+|f|^p)-|f_n-f|^p \ge 0$에 Fatou 보조정리를 적용하자.`,
        solution: M`
실수 볼록부등식 $|a-b|^p \le 2^{p-1}(|a|^p+|b|^p)$ ($p\ge 1$)에 의해 함수열
$$h_n = 2^{p-1}(|f_n|^p+|f|^p) - |f_n-f|^p \ge 0$$
은 비음 가측함수열이며 $f_n\to f$ a.e.이므로 $h_n\to 2^p|f|^p$ a.e.이다.
Fatou 보조정리를 적용하면
$$\begin{aligned}
2^p\|f\|_p^p = \int_X \liminf_{n\to\infty} h_n\,d\mu &\le \liminf_{n\to\infty}\int_X h_n\,d\mu \\
&= 2^{p-1}\lim_{n\to\infty}(\|f_n\|_p^p+\|f\|_p^p) - \limsup_{n\to\infty}\|f_n-f\|_p^p \\
&= 2^p\|f\|_p^p - \limsup_{n\to\infty}\|f_n-f\|_p^p.
\end{aligned}$$
$\|f\|_p<\infty$이므로 양변에서 $2^p\|f\|_p^p$를 빼면 $\limsup_{n\to\infty}\|f_n-f\|_p^p \le 0$, 즉 $\lim_{n\to\infty}\|f_n-f\|_p = 0$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$(L^\infty[0,1])^*$은 $L^1[0,1]$보다 엄격히 크다`,
        problem: M`닫힌 부분공간 $C[0,1]\subset L^\infty[0,1]$ 위에서 $\Lambda_0(f)=f(0)$으로 정의된 유계선형범함수를 Hahn-Banach 정리로 $L^\infty[0,1]$ 전체로 확장한 $\Lambda\in(L^\infty[0,1])^*$가 어떤 $g\in L^1[0,1]$에 대해서도 $\Lambda(f)=\int_0^1 fg\,dx$로 표현될 수 없음을 증명하여라.`,
        solution: M`
$C[0,1]$은 $L^\infty[0,1]$의 닫힌 부분공간(a.e. 같으면 연속함수끼리는 모든 점에서 같으므로)이고 $|\Lambda_0(f)|=|f(0)|\le\|f\|_\infty$이므로 $\|\Lambda_0\|=1$이다.
Hahn-Banach 정리에 의해 $\Lambda|_{C[0,1]}=\Lambda_0$이고 $\|\Lambda\|=1$인 확장 $\Lambda\in(L^\infty[0,1])^*$가 존재한다.

만약 어떤 $g\in L^1[0,1]$이 존재하여 모든 $f\in L^\infty[0,1]$에 대해 $\Lambda(f)=\int_0^1 f(x)g(x)\,dx$라고 가정하자.
연속함수열 $f_n(x)=\max(1-nx,0)\in C[0,1]$ ($n\ge 1$)을 대입하자.
- 모든 $n$에 대해 $f_n(0)=1$이므로 $\Lambda(f_n)=\Lambda_0(f_n)=1$.
- 반면 $0\le f_n(x)\le 1$이고 모든 $x\in(0,1]$에서 $f_n(x)\to 0$이므로 $|f_n(x)g(x)|\le |g(x)|\in L^1[0,1]$에 의해 DCT를 적용하면
  $$\lim_{n\to\infty}\Lambda(f_n) = \lim_{n\to\infty}\int_0^1 f_n(x)g(x)\,dx = \int_0^1 0\,dx = 0.$$
$1=0$으로 모순이다. 따라서 $\Phi:L^1[0,1]\to(L^\infty[0,1])^*$는 전사가 아니며 $(L^\infty)^*\supsetneq L^1$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`쌍대성을 통한 $L^p$ 노름의 특성화`,
        problem: M`$\sigma$-유한 측도공간 $(X,\mathcal M,\mu)$에서 $1\le p\le\infty$, $\frac1p+\frac1q=1$이고 $f$가 가측함수일 때, $\displaystyle\|f\|_p = \sup\left\{\left|\int_X fg\,d\mu\right| : g\text{는 단순함수},\ \|g\|_q\le 1\right\}$임을 증명하여라(단 $f$가 모든 유한측도 집합에서 적분가능하거나 $f\in L^p$일 때).`,
        solution: M`
우변을 $S$라 하자. Hölder 부등식에 의해 모든 단순함수 $g$ ($\|g\|_q\le 1$)에 대해 $|\int fg|\le \|f\|_p\|g\|_q\le\|f\|_p$이므로 $S\le\|f\|_p$이다.

역부등식 $\|f\|_p\le S$를 보이자.
- **$p=1, q=\infty$:** $X_n\uparrow X$ ($\mu(X_n)<\infty$)에 대해 $g_n=\operatorname{sgn}(\bar f)\chi_{X_n}$는 단순함수들의 유계열로 근사 가능하거나(실수값 $f$이면 이미 값 $\{-1,0,1\}$을 갖는 단순함수다!) $\|g_n\|_\infty\le 1$이고 $\int fg_n = \int_{X_n}|f|\uparrow\|f\|_1$이므로 $\|f\|_1\le S$.
- **$1<p<\infty$:** 비음 단순함수열 $0\le \varphi_n\uparrow |f|$ ($\mu(\{\varphi_n>0\})<\infty$, $X_n$과 교집합으로 보장)를 잡자. $\varphi_n\not\equiv 0$일 때 단순함수 $g_n = \|\varphi_n\|_p^{1-p}\varphi_n^{p-1}\operatorname{sgn}(\bar f)$를 두면 $\|g_n\|_q = \|\varphi_n\|_p^{1-p}\left(\int \varphi_n^{(p-1)q}\right)^{1/q} = 1$이다.
  그러면 $S \ge \int_X f g_n\,d\mu \ge \|\varphi_n\|_p^{1-p}\int_X \varphi_n^p\,d\mu = \|\varphi_n\|_p$.
  $n\to\infty$일 때 MCT에 의해 $\|\varphi_n\|_p\uparrow\|f\|_p$이므로 $\|f\|_p\le S$이다.
- **$p=\infty, q=1$:** 임의의 $0<M<\|f\|_\infty$에 대해 $\mu(\{|f|>M\})>0$이고 $\sigma$-유한성에 의해 $0<\mu(E)<\infty$인 $E\subset\{|f|>M\}$가 존재한다. $g=\frac{1}{\mu(E)}\chi_E\operatorname{sgn}(\bar f)$는 $\|g\|_1=1$이고 $\int fg > M$. $M\to\|f\|_\infty$를 취하면 $\|f\|_\infty\le S$이다.`,
      },
    ],
  },

  // ==================================================================
  // 7. Banach·Hilbert 공간과 함수해석학 3대 정리
  // ==================================================================
  {
    id: 'u-func-ana',
    title: 'Banach·Hilbert 공간과 함수해석학 3대 정리',
    summary: '노름공간과 Banach 공간, 유계선형작용소, Hahn-Banach, 균등유계원리(Banach-Steinhaus), 열린사상·닫힌그래프 정리, Hilbert 공간·Riesz 표현정리, 콤팩트 자기수반 작용소의 스펙트럼 정리.',
    easy: M`선형대수학이 유한차원 벡터공간 $\mathbb R^n$과 행렬의 이론이라면, **함수해석학**은 $C[0,1]$이나 $L^p$ 같은 **무한차원 함수공간** 위에서 선형대수와 해석학(극한·연속성)을 결합한 학문이다.

- **Banach 공간과 3대 정리:** 완비노름공간(Banach 공간)에서는 Baire 범주 정리와 Zorn 보조정리에서 세 기둥이 세워진다. (1) **Hahn-Banach**는 부분공간의 선형범함수를 노름을 키우지 않고 전체로 확장한다. (2) **균등유계원리**는 점마다 유계인 작용소족이 사실은 노름 자체가 균등유계임을 보장한다. (3) **열린사상·닫힌그래프 정리**는 전사 유계작용소의 열린성과, 그래프가 닫힌 작용소의 연속성을 보장한다.
- **Hilbert 공간:** 내적이 주어져 각도와 직교성, 정사영이 살아 있는 가장 이상적인 Banach 공간이다($L^2$, $\ell^2$). 모든 연속 선형범함수는 내적 $\langle \cdot, y\rangle$로 유일하게 표현된다(**Riesz 표현정리**).
- **스펙트럼 정리:** 유한차원 대칭행렬이 직교대각화되듯, Hilbert 공간의 **콤팩트 자기수반 작용소**는 고유벡터들로 이루어진 정규직교기저로 완벽히 대각화된다.`,
    concept: M`
**노름공간, Banach 공간과 유계선형작용소.** 벡터공간 $X$ ($\mathbb K=\mathbb R$ 또는 $\mathbb C$) 위 노름 $\|\cdot\|$에 대해 완비이면 **Banach 공간**이라 한다.
노름공간 $X,Y$ 사이의 선형사상 $T:X\to Y$에 대해 "연속 $\iff$ 원점에서 연속 $\iff$ 유계"이며, **작용소 노름**은
$$\|T\| = \sup_{\|x\|_X\le 1}\|Tx\|_Y = \sup_{x\ne 0}\frac{\|Tx\|_Y}{\|x\|_X} < \infty.$$
유계선형작용소 전체 $\mathcal B(X,Y)$는 작용소 노름에 대해 노름공간이며, $Y$가 Banach 공간이면 $\mathcal B(X,Y)$도 Banach 공간이다. 특히 **쌍대공간(Dual Space)** $X^*:=\mathcal B(X,\mathbb K)$는 항상 Banach 공간이다.

**함수해석학의 3대 핵심 정리.**
1. **Hahn-Banach 정리:**
   - *(해석적 실수 버전)* 실벡터공간 $X$ 위 부분선형범함수 $p$ ($p(x+y)\le p(x)+p(y)$, $p(\alpha x)=\alpha p(x)$ for $\alpha\ge 0$)와 부분공간 $M\subset X$ 위 선형범함수 $f_0$가 $f_0(x)\le p(x)$ ($x\in M$)를 만족하면, $f|_M=f_0$이고 모든 $x\in X$에서 $f(x)\le p(x)$인 선형확장 $f:X\to\mathbb R$이 존재한다.
   - *(노름공간 버전)* $M\subset X$ 위 유계선형범함수 $f_0\in M^*$는 $\|f\|_{X^*}=\|f_0\|_{M^*}$을 보존하는 $f\in X^*$로 확장된다. 따름정리로 $X^*$는 $X$의 점을 분리하며 $\|x\|=\max_{\|f\|\le 1}|f(x)|$, 표준매장 $J:X\to X^{**}$는 등거리 단사다.
2. **균등유계원리 (Banach-Steinhaus 정리):** $X$가 **Banach 공간**, $Y$가 노름공간이고 $\mathcal F\subset\mathcal B(X,Y)$가 점별유계(모든 $x\in X$에 대해 $\sup_{T\in\mathcal F}\|Tx\|_Y<\infty$)이면, 균등유계 $\sup_{T\in\mathcal F}\|T\|<\infty$이다.
3. **열린사상정리(OMT)·역작용소정리·닫힌그래프정리(CGT):** $X,Y$가 **Banach 공간**일 때:
   - *(열린사상정리)* $T\in\mathcal B(X,Y)$가 전사이면 $T$는 열린사상이다($T(B_X(0,1))\supset B_Y(0,r)$).
   - *(역작용소정리)* $T\in\mathcal B(X,Y)$가 전단사이면 $T^{-1}\in\mathcal B(Y,X)$도 유계다.
   - *(닫힌그래프정리)* 선형사상 $T:X\to Y$의 그래프 $\Gamma(T)=\{(x,Tx):x\in X\}$가 $X\times Y$에서 닫혀 있으면($x_n\to x$이고 $Tx_n\to y\implies Tx=y$) $T$는 유계다.

**Hilbert 공간의 기하와 Riesz 표현정리.** 내적 $\langle\cdot,\cdot\rangle$으로 유도된 노름 $\|x\|=\sqrt{\langle x,x\rangle}$에 대해 완비인 공간을 **Hilbert 공간** $H$라 한다.
- **Cauchy-Schwarz 부등식:** $|\langle x,y\rangle|\le\|x\|\|y\|$.
- **평행사변형 법칙:** $\|x+y\|^2+\|x-y\|^2=2(\|x\|^2+\|y\|^2)$ (노름이 내적에서 유도될 필요충분조건).
- **최근접점과 직교분해:** 비어 있지 않은 닫힌 볼록집합 $C\subset H$에는 각 $x\in H$에서 가장 가까운 점이 유일하게 존재한다. 특히 닫힌 부분공간 $M\subset H$에 대해 $H=M\oplus M^\perp$이고 직교정사영 $P_M:H\to M$이 정의된다.
- **Riesz 표현정리:** 모든 $\Lambda\in H^*$에 대해 유일한 $y\in H$가 존재하여 $\Lambda(x)=\langle x,y\rangle$이고 $\|\Lambda\|=\|y\|$이다.
- **정규직교기저(ONB):** 정규직교계 $\{e_\alpha\}$에 대해 **Bessel 부등식** $\sum_\alpha |\langle x,e_\alpha\rangle|^2\le\|x\|^2$이 성립한다. $\{e_\alpha\}$가 극대(완전)일 때 **Parseval 항등식** $\|x\|^2=\sum_\alpha |\langle x,e_\alpha\rangle|^2$과 푸리에 전개 $x=\sum_\alpha \langle x,e_\alpha\rangle e_\alpha$가 성립한다.

**수반작용소와 콤팩트 자기수반 작용소의 스펙트럼 정리.** $T\in\mathcal B(H)$의 **수반작용소(Adjoint)** $T^*\in\mathcal B(H)$는 $\langle Tx,y\rangle=\langle x,T^*y\rangle$로 유일하게 정의된다($\|T^*\|=\|T\|$, $\|T^*T\|=\|T\|^2$). $T=T^*$이면 **자기수반(Self-Adjoint)**이라 한다. 유계집합을 상대콤팩트 집합으로 보내는 작용소를 **콤팩트 작용소**라 한다.
- **스펙트럼 정리 (Hilbert-Schmidt):** $H$ 위의 콤팩트 자기수반 작용소 $T$에 대해, $0$이 아닌 고유값들은 실수이며 많아야 가산 개(무한하면 $0$으로 수렴), 각 $0$이 아닌 고유값의 고유공간은 유한차원이고 서로 다른 고유값의 고유공간은 직교한다. 또한 $H$는 $T$의 고유벡터들로 이루어진 정규직교기저를 가지며, 모든 $x\in H$에 대해
  $$Tx = \sum_k \lambda_k \langle x, e_k\rangle e_k.$$
`,
    proofs: [
      {
        title: 'Hahn-Banach 정리 (실수 해석적 버전)',
        statement: M`실벡터공간 $X$ 위의 부분선형범함수 $p$와 부분공간 $M\subset X$ 위 선형범함수 $f_0$가 $f_0\le p$ on $M$을 만족하면, $f|_M=f_0$이고 $f\le p$ on $X$인 선형확장 $f:X\to\mathbb R$이 존재한다.`,
        proof: M`
**1단계 (1차원 확장).** $M\subsetneq X$이고 $x_0\in X\setminus M$이라 하자. $M_1=M+\mathbb R x_0$ 위로 $f_1(m+tx_0)=f_0(m)+tc$ ($c\in\mathbb R$)가 $f_1\le p$를 만족하도록 상수 $c$를 선택한다.
임의의 $m_1,m_2\in M$에 대해
$$f_0(m_1)+f_0(m_2)=f_0(m_1+m_2)\le p(m_1+m_2) = p((m_1-x_0)+(m_2+x_0)) \le p(m_1-x_0)+p(m_2+x_0).$$
이항하면 $f_0(m_1)-p(m_1-x_0) \le p(m_2+x_0)-f_0(m_2)$이다. 좌변은 $m_1$에만, 우변은 $m_2$에만 의존하므로
$$A:=\sup_{m_1\in M}(f_0(m_1)-p(m_1-x_0)) \le \inf_{m_2\in M}(p(m_2+x_0)-f_0(m_2))=:B.$$
따라서 $A\le c\le B$인 실수 $c$를 고를 수 있다. 이제 $f_1(m+tx_0)\le p(m+tx_0)$을 확인하자:
- $t>0$: $c\le p(\frac mt+x_0)-f_0(\frac mt)$에 $t$를 곱하면 $f_0(m)+tc\le p(m+tx_0)$.
- $t<0$: $s=-t>0$이라 두면 $f_0(\frac ms)-p(\frac ms-x_0)\le c$에 $s$를 곱해 정리하면 $f_0(m)-sc\le p(m-sx_0)$, 즉 $f_0(m)+tc\le p(m+tx_0)$.
- $t=0$: 가정에 의해 자명.

**2단계 (Zorn 보조정리로 전체 확장).** 순서쌍 $(N,g)$ ($M\subset N\subset X$ 부분공간, $g:N\to\mathbb R$ 선형, $g|_M=f_0$, $g\le p$ on $N$)들의 집합 $\mathcal E$에 포함순서 $(N_1,g_1)\preceq(N_2,g_2) \iff N_1\subset N_2\text{ 및 }g_2|_{N_1}=g_1$을 준다.
$(M,f_0)\in\mathcal E$이므로 $\mathcal E\ne\varnothing$이고, 임의의 사슬 $\{(N_\alpha,g_\alpha)\}$의 합집합 $\bigcup N_\alpha$와 자연스러운 결합함수 $g$가 상계가 된다.
Zorn 보조정리에 의해 극대원소 $(N^*,f)\in\mathcal E$가 존재한다. 만약 $N^*\subsetneq X$이면 1단계에 의해 진확장이 가능하여 극대성에 모순이므로 $N^*=X$이다.`,
      },
      {
        title: '균등유계원리 (Banach-Steinhaus 정리)',
        statement: M`$X$가 Banach 공간, $Y$가 노름공간이고 $\mathcal F\subset\mathcal B(X,Y)$가 모든 $x\in X$에 대해 $\sup_{T\in\mathcal F}\|Tx\|_Y<\infty$를 만족하면 $\sup_{T\in\mathcal F}\|T\|<\infty$이다.`,
        proof: M`
각 $n\in\mathbb N$에 대해 집합
$$E_n = \{x\in X : \sup_{T\in\mathcal F}\|Tx\|_Y \le n\} = \bigcap_{T\in\mathcal F} \{x\in X : \|Tx\|_Y \le n\}$$
을 정의하자. 각 $T\in\mathcal F$가 연속이므로 $\{x:\|Tx\|_Y\le n\}$은 닫힌집합이고, 따라서 임의의 교집합 $E_n$도 닫힌집합이다.
점별유계 가정에 의해 모든 $x\in X$는 어떤 $n\ge\sup_{T\in\mathcal F}\|Tx\|_Y$에 대해 $x\in E_n$이므로
$$X = \bigcup_{n=1}^\infty E_n.$$

$X$가 완비거리공간(Banach 공간)이므로 **Baire 범주 정리**에 의해 적어도 하나의 $E_{n_0}$는 비어 있지 않은 내부를 가져야 한다. 즉 어떤 중심 $x_0\in X$와 반지름 $r>0$이 존재하여 닫힌공 $\overline{B}(x_0,r)\subset E_{n_0}$이다.
따라서 $\|z\|\le r$인 모든 $z\in X$와 모든 $T\in\mathcal F$에 대해 $x_0+z\in E_{n_0}$이므로 $\|T(x_0+z)\|_Y\le n_0$이며, $x_0\in E_{n_0}$이므로 $\|Tx_0\|_Y\le n_0$이다.
삼각부등식에 의해 $\|z\|\le r$일 때
$$\|Tz\|_Y = \|T(x_0+z) - Tx_0\|_Y \le \|T(x_0+z)\|_Y + \|Tx_0\|_Y \le 2n_0.$$
임의의 단위벡터 $\|u\|\le 1$에 대해 $z=ru$를 대입하면 $\|Tu\|_Y = \frac1r\|T(ru)\|_Y \le \frac{2n_0}{r}$이다.
따라서 모든 $T\in\mathcal F$에 대해 $\|T\|\le \dfrac{2n_0}{r}$, 즉 $\sup_{T\in\mathcal F}\|T\|<\infty$이다.`,
      },
      {
        title: '열린사상정리 (Open Mapping Theorem)',
        statement: M`$X,Y$가 Banach 공간이고 $T\in\mathcal B(X,Y)$가 전사이면 $T$는 열린사상이다. 특히 $T$가 전단사이면 $T^{-1}\in\mathcal B(Y,X)$이다.`,
        proof: M`
$B_X=B_X(0,1)$, $B_Y=B_Y(0,1)$이라 표기하자. 선형성에 의해 어떤 $r>0$에 대해 $rB_Y\subset T(B_X)$임만 보이면 충분하다(임의의 열린집합 $U$의 내점 $x_0$에 대해 $x_0+\varepsilon B_X\subset U \implies Tx_0+\varepsilon r B_Y\subset T(U)$).

**1단계 (Baire 범주 정리로 $\overline{T(B_X)}$의 내점 확보).** $T$가 전사이므로 $Y=T(X)=\bigcup_{n=1}^\infty T(nB_X)=\bigcup_{n=1}^\infty \overline{T(nB_X)}$이다.
$Y$가 Banach 공간이므로 Baire 범주 정리에 의해 어떤 $n_0$에 대해 $\overline{T(n_0B_X)}$가 내점을 가지며, 스케일링으로 $\overline{T(B_X)}$가 어떤 공 $y_0+\delta B_Y$ ($\delta>0$)를 포함한다.
대칭성과 볼록성을 이용하자: 임의의 $y\in\delta B_Y$에 대해 $y_0+y\in\overline{T(B_X)}$이고 $y_0\in\overline{T(B_X)}$이므로
$$y = (y_0+y)-y_0 \in \overline{T(B_X)}-\overline{T(B_X)} \subset \overline{T(2B_X)}.$$
양변을 $2$로 나누고 $r:=\delta/2>0$이라 두면 $rB_Y\subset \overline{T(B_X)}$, 즉 스케일링으로 모든 $k\ge 0$에 대해
$$2^{-k}r B_Y \subset \overline{T(2^{-k}B_X)}.$$

**2단계 (폐포 벗겨내기 — $X$의 완비성 사용).** 이제 $rB_Y\subset T(2B_X)$ (즉 $\frac r2 B_Y\subset T(B_X)$)임을 보인다.
임의의 $y\in rB_Y$를 잡자.
- $y\in\overline{T(B_X)}$이므로 $\|x_1\|<1$인 $x_1\in X$를 골라 $\|y-Tx_1\| < \frac r2$이 되게 한다.
- $y-Tx_1\in \frac r2 B_Y\subset \overline{T(\frac12 B_X)}$이므로 $\|x_2\|<\frac12$인 $x_2\in X$를 골라 $\|y-Tx_1-Tx_2\| < \frac r4$이 되게 한다.
- 귀납적으로 $\|x_k\|<2^{-(k-1)}$이고 $\left\|y-\sum_{j=1}^k Tx_j\right\| < 2^{-k}r$인 수열 $\{x_k\}$를 얻는다.

$\sum_{k=1}^\infty \|x_k\| < \sum_{k=1}^\infty 2^{-(k-1)} = 2 < \infty$이고 $X$가 **Banach 공간**이므로 급수 $x:=\sum_{k=1}^\infty x_k$가 $X$에서 수렴하며 $\|x\|<2$ (즉 $x\in 2B_X$)이다.
$T$가 연속이므로 $Tx = \lim_{k\to\infty}\sum_{j=1}^k Tx_j = y$이다. 따라서 $rB_Y\subset T(2B_X)$, 즉 $\frac r2 B_Y\subset T(B_X)$이다.`,
      },
      {
        title: 'Hilbert 공간의 직교분해와 Riesz 표현정리',
        statement: M`Hilbert 공간 $H$의 닫힌 부분공간 $M$에 대해 $H=M\oplus M^\perp$이며, 모든 $\Lambda\in H^*$에 대해 유일한 $y\in H$가 존재하여 모든 $x\in H$에서 $\Lambda(x)=\langle x,y\rangle$이고 $\|\Lambda\|=\|y\|$이다.`,
        proof: M`
**1단계 (최근접점 정리).** 비어 있지 않은 닫힌 볼록집합 $C\subset H$와 $x\in H$에 대해 $d=\inf_{z\in C}\|x-z\|$라 하자. $\|x-z_n\|\to d$인 수열 $\{z_n\}\subset C$에 대해 볼록성으로 $\frac{z_n+z_m}{2}\in C$이므로 $\|x-\frac{z_n+z_m}{2}\|\ge d$이다.
평행사변형 법칙을 $u=x-z_n$, $v=x-z_m$에 적용하면
$$\|z_n-z_m\|^2 = \|u-v\|^2 = 2\|u\|^2+2\|v\|^2 - 4\left\|\frac{u+v}{2}\right\|^2 \le 2\|x-z_n\|^2 + 2\|x-z_m\|^2 - 4d^2 \to 0.$$
$H$가 완비이고 $C$가 닫혀 있으므로 $z_n\to z_0\in C$이고 $\|x-z_0\|=d$이다(유일성도 같은 평행사변형 법칙으로 $d^2$에서 즉시 나온다).

**2단계 (직교분해 $H=M\oplus M^\perp$).** 닫힌 부분공간 $M$에 대해 $x\in H$의 최근접점을 $z_0\in M$이라 두고 $w=x-z_0$라 하자. 임의의 $m\in M$과 $t\in\mathbb K$에 대해 $z_0+tm\in M$이므로
$$\|w\|^2 \le \|w-tm\|^2 = \|w\|^2 - 2\operatorname{Re}(\bar t\langle w,m\rangle) + |t|^2\|m\|^2.$$
$t=\varepsilon\langle w,m\rangle$ ($\varepsilon>0$ 아주 작음)을 대입하면 $-2\varepsilon|\langle w,m\rangle|^2 + \varepsilon^2|\langle w,m\rangle|^2\|m\|^2 \ge 0$, 즉 $\langle w,m\rangle=0$이다. 따라서 $w\in M^\perp$이고 $x=z_0+w\in M+M^\perp$이다. $M\cap M^\perp=\{0\}$이므로 $H=M\oplus M^\perp$.

**3단계 (Riesz 표현정리).** $\Lambda\in H^*$가 $\Lambda=0$이면 $y=0$이다. $\Lambda\ne 0$이라 하자. $M=\ker\Lambda$는 연속성으로 닫힌 진부분공간이므로 2단계에 의해 $0$이 아닌 $z\in M^\perp$가 존재하며 $\Lambda(z)\ne 0$이다.
임의의 $x\in H$에 대해 벡터 $x - \dfrac{\Lambda(x)}{\Lambda(z)}z$는 $\ker\Lambda=M$에 속하므로 $z\in M^\perp$와 직교한다:
$$0 = \left\langle x - \frac{\Lambda(x)}{\Lambda(z)}z,\, z\right\rangle = \langle x,z\rangle - \frac{\Lambda(x)}{\Lambda(z)}\|z\|^2 \implies \Lambda(x) = \left\langle x,\, \frac{\overline{\Lambda(z)}}{\|z\|^2}z\right\rangle.$$
$y:=\dfrac{\overline{\Lambda(z)}}{\|z\|^2}z\in H$로 두면 $\Lambda(x)=\langle x,y\rangle$이다.
유일성: $\langle x,y_1\rangle=\langle x,y_2\rangle$ ($\forall x$)이면 $x=y_1-y_2$를 대입해 $\|y_1-y_2\|^2=0$, 즉 $y_1=y_2$.
노름: Cauchy-Schwarz로 $|\Lambda(x)|\le\|y\|\|x\|\implies\|\Lambda\|\le\|y\|$, 그리고 $x=y$를 대입해 $\Lambda(y)=\|y\|^2\implies\|\Lambda\|\ge\|y\|$.`,
      },
    ],
    examples: [
      {
        title: '대표적인 유계선형작용소의 작용소 노름 계산 (곱셈·적분작용소)',
        problem: M`(1) $g\in L^\infty[0,1]$에 대해 $L^2[0,1]$ 위 곱셈작용소 $(M_g f)(x)=g(x)f(x)$의 노름 $\|M_g\|$를 구하여라. (2) $C[0,1]$ (균등노름 $\|\cdot\|_\infty$) 위 적분작용소 $(Tf)(x)=\int_0^x f(t)\,dt$의 노름 $\|T\|$를 구하여라.`,
        solution: M`
(1) **곱셈작용소 $\|M_g\|=\|g\|_\infty$:**
임의의 $f\in L^2[0,1]$에 대해 $\|M_g f\|_2^2 = \int_0^1 |g(x)f(x)|^2\,dx \le \|g\|_\infty^2 \|f\|_2^2$이므로 $\|M_g\|\le\|g\|_\infty$이다.
반대로 임의의 $\varepsilon>0$에 대해 $E=\{x\in[0,1]: |g(x)|\ge \|g\|_\infty-\varepsilon\}$는 $m(E)>0$이다. $f=\chi_E/\sqrt{m(E)}$라 두면 $\|f\|_2=1$이고
$$\|M_g f\|_2 = \left(\frac{1}{m(E)}\int_E |g(x)|^2\,dx\right)^{1/2} \ge \|g\|_\infty - \varepsilon.$$
$\varepsilon\to 0^+$를 취하면 $\|M_g\|\ge\|g\|_\infty$, 따라서 $\|M_g\|=\|g\|_\infty$이다.

(2) **적분작용소 $\|T\|=1$:**
임의의 $f\in C[0,1]$과 $x\in[0,1]$에 대해 $|(Tf)(x)|=\left|\int_0^x f(t)\,dt\right|\le \int_0^x \|f\|_\infty\,dt = x\|f\|_\infty \le \|f\|_\infty$이므로 $\|Tf\|_\infty\le\|f\|_\infty$, 즉 $\|T\|\le 1$이다.
상수함수 $f_0\equiv 1$은 $\|f_0\|_\infty=1$이고 $(Tf_0)(x)=x$이므로 $\|Tf_0\|_\infty=1$이다. 따라서 $\|T\|=1$이다.`,
      },
      {
        title: M`평행사변형 법칙 판정: $L^p[0,1]$은 $p=2$일 때만 Hilbert 공간이다`,
        problem: M`$1\le p\le\infty$이고 $p\ne 2$일 때 $L^p[0,1]$의 노름 $\|\cdot\|_p$가 어떤 내적으로부터도 유도될 수 없음을 평행사변형 법칙으로 보여라.`,
        solution: M`
서로소 지지집합을 갖는 두 함수 $f=\chi_{[0,1/2]}$, $g=\chi_{[1/2,1]}$을 택하자.
그러면 $f+g=\chi_{[0,1]}$이고 $f-g=\chi_{[0,1/2]}-\chi_{[1/2,1]}$이므로 $|f+g|=|f-g|=1$ (a.e.)이다.
- **$1\le p<\infty$:** $\|f\|_p = \|g\|_p = 2^{-1/p}$이고 $\|f+g\|_p = \|f-g\|_p = 1$이다.
  평행사변형 법칙의 좌변과 우변은 각각
  $$\|f+g\|_p^2 + \|f-g\|_p^2 = 1 + 1 = 2,\qquad 2(\|f\|_p^2+\|g\|_p^2) = 4\cdot 2^{-2/p} = 2^{2-2/p}.$$
  $2 = 2^{2-2/p} \iff 1 = 2 - \frac2p \iff p=2$이다. 따라서 $p\ne 2$이면 평행사변형 법칙이 깨진다.
- **$p=\infty$:** $\|f\|_\infty=\|g\|_\infty=1$, $\|f+g\|_\infty=\|f-g\|_\infty=1$이므로 좌변은 $2$, 우변은 $4$로 다르다.
따라서 $L^p[0,1]$은 $p=2$일 때만 Hilbert 공간이다.`,
      },
      {
        title: '콤팩트 자기수반 적분작용소의 스펙트럼 전개',
        problem: M`$H=L^2[0,\pi]$ 위에서 대칭 핵 $K(x,y)=\min(x,y)-\dfrac{xy}{\pi}$로 정의된 적분작용소 $(Tf)(x)=\displaystyle\int_0^\pi K(x,y)f(y)\,dy$가 자기수반이고 콤팩트임을 설명하고, 고유값과 정규직교 고유기저를 구하여라.`,
        solution: M`
$K(x,y)=K(y,x)\in\mathbb R$이고 $K\in L^2([0,\pi]^2)$ (Hilbert-Schmidt 핵)이므로 $T$는 콤팩트 자기수반 작용소다.
실제로 $u=Tf$는 경계값 문제 $-u''(x)=f(x)$, $u(0)=u(\pi)=0$의 유일한 해(Green 함수 적분표현)이다.
따라서 $Tf=\lambda f$ ($\lambda\ne 0$)는
$$-f''(x) = \frac{1}{\lambda}f(x),\qquad f(0)=f(\pi)=0$$
과 동치다. $\frac{1}{\lambda}=\omega^2>0$이라 두면 일반해는 $A\cos(\omega x)+B\sin(\omega x)$이고 $f(0)=0\implies A=0$, $f(\pi)=0\implies \omega=n\in\mathbb N$이다.

따라서 고유값과 정규직교 고유함수열은
$$\lambda_n = \frac{1}{n^2},\qquad e_n(x)=\sqrt{\frac{2}{\pi}}\sin(nx)\qquad (n=1,2,3,\dots)$$
이다. 스펙트럼 정리에 의해 $\lambda_n\to 0$이고 $\{e_n\}_{n=1}^\infty$는 $L^2[0,\pi]$의 정규직교기저(푸리에 사인 급수!)를 이루며, 모든 $f\in L^2[0,\pi]$에 대해 $Tf = \sum_{n=1}^\infty \frac{1}{n^2}\langle f,e_n\rangle e_n$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`유계선형작용소의 노름 계산 ($\ell^2$ 가중 이동작용소)`,
        problem: M`Hilbert 공간 $\ell^2(\mathbb N)$ 위 선형작용소 $T(x_1,x_2,x_3,\dots)=\left(0,\, x_1,\, \frac12 x_2,\, \frac13 x_3,\,\dots\right)$의 작용소 노름 $\|T\|$와 수반작용소 $T^*$의 명시적 식을 구하여라.`,
        answer: M`$\|T\|=1$, $T^*(y_1,y_2,y_3,\dots)=\left(y_2,\,\frac12 y_3,\,\frac13 y_4,\,\dots\right)$`,
        solution: M`
임의의 $x=(x_n)\in\ell^2$에 대해
$$\|Tx\|_2^2 = \sum_{n=1}^\infty \left|\frac{x_n}{n}\right|^2 \le \sum_{n=1}^\infty |x_n|^2 = \|x\|_2^2$$
이므로 $\|T\|\le 1$이다. 기저벡터 $e_1=(1,0,0,\dots)$을 대입하면 $\|Te_1\|_2=\|(0,1,0,\dots)\|_2=1=\|e_1\|_2$이므로 $\|T\|=1$이다.
수반작용소 $T^*$는 $\langle Tx,y\rangle = \sum_{n=1}^\infty \frac{x_n}{n}\overline{y_{n+1}} = \sum_{n=1}^\infty x_n \overline{\left(\frac{y_{n+1}}{n}\right)} = \langle x, T^*y\rangle$로부터
$$T^*(y_1,y_2,y_3,\dots) = \left(y_2,\,\frac12 y_3,\,\frac13 y_4,\,\dots\right).$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '선형작용소의 유계성과 연속성의 동치성',
        problem: M`노름공간 $X,Y$ 사이의 선형사상 $T:X\to Y$에 대해 다음 세 조건이 동치임을 증명하여라: (1) $T$가 $X$ 전체에서 연속, (2) $T$가 원점 $0$에서 연속, (3) $T$가 유계($\exists C\ge 0,\ \|Tx\|_Y\le C\|x\|_X$).`,
        solution: M`
$(1)\implies(2)$는 자명하다.
$(2)\implies(3)$: $T$가 $0$에서 연속이고 $T(0)=0$이므로 $\varepsilon=1$에 대해 $\delta>0$이 존재하여 $\|z\|_X\le\delta \implies \|Tz\|_Y\le 1$이다. 임의의 $x\ne 0$에 대해 $z=\frac{\delta}{\|x\|_X}x$는 $\|z\|_X=\delta$이므로 $\left\|T\!\left(\frac{\delta}{\|x\|_X}x\right)\right\|_Y\le 1$, 즉 $\|Tx\|_Y \le \frac{1}{\delta}\|x\|_X$이다($x=0$은 자명). 따라서 $C=\frac1\delta$로 유계다.
$(3)\implies(1)$: 임의의 $x,x_0\in X$에 대해 $\|Tx-Tx_0\|_Y=\|T(x-x_0)\|_Y\le C\|x-x_0\|_X$이므로 $T$는 립시츠 연속(따라서 전체에서 균등연속)이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: 'Bessel 부등식과 정규직교계의 피타고라스 전개',
        problem: M`Hilbert 공간 $H$의 정규직교열 $\{e_n\}_{n=1}^\infty$과 임의의 $x\in H$에 대해 Bessel 부등식 $\displaystyle\sum_{n=1}^\infty |\langle x,e_n\rangle|^2 \le \|x\|^2$을 증명하고, $\sum_{n=1}^\infty c_n e_n$이 수렴할 필요충분조건이 $\sum_{n=1}^\infty |c_n|^2<\infty$임을 보여라.`,
        solution: M`
**1단계 (Bessel 부등식).** 임의의 $N\in\mathbb N$에 대해 $s_N=\sum_{n=1}^N \langle x,e_n\rangle e_n$이라 두면 각 $1\le k\le N$에 대해 $\langle x-s_N, e_k\rangle = \langle x,e_k\rangle - \langle x,e_k\rangle = 0$이므로 $x-s_N \perp s_N$이다.
피타고라스 정리에 의해
$$\|x\|^2 = \|x-s_N\|^2 + \|s_N\|^2 = \|x-s_N\|^2 + \sum_{n=1}^N |\langle x,e_n\rangle|^2 \ge \sum_{n=1}^N |\langle x,e_n\rangle|^2.$$
$N\to\infty$를 취하면 $\sum_{n=1}^\infty |\langle x,e_n\rangle|^2 \le \|x\|^2$이다.

**2단계 (급수 수렴 판정).** 부분합 $S_N=\sum_{n=1}^N c_n e_n$에 대해 $M<N$일 때 정규직교성으로
$$\|S_N - S_M\|^2 = \left\|\sum_{n=M+1}^N c_n e_n\right\|^2 = \sum_{n=M+1}^N |c_n|^2.$$
$H$가 완비이므로 $\{S_N\}$이 $H$에서 수렴 $\iff$ $\{S_N\}$이 코시 수열 $\iff$ $\sum_{n=1}^\infty |c_n|^2 < \infty$이다.`,
      },
      {
        difficulty: 1,
        title: '닫힌 부분공간으로의 정사영과 최소거리 계산',
        problem: M`실 Hilbert 공간 $L^2[-1,1]$에서 일차다항식 부분공간 $M=\operatorname{span}\{1,x\}$로의 함수 $f(x)=x^2$의 직교정사영 $P_M f$와 최단거리 $\min_{p\in M}\|x^2-p\|_2$를 구하여라.`,
        answer: M`$P_M(x^2)=\dfrac13$, $\min_{p\in M}\|x^2-p\|_2 = \dfrac{2\sqrt{2}}{3\sqrt{5}}=\dfrac{2\sqrt{10}}{15}$`,
        solution: M`
기저 $\{1,x\}$는 이미 서로 직교한다($\int_{-1}^1 1\cdot x\,dx=0$). 정규화하면 $e_0(x)=\frac{1}{\sqrt 2}$, $e_1(x)=\sqrt{\frac32}x$이다.
직교정사영은
$$P_M(x^2) = \frac{\langle x^2,1\rangle}{\|1\|_2^2}\cdot 1 + \frac{\langle x^2,x\rangle}{\|x\|_2^2}\cdot x = \frac{2/3}{2}\cdot 1 + \frac{0}{2/3}\cdot x = \frac13.$$
최단거리는 $\|x^2-\frac13\|_2$:
$$\|x^2-\tfrac13\|_2^2 = \int_{-1}^1 \left(x^4-\frac23 x^2+\frac19\right)dx = 2\left(\frac15-\frac29+\frac19\right) = 2\left(\frac15-\frac19\right) = \frac{8}{45}.$$
따라서 최단거리는 $\sqrt{\dfrac{8}{45}}=\dfrac{2\sqrt{10}}{15}$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: 'Hahn-Banach 정리의 핵심 따름정리 (점 분리와 이중쌍대 매장)',
        problem: M`노름공간 $X$와 임의의 $0\ne x_0\in X$에 대해, $\|f\|_{X^*}=1$이고 $f(x_0)=\|x_0\|$을 만족하는 $f\in X^*$가 존재함을 Hahn-Banach 정리로 증명하고, 이로부터 표준사상 $J:X\to X^{**}$ ($(Jx)(f)=f(x)$)가 등거리 단사임을 보여라.`,
        solution: M`
**1단계 (노름 달성 범함수 존재).** 1차원 부분공간 $M=\operatorname{span}\{x_0\}$ 위에서 $f_0(\alpha x_0)=\alpha\|x_0\|$을 정의하면 $f_0$는 선형이고 $|f_0(\alpha x_0)|=|\alpha|\|x_0\|=\|\alpha x_0\|$이므로 $\|f_0\|_{M^*}=1$이다.
노름공간 버전 Hahn-Banach 정리에 의해 $f|_M=f_0$이고 $\|f\|_{X^*}=\|f_0\|_{M^*}=1$인 $f\in X^*$가 존재하며, $f(x_0)=f_0(x_0)=\|x_0\|$이다.

**2단계 (표준매장 $J:X\to X^{**}$의 등거리성).** 임의의 $x\in X$와 $f\in X^*$에 대해 $|(Jx)(f)|=|f(x)|\le\|f\|_{X^*}\|x\|_X$이므로 $\|Jx\|_{X^{**}}\le\|x\|_X$이다.
반대로 $x\ne 0$에 대해 1단계의 $f\in X^*$ ($\|f\|=1$, $f(x)=\|x\|$)를 택하면
$$\|Jx\|_{X^{**}} = \sup_{\|g\|\le 1}|g(x)| \ge |f(x)| = \|x\|_X.$$
따라서 모든 $x\in X$에 대해 $\|Jx\|_{X^{**}}=\|x\|_X$이므로 $J$는 등거리 선형단사다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '닫힌그래프 정리 (열린사상정리로부터 도출)',
        problem: M`$X,Y$가 Banach 공간이고 선형사상 $T:X\to Y$의 그래프 $\Gamma(T)=\{(x,Tx):x\in X\}$가 $X\times Y$ (노름 $\|(x,y)\|=\|x\|_X+\|y\|_Y$)에서 닫혀 있으면 $T\in\mathcal B(X,Y)$임을 열린사상정리(역작용소정리)를 이용해 증명하여라.`,
        solution: M`
$X,Y$가 Banach 공간이므로 곱공간 $X\times Y$도 노름 $\|(x,y)\|=\|x\|_X+\|y\|_Y$에 대해 Banach 공간이다.
$\Gamma(T)$가 $X\times Y$의 닫힌 부분공간이므로 $\Gamma(T)$ 자체도 Banach 공간이다.
이제 두 사영 사상
$$\pi_1:\Gamma(T)\to X,\quad \pi_1(x,Tx)=x,\qquad \pi_2:\Gamma(T)\to Y,\quad \pi_2(x,Tx)=Tx$$
을 생각하자. 둘 다 선형이고 $\|\pi_1(x,Tx)\|_X=\|x\|_X\le \|(x,Tx)\|$, $\|\pi_2(x,Tx)\|_Y=\|Tx\|_Y\le\|(x,Tx)\|$이므로 유계다.

특히 $\pi_1:\Gamma(T)\to X$는 **전단사 유계선형작용소**이므로(각 $x\in X$에 대해 $(x,Tx)\in\Gamma(T)$가 유일), 역작용소정리(열린사상정리의 따름정리)에 의해 역작용소 $\pi_1^{-1}:X\to\Gamma(T)$, $x\mapsto(x,Tx)$도 유계다.
따라서 합성 $T = \pi_2\circ\pi_1^{-1}:X\to Y$는 두 유계선형작용소의 합성이므로 유계다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '비유계이지만 그래프가 닫힌 작용소: 미분작용소',
        problem: M`Banach 공간 $X=C[0,1]$ (균등노름 $\|\cdot\|_\infty$)의 조밀 부분공간 $D=C^1[0,1]$ 위에 정의된 미분작용소 $T:D\to C[0,1]$, $Tf=f'$가 (1) 비유계임을 보이고, (2) 그래프 $\Gamma(T)$가 $C[0,1]\times C[0,1]$에서 닫혀 있음을 증명하여라. 왜 닫힌그래프 정리와 모순되지 않는가?`,
        solution: M`
(1) **비유계:** $f_n(x)=x^n\in C^1[0,1]$이라 하면 $\|f_n\|_\infty=1$이지만 $Tf_n(x)=nx^{n-1}$이므로 $\|Tf_n\|_\infty=n\to\infty$. 따라서 $T$는 비유계다.

(2) **닫힌그래프:** $f_n\in C^1[0,1]$이 $f_n\to f$ in $C[0,1]$ (균등수렴)이고 동시에 $f_n'\to g$ in $C[0,1]$ (균등수렴)이라 하자.
미적분학의 기본정리에 의해 모든 $x\in[0,1]$에 대해 $f_n(x)=f_n(0)+\int_0^x f_n'(t)\,dt$이다.
$n\to\infty$를 취하면 균등수렴으로 극한과 적분이 교환되어 $f(x)=f(0)+\int_0^x g(t)\,dt$이다.
$g\in C[0,1]$이므로 $f\in C^1[0,1]=D$이고 $f'=g$, 즉 $(f,g)=(f,Tf)\in\Gamma(T)$이다. 따라서 $\Gamma(T)$는 닫혀 있다.

**모순되지 않는 이유:** 닫힌그래프 정리는 정의역 $D$ 자체가 **Banach 공간(완비)**일 것을 요구한다. 그러나 $D=C^1[0,1]$은 균등노름 $\|\cdot\|_\infty$에 대해 완비가 아니다(닫힌 부분공간이 아님).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`수반작용소 $T^*$의 기본 성질과 $C^*$-항등식`,
        problem: M`Hilbert 공간 $H$ 위의 유계선형작용소 $T\in\mathcal B(H)$에 대해 다음을 증명하여라: (1) $\|T^*\|=\|T\|$, (2) $\|T^*T\|=\|T\|^2$, (3) $\ker(T^*)=(\operatorname{im} T)^\perp$.`,
        solution: M`
(1) 임의의 $x,y\in H$에 대해 $|\langle T^*y,x\rangle|=|\langle y,Tx\rangle|\le \|y\|\|T\|\|x\|$. $x=T^*y$를 대입하면 $\|T^*y\|^2\le\|T\|\|y\|\|T^*y\|$, 즉 $\|T^*y\|\le\|T\|\|y\|$이므로 $\|T^*\|\le\|T\|$. $T^{**}=T$이므로 반대로 $\|T\|=\|T^{**}\|\le\|T^*\|$, 따라서 $\|T^*\|=\|T\|$.

(2) 작용소 노름의 부분곱셈성과 (1)에 의해 $\|T^*T\|\le\|T^*\|\|T\|=\|T\|^2$.
반대 부등식을 위해 임의의 $x\in H$에 대해
$$\|Tx\|^2 = \langle Tx,Tx\rangle = \langle T^*Tx, x\rangle \le \|T^*Tx\|\|x\| \le \|T^*T\|\|x\|^2.$$
$\|x\|\le 1$에 대해 상한을 취하면 $\|T\|^2\le\|T^*T\|$. 따라서 $\|T^*T\|=\|T\|^2$.

(3) $y\in\ker(T^*) \iff T^*y=0 \iff \forall x\in H,\ \langle x,T^*y\rangle=0 \iff \forall x\in H,\ \langle Tx,y\rangle=0 \iff y\in(\operatorname{im} T)^\perp$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Banach-Steinhaus 정리의 따름정리: 점별수렴 유계작용소열의 극한은 유계',
        problem: M`$X$가 Banach 공간, $Y$가 노름공간이고 $T_n\in\mathcal B(X,Y)$가 모든 $x\in X$에 대해 극한 $Tx:=\lim_{n\to\infty}T_n x$를 가질 때, $T\in\mathcal B(X,Y)$이고 $\|T\|\le\liminf_{n\to\infty}\|T_n\|$임을 증명하여라.`,
        solution: M`
극한의 선형성에 의해 $T:X\to Y$는 선형사상이다.
각 고정된 $x\in X$에 대해 수열 $\{T_n x\}$가 수렴하므로 $Y$에서 유계다: $\sup_{n\ge 1}\|T_n x\|_Y<\infty$.
$X$가 Banach 공간이므로 균등유계원리(Banach-Steinhaus 정리)에 의해 $M:=\sup_{n\ge 1}\|T_n\|<\infty$이다.
이제 임의의 $x\in X$에 대해 노름의 연속성으로
$$\|Tx\|_Y = \lim_{n\to\infty}\|T_n x\|_Y = \liminf_{n\to\infty}\|T_n x\|_Y \le \left(\liminf_{n\to\infty}\|T_n\|\right)\|x\|_X.$$
$\liminf_{n\to\infty}\|T_n\|\le M<\infty$이므로 $T\in\mathcal B(X,Y)$이고 $\|T\|\le\liminf_{n\to\infty}\|T_n\|$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '자기수반 작용소의 스펙트럼 기초와 노름 공식',
        problem: M`복소 Hilbert 공간 $H$ 위의 자기수반 작용소 $T=T^*\in\mathcal B(H)$에 대해 다음을 증명하여라: (1) 모든 $x\in H$에 대해 $\langle Tx,x\rangle\in\mathbb R$, (2) 모든 고유값은 실수이며 서로 다른 고유값에 대응하는 고유벡터들은 직교, (3) $\|T\|=\sup_{\|x\|=1}|\langle Tx,x\rangle|$.`,
        hint: M`(3)에서 $M=\sup_{\|x\|=1}|\langle Tx,x\rangle|$라 두고 편극항등식 $\operatorname{Re}\langle Tx,y\rangle = \frac14(\langle T(x+y),x+y\rangle - \langle T(x-y),x-y\rangle)$를 활용하자.`,
        solution: M`
(1) $\overline{\langle Tx,x\rangle} = \langle x,Tx\rangle = \langle T^*x,x\rangle = \langle Tx,x\rangle$이므로 실수다.

(2) $Tx=\lambda x$ ($x\ne 0$)이면 $\lambda\|x\|^2=\langle Tx,x\rangle\in\mathbb R$이므로 $\lambda\in\mathbb R$.
$Tx=\lambda x,\ Ty=\mu y$ ($\lambda\ne\mu$)이면 $\lambda\langle x,y\rangle=\langle Tx,y\rangle=\langle x,Ty\rangle=\mu\langle x,y\rangle$이므로 $(\lambda-\mu)\langle x,y\rangle=0$, 즉 $\langle x,y\rangle=0$.

(3) $M:=\sup_{\|x\|=1}|\langle Tx,x\rangle|$라 하자. Cauchy-Schwarz로 $|\langle Tx,x\rangle|\le\|T\|\|x\|^2$이므로 $M\le\|T\|$.
역부등식: 임의의 단위벡터 $x,y\in H$에 대해 자기수반성을 쓰면
$$\langle T(x+y),x+y\rangle - \langle T(x-y),x-y\rangle = 2\langle Tx,y\rangle + 2\langle Ty,x\rangle = 4\operatorname{Re}\langle Tx,y\rangle.$$
임의의 $z$에 대해 $|\langle Tz,z\rangle|\le M\|z\|^2$이므로 평행사변형 법칙을 적용하면
$$4|\operatorname{Re}\langle Tx,y\rangle| \le M(\|x+y\|^2+\|x-y\|^2) = 2M(\|x\|^2+\|y\|^2) = 4M \implies |\operatorname{Re}\langle Tx,y\rangle|\le M.$$
$Tx\ne 0$인 단위벡터 $x$에 대해 $y=\dfrac{Tx}{\|Tx\|}$를 대입하면 $\langle Tx,y\rangle=\|Tx\|\in\mathbb R$이므로 $\|Tx\|\le M$이다. 모든 $\|x\|=1$에 대해 상한을 취하면 $\|T\|\le M$, 즉 $\|T\|=M$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`콤팩트 자기수반 작용소는 $\pm\|T\|$ 중 적어도 하나를 고유값으로 갖는다`,
        problem: M`Hilbert 공간 $H$ 위의 영이 아닌 콤팩트 자기수반 작용소 $T\ne 0$에 대해, $\lambda=\|T\|$ 또는 $\lambda=-\|T\|$가 $T$의 고유값임을 증명하여라(스펙트럼 정리의 핵심 첫 단계).`,
        hint: M`문제 10의 (3)에 의해 $|\langle Tx_n,x_n\rangle|\to\|T\|$인 단위벡터열 $\{x_n\}$을 잡고 콤팩트성으로 $\{Tx_n\}$의 수렴 부분수열을 뽑아 $\|(T-\lambda I)x_n\|^2$을 전개하자.`,
        solution: M`
문제 10의 (3)에 의해 $\|T\|=\sup_{\|x\|=1}|\langle Tx,x\rangle|>0$이다.
따라서 단위벡터열 $\{x_n\}$ ($\|x_n\|=1$)과 부호 선택으로, 어떤 $\lambda\in\{\|T\|,-\|T\|\}$에 대해 $\langle Tx_n,x_n\rangle \to \lambda$가 되도록 부분수열을 잡을 수 있다.
이제 $\|(T-\lambda I)x_n\|^2$을 전개하면 ($\lambda\in\mathbb R$, $|\lambda|=\|T\|$)
$$0 \le \|Tx_n - \lambda x_n\|^2 = \|Tx_n\|^2 - 2\lambda\langle Tx_n,x_n\rangle + \lambda^2\|x_n\|^2 \le \|T\|^2 - 2\lambda\langle Tx_n,x_n\rangle + \lambda^2.$$
$n\to\infty$일 때 우변은 $\lambda^2 - 2\lambda^2 + \lambda^2 = 0$으로 수렴하므로
$$\lim_{n\to\infty} (Tx_n - \lambda x_n) = 0.$$

한편 $\{x_n\}$이 유계이고 $T$가 **콤팩트 작용소**이므로 부분수열 $\{x_{n_k}\}$가 존재하여 $Tx_{n_k}\to y\in H$로 수렴한다.
그러면 $\lambda x_{n_k} = Tx_{n_k} - (Tx_{n_k}-\lambda x_{n_k}) \to y$이고, $\lambda\ne 0$이므로 $x_{n_k}\to x:=\lambda^{-1}y$이다.
$\|x_{n_k}\|=1$이므로 $\|x\|=1$ ($x\ne 0$)이고, $T$의 연속성에 의해
$$Tx = \lim_{k\to\infty} Tx_{n_k} = y = \lambda x.$$
따라서 $\lambda\in\{\|T\|,-\|T\|\}$는 $T$의 고유값이다. (이후 $\ker(T-\lambda I)^\perp$ 위에서 같은 논증을 귀납적으로 반복하면 스펙트럼 정리 전체가 증명된다.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '콤팩트 작용소의 0이 아닌 고유공간은 반드시 유한차원이다',
        problem: M`노름공간 $X$ 위 콤팩트 선형작용소 $T:X\to X$와 $0$이 아닌 복소수 $\lambda\ne 0$에 대해 고유공간 $E_\lambda = \ker(T-\lambda I)$가 유한차원임을 Riesz 보조정리(또는 단위구의 콤팩트성)로 증명하여라.`,
        solution: M`
$E_\lambda$는 닫힌 부분공간이다($T-\lambda I$가 연속이므로).
만약 $\dim E_\lambda = \infty$라 가정하면, Riesz 보조정리에 의해 $E_\lambda$ 안에 단위벡터열 $\{x_n\}_{n=1}^\infty$ ($\|x_n\|=1$)이 존재하여 모든 $m\ne n$에 대해 $\|x_m - x_n\| \ge \frac12$이다(귀납적으로 $M_n=\operatorname{span}\{x_1,\dots,x_n\}$에 대해 $\operatorname{dist}(x_{n+1},M_n)\ge\frac12$인 단위벡터 $x_{n+1}\in E_\lambda$를 선택).

그런데 각 $x_n\in E_\lambda$이므로 $Tx_n = \lambda x_n$이고, 따라서 $m\ne n$일 때
$$\|Tx_m - Tx_n\| = |\lambda|\,\|x_m - x_n\| \ge \frac{|\lambda|}{2} > 0.$$
이는 $\{Tx_n\}$이 어떤 수렴하는 부분수열도 가질 수 없음을 뜻하며, $\{x_n\}$이 유계임에도 $\{Tx_n\}$이 상대콤팩트가 아니므로 $T$의 콤팩트성에 모순이다.
따라서 $\dim E_\lambda < \infty$이다.`,
      },
    ],
  },
  ],
});
})();
