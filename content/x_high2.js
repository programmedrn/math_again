// 보강: 미적분, 확률과 통계, 기하와 벡터 — 개념에서 쓴 공식의 증명과 응용·증명 문제
(function () {
const M = String.raw;
const X = (id, more) => MATH.extend(id, more);

X('h-series', {
  proofs: [
    {
      title: '등비급수의 합',
      statement: M`$|r|<1$이면 $\displaystyle\sum_{n=1}^\infty ar^{n-1}=\frac a{1-r}$이고, $|r|\ge1$, $a\ne0$이면 발산한다.`,
      proof: M`
$r\ne1$이면 $S_n=\frac{a(1-r^n)}{1-r}$. $|r|<1$이면 $r^n\to0$이므로 $S_n\to\frac a{1-r}$.
$|r|\ge1$이면 일반항 $ar^{n-1}$이 $0$으로 가지 않으므로 발산 (급수가 수렴하면 일반항은 $0$으로).
($|r|<1$일 때 $r^n\to0$: $|r|=\frac1{1+h}$, $h>0$이면 $(1+h)^n\ge1+nh$ (베르누이)이므로 $|r|^n\le\frac1{1+nh}\to0$.)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '순환소수',
      problem: M`순환소수 $0.\overline{36}=0.363636\cdots$을 등비급수로 보고 기약분수로 나타내라. 같은 방법으로 $0.999\cdots=1$임을 보여라.`,
      answer: M`$\dfrac4{11}$`,
      solution: M`
$0.36+0.0036+\cdots=\frac{0.36}{1-0.01}=\frac{36}{99}=\frac4{11}$.
$0.9+0.09+\cdots=\frac{0.9}{1-0.1}=1$. "$0.999\cdots$"는 부분합 수열의 극한을 뜻하므로 정확히 $1$이다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '튀는 공',
      problem: M`$10$m 높이에서 떨어뜨린 공이 땅에 닿을 때마다 직전 높이의 $\frac35$만큼 튀어 오른다. 공이 멈출 때까지 움직인 총 거리는?`,
      answer: M`$40$m`,
      solution: M`
처음 낙하 $10$. 이후 오르고 내리는 거리가 $2\cdot6,\ 2\cdot3.6,\dots$ (공비 $\frac35$).
$10+\frac{12}{1-3/5}=10+30=40$m.`,
    },
    {
      difficulty: 3, kind: '증명',
      problem: M`$\displaystyle\sum_{n=1}^\infty\frac1{n^2}$이 수렴함을 보여라. (값이 $\frac{\pi^2}6$이라는 것은 대학에서 다룬다.)`,
      hint: M`$n\ge2$에서 $\frac1{n^2}<\frac1{n(n-1)}=\frac1{n-1}-\frac1n$.`,
      solution: M`
부분합 $S_n=1+\sum_{k=2}^n\frac1{k^2}<1+\sum_{k=2}^n\left(\frac1{k-1}-\frac1k\right)=2-\frac1n<2$.
$S_n$은 증가하고 위로 유계이므로 수렴한다 (단조수렴정리 — 실수의 완비성). 조화급수와 달리 항이 "충분히 빨리" 줄어든다.`,
    },
  ],
});

X('h-limit', {
  proofs: [
    {
      title: '$\\lim\\frac{\\ln(1+x)}x=1$, $\\lim\\frac{e^x-1}x=1$',
      statement: M`$e=\lim_{x\to0}(1+x)^{1/x}$을 받아들이면 $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x=1$, $\displaystyle\lim_{x\to0}\frac{e^x-1}x=1$.`,
      proof: M`
$\frac{\ln(1+x)}x=\ln(1+x)^{1/x}\to\ln e=1$ ($\ln$의 연속성).
$t=e^x-1$로 두면 $x=\ln(1+t)$이고 $x\to0\iff t\to0$: $\frac{e^x-1}x=\frac t{\ln(1+t)}\to1$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '연속 복리',
      problem: M`연이율 $100\%$를 $1$년에 $n$번 나누어 복리로 계산하면 $1$년 후 원금의 $\left(1+\frac1n\right)^n$배가 된다. $n\to\infty$이면? 연이율 $r$이면?`,
      answer: M`$e\approx2.718$배, $e^r$배`,
      solution: M`
$\left(1+\frac1n\right)^n\to e$. 이율 $r$: $\left(1+\frac rn\right)^n=\left[\left(1+\frac rn\right)^{n/r}\right]^r\to e^r$.
($n=1$: $2$배, $n=12$: 약 $2.613$배, $n=365$: 약 $2.715$배.)`,
    },
    {
      difficulty: 2, kind: '응용', title: '이분법',
      problem: M`$x^3+x-1=0$이 $(0,1)$에서 실근을 가짐을 보이고, 구간을 반씩 줄여 근이 들어 있는 길이 $\frac14$의 구간을 찾아라.`,
      answer: M`$\left(\frac12,\frac34\right)$`,
      solution: M`
$f(0)=-1<0$, $f(1)=1>0$이고 연속 → 사잇값 정리.
$f\left(\frac12\right)=\frac18+\frac12-1<0$ → $\left(\frac12,1\right)$. $f\left(\frac34\right)=\frac{27}{64}+\frac34-1=\frac{11}{64}>0$ → $\left(\frac12,\frac34\right)$. (실제 근 $\approx0.682$.) 컴퓨터의 근 찾기 알고리즘의 기본 아이디어다.`,
    },
    {
      difficulty: 2, kind: '증명', title: '등산 문제',
      problem: M`어떤 사람이 오전 $7$시에 산 아래에서 출발해 오후 $5$시에 정상에 도착했고, 다음날 오전 $7$시에 정상에서 출발해 같은 길로 오후 $5$시에 내려왔다. 두 날 **같은 시각에 같은 지점**에 있었던 순간이 있음을 증명하라.`,
      hint: M`첫날 위치 $f(t)$, 둘째 날 위치 $g(t)$ (산 아래로부터의 길 위 거리). $h=f-g$.`,
      solution: M`
$h(t)=f(t)-g(t)$는 $[7,17]$에서 연속. $h(7)=0-L<0$, $h(17)=L-0>0$ ($L$: 길의 길이).
사잇값 정리로 $h(c)=0$인 $c$가 있다 — 그 시각에 같은 지점. (두 사람이 동시에 반대편에서 출발하면 반드시 만난다는 것과 같다.)`,
    },
  ],
});

X('h-deriv', {
  problems: [
    {
      difficulty: 1, kind: '응용', title: '속도와 가속도',
      problem: M`수직선 위를 움직이는 점의 위치가 $x(t)=t^3-6t^2+9t$이다. 운동 방향이 바뀌는 시각과 그때의 가속도를 구하여라.`,
      answer: M`$t=1$ (가속도 $-6$), $t=3$ (가속도 $6$)`,
      solution: M`
$v=3t^2-12t+9=3(t-1)(t-3)$, 부호가 $t=1,3$에서 바뀐다. $a=v'=6t-12$: $a(1)=-6$, $a(3)=6$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`정의를 이용해 $\left(\frac1x\right)'=-\frac1{x^2}$ ($x\ne0$)과 $(\sqrt x)'=\frac1{2\sqrt x}$ ($x>0$)를 증명하라.`,
      solution: M`
$\frac{\frac1{x+h}-\frac1x}h=\frac{-1}{x(x+h)}\to-\frac1{x^2}$.
$\frac{\sqrt{x+h}-\sqrt x}h=\frac{1}{\sqrt{x+h}+\sqrt x}\to\frac1{2\sqrt x}$ (유리화).
둘 다 $(x^r)'=rx^{r-1}$의 $r=-1,\frac12$인 경우다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '일차 근사',
      problem: M`접선을 이용해 $\sqrt{4.1}$의 근삿값을 구하여라.`,
      answer: M`$2.025$ (실제 $2.02485\cdots$)`,
      solution: M`$f(x)=\sqrt x$의 $x=4$에서의 접선: $f(4)+f'(4)(x-4)=2+\frac14(x-4)$. $x=4.1$: $2.025$. "곡선을 아주 가까이서 보면 직선"이 미분의 핵심 아이디어다.`,
    },
  ],
});

X('h-mvt', {
  proofs: [
    {
      title: '페르마: 극값에서 $f\'=0$',
      statement: M`$f$가 $(a,b)$의 점 $c$에서 극대(또는 극소)이고 $f'(c)$가 존재하면 $f'(c)=0$.`,
      proof: M`
극대라 하자. $c$ 근처에서 $f(c+h)-f(c)\le0$.
$h>0$이면 $\frac{f(c+h)-f(c)}h\le0$ → 우극한 $f'(c)\le0$. $h<0$이면 $\ge0$ → 좌극한 $f'(c)\ge0$. 따라서 $f'(c)=0$.
(역은 거짓: $x^3$은 $f'(0)=0$이지만 극값이 아니다.)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '구간 단속',
      problem: M`고속도로 구간 단속 카메라 두 대가 $10$km 떨어져 있다. 차가 두 카메라를 $4$분 간격으로 지났다면 제한속도 $100$km/h를 어긴 순간이 있었음을 평균값 정리로 설명하라.`,
      solution: M`평균 속력은 $\frac{10}{4/60}=150$km/h. 위치 함수가 미분가능하면 평균값 정리에 의해 순간 속력이 정확히 $150$km/h인 순간이 있다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '음료 캔',
      problem: M`부피가 $V$로 일정한 원기둥 캔의 겉넓이(위·아래 포함)가 최소가 되는 반지름 $r$과 높이 $h$의 관계를 구하여라.`,
      answer: M`$h=2r$ (높이 = 지름)`,
      solution: M`
$h=\frac V{\pi r^2}$, $S=2\pi r^2+2\pi rh=2\pi r^2+\frac{2V}r$.
$S'=4\pi r-\frac{2V}{r^2}=0$ ⟹ $V=2\pi r^3$ ⟹ $h=\frac{2\pi r^3}{\pi r^2}=2r$. $S'$이 $-\to+$로 바뀌므로 최소.
(실제 캔이 이보다 긴 것은 손에 쥐기, 재료 두께 등 다른 조건 때문이다.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`모든 실수 $x$에 대해 $e^x\ge1+x$임을 증명하라.`,
      solution: M`
$h(x)=e^x-1-x$, $h'(x)=e^x-1$. $x<0$에서 $h'<0$, $x>0$에서 $h'>0$이므로 $h$는 $x=0$에서 최소 $h(0)=0$.
(기하적으로: $y=1+x$는 $y=e^x$의 $x=0$에서의 접선이고, 아래로 볼록한 곡선은 접선 위에 있다.)`,
    },
  ],
});

X('h-diff2', {
  proofs: [
    {
      title: '몫의 미분법',
      statement: M`$g(x)\ne0$이면 $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$.`,
      proof: M`
먼저 $\left(\frac1g\right)'$: $\frac{\frac1{g(x+h)}-\frac1{g(x)}}h=-\frac{g(x+h)-g(x)}h\cdot\frac1{g(x+h)g(x)}\to-\frac{g'}{g^2}$ ($g$는 미분가능하므로 연속).
곱의 미분법으로 $\left(f\cdot\frac1g\right)'=\frac{f'}g-\frac{fg'}{g^2}$.`,
    },
    {
      title: '역함수의 미분법',
      statement: M`$f$가 미분가능하고 역함수 $g$를 가지며 $f'(a)\ne0$, $b=f(a)$이면 $g'(b)=\dfrac1{f'(a)}$.`,
      proof: M`
$f(g(x))=x$의 양변을 미분하면(연쇄법칙, $g$가 미분가능함을 인정) $f'(g(x))g'(x)=1$. $x=b$를 대입.
그래프로는: $y=f(x)$와 $y=g(x)$는 $y=x$에 대해 대칭이므로 접선의 기울기가 역수가 된다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '풍선 (관련 변화율)',
      problem: M`구 모양 풍선의 반지름이 매초 $2$cm씩 늘어난다. 반지름이 $5$cm일 때 부피의 증가 속도는?`,
      answer: M`$200\pi$ cm³/s`,
      solution: M`$V=\frac43\pi r^3$, $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}=4\pi\cdot25\cdot2=200\pi$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '미끄러지는 사다리',
      problem: M`길이 $5$m인 사다리가 벽에 기대어 있다. 바닥 끝이 벽에서 매초 $1$m씩 멀어질 때, 바닥 끝이 벽에서 $3$m일 때 위 끝이 내려오는 속도는?`,
      answer: M`매초 $\frac34$m`,
      solution: M`$x^2+y^2=25$를 $t$로 미분: $2xx'+2yy'=0$. $x=3$, $y=4$, $x'=1$: $y'=-\frac34$.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$x>0$이고 $r$이 실수일 때 $(x^r)'=rx^{r-1}$임을 증명하라.`,
      solution: M`$x^r=e^{r\ln x}$이므로 연쇄법칙으로 $(x^r)'=e^{r\ln x}\cdot\frac rx=x^r\cdot\frac rx=rx^{r-1}$.`,
    },
  ],
});

