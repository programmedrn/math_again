// 보강: 대학 미적분학, 미분방정식 — 개념에서 쓴 정리의 증명과 응용·증명 문제
(function () {
const M = String.raw;
const X = (id, more) => MATH.extend(id, more);

// ---------------- 대학 미적분학 ----------------
X('c-inttech', {
  proofs: [
    {
      title: '역삼각함수의 도함수',
      statement: M`$(\arcsin x)'=\frac1{\sqrt{1-x^2}}$ ($|x|<1$), $(\arctan x)'=\frac1{1+x^2}$.`,
      proof: M`
$y=\arcsin x$이면 $\sin y=x$, $y\in\left(-\frac\pi2,\frac\pi2\right)$. 역함수 미분법: $y'=\frac1{\cos y}$, 이 구간에서 $\cos y>0$이므로 $\cos y=\sqrt{1-x^2}$.
$y=\arctan x$: $\tan y=x$, $y'=\frac1{\sec^2y}=\frac1{1+\tan^2y}=\frac1{1+x^2}$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '포물선의 길이',
      problem: M`포물선 $y=\frac{x^2}2$의 $0\le x\le1$ 부분의 길이를 구하여라.`,
      hint: M`$\int\sqrt{1+x^2}\,dx$: $x=\tan\theta$, 또는 공식 $\int\sec^3\theta\,d\theta=\frac12(\sec\theta\tan\theta+\ln|\sec\theta+\tan\theta|)$.`,
      answer: M`$\frac12\left(\sqrt2+\ln(1+\sqrt2)\right)\approx1.148$`,
      solution: M`
$L=\int_0^1\sqrt{1+x^2}\,dx$. $x=\tan\theta$: $\int_0^{\pi/4}\sec^3\theta\,d\theta=\frac12\left[\sec\theta\tan\theta+\ln(\sec\theta+\tan\theta)\right]_0^{\pi/4}=\frac12(\sqrt2+\ln(1+\sqrt2))$.
($\int\sec^3$은 부분적분 $\sec\theta\cdot\sec^2\theta$로 얻는다: $I=\sec\tan-\int\sec\tan^2=\sec\tan-I+\int\sec$.)`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$t=\tan\frac x2$로 치환하면 $\sin x=\frac{2t}{1+t^2}$, $\cos x=\frac{1-t^2}{1+t^2}$, $dx=\frac{2\,dt}{1+t^2}$임을 보이고 $\int\frac{dx}{1+\cos x}$를 구하여라.`,
      answer: M`$\tan\frac x2+C$`,
      solution: M`
배각 공식: $\sin x=\frac{2\sin\frac x2\cos\frac x2}{\cos^2\frac x2+\sin^2\frac x2}$ (분자·분모를 $\cos^2\frac x2$로 나누면 $\frac{2t}{1+t^2}$). $\cos$도 같다. $x=2\arctan t$이므로 $dx=\frac{2dt}{1+t^2}$.
$\int\frac{\frac{2dt}{1+t^2}}{\frac{2}{1+t^2}}=\int dt=t$. 이 치환은 삼각함수의 유리식을 모두 $t$의 유리식으로 바꾼다.`,
    },
  ],
});

X('c-improper', {
  proofs: [
    {
      title: '비교판정법과 절대수렴',
      statement: M`$0\le f\le g$이고 $\int_a^\infty g$가 수렴하면 $\int_a^\infty f$도 수렴한다. 또 $\int_a^\infty|f|$가 수렴하면 $\int_a^\infty f$도 수렴한다.`,
      proof: M`
$F(b)=\int_a^bf$는 $b$에 대해 증가하고 $F(b)\le\int_a^\infty g$로 유계 → 단조수렴(완비성)으로 극한이 있다.
절대수렴: $0\le f+|f|\le2|f|$이므로 $\int(f+|f|)$가 수렴, $\int f=\int(f+|f|)-\int|f|$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '탈출 속도',
      problem: M`질량 $M$, 반지름 $R$인 행성 표면에서 질량 $m$인 물체를 무한히 멀리 보내는 데 필요한 일 $\int_R^\infty\frac{GMm}{r^2}dr$을 구하고, 탈출 속도를 구하여라. (지구: $\frac{GM}R\approx6.26\times10^7$ m²/s²)`,
      answer: M`$\frac{GMm}R$, $v=\sqrt{\frac{2GM}R}\approx11.2$km/s`,
      solution: M`
$\left[-\frac{GMm}r\right]_R^\infty=\frac{GMm}R$ — 무한한 거리인데도 유한한 일.
$\frac12mv^2=\frac{GMm}R$ ⟹ $v=\sqrt{2\cdot6.26\times10^7}\approx1.12\times10^4$ m/s.`,
    },
    {
      difficulty: 2, kind: '응용', title: '지수분포',
      problem: M`대기 시간의 확률밀도가 $f(x)=\lambda e^{-\lambda x}$ ($x\ge0$)일 때 전체 확률이 $1$이고 평균이 $\frac1\lambda$임을 보여라.`,
      solution: M`$\int_0^\infty\lambda e^{-\lambda x}dx=1$. $\int_0^\infty x\lambda e^{-\lambda x}dx=\frac1\lambda\int_0^\infty ue^{-u}du=\frac1\lambda\Gamma(2)=\frac1\lambda$ ($u=\lambda x$).`,
    },
    {
      difficulty: 3, kind: '증명', title: '가브리엘의 나팔',
      problem: M`$y=\frac1x$ ($x\ge1$)을 $x$축 둘레로 회전한 입체의 부피는 유한하지만 겉넓이는 무한함을 보여라.`,
      hint: M`겉넓이 $=2\pi\int_1^\infty y\sqrt{1+y'^2}\,dx$.`,
      solution: M`
부피 $\pi\int_1^\infty\frac{dx}{x^2}=\pi$.
겉넓이 $2\pi\int_1^\infty\frac1x\sqrt{1+\frac1{x^4}}\,dx\ge2\pi\int_1^\infty\frac{dx}x=\infty$ (비교판정).
"페인트 $\pi$만큼으로 속을 채울 수 있지만 겉을 칠할 수는 없다"는 역설 — 넓이와 부피가 서로 다른 극한이기 때문이다.`,
    },
  ],
});

X('c-series', {
  proofs: [
    {
      title: '절대수렴하면 수렴',
      statement: M`$\sum|a_n|$이 수렴하면 $\sum a_n$도 수렴한다.`,
      proof: M`
코시 판정: $\left|\sum_{k=n+1}^ma_k\right|\le\sum_{k=n+1}^m|a_k|$이고 우변은 $\sum|a_n|$이 수렴하므로 충분히 큰 $n,m$에서 $\varepsilon$보다 작다.`,
    },
    {
      title: '극한비교판정',
      statement: M`$a_n,b_n>0$이고 $\frac{a_n}{b_n}\to L\in(0,\infty)$이면 $\sum a_n$과 $\sum b_n$은 함께 수렴하거나 함께 발산한다.`,
      proof: M`충분히 큰 $n$에서 $\frac L2b_n<a_n<2Lb_n$. 각 부등식에 비교판정법을 쓴다.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '반복 투약',
      problem: M`매일 같은 시각 약 $100$mg을 먹는다. 하루 뒤 몸에 남는 양은 $\frac12$이다. 오래 복용했을 때 투약 직후 체내 약물량은?`,
      answer: M`$200$mg에 가까워진다`,
      solution: M`$n$번째 투약 직후 $100\left(1+\frac12+\cdots+\frac1{2^{n-1}}\right)\to\frac{100}{1-1/2}=200$. 투약 직전 양은 $100$mg으로 수렴한다.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`$\sum\frac{1}{n!}$과 $\sum\frac{2^n}{n!}$이 수렴함을 보이고, 그 값을 테일러 급수로 말하라.`,
      answer: M`$e-1$ ($n\ge1$부터), $e^2-1$`,
      solution: M`비율 $\frac{1}{n+1}\to0$, $\frac{2}{n+1}\to0$. $e^x=\sum_{n\ge0}\frac{x^n}{n!}$에 $x=1,2$를 넣고 $n=0$항을 뺀다.`,
    },
    {
      difficulty: 3, kind: '증명', title: '재배열의 위험',
      problem: M`$1-\frac12+\frac13-\frac14+\cdots=\ln2$를 "양수 두 개, 음수 한 개" 순서로 재배열하면 $1+\frac13-\frac12+\frac15+\frac17-\frac14+\cdots=\frac32\ln2$가 됨을 보여라.`,
      hint: M`원래 급수의 절반 $\frac12-\frac14+\frac16-\cdots=\frac12\ln2$를 원래 급수에 "끼워서" 더해 보자.`,
      solution: M`
$S=1-\frac12+\frac13-\frac14+\frac15-\cdots$, $\frac12S=0+\frac12+0-\frac14+0+\frac16+0-\frac18+\cdots$ (0을 끼워도 합은 같다).
항별로 더하면 $\frac32S=1+0+\frac13-\frac12+\frac15+0+\frac17-\frac14+\cdots$, $0$을 지우면 정확히 재배열한 급수.
조건수렴 급수는 더하는 순서에 따라 값이 달라진다 — 무한합은 "합"이 아니라 "부분합의 극한"이다.`,
    },
  ],
});

X('c-polar', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '두 극곡선의 공통 영역',
      problem: M`$r=1+\cos\theta$와 $r=3\cos\theta$의 내부에 공통으로 있는 영역의 넓이를 구하여라.`,
      hint: M`교점은 $\cos\theta=\frac12$. $|\theta|\le\frac\pi3$에서는 카디오이드가, $\frac\pi3\le|\theta|\le\frac\pi2$에서는 원이 안쪽이다.`,
      answer: M`$\frac{5\pi}4$`,
      solution: M`
대칭이므로 위쪽 절반의 2배: $2\left[\frac12\int_0^{\pi/3}(1+\cos\theta)^2d\theta+\frac12\int_{\pi/3}^{\pi/2}9\cos^2\theta\,d\theta\right]$.
첫 적분 $=\frac\pi3+\sqrt3+\left(\frac\pi6+\frac{\sqrt3}8\right)=\frac\pi2+\frac{9\sqrt3}8$. 둘째 $=9\left(\frac\pi{12}-\frac{\sqrt3}8\right)=\frac{3\pi}4-\frac{9\sqrt3}8$.
합 $\frac{5\pi}4$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '케플러 제2법칙',
      problem: M`극좌표로 움직이는 점이 쓸고 지나가는 넓이의 변화율이 $\frac{dA}{dt}=\frac12r^2\frac{d\theta}{dt}$임을 보이고, 이것이 각운동량 $L=mr^2\dot\theta$와 비례함을 설명하라.`,
      solution: M`
$A(t)=\frac12\int_{\theta_0}^{\theta(t)}r^2d\theta$를 미분하면 (미적분 기본정리 + 연쇄법칙) $\frac12r^2\dot\theta$.
$\frac{dA}{dt}=\frac{L}{2m}$. 중심력(태양 인력)은 각운동량을 보존하므로 행성은 같은 시간에 같은 넓이를 쓸고 지나간다.`,
    },
  ],
});

X('c-partial', {
  proofs: [
    {
      title: '다변수 연쇄법칙',
      statement: M`$f$가 미분가능하고 $x(t),y(t)$가 미분가능하면 $\frac d{dt}f(x(t),y(t))=f_xx'+f_yy'$.`,
      proof: M`
미분가능성: $f(a+h,b+k)-f(a,b)=f_xh+f_yk+\varepsilon(h,k)\sqrt{h^2+k^2}$, $\varepsilon\to0$.
$h=x(t+\Delta t)-x(t)$, $k=y(t+\Delta t)-y(t)$를 넣고 $\Delta t$로 나누면 $f_x\frac h{\Delta t}+f_y\frac k{\Delta t}+\varepsilon\frac{\sqrt{h^2+k^2}}{\Delta t}$.
$\Delta t\to0$이면 $\frac h{\Delta t}\to x'$, $\frac k{\Delta t}\to y'$, 마지막 항은 $0\cdot\sqrt{x'^2+y'^2}=0$.
(편도함수만 존재하면 안 된다 — 미분가능성이 필요한 지점이 바로 여기다.)`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '측정 오차의 전파',
      problem: M`원기둥의 반지름 $r=10\pm0.1$cm, 높이 $h=20\pm0.2$cm일 때 부피 $V=\pi r^2h$의 오차를 전미분으로 어림하라.`,
      answer: M`약 $\pm60\pi\approx\pm188$cm³ (상대오차 $3\%$)`,
      solution: M`$dV=2\pi rh\,dr+\pi r^2dh=2\pi\cdot200\cdot0.1+\pi\cdot100\cdot0.2=60\pi$. $V=2000\pi$이므로 $3\%$ (= $2\times1\%+1\%$: 상대오차는 지수배만큼 더해진다).`,
    },
    {
      difficulty: 2, kind: '응용', title: '열의 흐름',
      problem: M`금속판의 온도가 $T=100-x^2-2y^2$이다. 점 $(1,1)$에서 열이 흐르는 방향(온도가 가장 빨리 감소하는 방향)과, 그 점을 지나는 등온선의 접선 방향을 구하여라.`,
      answer: M`열의 흐름 $(1,2)$ 방향, 등온선 접선 $(2,-1)$ 방향`,
      solution: M`$\nabla T=(-2x,-4y)=(-2,-4)$. 열은 $-\nabla T=(2,4)\parallel(1,2)$ 방향으로 흐른다(푸리에 법칙). 등온선은 $\nabla T$에 수직: $(2,-1)$.`,
    },
    {
      difficulty: 2, kind: '증명', title: '조화함수',
      problem: M`$u=\ln(x^2+y^2)$이 원점 밖에서 라플라스 방정식 $u_{xx}+u_{yy}=0$을 만족함을 보여라.`,
      solution: M`
$u_x=\frac{2x}{x^2+y^2}$, $u_{xx}=\frac{2(x^2+y^2)-4x^2}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}$. 대칭으로 $u_{yy}=\frac{2(x^2-y^2)}{(x^2+y^2)^2}$. 합 $0$.
(평면에서 점전하의 전위, 정상 상태 온도 분포 등이 조화함수다.)`,
    },
  ],
});

X('c-extrema', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '콥-더글러스 생산함수',
      problem: M`생산량 $Q=\sqrt{xy}$ (노동 $x$, 자본 $y$), 단가 $2$와 $8$, 예산 $2x+8y=160$일 때 생산량을 최대화하라.`,
      answer: M`$x=40$, $y=10$, $Q=20$`,
      solution: M`
$\nabla Q=\left(\frac12\sqrt{\frac yx},\frac12\sqrt{\frac xy}\right)=\lambda(2,8)$. 나누면 $\frac yx=\frac14$ ⟹ $x=4y$.
$8y+8y=160$ ⟹ $y=10$, $x=40$. 예산의 절반씩을 각 요소에 쓰는 결과 (지수가 같기 때문).`,
    },
    {
      difficulty: 2, kind: '응용', title: '최소제곱을 미분으로',
      problem: M`데이터 $(x_i,y_i)$에 대한 $E(a,b)=\sum(y_i-a-bx_i)^2$의 임계점 조건이 선형대수의 정규방정식과 같음을 보여라.`,
      solution: M`
$E_a=-2\sum(y_i-a-bx_i)=0$, $E_b=-2\sum x_i(y_i-a-bx_i)=0$.
즉 $na+b\sum x_i=\sum y_i$, $a\sum x_i+b\sum x_i^2=\sum x_iy_i$ — $A^TA\binom ab=A^T\mathbf y$ ($A$의 행 $(1,x_i)$). $E$가 볼록한 이차식이라 이 임계점이 최소.`,
    },
    {
      difficulty: 2, kind: '증명',
      problem: M`겉넓이가 $S$로 일정한 직육면체 중 부피가 최대인 것은 정육면체임을 라그랑주 승수법으로 보여라.`,
      solution: M`
$V=xyz$, $g=2(xy+yz+zx)=S$. $(yz,xz,xy)=2\lambda(y+z,x+z,x+y)$.
첫 두 식: $yz(x+z)=xz(y+z)$ ⟹ $z^2(y-x)=0$ ⟹ $x=y$. 같은 방식으로 $y=z$. 경계(한 변 $\to0$)에서 $V\to0$이므로 이것이 최대.`,
    },
  ],
});

X('c-double', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '약속 장소',
      problem: M`두 사람이 1시부터 2시 사이에 각각 무작위로(균등하게, 독립적으로) 도착해 $15$분까지만 기다린다. 만날 확률은?`,
      answer: M`$\frac7{16}$`,
      solution: M`
도착 시각 $(x,y)\in[0,1]^2$ (시간 단위), 만날 조건 $|x-y|\le\frac14$. 확률 = 넓이.
만나지 못하는 영역은 두 직각삼각형, 넓이 $2\cdot\frac12\left(\frac34\right)^2=\frac9{16}$. 따라서 $\frac7{16}$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '원판의 관성모멘트',
      problem: M`질량 $M$, 반지름 $a$인 균일한 원판의 중심축에 대한 관성모멘트 $I=\iint r^2\,dm$을 구하여라.`,
      answer: M`$\frac12Ma^2$`,
      solution: M`밀도 $\frac M{\pi a^2}$. $\frac M{\pi a^2}\int_0^{2\pi}\int_0^ar^2\cdot r\,dr\,d\theta=\frac M{\pi a^2}\cdot2\pi\cdot\frac{a^4}4=\frac12Ma^2$. (같은 질량의 고리는 $Ma^2$ — 원판이 더 쉽게 돌아간다.)`,
    },
  ],
});

