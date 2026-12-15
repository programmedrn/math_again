(function () {
const M = String.raw;
MATH.addTopics('u1', [
  // ==================================================================
  // 1. 공리적 집합론(ZFC)과 수 체계의 구성
  // ==================================================================
  {
    id: 'u-zfc',
    title: '공리적 집합론(ZFC)과 수 체계의 구성',
    summary: '소박한 집합론과 러셀의 역설, ZFC 핵심 공리, Kuratowski 순서쌍, von Neumann 자연수와 Peano 공리·재귀정리, 정수·유리수·실수(Dedekind 절단) 구성.',
    easy: M`칸토어가 처음 집합론을 만들 때는 "성질 $P(x)$를 만족하는 것들을 다 모으면 집합"이라고 자유롭게 생각했다(소박한 집합론). 그런데 "자기 자신을 원소로 갖지 않는 집합들의 모임"을 만든 순간 곧바로 모순(러셀의 역설)이 터졌다.

- **ZFC 공리계:** 아무 모임이나 집합이라 부르지 말고, **안전한 조립 규칙 몇 개**(쌍 만들기, 합집합, 멱집합, 이미 있는 집합에서 조건으로 걸러내기 등)로 만들 수 있는 것만 집합으로 인정하자.
- **모든 수학 대상의 집합화:** 순서쌍 $(a,b)$도 집합 $\{\{a\},\{a,b\}\}$으로, 자연수 $0,1,2,\dots$도 $\varnothing,\{\varnothing\},\{\varnothing,\{\varnothing\}\},\dots$으로 구현한다.
- **수 체계의 벽돌 쌓기:** 자연수 $\omega$에서 출발해 동치류로 정수 $\mathbb Z$와 유리수 $\mathbb Q$를 짓고, 유리수를 반으로 가르는 Dedekind 절단으로 실수 $\mathbb R$까지 완전히 구성할 수 있다.`,
    concept: M`
**소박한 집합론과 러셀의 역설.** 무제한 포괄원리("임의의 성질 $\varphi(x)$에 대해 $\{x:\varphi(x)\}$는 집합이다")는 $R=\{x:x\notin x\}$에서 $R\in R\iff R\notin R$이라는 모순(**러셀의 역설**)을 낳는다. 이를 피하기 위해 ZFC는 이미 존재하는 집합으로부터 새 집합을 구성하는 공리들만 허용한다.

**ZFC의 핵심 공리 (선택공리 AC는 뒤 단원에서 다룬다).**
1. **외연 공리(Extensionality):** $\forall x(x\in A\iff x\in B)\implies A=B$. 집합은 오직 원소로만 결정된다.
2. **공집합 공리(Empty Set):** 원소가 하나도 없는 집합 $\varnothing$이 존재한다.
3. **쌍 공리(Pairing):** 임의의 $a,b$에 대해 $\{a,b\}$가 집합으로 존재한다($a=b$이면 $\{a\}$).
4. **합집합 공리(Union):** 임의의 집합 $\mathcal F$에 대해 $\bigcup\mathcal F=\{x:\exists A\in\mathcal F,\ x\in A\}$가 존재한다.
5. **멱집합 공리(Power Set):** 임의의 집합 $A$에 대해 $\mathcal P(A)=\{B:B\subseteq A\}$가 존재한다.
6. **분류 공리꼴(Separation / Comprehension):** 임의의 집합 $A$와 성질 $\varphi(x)$에 대해 $\{x\in A:\varphi(x)\}$가 집합으로 존재한다("전체"가 아니라 기존 집합 $A$ 안에서만 거른다).
7. **무한 공리(Infinity):** $\varnothing\in I$이고 $\forall x\in I,\ x^+=x\cup\{x\}\in I$를 만족하는 **귀납적 집합** $I$가 존재한다.
8. **치환 공리꼴(Replacement):** 함수적 성질 $\psi(x,y)$에 대해 집합 $A$의 각 원소 $x$에 유일한 $y$가 대응되면 치역 $\{y:\exists x\in A,\ \psi(x,y)\}$도 집합이다.
9. **정칙 공리(Regularity / Foundation):** 모든 비공집합 $A$는 $x\cap A=\varnothing$인 원소 $x\in A$를 가진다.

집합이 되지 못하는 너무 큰 모임(예: 모든 집합의 모임 $V$, 러셀 모임 $R$)은 **고유모임(proper class)**이라 부른다.

**Kuratowski 순서쌍과 함수.** $(a,b)=\{\{a\},\{a,b\}\}$로 정의하면 $(a,b)=(c,d)\iff (a=c\land b=d)$가 성립한다. $a\in A,\ b\in B$이면 $(a,b)\in\mathcal P(\mathcal P(A\cup B))$이므로 곱집합 $A\times B$는 분류공리꼴로 집합이 된다. **관계**는 $A\times B$의 부분집합이고, **함수** $f:A\to B$는 $\forall a\in A,\ \exists! b\in B,\ (a,b)\in f$를 만족하는 관계다.

**von Neumann 자연수와 재귀정리.** 후계자 연산을 $x^+=x\cup\{x\}$라 할 때, 자연수 집합 $\omega$는 모든 귀납적 집합의 교집합으로 정의한다:
$$0=\varnothing,\quad 1=\{0\},\quad 2=\{0,1\},\quad 3=\{0,1,2\},\quad n^+=\{0,1,\dots,n\}.$$
$\omega$는 **Peano 공리**(특히 수학적 귀납법: $0\in S\land(n\in S\Rightarrow n^+\in S)\implies S=\omega$)를 만족한다. 또한 임의의 집합 $A$, $a\in A$, 함수 $g:A\to A$에 대해 $f(0)=a$, $f(n^+)=g(f(n))$을 만족하는 함수 $f:\omega\to A$가 유일하게 존재한다(**재귀정리**). 이를 통해 자연수의 덧셈·곱셈·거듭제곱이 엄밀히 정의된다.

**수 체계의 집합론적 구성 개요.**
- **정수 $\mathbb Z$:** $\omega\times\omega$ 위에 $(a,b)\sim(c,d)\iff a+d=b+c$로 동치관계를 주어 $\mathbb Z=(\omega\times\omega)/{\sim}$으로 정의한다(직관적으로 $[(a,b)]=a-b$).
- **유리수 $\mathbb Q$:** $\mathbb Z\times(\mathbb Z\setminus\{0\})$ 위에 $(p,q)\sim(r,s)\iff ps=qr$로 동치관계를 주어 몫집합으로 정의한다.
- **실수 $\mathbb R$ (Dedekind 절단):** $\mathbb Q$의 부분집합 $L$이 (i) $\varnothing\ne L\subsetneq\mathbb Q$, (ii) 하향 닫힘($q\in L\land r<q\implies r\in L$), (iii) 최대원소 없음($\forall q\in L,\ \exists r\in L,\ q<r$)을 만족할 때 **Dedekind 절단**이라 한다. 절단 전체의 집합 $\mathbb R$에 포함순서 $\subseteq$를 주면, 위로 유계인 비공집합 $\mathcal A\subseteq\mathbb R$의 상한이 정확히 $\bigcup\mathcal A$가 되어 **완비순서체**를 이룬다.
`,
    proofs: [
      {
        title: '러셀의 역설과 전체집합의 부재',
        statement: M`ZFC에서는 모든 집합을 원소로 갖는 "전체집합" $V$가 존재하지 않는다.`,
        proof: M`
모든 집합을 원소로 갖는 집합 $V$가 존재한다고 가정하자. 분류 공리꼴에 의해
$$R=\{x\in V : x\notin x\}$$
는 집합이다. $V$는 모든 집합을 포함하므로 $R\in V$이다. 이제 $R\in R$인지 따져 보자.
- 만약 $R\in R$이면, $R$의 정의에 의해 $R\notin R$이므로 모순이다.
- 만약 $R\notin R$이면, $R\in V$이고 $R\notin R$이므로 $R$의 정의에 의해 $R\in R$이 되어 모순이다.

어느 경우든 모순이므로 전체집합 $V$는 존재할 수 없다. (같은 논리로 임의의 집합 $A$에 대해 $R_A=\{x\in A:x\notin x\}$는 항상 $R_A\notin A$를 만족하므로, 어떤 집합도 모든 집합을 다 담을 수 없다.)`,
      },
      {
        title: 'Kuratowski 순서쌍의 특성 정리',
        statement: M`$(a,b)=\{\{a\},\{a,b\}\}$에 대해 $(a,b)=(c,d)\iff (a=c\land b=d)$이다.`,
        proof: M`
($\Leftarrow$) $a=c$이고 $b=d$이면 외연 공리에 의해 $\{\{a\},\{a,b\}\}=\{\{c\},\{c,d\}\}$가 자명하다.

($\Rightarrow$) $\{\{a\},\{a,b\}\}=\{\{c\},\{c,d\}\}$라 가정하자. 두 경우로 나눈다.
- **경우 1: $a=b$.** 좌변은 $\{\{a\}\}$로 원소가 하나뿐이다. 따라서 우변도 원소가 하나여야 하므로 $\{c\}=\{c,d\}$, 즉 $c=d$이고 $\{a\}=\{c\}$이므로 $a=b=c=d$이다.
- **경우 2: $a\ne b$.** 좌변의 원소 $\{a\}$와 $\{a,b\}$는 서로 다르다. $\{c\}$는 원소가 $1$개인 집합이므로 좌변에서 원소가 $1$개인 유일한 집합 $\{a\}$와 같아야 한다: $\{a\}=\{c\}$, 즉 $a=c$.
  이제 $\{a,b\}\ne\{a\}=\{c\}$이므로 $\{a,b\}$는 우변의 나머지 원소 $\{c,d\}=\{a,d\}$와 같아야 한다. $b\in\{a,d\}$이고 $b\ne a$이므로 $b=d$이다.

따라서 두 경우 모두 $a=c$이고 $b=d$다.`,
      },
      {
        title: '정칙 공리의 귀결: 자기 소속과 무한 강하열의 부재',
        statement: M`정칙 공리 하에서 (1) 어떤 집합도 $x\in x$를 만족하지 않으며, (2) $x\in y\land y\in x$인 두 집합도 존재하지 않고, (3) 모든 $n\in\omega$에 대해 $x_{n+1}\in x_n$을 만족하는 수열 $(x_n)_{n\in\omega}$도 존재하지 않는다.`,
        proof: M`
(1) $x\in x$인 집합 $x$가 존재한다고 가정하자. 쌍 공리로 만든 $A=\{x\}$는 비공집합이므로 정칙 공리에 의해 $y\in A$이고 $y\cap A=\varnothing$인 $y$가 존재해야 한다. $A$의 유일한 원소는 $x$이므로 $y=x$이고 $x\cap\{x\}=\varnothing$이어야 하지만, $x\in x$이고 $x\in\{x\}$이므로 $x\in x\cap\{x\}$, 모순이다.

(2) $x\in y$이고 $y\in x$라 가정하고 $A=\{x,y\}$에 정칙 공리를 적용하자. $z\in A$가 $z\cap A=\varnothing$을 만족해야 하는데, $z=x$이면 $y\in x\cap A$, $z=y$이면 $x\in y\cap A$이므로 어느 쪽도 공집합이 아니어 모순이다.

(3) 모든 $n\in\omega$에 대해 $x_{n+1}\in x_n$인 함수 $f:\omega\to X$, $f(n)=x_n$이 존재한다고 가정하자. 치역 $A=\{x_n:n\in\omega\}$는 $x_0\in A$이므로 비공집합이다. 정칙 공리에 의해 어떤 $x_k\in A$가 $x_k\cap A=\varnothing$을 만족해야 하지만, $x_{k+1}\in x_k$이면서 $x_{k+1}\in A$이므로 $x_{k+1}\in x_k\cap A$, 모순이다.`,
      },
      {
        title: '자연수 위의 재귀정리 (Recursion Theorem)',
        statement: M`집합 $A$, 원소 $a\in A$, 함수 $g:A\to A$가 주어질 때, $f(0)=a$이고 모든 $n\in\omega$에 대해 $f(n^+)=g(f(n))$을 만족하는 함수 $f:\omega\to A$가 유일하게 존재한다.`,
        proof: M`
**유일성:** $f_1,f_2:\omega\to A$가 모두 조건을 만족한다고 하자. $S=\{n\in\omega:f_1(n)=f_2(n)\}$라 두면 $f_1(0)=a=f_2(0)$이므로 $0\in S$. $n\in S$이면 $f_1(n^+)=g(f_1(n))=g(f_2(n))=f_2(n^+)$이므로 $n^+\in S$. 귀납법에 의해 $S=\omega$, 즉 $f_1=f_2$.

**존재성:** $n\in\omega$에 대해 함수 $h:n^+\to A$가 $h(0)=a$이고 모든 $k<n$($k\in n$)에 대해 $h(k^+)=g(h(k))$를 만족할 때 $h$를 **$n$-근사함수**라 하자.
1. **모든 $n\in\omega$에 대해 $n$-근사함수가 유일하게 존재한다:** $n=0$이면 $h_0=\{(0,a)\}$가 유일한 $0$-근사함수다. $n$-근사함수 $h_n$이 유일하게 존재하면, $h_{n^+}=h_n\cup\{(n^+,g(h_n(n)))\}$는 $n^+$-근사함수이며, 임의의 $n^+$-근사함수의 $n^+$로의 제한은 $n$-근사함수이므로 유일성도 귀납적으로 성립한다.
2. **일관성:** $m\le n$이면 $h_n$을 $m^+$로 제한한 것이 $m$-근사함수이므로 유일성에 의해 $h_m\subseteq h_n$이다.

이제 근사함수들의 모임 $\mathcal H=\{h\in\mathcal P(\omega\times A):\exists n\in\omega,\ h\text{는 }n\text{-근사함수}\}$는 분류 공리꼴로 집합이고, $f=\bigcup\mathcal H\subseteq\omega\times A$로 정의하자.
- 모든 $n\in\omega$에 대해 $h_n(n)$이 정의되고, 일관성에 의해 $(n,y_1),(n,y_2)\in f$이면 충분히 큰 $N\ge n$에서 $y_1=h_N(n)=y_2$이므로 $f:\omega\to A$는 함수다.
- $f(0)=h_0(0)=a$이고, 모든 $n\in\omega$에 대해 $f(n^+)=h_{n^+}(n^+)=g(h_n(n))=g(f(n))$이다.`,
      },
    ],
    examples: [
      {
        title: 'von Neumann 자연수의 구체적 구조',
        problem: M`von Neumann 자연수 $0,1,2,3$을 $\varnothing$만으로 전개하고, $2\in 3$, $2\subseteq 3$, $\bigcup 3=2$임을 확인하여라.`,
        solution: M`
정의 $n^+=n\cup\{n\}$에 따라 차례로 전개하면 다음과 같다.
$$0=\varnothing,\quad 1=\{\varnothing\},\quad 2=\{\varnothing,\{\varnothing\}\},\quad 3=\{\varnothing,\{\varnothing\},\{\varnothing,\{\varnothing\}\}\}.$$
- $2=\{\varnothing,\{\varnothing\}\}$ 자체가 $3$의 마지막 원소이므로 $2\in 3$이다.
- $2$의 원소인 $\varnothing=0$과 $\{\varnothing\}=1$이 모두 $3$의 원소이므로 $2\subseteq 3$이다.
- $\bigcup 3=0\cup 1\cup 2=\varnothing\cup\{\varnothing\}\cup\{\varnothing,\{\varnothing\}\}=\{\varnothing,\{\varnothing\}\}=2$이다. (일반적으로 모든 $n\in\omega$에 대해 $\bigcup(n^+)=n$이다.)`,
      },
      {
        title: M`ZFC 공리들로부터 곱집합 $A\times B$ 구성하기`,
        problem: M`두 집합 $A,B$가 주어졌을 때, ZFC 공리들(쌍·합집합·멱집합·분류공리꼴)만을 사용하여 곱집합 $A\times B=\{(a,b):a\in A,\ b\in B\}$가 집합임을 보여라.`,
        solution: M`
1. **쌍 공리와 합집합 공리:** $\{A,B\}$가 집합이므로 $U=\bigcup\{A,B\}=A\cup B$가 집합이다.
2. **멱집합 공리 2회 적용:** $\mathcal P(U)$가 집합이고, 다시 $\mathcal P(\mathcal P(U))$가 집합이다.
3. **포함 확인:** 임의의 $a\in A$, $b\in B$에 대해 $\{a\}\subseteq U$이고 $\{a,b\}\subseteq U$이므로 $\{a\},\{a,b\}\in\mathcal P(U)$다. 따라서 순서쌍 $(a,b)=\{\{a\},\{a,b\}\}$는 $\mathcal P(U)$의 부분집합, 즉 $(a,b)\in\mathcal P(\mathcal P(U))$이다.
4. **분류 공리꼴:** 이제 이미 존재하는 집합 $\mathcal P(\mathcal P(U))$ 안에서
$$A\times B=\{z\in\mathcal P(\mathcal P(A\cup B)):\exists a\in A,\ \exists b\in B,\ z=(a,b)\}$$
로 거르면 $A\times B$가 집합으로 존재한다.`,
      },
      {
        title: M`Dedekind 절단으로 $\sqrt2$ 구성하기`,
        problem: M`$L=\{q\in\mathbb Q : q\le 0\text{ 또는 }(q>0\text{이고 }q^2<2)\}$가 Dedekind 절단임을 보여라.`,
        solution: M`
1. **비자명성:** $0\in L$이므로 $L\ne\varnothing$, $2\notin L$ ($2^2=4\ge 2$)이므로 $L\ne\mathbb Q$.
2. **하향 닫힘:** $q\in L$이고 $r<q$라 하자. $r\le 0$이면 곧바로 $r\in L$이다. $r>0$이면 $0<r<q$이므로 $r^2<q^2<2$, 따라서 $r\in L$이다.
3. **최대원소 부재:** 임의의 $q\in L$을 잡자. $q\le 0$이면 $1\in L$이 $q<1$을 만족한다. $q>0$이면 $q^2<2$이므로 양의 유리수 $\varepsilon$을 충분히 작게 잡아 $r=q+\varepsilon\in L$이 되게 만들면 된다. 구체적으로 $r=\frac{2q+2}{q+2}$라 두면
$$r-q=\frac{2-q^2}{q+2}>0,\qquad 2-r^2=\frac{2(2-q^2)}{(q+2)^2}>0$$
이므로 $r\in\mathbb Q$, $r>q$, $r^2<2$ 즉 $r\in L$이다. 따라서 $L$에는 최대원소가 없고, $L$은 $\sqrt2$를 나타내는 Dedekind 절단이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`von Neumann 자연수와 Kuratowski 순서쌍 계산`,
        problem: M`von Neumann 자연수 $0,1,2,3$에 대해 다음 집합들을 원소 나열법(단, $0,1,2$ 표기 허용)으로 구하여라. (1) $(0,1)$, (2) $\bigcup 2$, (3) $\mathcal P(2)$의 원소 개수와 원소 전체.`,
        answer: M`(1) $\{\{0\},\{0,1\}\}=\{\{\varnothing\},\{\varnothing,\{\varnothing\}\}\}$, (2) $1=\{0\}$, (3) $4$개: $\{\varnothing,\ \{0\},\ \{1\},\ \{0,1\}\}$`,
        solution: M`
(1) Kuratowski 정의에 의해 $(0,1)=\{\{0\},\{0,1\}\}=\{1,2\}$가 된다! ($\{0\}=1$, $\{0,1\}=2$이므로 재미있게도 $(0,1)=\{1,2\}$다.)
(2) $2=\{0,1\}$이므로 $\bigcup 2=0\cup 1=\varnothing\cup\{0\}=\{0\}=1$이다.
(3) $2=\{0,1\}$은 원소가 $2$개이므로 $\mathcal P(2)$는 원소가 $2^2=4$개이며, 원소는 $\varnothing(=0)$, $\{0\}(=1)$, $\{1\}$, $\{0,1\}(=2)$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`어떤 집합도 모든 집합을 포함하지 않는다`,
        problem: M`분류 공리꼴만을 사용하여 임의의 집합 $A$에 대해 $B\notin A$인 집합 $B$가 반드시 존재함을 증명하여라.`,
        solution: M`
주어진 집합 $A$에 분류 공리꼴을 적용하여
$$B=\{x\in A : x\notin x\}$$
를 정의하자. 만약 $B\in A$라고 가정하면, $B\in B\iff (B\in A\land B\notin B)\iff B\notin B$가 되어 모순이다. 따라서 반드시 $B\notin A$이다. (이로써 모든 집합을 원소로 포함하는 집합은 존재할 수 없다.)`,
      },
      {
        difficulty: 1,
        title: M`Dedekind 절단 판별`,
        problem: M`$\mathbb Q$의 다음 부분집합 중 Dedekind 절단인 것을 모두 고르고, 절단인 경우 대응하는 실수를, 절단이 아닌 경우 위배되는 조건을 말하여라. (1) $\{q\in\mathbb Q:q<3\}$, (2) $\{q\in\mathbb Q:q\le 3\}$, (3) $\{q\in\mathbb Q:q^3<5\}$, (4) $\{q\in\mathbb Q:q^2<2\}$.`,
        answer: M`(1) 절단(실수 $3$), (2) 절단 아님(최대원소 $3$ 존재), (3) 절단(실수 $\sqrt[3]{5}$), (4) 절단 아님(하향 닫힘 위배: $-2\notin S$이지만 $-2<0\in S$)`,
        solution: M`
(1) 비어있지 않고 $\mathbb Q$ 전체가 아니며, 하향 닫혀 있고 최대원소가 없다(임의의 $q<3$에 대해 $\frac{q+3}2\in L$). 실수 $3$에 대응한다.
(2) 최대원소 $3$이 존재하므로 절단 조건 (iii)을 위배한다.
(3) $q\mapsto q^3$은 엄격 증가이므로 하향 닫혀 있고, $\sqrt[3]{5}\notin\mathbb Q$이고 유리수의 조밀성에 의해 최대원소가 없다. 실수 $\sqrt[3]{5}$에 대응한다.
(4) $0\in S$이고 $-2<0$이지만 $(-2)^2=4\not<2$이므로 $-2\notin S$. 하향 닫힘 조건 (ii)를 위배한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`집합 연산과 비공집합족 교집합의 ZFC 구성`,
        problem: M`ZFC 공리들로부터 (1) 두 집합 $A,B$에 대해 $A\cup B$, $A\cap B$, $A\setminus B$가 집합임을 보이고, (2) 비어있지 않은 집합족 $\mathcal F\ne\varnothing$에 대해 교집합 $\bigcap\mathcal F=\{x:\forall A\in\mathcal F,\ x\in A\}$가 집합임을 증명하여라. 왜 $\mathcal F=\varnothing$일 때는 $\bigcap\varnothing$이 집합이 되지 못하는지도 설명하여라.`,
        solution: M`
(1) 쌍 공리로 $\{A,B\}$가 집합이고, 합집합 공리로 $A\cup B=\bigcup\{A,B\}$가 집합이다. 이제 분류 공리꼴을 $A$에 적용하면 $A\cap B=\{x\in A:x\in B\}$와 $A\setminus B=\{x\in A:x\notin B\}$가 모두 집합이다.

(2) $\mathcal F\ne\varnothing$이므로 어떤 원소 $A_0\in\mathcal F$가 존재한다. 분류 공리꼴을 $A_0$에 적용하면
$$\bigcap\mathcal F=\{x\in A_0:\forall A\in\mathcal F,\ x\in A\}$$
가 집합으로 존재한다($x$가 모든 $A\in\mathcal F$에 속하면 특히 $A_0$에도 속하므로 원래 정의와 외연적으로 같다).

만약 $\mathcal F=\varnothing$이면 조건 $\forall A\in\varnothing,\ x\in A$가 공허하게 참이므로 모든 집합 $x$가 $\bigcap\varnothing$의 원소가 되어 전체집합 $V$가 되어 버린다. 전체집합은 존재하지 않으므로 $\bigcap\varnothing$은 ZFC에서 집합이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`von Neumann 자연수의 추이성`,
        problem: M`모든 자연수 $n\in\omega$가 추이적 집합($m\in n\implies m\subseteq n$)이며, 동시에 $n\notin n$임을 수학적 귀납법으로 증명하여라 (정칙 공리를 쓰지 말 것).`,
        hint: M`먼저 모든 $n\in\omega$가 추이적임을 보이고, 이어서 $n\notin n$을 귀납법으로 보이자.`,
        solution: M`
**1단계 (추이성):** $T=\{n\in\omega: \forall m\in n,\ m\subseteq n\}$라 하자.
- $0=\varnothing$은 원소가 없으므로 공허하게 $0\in T$.
- $n\in T$라 가정하자. $m\in n^+=n\cup\{n\}$이면 $m\in n$이거나 $m=n$이다.
  - $m\in n$이면 귀납가정에 의해 $m\subseteq n\subseteq n^+$.
  - $m=n$이면 $m=n\subseteq n^+$.
  따라서 $n^+\in T$. 귀납법에 의해 $T=\omega$이다.

**2단계 ($n\notin n$):** $S=\{n\in\omega: n\notin n\}$라 하자.
- $0=\varnothing$이므로 $0\notin 0$, 즉 $0\in S$.
- $n\in S$라 가정하고, 만약 $n^+\in n^+=n\cup\{n\}$이라 가정해 보자. 그러면 $n^+\in n$이거나 $n^+=n$이다.
  - $n^+=n$이면 $n\in n^+=n$이 되어 $n\in S$에 모순.
  - $n^+\in n$이면 1단계(추이성)에 의해 $n^+\subseteq n$이므로 다시 $n\in n^+\subseteq n$, 즉 $n\in n$이 되어 모순.
  따라서 $n^+\notin n^+$, 즉 $n^+\in S$. 귀납법에 의해 모든 $n\in\omega$에 대해 $n\notin n$이다.`,
      },
      {
        difficulty: 2,
        title: M`Wiener 순서쌍과 대안 정의의 검증`,
        problem: M`Kuratowski 이전의 Wiener 순서쌍 $\langle a,b\rangle_W=\{\{\{a\},\varnothing\},\{\{b\}\}\}$가 순서쌍의 특성 성질 $\langle a,b\rangle_W=\langle c,d\rangle_W\iff (a=c\land b=d)$를 만족하는지 판정하고, 반대로 $[a,b]=\{a,\{a,b\}\}$는 정칙 공리 없이 순서쌍이 될 수 있는지 논하여라.`,
        answer: M`Wiener 순서쌍은 항상 성립한다. $[a,b]=\{a,\{a,b\}\}$는 정칙 공리 하에서는 성립하지만, 정칙 공리 없이는 실패할 수 있다.`,
        solution: M`
**Wiener 순서쌍:** $\{\{a\},\varnothing\}$의 원소 중에는 $\varnothing$이 있고, $\{\{b\}\}$의 유일한 원소 $\{b\}$는 비공집합이므로 $\{\{a\},\varnothing\}\ne\{\{b\}\}$가 항상 성립한다($a=b$여도!). 따라서 $\langle a,b\rangle_W=\langle c,d\rangle_W$이면 원소 비교에서 반드시
$$\{\{a\},\varnothing\}=\{\{c\},\varnothing\}\quad\text{이고}\quad \{\{b\}\}=\{\{d\}\}$$
이어야 한다. 뒤 식에서 $\{b\}=\{d\}\implies b=d$, 앞 식에서 $\{a\}=\{c\}\implies a=c$ (단, $\{a\}\ne\varnothing$이므로 유일하게 매칭됨). 따라서 $a=c\land b=d$이다.

**$[a,b]=\{a,\{a,b\}\}$:**
- 정칙 공리 하에서 $\{a,\{a,b\}\}=\{c,\{c,d\}\}$이면 $a=c$가 아니면 $a=\{c,d\}$이고 $c=\{a,b\}$여야 하므로 $a\in c\in a$가 되어 정칙 공리에 모순이다. 따라서 $a=c$이고 이어 $\{a,b\}=\{a,d\}$에서 $b=d$가 나온다.
- 그러나 정칙 공리가 없는 모형에서 $a=\{c,d\}$, $c=\{a,b\}$ ($a\ne c$) 같은 순환 집합을 허용하면 $[a,b]=[c,d]$이면서 $a\ne c$가 되어 실패한다. 반면 Kuratowski와 Wiener 정의는 정칙 공리 없이 외연·쌍 공리만으로 성립한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`von Neumann 자연수의 Peano 공리 검증`,
        problem: M`후계자 함수 $S:\omega\to\omega$, $S(n)=n^+=n\cup\{n\}$에 대해 (1) 모든 $n\in\omega$에 대해 $S(n)\ne 0$, (2) $S$는 단사함수($m^+=n^+\implies m=n$)임을 증명하여라.`,
        solution: M`
(1) 모든 $n\in\omega$에 대해 $n\in n\cup\{n\}=S(n)$이므로 $S(n)$은 비공집합이다. 반면 $0=\varnothing$이므로 $S(n)\ne 0$.

(2) $m^+=n^+$, 즉 $m\cup\{m\}=n\cup\{n\}$이라 가정하자. $m\in m^+=n\cup\{n\}$이므로 $m\in n$ 또는 $m=n$이다. 마찬가지로 $n\in n^+=m\cup\{m\}$이므로 $n\in m$ 또는 $n=m$이다.
만약 $m\ne n$이라면 반드시 $m\in n$이면서 $n\in m$이어야 한다. 그런데 자연수는 추이적 집합이므로 $m\in n$에서 $m\subseteq n$이고, 다시 $n\in m\subseteq n$이므로 $n\in n$이 된다. 이는 앞 문제에서 보인 $n\notin n$(또는 정칙 공리)에 모순이다. 따라서 $m=n$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`재귀정리로 자연수의 덧셈 정의 및 기본 법칙 증명`,
        problem: M`재귀정리를 이용하여 자연수 덧셈 $+:\omega\times\omega\to\omega$를 엄밀히 정의하고, 수학적 귀납법으로 (1) 결합법칙 $(m+n)+k=m+(n+k)$와 (2) $0+n=n$을 증명하여라.`,
        solution: M`
각 고정된 $m\in\omega$에 대해 $A=\omega$, $a=m$, $g=S$($S(x)=x^+$)로 두고 재귀정리를 적용하면
$$A_m(0)=m,\qquad A_m(n^+)=A_m(n)^+$$
을 만족하는 유일한 함수 $A_m:\omega\to\omega$가 존재한다. 이제 $m+n=A_m(n)$으로 정의한다. 즉 $m+0=m$, $m+n^+=(m+n)^+$.

(1) **결합법칙 ($k$에 대한 귀납법):** 임의의 $m,n\in\omega$를 고정하자.
- $k=0$: $(m+n)+0=m+n=m+(n+0)$.
- $k$에서 성립한다고 가정하면:
$$(m+n)+k^+=((m+n)+k)^+=(m+(n+k))^+=m+(n+k)^+=m+(n+k^+).$$
따라서 모든 $k\in\omega$에 대해 성립한다.

(2) **$0+n=n$ ($n$에 대한 귀납법):**
- $n=0$: 정의에 의해 $0+0=0$.
- $0+n=n$이면 $0+n^+=(0+n)^+=n^+$. 따라서 모든 $n\in\omega$에 대해 $0+n=n$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`치환 공리꼴이 분류 공리꼴을 함의함`,
        problem: M`공집합 공리와 치환 공리꼴(Replacement)로부터 분류 공리꼴(Separation)이 도출됨을 증명하고, ZFC에서 치환 공리꼴이 없으면 집합임을 보일 수 없는 대표적 모임의 예를 들어라.`,
        hint: M`$\{x\in A:\varphi(x)\}$가 비어 있으면 공집합 공리로 끝. 비어 있지 않으면 원소 $x_0\in A$ ($\varphi(x_0)$)를 하나 잡아 함수를 정의하자.`,
        solution: M`
집합 $A$와 성질 $\varphi(x)$가 주어졌을 때 $B=\{x\in A:\varphi(x)\}$가 집합임을 보이자.
- 만약 $\varphi(x)$를 만족하는 $x\in A$가 하나도 없으면 $B=\varnothing$이므로 공집합 공리에 의해 집합이다.
- 반대로 $\varphi(x_0)$를 만족하는 원소 $x_0\in A$가 존재한다고 하자. 이제 관계 $\psi(x,y)$를
$$\psi(x,y)\iff (\varphi(x)\land y=x)\ \lor\ (\lnot\varphi(x)\land y=x_0)$$
로 정의하자. 임의의 $x\in A$에 대해 $\varphi(x)$가 참이면 $y=x$가 유일하게, 거짓이면 $y=x_0$가 유일하게 대응된다. 따라서 치환 공리꼴에 의해 치역
$$\{y:\exists x\in A,\ \psi(x,y)\}$$
는 집합이다. 그런데 이 치역의 원소는 정확히 $\varphi(x)$를 만족하는 $x\in A$들과 $x_0$이며, $x_0$ 역시 $\varphi(x_0)$를 만족하므로 이 치역은 정확히 $\{x\in A:\varphi(x)\}$와 같다. 따라서 분류 공리꼴이 성립한다.

**치환 공리꼴이 필수적인 예:** $F(0)=\omega$, $F(n^+)=\mathcal P(F(n))$으로 정의된 모임 $\{\omega,\ \mathcal P(\omega),\ \mathcal P(\mathcal P(\omega)),\ \dots\}$는 $\omega$ 위의 함수적 대응의 상이므로 치환 공리꼴로 집합이 되지만, 치환 공리꼴이 없는 Zermelo 집합론(Z)에서는 이 모임의 존재를 증명할 수 없다(모형 $V_{\omega+\omega}$는 Z를 만족하지만 이 집합을 포함하지 않는다).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`자연수의 정렬성 (수학적 귀납법으로부터 도출)`,
        problem: M`$\omega$ 위의 순서를 $m<n\iff m\in n$으로 정의할 때, (1) 모든 $m,n\in\omega$에 대해 $m\in n,\ m=n,\ n\in m$ 중 정확히 하나가 성립함을 보이고, (2) 비어있지 않은 모든 부분집합 $A\subseteq\omega$는 $<$-최소원소를 가짐을 증명하여라.`,
        hint: M`(2)에서 최소원소가 없는 $A\subseteq\omega$를 가정하고 $S=\{n\in\omega:\forall k\le n,\ k\notin A\}$에 귀납법을 쓰자.`,
        solution: M`
(1) 먼저 두 조건 이상 동시에 성립할 수 없음은 $n\notin n$과 추이성($m\in n\land n\in m\implies n\in n$ 모순)에서 바로 나온다. 이제 $n$에 대한 귀납법으로 $\forall m\in\omega\ (m\in n\lor m=n\lor n\in m)$을 보이자.
- $n=0$: $m=0$이거나 $0\in m$임을 $m$에 대한 귀납법으로 보이면, $m=0$일 때 자명, $m$에서 성립하면 $0\in m\cup\{m\}=m^+$이다.
- $n$에서 성립한다고 가정하고 임의의 $m\in\omega$를 보자.
  - $m\in n$ 또는 $m=n$이면 $m\in n\cup\{n\}=n^+$.
  - $n\in m$이면 $n^+\in m$ 또는 $n^+=m$임을 $m$에 대한 귀납법으로 확인한다: $m=0$이면 공허하게 참; $m=k^+$에서 $n\in k^+=k\cup\{k\}$이면 $n=k$일 때 $n^+=k^+=m$, $n\in k$일 때 귀납가정으로 $n^+\in k\subseteq k^+$ 또는 $n^+=k\in k^+$이므로 $n^+\in m$.
  따라서 $n^+$에서도 삼분법이 성립한다.

(2) $A\subseteq\omega$가 최소원소를 갖지 않는다고 가정하고
$$S=\{n\in\omega:\forall k\in\omega,\ (k\in n\lor k=n)\implies k\notin A\}$$
라 두자.
- 만약 $0\in A$이면 모든 $m\in\omega$에 대해 $0\le m$이므로 $0$이 $A$의 최소원소가 되어 모순. 따라서 $0\notin A$, 즉 $0\in S$.
- $n\in S$라 가정하자. 만약 $n^+\in A$이면, $n^+$보다 작은 모든 원소 $k\in n^+$는 $k\le n$이므로 $n\in S$에 의해 $k\notin A$다. 따라서 $n^+$가 $A$의 최소원소가 되어 모순이다. 그러므로 $n^+\notin A$이고 $n^+\in S$다.
귀납법에 의해 $S=\omega$이므로 모든 $n\in\omega$가 $n\notin A$, 즉 $A=\varnothing$이다. 대우를 취하면 모든 비공집합 $A\subseteq\omega$는 최소원소를 가진다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`정수 구성에서의 연산 잘 정의됨(Well-definedness)`,
        problem: M`$\mathbb Z=(\omega\times\omega)/{\sim}$ (단, $(a,b)\sim(c,d)\iff a+d=b+c$)에서 덧셈과 곱셈을
$$[(a,b)]+[(c,d)]=[(a+c,b+d)],\qquad [(a,b)]\cdot[(c,d)]=[(ac+bd,ad+bc)]$$
로 정의할 때, 이 두 연산이 대표원의 선택에 무관하게 잘 정의됨을 증명하고 덧셈 역원을 구하여라.`,
        solution: M`
$(a,b)\sim(a',b')$이고 $(c,d)\sim(c',d')$이라 가정하자. 즉 $a+b'=b+a'$이고 $c+d'=d+c'$이다.

**덧셈의 잘 정의됨:**
$$(a+c)+(b'+d')=(a+b')+(c+d')=(b+a')+(d+c')=(b+d)+(a'+c')$$
이므로 $(a+c,b+d)\sim(a'+c',b'+d')$이다.

**곱셈의 잘 정의됨:** 먼저 $(a,b)\sim(a',b')$일 때 $(a,b)\cdot(c,d)\sim(a',b')\cdot(c,d)$임을 보이자.
$$(ac+bd)+(a'd+b'c)=(a+b')c+(b+a')d=(b+a')c+(a+b')d=(ad+bc)+(a'c+b'd)$$
이므로 $(ac+bd,ad+bc)\sim(a'c+b'd,a'd+b'c)$이다. 대칭성(곱셈의 교환법칙)에 의해 두 번째 인자를 $(c,d)$에서 $(c',d')$로 바꾸어도 동치가 유지되며, 동치관계의 추이성에 의해
$$(ac+bd,ad+bc)\sim(a'c+b'd,a'd+b'c)\sim(a'c'+b'd',a'd'+b'c')$$
가 성립한다.

**덧셈 역원:** 영원은 $[(0,0)]=[(n,n)]$이고, $[(a,b)]$의 덧셈 역원은 $[(b,a)]$이다: $[(a,b)]+[(b,a)]=[(a+b,a+b)]=[(0,0)]$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Dedekind 절단의 완비성 (상한 성질)`,
        problem: M`Dedekind 절단 전체의 집합 $\mathbb R$에 포함순서 $L_1\le L_2\iff L_1\subseteq L_2$를 주자. 위로 유계인 비공집합 $\mathcal A\subseteq\mathbb R$에 대해 $S=\bigcup\mathcal A$가 Dedekind 절단이며 $\mathcal A$의 최소상계($\sup\mathcal A$)임을 증명하여라.`,
        solution: M`
$\mathcal A$가 위로 유계이므로 모든 $L\in\mathcal A$에 대해 $L\subseteq U$인 절단 $U\in\mathbb R$이 존재한다.

1. **비자명성:** $\mathcal A\ne\varnothing$이므로 어떤 $L_0\in\mathcal A$가 존재하고 $\varnothing\ne L_0\subseteq S$이므로 $S\ne\varnothing$. 또한 모든 $L\in\mathcal A$에 대해 $L\subseteq U$이므로 $S=\bigcup\mathcal A\subseteq U\subsetneq\mathbb Q$, 즉 $S\ne\mathbb Q$.
2. **하향 닫힘:** $q\in S$이고 $r<q$라 하자. $q\in L$인 어떤 $L\in\mathcal A$가 존재하고, $L$이 절단이므로 $r\in L\subseteq S$.
3. **최대원소 부재:** $q\in S$이면 어떤 $L\in\mathcal A$에 대해 $q\in L$이다. $L$에는 최대원소가 없으므로 $q<r$인 $r\in L$이 존재하고, 그러면 $r\in S$다. 따라서 $S$에도 최대원소가 없다.

이로써 $S\in\mathbb R$이다. 모든 $L\in\mathcal A$에 대해 $L\subseteq\bigcup\mathcal A=S$이므로 $S$는 $\mathcal A$의 상계다. 또한 임의의 상계 $W\in\mathbb R$는 모든 $L\in\mathcal A$에 대해 $L\subseteq W$를 만족하므로 $S=\bigcup\mathcal A\subseteq W$, 즉 $S\le W$이다. 따라서 $S=\sup\mathcal A$이다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 순서관계, 부분순서집합과 정렬집합
  // ==================================================================
  {
    id: 'u-order',
    title: '순서관계, 부분순서집합과 정렬집합',
    summary: '부분순서집합과 전순서, 극대·최대·상한·격자, 순서동형사상, 정렬집합과 초기절편, 정렬집합의 고유성 및 비교 정리.',
    easy: M`실수 직선 위의 숫자들은 아무 둘이나 뽑아도 누가 큰지 반드시 가릴 수 있다(**전순서**). 하지만 집합의 포함관계 $\subseteq$나 자연수의 약수관계 $\mid$는 $\{1\}$과 $\{2\}$처럼 서로 비교할 수 없는 쌍이 존재한다(**부분순서**).

- **극대 vs 최대:** "나보다 큰 게 없다"(극대)와 "내가 모두보다 크다"(최대)는 부분순서에서는 완전히 다르다. 비교할 수 없는 라이벌이 여럿 있으면 극대원소는 여러 개일 수 있지만 최대원소는 많아야 하나다.
- **정렬집합(Well-Ordered Set):** 비어있지 않은 어떤 부분집합을 잘라 내도 항상 **맨 앞(최소) 원소**가 있는 전순서다. 자연수 $\mathbb N$은 정렬집합이지만, 음수 쪽으로 끝없이 내려가는 $\mathbb Z$나 구간 $(0,1)$은 정렬집합이 아니다.
- **정렬집합의 놀라운 강성(Rigidity):** 정렬집합은 절대로 자기 앞부분(초기절편)과 닮을(순서동형) 수 없으며, 어떤 두 정렬집합을 가져와도 반드시 한쪽이 다른 쪽의 앞부분에 **유일하게** 끼워 맞춰진다.`,
    concept: M`
**부분순서집합(Poset)과 전순서.** 집합 $P$ 위의 이항관계 $\le$가 **반사적**($a\le a$), **반대칭적**($a\le b\land b\le a\implies a=b$), **추이적**($a\le b\land b\le c\implies a\le c$)이면 $(P,\le)$를 **부분순서집합(poset)**이라 한다. 엄격 부분순서 $<$는 비반사적($a\not< a$)이고 추이적인 관계이며 $a<b\iff(a\le b\land a\ne b)$로 일대일 대응한다.
- **전순서(total/linear order):** 임의의 $a,b\in P$에 대해 $a\le b$ 또는 $b\le a$가 성립하는 부분순서. Poset의 전순서 부분집합을 **사슬(chain)**, 서로 다른 어떤 두 원소도 비교 불가능한 부분집합을 **반사슬(antichain)**이라 한다.

**특수 원소와 격자(Lattice).** Poset $(P,\le)$와 부분집합 $S\subseteq P$에 대해:
- **극대원소(maximal):** $\forall x\in P,\ (m\le x\implies x=m)$. **최대원소(greatest):** $\forall x\in P,\ x\le m$. (극소·최소도 대칭적으로 정의.) 최대원소가 존재하면 유일하며 동시에 유일한 극대원소다.
- **상계(upper bound):** $\forall s\in S,\ s\le u$인 $u\in P$. 상계들 중 최소원소가 존재하면 **상한(supremum / join)** $\sup S$라 하고, 하계들 중 최대원소를 **하한(infimum / meet)** $\inf S$라 한다.
- **격자(lattice):** 모든 두 원소 $a,b\in P$에 대해 $a\vee b=\sup\{a,b\}$와 $a\wedge b=\inf\{a,b\}$가 존재하는 poset. 모든 부분집합 $S\subseteq P$가 $\sup S$와 $\inf S$를 가지면 **완비격자(complete lattice)**라 한다(예: $(\mathcal P(X),\subseteq)$).

**순서동형사상.** 두 poset $(A,\le_A),(B,\le_B)$ 사이의 함수 $f:A\to B$가
- $x\le_A y\implies f(x)\le_B f(y)$이면 **순서보존(order-preserving)**,
- $x\le_A y\iff f(x)\le_B f(y)$이면 **순서매장(order-embedding)** (자동으로 단사),
- 전사인 순서매장이면 **순서동형사상(order isomorphism)**이라 하고 $A\cong B$로 쓴다.
주의: 전순서에서는 전사이고 엄격 증가($x<_A y\implies f(x)<_B f(y)$)이면 곧바로 순서동형이지만, 일반 부분순서에서는 $f^{-1}$의 순서보존이 별도로 필요하다.

**정렬집합(Well-Ordered Set)과 초기절편.** 전순서집합 $(A,<)$의 모든 비공집합 부분집합이 최소원소를 가질 때 $(A,<)$를 **정렬집합(WOS)**이라 한다. 정렬집합에서는 무한 강하열 $a_0>a_1>a_2>\cdots$가 존재하지 않는다(역은 의존선택공리 DC 하에서 성립).
- $a\in A$에 의해 결정되는 **엄격 초기절편(initial segment):** $I_a=\{x\in A:x<a\}$.
- 정렬집합의 하향 닫힌 진부분집합은 정확히 $I_a$ 꼴의 집합들뿐이다.

**정렬집합의 고유성과 비교 정리.**
1. **비자기동형성:** 정렬집합 $(A,<)$는 자신의 어떤 엄격 초기절편 $I_a$와도 순서동형이 될 수 없다.
2. **동형사상의 유일성:** 두 정렬집합 $A\cong B$ 사이의 순서동형사상은 유일하다(특히 $\operatorname{Aut}(A,<)=\{\mathrm{id}_A\}$).
3. **비교 정리(Comparability Theorem):** 임의의 두 정렬집합 $(A,<_A),(B,<_B)$에 대해 다음 셋 중 **정확히 하나**가 성립한다:
   $$A\cong B,\qquad \exists! b\in B:\ A\cong I_b,\qquad \exists! a\in A:\ I_a\cong B.$$
`,
    proofs: [
      {
        title: '정렬집합 위 엄격 증가 함수의 부등식과 초기절편 비동형성',
        statement: M`정렬집합 $(A,<)$에서 $f:A\to A$가 엄격 증가($x<y\implies f(x)<f(y)$)이면 모든 $x\in A$에 대해 $x\le f(x)$이다. 특히 $A$는 자신의 어떤 엄격 초기절편 $I_a$와도 순서동형이 될 수 없다.`,
        proof: M`
$S=\{x\in A : f(x)<x\}$가 비어있지 않다고 가정하자. $A$가 정렬집합이므로 $S$에는 최소원소 $m=\min S$가 존재한다.
$m\in S$이므로 $f(m)<m$이다. $f$가 엄격 증가이므로 양변에 $f$를 적용하면
$$f(f(m))<f(m)$$
이 되어 $f(m)\in S$이다. 그런데 $f(m)<m$이므로 $m$이 $S$의 최소원소라는 사실에 모순이다. 따라서 $S=\varnothing$, 즉 모든 $x\in A$에 대해 $x\le f(x)$다.

이제 어떤 $a\in A$에 대해 순서동형사상 $f:A\to I_a$가 존재한다고 가정하자. 그러면 $f$는 $A\to A$의 엄격 증가 함수이기도 하므로 방금 보인 결과에 의해 $a\le f(a)$여야 한다. 그러나 $f(a)\in I_a=\{x\in A:x<a\}$이므로 $f(a)<a$가 되어 모순이다. 따라서 $A\not\cong I_a$이다.`,
      },
      {
        title: '두 정렬집합 사이 순서동형사상의 유일성',
        statement: M`두 정렬집합 $(A,<_A),(B,<_B)$ 사이에 순서동형사상 $f,g:A\to B$가 존재하면 $f=g$이다.`,
        proof: M`
$h=g^{-1}\circ f:A\to A$를 생각하자. $f$와 $g$가 순서동형이므로 $h$와 $h^{-1}=f^{-1}\circ g$도 모두 $A\to A$의 순서동형, 특히 엄격 증가 함수다.
앞 정리에 의해 모든 $x\in A$에 대해
$$x\le_A h(x)\qquad\text{이고}\qquad x\le_A h^{-1}(x)$$
이다. 뒤의 부등식 양변에 순서보존 함수 $h$를 적용하면 $h(x)\le_A h(h^{-1}(x))=x$이다. 반대칭성에 의해 모든 $x\in A$에서 $h(x)=x$, 즉 $g^{-1}(f(x))=x$이므로 $f(x)=g(x)$다.

(직접 증명도 가능하다: $D=\{x\in A:f(x)\ne g(x)\}\ne\varnothing$이면 $m=\min D$에 대해 $f(I_m)=g(I_m)$이고, $f(m)$과 $g(m)$은 모두 $B\setminus f(I_m)$의 최소원소이므로 $f(m)=g(m)$이 되어 모순이다.)`,
      },
      {
        title: '정렬집합의 비교 정리 (Comparability Theorem)',
        statement: M`임의의 두 정렬집합 $(A,<_A)$와 $(B,<_B)$에 대해 $A\cong B$, 어떤 $b\in B$에 대해 $A\cong I_b$, 어떤 $a\in A$에 대해 $I_a\cong B$ 중 정확히 하나가 성립한다.`,
        proof: M`
**상호 배타성:** 만약 $A\cong I_b$이면서 $A\cong B$라면 $B\cong I_b$가 되어 초기절편 비동형성에 모순이다. 만약 $A\cong I_b$이고 $I_a\cong B$라면 합성으로 $I_a\cong I_b$의 초기절편 $I_{b'}$ ($b'<b$)이 되어 다시 모순이다. 또한 $I_{a_1}\cong I_{a_2}$ ($a_1<a_2$)이면 $I_{a_1}$이 $I_{a_2}$의 엄격 초기절편이므로 불가하다. 따라서 셋 중 많아야 하나만 성립하며 $a$나 $b$도 유일하다.

**존재성:** 부분 동형들의 그래프를 모아 관계 $f\subseteq A\times B$를 다음과 같이 정의하자:
$$f=\{(x,y)\in A\times B : I_x\cong I_y\}.$$
1. **함수성 및 단사성:** $(x,y_1),(x,y_2)\in f$이면 $I_{y_1}\cong I_x\cong I_{y_2}$이므로 초기절편 비동형성에 의해 $y_1=y_2$다. 대칭적으로 $(x_1,y),(x_2,y)\in f$이면 $x_1=x_2$이므로 $f$는 정의역 $D=\operatorname{dom}(f)\subseteq A$에서 치역 $R=\operatorname{ran}(f)\subseteq B$로의 전단사다.
2. **순서보존성:** $x_1<_A x_2$이고 $x_1,x_2\in D$라 하자. $\varphi:I_{x_2}\to I_{f(x_2)}$가 순서동형이면 $\varphi(I_{x_1})=I_{\varphi(x_1)}$이므로 $I_{x_1}\cong I_{\varphi(x_1)}$이고, 따라서 $f(x_1)=\varphi(x_1)<_B f(x_2)$다. 즉 $f:D\to R$는 순서동형이다.
3. **하향 닫힘:** $x_2\in D$이고 $x_1<_A x_2$이면 위와 같이 $\varphi(x_1)\in B$가 $I_{x_1}\cong I_{\varphi(x_1)}$을 만족하므로 $x_1\in D$다. 즉 $D$는 $A$의 초기절편($A$ 전체 또는 어떤 $I_a$)이고, 대칭적으로 $R$도 $B$의 초기절편($B$ 전체 또는 어떤 $I_b$)이다.
4. **결론:** 만약 $D\ne A$이고 $R\ne B$라면 $D=I_a$ ($a\in A$)이고 $R=I_b$ ($b\in B$)다. 그러면 $f:I_a\to I_b$가 순서동형이므로 정의상 $(a,b)\in f$, 즉 $a\in D=I_a$ ($a<_A a$)가 되어 모순이다! 따라서 $D=A$ 또는 $R=B$ 중 하나는 반드시 성립하며, 이는 정확히 세 경우($D=A,R=B$; $D=A,R=I_b$; $D=I_a,R=B$) 중 하나다.`,
      },
      {
        title: 'Knaster-Tarski 고정점 정리',
        statement: M`완비격자 $(L,\le)$ 위의 순서보존사상 $f:L\to L$에 대해 고정점 집합 $F=\{x\in L:f(x)=x\}$는 비어있지 않으며, 특히 $\inf\{x\in L:f(x)\le x\}$가 최소 고정점, $\sup\{x\in L:x\le f(x)\}$가 최대 고정점이다.`,
        proof: M`
$A=\{x\in L : x\le f(x)\}$라 두자. 완비격자의 최소원소 $\bot=\inf L$에 대해 $\bot\le f(\bot)$이므로 $\bot\in A$, 즉 $A\ne\varnothing$이다.
이제 $u=\sup A$라 두자($L$이 완비격자이므로 존재한다).
1. 임의의 $x\in A$에 대해 $x\le u$이다. $f$가 순서보존이므로 $x\le f(x)\le f(u)$. 따라서 $f(u)$는 $A$의 상계이고, $u=\sup A$이므로 $u\le f(u)$다.
2. 방금 얻은 $u\le f(u)$에 다시 $f$를 적용하면 $f(u)\le f(f(u))$, 즉 $f(u)\in A$이다. $u$는 $A$의 상계이므로 $f(u)\le u$다.

반대칭성에 의해 $f(u)=u$, 즉 $u\in F$다. 또한 임의의 고정점 $y\in F$는 $y\le f(y)$를 만족하므로 $y\in A$, 따라서 $y\le\sup A=u$이므로 $u$는 최대 고정점이다.
쌍대적으로 $B=\{x\in L:f(x)\le x\}$에 대해 $v=\inf B$가 최소 고정점임을 같은 논리로 보인다. (더 나아가 임의의 $S\subseteq F$에 대해 부분 완비격자 $[\sup_L S,\top]$에서 같은 논리를 쓰면 $F$ 자체가 완비격자를 이룸을 알 수 있다.)`,
      },
    ],
    examples: [
      {
        title: '약수 부분순서에서 극대·최대와 격자 판별',
        problem: M`$P_1=\{1,2,3,4,6,12\}$와 $P_2=\{2,3,4,6,12\}$에 각각 약수관계 $a\mid b$를 줄 때, 극대·극소·최대·최소 원소를 구하고 격자 여부를 판별하여라.`,
        solution: M`
- **$P_1=\{1,2,3,4,6,12\}$:** 모든 $x\in P_1$에 대해 $1\mid x\mid 12$이므로 최소(이자 유일 극소)원소는 $1$, 최대(이자 유일 극대)원소는 $12$다. 임의의 $a,b\in P_1$에 대해 $a\vee b=\operatorname{lcm}(a,b)\in P_1$, $a\wedge b=\gcd(a,b)\in P_1$ ($12$의 양의 약수 전체이므로 약수·배수가 닫혀 있음)이므로 **격자**다.
- **$P_2=\{2,3,4,6,12\}$:** 최대원소는 $12$이지만, 최소원소는 없다($2\nmid 3$이고 $3\nmid 2$). 극소원소는 $2$와 $3$ 두 개다. 또한 $2$와 $3$의 하계가 $P_2$ 안에 아예 없으므로 $2\wedge 3$이 존재하지 않아 **격자가 아니다**.`,
      },
      {
        title: M`정렬집합 판별과 $\mathbb N\times\mathbb N$의 사전식 순서`,
        problem: M`(1) $(\mathbb Z,<)$와 $(\mathbb Q\cap[0,1],<)$는 정렬집합이 아님을 보이고, (2) $\mathbb N\times\mathbb N$ 위에 사전식 순서 $(m_1,n_1)<_{\text{lex}}(m_2,n_2)\iff m_1<m_2\text{ 또는 }(m_1=m_2\land n_1<n_2)$를 주면 정렬집합임을 확인하여라.`,
        solution: M`
(1) $\mathbb Z$ 자체에 최소원소가 없다(임의의 $n\in\mathbb Z$에 대해 $n-1<n$). $\mathbb Q\cap[0,1]$에는 최소원소 $0$이 있지만, 비공집합 부분집합 $\mathbb Q\cap(0,1)$에는 최소원소가 없다(임의의 $q\in(0,1)$에 대해 $q/2\in(0,1)$). 따라서 둘 다 정렬집합이 아니다.

(2) 비공집합 $S\subseteq\mathbb N\times\mathbb N$을 잡자. 첫째 좌표들의 집합 $S_1=\{m\in\mathbb N:\exists n,\ (m,n)\in S\}$는 비어있지 않은 $\mathbb N$의 부분집합이므로 최소원소 $m_0=\min S_1$이 존재한다. 이어 $S_2=\{n\in\mathbb N:(m_0,n)\in S\}$도 비어있지 않은 $\mathbb N$의 부분집합이므로 최소원소 $n_0=\min S_2$가 존재한다. 임의의 $(m,n)\in S$에 대해 $m_0\le m$이고, $m=m_0$이면 $n_0\le n$이므로 $(m_0,n_0)$이 $S$의 최소원소다. 따라서 정렬집합이다.`,
      },
      {
        title: M`전순서 $(\mathbb Q,<)$와 $(\mathbb Q\cap(0,1),<)$의 순서동형`,
        problem: M`$(\mathbb Q\cap(0,1),<)$와 $(\mathbb Q,<)$가 순서동형임을 구체적인 순서동형사상으로 보여라.`,
        solution: M`
실수 구간 $(0,1)\to\mathbb R$의 표준 동형 $\tan\left(\pi\left(x-\frac12\right)\right)$는 유리수를 무리수로 보내고, 유리함수 $\frac{2x-1}{x(1-x)}$도 역함수에 제곱근이 들어 있어 $\mathbb Q$ 위로 전사가 되지 않는다.
유리수 안에서 역함수까지 유리수로 닫히게 하려면 **조각별 선형함수(piecewise linear)**를 쓰는 것이 가장 깔끔하다.
구간 $(0,1)$을 $\dots<\frac14<\frac13<\frac12<\frac23<\frac34<\dots$로 쪼개어 각 유계 구간을 길이 $1$인 구간 $[n,n+1]$로 선형 사상하자:
- $x\in\left[\frac12,1\right)$에서 $k\ge 1$에 대해 $x\in\left[1-\frac1{k+1},1-\frac1{k+2}\right]$를 $[k-1,k]$로 선형 대응:
  $$f(x)=(k-1)+(k+1)(k+2)\left(x-1+\frac1{k+1}\right).$$
- $x\in\left(0,\frac12\right]$에서는 대칭으로 $f(x)=-f(1-x)$로 정의한다.
각 조각은 유리 계수 일차함수(기울기 양수)이고 경계점에서 값이 일치하므로, $f:\mathbb Q\cap(0,1)\to\mathbb Q$는 엄격 증가 전사함수, 즉 순서동형사상이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`진부분집합 포셋의 극대·극소·상한·하한`,
        problem: M`$X=\{1,2,3\}$에 대해 $P=\mathcal P(X)\setminus\{\varnothing,X\}$에 포함순서 $\subseteq$를 주자. $P$의 (1) 극대원소·극소원소·최대원소·최소원소를 모두 구하고, (2) $S=\{\{1\},\{2\}\}$의 $P$에서의 상한과 하한이 존재하는지 판별하여라.`,
        answer: M`(1) 극대: $\{1,2\},\{1,3\},\{2,3\}$, 극소: $\{1\},\{2\},\{3\}$, 최대·최소 없음, (2) $\sup_P S=\{1,2\}$, $\inf_P S$는 존재하지 않음`,
        solution: M`
(1) $P$의 원소는 크기 $1$인 집합 $3$개와 크기 $2$인 집합 $3$개다. 크기 $2$인 집합 위에는 더 큰 원소가 없으므로 극대원소는 $\{1,2\},\{1,3\},\{2,3\}$이고, 크기 $1$인 집합 아래에는 더 작은 원소가 없으므로 극소원소는 $\{1\},\{2\},\{3\}$이다. 극대·극소 원소가 각각 $2$개 이상이므로 최대원소와 최소원소는 없다.
(2) $\{1\},\{2\}$를 모두 포함하는 $P$의 원소는 $\{1,2\}$뿐이므로 $\sup_P S=\{1,2\}$. 반면 $\{1\}$과 $\{2\}$에 동시에 포함되는 $P$의 원소가 없으므로($\varnothing\notin P$) 하계가 아예 없고 $\inf_P S$는 존재하지 않는다.`,
      },
      {
        difficulty: 1,
        title: M`실수 부분집합의 정렬성 판별`,
        problem: M`보통 순서 $<$가 주어진 $\mathbb R$의 다음 부분집합 중 정렬집합인 것을 모두 골라라. (1) $\mathbb Z$, (2) $\{1-\frac1n:n\in\mathbb N^+\}$, (3) $\{\frac1n:n\in\mathbb N^+\}$, (4) $\{1-\frac1n:n\in\mathbb N^+\}\cup\{2\}$, (5) $\{1-\frac1n:n\in\mathbb N^+\}\cup\{2-\frac1n:n\in\mathbb N^+\}$.`,
        answer: M`(2), (4), (5)`,
        solution: M`
- (1) $\mathbb Z$ 자체에 최소원소가 없어 정렬집합 아님.
- (2) $0<\frac12<\frac23<\dots$로 $\mathbb N$과 순서동형이므로 정렬집합이다.
- (3) $1>\frac12>\frac13>\dots$ 자체가 무한 강하열이고 최소원소가 없으므로 정렬집합 아님.
- (4) (2)의 끝에 최대원소 $2$를 하나 붙인 것이므로 임의의 비공집합 $S$가 $\{2\}$면 최소원소 $2$, 아니면 $S\cap(2)$의 최소원소가 $S$의 최소원소다. 정렬집합이다.
- (5) $A_1=\{1-\frac1n\}$과 $A_2=\{2-\frac1n\}$은 각각 정렬집합이고 $A_1$의 모든 원소가 $A_2$의 모든 원소보다 작다. 비공집합 $S$에 대해 $S\cap A_1\ne\varnothing$이면 $\min(S\cap A_1)$이, 아니면 $\min(S\cap A_2)$가 최소원소다. 정렬집합이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`최대원소와 극대원소의 관계 및 반례`,
        problem: M`부분순서집합 $(P,\le)$에 최대원소 $m$이 존재하면 $m$은 유일하며 동시에 $P$의 유일한 극대원소임을 증명하여라. 반대로 극대원소가 유일하지만 최대원소가 아닌 부분순서집합의 예를 들어라.`,
        solution: M`
**증명:** $m_1,m_2$가 모두 최대원소이면 $m_1\le m_2$이고 $m_2\le m_1$이므로 반대칭성에 의해 $m_1=m_2$(유일).
$m\le x$이면 $m$이 최대원소이므로 $x\le m$, 따라서 $x=m$이므로 $m$은 극대원소다. 또한 $y$가 임의의 극대원소이면 $y\le m$이고 $y$의 극대성에 의해 $y=m$이므로 $m$이 유일한 극대원소다.

**반례:** $P=\mathbb Z\cup\{a\}$ ($a\notin\mathbb Z$)에 대해 $\mathbb Z$ 안에서는 보통 순서 $\le$를 주고, $a$는 오직 자기 자신과만 $a\le a$로 비교되게 정의하자($\mathbb Z$의 원소들과는 비교 불가).
- $\mathbb Z$의 어떤 원소 $n$도 $n<n+1$이므로 극대원소가 아니다.
- $a$보다 큰 원소는 없으므로 $a$는 $P$의 **유일한 극대원소**다.
- 그러나 $0\not\le a$이므로 $a$는 최대원소가 아니다. (참고: **유한** 포셋에서는 유일한 극대원소가 반드시 최대원소가 된다!)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`전순서 vs 부분순서에서의 순서동형 판정`,
        problem: M`(1) 두 전순서집합 $(A,\le_A),(B,\le_B)$ 사이의 전사함수 $f:A\to B$가 $x<_A y\implies f(x)<_B f(y)$를 만족하면 $f$는 순서동형사상임을 증명하여라. (2) 일반 부분순서집합에서는 전단사이고 순서보존($x\le_A y\implies f(x)\le_B f(y)$)이어도 순서동형사상이 아닐 수 있음을 반례로 보여라.`,
        solution: M`
(1) **단사성:** $x\ne y$이면 전순서이므로 $x<_A y$ 또는 $y<_A x$다. 가정에 의해 $f(x)<_B f(y)$ 또는 $f(y)<_B f(x)$이므로 $f(x)\ne f(y)$.
**역방향 순서보존:** $f(x)\le_B f(y)$라 하자. 만약 $x\not\le_A y$이면 전순서이므로 $y<_A x$이고 가정에 의해 $f(y)<_B f(x)$가 되어 $f(x)\le_B f(y)$에 모순이다. 따라서 $x\le_A y$. 전사이므로 $f$는 순서동형사상이다.

(2) **반례:** $A=\{1,2\}$에 이산순서($x\le_A y\iff x=y$)를 주고, $B=\{1,2\}$에 보통 전순서($1<_B 2$)를 주자. 항등사상 $\mathrm{id}:A\to B$는 전단사이고 $x\le_A y\implies x=y\implies x\le_B y$이므로 순서보존이다. 그러나 $1\le_B 2$이지만 $1\not\le_A 2$이므로 $\mathrm{id}^{-1}$은 순서보존이 아니며 순서동형이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`정렬집합의 하향 닫힌 진부분집합의 특성화`,
        problem: M`정렬집합 $(A,<)$의 진부분집합 $S\subsetneq A$가 하향 닫혀 있을($\forall x\in S,\ \forall y\in A,\ y<x\implies y\in S$) 필요충분조건은 어떤 $a\in A$에 대해 $S=I_a=\{x\in A:x<a\}$인 것임을 증명하여라.`,
        solution: M`
($\Leftarrow$) $S=I_a$이면 $a\notin S$이므로 $S\subsetneq A$이고, $x\in I_a$와 $y<x$에 대해 추이성으로 $y<x<a$, 즉 $y\in I_a$이므로 하향 닫혀 있다.

($\Rightarrow$) $S\subsetneq A$가 하향 닫혀 있다고 하자. $A\setminus S\ne\varnothing$이고 $A$가 정렬집합이므로 최소원소 $a=\min(A\setminus S)$가 존재한다. 이제 $S=I_a$임을 보이자.
- $x\in I_a$이면 $x<a$이므로 $a$의 최소성에 의해 $x\notin A\setminus S$, 즉 $x\in S$. 따라서 $I_a\subseteq S$.
- 반대로 $x\in S$라 하자. 만약 $a\le x$라면 $a=x\in S$는 $a\in A\setminus S$에 모순이고, $a<x$이면 $S$의 하향 닫힘에 의해 $a\in S$가 되어 역시 모순이다. 전순서이므로 반드시 $x<a$, 즉 $x\in I_a$. 따라서 $S\subseteq I_a$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`정렬집합의 합순서와 사전식 곱순서`,
        problem: M`서로소인 두 정렬집합 $(A,<_A),(B,<_B)$에 대해 (1) 합순서 $A\oplus B$ ($A$ 원소 전부가 $B$ 원소 전부보다 작음)와 (2) 사전식 곱순서 $(A\times B,<_{\text{lex}})$가 모두 정렬집합임을 증명하여라.`,
        solution: M`
(1) $A\oplus B$가 전순서임은 경우 나누기로 자명하다. 비공집합 $S\subseteq A\cup B$에 대해, $S\cap A\ne\varnothing$이면 $\min_A(S\cap A)$가 $A$ 안에서도 최소이고 모든 $B$ 원소보다 작으므로 $\min(S)$다. 만약 $S\cap A=\varnothing$이면 $S\subseteq B$이므로 $\min_B(S)$가 $\min(S)$다.

(2) $(a_1,b_1)<_{\text{lex}}(a_2,b_2)\iff a_1<_A a_2\lor(a_1=a_2\land b_1<_B b_2)$는 전순서다. 비공집합 $S\subseteq A\times B$에 대해 첫째 좌표들의 집합 $S_A=\{a\in A:\exists b,\ (a,b)\in S\}$는 비공집합이므로 $a_0=\min_A S_A$가 존재한다. 이어 $S_B=\{b\in B:(a_0,b)\in S\}$도 비공집합이므로 $b_0=\min_B S_B$가 존재한다. 임의의 $(a,b)\in S$에 대해 $a_0\le_A a$이고 $a=a_0$이면 $b_0\le_B b$이므로 $(a_0,b_0)$이 $S$의 최소원소다.`,
      },
      {
        difficulty: 2,
        title: M`합순서의 비교환성: $1\oplus\mathbb N$ vs $\mathbb N\oplus 1$`,
        problem: M`$(\mathbb N,<)$와 한점집합 $\{*\}$ ($*\notin\mathbb N$)에 대해 합순서 $\{*\}\oplus\mathbb N$과 $\mathbb N\oplus\{*\}$가 각각 $\mathbb N$과 순서동형인지 판별하고, 둘이 서로 순서동형인지 답하여라.`,
        answer: M`$\{*\}\oplus\mathbb N\cong\mathbb N$이지만 $\mathbb N\oplus\{*\}\not\cong\mathbb N$. 따라서 두 합순서는 서로 순서동형이 아니다.`,
        solution: M`
- $\{*\}\oplus\mathbb N\to\mathbb N$을 $f(*)=0$, $f(n)=n+1$ ($n\in\mathbb N$)로 정의하면 엄격 증가 전단사이므로 $\{*\}\oplus\mathbb N\cong\mathbb N$이다.
- 반면 $\mathbb N\oplus\{*\}$에는 **최대원소** $*$가 존재하지만, $\mathbb N$에는 최대원소가 존재하지 않는다. 최대원소의 존재성은 순서동형에 의해 보존되는 성질이므로 $\mathbb N\oplus\{*\}\not\cong\mathbb N$이고, 따라서 $\{*\}\oplus\mathbb N\not\cong\mathbb N\oplus\{*\}$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`격자의 대수적 특성화와 비분배격자 $M_3$`,
        problem: M`(1) 격자 $(L,\le)$에서 $a\le b\iff a\wedge b=a\iff a\vee b=b$임을 보여라. (2) $M_3=\{\bot,x,y,z,\top\}$에서 $\bot<x,y,z<\top$ ($x,y,z$는 서로 비교 불가)로 정의된 격자가 분배법칙 $a\wedge(b\vee c)=(a\wedge b)\vee(a\wedge c)$를 만족하지 않음을 보여라.`,
        solution: M`
(1) $a\le b$이면 $a$는 $\{a,b\}$의 하계이고 $a$보다 큰 하계는 $a$ 이하일 수 없으므로 $a=\inf\{a,b\}=a\wedge b$다. 반대로 $a\wedge b=a$이면 $a\wedge b$는 $b$의 하계이므로 $a\le b$. 같은 논리로 $a\le b\iff a\vee b=b$도 성립한다.

(2) $M_3$에서 $a=x,\ b=y,\ c=z$로 두자.
- 좌변: $y\vee z=\top$이므로 $x\wedge(y\vee z)=x\wedge\top=x$.
- 우변: $x\wedge y=\bot$, $x\wedge z=\bot$이므로 $(x\wedge y)\vee(x\wedge z)=\bot\vee\bot=\bot$.
$x\ne\bot$이므로 분배법칙이 실패한다. (참고: Birkhoff의 정리에 따르면 격자가 분배격자일 필요충분조건은 다이아몬드 $M_3$와 오각형 $N_5$를 부분격자로 포함하지 않는 것이다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`정렬집합의 부분집합의 순서형`,
        problem: M`정렬집합 $(A,<)$의 임의의 부분집합 $B\subseteq A$에 대해, $(B,<)$는 $A$ 자체 또는 $A$의 어떤 엄격 초기절편 $I_a$와 순서동형임을 증명하여라.`,
        hint: M`비교 정리를 $A$와 $B$에 적용하고, $I_b\cong A$ ($b\in B$)가 가능한지 검토하자.`,
        solution: M`
$B$는 정렬집합 $A$의 부분집합이므로 $(B,<)$도 정렬집합이다. 정렬집합의 비교 정리를 $B$와 $A$에 적용하면 다음 셋 중 하나가 성립한다:
(i) $B\cong A$, (ii) 어떤 $a\in A$에 대해 $B\cong I_a^A$, (iii) 어떤 $b\in B$에 대해 $I_b^B\cong A$.

만약 (iii)이 성립한다고 가정하자. 순서동형사상 $f:A\to I_b^B$가 존재한다. 그런데 $I_b^B=\{x\in B:x<b\}\subseteq\{x\in A:x<b\}=I_b^A\subseteq A$이므로 $f:A\to A$는 엄격 증가 함수다. 앞의 증명 1에 의해 모든 $x\in A$에 대해 $x\le f(x)$여야 한다. 특히 $x=b$를 대입하면 $b\le f(b)$이지만 $f(b)\in I_b^B$이므로 $f(b)<b$, 모순이다!
따라서 (iii)은 불가능하고 (i) 또는 (ii)가 반드시 성립한다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Knaster-Tarski 고정점 정리로 Cantor-Schröder-Bernstein 증명하기`,
        problem: M`두 집합 $A,B$ 사이에 단사함수 $f:A\to B$와 $g:B\to A$가 존재할 때, 완비격자 $(\mathcal P(A),\subseteq)$ 위의 함수
$$\Phi(X)=A\setminus g(B\setminus f(X))$$
에 Knaster-Tarski 고정점 정리를 적용하여 전단사 $h:A\to B$를 구성하여라.`,
        solution: M`
1. **$\Phi$의 순서보존성:** $X\subseteq Y\subseteq A$이면 $f(X)\subseteq f(Y)$, 여집합을 취하면 $B\setminus f(Y)\subseteq B\setminus f(X)$, 상을 취하면 $g(B\setminus f(Y))\subseteq g(B\setminus f(X))$, 다시 여집합을 취하면
$$\Phi(X)=A\setminus g(B\setminus f(X))\subseteq A\setminus g(B\setminus f(Y))=\Phi(Y).$$
2. **고정점 존재:** $(\mathcal P(A),\subseteq)$는 완비격자이므로 Knaster-Tarski 정리에 의해 $\Phi(X_0)=X_0$인 $X_0\subseteq A$가 존재한다. 즉
$$A\setminus X_0=g(B\setminus f(X_0)).$$
3. **전단사 구성:** $h:A\to B$를
$$h(x)=\begin{cases} f(x) & (x\in X_0), \\ g^{-1}(x) & (x\in A\setminus X_0) \end{cases}$$
로 정의하자. $g$가 단사이고 $A\setminus X_0=g(B\setminus f(X_0))$이므로 $g^{-1}:A\setminus X_0\to B\setminus f(X_0)$은 잘 정의된 전단사다. 또한 $f|_{X_0}:X_0\to f(X_0)$도 전단사이며, $f(X_0)$와 $B\setminus f(X_0)$은 $B$의 분할을 이룬다. 따라서 $h:A\to B$는 전단사다!`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`유한 포셋에서의 Mirsky 정리`,
        problem: M`유한 부분순서집합 $(P,\le)$에서 가장 긴 사슬의 원소 개수가 $k$이면, $P$는 $k$개의 반사슬(antichain)의 합집합으로 분할할 수 있으며 $k-1$개 이하의 반사슬로는 분할할 수 없음을 증명하여라.`,
        hint: M`각 $x\in P$의 "높이" $h(x)$를 $x$로 끝나는 가장 긴 사슬의 길이로 정의하자.`,
        solution: M`
먼저 $P$가 $m$개의 반사슬 $A_1,\dots,A_m$으로 분할된다면, 길이 $k$인 사슬의 원소들은 서로 비교 가능하므로 어떤 두 원소도 같은 반사슬에 들어갈 수 없다. 비둘기집 원리에 의해 $m\ge k$다.

이제 $k$개의 반사슬로 분할할 수 있음을 보이자. 각 $x\in P$에 대해 $h(x)$를 "$x$를 최대원소로 갖는 사슬의 최대 길이"로 정의하자. 가장 긴 사슬의 길이가 $k$이므로 모든 $x\in P$에 대해 $1\le h(x)\le k$이다.
각 $i=1,\dots,k$에 대해 $A_i=\{x\in P:h(x)=i\}$라 두면 $P=A_1\sqcup\cdots\sqcup A_k$다.
각 $A_i$가 반사슬임을 보이자: 만약 $x,y\in A_i$가 $x<y$를 만족한다면, $x$로 끝나는 길이 $i$인 사슬 $c_1<\cdots<c_i=x$ 뒤에 $y$를 붙여 길이 $i+1$인 사슬을 만들 수 있으므로 $h(y)\ge i+1>i$가 되어 $y\in A_i$에 모순이다. 따라서 모든 $A_i$는 반사슬이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Cantor의 동형 정리 (끝점 없는 가산 조밀 전순서)`,
        problem: M`두 가산 무한 전순서집합 $(A,<_A)$와 $(B,<_B)$가 모두 **조밀**(임의의 $x<y$ 사이에 $z$ 존재)하고 **최대·최소원소가 없으면** $A\cong B$임을 왕복 논법(Back-and-forth method)으로 증명하여라.`,
        hint: M`$A=\{a_1,a_2,\dots\}$, $B=\{b_1,b_2,\dots\}$로 나열하고, 홀수 단계에서는 $A$의 첫 미배정 원소를, 짝수 단계에서는 $B$의 첫 미배정 원소를 매칭하자.`,
        solution: M`
$A=\{a_1,a_2,\dots\}$, $B=\{b_1,b_2,\dots\}$로 나열하자. 귀납적으로 유한 부분 순서동형사상들의 증가열 $f_0\subsetneq f_1\subsetneq f_2\subsetneq\cdots$을 구성한다($f_0=\varnothing$).
$f_n$까지 구성되어 정의역이 유한집합 $D_n\subseteq A$, 치역이 유한집합 $R_n\subseteq B$라 하자.

- **$n+1$이 홀수인 단계 (Forth):** $A\setminus D_n$에서 번호가 가장 작은 원소 $a$를 고른다. $a$는 유한집합 $D_n$의 원소들과의 크기 비교에 따라 다음 세 위치 중 하나에 놓인다: (i) $D_n$의 모든 원소보다 작음, (ii) $D_n$의 모든 원소보다 큼, (iii) $D_n$의 인접 두 원소 $x<_A a<_A y$ 사이.
  $B$에는 최소·최대원소가 없고 조밀하므로, 각각 (i) $R_n$의 모든 원소보다 작은 $b\in B$, (ii) $R_n$의 모든 원소보다 큰 $b\in B$, (iii) $f_n(x)<_B b<_B f_n(y)$인 $b\in B$를 고를 수 있다(가장 번호가 작은 것을 택하면 AC도 불필요). 이제 $f_{n+1}=f_n\cup\{(a,b)\}$로 둔다.
- **$n+1$이 짝수인 단계 (Back):** $B\setminus R_n$에서 번호가 가장 작은 원소 $b$를 고르고, 완전히 대칭적으로 $A$에서 순서를 보존하는 $a\in A\setminus D_n$을 골라 $f_{n+1}=f_n\cup\{(a,b)\}$로 둔다.

이제 $f=\bigcup_{n=0}^\infty f_n$이라 하자. 홀수 단계들로 모든 $a_k$가 정의역에, 짝수 단계들로 모든 $b_k$가 치역에 들어가므로 $f:A\to B$는 전단사이고, 각 $f_n$이 순서를 보존하므로 $f$는 순서동형사상이다. (특히 $\mathbb Q$는 이 성질을 갖는 유일한 가산 전순서다!)`,
      },
    ],
  },

  // ==================================================================
  // 3. 선택공리, 초른의 보조정리와 정렬정리
  // ==================================================================
  {
    id: 'u-choice',
    title: '선택공리, 초른의 보조정리와 정렬정리',
    summary: '선택공리(AC)의 동치 진술, 초른의 보조정리(Zorn), 정렬정리(WO)와 하우스도르프 극대원리, 동치성 증명, 수학 전반의 응용과 가산선택공리·Vitali·Banach-Tarski.',
    easy: M`유한 개의 바구니에 공이 들어 있으면 각 바구니에서 하나씩 꺼내는 건 별도 규칙 없이도 당연하다. 하지만 **무한히 많은** 바구니가 있고 각 바구니 안에서 어떤 공을 고를지 알려주는 규칙이 없을 때(러셀의 비유: 왼쪽·오른쪽 구분이 되는 무한 켤레의 신발은 규칙으로 고를 수 있지만, 구분이 없는 무한 켤레의 양말은 불가능하다), "그래도 동시에 하나씩 뽑는 함수가 존재한다"고 보장해 주는 것이 **선택공리(AC)**다.

- **세 얼굴을 가진 하나의 원리:** 언뜻 무해해 보이는 **선택공리(AC)**는, 대수·위상에서 만능 도구로 쓰이는 **초른의 보조정리(Zorn's Lemma)**, 그리고 충격적인 **"실수 전체도 자연수처럼 맨 앞부터 정렬할 수 있다"(정렬정리, WO)**와 ZF 공리계 위에서 완전히 동치다!
- **수학의 필수 엔진:** "모든 벡터공간에 기저가 있다", "단위원 있는 환에 극대이데알이 있다", "임의의 두 무한집합의 크기를 비교할 수 있다" 모두 AC 없이는 증명할 수 없다.
- **대가(역설):** AC를 받아들이면 길이를 잴 수 없는 **Vitali 집합**과, 공 하나를 유한 조각으로 쪼개 같은 크기의 공 두 개로 재조립하는 **Banach-Tarski 역설**도 함께 따라온다.`,
    concept: M`
**선택공리(Axiom of Choice, AC)의 동치 진술들.** ZF 공리계 위에서 다음 진술들은 모두 동치다.
1. **(선택함수)** 비어있지 않은 집합들의 임의의 모임 $\mathcal F$에 대해, 모든 $A\in\mathcal F$마다 $f(A)\in A$를 만족하는 **선택함수** $f:\mathcal F\to\bigcup\mathcal F$가 존재한다.
2. **(곱집합)** 비어있지 않은 집합들의 임의의 족 $\{A_i\}_{i\in I}$에 대해 카르테시안 곱 $\prod_{i\in I}A_i=\left\{f:I\to\bigcup_{i\in I}A_i\ \middle|\ \forall i\in I,\ f(i)\in A_i\right\}$는 비어있지 않다.
3. **(횡단집합)** 서로소이고 비어있지 않은 집합들의 모임 $\mathcal F$에 대해, 모든 $A\in\mathcal F$마다 $|T\cap A|=1$인 집합 $T\subseteq\bigcup\mathcal F$가 존재한다.
4. **(오른쪽 역함수)** 모든 전사함수 $g:X\to Y$는 $g\circ s=\mathrm{id}_Y$를 만족하는 오른쪽 역함수(단면, section) $s:Y\to X$를 가진다.

**초른의 보조정리, 하우스도르프 극대원리, 정렬정리.**
- **초른의 보조정리(Zorn's Lemma):** 비어있지 않은 부분순서집합 $(P,\le)$의 모든 사슬(전순서 부분집합)이 $P$ 안에 상계를 가지면, $P$는 적어도 하나의 극대원소를 가진다.
- **하우스도르프 극대원리(HMP):** 모든 부분순서집합 $(P,\le)$은 극대 사슬(더 큰 사슬에 진포함되지 않는 사슬)을 가진다.
- **정렬정리(Well-Ordering Theorem, WO; Zermelo 1904):** 임의의 집합 $X$ 위에는 $X$를 정렬집합으로 만드는 순서 $<$가 존재한다.

**대동치 정리.** ZF 공리계 위에서
$$\text{AC}\iff\text{Zorn's Lemma}\iff\text{HMP}\iff\text{WO}\iff\text{기수의 삼분법}\iff\text{Tychonoff 정리}.$$
표준 순환 증명은 $\text{AC}\implies\text{Zorn}\implies\text{WO}\implies\text{AC}$이다.

**초른의 보조정리 적용 4단계 템플릿.** (1) 후보들을 모은 비어있지 않은 poset $(P,\le)$를 설정한다(보통 포함관계 $\subseteq$ 또는 함수 확장). (2) 임의의 사슬 $\mathcal C\subseteq P$의 합집합 $\bigcup\mathcal C$가 여전히 $P$에 속함을 보인다(여기서 "유한성"이 결정적 역할을 한다). (3) Zorn으로 극대원소 $M\in P$를 얻는다. (4) $M$이 원하는 전체 성질을 만족하지 않으면 한 원소를 덧붙여 $M$보다 진하게 큰 원소를 만들어 모순을 낸다.

**대표 응용.**
- 모든 벡터공간은 기저(Hamel basis)를 가진다 (Blass 1984: 사실 이 명제는 AC 자체와 동치다!).
- 단위원 $1\ne 0$을 가진 모든 환의 진이데알은 극대이데알에 포함된다 (Krull 정리; 역시 AC와 동치).
- 모든 무한집합은 가산무한 부분집합을 포함한다(Dedekind 무한 $\iff$ 무한; 가산선택공리로 충분).

**약한 선택공리와 역설, 독립성.**
- **가산선택공리($\text{AC}_\omega$):** 가산 개의 비공집합족에 대한 선택함수 존재. "가산 개의 가산집합의 합집합은 가산", "$\mathbb R$에서 수열연속 $\iff$ 연속", "르베그 측도의 가산가법성" 등에 필수다.
- **의존선택공리(DC):** 이전 선택에 의존하여 가산 수열을 뽑는 원리($\text{AC}\implies\text{DC}\implies\text{AC}_\omega$). Baire 범주 정리와 동치다.
- **역설적 결과:** AC를 쓰면 르베그 비가측 **Vitali 집합**이 존재하고, $\mathbb R^3$의 닫힌 단위공을 유한 개(최소 $5$개)의 조각으로 분해해 강체운동(평행이동·회전)만으로 원래와 같은 크기 공 $2$개로 재조립할 수 있다(**Banach-Tarski 역설**).
- **독립성:** Gödel(1938)은 ZF가 무모순이면 ZFC도 무모순임을 보였고, Cohen(1963)은 강제법으로 $\text{ZF}+\lnot\text{AC}$도 무모순임을 증명했다.
`,
    proofs: [
      {
        title: M`$\text{Zorn's Lemma}\implies\text{정렬정리(WO)}$`,
        statement: M`초른의 보조정리를 가정하면, 임의의 집합 $X$ 위에 정렬순서가 존재한다.`,
        proof: M`
집합 $X$가 주어졌을 때, $X$의 부분집합과 그 위의 정렬순서로 이루어진 쌍들의 모임
$$\mathcal P=\{(A,<_A) : A\subseteq X,\ <_A\text{는 }A\text{ 위의 정렬순서}\}$$
을 생각하자. $(\varnothing,\varnothing)\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.
$\mathcal P$ 위에 **초기절편 확장 순서** $\preceq$를 다음과 같이 정의한다:
$$(A,<_A)\preceq(B,<_B)\iff A\subseteq B,\quad <_B|_A=<_A,\quad\text{그리고 }A\text{는 }B\text{의 초기절편}.$$
(즉 $b\in B,\ a\in A,\ b<_B a\implies b\in A$.) $\preceq$가 부분순서임은 쉽게 확인된다.

**사슬의 상계:** $\mathcal C=\{(A_i,<_i)\}_{i\in I}$가 $\mathcal P$의 사슬이라 하자. $A=\bigcup_{i\in I}A_i$, $<=\bigcup_{i\in I}<_i$로 두자.
- 두 원소 $x,y\in A$는 어떤 공통 $A_k$에 속하므로 $<$는 $A$ 위의 잘 정의된 전순서다.
- 임의의 비공집합 $S\subseteq A$에 대해, 어떤 $s\in S\cap A_i$를 잡자. $S\cap A_i\ne\varnothing$이므로 $A_i$에서의 최소원소 $m=\min_i(S\cap A_i)$가 존재한다. 임의의 $y\in S$는 어떤 $A_j$에 속하는데, $(A_j,<_j)\preceq(A_i,<_i)$이면 $y\in S\cap A_i$이므로 $m\le y$이고, $(A_i,<_i)\preceq(A_j,<_j)$이면 $A_i$가 $A_j$의 초기절편이므로 $y<m$이면 $y\in A_i$가 되어 $m$의 최소성에 모순, 따라서 $m\le y$다. 즉 $m=\min S$이므로 $(A,<)\in\mathcal P$다.
- 같은 논리로 각 $A_i$는 $A$의 초기절편이므로 $(A_i,<_i)\preceq(A,<)$다.

**극대원소:** 초른의 보조정리에 의해 $\mathcal P$에 극대원소 $(M,<_M)$이 존재한다. 만약 $M\ne X$라면 원소 $x_0\in X\setminus M$을 하나 골라 $M'=M\cup\{x_0\}$ 위에 $x_0$를 $M$의 모든 원소보다 큰 최대원소로 두는 정렬순서 $<_{M'}$을 줄 수 있다. 그러면 $(M,<_M)\prec(M',<_{M'})$가 되어 극대성에 모순이다. 따라서 $M=X$이고 $<_M$은 $X$ 위의 정렬순서다.`,
      },
      {
        title: M`$\text{WO}\implies\text{AC}$ 및 전사함수의 오른쪽 역함수 동치성`,
        statement: M`(1) 정렬정리(WO)는 선택공리(AC)를 함의한다. (2) 선택공리(AC)는 "모든 전사함수 $g:X\to Y$가 오른쪽 역함수 $s:Y\to X$를 가진다"와 동치다.`,
        proof: M`
(1) **$\text{WO}\implies\text{AC}$:** 비어있지 않은 집합들의 모임 $\mathcal F$가 주어졌다고 하자. 합집합 $U=\bigcup\mathcal F$에 정렬정리를 적용하여 정렬순서 $<$를 하나 고정한다. 이제 각 $A\in\mathcal F$는 $U$의 비어있지 않은 부분집합이므로 $<$-최소원소 $\min_<(A)\in A$가 유일하게 존재한다. 함수 $f:\mathcal F\to U$를 $f(A)=\min_<(A)$로 정의하면 $f$는 $\mathcal F$의 선택함수다.

(2) **$\text{AC}\implies\text{오른쪽 역함수}$:** $g:X\to Y$가 전사함수라 하자. 각 $y\in Y$에 대해 원상 $A_y=g^{-1}(\{y\})\subseteq X$는 비어있지 않다. AC에 의해 집합족 $\{A_y:y\in Y\}$의 선택함수 $f$가 존재한다. 이제 $s:Y\to X$를 $s(y)=f(g^{-1}(\{y\}))$로 정의하면, 모든 $y\in Y$에 대해 $s(y)\in g^{-1}(\{y\})$, 즉 $g(s(y))=y$이므로 $g\circ s=\mathrm{id}_Y$다.

**$\text{오른쪽 역함수}\implies\text{AC}$:** 비어있지 않은 집합들의 모임 $\mathcal F$가 주어졌다고 하자.
$$X=\{(A,a) : A\in\mathcal F,\ a\in A\},\qquad Y=\mathcal F$$
로 두고 사영 $g:X\to Y$를 $g(A,a)=A$로 정의하자. 모든 $A\in\mathcal F$가 비어있지 않으므로 $g$는 전사함수다. 가정에 의해 $g\circ s=\mathrm{id}_{\mathcal F}$인 오른쪽 역함수 $s:\mathcal F\to X$가 존재한다. 각 $A\in\mathcal F$에 대해 $s(A)=(A,a_A)$ 꼴($a_A\in A$)이므로 $f(A)=a_A$로 정의하면 $f$는 $\mathcal F$의 선택함수다.`,
      },
      {
        title: M`$\text{AC}\implies\text{Zorn's Lemma}$`,
        statement: M`선택공리(AC)를 가정하면 초른의 보조정리가 성립한다.`,
        proof: M`
비어있지 않은 부분순서집합 $(P,\le)$의 모든 사슬이 $P$ 안에 상계를 가지지만, 결론을 부정하여 $P$에 **극대원소가 없다**고 가정하자.

1. **엄격 상계 선택함수:** 임의의 사슬 $C\subseteq P$에 대해, $C$의 상계 $u\in P$가 존재하고 $u$는 극대원소가 아니므로 $u<x$인 $x\in P$가 존재한다. 따라서 $C$의 엄격 상계 집합 $U(C)=\{x\in P:\forall c\in C,\ c<x\}$는 모든 사슬 $C$에 대해 비어있지 않다($C=\varnothing$이면 $U(\varnothing)=P\ne\varnothing$). AC에 의해 모든 사슬 $C\subseteq P$마다 $g(C)\in U(C)$를 고르는 선택함수 $g$가 존재한다.
2. **$g$-사슬의 정의:** 부분집합 $A\subseteq P$가 $(A,\le)$로 정렬집합이고, 모든 $a\in A$에 대해 $a=g(I_a^A)$ (단, $I_a^A=\{x\in A:x<a\}$)를 만족할 때 $A$를 **$g$-사슬**이라 부르자.
3. **핵심 보조정리 (두 $g$-사슬의 비교):** 임의의 두 $g$-사슬 $A,B$에 대해, 한쪽은 다른 쪽의 초기절편이다.
   *증명:* 정렬집합의 비교 정리에 의해 일반성을 잃지 않고 $A$에서 $B$의 어떤 초기절편 $I$로 가는 순서동형사상 $\varphi:A\to I$가 존재한다. 만약 $D=\{x\in A:\varphi(x)\ne x\}\ne\varnothing$이면 $m=\min D$에 대해 모든 $x\in I_m^A$에서 $\varphi(x)=x$다. $I$가 $B$의 초기절편이고 $\varphi$가 순서동형이므로 $I_{\varphi(m)}^B=\varphi(I_m^A)=I_m^A$가 된다. 두 집합 모두 $g$-사슬이므로 $m=g(I_m^A)=g(I_{\varphi(m)}^B)=\varphi(m)$이 되어 모순이다. 따라서 $\varphi=\mathrm{id}_A$이고 $A=I$는 $B$의 초기절편이다.
4. **극대 $g$-사슬과 모순:** 모든 $g$-사슬들의 합집합 $W=\bigcup\{A\subseteq P:A\text{는 }g\text{-사슬}\}$을 생각하자.
   - 임의의 비공집합 $S\subseteq W$에서 $s\in S\cap A$ ($A$는 $g$-사슬)를 잡으면, 핵심 보조정리에 의해 $m=\min(S\cap A)$가 $S$ 전체의 최소원소가 된다. 따라서 $W$는 정렬집합이다.
   - 임의의 $a\in W$가 $g$-사슬 $A$에 속하면 핵심 보조정리에 의해 $I_a^W=I_a^A$이므로 $a=g(I_a^A)=g(I_a^W)$다. 즉 $W$ 자체가 $g$-사슬이다!
   - 이제 $W$는 사슬이므로 $w=g(W)\in U(W)$가 존재하여 $w\notin W$이고 $\forall x\in W,\ x<w$다. 그러면 $W'=W\cup\{w\}$도 $I_w^{W'}=W$이므로 $g$-사슬이 된다! 따라서 $W'\subseteq W$여야 하고 $w\in W$가 되어 $w\notin W$에 모순이다.

그러므로 $P$에는 반드시 극대원소가 존재한다.`,
      },
      {
        title: 'Krull 정리: 단위원 있는 환의 극대이데알 존재',
        statement: M`단위원 $1\ne 0$을 가진 임의의 환(가환 또는 비가환) $R$에서 모든 진이데알 $I_0\subsetneq R$은 적어도 하나의 극대이데알 $M$에 포함된다.`,
        proof: M`
$I_0$를 포함하는 $R$의 모든 진(좌/양쪽)이데알들의 모임
$$\mathcal P=\{I : I\text{는 }R\text{의 진이데알이고 }I_0\subseteq I\}$$
에 포함관계 $\subseteq$를 주자. $I_0\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.
여기서 핵심 관찰은 이데알 $I$가 진이데알($I\ne R$)일 필요충분조건이 **$1\notin I$**라는 점이다($1\in I\implies \forall r\in R,\ r=r\cdot 1\in I\implies I=R$).

이제 $\mathcal C\subseteq\mathcal P$를 비어있지 않은 사슬이라 하고 $U=\bigcup\mathcal C$라 두자.
1. **$U$는 이데알이다:** $a,b\in U$이면 $a\in I_1,\ b\in I_2$인 $I_1,I_2\in\mathcal C$가 존재한다. $\mathcal C$가 사슬이므로 일반성을 잃지 않고 $I_1\subseteq I_2$라 하면 $a,b\in I_2$이므로 $a-b\in I_2\subseteq U$. 또한 $r\in R,\ a\in I_1$이면 $ra,ar\in I_1\subseteq U$. $I_0\subseteq U$도 자명하다.
2. **$U$는 진이데알이다:** 모든 $I\in\mathcal C$에 대해 $1\notin I$이므로 $1\notin\bigcup\mathcal C=U$, 즉 $U\ne R$이다! 따라서 $U\in\mathcal P$는 $\mathcal C$의 상계다.

초른의 보조정리에 의해 $\mathcal P$는 극대원소 $M$을 가진다. $M$은 $I_0$를 포함하는 진이데알이며, $M\subsetneq J\subseteq R$인 이데알 $J$는 $J\notin\mathcal P$이므로 반드시 $J=R$이어야 한다. 즉 $M$은 $I_0$를 포함하는 극대이데알이다. (단위원 $1$이 없으면 $U=R$이 되는 것을 막을 수 없어 정리가 실제로 실패한다!)`,
      },
    ],
    examples: [
      {
        title: 'Zorn의 보조정리 실전: 임의의 벡터공간의 기저(Hamel Basis) 존재',
        problem: M`체 $F$ 위의 임의의 벡터공간 $V$는 기저(선형독립이면서 $V$를 생성하는 부분집합)를 가짐을 초른의 보조정리로 증명하여라.`,
        solution: M`
$V$의 모든 선형독립 부분집합들의 모임 $\mathcal P=\{B\subseteq V: B\text{는 선형독립}\}$에 포함순서 $\subseteq$를 주자. $\varnothing\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.

1. **사슬의 상계:** $\mathcal C\subseteq\mathcal P$가 사슬일 때 $U=\bigcup\mathcal C$가 선형독립임을 보이자. 임의의 **유한 개**의 벡터 $v_1,\dots,v_n\in U$와 스칼라 $c_1,\dots,c_n\in F$가 $\sum_{k=1}^n c_k v_k=0$을 만족한다고 하자. 각 $v_k\in B_k$ ($B_k\in\mathcal C$)이고 $\mathcal C$가 사슬이므로, 유한 개 $B_1,\dots,B_n$ 중 가장 큰 원소 $B_m$이 모든 $v_1,\dots,v_n$을 포함한다. $B_m$이 선형독립이므로 $c_1=\cdots=c_n=0$이다. 따라서 $U\in\mathcal P$는 $\mathcal C$의 상계다.
2. **극대원소가 기저임:** Zorn의 보조정리에 의해 극대 선형독립 집합 $B\in\mathcal P$가 존재한다. 만약 $\operatorname{span}(B)\ne V$라면 $v\in V\setminus\operatorname{span}(B)$를 잡을 수 있고, 그러면 $B\cup\{v\}$도 선형독립이 되어 $B$의 극대성에 모순이다. 따라서 $\operatorname{span}(B)=V$이고 $B$는 $V$의 기저다.

(특히 $\mathbb R$은 $\mathbb Q$ 위의 벡터공간이므로 비가산 기저인 **Hamel 기저**를 가진다.)`,
      },
      {
        title: M`가산선택공리($\text{AC}_\omega$)가 숨어 있는 고전 정리들`,
        problem: M`다음 증명에서 가산선택공리 $\text{AC}_\omega$가 정확히 어느 한 줄에서 쓰이는지 짚어라: "가산 개의 가산집합 $A_1,A_2,\dots$의 합집합 $\bigcup_{n=1}^\infty A_n$은 가산이다."`,
        solution: M`
흔히 "각 $A_n$이 가산이므로 $A_n=\{a_{n,1},a_{n,2},\dots\}$로 나열한 뒤 $(n,k)\mapsto a_{n,k}$로 $\mathbb N\times\mathbb N$에서 $\bigcup A_n$으로의 전사함수를 만든다"고 증명한다.
바로 **"각 $A_n$마다 나열(전사함수 $f_n:\mathbb N\to A_n$)을 하나씩 동시에 고르는 단계"**에서 $\text{AC}_\omega$가 쓰인다!
각 $n\in\mathbb N$에 대해 전사함수들의 집합 $E_n=\{f:\mathbb N\to A_n\mid f\text{는 전사}\}$는 비어있지 않지만, 무한히 많은 $n$에 대해 각각의 $E_n$에서 대표원 $f_n$ 하나를 일제히 뽑으려면 $\{E_n\}_{n=1}^\infty$ 위의 선택함수가 필요하다. 실제로 $\text{ZF}$만으로는 "실수 $\mathbb R$이 가산 개의 가산집합의 합집합이다"가 무모순임이 알려져 있다(Feferman-Lévy 모형).`,
      },
      {
        title: 'Vitali 비가측집합 구성',
        problem: M`선택공리를 사용하여 $[0,1]$의 부분집합 중 르베그 가측이 아닌 집합(Vitali 집합)을 구성하여라.`,
        solution: M`
$[0,1]$ 위에 동치관계 $x\sim y\iff x-y\in\mathbb Q$를 정의하자. 동치류들은 서로소이고 비어있지 않은 집합들의 모임을 이룬다.
**선택공리**에 의해 각 동치류에서 정확히 하나의 원소를 뽑아 만든 횡단집합 $V\subseteq[0,1]$가 존재한다.
이제 유리수 집합 $Q=\mathbb Q\cap[-1,1]$은 가산이므로 $Q=\{q_1,q_2,\dots\}$로 나열하고 평행이동 $V_n=V+q_n=\{v+q_n:v\in V\}$을 생각하자.
1. **서로소성:** $V_m\cap V_n\ne\varnothing$이면 $v_1+q_m=v_2+q_n\implies v_1-v_2=q_n-q_m\in\mathbb Q\implies v_1\sim v_2$. $V$는 각 동치류에서 하나만 뽑았으므로 $v_1=v_2$, 즉 $q_m=q_n$ ($m=n$).
2. **포함 관계:** 임의의 $x\in[0,1]$에 대해 $x\sim v$인 $v\in V$가 있고 $x-v\in\mathbb Q\cap[-1,1]=Q$이므로 $x\in V_n$인 $n$이 존재한다. 또한 $V_n\subseteq[-1,2]$이므로
$$[0,1]\subseteq\bigsqcup_{n=1}^\infty V_n\subseteq[-1,2].$$
만약 $V$가 르베그 가측이라면 평행이동 불변성으로 $m(V_n)=m(V)$이고 가산가법성으로
$$1\le\sum_{n=1}^\infty m(V)\le 3.$$
그런데 $m(V)=0$이면 합은 $0<1$이고, $m(V)>0$이면 합은 $\infty>3$이므로 어느 쪽도 모순이다! 따라서 $V$는 르베그 비가측집합이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '초른의 보조정리 가설 검증',
        problem: M`다음 부분순서집합 $(P,\le)$에 대해 (a) 모든 사슬이 상계를 갖는지, (b) 극대원소가 존재하는지 각각 판정하여라. (1) $(\mathbb R,<)$, (2) $([0,1),<)$, (3) $(\mathbb N,\ge)$ (역순서), (4) 무한집합 $X$의 유한 부분집합 전체 $(\mathcal P_{\text{fin}}(X),\subseteq)$.`,
        answer: M`(1) 사슬 상계 X, 극대 X; (2) 사슬 상계 X, 극대 X; (3) 사슬 상계 O, 극대 O ($0$); (4) 사슬 상계 X, 극대 X`,
        solution: M`
- (1) $\mathbb R$ 자체가 사슬이지만 상계가 없다. 극대원소 없음.
- (2) $[0,1)$ 자체가 사슬이지만 $[0,1)$ 안에 상계가 없다($1\notin[0,1)$). 극대원소 없음.
- (3) 역순서 $a\preceq b\iff a\ge b$에서는 $0$이 최대원소이므로 모든 사슬의 상계가 $0$으로 존재하고, 극대원소는 $0$이다.
- (4) $X$가 무한이므로 서로 다른 $x_1,x_2,\dots\in X$를 뽑으면 사슬 $\{x_1\}\subsetneq\{x_1,x_2\}\subsetneq\cdots$의 합집합은 무한집합이라 $\mathcal P_{\text{fin}}(X)$ 안에 상계가 없다. 극대원소도 없다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`AC 동치성: 선택함수 $\iff$ 비공집합들의 곱집합 비공집합`,
        problem: M`ZF 공리계 위에서 "임의의 비공집합족 $\mathcal F$에 선택함수가 존재한다"와 "임의의 비공집합 족 $\{A_i\}_{i\in I}$에 대해 $\prod_{i\in I}A_i\ne\varnothing$이다"가 동치임을 증명하여라.`,
        solution: M`
($\Rightarrow$) 비공집합 족 $\{A_i\}_{i\in I}$가 주어졌다고 하자. 집합족 $\mathcal F=\{A_i:i\in I\}$는 비공집합들의 모임이므로 선택함수 $g:\mathcal F\to\bigcup\mathcal F$가 존재한다. 이제 $f:I\to\bigcup_{i\in I}A_i$를 $f(i)=g(A_i)$로 정의하면 모든 $i\in I$에 대해 $f(i)\in A_i$이므로 $f\in\prod_{i\in I}A_i$, 즉 곱집합은 비어있지 않다.

($\Leftarrow$) 비공집합족 $\mathcal F$가 주어졌을 때, 지표집합을 $I=\mathcal F$로 두고 각 $A\in\mathcal F$에 대해 $X_A=A$로 놓자. 가정에 의해 $\prod_{A\in\mathcal F}X_A\ne\varnothing$이므로 원소 $f\in\prod_{A\in\mathcal F}A$가 존재한다. 정의에 의해 $f:\mathcal F\to\bigcup\mathcal F$는 모든 $A\in\mathcal F$에 대해 $f(A)\in A$를 만족하므로 선택함수다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '유한 족의 선택함수는 AC가 필요 없다',
        problem: M`유한 개의 비공집합 $A_1,\dots,A_n$에 대해서는 선택공리를 쓰지 않고 ZF(수학적 귀납법)만으로 선택함수 $f:\{1,\dots,n\}\to\bigcup_{k=1}^n A_k$ ($f(k)\in A_k$)가 존재함을 증명하여라.`,
        solution: M`
$n$에 대한 수학적 귀납법을 쓴다.
- **$n=0$:** 공함수 $\varnothing$이 유일한 선택함수다. ($n=1$: $A_1\ne\varnothing$이므로 존재기호 제거로 어떤 $a_1\in A_1$이 존재하고 $f=\{(1,a_1)\}$가 선택함수다.)
- **$n\to n+1$:** $A_1,\dots,A_n$에 대한 선택함수 $f_n$이 존재한다고 가정하자. $A_{n+1}\ne\varnothing$이므로 원소 $a_{n+1}\in A_{n+1}$이 존재한다. 이제 $f_{n+1}=f_n\cup\{(n+1,a_{n+1})\}$은 쌍 공리와 합집합 공리로 집합이며 $\{1,\dots,n+1\}$ 위의 선택함수다.

(주의: 귀납법은 임의의 유한 $n$에 대해 존재를 증명하지만, $n\to\infty$ 극한에서 무한 개의 선택을 묶는 함수의 존재는 보장하지 않는다!)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`하우스도르프 극대원리(HMP) $\iff$ 초른의 보조정리(Zorn)`,
        problem: M`ZF 공리계 위에서 하우스도르프 극대원리(HMP)와 초른의 보조정리(Zorn)가 서로 동치임을 증명하여라.`,
        solution: M`
($\text{HMP}\implies\text{Zorn}$) 비어있지 않은 poset $(P,\le)$의 모든 사슬이 상계를 갖는다고 하자. HMP에 의해 $P$에는 극대 사슬 $C$가 존재한다. 가정에 의해 $C$는 $P$ 안에 상계 $m$을 가진다. 이제 $m$이 $P$의 극대원소임을 보이자: 만약 $m<x$인 $x\in P$가 있다면 모든 $c\in C$에 대해 $c\le m<x$이므로 $x\notin C$이고 $C\cup\{x\}$는 $C$를 진포함하는 사슬이 되어 $C$의 극대성에 모순이다. 따라서 $m$은 $P$의 극대원소다.

($\text{Zorn}\implies\text{HMP}$) 임의의 poset $(P,\le)$에 대해, $P$의 모든 사슬들의 모임 $\mathcal K=\{C\subseteq P:C\text{는 사슬}\}$에 포함순서 $\subseteq$를 주자. $\varnothing\in\mathcal K$이므로 $\mathcal K\ne\varnothing$이다. $\mathcal K$의 임의의 사슬 $\mathcal T\subseteq\mathcal K$에 대해 $U=\bigcup\mathcal T$를 잡으면, 임의의 $x,y\in U$는 어떤 $C_1,C_2\in\mathcal T$에 속하고 $C_1\subseteq C_2$ 또는 $C_2\subseteq C_1$이므로 한 사슬 안에서 비교 가능하다. 즉 $U\in\mathcal K$는 $\mathcal T$의 상계다. Zorn의 보조정리에 의해 $\mathcal K$는 극대원소(즉 $P$의 극대 사슬)를 가진다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: 'Szpilrajn 확장 정리: 모든 부분순서는 전순서로 확장 가능',
        problem: M`초른의 보조정리를 사용하여, 임의의 부분순서집합 $(X,\le)$의 순서 $\le$를 포함하는 전순서 $\preceq$ ($x\le y\implies x\preceq y$)가 $X$ 위에 존재함을 증명하여라.`,
        hint: M`부분순서들의 모임에서 극대원소 $\preceq$를 잡은 뒤, 비교 불가능한 쌍 $(a,b)$가 있으면 $a\prec b$를 추가하고 추이적 폐포를 취하자.`,
        solution: M`
$\le$를 포함하는 $X$ 위의 모든 부분순서(관계 $R\subseteq X\times X$)들의 모임 $\mathcal P$에 포함순서 $\subseteq$를 주자. $\le\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.
$\mathcal C\subseteq\mathcal P$가 사슬이면 $U=\bigcup\mathcal C$는 반사적·반대칭적·추이적임이 유한 원소($2$개 또는 $3$개)가 $\mathcal C$의 한 원소에 포함됨으로부터 바로 확인되므로 $U\in\mathcal P$다.
Zorn의 보조정리에 의해 $\mathcal P$는 극대 부분순서 $\preceq$를 가진다.

$\preceq$가 전순서임을 보이자. 비교 불가능한 두 원소 $a,b\in X$ ($a\not\preceq b$이고 $b\not\preceq a$)가 존재한다고 가정하고 새 관계 $R$을
$$x\mathrel{R}y\iff (x\preceq y)\ \lor\ (x\preceq a\land b\preceq y)$$
로 정의하자.
- 반사성: $\preceq\subseteq R$이므로 자명.
- 반대칭성: $x\mathrel{R}y$이고 $y\mathrel{R}x$라 하자. 둘 다 $\preceq$에서 오면 $x=y$. 만약 $x\preceq a\land b\preceq y$이고 $y\preceq x$이면 $b\preceq y\preceq x\preceq a\implies b\preceq a$로 모순. 둘 다 새 조건이면 $b\preceq y\preceq a\implies b\preceq a$로 역시 모순이다.
- 추이성: $x\mathrel{R}y$이고 $y\mathrel{R}z$일 때 $4$가지 경우를 확인하면, $(x\preceq a\land b\preceq y)$와 $(y\preceq a\land b\preceq z)$의 조합은 $b\preceq a$ 모순으로 불가능하고, 나머지 $3$가지는 모두 $x\mathrel{R}z$를 준다.

따라서 $R\in\mathcal P$이고 $(a,b)\in R\setminus{\preceq}$이므로 $\preceq$의 극대성에 모순이다. 고로 $\preceq$는 전순서다.`,
      },
      {
        difficulty: 2,
        title: M`$\mathbb Z$와 $\mathbb Q$ 위의 명시적 정렬순서 (AC 불필요)`,
        problem: M`AC 없이도 가산집합은 명시적으로 정렬할 수 있다. (1) $\mathbb Z$ 위에 $0\prec 1\prec -1\prec 2\prec -2\prec\cdots$로 정의된 순서 $\prec$에서 집합 $S=\{-5,-3,2,4\}$의 $\prec$-최소원소와 $\prec$-최대원소를 구하고, (2) 양의 유리수 $\mathbb Q^+$를 기약분수 $p/q$ ($p,q\in\mathbb N^+,\ \gcd(p,q)=1$)로 쓸 때 $p+q$의 크기와 분자 $p$의 크기를 이용한 명시적 정렬순서 $\triangleleft$를 정의하고 처음 $6$개 원소를 나열하여라.`,
        answer: M`(1) 최소원소 $2$, 최대원소 $-5$; (2) $p_1/q_1\triangleleft p_2/q_2\iff (p_1+q_1<p_2+q_2)\lor(p_1+q_1=p_2+q_2\land p_1<p_2)$, 처음 $6$개: $1,\ \frac12,\ 2,\ \frac13,\ 3,\ \frac14$`,
        solution: M`
(1) $\prec$에 의한 나열 순서는 $0,1,-1,2,-2,3,-3,4,-4,5,-5,\dots$이다. $S=\{-5,-3,2,4\}$의 원소들이 등장하는 순서는 $2\prec -3\prec 4\prec -5$이므로 최소원소는 $2$, 최대원소는 $-5$다.

(2) 각 기약분수 $p/q\in\mathbb Q^+$에 쌍 $(p+q,p)\in\mathbb N^+\times\mathbb N^+$을 대응시키면 단사이므로, $\mathbb N^+\times\mathbb N^+$의 사전식 순서를 끌어온 관계 $\triangleleft$는 $\mathbb Q^+$ 위의 정렬순서다.
$p+q$ 값에 따라 차례로 나열하면:
- $p+q=2$: $1/1=1$
- $p+q=3$: $1/2,\ 2/1=2$
- $p+q=4$: $1/3,\ 3/1=3$ ($2/2$는 기약 아님)
- $p+q=5$: $1/4,\ 2/3,\ 3/2,\ 4/1$
따라서 처음 $6$개 원소는 $1,\ \frac12,\ 2,\ \frac13,\ 3,\ \frac14$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '연결 그래프(무한 그래프 포함)의 신장트리 존재',
        problem: M`꼭짓점 집합 $V$가 무한일 수도 있는 임의의 연결 그래프 $G=(V,E)$에는 신장트리(spanning tree: 모든 꼭짓점을 포함하고 순환이 없는 연결 부분그래프)가 존재함을 초른의 보조정리로 증명하여라.`,
        hint: M`$G$의 부분그래프 중 순환(cycle)이 없는 변 집합(forest)들의 모임에 포함순서를 주자.`,
        solution: M`
$G$의 변 집합 $E$의 부분집합 중 순환(cycle)을 포함하지 않는 것들의 모임
$$\mathcal P=\{F\subseteq E : (V,F)\text{는 순환이 없다 (forest)}\}$$
에 포함순서 $\subseteq$를 주자. $\varnothing\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.
1. **사슬의 상계:** $\mathcal C\subseteq\mathcal P$가 사슬일 때 $U=\bigcup\mathcal C$라 하자. 만약 $(V,U)$에 순환이 있다면, 순환은 **유한 개**의 변 $e_1,\dots,e_k\in U$로 이루어진다. $\mathcal C$가 사슬이므로 이 유한 개의 변을 모두 포함하는 $F_0\in\mathcal C$가 존재하여 $(V,F_0)$에 순환이 있다는 모순이 생긴다. 따라서 $U\in\mathcal P$.
2. **극대원소가 신장트리임:** Zorn의 보조정리로 극대원소 $T\in\mathcal P$를 얻는다. $(V,T)$는 순환이 없다. 이제 연결성만 보이면 된다. 만약 $(V,T)$가 비연결이면 서로 다른 두 연결성분 $C_1,C_2$가 존재한다. 원래 그래프 $G$가 연결이므로 $C_1$과 $C_2$를 잇는 경로가 존재하고, 그 경로 위에는 한 끝점이 $C_1$, 다른 끝점이 $V\setminus C_1$에 속하는 변 $e\in E\setminus T$가 반드시 존재한다. 그러면 $T\cup\{e\}$는 서로 다른 두 연결성분을 이었으므로 순환을 만들지 않으며($T\cup\{e\}\in\mathcal P$), $T$의 극대성에 모순이다. 따라서 $(V,T)$는 연결이며 신장트리다.`,
      },
      {
        difficulty: 2,
        title: M`ZF vs $\text{AC}_\omega$ vs 전체 AC 필요성 판별`,
        problem: M`다음 명제들을 (A) ZF만으로 증명 가능, (B) $\text{AC}_\omega$로 충분(ZF만으로는 불가), (C) 전체 AC 필요($\text{AC}_\omega$로 불충분)로 분류하여라. (1) $\mathbb Q$ 위의 정렬순서 존재, (2) $\mathbb R$ 위의 정렬순서 존재, (3) 가산 개의 비공집합의 곱집합은 비어있지 않음, (4) 임의의 무한집합은 가산무한 부분집합을 가짐, (5) $5$개의 비공집합의 곱집합은 비어있지 않음.`,
        answer: M`(A) ZF만으로 가능: (1), (5); (B) $\text{AC}_\omega$로 충분: (3), (4); (C) 전체 AC 필요: (2)`,
        solution: M`
- (1) **ZF만으로 가능:** $\mathbb Q$는 명시적 전단사로 $\mathbb N$과 대등하므로 $\mathbb N$의 순서를 옮겨 오면 된다.
- (2) **전체 AC 필요:** $\mathbb R$의 정렬 가능성은 $\text{ZF}+\text{DC}$ (따라서 $\text{ZF}+\text{AC}_\omega$)에서 독립적이다(Solovay 모형 등).
- (3) **$\text{AC}_\omega$로 충분:** 정의상 $\text{AC}_\omega$ 자체다.
- (4) **$\text{AC}_\omega$로 충분:** 무한집합 $X$에서 $n$원소 부분집합들의 모임 $P_n=\{S\subseteq X:|S|=n\}$은 각 $n\ge 1$마다 비어있지 않다. $\text{AC}_\omega$로 각 $n$마다 $S_n\in P_n$을 뽑으면 $\bigcup_{n=1}^\infty S_n$은 무한 가산부분집합을 포함한다(사실 $\text{DC}$ 또는 $\text{AC}_\omega$로 충분하며, ZF만으로는 무한이지만 가산부분집합이 없는 Dedekind-유한 무한집합의 존재가 무모순이다).
- (5) **ZF만으로 가능:** 유한 개의 곱집합은 귀납법으로 AC 없이 비어있지 않음을 보인다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '기수의 삼분법 (Zorn의 보조정리 응용)',
        problem: M`초른의 보조정리를 사용하여, 임의의 두 집합 $A,B$에 대해 단사함수 $A\to B$가 존재하거나 단사함수 $B\to A$가 존재함(즉 $|A|\le|B|$ 또는 $|B|\le|A|$)을 증명하여라.`,
        solution: M`
$A$의 부분집합에서 $B$로 가는 모든 부분 단사함수들의 모임
$$\mathcal P=\{f : f\text{는 }D\subseteq A\text{에서 }B\text{로 가는 단사함수}\}$$
에 그래프 포함순서 $\subseteq$ (즉 함수의 확장)를 주자. 공함수 $\varnothing\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.

**사슬의 상계:** $\mathcal C\subseteq\mathcal P$가 사슬일 때 $F=\bigcup\mathcal C\subseteq A\times B$라 하자.
- 함수성: $(a,b_1),(a,b_2)\in F$이면 각각 $f_1,f_2\in\mathcal C$에 속하고, 둘 중 큰 함수 안에 둘 다 있으므로 $b_1=b_2$.
- 단사성: $(a_1,b),(a_2,b)\in F$이면 마찬가지로 두 쌍을 모두 포함하는 $f\in\mathcal C$가 있고 $f$가 단사이므로 $a_1=a_2$.
따라서 $F\in\mathcal P$는 $\mathcal C$의 상계다.

**극대원소:** Zorn의 보조정리에 의해 극대원소 $h\in\mathcal P$가 존재한다. $D=\operatorname{dom}(h)\subseteq A$, $R=\operatorname{ran}(h)\subseteq B$라 하자.
만약 $D\ne A$이면서 $R\ne B$라면 $a_0\in A\setminus D$와 $b_0\in B\setminus R$을 골라 $h'=h\cup\{(a_0,b_0)\}\in\mathcal P$를 만들 수 있어 $h$의 극대성에 모순이다!
따라서 반드시 $D=A$ (이 경우 $h:A\to B$가 단사, 즉 $|A|\le|B|$)이거나 $R=B$ (이 경우 $h^{-1}:B\to A$가 단사, 즉 $|B|\le|A|$)이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'Tukey의 보조정리 (유한 성질과 Zorn)',
        problem: M`집합족 $\mathcal F\subseteq\mathcal P(X)$가 **유한 성질(finite character)**을 갖는다는 것은 "$A\in\mathcal F\iff A$의 모든 유한 부분집합이 $\mathcal F$에 속함"을 뜻한다. 초른의 보조정리를 사용하여, 비어있지 않고 유한 성질을 갖는 집합족 $\mathcal F$에는 포함관계에 대한 극대원소가 존재함(**Tukey's Lemma**)을 증명하여라.`,
        solution: M`
$\mathcal F\ne\varnothing$에 포함순서 $\subseteq$를 주자. $\mathcal C\subseteq\mathcal F$가 비어있지 않은 사슬일 때 $U=\bigcup\mathcal C$가 $\mathcal F$에 속함을 보이면 Zorn의 보조정리로 끝난다.
$\mathcal F$가 유한 성질을 가지므로, $U$의 임의의 유한 부분집합 $K=\{x_1,\dots,x_n\}\subseteq U$가 $\mathcal F$에 속함을 보이면 충분하다.
- $K=\varnothing$이면 $\mathcal C\ne\varnothing$의 한 원소 $A_0\in\mathcal C\subseteq\mathcal F$에 대해 $\varnothing\subseteq A_0$이므로 유한 성질로 $\varnothing\in\mathcal F$.
- $K=\{x_1,\dots,x_n\}$ ($n\ge 1$)이면 각 $x_k\in A_k$ ($A_k\in\mathcal C$)가 존재한다. $\mathcal C$가 사슬이므로 유한 개 $A_1,\dots,A_n$ 중 최대원소 $A_m\in\mathcal C$가 존재하여 $K\subseteq A_m\in\mathcal F$다. $\mathcal F$의 유한 성질에 의해 $A_m$의 유한 부분집합인 $K$도 $\mathcal F$에 속한다.

따라서 $U$의 모든 유한 부분집합이 $\mathcal F$에 속하므로 유한 성질에 의해 $U\in\mathcal F$다. Zorn의 보조정리에 의해 $\mathcal F$는 극대원소를 가진다. (선형독립성, 그래프의 비순환성 등은 모두 유한 성질이므로 Tukey 보조정리로 즉시 극대원소를 얻는다!)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '초필터 정리 (Ultrafilter Theorem)',
        problem: M`비공집합 $X$ 위의 **필터** $\mathcal F\subseteq\mathcal P(X)$는 (i) $\varnothing\notin\mathcal F,\ X\in\mathcal F$, (ii) $A,B\in\mathcal F\implies A\cap B\in\mathcal F$, (iii) $A\in\mathcal F,\ A\subseteq B\implies B\in\mathcal F$를 만족하는 모임이다. (1) Zorn의 보조정리로 모든 필터가 극대 필터(**초필터**)로 확장됨을 증명하고, (2) $\mathcal U$가 초필터일 필요충분조건은 모든 $A\subseteq X$에 대해 $A\in\mathcal U$ 또는 $X\setminus A\in\mathcal U$인 것임을 보여라.`,
        solution: M`
(1) 주어진 필터 $\mathcal F_0$를 포함하는 $X$ 위의 모든 필터들의 모임 $\mathcal P$에 포함순서 $\subseteq$를 주자. $\mathcal F_0\in\mathcal P$이므로 $\mathcal P\ne\varnothing$. 사슬 $\mathcal C\subseteq\mathcal P$의 합집합 $\mathcal U=\bigcup\mathcal C$는 모든 $\mathcal F\in\mathcal C$에 대해 $\varnothing\notin\mathcal F$이므로 $\varnothing\notin\mathcal U$이고, $X\in\mathcal U$, 유한 교집합(두 원소는 사슬의 한 필터에 함께 속함)과 상향 닫힘도 성립하므로 $\mathcal U\in\mathcal P$다. Zorn의 보조정리에 의해 극대원소(초필터)가 존재한다.

(2) ($\Rightarrow$) $\mathcal U$가 초필터이고 $A\notin\mathcal U$라 하자. 만약 $X\setminus A\notin\mathcal U$라면, 모든 $B\in\mathcal U$에 대해 $B\cap A\ne\varnothing$이다($B\cap A=\varnothing\implies B\subseteq X\setminus A\implies X\setminus A\in\mathcal U$ 모순). 그러면
$$\mathcal U'=\{C\subseteq X : \exists B\in\mathcal U,\ B\cap A\subseteq C\}$$
는 $\mathcal U$와 $A$를 모두 포함하는 진필터가 되어($\varnothing\notin\mathcal U'$는 $B\cap A\ne\varnothing$ 덕분) $\mathcal U$의 극대성에 모순이다. 따라서 $A\in\mathcal U$ 또는 $X\setminus A\in\mathcal U$.

($\Leftarrow$) 위 성질을 만족하는 필터 $\mathcal U$가 진하게 큰 필터 $\mathcal U\subsetneq\mathcal V$에 포함된다고 가정하자. $A\in\mathcal V\setminus\mathcal U$를 잡으면 가정에 의해 $X\setminus A\in\mathcal U\subseteq\mathcal V$이고, 그러면 $\varnothing=A\cap(X\setminus A)\in\mathcal V$가 되어 모순이다. 따라서 $\mathcal U$는 극대 필터(초필터)다.
(참고: 무한집합 $X$의 여유한 필터 $\{A:X\setminus A\text{ 유한}\}$를 확장하면 주초필터 $\{A:x_0\in A\}$가 아닌 **비주초필터**를 얻는다.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Hamel 기저를 이용한 Cauchy 함수방정식의 불연속 해 구성',
        problem: M`Cauchy 함수방정식 $f(x+y)=f(x)+f(y)$ ($\forall x,y\in\mathbb R$)의 연속 해는 $f(x)=cx$뿐이다. $\mathbb R$의 $\mathbb Q$ 위 Hamel 기저 $B$를 이용하여 이 방정식을 만족하지만 어떤 $c\in\mathbb R$에 대해서도 $f(x)=cx$가 아닌 불연속 함수 $f:\mathbb R\to\mathbb R$가 존재함을 증명하여라.`,
        solution: M`
$\mathbb R$은 $\mathbb Q$ 위의 벡터공간이므로(예시 1에서 Zorn으로 보였듯) Hamel 기저 $B\subseteq\mathbb R$가 존재한다. 즉 모든 실수 $x\in\mathbb R$는 유한 개의 $b_1,\dots,b_n\in B$와 $0$ 아닌 유리수 $q_1,\dots,q_n\in\mathbb Q$의 일차결합 $x=\sum_{k=1}^n q_k b_k$로 유일하게 표현된다.
$\mathbb R$은 비가산이고 $\mathbb Q$는 가산이므로 $B$는 무한(실제로 $|B|=\mathfrak c$)이며, 특히 서로 다른 두 기저 원소 $b_1,b_2\in B$를 고를 수 있다($b_1\ne 0,\ b_2\ne 0$, 그리고 $b_2/b_1\notin\mathbb Q$).

이제 기저 $B$ 위에서 $f(b_1)=1$, 그리고 $b\in B\setminus\{b_1\}$에 대해서는 $f(b)=0$으로 정의하고, $\mathbb Q$-선형으로 $\mathbb R$ 전체에 확장하자:
$$f\left(\sum_{k=1}^n q_k b_k\right)=\sum_{k=1}^n q_k f(b_k).$$
1. **가법성:** $\mathbb Q$-선형사상이므로 모든 $x,y\in\mathbb R$에 대해 $f(x+y)=f(x)+f(y)$가 성립한다.
2. **불연속성 ($f(x)\ne cx$):** 만약 $f(x)=cx$ 꼴이라면 $f(b_2)=0$에서 $c=0$이어야 하지만 $f(b_1)=1\ne 0$이므로 모순이다! ($\mathbb Q$-가법함수가 한 점에서라도 연속이면 $f(x)=f(1)x$임이 알려져 있으므로, 이 $f$는 **모든 실수에서 불연속**이다.)`,
      },
    ],
  },

  // ==================================================================
  // 4. 기수 산술과 연속체 가설
  // ==================================================================
  {
    id: 'u-cardinal',
    title: '기수 산술과 연속체 가설',
    summary: M`Cantor-Schröder-Bernstein 정리, Cantor 정리, 무한기수 산술($\kappa+\lambda=\kappa\cdot\lambda=\max(\kappa,\lambda)$), 기수 거듭제곱과 연속체 항등식, König 정리·공종도, CH·GCH와 독립성.`,
    easy: M`집합의 "원소 개수"를 무한까지 확장한 숫자가 **기수(cardinal)**다. 자연수의 크기 $\aleph_0=|\mathbb N|$과 실수의 크기 $\mathfrak c=|\mathbb R|$가 대표적이다.

- **덧셈과 곱셈의 붕괴:** 무한 기수 세계에서는 더하거나 곱해도 절대로 더 큰 무한으로 점프하지 못한다. $\aleph_0+\aleph_0=\aleph_0\cdot\aleph_0=\aleph_0$, $\mathfrak c\cdot\mathfrak c=\mathfrak c$처럼 무조건 **둘 중 큰 쪽**이 작은 쪽을 삼켜 버린다.
- **거듭제곱의 폭발:** 새로운 무한을 만드는 진짜 엔진은 **멱집합(거듭제곱)**이다. 칸토어 정리에 의해 모든 기수 $\kappa$에 대해 $\kappa < 2^\kappa$이므로 무한의 사다리는 끝없이 올라간다.
- **연속체 가설(CH):** $\aleph_0$ 다음으로 큰 무한을 $\aleph_1$이라 할 때, $\mathfrak c=2^{\aleph_0}$이 과연 $\aleph_1$과 같을까? 100년간 수학계를 뒤흔든 이 질문의 답은 놀랍게도 **"ZFC 공리계 안에서는 참도 거짓도 증명할 수 없다(독립성)"**였다.`,
    concept: M`
**기수 비교와 Cantor-Schröder-Bernstein 정리.**
- $|A|=|B|$: 전단사 $A\to B$ 존재. $|A|\le|B|$: 단사 $A\to B$ 존재. $|A|<|B|$: $|A|\le|B|$이고 $|A|\ne|B|$.
- **Cantor-Schröder-Bernstein(CSB) 정리:** $|A|\le|B|$이고 $|B|\le|A|$이면 $|A|=|B|$이다(**선택공리 불필요**).
- **삼분법(AC 필요):** 임의의 두 기수 $\kappa,\lambda$에 대해 $\kappa<\lambda,\ \kappa=\lambda,\ \lambda<\kappa$ 중 정확히 하나가 성립한다.
- **Cantor 정리:** 모든 기수 $\kappa$에 대해 $\kappa < 2^\kappa$ ($|A|<|\mathcal P(A)|$).

**기수 연산의 정의와 법칙.** $\kappa=|A|,\ \lambda=|B|$에 대해:
- **덧셈:** $\kappa+\lambda=|A\sqcup B|$ (서로소 합집합).
- **곱셈:** $\kappa\cdot\lambda=|A\times B|$.
- **거듭제곱:** $\kappa^\lambda=|A^B|$ ($B$에서 $A$로 가는 함수 전체의 집합). 특히 $|\mathcal P(B)|=|\{0,1\}^B|=2^{|B|}$.
- **항등식(유한·무한 모두 성립, AC 불필요):**
  $$\kappa^{\lambda+\mu}=\kappa^\lambda\cdot\kappa^\mu,\qquad (\kappa^\lambda)^\mu=\kappa^{\lambda\cdot\mu},\qquad (\kappa\cdot\lambda)^\mu=\kappa^\mu\cdot\lambda^\mu.$$

**무한기수 산술의 흡수 법칙 (AC 가정).** 모든 무한기수 $\kappa$에 대해 $\kappa\cdot\kappa=\kappa$이다. 따라서 $\kappa,\lambda$가 $0$이 아닌 기수이고 둘 중 적어도 하나가 무한이면
$$\kappa+\lambda=\kappa\cdot\lambda=\max(\kappa,\lambda).$$

**연속체 기수 $\mathfrak c=|\mathbb R|=2^{\aleph_0}$의 핵심 항등식.**
- $2^{\aleph_0}=\aleph_0^{\aleph_0}=\mathfrak c^{\aleph_0}=\mathfrak c$, $\ |\mathbb R^n|=\mathfrak c^n=\mathfrak c$, $\ |\mathbb R^{\mathbb N}|=\mathfrak c^{\aleph_0}=\mathfrak c$.
- 연속함수 집합 $|C(\mathbb R,\mathbb R)|=\mathfrak c$ (조밀집합 $\mathbb Q$ 위 값으로 유일 결정되므로 $|C(\mathbb R,\mathbb R)|\le|\mathbb R^{\mathbb Q}|=\mathfrak c^{\aleph_0}=\mathfrak c$).
- 전체 함수 집합 $|\mathbb R^{\mathbb R}|=\mathfrak c^{\mathfrak c}=(2^{\aleph_0})^{\mathfrak c}=2^{\aleph_0\cdot\mathfrak c}=2^{\mathfrak c}>\mathfrak c$.

**König 정리와 공종도(Cofinality) 입문.**
- **무한합과 무한곱:** 서로소 집합족 $\{A_i\}_{i\in I}$에 대해 $\sum_{i\in I}|A_i|=\left|\bigsqcup_{i\in I}A_i\right|$, $\prod_{i\in I}|A_i|=\left|\prod_{i\in I}A_i\right|$.
- **König 정리 (AC 필요):** 모든 $i\in I$에 대해 $\kappa_i<\lambda_i$이면 $\sum_{i\in I}\kappa_i < \prod_{i\in I}\lambda_i$.
- **공종도 $\operatorname{cf}(\kappa)$:** 무한기수 $\kappa$를 $\kappa$보다 엄격히 작은 기수들의 합 $\kappa=\sum_{i\in I}\kappa_i$ ($\kappa_i<\kappa$)으로 나타낼 때 가능한 최소 지표 크기 $|I|$ (동치: 정렬된 초기서수 $\kappa$의 비유계 부분집합의 최소 크기).
  - $\operatorname{cf}(\kappa)=\kappa$이면 **정칙기수(regular)** (예: $\aleph_0$, 그리고 AC 하에서 모든 후계기수 $\aleph_{\alpha+1}$).
  - $\operatorname{cf}(\kappa)<\kappa$이면 **특이기수(singular)** (예: $\aleph_\omega=\sum_{n<\omega}\aleph_n$이므로 $\operatorname{cf}(\aleph_\omega)=\aleph_0$).
  - König 정리의 귀결: 모든 무한기수 $\kappa$에 대해 $\kappa<\kappa^{\operatorname{cf}(\kappa)}$, 특히 $\operatorname{cf}(2^{\aleph_0})>\aleph_0$이므로 **$\mathfrak c\ne\aleph_\omega$**다!

**연속체 가설(CH)과 일반화 연속체 가설(GCH).**
- **CH:** $2^{\aleph_0}=\aleph_1$ ($\aleph_0$과 $\mathfrak c$ 사이에 중간 기수가 없다).
- **GCH:** 모든 무한기수 $\kappa$에 대해 $2^\kappa=\kappa^+$ (여기서 $\kappa^+$는 $\kappa$ 바로 다음 기수).
- **ZFC 독립성:** Gödel(1940)은 구성가능 우주 $L$에서 $\text{ZFC}+\text{GCH}$가 성립함을 보였고, Cohen(1963)은 강제법(forcing)으로 $\text{ZFC}+\lnot\text{CH}$ (예: $2^{\aleph_0}=\aleph_2$, $2^{\aleph_0}=\aleph_{\omega+1}$ 등) 모형을 구성했다. (단, Easton 정리: 정칙기수들에서의 $2^\kappa$ 값은 단조성과 $\operatorname{cf}(2^\kappa)>\kappa$만 지키면 거의 임의로 지정할 수 있다.)
`,
    proofs: [
      {
        title: 'Cantor-Schröder-Bernstein (CSB) 정리의 정밀 증명',
        statement: M`두 집합 $A,B$ 사이에 단사함수 $f:A\to B$와 $g:B\to A$가 존재하면, 전단사함수 $h:A\to B$가 존재한다(선택공리 불필요).`,
        proof: M`
$A$ 안에 $g$의 치역에 들지 않는 "시작점" 집합 $C_0=A\setminus g(B)$를 두고, 귀납적으로
$$C_0=A\setminus g(B),\qquad C_{n+1}=g(f(C_n))\quad (n\ge 0),\qquad C=\bigcup_{n=0}^\infty C_n$$
을 정의하자. 이제 $A\setminus C$와 $g(B\setminus f(C))$의 관계를 정확히 확인하자.

**핵심 등식: $g(B\setminus f(C))=A\setminus C$.**
- $g$는 단사이므로 $g(B\setminus f(C))=g(B)\setminus g(f(C))$.
- 한편 $g(f(C))=g\left(f\left(\bigcup_{n=0}^\infty C_n\right)\right)=\bigcup_{n=0}^\infty g(f(C_n))=\bigcup_{n=0}^\infty C_{n+1}=\bigcup_{k=1}^\infty C_k$.
- $C_0=A\setminus g(B)$는 $g(B)$와 서로소이므로
$$g(B)\setminus g(f(C))=\left(A\setminus C_0\right)\setminus\bigcup_{k=1}^\infty C_k=A\setminus\bigcup_{n=0}^\infty C_n=A\setminus C.$$

이제 $h:A\to B$를
$$h(x)=\begin{cases} f(x) & (x\in C), \\ g^{-1}(x) & (x\in A\setminus C) \end{cases}$$
로 정의하자.
- $x\in A\setminus C=g(B\setminus f(C))\subseteq g(B)$이고 $g$가 단사이므로 $g^{-1}(x)\in B\setminus f(C)$가 유일하게 잘 정의된다.
- $h|_C=f|_C:C\to f(C)$는 전단사이고, $h|_{A\setminus C}=g^{-1}|_{A\setminus C}:A\setminus C\to B\setminus f(C)$도 전단사다.
- 두 치역 $f(C)$와 $B\setminus f(C)$는 서로소이고 합집합이 $B$ 전체이므로 $h:A\to B$는 전단사다.`,
      },
      {
        title: M`기수 거듭제곱 법칙 $(\kappa^\lambda)^\mu=\kappa^{\lambda\cdot\mu}$`,
        statement: M`임의의 세 집합 $A,B,C$에 대해 $|(A^B)^C|=|A^{B\times C}|$, 즉 $(\kappa^\lambda)^\mu=\kappa^{\lambda\cdot\mu}$이다.`,
        proof: M`
사상 $\Phi:(A^B)^C\to A^{B\times C}$를 다음과 같이 정의하자 (컴퓨터과학에서 말하는 커링(Currying)의 역연산).
임의의 함수 $F\in (A^B)^C$ (즉 각 $c\in C$에 함수 $F(c):B\to A$를 대응)에 대해, 함수 $\Phi(F):B\times C\to A$를
$$\Phi(F)(b,c)=(F(c))(b)\qquad (\forall (b,c)\in B\times C)$$
로 정의한다.

1. **단사성:** $\Phi(F_1)=\Phi(F_2)$라 하자. 그러면 모든 $c\in C$와 모든 $b\in B$에 대해 $(F_1(c))(b)=(F_2(c))(b)$이다. 외연성에 의해 모든 $c\in C$에서 $F_1(c)=F_2(c)$이고, 따라서 $F_1=F_2$다.
2. **전사성:** 임의의 함수 $g\in A^{B\times C}$가 주어졌다고 하자. 각 $c\in C$에 대해 함수 $F(c):B\to A$를 $(F(c))(b)=g(b,c)$로 정의하면 $F\in (A^B)^C$이고, 모든 $(b,c)\in B\times C$에 대해 $\Phi(F)(b,c)=(F(c))(b)=g(b,c)$, 즉 $\Phi(F)=g$다.

따라서 $\Phi$는 전단사이고 $(\kappa^\lambda)^\mu=\kappa^{\lambda\cdot\mu}$가 성립한다.`,
      },
      {
        title: M`무한기수의 제곱 법칙 $\kappa\cdot\kappa=\kappa$`,
        statement: M`선택공리(AC) 하에서 모든 무한기수 $\kappa$에 대해 $\kappa\cdot\kappa=\kappa$이다.`,
        proof: M`
$|A|=\kappa$인 무한집합 $A$에 대해 $|A\times A|=|A|$임을 보이자.
$A$가 무한이므로 AC에 의해 가산무한 부분집합 $N_0\subseteq A$가 존재하고, $|\mathbb N\times\mathbb N|=|\mathbb N|$이므로 전단사 $f_0:N_0\times N_0\to N_0$가 존재한다.
이제 쌍들의 모임
$$\mathcal P=\{(S,f) : S\subseteq A\text{ 무한},\ f:S\times S\to S\text{ 전단사}\}$$
에 확장 순서 $(S_1,f_1)\preceq(S_2,f_2)\iff S_1\subseteq S_2\land f_2|_{S_1\times S_1}=f_1$을 주자. $(N_0,f_0)\in\mathcal P$이므로 $\mathcal P\ne\varnothing$이다.
임의의 사슬 $\mathcal C=\{(S_i,f_i)\}_{i\in I}$에 대해 $S=\bigcup_i S_i$, $f=\bigcup_i f_i$로 두면, 임의의 $(x,y)\in S\times S$는 $S_i,S_j$ 중 큰 쪽 $S_k$의 제곱 $S_k\times S_k$에 들어가므로 $f:S\times S\to S$는 잘 정의된 전단사다. 따라서 $(S,f)\in\mathcal P$는 $\mathcal C$의 상계다.

Zorn의 보조정리에 의해 $\mathcal P$에 극대원소 $(M,f)$가 존재한다. $\mu=|M|$이라 두면 $\mu$는 무한이고 $\mu\cdot\mu=\mu$다.
여기서 $M$은 무한이므로 서로 다른 세 원소로 $\{0,1,2\}\hookrightarrow M$을 잡아 $M\hookrightarrow M\times\{0,1,2\}\hookrightarrow M\times M\cong M$을 얻고, CSB 정리에 의해 $|M\times\{0,1,2\}|=\mu$, 즉 $\mu+\mu+\mu=\mu$ (및 $\mu+\mu=\mu$)다.

**주장: $|A\setminus M|<\mu$.**
반대로 $|A\setminus M|\ge\mu$라고 가정하자(삼분법). 그러면 $D\subseteq A\setminus M$가 존재하여 $|D|=\mu$이고 $D\cap M=\varnothing$이다. $M'=M\cup D$라 두면
$$(M'\times M')\setminus(M\times M)=(M\times D)\sqcup(D\times M)\sqcup(D\times D)$$
이고, 각 조각의 크기가 $\mu\cdot\mu=\mu$이므로 이 차집합의 크기는 $\mu+\mu+\mu=\mu=|D|$다. 따라서 전단사 $g:(M'\times M')\setminus(M\times M)\to D$가 존재한다. 이제 $f'=f\cup g:M'\times M'\to M\cup D=M'$은 $(M,f)$를 진하게 확장하는 전단사가 되어 극대성에 모순이다!

따라서 $|A\setminus M|<\mu$이고, $\mu\le|A|=|M|+|A\setminus M|\le\mu+\mu=\mu$이므로 CSB 정리에 의해 $|A|=\mu$, 즉 $|A\times A|=\mu\cdot\mu=\mu=|A|$다.`,
      },
      {
        title: 'König 정리 (무한합 < 무한곱)',
        statement: M`선택공리(AC) 하에서, 지표집합 $I$의 모든 원소 $i\in I$에 대해 $\kappa_i<\lambda_i$이면 $\sum_{i\in I}\kappa_i < \prod_{i\in I}\lambda_i$이다.`,
        proof: M`
각 $i\in I$에 대해 $|A_i|=\kappa_i$, $|B_i|=\lambda_i$이고 $A_i\subsetneq B_i$가 되도록 집합들을 잡자(각 $i$마다 $\kappa_i<\lambda_i$이므로 AC로 단사 $A_i\hookrightarrow B_i$를 잡아 $A_i$를 $B_i$의 진부분집합으로 동일시할 수 있다). 또 $\{A_i\}_{i\in I}$는 서로소라고 가정하자($A_i\times\{i\}$로 대체).

1. **$\sum_{i\in I}\kappa_i\le\prod_{i\in I}\lambda_i$:** 각 $i\in I$에 대해 $B_i\setminus A_i\ne\varnothing$이므로 AC에 의해 $b_i\in B_i\setminus A_i$를 하나씩 고정하자. 이제 함수 $\Phi:\bigsqcup_{i\in I}A_i\to\prod_{j\in I}B_j$를, $a\in A_i$에 대해
   $$\Phi(a)(j)=\begin{cases} a & (j=i), \\ b_j & (j\ne i) \end{cases}$$
   로 정의하자. 만약 $\Phi(a_1)=\Phi(a_2)$ ($a_1\in A_{i_1},\ a_2\in A_{i_2}$)이면, $i_1\ne i_2$일 때 $i_1$번째 좌표가 좌변은 $a_1\in A_{i_1}$, 우변은 $b_{i_1}\notin A_{i_1}$이어서 모순이다. 따라서 $i_1=i_2$이고 $i_1$번째 좌표를 비교하면 $a_1=a_2$다. 즉 $\Phi$는 단사다.

2. **등호 불가 (대각선 논법):** 전사함수 $F:\bigsqcup_{i\in I}A_i\to\prod_{j\in I}B_j$가 존재한다고 가정하자.
   각 $i\in I$에 대해 $A_i$의 원소들이 $i$번째 좌표에 남기는 값들의 집합
   $$D_i=\{F(a)(i) : a\in A_i\}\subseteq B_i$$
   를 생각하자. $a\mapsto F(a)(i)$는 $A_i\to D_i$ 전사이므로(AC에 의해) $|D_i|\le|A_i|=\kappa_i<\lambda_i=|B_i|$다. 따라서 모든 $i\in I$에 대해 $B_i\setminus D_i\ne\varnothing$이다!
   AC에 의해 각 $i\in I$마다 $y_i\in B_i\setminus D_i$를 뽑아 수열 $y=(y_i)_{i\in I}\in\prod_{i\in I}B_i$를 만들자.
   $F$가 전사이므로 어떤 $k\in I$와 $a\in A_k$에 대해 $F(a)=y$여야 한다. 그러면 $k$번째 좌표에서
   $$y_k=F(a)(k)\in D_k$$
   가 되어 $y_k\in B_k\setminus D_k$에 모순이다!

따라서 $\sum_{i\in I}\kappa_i < \prod_{i\in I}\lambda_i$이다.`,
      },
    ],
    examples: [
      {
        title: M`연속체 기수 핵심 항등식: $\aleph_0^{\aleph_0}=\mathfrak c^{\aleph_0}=\mathfrak c$와 $\mathfrak c^{\mathfrak c}=2^{\mathfrak c}$`,
        problem: M`$\mathfrak c=2^{\aleph_0}$임을 전제로, 기수 거듭제곱 법칙과 CSB 정리를 사용하여 (1) $\aleph_0^{\aleph_0}=\mathfrak c$, (2) $\mathfrak c^{\aleph_0}=\mathfrak c$, (3) $\mathfrak c^{\mathfrak c}=2^{\mathfrak c}$를 증명하여라.`,
        solution: M`
(1) $2<\aleph_0<2^{\aleph_0}=\mathfrak c$이므로 단조성과 거듭제곱 법칙에 의해
$$\mathfrak c=2^{\aleph_0}\le\aleph_0^{\aleph_0}\le (2^{\aleph_0})^{\aleph_0}=2^{\aleph_0\cdot\aleph_0}=2^{\aleph_0}=\mathfrak c.$$
CSB 정리에 의해 $\aleph_0^{\aleph_0}=\mathfrak c$다.

(2) $\mathfrak c^{\aleph_0}=(2^{\aleph_0})^{\aleph_0}=2^{\aleph_0\cdot\aleph_0}=2^{\aleph_0}=\mathfrak c$다.

(3) $2<\mathfrak c<2^{\mathfrak c}$이므로
$$2^{\mathfrak c}\le\mathfrak c^{\mathfrak c}=(2^{\aleph_0})^{\mathfrak c}=2^{\aleph_0\cdot\mathfrak c}=2^{\mathfrak c}$$
(여기서 $\aleph_0\cdot\mathfrak c=\max(\aleph_0,\mathfrak c)=\mathfrak c$). 따라서 $\mathfrak c^{\mathfrak c}=2^{\mathfrak c}$다.`,
      },
      {
        title: M`연속함수 집합 $C(\mathbb R,\mathbb R)$의 기수`,
        problem: M`실수에서 실수로 가는 모든 연속함수들의 집합 $C(\mathbb R,\mathbb R)$의 기수가 $\mathfrak c$임을 증명하여라.`,
        solution: M`
1. **하계 $\mathfrak c\le|C(\mathbb R,\mathbb R)|$:** 각 실수 $a\in\mathbb R$에 상수함수 $f_a(x)=a$를 대응시키면 $a\mapsto f_a$는 $\mathbb R\to C(\mathbb R,\mathbb R)$ 단사함수이므로 $\mathfrak c\le|C(\mathbb R,\mathbb R)|$다.
2. **상계 $|C(\mathbb R,\mathbb R)|\le\mathfrak c$:** 제한사상 $\Phi:C(\mathbb R,\mathbb R)\to\mathbb R^{\mathbb Q}$를 $\Phi(f)=f|_{\mathbb Q}$로 정의하자.
   두 연속함수 $f,g\in C(\mathbb R,\mathbb R)$가 $\Phi(f)=\Phi(g)$, 즉 모든 유리수 $q\in\mathbb Q$에서 $f(q)=g(q)$라 하자. 임의의 실수 $x\in\mathbb R$에 대해 $q_n\to x$인 유리수열 $(q_n)$을 잡으면 연속성에 의해
   $$f(x)=\lim_{n\to\infty}f(q_n)=\lim_{n\to\infty}g(q_n)=g(x)$$
   이므로 $f=g$다. 즉 $\Phi$는 단사함수다!
   따라서 $|C(\mathbb R,\mathbb R)|\le|\mathbb R^{\mathbb Q}|=\mathfrak c^{\aleph_0}=\mathfrak c$.

CSB 정리에 의해 $|C(\mathbb R,\mathbb R)|=\mathfrak c$다. (모든 함수의 집합 $\mathbb R^{\mathbb R}$은 기수가 $2^{\mathfrak c}>\mathfrak c$이므로, "거의 모든" 실함수는 불연속이다!)`,
      },
      {
        title: M`공종도와 König 정리의 위력: $\mathfrak c\ne\aleph_\omega$`,
        problem: M`$\aleph_\omega=\sup\{\aleph_0,\aleph_1,\aleph_2,\dots\}$의 공종도가 $\operatorname{cf}(\aleph_\omega)=\aleph_0$임을 설명하고, 이를 이용해 $2^{\aleph_0}\ne\aleph_\omega$임을 증명하여라.`,
        solution: M`
$\aleph_\omega=\bigcup_{n=0}^\infty\aleph_n$이므로 $\aleph_\omega=\sum_{n=0}^\infty\aleph_n$ ($\aleph_n<\aleph_\omega$)으로 가산 개의 더 작은 기수들의 합으로 나타낼 수 있다. 유한 개의 작은 기수들의 합은 그중 최댓값이 되어 $\aleph_\omega$보다 작으므로, $\operatorname{cf}(\aleph_\omega)=\aleph_0$이다.

이제 만약 $\mathfrak c=2^{\aleph_0}=\aleph_\omega$라고 가정해 보자. 모든 $n<\omega$에 대해 $\aleph_n<\aleph_\omega=\mathfrak c$이므로 **König 정리**를 $\kappa_n=\aleph_n$, $\lambda_n=\mathfrak c$에 적용하면
$$\mathfrak c=\aleph_\omega=\sum_{n=0}^\infty\aleph_n < \prod_{n=0}^\infty\mathfrak c=\mathfrak c^{\aleph_0}=\mathfrak c$$
가 되어 $\mathfrak c<\mathfrak c$, 모순이다! 따라서 ZFC에서는 $\mathfrak c$가 어떤 알레프인지 결정할 수 없지만, **적어도 $\mathfrak c\ne\aleph_\omega$임은 ZFC만으로 확실히 증명할 수 있다.**`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '기본 기수 산술 계산',
        problem: M`다음 기수들을 $\aleph_0,\ \mathfrak c,\ 2^{\mathfrak c}$ 중 하나로 간단히 하여라. (1) $\aleph_0+\mathfrak c$, (2) $\aleph_0\cdot\mathfrak c$, (3) $3^{\aleph_0}$, (4) $\mathfrak c^5$, (5) $\aleph_0^{\mathfrak c}$, (6) $(2^{\mathfrak c})^{\aleph_0}$.`,
        answer: M`(1) $\mathfrak c$, (2) $\mathfrak c$, (3) $\mathfrak c$, (4) $\mathfrak c$, (5) $2^{\mathfrak c}$, (6) $2^{\mathfrak c}$`,
        solution: M`
- (1) $\aleph_0+\mathfrak c=\max(\aleph_0,\mathfrak c)=\mathfrak c$.
- (2) $\aleph_0\cdot\mathfrak c=\max(\aleph_0,\mathfrak c)=\mathfrak c$.
- (3) $2^{\aleph_0}\le 3^{\aleph_0}\le (2^2)^{\aleph_0}=2^{2\cdot\aleph_0}=2^{\aleph_0}=\mathfrak c$, 따라서 $\mathfrak c$.
- (4) $\mathfrak c^5=(2^{\aleph_0})^5=2^{5\aleph_0}=2^{\aleph_0}=\mathfrak c$ (또는 $\mathfrak c\cdot\mathfrak c=\mathfrak c$ 반복 적용).
- (5) $2^{\mathfrak c}\le\aleph_0^{\mathfrak c}\le\mathfrak c^{\mathfrak c}=2^{\mathfrak c}$, 따라서 $2^{\mathfrak c}$.
- (6) $(2^{\mathfrak c})^{\aleph_0}=2^{\mathfrak c\cdot\aleph_0}=2^{\mathfrak c}$.`,
      },
      {
        difficulty: 1,
        title: '대표 수학 집합들의 기수 분류',
        problem: M`다음 $6$개 집합의 기수를 각각 $\aleph_0,\ \mathfrak c,\ 2^{\mathfrak c}$ 중 어디에 속하는지 분류하여라: (1) $\mathbb Q\times\mathbb Z$, (2) $\mathbb Q^{\mathbb N}$ (유리수열 전체), (3) $\mathcal P(\mathbb Q)$, (4) $\mathbb R^{\mathbb R}$, (5) $\mathbb N$의 유한 부분집합 전체 $\mathcal P_{\text{fin}}(\mathbb N)$, (6) $\mathcal P(\mathbb R)$.`,
        answer: M`$\aleph_0$: (1), (5); $\mathfrak c$: (2), (3); $2^{\mathfrak c}$: (4), (6)`,
        solution: M`
- (1) $|\mathbb Q\times\mathbb Z|=\aleph_0\cdot\aleph_0=\aleph_0$.
- (2) $|\mathbb Q^{\mathbb N}|=\aleph_0^{\aleph_0}=\mathfrak c$.
- (3) $|\mathcal P(\mathbb Q)|=2^{|\mathbb Q|}=2^{\aleph_0}=\mathfrak c$.
- (4) $|\mathbb R^{\mathbb R}|=\mathfrak c^{\mathfrak c}=2^{\mathfrak c}$.
- (5) 각 유한 부분집합 $F\subseteq\mathbb N$을 크기 $k$별로 묶으면 $|\mathcal P_k(\mathbb N)|\le|\mathbb N^k|=\aleph_0$, 가산 합집합이므로 $|\mathcal P_{\text{fin}}(\mathbb N)|=\aleph_0$ (또는 $F\mapsto\sum_{n\in F}2^n$으로 $\mathbb N$과 직접 전단사!).
- (6) $|\mathcal P(\mathbb R)|=2^{\mathfrak c}$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`기수 거듭제곱 법칙 $\kappa^{\lambda+\mu}=\kappa^\lambda\cdot\kappa^\mu$와 $(\kappa\cdot\lambda)^\mu=\kappa^\mu\cdot\lambda^\mu$`,
        problem: M`임의의 기수 $\kappa,\lambda,\mu$에 대해 (1) $\kappa^{\lambda+\mu}=\kappa^\lambda\cdot\kappa^\mu$, (2) $(\kappa\cdot\lambda)^\mu=\kappa^\mu\cdot\lambda^\mu$임을 명시적 전단사를 구성하여 증명하여라.`,
        solution: M`
$|A|=\kappa,\ |B|=\lambda,\ |C|=\mu$라 두자.
(1) $B\cap C=\varnothing$이라 두고, $\Phi:A^{B\cup C}\to A^B\times A^C$를 $\Phi(f)=(f|_B,\ f|_C)$로 정의하자.
- 단사성: $f|_B=g|_B$이고 $f|_C=g|_C$이면 $B\cup C$ 전체에서 $f=g$.
- 전사성: 임의의 $(f_1,f_2)\in A^B\times A^C$에 대해 $B\cap C=\varnothing$이므로 $f=f_1\cup f_2\in A^{B\cup C}$가 잘 정의되고 $\Phi(f)=(f_1,f_2)$다.
따라서 $\Phi$는 전단사이고 $\kappa^{\lambda+\mu}=\kappa^\lambda\cdot\kappa^\mu$.

(2) $\Psi:(A\times B)^C\to A^C\times B^C$를 $\Psi(f)=(\pi_1\circ f,\ \pi_2\circ f)$로 정의하자(여기서 $\pi_1,\pi_2$는 사영).
임의의 $(g,h)\in A^C\times B^C$에 대해 $f(c)=(g(c),h(c))$로 정의된 $f\in(A\times B)^C$가 유일하게 $\Psi(f)=(g,h)$를 만족하므로 $\Psi$는 전단사이고 $(\kappa\cdot\lambda)^\mu=\kappa^\mu\cdot\lambda^\mu$다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`CSB 정리로 $|[0,1]|=|(0,1)|$과 $|\mathbb R^2|=|\mathbb R|$ 증명`,
        problem: M`Cantor-Schröder-Bernstein 정리를 사용하여 (1) $|[0,1]|=|(0,1)|$, (2) $|(0,1)\times(0,1)|=|(0,1)|$ (따라서 $|\mathbb R^2|=|\mathbb R|$)임을 명시적 단사함수들로 증명하여라.`,
        solution: M`
(1) 포함사상 $f:(0,1)\to[0,1]$, $f(x)=x$는 단사이고, $g:[0,1]\to(0,1)$, $g(x)=\frac12 x+\frac14$도 단사다(상이 $[\frac14,\frac34]\subseteq(0,1)$). CSB 정리에 의해 $|[0,1]|=|(0,1)|$이다.

(2) 먼저 $f:(0,1)\to(0,1)\times(0,1)$, $f(x)=(x,\frac12)$는 명백히 단사다.
역방향 단사 $g:(0,1)\times(0,1)\to(0,1)$를 만들자. 각 $x,y\in(0,1)$을 $9$가 무한히 반복되지 않는 **유일한** 십진전개 $x=0.a_1a_2a_3\cdots$, $y=0.b_1b_2b_3\cdots$로 쓰고 자릿수를 번갈아 끼워 넣자:
$$g(x,y)=0.a_1b_1a_2b_2a_3b_3\cdots.$$
주의: $x=0.1000\dots,\ y=0.0909\dots$처럼 어느 한쪽이 $9$ 반복이 아니므로 $a_k,b_k$ 둘 다 무한히 $9$로 끝날 수 없다! 즉 $g(x,y)$의 십진전개는 절대로 $9$가 무한히 반복되지 않으므로 **표현이 유일**하다. 따라서 $g(x,y)=g(x',y')$이면 모든 홀수·짝수 자릿수가 일치해 $x=x'$이고 $y=y'$다. 즉 $g$는 단사다! CSB 정리에 의해 $|(0,1)\times(0,1)|=|(0,1)|$, 따라서 $|\mathbb R^2|=|\mathbb R|$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`거듭제곱의 지수 지배 법칙: $2\le\kappa\le 2^\lambda\implies\kappa^\lambda=2^\lambda$`,
        problem: M`$\lambda$가 무한기수이고 $2\le\kappa\le 2^\lambda$이면 $\kappa^\lambda=2^\lambda$임을 증명하여라.`,
        solution: M`
$2\le\kappa$이므로 $2^\lambda\le\kappa^\lambda$다.
반대로 $\kappa\le 2^\lambda$이므로 양변에 $\lambda$제곱을 취하면
$$\kappa^\lambda\le (2^\lambda)^\lambda=2^{\lambda\cdot\lambda}.$$
$\lambda$가 무한기수이므로 $\lambda\cdot\lambda=\lambda$다. 따라서
$$2^\lambda\le\kappa^\lambda\le 2^\lambda$$
이고, CSB 정리에 의해 $\kappa^\lambda=2^\lambda$다.`,
      },
      {
        difficulty: 2,
        title: M`$\mathbb R$의 열린집합족과 닫힌집합족의 기수`,
        problem: M`실수 직선 $\mathbb R$의 모든 열린집합들의 모임 $\mathcal T_{\mathbb R}$과 모든 닫힌집합들의 모임 $\mathcal F_{\mathbb R}$의 기수를 구하고, 이유를 증명하여라.`,
        answer: M`$|\mathcal T_{\mathbb R}|=|\mathcal F_{\mathbb R}|=\mathfrak c$`,
        solution: M`
1. **하계:** 각 $a\in\mathbb R$에 열린구간 $(a,\infty)\in\mathcal T_{\mathbb R}$를 대응시키면 단사이므로 $\mathfrak c\le|\mathcal T_{\mathbb R}|$.
2. **상계:** 유리수 끝점을 갖는 열린구간들의 모임 $\mathcal B=\{(p,q):p,q\in\mathbb Q,\ p<q\}$은 $|\mathcal B|\le|\mathbb Q\times\mathbb Q|=\aleph_0$으로 가산이다. $\mathbb R$의 모든 열린집합 $U$는 $U=\bigcup\{B\in\mathcal B:B\subseteq U\}$로 유일하게 결정되므로, 사상 $U\mapsto\{B\in\mathcal B:B\subseteq U\}$는 $\mathcal T_{\mathbb R}\to\mathcal P(\mathcal B)$ 단사함수다! 따라서
$$|\mathcal T_{\mathbb R}|\le|\mathcal P(\mathcal B)|=2^{\aleph_0}=\mathfrak c.$$
CSB 정리에 의해 $|\mathcal T_{\mathbb R}|=\mathfrak c$다. 여집합 사상 $U\mapsto\mathbb R\setminus U$는 $\mathcal T_{\mathbb R}\to\mathcal F_{\mathbb R}$ 전단사이므로 $|\mathcal F_{\mathbb R}|=\mathfrak c$다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`무한집합의 유한 부분집합족의 기수와 다항식환의 기수`,
        problem: M`무한집합 $A$에 대해 유한 부분집합 전체의 모임 $\mathcal P_{\text{fin}}(A)$의 기수가 $|A|$와 같음을 증명하여라. 이를 이용해 $|\mathbb Q[x]|=\aleph_0$과 $|\mathbb R[x]|=\mathfrak c$임을 보여라.`,
        solution: M`
$|A|=\kappa$라 두자. 각 $a\in A$에 $\{a\}\in\mathcal P_{\text{fin}}(A)$를 대응시키면 단사이므로 $\kappa\le|\mathcal P_{\text{fin}}(A)|$.
반대로 크기 $n$인 부분집합들의 모임 $\mathcal P_n(A)$에 대해, $(a_1,\dots,a_n)\mapsto\{a_1,\dots,a_n\}$은 $A^n$의 부분집합에서 $\mathcal P_n(A)$로의 전사함수이므로(AC에 의해) $|\mathcal P_n(A)|\le|A^n|=\kappa^n=\kappa$다($n=0$이면 $|\mathcal P_0(A)|=1\le\kappa$).
따라서
$$|\mathcal P_{\text{fin}}(A)|=\left|\bigsqcup_{n=0}^\infty\mathcal P_n(A)\right|=\sum_{n=0}^\infty|\mathcal P_n(A)|\le\sum_{n=0}^\infty\kappa=\aleph_0\cdot\kappa=\kappa.$$
CSB 정리에 의해 $|\mathcal P_{\text{fin}}(A)|=\kappa=|A|$다.

**다항식환의 기수:** 체 $F$ 위의 다항식 $p(x)=c_0+c_1x+\cdots+c_nx^n\in F[x]$은 유한 수열 $(c_0,\dots,c_n)\in\bigsqcup_{n=0}^\infty F^{n+1}$에 대응하므로 $|F[x]|=\sum_{n=0}^\infty|F|^{n+1}=\aleph_0\cdot|F|=\max(\aleph_0,|F|)$다. 따라서 $|\mathbb Q[x]|=\aleph_0$, $|\mathbb R[x]|=\mathfrak c$다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`흡수 법칙: $\kappa+\lambda=\kappa\cdot\lambda=\max(\kappa,\lambda)$`,
        problem: M`모든 무한기수 $\mu$에 대해 $\mu\cdot\mu=\mu$가 성립함을 전제로, $\kappa,\lambda$가 $0$이 아닌 기수이고 둘 중 적어도 하나가 무한이면 $\kappa+\lambda=\kappa\cdot\lambda=\max(\kappa,\lambda)$임을 증명하여라.`,
        solution: M`
$\mu=\max(\kappa,\lambda)$라 두자. 가정에 의해 $\mu$는 무한기수이고 $\kappa,\lambda\ge 1$이다.
먼저 덧셈과 곱셈의 단조성을 쓰면
$$\mu\le\kappa+\lambda\le\mu+\mu=2\cdot\mu\le\mu\cdot\mu=\mu,$$
그리고 $\kappa,\lambda\ge 1$이므로
$$\mu=1\cdot\mu\le\kappa\cdot\lambda\le\mu\cdot\mu=\mu.$$
(여기서 $\kappa\ge 1,\ \lambda\ge 1$이므로 $\max(\kappa,\lambda)\le\kappa\cdot\lambda$가 성립한다.)
따라서 CSB 정리에 의해 $\kappa+\lambda=\mu$이고 $\kappa\cdot\lambda=\mu$다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '공종도의 기본 성질과 후계기수의 정칙성',
        problem: M`무한기수 $\kappa$의 공종도 $\operatorname{cf}(\kappa)$에 대해 다음을 증명하여라. (1) $\operatorname{cf}(\kappa)\le\kappa$, (2) $\operatorname{cf}(\operatorname{cf}(\kappa))=\operatorname{cf}(\kappa)$ (즉 $\operatorname{cf}(\kappa)$는 항상 정칙기수), (3) 모든 후계기수 $\kappa^+$는 정칙기수다 (AC 가정).`,
        hint: M`(3) 만약 $\kappa^+=\sum_{i\in I}\lambda_i$ ($|I|\le\kappa$, $\lambda_i\le\kappa$)라면 합의 상계를 계산해 보자.`,
        solution: M`
(1) $\kappa=\sum_{x\in\kappa}1$ ($1<\kappa$)이므로 정의상 $\operatorname{cf}(\kappa)\le\kappa$다.

(2) $\mu=\operatorname{cf}(\kappa)$라 두고 $\kappa=\sum_{i\in I}\kappa_i$ ($|I|=\mu,\ \kappa_i<\kappa$)라 쓰자. 만약 $\operatorname{cf}(\mu)<\mu$라면 $I$를 더 적은 개수 $\nu=\operatorname{cf}(\mu)<\mu$개의 부분집합 $I=\bigsqcup_{j\in J}I_j$ ($|J|=\nu,\ |I_j|<\mu$)로 분할할 수 있다.
각 $j\in J$에 대해 $\sigma_j=\sum_{i\in I_j}\kappa_i$라 두면, $|I_j|<\mu=\operatorname{cf}(\kappa)$이고 각 $\kappa_i<\kappa$이므로 $\operatorname{cf}(\kappa)$의 최소성에 의해 반드시 $\sigma_j<\kappa$다!
그런데 $\kappa=\sum_{j\in J}\sigma_j$이고 $|J|=\nu<\mu=\operatorname{cf}(\kappa)$가 되어 $\operatorname{cf}(\kappa)$의 최소성에 모순이다. 따라서 $\operatorname{cf}(\mu)=\mu$다.

(3) 무한기수 $\kappa$의 후계기수 $\kappa^+$에 대해 $\operatorname{cf}(\kappa^+)<\kappa^+$라고 가정하자. 그러면 $|I|\le\kappa$인 지표집합 $I$와 각 $i\in I$마다 $\lambda_i<\kappa^+$ (즉 $\lambda_i\le\kappa$)인 기수들이 존재하여 $\kappa^+=\sum_{i\in I}\lambda_i$다. 그런데 AC 하에서
$$\kappa^+=\sum_{i\in I}\lambda_i\le\sum_{i\in I}\kappa=|I|\cdot\kappa\le\kappa\cdot\kappa=\kappa$$
가 되어 $\kappa^+\le\kappa$, 모순이다! 따라서 $\operatorname{cf}(\kappa^+)=\kappa^+$, 즉 모든 후계기수는 정칙기수다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`König 정리의 핵심 귀결: $\kappa<\kappa^{\operatorname{cf}(\kappa)}$와 $\operatorname{cf}(2^\kappa)>\kappa$`,
        problem: M`König 정리를 사용하여, 임의의 무한기수 $\kappa$에 대해 (1) $\kappa<\kappa^{\operatorname{cf}(\kappa)}$, (2) $\operatorname{cf}(2^\kappa)>\kappa$임을 증명하여라.`,
        solution: M`
(1) 공종도의 정의에 의해 $|I|=\operatorname{cf}(\kappa)$인 지표집합 $I$와 모든 $i\in I$에 대해 $\kappa_i<\kappa$인 기수들이 존재하여 $\kappa=\sum_{i\in I}\kappa_i$다. König 정리를 $\kappa_i<\kappa$에 적용하면
$$\kappa=\sum_{i\in I}\kappa_i < \prod_{i\in I}\kappa=\kappa^{|I|}=\kappa^{\operatorname{cf}(\kappa)}.$$

(2) $\mu=2^\kappa$라 두고 (1)을 $\mu$에 적용하면 $\mu<\mu^{\operatorname{cf}(\mu)}$, 즉 $2^\kappa<(2^\kappa)^{\operatorname{cf}(2^\kappa)}=2^{\kappa\cdot\operatorname{cf}(2^\kappa)}$다.
만약 $\operatorname{cf}(2^\kappa)\le\kappa$라고 가정하면 $\kappa$가 무한기수이므로 $\kappa\cdot\operatorname{cf}(2^\kappa)=\kappa$가 되어
$$2^\kappa < 2^{\kappa\cdot\operatorname{cf}(2^\kappa)}=2^\kappa,$$
모순이다! 따라서 반드시 $\operatorname{cf}(2^\kappa)>\kappa$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`실수 위 단조함수 전체의 집합의 기수`,
        problem: M`$\mathbb R$에서 $\mathbb R$로 가는 모든 단조증가(비감소) 함수들의 집합 $\mathcal M$의 기수가 $\mathfrak c$임을 증명하여라.`,
        hint: M`단조증가 함수 $f$의 불연속점은 많아야 가산 개다. $f$를 $\mathbb Q$ 위의 값과 불연속점에서의 값으로 유일하게 결정해 보자.`,
        solution: M`
상수함수들로 $\mathfrak c\le|\mathcal M|$임은 자명하다. 이제 $|\mathcal M|\le\mathfrak c$임을 보이자.
임의의 단조증가 함수 $f\in\mathcal M$에 대해:
1. 각 불연속점 $x\in D_f$에서는 좌극한 $f(x^-)<f(x^+)$이므로 열린구간 $(f(x^-),f(x^+))$ 안에 유리수 $q_x\in\mathbb Q$를 하나 고를 수 있고, 서로 다른 불연속점들의 열린구간은 서로소이므로 $D_f$는 **많아야 가산**이다.
2. 연속점 $x\notin D_f$에서는 유리수열 $r_n\downarrow x$에 대해 $f(x)=\inf\{f(r):r\in\mathbb Q,\ r>x\}$로 $f|_{\mathbb Q}$에 의해 완전히 결정된다!
3. 따라서 $f$는 쌍 $(f|_{\mathbb Q},\ f|_{D_f})$에 의해 유일하게 결정된다!

이제 가능한 쌍 $(f|_{\mathbb Q},\ f|_{D_f})$의 개수를 세자.
- $f|_{\mathbb Q}\in\mathbb R^{\mathbb Q}$의 가짓수는 $\mathfrak c^{\aleph_0}=\mathfrak c$.
- $f|_{D_f}$는 $\mathbb R\times\mathbb R$의 많아야 가산인 부분집합(그래프)이다. 무한집합 $S=\mathbb R\times\mathbb R$ ($|S|=\mathfrak c$)의 많아야 가산인 부분집합들의 모임 $\mathcal P_{\le\aleph_0}(S)$는 공집합과 $S^{\mathbb N}$의 상들의 모임으로 덮이므로
$$|\mathcal P_{\le\aleph_0}(\mathbb R\times\mathbb R)|\le 1+\mathfrak c^{\aleph_0}=\mathfrak c.$$
따라서 $|\mathcal M|\le\mathfrak c\cdot\mathfrak c=\mathfrak c$이고, CSB 정리에 의해 $|\mathcal M|=\mathfrak c$다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`GCH 하에서의 기수 거듭제곱 $\kappa^\lambda$ 완전 공식`,
        problem: M`일반화 연속체 가설(GCH: 모든 무한기수 $\mu$에 대해 $2^\mu=\mu^+$)을 가정할 때, 임의의 두 무한기수 $\kappa,\lambda$에 대해
$$\kappa^\lambda=\begin{cases} \kappa & (\lambda<\operatorname{cf}(\kappa)), \\ \kappa^+ & (\operatorname{cf}(\kappa)\le\lambda\le\kappa), \\ \lambda^+ & (\lambda>\kappa) \end{cases}$$
임을 증명하여라.`,
        hint: M`경우 1 ($\lambda<\operatorname{cf}(\kappa)$)에서는 $\lambda\to\kappa$ 함수의 치역이 $\kappa$ 안에서 유계임을 이용하자.`,
        solution: M`
- **경우 3 ($\lambda>\kappa$):** $2<\kappa<\lambda<2^\lambda$이므로 앞 문제 5에 의해 $\kappa^\lambda=2^\lambda=\lambda^+$ (GCH).
- **경우 2 ($\operatorname{cf}(\kappa)\le\lambda\le\kappa$):** 한편으로 $\kappa<\kappa^{\operatorname{cf}(\kappa)}\le\kappa^\lambda$ (König 정리 귀결)이므로 $\kappa^+\le\kappa^\lambda$다. 다른 한편으로 $\kappa^\lambda\le (2^\kappa)^\lambda=2^{\kappa\cdot\lambda}=2^\kappa=\kappa^+$ (GCH). 따라서 $\kappa^\lambda=\kappa^+$다.
- **경우 1 ($\lambda<\operatorname{cf}(\kappa)$):** $\kappa$를 초기서수로 볼 때 임의의 함수 $f:\lambda\to\kappa$의 치역은 크기 $\le\lambda<\operatorname{cf}(\kappa)$이므로 $\kappa$ 안에서 위로 유계다! 즉 어떤 서수 $\alpha<\kappa$가 존재하여 $f:\lambda\to\alpha$다. 따라서
$$\kappa^\lambda=\left|\bigcup_{\alpha<\kappa}\alpha^\lambda\right|\le\sum_{\alpha<\kappa}|\alpha|^\lambda.$$
각 $\alpha<\kappa$에 대해 $|\alpha|<\kappa$이고 $\mu=\max(|\alpha|,\lambda)<\kappa$라 두면 $|\alpha|^\lambda\le 2^\mu=\mu^+\le\kappa$ (GCH, $\mu<\kappa\implies\mu^+\le\kappa$)!
따라서
$$\kappa\le\kappa^\lambda\le\sum_{\alpha<\kappa}\kappa=\kappa\cdot\kappa=\kappa$$
이므로 CSB 정리에 의해 $\kappa^\lambda=\kappa$다. (이처럼 GCH가 성립하면 기수 거듭제곱 전체가 공종도만으로 완전히 결정된다!)`,
      },
    ],
  },

  // ==================================================================
  // 5. 서수, 초한귀납법과 초한산술
  // ==================================================================
  {
    id: 'u-ordinal',
    title: '서수, 초한귀납법과 초한산술',
    summary: M`추이적 집합과 von Neumann 서수, 후계·극한서수, Burali-Forti 역설, 초한귀납법과 초한재귀정리, 비교환적 서수 산술, 알레프($\aleph_\alpha$)와 Hartogs 정리.`,
    easy: M`기수가 "원소가 몇 개인가"(크기)를 잰다면, **서수(ordinal)**는 "어떤 순서로 줄을 섰는가"(정렬된 줄의 모양)를 잰다. 자연수 $0,1,2,\dots$을 다 세고 그 뒤에 $\omega$를 붙이면 $\omega+1,\omega+2,\dots$이 이어지고, 끝없이 $\omega+\omega=\omega\cdot 2,\ \omega^2,\ \omega^\omega,\ \dots$로 뻗어 나간다.

- **자기보다 작은 서수들의 집합:** von Neumann 서수의 천재적인 설계는 각 서수 $\alpha$를 정확히 $\{\beta:\beta<\alpha\}$로 정의하는 것이다. 그래서 원소관계 $\in$ 자체가 순서관계 $<$가 되고, $\alpha<\beta\iff\alpha\in\beta\iff\alpha\subsetneq\beta$가 깔끔하게 일치한다.
- **초한귀납법과 초한재귀:** 자연수 귀납법은 $0$과 $n\to n+1$ 두 단계뿐이지만, 서수에는 $\omega$처럼 바로 앞 원소가 없는 **극한서수**가 있다. 그래서 기초($0$)·후계($\alpha+1$)·극한($\lambda$) 세 단계만 통과하면 어떤 거대한 무한까지도 귀납 증명과 재귀 정의를 돌릴 수 있다!
- **순서가 달라지는 덧셈·곱셈:** $1+\omega$는 $\omega$ 앞에 하나를 끼워 넣어 여전히 $\omega$이지만, $\omega+1$은 $\omega$ 뒤에 하나를 붙여 최대원소가 생기므로 **서로 다르다**($1+\omega=\omega\ne\omega+1$). 서수 산술은 **비교환적**이다.`,
    concept: M`
**추이적 집합과 von Neumann 서수.**
집합 $A$가 $\forall x\forall y\ (x\in y\land y\in A\implies x\in A)$ (동치: $\forall y\in A,\ y\subseteq A$, 또는 $\bigcup A\subseteq A$)를 만족하면 **추이적 집합(transitive set)**이라 한다.
추이적 집합 $\alpha$가 원소관계 $\in$에 의해 엄격 정렬될 때 $\alpha$를 **von Neumann 서수(ordinal)**라 한다.
- 모든 자연수 $0=\varnothing,\ 1=\{0\},\ 2=\{0,1\},\ \dots$과 $\omega=\{0,1,2,\dots\}$는 서수다.
- **서수의 핵심 성질:** (i) 서수의 원소는 서수이며, $\beta\in\alpha$일 때 $\beta=I_\beta^\alpha=\{\gamma\in\alpha:\gamma<\beta\}$다. (ii) 두 서수 $\alpha,\beta$에 대해 $\alpha<\beta\iff\alpha\in\beta\iff\alpha\subsetneq\beta$이며 **삼분법**이 성립한다. (iii) 비공집합 서수 집합 $S$의 최소원소는 $\bigcap S\in S$이고, 상한 $\sup S=\bigcup S$도 서수다.

**후계서수, 극한서수, Burali-Forti 역설.**
- **후계서수(successor ordinal):** 어떤 서수 $\alpha$에 대해 $\beta=\alpha+1=\alpha\cup\{\alpha\}$ 꼴인 서수($\bigcup(\alpha+1)=\alpha$).
- **극한서수(limit ordinal):** $0$도 후계서수도 아닌 서수. 동치 조건: $\lambda\ne 0$이고 $\forall\alpha<\lambda,\ \alpha+1<\lambda$, 또는 $\lambda\ne 0\land\bigcup\lambda=\lambda$. 최소 극한서수는 $\omega$다.
- **Burali-Forti 역설:** 모든 서수의 모임 $\mathrm{Ord}$는 집합이 아닌 고유모임이다(집합이면 자기 자신이 서수가 되어 $\mathrm{Ord}\in\mathrm{Ord}$ 모순).
- **정렬집합 표현 정리:** 모든 정렬집합 $(A,<)$는 유일한 서수 $\alpha=\operatorname{otp}(A,<)$와 순서동형이다(치환공리꼴 필수).

**초한귀납법과 초한재귀정리.**
- **초한귀납법(Transfinite Induction):** 성질 $P(\alpha)$에 대해 "모든 $\beta<\alpha$에 대해 $P(\beta)$가 참이면 $P(\alpha)$가 참"이 성립하면 모든 서수 $\alpha$에 대해 $P(\alpha)$가 참이다. 실전에서는 3단계로 나눈다: (1) $P(0)$, (2) $P(\alpha)\implies P(\alpha+1)$, (3) 극한서수 $\lambda$에 대해 $(\forall\beta<\lambda,\ P(\beta))\implies P(\lambda)$.
- **초한재귀정리(Transfinite Recursion):** 각 서수 $\alpha$의 값 $F(\alpha)$를 이전 값들의 함수 $F|_\alpha$로부터 정하는 규칙 $G$가 주어지면, 모든 서수 $\alpha$에 대해 $F(\alpha)=G(F|_\alpha)$를 만족하는 고유모임 함수 $F$가 유일하게 존재한다.

**서수 산술 (초한재귀 정의).** 극한서수 $\lambda$에서 모두 상한($\sup$)을 취한다.
- **덧셈:** $\alpha+0=\alpha$, $\ \alpha+(\beta+1)=(\alpha+\beta)+1$, $\ \alpha+\lambda=\sup_{\beta<\lambda}(\alpha+\beta)$.
  - 결합법칙 성립, **비교환적**($1+\omega=\omega\ne\omega+1$). 좌단조($\beta<\gamma\implies\alpha+\beta<\alpha+\gamma$)·좌소거 성립, 우소거 불가.
- **곱셈:** $\alpha\cdot 0=0$, $\ \alpha\cdot(\beta+1)=\alpha\cdot\beta+\alpha$, $\ \alpha\cdot\lambda=\sup_{\beta<\lambda}(\alpha\cdot\beta)$.
  - 결합법칙과 **좌분배법칙** $\alpha(\beta+\gamma)=\alpha\beta+\alpha\gamma$ 성립. **비교환적**($2\cdot\omega=\omega\ne\omega\cdot 2$), 우분배법칙 실패($(1+1)\cdot\omega=\omega\ne\omega+\omega$).
  - 순서형 해석: $\alpha+\beta=\operatorname{otp}(\alpha\oplus\beta)$, $\ \alpha\cdot\beta=\operatorname{otp}(\alpha\times\beta,\text{역사전식})$, 즉 $\alpha$의 복사본을 $\beta$개 줄 세운 순서형!
- **거듭제곱 ($\alpha>0$):** $\alpha^0=1$, $\ \alpha^{\beta+1}=\alpha^\beta\cdot\alpha$, $\ \alpha^\lambda=\sup_{\beta<\lambda}\alpha^\beta$.
  - **기수 거듭제곱과의 결정적 차이:** 서수 거듭제곱 $2^\omega=\sup_{n<\omega}2^n=\omega$와 $\omega^\omega=\sup_{n<\omega}\omega^n$은 모두 **가산**이다!

**초기서수로서의 알레프($\aleph_\alpha$)와 Hartogs 정리.**
서수 $\kappa$가 자기보다 작은 어떤 서수와도 대등하지 않을 때($\forall\alpha<\kappa,\ |\alpha|<|\kappa|$) $\kappa$를 **초기서수(initial ordinal)**라 하고, ZFC에서는 **기수 = 초기서수**로 정의한다.
- **Hartogs 정리 (AC 불필요):** 임의의 집합 $X$에 대해 $X$로 단사되지 않는 최소 서수(초기서수) $h(X)$가 존재한다. 특히 모든 무한 초기서수 $\kappa$ 바로 다음 초기서수 $\kappa^+$가 존재한다.
- **알레프 서열(초한재귀 정의):** $\omega_0=\omega$, $\ \omega_{\alpha+1}=(\omega_\alpha)^+$, $\ \omega_\lambda=\sup_{\beta<\lambda}\omega_\beta$ (극한서수 $\lambda$). 기수로 부를 때는 $\aleph_\alpha=\omega_\alpha$로 쓴다.
`,
    proofs: [
      {
        title: '서수의 기본 성질과 Burali-Forti 역설',
        statement: M`(1) 서수 $\alpha$의 모든 원소 $\beta\in\alpha$는 서수다. (2) 임의의 두 서수 $\alpha,\beta$에 대해 $\alpha\in\beta,\ \alpha=\beta,\ \beta\in\alpha$ 중 정확히 하나가 성립한다. (3) 모든 서수의 모임 $\mathrm{Ord}$는 집합이 아니다.`,
        proof: M`
(1) $\beta\in\alpha$라 하자. $\alpha$가 추이적이므로 $\beta\subseteq\alpha$이고, $\in$이 $\alpha$ 위에서 엄격 정렬이므로 부분집합 $\beta$ 위에서도 엄격 정렬이다. 추이성만 보이면 된다: $x\in y\in\beta$이면 $\beta\subseteq\alpha$이므로 $y\in\alpha$, 다시 $\alpha$의 추이성으로 $x\in\alpha$다. $\alpha$ 위에서 $\in$은 추이적이므로 $x\in y\in\beta\implies x\in\beta$다. 따라서 $\beta$는 서수다.

(2) 먼저 **보조주장: $\alpha\subsetneq\beta\implies\alpha\in\beta$.**
$\beta\setminus\alpha\ne\varnothing$의 $\in$-최소원소 $\gamma=\min(\beta\setminus\alpha)$를 잡자.
- $x\in\gamma$이면 $\beta$의 추이성으로 $x\in\beta$이고 $x<\gamma$이므로 $\gamma$의 최소성에 의해 $x\in\alpha$. 즉 $\gamma\subseteq\alpha$.
- 반대로 $x\in\alpha$이면 $\gamma\notin\alpha$이므로 $x\ne\gamma$. 만약 $\gamma\in x$이면 $\alpha$의 추이성으로 $\gamma\in\alpha$가 되어 모순이다. $\beta$가 $\in$-전순서이므로 반드시 $x\in\gamma$. 즉 $\alpha\subseteq\gamma$.
따라서 $\alpha=\gamma\in\beta$다.

이제 임의의 두 서수 $\alpha,\beta$에 대해 $\gamma=\alpha\cap\beta$는 추이적이고 $\in$-정렬이므로 서수이며 $\gamma\subseteq\alpha,\ \gamma\subseteq\beta$다. 만약 $\gamma\subsetneq\alpha$이고 $\gamma\subsetneq\beta$라면 보조주장에 의해 $\gamma\in\alpha$이고 $\gamma\in\beta$, 즉 $\gamma\in\alpha\cap\beta=\gamma$가 되어 정칙성($\gamma\notin\gamma$)에 모순이다. 따라서 $\gamma=\alpha$ ($\alpha\subseteq\beta$, 즉 $\alpha=\beta$ 또는 $\alpha\in\beta$)이거나 $\gamma=\beta$ ($\beta\subsetneq\alpha$, 즉 $\beta\in\alpha$)다. 상호 배타성은 정칙성으로 자명하다.

(3) 모든 서수의 집합 $\Omega$가 존재한다고 가정하자. (1)에 의해 $\Omega$는 추이적이다. (2)에 의해 $\in$은 $\Omega$ 위의 엄격 전순서이고, 임의의 비공집합 $S\subseteq\Omega$에서 원소 $\alpha\in S$를 잡으면 $S\cap\alpha=\varnothing$일 때 $\alpha=\min S$, $S\cap\alpha\ne\varnothing$일 때 $\alpha$의 정렬성으로 $\min(S\cap\alpha)=\min S$가 존재한다. 따라서 $\Omega$ 자체가 서수이고 $\Omega\in\Omega$가 되어 모순이다!`,
      },
      {
        title: '정렬집합의 서수 표현 정리',
        statement: M`임의의 정렬집합 $(A,<)$에 대해 $(A,<)\cong(\alpha,\in)$인 서수 $\alpha$가 유일하게 존재한다.`,
        proof: M`
**유일성:** 두 서수 $\alpha,\beta$가 순서동형이면, 만약 $\alpha<\beta$라면 $\alpha=I_\alpha^\beta$가 되어 $\beta$가 자신의 엄격 초기절편과 동형이라는 모순이 생긴다. 따라서 $\alpha=\beta$다.

**존재성:** $E=\{x\in A:\exists\alpha\in\mathrm{Ord},\ I_x\cong\alpha\}$라 하자. 방금 보인 유일성에 의해 각 $x\in E$마다 $I_x\cong\alpha_x$인 서수 $\alpha_x$는 유일하게 결정된다.
이제 **치환 공리꼴**을 $E$와 함수적 대응 $x\mapsto\alpha_x$에 적용하면 집합 $S=\{\alpha_x:x\in E\}$가 존재한다.
1. **$S$는 서수다:** $S$는 서수들의 집합이므로 추이적임($\beta\in\alpha_x\implies\beta\in S$)만 보이면 된다. 순서동형 $\varphi:I_x\to\alpha_x$에 대해 $\beta\in\alpha_x$이면 $y=\varphi^{-1}(\beta)\in I_x$가 $I_y\cong I_\beta^{\alpha_x}=\beta$를 만족하므로 $y\in E$이고 $\alpha_y=\beta\in S$다.
2. **$x\mapsto\alpha_x$는 $E\to S$ 순서동형이다:** $x,y\in E$이고 $x<y$이면 $I_x$가 $I_y$의 엄격 초기절편이므로 $\alpha_x<\alpha_y$다. 전사성은 정의상 자명하므로 $E\cong S$다.
3. **$E=A$:** 만약 $E\ne A$라면 $a=\min(A\setminus E)$를 잡자. 임의의 $x<a$는 $x\in E$이고, 반대로 $y\in E$이고 $a<y$이면 $I_a$가 $I_y\cong\alpha_y$의 초기절편과 동형이므로 $a\in E$가 되어 모순이다. 따라서 $I_a=E\cong S\in\mathrm{Ord}$가 되어 $a\in E$, 모순이다!

그러므로 $E=A$이고 $(A,<)\cong(S,\in)$이다.`,
      },
      {
        title: M`초한귀납법과 서수 덧셈의 결합법칙`,
        statement: M`(1) 서수 위의 성질 $P$가 $\forall\alpha\ ((\forall\beta<\alpha,\ P(\beta))\implies P(\alpha))$를 만족하면 모든 서수 $\alpha$에 대해 $P(\alpha)$가 참이다. (2) 모든 서수 $\alpha,\beta,\gamma$에 대해 $(\alpha+\beta)+\gamma=\alpha+(\beta+\gamma)$이다.`,
        proof: M`
(1) **초한귀납법:** $P(\alpha_0)$가 거짓인 서수 $\alpha_0$가 존재한다고 가정하자. 집합 $S=\{\xi\in\alpha_0+1:\lnot P(\xi)\}$는 $\alpha_0\in S$이므로 비어있지 않은 서수 집합이다. 따라서 최소원소 $\mu=\min S$가 존재한다. $\mu$의 최소성에 의해 모든 $\beta<\mu$에 대해 $P(\beta)$가 참이므로, 가정에 의해 $P(\mu)$도 참이어야 하여 $\mu\in S$에 모순이다.

(2) **서수 덧셈 결합법칙 ($\gamma$에 대한 초한귀납법):** $\alpha,\beta$를 고정하고 $\gamma$에 대해 초한귀납법을 적용하자. (사전 사실: 고정된 $\xi$에 대해 $\delta\mapsto\xi+\delta$는 엄격 증가하며 극한서수에서 연속, 즉 $\xi+\sup T=\sup_{\delta\in T}(\xi+\delta)$이다.)
- **기초 ($\gamma=0$):** $(\alpha+\beta)+0=\alpha+\beta=\alpha+(\beta+0)$.
- **후계 ($\gamma=\delta+1$):** 귀납가정 $(\alpha+\beta)+\delta=\alpha+(\beta+\delta)$를 쓰면
  $$(\alpha+\beta)+(\delta+1)=((\alpha+\beta)+\delta)+1=(\alpha+(\beta+\delta))+1=\alpha+((\beta+\delta)+1)=\alpha+(\beta+(\delta+1)).$$
- **극한 ($\gamma=\lambda$ 극한서수):** $\beta+\lambda=\sup_{\delta<\lambda}(\beta+\delta)$는 엄격 증가 수열의 상한이므로 극한서수다($\forall\delta<\lambda,\ \beta+\delta<\beta+(\delta+1)<\beta+\lambda$). 따라서
  $$(\alpha+\beta)+\lambda=\sup_{\delta<\lambda}((\alpha+\beta)+\delta)=\sup_{\delta<\lambda}(\alpha+(\beta+\delta))=\sup_{\eta<\beta+\lambda}(\alpha+\eta)=\alpha+(\beta+\lambda).$$
  (셋째 등호: 임의의 $\eta<\beta+\lambda$에 대해 $\eta<\beta+\delta$인 $\delta<\lambda$가 존재하고 $\alpha+\eta<\alpha+(\beta+\delta)$이므로 두 상한이 일치한다.)
따라서 모든 서수 $\gamma$에 대해 성립한다.`,
      },
      {
        title: 'Hartogs 정리 (AC 없이 더 큰 초기서수 구성)',
        statement: M`선택공리(AC) 없이 ZF 공리계만으로, 임의의 집합 $X$에 대해 단사함수 $h(X)\to X$가 존재하지 않는 최소 서수(초기서수) $h(X)$가 존재한다.`,
        proof: M`
집합 $X$가 주어졌을 때, $X$의 부분집합들과 그 위의 정렬순서로 이루어진 쌍들의 모임
$$W=\{(A,R)\in\mathcal P(X)\times\mathcal P(X\times X) : (A,R)\text{는 정렬집합}\}$$
은 멱집합 공리와 분류 공리꼴에 의해 집합이다.
앞의 서수 표현 정리에 의해 각 $(A,R)\in W$는 유일한 서수 $\operatorname{otp}(A,R)$와 순서동형이다. **치환 공리꼴**에 의해 상
$$h(X)=\{\operatorname{otp}(A,R) : (A,R)\in W\}$$
는 집합이다.

1. **$h(X)$는 서수다:** $h(X)$는 서수들의 집합이므로 추이적임만 보이면 된다. $\alpha\in h(X)$이고 $\beta\in\alpha$라 하자. $\alpha=\operatorname{otp}(A,R)$인 $(A,R)\in W$와 순서동형 $\varphi:(A,R)\to\alpha$가 존재한다. $a=\varphi^{-1}(\beta)\in A$라 두면 초기절편 $I_a\subseteq A$에 $R$을 제한한 $(I_a,R|_{I_a})\in W$가 $\beta$와 순서동형이므로 $\beta\in h(X)$다.
2. **$h(X)\to X$ 단사함수는 존재하지 않는다:** 만약 단사함수 $f:h(X)\to X$가 존재한다고 가정하자. $A=f(h(X))\subseteq X$에 $f(x)\mathrel{R}f(y)\iff x\in y$로 정렬순서 $R$을 주면 $(A,R)\in W$이고 $\operatorname{otp}(A,R)=h(X)$다. 따라서 $h(X)\in h(X)$가 되어 모순이다!
3. **최소성 (및 초기서수성):** 임의의 $\alpha<h(X)$는 $\alpha\in h(X)$이므로 어떤 $A\subseteq X$와 전단사가 존재하여 단사 $\alpha\hookrightarrow X$가 존재한다. 따라서 $h(X)$는 $X$로 단사되지 않는 최소 서수다. 또한 만약 $|\alpha|=|h(X)|$인 $\alpha<h(X)$가 있다면 $h(X)\to\alpha\hookrightarrow X$로 단사가 생겨 모순이므로 $h(X)$는 초기서수다.`,
      },
    ],
    examples: [
      {
        title: '서수 산술의 비교환성과 분배법칙 실패 계산',
        problem: M`다음 서수 연산을 계산하고 비교하여라: (1) $1+\omega$ vs $\omega+1$, (2) $2\cdot\omega$ vs $\omega\cdot 2$, (3) $(1+1)\cdot\omega$ vs $1\cdot\omega+1\cdot\omega$, (4) $(\omega+1)\cdot 2$.`,
        solution: M`
(1) $1+\omega=\sup_{n<\omega}(1+n)=\sup\{1,2,3,\dots\}=\omega$. 반면 $\omega+1=\omega\cup\{\omega\}>\omega$이므로 $1+\omega=\omega\ne\omega+1$.

(2) $2\cdot\omega=\sup_{n<\omega}(2\cdot n)=\sup\{0,2,4,6,\dots\}=\omega$. 반면 $\omega\cdot 2=\omega\cdot(1+1)=\omega\cdot 1+\omega=\omega+\omega>\omega$이므로 $2\cdot\omega=\omega\ne\omega\cdot 2$.

(3) $(1+1)\cdot\omega=2\cdot\omega=\omega$이지만, $1\cdot\omega+1\cdot\omega=\omega+\omega=\omega\cdot 2\ne\omega$이므로 **우분배법칙은 성립하지 않는다**.

(4) 곱셈 정의와 결합법칙·$1+\omega=\omega$를 이용하면
$$(\omega+1)\cdot 2=(\omega+1)+(\omega+1)=\omega+(1+\omega)+1=\omega+\omega+1=\omega\cdot 2+1.$$
(주의: $\omega\cdot 2+2$가 아니다! 가운데의 $1$이 뒤의 $\omega$에 흡수된다!)`,
      },
      {
        title: '정렬집합의 순서형(Order Type) 판별',
        problem: M`다음 정렬집합들의 순서형을 서수로 나타내어라. (1) $\mathbb N$에서 홀수를 모두 앞에, 짝수를 모두 뒤에 배치한 순서, (2) $\mathbb N\times\mathbb N$의 사전식 순서, (3) $\mathbb N\times\{0,1\}$의 사전식 순서 vs 역사전식 순서.`,
        solution: M`
(1) $1<3<5<\cdots<0<2<4<\cdots$은 $\omega$ 뒤에 $\omega$를 하나 더 붙인 합순서 $\omega\oplus\omega$이므로 순서형은 $\omega+\omega=\omega\cdot 2$다.

(2) $\mathbb N\times\mathbb N$의 사전식 순서는 $(0,0)<(0,1)<\cdots<(1,0)<(1,1)<\cdots<(2,0)<\cdots$으로, 길이 $\omega$짜리 줄이 $\omega$개 이어진 형태이므로 순서형은 $\omega\cdot\omega=\omega^2$다.

(3) $\mathbb N\times\{0,1\}$에서:
- **사전식 순서:** $(0,0)<(0,1)<(1,0)<(1,1)<(2,0)<\cdots$은 크기 $2$짜리 블록이 $\omega$개 이어진 $2\cdot\omega=\omega$다!
- **역사전식 순서 (둘째 좌표 우선):** $(0,0)<(1,0)<(2,0)<\cdots<(0,1)<(1,1)<\cdots$은 길이 $\omega$짜리 블록이 $2$개 이어진 $\omega\cdot 2$다!`,
      },
      {
        title: M`서수 거듭제곱 $\omega^\omega$는 가산이다 (vs 기수 거듭제곱 $\aleph_0^{\aleph_0}=\mathfrak c$)`,
        problem: M`서수 거듭제곱 $2^\omega$와 $\omega^\omega$가 모두 가산 서수임을 증명하여라.`,
        solution: M`
- **$2^\omega$:** 극한서수에서의 거듭제곱 정의에 의해
  $$2^\omega=\sup_{n<\omega}2^n=\bigcup_{n<\omega}2^n=\omega$$
  이므로 $2^\omega=\omega$ (가산)! (기수 거듭제곱 $2^{\aleph_0}=\mathfrak c$와 표기는 비슷하지만 전혀 다른 연산이다.)
- **$\omega^\omega$:** 먼저 모든 $n<\omega$에 대해 $\omega^n$이 가산임을 귀납법으로 보이자. $\omega^0=1$은 유한(가산)이고, $\omega^n$이 가산이면 $\omega^{n+1}=\omega^n\cdot\omega$는 $\omega^n\times\omega$와 대등하므로 $|\omega^{n+1}|=\aleph_0\cdot\aleph_0=\aleph_0$으로 가산이다.
  이제 $\omega^\omega=\sup_{n<\omega}\omega^n=\bigcup_{n<\omega}\omega^n$은 가산 개의 가산집합의 합집합이므로(각 $\omega^n$의 가산 나열은 명시적으로 구성 가능해 AC조차 불필요!) **$\omega^\omega$는 가산 서수**다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '서수 산술 기본 계산',
        problem: M`다음 서수 식들을 가장 간단한 표준형으로 계산하여라. (1) $(3+\omega)+2$, (2) $3+(\omega+2)$, (3) $(\omega+2)\cdot 3$, (4) $3\cdot(\omega+2)$, (5) $\omega^2\cdot\omega$, (6) $(\omega\cdot 2)^2$.`,
        answer: M`(1) $\omega+2$, (2) $\omega+2$, (3) $\omega\cdot 3+2$, (4) $\omega+6$, (5) $\omega^3$, (6) $\omega^2\cdot 2$`,
        solution: M`
- (1) $3+\omega=\omega$이므로 $(3+\omega)+2=\omega+2$.
- (2) 결합법칙에 의해 $3+(\omega+2)=(3+\omega)+2=\omega+2$.
- (3) $(\omega+2)\cdot 3=(\omega+2)+(\omega+2)+(\omega+2)=\omega+(2+\omega)+(2+\omega)+2=\omega+\omega+\omega+2=\omega\cdot 3+2$.
- (4) 좌분배법칙에 의해 $3\cdot(\omega+2)=3\cdot\omega+3\cdot 2=\omega+6$.
- (5) 지수법칙 $\alpha^\beta\cdot\alpha^\gamma=\alpha^{\beta+\gamma}$에 의해 $\omega^2\cdot\omega=\omega^{2+1}=\omega^3$.
- (6) $(\omega\cdot 2)^2=(\omega\cdot 2)\cdot(\omega\cdot 2)=\omega\cdot(2\cdot\omega)\cdot 2=\omega\cdot\omega\cdot 2=\omega^2\cdot 2$ (주의: $\omega^2\cdot 4$가 아니다!).`,
      },
      {
        difficulty: 1,
        title: '추이적 집합과 von Neumann 서수 판별',
        problem: M`다음 집합 중 (a) 추이적 집합인 것과 (b) von Neumann 서수인 것을 모두 골라라:
(1) $\varnothing$, (2) $\{\varnothing\}$, (3) $\{\{\varnothing\}\}$, (4) $\{\varnothing,\{\varnothing\},\{\{\varnothing\}\}\}$, (5) $\{\varnothing,\{\varnothing\},\{\varnothing,\{\varnothing\}\}\}$.`,
        answer: M`(a) 추이적 집합: (1), (2), (4), (5); (b) 서수: (1), (2), (5)`,
        solution: M`
$0=\varnothing,\ 1=\{\varnothing\},\ 2=\{0,1\}$로 바꿔 쓰면 한눈에 보인다.
- (1) $0=\varnothing$: 추이적이고 서수다.
- (2) $1=\{0\}$: $0\subseteq 1$이므로 추이적이고 서수다.
- (3) $\{1\}=\{\{\varnothing\}\}$: $0\in 1\in\{1\}$이지만 $0\notin\{1\}$이므로 추이적이지도 서수도 아니다.
- (4) $\{0,1,\{1\}\}$: 각 원소 $0\subseteq$, $1=\{0\}\subseteq$, $\{1\}\subseteq$이므로 **추이적 집합**이다! 그러나 원소 $1$과 $\{1\}$ 중 $1\in\{1\}$이고 $0\notin\{1\}$이며, $0\in\{1\}$도 $\{1\}\in 0$도 성립하지 않아 $\in$이 전순서가 아니다. 따라서 **서수가 아니다**.
- (5) $\{0,1,2\}=3$: 추이적이고 $\in$-정렬이므로 서수다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`서수 집합의 합집합 $\bigcup S$는 상한 $\sup S$`,
        problem: M`임의의 서수 집합 $S$에 대해 $\bigcup S$가 서수이며 $\bigcup S=\sup S$ (즉 모든 $\alpha\in S$에 대해 $\alpha\le\bigcup S$이고, 모든 $\alpha\in S$에 대해 $\alpha\le\gamma$인 서수 $\gamma$는 $\bigcup S\le\gamma$를 만족함)임을 증명하여라.`,
        solution: M`
1. **$\bigcup S$는 추이적 집합이다:** $x\in y\in\bigcup S$라 하자. 그러면 $y\in\alpha$인 어떤 $\alpha\in S$가 존재한다. $\alpha$가 서수(추이적)이므로 $x\in\alpha\subseteq\bigcup S$.
2. **$\bigcup S$는 서수다:** $\bigcup S$의 모든 원소는 어떤 서수 $\alpha\in S$의 원소이므로 서수다. 따라서 서수들의 집합인 $\bigcup S$ 위에서 $\in$은 자동으로 엄격 정렬순서다. 추이적이므로 $\bigcup S$는 서수다.
3. **$\bigcup S=\sup S$:** 임의의 $\alpha\in S$에 대해 $\alpha\subseteq\bigcup S$이므로 $\alpha\le\bigcup S$다(상계). 반대로 모든 $\alpha\in S$에 대해 $\alpha\le\gamma$ (즉 $\alpha\subseteq\gamma$)인 서수 $\gamma$에 대해, $\bigcup S\subseteq\gamma$이므로 $\bigcup S\le\gamma$다. 따라서 $\bigcup S=\sup S$다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`극한서수의 특성화: $\lambda=\bigcup\lambda$`,
        problem: M`(1) 임의의 서수 $\alpha$에 대해 $\bigcup(\alpha+1)=\alpha$임을 증명하여라. (2) $0$이 아닌 서수 $\lambda$가 극한서수일 필요충분조건은 $\bigcup\lambda=\lambda$임을 증명하여라.`,
        solution: M`
(1) $\alpha+1=\alpha\cup\{\alpha\}$이므로 $\bigcup(\alpha+1)=(\bigcup\alpha)\cup\alpha$. $\alpha$는 추이적이므로 $\bigcup\alpha\subseteq\alpha$, 따라서 $\bigcup(\alpha+1)=\alpha$다.

(2) ($\Rightarrow$) $\lambda\ne 0$이 극한서수라 하자. $\lambda$가 추이적이므로 $\bigcup\lambda\subseteq\lambda$는 항상 성립한다. 반대로 $\beta\in\lambda$이면 $\lambda$가 후계서수가 아니므로 $\beta+1\ne\lambda$이고, $\beta<\beta+1\le\lambda$에서 반드시 $\beta+1<\lambda$, 즉 $\beta+1\in\lambda$다. 그런데 $\beta\in\beta+1\in\lambda$이므로 $\beta\in\bigcup\lambda$다. 따라서 $\lambda\subseteq\bigcup\lambda$, 고로 $\bigcup\lambda=\lambda$다.

($\Leftarrow$) 대우를 보인다. $\lambda\ne 0$이 극한서수가 아니면 어떤 서수 $\alpha$에 대해 $\lambda=\alpha+1$이다. 그러면 (1)에 의해 $\bigcup\lambda=\bigcup(\alpha+1)=\alpha\ne\alpha+1=\lambda$다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '서수 덧셈의 좌단조성·좌소거법칙과 우단조성',
        problem: M`임의의 서수 $\alpha,\beta,\gamma$에 대해 다음을 증명하여라. (1) $\beta<\gamma\implies\alpha+\beta<\alpha+\gamma$, (2) $\alpha+\beta=\alpha+\gamma\implies\beta=\gamma$ (좌소거법칙), (3) $\alpha\le\beta\implies\alpha+\gamma\le\beta+\gamma$ (우단조성은 엄격 부등식이 깨질 수 있음을 예로 보일 것).`,
        solution: M`
(1) $\gamma$에 대한 초한귀납법을 쓴다($\alpha$ 고정, "모든 $\beta<\gamma$에 대해 $\alpha+\beta<\alpha+\gamma$").
- $\gamma=0$: 공허하게 참.
- $\gamma=\delta+1$: $\beta<\delta+1$이면 $\beta\le\delta$. $\beta=\delta$이면 $\alpha+\beta<\alpha+\delta+1=\alpha+(\delta+1)$; $\beta<\delta$이면 귀납가정으로 $\alpha+\beta<\alpha+\delta<\alpha+(\delta+1)$.
- $\gamma=\lambda$ (극한서수): $\beta<\lambda$이면 $\beta+1<\lambda$이므로
  $$\alpha+\beta < \alpha+(\beta+1)\le\sup_{\delta<\lambda}(\alpha+\delta)=\alpha+\lambda.$$

(2) $\beta\ne\gamma$이면 삼분법으로 $\beta<\gamma$ 또는 $\gamma<\beta$이고, (1)에 의해 $\alpha+\beta<\alpha+\gamma$ 또는 $\alpha+\gamma<\alpha+\beta$이므로 $\alpha+\beta\ne\alpha+\gamma$. 대우로 $\alpha+\beta=\alpha+\gamma\implies\beta=\gamma$.

(3) $\gamma$에 대한 초한귀납법: $\gamma=0$일 때 $\alpha\le\beta$; $\gamma=\delta+1$일 때 $\alpha+\delta\le\beta+\delta\implies(\alpha+\delta)+1\le(\beta+\delta)+1$; $\gamma=\lambda$ 극한일 때 모든 $\delta<\lambda$에 대해 $\alpha+\delta\le\beta+\delta\le\beta+\lambda$이므로 $\sup_{\delta<\lambda}(\alpha+\delta)\le\beta+\lambda$.
엄격 부등식이 깨지는 예: $0<1$이지만 $0+\omega=\omega=1+\omega$다(우소거법칙도 실패).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '서수 곱셈의 좌분배법칙과 결합법칙',
        problem: M`임의의 서수 $\alpha,\beta,\gamma$에 대해 (1) $\alpha\cdot(\beta+\gamma)=\alpha\cdot\beta+\alpha\cdot\gamma$ (좌분배법칙), (2) $(\alpha\cdot\beta)\cdot\gamma=\alpha\cdot(\beta\cdot\gamma)$ (결합법칙)을 $\gamma$에 대한 초한귀납법으로 증명하여라.`,
        solution: M`
$\alpha=0$이면 양변이 모두 $0$으로 자명하므로 $\alpha>0$이라 가정하자(그러면 $\delta\mapsto\alpha\cdot\delta$는 엄격 증가하고 극한서수에서 연속이다).

(1) **좌분배법칙 ($\gamma$에 대한 초한귀납법):**
- $\gamma=0$: $\alpha\cdot(\beta+0)=\alpha\cdot\beta=\alpha\cdot\beta+0=\alpha\cdot\beta+\alpha\cdot 0$.
- $\gamma=\delta+1$:
  $$\alpha\cdot(\beta+(\delta+1))=\alpha\cdot((\beta+\delta)+1)=\alpha\cdot(\beta+\delta)+\alpha=(\alpha\cdot\beta+\alpha\cdot\delta)+\alpha=\alpha\cdot\beta+(\alpha\cdot\delta+\alpha)=\alpha\cdot\beta+\alpha\cdot(\delta+1).$$
- $\gamma=\lambda$ (극한서수): $\beta+\lambda$와 $\alpha\cdot\lambda$ 모두 극한서수이므로 덧셈·곱셈의 극한 연속성에 의해
  $$\alpha\cdot(\beta+\lambda)=\sup_{\delta<\lambda}\alpha\cdot(\beta+\delta)=\sup_{\delta<\lambda}(\alpha\cdot\beta+\alpha\cdot\delta)=\alpha\cdot\beta+\sup_{\delta<\lambda}(\alpha\cdot\delta)=\alpha\cdot\beta+\alpha\cdot\lambda.$$

(2) **결합법칙 ($\gamma$에 대한 초한귀납법):** $\beta=0$이면 자명하므로 $\beta>0$이라 하자.
- $\gamma=0$: $(\alpha\cdot\beta)\cdot 0=0=\alpha\cdot 0=\alpha\cdot(\beta\cdot 0)$.
- $\gamma=\delta+1$: (1)의 좌분배법칙과 귀납가정을 쓰면
  $$(\alpha\cdot\beta)\cdot(\delta+1)=(\alpha\cdot\beta)\cdot\delta+\alpha\cdot\beta=\alpha\cdot(\beta\cdot\delta)+\alpha\cdot\beta=\alpha\cdot(\beta\cdot\delta+\beta)=\alpha\cdot(\beta\cdot(\delta+1)).$$
- $\gamma=\lambda$ (극한서수): $\beta\cdot\lambda=\sup_{\delta<\lambda}(\beta\cdot\delta)$는 극한서수이므로
  $$(\alpha\cdot\beta)\cdot\lambda=\sup_{\delta<\lambda}((\alpha\cdot\beta)\cdot\delta)=\sup_{\delta<\lambda}(\alpha\cdot(\beta\cdot\delta))=\alpha\cdot\sup_{\delta<\lambda}(\beta\cdot\delta)=\alpha\cdot(\beta\cdot\lambda).$$`,
      },
      {
        difficulty: 2,
        title: '실수 부분집합들의 순서형 구하기',
        problem: M`보통 순서 $<$가 주어진 $\mathbb R$의 다음 정렬 부분집합들의 순서형을 서수로 구하여라. (1) $A=\left\{m-\frac1n : m,n\in\mathbb N^+\right\}$, (2) $B=\left\{1-\frac1{2^m}-\frac1{2^{m+n}} : m,n\in\mathbb N^+\right\}$, (3) $C=B\cup\{1\}$.`,
        answer: M`(1) $\omega^2$, (2) $\omega^2$, (3) $\omega^2+1$`,
        solution: M`
(1) $m=1$일 때 $0<\frac12<\frac23<\cdots$ (구간 $[0,1)$ 안, 순서형 $\omega$), $m=2$일 때 $1<\frac32<\frac53<\cdots$ (구간 $[1,2)$ 안, 순서형 $\omega$), 일반적으로 각 $m\in\mathbb N^+$마다 $[m-1,m)$ 안에 $\omega$꼴 수열이 놓인다. 따라서 $A\cong\mathbb N^+\times_{\text{lex}}\mathbb N^+$이고 순서형은 $\omega\cdot\omega=\omega^2$다.

(2) $a_{m,n}=1-2^{-m}-2^{-(m+n)}$에 대해, $m$을 고정하면 $n=1,2,\dots$에 따라 구간 $\left[1-2^{-m}-2^{-(m+1)},\ 1-2^{-m}\right)$ 안에서 엄격 증가하여 $1-2^{-m}$으로 수렴한다. 그리고 $m+1$의 첫 원소는
$$a_{m+1,1}=1-2^{-(m+1)}-2^{-(m+2)}=1-2^{-m}+2^{-(m+2)}>1-2^{-m}$$
이므로 $m$ 블록의 모든 원소가 $m+1$ 블록의 모든 원소보다 작다! 따라서 $(m,n)\mapsto a_{m,n}$은 $(\mathbb N^+\times\mathbb N^+,<_{\text{lex}})\to(B,<)$ 순서동형이고 순서형은 $\omega^2$다.

(3) $B$의 모든 원소는 $1$보다 작으므로 $C=B\cup\{1\}$은 $B$ 끝에 최대원소 $1$을 하나 붙인 $\omega^2+1$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '서수의 좌뺄셈과 나눗셈 정리',
        problem: M`(1) $\alpha\le\beta$이면 $\alpha+\delta=\beta$를 만족하는 서수 $\delta$가 유일하게 존재함을 증명하여라. (2) $\beta>0$이면 임의의 서수 $\alpha$에 대해 $\alpha=\beta\cdot\gamma+\rho$ ($0\le\rho<\beta$)를 만족하는 서수 $\gamma,\rho$가 유일하게 존재함을 증명하여라.`,
        hint: M`(1) $S=\{\xi:\alpha+\xi\ge\beta\}$의 최소원소를 잡거나, $\beta\setminus\alpha$의 순서형을 생각하자. (2) $\beta\cdot\xi>\alpha$인 최소 서수 $\xi$를 고르고 $\xi$가 극한서수일 수 있는지 확인하자.`,
        solution: M`
(1) **좌뺄셈:** 유일성은 좌소거법칙($\alpha+\delta_1=\alpha+\delta_2\implies\delta_1=\delta_2$)에서 바로 나온다.
존재성: $\alpha\le\beta$이면 $\alpha\subseteq\beta$이고, 차집합 $\beta\setminus\alpha$는 정렬집합이므로 $\delta=\operatorname{otp}(\beta\setminus\alpha)$가 존재한다. $\beta=\alpha\oplus(\beta\setminus\alpha)$이므로 순서형을 취하면 $\beta=\alpha+\delta$다. (순수 대수적 증명: $\{\xi\le\beta:\alpha+\xi\ge\beta\}$는 $\alpha+\beta\ge\beta$이므로 비어있지 않고 최소원소 $\delta$를 가진다. $\alpha+\delta>\beta$이면 $\delta$가 후계서수 $\eta+1$일 때 $\alpha+\eta\ge\beta$ 모순, 극한서수일 때 어떤 $\eta<\delta$에서 $\alpha+\eta\ge\beta$ 모순이므로 반드시 $\alpha+\delta=\beta$다.)

(2) **나눗셈 정리:**
- **존재성:** $\beta>0$이므로 $\beta\cdot(\alpha+1)\ge 1\cdot(\alpha+1)=\alpha+1>\alpha$다. 따라서 집합 $\{\xi\le\alpha+1:\beta\cdot\xi>\alpha\}$는 비어있지 않으며 최소원소 $\xi_0$를 가진다.
  $\xi_0\ne 0$ ($\beta\cdot 0=0\not>\alpha$). 만약 $\xi_0$가 극한서수라면 $\beta\cdot\xi_0=\sup_{\eta<\xi_0}(\beta\cdot\eta)>\alpha$이므로 어떤 $\eta<\xi_0$에 대해 $\beta\cdot\eta>\alpha$가 되어 최소성에 모순이다! 따라서 $\xi_0$는 반드시 후계서수 $\xi_0=\gamma+1$이다.
  그러면 $\beta\cdot\gamma\le\alpha<\beta\cdot(\gamma+1)=\beta\cdot\gamma+\beta$다. (1)에 의해 $\beta\cdot\gamma+\rho=\alpha$인 $\rho$가 존재하고, $\beta\cdot\gamma+\rho<\beta\cdot\gamma+\beta$이므로 좌단조성에 의해 $\rho<\beta$다.
- **유일성:** $\beta\cdot\gamma_1+\rho_1=\beta\cdot\gamma_2+\rho_2$ ($\rho_1,\rho_2<\beta$)라 하자. 만약 $\gamma_1<\gamma_2$라면 $\gamma_1+1\le\gamma_2$이므로
  $$\beta\cdot\gamma_1+\rho_1 < \beta\cdot\gamma_1+\beta=\beta\cdot(\gamma_1+1)\le\beta\cdot\gamma_2\le\beta\cdot\gamma_2+\rho_2,$$
  모순이다. 대칭적으로 $\gamma_2<\gamma_1$도 불가하므로 $\gamma_1=\gamma_2$, 이어 좌소거법칙으로 $\rho_1=\rho_2$다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`최소 비가산 서수 $\omega_1$의 성질`,
        problem: M`최소 비가산 서수 $\omega_1$ ($=h(\omega)$)에 대해 다음을 증명하여라. (1) $\alpha<\omega_1$인 모든 서수 $\alpha$는 가산이다. (2) $\omega_1$은 극한서수이다. (3) 선택공리($\text{AC}_\omega$) 하에서, 가산 서수들의 임의의 가산 수열 $(\alpha_n)_{n<\omega}$ ($\alpha_n<\omega_1$)의 상한 $\sup_{n<\omega}\alpha_n$은 여전히 $\omega_1$보다 작다(즉 $\operatorname{cf}(\omega_1)=\omega_1$).`,
        solution: M`
(1) $\omega_1$은 모든 가산 서수들의 집합(즉 최소 비가산 서수)이므로 $\alpha<\omega_1\iff\alpha\in\omega_1\iff\alpha$는 가산이다.

(2) $\omega_1$은 비가산이므로 $\omega_1\ne 0$. 만약 $\omega_1=\alpha+1$ (후계서수)이라면 $\alpha<\omega_1$이므로 (1)에 의해 $\alpha$는 가산이고, 그러면 $\omega_1=\alpha\cup\{\alpha\}$도 가산집합에 원소 하나를 더한 것이므로 가산이 되어 모순이다! 따라서 $\omega_1$은 극한서수다.

(3) 모든 $n<\omega$에 대해 $\alpha_n<\omega_1$이므로 각 $\alpha_n$은 가산집합이다. 상한 $\sigma=\sup_{n<\omega}\alpha_n=\bigcup_{n<\omega}\alpha_n$은 가산 개의 가산집합의 합집합이므로 $\text{AC}_\omega$에 의해 가산집합이다! $\sigma$가 가산 서수이므로 반드시 $\sigma<\omega_1$이다. (따라서 $\omega_1$은 가산 수열로는 결코 도달할 수 없는 정칙 초기서수다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`정규함수의 고정점 정리와 $\varepsilon_0$의 존재`,
        problem: M`서수 모임 위의 함수 $F:\mathrm{Ord}\to\mathrm{Ord}$가 (i) 엄격 증가($\alpha<\beta\implies F(\alpha)<F(\beta)$), (ii) 극한에서 연속(극한서수 $\lambda$에서 $F(\lambda)=\sup_{\alpha<\lambda}F(\alpha)$)을 만족할 때 **정규함수(normal function)**라 한다. 임의의 서수 $\gamma$에 대해 $\alpha\ge\gamma$이고 $F(\alpha)=\alpha$인 고정점 서수 $\alpha$가 존재함을 증명하여라. 이를 이용해 $\omega^{\varepsilon_0}=\varepsilon_0$을 만족하는 최소 서수 $\varepsilon_0$을 구하여라.`,
        hint: M`$\alpha_0=\gamma$, $\alpha_{n+1}=F(\alpha_n)$으로 수열을 만들고 $\alpha=\sup_{n<\omega}\alpha_n$을 살펴보자.`,
        solution: M`
먼저 정규함수 $F$는 엄격 증가이므로 정렬집합 위 부등식(2단원 증명 1)에 의해 모든 서수 $\xi$에 대해 $\xi\le F(\xi)$가 성립한다.
이제 주어진 $\gamma$에서 출발하여 재귀적으로 서수열을 정의하자:
$$\alpha_0=\gamma,\qquad \alpha_{n+1}=F(\alpha_n)\quad (n<\omega).$$
그러면 $\alpha_0\le\alpha_1\le\alpha_2\le\cdots$는 단조 비감소 수열이다.
- 만약 어떤 $n<\omega$에 대해 $\alpha_n=\alpha_{n+1}$이면 $F(\alpha_n)=\alpha_n$이고 $\alpha_n\ge\gamma$이므로 증명 끝.
- 그렇지 않으면 모든 $n<\omega$에 대해 $\alpha_n<\alpha_{n+1}$ (엄격 증가)이다. 이제 $\alpha=\sup_{n<\omega}\alpha_n$이라 두자. $\alpha$는 엄격 증가 수열의 상한이므로 극한서수이며 $\alpha\ge\alpha_0=\gamma$다. $F$의 극한 연속성에 의해
  $$F(\alpha)=\sup_{\xi<\alpha}F(\xi).$$
  임의의 $\xi<\alpha$에 대해 $\xi<\alpha_n$인 $n<\omega$가 존재하므로 $F(\xi)<F(\alpha_n)=\alpha_{n+1}<\alpha$, 따라서 $F(\alpha)\le\alpha$다. 한편 항상 $\alpha\le F(\alpha)$이므로 $F(\alpha)=\alpha$다!

**$\varepsilon_0$ 구성:** $F(\alpha)=\omega^\alpha$는 정규함수다. $\gamma=0$에서 시작하면
$$\alpha_0=0,\quad \alpha_1=\omega^0=1,\quad \alpha_2=\omega,\quad \alpha_3=\omega^\omega,\quad \alpha_4=\omega^{\omega^\omega},\ \dots$$
이므로 최소 고정점은 $\varepsilon_0=\sup\{1,\ \omega,\ \omega^\omega,\ \omega^{\omega^\omega},\ \dots\}$이며, 놀랍게도 $\varepsilon_0$ 역시 가산 서수다!`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '칸토어 정규형 정리 (Cantor Normal Form)',
        problem: M`모든 $0$ 아닌 서수 $\alpha$는
$$\alpha=\omega^{\beta_1}\cdot c_1+\omega^{\beta_2}\cdot c_2+\cdots+\omega^{\beta_k}\cdot c_k\qquad (\beta_1>\beta_2>\cdots>\beta_k,\ c_i\in\mathbb N^+,\ k\ge 1)$$
꼴로 **유일하게** 표현됨을 초한귀납법으로 증명하여라.`,
        hint: M`나눗셈 정리와 $\omega^\beta\le\alpha<\omega^{\beta+1}$인 유일한 $\beta$의 존재를 이용하자.`,
        solution: M`
**존재성 ($\alpha$에 대한 초한귀납법):** $\alpha>0$이고 $\alpha$보다 작은 모든 $0$ 아닌 서수가 칸토어 정규형을 갖는다고 가정하자.
$\omega^{\alpha+1}\ge\alpha+1>\alpha$이므로 $\omega^\xi>\alpha$인 최소 서수 $\xi_0$가 존재한다. $\xi_0\ne 0$ ($\omega^0=1\le\alpha$)이고, $\xi_0$가 극한서수이면 $\omega^{\xi_0}=\sup_{\eta<\xi_0}\omega^\eta>\alpha$에서 어떤 $\eta<\xi_0$가 $\omega^\eta>\alpha$가 되어 모순이다. 따라서 $\xi_0=\beta_1+1$이고
$$\omega^{\beta_1}\le\alpha<\omega^{\beta_1+1}=\omega^{\beta_1}\cdot\omega.$$
서수의 나눗셈 정리를 $\alpha$와 $\omega^{\beta_1}$에 적용하면
$$\alpha=\omega^{\beta_1}\cdot c_1+\rho\qquad (0\le\rho<\omega^{\beta_1}).$$
여기서 $\omega^{\beta_1}\cdot c_1\le\alpha<\omega^{\beta_1}\cdot\omega$이므로 $0<c_1<\omega$ (즉 $c_1\in\mathbb N^+$)다!
- 만약 $\rho=0$이면 $\alpha=\omega^{\beta_1}\cdot c_1$로 끝.
- 만약 $\rho>0$이면 $\rho<\omega^{\beta_1}\le\alpha$이므로 귀납가정에 의해 $\rho=\omega^{\beta_2}\cdot c_2+\cdots+\omega^{\beta_k}\cdot c_k$ ($\beta_2>\cdots>\beta_k$)로 쓰인다. 이때 $\omega^{\beta_2}\le\rho<\omega^{\beta_1}$이므로 $\beta_2<\beta_1$이 성립한다.

**유일성:** 보조사실: $\delta<\beta$이면 $\omega^\delta+\omega^\beta=\omega^\beta$다 ($\beta=\delta+\eta,\ \eta>0$이라 두면 $\omega^\delta+\omega^{\delta+\eta}=\omega^\delta(1+\omega^\eta)=\omega^\delta\cdot\omega^\eta=\omega^\beta$). 따라서 $\beta_2<\beta_1$인 항들의 합 $\rho=\omega^{\beta_2}\cdot c_2+\cdots+\omega^{\beta_k}\cdot c_k$은 항상 $\rho<\omega^{\beta_1}$을 만족한다($\rho<\omega^{\beta_2}\cdot(c_2+1)\le\omega^{\beta_2}\cdot\omega=\omega^{\beta_2+1}\le\omega^{\beta_1}$).
그러므로 주어진 정규형 표현은 나눗셈 정리의 몫 $c_1$과 나머지 $\rho$를 유일하게 결정하고, $\beta_1$도 $\omega^{\beta_1}\le\alpha<\omega^{\beta_1+1}$로 유일하게 결정된다. $\rho<\alpha$에 귀납가정을 적용하면 전체 표현이 유일하다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: 'Hartogs 정리의 귀결: 기수의 삼분법은 선택공리(WO)와 동치다',
        problem: M`ZF 공리계 위에서 "임의의 두 집합 $A,B$에 대해 $|A|\le|B|$ 또는 $|B|\le|A|$이다 (기수의 삼분법)"를 가정하면, Hartogs 정리를 이용하여 모든 집합 $X$가 정렬 가능함(WO, 따라서 AC)을 증명하여라.`,
        solution: M`
임의의 집합 $X$가 주어졌다고 하자. AC 없이 성립하는 **Hartogs 정리**에 의해 $X$로 단사되지 않는 최소 서수 $h(X)$가 존재한다.
이제 기수의 삼분법을 두 집합 $X$와 $h(X)$에 적용하자:
$$|X|\le|h(X)|\qquad\text{또는}\qquad |h(X)|\le|X|.$$
그런데 Hartogs 정리의 결론에 의해 단사함수 $h(X)\to X$는 **존재하지 않으므로**, $|h(X)|\le|X|$는 거짓이다!
따라서 반드시 $|X|\le|h(X)|$, 즉 단사함수 $f:X\to h(X)$가 존재한다.
$h(X)$는 서수이므로 $\in$에 의해 정렬집합이다. 이제 $X$ 위에
$$x<y\iff f(x)\in f(y)$$
로 순서를 정의하면 $f$가 단사이므로 $(X,<)$는 정렬집합 $h(X)$의 부분집합 $f(X)$와 순서동형, 즉 **$X$ 위의 정렬순서**가 된다!
이로써 $\text{삼분법}\implies\text{WO}\implies\text{AC}$가 완성된다.`,
      },
    ],
  },
]);
})();