X('h-integral', {
  proofs: [
    {
      title: '기함수·우함수의 정적분',
      statement: M`$f$가 연속인 기함수($f(-x)=-f(x)$)이면 $\int_{-a}^af=0$, 우함수이면 $\int_{-a}^af=2\int_0^af$.`,
      proof: M`
$\int_{-a}^0f(x)\,dx$에서 $x=-t$로 치환하면 $\int_a^0f(-t)(-dt)=\int_0^af(-t)\,dt$.
기함수면 이것이 $-\int_0^af$, 우함수면 $\int_0^af$. $\int_0^af$와 더하면 결론.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '변위와 이동 거리',
      problem: M`속도가 $v(t)=t^2-4t+3$인 점에 대해 $t=0$부터 $3$까지의 변위와 실제 움직인 거리를 구하여라.`,
      answer: M`변위 $0$, 거리 $\frac83$`,
      solution: M`
$\int_0^3v\,dt=9-18+9=0$ (제자리로 돌아옴).
$v\ge0$ ($0\le t\le1$), $v\le0$ ($1\le t\le3$). $\int_0^1v=\frac43$, $\int_1^3v=-\frac43$. 거리 $\frac43+\frac43=\frac83$.`,
    },
    {
      difficulty: 1,
      problem: M`$\displaystyle\int_{-1}^1(x^3+x^2\sin x+1)\,dx$를 구하여라.`,
      answer: M`$2$`,
      solution: M`$x^3$과 $x^2\sin x$는 기함수라 적분이 $0$. $\int_{-1}^11\,dx=2$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '평균 기온',
      problem: M`어느 날 $t$시의 기온이 $T(t)=15-5\cos\frac{\pi t}{12}$ (°C, $0\le t\le24$)일 때 하루 평균 기온과 최고 기온을 구하여라.`,
      answer: M`평균 $15$°C, 최고 $20$°C ($t=12$)`,
      solution: M`
평균 $=\frac1{24}\int_0^{24}T\,dt=15-\frac5{24}\left[\frac{12}\pi\sin\frac{\pi t}{12}\right]_0^{24}=15$.
$\cos\frac{\pi t}{12}=-1$인 $t=12$에서 최고 $20$°C. (함수의 평균값 $=\frac1{b-a}\int_a^bf$.)`,
    },
  ],
});