X('c-triple', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '반구의 무게중심',
      problem: M`균일한 반구 $x^2+y^2+z^2\le a^2$, $z\ge0$의 무게중심의 높이를 구하여라.`,
      answer: M`$\frac38a$`,
      solution: M`
부피 $\frac23\pi a^3$. $\iiint z\,dV=\int_0^{2\pi}\int_0^{\pi/2}\int_0^a\rho\cos\varphi\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\frac12\cdot\frac{a^4}4=\frac{\pi a^4}4$.
$\bar z=\frac{\pi a^4/4}{2\pi a^3/3}=\frac38a$.`,
    },
    {
      difficulty: 2, kind: '응용', title: '밀도가 변하는 행성',
      problem: M`반지름 $a$인 구 모양 행성의 밀도가 중심에서 거리 $\rho$일 때 $\rho_0\left(1-\frac\rho a\right)$이다. 질량을 구하고 같은 질량의 균일한 행성의 밀도와 비교하라.`,
      answer: M`$\frac{\pi\rho_0a^3}3$; 평균 밀도 $\frac{\rho_0}4$`,
      solution: M`
$\int_0^a\rho_0\left(1-\frac\rho a\right)4\pi\rho^2d\rho=4\pi\rho_0\left(\frac{a^3}3-\frac{a^3}4\right)=\frac{\pi\rho_0a^3}3$.
부피 $\frac43\pi a^3$로 나누면 $\frac{\rho_0}4$.`,
    },
    {
      difficulty: 1, kind: '증명',
      problem: M`원기둥좌표의 야코비안 $\left|\frac{\partial(x,y,z)}{\partial(r,\theta,z)}\right|=r$을 계산으로 확인하라.`,
      solution: M`$\det\begin{pmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{pmatrix}=r\cos^2\theta+r\sin^2\theta=r$.`,
    },
  ],
});

