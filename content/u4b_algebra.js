(function () {
const M = String.raw;
MATH.addTopics('u4', [
  // ==================================================================
  // 1. 치환군, 순환분해와 교대군
  // ==================================================================
  {
    id: 'u-perm',
    title: '치환군, 순환분해와 교대군',
    summary: M`대칭군 $S_n$과 Cayley 정리, 서로소 순환 분해와 위수, 호환과 우·기치환(부호 준동형), 교대군 $A_n$과 단순성, 이면체군 $D_n$.`,
    easy: M`치환군은 **원소들의 자리를 바꾸는(셔플) 모든 방법**을 모아 둔 군이다.
- **서로소 순환 분해**: 아무리 복잡한 셔플도 서로 겹치지 않는 작은 회전 고리들로 쪼개진다. 고리들은 서로 간섭하지 않으므로 곱의 순서를 바꿔도 되고, 전체 주기는 각 고리 길이의 최소공배수다.
- **짝치환과 홀치환**: 어떤 셔플도 두 자리만 맞바꾸는 동작(호환)을 여러 번 해서 만들 수 있다. 만드는 방법은 달라도 **맞바꾼 횟수의 짝·홀수는 절대 바뀌지 않는다** (15-퍼즐이 절반의 배치에서 절대 풀리지 않는 이유).
- **Cayley 정리**: 아무리 추상적인 군이라도 결국 "자기 원소들의 자리를 바꾸는 치환군"의 일부분과 똑같다.
- **교대군 $A_n$과 이면체군 $D_n$**: 짝치환만 모은 $A_n$은 $n\ge5$부터 더 이상 쪼개지지 않는 "단순군"이 되고, $D_n$은 정$n$각형의 회전·뒤집기 대칭군이다.`,
    concept: M`
**대칭군(Symmetric Group).** 집합 $A$ 위의 전단사함수 전체가 함수 합성에 대해 이루는 군을 $\operatorname{Sym}(A)$라 한다. 특히 $A=\{1,2,\dots,n\}$일 때 이를 **대칭군** $S_n$이라 하며 $|S_n|=n!$이다. (합성은 오른쪽에서 왼쪽으로 적용: $(\sigma\tau)(i)=\sigma(\tau(i))$.)

**Cayley 정리.** 모든 군 $G$는 $\operatorname{Sym}(G)$의 부분군과 동형이다. 특히 $|G|=n$인 유한군은 $S_n$의 부분군과 동형이다.

**순환과 서로소 순환 분해.** 서로 다른 원소 $a_1,\dots,a_k$를 $a_1\mapsto a_2\mapsto\cdots\mapsto a_k\mapsto a_1$로 보내고 나머지를 고정하는 치환을 **$k$-순환(cycle)** $(a_1\ a_2\ \cdots\ a_k)$라 한다. 두 순환의 움직이는 원소 집합이 서로소이면 서로 교환한다.
- **유일 분해**: 임의의 $\sigma\in S_n$은 서로소 순환들의 곱 $\sigma=c_1c_2\cdots c_r$로(인수의 순서를 무시하면) 유일하게 표현된다.
- **위수 공식**: $\sigma=c_1\cdots c_r$이 길이 $\ell_1,\dots,\ell_r$인 서로소 순환의 곱이면
$$\operatorname{ord}(\sigma)=\operatorname{lcm}(\ell_1,\dots,\ell_r).$$
- **켤레와 순환형**: 임의의 $\tau\in S_n$에 대해 $\tau(a_1\ \cdots\ a_k)\tau^{-1}=(\tau(a_1)\ \cdots\ \tau(a_k))$. 따라서 $S_n$의 두 원소가 서로 켤레일 필요충분조건은 **서로소 순환의 길이 분포(순환형)**가 같은 것이다.

**호환과 우·기치환.** $2$-순환을 **호환(transposition)**이라 한다.
$$(a_1\ a_2\ \cdots\ a_k)=(a_1\ a_k)(a_1\ a_{k-1})\cdots(a_1\ a_2)$$
이므로 $n\ge2$일 때 $S_n$의 모든 원소는 호환의 곱으로 쓰인다. 다항식 $\Delta(x_1,\dots,x_n)=\prod_{1\le i<j\le n}(x_i-x_j)$에 치환 $\sigma$가 변수를 재배열하며 작용할 때 $\sigma\cdot\Delta=\operatorname{sgn}(\sigma)\Delta$로 정의되는 **부호 준동형**
$$\operatorname{sgn}:S_n\to\{\pm1\}$$
은 잘 정의되며, 모든 호환의 부호는 $-1$이다. 따라서 한 치환을 호환의 곱으로 나타내는 방법과 무관하게 호환 개수의 홀짝성이 일정하다. 짝수 개(부호 $+1$)이면 **우치환(짝치환)**, 홀수 개(부호 $-1$)이면 **기치환(홀치환)**이다. $k$-순환의 부호는 $(-1)^{k-1}$이다.

**교대군(Alternating Group) $A_n$.** $A_n=\ker\operatorname{sgn}$은 $S_n$의 우치환 전체로 이루어진 지수 $2$인 정규부분군이다 ($n\ge2$일 때 $|A_n|=n!/2$).
- $n\ge3$이면 $A_n$은 $3$-순환들로 생성된다.
- **단순성**: 자명하지 않은 진정규부분군이 없는 비자명 군을 **단순군(simple group)**이라 한다. $A_4$는 클라인 4군 $V_4$를 정규부분군으로 가져 단순군이 아니지만, **$n\ge5$이면 $A_n$은 단순군**이다. 특히 $A_5$ ($|A_5|=60$)는 최소 위수의 비가환 단순군이며, 이는 5차 방정식의 근의 공식 부재의 근본 원인이 된다.

**이면체군(Dihedral Group) $D_n$.** 정$n$각형($n\ge3$)의 평면 등거리 대칭군으로, 위수는 $2n$이다. 반시계 $2\pi/n$ 회전 $r$과 한 축 반사 $s$로 생성되며 표현은
$$D_n=\langle r,s \mid r^n=s^2=e,\ srs^{-1}=r^{-1}\rangle.$$
모든 원소는 $r^k$ (회전 $n$개) 또는 $sr^k$ (반사 $n$개, 모두 위수 $2$)로 유일하게 표현된다. 정$n$각형의 꼭짓점에 $1,\dots,n$을 붙이면 $D_n$은 $S_n$의 부분군으로 매장된다.
`,
    proofs: [
      {
        title: 'Cayley 정리',
        statement: M`모든 군 $G$는 치환군 $\operatorname{Sym}(G)$의 부분군과 동형이다.`,
        proof: M`
각 $g\in G$에 대해 좌곱 사상 $L_g:G\to G$를 $L_g(x)=gx$로 정의하자.
$L_{g^{-1}}(L_g(x))=g^{-1}(gx)=x$이고 $L_g(L_{g^{-1}}(x))=x$이므로 $L_g$는 전단사, 즉 $L_g\in\operatorname{Sym}(G)$이다.
이제 $\Phi:G\to\operatorname{Sym}(G)$를 $\Phi(g)=L_g$로 두자.
- **준동형**: 임의의 $g,h,x\in G$에 대해 $L_{gh}(x)=(gh)x=g(hx)=(L_g\circ L_h)(x)$이므로 $\Phi(gh)=\Phi(g)\Phi(h)$.
- **단사**: $\Phi(g)=\Phi(h)$이면 항등원 $e$에 적용해 $g=L_g(e)=L_h(e)=h$.
제1동형정리에 의해 $G\cong\operatorname{im}\Phi\le\operatorname{Sym}(G)$이다.`,
      },
      {
        title: '서로소 순환의 곱의 위수',
        statement: M`$\sigma=c_1c_2\cdots c_r\in S_n$이 길이 $\ell_1,\dots,\ell_r$인 서로소 순환의 곱이면 $\operatorname{ord}(\sigma)=\operatorname{lcm}(\ell_1,\dots,\ell_r)$이다.`,
        proof: M`
서로소 순환은 서로 교환하므로 임의의 정수 $m$에 대해 $\sigma^m=c_1^m c_2^m\cdots c_r^m$이다.
각 $c_i$가 움직이는 집합 $A_i$들이 쌍마다 서로소이므로, $\sigma^m=e$가 되려면 각 $A_i$ 위에서 $\sigma^m|_{A_i}=c_i^m|_{A_i}=\operatorname{id}_{A_i}$여야 한다.
즉 $\sigma^m=e \iff$ 모든 $i=1,\dots,r$에 대해 $c_i^m=e$.
길이 $\ell_i$인 순환의 위수는 $\ell_i$이므로 $c_i^m=e \iff \ell_i\mid m$.
따라서 $\sigma^m=e \iff \operatorname{lcm}(\ell_1,\dots,\ell_r)\mid m$이고, 양의 최솟값인 위수는 $\operatorname{lcm}(\ell_1,\dots,\ell_r)$이다.`,
      },
      {
        title: M`부호 준동형 $\operatorname{sgn}:S_n\to\{\pm1\}$의 잘 정의됨`,
        statement: M`$n\ge2$일 때 각 치환을 호환의 곱으로 분해하는 방법에 무관하게 호환 개수의 홀짝성이 유일하게 결정되며, 부호 사상 $\operatorname{sgn}:S_n\to\{\pm1\}$은 전사 준동형이다.`,
        proof: M`
$n$변수 다항식 $\Delta(x_1,\dots,x_n)=\prod_{1\le i<j\le n}(x_i-x_j)\in\mathbb Z[x_1,\dots,x_n]$을 생각하자.
임의의 $\sigma\in S_n$에 대해 $(\sigma\cdot\Delta)(x_1,\dots,x_n)=\prod_{i<j}(x_{\sigma(i)}-x_{\sigma(j)})$로 두면, 각 쌍 $\{i,j\}$가 $\{\sigma(i),\sigma(j)\}$로 전단사 대응되므로 각 인수는 부호만 바뀔 수 있고 따라서 $\sigma\cdot\Delta=\varepsilon(\sigma)\Delta$ ($\varepsilon(\sigma)\in\{\pm1\}$)가 유일하게 결정된다.
임의의 $\sigma,\tau\in S_n$에 대해
$$\varepsilon(\sigma\tau)\Delta=(\sigma\tau)\cdot\Delta=\sigma\cdot(\tau\cdot\Delta)=\sigma\cdot(\varepsilon(\tau)\Delta)=\varepsilon(\tau)(\sigma\cdot\Delta)=\varepsilon(\sigma)\varepsilon(\tau)\Delta$$
이고 $\Delta\ne0$이므로 $\varepsilon(\sigma\tau)=\varepsilon(\sigma)\varepsilon(\tau)$, 즉 $\varepsilon:S_n\to\{\pm1\}$은 준동형이다.
이제 호환 $\tau=(a\ b)$ ($a<b$)의 부호를 계산하자. $\Delta$의 인수 $x_i-x_j$ ($i<j$) 중:
- $i,j\notin\{a,b\}$인 인수는 불변.
- $x_a-x_b$는 $x_b-x_a=-(x_a-x_b)$로 부호 반전($1$번).
- $k\notin\{a,b\}$에 대해 두 인수 $(x_a-x_k)(x_b-x_k)$ (부호 조정 시에도) 서로 자리가 바뀌어 곱은 불변.
따라서 $\varepsilon(\tau)=-1$이다. $\sigma=\tau_1\cdots\tau_m$이 호환들의 곱이면 $\varepsilon(\sigma)=(-1)^m$이므로 $m\bmod2$는 분해 방식에 무관하다. $\varepsilon((1\ 2))=-1,\ \varepsilon(e)=1$이므로 전사다.`,
      },
      {
        title: M`$A_n$ ($n\ge3$)의 $3$-순환 생성성`,
        statement: M`$n\ge3$일 때 교대군 $A_n$은 모든 $3$-순환들의 집합으로 생성된다.`,
        proof: M`
모든 $3$-순환 $(a\ b\ c)=(a\ c)(a\ b)$은 호환 $2$개의 곱이므로 $A_n$에 속한다.
역으로 임의의 $\sigma\in A_n$은 짝수 개의 호환의 곱 $\sigma=(\tau_1\tau_2)(\tau_3\tau_4)\cdots(\tau_{2k-1}\tau_{2k})$이므로, 임의의 두 호환의 곱 $\tau_1\tau_2$가 $3$-순환들의 곱으로 쓰임을 보이면 충분하다. 서로 다른 원소 $a,b,c,d$에 대해 가능한 경우는 세 가지다:
1. 두 호환이 같음: $(a\ b)(a\ b)=e$ (빈 곱).
2. 원소를 하나 공유: $(a\ b)(b\ c)=(a\ b\ c)$ ($3$-순환).
3. 서로소: $(a\ b)(c\ d)=(a\ b)(b\ c)(b\ c)(c\ d)=(a\ b\ c)(b\ c\ d)$ ($3$-순환 둘의 곱).
모든 경우에 $3$-순환의 곱으로 표현되므로 $A_n$은 $3$-순환들로 생성된다.`,
      },
    ],
    examples: [
      {
        title: '서로소 순환 분해, 위수와 부호 계산',
        problem: M`$S_7$에서 $\sigma=(1\ 3\ 5)(2\ 4\ 6\ 7)$, $\tau=(1\ 2\ 3)(4\ 5)$일 때 $\sigma\tau$를 서로소 순환의 곱으로 분해하고, $\operatorname{ord}(\sigma\tau)$와 우·기 여부를 판정하여라.`,
        solution: M`
오른쪽($\tau$)부터 적용해 각 원소의 궤도를 추적한다:
- $1\xrightarrow{\tau}2\xrightarrow{\sigma}4$, $4\xrightarrow{\tau}5\xrightarrow{\sigma}1$ $\implies$ $(1\ 4)$.
- $2\xrightarrow{\tau}3\xrightarrow{\sigma}5$, $5\xrightarrow{\tau}4\xrightarrow{\sigma}6$, $6\xrightarrow{\tau}6\xrightarrow{\sigma}7$, $7\xrightarrow{\tau}7\xrightarrow{\sigma}2$ $\implies$ $(2\ 5\ 6\ 7)$.
- $3\xrightarrow{\tau}1\xrightarrow{\sigma}3$ (고정).

따라서 $\sigma\tau=(1\ 4)(2\ 5\ 6\ 7)$이다.
- **위수**: $\operatorname{ord}(\sigma\tau)=\operatorname{lcm}(2,4)=4$.
- **부호**: $\operatorname{sgn}(\sigma\tau)=(-1)^{2-1}(-1)^{4-1}=(-1)(-1)=+1$이므로 **우치환**이다. (검산: $\operatorname{sgn}(\sigma)=(+1)(-1)=-1$, $\operatorname{sgn}(\tau)=(+1)(-1)=-1$이므로 곱은 $+1$ ✓.)`,
      },
      {
        title: M`$S_4$의 순환형과 켤레류 분류`,
        problem: M`$S_4$의 모든 원소를 순환형(cycle type)별로 분류하고 각 류의 원소 개수를 구하여라.`,
        solution: M`
$4$의 자연수 분할은 $4=1+1+1+1,\ 2+1+1,\ 2+2,\ 3+1,\ 4$의 $5$가지다.
- $(1)$ (항등원): $1$개.
- $(a\ b)$ ($2$-순환): $\binom42=6$개.
- $(a\ b)(c\ d)$ (서로소 호환 둘): $\frac12\binom42\binom22=3$개.
- $(a\ b\ c)$ ($3$-순환): $\binom43\cdot2!=8$개.
- $(a\ b\ c\ d)$ ($4$-순환): $3!=6$개.

합계 $1+6+3+8+6=24=4!$ ✓. 이 중 우치환은 항등원($1$), $(a\ b)(c\ d)$ ($3$), $3$-순환($8$)으로 총 $12=|A_4|$개다.`,
      },
      {
        title: M`이면체군 $D_4$의 $S_4$ 매장`,
        problem: M`정사각형의 꼭짓점에 반시계 방향으로 $1,2,3,4$를 붙일 때, $D_4$의 생성원 $r$(반시계 $90^\circ$ 회전)과 $s$(꼭짓점 $1,3$을 지나는 대각선 대칭)를 $S_4$의 순환으로 나타내고 관계식 $srs^{-1}=r^{-1}$을 확인하여라.`,
        solution: M`
$90^\circ$ 반시계 회전은 $r=(1\ 2\ 3\ 4)$, 대각선 $1$-$3$에 대한 반사는 $s=(2\ 4)$이다.
그러면 $s^{-1}=s=(2\ 4)$이고, 켤레 공식에 의해
$$srs^{-1}=(2\ 4)(1\ 2\ 3\ 4)(2\ 4)^{-1}=(1\ 4\ 3\ 2)=(1\ 2\ 3\ 4)^{-1}=r^{-1}.$$
$D_4=\{e,r,r^2,r^3,s,sr,sr^2,sr^3\}$는 $S_4$의 위수 $8$인 부분군을 이룬다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: '치환의 합성, 순환분해와 역원',
        problem: M`$S_6$에서 $\alpha=(1\ 2\ 4)(3\ 5)$, $\beta=(1\ 3\ 6)(2\ 4)$일 때 $\alpha\beta$의 서로소 순환 분해, 역원 $(\alpha\beta)^{-1}$, 위수, 부호를 구하여라.`,
        answer: M`$\alpha\beta=(1\ 5\ 3\ 6\ 2)$, $(\alpha\beta)^{-1}=(1\ 2\ 6\ 3\ 5)$, 위수 $5$, 우치환($+1$)`,
        solution: M`
오른쪽($\beta$)부터 적용한다:
$1\to3\to5$, $5\to5\to3$, $3\to6\to6$, $6\to1\to2$, $2\to4\to1$, 그리고 $4\to2\to4$(고정).
따라서 $\alpha\beta=(1\ 5\ 3\ 6\ 2)$이다.
역원은 순환을 거꾸로 써서 $(2\ 6\ 3\ 5\ 1)=(1\ 2\ 6\ 3\ 5)$.
길이 $5$인 순환이므로 위수는 $5$, 부호는 $(-1)^{5-1}=+1$(우치환)이다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`$S_7$의 최대 원소 위수`,
        problem: M`대칭군 $S_7$의 원소가 가질 수 있는 위수의 최댓값을 구하고, 그 위수를 갖는 원소를 하나 제시하여라.`,
        hint: M`$7$을 자연수의 합으로 분할하여 각 분할의 최소공배수를 비교하자.`,
        answer: M`최댓값 $12$, 예: $(1\ 2\ 3)(4\ 5\ 6\ 7)$`,
        solution: M`
원소의 위수는 서로소 순환 길이들의 $\operatorname{lcm}$이며, 길이의 합은 $7$ 이하이다. $7$의 주요 분할에 대한 최소공배수는:
- $7 \implies 7$
- $6+1 \implies 6$, $5+2 \implies 10$, $4+3 \implies 12$
- $4+2+1 \implies 4$, $3+3+1 \implies 3$, $3+2+2 \implies 6$.

따라서 최대 위수는 $12$이고, 예로 $(1\ 2\ 3)(4\ 5\ 6\ 7)$의 위수가 $\operatorname{lcm}(3,4)=12$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`$k$-순환의 부호`,
        problem: M`$k$-순환 $(a_1\ a_2\ \cdots\ a_k)$이 우치환일 필요충분조건은 $k$가 홀수임을 증명하여라.`,
        solution: M`
$(a_1\ a_2\ \cdots\ a_k)=(a_1\ a_k)(a_1\ a_{k-1})\cdots(a_1\ a_2)$를 오른쪽부터 계산해 확인하면 $a_1\mapsto a_2$, $a_2\mapsto a_1\mapsto a_3$, $\dots$, $a_{k-1}\mapsto a_1\mapsto a_k$, $a_k\mapsto a_1$로 정확히 일치한다.
이는 $k-1$개의 호환의 곱이므로 $\operatorname{sgn}((a_1\ \cdots\ a_k))=(-1)^{k-1}$이다.
따라서 우치환($+1$)일 필요충분조건은 $k-1$이 짝수, 즉 $k$가 홀수인 것이다.`,
      },
      {
        difficulty: 1,
        title: M`이면체군 $D_5$에서의 연산`,
        problem: M`$D_5=\langle r,s\mid r^5=s^2=e,\ srs^{-1}=r^{-1}\rangle$에서 원소 $sr^2sr^4$를 $r^k$ 또는 $sr^k$ ($0\le k\le4$) 꼴로 간단히 하고 위수를 구하여라.`,
        answer: M`$r^2$, 위수 $5$`,
        solution: M`
$srs^{-1}=r^{-1}$에서 $sr^k s^{-1}=r^{-k}$, 그리고 $s^{-1}=s$이므로 $sr^2 s=r^{-2}$이다.
따라서 $sr^2sr^4=r^{-2}r^4=r^2$.
$r$의 위수가 $5$이고 $\gcd(2,5)=1$이므로 $\operatorname{ord}(r^2)=5/\gcd(2,5)=5$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '켤레 공식과 순환형 보존',
        problem: M`임의의 $\tau\in S_n$과 $k$-순환 $(a_1\ a_2\ \cdots\ a_k)\in S_n$에 대해 $\tau(a_1\ a_2\ \cdots\ a_k)\tau^{-1}=(\tau(a_1)\ \tau(a_2)\ \cdots\ \tau(a_k))$임을 증명하여라.`,
        hint: M`양변을 임의의 $x\in\{1,\dots,n\}$에 적용하되 $x=\tau(a_i)$인 경우와 그렇지 않은 경우로 나누어라.`,
        solution: M`
$\sigma=(a_1\ \cdots\ a_k)$라 하자. 임의의 $x\in\{1,\dots,n\}$은 $\tau$가 전단사이므로 $x=\tau(y)$로 유일하게 쓰인다.
- $y=a_i$ ($1\le i\le k$, 첨자는 $\bmod k$)이면 $(\tau\sigma\tau^{-1})(\tau(a_i))=\tau(\sigma(a_i))=\tau(a_{i+1})$.
- $y\notin\{a_1,\dots,a_k\}$이면 $\sigma(y)=y$이므로 $(\tau\sigma\tau^{-1})(\tau(y))=\tau(y)=x$.

이는 정확히 순환 $(\tau(a_1)\ \cdots\ \tau(a_k))$의 작용과 같다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '인접 호환의 생성성',
        problem: M`$n\ge2$일 때 대칭군 $S_n$은 인접 호환들 $(1\ 2),(2\ 3),\dots,(n-1\ n)$만으로 생성됨을 증명하여라.`,
        hint: M`임의의 호환 $(i\ j)$ ($i<j$)를 인접 호환들의 켤레로 귀납적으로 만들어 보자.`,
        solution: M`
$S_n$이 모든 호환으로 생성되므로 임의의 호환 $(i\ j)$ ($i<j$)가 인접 호환들의 곱임을 $d=j-i$에 대한 귀납법으로 보이면 된다.
- $d=1$이면 $(i\ i+1)$ 자체가 인접 호환이다.
- $d\ge2$이고 $d-1$까지 성립한다고 가정하자. 켤레 공식에 의해
$$(i\ j)=(j-1\ j)(i\ j-1)(j-1\ j).$$
우변에서 $(j-1\ j)$는 인접 호환이고 $(i\ j-1)$은 차가 $d-1$이므로 귀납 가정상 인접 호환들의 곱이다. 따라서 $(i\ j)$도 인접 호환들의 곱이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`두 원소 $(1\ 2)$와 $(1\ 2\ \cdots\ n)$에 의한 $S_n$ 생성`,
        problem: M`$n\ge2$일 때 $S_n=\langle (1\ 2),\ (1\ 2\ \cdots\ n)\rangle$임을 증명하여라.`,
        hint: M`$\sigma=(1\ 2\ \cdots\ n)$으로 $(1\ 2)$에 거듭 켤레를 취하면 모든 인접 호환이 나온다.`,
        solution: M`
$\tau=(1\ 2)$, $\sigma=(1\ 2\ \cdots\ n)$, $H=\langle\tau,\sigma\rangle$라 하자.
$k=0,1,\dots,n-2$에 대해 켤레 공식을 적용하면
$$\sigma^k\tau\sigma^{-k}=(\sigma^k(1)\ \sigma^k(2))=(k+1\ k+2)\in H.$$
즉 모든 인접 호환 $(1\ 2),(2\ 3),\dots,(n-1\ n)$이 $H$에 속한다. 앞선 문제에 의해 인접 호환들이 $S_n$ 전체를 생성하므로 $H=S_n$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$A_4$에는 위수 $6$인 부분군이 없다`,
        problem: M`라그랑주 정리의 역이 거짓임을 보이는 대표 반례로, 교대군 $A_4$ ($|A_4|=12$)에는 위수 $6$인 부분군이 없음을 증명하여라.`,
        hint: M`위수 $6$인 부분군 $H\le A_4$가 있다면 지표 $2$이므로 정규부분군이고, 모든 $x\in A_4$에 대해 $x^2\in H$이다.`,
        solution: M`
위수 $6$인 부분군 $H\le A_4$가 존재한다고 가정하자. $[A_4:H]=2$이므로 $H\trianglelefteq A_4$이고 몫군 $A_4/H$의 위수는 $2$이다.
따라서 임의의 $x\in A_4$에 대해 $(xH)^2=H$, 즉 $x^2\in H$이다.
그런데 $A_4$ 안의 모든 $3$-순환 $\sigma$는 $\sigma=\sigma^4=(\sigma^2)^2$ (또는 $\sigma^{-1}=\sigma^2\in H\implies\sigma\in H$)이므로 $H$에 속해야 한다.
$A_4$에는 $3$-순환이 $8$개나 있으므로 $|H|\ge 1+8=9>6$, 모순이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '15-퍼즐의 불변량',
        problem: M`$4\times4$ 격자의 15-퍼즐에서 $1,\dots,15$ 타일과 빈 칸($16$번)이 제자리에 있을 때, $14$번과 $15$번 타일만 서로 맞바꾼 배치(빈 칸은 제자리)로 유한 번의 슬라이딩 이동만으로 도달할 수 없음을 치환의 부호로 설명하여라.`,
        hint: M`한 번의 슬라이딩은 빈 칸과 인접 타일의 호환이며, 동시에 빈 칸의 격자 좌표 합 $(r+c)$의 홀짝성을 바꾼다.`,
        solution: M`
격자의 $16$칸을 체스판처럼 흑·백으로 칠하자. 타일을 한 번 밀어 빈 칸과 바꾸는 조작은 $S_{16}$에서 **호환 $1$개**를 곱하는 것이고, 동시에 빈 칸의 색이 흑↔백으로 바뀐다.
따라서 빈 칸이 원래 자리로 돌아오려면 이동 횟수 $m$이 반드시 **짝수**여야 한다.
그러면 결과 치환은 $m$개(짝수 개)의 호환의 곱이므로 반드시 **우치환**($\in A_{16}$)이어야 한다.
반면 $14$와 $15$만 바꾼 배치는 호환 $(14\ 15)$로 **기치환**이므로 결코 도달할 수 없다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$S_n$ ($n\ge3$)의 중심`,
        problem: M`$n\ge3$일 때 대칭군 $S_n$의 중심 $Z(S_n)=\{e\}$임을 증명하여라.`,
        hint: M`$\sigma\ne e$이면 $\sigma(a)=b\ne a$인 $a,b$가 있고, $n\ge3$이므로 $c\notin\{a,b\}$를 골라 호환 $(b\ c)$와 비교하자.`,
        solution: M`
$\sigma\in Z(S_n)$이고 $\sigma\ne e$라 가정하자. 그러면 $\sigma(a)=b\ne a$인 $a,b\in\{1,\dots,n\}$이 존재한다.
$n\ge3$이므로 $c\notin\{a,b\}$인 원소 $c$를 택하고 호환 $\tau=(b\ c)$를 생각하자.
$\sigma\in Z(S_n)$이므로 $\sigma\tau=\tau\sigma$, 즉 $\tau\sigma\tau^{-1}=\sigma$이다.
양변을 $a$에 적용하면 $\tau(a)=a$이므로
$$(\tau\sigma\tau^{-1})(a)=\tau(\sigma(a))=\tau(b)=c,$$
반면 $\sigma(a)=b\ne c$이므로 모순이다. 따라서 $Z(S_n)=\{e\}$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`교대군 $A_5$의 단순성`,
        problem: M`$A_5$의 켤레류 크기가 $1,15,20,12,12$임을 확인하고, 이를 이용해 $A_5$가 단순군임을 증명하여라.`,
        hint: M`정규부분군은 항등원을 포함하는 켤레류들의 합집합이며, 그 크기는 $|A_5|=60$의 약수여야 한다.`,
        solution: M`
$A_5$ ($|A_5|=60$)의 원소들을 $S_5$의 순환형별로 나누어 $A_5$ 안에서의 켤레류 크기를 구하자:
- 항등원 $e$: $1$개.
- $(a\ b)(c\ d)$ 꼴: 총 $15$개. $(1\ 2)(3\ 4)$는 $S_5$에서 중심화군 크기가 $120/15=8$이고 기치환 $(1\ 2)$와 교환하므로 $A_5$에서의 중심화군 크기는 $4$, 켤레류 크기는 $60/4=15$ (하나의 켤레류).
- $3$-순환 $(a\ b\ c)$: 총 $20$개. $(1\ 2\ 3)$은 기치환 $(4\ 5)$와 교환하므로 $A_5$ 중심화군 크기 $3$, 켤레류 크기 $60/3=20$ (하나의 켤레류).
- $5$-순환 $(a\ b\ c\ d\ e)$: 총 $24$개. $S_5$에서 중심화군은 $\langle(1\ 2\ 3\ 4\ 5)\rangle\le A_5$ (크기 $5$)이므로 $A_5$에서의 켤레류 크기는 $60/5=12$씩 **두 개**로 갈라진다.

따라서 $A_5$의 켤레류 크기는 $1,15,20,12,12$이다.
임의의 정규부분군 $N\trianglelefteq A_5$는 $\{e\}$(크기 $1$)을 포함한 몇 개의 켤레류의 합집합이므로 $|N|$은 $1$에 $\{15,20,12,12\}$의 부분합을 더한 수이면서 $60$의 약수여야 한다.
가능한 부분합 $+1$은 $1,13,16,21,25,28,33,36,40,45,48,60$이고 이 중 $60$의 약수는 $1$과 $60$뿐이다.
따라서 $N=\{e\}$ 또는 $N=A_5$이므로 $A_5$는 단순군이다.`,
      },
      {
        difficulty: 3,
        title: M`이면체군 $D_n$의 중심`,
        problem: M`$n\ge3$일 때 이면체군 $D_n$의 중심 $Z(D_n)$을 $n$이 홀수인 경우와 짝수인 경우로 나누어 구하고 증명하여라.`,
        hint: M`$r^k$가 $s$와 교환할 조건과 $sr^k$가 $r$과 교환할 조건을 각각 확인하자.`,
        answer: M`$n$이 홀수이면 $\{e\}$, $n$이 짝수이면 $\{e,\ r^{n/2}\}$`,
        solution: M`
1. **반사 $sr^k$는 중심에 속할 수 없다**: $r(sr^k)=(sr^k)r \iff sr^{k-1}=sr^{k+1} \iff r^2=e$. 그러나 $n\ge3$이므로 $r^2\ne e$.
2. **회전 $r^k$가 중심에 속할 조건**: $r^k$는 이미 모든 $r^j$와 교환하므로 $s$와 교환하기만 하면 충분하다.
$$sr^k=r^ks \iff r^{-k}s=r^ks \iff r^{2k}=e \iff n\mid 2k.$$
- $n$이 홀수이면 $n\mid 2k \iff n\mid k$, 즉 $r^k=e$. 따라서 $Z(D_n)=\{e\}$.
- $n$이 짝수이면 $k\equiv 0$ 또는 $n/2\pmod n$. 따라서 $Z(D_n)=\{e,\ r^{n/2}\}$ (점대칭 $180^\circ$ 회전).`,
      },
    ],
  },

  // ==================================================================
  // 2. 직적과 유한생성 아벨군의 기본정리
  // ==================================================================
  {
    id: 'u-fgabel',
    title: '직적과 유한생성 아벨군의 기본정리',
    summary: M`외직적과 내직적 판정, $\mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn}$, 제2·제3동형정리와 대응정리, 유한생성 아벨군의 기본정리(초등인자·불변인자)와 유한 아벨군 분류.`,
    easy: M`직적은 **서로 간섭하지 않는 여러 개의 군(톱니바퀴)을 나란히 놓고 동시에 돌리는 것**이다.
- **서로소면 하나로 합쳐진다**: $3$칸짜리와 $4$칸짜리 시계를 동시에 한 칸씩 돌리면 $12$번 만에 모든 조합을 한 번씩 다 밟는다 ($\mathbb Z_3\times\mathbb Z_4\cong\mathbb Z_{12}$). 반면 $2$칸과 $4$칸은 공약수가 있어 $4$번마다 되돌아오므로 $\mathbb Z_8$과 다르다.
- **내직적**: 큰 군 안에 서로 겹치지 않고($N\cap K=\{e\}$) 각자 정규이면서 곱해서 전체를 덮는 두 부분군이 있으면, 그 군은 사실 둘의 직적이다.
- **대응정리**: 몫군 $G/N$의 부분군 구조는 $G$ 안에서 $N$을 포함하는 부분군들의 구조와 거울처럼 1대1로 똑같다.
- **유한생성 아벨군의 기본정리**: 정수가 소인수분해되듯, 모든 유한생성 아벨군은 $\mathbb Z$ 몇 개와 소수 거듭제곱 시계 $\mathbb Z_{p^k}$들의 직적으로 **유일하게** 분해된다.`,
    concept: M`
**외직적(External Direct Product).** 군 $G_1,\dots,G_k$의 데카르트 곱 $G_1\times\cdots\times G_k$에 성분별 연산 $(g_1,\dots,g_k)(h_1,\dots,h_k)=(g_1h_1,\dots,g_kh_k)$을 준 군이다.
- $|G_1\times\cdots\times G_k|=|G_1|\cdots|G_k|$.
- 각 성분의 위수가 유한할 때 $\operatorname{ord}(g_1,\dots,g_k)=\operatorname{lcm}(\operatorname{ord}(g_1),\dots,\operatorname{ord}(g_k))$.
- **순환군 직적 판정**: $\mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn} \iff \gcd(m,n)=1$. 일반적으로 $\mathbb Z_{n_1}\times\cdots\times\mathbb Z_{n_k}$가 순환군일 필요충분조건은 $n_i$들이 쌍마다 서로소인 것이다.

**내직적(Internal Direct Product).** 군 $G$의 부분군 $N,K$에 대해 다음 세 조건이 성립하면 $G$는 $N$과 $K$의 **내직적**이라 하고 $G\cong N\times K$ (동형사상 $(n,k)\mapsto nk$)이다:
1. $N\trianglelefteq G$이고 $K\trianglelefteq G$,
2. $NK=G$,
3. $N\cap K=\{e\}$.
(아벨군에서는 덧셈 표기로 직합 $N\oplus K$라 쓴다.)

**동형정리 완성 (제2·제3·대응정리).**
- **제2동형정리(다이아몬드 정리)**: $H\le G$이고 $N\trianglelefteq G$이면 $HN\le G$, $H\cap N\trianglelefteq H$이며
$$HN/N \cong H/(H\cap N).$$
- **제3동형정리**: $N\le K\le G$이고 $N\trianglelefteq G,\ K\trianglelefteq G$이면 $K/N\trianglelefteq G/N$이며
$$(G/N)/(K/N) \cong G/K.$$
- **대응정리(제4동형정리 / 격자정리)**: $N\trianglelefteq G$일 때 사상 $H\mapsto H/N$은 $N$을 포함하는 $G$의 부분군 집합 $\{H\le G:N\le H\}$과 $G/N$의 부분군 집합 사이의 **전단사**이며, 포함관계·교집합·생성·지표($[G:H]=[G/N:H/N]$)·정규성($H\trianglelefteq G\iff H/N\trianglelefteq G/N$)을 모두 보존한다.

**유한생성 아벨군의 기본정리(Fundamental Theorem of Finitely Generated Abelian Groups).** 유한 개의 원소로 생성되는 모든 아벨군 $G$는 다음 두 표준형으로 (순서를 무시하고) **유일하게** 분해된다:
1. **초등인자 분해(Elementary Divisors)**:
$$G \cong \mathbb Z^r \oplus \mathbb Z_{p_1^{a_1}} \oplus \cdots \oplus \mathbb Z_{p_s^{a_s}}$$
여기서 $r\ge0$은 자유 랭크(Betti 수), $p_i$는 소수(중복 허용), $a_i\ge1$이다.
2. **불변인자 분해(Invariant Factors)**:
$$G \cong \mathbb Z^r \oplus \mathbb Z_{d_1} \oplus \mathbb Z_{d_2} \oplus \cdots \oplus \mathbb Z_{d_m}$$
여기서 $1<d_1\mid d_2\mid \cdots \mid d_m$이다. (유한 아벨군이면 $r=0$이고 $d_m$은 원소 위수의 최댓값, 즉 군의 지수(exponent)이다.)

**유한 아벨군의 완전 분류.** 위수 $n=p_1^{e_1}\cdots p_t^{e_t}$인 아벨군의 서로 동형이 아닌 개수는 각 지수 $e_i$의 자연수 분할수 $P(e_i)$의 곱 $P(e_1)\cdots P(e_t)$이다. 초등인자에서 불변인자로 바꿀 때는 각 소수별 가장 큰 거듭제곱들을 모아 곱해 $d_m$을 만들고, 남은 것들에서 반복한다.
`,
    proofs: [
      {
        title: M`$\mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn}\iff\gcd(m,n)=1$`,
        statement: M`양의 정수 $m,n$에 대해 $\mathbb Z_m\times\mathbb Z_n$이 순환군(즉 $\mathbb Z_{mn}$과 동형)일 필요충분조건은 $\gcd(m,n)=1$이다.`,
        proof: M`
($\Leftarrow$) $\gcd(m,n)=1$이라 하자. 원소 $(1,1)\in\mathbb Z_m\times\mathbb Z_n$의 위수는
$$\operatorname{ord}(1,1)=\operatorname{lcm}(\operatorname{ord}(1),\operatorname{ord}(1))=\operatorname{lcm}(m,n)=mn=|\mathbb Z_m\times\mathbb Z_n|.$$
따라서 $\mathbb Z_m\times\mathbb Z_n=\langle(1,1)\rangle\cong\mathbb Z_{mn}$이다.
($\Rightarrow$) $d=\gcd(m,n)>1$이라 하자. $L=\operatorname{lcm}(m,n)=\frac{mn}{d}<mn$이다.
임의의 $(a,b)\in\mathbb Z_m\times\mathbb Z_n$에 대해 $m\mid L$이고 $n\mid L$이므로
$$L\cdot(a,b)=(La\bmod m,\ Lb\bmod n)=(0,0).$$
즉 모든 원소의 위수가 $L<mn$ 이하이므로 위수 $mn$인 생성원이 존재하지 않아 순환군이 아니다.`,
      },
      {
        title: '내직적 판정 정리',
        statement: M`$N,K\trianglelefteq G$이고 $NK=G$, $N\cap K=\{e\}$이면 $G\cong N\times K$이다.`,
        proof: M`
먼저 임의의 $n\in N,\ k\in K$가 서로 교환함을 보이자. 교환자 $[n,k]=nkn^{-1}k^{-1}$에 대해:
- $K\trianglelefteq G$이므로 $nkn^{-1}\in K$, 따라서 $(nkn^{-1})k^{-1}\in K$.
- $N\trianglelefteq G$이므로 $kn^{-1}k^{-1}\in N$, 따라서 $n(kn^{-1}k^{-1})\in N$.
고로 $nkn^{-1}k^{-1}\in N\cap K=\{e\}$, 즉 $nk=kn$이다.

이제 $\varphi:N\times K\to G$를 $\varphi(n,k)=nk$로 정의하자.
- **준동형**: $\varphi((n_1,k_1)(n_2,k_2))=n_1n_2k_1k_2=n_1k_1n_2k_2=\varphi(n_1,k_1)\varphi(n_2,k_2)$ ($n_2,k_1$ 교환).
- **전사**: $NK=G$이므로 모든 $g\in G$는 $nk$ 꼴.
- **단사**: $nk=e$이면 $n=k^{-1}\in N\cap K=\{e\}$, 따라서 $n=e,k=e$.
고로 $\varphi$는 동형사상이다.`,
      },
      {
        title: '제2동형정리 (다이아몬드 정리)',
        statement: M`$H\le G$이고 $N\trianglelefteq G$이면 $HN\le G$, $H\cap N\trianglelefteq H$이며 $HN/N\cong H/(H\cap N)$이다.`,
        proof: M`
먼저 $HN$이 부분군임을 확인하자. $N\trianglelefteq G$이므로 임의의 $h\in H$에 대해 $hN=Nh$, 따라서 $HN=NH$이다.
$h_1n_1,h_2n_2\in HN$이면 $(h_1n_1)(h_2n_2)^{-1}=h_1n_1n_2^{-1}h_2^{-1}=h_1h_2^{-1}(h_2n_1n_2^{-1}h_2^{-1})\in HN$이므로 $HN\le G$이고 $N\trianglelefteq HN$이다.
이제 자연사영을 $H$로 제한한 사상 $\varphi:H\to HN/N$, $\varphi(h)=hN$을 생각하자.
- **준동형**: $\varphi(h_1h_2)=(h_1h_2)N=(h_1N)(h_2N)=\varphi(h_1)\varphi(h_2)$.
- **전사**: $HN/N$의 임의의 원소는 $(hn)N=h(nN)=hN=\varphi(h)$.
- **핵**: $\ker\varphi=\{h\in H:hN=N\}=\{h\in H:h\in N\}=H\cap N$.
제1동형정리에 의해 $H\cap N\trianglelefteq H$이고 $H/(H\cap N)\cong HN/N$이다.`,
      },
      {
        title: '제3동형정리',
        statement: M`$N\le K\le G$이고 $N,K\trianglelefteq G$이면 $K/N\trianglelefteq G/N$이고 $(G/N)/(K/N)\cong G/K$이다.`,
        proof: M`
사상 $\psi:G/N\to G/K$를 $\psi(gN)=gK$로 정의하자.
- **잘 정의됨**: $g_1N=g_2N$이면 $g_2^{-1}g_1\in N\le K$이므로 $g_1K=g_2K$.
- **준동형 및 전사**: $\psi((g_1N)(g_2N))=\psi(g_1g_2N)=g_1g_2K=(g_1K)(g_2K)$이고 임의의 $gK=\psi(gN)$.
- **핵**: $\ker\psi=\{gN\in G/N:gK=K\}=\{gN:g\in K\}=K/N$.
제1동형정리에 의해 $K/N\trianglelefteq G/N$이고 $(G/N)/(K/N)\cong G/K$이다.`,
      },
    ],
    examples: [
      {
        title: M`위수 $72$인 아벨군의 완전 분류`,
        problem: M`위수 $72$인 아벨군을 동형에 대해 모두 분류하고, 각각을 초등인자 꼴과 불변인자 꼴로 나타내어라.`,
        solution: M`
$72=2^3\cdot3^2$. 지수 $3$의 분할은 $3,\ 2+1,\ 1+1+1$ ($P(3)=3$), 지수 $2$의 분할은 $2,\ 1+1$ ($P(2)=2$)이므로 총 $3\times2=6$개의 동형류가 있다.

| 초등인자 분해 | 불변인자 분해 |
| --- | --- |
| $\mathbb Z_8\oplus\mathbb Z_9$ | $\mathbb Z_{72}$ |
| $\mathbb Z_8\oplus\mathbb Z_3\oplus\mathbb Z_3$ | $\mathbb Z_3\oplus\mathbb Z_{24}$ |
| $\mathbb Z_4\oplus\mathbb Z_2\oplus\mathbb Z_9$ | $\mathbb Z_2\oplus\mathbb Z_{36}$ |
| $\mathbb Z_4\oplus\mathbb Z_2\oplus\mathbb Z_3\oplus\mathbb Z_3$ | $\mathbb Z_6\oplus\mathbb Z_{12}$ |
| $\mathbb Z_2\oplus\mathbb Z_2\oplus\mathbb Z_2\oplus\mathbb Z_9$ | $\mathbb Z_2\oplus\mathbb Z_2\oplus\mathbb Z_{18}$ |
| $\mathbb Z_2\oplus\mathbb Z_2\oplus\mathbb Z_2\oplus\mathbb Z_3\oplus\mathbb Z_3$ | $\mathbb Z_2\oplus\mathbb Z_6\oplus\mathbb Z_6$ |

각 행에서 소수별 최대 거듭제곱부터 곱해 나간 것이 불변인자다.`,
      },
      {
        title: '직적의 초등인자·불변인자 변환',
        problem: M`아벨군 $G=\mathbb Z_6\times\mathbb Z_{10}\times\mathbb Z_{15}$의 초등인자 분해, 불변인자 분해, 그리고 원소 위수의 최댓값을 구하여라.`,
        solution: M`
각 성분을 서로소인 소수 거듭제곱으로 쪼개면:
$\mathbb Z_6\cong\mathbb Z_2\times\mathbb Z_3$, $\mathbb Z_{10}\cong\mathbb Z_2\times\mathbb Z_5$, $\mathbb Z_{15}\cong\mathbb Z_3\times\mathbb Z_5$.
- **초등인자 분해**: $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_3\times\mathbb Z_5\times\mathbb Z_5$.
- **불변인자 분해**: 소수별 큰 인자끼리 묶으면 $(2\cdot3\cdot5)=30$이 두 번 나오므로 $G\cong\mathbb Z_{30}\times\mathbb Z_{30}$.
- **최대 위수**: 마지막 불변인자인 $30$.`,
      },
      {
        title: M`대응정리로 $\mathbb Z_{24}/\langle8\rangle$의 부분군 찾기`,
        problem: M`대응정리를 이용해 몫군 $\mathbb Z_{24}/\langle8\rangle$의 모든 부분군과 포함 관계를 구하여라.`,
        solution: M`
$\mathbb Z_{24}$에서 $N=\langle8\rangle=\{0,8,16\}$ (위수 $3$)을 포함하는 부분군은 $\langle d\rangle$ ($d\mid 8$) 꼴이다.
$8$의 양의 약수는 $1,2,4,8$이므로 $N$을 포함하는 부분군은 사슬
$$\langle8\rangle \subset \langle4\rangle \subset \langle2\rangle \subset \langle1\rangle=\mathbb Z_{24}.$$
대응정리에 의해 몫군 $\mathbb Z_{24}/\langle8\rangle$ (위수 $8$, $\cong\mathbb Z_8$)의 부분군도 정확히 $4$개이며 사슬
$$\{0\}\subset\langle4\rangle/\langle8\rangle\subset\langle2\rangle/\langle8\rangle\subset\mathbb Z_{24}/\langle8\rangle$$
을 이룬다(위수는 각각 $1,2,4,8$).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$\mathbb Z_4\times\mathbb Z_6$에서 원소의 위수`,
        problem: M`$\mathbb Z_4\times\mathbb Z_6$에서 원소 $(2,3)$과 $(1,2)$의 위수를 구하고, 이 군의 원소가 가질 수 있는 최대 위수를 구하여라.`,
        answer: M`$\operatorname{ord}(2,3)=2$, $\operatorname{ord}(1,2)=12$, 최대 위수 $12$`,
        solution: M`
$\mathbb Z_4$에서 $\operatorname{ord}(2)=2,\ \operatorname{ord}(1)=4$이고, $\mathbb Z_6$에서 $\operatorname{ord}(3)=2,\ \operatorname{ord}(2)=3$이다.
따라서 $\operatorname{ord}(2,3)=\operatorname{lcm}(2,2)=2$, $\operatorname{ord}(1,2)=\operatorname{lcm}(4,3)=12$.
$\mathbb Z_4\times\mathbb Z_6\cong\mathbb Z_4\times\mathbb Z_2\times\mathbb Z_3\cong\mathbb Z_2\times\mathbb Z_{12}$이므로 최대 위수는 $12$이다.`,
      },
      {
        difficulty: 1,
        title: M`위수 $36$인 아벨군 분류`,
        problem: M`위수 $36$인 아벨군을 동형에 대해 모두 분류하고, 각각을 불변인자 꼴로 나타내어라.`,
        answer: M`4개: $\mathbb Z_{36}$, $\mathbb Z_2\times\mathbb Z_{18}$, $\mathbb Z_3\times\mathbb Z_{12}$, $\mathbb Z_6\times\mathbb Z_6$`,
        solution: M`
$36=2^2\cdot3^2$, $P(2)\cdot P(2)=2\cdot2=4$개.
1. $\mathbb Z_4\times\mathbb Z_9\cong\mathbb Z_{36}$
2. $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_9\cong\mathbb Z_2\times\mathbb Z_{18}$
3. $\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_3\cong\mathbb Z_3\times\mathbb Z_{12}$
4. $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_3\cong\mathbb Z_6\times\mathbb Z_6$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '직적 원소의 위수 공식',
        problem: M`두 군 $G,H$의 유한 위수 원소 $g\in G,\ h\in H$에 대해 $G\times H$에서 $\operatorname{ord}(g,h)=\operatorname{lcm}(\operatorname{ord}(g),\operatorname{ord}(h))$임을 증명하여라.`,
        solution: M`
$m=\operatorname{ord}(g)$, $n=\operatorname{ord}(h)$라 하자. 임의의 정수 $k$에 대해
$$(g,h)^k=(e_G,e_H) \iff g^k=e_G\text{ 이고 }h^k=e_H \iff m\mid k\text{ 이고 }n\mid k \iff \operatorname{lcm}(m,n)\mid k.$$
따라서 $(g,h)^k=(e_G,e_H)$를 만족하는 최소의 양의 정수 $k$는 $\operatorname{lcm}(m,n)$이다.`,
      },
      {
        difficulty: 1,
        title: M`$\mathbb Z_{12}\times\mathbb Z_{18}$의 표준 분해`,
        problem: M`$\mathbb Z_{12}\times\mathbb Z_{18}$을 초등인자 꼴과 불변인자 꼴로 각각 나타내어라.`,
        answer: M`초등인자: $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_9$, 불변인자: $\mathbb Z_6\times\mathbb Z_{36}$`,
        solution: M`
$12=4\cdot3$, $18=2\cdot9$이므로 $\mathbb Z_{12}\cong\mathbb Z_4\times\mathbb Z_3$, $\mathbb Z_{18}\cong\mathbb Z_2\times\mathbb Z_9$.
- 초등인자: $\mathbb Z_2\times\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_9$.
- 불변인자: 가장 큰 거듭제곱끼리 묶어 $4\cdot9=36$, 남은 인자 $2\cdot3=6$ $\implies$ $\mathbb Z_6\times\mathbb Z_{36}$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '특정 위수의 원소 개수 세기',
        problem: M`$\mathbb Z_4\times\mathbb Z_6$ 안에서 위수가 $2$인 원소의 개수와 위수가 $4$인 원소의 개수를 각각 구하여라.`,
        hint: M`$(a,b)$의 위수는 $\operatorname{lcm}(\operatorname{ord}(a),\operatorname{ord}(b))$이므로 가능한 $(\operatorname{ord}(a),\operatorname{ord}(b))$ 쌍을 모두 나열하자.`,
        answer: M`위수 $2$: $3$개, 위수 $4$: $4$개`,
        solution: M`
- **위수 $2$**: $(\operatorname{ord}(a),\operatorname{ord}(b))\in\{(1,2),(2,1),(2,2)\}$.
  $\mathbb Z_4$에는 위수 $1$인 원소 $1$개($0$), 위수 $2$인 원소 $1$개($2$). $\mathbb Z_6$에도 위수 $1$인 원소 $1$개($0$), 위수 $2$인 원소 $1$개($3$).
  따라서 $1\cdot1+1\cdot1+1\cdot1=3$개.
- **위수 $4$**: $\mathbb Z_6$에는 위수 $4$인 원소가 없으므로 $\operatorname{ord}(a)=4$ ($1,3$의 $2$개)이고 $\operatorname{ord}(b)\in\{1,2\}$ ($0,3$의 $2$개)여야 한다.
  따라서 $2\cdot2=4$개.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '유한 아벨군의 최대 원소 위수와 지수',
        problem: M`유한 아벨군 $G$에서 원소들의 위수 중 최댓값을 $m$이라 할 때, 모든 $g\in G$의 위수는 $m$을 나눔을 증명하여라.`,
        hint: M`임의의 두 원소의 위수가 $r,s$일 때 위수가 $\operatorname{lcm}(r,s)$인 원소가 존재함을 보이거나, 불변인자 분해를 이용하자.`,
        solution: M`
**방법 1 (불변인자 분해)**: 기본정리에 의해 $G\cong\mathbb Z_{d_1}\oplus\cdots\oplus\mathbb Z_{d_k}$ ($1<d_1\mid\cdots\mid d_k$).
모든 원소 $(a_1,\dots,a_k)$는 $d_i\mid d_k$이므로 $d_k(a_1,\dots,a_k)=(0,\dots,0)$, 즉 모든 원소의 위수가 $d_k$를 나눈다. 한편 $(0,\dots,0,1)$의 위수가 정확히 $d_k$이므로 $m=d_k$이다.

**방법 2 (직접 증명)**: $a,b\in G$의 위수가 $r,s$이고 $\gcd(r,s)=1$이면 $\operatorname{ord}(ab)=rs$임을 쉽게 확인한다. 일반적으로 소인수분해 $r=\prod p_i^{e_i},\ s=\prod p_i^{f_i}$에서 각 $p_i$마다 $e_i,f_i$ 중 큰 쪽을 살린 거듭제곱 원소들을 곱하면 위수 $\operatorname{lcm}(r,s)$인 원소를 얻는다. $m$이 최대 위수이면 임의의 $g$에 대해 $\operatorname{lcm}(m,\operatorname{ord}(g))\le m$이므로 $\operatorname{ord}(g)\mid m$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '대응정리의 정규성 보존',
        problem: M`$N\trianglelefteq G$이고 $N\le H\le G$일 때, $H\trianglelefteq G \iff H/N\trianglelefteq G/N$임을 증명하여라.`,
        solution: M`
($\Rightarrow$) $H\trianglelefteq G$라 하자. 임의의 $gN\in G/N$과 $hN\in H/N$에 대해
$$(gN)(hN)(gN)^{-1}=(ghg^{-1})N.$$
$ghg^{-1}\in H$이므로 $(ghg^{-1})N\in H/N$. 따라서 $H/N\trianglelefteq G/N$.
($\Leftarrow$) $H/N\trianglelefteq G/N$이라 하자. 임의의 $g\in G,\ h\in H$에 대해 $(ghg^{-1})N=(gN)(hN)(gN)^{-1}\in H/N$이다.
따라서 $ghg^{-1}\in h'N$인 $h'\in H$가 존재하는데, $N\le H$이므로 $h'N\subseteq H$, 즉 $ghg^{-1}\in H$. 고로 $H\trianglelefteq G$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '내직적에서 정규성 조건의 필요성',
        problem: M`$N\le G,\ K\le G$가 $NK=G$와 $N\cap K=\{e\}$를 만족하지만 둘 중 하나만 정규부분군일 때, $G\cong N\times K$가 성립하지 않을 수 있음을 $S_3$의 반례로 보이고, 두 부분군 모두 정규일 때만 원소끼리 교환함을 설명하여라.`,
        hint: M`$S_3$에서 $N=A_3$, $K=\langle(1\ 2)\rangle$을 잡아 보자.`,
        solution: M`
$G=S_3$에서 $N=A_3=\langle(1\ 2\ 3)\rangle$ (위수 $3$, 지표 $2$이므로 정규)과 $K=\langle(1\ 2)\rangle$ (위수 $2$, 비정규)를 택하자.
$N\cap K=\{e\}$이고 $|NK|=|N||K|/|N\cap K|=6=|S_3|$이므로 $NK=S_3$이다.
그러나 $N\times K\cong\mathbb Z_3\times\mathbb Z_2\cong\mathbb Z_6$은 아벨군인 반면 $S_3$은 비가환군이므로 $S_3\not\cong N\times K$이다.
(이때 $S_3$은 내직적이 아니라 **반직적(semidirect product)** $N\rtimes K$이다. $N,K$가 모두 정규여야 교환자 $nkn^{-1}k^{-1}\in N\cap K=\{e\}$로부터 $nk=kn$이 보장된다.)`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`단원군 $\mathbb Z_{15}^\times$와 $\mathbb Z_{20}^\times$의 구조`,
        problem: M`중국인의 나머지 정리를 이용해 곱셈 단원군 $\mathbb Z_{15}^\times$와 $\mathbb Z_{20}^\times$가 서로 동형임을 보이고, 불변인자 꼴로 나타내어라.`,
        hint: M`$\gcd(m,n)=1$이면 $\mathbb Z_{mn}^\times\cong\mathbb Z_m^\times\times\mathbb Z_n^\times$이다.`,
        answer: M`둘 다 $\mathbb Z_2\times\mathbb Z_4$와 동형`,
        solution: M`
$\gcd(3,5)=1$이고 $\gcd(4,5)=1$이므로 환의 중국인의 나머지 정리 $\mathbb Z_{mn}\cong\mathbb Z_m\times\mathbb Z_n$에서 단원군을 취하면 $\mathbb Z_{mn}^\times\cong\mathbb Z_m^\times\times\mathbb Z_n^\times$이다.
- $\mathbb Z_{15}^\times\cong\mathbb Z_3^\times\times\mathbb Z_5^\times\cong\mathbb Z_2\times\mathbb Z_4$.
- $\mathbb Z_{20}^\times\cong\mathbb Z_4^\times\times\mathbb Z_5^\times\cong\mathbb Z_2\times\mathbb Z_4$ ($\mathbb Z_4^\times=\{1,3\}\cong\mathbb Z_2$, $\mathbb Z_5^\times=\langle2\rangle\cong\mathbb Z_4$).

따라서 두 군은 모두 불변인자 꼴 $\mathbb Z_2\times\mathbb Z_4$와 동형이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '유한 아벨군의 순환성 판정',
        problem: M`위수 $n$인 유한 아벨군 $G$가 순환군일 필요충분조건은, 모든 약수 $d\mid n$에 대해 방정식 $x^d=e$의 해가 $G$ 안에 최대 $d$개 존재하는 것임을 증명하여라.`,
        hint: M`불변인자 분해 $G\cong\mathbb Z_{d_1}\oplus\cdots\oplus\mathbb Z_{d_m}$ ($d_1\mid\cdots\mid d_m$)을 쓰고 $m\ge2$일 때 $d=d_1$에 대해 해의 개수를 세어 보자.`,
        solution: M`
($\Rightarrow$) $G=\langle a\rangle\cong\mathbb Z_n$이면 $d\mid n$에 대해 $(a^k)^d=e \iff n\mid kd \iff (n/d)\mid k$이므로 해는 $k=0,\frac nd,\frac{2n}d,\dots,\frac{(d-1)n}d$의 정확히 $d$개다.
($\Leftarrow$) $G$의 불변인자 분해를 $G\cong\mathbb Z_{d_1}\oplus\cdots\oplus\mathbb Z_{d_m}$ ($1<d_1\mid d_2\mid\cdots\mid d_m$)라 하자.
만약 $m\ge2$이면 $d_1\mid d_2$이므로 $\mathbb Z_{d_1}$의 모든 원소($d_1$개)와 $\mathbb Z_{d_2}$의 위수가 $d_1$을 나누는 원소들($d_1$개)의 쌍은 모두 $x^{d_1}=e$의 해가 된다.
따라서 $x^{d_1}=e$의 해가 적어도 $d_1^2>d_1$개 존재하여 가정에 모순이다.
고로 $m\le1$, 즉 $G$는 순환군이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '아벨군에 대한 코시 정리',
        problem: M`유한 아벨군 $G$의 위수가 소수 $p$로 나누어떨어지면 $G$는 위수가 $p$인 원소를 가짐을, 기본정리를 쓰지 않고 $|G|$에 대한 강한 귀납법으로 증명하여라.`,
        hint: M`자명하지 않은 원소 $a\in G$를 잡아 $p\mid\operatorname{ord}(a)$인 경우와 $p\nmid\operatorname{ord}(a)$인 경우($G/\langle a\rangle$에 귀납 적용)로 나누어라.`,
        solution: M`
$|G|$에 대한 강한 귀납법을 쓴다. $|G|=p$이면 임의의 $a\ne e$의 위수가 $p$이므로 성립.
$|G|>p$이고 $|G|$보다 작은 모든 아벨군에 대해 성립한다고 가정하자.
$a\in G\setminus\{e\}$를 하나 택하고 $k=\operatorname{ord}(a)>1$이라 하자.
- **경우 1 ($p\mid k$)**: $b=a^{k/p}$라 두면 $\operatorname{ord}(b)=p$이다.
- **경우 2 ($p\nmid k$)**: $H=\langle a\rangle$는 아벨군의 부분군이므로 정규이고, $|G/H|=|G|/k<|G|$이다. $p\mid|G|=k|G/H|$이고 $p\nmid k$이므로 $p\mid|G/H|$. 귀납 가정에 의해 몫군 $G/H$에 위수 $p$인 원소 $xH$가 존재한다.
  이제 $m=\operatorname{ord}_G(x)$라 하면 $(xH)^m=x^mH=H$이므로 $p=\operatorname{ord}_{G/H}(xH)\mid m$. 따라서 $x^{m/p}\in G$가 위수 $p$인 원소이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '위수 $n$인 아벨군이 유일할 조건',
        problem: M`위수가 $n$인 유한 아벨군이 동형을 제외하고 오직 하나뿐일 필요충분조건은 $n$이 제곱인수를 갖지 않는 정수(square-free, 즉 어떤 소수의 제곱으로도 나누어떨어지지 않음)임을 증명하여라.`,
        hint: M`소인수분해 $n=p_1^{e_1}\cdots p_t^{e_t}$에서 아벨군 동형류의 개수는 $\prod P(e_i)$이다.`,
        solution: M`
$n=p_1^{e_1}\cdots p_t^{e_t}$ ($p_i$ 서로 다른 소수, $e_i\ge1$)이라 하자.
유한생성 아벨군의 기본정리에 의해 위수 $n$인 아벨군의 동형류 개수는 $\prod_{i=1}^t P(e_i)$이다.
분할수 $P(e)$는 $e=1$일 때 $P(1)=1$이고, $e\ge2$일 때 $e=e$와 $e=(e-1)+1$ 등 최소 $2$개 이상의 분할을 가지므로 $P(e)\ge2$이다.
따라서 $\prod_{i=1}^t P(e_i)=1 \iff$ 모든 $i$에 대해 $e_i=1 \iff n$이 제곱인수를 갖지 않는다. (이때 유일한 아벨군은 순환군 $\mathbb Z_n$이다.)`,
      },
    ],
  },

  // ==================================================================
  // 3. 군 작용과 실로우 정리
  // ==================================================================
  {
    id: 'u-sylow',
    title: '군 작용과 실로우 정리',
    summary: M`군 작용($G$-집합), 궤도-안정화군 정리, Burnside 계수 정리, 켤레 작용과 류 방정식, $p$-군의 성질, 제1·2·3 Sylow 정리와 유한군 분류·단순성 판정.`,
    easy: M`군 작용은 **추상적인 군이 어떤 집합 위의 원소들을 실제로 움직이게 만드는 것**이다.
- **궤도-안정화군 정리**: 한 점 $x$가 군에 의해 돌아다닐 수 있는 자리 수(궤도 크기)와, $x$를 제자리에 묶어 두는 원소 수(안정화군 크기)를 곱하면 정확히 군 전체의 크기가 된다.
- **Burnside 계수 정리**: 목걸이나 정육면체를 대칭을 고려해 색칠하는 경우의 수는 "각 대칭 동작이 그대로 두는 색칠 수의 평균"이다.
- **류 방정식**: 군이 자기 자신에 켤레($gxg^{-1}$)로 작용하면 중심 $Z(G)$ 밖의 궤도 크기가 모두 $|G|$의 약수가 된다. 여기서 "$p$-군의 중심은 절대 자명하지 않다"가 바로 나온다.
- **실로우 정리**: 라그랑주 정리의 역은 일반적으로 거짓이지만, **소수 거듭제곱 $p^n$ 크기의 부분군만큼은 반드시 존재**하고, 그 개수 $n_p$까지 $n_p\equiv1\pmod p$, $n_p\mid m$으로 강하게 제약된다. 유한군을 분류하는 최강의 무기다.`,
    concept: M`
**군 작용(Group Action).** 군 $G$와 집합 $X$에 대해 사상 $G\times X\to X$ ($(g,x)\mapsto g\cdot x$)가 다음을 만족하면 $G$가 $X$에 (왼쪽) 작용한다 하고 $X$를 **$G$-집합**이라 한다:
1. $e\cdot x=x$ ($\forall x\in X$),
2. $(gh)\cdot x=g\cdot(h\cdot x)$ ($\forall g,h\in G,\ x\in X$).
이는 준동형사상 $\Phi:G\to\operatorname{Sym}(X)$ ($\Phi(g)(x)=g\cdot x$)를 주는 것과 동치다.

**궤도, 안정화군과 궤도-안정화군 정리.** 각 $x\in X$에 대해
- **궤도(Orbit)**: $G\cdot x=\{g\cdot x : g\in G\}\subseteq X$. 서로 다른 궤도들은 $X$의 분할을 이룬다.
- **안정화군(Stabilizer)**: $G_x=\{g\in G : g\cdot x=x\}\le G$.
- **고정점 집합**: $X^g=\{x\in X : g\cdot x=x\}$, $X^G=\{x\in X : \forall g\in G,\ g\cdot x=x\}$.
- **궤도-안정화군 정리**: $|G\cdot x|=[G:G_x]$. 유한군이면 $|G|=|G\cdot x|\,|G_x|$.

**Burnside 계수 정리 (Cauchy-Frobenius 보조정리).** 유한군 $G$가 유한집합 $X$에 작용할 때 궤도의 개수 $|X/G|$는 각 원소가 고정하는 점의 개수의 평균이다:
$$|X/G|=\frac1{|G|}\sum_{g\in G}|X^g|.$$

**켤레 작용과 류 방정식(Class Equation).** $G$가 자기 자신에 $g\cdot x=gxg^{-1}$로 작용할 때, $x$의 궤도는 켤레류 $\operatorname{cl}(x)$, 안정화군은 **중심화군** $C_G(x)=\{g\in G:gx=xg\}$, 고정점 집합은 **중심** $Z(G)$이다. 따라서 유한군 $G$에 대해
$$|G|=|Z(G)|+\sum_{i=1}^r [G:C_G(x_i)]$$
($x_1,\dots,x_r$은 중심 밖의 서로 다른 켤레류들의 대표원; 각 항 $[G:C_G(x_i)]>1$이고 $|G|$를 나눈다).

**$p$-군의 기본 성질.** 소수 $p$에 대해 $|G|=p^n$ ($n\ge1$)인 유한군을 **$p$-군**이라 한다.
- $p$-군의 중심은 비자명하다: $|Z(G)|\ge p$.
- 위수 $p^2$인 군은 모두 아벨군이며 $\mathbb Z_{p^2}$ 또는 $\mathbb Z_p\times\mathbb Z_p$와 동형이다.

**실로우 정리(Sylow Theorems).** 유한군 $G$의 위수가 $|G|=p^n m$ ($p$ 소수, $n\ge1$, $p\nmid m$)이라 하자. 위수 $p^n$인 부분군을 **실로우 $p$-부분군**, 그 개수를 $n_p$라 한다.
- **제1 Sylow 정리 (존재성)**: $G$는 실로우 $p$-부분군을 가진다. (더 일반적으로 모든 $1\le k\le n$에 대해 위수 $p^k$인 부분군이 존재한다.)
- **제2 Sylow 정리 (켤레성)**: 임의의 두 실로우 $p$-부분군 $P,Q$는 서로 켤레이다($Q=gPg^{-1}$). 또한 임의의 $p$-부분군은 어떤 실로우 $p$-부분군에 포함된다.
  - 핵심 따름: **$n_p=1 \iff$ 실로우 $p$-부분군 $P$가 $G$의 정규부분군이다.**
- **제3 Sylow 정리 (개수 제한)**:
$$n_p\equiv 1\pmod p, \qquad n_p\mid m \quad\text{(실제로 }n_p=[G:N_G(P)]\text{)}.$$
여기서 $N_G(P)=\{g\in G:gPg^{-1}=P\}$는 $P$의 정규화군이다. 실로우 정리는 위수 $pq$, $12$, $15$, $30$, $56$ 등의 유한군 구조 분류와 비단순성 판정의 핵심 도구다.
`,
    proofs: [
      {
        title: '궤도-안정화군 정리',
        statement: M`군 $G$가 집합 $X$에 작용할 때, 임의의 $x\in X$에 대해 $|G\cdot x|=[G:G_x]$이다.`,
        proof: M`
좌잉여류 집합 $G/G_x$에서 궤도 $G\cdot x$로 가는 사상 $\psi:G/G_x\to G\cdot x$를 $\psi(gG_x)=g\cdot x$로 정의하자.
- **잘 정의됨과 단사**:
$$gG_x=hG_x \iff h^{-1}g\in G_x \iff (h^{-1}g)\cdot x=x \iff g\cdot x=h\cdot x.$$
따라서 사상은 대표원 선택에 무관하게 잘 정의되고 동시에 단사이다.
- **전사**: $G\cdot x$의 임의의 원소는 $g\cdot x=\psi(gG_x)$ 꼴이다.
고로 $\psi$는 전단사이며 $|G\cdot x|=|G/G_x|=[G:G_x]$이다.`,
      },
      {
        title: 'Burnside 계수 정리',
        statement: M`유한군 $G$가 유한집합 $X$에 작용할 때, 궤도의 개수 $|X/G|$는 $\frac1{|G|}\sum_{g\in G}|X^g|$와 같다.`,
        proof: M`
집합 $S=\{(g,x)\in G\times X : g\cdot x=x\}$의 크기를 두 가지 방식으로 세자.
1. $g\in G$를 먼저 고정하면 $x\in X^g$이므로 $|S|=\sum_{g\in G}|X^g|$.
2. $x\in X$를 먼저 고정하면 $g\in G_x$이므로 $|S|=\sum_{x\in X}|G_x|$.

궤도-안정화군 정리에 의해 $|G_x|=|G|/|G\cdot x|$이다. 궤도별로 묶어 합하면 각 궤도 $\mathcal O\in X/G$에 대해
$$\sum_{x\in\mathcal O}\frac1{|G\cdot x|}=\sum_{x\in\mathcal O}\frac1{|\mathcal O|}=1$$
이므로
$$\sum_{g\in G}|X^g|=\sum_{x\in X}\frac{|G|}{|G\cdot x|}=|G|\sum_{\mathcal O\in X/G}\sum_{x\in\mathcal O}\frac1{|\mathcal O|}=|G|\,|X/G|.$$
양변을 $|G|$로 나누면 결과를 얻는다.`,
      },
      {
        title: M`$p$-군의 중심과 위수 $p^2$인 군의 가환성`,
        statement: M`소수 $p$에 대해 (1) $|G|=p^n$ ($n\ge1$)이면 $Z(G)\ne\{e\}$이고, (2) $|G|=p^2$이면 $G$는 아벨군이다.`,
        proof: M`
(1) 류 방정식 $|G|=|Z(G)|+\sum_i [G:C_G(x_i)]$를 쓰자.
각 $x_i\notin Z(G)$에 대해 $C_G(x_i)\subsetneq G$이므로 $[G:C_G(x_i)]>1$이고 $p^n$의 약수, 즉 $p\mid[G:C_G(x_i)]$이다.
$|G|=p^n$도 $p$의 배수이므로 $|Z(G)|=|G|-\sum_i[G:C_G(x_i)]$ 역시 $p$의 배수다. $e\in Z(G)$이므로 $|Z(G)|\ge1$, 따라서 $|Z(G)|\ge p>1$.

(2) $|G|=p^2$이면 (1)에 의해 $|Z(G)|\in\{p,p^2\}$.
$|Z(G)|=p^2$이면 $G=Z(G)$로 아벨군이다.
$|Z(G)|=p$라면 $|G/Z(G)|=p$이므로 $G/Z(G)$는 소수 위수 순환군이다. 그런데 $G/Z(G)$가 순환군이면 $G$는 아벨군이 되므로($G=Z(G)$) $|Z(G)|=p$에 모순이다.
따라서 $|Z(G)|=p^2$이고 $G$는 아벨군이다.`,
      },
      {
        title: '제1 Sylow 정리 (실로우 $p$-부분군의 존재)',
        statement: M`유한군 $G$의 위수가 $|G|=p^n m$ ($p$ 소수, $n\ge1$, $p\nmid m$)이면 $G$는 위수 $p^n$인 부분군을 가진다.`,
        proof: M`
$|G|$에 대한 강한 귀납법으로 증명하자. $|G|=1$은 자명하다. $|G|>1$이고 $|G|$보다 작은 모든 군에 대해 성립한다고 가정하자.
$G$의 류 방정식 $|G|=|Z(G)|+\sum_{i=1}^r [G:C_G(x_i)]$를 생각하자.
- **경우 1**: 어떤 $i$에 대해 $p\nmid [G:C_G(x_i)]$.
  $x_i\notin Z(G)$이므로 $C_G(x_i)$는 $G$의 진부분군($|C_G(x_i)|<|G|$)이고, $|G|=[G:C_G(x_i)]\,|C_G(x_i)|$에서 $p^n\mid|C_G(x_i)|$이다. 귀납 가정에 의해 $C_G(x_i)$는 위수 $p^n$인 부분군 $P$를 가지며, $P$는 $G$의 실로우 $p$-부분군이다.
- **경우 2**: 모든 $i$에 대해 $p\mid [G:C_G(x_i)]$.
  류 방정식에서 $p\mid|G|$이므로 $p\mid|Z(G)|$이다. $Z(G)$는 유한 아벨군이므로 코시 정리(아벨군 경우)에 의해 위수 $p$인 원소 $z\in Z(G)$가 존재한다.
  $N=\langle z\rangle\le Z(G)$는 $G$의 정규부분군이고 $|G/N|=p^{n-1}m<|G|$이다.
  $n=1$이면 $N$ 자체가 실로우 $p$-부분군이다. $n\ge2$이면 귀납 가정에 의해 $G/N$은 위수 $p^{n-1}$인 부분군 $\bar P$를 가진다. 대응정리에 의해 $\bar P=P/N$인 부분군 $P\le G$ ($N\le P$)가 존재하며, $|P|=|P/N|\,|N|=p^{n-1}\cdot p=p^n$이다.`,
      },
    ],
    examples: [
      {
        title: 'Burnside 정리: 정사각형 꼭짓점 3색 칠하기',
        problem: M`정사각형의 $4$개 꼭짓점을 $3$가지 색으로 칠할 때, (1) 회전 대칭만 허용하는 경우($\mathbb Z_4$)와 (2) 회전·반사를 모두 허용하는 경우($D_4$)의 서로 다른 색칠 수를 구하여라.`,
        solution: M`
색칠 전체 집합 $X$의 크기는 $3^4=81$이다. 치환 $g$의 서로소 순환 개수가 $c(g)$이면 각 순환마다 한 색을 고르므로 $|X^g|=3^{c(g)}$.
- **회전 4개 ($\mathbb Z_4$)**:
  - $e$ ($4$순환): $3^4=81$
  - $90^\circ, 270^\circ$ ($1$순환, $2$개): 각 $3^1=3$
  - $180^\circ$ ($2$순환): $3^2=9$
  회전 합 $=81+3+9+3=96$. 따라서 $\mathbb Z_4$ 하에서는 $96/4=24$가지.
- **반사 4개 추가 ($D_4$)**:
  - 마주 보는 변의 중점축 반사 $2$개 (길이 $2$ 순환 $2$개): 각 $3^2=9 \implies 18$
  - 대각선축 반사 $2$개 (고정점 $2$개 + 길이 $2$ 순환 $1$개, 총 $3$순환): 각 $3^3=27 \implies 54$
  전체 합 $=96+18+54=168$. 따라서 $D_4$ 하에서는 $168/8=21$가지.`,
      },
      {
        title: M`위수 $15$인 군은 모두 순환군이다`,
        problem: M`실로우 정리를 이용해 위수 $15$인 모든 군은 $\mathbb Z_{15}$와 동형임을 증명하여라.`,
        solution: M`
$|G|=15=3\cdot5$.
- $n_3\equiv1\pmod3$이고 $n_3\mid5 \implies n_3=1$. 유일한 실로우 $3$-부분군 $P_3\trianglelefteq G$ ($P_3\cong\mathbb Z_3$).
- $n_5\equiv1\pmod5$이고 $n_5\mid3 \implies n_5=1$. 유일한 실로우 $5$-부분군 $P_5\trianglelefteq G$ ($P_5\cong\mathbb Z_5$).
$P_3\cap P_5=\{e\}$ (위수가 서로소)이고 $|P_3P_5|=3\cdot5=15=|G|$이므로 내직적 판정 정리에 의해
$$G\cong P_3\times P_5\cong\mathbb Z_3\times\mathbb Z_5\cong\mathbb Z_{15}.$$`,
      },
      {
        title: M`위수 $56$인 군은 단순군이 아니다`,
        problem: M`위수 $56$인 유한군 $G$는 단순군이 아님을 증명하여라.`,
        solution: M`
$|G|=56=2^3\cdot7$. 제3 Sylow 정리에 의해 $n_7\equiv1\pmod7$이고 $n_7\mid8$이므로 $n_7\in\{1,8\}$.
- $n_7=1$이면 실로우 $7$-부분군이 정규부분군이므로 단순군이 아니다.
- $n_7=8$이라 가정하자. 서로 다른 실로우 $7$-부분군(위수 $7$인 소수 위수 군)은 항등원 $\{e\}$에서만 만나므로, 위수 $7$인 원소가 $8\times(7-1)=48$개 존재한다.
  남은 원소는 항등원 포함 $56-48=8$개뿐이다.
  그런데 제1 Sylow 정리에 의해 위수 $8$인 실로우 $2$-부분군 $P_2$가 존재하며, 그 안의 원소들은 위수가 $2$의 거듭제곱이므로 위수 $7$인 원소를 포함할 수 없다.
  따라서 남은 $8$개 원소 전체가 **유일한** 실로우 $2$-부분군 $P_2$를 이루므로 $n_2=1$, 즉 $P_2\trianglelefteq G$이다.
어느 경우든 비자명 진정규부분군이 존재하므로 $G$는 단순군이 아니다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        kind: '응용',
        title: '정육면체 6면 2색 칠하기',
        problem: M`정육면체의 $6$개 면을 $2$가지 색으로 칠할 때, 정육면체의 회전 대칭군($|G|=24$) 아래에서 서로 다른 색칠의 개수를 Burnside 계수 정리로 구하여라.`,
        hint: M`회전 $24$개를 항등원($1$), 면-면 축 $90^\circ/270^\circ$($6$), 면-면 축 $180^\circ$($3$), 꼭짓점-꼭짓점 축 $120^\circ/240^\circ$($8$), 모서리-모서리 축 $180^\circ$($6$)로 분류하자.`,
        answer: M`$10$가지`,
        solution: M`
각 회전류가 $6$개 면 위에서 만드는 서로소 순환의 개수 $c(g)$와 고정 색칠 수 $2^{c(g)}$는:
- 항등원 ($1$개): $c=6 \implies 1\cdot 2^6=64$.
- 마주 보는 면 중심축 $90^\circ,270^\circ$ ($6$개): 고정면 $2$개 + $4$-순환 $1$개 ($c=3$) $\implies 6\cdot 2^3=48$.
- 마주 보는 면 중심축 $180^\circ$ ($3$개): 고정면 $2$개 + $2$-순환 $2$개 ($c=4$) $\implies 3\cdot 2^4=48$.
- 대각 꼭짓점축 $120^\circ,240^\circ$ ($8$개): $3$-순환 $2$개 ($c=2$) $\implies 8\cdot 2^2=32$.
- 대칭 모서리 중점축 $180^\circ$ ($6$개): $2$-순환 $3$개 ($c=3$) $\implies 6\cdot 2^3=48$.

합계 $64+48+48+32+48=240$. 따라서 궤도 수 $=240/24=10$가지.`,
      },
      {
        difficulty: 1,
        title: M`$S_3$와 $D_4$의 류 방정식`,
        problem: M`군 $S_3$와 이면체군 $D_4$의 중심과 모든 켤레류를 구하고, 각각의 류 방정식을 써라.`,
        answer: M`$S_3$: $6=1+2+3$, $D_4$: $8=2+2+2+2$`,
        solution: M`
- **$S_3$**: $Z(S_3)=\{e\}$. 켤레류는 $\{e\}$ ($1$), $\{(1\ 2\ 3),(1\ 3\ 2)\}$ ($2$), $\{(1\ 2),(1\ 3),(2\ 3)\}$ ($3$). 류 방정식: $6=1+2+3$.
- **$D_4$**: $Z(D_4)=\{e,r^2\}$ ($2$). 중심 밖 켤레류는 $\{r,r^3\}$ ($2$, $srs^{-1}=r^3$), $\{s,sr^2\}$ ($2$, $rsr^{-1}=sr^2$), $\{sr,sr^3\}$ ($2$, $r(sr)r^{-1}=sr^3$). 류 방정식: $8=2+2+2+2$.`,
      },
      {
        difficulty: 1,
        title: M`위수 $45$인 군의 구조`,
        problem: M`위수 $45$인 모든 군은 아벨군임을 보이고, 가능한 동형류를 모두 적어라.`,
        answer: M`아벨군이며 $\mathbb Z_{45}$ 또는 $\mathbb Z_3\times\mathbb Z_{15}$와 동형`,
        solution: M`
$45=3^2\cdot5$.
$n_5\equiv1\pmod5,\ n_5\mid9 \implies n_5=1$ ($P_5\trianglelefteq G$, $|P_5|=5$).
$n_3\equiv1\pmod3,\ n_3\mid5 \implies n_3=1$ ($P_3\trianglelefteq G$, $|P_3|=9$).
$P_3\cap P_5=\{e\}$이고 $|P_3P_5|=45=|G|$이므로 $G\cong P_3\times P_5$.
$|P_3|=3^2$이므로 $P_3$는 아벨군($\mathbb Z_9$ 또는 $\mathbb Z_3\times\mathbb Z_3$)이고 $P_5\cong\mathbb Z_5$도 아벨군이므로 $G$는 아벨군이다.
따라서 $G\cong\mathbb Z_9\times\mathbb Z_5\cong\mathbb Z_{45}$ 또는 $G\cong\mathbb Z_3\times\mathbb Z_3\times\mathbb Z_5\cong\mathbb Z_3\times\mathbb Z_{15}$.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: '목걸이 색칠과 페르마 소정리',
        problem: M`소수 $p$개의 구슬을 원형으로 꿴 목걸이를 $k$가지 색으로 칠할 때, 회전 대칭군 $\mathbb Z_p$ 아래의 궤도 수를 Burnside 정리로 계산하여 페르마 소정리 $p\mid(k^p-k)$를 유도하여라.`,
        solution: M`
색칠 집합 $X$의 크기는 $k^p$. $\mathbb Z_p$의 회전 중:
- 항등원 $e$는 모든 색칠을 고정하므로 $|X^e|=k^p$.
- 항등원이 아닌 $p-1$개의 회전은 $p$가 소수이므로 길이 $p$인 단일 순환이다. 따라서 구슬 전체가 같은 색일 때만 고정되어 $|X^g|=k$.

Burnside 정리에 의해 궤도의 개수
$$|X/\mathbb Z_p|=\frac{k^p+(p-1)k}{p}=\frac{k^p-k}{p}+k$$
은 반드시 정수여야 하므로 $p\mid(k^p-k)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`위수 $pq$ ($p<q,\ p\nmid q-1$)인 군은 순환군`,
        problem: M`서로 다른 소수 $p<q$에 대해 $p\nmid(q-1)$이면 위수 $pq$인 모든 군 $G$는 $\mathbb Z_{pq}$와 동형임을 증명하여라.`,
        hint: M`$n_q$와 $n_p$의 가능한 값을 제3 Sylow 정리로 제한하자.`,
        solution: M`
- $n_q\equiv1\pmod q$이고 $n_q\mid p$인데 $p<q$이므로 $n_q=1$ ($Q\trianglelefteq G$, $|Q|=q$).
- $n_p\equiv1\pmod p$이고 $n_p\mid q$이므로 $n_p\in\{1,q\}$. 그런데 $p\nmid(q-1)$이므로 $q\not\equiv1\pmod p$. 따라서 $n_p=1$ ($P\trianglelefteq G$, $|P|=p$).
$P\cap Q=\{e\}$이고 $|PQ|=pq=|G|$이므로 내직적으로 $G\cong P\times Q\cong\mathbb Z_p\times\mathbb Z_q\cong\mathbb Z_{pq}$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`위수 $12$인 군은 단순군이 아니다`,
        problem: M`위수 $12$인 유한군 $G$는 단순군이 아님을 증명하여라.`,
        hint: M`$n_3\in\{1,4\}$. $n_3=4$일 때 위수 $3$인 원소의 개수를 세어 보자.`,
        solution: M`
$|G|=12=2^2\cdot3$. $n_3\equiv1\pmod3$이고 $n_3\mid4$이므로 $n_3\in\{1,4\}$.
- $n_3=1$이면 실로우 $3$-부분군이 정규부분군이므로 단순군이 아니다.
- $n_3=4$이면 서로 다른 $4$개의 실로우 $3$-부분군이 항등원만 공유하므로 위수 $3$인 원소가 $4\times2=8$개 있다.
  남은 원소는 $12-8=4$개뿐이며, 위수 $4$인 실로우 $2$-부분군 $P_2$는 위수 $3$인 원소를 포함할 수 없으므로 이 $4$개 원소 전체가 유일한 실로우 $2$-부분군 $P_2$를 이룬다. 따라서 $P_2\trianglelefteq G$.
어느 경우든 비자명 진정규부분군이 존재하므로 $G$는 단순군이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`위수 $30$인 군의 정규부분군`,
        problem: M`위수 $30$인 모든 군 $G$는 위수 $15$인 정규부분군을 가지며, 특히 단순군이 아님을 증명하여라.`,
        hint: M`$n_3$과 $n_5$가 동시에 $1$보다 클 수 없음을 원소 개수로 보인 뒤 $P_3P_5$를 생각하자.`,
        solution: M`
$|G|=30=2\cdot3\cdot5$.
$n_5\equiv1\pmod5,\ n_5\mid6 \implies n_5\in\{1,6\}$.
$n_3\equiv1\pmod3,\ n_3\mid10 \implies n_3\in\{1,10\}$.
만약 $n_5=6$이고 동시에 $n_3=10$이라면, 위수 $5$인 원소가 $6\cdot4=24$개, 위수 $3$인 원소가 $10\cdot2=20$개, 항등원 $1$개로 총 $45>30$개가 되어 모순이다.
따라서 $n_5=1$ 또는 $n_3=1$이므로 실로우 $5$-부분군 $P_5$와 실로우 $3$-부분군 $P_3$ 중 적어도 하나는 정규부분군이다.
고로 곱집합 $H=P_3P_5$는 $G$의 부분군이고 $|H|=|P_3||P_5|/|P_3\cap P_5|=3\cdot5=15$이다.
$[G:H]=2$이므로 $H\trianglelefteq G$이고, $G$는 단순군이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '실로우 부분군의 정규화군의 정규화군',
        problem: M`유한군 $G$의 실로우 $p$-부분군 $P$에 대해 $N_G(N_G(P))=N_G(P)$임을 증명하여라.`,
        hint: M`$g\in N_G(N_G(P))$이면 $P$와 $gPg^{-1}$이 모두 $N_G(P)$의 실로우 $p$-부분군이다.`,
        solution: M`
$N=N_G(P)$라 두면 $N\le N_G(N)$은 자명하다.
역으로 $g\in N_G(N)$이라 하자. $P\le N$이므로 $gPg^{-1}\le gNg^{-1}=N$이다.
$|gPg^{-1}|=|P|$이므로 $P$와 $gPg^{-1}$은 모두 $N$의 실로우 $p$-부분군이다.
제2 Sylow 정리를 군 $N$에 적용하면 $gPg^{-1}=hPh^{-1}$인 $h\in N$이 존재한다.
그런데 $P\trianglelefteq N$이므로 $hPh^{-1}=P$, 즉 $gPg^{-1}=P$이다.
따라서 $g\in N_G(P)=N$이므로 $N_G(N)=N$이다.`,
      },
      {
        difficulty: 2,
        title: M`$p$-군 작용의 고정점 합동식`,
        problem: M`유한 $p$-군 $G$가 유한집합 $X$에 작용할 때 $|X|\equiv|X^G|\pmod p$임을 증명하여라.`,
        solution: M`
$X$를 $G$-궤도들로 분할하자. 크기가 $1$인 궤도들의 합집합이 정확히 고정점 집합 $X^G$이다.
크기가 $1$보다 큰 궤도 $\mathcal O=G\cdot x$에 대해서는 궤도-안정화군 정리에 의해 $|\mathcal O|=[G:G_x]>1$이 $|G|=p^n$의 약수이므로 $p\mid|\mathcal O|$이다.
따라서
$$|X|=|X^G|+\sum_{|\mathcal O|>1}|\mathcal O|\equiv|X^G|\pmod p.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '코시 정리 (McKay의 군 작용 증명)',
        problem: M`유한군 $G$의 위수가 소수 $p$로 나누어떨어지면 $G$는 위수 $p$인 원소를 가짐을, 집합 $X=\{(g_1,\dots,g_p)\in G^p : g_1g_2\cdots g_p=e\}$에 대한 $\mathbb Z_p$의 순환이동 작용으로 증명하여라.`,
        hint: M`$g_1\cdots g_p=e$이면 $g_2\cdots g_p g_1=e$도 성립한다. $|X|=|G|^{p-1}$이고 앞선 문제의 합동식을 적용하자.`,
        solution: M`
$g_1,\dots,g_{p-1}\in G$를 임의로 고르면 $g_p=(g_1\cdots g_{p-1})^{-1}$이 유일하게 결정되므로 $|X|=|G|^{p-1}$이다.
$g_1\cdots g_p=e$이면 양변에 $g_1^{-1}$을 왼쪽, $g_1$을 오른쪽에서 곱해 $g_2\cdots g_p g_1=e$이므로, $\mathbb Z_p$가 $X$에 순환이동
$$1\cdot(g_1,g_2,\dots,g_p)=(g_2,\dots,g_p,g_1)$$
으로 잘 작용한다. 고정점은 모든 성분이 같은 $p$-튜플 $(g,g,\dots,g)$ ($g^p=e$)이므로 $|X^{\mathbb Z_p}|=|\{g\in G:g^p=e\}|$.
$p$-군 고정점 합동식에 의해 $|X^{\mathbb Z_p}|\equiv|X|=|G|^{p-1}\equiv0\pmod p$이다.
$(e,\dots,e)\in X^{\mathbb Z_p}$이므로 $|X^{\mathbb Z_p}|\ge1$이고 $p$의 배수이므로 $|X^{\mathbb Z_p}|\ge p>1$.
따라서 $g\ne e$이면서 $g^p=e$인 원소, 즉 위수 $p$인 원소가 존재한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '제2·제3 Sylow 정리의 핵심 증명',
        problem: M`유한군 $G$ ($|G|=p^n m,\ p\nmid m$)의 실로우 $p$-부분군 $P$와 임의의 $p$-부분군 $Q\le G$에 대해, $Q$가 좌잉여류 공간 $X=G/P$에 좌곱으로 작용함을 이용해 $Q\le gPg^{-1}$인 $g\in G$가 존재함을 증명하고, 이어서 $n_p\equiv1\pmod p$를 유도하여라.`,
        hint: M`$p$-군 $Q$의 작용에 $|X|\equiv|X^Q|\pmod p$를 적용하고, 특히 $Q=P$일 때의 고정점 개수가 $n_p$에 관한 정보를 줌을 보자.`,
        solution: M`
$Q$가 $X=G/P$에 $q\cdot(gP)=(qg)P$로 작용하자. $|X|=[G:P]=m$이고 $p\nmid m$이다.
$Q$가 $p$-군이므로 고정점 합동식에 의해 $|X^Q|\equiv m\not\equiv0\pmod p$, 따라서 고정점 $gP\in X^Q$가 적어도 하나 존재한다.
$gP\in X^Q$는 모든 $q\in Q$에 대해 $qgP=gP \iff g^{-1}qg\in P \iff q\in gPg^{-1}$을 뜻하므로 $Q\le gPg^{-1}$이다. (특히 $|Q|=p^n$이면 $Q=gPg^{-1}$로 제2 Sylow 정리 완성.)

이제 $P$가 모든 실로우 $p$-부분군의 집합 $\mathcal S$ ($|\mathcal S|=n_p$)에 켤레로 작용하자.
$Q\in\mathcal S$가 고정점 $\iff P\le N_G(Q)$. 그런데 $P$와 $Q$는 모두 $N_G(Q)$의 실로우 $p$-부분군이고 $Q\trianglelefteq N_G(Q)$이므로 제2 Sylow 정리에 의해 $P=Q$뿐이다.
따라서 $|\mathcal S^P|=1$이고, 고정점 합동식에 의해 $n_p=|\mathcal S|\equiv|\mathcal S^P|=1\pmod p$이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`위수 $36$인 군은 단순군이 아니다`,
        problem: M`위수 $36$인 유한군 $G$는 단순군이 아님을, 실로우 $3$-부분군들의 집합에 대한 켤레 작용을 이용해 증명하여라.`,
        hint: M`$n_3\in\{1,4\}$. $n_3=4$이면 $G$가 크기 $4$인 집합에 켤레로 작용하여 준동형 $\Phi:G\to S_4$를 얻는다.`,
        solution: M`
$|G|=36=2^2\cdot3^2$. $n_3\equiv1\pmod3$이고 $n_3\mid4$이므로 $n_3\in\{1,4\}$.
- $n_3=1$이면 실로우 $3$-부분군이 정규부분군이므로 단순군이 아니다.
- $n_3=4$라 하자. $4$개의 실로우 $3$-부분군의 집합 $\mathcal S$에 $G$가 켤레로 작용하면 준동형 $\Phi:G\to\operatorname{Sym}(\mathcal S)\cong S_4$를 얻는다.
  제2 Sylow 정리에 의해 작용은 추이적(모든 실로우 $3$-부분군이 서로 켤레)이므로 $\Phi$는 자명 준동형이 아니다($\ker\Phi\ne G$).
  한편 $|\operatorname{im}\Phi|$는 $|S_4|=24$의 약수인데 $|G|=36\nmid 24$이므로 $\Phi$는 단사일 수 없다($\ker\Phi\ne\{e\}$).
  따라서 $\ker\Phi$는 $G$의 비자명 진정규부분군이다.
고로 위수 $36$인 단순군은 존재하지 않는다.`,
      },
    ],
  },

  // ==================================================================
  // 4. 이데알, 몫환과 소·극대 이데알
  // ==================================================================
  {
    id: 'u-ideal',
    title: '이데알, 몫환과 소·극대 이데알',
    summary: M`환 준동형과 제1·2·3동형정리·대응정리, 정역의 분수체 구성, 소 이데알과 극대 이데알의 특징화 및 비교, 환의 중국인의 나머지 정리, 힐베르트 기저 정리와 Gröbner 기저 개요.`,
    easy: M`환론에서 **이데알은 군론의 정규부분군**에 해당하는 핵심 개념이다.
- **분수체**: 정수 $\mathbb Z$로 분수 $\mathbb Q$를 만드는 과정을 임의의 정역에 그대로 적용하면, 그 정역을 담는 가장 작은 체(분수체)가 유일하게 만들어진다.
- **소 이데알 vs 극대 이데알**: 이데알 $I$로 환을 나눴을 때 몫환 $R/I$가 **정역**이 되면 소 이데알, **체**가 되면 극대 이데알이다. 체는 정역이므로 극대 이데알은 항상 소 이데알이지만 역은 아니다($\mathbb Z$의 $(0)$, $\mathbb Z[x]$의 $(x)$).
- **환의 중국인의 나머지 정리**: 두 이데알이 서로소($I+J=R$)이면 $R/(I\cap J)$가 $R/I\times R/J$로 깔끔하게 쪼개진다. 정수의 합동식 정리가 다항식환·일반 가환환으로 확장된 것이다.
- **힐베르트 기저 정리와 Gröbner 기저**: 다변수 다항식환의 어떤 이데알도 유한 개의 다항식으로 생성되고, 이를 잘 정리한 Gröbner 기저를 구하면 연립 다항방정식을 체계적으로 풀 수 있다.`,
    concept: M`
*(이 단원에서 특별한 언급이 없으면 $R$은 단위원 $1\ne0$을 가진 가환환을 다룬다.)*

**환 준동형과 동형정리.** 환 준동형 $\varphi:R\to S$는 $\varphi(a+b)=\varphi(a)+\varphi(b)$, $\varphi(ab)=\varphi(a)\varphi(b)$ (단위원 환에서는 $\varphi(1_R)=1_S$)를 만족하는 사상이다. 핵 $\ker\varphi$는 항상 $R$의 이데알이다.
- **제1동형정리**: $R/\ker\varphi\cong\operatorname{im}\varphi$.
- **제2동형정리**: 부분환 $A\subseteq R$와 이데알 $I\trianglelefteq R$에 대해 $(A+I)/I\cong A/(A\cap I)$.
- **제3동형정리**: 이데알 $I\subseteq J\subseteq R$에 대해 $(R/I)/(J/I)\cong R/J$.
- **대응정리**: $I$를 포함하는 $R$의 이데알들과 $R/I$의 이데알들은 $J\mapsto J/I$로 포함관계·소 이데알성·극대 이데알성을 보존하며 1대1 대응한다.

**정역의 분수체(Field of Quotients).** 정역 $D$에 대해 $D\times(D\setminus\{0\})$ 위의 동치관계 $(a,b)\sim(c,d)\iff ad=bc$의 동치류 $a/b=[(a,b)]$들의 집합 $Q(D)$는 자연스러운 분수 덧셈·곱셈 아래 체를 이룬다. $a\mapsto a/1$로 $D\hookrightarrow Q(D)$이다.
- **보편성**: 임의의 체 $F$와 단사 환 준동형 $\iota:D\hookrightarrow F$에 대해 $\tilde\iota(a/1)=\iota(a)$를 만족하는 단사 체 준동형 $\tilde\iota:Q(D)\hookrightarrow F$가 유일하게 존재한다. (예: $Q(\mathbb Z)=\mathbb Q$, $Q(F[x])=F(x)$ 유리함수체.)

**소 이데알과 극대 이데알.** 진이데알 $I\subsetneq R$에 대해:
- **소 이데알(Prime Ideal)**: $ab\in P\implies a\in P$ 또는 $b\in P$ $\iff$ **$R/P$가 정역**.
- **극대 이데알(Maximal Ideal)**: $M\subsetneq I\subseteq R\implies I=R$ $\iff$ **$R/M$이 체**.
- **관계**: 체 $\implies$ 정역이므로 **극대 이데알 $\implies$ 소 이데알**. 역은 거짓이다:
  - $(0)\subset\mathbb Z$는 $\mathbb Z/(0)\cong\mathbb Z$가 정역이므로 소 이데알이지만 체가 아니므로 극대가 아니다.
  - $(x)\subset\mathbb Z[x]$는 $\mathbb Z[x]/(x)\cong\mathbb Z$이므로 소 이데알이지만 극대가 아니다 ($(x)\subsetneq(2,x)\subsetneq\mathbb Z[x]$).
- **(Krull 정리)**: $1\ne0$인 가환환의 모든 진이데알은 적어도 하나의 극대 이데알에 포함된다 (Zorn 보조정리).

**환의 중국인의 나머지 정리(CRT).** 가환환 $R$의 이데알 $I_1,\dots,I_k$가 쌍마다 서로소($i\ne j\implies I_i+I_j=R$)이면 자연사상 $r\mapsto (r+I_1,\dots,r+I_k)$는 전사 준동형이며
$$R/(I_1\cap\cdots\cap I_k)\cong R/I_1\times\cdots\times R/I_k, \qquad I_1\cap\cdots\cap I_k=I_1\cdots I_k.$$

**뇌터환, 힐베르트 기저 정리와 Gröbner 기저 개요.**
- **뇌터환(Noetherian Ring)**: 다음은 동치이다: (1) $R$의 모든 이데알은 유한생성이다, (2) 이데알의 오름사슬 $I_1\subseteq I_2\subseteq\cdots$은 반드시 유한 단계에서 멈춘다(ACC).
- **힐베르트 기저 정리(Hilbert Basis Theorem)**: $R$이 뇌터환이면 $R[x]$도 뇌터환이다. 귀납적으로 체 $F$ 위의 다변수 다항식환 $F[x_1,\dots,x_n]$의 모든 이데알은 유한생성이다.
- **Gröbner 기저 개요**: 다변수 $F[x_1,\dots,x_n]$에서는 일변수와 달리 나눗셈 나머지가 나누는 순서에 따라 달라질 수 있다. 단항식 순서(예: 사전식 순서)를 고정할 때 이데알 $I$의 선도항 이데알 $\langle\operatorname{LT}(I)\rangle$을 생성하는 유한 기저 $G=\{g_1,\dots,g_s\}\subset I$를 **Gröbner 기저**라 한다. 힐베르트 기저 정리가 그 존재를 보장하며, Gröbner 기저로 나눈 나머지는 순서에 무관하게 유일해져 이데알 소속 판정($f\in I\iff$ 나머지 $0$)과 연립 다항방정식 풀이(Buchberger 알고리즘의 $S$-다항식)의 핵심 도구가 된다.
`,
    proofs: [
      {
        title: '소 이데알과 극대 이데알의 몫환 특징화',
        statement: M`단위원 $1\ne0$이 있는 가환환 $R$의 진이데알 $I\subsetneq R$에 대해: (1) $I$가 소 이데알 $\iff R/I$가 정역, (2) $I$가 극대 이데알 $\iff R/I$가 체.`,
        proof: M`
$I\subsetneq R$이므로 $1+I\ne 0+I$, 즉 $R/I$는 $1\ne0$인 가환환이다.
(1) $R/I$가 정역 $\iff$ $(a+I)(b+I)=0+I\implies a+I=0+I\text{ 또는 }b+I=0+I$ $\iff$ $ab\in I\implies a\in I\text{ 또는 }b\in I$ $\iff$ $I$가 소 이데알.

(2) ($\Rightarrow$) $I$가 극대 이데알이라 하고 $a+I\ne0+I$ ($a\notin I$)를 잡자.
이데알 $J=I+(a)=\{x+ra:x\in I,\ r\in R\}$는 $I\subsetneq J\subseteq R$이므로 극대성에 의해 $J=R$.
따라서 $1=x+ra$ ($x\in I,\ r\in R$)로 쓸 수 있고, 몫환에서 $(r+I)(a+I)=1-x+I=1+I$이므로 $a+I$는 단원이다. 고로 $R/I$는 체.
($\Leftarrow$) $R/I$가 체라 하고 $I\subsetneq J\subseteq R$인 이데알 $J$를 잡자.
$a\in J\setminus I$를 택하면 $a+I\ne0+I$이므로 역원 $r+I$가 존재해 $ra-1\in I\subset J$.
$a\in J$이므로 $ra\in J$, 따라서 $1=ra-(ra-1)\in J$, 즉 $J=R$. 고로 $I$는 극대 이데알이다.`,
      },
      {
        title: '정역의 분수체의 보편성',
        statement: M`정역 $D$의 분수체 $Q(D)$와 표준 매장 $j:D\hookrightarrow Q(D)$에 대해, 임의의 체 $F$로의 단사 환 준동형 $\iota:D\hookrightarrow F$는 $\tilde\iota\circ j=\iota$를 만족하는 단사 체 준동형 $\tilde\iota:Q(D)\hookrightarrow F$로 유일하게 확장된다.`,
        proof: M`
- **유일성**: 확장이 존재한다면 임의의 $a/b\in Q(D)$ ($b\ne0$)에 대해 $\tilde\iota(a/b)\tilde\iota(b/1)=\tilde\iota(a/1)=\iota(a)$이고 $\tilde\iota(b/1)=\iota(b)\ne0$ ($\iota$ 단사)이므로 반드시 $\tilde\iota(a/b)=\iota(a)\iota(b)^{-1}$이어야 한다.
- **잘 정의됨과 준동형**: $\tilde\iota(a/b):=\iota(a)\iota(b)^{-1}$로 정의하자. $a/b=c/d$이면 $ad=bc \implies \iota(a)\iota(d)=\iota(b)\iota(c) \implies \iota(a)\iota(b)^{-1}=\iota(c)\iota(d)^{-1}$이므로 잘 정의된다.
  덧셈과 곱셈 보존은 분수 통분 공식과 $\iota$의 준동형성으로 바로 확인되며, $\tilde\iota(a/1)=\iota(a)\iota(1)^{-1}=\iota(a)$이다.
- **단사**: $Q(D)$가 체이므로 $\ker\tilde\iota$는 $\{0\}$ 또는 $Q(D)$인데 $\tilde\iota(1/1)=1_F\ne0$이므로 $\ker\tilde\iota=\{0\}$.`,
      },
      {
        title: '환의 중국인의 나머지 정리 (2개 이데알)',
        statement: M`가환환 $R$의 두 이데알 $I,J$가 $I+J=R$을 만족하면 $I\cap J=IJ$이고 $R/(I\cap J)\cong R/I\times R/J$이다.`,
        proof: M`
$I+J=R$이므로 $x+y=1$인 $x\in I,\ y\in J$가 존재한다.
- **$I\cap J=IJ$**: $IJ\subseteq I\cap J$는 이데알의 흡수 성질로 자명. 반대로 $a\in I\cap J$이면 $a=a\cdot1=ax+ay=xa+ay\in IJ+IJ=IJ$.
- **동형**: 사상 $\varphi:R\to R/I\times R/J$를 $\varphi(r)=(r+I,\ r+J)$로 정의하자.
  환 준동형임은 자명하고 $\ker\varphi=\{r\in R:r\in I\text{ 이고 }r\in J\}=I\cap J$이다.
  **전사**: 임의의 $(a+I,\ b+J)\in R/I\times R/J$에 대해 $r=ay+bx$라 두면
  $$r-a=a(y-1)+bx=-ax+bx\in I, \qquad r-b=ay+b(x-1)=ay-by\in J$$
  이므로 $\varphi(r)=(a+I,\ b+J)$. 제1동형정리에 의해 $R/(I\cap J)\cong R/I\times R/J$이다.`,
      },
      {
        title: '힐베르트 기저 정리',
        statement: M`가환환 $R$이 뇌터환이면 다항식환 $R[x]$도 뇌터환이다.`,
        proof: M`
귀류법으로 $R[x]$에 유한생성이 아닌 이데알 $I$가 존재한다고 가정하자.
$f_1\in I\setminus\{0\}$을 $I$의 영 아닌 원소 중 차수가 최소인 것으로 고르자.
$f_1,\dots,f_k$가 골라졌을 때 $(f_1,\dots,f_k)\subsetneq I$이므로 $I\setminus(f_1,\dots,f_k)$에서 차수가 최소인 다항식 $f_{k+1}$을 택한다.
각 $f_k$의 차수를 $d_k$ ($d_1\le d_2\le\cdots$), 선도계수를 $a_k\in R$이라 하자.
$R$의 이데알 $J=(a_1,a_2,\dots)$는 $R$이 뇌터환이므로 유한생성, 즉 $J=(a_1,\dots,a_m)$인 $m$이 존재한다.
따라서 $a_{m+1}=\sum_{i=1}^m c_i a_i$ ($c_i\in R$)로 쓸 수 있다. 이제
$$g(x)=f_{m+1}(x)-\sum_{i=1}^m c_i x^{d_{m+1}-d_i}f_i(x)$$
를 생각하자. $f_{m+1}\notin(f_1,\dots,f_m)$이므로 $g\in I\setminus(f_1,\dots,f_m)$이다.
그런데 $g$의 $x^{d_{m+1}}$항의 계수는 $a_{m+1}-\sum_{i=1}^m c_i a_i=0$이므로 $\deg g<d_{m+1}$, 이는 $f_{m+1}$의 최소 차수 선택에 모순이다.`,
      },
    ],
    examples: [
      {
        title: M`$\mathbb Z[x]$의 소 이데알과 극대 이데알 사슬`,
        problem: M`$\mathbb Z[x]$에서 이데알 $(0)\subsetneq (x)\subsetneq (2,x)$의 소 이데알 여부와 극대 이데알 여부를 몫환으로 판정하여라.`,
        solution: M`
- **$(0)$**: $\mathbb Z[x]/(0)\cong\mathbb Z[x]$는 정역이지만 체가 아니므로 **소 이데알이지만 극대 이데알 아님**.
- **$(x)$**: 대입 준동형 $\mathrm{ev}_0:\mathbb Z[x]\to\mathbb Z$, $f(x)\mapsto f(0)$은 전사이고 핵이 $(x)$이므로 $\mathbb Z[x]/(x)\cong\mathbb Z$. 정역이지만 체가 아니므로 **소 이데알이지만 극대 이데알 아님**.
- **$(2,x)$**: $\varphi:\mathbb Z[x]\to\mathbb Z_2$, $f(x)\mapsto f(0)\bmod2$는 전사이고 $\ker\varphi=\{f:2\mid f(0)\}=(2,x)$. 따라서 $\mathbb Z[x]/(2,x)\cong\mathbb Z_2$는 체이므로 **극대 이데알**(이자 소 이데알)이다.`,
      },
      {
        title: '환의 중국인의 나머지 정리로 몫환 분해',
        problem: M`환의 CRT를 이용해 (1) $\mathbb Q[x]/(x^3-x)$와 (2) $\mathbb R[x]/(x^3-1)$을 체들의 직적으로 분해하여라.`,
        solution: M`
(1) $x^3-x=x(x-1)(x+1)$. 세 일차식 $x,\ x-1,\ x+1$은 쌍마다 서로소이므로 이데알 $(x),(x-1),(x+1)$은 쌍마다 서로소다. CRT에 의해
$$\mathbb Q[x]/(x^3-x)\cong \mathbb Q[x]/(x)\times \mathbb Q[x]/(x-1)\times \mathbb Q[x]/(x+1)\cong \mathbb Q\times\mathbb Q\times\mathbb Q.$$
(2) $x^3-1=(x-1)(x^2+x+1)$. 두 인수는 $1^2+1+1=3\ne0$으로 서로소다 ($\frac13(x^2+x+1)-\frac13(x+2)(x-1)=1$).
$x^2+x+1$은 $\mathbb R$ 위에서 판별식 $1-4=-3<0$으로 기약이므로 $\mathbb R[x]/(x^2+x+1)\cong\mathbb C$. 따라서
$$\mathbb R[x]/(x^3-1)\cong \mathbb R[x]/(x-1)\times \mathbb R[x]/(x^2+x+1)\cong \mathbb R\times\mathbb C.$$`,
      },
      {
        title: M`가우스 정수환의 몫환 $\mathbb Z[i]/(2+i)$`,
        problem: M`$\mathbb Z[i]/(2+i)\cong\mathbb Z_5$임을 제1동형정리로 보이고, $(2+i)$가 $\mathbb Z[i]$의 극대 이데알임을 확인하여라.`,
        solution: M`
준동형 $\varphi:\mathbb Z\to\mathbb Z[i]/(2+i)$를 $\varphi(n)=n+(2+i)$로 두자.
몫환에서 $2+i\equiv0$, 즉 $i\equiv-2$이므로 임의의 $a+bi\equiv a-2b\in\operatorname{im}\varphi$: $\varphi$는 전사다.
이제 $n\in\ker\varphi \iff n=(2+i)(a+bi)=(2a-b)+(a+2b)i$ ($a,b\in\mathbb Z$).
허수부 $a+2b=0$에서 $a=-2b$, 대입하면 $n=-5b\in5\mathbb Z$. 반대로 $5=(2+i)(2-i)\in(2+i)$이므로 $\ker\varphi=5\mathbb Z$.
제1동형정리에 의해 $\mathbb Z[i]/(2+i)\cong\mathbb Z/5\mathbb Z=\mathbb Z_5$. $\mathbb Z_5$는 체이므로 $(2+i)$는 극대 이데알이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$\mathbb Z_{12}$의 이데알, 소 이데알, 극대 이데알`,
        problem: M`환 $\mathbb Z_{12}$의 모든 이데알을 구하고, 이 중 소 이데알과 극대 이데알을 모두 찾아라.`,
        answer: M`이데알: $(1),(2),(3),(4),(6),(0)$. 소 이데알 = 극대 이데알: $(2),(3)$`,
        solution: M`
대응정리에 의해 $\mathbb Z/12\mathbb Z$의 이데알은 $12\mathbb Z$를 포함하는 $\mathbb Z$의 이데알 $d\mathbb Z$ ($d\mid12$), 즉 $(1),(2),(3),(4),(6),(0)$의 $6$개다.
제3동형정리에 의해 $\mathbb Z_{12}/(d)\cong\mathbb Z_d$.
$\mathbb Z_d$가 정역(또는 체)이 되는 것은 $d$가 소수일 때뿐이므로, 소 이데알이자 극대 이데알은 $(2)$와 $(3)$뿐이다.`,
      },
      {
        difficulty: 1,
        title: M`$\mathbb Z[x]/(x^2+1)\cong\mathbb Z[i]$`,
        problem: M`$\mathbb Z[x]/(x^2+1)\cong\mathbb Z[i]$임을 제1동형정리로 보이고, 이데알 $(x^2+1)\subset\mathbb Z[x]$가 소 이데알인지, 극대 이데알인지 판정하여라.`,
        answer: M`소 이데알이지만 극대 이데알은 아니다`,
        solution: M`
대입 준동형 $\varphi:\mathbb Z[x]\to\mathbb Z[i]$, $\varphi(f)=f(i)$를 생각하자. $a+bx\mapsto a+bi$이므로 전사다.
임의의 $f\in\mathbb Z[x]$를 모닉 다항식 $x^2+1$로 나누면 $\mathbb Z[x]$ 안에서 $f(x)=(x^2+1)q(x)+(a+bx)$ ($a,b\in\mathbb Z$).
$f(i)=a+bi=0 \iff a=b=0 \iff f\in(x^2+1)$. 따라서 $\ker\varphi=(x^2+1)$이고 $\mathbb Z[x]/(x^2+1)\cong\mathbb Z[i]$.
$\mathbb Z[i]\subset\mathbb C$는 정역이지만 체가 아니므로($2^{-1}\notin\mathbb Z[i]$) $(x^2+1)$은 소 이데알이지만 극대 이데알이 아니다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '체의 이데알과 준동형의 단사성',
        problem: M`체 $F$의 이데알은 $\{0\}$과 $F$뿐임을 증명하고, 이를 이용해 체 $F$에서 영이 아닌 환 $S$ ($1_S\ne0_S$)로 가는 모든 환 준동형 $\varphi:F\to S$ ($\varphi(1_F)=1_S$)는 단사임을 보여라.`,
        solution: M`
$I\trianglelefteq F$가 $0$이 아닌 원소 $a\in I$를 포함한다고 하자. $F$가 체이므로 $a^{-1}\in F$이고, 이데알의 흡수 성질로 $1=a^{-1}a\in I$. 따라서 임의의 $x\in F$에 대해 $x=x\cdot1\in I$, 즉 $I=F$.
이제 $\varphi:F\to S$의 핵 $\ker\varphi$는 $F$의 이데알이므로 $\{0\}$ 또는 $F$다. 그런데 $\varphi(1_F)=1_S\ne0_S$이므로 $1_F\notin\ker\varphi$, 따라서 $\ker\varphi=\{0\}$이고 $\varphi$는 단사다.`,
      },
      {
        difficulty: 1,
        title: '이데알의 합, 교집합, 곱 계산',
        problem: M`$\mathbb Z$의 두 이데알 $I=(6)$, $J=(15)$에 대해 $I+J$, $I\cap J$, $IJ$를 각각 주이데알 $(d)$ 꼴로 나타내어라.`,
        answer: M`$I+J=(3)$, $I\cap J=(30)$, $IJ=(90)$`,
        solution: M`
$\mathbb Z$에서 $(a)+(b)=(\gcd(a,b))$, $(a)\cap(b)=(\operatorname{lcm}(a,b))$, $(a)(b)=(ab)$이다.
- $I+J=(\gcd(6,15))=(3)$
- $I\cap J=(\operatorname{lcm}(6,15))=(30)$
- $IJ=(6\cdot15)=(90)$.
($I+J=(3)\ne\mathbb Z$이므로 $I\cap J\ne IJ$임에 주목하자.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '유한 가환환에서는 소 이데알 = 극대 이데알',
        problem: M`원소가 유한 개인 가환환 $R$ ($1\ne0$)에서는 모든 소 이데알이 극대 이데알임을 증명하여라.`,
        hint: M`$R/P$는 원소가 유한 개인 정역이다.`,
        solution: M`
$P$가 $R$의 소 이데알이면 몫환 $R/P$는 정역이다.
또한 $R$이 유한하므로 $R/P$도 유한 정역이다.
모든 유한 정역은 체이므로 $R/P$는 체이며, 따라서 $P$는 극대 이데알이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '환의 제3동형정리',
        problem: M`환 $R$의 두 이데알 $I\subseteq J\subseteq R$에 대해 $J/I$가 $R/I$의 이데알이고 $(R/I)/(J/I)\cong R/J$임을 증명하여라.`,
        solution: M`
사상 $\psi:R/I\to R/J$를 $\psi(r+I)=r+J$로 정의하자.
- **잘 정의됨**: $r_1+I=r_2+I \implies r_1-r_2\in I\subseteq J \implies r_1+J=r_2+J$.
- **환 준동형·전사**: 덧셈·곱셈 보존은 잉여류 연산 정의로부터 바로 성립하고, 임의의 $r+J=\psi(r+I)$이므로 전사다.
- **핵**: $\ker\psi=\{r+I:r+J=0+J\}=\{r+I:r\in J\}=J/I$.
환의 제1동형정리에 의해 $J/I\trianglelefteq R/I$이고 $(R/I)/(J/I)\cong R/J$이다.`,
      },
      {
        difficulty: 2,
        title: M`$\mathbb R[x]/(x^4-1)$의 분해`,
        problem: M`환의 중국인의 나머지 정리를 이용해 $\mathbb R[x]/(x^4-1)$을 체들의 직적으로 분해하고, 이 몫환의 영인자와 멱등원($e^2=e$)의 개수를 구하여라.`,
        hint: M`$x^4-1=(x-1)(x+1)(x^2+1)$의 세 인수가 쌍마다 서로소임을 확인하자.`,
        answer: M`$\mathbb R\times\mathbb R\times\mathbb C$, 멱등원 $2^3=8$개`,
        solution: M`
$x^4-1=(x-1)(x+1)(x^2+1)$. 세 다항식은 쌍마다 공통 복소근이 없어 $\mathbb R[x]$에서 쌍마다 서로소이므로 CRT에 의해
$$\mathbb R[x]/(x^4-1)\cong \mathbb R[x]/(x-1)\times\mathbb R[x]/(x+1)\times\mathbb R[x]/(x^2+1)\cong \mathbb R\times\mathbb R\times\mathbb C.$$
영인자는 적어도 한 성분이 $0$이면서 전체가 $(0,0,0)$은 아닌 원소들이다.
체에서 $e^2=e$의 해는 $0,1$뿐이므로 $\mathbb R\times\mathbb R\times\mathbb C$의 멱등원은 $(e_1,e_2,e_3)\in\{0,1\}^3$의 총 $2^3=8$개다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '멱영근기(Nilradical)와 소 이데알',
        problem: M`가환환 $R$의 멱영원 전체의 집합 $N(R)=\{a\in R:\exists n\ge1,\ a^n=0\}$이 $R$의 이데알이며, $R$의 모든 소 이데알 $P$에 대해 $N(R)\subseteq P$임을 증명하여라.`,
        hint: M`$a^n=0,b^m=0$이면 $(a+b)^{n+m}$을 이항정리로 전개하자.`,
        solution: M`
- **이데알**: $0^1=0\in N(R)$. $a^n=0,\ b^m=0$이면 이항정리로
$$(a-b)^{n+m}=\sum_{k=0}^{n+m}\binom{n+m}{k}a^k(-b)^{n+m-k}=0$$
(각 항에서 $k\ge n$이거나 $n+m-k\ge m$이므로 $a^k=0$ 또는 $b^{n+m-k}=0$).
또 임의의 $r\in R$에 대해 $(ra)^n=r^n a^n=0$이므로 $ra\in N(R)$. 고로 $N(R)$은 이데알이다.
- **$N(R)\subseteq P$**: $a\in N(R)$이면 $a^n=0\in P$ ($n\ge1$). $P$가 소 이데알이므로 $a^n\in P\implies a\in P$ (귀납법). 따라서 $N(R)\subseteq\bigcap_{P\text{ prime}}P$. (실제로 등호가 성립한다.)`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$\mathbb Z[x]$의 비주이데알 $(2,x)$`,
        problem: M`$\mathbb Z[x]$의 이데알 $I=(2,x)$는 어떤 단일 다항식으로도 생성될 수 없음(주이데알이 아님)을 증명하여라.`,
        hint: M`$I=(d(x))$라 가정하면 $d(x)\mid 2$이고 $d(x)\mid x$여야 한다.`,
        solution: M`
$I=(d(x))$인 $d(x)\in\mathbb Z[x]$가 존재한다고 가정하자.
$2\in I$이므로 $2=d(x)q(x)$이고 차수 비교로 $\deg d=0$, 즉 $d(x)=c\in\mathbb Z$이며 $c\mid2$, 고로 $c\in\{\pm1,\pm2\}$.
- $c=\pm1$이면 $1\in I=(2,x)$, 즉 $1=2f(x)+xg(x)$. $x=0$을 대입하면 $1=2f(0)$, 모순.
- $c=\pm2$이면 $x\in(2)$, 즉 $x=2h(x)$인데 좌변 $x$의 계수 $1$이 짝수가 아니므로 모순.
따라서 $(2,x)$는 주이데알이 아니다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '소 이데알의 역상과 극대 이데알 반례',
        problem: M`가환환 준동형 $\varphi:R\to S$ ($\varphi(1_R)=1_S$)에 대해 (1) $Q$가 $S$의 소 이데알이면 $\varphi^{-1}(Q)$가 $R$의 소 이데알임을 증명하고, (2) $Q$가 $S$의 극대 이데알일 때 $\varphi^{-1}(Q)$가 극대 이데알이 아닌 반례를 제시하여라.`,
        solution: M`
(1) $1_R\in\varphi^{-1}(Q)$이면 $1_S=\varphi(1_R)\in Q$가 되어 $Q\subsetneq S$에 모순이므로 $\varphi^{-1}(Q)\subsetneq R$.
$ab\in\varphi^{-1}(Q)$이면 $\varphi(a)\varphi(b)=\varphi(ab)\in Q$. $Q$가 소 이데알이므로 $\varphi(a)\in Q$ 또는 $\varphi(b)\in Q$, 즉 $a\in\varphi^{-1}(Q)$ 또는 $b\in\varphi^{-1}(Q)$. 따라서 $\varphi^{-1}(Q)$는 소 이데알이다.
(또는 합성 $R\xrightarrow{\varphi}S\to S/Q$의 핵이 $\varphi^{-1}(Q)$이므로 $R/\varphi^{-1}(Q)\hookrightarrow S/Q$는 정역의 부분환, 즉 정역이다.)

(2) **반례**: 포함 사상 $\iota:\mathbb Z\hookrightarrow\mathbb Q$와 $\mathbb Q$의 극대 이데알 $Q=(0)$을 잡자. $\iota^{-1}((0))=(0)\subset\mathbb Z$는 소 이데알이지만 극대 이데알이 아니다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '뇌터환의 동치조건 (ACC ⟺ 모든 이데알 유한생성)',
        problem: M`가환환 $R$의 모든 이데알이 유한생성일 필요충분조건은, $R$의 모든 이데알 오름사슬 $I_1\subseteq I_2\subseteq\cdots$에 대해 $I_n=I_{n+1}=\cdots$인 $n$이 존재하는 것(ACC)임을 증명하여라.`,
        solution: M`
($\Rightarrow$) 오름사슬 $I_1\subseteq I_2\subseteq\cdots$가 주어지면 합집합 $I=\bigcup_{k=1}^\infty I_k$는 $R$의 이데알이다.
가정에 의해 $I=(a_1,\dots,a_m)$은 유한생성이다. 각 $a_j\in I_{k_j}$인 $k_j$가 존재하므로 $n=\max(k_1,\dots,k_m)$이라 두면 모든 $a_j\in I_n$.
따라서 $I=(a_1,\dots,a_m)\subseteq I_n\subseteq I_{n+1}\subseteq\cdots\subseteq I$, 즉 $k\ge n$이면 $I_k=I_n$.
($\Leftarrow$) 유한생성이 아닌 이데알 $I$가 존재한다고 가정하자. $a_1\in I$를 고르면 $(a_1)\subsetneq I$이므로 $a_2\in I\setminus(a_1)$을 고를 수 있다.
귀납적으로 $a_{k+1}\in I\setminus(a_1,\dots,a_k)$를 고르면 엄격히 증가하는 무한 오름사슬 $(a_1)\subsetneq(a_1,a_2)\subsetneq\cdots$이 생겨 ACC에 모순이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: '다변수 나눗셈의 순서 의존성과 Gröbner 기저',
        problem: M`$\mathbb Q[x,y]$에서 사전식 순서 $x>y$를 쓰고 $I=(g_1,g_2)$, $g_1=xy-1$, $g_2=y^2-1$이라 하자. (1) $f=xy^2-x\in I$를 순서 $(g_1,g_2)$로 나눈 나머지와 $(g_2,g_1)$로 나눈 나머지가 다름을 확인하고, (2) $S$-다항식 $S(g_1,g_2)=y g_1-x g_2$를 추가해 $I$의 기약 Gröbner 기저 $\{x-y,\ y^2-1\}$를 구하여라.`,
        hint: M`$\operatorname{LT}(g_1)=xy$, $\operatorname{LT}(g_2)=y^2$. $S$-다항식은 두 선도항의 최소공배수 $xy^2$을 소거한다.`,
        solution: M`
(1) $\operatorname{LT}(g_1)=xy$, $\operatorname{LT}(g_2)=y^2$, $\operatorname{LT}(f)=xy^2$.
- **순서 $(g_1,g_2)$**: $xy\mid xy^2$이므로 $f-y g_1=(xy^2-x)-(xy^2-y)=-x+y$. $-x$와 $y$ 모두 $xy,y^2$로 안 나뉘므로 나머지 **$r_1=-x+y\ne0$** ($f\in I$인데도 $0$이 안 나옴!).
- **순서 $(g_2,g_1)$**: $y^2\mid xy^2$이므로 $f-x g_2=(xy^2-x)-(xy^2-x)=0$, 나머지 **$r_2=0$**.

(2) $S(g_1,g_2)=y(xy-1)-x(y^2-1)=x-y\in I$.
$g_3=x-y$를 추가하면 $g_1=xy-1=y(x-y)+(y^2-1)=y g_3+g_2$이므로 $g_1$은 중복되어 제거된다.
남은 집합 $G=\{x-y,\ y^2-1\}$의 선도항은 $x$와 $y^2$로 서로소이며 $S(x-y,y^2-1)=y^2(x-y)-x(y^2-1)=x-y^3=(x-y)-y(y^2-1)$이 나머지 $0$으로 환원된다.
따라서 $G=\{x-y,\ y^2-1\}$은 $I$의 기약 Gröbner 기저이며, $G$로 $f=xy^2-x$를 어느 순서로 나누어도 나머지가 $0$이 된다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 다항식환과 유일인수분해정역 (ED·PID·UFD)
  // ==================================================================
  {
    id: 'u-ufd',
    title: '다항식환과 유일인수분해정역 (ED·PID·UFD)',
    summary: M`체 위 다항식환 $F[x]$의 나눗셈 알고리즘과 PID 성질, 기약다항식 판정(근 판정·mod $p$·Gauss 보조정리·Eisenstein), 기약원 vs 소원, $\mathrm{ED}\subsetneq\mathrm{PID}\subsetneq\mathrm{UFD}\subsetneq\mathrm{ID}$ 계층과 반례, 가우스 정수환 $\mathbb Z[i]$와 페르마 두 제곱수 정리.`,
    easy: M`정수에서 성립하는 "유일 소인수분해"가 다른 환에서도 성립할까? 이 질문에 답하는 것이 **ED·PID·UFD** 3단계 계단이다.
- **$F[x]$는 정수 $\mathbb Z$의 쌍둥이**: 계수가 체이면 다항식에도 나눗셈 알고리즘이 성립해 최대공약수, 베주 항등식, 기약다항식 유일분해가 모두 작동한다.
- **기약다항식 판별 도구**: 2·3차는 근이 있는지 확인, 고차는 $\bmod p$ 환원이나 **Eisenstein 판정법**이 특효약이다.
- **ED ⊂ PID ⊂ UFD ⊂ ID**: 나눗셈이 되는 정역(ED)은 모든 이데알이 한 원소로 생성되고(PID), 그러면 소인수분해가 유일하다(UFD). 하지만 $\mathbb Z[x]$는 UFD인데 PID가 아니고, $\mathbb Z[\sqrt{-5}]$에서는 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$로 유일분해 자체가 깨진다.
- **가우스 정수 $\mathbb Z[i]$**: $\mathbb Z[i]$는 나눗셈이 되는 ED이므로, 여기서의 소인수분해를 쓰면 "$4k+1$ 꼴 소수는 두 제곱수의 합"이라는 페르마의 정리가 명쾌하게 풀린다.`,
    concept: M`
**체 위 다항식환 $F[x]$.** $F$가 체일 때:
- **나눗셈 알고리즘**: 임의의 $f,g\in F[x]$ ($g\ne0$)에 대해 $f=gq+r$ ($r=0$ 또는 $\deg r<\deg g$)인 $q,r\in F[x]$가 유일하게 존재.
- **인수 정리와 근의 개수**: $f(a)=0\iff (x-a)\mid f(x)$. 정역 위에서 차수 $n$인 다항식은 최대 $n$개의 근을 가진다.
- $F[x]$는 유클리드 정역(따라서 PID, UFD)이며, 기약다항식 $p(x)$에 대해 $F[x]/(p(x))$는 체다.

**기약다항식 판정법.**
1. **2·3차 근 판정**: $F[x]$의 $2$차·$3$차 다항식이 기약 $\iff$ $F$ 안에 근이 없다.
2. **유리근 정리**: $f(x)=\sum_{i=0}^n a_i x^i\in\mathbb Z[x]$의 기약분수 유리근 $r/s$는 $r\mid a_0,\ s\mid a_n$.
3. **Gauss 보조정리**: 계수의 최대공약수(내용 $c(f)$)가 $1$인 원시다항식 두 개의 곱은 원시다항식이다.
   - 따름: $f\in\mathbb Z[x]$가 $\mathbb Q[x]$에서 가약 $\iff$ $\mathbb Z[x]$에서 낮은 차수 두 다항식의 곱으로 가약.
4. **$\bmod p$ 환원 판정**: $f\in\mathbb Z[x]$의 최고차 계수가 소수 $p$로 안 나뉘고, 계수를 $\bmod p$한 $\bar f\in\mathbb F_p[x]$가 기약이면 $f$는 $\mathbb Q[x]$에서 기약이다.
5. **Eisenstein 기약판정법**: $f(x)=\sum_{i=0}^n a_i x^i\in\mathbb Z[x]$에 대해 소수 $p$가 $p\nmid a_n$, $p\mid a_i$ ($0\le i<n$), $p^2\nmid a_0$을 만족하면 $f$는 $\mathbb Q[x]$에서 기약이다. (원분다항식 $\Phi_p(x)=x^{p-1}+\cdots+1$은 $x=y+1$ 치환 후 적용.)

**정역에서의 분해 이론.** 정역 $D$의 영 아닌 비단원 $p\in D$에 대해:
- **동반원(Associate)**: $a=ub$ ($u\in D^\times$).
- **기약원(Irreducible)**: $p=ab\implies a\in D^\times$ 또는 $b\in D^\times$.
- **소원(Prime)**: $p\mid ab\implies p\mid a$ 또는 $p\mid b$ ($\iff (p)$가 소 이데알).
- 임의의 정역에서 **소원 $\implies$ 기약원**이지만 역은 일반적으로 거짓이다(예: $\mathbb Z[\sqrt{-5}]$의 $2$). **UFD에서는 소원 $\iff$ 기약원**이다.

**정역의 계층 구조: $\text{Field}\subsetneq\text{ED}\subsetneq\text{PID}\subsetneq\text{UFD}\subsetneq\text{ID}$.**
- **유클리드 정역(ED)**: 노름 $\nu:D\setminus\{0\}\to\mathbb Z_{\ge0}$이 있어 $a=bq+r$ ($r=0$ 또는 $\nu(r)<\nu(b)$)이 성립. 예: $\mathbb Z$, $F[x]$, $\mathbb Z[i]$.
- **주이데알정역(PID)**: 모든 이데알이 $(a)$ 꼴인 정역. PID에서는 영이 아닌 모든 소 이데알이 극대 이데알이며, $\gcd(a,b)=ax+by$가 성립한다.
- **유일인수분해정역(UFD)**: 영도 단원도 아닌 모든 원소가 기약원의 곱으로(순서·동반원 무시) 유일하게 분해되는 정역. (Gauss 정리: $D$가 UFD $\implies D[x]$도 UFD.)

| 포함 관계 | 엄격한 반례 (큰 쪽에는 속하나 작은 쪽은 아님) | 이유 |
| --- | --- | --- |
| $\mathrm{ID}\setminus\mathrm{UFD}$ | $\mathbb Z[\sqrt{-5}]$ | $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 두 가지 비동반 기약분해 |
| $\mathrm{UFD}\setminus\mathrm{PID}$ | $\mathbb Z[x]$, $F[x,y]$ | $(2,x)\subset\mathbb Z[x]$, $(x,y)\subset F[x,y]$가 주이데알 아님 |
| $\mathrm{PID}\setminus\mathrm{ED}$ | $\mathbb Z[\frac{1+\sqrt{-19}}{2}]$ | PID이나 유클리드 노름이 존재하지 않음 |

**가우스 정수환 $\mathbb Z[i]$와 페르마 두 제곱수 정리.** $\mathbb Z[i]=\{a+bi:a,b\in\mathbb Z\}$는 노름 $N(a+bi)=a^2+b^2$에 대해 **ED**(따라서 PID, UFD)이며 단원은 $\{\pm1,\pm i\}$다. 홀소수 $p$에 대해:
$$p=a^2+b^2\ (a,b\in\mathbb Z) \iff p\text{는 }\mathbb Z[i]\text{에서 가약} \iff x^2\equiv-1\pmod p\text{ 해 존재} \iff p\equiv1\pmod4.$$
`,
    proofs: [
      {
        title: 'ED ⟹ PID, 그리고 PID에서 기약원 ⟺ 소원',
        statement: M`(1) 모든 유클리드 정역(ED)은 주이데알정역(PID)이다. (2) PID에서 영 아닌 비단원 $p$가 기약원이면 $(p)$는 극대 이데알이고 $p$는 소원이다.`,
        proof: M`
(1) $D$가 노름 $\nu$를 가진 ED이고 $I\trianglelefteq D$가 영 아닌 이데알이라 하자.
정렬성에 의해 $I\setminus\{0\}$에서 $\nu(d)$가 최소인 원소 $d\in I$를 택하자.
임의의 $a\in I$에 대해 $a=dq+r$ ($r=0$ 또는 $\nu(r)<\nu(d)$)로 쓸 수 있다.
$r=a-dq\in I$인데 $\nu(d)$의 최소성에 의해 $\nu(r)<\nu(d)$일 수 없으므로 $r=0$, 즉 $a=dq\in(d)$. 따라서 $I=(d)$.

(2) $D$가 PID이고 $p$가 기약원이라 하자. $(p)\subseteq I\subseteq D$인 이데알 $I=(a)$를 잡자.
$p\in(a)$이므로 $p=ab$ ($b\in D$). $p$가 기약원이므로 $a\in D^\times$ (그러면 $I=D$) 또는 $b\in D^\times$ (그러면 $a=b^{-1}p\in(p)$, 즉 $I=(p)$).
따라서 $(p)$는 극대 이데알이다. 극대 이데알은 소 이데알이므로 $p$는 소원이다.`,
      },
      {
        title: 'Gauss 보조정리와 Eisenstein 기약판정법',
        statement: M`(1) 원시다항식 $g,h\in\mathbb Z[x]$의 곱 $gh$는 원시다항식이다. (2) $f(x)=\sum_{i=0}^n a_i x^i\in\mathbb Z[x]$가 소수 $p$에 대해 $p\nmid a_n$, $p\mid a_i$ ($i<n$), $p^2\nmid a_0$을 만족하면 $f$는 $\mathbb Q[x]$에서 기약이다.`,
        proof: M`
(1) $gh$가 원시가 아니라면 모든 계수를 나누는 소수 $p$가 존재한다.
환 준동형 $\mathbb Z[x]\to\mathbb F_p[x]$ ($f\mapsto\bar f$)을 적용하면 $\bar g\bar h=\overline{gh}=0$.
그런데 $\mathbb F_p$는 체이므로 $\mathbb F_p[x]$는 정역이다. 따라서 $\bar g=0$ 또는 $\bar h=0$, 즉 $p$가 $g$ 또는 $h$의 모든 계수를 나누므로 원시성에 모순이다.
(이로써 $f\in\mathbb Z[x]$가 $\mathbb Q[x]$에서 가약이면 분모와 내용을 정리해 $\mathbb Z[x]$에서도 낮은 차수의 곱 $f=gh$로 분해된다.)

(2) $f$가 $\mathbb Q[x]$에서 가약이라 가정하면 (1)의 따름정리에 의해 $\mathbb Z[x]$에서 $f=gh$ ($\deg g=r\ge1,\ \deg h=s\ge1,\ r+s=n$)로 쓸 수 있다.
$\bmod p$로 환원하면 $p\mid a_i$ ($i<n$)이므로 $\mathbb F_p[x]$에서 $\bar a_n x^n=\bar f(x)=\bar g(x)\bar h(x)$ ($\bar a_n\ne0$).
$\mathbb F_p[x]$는 UFD이므로 $\bar g(x)=\bar b x^r$, $\bar h(x)=\bar c x^s$ 꼴이어야 한다.
$r,s\ge1$이므로 $\bar g(0)=0,\ \bar h(0)=0$, 즉 $g$와 $h$의 상수항 $b_0,c_0$이 모두 $p$의 배수다.
그러면 $a_0=b_0c_0$이 $p^2$의 배수가 되어 $p^2\nmid a_0$에 모순이다.`,
      },
      {
        title: M`가우스 정수환 $\mathbb Z[i]$는 유클리드 정역이다`,
        statement: M`노름 $N(a+bi)=a^2+b^2$에 대해 $\mathbb Z[i]$는 유클리드 정역이다.`,
        proof: M`
임의의 $\alpha,\beta\in\mathbb Z[i]$ ($\beta\ne0$)가 주어졌다고 하자.
복소수체 $\mathbb C$에서 몫 $\frac{\alpha}{\beta}=\frac{\alpha\bar\beta}{N(\beta)}=u+vi$ ($u,v\in\mathbb Q$)를 계산한다.
$u,v$에 가장 가까운 정수 $m,n\in\mathbb Z$를 각각 선택하면 $|u-m|\le\frac12$, $|v-n|\le\frac12$이다.
이제 $q=m+ni\in\mathbb Z[i]$, $r=\alpha-\beta q\in\mathbb Z[i]$라 두자.
그러면 $r=\beta\left(\frac{\alpha}{\beta}-q\right)=\beta\big((u-m)+(v-n)i\big)$이고 노름의 승법성에 의해
$$N(r)=N(\beta)\big((u-m)^2+(v-n)^2\big)\le N(\beta)\left(\frac14+\frac14\right)=\frac12 N(\beta)<N(\beta).$$
따라서 나눗셈 알고리즘이 성립하며 $\mathbb Z[i]$는 ED이다.`,
      },
      {
        title: '페르마 두 제곱수 정리',
        statement: M`홀소수 $p$가 두 정수의 제곱합 $p=a^2+b^2$으로 표현될 필요충분조건은 $p\equiv1\pmod4$이다.`,
        proof: M`
($\Rightarrow$) 제곱수는 $\bmod4$로 $0$ 또는 $1$뿐이므로 $a^2+b^2\equiv 0,1,2\pmod4$. 홀소수 $p$는 $p\equiv1\pmod4$일 수밖에 없다.
($\Leftarrow$) $p\equiv1\pmod4$라 하자. $p-1=4k$이므로 윌슨 정리에 의해
$$-1\equiv(p-1)!=\prod_{j=1}^{2k}j\cdot\prod_{j=1}^{2k}(p-j)\equiv(-1)^{2k}\big((2k)!\big)^2=\big((2k)!\big)^2\pmod p.$$
즉 $m=(2k)!$에 대해 $p\mid(m^2+1)=(m+i)(m-i)$ ($\mathbb Z[i]$에서).
만약 $p$가 $\mathbb Z[i]$에서 기약원이라면 $\mathbb Z[i]$가 UFD이므로 $p$는 소원이고 $p\mid(m+i)$ 또는 $p\mid(m-i)$여야 한다.
그러나 $\frac{m\pm i}{p}=\frac mp\pm\frac1p i\notin\mathbb Z[i]$이므로 모순이다.
따라서 $p$는 $\mathbb Z[i]$에서 가약이며 $p=\alpha\beta$ ($\alpha,\beta\notin\mathbb Z[i]^\times$, 즉 $N(\alpha),N(\beta)>1$)로 분해된다.
노름을 취하면 $p^2=N(p)=N(\alpha)N(\beta)$이고 $p$는 소수이므로 $N(\alpha)=p$. $\alpha=a+bi$라 쓰면 $a^2+b^2=p$이다.`,
      },
    ],
    examples: [
      {
        title: '원분다항식과 mod 2 환원으로 기약성 판정',
        problem: M`(1) 소수 $p$에 대해 $\Phi_p(x)=x^{p-1}+x^{p-2}+\cdots+x+1$이 $\mathbb Q[x]$에서 기약임을 보이고, (2) $f(x)=x^4+x+1\in\mathbb Q[x]$가 기약임을 보여라.`,
        solution: M`
(1) $\Phi_p(x)=\frac{x^p-1}{x-1}$에 $x=y+1$을 대입하자(평행이동은 기약성을 보존한다):
$$\Phi_p(y+1)=\frac{(y+1)^p-1}{y}=\sum_{k=1}^p\binom pk y^{k-1}=y^{p-1}+\binom p{p-1}y^{p-2}+\cdots+\binom p2 y+p.$$
$1\le k\le p-1$일 때 $p\mid\binom pk$이고, 최고차 계수는 $1$ ($p\nmid1$), 상수항은 $p$ ($p^2\nmid p$)이므로 Eisenstein 판정법에 의해 기약이다.

(2) $f(x)=x^4+x+1$을 $\bmod2$로 환원한 $\bar f(x)=x^4+x+1\in\mathbb F_2[x]$를 보자.
- $\bar f(0)=1$, $\bar f(1)=1$이므로 $1$차 인수가 없다.
- $\mathbb F_2[x]$의 유일한 $2$차 기약다항식은 $x^2+x+1$인데 $(x^2+x+1)^2=x^4+x^2+1\ne x^4+x+1$이므로 $2$차 인수들의 곱도 아니다.
따라서 $\bar f$는 $\mathbb F_2[x]$에서 기약이고, $\bmod2$ 환원 판정법에 의해 $f$는 $\mathbb Q[x]$에서 기약이다.`,
      },
      {
        title: M`$\mathbb Z[\sqrt{-5}]$는 UFD가 아니다`,
        problem: M`정역 $R=\mathbb Z[\sqrt{-5}]$에서 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$의 네 인수가 모두 기약원이며, $2$가 $1\pm\sqrt{-5}$의 동반원이 아님을 노름으로 확인하여라.`,
        solution: M`
노름 $N(a+b\sqrt{-5})=a^2+5b^2$은 승법적($N(\alpha\beta)=N(\alpha)N(\beta)$)이다.
단원은 $N(\alpha)=1 \iff a^2+5b^2=1 \iff \alpha=\pm1$뿐이다.
각 인수의 노름은 $N(2)=4$, $N(3)=9$, $N(1\pm\sqrt{-5})=6$이다.
만약 $2,3,1\pm\sqrt{-5}$ 중 어느 하나가 비단원 둘의 곱 $\alpha\beta$라면 $N(\alpha)\in\{2,3\}$이어야 한다.
그러나 $a^2+5b^2=2$와 $a^2+5b^2=3$은 정수해가 없다($b=0$이면 $a^2=2,3$ 불가, $|b|\ge1$이면 $\ge5$).
따라서 네 원소 모두 기약원이다. 또한 $N(2)=4\ne 6=N(1\pm\sqrt{-5})$이므로 $2$는 $1\pm\sqrt{-5}$와 동반원이 아니다.
(이는 또한 $2$가 기약원이면서 소원이 아님을 보여준다: $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$이지만 $2\nmid(1\pm\sqrt{-5})$.)`,
      },
      {
        title: M`$\mathbb Z[i]$에서의 유클리드 호제법`,
        problem: M`가우스 정수환 $\mathbb Z[i]$에서 $\gcd(11+3i,\ 1+8i)$를 유클리드 호제법으로 구하여라.`,
        solution: M`
$N(11+3i)=130$, $N(1+8i)=65$.
1. $\dfrac{11+3i}{1+8i}=\dfrac{(11+3i)(1-8i)}{65}=\dfrac{35-85i}{65}=\dfrac{7-17i}{13}\approx 0.54-1.31i$.
   가장 가까운 가우스 정수 $q_1=1-i$를 잡으면
   $$r_1=(11+3i)-(1-i)(1+8i)=(11+3i)-(9+7i)=2-4i \quad (N(r_1)=20<65).$$
2. $\dfrac{1+8i}{2-4i}=\dfrac{(1+8i)(2+4i)}{20}=\dfrac{-30+20i}{20}=-1.5+i$.
   $q_2=-1+i$를 잡으면
   $$r_2=(1+8i)-(-1+i)(2-4i)=(1+8i)-(2+6i)=-1+2i \quad (N(r_2)=5<20).$$
3. $2-4i=-2(-1+2i)+0$.

따라서 $\gcd(11+3i,\ 1+8i)=-1+2i$ (동반원인 $2+i,\ 1-2i,\ -2-i$도 모두 최대공약수다).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$\mathbb Z_3[x]$에서 3차 다항식의 기약성`,
        problem: M`$\mathbb Z_3[x]$에서 $f(x)=x^3+2x+1$과 $g(x)=x^3+x+1$의 기약성을 판정하고, 가약이면 인수분해하여라.`,
        answer: M`$f(x)$는 기약, $g(x)=(x+2)(x^2+x+2)$ (가약)`,
        solution: M`
$3$차 다항식은 근이 없을 때 기약이다.
- $f(0)=1$, $f(1)=1+2+1\equiv1$, $f(2)=8+4+1\equiv1\pmod3$. 근이 없으므로 **$f$는 기약**.
- $g(1)=1+1+1\equiv0\pmod3$이므로 $(x-1)=(x+2)$로 나누어진다. 나눗셈하면 $g(x)=(x+2)(x^2+x+2)$.`,
      },
      {
        difficulty: 1,
        title: 'Eisenstein 기약판정법 적용',
        problem: M`$f(x)=2x^5-9x^3+15x-6$이 $\mathbb Q[x]$에서 기약임을 보여라.`,
        solution: M`
소수 $p=3$에 대해 최고차 계수 $a_5=2$는 $3\nmid2$, 나머지 계수 $0,-9,0,15,-6$은 모두 $3$의 배수이며, 상수항 $a_0=-6$은 $3^2=9\nmid(-6)$이다.
Eisenstein 기약판정법에 의해 $f(x)$는 $\mathbb Q[x]$에서 기약이다.`,
      },
      {
        difficulty: 1,
        title: M`$\mathbb Z_2[x]$의 저차 기약다항식 목록`,
        problem: M`$\mathbb Z_2[x]$에서 차수가 $2$인 기약다항식과 차수가 $3$인 기약다항식을 모두 구하여라.`,
        answer: M`$2$차: $x^2+x+1$ ($1$개), $3$차: $x^3+x+1,\ x^3+x^2+1$ ($2$개)`,
        solution: M`
$2,3$차 다항식이 $\mathbb Z_2$에 근이 없으려면 $f(0)=1$ (상수항 $1$)이고 $f(1)=1$ (계수가 $1$인 항의 개수가 홀수)이어야 한다.
- **$2$차**: $x^2+ax+1$에서 항 개수가 홀수($3$개)가 되려면 $a=1$, 즉 $x^2+x+1$뿐.
- **$3$차**: $x^3+ax^2+bx+1$에서 $1+a+b+1\equiv1\pmod2 \iff a+b=1$, 즉 $(a,b)=(0,1)$ 또는 $(1,0)$. 따라서 $x^3+x+1$과 $x^3+x^2+1$의 $2$개다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: '소원은 항상 기약원이다',
        problem: M`임의의 정역 $D$에서 소원(prime element) $p$는 반드시 기약원(irreducible element)임을 증명하여라.`,
        solution: M`
$p$가 소원이므로 $p\ne0,\ p\notin D^\times$이다.
$p=ab$ ($a,b\in D$)라 하자. $p\mid ab$이고 $p$가 소원이므로 $p\mid a$ 또는 $p\mid b$이다.
일반성을 잃지 않고 $p\mid a$라 하면 $a=pc$ ($c\in D$)로 쓸 수 있고, 대입하면 $p=pcb$, 즉 $p(1-cb)=0$.
$D$는 정역이고 $p\ne0$이므로 $cb=1$, 즉 $b\in D^\times$이다. 따라서 $p$는 기약원이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`체 위 다항식환 $F[x]$는 PID이다`,
        problem: M`체 $F$ 위의 다항식환 $F[x]$에서 모든 이데알은 주이데알임을 나눗셈 알고리즘으로 증명하여라.`,
        solution: M`
$I\trianglelefteq F[x]$라 하자. $I=\{0\}$이면 $I=(0)$이다.
$I\ne\{0\}$이면 $I$의 영 아닌 다항식 중 차수가 최소인 다항식 $g(x)\in I$를 택하자.
임의의 $f(x)\in I$에 대해 나눗셈 알고리즘으로 $f(x)=g(x)q(x)+r(x)$ ($r=0$ 또는 $\deg r<\deg g$)로 쓸 수 있다.
$r(x)=f(x)-g(x)q(x)\in I$인데 $g$의 최소 차수성에 의해 $\deg r<\deg g$인 영 아닌 다항식일 수 없다.
따라서 $r(x)=0$, 즉 $f(x)\in(g(x))$이므로 $I=(g(x))$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '평행이동 치환과 Eisenstein 판정법',
        problem: M`$f(x)=x^4+4x^3+6x^2+2x+1$이 $\mathbb Q[x]$에서 기약임을 증명하여라.`,
        hint: M`$x=y-1$을 대입해 전개해 보자.`,
        solution: M`
$x=y-1$을 대입하면 (다항식환의 자기동형사상 $x\mapsto y-1$은 기약성을 보존):
$$f(y-1)=(y-1)^4+4(y-1)^3+6(y-1)^2+2(y-1)+1$$
$$=(y^4-4y^3+6y^2-4y+1)+(4y^3-12y^2+12y-4)+(6y^2-12y+6)+(2y-2)+1=y^4-2y+2.$$
$y^4-2y+2$는 $p=2$에 대해 $2\nmid1$, $2\mid0,0,-2,2$, $4\nmid2$이므로 Eisenstein 판정법에 의해 $\mathbb Q[y]$에서 기약이다. 따라서 $f(x)$도 $\mathbb Q[x]$에서 기약이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$\bmod p$ 환원 판정법`,
        problem: M`$f(x)=x^4+3x^3+2x+1$이 $\mathbb Q[x]$에서 기약임을 $\bmod2$ 환원으로 증명하여라.`,
        hint: M`$\mathbb F_2[x]$에서 $x^4+x^3+1$이 $1$차 인수도, $2$차 인수도 갖지 않음을 확인하자.`,
        solution: M`
$f$의 최고차 계수 $1$은 $2$로 안 나뉘고, $\bmod2$ 환원은 $\bar f(x)=x^4+x^3+1\in\mathbb F_2[x]$이다.
- $\bar f(0)=1,\ \bar f(1)=1+1+1=1$이므로 $\mathbb F_2$에 근이 없다($1$차 인수 없음).
- 만약 가약이라면 $\mathbb F_2[x]$의 $2$차 기약다항식 두 개의 곱이어야 하는데, $2$차 기약다항식은 $x^2+x+1$ 하나뿐이고 $(x^2+x+1)^2=x^4+x^2+1\ne x^4+x^3+1$이다.
따라서 $\bar f$는 $\mathbb F_2[x]$에서 기약이며, $\bmod2$ 환원 판정법에 의해 $f$는 $\mathbb Q[x]$에서 기약이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: 'PID에서 영 아닌 소 이데알은 극대 이데알',
        problem: M`PID $D$에서 영이 아닌 모든 소 이데알은 극대 이데알임을 증명하고, 이를 이용해 $\mathbb Z[x]$와 $F[x,y]$가 PID가 아님을 즉시 결론 내려라.`,
        solution: M`
$P=(p)\ne(0)$을 PID $D$의 소 이데알이라 하고 $(p)\subseteq I=(a)\subseteq D$라 하자.
$p\in(a)$이므로 $p=ab$ ($b\in D$).
$P=(p)$가 소 이데알이므로 $a\in(p)$ 또는 $b\in(p)$이다.
- $a\in(p)$이면 $(a)=(p)=P$.
- $b\in(p)$이면 $b=pc$, 따라서 $p=apc \implies p(1-ac)=0 \implies ac=1$ ($p\ne0$, 정역), 즉 $a\in D^\times$이고 $(a)=D$.
따라서 $P$는 극대 이데알이다.

반면 $\mathbb Z[x]$의 $(x)$와 $F[x,y]$의 $(x)$는 영 아닌 소 이데알이지만 극대 이데알이 아니므로($(x)\subsetneq(2,x)$, $(x)\subsetneq(x,y)$), $\mathbb Z[x]$와 $F[x,y]$는 PID가 아니다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$\mathbb Z[i]$에서 정수의 소인수분해`,
        problem: M`가우스 정수환 $\mathbb Z[i]$에서 정수 $29$와 $10$을 가우스 소수(기약원)들의 곱으로 소인수분해하여라.`,
        answer: M`$29=(5+2i)(5-2i)$, $10=-i(1+i)^2(2+i)(2-i)$`,
        solution: M`
- $29=5^2+2^2=(5+2i)(5-2i)$. $N(5\pm2i)=29$가 소수이므로 $5+2i$와 $5-2i$는 모두 기약원(가우스 소수)이다.
- $10=2\cdot5$. $2=(1+i)(1-i)=-i(1+i)^2$ ($N(1+i)=2$ 소수)이고 $5=(2+i)(2-i)$ ($N(2\pm i)=5$ 소수).
따라서 $10=-i(1+i)^2(2+i)(2-i)$ (또는 $(1+i)(1-i)(2+i)(2-i)$)이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: 'PID는 항상 UFD이다',
        problem: M`모든 주이데알정역(PID) $D$는 유일인수분해정역(UFD)임을 증명하여라.`,
        hint: M`(1) PID는 뇌터환(ACC 성립)이므로 분해 과정이 유한 번에 끝나 기약원 분해가 존재하고, (2) PID에서 기약원=소원이므로 유일성이 따라온다.`,
        solution: M`
**1단계 (분해의 존재성)**: 먼저 PID는 모든 이데알이 단일 생성이므로 뇌터환이며 이데알 오름사슬 조건(ACC)을 만족한다.
기약원 분해가 불가능한 영 아닌 비단원들의 집합 $S$가 공집합이 아니라고 가정하자.
$a_1\in S$를 잡으면 $a_1$은 기약원이 아니므로 $a_1=b_1c_1$ ($b_1,c_1\notin D^\times$)이고 둘 중 하나(예: $a_2=b_1$)가 다시 $S$에 속한다.
이때 $(a_1)\subsetneq(a_2)$이다(만약 $(a_1)=(a_2)$면 $c_1\in D^\times$로 모순).
이를 반복하면 끝없이 증가하는 주이데알 사슬 $(a_1)\subsetneq(a_2)\subsetneq\cdots$이 생겨 ACC에 모순이다. 고로 $S=\emptyset$.

**2단계 (분해의 유일성)**: $p_1\cdots p_r=q_1\cdots q_s$ ($p_i,q_j$ 기약원)라 두고 $r$에 대한 귀납법을 쓴다.
PID에서 기약원은 소원이므로 $p_1\mid q_1\cdots q_s \implies$ 어떤 $j$에 대해 $p_1\mid q_j$. 순서를 바꾸어 $p_1\mid q_1$이라 하자.
$q_1=u p_1$인데 $q_1$도 기약원이고 $p_1$은 비단원이므로 $u\in D^\times$ (즉 $p_1$과 $q_1$은 동반원).
정역의 소거법칙으로 $p_2\cdots p_r=(u q_2)q_3\cdots q_s$가 되고 귀납 가정에 의해 $r=s$이며 각 인수가 동반원으로 1대1 대응된다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$\mathbb Z[\sqrt{-5}]$의 비주이데알 $(2,\ 1+\sqrt{-5})$`,
        problem: M`정역 $R=\mathbb Z[\sqrt{-5}]$에서 이데알 $I=(2,\ 1+\sqrt{-5})$는 주이데알이 아님을 증명하여라.`,
        hint: M`$I=(\alpha)$라 가정하면 $N(\alpha)$는 $N(2)=4$와 $N(1+\sqrt{-5})=6$의 공약수여야 한다.`,
        solution: M`
$I=(\alpha)$인 $\alpha\in R$가 존재한다고 가정하자.
$2\in(\alpha)$이고 $1+\sqrt{-5}\in(\alpha)$이므로 $\alpha\mid2$이고 $\alpha\mid(1+\sqrt{-5})$.
노름 $N(a+b\sqrt{-5})=a^2+5b^2$을 취하면 $N(\alpha)\mid N(2)=4$이고 $N(\alpha)\mid N(1+\sqrt{-5})=6$, 따라서 $N(\alpha)\mid\gcd(4,6)=2$.
- $N(\alpha)=2$는 $a^2+5b^2=2$의 정수해가 없어 불가능하다.
- $N(\alpha)=1$이면 $\alpha=\pm1$, 즉 $1\in I=(2,\ 1+\sqrt{-5})$.
  그러면 $1=2(a+b\sqrt{-5})+(1+\sqrt{-5})(c+d\sqrt{-5})=(2a+c-5d)+(2b+c+d)\sqrt{-5}$.
  실수부와 허수부 비교로 $2a+c-5d=1$과 $2b+c+d=0$. 둘을 빼면 $2(a-b)-6d=1$인데 좌변은 짝수, 우변은 홀수여서 모순이다.
따라서 $I$는 주이데알이 아니다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$4k+3$ 꼴 소수와 유한체 $\mathbb Z[i]/(p)$`,
        problem: M`$p\equiv3\pmod4$인 소수에 대해 (1) $p$가 $\mathbb Z[i]$에서 기약원임을 보이고, (2) 몫환 $\mathbb Z[i]/(p)$는 원소 $p^2$개인 유한체임을 증명하여라.`,
        solution: M`
(1) $p=\alpha\beta$ ($\alpha,\beta\notin\mathbb Z[i]^\times$)로 가약이라 가정하면 $p^2=N(\alpha)N(\beta)$에서 $N(\alpha)=p$, 즉 $a^2+b^2=p$인 정수 $a,b$가 존재해야 한다.
그러나 $a^2+b^2\equiv 0,1,2\pmod4$이므로 $p\equiv3\pmod4$일 때는 불가능하다. 따라서 $p$는 $\mathbb Z[i]$의 기약원이다.

(2) $\mathbb Z[i]$는 PID이므로 기약원 $p$가 생성하는 $(p)$는 극대 이데알이고, 따라서 $\mathbb Z[i]/(p)$는 체이다.
$\mathbb Z[i]/(p)=\{a+bi+(p):0\le a,b<p\}$이고, $a+bi\equiv a'+b'i\pmod p \iff p\mid(a-a')$ 이고 $p\mid(b-b')$이므로 서로 다른 원소의 개수는 정확히 $p^2$개다. (즉 $\mathbb Z[i]/(p)\cong\mathbb F_{p^2}$.)`,
      },
    ],
  },

  // ==================================================================
  // 6. 확대체, 대수적 확대와 유한체
  // ==================================================================
  {
    id: 'u-fieldext',
    title: '확대체, 대수적 확대와 유한체',
    summary: M`확대체 차수 $[E:F]$와 탑 법칙, 대수적·초월적 원소와 최소다항식, Kronecker 정리와 분해체, 작도 가능 수와 3대 작도불능 문제, 유한체 $\mathbb F_{p^n}$의 존재·유일성과 곱셈군의 순환성.`,
    easy: M`확대체는 **기존 체에서 풀리지 않던 방정식의 근을 붙여 더 큰 체를 만드는 과정**이다. 실수 $\mathbb R$에 $x^2+1=0$의 근 $i$를 붙여 복소수 $\mathbb C$를 만드는 것이 대표적이다.
- **차수와 탑 법칙**: 큰 체 $E$는 작은 체 $F$ 위의 벡터공간이고, 그 차원이 차수 $[E:F]$다. 체를 층층이 쌓으면 차원이 곱해진다($[K:F]=[K:E][E:F]$).
- **최소다항식**: 대수적 수 $\alpha$를 근으로 갖는 가장 낮은 차수의 기약다항식. $F(\alpha)$의 차수가 곧 최소다항식의 차수다.
- **3대 작도불능 문제**: 자와 컴퍼스는 직선과 원(1·2차 방정식)만 교차시킬 수 있어, 작도 가능한 수의 차수는 반드시 $2^k$여야 한다. 세제곱근 $\sqrt[3]{2}$와 $\cos20^\circ$는 차수 $3$, $\pi$는 차수 $\infty$이므로 배적·각삼등분·원적 모두 불가능하다.
- **유한체 $\mathbb F_{p^n}$**: 유한한 체의 원소 개수는 반드시 소수 거듭제곱 $p^n$이고, 크기마다 동형을 제외하면 딱 하나뿐이며, $0$ 아닌 원소들의 곱셈군은 놀랍게도 항상 순환군이다.`,
    concept: M`
**확대체와 차수.** 체의 포함 $F\subseteq E$를 **확대체(field extension)** $E/F$라 한다. $E$는 자연스럽게 $F$-벡터공간이며, 그 차원을 **확대의 차수(degree)** $[E:F]=\dim_F E$라 한다. $[E:F]<\infty$이면 **유한확대**라 한다.
- **탑 법칙(Tower Law)**: 체의 탑 $F\subseteq E\subseteq K$에 대해
$$[K:F]=[K:E][E:F].$$

**대수적 원소, 초월적 원소와 최소다항식.** $\alpha\in E$에 대해 대입 준동형 $\mathrm{ev}_\alpha:F[x]\to E$ ($f\mapsto f(\alpha)$)를 생각하자.
- $\ker(\mathrm{ev}_\alpha)\ne\{0\}$이면 $\alpha$는 $F$ 위에서 **대수적(algebraic)**, $\ker(\mathrm{ev}_\alpha)=\{0\}$이면 **초월적(transcendental)**이라 한다.
- $\alpha$가 대수적이면 $F[x]$가 PID이므로 $\ker(\mathrm{ev}_\alpha)=(m_{\alpha,F}(x))$인 유일한 모닉 기약다항식 $m_{\alpha,F}(x)$가 존재하며, 이를 $\alpha$의 **최소다항식**이라 한다.
- **단순 대수적 확대의 구조**: $\alpha$가 $F$ 위에서 대수적이고 $\deg m_{\alpha,F}=n$이면
$$F(\alpha)=F[\alpha]\cong F[x]/(m_{\alpha,F}(x)), \qquad [F(\alpha):F]=n$$
이며 $\{1,\alpha,\alpha^2,\dots,\alpha^{n-1}\}$이 $F(\alpha)/F$의 $F$-기저다. ($\alpha$가 초월적이면 $F(\alpha)\cong F(x)$.)
- **대수적 확대**: $E$의 모든 원소가 $F$ 위에서 대수적일 때. 모든 유한확대는 대수적 확대이며, 대수적 확대의 탑도 대수적 확대다.

**Kronecker 정리와 분해체(Splitting Field).**
- **Kronecker 정리**: 체 $F$ 위의 임의의 비상수 다항식 $f\in F[x]$에 대해, $f$의 근을 포함하는 확대체 $E/F$가 존재한다 ($f$의 기약인수 $p$로 $F[x]/(p)$ 구성).
- **분해체**: $f\in F[x]$가 확대체 $E$에서 일차식들의 곱 $c(x-\alpha_1)\cdots(x-\alpha_n)$으로 완전분해되고 $E=F(\alpha_1,\dots,\alpha_n)$일 때 $E$를 $f$의 **분해체**라 한다.
- 임의의 비상수 다항식 $f\in F[x]$ ($\deg f=n$)의 분해체는 항상 존재하며, $F$를 고정하는 체 동형사상에 대해 **유일**하고 $[E:F]\le n!$이다.

**작도 가능 수와 3대 작도불능 문제.** 눈금 없는 자와 컴퍼스로 작도 가능한 실수 $\alpha$는 $2$차 확대들의 탑 $\mathbb Q=F_0\subset F_1\subset\cdots\subset F_r$ ($[F_{i+1}:F_i]=2$)의 최상층 $F_r$에 속한다. 따라서 **필요조건: $[\mathbb Q(\alpha):\mathbb Q]=2^k$ ($k\ge0$)**.
- **정육면체 배적 불능**: $\sqrt[3]{2}$의 최소다항식은 $x^3-2$, 차수 $3\ne2^k$.
- **각의 삼등분 불능**: $60^\circ$의 삼등분은 $\cos20^\circ$ 작도와 동치이나 $8x^3-6x-1=0$이 기약, 차수 $3\ne2^k$.
- **원적 문제 불능**: $\sqrt{\pi}$는 $\pi$가 초월수(Lindemann, 1882)이므로 차수 $\infty$.

**유한체(Finite Fields) $\mathbb F_{p^n}$.**
- 유한체 $E$의 표수는 소수 $p$이고, 소체 $\mathbb F_p\subseteq E$ 위의 유한차원 벡터공간이므로 $|E|=p^n$ ($n=[E:\mathbb F_p]$).
- **존재·유일성 (Moore)**: 모든 소수 거듭제곱 $q=p^n$에 대해 위수 $q$인 유한체 $\mathbb F_q$는 $x^q-x\in\mathbb F_p[x]$의 분해체로서 동형을 제외하고 **유일하게 존재**한다.
- **부분체 격자**: $\mathbb F_{p^n}$의 부분체는 각 약수 $d\mid n$마다 유일한 $\mathbb F_{p^d}$뿐이다.
- **곱셈군의 순환성**: 유한체 $\mathbb F_q$의 곱셈군 $\mathbb F_q^\times$는 위수 $q-1$인 **순환군**이다 (생성원을 **원시원**이라 한다).
`,
    proofs: [
      {
        title: '탑 법칙 (Tower Law)',
        statement: M`체의 탑 $F\subseteq E\subseteq K$에서 $[E:F]<\infty$이고 $[K:E]<\infty$이면 $[K:F]=[K:E][E:F]$이다.`,
        proof: M`
$\{e_1,\dots,e_m\}$을 $E/F$의 $F$-기저, $\{k_1,\dots,k_n\}$을 $K/E$의 $E$-기저라 하자.
집합 $B=\{e_i k_j : 1\le i\le m,\ 1\le j\le n\}$이 $K/F$의 $F$-기저임을 보이면 된다.
- **생성**: 임의의 $x\in K$는 $x=\sum_{j=1}^n \beta_j k_j$ ($\beta_j\in E$)로 쓸 수 있고, 각 $\beta_j=\sum_{i=1}^m a_{ij} e_i$ ($a_{ij}\in F$)이므로 $x=\sum_{i,j} a_{ij} e_i k_j$.
- **선형독립**: $\sum_{i,j} a_{ij} e_i k_j=0$ ($a_{ij}\in F$)이라 하자. 정리하면 $\sum_{j=1}^n\left(\sum_{i=1}^m a_{ij} e_i\right)k_j=0$.
  괄호 안의 값은 $E$의 원소이고 $\{k_j\}$는 $E$-선형독립이므로 모든 $j$에 대해 $\sum_{i=1}^m a_{ij} e_i=0$.
  다시 $\{e_i\}$가 $F$-선형독립이므로 모든 $i,j$에 대해 $a_{ij}=0$.
따라서 $|B|=mn=[E:F][K:E]=[K:F]$이다.`,
      },
      {
        title: '단순 대수적 확대의 구조',
        statement: M`$\alpha\in E$가 $F$ 위에서 대수적이고 최소다항식이 $p(x)=m_{\alpha,F}(x)$ ($\deg p=n$)이면, $F(\alpha)=F[\alpha]\cong F[x]/(p(x))$이고 $[F(\alpha):F]=n$이다.`,
        proof: M`
대입 준동형 $\mathrm{ev}_\alpha:F[x]\to E$ ($f\mapsto f(\alpha)$)의 상은 $F[\alpha]$이고 핵은 $(p(x))$이다.
제1동형정리에 의해 $F[x]/(p(x))\cong F[\alpha]$.
$p(x)$는 기약다항식이므로 $F[x]/(p(x))$는 체이고, 따라서 $F[\alpha]$도 체이다.
$F(\alpha)$는 $F$와 $\alpha$를 포함하는 최소 체이므로 $F[\alpha]\subseteq F(\alpha)\subseteq F[\alpha]$, 즉 $F(\alpha)=F[\alpha]\cong F[x]/(p(x))$.
나눗셈 알고리즘으로 모든 $f(x)\in F[x]$는 $\bmod p(x)$에서 $n-1$차 이하의 나머지 $c_0+c_1x+\cdots+c_{n-1}x^{n-1}$로 유일하게 표현되므로, $\{1,\alpha,\dots,\alpha^{n-1}\}$이 $F(\alpha)$의 $F$-기저이고 $[F(\alpha):F]=n$이다.`,
      },
      {
        title: M`$60^\circ$ 각의 삼등분 불능 증명`,
        statement: M`자와 컴퍼스만으로 $60^\circ$ 각을 삼등분하는 것은 불가능하다.`,
        proof: M`
$60^\circ$를 삼등분할 수 있다면 $20^\circ$ 각과 $\alpha=\cos20^\circ$를 작도할 수 있다.
삼배각 공식 $\cos(3\theta)=4\cos^3\theta-3\cos\theta$에 $\theta=20^\circ$를 대입하면 $\cos60^\circ=\frac12$이므로
$$4\alpha^3-3\alpha=\frac12 \implies 8\alpha^3-6\alpha-1=0.$$
$u=2\alpha$로 치환하면 $u^3-3u-1=0$이다.
$g(u)=u^3-3u-1\in\mathbb Q[u]$의 가능한 유리근은 $\pm1$뿐인데 $g(1)=-3\ne0$, $g(-1)=1\ne0$이므로 $\mathbb Q$에 근이 없다.
$3$차 다항식이므로 $g(u)$는 $\mathbb Q[u]$에서 기약이고, 따라서 $[\mathbb Q(\alpha):\mathbb Q]=[\mathbb Q(u):\mathbb Q]=3$이다.
작도 가능 수의 차수는 $2^k$ 꼴이어야 하는데 $3\ne2^k$이므로 $\cos20^\circ$는 작도 불가능하다.`,
      },
      {
        title: M`유한체 $\mathbb F_{p^n}$의 존재성과 유일성`,
        statement: M`모든 소수 $p$와 자연수 $n\ge1$에 대해, 원소가 $q=p^n$개인 유한체는 $x^q-x\in\mathbb F_p[x]$의 분해체로서 동형을 제외하고 유일하게 존재한다.`,
        proof: M`
**존재성**: $f(x)=x^q-x\in\mathbb F_p[x]$의 분해체 $E/\mathbb F_p$를 잡자.
도함수 $f'(x)=q x^{q-1}-1=-1\ne0$ ($\operatorname{char}\mathbb F_p=p\mid q$)이므로 $\gcd(f,f')=1$, 즉 $f$는 $E$에서 서로 다른 정확히 $q$개의 근을 가진다.
근들의 집합 $K=\{a\in E : a^q=a\}$ ($|K|=q$)가 $E$의 부분체임을 확인하자.
$0,1\in K$이고, 표수 $p$에서 $(a\pm b)^p=a^p\pm b^p$이므로 귀납적으로 $(a\pm b)^q=a^q\pm b^q=a\pm b\in K$.
또 $(ab)^q=a^q b^q=ab$, $a\ne0$이면 $(a^{-1})^q=(a^q)^{-1}=a^{-1}\in K$.
따라서 $K$는 원소 $q$개인 체이며 $f$의 모든 근을 포함하므로 $K=E$이다.

**유일성**: 원소가 $q=p^n$개인 임의의 유한체 $F$는 표수 $p$이므로 소체 $\mathbb F_p$를 포함한다.
곱셈군 $F^\times$의 위수가 $q-1$이므로 라그랑주 정리에 의해 모든 $a\in F^\times$가 $a^{q-1}=1$, 즉 $0$을 포함한 모든 $a\in F$가 $a^q-a=0$의 근이다.
$|F|=q=\deg(x^q-x)$이므로 $x^q-x=\prod_{a\in F}(x-a)$, 즉 $F$는 $x^q-x\in\mathbb F_p[x]$의 분해체다.
분해체의 유일성에 의해 위수 $q$인 모든 유한체는 서로 동형이다.`,
      },
    ],
    examples: [
      {
        title: M`$\mathbb Q(\sqrt2,\sqrt3)$의 차수, 기저와 단순확대 표현`,
        problem: M`$[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q]$와 기저를 구하고, $\mathbb Q(\sqrt2,\sqrt3)=\mathbb Q(\sqrt2+\sqrt3)$임을 보인 뒤 $\alpha=\sqrt2+\sqrt3$의 최소다항식을 구하여라.`,
        solution: M`
먼저 $\sqrt3\notin\mathbb Q(\sqrt2)$임을 확인하자. 만약 $\sqrt3=a+b\sqrt2$ ($a,b\in\mathbb Q$)라면 제곱해 $3=(a^2+2b^2)+2ab\sqrt2$.
$\sqrt2\notin\mathbb Q$이므로 $ab=0$, 즉 $\sqrt3=a$ 또는 $\sqrt3=b\sqrt2$ ($\sqrt6\in\mathbb Q$)인데 둘 다 모순이다.
따라서 $x^2-3$은 $\mathbb Q(\sqrt2)$ 위에서 기약이고, 탑 법칙으로
$$[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q]=[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q(\sqrt2)][\mathbb Q(\sqrt2):\mathbb Q]=2\cdot2=4,$$
기저는 $\{1,\sqrt2,\sqrt3,\sqrt6\}$이다.

이제 $\alpha=\sqrt2+\sqrt3$이라 하면 $\mathbb Q(\alpha)\subseteq\mathbb Q(\sqrt2,\sqrt3)$은 자명.
역으로 $\frac1\alpha=\frac1{\sqrt3+\sqrt2}=\sqrt3-\sqrt2\in\mathbb Q(\alpha)$이므로
$$\sqrt3=\frac12\left(\alpha+\frac1\alpha\right)\in\mathbb Q(\alpha), \qquad \sqrt2=\frac12\left(\alpha-\frac1\alpha\right)\in\mathbb Q(\alpha).$$
따라서 $\mathbb Q(\alpha)=\mathbb Q(\sqrt2,\sqrt3)$이고 $[\mathbb Q(\alpha):\mathbb Q]=4$이다.
$\alpha^2=5+2\sqrt6 \implies (\alpha^2-5)^2=24 \implies \alpha^4-10\alpha^2+1=0$.
차수가 $4$인 모닉 다항식이므로 $m_{\alpha,\mathbb Q}(x)=x^4-10x^2+1$이다.`,
      },
      {
        title: M`$x^3-2\in\mathbb Q[x]$의 분해체와 차수`,
        problem: M`$x^3-2\in\mathbb Q[x]$의 분해체 $E$를 구하고 $[E:\mathbb Q]$를 계산하여라.`,
        solution: M`
$x^3-2=0$의 복소근은 $\sqrt[3]{2},\ \sqrt[3]{2}\omega,\ \sqrt[3]{2}\omega^2$ ($\omega=e^{2\pi i/3}=\frac{-1+\sqrt3 i}{2}$).
따라서 분해체는 $E=\mathbb Q(\sqrt[3]{2},\omega)$이다.
- $x^3-2$는 Eisenstein ($p=2$)으로 기약이므로 $[\mathbb Q(\sqrt[3]{2}):\mathbb Q]=3$.
- $\mathbb Q(\sqrt[3]{2})\subset\mathbb R$이지만 $\omega\notin\mathbb R$이므로 $\omega\notin\mathbb Q(\sqrt[3]{2})$.
- $\omega$는 $x^2+x+1=0$의 근이므로 $[E:\mathbb Q(\sqrt[3]{2})]=2$.
탑 법칙에 의해 $[E:\mathbb Q]=2\cdot3=6$이다.`,
      },
      {
        title: M`유한체 $\mathbb F_8$ 구성과 곱셈군 계산`,
        problem: M`$\mathbb F_2[x]$의 기약다항식 $p(x)=x^3+x+1$로 유한체 $\mathbb F_8=\mathbb F_2[x]/(p(x))$를 구성하고, $\alpha=x+(p(x))$의 거듭제곱표로 $(\alpha^2+\alpha+1)^{-1}$을 구하여라.`,
        solution: M`
$\alpha^3+\alpha+1=0 \implies \alpha^3=\alpha+1$ (표수 $2$에서 $-1=1$).
$\alpha$의 거듭제곱을 계산하면:
- $\alpha^1=\alpha$, $\alpha^2=\alpha^2$, $\alpha^3=\alpha+1$,
- $\alpha^4=\alpha^2+\alpha$,
- $\alpha^5=\alpha^3+\alpha^2=\alpha^2+\alpha+1$,
- $\alpha^6=\alpha^3+\alpha^2+\alpha=\alpha^2+1$,
- $\alpha^7=\alpha^3+\alpha=1$.

$\mathbb F_8^\times=\langle\alpha\rangle\cong\mathbb Z_7$이고 $\alpha^2+\alpha+1=\alpha^5$이므로
$$(\alpha^2+\alpha+1)^{-1}=\alpha^{-5}=\alpha^2.$$
검산: $\alpha^2(\alpha^2+\alpha+1)=\alpha^4+\alpha^3+\alpha^2=(\alpha^2+\alpha)+(\alpha+1)+\alpha^2=1$ ✓.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$\sqrt{2+\sqrt3}$의 최소다항식과 차수`,
        problem: M`$\alpha=\sqrt{2+\sqrt3}$의 $\mathbb Q$ 위 최소다항식과 확대 차수 $[\mathbb Q(\alpha):\mathbb Q]$를 구하여라.`,
        hint: M`$\alpha=\frac{\sqrt2+\sqrt6}{2}$임을 이용하거나 $\mathbb Q(\sqrt3)\subset\mathbb Q(\alpha)$에서 $\alpha\notin\mathbb Q(\sqrt3)$임을 보이자.`,
        answer: M`$x^4-4x^2+1$, 차수 $4$`,
        solution: M`
$\alpha^2=2+\sqrt3 \implies (\alpha^2-2)^2=3 \implies \alpha^4-4\alpha^2+1=0$.
한편 $\sqrt3=\alpha^2-2\in\mathbb Q(\alpha)$이므로 $\mathbb Q\subset\mathbb Q(\sqrt3)\subseteq\mathbb Q(\alpha)$.
또한 $2+\sqrt3=\frac{(1+\sqrt3)^2}{2}$이므로 $\alpha=\frac{1+\sqrt3}{\sqrt2}$. 만약 $\alpha\in\mathbb Q(\sqrt3)$이면 $\sqrt2=\frac{1+\sqrt3}{\alpha}\in\mathbb Q(\sqrt3)$이 되어 모순이다.
따라서 $[\mathbb Q(\alpha):\mathbb Q(\sqrt3)]=2$, 탑 법칙으로 $[\mathbb Q(\alpha):\mathbb Q]=4$이며 최소다항식은 $x^4-4x^2+1$이다.`,
      },
      {
        difficulty: 1,
        title: M`단순확대 $\mathbb Q(\sqrt[3]{2})$에서 역원 계산`,
        problem: M`$\mathbb Q(\sqrt[3]{2})$에서 $(1+\sqrt[3]{2})^{-1}$을 기저 $\{1,\ \sqrt[3]{2},\ \sqrt[3]{4}\}$의 유리수 일차결합으로 나타내어라.`,
        answer: M`$\frac13-\frac13\sqrt[3]{2}+\frac13\sqrt[3]{4}$`,
        solution: M`
세제곱 합 공식 $a^3+b^3=(a+b)(a^2-ab+b^2)$에 $a=1,\ b=\sqrt[3]{2}$를 대입하면
$$1+2=3=(1+\sqrt[3]{2})(1-\sqrt[3]{2}+\sqrt[3]{4}).$$
양변을 $3(1+\sqrt[3]{2})$로 나누면 $(1+\sqrt[3]{2})^{-1}=\frac13-\frac13\sqrt[3]{2}+\frac13\sqrt[3]{4}$이다.`,
      },
      {
        difficulty: 1,
        title: M`$x^4-2\in\mathbb Q[x]$의 분해체와 차수`,
        problem: M`$x^4-2\in\mathbb Q[x]$의 분해체 $E$를 구하고 차수 $[E:\mathbb Q]$를 계산하여라.`,
        answer: M`$E=\mathbb Q(\sqrt[4]{2},\ i)$, $[E:\mathbb Q]=8$`,
        solution: M`
$x^4-2=0$의 네 근은 $\pm\sqrt[4]{2},\ \pm i\sqrt[4]{2}$이므로 분해체는 $E=\mathbb Q(\sqrt[4]{2},i)$이다.
- $x^4-2$는 Eisenstein ($p=2$)으로 기약이므로 $[\mathbb Q(\sqrt[4]{2}):\mathbb Q]=4$.
- $\mathbb Q(\sqrt[4]{2})\subset\mathbb R$이므로 $i\notin\mathbb Q(\sqrt[4]{2})$, $i^2+1=0$이므로 $[E:\mathbb Q(\sqrt[4]{2})]=2$.
탑 법칙에 의해 $[E:\mathbb Q]=4\cdot2=8$이다.`,
      },
      {
        difficulty: 1,
        title: M`유한체 $\mathbb F_{64}$의 부분체 격자`,
        problem: M`유한체 $\mathbb F_{64}$의 모든 부분체를 구하고 포함 관계를 나타내어라.`,
        answer: M`$\mathbb F_2,\ \mathbb F_4,\ \mathbb F_8,\ \mathbb F_{64}$ ($\mathbb F_2\subset\mathbb F_4\subset\mathbb F_{64}$, $\mathbb F_2\subset\mathbb F_8\subset\mathbb F_{64}$)`,
        solution: M`
$64=2^6$이므로 $\mathbb F_{2^6}$의 부분체는 $6$의 양의 약수 $d\in\{1,2,3,6\}$마다 유일하게 존재하는 $\mathbb F_{2^d}$, 즉 $\mathbb F_2,\ \mathbb F_4,\ \mathbb F_8,\ \mathbb F_{64}$의 $4$개다.
포함 관계는 약수 관계와 일치한다: $\mathbb F_2\subset\mathbb F_4\subset\mathbb F_{64}$ 및 $\mathbb F_2\subset\mathbb F_8\subset\mathbb F_{64}$ ($\mathbb F_4$와 $\mathbb F_8$은 서로 포함하지 않으며 교집합은 $\mathbb F_2$).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '유한확대 ⟹ 대수적 확대 (및 역의 반례)',
        problem: M`모든 유한확대 $E/F$는 대수적 확대임을 증명하고, 대수적 확대이지만 유한확대가 아닌 반례를 제시하여라.`,
        solution: M`
$[E:F]=n<\infty$라 하자. 임의의 $\alpha\in E$에 대해 $n+1$개의 원소 $1,\alpha,\alpha^2,\dots,\alpha^n\in E$는 $n$차원 $F$-벡터공간에서 반드시 $F$-선형종속이다.
따라서 모두 $0$은 아닌 $c_0,\dots,c_n\in F$가 존재해 $\sum_{k=0}^n c_k\alpha^k=0$, 즉 $\alpha$는 영 아닌 다항식 $\sum c_k x^k\in F[x]$의 근이므로 대수적이다.

**반례**: $\mathbb Q$ 위 대수적 수 전체의 체 $\overline{\mathbb Q}$ (또는 $E=\mathbb Q(\sqrt2,\sqrt[3]{2},\sqrt[4]{2},\dots)$). 모든 원소가 대수적이지만 임의의 $n$에 대해 $[\mathbb Q(\sqrt[n]{2}):\mathbb Q]=n$이므로 $[E:\mathbb Q]=\infty$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '소수 차수 확대의 단순성과 진중간체 부재',
        problem: M`확대체 $E/F$의 차수 $[E:F]=p$가 소수이면 (1) $F\subsetneq K\subsetneq E$인 진중간체 $K$가 존재하지 않으며, (2) 임의의 $\alpha\in E\setminus F$에 대해 $E=F(\alpha)$임을 증명하여라.`,
        solution: M`
(1) $F\subseteq K\subseteq E$이면 탑 법칙으로 $p=[E:F]=[E:K][K:F]$.
$p$가 소수이므로 $[K:F]=1$ (즉 $K=F$) 또는 $[K:F]=p$ (즉 $[E:K]=1,\ K=E$)뿐이다.
(2) $\alpha\in E\setminus F$이면 중간체 $K=F(\alpha)$는 $F\subsetneq K\subseteq E$이므로 (1)에 의해 $F(\alpha)=E$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '서로소 차수 확대의 합성 차수',
        problem: M`$\alpha,\beta\in E$가 $F$ 위에서 대수적이고 $m=[F(\alpha):F]$, $n=[F(\beta):F]$가 $\gcd(m,n)=1$을 만족하면 $[F(\alpha,\beta):F]=mn$임을 증명하여라.`,
        hint: M`$[F(\alpha,\beta):F]$는 $m$과 $n$의 공배수이면서 동시에 $mn$ 이하이다.`,
        solution: M`
탑 $F\subseteq F(\alpha)\subseteq F(\alpha,\beta)$와 $F\subseteq F(\beta)\subseteq F(\alpha,\beta)$에 탑 법칙을 적용하면
$$m=[F(\alpha):F]\mid [F(\alpha,\beta):F], \qquad n=[F(\beta):F]\mid [F(\alpha,\beta):F].$$
$\gcd(m,n)=1$이므로 $mn\mid[F(\alpha,\beta):F]$, 특히 $[F(\alpha,\beta):F]\ge mn$이다.
한편 $\beta$의 $F(\alpha)$ 위 최소다항식은 $F$ 위 최소다항식 $m_{\beta,F}$를 나누므로 $[F(\alpha,\beta):F(\alpha)]\le\deg m_{\beta,F}=n$.
따라서 $[F(\alpha,\beta):F]=[F(\alpha,\beta):F(\alpha)][F(\alpha):F]\le nm$.
두 부등식으로부터 $[F(\alpha,\beta):F]=mn$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: '정구각형의 작도 불능',
        problem: M`자와 컴퍼스만으로 정구각형($9$-각형)을 작도할 수 없음을 증명하여라.`,
        hint: M`정구각형 작도 가능 $\implies \cos40^\circ$ 작도 가능. $\cos(3\cdot40^\circ)=\cos120^\circ=-\frac12$을 이용하자.`,
        solution: M`
정구각형이 작도 가능하다면 중심각 $40^\circ$와 $\alpha=\cos40^\circ$가 작도 가능하다.
삼배각 공식 $\cos(3\theta)=4\cos^3\theta-3\cos\theta$에 $\theta=40^\circ$를 대입하면 $\cos120^\circ=-\frac12$이므로
$$4\alpha^3-3\alpha=-\frac12 \implies 8\alpha^3-6\alpha+1=0.$$
$u=2\alpha$로 두면 $u^3-3u+1=0$. 가능한 유리근 $\pm1$을 대입하면 $1-3+1=-1\ne0$, $-1+3+1=3\ne0$이므로 $u^3-3u+1$은 $\mathbb Q[u]$에서 기약이다.
따라서 $[\mathbb Q(\alpha):\mathbb Q]=3$인데 $3$은 $2$의 거듭제곱이 아니므로 정구각형은 작도 불가능하다.`,
      },
      {
        difficulty: 2,
        title: M`유한체 $\mathbb F_9$의 원시원 찾기`,
        problem: M`$\mathbb F_9=\mathbb F_3[x]/(x^2+1)$에서 $i=x+(x^2+1)$이라 할 때, $\alpha=i+1$이 곱셈군 $\mathbb F_9^\times$의 생성원(원시원)임을 보이고 $i$는 생성원이 아님을 확인하여라.`,
        answer: M`$\operatorname{ord}(i+1)=8$ (생성원), $\operatorname{ord}(i)=4$ (생성원 아님)`,
        solution: M`
$x^2+1$은 $\mathbb F_3$에 근이 없어 기약이므로 $\mathbb F_9$는 원소 $9$개인 체, $|\mathbb F_9^\times|=8$이다. ($i^2=-1=2$.)
- $i^2=-1\ne1$, $i^4=1$이므로 $\operatorname{ord}(i)=4<8$: 생성원이 아니다.
- $\alpha=i+1$:
  $\alpha^2=i^2+2i+1=-1+2i+1=2i=-i$.
  $\alpha^4=(-i)^2=-1=2\ne1$.
  $|\mathbb F_9^\times|=8=2^3$의 약수는 $1,2,4,8$뿐이고 $\alpha^4\ne1$이므로 $\operatorname{ord}(i+1)=8$, 즉 $i+1$은 원시원이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '체 곱셈군의 유한 부분군은 순환군',
        problem: M`임의의 체 $F$에 대해 곱셈군 $F^\times$의 모든 유한 부분군 $G$는 순환군임을 증명하여라. (특히 모든 유한체 $\mathbb F_q$의 곱셈군 $\mathbb F_q^\times$는 순환군이다.)`,
        hint: M`체 위에서 $d$차 다항식 $x^d-1$은 최대 $d$개의 근을 가진다. 유한 아벨군의 순환성 판정법(앞 단원)을 적용하자.`,
        solution: M`
$G\le F^\times$는 유한 아벨군이고 $|G|=n$이라 하자.
임의의 약수 $d\mid n$에 대해 $G$ 안에서 방정식 $x^d=1$을 만족하는 원소는 모두 $F[x]$의 $d$차 다항식 $x^d-1$의 근이다.
$F$가 체이므로 $x^d-1$은 $F$ 안에 최대 $d$개의 근을 가지며, 따라서 $G$ 안에서도 $x^d=1$의 해는 최대 $d$개다.
앞선 단원에서 증명한 유한 아벨군의 순환성 판정 정리(또는 불변인자 분해 $G\cong\mathbb Z_{d_1}\oplus\cdots\oplus\mathbb Z_{d_m}$에서 $m\ge2$이면 $x^{d_1}=1$의 해가 최소 $d_1^2>d_1$개 되어 모순)에 의해 $G$는 순환군이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '프로베니우스 자기동형사상',
        problem: M`유한체 $\mathbb F_{p^n}$ 위의 사상 $\phi(a)=a^p$가 체 자기동형사상이며 $\operatorname{Aut}(\mathbb F_{p^n})$ 안에서 $\operatorname{ord}(\phi)=n$임을 증명하여라.`,
        solution: M`
- **체 준동형**: $\phi(ab)=(ab)^p=a^p b^p=\phi(a)\phi(b)$이고 $\phi(1)=1$. 표수 $p$에서 $1\le k\le p-1$이면 $p\mid\binom pk$이므로 이항정리에 의해 $\phi(a+b)=(a+b)^p=a^p+b^p=\phi(a)+\phi(b)$.
- **전단사**: 체의 영 아닌 준동형은 단사이고, $\mathbb F_{p^n}$은 유한집합이므로 단사 $\implies$ 전단사. 따라서 $\phi\in\operatorname{Aut}(\mathbb F_{p^n})$.
- **위수 $n$**: $\phi^k(a)=a^{p^k}$. 모든 $a\in\mathbb F_{p^n}$에 대해 $a^{p^n}=a$이므로 $\phi^n=\operatorname{id}$, 즉 $\operatorname{ord}(\phi)\mid n$.
  만약 $1\le k<n$에 대해 $\phi^k=\operatorname{id}$라면 $x^{p^k}-x=0$이 $\mathbb F_{p^n}$의 모든 $p^n$개 원소를 근으로 갖게 되어 $p^n\le p^k$로 모순이다. 따라서 $\operatorname{ord}(\phi)=n$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`$x^{p^n}-x$의 기약분해와 $\mathbb F_2[x]$의 4차 기약다항식 개수`,
        problem: M`(1) $\mathbb F_p[x]$에서 $x^{p^n}-x$는 차수가 $n$을 나누는 모든 모닉 기약다항식들의 곱임을 설명하고, (2) 이를 이용해 $\mathbb F_2[x]$에서 차수 $4$인 기약다항식의 개수를 구하고 모두 나열하여라.`,
        hint: M`$p^n=\sum_{d\mid n} d\cdot N_d$ ($N_d$: 차수 $d$인 모닉 기약다항식 개수).`,
        answer: M`$3$개: $x^4+x+1,\ x^4+x^3+1,\ x^4+x^3+x^2+x+1$`,
        solution: M`
(1) $x^{p^n}-x$는 중근이 없다. 모닉 기약다항식 $g\in\mathbb F_p[x]$ ($\deg g=d$)가 $x^{p^n}-x$를 나눈다면 $g$의 근 $\alpha\in\mathbb F_{p^n}$가 존재해 $\mathbb F_p(\alpha)\cong\mathbb F_{p^d}\subseteq\mathbb F_{p^n}$, 따라서 $d\mid n$이다.
역으로 $d\mid n$이면 $\mathbb F_{p^d}\subseteq\mathbb F_{p^n}$이고, $\mathbb F_p[x]/(g)\cong\mathbb F_{p^d}$이므로 $g$의 근 $\alpha\in\mathbb F_{p^d}$는 $\alpha^{p^n}=\alpha$를 만족해 $g\mid(x^{p^n}-x)$이다.
따라서 $x^{p^n}-x$는 차수가 $n$의 약수인 모든 모닉 기약다항식들을 정확히 한 번씩 곱한 것이다.

(2) 차수를 비교하면 $p^n=\sum_{d\mid n} d\,N_d$. $p=2,\ n=4$일 때:
$N_1=2$ ($x,\ x+1$), $N_2=1$ ($x^2+x+1$).
따라서 $2^4=1\cdot2+2\cdot1+4N_4 \implies 16=4+4N_4 \implies N_4=3$.
$\mathbb F_2$에 근이 없고 $(x^2+x+1)^2=x^4+x^2+1$이 아닌 $4$차 다항식 $3$개는:
$$x^4+x+1,\quad x^4+x^3+1,\quad x^4+x^3+x^2+x+1.$$`,
      },
    ],
  },

  // ==================================================================
  // 7. 갈루아 이론 입문
  // ==================================================================
  {
    id: 'u-galois',
    title: '갈루아 이론 입문',
    summary: M`자기동형사상군 $\operatorname{Aut}(E/F)$과 고정체 $E^H$, 분리 확대와 정규 확대, 갈루아 확대의 동치조건, 갈루아 이론의 기본정리, 가해군과 5차 방정식 근의 공식 부재(Abel-Ruffini) 개요.`,
    easy: M`갈루아 이론은 **방정식의 근들을 대칭적으로 뒤섞는 "군"을 이용해 체의 구조를 완전히 해독하는 번역 사전**이다.
- **자기동형사상과 고정체**: 밑바닥 체 $F$는 가만히 두고 확장된 근들만 대칭적으로 바꾸는 체 동형사상들의 모임이 $\operatorname{Aut}(E/F)$다. 예: $\mathbb C/\mathbb R$에서는 켤레복소수 $i\mapsto -i$.
- **갈루아 확대**: 중근이 없고(분리), 한 근이 들어가면 짝이 되는 켤레근도 전부 들어있는(정규) 완벽히 대칭적인 확대. 이때 대칭의 수 $|\operatorname{Aut}(E/F)|$가 정확히 차수 $[E:F]$와 같아진다.
- **갈루아 이론의 기본정리**: 중간체들과 갈루아 군의 부분군들이 **포함 관계가 뒤집힌 채 1대1 대응**한다. 어려운 체 문제를 유한군 문제로 바꿔 풀 수 있다.
- **5차 방정식 근의 공식이 없는 이유**: 방정식이 사칙연산과 거듭제곱근으로 풀린다는 것은 갈루아 군이 아벨군 조각들로 차근차근 쪼개지는 **가해군**이라는 뜻이다. $S_2,S_3,S_4$는 가해군이지만 $S_5$는 단순군 $A_5$가 버티고 있어 쪼개지지 않는다.`,
    concept: M`
**자기동형사상군과 고정체.** 확대체 $E/F$에 대해
$$\operatorname{Aut}(E/F)=\{\sigma\in\operatorname{Aut}(E) : \forall a\in F,\ \sigma(a)=a\}$$
는 합성 아래 군을 이룬다. $\sigma\in\operatorname{Aut}(E/F)$이고 $\alpha\in E$가 $f\in F[x]$의 근이면 $f(\sigma(\alpha))=\sigma(f(\alpha))=0$이므로 **$\sigma$는 최소다항식의 켤레근들끼리 치환**한다.
- 부분군 $H\le\operatorname{Aut}(E)$의 **고정체(Fixed Field)** $E^H=\{\alpha\in E:\forall\sigma\in H,\ \sigma(\alpha)=\alpha\}$는 $E$의 부분체다.
- **Artin 보조정리**: 유한 부분군 $H\le\operatorname{Aut}(E)$에 대해 $[E:E^H]=|H|$. 특히 유한확대 $E/F$에서는 항상 $|\operatorname{Aut}(E/F)|\le[E:F]$이다.

**분리가능성(Separability).** 기약다항식 $p\in F[x]$가 분해체에서 중근을 갖지 않으면 **분리가능(separable)**이라 한다 (판정: $p$가 중근을 가짐 $\iff\gcd(p,p')\ne1$).
- 표수 $0$인 체와 모든 유한체(**완전체**) 위의 기약다항식은 항상 분리가능하다. (비분리 반례: 표수 $p$의 유리함수체 $\mathbb F_p(t)$ 위에서 $x^p-t$는 도함수가 $0$이고 $\alpha^p=t$에 대해 $x^p-t=(x-\alpha)^p$.)
- $E$의 모든 원소의 최소다항식이 분리가능하면 $E/F$를 **분리 확대**라 한다.
- **원시원소 정리(Primitive Element Theorem)**: 유한 분리 확대 $E/F$는 항상 단순확대 $E=F(\gamma)$이다.

**정규성(Normality).** 대수적 확대 $E/F$에서 $F[x]$의 임의의 기약다항식이 $E$에 근을 하나라도 가지면 $E[x]$에서 일차식들로 완전분해될 때, $E/F$를 **정규 확대(normal extension)**라 한다.
- 유한확대 $E/F$가 정규 확대 $\iff$ $E$가 $F[x]$의 어떤 다항식의 분해체이다.
- 반례: $\mathbb Q(\sqrt[3]{2})/\mathbb Q$는 $x^3-2$의 실근만 포함하고 허근 $\sqrt[3]{2}\omega$를 포함하지 않으므로 비정규다.

**갈루아 확대(Galois Extension).** 유한확대 $E/F$에 대해 다음 네 조건은 동치이다:
1. $E/F$는 정규 확대이고 분리 확대이다.
2. $E$는 $F[x]$의 어떤 분리가능 다항식의 분해체이다.
3. $|\operatorname{Aut}(E/F)|=[E:F]$.
4. $E^{\operatorname{Aut}(E/F)}=F$.
이 조건을 만족할 때 $E/F$를 **갈루아 확대**, $G=\operatorname{Gal}(E/F)=\operatorname{Aut}(E/F)$를 **갈루아 군**이라 한다.

**갈루아 이론의 기본정리 (Fundamental Theorem of Galois Theory).** $E/F$가 유한 갈루아 확대이고 $G=\operatorname{Gal}(E/F)$일 때:
1. 사상 $K\mapsto\operatorname{Gal}(E/K)$와 $H\mapsto E^H$는 중간체 $\{F\subseteq K\subseteq E\}$와 부분군 $\{H\le G\}$ 사이의 **포함 관계를 반전시키는 전단사**이다 ($K_1\subseteq K_2 \iff \operatorname{Gal}(E/K_2)\le\operatorname{Gal}(E/K_1)$).
2. **차수 공식**: $[E:K]=|\operatorname{Gal}(E/K)|$, $[K:F]=[G:\operatorname{Gal}(E/K)]$.
3. **정규성 대응**: $K/F$가 정규(즉 갈루아) 확대 $\iff$ $\operatorname{Gal}(E/K)\trianglelefteq G$, 이때
$$\operatorname{Gal}(K/F)\cong G/\operatorname{Gal}(E/K).$$

**가해군과 5차 방정식 근의 공식 부재 (Abel-Ruffini).**
- **가해군(Solvable Group)**: $\{e\}=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_r=G$이고 각 몫군 $G_{i+1}/G_i$가 아벨군(유한군에서는 순환군과 동치)인 부분정규열을 갖는 군.
- **Galois의 가해성 정리**: 표수 $0$인 체 $F$ 위의 다항식 $f\in F[x]$가 거듭제곱근으로 풀릴(근의 탑 $F=F_0\subset\cdots\subset F_m$, $F_{i+1}=F_i(\sqrt[n_i]{a_i})$ 안에 분해체가 포함될) 필요충분조건은 $\operatorname{Gal}(f)=\operatorname{Gal}(E/F)$가 **가해군**인 것이다.
- $S_2,S_3,S_4$는 가해군(2·3·4차 근의 공식 존재)이지만, $n\ge5$이면 $A_n$이 비가환 단순군이므로 $S_n$과 $A_n$은 가해군이 아니다. 예컨대 $x^5-6x+3\in\mathbb Q[x]$는 갈루아 군이 $S_5$이므로 거듭제곱근으로 풀 수 없다.
`,
    proofs: [
      {
        title: '자기동형사상의 켤레근 보존과 고정체',
        statement: M`(1) $\sigma\in\operatorname{Aut}(E/F)$이고 $\alpha\in E$가 $f\in F[x]$의 근이면 $\sigma(\alpha)$도 $f$의 근이다. (2) 임의의 부분군 $H\le\operatorname{Aut}(E)$에 대해 $E^H$는 $E$의 부분체이다.`,
        proof: M`
(1) $f(x)=\sum_{k=0}^n c_k x^k$ ($c_k\in F$)라 하자. $\sigma$는 체 준동형이고 모든 $c_k\in F$를 고정하므로
$$f(\sigma(\alpha))=\sum_{k=0}^n c_k \sigma(\alpha)^k=\sum_{k=0}^n \sigma(c_k)\sigma(\alpha)^k=\sigma\!\left(\sum_{k=0}^n c_k\alpha^k\right)=\sigma(f(\alpha))=\sigma(0)=0.$$

(2) 모든 $\sigma\in H$는 체 동형사상이므로 $\sigma(0)=0,\ \sigma(1)=1$, 즉 $0,1\in E^H$.
$a,b\in E^H$이면 임의의 $\sigma\in H$에 대해 $\sigma(a-b)=\sigma(a)-\sigma(b)=a-b$, $\sigma(ab)=\sigma(a)\sigma(b)=ab$, 그리고 $b\ne0$일 때 $\sigma(b^{-1})=\sigma(b)^{-1}=b^{-1}$.
따라서 $a-b,\ ab,\ b^{-1}\in E^H$이므로 $E^H$는 $E$의 부분체이다.`,
      },
      {
        title: 'Dedekind 선형독립 보조정리와 Artin 보조정리',
        statement: M`(1) 서로 다른 체 준동형사상 $\sigma_1,\dots,\sigma_m:E\to E'$는 $E'$ 위에서 선형독립이다. (2) 유한 부분군 $H\le\operatorname{Aut}(E)$에 대해 $[E:E^H]=|H|$이다.`,
        proof: M`
(1) 귀류법으로 비자명 선형관계 $\sum_{i=1}^r c_i\sigma_i(x)=0$ ($\forall x\in E,\ c_i\in E'\setminus\{0\}$) 중 항의 개수 $r$이 최소인 것을 잡자.
$\sigma_1(1)=1\ne0$이므로 $r\ge2$이다. $\sigma_1\ne\sigma_2$이므로 $\sigma_1(a)\ne\sigma_2(a)$인 $a\in E$가 존재한다.
모든 $x\in E$에 대해 $ax$를 대입한 식 $\sum_{i=1}^r c_i\sigma_i(a)\sigma_i(x)=0$에서 원래 식에 $\sigma_1(a)$를 곱한 식을 빼면
$$\sum_{i=2}^r c_i\big(\sigma_i(a)-\sigma_1(a)\big)\sigma_i(x)=0 \quad (\forall x\in E).$$
$i=2$의 계수 $c_2(\sigma_2(a)-\sigma_1(a))\ne0$이므로 이는 길이 $r-1$ 이하의 비자명 선형관계가 되어 $r$의 최소성에 모순이다.

(2) $H=\{\sigma_1,\dots,\sigma_n\}$ ($n=|H|,\ \sigma_1=\operatorname{id}$), $K=E^H$라 하자.
- **$[E:K]\le n$**: 만약 $K$-선형독립인 $n+1$개 원소 $\alpha_1,\dots,\alpha_{n+1}\in E$가 존재한다고 가정하자.
  동차 연립선형방정식 $\sum_{j=1}^{n+1} \sigma_i(\alpha_j) x_j=0$ ($i=1,\dots,n$)은 식이 $n$개, 미지수가 $n+1$개이므로 $E$ 안에 비자명 해 $(x_1,\dots,x_{n+1})$를 가진다.
  비자명 해 중 $0$이 아닌 성분의 개수가 최소인 해를 택하고, 적당한 스칼라배로 $x_1=1$로 정규화하자.
  만약 모든 $x_j\in K$라면 $i=1$ 식 $\sum x_j\alpha_j=0$이 $\{\alpha_j\}$의 $K$-선형독립에 모순이다.
  따라서 어떤 $x_k\notin K$이고 $\tau(x_k)\ne x_k$인 $\tau\in H$가 존재한다. 방정식 전체에 $\tau$를 적용하면 $\{\tau\sigma_1,\dots,\tau\sigma_n\}=H$이므로 $(\tau(x_1),\dots,\tau(x_{n+1}))$도 해가 된다.
  두 해의 차 $(0,\ \tau(x_2)-x_2,\dots,\tau(x_{n+1})-x_{n+1})$는 $k$번째 성분이 $0$이 아닌 비자명 해이면서 $0$이 아닌 성분 개수가 엄격히 더 적어 최소성에 모순이다. 고로 $[E:K]\le n$.
- **$[E:K]\ge n$**: $m=[E:K]<n$이라 가정하고 $E/K$의 기저 $\{e_1,\dots,e_m\}$을 잡자.
  $m$개의 식 $\sum_{i=1}^n \sigma_i(e_j) y_i=0$ ($j=1,\dots,m$)은 미지수 $n>m$개이므로 $E$ 안에 비자명 해 $(y_1,\dots,y_n)$를 가진다.
  임의의 $x=\sum_{j=1}^m a_j e_j\in E$ ($a_j\in K$)에 대해 $\sigma_i(a_j)=a_j$이므로
  $$\sum_{i=1}^n y_i\sigma_i(x)=\sum_{j=1}^m a_j\left(\sum_{i=1}^n y_i\sigma_i(e_j)\right)=0.$$
  이는 $\sigma_1,\dots,\sigma_n$의 $E$ 위 비자명 선형관계가 되어 (1)에 모순이다. 따라서 $[E:K]=n=|H|$.`,
      },
      {
        title: '갈루아 이론 기본정리의 정규성 대응',
        statement: M`$E/F$가 유한 갈루아 확대이고 $G=\operatorname{Gal}(E/F)$, 중간체 $K$에 대해 $H=\operatorname{Gal}(E/K)$라 하자. $K/F$가 정규 확대 $\iff$ $H\trianglelefteq G$이며, 이때 $\operatorname{Gal}(K/F)\cong G/H$이다.`,
        proof: M`
임의의 $\sigma\in G$에 대해 $\sigma(K)$의 갈루아 군은 $\operatorname{Gal}(E/\sigma(K))=\sigma H\sigma^{-1}$이다 ($\tau\in\operatorname{Gal}(E/\sigma(K))\iff \forall a\in K,\ \tau(\sigma(a))=\sigma(a)\iff \sigma^{-1}\tau\sigma\in H$).
갈루아 대응의 전단사성에 의해
$$H\trianglelefteq G \iff \forall\sigma\in G,\ \sigma H\sigma^{-1}=H \iff \forall\sigma\in G,\ \sigma(K)=K.$$
이제 "$K/F$가 정규 $\iff \forall\sigma\in G,\ \sigma(K)=K$"를 보이자.
- ($\Rightarrow$) $K/F$가 정규이면 임의의 $\alpha\in K$의 최소다항식 $m_{\alpha,F}$의 모든 근이 $K$에 속한다. 임의의 $\sigma\in G$에 대해 $\sigma(\alpha)$도 $m_{\alpha,F}$의 근이므로 $\sigma(\alpha)\in K$, 즉 $\sigma(K)\subseteq K$이고 유한 차원 비교로 $\sigma(K)=K$.
- ($\Leftarrow$) 모든 $\sigma\in G$에 대해 $\sigma(K)=K$라 하자. $p\in F[x]$가 $K$에 근 $\alpha$를 갖는 기약다항식이라 하자. $E/F$가 정규이므로 $p$는 $E$에서 완전분해된다. $p$의 임의의 다른 근 $\beta\in E$에 대해, $F(\alpha)\cong F(\beta)$는 분해체 $E$의 자기동형사상 $\sigma\in G$로 확장된다($\sigma(\alpha)=\beta$). 그러면 $\beta=\sigma(\alpha)\in\sigma(K)=K$이므로 $p$는 $K$에서 완전분해된다. 즉 $K/F$는 정규 확대다.

이때 제한 사상 $\operatorname{res}:G\to\operatorname{Gal}(K/F)$ ($\sigma\mapsto\sigma|_K$)는 잘 정의된 준동형이고 $\ker(\operatorname{res})=\{\sigma\in G:\sigma|_K=\operatorname{id}_K\}=H$이다.
제1동형정리로 $|G/H|=|\operatorname{im}(\operatorname{res})|\le|\operatorname{Gal}(K/F)|\le[K:F]=[G:H]=|G/H|$이므로 $\operatorname{res}$는 전사이고 $\operatorname{Gal}(K/F)\cong G/H$이다.`,
      },
      {
        title: M`$n\ge5$일 때 $S_n$은 가해군이 아니다`,
        statement: M`$n\ge5$일 때 대칭군 $S_n$과 교대군 $A_n$은 가해군이 아니다.`,
        proof: M`
$n\ge5$일 때 $A_n$은 비가환 단순군이다 (특히 $A_n$의 교환자 부분군 $[A_n,A_n]$은 비자명 정규부분군이므로 $[A_n,A_n]=A_n$).
$S_n$이 가해군이라 가정하고 아벨 몫을 갖는 부분정규열 $\{e\}=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_r=S_n$을 잡자.
역방향 귀납법으로 모든 $k=r,r-1,\dots,0$에 대해 $A_n\le G_k$임을 보이자:
- $k=r$일 때 $A_n\le S_n=G_r$은 자명하다.
- $A_n\le G_k$라 가정하자. $G_k/G_{k-1}$이 아벨군이므로 $G_k$ 안의 모든 교환자 $xyx^{-1}y^{-1}$이 $G_{k-1}$에 속한다.
  특히 $A_n\le G_k$이므로 $A_n$의 모든 교환자들이 $G_{k-1}$에 속하고, 따라서 $A_n=[A_n,A_n]\le G_{k-1}$이다.
  (또는 $A_n\cap G_{k-1}\trianglelefteq A_n$인데 $A_n/(A_n\cap G_{k-1})\hookrightarrow G_k/G_{k-1}$이 아벨군이므로 $A_n$이 비가환 단순군이기 때문에 $A_n\cap G_{k-1}=A_n$, 즉 $A_n\le G_{k-1}$.)

결국 $k=0$에서 $A_n\le G_0=\{e\}$가 되어 모순이다. 따라서 $S_n$ (및 같은 논리로 $A_n$)은 가해군이 아니다.`,
      },
    ],
    examples: [
      {
        title: M`$\mathbb Q(\sqrt2,\sqrt3)/\mathbb Q$의 갈루아 대응`,
        problem: M`$E=\mathbb Q(\sqrt2,\sqrt3)$이 $\mathbb Q$ 위의 갈루아 확대임을 보이고, 갈루아 군 $G=\operatorname{Gal}(E/\mathbb Q)$와 모든 중간체–부분군 대응을 구하여라.`,
        solution: M`
$E$는 분리가능 다항식 $(x^2-2)(x^2-3)\in\mathbb Q[x]$의 분해체이므로 갈루아 확대이고 $[E:\mathbb Q]=4$.
임의의 $\sigma\in G$는 $\sigma(\sqrt2)\in\{\pm\sqrt2\}$와 $\sigma(\sqrt3)\in\{\pm\sqrt3\}$으로 유일하게 결정되므로 $4$개 원소 모두 존재한다:
- $e$: $(\sqrt2,\sqrt3)\mapsto(\sqrt2,\sqrt3)$
- $\sigma$: $(\sqrt2,\sqrt3)\mapsto(-\sqrt2,\sqrt3)$
- $\tau$: $(\sqrt2,\sqrt3)\mapsto(\sqrt2,-\sqrt3)$
- $\sigma\tau$: $(\sqrt2,\sqrt3)\mapsto(-\sqrt2,-\sqrt3)$.
모든 비자명 원소의 위수가 $2$이므로 $G\cong\mathbb Z_2\times\mathbb Z_2$ ($V_4$).

| 부분군 $H\le G$ | 고정체 $E^H$ | 차수 $[E^H:\mathbb Q]$ |
| --- | --- | --- |
| $G=\{e,\sigma,\tau,\sigma\tau\}$ | $\mathbb Q$ | $1$ |
| $\langle\sigma\rangle=\{e,\sigma\}$ | $\mathbb Q(\sqrt3)$ | $2$ |
| $\langle\tau\rangle=\{e,\tau\}$ | $\mathbb Q(\sqrt2)$ | $2$ |
| $\langle\sigma\tau\rangle=\{e,\sigma\tau\}$ | $\mathbb Q(\sqrt6)$ | $2$ |
| $\{e\}$ | $\mathbb Q(\sqrt2,\sqrt3)$ | $4$ |

$G$가 아벨군이므로 모든 부분군이 정규이고, 따라서 $3$개의 $2$차 중간체는 모두 $\mathbb Q$ 위의 정규 확대다.`,
      },
      {
        title: M`$x^3-2$의 분해체와 갈루아 군 $S_3$`,
        problem: M`$x^3-2\in\mathbb Q[x]$의 분해체 $E=\mathbb Q(\sqrt[3]{2},\omega)$의 갈루아 군을 구하고, 모든 진중간체 중 정규 확대와 비정규 확대를 구분하여라.`,
        solution: M`
$[E:\mathbb Q]=6$이고 $E$는 분리가능 다항식 $x^3-2$의 분해체이므로 $|\operatorname{Gal}(E/\mathbb Q)|=6$.
$G$는 $x^3-2$의 세 근 $\{\sqrt[3]{2},\ \sqrt[3]{2}\omega,\ \sqrt[3]{2}\omega^2\}$을 충실히 치환하므로 $G\hookrightarrow S_3$이고 $|G|=6=|S_3|$, 즉 $G\cong S_3$이다.
생성원으로 $\sigma(\sqrt[3]{2})=\sqrt[3]{2}\omega,\ \sigma(\omega)=\omega$ (위수 $3$)와 복소켤레 $\tau(\sqrt[3]{2})=\sqrt[3]{2},\ \tau(\omega)=\omega^2$ (위수 $2$)를 잡을 수 있다.
- **정규 진중간체 ($1$개)**: $A_3=\langle\sigma\rangle\trianglelefteq S_3$에 대응하는 고정체 $\mathbb Q(\omega)$ ($[\mathbb Q(\omega):\mathbb Q]=2$, $x^2+x+1$의 분해체).
- **비정규 진중간체 ($3$개)**: 위수 $2$인 비정규 부분군 $\langle\tau\rangle,\ \langle\sigma\tau\rangle,\ \langle\sigma^2\tau\rangle$에 대응하는 $\mathbb Q(\sqrt[3]{2}),\ \mathbb Q(\sqrt[3]{2}\omega^2),\ \mathbb Q(\sqrt[3]{2}\omega)$ (각각 차수 $3$).`,
      },
      {
        title: M`거듭제곱근으로 풀리지 않는 5차 방정식 $x^5-6x+3=0$`,
        problem: M`$f(x)=x^5-6x+3\in\mathbb Q[x]$의 갈루아 군이 $S_5$임을 보이고, 따라서 $f(x)=0$이 거듭제곱근으로 풀리지 않음을 설명하여라.`,
        solution: M`
1. **기약성**: $p=3$에 대해 Eisenstein 판정법($3\nmid1,\ 3\mid-6,3,\ 9\nmid3$)으로 $f$는 $\mathbb Q[x]$에서 기약이다.
   따라서 분해체 $E$에 대해 $5=[\mathbb Q(\alpha):\mathbb Q]\mid[E:\mathbb Q]=|G|$. 코시 정리에 의해 $G\le S_5$는 위수 $5$인 원소, 즉 **$5$-순환**을 포함한다.
2. **실근과 허근 개수**: $f'(x)=5x^4-6=0$의 실근은 $x_1=-\sqrt[4]{6/5}\approx-1.05$ (극대), $x_2=\sqrt[4]{6/5}\approx1.05$ (극소)뿐이다.
   $f(-2)=-17<0$, $f(-1)=8>0$, $f(1)=-2<0$, $f(2)=23>0$이므로 중간값 정리와 단조성에 의해 $f$는 **정확히 $3$개의 실근과 $2$개의 켤레허근**을 가진다.
3. **호환의 존재**: 복소켤레 사상 $\tau\in G$는 $3$개의 실근을 고정하고 $2$개의 켤레허근을 맞바꾸므로 $S_5$ 안에서 **호환**이다.
4. **$S_5$ 생성**: 소수 $5$에 대해 $5$-순환과 호환을 포함하는 $S_5$의 부분군은 반드시 $S_5$ 전체이다 (호환이 $(1\ 2)$가 되도록 번호를 붙이고 $5$-순환의 거듭제곱으로 $1\mapsto2$인 $5$-순환을 얻으면 $(1\ 2)$와 $5$-순환이 $S_5$를 생성).

따라서 $\operatorname{Gal}(f)\cong S_5$는 가해군이 아니며, Galois의 가해성 정리에 의해 $x^5-6x+3=0$은 거듭제곱근으로 풀 수 없다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`$\operatorname{Aut}(\mathbb Q(\sqrt[3]{2})/\mathbb Q)$는 자명군`,
        problem: M`$\operatorname{Aut}(\mathbb Q(\sqrt[3]{2})/\mathbb Q)=\{\operatorname{id}\}$임을 증명하고, 이로써 $\mathbb Q(\sqrt[3]{2})/\mathbb Q$가 갈루아 확대가 아님을 설명하여라.`,
        solution: M`
임의의 $\sigma\in\operatorname{Aut}(\mathbb Q(\sqrt[3]{2})/\mathbb Q)$에 대해 $\sigma(\sqrt[3]{2})$는 $x^3-2=0$의 근이면서 동시에 $\mathbb Q(\sqrt[3]{2})\subset\mathbb R$에 속해야 한다.
그런데 $x^3-2=0$의 유일한 실근은 $\sqrt[3]{2}$뿐이므로 $\sigma(\sqrt[3]{2})=\sqrt[3]{2}$, 따라서 $\sigma=\operatorname{id}$이다.
$|\operatorname{Aut}(\mathbb Q(\sqrt[3]{2})/\mathbb Q)|=1<3=[\mathbb Q(\sqrt[3]{2}):\mathbb Q]$이므로 갈루아 확대가 아니다.`,
      },
      {
        difficulty: 1,
        title: M`$\mathbb Q(\sqrt2,\sqrt5)/\mathbb Q$의 갈루아 군과 중간체`,
        problem: M`확대체 $E=\mathbb Q(\sqrt2,\sqrt5)/\mathbb Q$의 갈루아 군을 구하고, 모든 중간체와 대응하는 부분군을 짝지어라.`,
        answer: M`갈루아 군 $V_4\cong\mathbb Z_2\times\mathbb Z_2$, 진중간체 $\mathbb Q(\sqrt2),\ \mathbb Q(\sqrt5),\ \mathbb Q(\sqrt{10})$`,
        solution: M`
$E$는 $(x^2-2)(x^2-5)$의 분해체이고 $[E:\mathbb Q]=4$ ($\sqrt5\notin\mathbb Q(\sqrt2)$).
자기동형사상은 $\sigma:(\sqrt2,\sqrt5)\mapsto(-\sqrt2,\sqrt5)$와 $\tau:(\sqrt2,\sqrt5)\mapsto(\sqrt2,-\sqrt5)$로 생성되며 $G=\{e,\sigma,\tau,\sigma\tau\}\cong V_4$.
대응표:
- $G\leftrightarrow\mathbb Q$, $\{e\}\leftrightarrow E$
- $\langle\sigma\rangle\leftrightarrow\mathbb Q(\sqrt5)$
- $\langle\tau\rangle\leftrightarrow\mathbb Q(\sqrt2)$
- $\langle\sigma\tau\rangle\leftrightarrow\mathbb Q(\sqrt{10})$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`유한체 확대 $\mathbb F_{p^n}/\mathbb F_p$의 갈루아 군`,
        problem: M`유한체 확대 $\mathbb F_{p^n}/\mathbb F_p$가 갈루아 확대이고, 그 갈루아 군은 프로베니우스 자기동형사상 $\phi(a)=a^p$로 생성되는 위수 $n$의 순환군임을 증명하여라.`,
        solution: M`
$\mathbb F_{p^n}$은 중근이 없는 다항식 $x^{p^n}-x\in\mathbb F_p[x]$의 분해체이므로 $\mathbb F_{p^n}/\mathbb F_p$는 갈루아 확대이고 $|\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)|=[\mathbb F_{p^n}:\mathbb F_p]=n$이다.
프로베니우스 $\phi(a)=a^p$는 $\mathbb F_p$의 모든 원소를 고정($a^p=a$)하므로 $\phi\in\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)$이다.
앞선 단원에서 보였듯 $\operatorname{ord}(\phi)=n$이므로 $\langle\phi\rangle\le\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)$의 크기가 $n$이 되어 $\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)=\langle\phi\rangle\cong\mathbb Z_n$이다.`,
      },
      {
        difficulty: 1,
        title: '3차 기약다항식의 판별식과 갈루아 군',
        problem: M`$f(x)=x^3-3x+1\in\mathbb Q[x]$가 기약임을 보이고, 판별식 $\Delta=-4p^3-27q^2$을 계산하여 $\operatorname{Gal}(f)\cong A_3\cong\mathbb Z_3$임을 판정하여라.`,
        hint: M`$3$차 기약다항식의 갈루아 군은 $\Delta$가 유리수의 제곱이면 $A_3$, 아니면 $S_3$이다.`,
        answer: M`$\Delta=81=9^2$, $\operatorname{Gal}(f)\cong\mathbb Z_3$`,
        solution: M`
가능한 유리근 $\pm1$에 대해 $f(1)=-1\ne0,\ f(-1)=3\ne0$이므로 $f$는 $\mathbb Q[x]$에서 기약이다.
판별식은 $\Delta=-4(-3)^3-27(1)^2=108-27=81=9^2$.
$f$의 세 근을 $\alpha_1,\alpha_2,\alpha_3$라 하면 $\delta=(\alpha_1-\alpha_2)(\alpha_1-\alpha_3)(\alpha_2-\alpha_3)=\pm\sqrt\Delta=\pm9\in\mathbb Q$이다.
임의의 $\sigma\in\operatorname{Gal}(f)\le S_3$에 대해 $\sigma(\delta)=\operatorname{sgn}(\sigma)\delta$인데 $\delta\in\mathbb Q$이므로 $\sigma(\delta)=\delta$, 즉 $\operatorname{sgn}(\sigma)=+1$.
따라서 $\operatorname{Gal}(f)\le A_3$이고, 기약 $3$차이므로 $3\mid|\operatorname{Gal}(f)|$여서 $\operatorname{Gal}(f)=A_3\cong\mathbb Z_3$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: '표수 0에서의 분리가능성과 표수 $p$ 비분리 반례',
        problem: M`(1) 표수 $0$인 체 $F$ 위의 모든 기약다항식은 중근을 갖지 않음(분리가능)을 증명하고, (2) 표수 $p>0$인 유리함수체 $F=\mathbb F_p(t)$ 위에서 $f(x)=x^p-t\in F[x]$가 기약이면서 비분리임을 확인하여라.`,
        solution: M`
(1) $f\in F[x]$가 차수 $n\ge1$인 기약다항식이라 하자. $\operatorname{char}F=0$이므로 $f'(x)$의 최고차 항 $n a_n x^{n-1}\ne0$, 즉 $f'\ne0$이고 $\deg f'<n=\deg f$.
$f$가 기약이므로 $\gcd(f,f')$는 $1$ 또는 $f$인데 $\deg f'<\deg f$이므로 $\gcd(f,f')=1$이다. 따라서 $f$는 분해체에서 중근을 갖지 않는다.

(2) $t$는 UFD $\mathbb F_p[t]$의 소원(기약원)이므로 $f(x)=x^p-t$는 $t$에 대한 Eisenstein 판정법에 의해 $F=\mathbb F_p(t)$ 위에서 기약이다.
그런데 표수 $p$에서 $f'(x)=p x^{p-1}=0$이고, 분해체에서 근 $\alpha$ ($\alpha^p=t$)를 잡으면 $x^p-t=x^p-\alpha^p=(x-\alpha)^p$로 $p$중근을 가지므로 비분리다.`,
      },
      {
        difficulty: 2,
        title: M`$x^4-2$의 갈루아 군 $D_4$와 정규·비정규 중간체`,
        problem: M`$x^4-2\in\mathbb Q[x]$의 분해체 $E=\mathbb Q(\sqrt[4]{2},i)$에 대해 (1) $\operatorname{Gal}(E/\mathbb Q)\cong D_4$임을 보이고, (2) $\mathbb Q$ 위의 정규 진중간체 $1$개와 비정규 진중간체 $1$개를 각각 찾고 대응 부분군으로 확인하여라.`,
        hint: M`$\sigma(\sqrt[4]{2})=i\sqrt[4]{2},\ \sigma(i)=i$와 복소켤레 $\tau(\sqrt[4]{2})=\sqrt[4]{2},\ \tau(i)=-i$의 관계식을 확인하자.`,
        answer: M`$\operatorname{Gal}(E/\mathbb Q)\cong D_4$; 정규 예 $\mathbb Q(i)$ (또는 $\mathbb Q(\sqrt2)$), 비정규 예 $\mathbb Q(\sqrt[4]{2})$`,
        solution: M`
(1) $[E:\mathbb Q]=8$이고 분리가능 다항식의 분해체이므로 $|G|=8$.
$\mathbb Q(i)$ 위에서 $x^4-2$는 여전히 기약($[E:\mathbb Q(i)]=4$)이므로 $\sigma:\sqrt[4]{2}\mapsto i\sqrt[4]{2},\ i\mapsto i$가 $G$의 원소로 존재하며 $\operatorname{ord}(\sigma)=4$.
복소켤레 $\tau:\sqrt[4]{2}\mapsto\sqrt[4]{2},\ i\mapsto -i$도 $G$의 원소이며 $\operatorname{ord}(\tau)=2$.
관계식을 확인하면 $(\tau\sigma\tau^{-1})(\sqrt[4]{2})=\tau(i\sqrt[4]{2})=-i\sqrt[4]{2}=\sigma^{-1}(\sqrt[4]{2})$이고 $(\tau\sigma\tau^{-1})(i)=i=\sigma^{-1}(i)$, 즉 $\tau\sigma\tau^{-1}=\sigma^{-1}$.
$|G|=8$이므로 $G=\langle\sigma,\tau\rangle\cong D_4$.

(2) - **정규 중간체**: $\mathbb Q(i)=E^{\langle\sigma\rangle}$. $\langle\sigma\rangle$은 지수 $2$이므로 $D_4$의 정규부분군이고 $\mathbb Q(i)/\mathbb Q$는 정규 확대다. (마찬가지로 $\mathbb Q(\sqrt2)=E^{\langle\sigma^2,\tau\rangle}$도 정규.)
- **비정규 중간체**: $\mathbb Q(\sqrt[4]{2})=E^{\langle\tau\rangle}$. $\sigma\tau\sigma^{-1}=\sigma^2\tau\notin\langle\tau\rangle$이므로 $\langle\tau\rangle$은 정규부분군이 아니며, $\mathbb Q(\sqrt[4]{2})/\mathbb Q$는 비정규 확대다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`원분확대 $\mathbb Q(\zeta_5)/\mathbb Q$의 갈루아 군과 유일한 2차 부분체`,
        problem: M`$\zeta_5=e^{2\pi i/5}$일 때 (1) $\operatorname{Gal}(\mathbb Q(\zeta_5)/\mathbb Q)\cong\mathbb Z_4$임을 보이고, (2) 갈루아 대응으로 유일한 $2$차 중간체 $K$를 찾아 $K=\mathbb Q(\sqrt5)$임을 확인하여라.`,
        hint: M`$\sigma(\zeta_5)=\zeta_5^2$로 생성되는 순환군에서 유일한 위수 $2$ 부분군은 $\langle\sigma^2\rangle$이다. $\eta=\zeta_5+\zeta_5^{-1}$의 최소다항식을 구하자.`,
        answer: M`$\operatorname{Gal}(\mathbb Q(\zeta_5)/\mathbb Q)\cong\mathbb Z_4$, 유일한 $2$차 중간체는 $\mathbb Q(\sqrt5)$`,
        solution: M`
(1) $\zeta_5$의 최소다항식은 원분다항식 $\Phi_5(x)=x^4+x^3+x^2+x+1$ (차수 $4$)이고, 네 근 $\zeta_5,\zeta_5^2,\zeta_5^3,\zeta_5^4$가 모두 $\mathbb Q(\zeta_5)$에 속하므로 갈루아 확대다.
각 $k\in\mathbb Z_5^\times=\{1,2,3,4\}$에 대해 $\sigma_k(\zeta_5)=\zeta_5^k$가 자기동형사상이며 $\operatorname{Gal}(\mathbb Q(\zeta_5)/\mathbb Q)\cong\mathbb Z_5^\times=\langle2\rangle\cong\mathbb Z_4$ ($\sigma=\sigma_2$가 생성원).

(2) $\mathbb Z_4$의 유일한 위수 $2$ 부분군은 $H=\langle\sigma^2\rangle=\{\operatorname{id},\ \sigma_4\}$ ($\sigma_4(\zeta_5)=\zeta_5^4=\zeta_5^{-1}$).
고정체 $K=\mathbb Q(\zeta_5)^H$는 $[K:\mathbb Q]=4/2=2$이고 $\eta=\zeta_5+\zeta_5^{-1}\in K\setminus\mathbb Q$ ($\eta=2\cos72^\circ$는 무리수).
$$\eta^2+\eta-1=(\zeta_5^2+2+\zeta_5^{-2})+(\zeta_5+\zeta_5^{-1})-1=\zeta_5^4+\zeta_5^3+\zeta_5^2+\zeta_5+1=0.$$
근의 공식으로 $\eta=\frac{-1+\sqrt5}{2}$이므로 $K=\mathbb Q(\eta)=\mathbb Q(\sqrt5)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`모든 유한 $p$-군은 가해군이다`,
        problem: M`소수 $p$에 대해 위수가 $p^n$ ($n\ge0$)인 모든 유한 $p$-군은 가해군임을 귀납법으로 증명하여라.`,
        hint: M`$p$-군의 중심 $Z(G)$는 비자명하며 아벨군이다. $G/Z(G)$에 귀납 가정을 적용하자.`,
        solution: M`
$n$에 대한 강한 귀납법을 쓴다. $n=0$ ($G=\{e\}$) 또는 $n=1$ ($G\cong\mathbb Z_p$, 아벨군)은 자명하게 가해군이다.
$n\ge2$이고 위수 $p^k$ ($k<n$)인 모든 $p$-군이 가해군이라 가정하자.
$p$-군의 성질에 의해 중심 $Z(G)$는 비자명($|Z(G)|=p^m\ge p$)이며 아벨군이다.
- $Z(G)=G$이면 $G$ 자체가 아벨군이므로 가해군($\{e\}\trianglelefteq G$).
- $Z(G)\subsetneq G$이면 $|G/Z(G)|=p^{n-m}<p^n$이므로 귀납 가정에 의해 $G/Z(G)$는 가해군이다:
  $\{e\}=\bar G_0\trianglelefteq\bar G_1\trianglelefteq\cdots\trianglelefteq\bar G_r=G/Z(G)$ (각 몫이 아벨군).
  대응정리로 각 $\bar G_i=G_i/Z(G)$ ($Z(G)\le G_i\le G$)를 끌어올리면
  $$\{e\}\trianglelefteq Z(G)=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_r=G$$
  이고 $Z(G)/\{e\}\cong Z(G)$는 아벨군, $G_{i+1}/G_i\cong\bar G_{i+1}/\bar G_i$ (제3동형정리)도 모두 아벨군이다. 따라서 $G$는 가해군이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$S_4$는 가해군이다`,
        problem: M`클라인 4군 $V_4=\{e,\ (1\ 2)(3\ 4),\ (1\ 3)(2\ 4),\ (1\ 4)(2\ 3)\}$을 이용해 부분정규열 $\{e\}\trianglelefteq V_4\trianglelefteq A_4\trianglelefteq S_4$의 각 몫군이 아벨군임을 확인하고 $S_4$가 가해군임을 증명하여라.`,
        solution: M`
- $V_4$는 항등원과 $S_4$의 $(2,2)$-순환형 켤레류 전체의 합집합이므로 $S_4$의 정규부분군이고 특히 $V_4\trianglelefteq A_4$이다.
- $A_4\trianglelefteq S_4$ (지수 $2$).
이제 각 몫군의 위수와 구조를 확인하자:
1. $S_4/A_4$: 위수 $24/12=2 \implies \cong\mathbb Z_2$ (아벨군).
2. $A_4/V_4$: 위수 $12/4=3 \implies \cong\mathbb Z_3$ (아벨군).
3. $V_4/\{e\}\cong V_4\cong\mathbb Z_2\times\mathbb Z_2$ (아벨군).
모든 몫군이 아벨군이므로 $S_4$는 가해군이다. (이것이 $4$차 방정식에 근의 공식이 존재하는 군론적 이유다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '가해군의 보존 성질 (부분군·몫군·확장)',
        problem: M`군 $G$와 부분군 $H\le G$, 정규부분군 $N\trianglelefteq G$에 대해 다음을 증명하여라: (1) $G$가 가해군이면 $H$와 $G/N$도 가해군이다. (2) $N$과 $G/N$이 모두 가해군이면 $G$도 가해군이다.`,
        hint: M`부분정규열에 $H$와의 교집합, 자연사영 $\pi:G\to G/N$의 상, 그리고 대응정리의 역상을 각각 적용하자.`,
        solution: M`
(1) $G$의 아벨 몫 부분정규열 $\{e\}=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_r=G$를 잡자.
- **부분군 $H$**: $H_i=H\cap G_i$라 두면 $\{e\}=H_0\trianglelefteq\cdots\trianglelefteq H_r=H$.
  제2동형정리에 의해 $H_{i+1}/H_i=H_{i+1}/(H_{i+1}\cap G_i)\cong H_{i+1}G_i/G_i\le G_{i+1}/G_i$. 아벨군의 부분군은 아벨군이므로 $H$는 가해군이다.
- **몫군 $G/N$**: 자연사영 $\pi:G\to G/N$에 대해 $\bar G_i=\pi(G_i)=G_iN/N$이라 두면 $\{e\}=\bar G_0\trianglelefteq\cdots\trianglelefteq\bar G_r=G/N$.
  전사 준동형 $G_{i+1}/G_i\to\bar G_{i+1}/\bar G_i$ ($gG_i\mapsto\pi(g)\bar G_i$)가 잘 정의되므로 $\bar G_{i+1}/\bar G_i$는 아벨군의 준동형상, 즉 아벨군이다. 고로 $G/N$은 가해군이다.

(2) $N$의 아벨 몫 열 $\{e\}=N_0\trianglelefteq\cdots\trianglelefteq N_s=N$과 $G/N$의 아벨 몫 열 $\{e\}=\bar G_0\trianglelefteq\cdots\trianglelefteq\bar G_t=G/N$을 잡자.
대응정리로 $\bar G_j=G_j/N$ ($N\le G_j\le G$)를 잡으면
$$\{e\}=N_0\trianglelefteq\cdots\trianglelefteq N_s=N=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_t=G$$
이며, $N_{i+1}/N_i$는 아벨군, $G_{j+1}/G_j\cong\bar G_{j+1}/\bar G_j$ (제3동형정리)도 아벨군이므로 $G$는 가해군이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: '갈루아 이론으로 대수학의 기본정리 증명하기',
        problem: M`두 가지 해석학 사실 — (A) $\mathbb R$ 위의 모든 홀수차 다항식은 실근을 가진다, (B) 모든 복소수는 제곱근을 가진다 — 와 실로우 정리·갈루아 이론을 결합해 $\mathbb C$가 대수적으로 닫혀 있음(즉 $\mathbb C$의 진유한확대가 존재하지 않음)을 증명하여라.`,
        hint: M`임의의 유한확대 $L/\mathbb C$를 포함하는 $\mathbb R$ 위의 유한 갈루아 확대 $E/\mathbb R$를 잡고, $G=\operatorname{Gal}(E/\mathbb R)$의 실로우 $2$-부분군 $P$의 고정체 $K=E^P$를 보자.`,
        solution: M`
$\mathbb C$의 유한확대 $L/\mathbb C$가 주어졌다고 하자. $L/\mathbb R$도 유한확대(표수 $0$이므로 분리)이며, $L$을 포함하는 $\mathbb R$ 위의 유한 갈루아 확대 $E/\mathbb R$를 잡을 수 있다 ($L/\mathbb R$의 생성원들의 최소다항식 곱의 분해체).
$G=\operatorname{Gal}(E/\mathbb R)$의 위수를 $|G|=2^n m$ ($m$ 홀수)라 두고, 실로우 $2$-부분군 $P\le G$ ($|P|=2^n$)를 택하자.
1. 고정체 $K=E^P$에 대해 $[K:\mathbb R]=[G:P]=m$ (홀수)이다.
   임의의 $\alpha\in K$의 $\mathbb R$ 위 최소다항식 차수는 $m$의 약수이므로 홀수인데, 사실 (A)에 의해 홀수차 기약다항식은 $1$차뿐이다. 따라서 $\alpha\in\mathbb R$, 즉 $K=\mathbb R$이고 $m=1$이다.
2. 그러므로 $G=P$는 $2$-군($|G|=2^n$)이고, 부분군 $H=\operatorname{Gal}(E/\mathbb C)\le G$ 역시 $2$-군이다.
3. 만약 $E\ne\mathbb C$라면 $|H|=2^k\ge2$이다. $2$-군의 성질(또는 가해성)에 의해 $H$는 지수 $2$인 부분군 $H_1\le H$를 가진다.
   그러면 고정체 $M=E^{H_1}$은 $[M:\mathbb C]=[H:H_1]=2$인 $\mathbb C$의 $2$차 확대가 된다.
   그런데 $\mathbb C$ 위의 모든 $2$차 다항식은 근의 공식과 사실 (B)(복소수 제곱근 존재)에 의해 $\mathbb C$ 안에서 근을 가지므로 $2$차 기약다항식이 없어 모순이다.

따라서 $H=\{e\}$, 즉 $E=\mathbb C$이고 $L=\mathbb C$이므로 $\mathbb C$는 대수적으로 닫혀 있다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`거듭제곱근 불가해성 판정: $x^5-4x+2=0$`,
        problem: M`방정식 $x^5-4x+2=0$이 유리수체 $\mathbb Q$ 위에서 거듭제곱근으로 풀리지 않음을 증명하여라.`,
        hint: M`Eisenstein ($p=2$)으로 기약성을 보이고, 부호 변화로 실근 $3$개·허근 $2$개를 확인하여 갈루아 군이 $S_5$임을 보이자.`,
        solution: M`
$f(x)=x^5-4x+2\in\mathbb Q[x]$라 하자.
1. **기약성**: $p=2$에 대해 $2\nmid1$, $2\mid0,0,0,-4,2$, $4\nmid2$이므로 Eisenstein 판정법에 의해 $f$는 $\mathbb Q[x]$에서 기약이다. 따라서 $5\mid|\operatorname{Gal}(f)|$이고 $\operatorname{Gal}(f)\le S_5$는 $5$-순환을 포함한다.
2. **실근 개수**: $f'(x)=5x^4-4=0$은 $x=\pm\sqrt[4]{4/5}$의 두 실근만 가지므로 극값이 $2$개뿐이다.
   함숫값을 계산하면 $f(-2)=-22<0$, $f(-1)=5>0$, $f(1)=-1<0$, $f(2)=26>0$.
   중간값 정리와 극값 개수에 의해 $f$는 정확히 $3$개의 실근과 $2$개의 켤레허근을 가진다.
3. **갈루아 군**: 복소켤레가 $3$개의 실근을 고정하고 $2$개의 허근을 교환하는 호환으로 작용한다.
   $S_5$에서 $5$-순환과 호환은 $S_5$ 전체를 생성하므로 $\operatorname{Gal}(f)\cong S_5$.
$S_5$는 가해군이 아니므로 $x^5-4x+2=0$은 거듭제곱근으로 풀 수 없다.`,
      },
    ],
  },
]);
})();
