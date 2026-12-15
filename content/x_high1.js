// 보강: 고1 수학, 대수 — 개념에서 쓴 공식의 증명과 응용·증명 문제
(function () {
const M = String.raw;
const X = (id, more) => MATH.extend(id, more);

X('h-poly', {
  proofs: [
    {
      title: '인수정리',
      statement: M`다항식 $f(x)$에 대해 $f(a)=0 \iff f(x)$는 $x-a$로 나누어떨어진다.`,
      proof: M`
나머지정리에 의해 $f(x)=(x-a)Q(x)+f(a)$.
($\Rightarrow$) $f(a)=0$이면 $f(x)=(x-a)Q(x)$. ($\Leftarrow$) $f(x)=(x-a)Q(x)$이면 $x=a$를 대입해 $f(a)=0$.`,
    },
    {
      title: '조립제법은 왜 맞는가',
      statement: M`$f(x)=a_3x^3+a_2x^2+a_1x+a_0$을 $x-a$로 나눈 몫을 $b_2x^2+b_1x+b_0$, 나머지를 $r$이라 하면 $b_2=a_3$, $b_1=a_2+ab_2$, $b_0=a_1+ab_1$, $r=a_0+ab_0$.`,
      proof: M`
$(x-a)(b_2x^2+b_1x+b_0)+r=b_2x^3+(b_1-ab_2)x^2+(b_0-ab_1)x+(r-ab_0)$.
이것이 $f(x)$와 항등적으로 같으므로 계수비교: $a_3=b_2$, $a_2=b_1-ab_2$, $a_1=b_0-ab_1$, $a_0=r-ab_0$.
정리하면 위 식이고, 조립제법의 "내려 쓰고, $a$를 곱해 다음 칸에 더한다"가 정확히 이 계산이다. 차수가 높아도 같다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '세 점을 지나는 이차식 (보간)',
      problem: M`측정값 $(1,2),\ (2,3),\ (3,6)$을 모두 지나는 이차함수 $p(x)$를 구하고 $p(4)$로 다음 값을 예측하라.`,
      hint: M`$p(x)=a(x-1)(x-2)+b(x-1)+2$처럼 두면 대입이 쉽다.`,
      answer: M`$p(x)=x^2-2x+3$, $p(4)=11$`,
      solution: M`
$p(1)=2$ ✓. $p(2)=b+2=3$ ⟹ $b=1$. $p(3)=2a+2+2=6$ ⟹ $a=1$.
$p(x)=(x-1)(x-2)+(x-1)+2=x^2-2x+3$, $p(4)=11$.
(이렇게 $n+1$개의 점을 지나는 $n$차 이하 다항식은 **하나뿐**이다 — 두 개라면 차가 $n+1$개의 근을 가진 $n$차 이하 다항식이 되어 $0$.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`정수 계수 다항식 $f(x)$와 정수 $a,b$에 대해 $f(a)-f(b)$는 $a-b$의 배수임을 증명하라. 이를 이용해 $f(1)=3$, $f(4)=8$인 정수 계수 다항식은 없음을 보여라.`,
      hint: M`$a^k-b^k=(a-b)(a^{k-1}+a^{k-2}b+\cdots+b^{k-1})$.`,
      solution: M`
$f(x)=\sum c_kx^k$이면 $f(a)-f(b)=\sum c_k(a^k-b^k)$이고 각 항이 $a-b$를 인수로 가진다 (괄호 안은 정수).
적용: $f(4)-f(1)=5$는 $4-1=3$의 배수여야 하는데 아니다. 따라서 그런 다항식은 없다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '유리근 찾기',
      problem: M`$x^3-x^2-8x+12$를 인수분해하라.`,
      hint: M`정수 계수이고 최고차항 계수가 $1$이면 정수근은 상수항 $12$의 약수 중에 있다.`,
      answer: M`$(x-2)^2(x+3)$`,
      solution: M`
$f(2)=8-4-16+12=0$이므로 $x-2$가 인수. 조립제법으로 나누면 몫 $x^2+x-6=(x+3)(x-2)$.
(정수근 $r$이 있으면 $r^3-r^2-8r=-12$의 좌변이 $r$의 배수이므로 $r\mid12$.)`,
    },
  ],
});

X('h-complex', {
  proofs: [
    {
      title: '근의 공식',
      statement: M`$a\ne0$이면 $ax^2+bx+c=0$의 근은 $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$.`,
      proof: M`
양변을 $a$로 나누고 완전제곱식을 만든다:
$x^2+\frac bax=-\frac ca$ ⟹ $\left(x+\frac b{2a}\right)^2=\frac{b^2}{4a^2}-\frac ca=\frac{b^2-4ac}{4a^2}$.
$D=b^2-4ac$의 제곱근(음수이면 $\sqrt{D}=\sqrt{-D}\,i$)을 취하면 $x+\frac b{2a}=\pm\frac{\sqrt D}{2a}$.`,
    },
    {
      title: M`$z$가 실수 $\iff z=\bar z$`,
      statement: M`복소수 $z$에 대해 $z+\bar z$와 $z\bar z$는 실수이고, $z$가 실수인 것은 $z=\bar z$와 동치다.`,
      proof: M`
$z=a+bi$이면 $z+\bar z=2a$, $z\bar z=a^2+b^2$ (실수).
$z=\bar z\iff a+bi=a-bi\iff 2bi=0\iff b=0$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '카르다노의 문제',
      problem: M`"합이 $10$, 곱이 $40$인 두 수"를 구하여라. (16세기 카르다노가 '불가능해 보이지만 계산은 된다'며 기록한 문제로, 복소수가 처음 등장한 계기 중 하나다.)`,
      answer: M`$5\pm\sqrt{15}\,i$`,
      solution: M`
두 수는 $t^2-10t+40=0$의 근. $D/4=25-40=-15$이므로 $t=5\pm\sqrt{15}i$.
확인: 합 $10$, 곱 $25+15=40$ ✓.`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`$x^2-2mx+m+2=0$이 서로 다른 두 **양의** 실근을 갖도록 하는 실수 $m$의 범위를 구하여라.`,
      answer: M`$m>2$`,
      solution: M`
세 조건: $D/4=m^2-m-2>0$ ⟹ $m<-1$ 또는 $m>2$. 두 근의 합 $2m>0$. 곱 $m+2>0$.
공통 범위 $m>2$.`,
    },
    {
      difficulty: 3,
      problem: M`$\alpha$가 $x^2-2x+4=0$의 한 근일 때 $\alpha^6$과 $\alpha^{10}$의 값을 구하여라.`,
      hint: M`양변에 $x+2$를 곱해 보자.`,
      answer: M`$\alpha^6=64$, $\alpha^{10}=-512\alpha$`,
      solution: M`
$(\alpha+2)(\alpha^2-2\alpha+4)=\alpha^3+8=0$ ⟹ $\alpha^3=-8$. 따라서 $\alpha^6=64$, $\alpha^9=-512$.
$\alpha^{10}=\alpha^9\cdot\alpha=-512\alpha$ ($\alpha=1\pm\sqrt3i$이므로 $-512\mp512\sqrt3i$).`,
    },
  ],
});

X('h-quadfunc', {
  proofs: [
    {
      title: '이차부등식의 해',
      statement: M`$a>0$이고 $ax^2+bx+c=a(x-\alpha)(x-\beta)$, $\alpha<\beta$이면 $ax^2+bx+c<0\iff\alpha<x<\beta$.`,
      proof: M`
$a>0$이므로 부호는 $(x-\alpha)(x-\beta)$의 부호와 같다. 두 인수의 부호를 구간별로 보면
$x<\alpha$: $(-)(-)>0$, $\alpha<x<\beta$: $(+)(-)<0$, $x>\beta$: $(+)(+)>0$.
그래프로는 "아래로 볼록한 포물선이 두 근 사이에서만 $x$축 아래에 있다"는 것과 같다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '공 던지기',
      problem: M`지상 $1.5$m 높이에서 위로 던진 공의 $t$초 후 높이가 $h=-5t^2+20t+1.5$ (m)이다. 최고 높이와 그 시각, 공이 땅에 닿는 시각을 구하여라.`,
      answer: M`$t=2$초에 $21.5$m, 약 $4.07$초에 땅에 닿음`,
      solution: M`
$h=-5(t-2)^2+21.5$. 최고 높이 $21.5$m ($t=2$).
$h=0$: $5t^2-20t-1.5=0$, $t=\frac{20+\sqrt{400+30}}{10}=\frac{20+\sqrt{430}}{10}\approx4.07$ (양수 근).`,
    },
    {
      difficulty: 2, kind: '응용', title: '매출 최대화',
      problem: M`어떤 상품을 $1000$원에 팔면 하루 $400$개가 팔리고, 가격을 $10$원 올릴 때마다 $2$개씩 덜 팔린다. 하루 매출이 최대가 되는 가격과 최대 매출을 구하여라.`,
      answer: M`$1500$원, $450000$원`,
      solution: M`
$x$번 올리면 가격 $1000+10x$, 판매량 $400-2x$.
$R=(1000+10x)(400-2x)=-20x^2+2000x+400000=-20(x-50)^2+450000$.
$x=50$: 가격 $1500$원, 판매량 $300$개, 매출 $450000$원.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`모든 실수 $a,b,c$에 대해 $a^2+b^2+c^2\ge ab+bc+ca$임을 증명하고 등호 조건을 구하여라.`,
      solution: M`
$2(a^2+b^2+c^2)-2(ab+bc+ca)=(a-b)^2+(b-c)^2+(c-a)^2\ge0$.
등호는 $a=b=c$.`,
    },
    {
      difficulty: 3,
      problem: M`$x^2-2ax+a+6=0$의 두 근이 모두 $1$보다 크도록 하는 $a$의 범위를 구하여라.`,
      hint: M`$f(x)=x^2-2ax+a+6$의 그래프로 생각: 판별식, 축의 위치, $f(1)$의 부호.`,
      answer: M`$3\le a<7$`,
      solution: M`
(1) 실근: $D/4=a^2-a-6\ge0$ ⟹ $a\le-2$ 또는 $a\ge3$.
(2) 축 $x=a>1$. (3) $f(1)=7-a>0$ ⟹ $a<7$.
공통: $3\le a<7$. ($a=3$이면 중근 $x=3$ — "두 근"을 중근 포함으로 보는 경우.)`,
    },
  ],
});

X('h-logic', {
  proofs: [
    {
      title: '명제와 대우는 참·거짓이 같다',
      statement: M`$P\subset Q\iff Q^c\subset P^c$.`,
      proof: M`
($\Rightarrow$) $x\in Q^c$이면 $x\notin Q$. 만약 $x\in P$이면 $P\subset Q$에 의해 $x\in Q$ — 모순. 따라서 $x\in P^c$.
($\Leftarrow$) 같은 논증을 $Q^c\subset P^c$에 적용하면 $(P^c)^c\subset(Q^c)^c$, 즉 $P\subset Q$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용',
      problem: M`조건 $p:\ |x-1|\le2$, $q:\ x\ge a$에 대해 $p$가 $q$이기 위한 충분조건이 되도록 하는 $a$의 최댓값을 구하여라.`,
      answer: M`$-1$`,
      solution: M`$P=[-1,3]$, $Q=[a,\infty)$. $P\subset Q\iff a\le-1$.`,
    },
    {
      difficulty: 2, kind: '증명', title: '비둘기집 원리',
      problem: M`$1$부터 $10$까지의 자연수 중 $6$개를 고르면, 그중 합이 $11$인 두 수가 반드시 있음을 증명하라.`,
      solution: M`
합이 $11$인 쌍 $\{1,10\},\{2,9\},\{3,8\},\{4,7\},\{5,6\}$의 다섯 "상자"로 $1$~$10$이 나뉜다.
$6$개를 고르면 비둘기집 원리에 의해 어떤 상자에서 두 수를 모두 고르게 된다. (귀류법: 각 상자에서 많아야 하나씩이면 최대 $5$개.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\sqrt2+\sqrt3$이 무리수임을 증명하라.`,
      hint: M`유리수 $r$이라 두고 제곱해 보자.`,
      solution: M`
$\sqrt2+\sqrt3=r$ (유리수)라 하면 $\sqrt3=r-\sqrt2$, 제곱하면 $3=r^2-2r\sqrt2+2$ ⟹ $\sqrt2=\frac{r^2-1}{2r}$.
우변은 유리수인데 $\sqrt2$는 무리수 — 모순. ($r\ne0$은 분명.)`,
    },
    {
      difficulty: 3, kind: '응용', title: '상자 만들기',
      problem: M`뚜껑 없는 직육면체 상자의 밑면이 정사각형이고 부피가 $32$이다. 겉넓이가 최소일 때의 치수와 최소 겉넓이를 산술-기하 평균으로 구하여라.`,
      hint: M`$S=x^2+\frac{128}x$의 $\frac{128}x$를 둘로 쪼개 세 항의 산술-기하를 쓰자.`,
      answer: M`밑변 $4$, 높이 $2$, 겉넓이 $48$`,
      solution: M`
밑변 $x$, 높이 $h=\frac{32}{x^2}$. $S=x^2+4xh=x^2+\frac{128}x=x^2+\frac{64}x+\frac{64}x\ge3\sqrt[3]{x^2\cdot\frac{64}x\cdot\frac{64}x}=3\cdot16=48$.
등호는 $x^2=\frac{64}x$, 즉 $x=4$, $h=2$. (3개 항의 산술-기하: $\frac{a+b+c}3\ge\sqrt[3]{abc}$.)`,
    },
  ],
});

X('h-count', {
  proofs: [
    {
      title: '순열의 공식',
      statement: M`서로 다른 $n$개에서 $r$개를 뽑아 일렬로 나열하는 경우의 수는 $_nP_r=n(n-1)\cdots(n-r+1)=\dfrac{n!}{(n-r)!}$.`,
      proof: M`첫 자리에 올 수 있는 것 $n$가지, 그 각각에 대해 둘째 자리 $n-1$가지, …, $r$번째 자리 $n-r+1$가지. 곱의 법칙.`,
    },
    {
      title: '원순열',
      statement: M`서로 다른 $n$개를 원형으로 배열하는 방법은 $(n-1)!$가지.`,
      proof: M`
일렬 배열 $n!$가지를 원 위에 놓으면, 회전해서 같은 배열이 되는 것이 각각 정확히 $n$개씩 있다(시작 위치 $n$가지). 따라서 $\frac{n!}n=(n-1)!$.
다른 관점: 한 사람의 자리를 고정하면 나머지 $n-1$명을 일렬로 세우는 것과 같다.`,
    },
    {
      title: '포함-배제 (두 집합)',
      statement: M`유한집합 $A,B$에 대해 $|A\cup B|=|A|+|B|-|A\cap B|$.`,
      proof: M`
$A\cup B$의 원소를 $|A|+|B|$로 세면 $A\cap B$의 원소는 두 번, 나머지는 한 번 세어진다. 그래서 한 번 빼 준다.
세 집합의 공식도 같은 생각: 원소가 $k$개의 집합에 속하면 $\binom k1-\binom k2+\binom k3=1$번 세어진다($k=1,2,3$에서 확인).`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '비밀번호',
      problem: M`$0$~$9$로 만드는 $4$자리 비밀번호(맨 앞에 $0$ 허용) 중 같은 숫자가 **적어도 한 번** 반복되는 것은 몇 개인가?`,
      answer: M`$4960$`,
      solution: M`여사건: 모두 다른 경우 $_{10}P_4=5040$. 전체 $10^4$에서 빼면 $4960$. ("적어도"는 여사건으로.)`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`$1$부터 $100$까지의 자연수 중 $2,3,5$ 어느 것으로도 나누어떨어지지 않는 수의 개수를 구하여라.`,
      answer: M`$26$`,
      solution: M`
$|A_2\cup A_3\cup A_5|=(50+33+20)-(16+10+6)+3=74$. ($A_6$: $16$, $A_{10}$: $10$, $A_{15}$: $6$, $A_{30}$: $3$.)
$100-74=26$.`,
    },
    {
      difficulty: 2, kind: '증명', title: '조합적 증명',
      problem: M`(1) $\displaystyle\sum_{k=0}^n{}_nC_k=2^n$, (2) $k\cdot{}_nC_k=n\cdot{}_{n-1}C_{k-1}$을 **세는 방법으로** 증명하라.`,
      solution: M`
(1) $n$명으로 된 집합의 부분집합 수: 각 사람을 넣거나 빼거나 → $2^n$. 크기별로 세면 $\sum_k{}_nC_k$.
(2) $n$명 중 $k$명의 위원회와 그중 위원장 1명 뽑기: 위원회를 먼저 → $_nC_k\cdot k$. 위원장을 먼저 뽑고 나머지 $n-1$명 중 $k-1$명 → $n\cdot{}_{n-1}C_{k-1}$.`,
    },
    {
      difficulty: 3, title: '교란순열',
      problem: M`편지 $4$통을 각자의 봉투 $4$개에 넣을 때, 모두 **엉뚱한** 봉투에 들어가는 방법의 수를 구하여라.`,
      hint: M`포함-배제: $A_i$ = $i$번 편지가 제자리.`,
      answer: M`$9$`,
      solution: M`
$4!-\binom41 3!+\binom42 2!-\binom43 1!+\binom44 0!=24-24+12-4+1=9$.
일반적으로 $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}\approx\frac{n!}e$ — 무작위로 넣으면 모두 틀릴 확률은 약 $\frac1e\approx0.37$.`,
    },
  ],
});

X('h-explog', {
  proofs: [
    {
      title: M`거듭제곱의 로그와 $a^{\log_ab}=b$`,
      statement: M`$\log_aM^k=k\log_aM$, $a^{\log_ab}=b$.`,
      proof: M`
$\log_aM=x$라 하면 $a^x=M$, $M^k=a^{kx}$이므로 $\log_aM^k=kx$.
$\log_ab=y$는 정의상 $a^y=b$인 수이므로 $a^{\log_ab}=a^y=b$.`,
    },
    {
      title: '상용로그와 자릿수',
      statement: M`$N\ge1$이고 $\log N=n+\alpha$ ($n$ 정수, $0\le\alpha<1$)이면 $N$은 $n+1$자리 수이다.`,
      proof: M`
$N=10^{n+\alpha}=10^\alpha\cdot10^n$이고 $1\le10^\alpha<10$. 따라서 $10^n\le N<10^{n+1}$.
$10^n$은 $n+1$자리 수 중 가장 작은 수, $10^{n+1}$은 $n+2$자리 수 중 가장 작은 수.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '지진과 pH',
      problem: M`(1) 지진 규모 $M$과 에너지 $E$는 $M=\frac23\log\frac E{E_0}$를 만족한다. 규모 $7$은 규모 $5$보다 에너지가 몇 배인가? (2) $\text{pH}=-\log[\text{H}^+]$이다. pH $3$인 용액의 수소 이온 농도는 pH $5$인 용액의 몇 배인가?`,
      answer: M`(1) $1000$배, (2) $100$배`,
      solution: M`
(1) $\log\frac{E_7}{E_5}=\frac32(7-5)=3$ ⟹ $10^3$배.
(2) $[\text{H}^+]=10^{-\text{pH}}$이므로 $\frac{10^{-3}}{10^{-5}}=100$배.`,
    },
    {
      difficulty: 2, kind: '응용', title: '복리와 72의 법칙',
      problem: M`연 $5\%$ 복리로 예금하면 원금이 처음으로 $2$배 이상이 되는 것은 몇 년 후인가? ($\log2=0.3010$, $\log1.05=0.0212$)`,
      answer: M`$15$년 후`,
      solution: M`
$1.05^n\ge2$ ⟺ $n\ge\frac{\log2}{\log1.05}=\frac{0.3010}{0.0212}\approx14.2$. 따라서 $15$년.
(어림셈 "72의 법칙": $72\div5\approx14.4$년.)`,
    },
    {
      difficulty: 2, kind: '응용', title: '데시벨',
      problem: M`소리의 크기 $L=10\log\frac I{I_0}$ (dB). 소리의 세기 $I$가 $2$배, $100$배가 되면 $L$은 각각 얼마 커지는가? ($\log2=0.3010$)`,
      answer: M`약 $3$dB, $20$dB`,
      solution: M`$10\log2\approx3.01$, $10\log100=20$. 곱셈이 덧셈으로 바뀌는 것이 로그 척도의 핵심이다.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$a,b,c>0$, $c\ne1$일 때 $a^{\log_cb}=b^{\log_ca}$임을 증명하라.`,
      solution: M`양변에 $\log_c$를 취하면 좌변 $\log_cb\cdot\log_ca$, 우변 $\log_ca\cdot\log_cb$ — 같다. $\log_c$는 일대일이므로 원래 식도 같다.`,
    },
  ],
});

X('h-trig', {
  proofs: [
    {
      title: '사인법칙',
      statement: M`삼각형 $ABC$의 외접원 반지름이 $R$이면 $\dfrac{a}{\sin A}=2R$ (다른 변도 같다).`,
      proof: M`
$B$에서 지름 $BA'$을 긋는다. $A$와 $A'$은 같은 호 $BC$에 대한 원주각이므로 ($A$가 예각일 때) $\angle A'=A$. 지름에 대한 원주각이므로 $\angle BCA'=90^\circ$.
직각삼각형 $BCA'$에서 $\sin A=\sin A'=\frac{a}{2R}$.
$A$가 둔각이면 $\angle A'=180^\circ-A$이고 $\sin$ 값이 같으므로 동일, $A=90^\circ$이면 $a=2R$로 바로 성립.`,
    },
    {
      title: '사인의 덧셈정리와 배각',
      statement: M`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$, $\sin2\theta=2\sin\theta\cos\theta$.`,
      proof: M`
코사인의 덧셈정리(위 증명)와 $\sin x=\cos\left(\frac\pi2-x\right)$를 쓴다:
$\sin(\alpha+\beta)=\cos\left(\left(\frac\pi2-\alpha\right)-\beta\right)=\cos\left(\frac\pi2-\alpha\right)\cos\beta+\sin\left(\frac\pi2-\alpha\right)\sin\beta=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.
$\beta=\alpha$로 두면 배각 공식.`,
    },
    {
      title: '삼각형의 넓이',
      statement: M`$S=\frac12bc\sin A$.`,
      proof: M`$C$에서 직선 $AB$에 내린 수선의 길이는 $b\sin A$ ($A$가 둔각이어도 $\sin(180^\circ-A)=\sin A$). 밑변 $c$, 높이 $b\sin A$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '삼각함수의 합성',
      problem: M`$3\sin x+4\cos x$의 최댓값과 최솟값을 구하여라.`,
      hint: M`$(3,4)$의 길이 $5$로 묶어 $5\sin(x+\varphi)$ 꼴로.`,
      answer: M`최댓값 $5$, 최솟값 $-5$`,
      solution: M`
$\cos\varphi=\frac35$, $\sin\varphi=\frac45$인 $\varphi$에 대해 $3\sin x+4\cos x=5(\sin x\cos\varphi+\cos x\sin\varphi)=5\sin(x+\varphi)$.
(코시-슈바르츠로도: $(3\sin x+4\cos x)^2\le(9+16)(\sin^2x+\cos^2x)=25$.)`,
    },
    {
      difficulty: 2, kind: '응용', title: '측량',
      problem: M`강 건너편 나무의 꼭대기를 지점 $A$에서 올려본각이 $30^\circ$, 나무 쪽으로 $20$m 다가간 지점 $B$에서 $45^\circ$였다. 나무의 높이를 구하여라.`,
      answer: M`$10(\sqrt3+1)\approx27.3$m`,
      solution: M`
높이 $h$. 나무까지의 거리: $A$에서 $\frac h{\tan30^\circ}=\sqrt3h$, $B$에서 $h$.
$\sqrt3h-h=20$ ⟹ $h=\frac{20}{\sqrt3-1}=10(\sqrt3+1)$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '두 배 사이의 거리',
      problem: M`두 배가 같은 항구에서 $60^\circ$ 벌어진 방향으로 각각 시속 $20$km, $30$km로 출발했다. $2$시간 후 두 배 사이의 거리는?`,
      answer: M`$20\sqrt7\approx52.9$km`,
      solution: M`$40$km, $60$km, 끼인각 $60^\circ$. $d^2=1600+3600-2\cdot40\cdot60\cdot\frac12=2800$, $d=20\sqrt7$.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$\sin3\theta=3\sin\theta-4\sin^3\theta$를 증명하고, 이를 이용해 $\sin18^\circ$의 값을 구하여라.`,
      hint: M`$\theta=18^\circ$이면 $2\theta=90^\circ-3\theta$이므로 $\sin2\theta=\cos3\theta$.`,
      answer: M`$\sin18^\circ=\dfrac{\sqrt5-1}4$`,
      solution: M`
$\sin3\theta=\sin2\theta\cos\theta+\cos2\theta\sin\theta=2\sin\theta\cos^2\theta+(1-2\sin^2\theta)\sin\theta=3\sin\theta-4\sin^3\theta$.
$\theta=18^\circ$: $\sin2\theta=\cos3\theta$ ⟹ $2\sin\theta\cos\theta=4\cos^3\theta-3\cos\theta$. $\cos\theta\ne0$으로 나누면 $2s=4(1-s^2)-3$ ($s=\sin\theta$).
$4s^2+2s-1=0$, $s>0$이므로 $s=\frac{-1+\sqrt5}4$. (코사인 3배각 $\cos3\theta=4\cos^3\theta-3\cos\theta$도 같은 방법으로 나온다.)`,
    },
  ],
});

X('h-seq', {
  proofs: [
    {
      title: '등차수열의 합 (가우스의 방법)',
      statement: M`$S_n=a_1+\cdots+a_n=\dfrac{n(a_1+a_n)}2$.`,
      proof: M`
$S_n$을 거꾸로 써서 더한다: $2S_n=(a_1+a_n)+(a_2+a_{n-1})+\cdots+(a_n+a_1)$.
$a_k+a_{n+1-k}=2a+(n-1)d=a_1+a_n$ (모든 $k$)이므로 $2S_n=n(a_1+a_n)$.`,
    },
    {
      title: '세제곱의 합',
      statement: M`$\displaystyle\sum_{k=1}^nk^3=\left\{\frac{n(n+1)}2\right\}^2$.`,
      proof: M`
$k^2(k+1)^2-(k-1)^2k^2=k^2\{(k+1)^2-(k-1)^2\}=4k^3$.
$k=1$부터 $n$까지 더하면 망원합으로 $n^2(n+1)^2=4\sum k^3$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '적금',
      problem: M`매월 초 $10$만 원씩 월 $1\%$ 복리로 $12$개월 적립하면 $12$개월 말 원리합계는? ($1.01^{12}=1.1268$)`,
      answer: M`약 $128$만 원 ($1280680$원)`,
      solution: M`
첫 달 납입금은 $12$개월 이자를 받아 $10\cdot1.01^{12}$, …, 마지막 달은 $10\cdot1.01$ (만 원).
합 $=10\cdot\frac{1.01(1.01^{12}-1)}{0.01}=10\cdot1.01\cdot12.68=128.068$만 원.`,
    },
    {
      difficulty: 3, kind: '응용', title: '대출 상환',
      problem: M`$1000$만 원을 월 $1\%$ 복리로 빌려 매월 말 같은 금액 $A$를 $12$번 갚아 끝내려 한다. $A$를 구하여라. ($1.01^{12}=1.1268$)`,
      hint: M`"빌린 돈이 12개월 뒤 불어난 값" = "갚은 돈들이 12개월 말까지 불어난 값의 합".`,
      answer: M`약 $88.9$만 원`,
      solution: M`
$1000\cdot1.01^{12}=A(1.01^{11}+\cdots+1)=A\cdot\frac{1.01^{12}-1}{0.01}$.
$A=\frac{1000\cdot0.01\cdot1.1268}{0.1268}\approx88.86$만 원. 총 상환액 약 $1066$만 원.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\displaystyle\sum_{k=1}^nk(k+1)=\frac{n(n+1)(n+2)}3$을 망원합으로 증명하라.`,
      hint: M`$k(k+1)(k+2)-(k-1)k(k+1)=3k(k+1)$.`,
      solution: M`
힌트의 식을 $k=1,\dots,n$에 대해 더하면 좌변은 $n(n+1)(n+2)-0$. 따라서 $3\sum k(k+1)=n(n+1)(n+2)$.
($\sum k^2=\sum k(k+1)-\sum k$로 제곱의 합 공식도 다시 얻는다.)`,
    },
  ],
});

X('h-induct', {
  proofs: [
    {
      title: '$a_{n+1}=pa_n+q$의 일반항',
      statement: M`$p\ne1$, $\alpha=\frac q{1-p}$이면 $a_n=\alpha+(a_1-\alpha)p^{n-1}$.`,
      proof: M`
$\alpha=p\alpha+q$이므로 점화식에서 빼면 $a_{n+1}-\alpha=p(a_n-\alpha)$.
따라서 $b_n=a_n-\alpha$는 공비 $p$인 등비수열: $b_n=b_1p^{n-1}$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '하노이의 탑',
      problem: M`원판 $n$개의 하노이 탑을 옮기는 최소 횟수 $a_n$은 $a_1=1$, $a_{n+1}=2a_n+1$을 만족한다. 그 이유를 설명하고 $a_n$을 구하여라.`,
      answer: M`$a_n=2^n-1$`,
      solution: M`
$n+1$개를 옮기려면 위의 $n$개를 보조 기둥으로($a_n$번), 가장 큰 원판을 목표로(1번), $n$개를 다시 그 위로($a_n$번). 가장 큰 원판이 움직이려면 위가 비어 있어야 하므로 이보다 줄일 수 없다.
$a_{n+1}+1=2(a_n+1)$ ⟹ $a_n+1=2^n$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '직선이 평면을 나누는 영역',
      problem: M`어느 두 직선도 평행하지 않고 어느 세 직선도 한 점에서 만나지 않는 $n$개의 직선은 평면을 몇 개의 영역으로 나누는가?`,
      answer: M`$1+\dfrac{n(n+1)}2$`,
      solution: M`
$n$번째 직선은 기존 $n-1$개와 $n-1$개의 점에서 만나 $n$개의 조각으로 나뉘고, 각 조각이 영역 하나를 둘로 나눈다. $a_n=a_{n-1}+n$, $a_0=1$.
$a_n=1+\sum_{k=1}^nk=1+\frac{n(n+1)}2$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '계단 오르기',
      problem: M`한 번에 $1$칸 또는 $2$칸씩 오를 때 $10$칸 계단을 오르는 방법의 수를 구하여라.`,
      answer: M`$89$`,
      solution: M`
$n$칸에 도착하는 마지막 걸음은 $1$칸 또는 $2$칸이므로 $c_n=c_{n-1}+c_{n-2}$, $c_1=1$, $c_2=2$.
$1,2,3,5,8,13,21,34,55,89$ — 피보나치 수열.`,
    },
    {
      difficulty: 3, kind: '증명', title: '강한 귀납법',
      problem: M`$2$ 이상의 모든 자연수는 소수들의 곱으로 나타낼 수 있음을 증명하라.`,
      hint: M`"$2,\dots,k$가 모두 성립하면 $k+1$도 성립"을 보이는 강한 귀납법.`,
      solution: M`
$2$는 소수. $2,\dots,k$가 모두 소수의 곱이라 가정하자.
$k+1$이 소수면 끝. 아니면 $k+1=ab$, $2\le a,b\le k$이고 가정에 의해 $a,b$가 각각 소수의 곱이므로 $k+1$도 그렇다.
(보통 귀납법처럼 "바로 전 단계"만 쓰면 안 된다: $k+1$의 약수는 $k$와 상관이 없다.)`,
    },
  ],
});
})();