X('c-line', {
  proofs: [
    {
      title: '회전이 없는 장은 (직사각형에서) 보존장',
      statement: M`직사각형 영역에서 $P,Q\in C^1$, $P_y=Q_x$이면 $\nabla f=(P,Q)$인 $f$가 있다.`,
      proof: M`
$f(x,y)=\int_{x_0}^xP(t,y)\,dt+\int_{y_0}^yQ(x_0,s)\,ds$로 두면 $f_x=P$이고, $f_y=\int_{x_0}^xP_y(t,y)dt+Q(x_0,y)=\int_{x_0}^xQ_x(t,y)dt+Q(x_0,y)=Q(x,y)$.
(미분방정식의 완전방정식 판정과 같은 증명이다. 영역에 구멍이 있으면 이 적분 경로가 영역을 벗어날 수 있어 실패한다.)`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '신발끈 공식',
      problem: M`그린 정리의 넓이 공식으로, 꼭짓점이 $(x_1,y_1),\dots,(x_n,y_n)$ (반시계 순서)인 다각형의 넓이가 $\frac12\sum_{i}(x_iy_{i+1}-x_{i+1}y_i)$ ($x_{n+1}=x_1$)임을 보이고 $(0,0),(4,0),(4,3),(0,5)$에 적용하라.`,
      answer: M`$16$`,
      solution: M`
한 변 $(x_i,y_i)\to(x_{i+1},y_{i+1})$을 $\mathbf r(t)=(1-t)\mathbf p_i+t\mathbf p_{i+1}$로 두면 $\int x\,dy-y\,dx=x_iy_{i+1}-x_{i+1}y_i$ (계산하면 $t$항이 상쇄). 모두 더해 $\frac12$.
적용: $(0-0)+(12-0)+(20-0)+(0-0)=32$, 넓이 $16$. (검산: 평행한 두 변 $5$와 $3$, 거리 $4$인 사다리꼴 $\frac{(5+3)\cdot4}2=16$.)`,
    },
    {
      difficulty: 2, kind: '응용', title: '중력이 한 일',
      problem: M`중력장 $\mathbf F=-GMm\frac{\mathbf r}{|\mathbf r|^3}$의 퍼텐셜 $f=\frac{GMm}{|\mathbf r|}$를 확인하고, 물체가 거리 $R$에서 $2R$로 (어떤 경로로든) 갈 때 중력이 한 일을 구하여라.`,
      answer: M`$-\frac{GMm}{2R}$`,
      solution: M`
$\nabla\frac1{|\mathbf r|}=-\frac{\mathbf r}{|\mathbf r|^3}$이므로 $\nabla f=\mathbf F$.
일 $=f(2R)-f(R)=GMm\left(\frac1{2R}-\frac1R\right)=-\frac{GMm}{2R}$ (멀어지면 중력은 음의 일). 경로와 무관하므로 "위치에너지"가 정의된다.`,
    },
  ],
});