X('h-intech', {
  proofs: [
    {
      title: '단면적으로 부피 구하기',
      statement: M`$x$에서의 단면적이 $S(x)$ (연속)인 입체의 부피는 $V=\int_a^bS(x)\,dx$. 회전체이면 $S(x)=\pi f(x)^2$.`,
      proof: M`
$[a,b]$를 $n$등분하면 $[x_{k-1},x_k]$ 부분은 밑넓이 약 $S(x_k)$, 두께 $\Delta x$인 얇은 기둥에 가깝다.
$V\approx\sum S(x_k)\Delta x$ — 구분구적법의 합. $n\to\infty$이면 정적분.
회전체의 단면은 반지름 $|f(x)|$인 원판이므로 $S=\pi f(x)^2$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용',
      problem: M`직선 $y=\frac rhx$ ($0\le x\le h$)를 $x$축 둘레로 회전하여 원뿔의 부피 공식을 유도하라.`,
      answer: M`$\frac13\pi r^2h$`,
      solution: M`$\pi\int_0^h\frac{r^2}{h^2}x^2dx=\pi\frac{r^2}{h^2}\cdot\frac{h^3}3=\frac13\pi r^2h$.`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`밑면이 원 $x^2+y^2\le1$이고, $x$축에 수직인 평면으로 자른 단면이 모두 정사각형인 입체의 부피를 구하여라.`,
      answer: M`$\frac{16}3$`,
      solution: M`단면의 한 변은 $2\sqrt{1-x^2}$, $S(x)=4(1-x^2)$. $\int_{-1}^14(1-x^2)dx=4\cdot\frac43=\frac{16}3$.`,
    },
    {
      difficulty: 2,
      problem: M`부분적분을 두 번 써서 $\displaystyle\int x^2e^x\,dx$와 $\displaystyle\int\ln x\,dx$를 구하여라.`,
      answer: M`$(x^2-2x+2)e^x+C$, $x\ln x-x+C$`,
      solution: M`
$\int x^2e^x=x^2e^x-2\int xe^x=x^2e^x-2(xe^x-e^x)$.
$\int\ln x\cdot1\,dx=x\ln x-\int x\cdot\frac1x\,dx=x\ln x-x$ ($f=\ln x$, $g'=1$).`,
    },
  ],
});

X('h-binom', {
  problems: [
    {
      difficulty: 1, kind: '응용', title: '근사 계산',
      problem: M`이항정리로 $1.01^{10}$을 소수 넷째 자리까지 어림하라.`,
      answer: M`$1.1046$ (실제 $1.104622\cdots$)`,
      solution: M`$(1+0.01)^{10}=1+10(0.01)+45(0.0001)+120(0.000001)+\cdots=1+0.1+0.0045+0.00012+\cdots\approx1.1046$.`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`$11^{10}$을 $100$으로 나눈 나머지를 구하여라.`,
      answer: M`$1$`,
      solution: M`$(1+10)^{10}=1+10\cdot10+{}_{10}C_2\cdot100+\cdots$. 셋째 항부터 $100$의 배수, $1+100\equiv1\pmod{100}$.`,
    },
    {
      difficulty: 3, kind: '증명', title: '반데르몽드 항등식',
      problem: M`$\displaystyle\sum_{k=0}^n\left({}_nC_k\right)^2={}_{2n}C_n$을 (1) $(1+x)^n(1+x)^n=(1+x)^{2n}$의 계수 비교, (2) 세는 방법으로 각각 증명하라.`,
      solution: M`
(1) 좌변에서 $x^n$의 계수는 $\sum_k{}_nC_k\cdot{}_nC_{n-k}=\sum_k({}_nC_k)^2$, 우변은 $_{2n}C_n$.
(2) 남자 $n$명, 여자 $n$명에서 $n$명을 뽑는 방법 $_{2n}C_n$을 "남자 $k$명, 여자 $n-k$명"으로 나눠 세면 $\sum{}_nC_k\cdot{}_nC_{n-k}$.`,
    },
  ],
});

X('h-prob', {
  proofs: [
    {
      title: '독립시행의 확률',
      statement: M`성공 확률이 $p$인 시행을 독립적으로 $n$번 할 때 정확히 $r$번 성공할 확률은 $_nC_rp^r(1-p)^{n-r}$.`,
      proof: M`
성공·실패의 특정한 순서 하나(예: 처음 $r$번 성공, 나머지 실패)의 확률은 독립성에 의해 $p^r(1-p)^{n-r}$.
$r$번 성공하는 순서는 $n$번 중 성공할 자리를 고르는 $_nC_r$가지이고 서로 배반이므로 더한다.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '양성 판정의 의미',
      problem: M`어떤 병의 유병률은 $1\%$이다. 검사는 환자를 $99\%$ 양성으로, 건강한 사람을 $5\%$ 양성으로(위양성) 판정한다. 양성이 나온 사람이 실제 환자일 확률은?`,
      answer: M`$\frac16\approx16.7\%$`,
      solution: M`
$P(+)=0.01\cdot0.99+0.99\cdot0.05=0.0099+0.0495=0.0594$.
$P(\text{환자}\mid+)=\frac{0.0099}{0.0594}=\frac16$. 정확한 검사라도 드문 병이면 양성 대부분이 위양성이다 — 재검사를 하는 이유.`,
    },
    {
      difficulty: 1, kind: '응용', title: '직렬과 병렬',
      problem: M`신뢰도(고장 나지 않을 확률)가 $0.9$인 부품 두 개를 독립적으로 쓴다. 직렬(둘 다 작동해야 함)과 병렬(하나만 작동하면 됨) 시스템의 신뢰도를 구하여라.`,
      answer: M`직렬 $0.81$, 병렬 $0.99$`,
      solution: M`직렬: $0.9^2=0.81$. 병렬: $1-P(\text{둘 다 고장})=1-0.1^2=0.99$. 중요한 장비를 이중화하는 이유.`,
    },
    {
      difficulty: 2, kind: '응용', title: '생일 문제',
      problem: M`$n$명 중 생일이 같은 사람이 있을 확률을 식으로 쓰고, 그 확률이 $\frac12$를 넘는 최소 $n$이 $23$임을 받아들일 때 왜 직관보다 작은지 설명하라. ($365$일, 균등 가정)`,
      answer: M`$1-\dfrac{365\cdot364\cdots(365-n+1)}{365^n}$`,
      solution: M`
여사건(모두 다름)의 확률이 $\frac{_{365}P_n}{365^n}$. $n=23$에서 약 $0.493$이므로 같은 생일이 있을 확률 약 $0.507$.
직관은 "나와 같은 생일"($22$쌍)을 생각하지만 실제로는 모든 쌍 $_{23}C_2=253$쌍을 비교한다.`,
    },
  ],
});

X('h-dist', {
  proofs: [
    {
      title: '$E(aX+b)$, $V(aX+b)$',
      statement: M`$E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$.`,
      proof: M`
$E(aX+b)=\sum(ax_i+b)p_i=a\sum x_ip_i+b\sum p_i=aE(X)+b$.
$V(aX+b)=E\big((aX+b-am-b)^2\big)=E\big(a^2(X-m)^2\big)=a^2V(X)$.`,
    },
    {
      title: '표본평균의 분산',
      statement: M`$X_1,\dots,X_n$이 독립이고 각각 평균 $m$, 분산 $\sigma^2$이면 $E(\bar X)=m$, $V(\bar X)=\frac{\sigma^2}n$.`,
      proof: M`
$E(\bar X)=\frac1n\sum E(X_i)=m$ (기댓값의 선형성).
독립이면 $V(X_i+X_j)=V(X_i)+V(X_j)$ (공분산 $E\big((X_i-m)(X_j-m)\big)=E(X_i-m)E(X_j-m)=0$). 따라서 $V(\bar X)=\frac1{n^2}\cdot n\sigma^2=\frac{\sigma^2}n$.
표본이 클수록 표본평균이 모평균 근처에 몰린다는 것($\sigma/\sqrt n$) — 큰 수의 법칙의 정량적 형태.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '복권의 기댓값',
      problem: M`$1000$원짜리 복권이 확률 $\frac1{1000}$로 $50$만 원, 확률 $\frac1{100}$로 $1$만 원에 당첨된다. 한 장의 당첨금 기댓값과 순이익의 기댓값은?`,
      answer: M`당첨금 $600$원, 순이익 $-400$원`,
      solution: M`$500000\cdot\frac1{1000}+10000\cdot\frac1{100}=500+100=600$. 순이익 $600-1000=-400$원.`,
    },
    {
      difficulty: 2, kind: '응용', title: '성적 분포',
      problem: M`시험 점수가 $N(70,10^2)$을 따른다. $90$점 이상인 학생의 비율과, 상위 $16\%$ 안에 들기 위한 최소 점수를 구하여라. ($P(0\le Z\le1)=0.3413$, $P(0\le Z\le2)=0.4772$)`,
      answer: M`$2.28\%$, 약 $80$점`,
      solution: M`
$P(X\ge90)=P(Z\ge2)=0.5-0.4772=0.0228$.
$P(Z\ge1)=0.1587\approx16\%$이므로 $Z=1$, 즉 $70+10=80$점.`,
    },
    {
      difficulty: 2, kind: '응용', title: '필요한 표본 크기',
      problem: M`모표준편차가 $10$일 때 모평균을 신뢰도 $95\%$로 추정하되 오차 한계($1.96\frac\sigma{\sqrt n}$)를 $1$ 이하로 하려면 표본이 최소 몇 개 필요한가?`,
      answer: M`$385$`,
      solution: M`$1.96\cdot\frac{10}{\sqrt n}\le1$ ⟺ $\sqrt n\ge19.6$ ⟺ $n\ge384.16$. 오차를 절반으로 줄이려면 표본은 $4$배 필요하다.`,
    },
  ],
});

X('h-conic', {
  proofs: [
    {
      title: '포물선의 방정식',
      statement: M`초점 $F(p,0)$과 준선 $x=-p$에 이르는 거리가 같은 점의 자취는 $y^2=4px$.`,
      proof: M`
$P(x,y)$: $\sqrt{(x-p)^2+y^2}=|x+p|$. 제곱하면 $x^2-2px+p^2+y^2=x^2+2px+p^2$, 즉 $y^2=4px$.
(제곱해도 동치: 양변이 모두 $0$ 이상.)`,
    },
    {
      title: '쌍곡선의 점근선',
      statement: M`쌍곡선 $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$의 제1사분면 부분 $y=\frac ba\sqrt{x^2-a^2}$와 직선 $y=\frac bax$의 차는 $x\to\infty$일 때 $0$으로 간다.`,
      proof: M`$\frac ba\left(x-\sqrt{x^2-a^2}\right)=\frac ba\cdot\frac{a^2}{x+\sqrt{x^2-a^2}}\to0$. (유리화)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '파라볼라 안테나',
      problem: M`지름 $2$m, 깊이 $0.25$m인 포물면 안테나의 수신기(초점)는 바닥 중심에서 얼마나 떨어져야 하는가?`,
      answer: M`$1$m`,
      solution: M`
단면을 $x^2=4py$로 두면 점 $(1,0.25)$를 지난다: $1=4p\cdot0.25$ ⟹ $p=1$. 초점 $(0,1)$.
포물선은 축에 평행하게 들어온 빛(전파)을 모두 초점으로 반사한다 — 접선과 초점·준선 거리의 성질에서 나온다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '지구의 궤도',
      problem: M`지구와 태양 사이 거리는 최소 $1.471$억km, 최대 $1.521$억km이다. 태양이 초점에 있는 타원 궤도의 장반경 $a$와 이심률 $e=\frac ca$를 구하여라.`,
      answer: M`$a=1.496$억km, $e\approx0.0167$`,
      solution: M`
초점에서 가장 가까운 거리 $a-c$, 가장 먼 거리 $a+c$. $a=\frac{1.471+1.521}2=1.496$, $c=0.025$.
$e=\frac{0.025}{1.496}\approx0.0167$ — 거의 원이다.`,
    },
    {
      difficulty: 3, kind: '증명', title: '타원의 반사 성질',
      problem: M`타원 위의 점 $P$에서의 접선은 $\angle F_1PF_2$의 외각을 이등분함을 보여라. (한 초점에서 나온 빛은 다른 초점으로 반사된다.)`,
      hint: M`접선 위의 $P$가 아닌 점 $Q$는 타원 밖에 있으므로 $QF_1+QF_2>2a$. $F_2$를 접선에 대해 대칭이동한 점 $F_2'$을 생각하자.`,
      solution: M`
접선 $l$ 위의 점 $Q$에 대해 $QF_1+QF_2=QF_1+QF_2'$ ($F_2'$: $l$에 대한 $F_2$의 대칭점). 이 값은 $Q=P$일 때 최소($2a$, 나머지 점은 타원 밖이라 더 크다).
$QF_1+QF_2'$이 최소가 되는 것은 $F_1,Q,F_2'$이 일직선일 때이므로 $F_1,P,F_2'$은 일직선.
따라서 $PF_1$, $PF_2$가 $l$과 이루는 각이 같다(맞꼭지각과 대칭) — 반사의 법칙. 속삭이는 회랑, 결석 파쇄 치료기에 쓰인다.`,
    },
  ],
});

X('h-vector', {
  proofs: [
    {
      title: '벡터로 쓴 삼각형의 넓이',
      statement: M`$\vec a=\overrightarrow{OA}$, $\vec b=\overrightarrow{OB}$이면 $\triangle OAB=\frac12\sqrt{|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2}=\frac12|a_1b_2-a_2b_1|$.`,
      proof: M`
$\triangle=\frac12|\vec a||\vec b|\sin\theta$이고 $\sin\theta=\sqrt{1-\cos^2\theta}$, $\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$이므로 첫째 식.
성분으로: $(a_1^2+a_2^2)(b_1^2+b_2^2)-(a_1b_1+a_2b_2)^2=(a_1b_2-a_2b_1)^2$ (전개해 보자).`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '일',
      problem: M`힘 $\vec F=(3,4)$ (N)으로 물체를 $\vec d=(5,0)$ (m)만큼 옮겼다. 힘이 한 일 $W=\vec F\cdot\vec d$와, 힘 중 이동 방향 성분의 크기를 구하여라.`,
      answer: M`$15$J, $3$N`,
      solution: M`$W=15+0=15$J. 이동 방향 성분 $=\frac{\vec F\cdot\vec d}{|\vec d|}=3$N. 수직 성분($4$N)은 일을 하지 않는다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '강 건너기',
      problem: M`강물이 동쪽으로 시속 $3$km로 흐른다. 정지한 물에서 시속 $5$km인 배로 강을 **정북으로** 건너려면 배를 어느 방향으로 향해야 하며, 실제 속력은 얼마인가?`,
      answer: M`북쪽에서 서쪽으로 $\theta$ ($\sin\theta=\frac35$) 기울여, 시속 $4$km`,
      solution: M`
배의 속도 $\vec v=(-3,y)$, $|\vec v|=5$ ⟹ $y=4$. 실제 속도 $\vec v+(3,0)=(0,4)$.
방향: 북쪽에서 서쪽으로 $\sin\theta=\frac35$ (약 $37^\circ$).`,
    },
    {
      difficulty: 2, kind: '증명', title: '중선 정리',
      problem: M`삼각형 $ABC$에서 $BC$의 중점을 $M$이라 할 때 $AB^2+AC^2=2(AM^2+BM^2)$임을 벡터로 증명하라.`,
      solution: M`
$M$을 원점으로: $\vec B=-\vec C$, $|\vec B|=BM$.
$|\vec A-\vec B|^2+|\vec A+\vec B|^2=2|\vec A|^2+2|\vec B|^2=2(AM^2+BM^2)$ (교차항 $\mp2\vec A\cdot\vec B$가 상쇄). 평행사변형 법칙과 같은 내용이다.`,
    },
  ],
});

X('h-space', {
  proofs: [
    {
      title: '정사영의 넓이',
      statement: M`평면 $\alpha$ 위의 넓이 $S$인 도형을, $\alpha$와 각 $\theta$를 이루는 평면 $\beta$에 정사영한 넓이는 $S\cos\theta$.`,
      proof: M`
두 평면의 교선에 평행한 방향의 길이는 그대로이고, 교선에 수직인 방향의 길이는 $\cos\theta$배가 된다.
변이 교선에 평행·수직인 직사각형은 넓이가 정확히 $\cos\theta$배. 일반 도형은 이런 작은 직사각형들로 근사하면(구분구적) 넓이도 $\cos\theta$배.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용',
      problem: M`직선 $\frac{x-1}2=\frac y1=\frac{z+1}{-1}$과 평면 $x+y+z=6$의 교점을 구하여라.`,
      answer: M`$(7,3,-4)$`,
      solution: M`매개변수로 $(1+2t,\ t,\ -1-t)$. 대입: $2t=6$, $t=3$.`,
    },
    {
      difficulty: 2, kind: '응용',
      problem: M`구 $x^2+y^2+z^2-2z=24$와 평면 $z=4$가 만나서 생기는 원의 반지름을 구하여라.`,
      answer: M`$4$`,
      solution: M`구: $x^2+y^2+(z-1)^2=25$, 중심 $(0,0,1)$, 반지름 $5$. 중심과 평면의 거리 $3$. 단면의 반지름 $\sqrt{25-9}=4$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '지붕과 태양광',
      problem: M`수평면과 $30^\circ$ 기울어진 지붕의 넓이가 $100$m²이다. 바로 위에서 내려다본(수평면에 정사영한) 넓이는? 정오의 햇빛이 수직으로 내리쬔다면 수평으로 놓인 같은 넓이의 패널과 비교해 받는 빛의 양은?`,
      answer: M`$50\sqrt3\approx86.6$m²; 수평 패널 $100$m²가 받는 빛의 $\frac{\sqrt3}2\approx87\%$`,
      solution: M`
$100\cos30^\circ=50\sqrt3$.
수직으로 내리쬐는 빛을 받는 양은 빛에 수직인 단면적(정사영 넓이)에 비례하므로, 기울어진 지붕 $100$m²는 수평 패널 $50\sqrt3$m²와 같은 양을 받는다.`,
    },
  ],
});
})();
