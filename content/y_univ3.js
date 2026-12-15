// 증명·적용 연습 세트: 대학 미적분학, 미분방정식 — 단원마다 6문제(공식을 스스로 유도하는 증명 + 성질 복습용 적용)
(function () {
const M = String.raw;
const P = (id, problems) => MATH.extend(id, { problems });

P('c-inttech', [
  { difficulty: 1, kind: '증명', title: M`사인과 코사인 거듭제곱 적분은 같다`,
    problem: M`$\displaystyle\int_0^{\pi/2}\sin^nx\,dx=\int_0^{\pi/2}\cos^nx\,dx$임을 증명하여라.`,
    solution: M`$x=\frac\pi2-t$로 치환: $dx=-dt$, 구간 $0\to\frac\pi2$가 $\frac\pi2\to0$. $\sin(\frac\pi2-t)=\cos t$이므로 $\int_{\pi/2}^0\cos^nt\,(-dt)=\int_0^{\pi/2}\cos^nt\,dt$.` },
  { difficulty: 1, kind: '응용', title: M`부분분수`,
    problem: M`$\displaystyle\int_2^3\frac{dx}{x^2-1}$을 구하여라.`,
    answer: M`$\dfrac12\ln\dfrac32$`,
    solution: M`$\dfrac1{x^2-1}=\dfrac12\left(\dfrac1{x-1}-\dfrac1{x+1}\right)$. $\dfrac12\left[\ln\dfrac{x-1}{x+1}\right]_2^3=\dfrac12\left(\ln\dfrac12-\ln\dfrac13\right)=\dfrac12\ln\dfrac32$.` },
  { difficulty: 1, kind: '응용', title: M`삼각치환으로 원의 넓이`,
    problem: M`$x=\sin\theta$로 치환하여 $\displaystyle\int_0^1\sqrt{1-x^2}\,dx=\frac\pi4$를 보이고, 반지름 $a$인 원의 넓이가 $\pi a^2$임을 유도하여라.`,
    solution: M`$\int_0^{\pi/2}\cos^2\theta\,d\theta=\int_0^{\pi/2}\frac{1+\cos2\theta}2d\theta=\frac\pi4$.
반지름 $a$: $4\int_0^a\sqrt{a^2-x^2}\,dx$, $x=a\sin\theta$로 $4a^2\cdot\frac\pi4=\pi a^2$. (넓이 공식을 "외운 것"이 아니라 적분으로 증명한 것.)` },
  { difficulty: 2, kind: '증명', title: M`$f(x)$와 $f(a-x)$의 대칭`,
    problem: M`연속함수 $f$에 대해 $\displaystyle\int_0^af(x)\,dx=\int_0^af(a-x)\,dx$임을 보이고, 이를 써서 $\displaystyle\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}\,dx$를 구하여라.`,
    answer: M`$\dfrac\pi4$`,
    solution: M`$x=a-t$ 치환. 적분을 $I$라 하면 $x\to\frac\pi2-x$로 $I=\int_0^{\pi/2}\frac{\cos x}{\cos x+\sin x}dx$. 두 식을 더하면 $2I=\int_0^{\pi/2}1\,dx=\frac\pi2$.` },
  { difficulty: 1, kind: '증명', title: M`우함수·기함수의 적분`,
    problem: M`$f$가 연속인 기함수이면 $\int_{-a}^af=0$, 우함수이면 $\int_{-a}^af=2\int_0^af$임을 증명하여라.`,
    solution: M`$\int_{-a}^0f(x)\,dx$에 $x=-t$: $\int_0^af(-t)\,dt$. 기함수면 $-\int_0^af$, 우함수면 $\int_0^af$. 여기에 $\int_0^af$를 더한다.` },
  { difficulty: 2, kind: '응용', title: M`부분적분을 두 번 — 같은 적분이 돌아온다`,
    problem: M`$\displaystyle\int_0^\pi e^x\sin x\,dx$를 구하여라.`,
    answer: M`$\dfrac{e^\pi+1}2$`,
    solution: M`$I=\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-e^x\cos x-I$. 따라서 $I=\frac{e^x(\sin x-\cos x)}2+C$.
$\left[\cdot\right]_0^\pi=\frac{e^\pi(0+1)}2-\frac{(0-1)}2=\frac{e^\pi+1}2$.` },
]);

P('c-improper', [
  { difficulty: 1, kind: '증명', title: M`$p$-적분 판정`,
    problem: M`$\displaystyle\int_1^\infty\frac{dx}{x^p}$가 수렴할 필요충분조건은 $p>1$임을 증명하여라. $\int_0^1\frac{dx}{x^p}$은?`,
    solution: M`$p\ne1$: $\int_1^R=\dfrac{R^{1-p}-1}{1-p}$. $R\to\infty$일 때 $p>1$이면 $\frac1{p-1}$, $p<1$이면 $\infty$. $p=1$: $\ln R\to\infty$.
$\int_0^1$: $\int_\varepsilon^1=\frac{1-\varepsilon^{1-p}}{1-p}$는 $p<1$일 때만 수렴. (무한대 쪽과 $0$ 쪽의 조건이 정반대.)` },
  { difficulty: 2, kind: '증명', title: M`비교판정법`,
    problem: M`$0\le f\le g$가 $[a,\infty)$에서 연속이고 $\int_a^\infty g$가 수렴하면 $\int_a^\infty f$도 수렴함을 증명하여라.`,
    solution: M`$F(R)=\int_a^Rf$는 $R$에 대해 증가($f\ge0$)하고 $F(R)\le\int_a^\infty g$로 위로 유계. 단조 유계 함수는 $R\to\infty$에서 극한을 가진다(실수의 완비성).` },
  { difficulty: 1, kind: '증명', title: M`감마함수의 점화식`,
    problem: M`$\Gamma(s)=\int_0^\infty x^{s-1}e^{-x}dx$ ($s>0$)에 대해 $\Gamma(s+1)=s\Gamma(s)$, $\Gamma(n+1)=n!$을 증명하여라.`,
    solution: M`부분적분: $\int_0^\infty x^se^{-x}dx=\left[-x^se^{-x}\right]_0^\infty+s\int_0^\infty x^{s-1}e^{-x}dx=s\Gamma(s)$ (경계항은 $0$).
$\Gamma(1)=\int_0^\infty e^{-x}=1$이므로 귀납적으로 $\Gamma(n+1)=n!$.` },
  { difficulty: 1, kind: '응용', title: M`감마함수로 적분 계산`,
    problem: M`(1) $\int_0^\infty x^3e^{-x}dx$, (2) $\int_0^\infty x^2e^{-2x}dx$를 구하여라.`,
    answer: M`(1) $6$ (2) $\dfrac14$`,
    solution: M`(1) $\Gamma(4)=3!=6$. (2) $u=2x$: $\int_0^\infty\frac{u^2}4e^{-u}\frac{du}2=\frac18\Gamma(3)=\frac28=\frac14$.` },
  { difficulty: 2, kind: '증명', title: M`$\int_1^\infty\frac{\sin x}x$는 수렴`,
    problem: M`$\displaystyle\int_1^\infty\frac{\sin x}x\,dx$가 수렴함을 증명하여라. (절대수렴은 하지 않는다.)`,
    solution: M`부분적분: $\int_1^R\frac{\sin x}xdx=\left[-\frac{\cos x}x\right]_1^R-\int_1^R\frac{\cos x}{x^2}dx$.
경계항 $\to\cos1$. $\left|\frac{\cos x}{x^2}\right|\le\frac1{x^2}$이고 $\int_1^\infty\frac1{x^2}$ 수렴 ⟹ 비교판정으로 절대수렴. 따라서 극한이 존재.` },
  { difficulty: 1, kind: '응용', title: M`$\Gamma(\tfrac52)$`,
    problem: M`$\Gamma\left(\frac12\right)=\sqrt\pi$를 이용해 $\Gamma\left(\frac52\right)$를 구하여라.`,
    answer: M`$\dfrac{3\sqrt\pi}4$`,
    solution: M`$\Gamma(\frac52)=\frac32\Gamma(\frac32)=\frac32\cdot\frac12\Gamma(\frac12)=\frac34\sqrt\pi$. (이 값은 $3$차원 구의 부피 공식 $\frac{\pi^{3/2}}{\Gamma(5/2)}r^3=\frac43\pi r^3$에 나온다.)` },
]);

P('c-series', [
  { difficulty: 1, kind: '증명', title: M`급수가 수렴하면 항은 0으로`,
    problem: M`$\sum a_n$이 수렴하면 $a_n\to0$임을 증명하고, 역은 거짓임을 예로 보여라.`,
    solution: M`$S_n\to S$이면 $a_n=S_n-S_{n-1}\to S-S=0$. 역의 반례: $\sum\frac1n$은 항이 $0$으로 가지만 발산.` },
  { difficulty: 1, kind: '증명', title: M`절대수렴이면 수렴`,
    problem: M`$\sum|a_n|$이 수렴하면 $\sum a_n$도 수렴함을 증명하여라.`,
    solution: M`$0\le a_n+|a_n|\le2|a_n|$. 비교판정으로 $\sum(a_n+|a_n|)$ 수렴. $a_n=(a_n+|a_n|)-|a_n|$은 두 수렴급수의 차.
(또는 코시 판정: $|\sum_{k=n}^ma_k|\le\sum_{k=n}^m|a_k|$.)` },
  { difficulty: 2, kind: '증명', title: M`극한 비교판정법`,
    problem: M`$a_n,b_n>0$이고 $\frac{a_n}{b_n}\to L\in(0,\infty)$이면 $\sum a_n$과 $\sum b_n$은 함께 수렴하거나 함께 발산함을 증명하여라. $\sum\frac{1}{\sqrt{n^3+1}}$에 적용하여라.`,
    solution: M`충분히 큰 $n$에서 $\frac L2b_n<a_n<\frac{3L}2b_n$ ($\varepsilon=\frac L2$). 각 방향으로 비교판정.
$a_n=\frac1{\sqrt{n^3+1}}$, $b_n=n^{-3/2}$: $\frac{a_n}{b_n}\to1$. $\sum n^{-3/2}$ 수렴($p>1$)이므로 수렴.` },
  { difficulty: 1, kind: '응용', title: M`$\sum n/3^n$`,
    problem: M`$\displaystyle\sum_{n=1}^\infty\frac n{3^n}$이 수렴함을 비율판정으로 보이고 그 합을 구하여라.`,
    answer: M`$\dfrac34$`,
    solution: M`$\frac{a_{n+1}}{a_n}=\frac{n+1}{3n}\to\frac13<1$.
$\sum nx^n=\frac x{(1-x)^2}$ ($|x|<1$)에 $x=\frac13$: $\frac{1/3}{4/9}=\frac34$.` },
  { difficulty: 2, kind: '증명', title: M`조건수렴의 예`,
    problem: M`$\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{\sqrt n}$이 조건수렴함을 증명하여라.`,
    solution: M`수렴: $\frac1{\sqrt n}$은 감소하며 $0$으로 가므로 교대급수 판정.
절대수렴 아님: $\sum\frac1{\sqrt n}$은 $p=\frac12\le1$인 $p$-급수라 발산. 따라서 조건수렴. (재배열하면 아무 값이나 만들 수 있다 — 리만 재배열 정리.)` },
  { difficulty: 2, kind: '응용', title: M`망원급수`,
    problem: M`$\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)(n+2)}$의 값을 구하여라.`,
    answer: M`$\dfrac14$`,
    solution: M`$\frac1{n(n+1)(n+2)}=\frac12\left(\frac1{n(n+1)}-\frac1{(n+1)(n+2)}\right)$. 부분합 $\frac12\left(\frac12-\frac1{(N+1)(N+2)}\right)\to\frac14$.` },
]);

P('c-polar', [
  { difficulty: 2, kind: '증명', title: M`곡선의 길이는 매개화에 무관`,
    problem: M`곡선 $\mathbf r(t)$, $a\le t\le b$와 증가하는 $C^1$ 함수 $t=\phi(u)$ ($\phi(c)=a$, $\phi(d)=b$)에 대해 $\mathbf s(u)=\mathbf r(\phi(u))$의 길이가 같음을 증명하여라.`,
    solution: M`$|\mathbf s'(u)|=|\mathbf r'(\phi(u))|\phi'(u)$ ($\phi'\ge0$). $\int_c^d|\mathbf r'(\phi(u))|\phi'(u)du=\int_a^b|\mathbf r'(t)|dt$ (치환적분). 그래서 "곡선의 길이"는 움직이는 속도와 관계없는 기하량이다.` },
  { difficulty: 1, kind: '응용', title: M`$r=2\cos\theta$의 넓이`,
    problem: M`극곡선 $r=2\cos\theta$로 둘러싸인 넓이를 극좌표 넓이 공식으로 구하여라.`,
    answer: M`$\pi$`,
    solution: M`$\theta\in[-\frac\pi2,\frac\pi2]$에서 한 바퀴. $\frac12\int_{-\pi/2}^{\pi/2}4\cos^2\theta\,d\theta=\int_{-\pi/2}^{\pi/2}(1+\cos2\theta)d\theta=\pi$. 직교좌표로 $(x-1)^2+y^2=1$, 반지름 $1$인 원 ✓.` },
  { difficulty: 2, kind: '응용', title: M`사이클로이드의 길이`,
    problem: M`사이클로이드 $x=t-\sin t,\ y=1-\cos t$ ($0\le t\le2\pi$)의 길이를 구하여라.`,
    answer: M`$8$`,
    solution: M`$x'^2+y'^2=(1-\cos t)^2+\sin^2t=2-2\cos t=4\sin^2\frac t2$. $\int_0^{2\pi}2\sin\frac t2\,dt=\left[-4\cos\frac t2\right]_0^{2\pi}=8$. (굴린 원 지름의 $4$배 — 렌이 1658년에 구함.)` },
  { difficulty: 2, kind: '응용', title: M`등각나선`,
    problem: M`극곡선 $r=e^\theta$ 위의 모든 점에서 접선과 동경(원점에서 그 점으로의 반직선)이 이루는 각이 $45^\circ$임을 보여라.`,
    solution: M`위치 $\mathbf r=r(\cos\theta,\sin\theta)$, 접벡터 $\frac{d\mathbf r}{d\theta}=r'(\cos\theta,\sin\theta)+r(-\sin\theta,\cos\theta)$. 동경 방향 성분 $r'$, 수직 성분 $r$이므로 $\tan\psi=\frac r{r'}=\frac{e^\theta}{e^\theta}=1$.
(앵무조개 껍데기, 매가 먹이에 다가가는 경로가 이 곡선에 가깝다.)` },
  { difficulty: 1, kind: '증명', title: M`극곡선의 길이 공식`,
    problem: M`극곡선 $r=f(\theta)$의 길이가 $\displaystyle\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}d\theta$임을 매개곡선 길이 공식에서 유도하여라.`,
    solution: M`$x=r\cos\theta$, $y=r\sin\theta$. $x'=r'\cos\theta-r\sin\theta$, $y'=r'\sin\theta+r\cos\theta$. 제곱해 더하면 교차항이 지워져 $x'^2+y'^2=r'^2+r^2$.` },
  { difficulty: 2, kind: '응용', title: M`아르키메데스 나선`,
    problem: M`아르키메데스 나선 $r=\theta$ ($0\le\theta\le2\pi$)와 $x$축의 양의 부분으로 둘러싸인 넓이를 구하여라.`,
    answer: M`$\dfrac{4\pi^3}3$`,
    solution: M`$\frac12\int_0^{2\pi}\theta^2d\theta=\frac12\cdot\frac{8\pi^3}3=\frac{4\pi^3}3$.` },
]);

P('c-partial', [
  { difficulty: 2, kind: '증명', title: M`편미분은 있어도 불연속`,
    problem: M`$f(x,y)=\dfrac{xy}{x^2+y^2}$, $f(0,0)=0$이 원점에서 두 편미분을 모두 가지지만 연속이 아님을 보여라. 무엇을 알 수 있는가?`,
    solution: M`$f(x,0)=0$이므로 $f_x(0,0)=0$, 마찬가지로 $f_y(0,0)=0$.
직선 $y=x$를 따라 $f=\frac12\not\to0$. 불연속.
교훈: 다변수에서 편미분 존재는 미분가능성은커녕 연속성도 보장하지 않는다. 편미분이 **연속**이어야 미분가능.` },
  { difficulty: 2, kind: '증명', title: M`방향도함수와 그래디언트`,
    problem: M`$f$가 미분가능하면 단위벡터 $\mathbf u$ 방향의 방향도함수가 $D_\mathbf uf=\nabla f\cdot\mathbf u$이고, 그 최댓값은 $|\nabla f|$이며 $\mathbf u=\frac{\nabla f}{|\nabla f|}$일 때임을 증명하여라.`,
    solution: M`$g(t)=f(\mathbf a+t\mathbf u)$, 연쇄법칙으로 $g'(0)=\nabla f(\mathbf a)\cdot\mathbf u$.
$\nabla f\cdot\mathbf u=|\nabla f|\cos\theta\le|\nabla f|$, 등호 $\theta=0$. (그래디언트 = 가장 가파르게 오르는 방향.)` },
  { difficulty: 1, kind: '증명', title: M`그래디언트는 등위선에 수직`,
    problem: M`등위곡선 $f(x,y)=c$ 위를 지나는 미분가능 곡선 $\mathbf r(t)$에 대해 $\nabla f\cdot\mathbf r'(t)=0$임을 증명하여라.`,
    solution: M`$f(\mathbf r(t))=c$를 $t$로 미분: 연쇄법칙으로 $\nabla f(\mathbf r(t))\cdot\mathbf r'(t)=0$. 등고선에 수직 방향으로 물이 흐르는 이유.` },
  { difficulty: 1, kind: '응용', title: M`곡면의 접평면`,
    problem: M`곡면 $z=x^2+y^2$ 위의 점 $(1,1,2)$에서의 접평면의 방정식을 구하여라.`,
    answer: M`$z=2x+2y-2$`,
    solution: M`$F=x^2+y^2-z=0$의 등위면. $\nabla F=(2x,2y,-1)=(2,2,-1)$이 법선. $2(x-1)+2(y-1)-(z-2)=0$.` },
  { difficulty: 3, kind: '증명', title: M`극좌표에서의 그래디언트 크기`,
    problem: M`$u(x,y)$와 $x=r\cos\theta$, $y=r\sin\theta$에 대해 $u_x^2+u_y^2=u_r^2+\dfrac1{r^2}u_\theta^2$임을 증명하여라.`,
    solution: M`연쇄법칙: $u_r=u_x\cos\theta+u_y\sin\theta$, $u_\theta=-u_xr\sin\theta+u_yr\cos\theta$.
$u_r^2+\frac{u_\theta^2}{r^2}=(u_x\cos\theta+u_y\sin\theta)^2+(-u_x\sin\theta+u_y\cos\theta)^2=u_x^2+u_y^2$ (교차항 상쇄).` },
  { difficulty: 1, kind: '응용', title: M`선형근사`,
    problem: M`선형근사로 $\sqrt{3.02^2+3.97^2}$의 근삿값을 구하여라.`,
    answer: M`$4.988$`,
    solution: M`$f=\sqrt{x^2+y^2}$, $(3,4)$에서 $f=5$, $f_x=\frac35$, $f_y=\frac45$. $5+\frac35(0.02)+\frac45(-0.03)=5+0.012-0.024=4.988$. (실제값 $4.98812\cdots$)` },
]);

P('c-extrema', [
  { difficulty: 1, kind: '증명', title: M`내부 극값에서 그래디언트는 0`,
    problem: M`$f$가 열린집합에서 미분가능하고 내부점 $\mathbf a$에서 극값을 가지면 $\nabla f(\mathbf a)=\mathbf 0$임을 증명하여라.`,
    solution: M`각 $i$에 대해 $g(t)=f(\mathbf a+t\mathbf e_i)$는 $t=0$에서 극값을 갖는 1변수 미분가능 함수. 페르마 정리로 $g'(0)=f_{x_i}(\mathbf a)=0$.` },
  { difficulty: 1, kind: '응용', title: M`임계점 분류`,
    problem: M`$f(x,y)=x^3-3x+y^2$의 임계점을 모두 구하고 분류하여라.`,
    answer: M`$(1,0)$ 극소(값 $-2$), $(-1,0)$ 안장점`,
    solution: M`$f_x=3x^2-3=0$, $f_y=2y=0$ ⟹ $(\pm1,0)$. $D=f_{xx}f_{yy}-f_{xy}^2=6x\cdot2$.
$(1,0)$: $D=12>0$, $f_{xx}>0$ ⟹ 극소. $(-1,0)$: $D<0$ ⟹ 안장점.` },
  { difficulty: 1, kind: '응용', title: M`원 위에서 $xy$의 최대·최소`,
    problem: M`$x^2+y^2=1$일 때 $f=xy$의 최댓값과 최솟값을 라그랑주 승수법으로 구하여라.`,
    answer: M`최댓값 $\dfrac12$, 최솟값 $-\dfrac12$`,
    solution: M`$(y,x)=\lambda(2x,2y)$ ⟹ $y=2\lambda x$, $x=2\lambda y$ ⟹ $x=4\lambda^2x$. $x=0$이면 $y=0$ (제약 위배), 그래서 $\lambda=\pm\frac12$, $y=\pm x$, $x^2=\frac12$. $xy=\pm\frac12$. (확인: $xy=\frac12\sin2\theta$.)` },
  { difficulty: 2, kind: '증명', title: M`라그랑주 승수법의 이유 (2변수)`,
    problem: M`$f$가 곡선 $g(x,y)=c$ ($\nabla g\ne\mathbf 0$) 위에서 점 $\mathbf a$에서 극값을 가지면 $\nabla f(\mathbf a)=\lambda\nabla g(\mathbf a)$인 $\lambda$가 있음을 증명하여라. (곡선은 $\mathbf a$ 근처에서 매끄러운 곡선 $\mathbf r(t)$, $\mathbf r(0)=\mathbf a$, $\mathbf r'(0)\ne\mathbf 0$으로 매개화된다고 가정)`,
    solution: M`$h(t)=f(\mathbf r(t))$는 $t=0$에서 극값 ⟹ $\nabla f(\mathbf a)\cdot\mathbf r'(0)=0$. 또 $g(\mathbf r(t))=c$이므로 $\nabla g(\mathbf a)\cdot\mathbf r'(0)=0$.
$\mathbb R^2$에서 $\mathbf r'(0)\ne\mathbf 0$에 수직인 방향은 하나뿐이므로 $\nabla f(\mathbf a)$와 $\nabla g(\mathbf a)\ne\mathbf 0$은 평행: $\nabla f=\lambda\nabla g$. (등고선이 제약곡선에 **접할 때** 극값.)` },
  { difficulty: 2, kind: '증명', title: M`라그랑주로 산술-기하 평균`,
    problem: M`양수 $x,y,z$가 $x+y+z=S$를 만족할 때 $xyz$의 최댓값이 $\left(\frac S3\right)^3$임을 라그랑주 승수법으로 보이고, 이로부터 $\sqrt[3]{xyz}\le\frac{x+y+z}3$을 결론지어라.`,
    solution: M`$(yz,xz,xy)=\lambda(1,1,1)$ ⟹ $yz=xz=xy$ ⟹ (양수이므로) $x=y=z=\frac S3$. 경계(어느 변수가 $0$)에서 $xyz=0$이므로 이것이 최댓값.
$xyz\le\left(\frac{x+y+z}3\right)^3$, 세제곱근을 취하면 AM-GM.` },
  { difficulty: 1, kind: '응용', title: M`점과 평면 사이 거리`,
    problem: M`점 $(1,2,3)$과 평면 $x+2y+2z=1$ 사이의 거리를 구하여라. 라그랑주 승수법으로 풀면 어떤 기하적 사실이 드러나는가?`,
    answer: M`$\dfrac{10}3$`,
    solution: M`공식: $\frac{|1+4+6-1|}{\sqrt{1+4+4}}=\frac{10}3$.
라그랑주: $d^2=(x-1)^2+\cdots$ 최소화 ⟹ $2(x-1,y-2,z-3)=\lambda(1,2,2)$. 최근접점으로의 벡터가 평면의 법선과 평행 — 수선의 발.` },
]);

P('c-double', [
  { difficulty: 2, kind: '응용', title: M`적분 순서 바꾸기`,
    problem: M`$\displaystyle\int_0^1\!\!\int_y^1e^{x^2}\,dx\,dy$를 구하여라.`,
    answer: M`$\dfrac{e-1}2$`,
    solution: M`$e^{x^2}$은 원시함수가 초등함수가 아니다. 영역 $0\le y\le x\le1$을 $x$ 먼저로: $\int_0^1\!\!\int_0^xe^{x^2}dy\,dx=\int_0^1xe^{x^2}dx=\frac{e-1}2$.` },
  { difficulty: 1, kind: '응용', title: M`극좌표로 가우스형 적분`,
    problem: M`$\displaystyle\iint_{x^2+y^2\le1}e^{-(x^2+y^2)}\,dA$를 구하여라.`,
    answer: M`$\pi\left(1-\dfrac1e\right)$`,
    solution: M`$\int_0^{2\pi}\!\!\int_0^1e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12(1-e^{-1})$. 반지름을 $\infty$로 보내면 $\pi$ — 가우스 적분 $\left(\int e^{-x^2}\right)^2=\pi$의 증명.` },
  { difficulty: 3, kind: '증명', title: M`순서를 바꾸면 값이 달라지는 예`,
    problem: M`$f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$에 대해 $\int_0^1\!\int_0^1f\,dy\,dx=\frac\pi4$, $\int_0^1\!\int_0^1f\,dx\,dy=-\frac\pi4$임을 보이고, 왜 푸비니 정리와 모순이 아닌지 설명하여라.`,
    solution: M`$\frac{\partial}{\partial y}\frac y{x^2+y^2}=\frac{x^2-y^2}{(x^2+y^2)^2}$이므로 $\int_0^1f\,dy=\frac1{1+x^2}$, 바깥 적분 $\frac\pi4$. $f(x,y)=-f(y,x)$이므로 다른 순서는 $-\frac\pi4$.
푸비니는 $\iint|f|<\infty$를 요구하는데, 원점 근처에서 $|f|\sim\frac1{r^2}$이라 $\iint|f|\,dA\sim\int\frac1{r^2}r\,dr=\infty$. 가정이 깨졌을 뿐이다.` },
  { difficulty: 1, kind: '응용', title: M`함수의 평균값`,
    problem: M`직사각형 $[0,1]\times[0,2]$에서 $f(x,y)=x+y$의 평균값을 구하여라.`,
    answer: M`$\dfrac32$`,
    solution: M`$\iint f=\int_0^2\!\int_0^1(x+y)dx\,dy=\int_0^2\left(\frac12+y\right)dy=1+2=3$. 넓이 $2$로 나누면 $\frac32$ (중심 $(\frac12,1)$에서의 값과 같다 — 일차함수라서).` },
  { difficulty: 1, kind: '증명', title: M`변수분리된 함수의 적분`,
    problem: M`$R=[a,b]\times[c,d]$에서 $\displaystyle\iint_Rf(x)g(y)\,dA=\left(\int_a^bf\right)\left(\int_c^dg\right)$임을 증명하여라.`,
    solution: M`반복적분: $\int_a^b\left(\int_c^df(x)g(y)dy\right)dx=\int_a^bf(x)\left(\int_c^dg\right)dx$ (안쪽에서 $f(x)$는 상수) $=\left(\int_c^dg\right)\int_a^bf$.` },
  { difficulty: 1, kind: '응용', title: M`포물면 아래 부피`,
    problem: M`포물면 $z=4-x^2-y^2$과 $xy$평면 사이의 부피를 구하여라.`,
    answer: M`$8\pi$`,
    solution: M`$z\ge0\iff r\le2$. $\int_0^{2\pi}\!\int_0^2(4-r^2)r\,dr\,d\theta=2\pi\left[2r^2-\frac{r^4}4\right]_0^2=2\pi\cdot4=8\pi$. (같은 밑면·높이 원기둥 $16\pi$의 정확히 절반.)` },
]);

P('c-triple', [
  { difficulty: 2, kind: '증명', title: M`구좌표의 야코비안`,
    problem: M`$x=\rho\sin\varphi\cos\theta$, $y=\rho\sin\varphi\sin\theta$, $z=\rho\cos\varphi$의 야코비안이 $\rho^2\sin\varphi$임을 계산하여라.`,
    solution: M`$\dfrac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\det\begin{pmatrix}\sin\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\\sin\varphi\sin\theta&\rho\cos\varphi\sin\theta&\rho\sin\varphi\cos\theta\\\cos\varphi&-\rho\sin\varphi&0\end{pmatrix}$.
셋째 행 전개: $\cos\varphi\cdot(\rho^2\sin\varphi\cos\varphi)+\rho\sin\varphi\cdot(\rho\sin^2\varphi)=\rho^2\sin\varphi(\cos^2\varphi+\sin^2\varphi)$. (각 소행렬식에서 $\cos^2\theta+\sin^2\theta=1$이 쓰인다.)` },
  { difficulty: 2, kind: '응용', title: M`아이스크림 콘의 부피`,
    problem: M`구 $x^2+y^2+z^2\le4$ 안에서 원뿔 $z\ge\sqrt{x^2+y^2}$ 위쪽 부분의 부피를 구하여라.`,
    answer: M`$\dfrac{8\pi}3(2-\sqrt2)$`,
    solution: M`원뿔은 $\varphi=\frac\pi4$. $\int_0^{2\pi}\!\int_0^{\pi/4}\!\int_0^2\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\left(1-\frac{\sqrt2}2\right)\frac83=\frac{8\pi}3(2-\sqrt2)$.` },
  { difficulty: 2, kind: '증명', title: M`선형변환의 넓이 배율`,
    problem: M`선형변환 $(x,y)=A(u,v)$ ($A$는 $2\times2$ 행렬)가 단위정사각형을 넓이 $|\det A|$인 평행사변형으로 보냄을 증명하여라. (그래서 일반 변수변환의 야코비안은 "국소적인 $|\det|$"이다.)`,
    solution: M`단위정사각형의 상은 $A\mathbf e_1=(a,c)$, $A\mathbf e_2=(b,d)$가 만드는 평행사변형. 넓이 $=|\mathbf v_1\times\mathbf v_2|=|ad-bc|=|\det A|$.
미분가능 변환은 각 점 근처에서 선형사상(야코비 행렬)으로 근사되므로 작은 넓이 요소가 $|\det J|$배가 된다.` },
  { difficulty: 2, kind: '응용', title: M`평행사변형 영역의 변수변환`,
    problem: M`$R=\{0\le x+y\le1,\ 0\le x-2y\le3\}$일 때 $\displaystyle\iint_R(x+y)\,dA$를 구하여라.`,
    answer: M`$\dfrac12$`,
    solution: M`$u=x+y$, $v=x-2y$. $\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&1\\1&-2\end{pmatrix}=-3$이므로 $dA=\frac13du\,dv$.
$\int_0^3\!\int_0^1u\cdot\frac13du\,dv=\frac13\cdot\frac12\cdot3=\frac12$.` },
  { difficulty: 1, kind: '응용', title: M`원기둥의 관성모멘트`,
    problem: M`밀도 $1$인 원기둥 $x^2+y^2\le1$, $0\le z\le2$의 $z$축에 대한 관성모멘트 $I_z=\iiint(x^2+y^2)dV$를 구하여라.`,
    answer: M`$\pi$`,
    solution: M`$\int_0^2\!\int_0^{2\pi}\!\int_0^1r^2\cdot r\,dr\,d\theta\,dz=2\cdot2\pi\cdot\frac14=\pi$. (질량 $M=2\pi$이므로 $I_z=\frac12MR^2$.)` },
  { difficulty: 2, kind: '증명', title: M`대칭성으로 적분 줄이기`,
    problem: M`단위구 $B$에서 $\iiint_Bx\,dV=0$, $\iiint_Bx^2\,dV=\frac{4\pi}{15}$임을 보여라. ($\iiint_B\rho^2dV$를 이용)`,
    solution: M`$x\to-x$ 대칭이고 $x$는 홀함수 ⟹ $0$.
$x^2,y^2,z^2$의 적분은 대칭으로 같고 합이 $\iiint\rho^2dV=\int_0^{2\pi}\!\int_0^\pi\!\int_0^1\rho^4\sin\varphi=2\pi\cdot2\cdot\frac15=\frac{4\pi}5$. 따라서 각각 $\frac{4\pi}{15}$.` },
]);

P('c-line', [
  { difficulty: 1, kind: '증명', title: M`선적분의 기본정리`,
    problem: M`$\mathbf F=\nabla f$ ($f\in C^1$)이고 $C$가 $\mathbf r(a)$에서 $\mathbf r(b)$로 가는 매끄러운 곡선이면 $\int_C\mathbf F\cdot d\mathbf r=f(\mathbf r(b))-f(\mathbf r(a))$임을 증명하여라.`,
    solution: M`$\int_a^b\nabla f(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_a^b\frac d{dt}f(\mathbf r(t))\,dt$ (연쇄법칙) $=f(\mathbf r(b))-f(\mathbf r(a))$ (1변수 기본정리). 따라서 경로에 무관, 닫힌 곡선에서 $0$.` },
  { difficulty: 3, kind: '증명', title: M`회전이 0인데 보존장이 아닌 예`,
    problem: M`$\mathbf F=\left(\dfrac{-y}{x^2+y^2},\dfrac x{x^2+y^2}\right)$은 원점 밖에서 $Q_x=P_y$이지만 단위원을 한 바퀴 도는 선적분이 $2\pi$임을 보여라. 무엇이 문제인가?`,
    solution: M`$Q_x=\frac{(x^2+y^2)-2x^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}=P_y$.
$\mathbf r=(\cos t,\sin t)$: $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t=1$, 적분 $2\pi\ne0$ ⟹ 보존장 아님.
영역(원점을 뺀 평면)이 **단순연결이 아니다**. 국소적으로는 $\mathbf F=\nabla\theta$이지만 각도 $\theta$는 한 바퀴 돌면 $2\pi$ 늘어나 전역 함수가 아니다.` },
  { difficulty: 1, kind: '응용', title: M`퍼텐셜로 선적분`,
    problem: M`$\mathbf F=(y,x)$를 곡선 $\mathbf r(t)=(t,t^2)$ ($0\le t\le1$)을 따라 적분하여라.`,
    answer: M`$1$`,
    solution: M`$\mathbf F=\nabla(xy)$. $f(1,1)-f(0,0)=1$. (직접: $\int_0^1(t^2+t\cdot2t)dt=1$ ✓.)` },
  { difficulty: 1, kind: '응용', title: M`그린 정리`,
    problem: M`$C$가 단위원(반시계)일 때 $\oint_C-y^3\,dx+x^3\,dy$를 그린 정리로 구하여라.`,
    answer: M`$\dfrac{3\pi}2$`,
    solution: M`$Q_x-P_y=3x^2+3y^2$. $\iint3r^2\cdot r\,dr\,d\theta=3\cdot2\pi\cdot\frac14=\frac{3\pi}2$.` },
  { difficulty: 1, kind: '증명', title: M`보존장의 필요조건`,
    problem: M`$\mathbf F=(P,Q)=\nabla f$이고 $f\in C^2$이면 $P_y=Q_x$임을 증명하여라.`,
    solution: M`$P=f_x$, $Q=f_y$이므로 $P_y=f_{xy}$, $Q_x=f_{yx}$. 클레로 정리(이계 편도함수가 연속이면 순서 무관)로 같다.` },
  { difficulty: 2, kind: '응용', title: M`경로에 따라 다른 일`,
    problem: M`$\mathbf F=(x^2,xy)$가 $(0,0)$에서 $(1,1)$까지 (1) 직선 $y=x$, (2) 포물선 $y=x^2$을 따라 하는 일을 구하고 비교하여라.`,
    answer: M`(1) $\dfrac23$ (2) $\dfrac{11}{15}$`,
    solution: M`(1) $x=y=t$: $\int_0^1(t^2+t^2)dt=\frac23$. (2) $x=t,y=t^2$: $\int_0^1(t^2+t\cdot t^2\cdot2t)dt=\frac13+\frac25=\frac{11}{15}$.
값이 다르므로 보존장이 아니다($P_y=0\ne y=Q_x$).` },
]);

P('c-surface', [
  { difficulty: 1, kind: '증명', title: M`회전의 발산은 0`,
    problem: M`$C^2$ 벡터장 $\mathbf F$에 대해 $\nabla\cdot(\nabla\times\mathbf F)=0$임을 증명하여라.`,
    solution: M`$\nabla\times\mathbf F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$. 발산 $=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}=0$ (클레로).` },
  { difficulty: 1, kind: '증명', title: M`그래디언트의 회전은 0`,
    problem: M`$C^2$ 함수 $f$에 대해 $\nabla\times(\nabla f)=\mathbf 0$임을 증명하여라.`,
    solution: M`첫 성분 $f_{zy}-f_{yz}=0$, 나머지도 같다. (보존장은 소용돌이가 없다.)` },
  { difficulty: 1, kind: '응용', title: M`발산 정리`,
    problem: M`$\mathbf F=(x^3,y^3,z^3)$이 단위구면 밖으로 나가는 선속을 구하여라.`,
    answer: M`$\dfrac{12\pi}5$`,
    solution: M`$\nabla\cdot\mathbf F=3(x^2+y^2+z^2)=3\rho^2$. $\iiint3\rho^2dV=3\cdot\frac{4\pi}5=\frac{12\pi}5$.` },
  { difficulty: 2, kind: '응용', title: M`스토크스 정리`,
    problem: M`$\mathbf F=(-y,x,0)$에 대해, 위쪽 반구면 $x^2+y^2+z^2=1$, $z\ge0$ (법선 바깥)을 통과하는 $\nabla\times\mathbf F$의 선속을 구하여라.`,
    answer: M`$2\pi$`,
    solution: M`스토크스: 경계(단위원, 반시계)의 선적분 $\oint-y\,dx+x\,dy=\int_0^{2\pi}1\,dt=2\pi$.
확인: $\nabla\times\mathbf F=(0,0,2)$. 같은 경계를 가진 평평한 원판으로 바꿔도 값이 같다: $2\cdot\pi=2\pi$.` },
  { difficulty: 2, kind: '증명', title: M`닫힌 곡면에서 회전의 선속은 0`,
    problem: M`닫힌 곡면 $S$ (입체 $E$의 경계)에 대해 $\displaystyle\oiint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=0$임을 두 가지 방법(발산 정리, 스토크스 정리)으로 설명하여라.`,
    solution: M`발산 정리: $\iiint_E\nabla\cdot(\nabla\times\mathbf F)dV=0$ (위 문제).
스토크스: $S$를 어떤 곡선으로 두 조각으로 자르면 각 조각의 선속은 경계 곡선의 선적분인데, 두 조각에서 경계의 방향이 반대라 합이 $0$.` },
  { difficulty: 2, kind: '응용', title: M`발산 정리로 원뿔의 부피`,
    problem: M`$\mathbf F=\frac13(x,y,z)$이면 $\nabla\cdot\mathbf F=1$이다. 이를 이용해 밑면 반지름 $R$, 높이 $h$인 원뿔의 부피가 $\frac13\pi R^2h$임을 보여라. (꼭짓점은 원점, 밑면은 평면 $z=h$)`,
    solution: M`$V=\oiint\mathbf F\cdot\mathbf n\,dS$. 옆면: 위치벡터 $(x,y,z)$가 꼭짓점(원점)을 지나는 모선 방향이라 옆면에 접한다 ⟹ $\mathbf F\cdot\mathbf n=0$.
밑면: $\mathbf n=(0,0,1)$, $\mathbf F\cdot\mathbf n=\frac h3$. 선속 $\frac h3\cdot\pi R^2$. 따라서 $V=\frac13\pi R^2h$ — 각뿔 일반에도 같은 논리로 "$\frac13\times$밑넓이$\times$높이".` },
]);

P('d-separable', [
  { difficulty: 1, kind: '응용', title: M`변수분리`,
    problem: M`$y'=-2xy^2$, $y(0)=1$을 풀어라.`,
    answer: M`$y=\dfrac1{1+x^2}$`,
    solution: M`$-\frac{dy}{y^2}=2x\,dx$ ⟹ $\frac1y=x^2+C$, $y(0)=1\Rightarrow C=1$.` },
  { difficulty: 2, kind: '증명', title: M`변수분리법의 정당화`,
    problem: M`"$g(y)\,dy=h(x)\,dx$를 양변 적분한다"는 계산을 정당화하여라: $y(x)$가 $g(y)y'=h(x)$를 만족하면 $G(y(x))=H(x)+C$임을 보여라 ($G'=g$, $H'=h$).`,
    solution: M`연쇄법칙으로 $\frac d{dx}G(y(x))=g(y(x))y'(x)=h(x)=H'(x)$. 도함수가 같은 두 함수는 상수 차이(평균값 정리). "$dy$, $dx$를 분리"하는 표기는 이 계산의 약속이다.` },
  { difficulty: 1, kind: '응용', title: M`뉴턴의 냉각 법칙`,
    problem: M`실온 $20^\circ$C에서 $90^\circ$C인 커피가 $10$분 뒤 $55^\circ$C가 되었다. $T'=-k(T-20)$을 따른다면 $20$분 뒤의 온도는?`,
    answer: M`$37.5^\circ$C`,
    solution: M`$T-20=70e^{-kt}$. $35=70e^{-10k}\Rightarrow e^{-10k}=\frac12$. $T(20)=20+70\cdot\frac14=37.5$. (실온과의 차이가 $10$분마다 반으로.)` },
  { difficulty: 1, kind: '증명', title: M`동차형 방정식`,
    problem: M`$y'=F\left(\frac yx\right)$ 꼴은 $v=\frac yx$로 치환하면 변수분리형이 됨을 보이고, $y'=\frac yx+1$ ($x>0$)을 풀어라.`,
    answer: M`$y=x\ln x+Cx$`,
    solution: M`$y=vx\Rightarrow y'=v+xv'=F(v)\Rightarrow\frac{dv}{F(v)-v}=\frac{dx}x$.
예: $F(v)=v+1$: $v'=\frac1x\Rightarrow v=\ln x+C$, $y=x\ln x+Cx$.` },
  { difficulty: 2, kind: '응용', title: M`로지스틱 방정식의 해 공식`,
    problem: M`$P'=rP\left(1-\frac PK\right)$, $P(0)=P_0\in(0,K)$의 해가 $P(t)=\dfrac K{1+Ae^{-rt}}$, $A=\frac{K-P_0}{P_0}$임을 유도하여라.`,
    solution: M`$\frac{K\,dP}{P(K-P)}=r\,dt$, 부분분수 $\frac1P+\frac1{K-P}$. $\ln\frac P{K-P}=rt+c$ ⟹ $\frac P{K-P}=Be^{rt}$, $B=\frac{P_0}{K-P_0}$.
$P=\frac{KBe^{rt}}{1+Be^{rt}}=\frac K{1+B^{-1}e^{-rt}}$. $t\to\infty$이면 $P\to K$ (환경 수용력).` },
  { difficulty: 2, kind: '증명', title: M`평형해는 가로지를 수 없다`,
    problem: M`$y'=f(y)$에서 $f(y_0)=0$이면 $y\equiv y_0$이 해임을 보여라. $f$가 립시츠이면 $y(0)<y_0$인 해는 모든 시각에서 $y<y_0$임을 (유일성 정리를 써서) 보여라.`,
    solution: M`상수함수 $y_0$: $y'=0=f(y_0)$.
어떤 $t_1$에서 $y(t_1)=y_0$이 되었다면, $t_1$에서 같은 초기값을 가진 두 해($y$와 상수 $y_0$)가 존재 — 유일성에 모순. 연속성(사잇값 정리)으로 $y<y_0$ 유지.
그래서 로지스틱 해는 $0$과 $K$ 사이에 갇힌다.` },
]);

P('d-linear1', [
  { difficulty: 1, kind: '증명', title: M`적분인자 공식의 유도`,
    problem: M`$y'+p(x)y=q(x)$에 $\mu=e^{\int p}$를 곱하면 좌변이 $(\mu y)'$이 됨을 보이고 일반해 공식을 써라.`,
    solution: M`$\mu'=p\mu$이므로 $(\mu y)'=\mu y'+p\mu y=\mu(y'+py)=\mu q$.
$y=\frac1\mu\left(\int\mu q\,dx+C\right)$. ($\mu$는 "곱의 미분 모양을 만들어 주는" 함수로 설계된 것이다.)` },
  { difficulty: 1, kind: '증명', title: M`선형 방정식 해의 구조`,
    problem: M`$y'+py=q$의 한 해를 $y_p$라 하면 모든 해가 $y_p+Ce^{-\int p}$ 꼴임을 증명하여라.`,
    solution: M`해 $y$에 대해 $u=y-y_p$는 $u'+pu=0$을 만족. 이 동차방정식은 $(e^{\int p}u)'=0$이므로 $u=Ce^{-\int p}$. 역으로 그 꼴은 해. (선형대수의 "특수해 + 핵"과 같은 구조.)` },
  { difficulty: 1, kind: '응용', title: M`초기값 문제`,
    problem: M`$y'+2y=e^{-x}$, $y(0)=0$을 풀어라.`,
    answer: M`$y=e^{-x}-e^{-2x}$`,
    solution: M`$\mu=e^{2x}$: $(ye^{2x})'=e^x\Rightarrow ye^{2x}=e^x+C$. $y(0)=0\Rightarrow C=-1$.` },
  { difficulty: 2, kind: '응용', title: M`베르누이 방정식`,
    problem: M`$y'+y=y^2$을 $v=\frac1y$로 치환해 풀어라.`,
    answer: M`$y=\dfrac1{1+Ce^x}$ (그리고 $y\equiv0$)`,
    solution: M`$v'=-\frac{y'}{y^2}=-\frac{y^2-y}{y^2}=-1+v$ ⟹ $v'-v=-1$, $v=1+Ce^x$. 비선형이 선형으로 바뀐다. ($y=0$은 치환 과정에서 빠지는 해.)` },
  { difficulty: 2, kind: '증명', title: M`선형이면 해가 구간 전체에 존재`,
    problem: M`$p,q$가 구간 $I$에서 연속이면 $y'+py=q$의 해가 $I$ 전체에서 존재함을 보이고, 비선형 $y'=y^2$과 비교하여라.`,
    solution: M`위 공식의 $\mu=e^{\int p}$와 $\int\mu q$가 $I$ 전체에서 정의된 연속(미분가능) 함수이므로 해도 $I$ 전체에서 정의된다.
$y'=y^2$, $y(0)=1$의 해 $\frac1{1-x}$는 계수가 매끄러운데도 $x=1$에서 폭발. 선형 방정식은 이런 일이 없다.` },
  { difficulty: 2, kind: '응용', title: M`정상 상태 응답`,
    problem: M`$y'+y=\sin x$의 일반해를 구하고, 충분한 시간이 지난 뒤 남는 진동의 진폭을 구하여라.`,
    answer: M`$y=\dfrac{\sin x-\cos x}2+Ce^{-x}$, 진폭 $\dfrac1{\sqrt2}$`,
    solution: M`$y_p=A\sin x+B\cos x$: $(A\cos x-B\sin x)+(A\sin x+B\cos x)=\sin x$ ⟹ $A-B=1$, $A+B=0$ ⟹ $A=\frac12$, $B=-\frac12$.
$Ce^{-x}\to0$ (과도 응답). 남는 것 $\frac12(\sin x-\cos x)=\frac1{\sqrt2}\sin(x-\frac\pi4)$ — 진폭 $\frac1{\sqrt2}$, 위상 지연 $\frac\pi4$.` },
]);

P('d-exact', [
  { difficulty: 1, kind: '증명', title: M`완전방정식의 필요조건`,
    problem: M`$M\,dx+N\,dy=0$이 완전(어떤 $F$에 대해 $F_x=M$, $F_y=N$)이고 $F\in C^2$이면 $M_y=N_x$임을 증명하여라.`,
    solution: M`$M_y=F_{xy}=F_{yx}=N_x$ (클레로). (직사각형 같은 단순한 영역에서는 역도 성립 — 그때 $F=\int M\,dx+\cdots$로 구성.)` },
  { difficulty: 1, kind: '응용', title: M`완전방정식 풀기`,
    problem: M`$(3x^2+2xy)\,dx+(x^2+2y)\,dy=0$을 풀어라.`,
    answer: M`$x^3+x^2y+y^2=C$`,
    solution: M`$M_y=2x=N_x$ ✓. $F=\int M\,dx=x^3+x^2y+g(y)$, $F_y=x^2+g'(y)=x^2+2y\Rightarrow g=y^2$.` },
  { difficulty: 2, kind: '응용', title: M`$y$만의 적분인자`,
    problem: M`$y\,dx+(2x-ye^y)\,dy=0$에 $y$만의 함수인 적분인자를 찾아 풀어라.`,
    answer: M`$xy^2-(y^2-2y+2)e^y=C$`,
    solution: M`$\frac{N_x-M_y}M=\frac{2-1}y=\frac1y$ ($y$만의 함수) ⟹ $\mu=e^{\int1/y}=y$.
$y^2dx+(2xy-y^2e^y)dy$: $M_y=2y=N_x$ ✓. $F=xy^2+g(y)$, $g'=-y^2e^y$, $g=-(y^2-2y+2)e^y$.` },
  { difficulty: 2, kind: '증명', title: M`$x$만의 적분인자 조건`,
    problem: M`$\frac{M_y-N_x}N$이 $x$만의 함수 $h(x)$이면 $\mu(x)=e^{\int h}$가 적분인자임을 증명하여라.`,
    solution: M`$\mu M\,dx+\mu N\,dy$가 완전 ⟺ $(\mu M)_y=(\mu N)_x$ ⟺ $\mu M_y=\mu'N+\mu N_x$ ⟺ $\frac{\mu'}\mu=\frac{M_y-N_x}N=h(x)$. $\mu=e^{\int h}$가 이를 만족.` },
  { difficulty: 1, kind: '증명', title: M`$F(x,y)=C$는 해곡선`,
    problem: M`$F_x=M$, $F_y=N$이고 $y(x)$가 $F(x,y(x))=C$로 정의된 미분가능 함수($N\ne0$)이면 $M+Ny'=0$을 만족함을 보여라.`,
    solution: M`$F(x,y(x))=C$를 $x$로 미분: $F_x+F_yy'=0$, 즉 $M+Ny'=0$. (음함수 정리가 $N=F_y\ne0$일 때 이런 $y(x)$의 존재를 보장한다.)` },
  { difficulty: 2, kind: '응용', title: M`직교 궤적`,
    problem: M`포물선족 $y=Cx^2$의 모든 곡선과 직교하는 곡선족을 구하여라.`,
    answer: M`타원족 $x^2+2y^2=K$`,
    solution: M`$C=\frac y{x^2}$를 소거: $y'=2Cx=\frac{2y}x$. 직교 곡선의 기울기 $-\frac x{2y}$: $2y\,dy=-x\,dx$ ⟹ $y^2=-\frac{x^2}2+c$, 즉 $x^2+2y^2=K$.` },
]);

P('d-const', [
  { difficulty: 2, kind: '증명', title: M`론스키안과 일차독립`,
    problem: M`두 함수 $y_1,y_2$에 대해 어떤 점에서 $W=y_1y_2'-y_1'y_2\ne0$이면 $y_1,y_2$는 일차독립임을 증명하여라.`,
    solution: M`$c_1y_1+c_2y_2\equiv0$이면 미분해 $c_1y_1'+c_2y_2'\equiv0$. 그 점 $x_0$에서 $\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}\begin{pmatrix}c_1\\c_2\end{pmatrix}=\mathbf 0$이고 행렬식 $W(x_0)\ne0$이므로 $c_1=c_2=0$.` },
  { difficulty: 2, kind: '증명', title: M`중근이면 $xe^{rx}$`,
    problem: M`특성방정식 $r^2+ar+b=0$이 중근 $r_0$을 가지면 $xe^{r_0x}$도 $y''+ay'+by=0$의 해임을 직접 대입으로 증명하여라.`,
    solution: M`$y=xe^{r_0x}$: $y'=(1+r_0x)e^{r_0x}$, $y''=(2r_0+r_0^2x)e^{r_0x}$.
$y''+ay'+by=e^{r_0x}[x(r_0^2+ar_0+b)+(2r_0+a)]$. 중근이므로 $r_0^2+ar_0+b=0$이고 $r_0=-\frac a2$, 즉 $2r_0+a=0$. 따라서 $0$.` },
  { difficulty: 1, kind: '응용', title: M`복소근과 초기값`,
    problem: M`$y''-4y'+13y=0$, $y(0)=1$, $y'(0)=2$를 풀어라.`,
    answer: M`$y=e^{2x}\cos3x$`,
    solution: M`$r=2\pm3i$. $y=e^{2x}(A\cos3x+B\sin3x)$, $A=1$. $y'(0)=2A+3B=2\Rightarrow B=0$.` },
  { difficulty: 1, kind: '증명', title: M`복소해의 실부·허부`,
    problem: M`실계수 선형 동차방정식 $L[y]=0$의 복소해 $y=u+iv$에 대해 $u$와 $v$가 각각 실해임을 증명하여라.`,
    solution: M`$L$은 실계수 선형이므로 $L[u+iv]=L[u]+iL[v]=0$. 실수부와 허수부가 각각 $0$: $L[u]=L[v]=0$.
그래서 $e^{(\alpha+i\beta)x}$에서 $e^{\alpha x}\cos\beta x$, $e^{\alpha x}\sin\beta x$를 얻는다.` },
  { difficulty: 1, kind: '응용', title: M`3계 방정식`,
    problem: M`$y'''-y'=0$의 일반해를 구하여라.`,
    answer: M`$y=c_1+c_2e^x+c_3e^{-x}$`,
    solution: M`특성방정식 $r^3-r=r(r-1)(r+1)=0$. 근 $0,1,-1$. (또는 $y'=u$로 두면 $u''=u$.)` },
  { difficulty: 2, kind: '증명', title: M`감쇠 진동은 결국 멈춘다`,
    problem: M`$m,c,k>0$일 때 $my''+cy'+ky=0$의 모든 해가 $t\to\infty$에서 $0$으로 감을 증명하여라.`,
    solution: M`특성근 $r=\frac{-c\pm\sqrt{c^2-4mk}}{2m}$.
$c^2>4mk$: $\sqrt{c^2-4mk}<c$이므로 두 실근 모두 음수. $c^2=4mk$: 중근 $-\frac c{2m}<0$, $te^{rt}\to0$. $c^2<4mk$: 실부 $-\frac c{2m}<0$.
모든 경우 해는 $e^{(\text{음수})t}$와 다항식·삼각함수의 곱이라 $0$으로 간다. (근과 계수: 합 $-\frac cm<0$, 곱 $\frac km>0$이라 실부가 음수라고 봐도 된다.)` },
]);

P('d-nonhom', [
  { difficulty: 1, kind: '응용', title: M`다항식 외력`,
    problem: M`$y''+y=x^2$의 특수해를 구하여라.`,
    answer: M`$y_p=x^2-2$`,
    solution: M`$y_p=Ax^2+Bx+C$: $2A+Ax^2+Bx+C=x^2$ ⟹ $A=1$, $B=0$, $C=-2$.` },
  { difficulty: 2, kind: '응용', title: M`외력이 동차해와 겹칠 때`,
    problem: M`$y''-y=e^x$의 특수해를 구하여라.`,
    answer: M`$y_p=\dfrac x2e^x$`,
    solution: M`$e^x$는 동차해라 $Ae^x$로는 $0$이 된다. $y_p=Axe^x$: $y_p''=A(x+2)e^x$, $y_p''-y_p=2Ae^x$ ⟹ $A=\frac12$.` },
  { difficulty: 2, kind: '증명', title: M`매개변수변환법의 유도`,
    problem: M`$y''+p y'+qy=g$의 동차해 $y_1,y_2$에 대해 $y_p=u_1y_1+u_2y_2$로 두고 조건 $u_1'y_1+u_2'y_2=0$을 추가하면 $u_1'y_1'+u_2'y_2'=g$가 됨을 보이고, $u_1'=-\frac{y_2g}W$, $u_2'=\frac{y_1g}W$를 유도하여라.`,
    solution: M`$y_p'=u_1y_1'+u_2y_2'$ (추가 조건으로 $u'$ 항 소거). $y_p''=u_1y_1''+u_2y_2''+u_1'y_1'+u_2'y_2'$.
대입: $u_1L[y_1]+u_2L[y_2]+u_1'y_1'+u_2'y_2'=g$이고 $L[y_i]=0$.
연립 $\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}\begin{pmatrix}u_1'\\u_2'\end{pmatrix}=\begin{pmatrix}0\\g\end{pmatrix}$을 크래머 공식으로 풀면 된다.` },
  { difficulty: 2, kind: '응용', title: M`공명`,
    problem: M`$y''+4y=\sin2x$의 특수해를 구하고, 해가 시간에 따라 어떻게 되는지 설명하여라.`,
    answer: M`$y_p=-\dfrac x4\cos2x$`,
    solution: M`$\sin2x$가 동차해라 $y_p=x(A\cos2x+B\sin2x)$. 대입하면 $-4A\sin2x+4B\cos2x=\sin2x$ ⟹ $A=-\frac14$, $B=0$.
진폭이 $\frac x4$로 한없이 커진다 — 고유진동수로 밀면 공명이 일어난다.` },
  { difficulty: 1, kind: '응용', title: M`초기값 문제`,
    problem: M`$y''+y=1$, $y(0)=0$, $y'(0)=0$을 풀어라.`,
    answer: M`$y=1-\cos x$`,
    solution: M`$y_p=1$, $y=1+A\cos x+B\sin x$. $y(0)=1+A=0$, $y'(0)=B=0$.` },
  { difficulty: 2, kind: '증명', title: M`미정계수법의 지수 공식`,
    problem: M`$L[y]=y''+ay'+by$, 특성다항식 $P(r)=r^2+ar+b$일 때, $P(\alpha)\ne0$이면 $y_p=\dfrac{e^{\alpha x}}{P(\alpha)}$가 $L[y]=e^{\alpha x}$의 해임을 증명하여라.`,
    solution: M`$L[e^{\alpha x}]=(\alpha^2+a\alpha+b)e^{\alpha x}=P(\alpha)e^{\alpha x}$. 선형성으로 나누면 끝. $P(\alpha)=0$ (공명)이면 이 공식이 깨지고 $x$를 곱해야 한다.` },
]);

P('d-system', [
  { difficulty: 1, kind: '증명', title: M`고유벡터가 만드는 해`,
    problem: M`$A\mathbf v=\lambda\mathbf v$이면 $\mathbf x(t)=e^{\lambda t}\mathbf v$가 $\mathbf x'=A\mathbf x$의 해임을 보여라.`,
    solution: M`$\mathbf x'=\lambda e^{\lambda t}\mathbf v=e^{\lambda t}A\mathbf v=A\mathbf x$. 고유벡터 방향으로 놓인 해는 그 직선을 따라 늘거나 줄기만 한다.` },
  { difficulty: 2, kind: '증명', title: M`행렬지수의 미분`,
    problem: M`$e^{tA}=\sum_{k\ge0}\frac{t^kA^k}{k!}$에 대해 $\frac d{dt}e^{tA}=Ae^{tA}$임을 (항별 미분을 인정하고) 보이고, $\mathbf x(t)=e^{tA}\mathbf x_0$이 초기값 문제의 해임을 결론지어라.`,
    solution: M`$\frac d{dt}\sum\frac{t^kA^k}{k!}=\sum_{k\ge1}\frac{t^{k-1}A^k}{(k-1)!}=A\sum_{j\ge0}\frac{t^jA^j}{j!}$.
$\mathbf x'=Ae^{tA}\mathbf x_0=A\mathbf x$, $\mathbf x(0)=I\mathbf x_0$. (각 성분의 급수는 $\sum\frac{(t\|A\|)^k}{k!}$로 지배되어 균등수렴 — 항별 미분의 정당화.)` },
  { difficulty: 1, kind: '응용', title: M`멱영행렬의 지수`,
    problem: M`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$일 때 $e^{tA}$를 구하고 $x'=y$, $y'=0$의 해와 비교하여라.`,
    answer: M`$e^{tA}=\begin{pmatrix}1&t\\0&1\end{pmatrix}$`,
    solution: M`$A^2=O$이므로 급수가 $I+tA$에서 끝난다. 해: $y=y_0$, $x=x_0+y_0t$ — 등속운동(위치 $x$, 속도 $y$). ✓` },
  { difficulty: 1, kind: '응용', title: M`안장점`,
    problem: M`$\mathbf x'=\begin{pmatrix}2&0\\0&-1\end{pmatrix}\mathbf x$, $\mathbf x(0)=(1,1)$을 풀고 평형점의 종류를 말하여라.`,
    answer: M`$\mathbf x=(e^{2t},e^{-t})$, 안장점`,
    solution: M`각 성분이 따로: $x=e^{2t}$, $y=e^{-t}$. 고유값 부호가 반대 ⟹ 안장점. 궤적은 $xy^2=1$ (쌍곡선 모양).` },
  { difficulty: 2, kind: '증명', title: M`교환하는 행렬의 지수`,
    problem: M`$AB=BA$이면 $e^{A+B}=e^Ae^B$임을 증명하여라. (급수의 곱셈 재배열은 절대수렴이므로 허용)`,
    solution: M`교환하므로 이항정리가 성립: $(A+B)^n=\sum_k\binom nkA^kB^{n-k}$.
$e^{A+B}=\sum_n\frac1{n!}\sum_k\binom nkA^kB^{n-k}=\sum_n\sum_{k+j=n}\frac{A^k}{k!}\frac{B^j}{j!}=e^Ae^B$ (코시 곱).
교환하지 않으면 $(A+B)^2=A^2+AB+BA+B^2\ne A^2+2AB+B^2$이라 일반적으로 성립하지 않는다.` },
  { difficulty: 2, kind: '응용', title: M`진동자의 행렬지수는 회전`,
    problem: M`$y''+y=0$을 $\mathbf x=(y,y')$로 쓴 계 $\mathbf x'=A\mathbf x$에 대해 $e^{tA}$가 회전행렬임을 보여라.`,
    answer: M`$e^{tA}=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$`,
    solution: M`$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $A^2=-I$. 급수를 짝·홀로 나누면 $e^{tA}=\left(1-\frac{t^2}{2!}+\cdots\right)I+\left(t-\frac{t^3}{3!}+\cdots\right)A=\cos t\,I+\sin t\,A$.
상평면에서 $(y,y')$가 원을 그린다 — 에너지 $y^2+y'^2$ 보존.` },
]);

P('d-laplace', [
  { difficulty: 1, kind: '증명', title: M`도함수의 변환`,
    problem: M`$f$가 지수 차수이고 $f'$이 구간별 연속이면 $\mathcal L\{f'\}=sF(s)-f(0)$임을 부분적분으로 증명하고, $\mathcal L\{f''\}$을 유도하여라.`,
    solution: M`$\int_0^\infty e^{-st}f'dt=\left[e^{-st}f\right]_0^\infty+s\int_0^\infty e^{-st}f\,dt=-f(0)+sF(s)$ (지수 차수라 $s$가 크면 경계항 $\to0$).
두 번 적용: $\mathcal L\{f''\}=s(sF-f(0))-f'(0)=s^2F-sf(0)-f'(0)$. 미분이 곱셈으로 바뀐다 — 미분방정식이 대수방정식이 되는 이유.` },
  { difficulty: 1, kind: '증명', title: M`이동 정리`,
    problem: M`$\mathcal L\{e^{at}f(t)\}=F(s-a)$임을 증명하여라.`,
    solution: M`$\int_0^\infty e^{-st}e^{at}f\,dt=\int_0^\infty e^{-(s-a)t}f\,dt=F(s-a)$.` },
  { difficulty: 1, kind: '응용', title: M`1계 초기값 문제`,
    problem: M`$y'-2y=e^t$, $y(0)=1$을 라플라스 변환으로 풀어라.`,
    answer: M`$y=2e^{2t}-e^t$`,
    solution: M`$sY-1-2Y=\frac1{s-1}$ ⟹ $Y=\frac1{s-2}+\frac1{(s-1)(s-2)}=\frac1{s-2}+\frac1{s-2}-\frac1{s-1}$.
검산: $y'-2y=4e^{2t}-e^t-4e^{2t}+2e^t=e^t$ ✓.` },
  { difficulty: 2, kind: '응용', title: M`완전제곱과 역변환`,
    problem: M`$\mathcal L^{-1}\left\{\dfrac{s+3}{s^2+2s+5}\right\}$을 구하여라.`,
    answer: M`$e^{-t}(\cos2t+\sin2t)$`,
    solution: M`$\frac{(s+1)+2}{(s+1)^2+4}$. 이동 정리로 $e^{-t}\left(\cos2t+\sin2t\right)$.` },
  { difficulty: 3, kind: '증명', title: M`합성곱 정리`,
    problem: M`$(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\,d\tau$일 때 $\mathcal L\{f*g\}=F(s)G(s)$임을 증명하여라. (적분 순서 교환은 허용)`,
    solution: M`$\int_0^\infty e^{-st}\int_0^tf(\tau)g(t-\tau)\,d\tau\,dt$. 영역 $0\le\tau\le t$에서 순서를 바꾸면 $\int_0^\infty f(\tau)\int_\tau^\infty e^{-st}g(t-\tau)\,dt\,d\tau$.
안쪽에서 $u=t-\tau$: $e^{-s\tau}G(s)$. 따라서 $\int_0^\infty f(\tau)e^{-s\tau}d\tau\cdot G(s)=FG$.` },
  { difficulty: 1, kind: '응용', title: M`역변환 두 가지 방법`,
    problem: M`$\mathcal L^{-1}\left\{\dfrac1{s^2(s^2+1)}\right\}$을 (1) 부분분수, (2) 합성곱으로 구하여라.`,
    answer: M`$t-\sin t$`,
    solution: M`(1) $\frac1{s^2}-\frac1{s^2+1}$ ⟹ $t-\sin t$.
(2) $\frac1{s^2}\cdot\frac1{s^2+1}$ ⟹ $t*\sin t=\int_0^t\tau\sin(t-\tau)d\tau=t-\sin t$ (부분적분). 같은 답.` },
]);

P('d-exist', [
  { difficulty: 1, kind: '증명', title: M`편도함수가 유계이면 립시츠`,
    problem: M`볼록한 영역에서 $\left|\frac{\partial f}{\partial y}\right|\le K$이면 $|f(x,y_1)-f(x,y_2)|\le K|y_1-y_2|$임을 증명하여라.`,
    solution: M`$x$를 고정하고 $y$에 대한 평균값 정리: $f(x,y_1)-f(x,y_2)=f_y(x,c)(y_1-y_2)$, $|f_y|\le K$. (볼록성은 $y_1,y_2$ 사이의 선분이 영역 안에 있게 해 준다.)` },
  { difficulty: 1, kind: '응용', title: M`유일성이 깨지는 예`,
    problem: M`$y'=\sqrt{|y|}$, $y(0)=0$이 $y\equiv0$과 $y=\frac{x^2}4$ ($x\ge0$), $0$ ($x<0$)을 해로 가짐을 보이고, 립시츠 조건이 어디서 실패하는지 말하여라.`,
    solution: M`$y=\frac{x^2}4$: $y'=\frac x2=\sqrt{\frac{x^2}4}$ ($x\ge0$). 이어붙인 함수도 미분가능.
$\frac{\sqrt{|y|}-0}{y-0}=\frac1{\sqrt{|y|}}\to\infty$ ($y\to0$) — $y=0$ 근처에서 립시츠가 아니다.` },
  { difficulty: 3, kind: '증명', title: M`그론월 부등식과 유일성`,
    problem: M`연속 $u\ge0$이 $u(x)\le K\int_0^xu(t)\,dt$ ($x\ge0$)를 만족하면 $u\equiv0$임을 증명하고, 이를 이용해 립시츠 $f$에 대한 해의 유일성을 보여라.`,
    solution: M`$U(x)=\int_0^xu$: $U'\le KU$ ⟹ $(e^{-Kx}U)'\le0$, $U(0)=0$이므로 $e^{-Kx}U\le0$, 즉 $U\le0$. 그런데 $U\ge0$ ⟹ $U\equiv0$, $u\le KU=0$.
두 해 $y_1,y_2$: $u=|y_1-y_2|\le\int_0^x|f(t,y_1)-f(t,y_2)|dt\le K\int_0^xu$ ⟹ $u\equiv0$.` },
  { difficulty: 2, kind: '응용', title: M`피카르 반복이 만드는 급수`,
    problem: M`$y'=2xy$, $y(0)=1$에 피카르 반복 $\varphi_0=1$, $\varphi_{n+1}(x)=1+\int_0^x2t\varphi_n(t)\,dt$를 적용해 $\varphi_n$을 구하고 극한이 정확한 해임을 확인하여라.`,
    answer: M`$\varphi_n=\displaystyle\sum_{k=0}^n\frac{x^{2k}}{k!}\to e^{x^2}$`,
    solution: M`$\varphi_1=1+x^2$, $\varphi_2=1+x^2+\frac{x^4}2$, 귀납적으로 $\varphi_n=\sum_{k\le n}\frac{x^{2k}}{k!}$ ($\int_0^x2t\frac{t^{2k}}{k!}dt=\frac{x^{2k+2}}{(k+1)!}$). 극한 $e^{x^2}$, 변수분리 해와 일치.` },
  { difficulty: 2, kind: '증명', title: M`초기값에 대한 연속 의존성`,
    problem: M`$f$가 립시츠 상수 $K$를 가지면, $y'=f(x,y)$의 두 해에 대해 $|y_1(x)-y_2(x)|\le|y_1(0)-y_2(0)|e^{Kx}$ ($x\ge0$)임을 증명하여라.`,
    solution: M`$u=|y_1-y_2|$, $u(x)\le u(0)+K\int_0^xu$. $U=\int_0^xu$로 $U'\le u(0)+KU$ ⟹ $(e^{-Kx}U)'\le u(0)e^{-Kx}$ ⟹ $U\le\frac{u(0)}K(e^{Kx}-1)$.
$u\le u(0)+KU\le u(0)e^{Kx}$. 초기값이 조금 다르면 해도 (유한 시간 동안) 조금만 다르다 — 단, 오차는 지수적으로 커질 수 있다(혼돈의 씨앗).` },
  { difficulty: 2, kind: '응용', title: M`존재 구간의 추정`,
    problem: M`$y'=x^2+y^2$, $y(0)=0$에 직사각형 $|x|\le1$, $|y|\le1$로 피카르-린델뢰프 정리를 적용하면, 해의 존재가 보장되는 구간 $|x|\le h$의 $h$는 얼마인가?`,
    answer: M`$h=\dfrac12$`,
    solution: M`$M=\max|f|=1+1=2$. $h=\min\left(a,\frac bM\right)=\min\left(1,\frac12\right)=\frac12$. (해가 $|y|\le1$을 벗어나기 전에 직사각형을 빠져나가지 않음을 보장하는 시간.) 실제 해는 더 멀리 존재하지만($x\approx2.0$에서 폭발), 정리는 보수적인 하한을 준다.` },
]);
})();