X('c-surface', {
  proofs: [
    {
      title: '평평한 곡면의 스토크스 정리는 그린 정리',
      statement: M`$S$가 $xy$평면의 영역 $D$ (법선 $\mathbf k$)이면 스토크스 정리는 그린 정리와 같다.`,
      proof: M`
$(\nabla\times\mathbf F)\cdot\mathbf k=Q_x-P_y$, $dS=dA$이므로 $\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=\iint_D(Q_x-P_y)\,dA$.
경계에서 $dz=0$이므로 $\oint\mathbf F\cdot d\mathbf r=\oint P\,dx+Q\,dy$. 그린 정리 그대로다.
일반 곡면은 작은 거의 평평한 조각으로 나누면 내부 경계의 선적분이 서로 상쇄되어(이웃 조각이 반대 방향으로 지난다) 바깥 경계만 남는다.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '아르키메데스의 원리',
      problem: M`물속(수면 $z=0$, 밀도 $\rho$, 압력 $p=-\rho gz$)에 잠긴 물체 $E$가 받는 힘은 $-\iint_{\partial E}p\,\mathbf n\,dS$이다. 그 $z$성분이 $\rho gV$ (밀려난 물의 무게)임을 발산 정리로 보여라.`,
      solution: M`
$z$성분: $-\iint p\,n_z\,dS=-\iint(0,0,p)\cdot\mathbf n\,dS=-\iiint\frac{\partial p}{\partial z}\,dV=-\iiint(-\rho g)\,dV=\rho gV$.
$x,y$성분은 $p$가 $x,y$에 무관하므로 $0$. 위쪽 부력은 모양과 상관없이 밀려난 물의 무게와 같다.`,
    },
    {
      difficulty: 3, kind: '응용', title: '열린 곡면은 닫아서',
      problem: M`$\mathbf F=(x,y,z)$가 포물면 $z=1-x^2-y^2$ ($z\ge0$, 법선 위쪽)를 통과하는 유속을 구하여라.`,
      hint: M`바닥 원판 $z=0$을 덧붙여 닫힌 곡면을 만들고 발산 정리.`,
      answer: M`$\frac{3\pi}2$`,
      solution: M`
닫힌 영역 $E$: $0\le z\le1-r^2$. $\nabla\cdot\mathbf F=3$, $\iiint3\,dV=3\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta=3\cdot2\pi\cdot\frac14=\frac{3\pi}2$.
바닥 원판(법선 $-\mathbf k$)에서 $\mathbf F\cdot\mathbf n=-z=0$이므로 유속 $0$. 따라서 포물면의 유속은 $\frac{3\pi}2$.`,
    },
  ],
});

// ---------------- 미분방정식 ----------------
X('d-separable', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '공기 저항 속의 낙하',
      problem: M`공기 저항이 속도에 비례하는 낙하: $v'=g-kv$, $v(0)=0$. 속도를 구하고 종단 속도를 구하여라.`,
      answer: M`$v=\frac gk(1-e^{-kt})$, 종단 속도 $\frac gk$`,
      solution: M`$\int\frac{dv}{g-kv}=t$ ⟹ $-\frac1k\ln(g-kv)=t+C$, $v(0)=0$에서 $g-kv=ge^{-kt}$. $t\to\infty$이면 $\frac gk$ — 낙하산의 원리.`,
    },
    {
      difficulty: 2, kind: '응용', title: '토리첼리의 법칙',
      problem: M`바닥 구멍으로 물이 빠지는 원기둥 물통의 수위는 $h'=-k\sqrt h$를 만족한다. 처음 수위 $h_0$에서 다 빠지는 데 걸리는 시간은? 수위가 절반이 될 때까지의 시간과 비교하라.`,
      answer: M`$\frac{2\sqrt{h_0}}k$; 절반까지는 전체의 약 $29\%$`,
      solution: M`
$\frac{dh}{\sqrt h}=-k\,dt$ ⟹ $2\sqrt h=2\sqrt{h_0}-kt$. $h=0$: $t=\frac{2\sqrt{h_0}}k$.
$h=\frac{h_0}2$: $t=\frac{2\sqrt{h_0}}k\left(1-\frac1{\sqrt2}\right)\approx0.29\times$ 전체. 수압이 낮아질수록 느리게 빠진다. (유한 시간에 $0$이 되는 것은 $\sqrt h$가 $h=0$에서 립시츠가 아니기 때문 — 해의 비유일성과 같은 현상.)`,
    },
  ],
});

