(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u4',
  level: '대학',
  title: '대수학 (정수론·군·환)',
  desc: '정수의 성질에서 출발해 군, 라그랑주 정리, 준동형과 동형정리, 환과 체까지.',
  topics: [
  // ------------------------------------------------------------------
  {
    id: 'u-number',
    title: '정수론 기초: 최대공약수와 합동',
    summary: '나눗셈 정리, 유클리드 호제법, 베주 항등식, 소수의 성질, 합동식, 페르마 소정리, 중국인의 나머지 정리.',
    concept: M`
**나눗셈 정리.** 정수 $a$와 $b>0$에 대해 $a=bq+r$, $0\le r<b$인 $q,r$이 유일하게 존재.

**최대공약수와 유클리드 호제법.** $\gcd(a,b)=\gcd(b,r)$이므로 나머지가 $0$이 될 때까지 반복한다.

**베주 항등식.** $\gcd(a,b)=ax+by$인 정수 $x,y$가 존재한다. 호제법을 거꾸로 따라가면 구할 수 있다.
따름: $ax+by=c$의 정수해 존재 ⟺ $\gcd(a,b)\mid c$.

**소수.** 유클리드 보조정리: $p\mid ab$이면 $p\mid a$ 또는 $p\mid b$. 여기서 **소인수분해의 유일성**이 나온다.

**합동.** $a\equiv b\pmod n\iff n\mid a-b$. 덧셈·곱셈·거듭제곱을 보존한다(나눗셈은 조심).
$ax\equiv1\pmod n$의 해(역원)가 있음 ⟺ $\gcd(a,n)=1$.

**페르마 소정리.** $p$가 소수, $p\nmid a$이면 $a^{p-1}\equiv1\pmod p$.
**오일러 정리.** $\gcd(a,n)=1$이면 $a^{\varphi(n)}\equiv1\pmod n$ ($\varphi(n)$: $n$ 이하 $n$과 서로소인 자연수 개수).

**중국인의 나머지 정리.** $n_1,\dots,n_k$가 쌍마다 서로소이면 $x\equiv a_i\pmod{n_i}$를 동시에 만족하는 $x$가 $\bmod\ n_1\cdots n_k$로 유일하게 존재.
`,
    proofs: [
      {
        title: '베주 항등식',
        statement: M`$a,b$가 모두 $0$은 아닌 정수이면 $\gcd(a,b)=ax+by$인 정수 $x,y$가 존재한다.`,
        proof: M`
$S=\{ax+by>0\}$은 공집합이 아니므로(정렬성) 최솟값 $d=ax_0+by_0$이 있다.
$a=dq+r$ ($0\le r<d$)이면 $r=a-dq=a(1-qx_0)+b(-qy_0)$도 $a,b$의 결합. $r>0$이면 $d$의 최소성에 모순이므로 $r=0$, $d\mid a$. 같은 방법으로 $d\mid b$.
$a,b$의 공약수 $c$는 $ax_0+by_0=d$를 나누므로 $c\le d$. 따라서 $d=\gcd(a,b)$.`,
      },
      {
        title: '유클리드 보조정리',
        statement: M`소수 $p$에 대해 $p\mid ab$이면 $p\mid a$ 또는 $p\mid b$.`,
        proof: M`
$p\nmid a$라 하자. $p$의 약수는 $1,p$뿐이므로 $\gcd(a,p)=1$, 베주로 $ax+py=1$.
양변에 $b$: $abx+pby=b$. $p\mid ab$이므로 좌변은 $p$의 배수, 따라서 $p\mid b$.`,
      },
      {
        title: '페르마 소정리',
        statement: M`$p$가 소수이고 $p\nmid a$이면 $a^{p-1}\equiv1\pmod p$.`,
        proof: M`
$a,2a,\dots,(p-1)a$를 $\bmod p$로 보자. $ia\equiv ja$이면 $p\mid(i-j)a$, 유클리드 보조정리로 $p\mid i-j$, 즉 $i=j$. 또 어느 것도 $0$이 아니다.
따라서 이들은 $1,2,\dots,p-1$의 재배열이다. 모두 곱하면 $a^{p-1}(p-1)!\equiv(p-1)!$.
$(p-1)!$은 $p$와 서로소이므로 약분하면 $a^{p-1}\equiv1$.`,
      },
    ],
    examples: [
      {
        title: '호제법과 베주',
        problem: M`$\gcd(252,198)$을 구하고 $252x+198y=\gcd$인 정수 $x,y$를 하나 찾아라.`,
        solution: M`
$252=1\cdot198+54$, $198=3\cdot54+36$, $54=1\cdot36+18$, $36=2\cdot18$. $\gcd=18$.
거꾸로: $18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198$.
$x=4,\ y=-5$ ($1008-990=18$ ✓).`,
      },
      {
        title: '페르마로 거듭제곱 줄이기',
        problem: M`$7^{100}$을 $13$으로 나눈 나머지를 구하여라.`,
        solution: M`
페르마: $7^{12}\equiv1\pmod{13}$. $100=12\cdot8+4$이므로 $7^{100}\equiv7^4$.
$7^2=49\equiv10$, $7^4\equiv100\equiv9$. 나머지 $9$.`,
      },
      {
        title: '중국인의 나머지 정리',
        problem: M`$3$으로 나누면 $2$, $5$로 나누면 $3$, $7$로 나누면 $2$가 남는 가장 작은 자연수는?`,
        solution: M`
$x\equiv2\pmod3$과 $x\equiv2\pmod7$을 합치면 $x\equiv2\pmod{21}$: $2,23,44,\dots$
이 중 $\bmod5$로 $3$인 것: $23$. 따라서 $x\equiv23\pmod{105}$, 가장 작은 것은 $23$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$17x\equiv1\pmod{43}$을 풀어라.`,
        hint: M`호제법으로 $17$과 $43$의 베주 계수를 구하자.`,
        answer: M`$x\equiv38\pmod{43}$`,
        solution: M`
$43=2\cdot17+9$, $17=9+8$, $9=8+1$. $1=9-8=9-(17-9)=2\cdot9-17=2(43-2\cdot17)-17=2\cdot43-5\cdot17$.
$17\cdot(-5)\equiv1$, $x\equiv-5\equiv38$. (검산: $17\cdot38=646=15\cdot43+1$.)`,
      },
      {
        difficulty: 1,
        problem: M`$3^{2026}$의 일의 자리 숫자를 구하여라.`,
        answer: M`$9$`,
        solution: M`$3^4=81\equiv1\pmod{10}$. $2026=4\cdot506+2$이므로 $3^{2026}\equiv3^2=9$.`,
      },
      {
        difficulty: 2,
        problem: M`$6x+10y=14$의 정수해를 모두 구하여라.`,
        answer: M`$x=4+5t,\ y=-1-3t$ ($t\in\mathbb Z$)`,
        solution: M`
$\gcd(6,10)=2\mid14$이므로 해가 있다. $3x+5y=7$: 특수해 $x=4,y=-1$.
동차 $3x+5y=0$의 해는 $x=5t,\ y=-3t$ ($3,5$ 서로소). 일반해 $x=4+5t$, $y=-1-3t$.`,
      },
      {
        difficulty: 2,
        problem: M`모든 정수 $n$에 대해 $n^5-n$은 $30$의 배수임을 보여라.`,
        hint: M`$30=2\cdot3\cdot5$. 각 소수에 대해 페르마 소정리.`,
        solution: M`
$\bmod5$: 페르마로 $n^5\equiv n$ ($5\mid n$이어도 성립).
$\bmod3$: $n^3\equiv n$이므로 $n^5=n^3n^2\equiv n^3\equiv n$.
$\bmod2$: $n^2\equiv n$이므로 $n^5\equiv n$.
$2,3,5$가 모두 $n^5-n$을 나누고 쌍마다 서로소이므로 $30\mid n^5-n$.`,
      },
      {
        difficulty: 3,
        title: '윌슨 정리',
        problem: M`$p$가 소수이면 $(p-1)!\equiv-1\pmod p$임을 증명하여라.`,
        hint: M`$1,\dots,p-1$을 서로의 역원끼리 짝지어라. 자기 자신이 역원인 것은 $x^2\equiv1$의 해뿐.`,
        solution: M`
$p=2$는 자명. $p$가 홀수라 하자. $1\le a\le p-1$은 각각 $\bmod p$ 역원을 유일하게 가진다.
$a^2\equiv1$ ⟺ $p\mid(a-1)(a+1)$ ⟺ $a\equiv\pm1$. 따라서 $1$과 $p-1$만 자기 역원이고 나머지 $2,\dots,p-2$는 서로 다른 짝으로 묶여 곱이 $1$.
$(p-1)!\equiv1\cdot(p-1)\equiv-1$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-group',
    title: '군과 부분군, 순환군',
    summary: '군의 정의와 예, 원소의 위수, 부분군 판정법, 순환군과 그 부분군.',
    concept: M`
**군.** 집합 $G$와 연산 $\cdot$이 (1) 결합법칙, (2) 항등원 $e$, (3) 모든 원소의 역원을 가지면 군. 교환법칙까지 성립하면 아벨군.

**예.**

- $(\mathbb Z,+)$, $(\mathbb Q^\times,\cdot)$, $(\mathbb Z_n,+)$ (덧셈 $\bmod n$)
- $\mathbb Z_n^\times$: $n$과 서로소인 잉여류의 곱셈군, 위수 $\varphi(n)$
- 대칭군 $S_n$ (치환들, 위수 $n!$), 정이면체군 $D_n$ (정$n$각형의 대칭, 위수 $2n$)
- $GL_n(\mathbb R)$ (가역행렬), $SL_n(\mathbb R)$ ($\det=1$)

**기본 성질.** 항등원·역원은 유일, $(ab)^{-1}=b^{-1}a^{-1}$, 소거법칙 $ab=ac\Rightarrow b=c$.

**원소의 위수.** $a^k=e$인 최소의 양의 정수 $k$ = $|a|$. $a^m=e\iff|a|\mid m$.

**부분군 판정.** $H\ne\varnothing$이고 $a,b\in H\Rightarrow ab^{-1}\in H$. (유한이면 곱에 닫혀 있기만 하면 충분.)

**순환군.** $G=\langle a\rangle=\{a^k\}$. 무한이면 $\mathbb Z$와, 위수 $n$이면 $\mathbb Z_n$과 동형.
순환군의 부분군은 순환군이다. $\mathbb Z_n$에서 $k$의 위수는 $\frac n{\gcd(k,n)}$이고, 생성원은 $\gcd(k,n)=1$인 $k$들.
`,
    proofs: [
      {
        title: '항등원·역원의 유일성과 $(ab)^{-1}$',
        statement: M`군에서 항등원과 각 원소의 역원은 유일하고, $(ab)^{-1}=b^{-1}a^{-1}$.`,
        proof: M`
$e,e'$이 항등원이면 $e=ee'=e'$. $b,c$가 $a$의 역원이면 $b=be=b(ac)=(ba)c=ec=c$.
$(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=e$이고 역원은 유일하므로 $(ab)^{-1}=b^{-1}a^{-1}$. (양말 신고 신발 신기 — 벗을 땐 반대 순서.)`,
      },
      {
        title: '순환군의 부분군은 순환군',
        statement: M`$G=\langle a\rangle$의 부분군 $H$는 순환군이다.`,
        proof: M`
$H=\{e\}$면 자명. 아니면 $a^k\in H$ ($k>0$)인 것이 있다(역원도 $H$에 있으므로). 그런 최소의 $m$을 잡는다.
$a^n\in H$이면 $n=mq+r$ ($0\le r<m$), $a^r=a^n(a^m)^{-q}\in H$. 최소성으로 $r=0$, 즉 $a^n=(a^m)^q$.
따라서 $H=\langle a^m\rangle$.`,
      },
    ],
    examples: [
      {
        title: '$\\mathbb Z_n^\\times$가 순환인가',
        problem: M`$\mathbb Z_5^\times$와 $\mathbb Z_8^\times$가 순환군인지 판정하여라.`,
        solution: M`
$\mathbb Z_5^\times=\{1,2,3,4\}$: $2^1=2,2^2=4,2^3=3,2^4=1$이므로 $\langle2\rangle$ — 순환, $\cong\mathbb Z_4$.
$\mathbb Z_8^\times=\{1,3,5,7\}$: $3^2=9\equiv1$, $5^2=25\equiv1$, $7^2=49\equiv1$. 위수 4인 원소가 없으므로 순환 아님 ($\cong\mathbb Z_2\times\mathbb Z_2$).`,
      },
      {
        title: '비가환군',
        problem: M`$S_3$에서 $\sigma=(1\,2)$, $\tau=(1\,3)$일 때 $\sigma\tau$와 $\tau\sigma$를 구하여라. (오른쪽 치환을 먼저 적용)`,
        solution: M`
$\sigma\tau$: $1\xrightarrow\tau3\xrightarrow\sigma3$, $3\xrightarrow\tau1\xrightarrow\sigma2$, $2\to2\to1$. 따라서 $\sigma\tau=(1\,3\,2)$.
$\tau\sigma$: $1\to2\to2$, $2\to1\to3$, $3\to3\to1$. $\tau\sigma=(1\,2\,3)$. 서로 다르므로 $S_3$는 비가환 (가장 작은 비가환군, 위수 6).`,
      },
      {
        title: '원소의 위수',
        problem: M`$\mathbb Z_{12}$에서 $8$의 위수와 $\langle8\rangle$을 구하여라.`,
        solution: M`$\frac{12}{\gcd(8,12)}=\frac{12}4=3$. $\langle8\rangle=\{0,8,4\}=\langle4\rangle$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`모든 원소가 $x^2=e$를 만족하는 군은 아벨군임을 보여라.`,
        solution: M`$x^2=e$는 $x=x^{-1}$. 따라서 $ab=(ab)^{-1}=b^{-1}a^{-1}=ba$.`,
      },
      {
        difficulty: 1,
        problem: M`$\mathbb Z_{12}$의 생성원을 모두 구하고, 부분군을 모두 나열하여라.`,
        answer: M`생성원 $1,5,7,11$; 부분군 $\langle d\rangle$ ($d=1,2,3,4,6,12$의 6개)`,
        solution: M`
생성원: $\gcd(k,12)=1$인 $k$.
부분군은 순환이고 위수는 $12$의 약수마다 하나씩: $\langle1\rangle,\langle2\rangle,\langle3\rangle,\langle4\rangle,\langle6\rangle,\langle0\rangle$ (위수 $12,6,4,3,2,1$).`,
      },
      {
        difficulty: 2,
        problem: M`유한군 $G$의 공집합이 아닌 부분집합 $H$가 연산에 닫혀 있으면 부분군임을 보여라.`,
        hint: M`$a\in H$의 거듭제곱 $a,a^2,\dots$은 유한 개이므로 반복된다.`,
        solution: M`
$a\in H$. $a,a^2,a^3,\dots\in H$이고 $G$가 유한이므로 $a^i=a^j$ ($i<j$)가 생긴다. 소거하면 $a^{j-i}=e$, 따라서 $e\in H$이고 $a^{-1}=a^{j-i-1}\in H$ ($j-i-1\ge0$, $a^0=e$).
(무한군에서는 거짓: $\mathbb N\subset(\mathbb Z,+)$.)`,
      },
      {
        difficulty: 3,
        problem: M`정사각형의 대칭군 $D_4$에서 $90^\circ$ 회전을 $r$, 한 반사를 $s$라 할 때 $srs=r^{-1}$임을 보이고, $D_4=\{e,r,r^2,r^3,s,rs,r^2s,r^3s\}$임을 설명하여라.`,
        solution: M`
꼭짓점을 반시계 방향으로 $1,2,3,4$, $s$를 꼭짓점 $1$과 $3$을 지나는 대각선에 대한 반사라 하자: $s=(2\,4)$, $r=(1\,2\,3\,4)$.
$srs$: $1\xrightarrow s1\xrightarrow r2\xrightarrow s4$, $4\to2\to3\to3$, … 계산하면 $(1\,4\,3\,2)=r^{-1}$. 기하적으로 "뒤집고, 돌리고, 다시 뒤집으면" 반대로 돈 것과 같다.
모든 대칭은 회전(4개) 또는 반사(4개)이고, 반사는 $r^ks$로 표현된다. 위수 $8=2\cdot4$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-lagrange',
    title: '잉여류와 라그랑주 정리',
    summary: '좌잉여류, 라그랑주 정리, 지표, 원소의 위수는 군의 위수를 나눈다, 소수 위수 군, 오일러 정리의 군론적 증명.',
    concept: M`
**잉여류.** 부분군 $H\le G$와 $g\in G$에 대해 좌잉여류 $gH=\{gh:h\in H\}$.

- $aH=bH\iff a^{-1}b\in H$.
- 좌잉여류들은 $G$를 분할하고(동치관계 $a\sim b\iff a^{-1}b\in H$), 모두 $H$와 크기가 같다.

**라그랑주 정리.** $G$가 유한이면 $|G|=[G:H]\cdot|H|$. 특히 $|H|$는 $|G|$를 나눈다.
$[G:H]$ = 잉여류의 개수 (지표).

**따름정리.**

1. $|a|$는 $|G|$를 나눈다 ($\langle a\rangle$에 적용). 따라서 $a^{|G|}=e$.
2. $|G|=p$ (소수)이면 $G$는 순환군 (항등원이 아닌 아무 원소가 생성원).
3. **오일러 정리**: 군 $\mathbb Z_n^\times$ (위수 $\varphi(n)$)에 1을 적용하면 $a^{\varphi(n)}\equiv1$. 페르마 소정리는 $n=p$인 경우.

**역은 거짓.** $|G|$의 약수 $d$에 대해 위수 $d$인 부분군이 항상 있는 것은 아니다 ($A_4$는 위수 12이지만 위수 6인 부분군이 없다). 소수 거듭제곱에 대해서는 실로우 정리가 존재를 보장한다.
`,
    proofs: [
      {
        title: '라그랑주 정리',
        statement: M`유한군 $G$의 부분군 $H$에 대해 $|H|$는 $|G|$를 나눈다.`,
        proof: M`
(1) **분할**: $a\in aH$ ($e\in H$). $aH\cap bH\ne\varnothing$이면 $ah_1=bh_2$에서 $a=bh_2h_1^{-1}\in bH$이므로 $aH=a\cdot H\subseteq bHH=bH$, 대칭적으로 같다.
(2) **크기**: $h\mapsto gh$는 $H\to gH$ 전단사 (소거법칙으로 단사, 정의상 전사).
따라서 $G$는 크기 $|H|$인 서로소 집합 $[G:H]$개로 나뉘고 $|G|=[G:H]|H|$.`,
      },
      {
        title: '소수 위수 군은 순환',
        statement: M`$|G|=p$ (소수)이면 $G$는 순환군이다.`,
        proof: M`
$a\ne e$를 잡으면 $|\langle a\rangle|$는 $p$의 약수이고 $1$이 아니므로 $p$. 즉 $\langle a\rangle=G$.`,
      },
    ],
    examples: [
      {
        title: '좌잉여류와 우잉여류',
        problem: M`$G=S_3$, $H=\{e,(1\,2)\}$의 좌잉여류와 우잉여류를 모두 구하여라.`,
        solution: M`
$[G:H]=6/2=3$.
좌: $H$, $(1\,3)H=\{(1\,3),(1\,3)(1\,2)\}=\{(1\,3),(1\,2\,3)\}$, $(2\,3)H=\{(2\,3),(1\,3\,2)\}$.
우: $H$, $H(1\,3)=\{(1\,3),(1\,2)(1\,3)\}=\{(1\,3),(1\,3\,2)\}$, $H(2\,3)=\{(2\,3),(1\,2\,3)\}$.
$(1\,3)H\ne H(1\,3)$ — $H$는 정규부분군이 아니다 (다음 단원).`,
      },
      {
        title: '위수로 가능성 거르기',
        problem: M`위수 $6$인 군의 부분군의 위수로 가능한 값과, 원소의 위수로 가능한 값을 말하여라.`,
        solution: M`
라그랑주: 부분군 위수 $\in\{1,2,3,6\}$, 원소 위수 $\in\{1,2,3,6\}$.
($\mathbb Z_6$은 위수 6 원소가 있고, $S_3$은 없다 — 둘 다 실제로 가능.)`,
      },
      {
        title: '오일러 정리 활용',
        problem: M`$3^{100}$을 $20$으로 나눈 나머지를 구하여라.`,
        solution: M`
$\varphi(20)=20\cdot\frac12\cdot\frac45=8$, $\gcd(3,20)=1$. $3^8\equiv1$. $100=8\cdot12+4$이므로 $3^{100}\equiv3^4=81\equiv1$.
(사실 $3$의 위수는 $4$이고, $4\mid8$ — 라그랑주와 일치.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`위수 $15$인 군의 원소의 위수로 가능한 값은? 위수 $15$인 군에 위수 $4$인 부분군이 있을 수 있는가?`,
        answer: M`$1,3,5,15$; 없다`,
        solution: M`$15$의 약수. $4\nmid15$이므로 불가능.`,
      },
      {
        difficulty: 2,
        problem: M`위수 $4$인 군은 $\mathbb Z_4$ 또는 $\mathbb Z_2\times\mathbb Z_2$와 동형이고, 특히 아벨군임을 보여라.`,
        hint: M`위수 4인 원소가 있으면 순환. 없으면 모든 원소의 위수가 1 또는 2.`,
        solution: M`
원소의 위수는 $1,2,4$. 위수 4인 원소가 있으면 $G\cong\mathbb Z_4$.
없으면 모든 $x$에 대해 $x^2=e$이므로 아벨(앞 단원). $G=\{e,a,b,ab\}$이고 연산표가 $\mathbb Z_2\times\mathbb Z_2$와 같다.
(따라서 위수 $\le5$인 군은 모두 아벨, 가장 작은 비가환군은 위수 $6$인 $S_3$.)`,
      },
      {
        difficulty: 2,
        problem: M`$H\le K\le G$이고 $G$가 유한이면 $[G:H]=[G:K][K:H]$임을 보여라.`,
        solution: M`라그랑주로 $[G:H]=\frac{|G|}{|H|}=\frac{|G|}{|K|}\cdot\frac{|K|}{|H|}$.`,
      },
      {
        difficulty: 3,
        title: '라그랑주 역의 반례',
        problem: M`교대군 $A_4$ (위수 12)에는 위수 $6$인 부분군이 없음을 증명하여라. (사실: 지표 2인 부분군 $H$는 모든 $g$에 대해 $g^2\in H$를 만족한다. $A_4$에는 3-순환이 8개 있다.)`,
        hint: M`3-순환 $\sigma$에 대해 $\sigma=\sigma^4=(\sigma^2)^2$.`,
        solution: M`
위수 6인 부분군 $H$가 있다면 지표 2. 주어진 사실에서 모든 $g\in A_4$에 대해 $g^2\in H$.
3-순환 $\sigma$는 $\sigma^3=e$이므로 $\sigma=\sigma^4=(\sigma^2)^2\in H$. 즉 8개의 3-순환이 모두 $H$에 있어 $|H|\ge9>6$ — 모순.
(사실의 증명: 지표 2이면 잉여류가 $H$와 $G\setminus H$뿐. $g\notin H$일 때 $g^2\notin H$라면 $g^2\in gH$ (∵ $g^2\notin H$이므로 $g^2$은 다른 잉여류 $gH$에 속함), 즉 $g\in H$ — 모순.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-homo',
    title: '준동형사상, 정규부분군, 제1동형정리',
    summary: '준동형과 핵, 정규부분군과 몫군, 제1동형정리와 그 예들.',
    concept: M`
**준동형사상.** $\varphi:G\to G'$가 $\varphi(ab)=\varphi(a)\varphi(b)$. 그러면 $\varphi(e)=e'$, $\varphi(a^{-1})=\varphi(a)^{-1}$.
전단사 준동형 = 동형 ($G\cong G'$): 이름만 다르고 구조가 같음.

**핵.** $\ker\varphi=\{a:\varphi(a)=e'\}$. $\varphi$ 단사 ⟺ $\ker\varphi=\{e\}$ (선형사상과 똑같다).

**정규부분군.** $N\trianglelefteq G$ ⟺ 모든 $g$에 대해 $gNg^{-1}=N$ ⟺ $gN=Ng$.
아벨군의 부분군, 지표 2인 부분군, 준동형의 핵은 정규부분군.

**몫군.** $N$이 정규이면 잉여류 집합 $G/N$에 $(aN)(bN)=abN$이 **잘 정의되어** 군이 된다. 정규성은 바로 이 잘 정의됨을 위한 조건이다.

**제1동형정리.** $\varphi:G\to G'$가 준동형이면
$$G/\ker\varphi\ \cong\ \operatorname{im}\varphi.$$
"핵으로 나누면(=핵이 같게 보내는 것들을 한 점으로 보면) 상과 같아진다." 선형대수의 차원 정리의 군 버전이다: 유한군이면 $|G|=|\ker\varphi|\cdot|\operatorname{im}\varphi|$.
`,
    proofs: [
      {
        title: '핵은 정규부분군',
        statement: M`준동형 $\varphi:G\to G'$의 핵은 $G$의 정규부분군이다.`,
        proof: M`
부분군: $a,b\in\ker$이면 $\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}=e'$.
정규: $n\in\ker$, $g\in G$이면 $\varphi(gng^{-1})=\varphi(g)e'\varphi(g)^{-1}=e'$. 따라서 $gNg^{-1}\subseteq N$이고, $g^{-1}$에 대해서도 적용하면 같다.`,
      },
      {
        title: '제1동형정리',
        statement: M`준동형 $\varphi:G\to G'$, $K=\ker\varphi$에 대해 $\psi(aK)=\varphi(a)$는 동형사상 $G/K\to\operatorname{im}\varphi$이다.`,
        proof: M`
**잘 정의됨 & 단사**: $aK=bK\iff a^{-1}b\in K\iff\varphi(a)^{-1}\varphi(b)=e'\iff\varphi(a)=\varphi(b)$. ($\Rightarrow$ 방향이 잘 정의됨, $\Leftarrow$ 방향이 단사.)
**준동형**: $\psi(aKbK)=\psi(abK)=\varphi(ab)=\varphi(a)\varphi(b)$.
**전사**: $\operatorname{im}\varphi$의 원소는 $\varphi(a)=\psi(aK)$.`,
      },
    ],
    examples: [
      {
        title: '행렬식',
        problem: M`$\det:GL_n(\mathbb R)\to\mathbb R^\times$에 제1동형정리를 적용하여라.`,
        solution: M`
$\det(AB)=\det A\det B$이므로 준동형. 핵 $=SL_n(\mathbb R)$, 상 $=\mathbb R^\times$ ($\operatorname{diag}(c,1,\dots,1)$의 det가 $c$).
따라서 $SL_n\trianglelefteq GL_n$이고 $GL_n/SL_n\cong\mathbb R^\times$.`,
      },
      {
        title: '$\\mathbb Z/n\\mathbb Z$',
        problem: M`$\varphi:\mathbb Z\to\mathbb Z_n$, $\varphi(k)=k\bmod n$에 제1동형정리를 적용하여라.`,
        solution: M`덧셈 준동형, 전사, 핵 $=n\mathbb Z$. $\mathbb Z/n\mathbb Z\cong\mathbb Z_n$ — "나머지로 계산하기"의 정확한 의미.`,
      },
      {
        title: '원 위의 회전',
        problem: M`$\varphi:(\mathbb R,+)\to(S^1,\cdot)$, $\varphi(x)=e^{2\pi ix}$에 제1동형정리를 적용하여라. ($S^1=\{z\in\mathbb C:|z|=1\}$)`,
        solution: M`
$e^{2\pi i(x+y)}=e^{2\pi ix}e^{2\pi iy}$이므로 준동형. 전사이고 핵 $=\{x:e^{2\pi ix}=1\}=\mathbb Z$.
$\mathbb R/\mathbb Z\cong S^1$: 실수직선을 정수 간격으로 감으면 원이 된다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`지표가 $2$인 부분군은 정규부분군임을 보여라.`,
        solution: M`좌잉여류는 $H$와 $G\setminus H$, 우잉여류도 $H$와 $G\setminus H$. $g\in H$이면 $gH=H=Hg$, $g\notin H$이면 $gH=G\setminus H=Hg$.`,
      },
      {
        difficulty: 2,
        problem: M`준동형 $\varphi:\mathbb Z_6\to\mathbb Z_4$를 모두 구하여라.`,
        hint: M`$\varphi$는 $\varphi(1)=a$로 결정되고, $6\cdot1=0$이므로 $6a=0$ ($\bmod4$)이어야 한다.`,
        answer: M`2개: $\varphi(k)=0$, $\varphi(k)=2k$`,
        solution: M`
$\varphi(k)=ka$. 잘 정의되려면 $6a\equiv0\pmod4$, 즉 $a\in\{0,2\}$.
$a=0$: 자명 준동형. $a=2$: 상 $\{0,2\}$, 핵 $\{0,2,4\}$. 확인: $6/3=2=|\operatorname{im}|$ ✓.`,
      },
      {
        difficulty: 2,
        problem: M`부호 함수 $\operatorname{sgn}:S_n\to\{\pm1\}$ ($n\ge2$)가 전사 준동형일 때, 제1동형정리로 $|A_n|$을 구하여라. ($A_n=\ker\operatorname{sgn}$: 짝치환)`,
        answer: M`$\dfrac{n!}2$`,
        solution: M`$S_n/A_n\cong\{\pm1\}$이므로 $[S_n:A_n]=2$, $|A_n|=\frac{n!}2$. 또한 $A_n\trianglelefteq S_n$.`,
      },
      {
        difficulty: 3,
        problem: M`군 $G$의 중심 $Z(G)=\{z:\forall g,\ zg=gz\}$에 대해, $G/Z(G)$가 순환군이면 $G$는 아벨군임을 증명하여라.`,
        hint: M`$G/Z=\langle aZ\rangle$이면 모든 원소는 $a^kz$ ($z\in Z$) 꼴.`,
        solution: M`
$Z(G)$는 정규(모든 원소와 교환하므로 $gZg^{-1}=Z$). $G/Z=\langle aZ\rangle$이라 하자.
$x\in G$이면 $xZ=a^kZ$, 즉 $x=a^kz_1$. 마찬가지로 $y=a^lz_2$.
$xy=a^kz_1a^lz_2=a^{k+l}z_1z_2$ ($z$는 모든 것과 교환), $yx=a^{l+k}z_2z_1$. $z_1z_2=z_2z_1$이므로 $xy=yx$.
(따라서 비가환군에서 $G/Z(G)$는 결코 순환군이 아니다.)`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-ring',
    title: '환과 체',
    summary: '환, 영인자와 정역, 단원, 체, $\\mathbb Z_n$이 체일 조건, 이데알과 몫환, 다항식환으로 체 만들기.',
    concept: M`
**환.** 덧셈에 대해 아벨군, 곱셈이 결합법칙을 만족하고 분배법칙이 성립. (이 단원에서는 곱셈의 교환법칙과 항등원 $1$이 있는 가환환만 다룬다.)

**영인자와 정역.** $a,b\ne0$인데 $ab=0$이면 영인자. 영인자가 없으면 **정역** (예: $\mathbb Z$, $F[x]$). 정역에서는 곱셈 소거법칙이 성립한다.

**단원과 체.** 곱셈의 역원이 있는 원소가 단원. $0$이 아닌 모든 원소가 단원이면 **체** (예: $\mathbb Q,\mathbb R,\mathbb C,\mathbb Z_p$).
체 ⟹ 정역. 유한 정역 ⟹ 체.

**$\mathbb Z_n$.** $\bar a$가 단원 ⟺ $\gcd(a,n)=1$. 영인자 ⟺ $\gcd(a,n)>1$ (단 $a\not\equiv0$). 따라서 $\mathbb Z_n$이 체 ⟺ $n$이 소수.

**이데알과 몫환.** $I\subseteq R$가 덧셈 부분군이고 $r\in R,\ a\in I\Rightarrow ra\in I$이면 이데알. 몫환 $R/I$ (군의 정규부분군 역할).
$R/I$가 체 ⟺ $I$가 극대 이데알. $R/I$가 정역 ⟺ $I$가 소 이데알.

**다항식으로 체 만들기.** $F$가 체이고 $p(x)\in F[x]$가 기약이면 $F[x]/(p(x))$는 체. 예: $\mathbb R[x]/(x^2+1)\cong\mathbb C$ ($x\leftrightarrow i$).
`,
    proofs: [
      {
        title: '$\\mathbb Z_n$이 체일 조건',
        statement: M`$\mathbb Z_n$ ($n\ge2$)이 체 ⟺ $n$이 소수.`,
        proof: M`
($\Leftarrow$) $n=p$, $\bar a\ne0$이면 $\gcd(a,p)=1$이고 베주로 $ax+py=1$, 즉 $\bar a\bar x=1$.
($\Rightarrow$) $n=ab$ ($1<a,b<n$)이면 $\bar a\bar b=\bar0$인데 $\bar a,\bar b\ne0$ — 영인자가 있으므로 정역조차 아니다.`,
      },
      {
        title: '유한 정역은 체',
        statement: M`원소가 유한 개인 정역은 체이다.`,
        proof: M`
$a\ne0$을 고정하고 $f(x)=ax$를 생각하자. $ax=ay$이면 $a(x-y)=0$, 정역이므로 $x=y$: 단사.
유한집합에서 자기 자신으로의 단사는 전사이므로 $ax=1$인 $x$가 있다.`,
      },
    ],
    examples: [
      {
        title: '$\\mathbb Z_6$의 구조',
        problem: M`$\mathbb Z_6$의 영인자와 단원을 모두 구하여라.`,
        solution: M`단원: $\gcd(a,6)=1$인 $1,5$ ($5\cdot5=25\equiv1$). 영인자: $2,3,4$ ($2\cdot3=0$, $4\cdot3=0$).`,
      },
      {
        title: '$\\mathbb Z_7$에서 나눗셈',
        problem: M`체 $\mathbb Z_7$에서 $3x+4=1$을 풀어라.`,
        solution: M`$3x=-3=4$. $3^{-1}=5$ ($15\equiv1$). $x=5\cdot4=20\equiv6$. 검산: $18+4=22\equiv1$ ✓.`,
      },
      {
        title: '복소수를 다항식으로 만들기',
        problem: M`$\mathbb R[x]/(x^2+1)$의 원소는 어떻게 생겼고, 곱셈은 어떻게 되는가?`,
        solution: M`
나눗셈 정리로 모든 다항식은 $\bmod(x^2+1)$에서 $a+bx$로 유일하게 표현된다.
$(a+bx)(c+dx)=ac+(ad+bc)x+bdx^2\equiv(ac-bd)+(ad+bc)x$ ($x^2\equiv-1$).
이는 복소수 곱셈과 같다. $x^2+1$이 $\mathbb R$에서 기약이므로 체이고, $\cong\mathbb C$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        problem: M`$\mathbb Z_{12}$의 단원을 모두 구하고 각각의 역원을 구하여라.`,
        answer: M`$1,5,7,11$, 각자 자기 자신이 역원`,
        solution: M`$\gcd(a,12)=1$: $1,5,7,11$. $5^2=25\equiv1$, $7^2=49\equiv1$, $11^2=121\equiv1$.`,
      },
      {
        difficulty: 1,
        problem: M`$n\mathbb Z$가 $\mathbb Z$의 이데알임을 보이고, $\mathbb Z$는 $\mathbb Q$의 이데알이 아님을 보여라.`,
        solution: M`
$nk-nl=n(k-l)$, $r\cdot nk=n(rk)$. 이데알.
$\mathbb Z\subset\mathbb Q$: $\frac12\cdot1=\frac12\notin\mathbb Z$. (체의 이데알은 $\{0\}$과 자기 자신뿐이다.)`,
      },
      {
        difficulty: 2,
        problem: M`가우스 정수 $\mathbb Z[i]=\{a+bi:a,b\in\mathbb Z\}$의 단원을 모두 구하여라.`,
        hint: M`노름 $N(a+bi)=a^2+b^2$은 곱을 보존한다: $N(zw)=N(z)N(w)$.`,
        answer: M`$\pm1,\ \pm i$`,
        solution: M`$zw=1$이면 $N(z)N(w)=1$이고 노름은 음이 아닌 정수이므로 $N(z)=1$: $a^2+b^2=1$, $(a,b)=(\pm1,0),(0,\pm1)$. 이들은 실제로 단원이다.`,
      },
      {
        difficulty: 3,
        problem: M`$\mathbb Z_2[x]/(x^2+x+1)$이 원소 4개인 체임을 보이고, 곱셈표의 핵심(예: $x\cdot x$, $x\cdot(x+1)$)을 계산하여라.`,
        hint: M`$x^2+x+1$이 $\mathbb Z_2$에서 근이 없으면 (2차이므로) 기약.`,
        solution: M`
$\mathbb Z_2$에서 $0^2+0+1=1$, $1+1+1=1$이므로 근이 없고, 2차라서 기약. 따라서 몫환은 체.
원소: $0,1,x,x+1$ (나머지가 1차 이하, 계수 $\mathbb Z_2$).
$x\cdot x=x^2\equiv-x-1=x+1$, $x(x+1)=x^2+x\equiv1$. 즉 $x^{-1}=x+1$이고 $0$ 아닌 원소들의 곱셈군은 위수 3인 순환군 $\{1,x,x^2=x+1\}$.
(이것이 유한체 $\mathbb F_4$. 원소 수가 $p^n$인 체가 이렇게 만들어진다.)`,
      },
    ],
  },
  ],
});
})();
