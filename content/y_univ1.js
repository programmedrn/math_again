// 증명 연습 세트: 수학의 기초, 해석학 — 단원마다 증명 문제 위주 6개(배운 성질을 복습하는 적용 문제 포함)
(function () {
const M = String.raw;
const P = (id, problems) => MATH.extend(id, { problems });

P('u-proof', [
  { difficulty: 2, kind: '증명', title: M`귀류법: $\log_2 3$은 무리수`,
    problem: M`$\log_23$이 무리수임을 증명하여라.`,
    hint: M`$\log_23=\frac pq$라 두면 $2^p=3^q$.`,
    solution: M`$\log_23>0$이므로 유리수라면 자연수 $p,q$로 $\log_23=\dfrac pq$. 그러면 $2^{p/q}=3$, 즉 $2^p=3^q$.
좌변은 짝수($p\ge1$), 우변은 홀수 — 모순. 따라서 무리수. (소인수분해의 유일성을 쓰지 않고 홀짝만으로 끝난다.)` },
  { difficulty: 3, kind: '증명', title: M`$4k+3$ 꼴 소수는 무한히 많다`,
    problem: M`$4k+3$ 꼴의 소수가 무한히 많음을 증명하여라.`,
    hint: M`유한하다고 가정하고 $N=4p_1p_2\cdots p_r-1$을 생각한다. 홀수인 수들의 곱이 $4k+3$ 꼴이려면?`,
    solution: M`유한하다고 하고 그 전부를 $p_1,\dots,p_r$이라 하자. $N=4p_1\cdots p_r-1$은 $4k+3$ 꼴의 홀수.
$4k+1$ 꼴끼리의 곱은 $(4a+1)(4b+1)=4(\cdots)+1$로 다시 $4k+1$ 꼴이다. 그러므로 $N$의 소인수가 모두 $4k+1$ 꼴이면 $N\equiv1\pmod4$가 되어 모순 — $N$은 $4k+3$ 꼴 소인수 $q$를 가진다.
$q$는 어떤 $p_i$와 같아야 하지만, $p_i\mid N$이면 $p_i\mid4p_1\cdots p_r-N=1$이 되어 모순. 따라서 무한히 많다.` },
  { difficulty: 2, kind: '증명', title: M`귀납법: $\sum 1/k^2\le 2-1/n$`,
    problem: M`모든 자연수 $n$에 대해 $\displaystyle\sum_{k=1}^n\frac1{k^2}\le2-\frac1n$임을 증명하고, $\sum\frac1{k^2}$이 수렴함을 결론지어라.`,
    hint: M`그대로 "$\le2$"를 귀납하면 실패한다. 더 강한 명제가 귀납에는 더 쉽다.`,
    solution: M`$n=1$: $1\le1$. $n$에서 성립하면
$$\sum_{k=1}^{n+1}\frac1{k^2}\le2-\frac1n+\frac1{(n+1)^2}\le2-\frac1{n+1}\iff\frac1{(n+1)^2}\le\frac1n-\frac1{n+1}=\frac1{n(n+1)},$$
마지막은 $n(n+1)\le(n+1)^2$이므로 참.
부분합은 증가하고 $2$로 위로 유계이므로 단조수렴정리에 의해 수렴한다. (실제 값은 $\pi^2/6$.)` },
  { difficulty: 1, kind: '증명', title: M`대우로 증명`,
    problem: M`정수 $n$에 대해 $n^2-6n+5$가 짝수이면 $n$은 홀수임을 증명하여라.`,
    solution: M`대우: $n$이 짝수이면 $n^2-6n+5$는 홀수. $n=2m$이면 $4m^2-12m+5=2(2m^2-6m+2)+1$로 홀수. 대우가 참이므로 원명제도 참.` },
  { difficulty: 2, kind: '증명', title: M`강한 귀납법: $4a+5b$로 표현`,
    problem: M`$12$ 이상의 모든 정수 $n$은 음이 아닌 정수 $a,b$로 $n=4a+5b$로 쓸 수 있음을 증명하여라. $11$은 왜 안 되는가?`,
    solution: M`기저: $12=4\cdot3$, $13=4\cdot2+5$, $14=4+5\cdot2$, $15=5\cdot3$.
단계: $n\ge16$이면 $n-4\ge12$이고 (강한 귀납 가정으로) $n-4=4a+5b$, 따라서 $n=4(a+1)+5b$.
$11$: $b=0,1,2$이면 $11-5b=11,6,1$ 중 $4$의 배수가 없다. (일반적으로 서로소 $p,q$에 대해 표현 불가능한 최대 수는 $pq-p-q$: 여기선 $20-9=11$.)` },
  { difficulty: 2, kind: '응용', title: M`정의의 부정 쓰기`,
    problem: M`"수열 $(a_n)$이 $L$로 수렴한다"의 정의를 쓰고 그 부정을 양화사로 정확히 쓴 뒤, 이를 이용해 $a_n=(-1)^n$이 $1$로 수렴하지 않음을 보여라.`,
    solution: M`정의: $\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-L|<\varepsilon$.
부정: $\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |a_n-L|\ge\varepsilon$. (양화사를 바꾸고 마지막 부등식만 뒤집는다.)
적용: $\varepsilon=1$로 잡자. 어떤 $N$이든 $n\ge N$인 홀수 $n$을 고르면 $|a_n-1|=|-1-1|=2\ge1$. 따라서 $1$로 수렴하지 않는다.` },
]);

P('u-sets', [
  { difficulty: 2, kind: '증명', title: M`상과 합집합·교집합`,
    problem: M`$f:X\to Y$, $A,B\subseteq X$에 대해 (1) $f(A\cup B)=f(A)\cup f(B)$, (2) $f(A\cap B)\subseteq f(A)\cap f(B)$를 증명하고, (3) $f$가 단사이면 (2)에서 등호가 성립함을 보여라.`,
    solution: M`(1) $y\in f(A\cup B)\iff\exists x\in A\cup B,\ f(x)=y\iff(\exists x\in A)$ 또는 $(\exists x\in B)$ ⟺ $y\in f(A)\cup f(B)$.
(2) $y=f(x)$, $x\in A\cap B$이면 $y\in f(A)$이고 $y\in f(B)$.
(3) $y\in f(A)\cap f(B)$: $y=f(a)=f(b)$ ($a\in A,\ b\in B$). 단사이므로 $a=b\in A\cap B$, $y\in f(A\cap B)$.
반례(단사 아닐 때): $f(x)=x^2$, $A=\{1\}$, $B=\{-1\}$: $f(A\cap B)=\varnothing$, $f(A)\cap f(B)=\{1\}$.` },
  { difficulty: 2, kind: '증명', title: M`단사이면 왼쪽 역함수가 있다`,
    problem: M`$A\ne\varnothing$이고 $f:A\to B$가 단사이면 $g\circ f=\mathrm{id}_A$인 $g:B\to A$가 존재함을 증명하여라.`,
    solution: M`$a_0\in A$를 하나 고정하자. $g(b)=\begin{cases}a&(b=f(a)\text{인 }a\text{가 있을 때})\\a_0&(b\notin f(A))\end{cases}$.
단사이므로 $b=f(a)$인 $a$는 많아야 하나 — $g$가 잘 정의된다. 그러면 $g(f(a))=a$. ($A=\varnothing$이고 $B\ne\varnothing$이면 $B\to A$ 함수가 없으니 가정이 필요하다.)` },
  { difficulty: 2, kind: '증명', title: M`함수가 만드는 동치관계`,
    problem: M`$f:X\to Y$에 대해 $x\sim x'\iff f(x)=f(x')$이 동치관계임을 보이고, 동치류 전체의 집합 $X/{\sim}$에서 $f(X)$로 가는 전단사가 있음을 증명하여라.`,
    solution: M`반사·대칭·추이는 등호의 성질에서 바로 나온다.
$\bar f:X/{\sim}\to f(X)$, $\bar f([x])=f(x)$. 잘 정의됨: $[x]=[x']\Rightarrow f(x)=f(x')$. 단사: $f(x)=f(x')\Rightarrow x\sim x'\Rightarrow[x]=[x']$. 전사: $f(X)$의 원소는 어떤 $f(x)=\bar f([x])$.
(이것이 나중에 군·환의 **제1동형정리**의 집합 버전이다.)` },
  { difficulty: 1, kind: '증명', title: M`일반화된 드모르간 법칙`,
    problem: M`집합족 $\{A_i\}_{i\in I}$에 대해 $\left(\bigcup_{i}A_i\right)^c=\bigcap_iA_i^c$, $\left(\bigcap_iA_i\right)^c=\bigcup_iA_i^c$를 증명하여라.`,
    solution: M`$x\in\left(\bigcup A_i\right)^c\iff\neg(\exists i:\ x\in A_i)\iff\forall i:\ x\notin A_i\iff x\in\bigcap A_i^c$.
둘째는 첫째를 $A_i^c$에 적용하고 여집합을 취하면 된다. 핵심: 여집합은 "$\exists$ ↔ $\forall$"을 바꾼다.` },
  { difficulty: 2, kind: '응용', title: M`유리수를 동치류로 만들기`,
    problem: M`$\mathbb Z\times(\mathbb Z\setminus\{0\})$에서 $(a,b)\sim(c,d)\iff ad=bc$가 동치관계임을 보여라. 추이성 증명에서 $b,d\ne0$이 어디에 쓰이는가?`,
    solution: M`반사 $ab=ba$, 대칭 자명. 추이: $ad=bc$, $cf=de$라 하자. $adf=bcf=bde$이므로 $d(af-be)=0$. $d\ne0$이고 $\mathbb Z$에는 영인자가 없으므로 $af=be$, 즉 $(a,b)\sim(e,f)$.
동치류 $[(a,b)]$가 바로 분수 $\frac ab$이다 — "$\frac12=\frac24$"는 이 동치관계를 말한 것.` },
  { difficulty: 1, kind: '응용', title: M`함수와 단사의 개수`,
    problem: M`$|A|=m$, $|B|=n$일 때 $A\to B$ 함수의 개수가 $n^m$, 단사의 개수가 $n(n-1)\cdots(n-m+1)$임을 보여라. $m>n$이면 단사가 없다는 것은 어떤 원리인가?`,
    solution: M`$A=\{a_1,\dots,a_m\}$의 각 원소 상을 차례로 정한다: 함수는 각각 $n$가지 ⟹ $n^m$. 단사는 앞에서 쓴 값을 피해야 하므로 $n,\ n-1,\dots,\ n-m+1$가지.
$m>n$이면 곱에 $0$이 나온다: **비둘기집 원리**(원소 $m$개를 칸 $n$개에 넣으면 어떤 칸에 둘 이상).` },
]);

P('u-card', [
  { difficulty: 1, kind: '증명', title: M`$\mathbb Z$는 가산`,
    problem: M`$f:\mathbb N\to\mathbb Z$, $f(n)=\begin{cases}n/2&(n\text{ 짝수})\\-(n-1)/2&(n\text{ 홀수})\end{cases}$가 전단사임을 증명하여라.`,
    solution: M`$f(1),f(2),f(3),\dots=0,1,-1,2,-2,\dots$
단사: 짝수끼리·홀수끼리는 식이 단사, 짝수의 상은 양수, 홀수의 상은 $0$ 이하라 겹치지 않는다. 전사: $k>0$이면 $f(2k)=k$, $k\le0$이면 $f(1-2k)=k$.` },
  { difficulty: 2, kind: '증명', title: M`유한 문자열 전체는 가산`,
    problem: M`알파벳 $\{0,1\}$의 유한 길이 문자열 전체의 집합 $S$가 가산임을 증명하여라. (반면 무한 문자열 전체는 비가산이었다.)`,
    solution: M`$S=\bigcup_{n\ge0}S_n$, $S_n$ = 길이 $n$인 문자열 ($|S_n|=2^n$, 유한). 가산 개의 유한집합의 합집합은 가산.
명시적으로: 문자열 $w$에 이진수 "$1w$"의 값을 대응시키면 단사 $S\to\mathbb N$ (앞에 $1$을 붙여 앞자리 $0$을 보존).` },
  { difficulty: 2, kind: '증명', title: M`서로소인 열린구간의 모임은 가산`,
    problem: M`$\mathbb R$의 서로소인 (공집합이 아닌) 열린구간들의 모임 $\mathcal F$는 가산임을 증명하여라.`,
    solution: M`각 구간 $I\in\mathcal F$에서 유리수 $q_I\in I$를 하나 고른다(조밀성). 구간들이 서로소이므로 $I\ne J\Rightarrow q_I\ne q_J$: $I\mapsto q_I$는 $\mathcal F\to\mathbb Q$ 단사. $\mathbb Q$가 가산이므로 $\mathcal F$도 가산.` },
  { difficulty: 3, kind: '증명', title: M`단조함수의 불연속점은 가산`,
    problem: M`증가함수 $f:\mathbb R\to\mathbb R$의 불연속점의 집합이 가산임을 증명하여라.`,
    hint: M`증가함수는 각 점에서 좌·우극한이 존재한다. 불연속점에서는 "점프" 구간이 생긴다.`,
    solution: M`증가함수는 $f(a^-)=\sup_{x<a}f(x)$, $f(a^+)=\inf_{x>a}f(x)$가 존재하고 $f(a^-)\le f(a)\le f(a^+)$. $a$에서 불연속 ⟺ $f(a^-)<f(a^+)$.
$a<b$이면 $f(a^+)\le f(b^-)$이므로 점프 구간 $J_a=(f(a^-),f(a^+))$들은 서로소이다. 위 문제에 의해 이런 구간의 모임은 가산.` },
  { difficulty: 3, kind: '증명', title: M`$\mathbb R^2$와 $\mathbb R$은 대등`,
    problem: M`$|(0,1)\times(0,1)|=|(0,1)|$임을 증명하여라. ($|(0,1)|=|\mathbb R|$은 이미 안다.)`,
    hint: M`슈뢰더-베른슈타인: 양방향 단사만 만들면 된다. 소수 전개는 $0.4999\cdots$가 아닌 쪽으로 고정.`,
    solution: M`$(0,1)\to(0,1)^2$: $x\mapsto(x,\tfrac12)$, 단사.
$(0,1)^2\to(0,1)$: $x=0.x_1x_2\cdots$, $y=0.y_1y_2\cdots$ ($9$가 끝없이 반복되지 않는 전개로 고정)에 대해 $g(x,y)=0.x_1y_1x_2y_2\cdots$.
$g(x,y)=g(x',y')$이면 이 소수 자리들이 같다 — 단, 두 소수 전개가 같은 수를 나타내는 경우는 $9$ 반복이 있을 때뿐인데, 합친 전개에는 $9$ 반복이 없으므로(x, y 각각 9 반복이 없다) 자리가 일치하고, $x=x'$, $y=y'$. 단사.
슈뢰더-베른슈타인으로 전단사가 존재한다.` },
  { difficulty: 2, kind: '증명', title: M`무한집합은 가산 무한 부분집합을 가진다`,
    problem: M`$A$가 무한집합이면 단사 $\mathbb N\to A$가 존재함을 증명하여라. (선택공리를 자유롭게 써도 된다.)`,
    solution: M`$A\ne\varnothing$이므로 $a_1\in A$. $a_1,\dots,a_n$을 고른 뒤 $A\setminus\{a_1,\dots,a_n\}$은 공집합이 아니다($A$가 유한이 아니므로) — 거기서 $a_{n+1}$을 고른다.
귀납적으로 서로 다른 $a_1,a_2,\dots$가 정해지고 $n\mapsto a_n$이 단사. 결론: 가산 무한은 "가장 작은" 무한이다.` },
]);

P('u-complete', [
  { difficulty: 1, kind: '증명', title: M`상한과 양수배`,
    problem: M`$A$가 공집합이 아니고 위로 유계이며 $c>0$이면 $\sup(cA)=c\sup A$임을 증명하여라. $c<0$이면?`,
    solution: M`$s=\sup A$. 모든 $a$에 대해 $ca\le cs$이므로 $cs$는 $cA$의 상계. 다른 상계 $u$에 대해 $ca\le u\Rightarrow a\le u/c$, 즉 $u/c$가 $A$의 상계라 $s\le u/c$, $cs\le u$. 따라서 최소 상계.
$c<0$이면 부등호가 뒤집혀 $\sup(cA)=c\inf A$.` },
  { difficulty: 1, kind: '증명', title: M`부분집합의 상한`,
    problem: M`$\varnothing\ne A\subseteq B$이고 $B$가 위로 유계이면 $\sup A\le\sup B$임을 증명하여라.`,
    solution: M`$\sup B$는 $B$의 상계이므로 $A$의 상계이기도 하다. $\sup A$는 $A$의 **최소** 상계이므로 $\sup A\le\sup B$.` },
  { difficulty: 2, kind: '증명', title: M`정수 부분(바닥 함수)의 존재`,
    problem: M`모든 실수 $x$에 대해 $n\le x<n+1$인 정수 $n$이 유일하게 존재함을 증명하여라.`,
    hint: M`아르키메데스 성질로 후보를 유한하게 만들고, 자연수의 정렬성(최소 원소 존재)을 쓴다.`,
    solution: M`존재: 아르키메데스 성질로 $-m<x<m$인 자연수 $m$이 있다. $S=\{k\in\mathbb Z:\ k>x\}$는 공집합이 아니고($m\in S$) $-m$보다 큰 정수들이므로 최소 원소 $k_0$가 있다. $n=k_0-1$이면 $n\notin S$이므로 $n\le x$, 그리고 $x<k_0=n+1$.
유일: $n\le x<n+1$, $n'\le x<n'+1$이면 $|n-n'|<1$이고 정수이므로 $n=n'$.` },
  { difficulty: 1, kind: '증명', title: M`$\inf\{1/n\}=0$`,
    problem: M`$\inf\left\{\frac1n:n\in\mathbb N\right\}=0$임을 증명하여라. 어떤 성질이 결정적인가?`,
    solution: M`$0$은 하계. $\varepsilon>0$이면 아르키메데스 성질로 $n>\frac1\varepsilon$, 즉 $\frac1n<\varepsilon$이므로 $\varepsilon$은 하계가 아니다. 따라서 최대 하계는 $0$.
결정적인 건 아르키메데스 성질 — 무한소가 있는 순서체에서는 이것이 실패한다.` },
  { difficulty: 2, kind: '응용', title: M`상한·하한 구하기`,
    problem: M`$A=\left\{\dfrac m{m+n}:m,n\in\mathbb N\right\}$의 상한과 하한을 구하고, 각각 $A$에 속하는지 판정하여라.`,
    solution: M`모든 원소는 $0$과 $1$ 사이(양 끝 제외). $n=1$, $m\to\infty$: $\frac m{m+1}\to1$이므로 임의의 $\varepsilon$에 대해 $1-\varepsilon$보다 큰 원소가 있다 ⟹ $\sup A=1$. 마찬가지로 $m=1$, $n\to\infty$에서 $\inf A=0$.
$\frac m{m+n}=1\iff n=0$, $=0\iff m=0$ 모두 불가능 — 둘 다 $A$에 속하지 않는다.` },
  { difficulty: 2, kind: '증명', title: M`$\mathbb Q$는 완비가 아니다`,
    problem: M`$S=\{q\in\mathbb Q:\ q>0,\ q^2<2\}$는 $\mathbb Q$ 안에서 위로 유계이지만 $\mathbb Q$ 안에 상한이 없음을 증명하여라.`,
    hint: M`유리수 상한 $s$가 있다면 $s^2<2$, $s^2>2$를 각각 모순으로. $s^2=2$는 유리수에서 불가능.`,
    solution: M`$2$는 상계. 유리수 상한 $s$가 있다고 하자. $s^2\ne2$ ($\sqrt2$는 무리수).
$s^2<2$: $t=s+h$ ($0<h<1$ 유리수)로 $t^2\le s^2+h(2s+1)<2$가 되게 $h<\frac{2-s^2}{2s+1}$를 고르면 $t\in S$, $t>s$ — 상계 모순.
$s^2>2$: $t=s-h$로 $t^2\ge s^2-2sh>2$가 되게 $h<\frac{s^2-2}{2s}$를 고르면 $t$도 상계이고 $t<s$ — 최소성 모순. 따라서 $\mathbb Q$는 상한 공리를 만족하지 않는다.` },
]);

P('u-seqlim', [
  { difficulty: 1, kind: '증명', title: M`ε-N 증명`,
    problem: M`ε-N 정의로 $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$를 증명하여라.`,
    solution: M`$\left|\dfrac{2n+1}{n+3}-2\right|=\dfrac5{n+3}<\dfrac5n$. $\varepsilon>0$에 대해 $N>\dfrac5\varepsilon$인 자연수를 잡으면 $n\ge N$일 때 $\dfrac5n\le\dfrac5N<\varepsilon$.` },
  { difficulty: 2, kind: '증명', title: M`역수의 극한`,
    problem: M`$a_n\to a\ne0$이고 모든 $a_n\ne0$이면 $\dfrac1{a_n}\to\dfrac1a$임을 증명하여라.`,
    hint: M`먼저 충분히 큰 $n$에서 $|a_n|\ge\frac{|a|}2$임을 보인다.`,
    solution: M`$\varepsilon=\frac{|a|}2$로 $n\ge N_1$이면 $|a_n-a|<\frac{|a|}2$, 따라서 $|a_n|>\frac{|a|}2$.
$\left|\dfrac1{a_n}-\dfrac1a\right|=\dfrac{|a-a_n|}{|a_n||a|}<\dfrac2{|a|^2}|a_n-a|$. $n\ge N_2$에서 $|a_n-a|<\frac{|a|^2}2\varepsilon$이 되게 하면, $n\ge\max(N_1,N_2)$에서 $<\varepsilon$.` },
  { difficulty: 2, kind: '증명', title: M`제곱근의 극한`,
    problem: M`$a_n\ge0$이고 $a_n\to a$이면 $\sqrt{a_n}\to\sqrt a$임을 증명하여라.`,
    solution: M`$a=0$: $\varepsilon>0$에 대해 $a_n<\varepsilon^2$ (충분히 큰 $n$)이면 $\sqrt{a_n}<\varepsilon$.
$a>0$: $|\sqrt{a_n}-\sqrt a|=\dfrac{|a_n-a|}{\sqrt{a_n}+\sqrt a}\le\dfrac{|a_n-a|}{\sqrt a}\to0$.` },
  { difficulty: 2, kind: '증명', title: M`극한은 순서를 보존한다`,
    problem: M`모든 $n$에서 $a_n\le b_n$이고 $a_n\to a$, $b_n\to b$이면 $a\le b$임을 증명하여라. $a_n<b_n$이어도 $a<b$는 아닐 수 있음을 예로 보여라.`,
    solution: M`$a>b$라 하고 $\varepsilon=\frac{a-b}2$. 충분히 큰 $n$에서 $a_n>a-\varepsilon=\frac{a+b}2$, $b_n<b+\varepsilon=\frac{a+b}2$이므로 $a_n>b_n$ — 모순.
예: $a_n=0<b_n=\frac1n$이지만 극한은 둘 다 $0$. 극한을 취하면 엄격한 부등호가 등호를 포함하는 것으로 약해진다.` },
  { difficulty: 1, kind: '응용', title: M`극한의 성질로 계산`,
    problem: M`$\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)$을 구하고, 각 단계에서 어떤 극한 성질을 썼는지 밝혀라.`,
    answer: M`$\dfrac12$`,
    solution: M`$\sqrt{n^2+n}-n=\dfrac n{\sqrt{n^2+n}+n}=\dfrac1{\sqrt{1+1/n}+1}$.
$\frac1n\to0$ ⟹ $1+\frac1n\to1$ (합) ⟹ $\sqrt{1+1/n}\to1$ (위의 제곱근 정리) ⟹ 분모 $\to2$ (합) ⟹ 역수 $\to\frac12$ (역수 정리, $2\ne0$).` },
  { difficulty: 1, kind: '증명', title: M`$0$으로 가는 수열 × 유계 수열`,
    problem: M`$a_n\to0$이고 $(b_n)$이 유계이면 $a_nb_n\to0$임을 증명하고, $\dfrac{\sin n}{n}\to0$에 적용하여라.`,
    solution: M`$|b_n|\le B$ ($B>0$). $|a_nb_n|\le B|a_n|$이고, $n\ge N$에서 $|a_n|<\frac\varepsilon B$이면 $|a_nb_n|<\varepsilon$.
$a_n=\frac1n\to0$, $b_n=\sin n$, $|b_n|\le1$. (곱의 극한 공식은 $\sin n$이 수렴하지 않으므로 쓸 수 없다 — 이 정리가 필요한 이유.)` },
]);

P('u-cauchy', [
  { difficulty: 2, kind: '증명', title: M`교대 조화급수의 부분합은 코시`,
    problem: M`$s_n=\displaystyle\sum_{k=1}^n\frac{(-1)^{k+1}}k$에 대해 $m>n$이면 $|s_m-s_n|\le\dfrac1{n+1}$임을 보이고, $(s_n)$이 수렴함을 결론지어라.`,
    solution: M`$|s_m-s_n|=\left|\dfrac1{n+1}-\dfrac1{n+2}+\dfrac1{n+3}-\cdots\pm\dfrac1m\right|$.
둘씩 묶으면 $\left(\frac1{n+1}-\frac1{n+2}\right)+\cdots\ge0$, 또 첫 항 뒤를 묶으면 $\frac1{n+1}-\left(\frac1{n+2}-\frac1{n+3}\right)-\cdots\le\frac1{n+1}$. 따라서 $0\le|\cdots|\le\frac1{n+1}$.
$\frac1{n+1}<\varepsilon$이 되는 $N$을 잡으면 코시 조건 성립 ⟹ $\mathbb R$의 완비성으로 수렴.` },
  { difficulty: 2, kind: '증명', title: M`수렴하지 않으면 멀리 떨어진 부분수열이 있다`,
    problem: M`$(a_n)$이 $L$로 수렴하지 않으면, 어떤 $\varepsilon_0>0$과 부분수열 $(a_{n_k})$가 있어 모든 $k$에서 $|a_{n_k}-L|\ge\varepsilon_0$임을 증명하여라.`,
    solution: M`부정: $\exists\varepsilon_0\ \forall N\ \exists n\ge N:\ |a_n-L|\ge\varepsilon_0$.
$N=1$로 $n_1$을 고르고, $N=n_k+1$로 $n_{k+1}>n_k$를 고르기를 반복하면 증가하는 첨자열이 얻어진다.` },
  { difficulty: 3, kind: '증명', title: M`모든 수렴 부분수열의 극한이 같으면`,
    problem: M`$(a_n)$이 유계이고, 수렴하는 모든 부분수열의 극한이 $L$이면 $a_n\to L$임을 증명하여라. 유계 조건이 없으면 거짓임을 예로 보여라.`,
    solution: M`$a_n\not\to L$이라 하면 위 문제로 $|a_{n_k}-L|\ge\varepsilon_0$인 부분수열이 있다. 이것도 유계이므로 볼차노-바이어슈트라스로 수렴하는 부분수열 $a_{n_{k_j}}\to L'$을 가진다. 그런데 $|L'-L|\ge\varepsilon_0$ (순서 보존)이므로 $L'\ne L$ — 가정에 모순.
반례: $a_n=n$ ($n$ 홀수), $0$ ($n$ 짝수). 수렴하는 부분수열은 결국 $0$인 항들뿐이라 극한이 모두 $0$이지만 수열은 발산.` },
  { difficulty: 1, kind: '증명', title: M`차이가 기하급수적으로 줄면 코시`,
    problem: M`모든 $n$에서 $|a_{n+1}-a_n|\le\dfrac1{2^n}$이면 $(a_n)$이 코시 수열임을 증명하여라. "$|a_{n+1}-a_n|\to0$"만으로는 부족함을 예로 보여라.`,
    solution: M`$m>n$: $|a_m-a_n|\le\sum_{k=n}^{m-1}\frac1{2^k}<\frac1{2^{n-1}}$. 이것이 $\varepsilon$보다 작도록 $N$을 잡으면 된다.
반례: $a_n=\sqrt n$. $a_{n+1}-a_n=\frac1{\sqrt{n+1}+\sqrt n}\to0$이지만 $a_n\to\infty$. 이웃한 항의 차가 아니라 **모든 먼 항 사이**의 차가 작아야 한다.` },
  { difficulty: 1, kind: '응용', title: M`부분수열의 극한과 상극한·하극한`,
    problem: M`$a_n=(-1)^n+\dfrac1n$의 수렴하는 부분수열의 극한이 될 수 있는 값을 모두 구하고, $\limsup a_n$, $\liminf a_n$을 구하여라.`,
    solution: M`짝수 항 $1+\frac1{2k}\to1$, 홀수 항 $-1+\frac1{2k-1}\to-1$. 어떤 부분수열이든 짝수 항이나 홀수 항을 무한히 포함하므로, 수렴한다면 극한은 $1$ 또는 $-1$.
$\limsup a_n=1$, $\liminf a_n=-1$. 둘이 다르므로 $(a_n)$은 발산.` },
  { difficulty: 2, kind: '증명', title: M`코시 수열의 곱`,
    problem: M`$(a_n)$, $(b_n)$이 코시 수열이면 $(a_nb_n)$도 코시 수열임을 ($\mathbb R$의 완비성을 쓰지 않고) 증명하여라.`,
    hint: M`$a_mb_m-a_nb_n=a_m(b_m-b_n)+b_n(a_m-a_n)$. 코시 수열은 유계.`,
    solution: M`코시 수열은 유계: $|a_n|\le A$, $|b_n|\le B$. $|a_mb_m-a_nb_n|\le A|b_m-b_n|+B|a_m-a_n|$.
$m,n\ge N$이면 $|a_m-a_n|<\frac\varepsilon{2B}$, $|b_m-b_n|<\frac\varepsilon{2A}$가 되게 $N$을 잡으면 $<\varepsilon$. (이것은 유리수만으로 실수를 "코시 수열의 동치류"로 구성할 때 곱셈이 잘 정의되는 이유이기도 하다.)` },
]);

P('u-cont', [
  { difficulty: 1, kind: '증명', title: M`ε-δ: $x^2$의 연속성`,
    problem: M`ε-δ 정의로 $f(x)=x^2$이 $x=2$에서 연속임을 증명하여라.`,
    solution: M`$|x^2-4|=|x-2||x+2|$. $|x-2|<1$이면 $|x+2|<5$. 따라서 $\delta=\min\left(1,\frac\varepsilon5\right)$로 잡으면 $|x-2|<\delta\Rightarrow|x^2-4|<5\cdot\frac\varepsilon5=\varepsilon$.` },
  { difficulty: 1, kind: '증명', title: M`$\max(f,g)$의 연속성`,
    problem: M`$f,g$가 $a$에서 연속이면 $h=\max(f,g)$도 $a$에서 연속임을 증명하여라.`,
    solution: M`$\max(u,v)=\dfrac{u+v+|u-v|}2$. 연속함수의 합·차·상수배는 연속이고 $|\cdot|$은 연속($||u|-|v||\le|u-v|$)이며 연속함수의 합성은 연속이므로 $h$는 연속.` },
  { difficulty: 1, kind: '증명', title: M`부호 보존`,
    problem: M`$f$가 $a$에서 연속이고 $f(a)>0$이면, 어떤 $\delta>0$에 대해 $|x-a|<\delta$인 모든 $x$에서 $f(x)>0$임을 증명하여라.`,
    solution: M`$\varepsilon=\frac{f(a)}2>0$으로 정의를 적용: $|x-a|<\delta\Rightarrow|f(x)-f(a)|<\frac{f(a)}2\Rightarrow f(x)>\frac{f(a)}2>0$.
(이 사소해 보이는 성질이 사잇값 정리 증명의 핵심 단계다.)` },
  { difficulty: 2, kind: '증명', title: M`수평 현 정리`,
    problem: M`$f$가 $[0,2]$에서 연속이고 $f(0)=f(2)$이면 $f(c)=f(c+1)$인 $c\in[0,1]$이 있음을 증명하여라. (산을 올랐다 같은 높이로 내려오면, 수평거리 $1$만큼 떨어진 같은 높이의 두 지점이 있다.)`,
    solution: M`$g(x)=f(x+1)-f(x)$는 $[0,1]$에서 연속. $g(0)+g(1)=f(2)-f(0)=0$이므로 $g(0)$과 $g(1)$은 부호가 반대이거나 하나가 $0$. 사잇값 정리로 $g(c)=0$인 $c\in[0,1]$.` },
  { difficulty: 2, kind: '증명', title: M`$x\sin(1/x)$의 연속성`,
    problem: M`$f(x)=x\sin\frac1x$ ($x\ne0$), $f(0)=0$은 $\mathbb R$에서 연속임을 증명하여라. $g(x)=\sin\frac1x$, $g(0)=0$은 $0$에서 불연속임도 보여라.`,
    solution: M`$x\ne0$: 연속함수들의 합성·곱. $x=0$: $|f(x)-0|\le|x|$이므로 $\delta=\varepsilon$.
$g$: $x_n=\dfrac1{\pi/2+2n\pi}\to0$이지만 $g(x_n)=1\not\to0=g(0)$. 수열 판정으로 불연속.` },
  { difficulty: 1, kind: '응용', title: M`$x=\cos x$의 해`,
    problem: M`방정식 $x=\cos x$가 $\left(0,\frac\pi2\right)$에서 정확히 하나의 해를 가짐을 보여라.`,
    solution: M`$h(x)=x-\cos x$: $h(0)=-1<0$, $h(\frac\pi2)=\frac\pi2>0$. 사잇값 정리로 해가 존재.
$h'(x)=1+\sin x>0$ (구간에서)이므로 $h$는 증가 — 해는 하나.` },
]);

P('u-unif', [
  { difficulty: 2, kind: '증명', title: M`$x^2$은 균등연속이 아니다`,
    problem: M`$f(x)=x^2$은 $\mathbb R$에서 균등연속이 아님을 증명하여라. $[0,10]$에서는?`,
    solution: M`부정: $\exists\varepsilon\ \forall\delta\ \exists x,y:\ |x-y|<\delta,\ |f(x)-f(y)|\ge\varepsilon$.
$\varepsilon=1$. $\delta$가 주어지면 $x=\frac1\delta$, $y=x+\frac\delta2$: $|x^2-y^2|=\frac\delta2(2x+\frac\delta2)>\frac\delta2\cdot\frac2\delta=1$.
$[0,10]$에서는 닫힌 유계구간의 연속함수이므로 균등연속(하이네-칸토어) — 직접: $|x^2-y^2|\le20|x-y|$.` },
  { difficulty: 2, kind: '증명', title: M`균등연속의 합과 곱`,
    problem: M`$f,g$가 $D$에서 균등연속이면 $f+g$도 균등연속임을 증명하고, $fg$는 그렇지 않을 수 있음을 예로 보여라. $f,g$가 유계이기도 하면?`,
    solution: M`$\delta_1,\delta_2$로 각각 $\frac\varepsilon2$ 이내를 보장하고 $\delta=\min$을 쓰면 $|(f+g)(x)-(f+g)(y)|<\varepsilon$.
반례: $f=g=x$ (균등연속), $fg=x^2$은 $\mathbb R$에서 균등연속 아님(위 문제).
유계이면 $|f(x)g(x)-f(y)g(y)|\le|f(x)||g(x)-g(y)|+|g(y)||f(x)-f(y)|$로 균등연속.` },
  { difficulty: 1, kind: '증명', title: M`정의역이 바꾸는 균등수렴`,
    problem: M`$f_n(x)=\dfrac xn$은 $[0,1]$에서 $0$으로 균등수렴하지만, $\mathbb R$에서는 점별수렴만 하고 균등수렴하지 않음을 보여라.`,
    solution: M`$[0,1]$: $\sup|f_n|=\frac1n\to0$.
$\mathbb R$: 각 $x$에서 $\frac xn\to0$이지만 $\sup_x|f_n(x)|=\infty$ (예: $x=n$에서 $f_n=1$). 균등수렴 ⟺ $\sup|f_n-f|\to0$이므로 균등수렴 아님.` },
  { difficulty: 2, kind: '증명', title: M`균등연속이면 유계 (유계 구간)`,
    problem: M`$f$가 유계 구간 $(a,b)$에서 균등연속이면 $f$는 유계임을 증명하여라. $\frac1x$가 $(0,1)$에서 균등연속이 아님을 다시 설명하여라.`,
    solution: M`$\varepsilon=1$에 대한 $\delta$를 잡는다. $(a,b)$를 길이 $<\delta$인 유한개($n$개) 조각으로 나누고 각 조각에서 점 $x_i$를 하나 고정한다.
어떤 $x$든 자기 조각의 $x_i$와의 거리가 $<\delta$이므로 $|f(x)-f(x_i)|<1$, 즉 $|f(x)|<\max_i|f(x_i)|+1$. 유계.
$\frac1x$는 $(0,1)$에서 유계가 아니므로 균등연속일 수 없다.`,
    problem: M`$F(x)=\displaystyle\sum_{n=1}^\infty\frac{x^n}{n^2}$이 $[-1,1]$에서 균등수렴하여 연속함수임을 증명하여라.`,
    solution: M`$|x|\le1$이면 $\left|\frac{x^n}{n^2}\right|\le\frac1{n^2}=M_n$, $\sum M_n<\infty$. 바이어슈트라스 M-판정법으로 균등수렴. 각 부분합(다항식)이 연속이므로 균등극한 $F$도 연속.
(이 거듭제곱급수의 수렴반경은 $1$인데 끝점에서도 수렴·연속이다. 일반적으로는 끝점에서 연속이 보장되지 않는다 — 아벨 정리 참고.)` },
  { difficulty: 2, kind: '응용', title: M`균등수렴은 충분조건일 뿐`,
    problem: M`$f_n(x)=\dfrac{nx}{1+nx}$는 $[0,1]$에서 균등수렴하지 않지만 $\displaystyle\lim_{n\to\infty}\int_0^1f_n\,dx=\int_0^1\lim f_n\,dx$임을 직접 보여라.`,
    solution: M`점별 극한: $x>0$이면 $1$, $x=0$이면 $0$. 극한이 불연속이므로(연속함수의 균등극한은 연속) 균등수렴 아님.
$\int_0^1\frac{nx}{1+nx}dx=\int_0^1\left(1-\frac1{1+nx}\right)dx=1-\frac{\ln(1+n)}n\to1=\int_0^1\lim f_n$.
교훈: 균등수렴은 적분 교환의 **충분**조건. 필요조건은 아니고, 더 강력한 도구는 르베그 지배수렴정리다.` },
]);

P('u-taylor', [
  { difficulty: 1, kind: '증명', title: M`$e^x\ge1+x$`,
    problem: M`모든 실수 $x$에 대해 $e^x\ge1+x$임을 테일러 정리로 증명하여라. 등호는 언제인가?`,
    solution: M`$a=0$, $n=1$: $e^x=1+x+\dfrac{e^c}2x^2$ ($c$는 $0$과 $x$ 사이). 나머지항 $\ge0$이므로 $e^x\ge1+x$. 등호 ⟺ $x=0$.` },
  { difficulty: 2, kind: '응용', title: M`거듭제곱급수의 미분`,
    problem: M`$|x|<1$에서 $\dfrac1{1-x}=\sum_{n\ge0}x^n$을 항별 미분하여 $\displaystyle\sum_{n=1}^\infty nx^n=\frac x{(1-x)^2}$을 유도하고, $\displaystyle\sum_{n=1}^\infty\frac n{2^n}$을 구하여라.`,
    answer: M`$2$`,
    solution: M`수렴반경 안에서 거듭제곱급수는 항별 미분 가능: $\sum nx^{n-1}=\dfrac1{(1-x)^2}$. $x$를 곱하면 $\sum nx^n=\dfrac x{(1-x)^2}$.
$x=\frac12$: $\dfrac{1/2}{1/4}=2$. (확률: 동전을 앞면이 나올 때까지 던지는 횟수의 기댓값이 $2$.)` },
  { difficulty: 2, kind: '증명', title: M`볼록함수는 접선 위에 있다`,
    problem: M`$f$가 두 번 미분가능하고 $f''\ge0$이면 모든 $x,a$에 대해 $f(x)\ge f(a)+f'(a)(x-a)$임을 증명하여라.`,
    solution: M`$n=1$ 테일러: $f(x)=f(a)+f'(a)(x-a)+\dfrac{f''(c)}2(x-a)^2$. 나머지 $\ge0$.
응용: $f=-\ln x$ ($f''=\frac1{x^2}>0$)에 쓰면 $\ln x\le x-1$, 이로부터 산술-기하 평균 부등식을 얻을 수 있다.` },
  { difficulty: 1, kind: '응용', title: M`테일러로 극한 계산`,
    problem: M`$\displaystyle\lim_{x\to0}\frac{\sin x-x}{x^3}$과 $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$을 테일러 전개로 구하여라.`,
    answer: M`$-\dfrac16$, $\dfrac12$`,
    solution: M`$\sin x=x-\frac{x^3}6+O(x^5)$ ⟹ $\frac{-x^3/6+O(x^5)}{x^3}\to-\frac16$.
$e^x=1+x+\frac{x^2}2+O(x^3)$ ⟹ $\frac12$. (로피탈을 세 번 쓰는 것보다 빠르고, 왜 그 값인지 보인다.)` },
  { difficulty: 2, kind: '증명', title: M`비율로 수렴반경 구하기`,
    problem: M`$c_k\ne0$이고 $\left|\dfrac{c_{k+1}}{c_k}\right|\to L$ ($0<L<\infty$)이면 $\sum c_kx^k$의 수렴반경이 $\frac1L$임을 증명하여라.`,
    solution: M`비율판정법을 $a_k=c_kx^k$에 적용: $\left|\frac{a_{k+1}}{a_k}\right|\to L|x|$.
$|x|<\frac1L$이면 $L|x|<1$ ⟹ 절대수렴. $|x|>\frac1L$이면 $>1$ ⟹ 항이 $0$으로 가지 않아 발산. 따라서 수렴반경 $\frac1L$. ($L=0$이면 $\infty$, $L=\infty$이면 $0$.)` },
  { difficulty: 2, kind: '증명', title: M`이계도함수 판정법`,
    problem: M`$f''$이 $a$ 근방에서 연속이고 $f'(a)=0$, $f''(a)>0$이면 $f$는 $a$에서 극소임을 테일러 정리로 증명하여라.`,
    solution: M`$f''$의 연속성과 부호 보존으로 $|x-a|<\delta$에서 $f''>0$. 그 범위의 $x$에 대해 $f(x)=f(a)+0+\dfrac{f''(c)}2(x-a)^2$ ($c$도 그 범위) $\ge f(a)$. 극소.
($f''(a)=0$이면 판정 불가: $x^4$ (극소), $x^3$ (극값 아님).)` },
]);
})();