X('d-linear1', {
  proofs: [
    {
      title: '베르누이 치환',
      statement: M`$y>0$이 $y'+py=qy^n$ ($n\ne1$)의 해이면 $v=y^{1-n}$은 $v'+(1-n)pv=(1-n)q$를 만족한다.`,
      proof: M`$v'=(1-n)y^{-n}y'=(1-n)y^{-n}(qy^n-py)=(1-n)(q-py^{1-n})=(1-n)q-(1-n)pv$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '연속 적립',
      problem: M`연이율 $r$로 연속 복리가 붙는 계좌에 연간 $c$의 속도로 연속 입금한다: $A'=rA+c$, $A(0)=0$. $A(t)$를 구하고 $r=0.05$, $c=1200$(만 원/년)일 때 $20$년 뒤 잔액을 구하라. ($e\approx2.718$)`,
      answer: M`$A=\frac cr(e^{rt}-1)$, 약 $41232$만 원`,
      solution: M`
특수해 $-\frac cr$, 동차해 $Ce^{rt}$, $A(0)=0$에서 $C=\frac cr$.
$\frac{1200}{0.05}(e-1)=24000\cdot1.718\approx41232$만 원 (원금 $24000$만 원).`,
    },
    {
      difficulty: 2, kind: '응용', title: '오염된 호수',
      problem: M`부피 $V$인 호수에 농도 $c_{\text{in}}$인 물이 유량 $r$로 들어오고 같은 유량으로 나간다. 오염물 농도 $c(t)$의 방정식을 세우고, 오염원이 사라졌을 때($c_{\text{in}}=0$) 농도가 처음의 $5\%$로 떨어지는 시간을 구하라.`,
      answer: M`$c'=\frac rV(c_{\text{in}}-c)$; $t=\frac Vr\ln20\approx3\frac Vr$`,
      solution: M`
오염물 양 $Vc$의 변화: $(Vc)'=rc_{\text{in}}-rc$.
$c_{\text{in}}=0$: $c=c_0e^{-rt/V}$, $e^{-rt/V}=0.05$ ⟹ $t=\frac Vr\ln20$. $\frac Vr$ (물이 한 번 교체되는 시간)의 약 $3$배.`,
    },
  ],
});

X('d-exact', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '에너지 보존',
      problem: M`용수철 $mx''=-kx$의 양변에 $x'$을 곱하면 완전 미분이 됨을 보이고 보존량을 구하여라.`,
      answer: M`$\frac12mx'^2+\frac12kx^2=E$ (일정)`,
      solution: M`$mx'x''+kxx'=\frac d{dt}\left(\frac12mx'^2+\frac12kx^2\right)=0$. 운동에너지 + 위치에너지가 일정 — 위상평면 $(x,x')$에서 궤도는 타원이다.`,
    },
    {
      difficulty: 2, kind: '응용', title: '직교 궤적',
      problem: M`원의 족 $x^2+y^2=C$ (등전위선)에 모든 점에서 수직인 곡선족(전기력선)을 구하여라.`,
      answer: M`원점을 지나는 직선 $y=kx$`,
      solution: M`
원의 기울기 $y'=-\frac xy$. 수직인 곡선은 $y'=\frac yx$ — 변수분리: $\ln|y|=\ln|x|+c$, $y=kx$.
일반적으로 $F(x,y)=C$의 직교 궤적은 $\nabla F$ 방향을 따라가는 곡선이다.`,
    },
  ],
});

X('d-const', {
  proofs: [
    {
      title: '복소해의 실수부와 허수부',
      statement: M`실계수 선형 방정식 $L[y]=y''+by'+cy=0$에서 $y=u+iv$가 복소해이면 $u,v$는 각각 실수해이다. 특히 $e^{(\alpha+i\beta)x}$에서 $e^{\alpha x}\cos\beta x$, $e^{\alpha x}\sin\beta x$가 나온다.`,
      proof: M`
$L$은 실계수 선형이므로 $L[u+iv]=L[u]+iL[v]=0$. 실수부와 허수부가 각각 $0$.
$(e^{rx})'=re^{rx}$는 복소수 $r$에서도 성립한다: $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$를 직접 미분해 확인할 수 있다.`,
    },
    {
      title: '해공간은 2차원',
      statement: M`$p,q$가 연속이면 $y''+py'+qy=0$의 해 전체는 2차원 벡터공간이다.`,
      proof: M`
존재·유일성 정리(연립 1계로 바꾸면 립시츠)에 의해 $y(x_0)=a$, $y'(x_0)=b$인 해가 꼭 하나 있다.
사상 $y\mapsto(y(x_0),y'(x_0))$은 해공간에서 $\mathbb R^2$로 가는 선형사상이고, 존재성으로 전사, 유일성으로 단사(핵이 $0$). 동형이므로 차원 $2$.`,
    },
  ],
  problems: [
    {
      difficulty: 1, kind: '응용', title: '진자의 주기',
      problem: M`작은 각도에서 진자는 $\theta''+\frac gL\theta=0$을 따른다. 길이 $1$m인 진자의 주기를 구하여라. ($g=9.8$)`,
      answer: M`약 $2.0$초`,
      solution: M`$\omega=\sqrt{g/L}$, 주기 $\frac{2\pi}\omega=2\pi\sqrt{\frac{1}{9.8}}\approx2.007$초. 진폭과 무관 (작은 각도 근사 $\sin\theta\approx\theta$ 안에서).`,
    },
    {
      difficulty: 2, kind: '응용', title: 'RLC 회로',
      problem: M`$L=1$H, $R=2\Omega$, $C=0.2$F인 회로의 전하는 $Lq''+Rq'+\frac qC=0$을 따른다. $q(0)=1$, $q'(0)=0$일 때 $q(t)$를 구하고 감쇠 종류를 말하라.`,
      answer: M`$q=e^{-t}\left(\cos2t+\frac12\sin2t\right)$, 부족감쇠`,
      solution: M`$q''+2q'+5q=0$, $r=-1\pm2i$. $q=e^{-t}(A\cos2t+B\sin2t)$, $A=1$, $-A+2B=0$ ⟹ $B=\frac12$. 용수철-질량계와 같은 방정식 ($L\leftrightarrow m$, $R\leftrightarrow c$, $\frac1C\leftrightarrow k$).`,
    },
  ],
});

X('d-nonhom', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '정상 상태 응답',
      problem: M`감쇠 진동계 $y''+2y'+2y=\cos t$의 정상 상태(시간이 지나 남는) 해와 진폭을 구하여라.`,
      answer: M`$y_p=\frac15\cos t+\frac25\sin t$, 진폭 $\frac1{\sqrt5}$`,
      solution: M`
$y_p=A\cos t+B\sin t$: $(A+2B)\cos t+(B-2A)\sin t=\cos t$ ⟹ $B=2A$, $5A=1$.
동차해는 $e^{-t}(\cdots)$로 사라지므로 초기조건과 상관없이 $y_p$만 남는다. 감쇠가 있으면 공명이 있어도 진폭이 유한하다.`,
    },
    {
      difficulty: 1, kind: '증명', title: '중첩 원리',
      problem: M`$y_1$이 $L[y]=g_1$, $y_2$가 $L[y]=g_2$의 해이면 $y_1+y_2$는 $L[y]=g_1+g_2$의 해임을 보이고, $y''+y=x+e^x$의 특수해를 구하여라.`,
      answer: M`$y_p=x+\frac12e^x$`,
      solution: M`$L$이 선형이라 $L[y_1+y_2]=g_1+g_2$. $y''+y=x$: $y=x$. $y''+y=e^x$: $y=\frac12e^x$. 더한다.`,
    },
  ],
});

X('d-system', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '군비 경쟁 모형',
      problem: M`두 나라의 군비 $x,y$가 $x'=-x+2y$, $y'=2x-y$를 따른다(상대의 군비에 반응해 늘리고, 자국 부담으로 줄임). 평형점의 종류를 판정하고 장기적인 결과를 설명하라.`,
      answer: M`고유값 $1,-3$: 안장점 (불안정)`,
      solution: M`
$\lambda^2+2\lambda-3=0$, $\lambda=1,-3$. 고유벡터 $(1,1)$ ($\lambda=1$), $(1,-1)$ ($\lambda=-3$).
초기값에 $(1,1)$ 성분이 조금이라도 있으면 $e^t$로 커져 두 나라 모두 군비가 폭주한다. 반응 계수 $2$가 자기 억제 $1$보다 크기 때문($\det<0$).`,
    },
    {
      difficulty: 2, kind: '응용', title: '연결된 두 탱크',
      problem: M`각각 $100$L인 탱크 $A,B$ 사이에 물이 분당 $10$L씩 서로 오간다(외부 유입·유출 없음). 소금 양 $x,y$의 방정식을 세우고, 처음 $x=50$, $y=0$일 때 $x(t)$를 구하여라.`,
      answer: M`$x=25+25e^{-t/5}$`,
      solution: M`
$x'=-\frac{10}{100}x+\frac{10}{100}y$, $y'=\frac1{10}x-\frac1{10}y$. 행렬 $\frac1{10}\begin{pmatrix}-1&1\\1&-1\end{pmatrix}$, 고유값 $0$ (벡터 $(1,1)$), $-\frac15$ (벡터 $(1,-1)$).
$(50,0)=25(1,1)+25(1,-1)$이므로 $x=25+25e^{-t/5}$, $y=25-25e^{-t/5}$. 고유값 $0$은 보존량(총량 $x+y$)에 대응한다.`,
    },
  ],
});

X('d-laplace', {
  proofs: [
    {
      title: '$\\mathcal L\\{t^n\\}$과 $\\mathcal L\\{tf\\}$',
      statement: M`$\mathcal L\{t^n\}=\frac{n!}{s^{n+1}}$, $\mathcal L\{tf(t)\}=-F'(s)$.`,
      proof: M`
$\int_0^\infty t^ne^{-st}dt$에 $u=st$: $\frac1{s^{n+1}}\int_0^\infty u^ne^{-u}du=\frac{\Gamma(n+1)}{s^{n+1}}=\frac{n!}{s^{n+1}}$.
$F(s)=\int_0^\infty e^{-st}f(t)dt$를 $s$로 미분(적분 기호 안에서; 지수 감쇠로 정당화): $F'(s)=\int_0^\infty(-t)e^{-st}f(t)dt$.`,
    },
    {
      title: '$t$-이동 (켜지는 입력)',
      statement: M`$u(t-a)$를 $t\ge a$에서 $1$, 그 전에는 $0$인 계단함수라 하면 $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$.`,
      proof: M`$\int_a^\infty e^{-st}f(t-a)dt$에 $\tau=t-a$: $\int_0^\infty e^{-s(\tau+a)}f(\tau)d\tau=e^{-as}F(s)$.`,
    },
  ],
  problems: [
    {
      difficulty: 2, kind: '응용', title: '스위치를 켜는 회로',
      problem: M`$y'+y=u(t-1)$, $y(0)=0$ (시각 $1$에 입력이 켜짐)을 라플라스 변환으로 풀어라.`,
      answer: M`$y=u(t-1)\left(1-e^{-(t-1)}\right)$`,
      solution: M`
$(s+1)Y=\frac{e^{-s}}s$ ⟹ $Y=e^{-s}\left(\frac1s-\frac1{s+1}\right)$.
$\frac1s-\frac1{s+1}\leftrightarrow1-e^{-t}$이고 $e^{-s}$는 $1$만큼 늦춘다. $t<1$에서는 $0$, 이후 $1-e^{-(t-1)}$.
불연속 입력을 경우 나누기 없이 한 번에 처리하는 것이 라플라스 변환의 장점이다.`,
    },
  ],
});

X('d-exist', {
  problems: [
    {
      difficulty: 2, kind: '응용', title: '오일러 방법',
      problem: M`$y'=y$, $y(0)=1$을 간격 $h=0.1$로 오일러 방법 $y_{k+1}=y_k+hf(x_k,y_k)$을 써서 $y(1)$을 근사하라. $h=0.01$이면? 오차는 $h$와 어떤 관계인가?`,
      answer: M`$1.1^{10}\approx2.594$, $1.01^{100}\approx2.705$; 오차는 대략 $h$에 비례`,
      solution: M`
$y_{k+1}=(1+h)y_k$이므로 $y_n=(1+h)^n$, $nh=1$. $(1.1)^{10}=2.5937$, $(1.01)^{100}=2.7048$, 참값 $e=2.71828$.
오차 $0.125$, $0.0135$: $h$를 $\frac1{10}$로 하면 오차도 약 $\frac1{10}$ — 1차 방법. ($\left(1+\frac1n\right)^n\to e$ 그 자체다.)`,
    },
    {
      difficulty: 2, kind: '증명', title: '해 곡선은 교차하지 않는다',
      problem: M`$f$가 립시츠이면 $y'=f(x,y)$의 서로 다른 두 해의 그래프는 만나지 않음을 보이고, 이를 이용해 $y'=y(1-y)$, $0<y(0)<1$의 해가 항상 $0<y<1$에 머무름을 보여라.`,
      solution: M`
두 해가 $x_0$에서 만나면 같은 초기값 문제의 해이므로 유일성에 의해 같은 해다.
$y\equiv0$과 $y\equiv1$은 해이다. $0<y(0)<1$인 해가 $0$이나 $1$에 닿으면 그 상수해와 만나게 되므로 불가능하다. 따라서 해는 두 상수해 사이에 갇힌다 (그리고 로지스틱 해로 $1$에 점근).`,
    },
  ],
});
})();
