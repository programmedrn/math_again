(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u6',
  level: '대학',
  title: '복소해석학',
  desc: '복소미분의 놀라운 경직성에서 출발해 코시 적분공식, 로랑 급수, 유수 정리, 등각사상, 리만 사상정리까지 다룬다.',
  topics: [
  // ==================================================================
  // 1. 복소평면과 해석함수 (Cauchy-Riemann)
  // ==================================================================
  {
    id: 'u-cpx-holo',
    title: '복소평면과 해석함수 (Cauchy-Riemann)',
    summary: '복소수체와 극형식, 리만구면(입체사영), 복소미분과 해석함수, Cauchy-Riemann 방정식, 조화함수와 공액조화함수, 복소 초월함수와 분지절단.',
    easy: M`실수 미적분에서 함수가 한 번 미분가능하다고 해서 두 번 미분가능하거나 멱급수로 전개되지는 않는다. 그런데 **복소평면에서 미분가능하다(해석적이다)**는 조건은 차원이 다른 강력한 제약이다.

- **Cauchy-Riemann 방정식:** 실수 직선에서는 $h\to 0$의 방향이 왼쪽·오른쪽 둘뿐이지만, 복소평면에서는 $360^\circ$ 모든 방향에서 극한이 같아야 한다. 그 결과 $x$방향 미분과 $y$방향 미분이 $u_x=v_y,\ u_y=-v_x$로 단단히 묶인다.
- **조화함수와 유체역학:** 해석함수의 실수부 $u$와 허수부 $v$는 자동으로 라플라스 방정식 $\Delta u=0$을 만족하며, 등위선 $u=c$와 $v=d$가 수직으로 만난다.
- **리만구면과 분지(Branch):** 무한원점 $\infty$ 하나를 붙이면 복소평면이 구면 $S^2$가 되고, $\log z$나 $\sqrt{z}$ 같은 다가함수는 평면에 칼집(분지절단)을 내어 일가 해석함수로 길들인다.`,
    concept: M`
**복소수체와 극형식.** 복소수 $z=x+iy\in\mathbb C$ ($x,y\in\mathbb R$)의 켤레는 $\bar z=x-iy$, 절댓값은 $|z|=\sqrt{x^2+y^2}=\sqrt{z\bar z}$이다. $z\ne 0$이면 오일러 공식 $e^{i\theta}=\cos\theta+i\sin\theta$를 써서 극형식 $z=re^{i\theta}$ ($r=|z|>0$, $\theta\in\arg z$)로 나타낸다. 편각 $\arg z$는 $2\pi$의 정수배만큼 차이나는 다가집합이며, $(-\pi,\pi]$에 속하는 유일한 값을 **주편각** $\operatorname{Arg} z$라 한다.

**확장복소평면과 리만구면.** $\widehat{\mathbb C}=\mathbb C\cup\{\infty\}$는 단위구면 $S^2=\{(X,Y,Z)\in\mathbb R^3:X^2+Y^2+Z^2=1\}$과 북극 $N=(0,0,1)$에서의 **입체사영** $\pi:S^2\setminus\{N\}\to\mathbb C$으로 위상동형이다($\pi(N)=\infty$):
$$\pi(X,Y,Z)=\frac{X+iY}{1-Z}, \qquad \pi^{-1}(z)=\left(\frac{2\operatorname{Re}z}{|z|^2+1},\ \frac{2\operatorname{Im}z}{|z|^2+1},\ \frac{|z|^2-1}{|z|^2+1}\right).$$
구면의 유클리드 거리를 끌어온 **현거리(chordal metric)** $\chi(z,w)=\frac{2|z-w|}{\sqrt{1+|z|^2}\sqrt{1+|w|^2}}$ ($\chi(z,\infty)=\frac{2}{\sqrt{1+|z|^2}}$)는 $\widehat{\mathbb C}$을 콤팩트 거리공간으로 만든다.

**복소미분과 해석함수(Holomorphic Function).** 열린집합 $\Omega\subseteq\mathbb C$ 위의 함수 $f:\Omega\to\mathbb C$가 $z_0\in\Omega$에서 **복소미분가능**하다는 것은 극한
$$f'(z_0)=\lim_{h\to 0}\frac{f(z_0+h)-f(z_0)}{h} \quad (h\in\mathbb C\setminus\{0\})$$
이 유한하게 존재하는 것이다. $f$가 $z_0$의 어떤 열린근방 전체에서 복소미분가능하면 $z_0$에서 **해석적(holomorphic/analytic)**이라 하고, $\Omega$의 모든 점에서 미분가능하면 $\Omega$에서 해석적($f\in\mathcal O(\Omega)$), $\mathbb C$ 전체에서 해석적이면 **전해석함수(entire function)**라 한다.

**Cauchy-Riemann 방정식과 Wirtinger 미분.** $f(x+iy)=u(x,y)+iv(x,y)$에 대해:
- **(필요조건)** $f$가 $z_0$에서 복소미분가능하면 $u,v$의 편도함수가 존재하고 **Cauchy-Riemann(CR) 방정식**
$$u_x=v_y,\qquad u_y=-v_x$$
가 성립하며 $f'(z_0)=u_x+iv_x=v_y-iu_y$이다.
- **(충분조건)** $u,v$가 $z_0$에서 실미분가능(특히 근방에서 $C^1$)이고 $z_0$에서 CR 방정식을 만족하면 $f$는 $z_0$에서 복소미분가능하다.
- **Wirtinger 작용소:** $\partial_z=\frac12(\partial_x-i\partial_y)$, $\partial_{\bar z}=\frac12(\partial_x+i\partial_y)$로 두면 CR 방정식은 간결하게 $\partial_{\bar z}f=0$과 동치이고, $\Delta=\partial_x^2+\partial_y^2=4\partial_z\partial_{\bar z}$이다.

**조화함수와 공액조화함수.** 열린집합 $\Omega$ 위의 $C^2$ 실함수 $u$가 라플라스 방정식 $\Delta u=u_{xx}+u_{yy}=0$을 만족하면 **조화함수(harmonic)**라 한다. $f=u+iv$가 해석적이면(추후 $C^\infty$임이 증명됨) $u,v$는 모두 조화함수이며, 이때 $v$를 $u$의 **공액조화함수(harmonic conjugate)**라 한다. 단순연결영역 $\Omega$에서는 임의의 조화함수 $u$에 대해 공액조화함수 $v$가 상수 차이를 제외하고 유일하게 존재한다.

**복소 초월함수와 분지(Branch).**
- 지수·삼각·쌍곡함수는 멱급수 또는 오일러 공식으로 $\mathbb C$ 전체에 전해석함수로 정의된다:
$$e^z=e^x(\cos y+i\sin y),\quad \cos z=\frac{e^{iz}+e^{-iz}}{2},\quad \sin z=\frac{e^{iz}-e^{-iz}}{2i}.$$
복소평면에서 $\sin z,\cos z$는 **유계가 아니다**(예: $\cos(iy)=\cosh y\to\infty$).
- 복소로그 $\log z=\ln|z|+i\arg z$는 $2\pi i$의 정수배만큼 다가다. 음의 실축과 원점을 제거한 슬릿평면 $\Omega_0=\mathbb C\setminus(-\infty,0]$에서 $\operatorname{Arg} z\in(-\pi,\pi)$를 택한 **주분지 로그** $\operatorname{Log} z=\ln|z|+i\operatorname{Arg} z$는 $\Omega_0$에서 해석적이고 $(\operatorname{Log} z)'=1/z$이다.
- 복소거듭제곱 $z^\alpha=\exp(\alpha\log z)$ 역시 $\alpha\notin\mathbb Z$일 때 다가이며, 주값은 $\exp(\alpha\operatorname{Log} z)$로 정의한다.

> 주의: CR 방정식을 한 점에서 만족하더라도 $u,v$가 그 점에서 실미분가능하지 않으면 복소미분가능하지 않을 수 있다. 또한 $\operatorname{Log}(zw)=\operatorname{Log} z+\operatorname{Log} w$는 편각의 합이 $(-\pi,\pi]$를 벗어나면 실패한다.
`,
    proofs: [
      {
        title: '입체사영과 현거리(Chordal Metric) 공식',
        statement: M`입체사영 $\pi:S^2\setminus\{N\}\to\mathbb C$의 역상 $P=\pi^{-1}(z), Q=\pi^{-1}(w)$ 사이의 $\mathbb R^3$ 유클리드 거리는 $\chi(z,w)=\dfrac{2|z-w|}{\sqrt{1+|z|^2}\sqrt{1+|w|^2}}$이다.`,
        proof: M`
북극 $N=(0,0,1)$과 구면 위의 점 $(X,Y,Z)\in S^2\setminus\{N\}$을 잇는 직선이 복소평면 $\{Z=0\}$과 만나는 점 $(x,y,0)$은 닮음비로
$$x=\frac{X}{1-Z},\qquad y=\frac{Y}{1-Z}$$
를 만족한다. $z=x+iy$로 두면 $|z|^2=\frac{X^2+Y^2}{(1-Z)^2}=\frac{1-Z^2}{(1-Z)^2}=\frac{1+Z}{1-Z}$이다.
이를 $Z$에 대해 풀면 $Z=\frac{|z|^2-1}{|z|^2+1}$, $1-Z=\frac{2}{|z|^2+1}$이므로
$$X=\frac{2x}{|z|^2+1},\qquad Y=\frac{2y}{|z|^2+1},\qquad Z=\frac{|z|^2-1}{|z|^2+1}.$$
이제 $P=(X_1,Y_1,Z_1)=\pi^{-1}(z)$, $Q=(X_2,Y_2,Z_2)=\pi^{-1}(w)$라 하자. $P,Q\in S^2$이므로 $\|P\|^2=\|Q\|^2=1$이고,
$$\|P-Q\|^2 = 2-2(P\cdot Q) = 2 - \frac{2\bigl(4(x_1x_2+y_1y_2)+(|z|^2-1)(|w|^2-1)\bigr)}{(|z|^2+1)(|w|^2+1)}.$$
$2\operatorname{Re}(z\bar w)=2(x_1x_2+y_1y_2)$를 이용해 분자를 정리하면
$$2(|z|^2+1)(|w|^2+1)-2(|z|^2-1)(|w|^2-1)-8\operatorname{Re}(z\bar w)=4|z|^2+4|w|^2-8\operatorname{Re}(z\bar w)=4|z-w|^2.$$
따라서 $\|P-Q\|=\dfrac{2|z-w|}{\sqrt{1+|z|^2}\sqrt{1+|w|^2}}$이다. $w\to\infty$ 극한을 취하면 $\chi(z,\infty)=\|P-N\|=\dfrac{2}{\sqrt{1+|z|^2}}$도 얻는다.`,
      },
      {
        title: 'Cauchy-Riemann 방정식 (필요조건과 실미분가능 충분조건)',
        statement: M`$f=u+iv$가 $z_0=x_0+iy_0$에서 복소미분가능할 필요충분조건은 $u,v$가 $(x_0,y_0)$에서 실미분가능하고 $u_x=v_y,\ u_y=-v_x$를 만족하는 것이다.`,
        proof: M`
**($\Rightarrow$)** $f'(z_0)=a+ib$가 존재한다고 하자. 그러면 복소 선형근사
$$f(z_0+h)-f(z_0)=(a+ib)h + o(|h|)\qquad (h=s+it\to 0)$$
가 성립한다. $(a+ib)(s+it)=(as-bt)+i(bs+at)$이므로 실수부와 허수부를 분리하면
$$\begin{pmatrix}u(x_0+s,y_0+t)-u(x_0,y_0)\\ v(x_0+s,y_0+t)-v(x_0,y_0)\end{pmatrix}=\begin{pmatrix}a & -b\\ b & a\end{pmatrix}\begin{pmatrix}s\\ t\end{pmatrix}+o\bigl(\sqrt{s^2+t^2}\bigr).$$
따라서 $(u,v)$는 $(x_0,y_0)$에서 실미분가능하며 야코비 행렬이 $\begin{pmatrix}u_x & u_y\\ v_x & v_y\end{pmatrix}=\begin{pmatrix}a & -b\\ b & a\end{pmatrix}$이다. 곧 $u_x=a=v_y$, $u_y=-b=-v_x$이고 $f'(z_0)=u_x+iv_x$다.

**($\Leftarrow$)** 역으로 $u,v$가 $(x_0,y_0)$에서 실미분가능하고 $u_x=v_y=a$, $v_x=-u_y=b$라 하자. 실미분가능성의 정의에 의해 $h=s+it\to 0$일 때
$$u(x_0+s,y_0+t)-u(x_0,y_0)=as-bt+o(|h|),\qquad v(x_0+s,y_0+t)-v(x_0,y_0)=bs+at+o(|h|).$$
두 식에 둘째 식에 $i$를 곱해 더하면
$$f(z_0+h)-f(z_0)=(a+ib)(s+it)+o(|h|)=(a+ib)h+o(|h|).$$
양변을 $h\ne 0$으로 나누고 $h\to 0$을 취하면 $f'(z_0)=a+ib$가 존재한다.`,
      },
      {
        title: '극좌표 Cauchy-Riemann 방정식',
        statement: M`$z_0=r_0e^{i\theta_0}\ne 0$에서 $f(re^{i\theta})=u(r,\theta)+iv(r,\theta)$가 복소미분가능하면 $u_r=\dfrac{1}{r}v_\theta$, $v_r=-\dfrac{1}{r}u_\theta$이고 $f'(z_0)=e^{-i\theta_0}(u_r+iv_r)$이다.`,
        proof: M`
$x=r\cos\theta$, $y=r\sin\theta$이므로 연쇄법칙에 의해
$$u_r=u_x\cos\theta+u_y\sin\theta,\qquad u_\theta=-u_x r\sin\theta+u_y r\cos\theta,$$
$$v_r=v_x\cos\theta+v_y\sin\theta,\qquad v_\theta=-v_x r\sin\theta+v_y r\cos\theta.$$
$f$가 $z_0$에서 복소미분가능하므로 CR 방정식 $u_x=v_y$, $u_y=-v_x$를 대입하면
$$\frac{1}{r}v_\theta = -v_x\sin\theta+v_y\cos\theta = u_y\sin\theta+u_x\cos\theta = u_r,$$
$$-\frac{1}{r}u_\theta = u_x\sin\theta-u_y\cos\theta = v_y\sin\theta+v_x\cos\theta = v_r.$$
도함수 역시 반지름 방향 $h=\Delta r\,e^{i\theta_0}$ ($\Delta r\in\mathbb R\setminus\{0\}$)으로 극한을 취하면
$$f'(z_0)=\lim_{\Delta r\to 0}\frac{f((r_0+\Delta r)e^{i\theta_0})-f(r_0e^{i\theta_0})}{\Delta r\,e^{i\theta_0}}=e^{-i\theta_0}(u_r+iv_r).$$
(로그함수 $\operatorname{Log}z=\ln r+i\theta$에 적용하면 $u_r=1/r=\frac{1}{r}v_\theta$, $v_r=0=-\frac{1}{r}u_\theta$이고 $(\operatorname{Log}z)'=e^{-i\theta}\cdot\frac{1}{r}=\frac{1}{z}$를 즉시 얻는다.)`,
      },
      {
        title: '해석함수의 실수부·허수부는 조화함수이다',
        statement: M`열린집합 $\Omega$에서 $f=u+iv$가 해석적이고 $u,v\in C^2(\Omega)$이면 $\Delta u=\Delta v=0$이다. 역으로 직사각형(또는 단순연결영역)에서 조화함수 $u$에는 공액조화함수 $v$가 존재한다.`,
        proof: M`
$f=u+iv$가 CR 방정식 $u_x=v_y$, $u_y=-v_x$를 만족하고 $u,v\in C^2(\Omega)$이므로 클레로(Clairaut) 정리에 의해 $v_{yx}=v_{xy}$이고 $u_{yx}=u_{xy}$다. 따라서
$$u_{xx}+u_{yy}=(v_y)_x+(-v_x)_y=v_{yx}-v_{xy}=0,$$
$$v_{xx}+v_{yy}=(-u_y)_x+(u_x)_y=-u_{yx}+u_{xy}=0.$$
(뒤 단원에서 모든 해석함수가 $C^\infty$임을 증명하므로 $C^2$ 가정은 자동으로 충족된다.)

역으로 열린 직사각형 $R=(a,b)\times(c,d)$ 위에서 $u$가 조화함수라 하자. 한 점 $(x_0,y_0)\in R$를 고정하고
$$v(x,y)=\int_{y_0}^{y} u_x(x,t)\,dt - \int_{x_0}^{x} u_y(s,y_0)\,ds$$
로 정의하면 $v_y(x,y)=u_x(x,y)$이다. 또한 라이프니츠 미분과 $u_{xx}=-u_{yy}$에 의해
$$v_x(x,y)=\int_{y_0}^{y}u_{xx}(x,t)\,dt - u_y(x,y_0)=-\int_{y_0}^{y}u_{yy}(x,t)\,dt - u_y(x,y_0)=-u_y(x,y).$$
따라서 $u,v\in C^1(R)$이 CR 방정식을 만족하므로 $f=u+iv$는 $R$에서 해석적이고 $v$는 $u$의 공액조화함수다. (일반 단순연결영역에서는 폐1형식 $-u_y\,dx+u_x\,dy$의 경로독립 적분으로 동일한 $v$를 얻는다.)`,
      },
    ],
    examples: [
      {
        title: 'CR 방정식으로 해석성 판별하기',
        problem: M`다음 세 함수의 복소미분가능 점의 집합과 해석영역을 판정하여라: (1) $f(z)=\bar z$, (2) $g(z)=|z|^2$, (3) $h(z)=z^2$.`,
        solution: M`
세 함수 모두 $u,v$가 다항식이므로 $\mathbb R^2$ 전체에서 $C^\infty$이다. 따라서 복소미분가능성은 CR 방정식 $u_x=v_y,\ u_y=-v_x$와 완전히 동치다.

(1) $f(x+iy)=x-iy$: $u_x=1$, $v_y=-1$이므로 $u_x\ne v_y$. 어느 점에서도 복소미분불가능하다.

(2) $g(x+iy)=x^2+y^2$: $u_x=2x, u_y=2y, v_x=v_y=0$. CR 방정식은 $2x=0, 2y=0 \iff (x,y)=(0,0)$.
따라서 $g$는 **오직 $z=0$에서만 복소미분가능**($g'(0)=0$)하다. 그러나 $z=0$의 어떤 열린근방에서도 미분가능하지 않으므로 **어느 점에서도 해석적이지 않다**.

(3) $h(x+iy)=(x^2-y^2)+i(2xy)$: $u_x=2x=v_y$, $u_y=-2y=-v_x$가 모든 $(x,y)$에서 성립한다. 따라서 $h$는 전해석함수이고 $h'(z)=2x+2iy=2z$.`,
      },
      {
        title: '공액조화함수와 해석함수 복원하기',
        problem: M`$u(x,y)=x^3-3xy^2+2y$가 $\mathbb R^2$에서 조화함수임을 보이고, 공액조화함수 $v(x,y)$를 구하여 $f=u+iv$를 $z$만의 식으로 나타내어라.`,
        solution: M`
$u_x=3x^2-3y^2$, $u_{xx}=6x$, $u_y=-6xy+2$, $u_{yy}=-6x$이므로 $\Delta u=6x-6x=0$, 즉 $u$는 조화함수다.
CR 방정식 $v_y=u_x=3x^2-3y^2$을 $y$에 대해 적분하면
$$v(x,y)=3x^2y-y^3+\varphi(x).$$
이를 $x$로 미분해 $v_x=-u_y=6xy-2$와 비교하면
$$6xy+\varphi'(x)=6xy-2 \implies \varphi'(x)=-2 \implies \varphi(x)=-2x+C\quad(C\in\mathbb R).$$
따라서 $v(x,y)=3x^2y-y^3-2x+C$이다.
이제 $f(z)=u+iv=(x^3-3xy^2+i(3x^2y-y^3))+2y-2ix+iC=z^3-2i(x+iy)+iC=z^3-2iz+iC$다.
($y=0$을 대입해 $f(x)=u(x,0)+iv(x,0)=x^3-2ix+iC$에서 $x$를 $z$로 바꾸는 **밀른-톰슨(Milne-Thomson) 방법**으로도 바로 확인할 수 있다.)`,
      },
      {
        title: '주분지 로그와 복소거듭제곱의 함정',
        problem: M`(1) $\operatorname{Log}(-1+i)$와 $i^i$의 모든 값 및 주값을 구하여라. (2) $\operatorname{Log}(z_1z_2)\ne \operatorname{Log} z_1+\operatorname{Log} z_2$인 예를 들어라.`,
        solution: M`
(1) $|-1+i|=\sqrt2$이고 제2사분면이므로 $\operatorname{Arg}(-1+i)=\frac{3\pi}{4}$. 따라서
$$\operatorname{Log}(-1+i)=\ln\sqrt2+i\frac{3\pi}{4}=\frac12\ln 2+\frac{3\pi}{4}i.$$
$i=e^{i(\frac{\pi}{2}+2\pi k)}$ ($k\in\mathbb Z$)이므로
$$i^i = \exp(i\log i)=\exp\left(i\cdot i\left(\frac{\pi}{2}+2\pi k\right)\right)=e^{-\frac{\pi}{2}-2\pi k}\quad (k\in\mathbb Z).$$
놀랍게도 $i^i$의 값은 모두 **양의 실수**이며, 주값($k=0$)은 $e^{-\pi/2}$이다.

(2) $z_1=z_2=-1+i$로 두면 $\operatorname{Arg} z_1=\operatorname{Arg} z_2=\frac{3\pi}{4}$이므로 $\operatorname{Log} z_1+\operatorname{Log} z_2=\ln 2+\frac{3\pi}{2}i$.
반면 $z_1z_2=(-1+i)^2=-2i$이므로 $\operatorname{Arg}(z_1z_2)=-\frac{\pi}{2}$이고 $\operatorname{Log}(z_1z_2)=\ln 2-\frac{\pi}{2}i$. 두 값은 $2\pi i$만큼 다르다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`복소수의 $n$제곱근`,
        problem: M`방정식 $z^4=-16$의 모든 복소근을 극형식과 직교형식 $a+bi$로 구하여라.`,
        answer: M`$2e^{i(\frac{\pi}{4}+\frac{k\pi}{2})}$ ($k=0,1,2,3$), 즉 $\pm\sqrt2\pm\sqrt2\,i$`,
        solution: M`
$-16=16e^{i(\pi+2\pi k)}$ ($k\in\mathbb Z$)이므로 $z=re^{i\theta}$로 두면 $r^4=16 \implies r=2$이고 $4\theta=\pi+2\pi k \implies \theta=\frac{\pi}{4}+\frac{k\pi}{2}$ ($k=0,1,2,3$).
따라서 네 근은
$$z_0=\sqrt2+\sqrt2\,i,\quad z_1=-\sqrt2+\sqrt2\,i,\quad z_2=-\sqrt2-\sqrt2\,i,\quad z_3=\sqrt2-\sqrt2\,i$$
이며 원점을 중심으로 반지름 $2$인 원 위에 정사각형을 이룬다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`평행사변형 법칙과 역삼각부등식`,
        problem: M`임의의 $z,w\in\mathbb C$에 대해 $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$이고 $\bigl||z|-|w|\bigr|\le |z-w|$임을 증명하여라.`,
        solution: M`
$|z+w|^2=(z+w)(\bar z+\bar w)=|z|^2+z\bar w+\bar z w+|w|^2$,
$|z-w|^2=(z-w)(\bar z-\bar w)=|z|^2-z\bar w-\bar z w+|w|^2$.
두 식을 더하면 교차항이 상쇄되어 $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$를 얻는다.

또한 삼각부등식 $|a+b|\le |a|+|b|$에서 $a=z-w, b=w$로 두면 $|z|\le |z-w|+|w|$, 즉 $|z|-|w|\le |z-w|$.
$z$와 $w$의 역할을 바꾸면 $|w|-|z|\le |w-z|=|z-w|$이므로 $\bigl||z|-|w|\bigr|\le |z-w|$이다.`,
      },
      {
        difficulty: 1,
        title: M`복소 지수·삼각방정식의 해`,
        problem: M`다음 복소방정식의 모든 해 $z\in\mathbb C$를 구하여라: (1) $e^z=-3$, (2) $\sin z=2$.`,
        answer: M`(1) $\ln 3+(2k+1)\pi i$, (2) $\frac{\pi}{2}+2k\pi-i\ln(2\pm\sqrt3)$ ($k\in\mathbb Z$)`,
        solution: M`
(1) $z=x+iy$라 하면 $e^x e^{iy}=3e^{i\pi}$이므로 $e^x=3\implies x=\ln 3$이고 $y=\pi+2k\pi$ ($k\in\mathbb Z$). 즉 $z=\ln 3+(2k+1)\pi i$.

(2) $\frac{e^{iz}-e^{-iz}}{2i}=2$에서 $w=e^{iz}$로 두면 $w-w^{-1}=4i \implies w^2-4iw-1=0$.
근의 공식으로 $w=\frac{4i\pm\sqrt{-16+4}}{2}=(2\pm\sqrt3)i=(2\pm\sqrt3)e^{i\pi/2}$.
$2\pm\sqrt3>0$이므로 $iz=\ln(2\pm\sqrt3)+i\left(\frac{\pi}{2}+2k\pi\right)$이고, 양변에 $-i$를 곱하면
$$z=\frac{\pi}{2}+2k\pi - i\ln(2\pm\sqrt3)=\frac{\pi}{2}+2k\pi\pm i\ln(2+\sqrt3)\quad (k\in\mathbb Z).$$`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`등위선의 직교성과 2차원 유체 포텐셜`,
        problem: M`비상수 해석함수 $f=u+iv$가 $f'(z_0)\ne 0$을 만족할 때, $z_0$를 지나는 등위선 $u(x,y)=c_1$과 $v(x,y)=c_2$는 서로 직교함을 보여라. 이를 $u(x,y)=e^x\cos y$에 확인하여라.`,
        solution: M`
등위선의 법선벡터는 각각 기울기 벡터 $\nabla u=(u_x,u_y)$와 $\nabla v=(v_x,v_y)$이다.
CR 방정식 $u_x=v_y,\ u_y=-v_x$를 대입하면
$$\nabla u\cdot\nabla v = u_xv_x+u_yv_y = u_x(-u_y)+u_yu_x=0.$$
또한 $\|\nabla u\|^2=u_x^2+u_y^2=u_x^2+v_x^2=|f'(z_0)|^2>0$이고 $\|\nabla v\|^2=|f'(z_0)|^2>0$이므로 두 곡선 모두 $z_0$에서 매끄럽고 법선벡터(따라서 접선벡터)가 수직으로 만난다.
$u(x,y)=e^x\cos y$의 공액조화함수는 $v(x,y)=e^x\sin y$ ($f(z)=e^z$, $f'(z)=e^z\ne 0$)이며 $\nabla u\cdot\nabla v=(e^x\cos y)(e^x\sin y)+(-e^x\sin y)(e^x\cos y)=0$이다. 유체역학에서 $u$는 속도포텐셜, $v$는 유선함수에 대응한다.`,
      },
      {
        difficulty: 2,
        title: M`복소거듭제곱과 로그 분지절단`,
        problem: M`(1) $(-i)^{2i}$의 모든 값과 주값을 구하여라. (2) $f(z)=\operatorname{Log}(z^2-1)$이 해석적인 최대 영역(표준 주분지 기준)을 구하여라.`,
        answer: M`(1) 일반값 $e^{\pi-4k\pi}$ ($k\in\mathbb Z$), 주값 $e^{\pi}$, (2) $\mathbb C\setminus\bigl([-1,1]\cup i\mathbb R\bigr)$`,
        solution: M`
(1) $\log(-i)=i\left(-\frac{\pi}{2}+2k\pi\right)$ ($k\in\mathbb Z$)이므로
$$(-i)^{2i}=\exp\bigl(2i\log(-i)\bigr)=\exp\bigl(\pi-4k\pi\bigr)\quad(k\in\mathbb Z).$$
주값($k=0$)은 $e^{\pi}$다.

(2) 주분지 $\operatorname{Log} w$는 $w\in(-\infty,0]$에서 불연속(분지절단)이다. $w=z^2-1=(x^2-y^2-1)+2ixy$가 $(-\infty,0]$에 속할 조건은:
$$\operatorname{Im}w=2xy=0 \quad\text{그리고}\quad \operatorname{Re}w=x^2-y^2-1\le 0.$$
- $y=0$이면 $x^2-1\le 0 \iff x\in[-1,1]$.
- $x=0$이면 $-y^2-1\le 0$이 모든 $y\in\mathbb R$에 대해 성립, 즉 허수축 $i\mathbb R$ 전체.
따라서 $f(z)=\operatorname{Log}(z^2-1)$의 해석영역은 $\mathbb C\setminus\bigl([-1,1]\cup i\mathbb R\bigr)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$f'\equiv 0$ 또는 $|f|$ 상수 $\implies$ 상수함수`,
        problem: M`연결열린집합 $\Omega\subseteq\mathbb C$에서 해석적인 $f=u+iv$가 다음 중 하나를 만족하면 $f$는 상수함수임을 증명하여라: (1) $f'(z)=0$ ($\forall z\in\Omega$), (2) $|f(z)|$가 $\Omega$에서 상수.`,
        hint: M`(2)에서 $u^2+v^2=c^2$을 $x,y$로 편미분하고 CR 방정식을 대입해 선형연립방정식을 풀어 보자.`,
        solution: M`
(1) $f'=u_x+iv_x=0$이고 CR에 의해 $u_y=-v_x=0$, $v_y=u_x=0$이므로 $\nabla u=\nabla v=(0,0)$이다. 연결열린집합 $\Omega$의 임의의 두 점은 $\Omega$ 안의 유한개 수평·수직 선분(꺾은선)으로 연결되고, 각 선분에서 실수 평균값 정리에 의해 $u,v$가 상수이므로 $f$는 $\Omega$ 전체에서 상수다.

(2) $|f(z)|^2=u^2+v^2=c^2$이라 하자. $c=0$이면 $f\equiv 0$으로 자명하다. $c>0$이면 양변을 $x,y$로 편미분하여
$$uu_x+vv_x=0,\qquad uu_y+vv_y=0.$$
CR 방정식 $u_y=-v_x,\ v_y=u_x$를 둘째 식에 대입하면 $-uv_x+vu_x=0$, 즉
$$\begin{pmatrix}u & v\\ v & -u\end{pmatrix}\begin{pmatrix}u_x\\ v_x\end{pmatrix}=\begin{pmatrix}0\\ 0\end{pmatrix}.$$
행렬식은 $-(u^2+v^2)=-c^2\ne 0$이므로 $u_x=v_x=0$, 즉 $f'\equiv 0$이다. (1)에 의해 $f$는 상수다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Wirtinger 미분과 라플라시안 분해`,
        problem: M`$\partial_z=\frac12(\partial_x-i\partial_y)$, $\partial_{\bar z}=\frac12(\partial_x+i\partial_y)$로 정의할 때, $C^2$ 복소함수 $f=u+iv$에 대해 다음을 증명하여라: (1) $\partial_{\bar z}f=0 \iff$ CR 방정식, (2) $4\partial_z\partial_{\bar z}f=\Delta f$, (3) $\partial_{\bar z}(\bar f)=\overline{\partial_z f}$.`,
        solution: M`
(1) 직접 계산하면
$$\partial_{\bar z}f=\frac12\bigl((u_x+iv_x)+i(u_y+iv_y)\bigr)=\frac12\bigl((u_x-v_y)+i(v_x+u_y)\bigr).$$
따라서 $\partial_{\bar z}f=0 \iff u_x=v_y\text{ 및 }u_y=-v_x$.

(2) $f\in C^2$이므로 $\partial_x\partial_y=\partial_y\partial_x$이고
$$4\partial_z\partial_{\bar z}f=(\partial_x-i\partial_y)(\partial_x+i\partial_y)f=(\partial_x^2+\partial_y^2)f+i(\partial_x\partial_y-\partial_y\partial_x)f=\Delta f.$$

(3) $\partial_{\bar z}(\bar f)=\frac12(\partial_x\bar f+i\partial_y\bar f)=\frac12\overline{(\partial_x f-i\partial_y f)}=\overline{\partial_z f}$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`리만구면에서 원과 직선의 통일`,
        problem: M`입체사영 $\pi:S^2\setminus\{N\}\to\mathbb C$ 아래에서 $\mathbb C$ 위의 모든 원과 직선이 구면 $S^2$ 위의 원(평면과 $S^2$의 교선)에 일대일 대응함을 증명하여라.`,
        hint: M`복소평면의 원과 직선을 하나의 방정식 $A(x^2+y^2)+Bx+Cy+D=0$으로 쓰고 $X,Y,Z$로 치환하자.`,
        solution: M`
$\mathbb C$ 위의 원($A\ne 0$)과 직선($A=0$)은 모두 $A(x^2+y^2)+Bx+Cy+D=0$ ($A,B,C,D\in\mathbb R$, 실해가 2점 이상) 꼴로 통합된다.
입체사영 관계식 $x=\frac{X}{1-Z}$, $y=\frac{Y}{1-Z}$, $x^2+y^2=\frac{1+Z}{1-Z}$를 대입하고 $(1-Z)>0$을 곱하면
$$A(1+Z)+BX+CY+D(1-Z)=0 \iff BX+CY+(A-D)Z+(A+D)=0.$$
이는 $\mathbb R^3$의 평면 방정식이므로, $S^2$와의 교선은 구면 위의 원이다.
특히 $A=0$(직선)이면 북극 $N=(0,0,1)$이 평면 방정식 $0+0-D+D=0$을 만족하므로 **직선은 북극을 지나는 구면 위의 원**, **원은 북극을 지나지 않는 구면 위의 원**에 정확히 대응한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`CR 방정식만으로는 복소미분가능성이 보장되지 않는다`,
        problem: M`$f(z)=\dfrac{x^3(1+i)-y^3(1-i)}{x^2+y^2}$ ($z=x+iy\ne 0$), $f(0)=0$이 원점 $z=0$에서 연속이고 Cauchy-Riemann 방정식을 만족하지만, $z=0$에서 복소미분불가능함을 증명하여라.`,
        hint: M`실축($y=0$), 허수축($x=0$), 그리고 대각선($y=x$)을 따라 차분몫 $\frac{f(z)-f(0)}{z}$의 극한을 비교하자.`,
        solution: M`
먼저 $|x|\le r,\ |y|\le r$ ($r=\sqrt{x^2+y^2}$)이므로 $|f(z)|\le \frac{\sqrt2 r^3+\sqrt2 r^3}{r^2}=2\sqrt2 r\to 0$ ($z\to 0$). 따라서 $f$는 $z=0$에서 연속이다.
실수부·허수부는 $u(x,y)=\frac{x^3-y^3}{x^2+y^2}$, $v(x,y)=\frac{x^3+y^3}{x^2+y^2}$ ($z\ne 0$), $u(0,0)=v(0,0)=0$이다.
좌표축 위의 값은 $u(x,0)=x, v(x,0)=x, u(0,y)=-y, v(0,y)=y$이므로 원점에서의 편도함수는
$$u_x(0,0)=1,\quad v_y(0,0)=1,\quad u_y(0,0)=-1,\quad v_x(0,0)=1.$$
즉 $u_x=v_y=1$, $u_y=-v_x=-1$로 CR 방정식이 성립한다.
그러나 대각선 $z=t(1+i)$ ($t\in\mathbb R\setminus\{0\}$)를 따라 차분몫을 계산하면 $x=y=t$에서 $u(t,t)=0$, $v(t,t)=t$이므로
$$\frac{f(t(1+i))-f(0)}{t(1+i)}=\frac{it}{t(1+i)}=\frac{i}{1+i}=\frac{1+i}{2}.$$
반면 실축을 따른 극한은 $u_x+iv_x=1+i\ne \frac{1+i}{2}$이다. 따라서 $f'(0)$은 존재하지 않는다. (원인은 $u,v$가 원점에서 실미분가능하지 않기 때문이다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`켤레 대칭 함수와 편각 상수 조건`,
        problem: M`(1) $\Omega$가 실축에 대칭인 열린집합이고 $f\in\mathcal O(\Omega)$이면 $g(z)=\overline{f(\bar z)}$도 $\Omega$에서 해석적임을 증명하여라. (2) 연결열린집합 $\Omega$에서 해석적인 $f$가 $f(\Omega)\subseteq\{w\in\mathbb C:\operatorname{Re}w+\operatorname{Im}w=1\}$을 만족하면 $f$는 상수임을 증명하여라.`,
        solution: M`
(1) 임의의 $z_0\in\Omega$에 대해 $\bar z_0\in\Omega$이고, $h\to 0$일 때 $\bar h\to 0$이므로
$$\frac{g(z_0+h)-g(z_0)}{h}=\frac{\overline{f(\bar z_0+\bar h)}-\overline{f(\bar z_0)}}{h}=\overline{\left(\frac{f(\bar z_0+\bar h)-f(\bar z_0)}{\bar h}\right)}\xrightarrow{h\to 0}\overline{f'(\bar z_0)}.$$
따라서 $g$는 $\Omega$ 전체에서 복소미분가능하며 $g'(z)=\overline{f'(\bar z)}$이다.

(2) $f=u+iv$가 $u+v\equiv 1$을 만족한다. 양변을 $x,y$로 편미분하면 $u_x+v_x=0$, $u_y+v_y=0$.
CR 방정식 $u_y=-v_x$, $v_y=u_x$를 둘째 식에 대입하면 $-v_x+u_x=0$.
첫째 식과 연립하면 $u_x=v_x=0$, 즉 $f'\equiv 0$이므로 연결열린집합 $\Omega$에서 $f$는 상수다.`,
      },
      {
        difficulty: 3,
        title: M`유한 선분 분지절단을 갖는 제곱근 함수`,
        problem: M`함수 $g(z)=\sqrt{z^2-1}$을 선분 $[-1,1]$을 제외한 영역 $\Omega=\mathbb C\setminus[-1,1]$에서 일가 해석함수로 정의하되, $x>1$인 실수 $x$에서 $g(x)>0$이 되도록 하자. 이때 $g(2i)$와 $g(-2)$의 값을 구하여라.`,
        hint: M`$z-1=r_1e^{i\theta_1}$, $z+1=r_2e^{i\theta_2}$에서 $\theta_1,\theta_2\in(-\pi,\pi)$로 잡으면 음의 실축 $(-\infty,-1)$에서 두 편각의 불연속이 서로 상쇄된다!`,
        answer: M`$g(2i)=i\sqrt5$, $g(-2)=-\sqrt3$`,
        solution: M`
$z-1=r_1e^{i\theta_1}$ ($\theta_1=\operatorname{Arg}(z-1)\in(-\pi,\pi)$), $z+1=r_2e^{i\theta_2}$ ($\theta_2=\operatorname{Arg}(z+1)\in(-\pi,\pi)$)라 하고
$$g(z)=\sqrt{r_1r_2}\,e^{i(\theta_1+\theta_2)/2}$$
로 정의하자.
- $x>1$이면 $\theta_1=\theta_2=0$이므로 $g(x)=\sqrt{x^2-1}>0$이다.
- $x<-1$인 점에 위쪽($\operatorname{Im}z>0$)에서 접근하면 $\theta_1\to\pi,\ \theta_2\to\pi$이므로 $\frac{\theta_1+\theta_2}{2}\to\pi$, 즉 $e^{i\pi}=-1$.
- 아래쪽($\operatorname{Im}z<0$)에서 접근하면 $\theta_1\to-\pi,\ \theta_2\to-\pi$이므로 $\frac{\theta_1+\theta_2}{2}\to-\pi$, 즉 $e^{-i\pi}=-1$.
두 극한이 일치하므로 $g$는 $(-\infty,-1)$을 가로질러 연속이고(실제로는 Morera 정리 또는 다른 분지 표현으로 해석적), 불연속선은 $[-1,1]$뿐이다.
이제 값을 계산하면:
- $z=-2$: 위에서 확인한 대로 $g(-2)=-\sqrt{(-2)^2-1}=-\sqrt3$.
- $z=2i$: $2i-1$과 $2i+1$은 허수축 대칭이므로 $\theta_1+\theta_2=\pi$이고 $r_1=r_2=\sqrt5$. 따라서 $g(2i)=\sqrt5\,e^{i\pi/2}=i\sqrt5$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`조화함수와 해석함수의 합성 불변성`,
        problem: M`열린집합 $\Omega$에서 $f$가 해석적이고 $u$가 $f(\Omega)$ 위의 $C^2$ 실함수일 때, 합성함수 $h=u\circ f$가 $\Delta h(z)=(\Delta u)(f(z))\,|f'(z)|^2$을 만족함을 증명하여라. 따라서 조화함수와 해석함수의 합성은 조화함수이다.`,
        hint: M`Wirtinger 작용소 $\Delta=4\partial_z\partial_{\bar z}$와 복소 연쇄법칙 $\partial_z(u\circ f)=(u_w\circ f)f'+(u_{\bar w}\circ f)\partial_z\bar f$를 쓰면 계산이 매우 깔끔하다.`,
        solution: M`
$w=f(z)$라 두고 복소 연쇄법칙을 적용하자. $f$가 해석적이므로 $\partial_{\bar z}f=0$이고 $\partial_z\bar f=\overline{\partial_{\bar z}f}=0$, $\partial_{\bar z}\bar f=\overline{f'}$이다.
따라서
$$\partial_{\bar z}(u\circ f)=(\partial_w u\circ f)\,\partial_{\bar z}f+(\partial_{\bar w}u\circ f)\,\partial_{\bar z}\bar f = (\partial_{\bar w}u\circ f)\,\overline{f'(z)}.$$
여기에 다시 $\partial_z$를 적용하면 $\partial_z\overline{f'(z)}=\overline{\partial_{\bar z}f'(z)}=0$이므로
$$\partial_z\partial_{\bar z}(u\circ f) = \partial_z(\partial_{\bar w}u\circ f)\,\overline{f'(z)} = \bigl((\partial_w\partial_{\bar w}u\circ f)\,f'(z)+(\partial_{\bar w}^2 u\circ f)\cdot 0\bigr)\overline{f'(z)}=(\partial_w\partial_{\bar w}u\circ f)|f'(z)|^2.$$
양변에 $4$를 곱하면 $4\partial_z\partial_{\bar z}=\Delta$이므로
$$\Delta(u\circ f)(z)=(\Delta u)(f(z))\,|f'(z)|^2.$$
특히 $u$가 조화함수($\Delta u=0$)이면 $\Delta(u\circ f)=0$, 즉 $u\circ f$도 조화함수다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 복소선적분과 Cauchy 적분정리·공식
  // ==================================================================
  {
    id: 'u-cpx-cauchy',
    title: '복소선적분과 Cauchy 적분정리·공식',
    summary: '경로적분과 ML-부등식, 원시함수와 경로독립성, Cauchy-Goursat 정리, Cauchy 적분공식과 고계도함수, Cauchy 부등식, Morera 정리, Liouville 정리, 대수학의 기본정리.',
    easy: M`복소해석학의 심장은 **Cauchy 적분정리와 적분공식**이다. 해석함수는 닫힌 고리를 따라 한 바퀴 적분하면 무조건 $0$이 되며, 이것 하나에서 모든 기적이 쏟아져 나온다.

- **Cauchy-Goursat 정리:** 구멍이 없는 영역에서 해석함수의 닫힌경로 적분은 $0$이다. 놀라운 점은 $f'$의 연속성조차 가정하지 않고 오직 복소미분가능성만으로 증명된다는 것(Goursat의 삼각형 분할).
- **Cauchy 적분공식:** 경계 위의 함숫값 $f(\zeta)$만 알면 내부의 모든 점에서의 값 $f(z)$는 물론, $1$계·$2$계·$\cdots$·$n$계 도함수까지 한 번에 결정된다. 즉 해석함수는 자동으로 **무한번 미분가능**하다!
- **Liouville 정리와 대수학의 기본정리:** 복소평면 전체에서 해석이고 유계인 함수는 상수뿐이다. 이 한 줄짜리 사실이 "모든 비상수 복소다항식은 근을 가진다"는 대수학의 기본정리를 단 5줄 만에 증명한다.`,
    concept: M`
**복소선적분과 ML-부등식.** 구간적 $C^1$ 곡선 $\gamma:[a,b]\to\mathbb C$ 위의 연속함수 $f$의 **복소선적분**은
$$\int_\gamma f(z)\,dz = \int_a^b f(\gamma(t))\gamma'(t)\,dt$$
로 정의한다. 매개화(방향 보존 재매개화)에 불변이며, 반대방향 $-\gamma$에서는 부호가 바뀐다. 곡선의 길이 $L(\gamma)=\int_a^b|\gamma'(t)|\,dt$와 상계 $M=\sup_{z\in\gamma}|f(z)|$에 대해 **ML-부등식**이 성립한다:
$$\left|\int_\gamma f(z)\,dz\right|\le \int_a^b |f(\gamma(t))|\,|\gamma'(t)|\,dt \le M\cdot L(\gamma).$$

**원시함수와 경로독립성.** 열린집합 $\Omega$에서 $F'=f$인 해석함수 $F$를 $f$의 **원시함수(primitive)**라 한다. 원시함수가 존재하면 $\int_\gamma f(z)\,dz=F(\gamma(b))-F(\gamma(a))$로 경로에 무관하며, 특히 모든 닫힌경로에서 $\oint_\gamma f(z)\,dz=0$이다. 역으로 연속함수 $f$가 연결열린집합 $\Omega$의 모든 닫힌경로에서 적분이 $0$이면 원시함수 $F(z)=\int_{z_0}^z f(\zeta)\,d\zeta$가 존재한다.

**Cauchy-Goursat 정리.**
- **삼각형 버전(Goursat):** $\Omega$에서 해석적인 $f$와 그 내부까지 $\Omega$에 포함된 삼각형 $T$에 대해 $\oint_{\partial T} f(z)\,dz=0$이다. (심지어 내부의 한 점 $p$에서 연속이기만 해도 성립한다.)
- **별모양 영역(원판 포함):** $\Omega$가 별모양 영역이면 $f\in\mathcal O(\Omega)$는 원시함수를 가지며 모든 닫힌경로 $\gamma$에서 $\oint_\gamma f(z)\,dz=0$이다.
- **일반 버전:** 단순연결영역 $\Omega$에서 해석적인 $f$와 임의의 닫힌경로 $\gamma\subset\Omega$에 대해 $\oint_\gamma f(z)\,dz=0$이다. (호모토피 불변성: 경로를 특이점을 건드리지 않고 연속변형해도 적분값은 같다.)

**Cauchy 적분공식과 고계도함수 공식.** $f$가 단순닫힌경로 $\gamma$(양의 방향, 반시계방향)와 그 내부를 포함하는 열린집합에서 해석적이면, 내부의 임의의 점 $z$와 모든 정수 $n\ge 0$에 대해 $f$는 무한번 미분가능하며
$$f(z)=\frac{1}{2\pi i}\oint_\gamma \frac{f(\zeta)}{\zeta-z}\,d\zeta,\qquad f^{(n)}(z)=\frac{n!}{2\pi i}\oint_\gamma \frac{f(\zeta)}{(\zeta-z)^{n+1}}\,d\zeta.$$

**Cauchy 부등식, Morera 정리, Liouville 정리, 대수학의 기본정리.**
- **Cauchy 부등식:** $f$가 $\overline{D(z_0,R)}$에서 해석적이고 $|f(\zeta)|\le M$ ($|\zeta-z_0|=R$)이면
$$\left|f^{(n)}(z_0)\right|\le \frac{n!\,M}{R^n}\qquad (\forall n\ge 0).$$
- **Morera 정리 (Cauchy 정리의 역):** $\Omega$에서 연속인 $f$가 $\Omega$ 안의 모든 닫힌 삼각형 경계에서 $\oint_{\partial T}f(z)\,dz=0$을 만족하면 $f$는 $\Omega$에서 해석적이다.
- **Liouville 정리:** 유계인 전해석함수는 상수함수다.
- **대수학의 기본정리:** 차수가 $1$ 이상인 복소계수 다항식은 $\mathbb C$에 적어도 하나의 근을 가진다.

> 핵심 통찰: 실수 $C^1$ 함수는 $C^2$가 아닐 수 있지만, 복소해석학에서는 "한 번 복소미분가능 $\implies$ Cauchy 적분공식 $\implies$ 무한번 미분가능($C^\infty$)"이 무조건 성립한다.
`,
    proofs: [
      {
        title: 'Goursat 정리 (삼각형 영역에서의 Cauchy 정리)',
        statement: M`열린집합 $\Omega$에서 해석적인 $f$와 $\Omega$에 포함된 닫힌 삼각형 $T$에 대해 $\displaystyle\oint_{\partial T} f(z)\,dz = 0$이다.`,
        proof: M`
$I=\left|\oint_{\partial T} f(z)\,dz\right|$라 두자. 삼각형 $T=T^{(0)}$의 세 변의 중점을 이어 $4$개의 합동인 작은 삼각형 $T_1,T_2,T_3,T_4$로 분할한다. 내부 변들은 인접한 삼각형에서 반대 방향으로 적분되어 상쇄되므로
$$\oint_{\partial T^{(0)}} f(z)\,dz = \sum_{k=1}^{4}\oint_{\partial T_k} f(z)\,dz.$$
삼각부등식에 의해 4개 중 적어도 하나(이를 $T^{(1)}$이라 하자)는 $\left|\oint_{\partial T^{(1)}}f(z)\,dz\right|\ge \frac{1}{4}I$를 만족한다.
이 과정을 귀납적으로 반복하면 중첩된 닫힌 삼각형 수열 $T^{(0)}\supset T^{(1)}\supset T^{(2)}\supset\cdots$를 얻으며, 각 단계에서 둘레와 지름은 절반이 된다:
$$L(\partial T^{(n)})=\frac{L}{2^n},\qquad \operatorname{diam}(T^{(n)})=\frac{d}{2^n},\qquad \left|\oint_{\partial T^{(n)}}f(z)\,dz\right|\ge \frac{I}{4^n}.$$
칸토어 교집합 정리에 의해 $\bigcap_{n=0}^\infty T^{(n)}=\{z_0\}$인 유일한 점 $z_0\in T\subset\Omega$가 존재한다.
$f$가 $z_0$에서 복소미분가능하므로
$$f(z)=f(z_0)+f'(z_0)(z-z_0)+\psi(z)(z-z_0),\qquad \lim_{z\to z_0}\psi(z)=0.$$
임의의 $\varepsilon>0$에 대해 $\delta>0$이 존재하여 $|z-z_0|<\delta\implies |\psi(z)|<\varepsilon$이다. $n$을 충분히 크게 잡아 $d/2^n<\delta$가 되게 하면 $T^{(n)}\subset D(z_0,\delta)$이다.
상수함수 $1$과 $z$는 원시함수 $z, \frac12 z^2$을 가지므로 닫힌경로 적분이 $0$이다. 따라서
$$\oint_{\partial T^{(n)}}f(z)\,dz = \oint_{\partial T^{(n)}}\psi(z)(z-z_0)\,dz.$$
ML-부등식을 적용하면 $z\in\partial T^{(n)}$에서 $|z-z_0|\le d/2^n$이므로
$$\frac{I}{4^n}\le \left|\oint_{\partial T^{(n)}}f(z)\,dz\right|\le \varepsilon\cdot\frac{d}{2^n}\cdot\frac{L}{2^n}=\frac{\varepsilon dL}{4^n}.$$
양변에 $4^n$을 곱하면 $I\le \varepsilon dL$이다. $\varepsilon>0$이 임의이므로 $I=0$이다.`,
      },
      {
        title: 'Cauchy 적분공식',
        statement: M`$f$가 $\overline{D(z_0,R)}$을 포함하는 열린집합에서 해석적이면 임의의 $z\in D(z_0,R)$에 대해 $f(z)=\dfrac{1}{2\pi i}\displaystyle\oint_{|\zeta-z_0|=R}\frac{f(\zeta)}{\zeta-z}\,d\zeta$이다.`,
        proof: M`
$z\in D(z_0,R)$을 고정하고, 충분히 작은 $\varepsilon>0$을 잡아 $\overline{D(z,\varepsilon)}\subset D(z_0,R)$이 되게 하자.
피적분함수 $g(\zeta)=\dfrac{f(\zeta)}{\zeta-z}$는 $\overline{D(z_0,R)}\setminus D(z,\varepsilon)$ 근방에서 해석적이다.
두 원 $C_R:|\zeta-z_0|=R$과 $C_\varepsilon:|\zeta-z|=\varepsilon$을 잇는 보조 절단선(열쇠구멍 경로)에 Cauchy 정리를 적용하면 절단선 왕복 적분이 상쇄되어
$$\oint_{C_R}\frac{f(\zeta)}{\zeta-z}\,d\zeta = \oint_{C_\varepsilon}\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$
우변을 $f(\zeta)=f(z)+(f(\zeta)-f(z))$로 분리하면
$$\oint_{C_\varepsilon}\frac{f(\zeta)}{\zeta-z}\,d\zeta = f(z)\oint_{C_\varepsilon}\frac{d\zeta}{\zeta-z} + \oint_{C_\varepsilon}\frac{f(\zeta)-f(z)}{\zeta-z}\,d\zeta.$$
첫째 적분은 $\zeta=z+\varepsilon e^{it}$ ($0\le t\le 2\pi$)로 직접 계산하면 $\int_0^{2\pi}\frac{i\varepsilon e^{it}}{\varepsilon e^{it}}\,dt=2\pi i$이다.
둘째 적분은 $f$가 $z$에서 연속이므로 $M_\varepsilon=\sup_{|\zeta-z|=\varepsilon}|f(\zeta)-f(z)|\to 0$ ($\varepsilon\to 0^+$)이고, ML-부등식으로
$$\left|\oint_{C_\varepsilon}\frac{f(\zeta)-f(z)}{\zeta-z}\,d\zeta\right|\le \frac{M_\varepsilon}{\varepsilon}\cdot 2\pi\varepsilon = 2\pi M_\varepsilon \to 0.$$
좌변은 $\varepsilon$에 무관하므로 $\varepsilon\to 0^+$ 극한을 취하면 $\oint_{C_R}\frac{f(\zeta)}{\zeta-z}\,d\zeta = 2\pi i f(z)$를 얻는다.`,
      },
      {
        title: 'Cauchy 고계도함수 적분공식',
        statement: M`$f$가 $\overline{D(z_0,R)}$ 근방에서 해석적이면 $D(z_0,R)$에서 $f$는 무한번 미분가능하며, 모든 $n\ge 0$과 $z\in D(z_0,R)$에 대해 $f^{(n)}(z)=\dfrac{n!}{2\pi i}\displaystyle\oint_{|\zeta-z_0|=R}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,d\zeta$이다.`,
        proof: M`
$n$에 대한 귀납법으로 증명하자. $n=0$은 Cauchy 적분공식이다.
$n$에 대해 공식이 성립한다고 가정하고, $z\in D(z_0,R)$과 충분히 작은 $h\ne 0$ ($|h|<\frac12(R-|z-z_0|)$)을 잡자. $C_R$ 위의 모든 $\zeta$에 대해 $|\zeta-z|\ge \delta=R-|z-z_0|>0$, $|\zeta-z-h|\ge \delta/2$다.
차분몫을 계산하면
$$\frac{f^{(n)}(z+h)-f^{(n)}(z)}{h}=\frac{n!}{2\pi i}\oint_{C_R}f(\zeta)\,\frac{1}{h}\left(\frac{1}{(\zeta-z-h)^{n+1}}-\frac{1}{(\zeta-z)^{n+1}}\right)d\zeta.$$
대수 항등식 $A^{n+1}-B^{n+1}=(A-B)\sum_{k=0}^n A^k B^{n-k}$을 $A=\frac{1}{\zeta-z-h}$, $B=\frac{1}{\zeta-z}$에 적용하자. $A-B=\frac{h}{(\zeta-z-h)(\zeta-z)}$이므로
$$\frac{1}{h}(A^{n+1}-B^{n+1}) - \frac{n+1}{(\zeta-z)^{n+2}} = \sum_{k=0}^n \left(\frac{1}{(\zeta-z-h)^{k+1}(\zeta-z)^{n+1-k}}-\frac{1}{(\zeta-z)^{n+2}}\right).$$
각 항은 $\frac{1}{(\zeta-z)^{n+1-k}}\left(\frac{1}{(\zeta-z-h)^{k+1}}-\frac{1}{(\zeta-z)^{k+1}}\right)$으로, $|h|\to 0$일 때 $\zeta\in C_R$에 대해 **균등하게** $O(|h|)\to 0$이다(분모가 $\ge(\delta/2)^{n+3}$로 균등하계를 갖기 때문).
따라서 ML-부등식에 의해 $h\to 0$일 때 극한과 적분을 교환할 수 있으며,
$$f^{(n+1)}(z)=\frac{n!}{2\pi i}\oint_{C_R}f(\zeta)\frac{n+1}{(\zeta-z)^{n+2}}\,d\zeta=\frac{(n+1)!}{2\pi i}\oint_{C_R}\frac{f(\zeta)}{(\zeta-z)^{n+2}}\,d\zeta.$$
따라서 $f$는 $D(z_0,R)$에서 무한번 미분가능하고 모든 $n\ge 0$에 대해 공식이 성립한다.`,
      },
      {
        title: 'Cauchy 부등식, Liouville 정리와 대수학의 기본정리',
        statement: M`(1) $f$가 $\overline{D(z_0,R)}$에서 해석적이고 $|f|\le M$이면 $|f^{(n)}(z_0)|\le \dfrac{n!M}{R^n}$. (2) 유계인 전해석함수는 상수다. (3) 비상수 복소다항식 $P(z)$는 $\mathbb C$에 근을 가진다.`,
        proof: M`
**(1) Cauchy 부등식:** 고계도함수 적분공식에 ML-부등식을 적용하면 $|\zeta-z_0|=R$에서 $|f(\zeta)|\le M$, $L(C_R)=2\pi R$이므로
$$\left|f^{(n)}(z_0)\right|\le \frac{n!}{2\pi}\cdot \frac{M}{R^{n+1}}\cdot 2\pi R = \frac{n!\,M}{R^n}.$$

**(2) Liouville 정리:** 전해석함수 $f$가 모든 $z\in\mathbb C$에서 $|f(z)|\le M$이라 하자. 임의의 $z_0\in\mathbb C$와 임의의 $R>0$에 대해 $n=1$인 Cauchy 부등식을 적용하면
$$|f'(z_0)|\le \frac{M}{R}.$$
$R\to\infty$를 취하면 $f'(z_0)=0$이다. $z_0$가 임의이므로 $f'\equiv 0$, 따라서 연결집합 $\mathbb C$에서 $f$는 상수다.

**(3) 대수학의 기본정리:** $P(z)=a_nz^n+\cdots+a_0$ ($n\ge 1,\ a_n\ne 0$)가 $\mathbb C$에 근을 가지지 않는다고 가정하자. 그러면 $f(z)=1/P(z)$는 전해석함수이다.
$|z|\to\infty$일 때 $|P(z)|=|z|^n\left|a_n+\frac{a_{n-1}}{z}+\cdots+\frac{a_0}{z^n}\right|\to\infty$이므로, 어떤 $R>0$이 있어 $|z|>R\implies |P(z)|\ge 1$, 즉 $|f(z)|\le 1$이다.
한편 닫힌원판 $|z|\le R$은 콤팩트하고 연속함수 $|f|$는 최댓값 $K$를 가지므로, 모든 $z\in\mathbb C$에서 $|f(z)|\le \max(1,K)$이다.
Liouville 정리에 의해 $f$는 상수이고 따라서 $P$도 상수여야 하는데, $n\ge 1$에 모순이다.`,
      },
    ],
    examples: [
      {
        title: '기본 경로적분과 경로 의존성',
        problem: M`(1) $C_R:|z-z_0|=R$ (반시계방향) 위에서 $\displaystyle\oint_{C_R}(z-z_0)^n\,dz$ ($n\in\mathbb Z$)을 계산하여라. (2) $0$에서 $1+i$까지 직선경로 $\gamma_1$과 꺾은선 $0\to 1\to 1+i$ 경로 $\gamma_2$ 위에서 $\int \bar z\,dz$를 비교하여라.`,
        solution: M`
(1) $z(t)=z_0+Re^{it}$ ($0\le t\le 2\pi$), $dz=iRe^{it}\,dt$를 대입하면
$$\oint_{C_R}(z-z_0)^n\,dz = iR^{n+1}\int_0^{2\pi} e^{i(n+1)t}\,dt = \begin{cases}2\pi i & (n=-1),\\ 0 & (n\ne -1).\end{cases}$$
($n\ne -1$일 때는 원시함수 $\frac{(z-z_0)^{n+1}}{n+1}$이 존재해 $0$이 되지만, $n=-1$에서는 원시함수 $\log(z-z_0)$가 원 주위에서 일가로 정의되지 않아 $2\pi i$가 남는다.)

(2) $\gamma_1(t)=(1+i)t$ ($0\le t\le 1$)이면 $\bar z=(1-i)t,\ dz=(1+i)\,dt$이므로
$$\int_{\gamma_1}\bar z\,dz = (1-i)(1+i)\int_0^1 t\,dt = 2\cdot\frac12 = 1.$$
$\gamma_2$는 $x\in[0,1]$에서 $z=x, \bar z=x$이므로 $\int_0^1 x\,dx=\frac12$, 이어서 $y\in[0,1]$에서 $z=1+iy, \bar z=1-iy, dz=i\,dy$이므로 $\int_0^1 (1-iy)i\,dy = i+\frac12$.
합하면 $\int_{\gamma_2}\bar z\,dz = 1+i\ne 1$이다. $\bar z$는 해석함수가 아니므로 경로에 의존한다.`,
      },
      {
        title: 'Cauchy 적분공식으로 복소적분 계산하기',
        problem: M`반시계방향 원 $|z|=2$ 위에서 $\displaystyle\oint_{|z|=2}\frac{e^z}{z^2(z-1)}\,dz$를 구하여라.`,
        solution: M`
피적분함수는 $z=0$과 $z=1$에서 특이점을 가지며 둘 다 $|z|<2$ 내부에 있다. 부분분수로 분해하자:
$$\frac{1}{z^2(z-1)}=\frac{1}{z-1}-\frac{1}{z}-\frac{1}{z^2}.$$
각 항에 $e^z$를 곱하고 Cauchy 적분공식과 1계 도함수 공식을 적용한다($f(z)=e^z$는 전해석):
- $\displaystyle\oint_{|z|=2}\frac{e^z}{z-1}\,dz = 2\pi i\,f(1) = 2\pi i\,e$,
- $\displaystyle\oint_{|z|=2}\frac{e^z}{z}\,dz = 2\pi i\,f(0) = 2\pi i$,
- $\displaystyle\oint_{|z|=2}\frac{e^z}{z^2}\,dz = 2\pi i\,f'(0) = 2\pi i$.
따라서 구하는 적분은 $2\pi i(e-1-1)=2\pi i(e-2)$이다.`,
      },
      {
        title: '다항식 성장 조건을 갖는 전해석함수 (일반화 Liouville)',
        problem: M`전해석함수 $f$가 상수 $A,B>0$와 음이 아닌 정수 $k$에 대해 모든 $z\in\mathbb C$에서 $|f(z)|\le A|z|^k+B$를 만족하면 $f$는 차수가 $k$ 이하인 다항식임을 증명하여라.`,
        solution: M`
임의의 $z_0\in\mathbb C$와 $R>0$에 대해 원 $|\zeta-z_0|=R$ 위에서는 $|\zeta|\le |z_0|+R$이므로
$$M(R)=\max_{|\zeta-z_0|=R}|f(\zeta)|\le A(|z_0|+R)^k+B.$$
$n=k+1$에 대해 Cauchy 부등식을 적용하면
$$\left|f^{(k+1)}(z_0)\right|\le \frac{(k+1)!\bigl(A(|z_0|+R)^k+B\bigr)}{R^{k+1}}.$$
$R\to\infty$를 취하면 분모는 $R^{k+1}$차, 분자는 $R^k$차이므로 우변은 $0$으로 수렴한다.
따라서 모든 $z_0\in\mathbb C$에서 $f^{(k+1)}(z_0)=0$이다.
연결집합 $\mathbb C$에서 $f^{(k)}$는 상수이고, 이를 반복 적분하면 $f$는 차수가 $k$ 이하인 다항식이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`반원 경로 위의 직접 선적분`,
        problem: M`반원 $\gamma(t)=e^{it}$ ($0\le t\le \pi$) 위에서 다음 두 적분을 계산하여라: (1) $\displaystyle\int_\gamma \bar z\,dz$, (2) $\displaystyle\int_\gamma z^2\,dz$.`,
        answer: M`(1) $\pi i$, (2) $-\dfrac23$`,
        solution: M`
(1) $\bar z=e^{-it}$, $dz=ie^{it}\,dt$이므로 $\int_0^\pi e^{-it}\cdot ie^{it}\,dt = i\int_0^\pi dt = \pi i$.

(2) $z^2$의 원시함수는 $\frac{z^3}{3}$이므로 복소선적분의 기본정리로
$$\int_\gamma z^2\,dz = \left[\frac{z^3}{3}\right]_{1}^{-1}=\frac{(-1)^3-1^3}{3}=-\frac23.$$`,
      },
      {
        difficulty: 1,
        title: M`Cauchy 적분공식 기본 적용`,
        problem: M`반시계방향 원 위에서 다음 적분을 계산하여라: (1) $\displaystyle\oint_{|z|=3}\frac{\cos z}{z-\pi/2}\,dz$, (2) $\displaystyle\oint_{|z|=2}\frac{\sin z}{(z-\pi/4)^3}\,dz$.`,
        answer: M`(1) $0$, (2) $-\dfrac{\sqrt2}{2}\pi i$`,
        solution: M`
(1) $\pi/2\approx 1.57<3$이므로 원 내부에 있다. $f(z)=\cos z$는 전해석이므로 Cauchy 적분공식으로
$$\oint_{|z|=3}\frac{\cos z}{z-\pi/2}\,dz = 2\pi i\cos\left(\frac{\pi}{2}\right)=0.$$

(2) $\pi/4\approx 0.785<2$이므로 원 내부에 있다. $g(z)=\sin z$의 2계 도함수는 $g''(z)=-\sin z$이므로 $n=2$ 고계도함수 공식으로
$$\oint_{|z|=2}\frac{\sin z}{(z-\pi/4)^3}\,dz = \frac{2\pi i}{2!}\,g''\left(\frac{\pi}{4}\right)=\pi i\left(-\frac{\sqrt2}{2}\right)=-\frac{\sqrt2}{2}\pi i.$$`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`ML-부등식으로 반원 적분의 극한 구하기`,
        problem: M`상반원 $C_R:z=Re^{it}$ ($0\le t\le\pi$, $R>1$) 위에서 $\left|\displaystyle\int_{C_R}\frac{e^{iz}}{z^2+1}\,dz\right|\le \dfrac{\pi R}{R^2-1}$임을 보이고 $R\to\infty$일 때 적분이 $0$으로 수렴함을 보여라.`,
        solution: M`
$z=Re^{it}$ ($0\le t\le\pi$)이면 $\operatorname{Im}z=R\sin t\ge 0$이므로
$$|e^{iz}|=e^{-\operatorname{Im}z}=e^{-R\sin t}\le 1.$$
또한 역삼각부등식에 의해 $|z^2+1|\ge |z|^2-1=R^2-1>0$이다.
따라서 피적분함수의 상계는 $M=\dfrac{1}{R^2-1}$이고 호의 길이는 $L(C_R)=\pi R$이다. ML-부등식으로
$$\left|\int_{C_R}\frac{e^{iz}}{z^2+1}\,dz\right|\le \frac{\pi R}{R^2-1}\xrightarrow{R\to\infty} 0.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`별모양 영역에서의 원시함수 존재와 Cauchy 정리`,
        problem: M`열린집합 $\Omega$가 중심 $z_0\in\Omega$에 대해 별모양(모든 $z\in\Omega$에 대해 선분 $[z_0,z]\subset\Omega$)일 때, Goursat 정리를 이용하여 모든 $f\in\mathcal O(\Omega)$가 원시함수를 가지며 모든 닫힌경로 $\gamma\subset\Omega$에서 $\oint_\gamma f(z)\,dz=0$임을 증명하여라.`,
        solution: M`
각 $z\in\Omega$에 대해 선분 $[z_0,z]$ 위 적분 $F(z)=\int_{[z_0,z]}f(\zeta)\,d\zeta$를 정의하자.
임의의 $z\in\Omega$에 대해 열린원판 $D(z,r)\subset\Omega$를 잡으면, 임의의 $|h|<r$에 대해 꼭짓점이 $z_0,z,z+h$인 닫힌 삼각형 $T$가 $\Omega$에 포함된다(선분 $[z,z+h]\subset D(z,r)\subset\Omega$이고 $\Omega$가 $z_0$에 대해 별모양이므로).
Goursat 정리에 의해 $\int_{[z_0,z]}f+\int_{[z,z+h]}f+\int_{[z+h,z_0]}f=0$, 즉
$$F(z+h)-F(z)=\int_{[z,z+h]}f(\zeta)\,d\zeta.$$
따라서
$$\frac{F(z+h)-F(z)}{h}-f(z)=\frac{1}{h}\int_{[z,z+h]}\bigl(f(\zeta)-f(z)\bigr)\,d\zeta.$$
ML-부등식을 쓰면 우변의 절댓값은 $\sup_{\zeta\in[z,z+h]}|f(\zeta)-f(z)|$ 이하이며, $f$의 연속성에 의해 $h\to 0$일 때 $0$으로 수렴한다.
그러므로 $F'(z)=f(z)$로 원시함수가 존재하며, 복소선적분의 기본정리에 의해 모든 닫힌경로에서 $\oint_\gamma f(z)\,dz=0$이다.`,
      },
      {
        difficulty: 2,
        title: M`부분분수와 고계도함수 공식으로 복소적분 계산`,
        problem: M`반시계방향 원 $|z|=2$ 위에서 $\displaystyle\oint_{|z|=2}\frac{z^3+1}{z(z-1)^2}\,dz$를 계산하여라.`,
        answer: M`$4\pi i$`,
        solution: M`
두 특이점 $z=0, 1$이 모두 원 $|z|=2$ 내부에 있다. $z(z-1)^2=z^3-2z^2+z$로 나눈 뒤 부분분수로 분해하자:
$$\frac{z^3+1}{z(z-1)^2}=1+\frac{2z^2-z+1}{z(z-1)^2}=1+\frac{A}{z}+\frac{B}{z-1}+\frac{C}{(z-1)^2}.$$
계수를 구하면 $A=\left.\frac{2z^2-z+1}{(z-1)^2}\right|_{z=0}=1$, $C=\left.\frac{2z^2-z+1}{z}\right|_{z=1}=2$, 그리고 $z^2$ 계수 비교로 $A+B=2\implies B=1$이다.
따라서
$$\frac{z^3+1}{z(z-1)^2}=1+\frac{1}{z}+\frac{1}{z-1}+\frac{2}{(z-1)^2}.$$
각 항을 $|z|=2$ 위에서 적분하면 $\oint 1\,dz=0$, $\oint\frac{dz}{z}=2\pi i$, $\oint\frac{dz}{z-1}=2\pi i$, $\oint\frac{2\,dz}{(z-1)^2}=0$이므로 합은 $2\pi i+2\pi i=4\pi i$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Morera 정리`,
        problem: M`열린집합 $\Omega$에서 연속인 함수 $f:\Omega\to\mathbb C$가 $\Omega$ 안에 포함된 모든 닫힌 삼각형 $T$에 대해 $\displaystyle\oint_{\partial T}f(z)\,dz=0$을 만족하면, $f$는 $\Omega$에서 해석적임을 증명하여라.`,
        hint: M`해석성은 국소 성질이므로 임의의 $z_0\in\Omega$ 주위의 원판 $D(z_0,r)\subset\Omega$ 위에서 원시함수 $F$를 구성하고, Cauchy 고계도함수 공식으로 $F''=f'$가 존재함을 보이자.`,
        solution: M`
임의의 $z_0\in\Omega$에 대해 $D=D(z_0,r)\subset\Omega$를 잡자. 원판 $D$는 $z_0$에 대해 별모양이므로, 앞선 문제 4의 증명과 완전히 동일한 논법(Goursat 정리 대신 문제의 삼각형 적분 $0$ 가정과 $f$의 연속성만 사용)으로
$$F(z)=\int_{[z_0,z]}f(\zeta)\,d\zeta\qquad (z\in D)$$
가 $D$에서 복소미분가능하며 $F'(z)=f(z)$임을 얻는다.
즉 $F$는 $D$에서 해석적이다.
그런데 Cauchy 고계도함수 공식에 의해 모든 해석함수는 무한번 미분가능하므로, $F$의 도함수인 $f=F'$ 역시 $D$에서 복소미분가능(해석적)이다. $z_0\in\Omega$가 임의이므로 $f\in\mathcal O(\Omega)$다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`해석함수의 평균값 성질`,
        problem: M`$f$가 $\overline{D(z_0,R)}$ 근방에서 해석적이면 $f(z_0)=\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}f(z_0+Re^{i\theta})\,d\theta$이고, 따라서 $|f(z_0)|\le \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}|f(z_0+Re^{i\theta})|\,d\theta$임을 증명하여라.`,
        solution: M`
Cauchy 적분공식에 $z=z_0$을 대입하고 원 $C_R$을 $\zeta(\theta)=z_0+Re^{i\theta}$ ($0\le\theta\le 2\pi$, $d\zeta=iRe^{i\theta}\,d\theta$)로 매개화하면
$$f(z_0)=\frac{1}{2\pi i}\oint_{C_R}\frac{f(\zeta)}{\zeta-z_0}\,d\zeta=\frac{1}{2\pi i}\int_0^{2\pi}\frac{f(z_0+Re^{i\theta})}{Re^{i\theta}}\,iRe^{i\theta}\,d\theta=\frac{1}{2\pi}\int_0^{2\pi}f(z_0+Re^{i\theta})\,d\theta.$$
적분의 삼각부등식을 취하면 즉시 $|f(z_0)|\le \dfrac{1}{2\pi}\int_0^{2\pi}|f(z_0+Re^{i\theta})|\,d\theta$를 얻는다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Cauchy 정리로 가우스 푸리에 변환 계산`,
        problem: M`임의의 실수 $b\in\mathbb R$에 대해 $\displaystyle\int_{-\infty}^\infty e^{-x^2}\cos(2bx)\,dx = \sqrt\pi\,e^{-b^2}$임을, 전해석함수 $e^{-z^2}$을 직사각형 경로 $[-R,R]\times[0,b]$ 위에서 적분하여 증명하여라(단, $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt\pi$는 알고 있다고 가정).`,
        solution: M`
$b=0$이면 자명하고 $b<0$이면 짝함수 대칭이므로 $b>0$이라 하자. 꼭짓점이 $-R,\ R,\ R+ib,\ -R+ib$인 직사각형 경계 $\Gamma_R$ 위에서 전해석함수 $e^{-z^2}$의 적분은 Cauchy 정리에 의해 $0$이다:
$$0=\int_{-R}^{R}e^{-x^2}\,dx + \int_0^b e^{-(R+iy)^2}i\,dy - \int_{-R}^{R}e^{-(x+ib)^2}\,dx - \int_0^b e^{-(-R+iy)^2}i\,dy.$$
세로 변 $z=\pm R+iy$ ($0\le y\le b$)에서는 $|e^{-(\pm R+iy)^2}|=e^{-R^2+y^2}\le e^{b^2-R^2}$이므로 ML-부등식으로 각 세로 변 적분의 크기는 $b e^{b^2-R^2}\to 0$ ($R\to\infty$).
따라서 $R\to\infty$ 극한을 취하면
$$\int_{-\infty}^\infty e^{-(x+ib)^2}\,dx = \int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt\pi.$$
좌변을 전개하면 $e^{-(x+ib)^2}=e^{b^2}e^{-x^2}(\cos(2bx)-i\sin(2bx))$이고, 허수부는 홀함수이므로 적분이 $0$이다. 양변에 $e^{-b^2}$을 곱하면
$$\int_{-\infty}^\infty e^{-x^2}\cos(2bx)\,dx = \sqrt\pi\,e^{-b^2}.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`실수부가 위로 유계인 전해석함수는 상수`,
        problem: M`전해석함수 $f$가 어떤 실수 $M$에 대해 모든 $z\in\mathbb C$에서 $\operatorname{Re}f(z)\le M$을 만족하면 $f$는 상수임을 증명하여라.`,
        hint: M`보조 전해석함수 $g(z)=e^{f(z)}$의 절댓값을 계산해 보자.`,
        solution: M`
$g(z)=e^{f(z)}$라 두면 $f$와 지수함수의 합성이므로 $g$는 전해석함수이다.
모든 $z\in\mathbb C$에 대해
$$|g(z)|=\left|e^{f(z)}\right|=e^{\operatorname{Re}f(z)}\le e^M.$$
따라서 $g$는 유계인 전해석함수이므로 Liouville 정리에 의해 상수 $c$이다.
그러면 $g'(z)=f'(z)e^{f(z)}=0$이고, 모든 $z$에서 $e^{f(z)}\ne 0$이므로 $f'(z)=0$ ($\forall z\in\mathbb C$).
따라서 $f$는 상수함수다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`해석함수열의 콤팩트 균등극한 (Weierstrass 정리)`,
        problem: M`열린집합 $\Omega$ 위의 해석함수열 $\{f_n\}$이 $\Omega$의 모든 콤팩트 부분집합 위에서 $f$로 균등수렴하면, $f$는 $\Omega$에서 해석적이고 임의의 $k\ge 1$에 대해 $f_n^{(k)}\to f^{(k)}$도 콤팩트 부분집합마다 균등수렴함을 Morera 정리와 Cauchy 공식으로 증명하여라.`,
        solution: M`
콤팩트 집합마다 균등수렴하므로 $f$는 $\Omega$에서 연속이다. $\Omega$ 안의 임의의 닫힌 삼각형 $T$는 콤팩트이므로 $\partial T$ 위에서 $f_n\to f$가 균등수렴하고, 따라서 극한과 적분을 교환할 수 있다:
$$\oint_{\partial T}f(z)\,dz = \lim_{n\to\infty}\oint_{\partial T}f_n(z)\,dz = 0.$$
Morera 정리에 의해 $f\in\mathcal O(\Omega)$다.

이제 콤팩트 집합 $K\subset\Omega$에 대해 $d=\operatorname{dist}(K,\partial\Omega)>0$이라 하고 $r=d/2$로 두자. $K_r=\bigcup_{z\in K}\overline{D(z,r)}\subset\Omega$ 역시 콤팩트이므로 $M_n=\sup_{\zeta\in K_r}|f_n(\zeta)-f(\zeta)|\to 0$이다.
임의의 $z\in K$에 대해 $f_n-f$의 원 $|\zeta-z|=r$ 위 Cauchy 부등식을 적용하면
$$\left|f_n^{(k)}(z)-f^{(k)}(z)\right|\le \frac{k!\,M_n}{r^k}\xrightarrow{n\to\infty} 0.$$
우변은 $z\in K$에 무관하므로 $f_n^{(k)}\to f^{(k)}$가 $K$ 위에서 균등수렴한다.`,
      },
      {
        difficulty: 3,
        title: M`Cauchy형 적분으로 정의된 함수의 도함수와 외부 값`,
        problem: M`$|z|\ne 2$인 복소수 $z$에 대해 $F(z)=\displaystyle\oint_{|\zeta|=2}\frac{3\zeta^2+7\zeta+1}{\zeta-z}\,d\zeta$ (반시계방향)라 정의할 때, $F(1)$, $F'(1)$, $F''(1)$과 $|z|>2$일 때의 $F(z)$를 구하여라.`,
        answer: M`$F(1)=22\pi i$, $F'(1)=26\pi i$, $F''(1)=12\pi i$, $|z|>2$이면 $F(z)=0$`,
        solution: M`
$g(\zeta)=3\zeta^2+7\zeta+1$은 전해석함수다.
$|z|<2$일 때는 Cauchy 적분공식에 의해 $F(z)=2\pi i\,g(z)=2\pi i(3z^2+7z+1)$이다.
따라서
- $F(1)=2\pi i(3+7+1)=22\pi i$,
- $F'(z)=2\pi i(6z+7) \implies F'(1)=26\pi i$,
- $F''(z)=12\pi i \implies F''(1)=12\pi i$.
반면 $|z|>2$일 때는 $\zeta\mapsto \dfrac{3\zeta^2+7\zeta+1}{\zeta-z}$가 원판 $|\zeta|\le 2$ 근방에서 특이점 없이 해석적이므로 Cauchy 정리에 의해 $F(z)=0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`비상수 전해석함수의 치역은 복소평면에서 조밀하다`,
        problem: M`비상수 전해석함수 $f$의 치역 $f(\mathbb C)$는 $\mathbb C$에서 조밀함을 증명하여라.`,
        hint: M`만약 $w_0\in\mathbb C$와 $r>0$이 존재해 모든 $z\in\mathbb C$에서 $|f(z)-w_0|\ge r$이라면, $g(z)=\frac{1}{f(z)-w_0}$를 생각해 보자.`,
        solution: M`
치역 $f(\mathbb C)$가 조밀하지 않다고 가정하자. 그러면 어떤 $w_0\in\mathbb C$와 $r>0$이 존재하여 모든 $z\in\mathbb C$에 대해 $|f(z)-w_0|\ge r$이다.
이때 $g(z)=\dfrac{1}{f(z)-w_0}$는 분모가 $0$이 되지 않으므로 전해석함수이고, 모든 $z\in\mathbb C$에서
$$|g(z)|=\frac{1}{|f(z)-w_0|}\le \frac{1}{r}$$
로 유계다.
Liouville 정리에 의해 $g$는 상수이고, 따라서 $f(z)=w_0+1/g(z)$도 상수여야 하는데 이는 $f$가 비상수라는 가정에 모순이다.
그러므로 $f(\mathbb C)$는 $\mathbb C$에서 조밀하다. (참고: 실제로 Picard의 소정리에 따르면 비상수 전해석함수는 많아야 단 한 점만 제외하고 모든 복소값을 취한다.)`,
      },
    ],
  },

  // ==================================================================
  // 3. 멱급수 전개, 항등정리와 최대절댓값 원리
  // ==================================================================
  {
    id: 'u-cpx-local',
    title: '멱급수 전개, 항등정리와 최대절댓값 원리',
    summary: '해석함수의 Taylor 급수 전개, 영점의 고립성과 항등정리, 열린사상정리, 최대절댓값 원리, Schwarz 보조정리.',
    easy: M`실수 함수 중에는 $e^{-1/x^2}$처럼 무한번 미분가능해도 Taylor 급수가 원래 함수와 다른 경우가 있다. 복소해석학에서는 이런 병리적 현상이 아예 존재하지 않는다.

- **해석적 = 국소적으로 멱급수:** 원판 $D(z_0,R)$에서 한 번만 복소미분가능해도 그 원판 전체에서 Taylor 급수로 완벽히 전개된다. 수렴반지름은 가장 가까운 특이점까지의 거리다.
- **항등정리(경직성):** 두 해석함수가 아주 작은 선분이나 수열 $1/n\to 0$ 위에서만 같아도, 연결된 영역 **전체에서 완전히 똑같다**. 해석함수는 DNA 조각 하나만 봐도 전체가 결정되는 극도로 경직된 객체다.
- **최대절댓값 원리와 Schwarz 보조정리:** 해석함수의 절댓값 $|f(z)|$ 그래프에는 산봉우리(내부 극댓값)가 없다. 최댓값은 항상 경계에서만 나온다. 이 원리를 단위열린원판의 자기사상에 적용하면 거리를 수축시키는 강력한 기하적 제약(Schwarz 보조정리)이 된다.`,
    concept: M`
**멱급수와 Cauchy-Hadamard 공식.** 복소 멱급수 $\sum_{n=0}^\infty a_n(z-z_0)^n$의 수렴반지름 $R\in[0,\infty]$는
$$\frac{1}{R}=\limsup_{n\to\infty}|a_n|^{1/n}$$
로 주어진다. 급수는 $|z-z_0|<R$에서 절대수렴하고 모든 닫힌 부분원판 $|z-z_0|\le r<R$에서 균등수렴하며, $|z-z_0|<R$에서 해석적이고 항별미분이 가능하다.

**Taylor 급수 전개 정리.** $f$가 원판 $D(z_0,R)$에서 해석적이면 모든 $z\in D(z_0,R)$에 대해
$$f(z)=\sum_{n=0}^\infty a_n(z-z_0)^n,\qquad a_n=\frac{f^{(n)}(z_0)}{n!}=\frac{1}{2\pi i}\oint_{|\zeta-z_0|=r}\frac{f(\zeta)}{(\zeta-z_0)^{n+1}}\,d\zeta\quad (0<r<R)$$
이 성립한다. 즉 복소해석학에서 **복소미분가능(holomorphic)**과 **국소 멱급수 전개가능(analytic)**은 완전히 동치다.

**영점의 고립성과 항등정리(Identity Theorem).** 연결열린집합 $\Omega$에서 해석적인 $f$가 항등적으로 $0$이 아니면, $f$의 영점 $z_0$는 유한한 **중복도(차수)** $m\ge 1$를 가져 $f(z)=(z-z_0)^m g(z)$ ($g(z_0)\ne 0$, $g$ 해석)로 인수분해된다. 따라서 영점들은 모두 **고립점**이다.
- **항등정리:** 연결열린집합 $\Omega$에서 해석적인 $f,g$의 일치집합 $\{z\in\Omega:f(z)=g(z)\}$이 $\Omega$ 안에 **극한점(집적점)**을 가지면, $\Omega$ 전체에서 $f\equiv g$이다.

**열린사상정리(Open Mapping Theorem)와 최대절댓값 원리.**
- **열린사상정리:** 연결열린집합 $\Omega$에서 비상수 해석함수 $f$는 임의의 열린집합 $U\subseteq\Omega$를 열린집합 $f(U)$로 보낸다. (기하적으로 $f(z)-w_0\approx c(z-z_0)^k$처럼 국소적으로 $k$-대-$1$ 덮개사상으로 작용한다.)
- **최대절댓값 원리(Maximum Modulus Principle):** 연결열린집합 $\Omega$에서 비상수 해석함수 $f$는 $\Omega$ 내부에서 $|f|$의 국소 최댓값을 갖지 않는다. 특히 유계영역 $\Omega$에서 $f\in\mathcal O(\Omega)\cap C(\overline\Omega)$이면
$$\max_{z\in\overline\Omega}|f(z)| = \max_{z\in\partial\Omega}|f(z)|.$$
- **최소절댓값 원리:** $f$가 비상수이고 $\Omega$에 영점이 없으면 $|f|$는 $\Omega$ 내부에서 국소 최솟값을 갖지 않는다.

**Schwarz 보조정리(Schwarz Lemma).** 단위열린원판 $\mathbb D=\{|z|<1\}$에서 해석적인 $f:\mathbb D\to\mathbb D$가 $f(0)=0$을 만족하면,
1. 모든 $z\in\mathbb D$에서 $|f(z)|\le |z|$이고 $|f'(0)|\le 1$이다.
2. 어떤 $z_0\in\mathbb D\setminus\{0\}$에서 $|f(z_0)|=|z_0|$이거나 $|f'(0)|=1$이면, 상수 $\alpha\in\mathbb R$가 존재하여 모든 $z\in\mathbb D$에서 $f(z)=e^{i\alpha}z$ (회전)이다.

> 주의: 항등정리에서 극한점은 반드시 **정의역 $\Omega$ 내부**에 있어야 한다. 예를 들어 $\sin(\pi/z)=0$은 $z_n=1/n\to 0$에서 영점을 갖지만 극한점 $0$은 정의역 $\mathbb C\setminus\{0\}$에 속하지 않으므로 모순이 아니다.
`,
    proofs: [
      {
        title: '해석함수의 Taylor 급수 전개 정리',
        statement: M`$f$가 $D(z_0,R)$에서 해석적이면 모든 $z\in D(z_0,R)$에 대해 $f(z)=\displaystyle\sum_{n=0}^\infty \frac{f^{(n)}(z_0)}{n!}(z-z_0)^n$으로 수렴한다.`,
        proof: M`
$z\in D(z_0,R)$을 고정하고 $|z-z_0|<r<R$인 $r$을 잡자. $C_r:|\zeta-z_0|=r$ 위에서 Cauchy 적분공식을 쓰면
$$f(z)=\frac{1}{2\pi i}\oint_{C_r}\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$
핵 $\dfrac{1}{\zeta-z}$을 기하급수로 전개하자: $\zeta\in C_r$에 대해 $q=\dfrac{|z-z_0|}{r}<1$이므로
$$\frac{1}{\zeta-z}=\frac{1}{(\zeta-z_0)-(z-z_0)}=\frac{1}{\zeta-z_0}\cdot\frac{1}{1-\frac{z-z_0}{\zeta-z_0}}=\sum_{n=0}^\infty \frac{(z-z_0)^n}{(\zeta-z_0)^{n+1}}.$$
$|f(\zeta)|\le M$ ($\zeta\in C_r$)이라 두면 일반항의 크기가 $\dfrac{M}{r}q^n$ 이하이므로, Weierstrass M-판정법에 의해 이 급수는 $\zeta\in C_r$ 위에서 **균등수렴**한다.
따라서 적분과 무한합의 순서를 바꿀 수 있고, Cauchy 고계도함수 공식을 적용하면
$$f(z)=\sum_{n=0}^\infty \left(\frac{1}{2\pi i}\oint_{C_r}\frac{f(\zeta)}{(\zeta-z_0)^{n+1}}\,d\zeta\right)(z-z_0)^n = \sum_{n=0}^\infty \frac{f^{(n)}(z_0)}{n!}(z-z_0)^n.$$`,
      },
      {
        title: '영점의 고립성과 항등정리 (Identity Theorem)',
        statement: M`연결열린집합 $\Omega$에서 해석적인 $f$의 영점집합 $Z(f)=\{z\in\Omega:f(z)=0\}$이 $\Omega$ 안에 극한점을 가지면, $\Omega$ 전체에서 $f\equiv 0$이다.`,
        proof: M`
집합 $U=\{z\in\Omega: f^{(n)}(z)=0\ \text{for all } n\ge 0\}$을 정의하자.
1. **$U$는 $\Omega$에서 열린집합이다:** $z_0\in U$이면 $D(z_0,r)\subset\Omega$ 위에서 $f$의 Taylor 급수 계수가 모두 $0$이므로 $D(z_0,r)$ 전체에서 $f\equiv 0$, 곧 $D(z_0,r)\subset U$다.
2. **$U$는 $\Omega$에서 닫힌집합이다:** $U=\bigcap_{n=0}^\infty (f^{(n)})^{-1}(\{0\})$이고 각 $f^{(n)}$이 연속이므로 닫힌집합들의 교집합으로서 $\Omega$에서 상대적으로 닫혀 있다.
3. **$U\ne\emptyset$이다:** $z^*\in\Omega$가 $Z(f)$의 극한점이라 하자. 연속성에 의해 $f(z^*)=0$이다. 만약 $z^*\notin U$라면 $a_m=\frac{f^{(m)}(z^*)}{m!}\ne 0$인 최소 정수 $m\ge 1$이 존재한다. 그러면 $D(z^*,r)\subset\Omega$에서
$$f(z)=(z-z^*)^m\sum_{k=0}^\infty a_{m+k}(z-z^*)^k = (z-z^*)^m g(z),$$
여기서 $g$는 해석적이고 $g(z^*)=a_m\ne 0$이다. 연속성에 의해 작은 근방 $D(z^*,\delta)$에서 $g(z)\ne 0$이므로 $0<|z-z^*|<\delta$에서 $f(z)\ne 0$이 되어 $z^*$가 $Z(f)$의 극한점이라는 가정에 모순이다. 따라서 $z^*\in U$.

$\Omega$가 연결집합이고 공집합이 아닌 부분집합 $U$가 동시에 열리고 닫혀 있으므로 $U=\Omega$, 즉 $\Omega$ 전체에서 $f\equiv 0$이다. 두 함수 $f,g$에 대해서는 $f-g$에 적용하면 항등정리를 얻는다.`,
      },
      {
        title: '최대절댓값 원리 (Maximum Modulus Principle)',
        statement: M`연결열린집합 $\Omega$에서 해석적인 $f$에 대해 어떤 $z_0\in\Omega$에서 $|f(z)|\le |f(z_0)|$ ($\forall z\in\Omega$)가 성립하면 $f$는 상수함수다.`,
        proof: M`
$M=|f(z_0)|$라 하고 집합 $E=\{z\in\Omega:|f(z)|=M\}$을 생각하자. $z_0\in E$이므로 $E\ne\emptyset$이고, $|f|$의 연속성에 의해 $E$는 $\Omega$에서 닫힌집합이다.
이제 $E$가 $\Omega$에서 열린집합임을 보이자. 임의의 $w\in E$에 대해 $\overline{D(w,R)}\subset\Omega$를 잡는다.
$0<r\le R$인 임의의 $r$에 대해 평균값 성질을 쓰면
$$M=|f(w)|\le \frac{1}{2\pi}\int_0^{2\pi}|f(w+re^{i\theta})|\,d\theta \le \frac{1}{2\pi}\int_0^{2\pi}M\,d\theta = M.$$
따라서 $\int_0^{2\pi}\bigl(M-|f(w+re^{i\theta})|\bigr)\,d\theta=0$이다. 피적분함수가 음이 아닌 연속함수이므로 모든 $\theta$에서 $|f(w+re^{i\theta})|=M$이다.
$0<r\le R$이 임의이므로 원판 $D(w,R)$ 전체에서 $|f(z)|=M$, 즉 $D(w,R)\subset E$다.
따라서 $E$는 공집합이 아니면서 동시에 열리고 닫힌 집합이므로 연결성에 의해 $E=\Omega$다. 즉 $|f|$가 $\Omega$에서 상수 $M$이고, 1단원의 결과에 의해 $f$는 상수함수다.`,
      },
      {
        title: 'Schwarz 보조정리 (Schwarz Lemma)',
        statement: M`$f:\mathbb D\to\mathbb D$가 해석적이고 $f(0)=0$이면 모든 $z\in\mathbb D$에서 $|f(z)|\le |z|$ 및 $|f'(0)|\le 1$이며, 어느 하나라도 등호가 성립하면 $f(z)=e^{i\alpha}z$ ($\alpha\in\mathbb R$)이다.`,
        proof: M`
$f(0)=0$이므로 Taylor 전개 $f(z)=\sum_{n=1}^\infty a_n z^n$ ($a_1=f'(0)$)에서 보조함수
$$g(z)=\begin{cases}\dfrac{f(z)}{z} & (0<|z|<1),\\ f'(0) & (z=0)\end{cases}$$
를 정의하면 $g(z)=\sum_{n=1}^\infty a_n z^{n-1}$으로 $\mathbb D$ 전체에서 해석적이다.
임의의 $0<r<1$에 대해 원 $|z|=r$ 위에서는 $|f(z)|<1$이므로
$$|g(z)|=\frac{|f(z)|}{r}<\frac{1}{r}\qquad (|z|=r).$$
최대절댓값 원리에 의해 닫힌원판 $|z|\le r$ 전체에서 $|g(z)|\le \dfrac{1}{r}$이다.
이제 임의의 $z\in\mathbb D$를 고정하고 $r\to 1^-$ 극한을 취하면 $|g(z)|\le 1$을 얻는다.
- $z\ne 0$이면 $|f(z)|=|z||g(z)|\le |z|$,
- $z=0$이면 $|f'(0)|=|g(0)|\le 1$.

만약 어떤 $z_0\in\mathbb D\setminus\{0\}$에서 $|f(z_0)|=|z_0|$이거나 $|f'(0)|=1$이면, $g$가 $\mathbb D$의 내점($z_0$ 또는 $0$)에서 최댓값 $1$을 달성한다.
최대절댓값 원리에 의해 $g(z)\equiv c$ ($|c|=1$, 즉 $c=e^{i\alpha}$)인 상수함수이고, 따라서 $f(z)=e^{i\alpha}z$이다.`,
      },
    ],
    examples: [
      {
        title: '두 중심에서의 Taylor 급수와 수렴반지름',
        problem: M`$f(z)=\dfrac{1}{z^2-3z+2}$을 (1) $z=0$ 중심, (2) $z=3$ 중심의 Taylor 급수로 전개하고 각각의 수렴반지름을 구하여라.`,
        solution: M`
부분분수로 분해하면 $f(z)=\dfrac{1}{(z-1)(z-2)}=\dfrac{1}{z-2}-\dfrac{1}{z-1}$이며 특이점은 $z=1, 2$이다.

(1) $z=0$ 중심: 가장 가까운 특이점 $z=1$까지 거리가 $1$이므로 수렴반지름은 $R=1$이다. $|z|<1$에서
$$f(z)=-\frac{1}{2}\cdot\frac{1}{1-z/2}+\frac{1}{1-z}=\sum_{n=0}^\infty\left(1-\frac{1}{2^{n+1}}\right)z^n.$$

(2) $z=3$ 중심: $w=z-3$으로 치환하면 $z-2=1+w$, $z-1=2+w$이다. 가장 가까운 특이점 $z=2$까지 거리가 $1$이므로 $R=1$이다. $|w|<1$에서
$$f(z)=\frac{1}{1+w}-\frac{1}{2(1+w/2)}=\sum_{n=0}^\infty (-1)^n\left(1-\frac{1}{2^{n+1}}\right)(z-3)^n.$$`,
      },
      {
        title: '항등정리를 이용한 해석함수 결정과 존재성 판별',
        problem: M`단위열린원판 $\mathbb D$에서 해석적인 함수 $f$가 모든 자연수 $n\ge 2$에 대해 (1) $f(1/n)=\dfrac{1}{n^2}$을 만족하면 $f$를 구하고, (2) $f(1/n)=\dfrac{(-1)^n}{n}$을 만족하는 $f$가 존재하는지 판정하여라.`,
        solution: M`
수열 $z_n=1/n$은 $\mathbb D$ 안의 점 $0$으로 수렴하므로 집합 $\{1/n:n\ge 2\}$의 극한점 $0\in\mathbb D$가 존재한다.

(1) $g(z)=z^2$은 $\mathbb D$에서 해석적이고 모든 $n\ge 2$에 대해 $f(1/n)=1/n^2=g(1/n)$이다. 일치집합이 $\mathbb D$ 안에 극한점 $0$을 가지므로 항등정리에 의해 모든 $z\in\mathbb D$에서 $f(z)=z^2$이다.

(2) 그러한 $f\in\mathcal O(\mathbb D)$가 존재한다고 가정하자.
- 짝수 부분수열 $n=2k$에 대해 $f\left(\frac{1}{2k}\right)=\frac{1}{2k}$이므로 $g_1(z)=z$와 $\left\{\frac{1}{2k}\right\}$(극한점 $0\in\mathbb D$)에서 일치한다. 항등정리에 의해 $f(z)\equiv z$.
- 홀수 부분수열 $n=2k+1$에 대해 $f\left(\frac{1}{2k+1}\right)=-\frac{1}{2k+1}$이므로 $g_2(z)=-z$와 일치해 항등정리에 의해 $f(z)\equiv -z$.
$z\equiv -z$는 모순이므로 그러한 해석함수는 존재하지 않는다.`,
      },
      {
        title: 'Schwarz 보조정리로 비원점 영점 조건의 상계 구하기',
        problem: M`$f:\mathbb D\to\mathbb D$가 해석적이고 $f(1/2)=0$일 때, $|f(0)|$과 $|f'(1/2)|$의 최댓값을 구하여라.`,
        solution: M`
$1/2$을 $0$으로 보내는 $\mathbb D$의 자기동형사상 $\varphi(z)=\dfrac{z-1/2}{1-z/2}$와 그 역함수 $\psi(w)=\dfrac{w+1/2}{1+w/2}$을 이용하자.
합성함수 $g(w)=f(\psi(w))$는 $\mathbb D\to\mathbb D$ 해석함수이고 $g(0)=f(1/2)=0$이다.
Schwarz 보조정리에 의해 모든 $w\in\mathbb D$에서 $|g(w)|\le |w|$이고 $|g'(0)|\le 1$이다.

1. $w=-1/2$을 대입하면 $\psi(-1/2)=0$이므로 $|f(0)|=|g(-1/2)|\le \dfrac12$.
2. 연쇄법칙으로 $g'(0)=f'(1/2)\psi'(0)$. 여기서 $\psi'(w)=\dfrac{(1+w/2)-\frac12(w+1/2)}{(1+w/2)^2}=\dfrac{3/4}{(1+w/2)^2}$이므로 $\psi'(0)=\dfrac34$다.
   따라서 $\dfrac34|f'(1/2)|=|g'(0)|\le 1 \implies |f'(1/2)|\le \dfrac43$.

두 최댓값 $\frac12$과 $\frac43$은 모두 $f(z)=\varphi(z)=\dfrac{z-1/2}{1-z/2}$에서 동시에 달성된다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`Cauchy-Hadamard 공식으로 수렴반지름 구하기`,
        problem: M`다음 멱급수의 수렴반지름 $R$을 구하여라: (1) $\displaystyle\sum_{n=1}^\infty n^3 z^n$, (2) $\displaystyle\sum_{n=0}^\infty \frac{z^{2n}}{4^n}$, (3) $\displaystyle\sum_{n=0}^\infty \frac{(2n)!}{(n!)^2}z^n$.`,
        answer: M`(1) $R=1$, (2) $R=2$, (3) $R=\dfrac14$`,
        solution: M`
(1) $\lim_{n\to\infty}(n^3)^{1/n}=(\lim n^{1/n})^3=1$, 따라서 $R=1$.

(2) $z^{2n}$의 계수는 $a_{2n}=4^{-n}$이고 홀수차는 $0$이다. $\limsup_{k\to\infty}|a_k|^{1/k}=\lim_{n\to\infty}(4^{-n})^{1/(2n)}=\frac12$, 따라서 $R=2$.

(3) 비율판정법으로 $\dfrac{a_{n+1}}{a_n}=\dfrac{(2n+2)(2n+1)}{(n+1)^2}=\dfrac{2(2n+1)}{n+1}\to 4$. 따라서 $R=\dfrac14$.`,
      },
      {
        difficulty: 1,
        title: M`유리함수의 Taylor 급수 전개`,
        problem: M`$f(z)=\dfrac{z}{(z-1)(z-3)}$을 $z=0$ 중심으로 Taylor 급수 전개하고 수렴반지름을 구하여라.`,
        answer: M`$\displaystyle\sum_{n=1}^\infty \frac{3^n-1}{2\cdot 3^n}z^n$, 수렴반지름 $R=1$`,
        solution: M`
부분분수로 분해하면 $f(z)=\dfrac{-1/2}{z-1}+\dfrac{3/2}{z-3}=\dfrac{1}{2(1-z)}-\dfrac{1}{2(1-z/3)}$이다.
$|z|<1$에서 두 기하급수가 모두 수렴하므로
$$f(z)=\frac12\sum_{n=0}^\infty z^n - \frac12\sum_{n=0}^\infty \frac{z^n}{3^n}=\sum_{n=0}^\infty \frac{1-3^{-n}}{2}z^n=\sum_{n=1}^\infty \frac{3^n-1}{2\cdot 3^n}z^n.$$
가장 가까운 특이점이 $z=1$이므로 수렴반지름은 $R=1$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`항등정리로 실수 삼각항등식의 복소 확장`,
        problem: M`실수에서 성립하는 덧셈정리 $\cos(x+y)=\cos x\cos y-\sin x\sin y$가 모든 복소수 $z,w\in\mathbb C$에 대해서도 성립함을 항등정리를 두 번 적용해 증명하여라.`,
        solution: M`
**1단계:** 먼저 실수 $y\in\mathbb R$을 고정하고 전해석함수 $F_y(z)=\cos(z+y)-(\cos z\cos y-\sin z\sin y)$를 생각하자.
실축 $\mathbb R\subset\mathbb C$은 극한점을 가지며 $F_y(x)=0$ ($\forall x\in\mathbb R$)이므로, 항등정리에 의해 모든 $z\in\mathbb C$에서 $F_y(z)=0$이다.

**2단계:** 이제 임의의 복소수 $z\in\mathbb C$를 고정하고 전해석함수 $G_z(w)=\cos(z+w)-(\cos z\cos w-\sin z\sin w)$를 생각하자.
1단계에 의해 모든 실수 $w=y\in\mathbb R$에서 $G_z(y)=0$이다. 다시 항등정리를 적용하면 모든 $w\in\mathbb C$에서 $G_z(w)=0$이다.
따라서 모든 $z,w\in\mathbb C$에서 $\cos(z+w)=\cos z\cos w-\sin z\sin w$가 성립한다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`닫힌원판 위의 최대절댓값과 달성점`,
        problem: M`닫힌원판 $\overline{\mathbb D}=\{z\in\mathbb C:|z|\le 1\}$에서 $f(z)=z^2+2z+3$의 $|f(z)|$ 최댓값과 그 최댓값을 달성하는 모든 점 $z$를 구하여라.`,
        answer: M`최댓값 $6$, 유일한 달성점 $z=1$`,
        solution: M`
$f$는 비상수 전해석함수이므로 최대절댓값 원리에 의해 최댓값은 경계 $|z|=1$에서만 달성된다.
$|z|=1$에서 삼각부등식을 쓰면
$$|f(z)|=|z^2+2z+3|\le |z|^2+2|z|+3=1+2+3=6.$$
$z=1$에서 $f(1)=6$이므로 최댓값은 $6$이다.
등호가 성립하려면 세 복소수 $z^2,\ 2z,\ 3$이 모두 같은 방향(양의 실수배)이어야 한다. $3>0$이므로 $2z>0$이고 $|z|=1$이므로 $z=1$이 유일한 달성점이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`최소절댓값 원리 (Minimum Modulus Principle)`,
        problem: M`연결열린집합 $\Omega$에서 비상수 해석함수 $f$가 모든 $z\in\Omega$에서 $f(z)\ne 0$을 만족하면, $|f|$는 $\Omega$ 내부에서 국소 최솟값을 갖지 않음을 증명하여라.`,
        solution: M`
$f$가 $\Omega$에서 영점을 갖지 않으므로 $g(z)=\dfrac{1}{f(z)}$ 역시 $\Omega$에서 비상수 해석함수이다.
만약 $z_0\in\Omega$에서 $|f|$가 국소 최솟값을 갖는다면(즉 어떤 원판 $D(z_0,r)\subset\Omega$에서 $|f(z)|\ge |f(z_0)|>0$), 그 원판에서
$$|g(z)|=\frac{1}{|f(z)|}\le \frac{1}{|f(z_0)|}=|g(z_0)|$$
가 되어 $g$가 내점 $z_0$에서 국소 최댓값을 갖는다.
최대절댓값 원리에 의해 $g$는 $D(z_0,r)$에서 상수이고 항등정리에 의해 $\Omega$ 전체에서 상수여야 하므로, $f=1/g$가 비상수라는 가정에 모순이다.`,
      },
      {
        difficulty: 2,
        title: M`항등정리와 존재성 판별 (수열 조건)`,
        problem: M`단위열린원판 $\mathbb D$에서 해석적인 함수 $f$가 모든 $n\ge 2$에 대해 다음 조건을 만족할 때, 그러한 $f$가 존재하는지 판정하고 존재하면 유일하게 구하여라: (1) $f\left(\dfrac{1}{n}\right)=\dfrac{1}{n+1}$, (2) $f\left(\dfrac{1}{n}\right)=\dfrac{(-1)^n}{n^2}$.`,
        answer: M`(1) 존재함, $f(z)=\dfrac{z}{1+z}$, (2) 존재하지 않음`,
        solution: M`
(1) $z=1/n$일 때 $\dfrac{1}{n+1}=\dfrac{1/n}{1+1/n}=\dfrac{z}{1+z}$이다. 함수 $g(z)=\dfrac{z}{1+z}$는 $z=-1\notin\mathbb D$이므로 $\mathbb D$에서 해석적이다. $f$와 $g$가 극한점 $0\in\mathbb D$를 갖는 집합 $\{1/n\}$ 위에서 일치하므로 항등정리에 의해 $f(z)=\dfrac{z}{1+z}$가 유일한 해다.

(2) 그러한 $f\in\mathcal O(\mathbb D)$가 존재한다면 짝수 $n=2k$에서 $f(1/2k)=(1/2k)^2$이므로 항등정리로 $f(z)\equiv z^2$, 홀수 $n=2k+1$에서는 $f(1/(2k+1))=-(1/(2k+1))^2$이므로 항등정리로 $f(z)\equiv -z^2$가 되어 모순이다. 따라서 존재하지 않는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`열린사상정리 (Open Mapping Theorem)의 초등 증명`,
        problem: M`연결열린집합 $\Omega$에서 비상수 해석함수 $f$가 임의의 열린집합 $U\subseteq\Omega$를 열린집합 $f(U)$로 보냄을 최소절댓값 원리를 이용해 증명하여라.`,
        hint: M`$w_0=f(z_0)$에 대해 $f(z)-w_0$가 경계 $\partial D(z_0,r)$에서 $0$이 되지 않는 작은 원판을 잡고, $\delta=\min_{\partial D}|f(z)-w_0|>0$에 대해 $|w-w_0|<\delta/2$인 $w$마다 $|f(z)-w|$의 최솟값을 분석하자.`,
        solution: M`
임의의 $z_0\in U$에 대해 $w_0=f(z_0)$이라 하자. $w_0$의 열린근방이 $f(U)$에 포함됨을 보이면 충분하다.
$f$는 비상수이므로 $f(z)-w_0$의 영점은 고립되어 있다. 따라서 $\overline{D(z_0,r)}\subset U$인 작은 반지름 $r>0$을 잡아 $0<|z-z_0|\le r$에서 $f(z)\ne w_0$이 되게 할 수 있다.
경계 $\partial D(z_0,r)$은 콤팩트하므로 $\delta=\min_{|z-z_0|=r}|f(z)-w_0|>0$이다.

이제 $|w-w_0|<\dfrac{\delta}{2}$인 임의의 $w\in\mathbb C$를 택하자. 함수 $h(z)=f(z)-w$에 대해:
- 중심 $z_0$에서는 $|h(z_0)|=|w_0-w|<\dfrac{\delta}{2}$,
- 경계 $|z-z_0|=r$에서는 역삼각부등식으로 $|h(z)|=|(f(z)-w_0)-(w-w_0)|\ge \delta-\dfrac{\delta}{2}=\dfrac{\delta}{2}$.
따라서 연속함수 $|h(z)|$의 $\overline{D(z_0,r)}$ 위 최솟값은 경계에서 나올 수 없고 반드시 내점 $z_1\in D(z_0,r)$에서 달성된다.
만약 $h$가 $D(z_0,r)$에 영점을 갖지 않는다면 최소절댓값 원리에 모순이므로, 어떤 $z^*\in D(z_0,r)\subset U$에서 $h(z^*)=0$, 즉 $f(z^*)=w$다.
따라서 $D(w_0,\delta/2)\subset f(U)$이며, $f(U)$는 열린집합이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`고차 영점 조건을 갖는 Schwarz 보조정리 변형`,
        problem: M`$f:\mathbb D\to\mathbb C$가 해석적이고 모든 $z\in\mathbb D$에서 $|f(z)|\le M$이며 $f(0)=f'(0)=0$이면, 모든 $z\in\mathbb D$에서 $|f(z)|\le M|z|^2$이고 $|f''(0)|\le 2M$임을 증명하고 등호 조건을 구하여라.`,
        solution: M`
$f(0)=f'(0)=0$이므로 Taylor 전개 $f(z)=\sum_{n=2}^\infty a_n z^n$ ($a_2=\frac12 f''(0)$)에서 $g(z)=f(z)/z^2$ ($z\ne 0$), $g(0)=f''(0)/2$는 $\mathbb D$ 전체에서 해석적이다.
임의의 $0<r<1$에 대해 $|z|=r$에서 $|g(z)|=\dfrac{|f(z)|}{r^2}\le \dfrac{M}{r^2}$이므로 최대절댓값 원리에 의해 $|z|\le r$에서 $|g(z)|\le \dfrac{M}{r^2}$이다.
$r\to 1^-$를 취하면 모든 $z\in\mathbb D$에서 $|g(z)|\le M$이다.
따라서 $|f(z)|\le M|z|^2$이고, $z=0$에서 $\left|\dfrac{f''(0)}{2}\right|\le M \implies |f''(0)|\le 2M$이다.
어느 하나라도 등호가 성립하면 $|g|$가 내점에서 최댓값 $M$을 가지므로 $g(z)\equiv Me^{i\alpha}$, 즉 $f(z)=Me^{i\alpha}z^2$ ($\alpha\in\mathbb R$)이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Schwarz-Pick 보조정리`,
        problem: M`$f:\mathbb D\to\mathbb D$가 해석적이면 모든 $z,w\in\mathbb D$에 대해 $\left|\dfrac{f(z)-f(w)}{1-\overline{f(w)}f(z)}\right|\le \left|\dfrac{z-w}{1-\bar w z}\right|$이고 $\dfrac{|f'(z)|}{1-|f(z)|^2}\le \dfrac{1}{1-|z|^2}$임을 증명하여라.`,
        hint: M`임의의 $a\in\mathbb D$에 대해 $\varphi_a(\zeta)=\frac{\zeta-a}{1-\bar a\zeta}$가 $\mathbb D$를 $\mathbb D$로 전단사 사상함을 확인하고, $g=\varphi_{f(w)}\circ f\circ\varphi_w^{-1}$에 Schwarz 보조정리를 적용하자.`,
        solution: M`
임의의 $a\in\mathbb D$에 대해 $\varphi_a(\zeta)=\dfrac{\zeta-a}{1-\bar a\zeta}$라 두자. $|\zeta|=1$일 때 $|1-\bar a\zeta|=|\bar\zeta-\bar a|=|\zeta-a|$이므로 $|\varphi_a(\zeta)|=1$이고, 최대절댓값 원리에 의해 $\varphi_a:\mathbb D\to\mathbb D$는 해석적이며 역함수는 $\varphi_a^{-1}=\varphi_{-a}$다.
이제 $w\in\mathbb D$를 고정하고 $a=w$, $b=f(w)\in\mathbb D$라 둔 뒤
$$g(\zeta)=(\varphi_b\circ f\circ \varphi_{-a})(\zeta)$$
를 정의하면 $g:\mathbb D\to\mathbb D$는 해석적이고 $g(0)=\varphi_b(f(a))=\varphi_b(b)=0$이다.
Schwarz 보조정리에 의해 모든 $\zeta\in\mathbb D$에서 $|g(\zeta)|\le |\zeta|$이다.
$\zeta=\varphi_a(z)$를 대입하면 $\varphi_{-a}(\zeta)=z$이므로
$$\left|\frac{f(z)-f(w)}{1-\overline{f(w)}f(z)}\right|=|\varphi_b(f(z))|=|g(\varphi_a(z))|\le |\varphi_a(z)|=\left|\frac{z-w}{1-\bar w z}\right|.$$
양변을 $|z-w|$로 나눈 뒤 $z\to w$ 극한을 취하면
$$\frac{|f'(w)|}{1-|f(w)|^2}\le \frac{1}{1-|w|^2}.$$
(이는 해석함수 $f:\mathbb D\to\mathbb D$가 푸앵카레 쌍곡거리 $ds=\frac{2|dz|}{1-|z|^2}$를 절대 늘리지 않음을 뜻한다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Hadamard 삼원 정리 (Three-Circles Theorem)`,
        problem: M`닫힌 환형영역 $0<r_1\le |z|\le r_2$에서 연속이고 내부에서 해석적인 $f$에 대해 $M(r)=\max_{|z|=r}|f(z)|$라 할 때, 모든 $r\in[r_1,r_2]$에 대해 $\log M(r)$이 $\log r$의 볼록함수, 즉 $M(r)^{\log(r_2/r_1)}\le M(r_1)^{\log(r_2/r)}M(r_2)^{\log(r/r_1)}$임을 증명하여라.`,
        hint: M`실수 $\alpha$를 적절히 택해 $z^\alpha f(z)$ (엄밀히는 $|z|^\alpha|f(z)|$, 또는 유리수 $\alpha=p/q$에 대해 $z^p f(z)^q$)에 최대절댓값 원리를 적용하자.`,
        solution: M`
$f\equiv 0$이면 자명하므로 $M(r_1), M(r_2)>0$이라 하자.
먼저 임의의 유리수 $\alpha=p/q$ ($p\in\mathbb Z,\ q\in\mathbb N$)에 대해 함수 $h(z)=z^p f(z)^q$는 환형영역에서 일가 해석함수이고 경계까지 연속이다.
최대절댓값 원리를 $h$에 적용하면 $r_1\le |z|=r\le r_2$에서
$$r^p |f(z)|^q = |h(z)| \le \max\bigl(r_1^p M(r_1)^q,\ r_2^p M(r_2)^q\bigr).$$
$q$제곱근을 취하고 $|z|=r$ 위에서 최댓값을 취하면
$$r^\alpha M(r) \le \max\bigl(r_1^\alpha M(r_1),\ r_2^\alpha M(r_2)\bigr).$$
유리수가 $\mathbb R$에서 조밀하고 양변이 $\alpha$의 연속함수이므로, 이 부등식은 모든 실수 $\alpha\in\mathbb R$에 대해 성립한다.
이제 $r_1^\alpha M(r_1)=r_2^\alpha M(r_2)$가 되도록 $\alpha=-\dfrac{\log(M(r_2)/M(r_1))}{\log(r_2/r_1)}$을 택하면
$$M(r)\le \left(\frac{r_1}{r}\right)^\alpha M(r_1) \implies \log M(r)\le \frac{\log(r_2/r)}{\log(r_2/r_1)}\log M(r_1) + \frac{\log(r/r_1)}{\log(r_2/r_1)}\log M(r_2).$$
양변에 $\log(r_2/r_1)>0$을 곱하고 지수를 취하면 Hadamard 삼원 정리를 얻는다.`,
      },
      {
        difficulty: 3,
        title: M`영점의 중복도와 해석적 확장의 고계도함수`,
        problem: M`(1) $f(z)=e^{z^2}-1-z^2$의 $z=0$에서의 영점의 차수 $m$과 $\frac{f^{(m)}(0)}{m!}$을 구하여라. (2) $g(z)=\dfrac{\sin z-z}{z^3}$ ($z\ne 0$)을 $z=0$에서 해석적으로 확장했을 때 $g(0)$과 $g''(0)$을 구하여라.`,
        answer: M`(1) $m=4$, 계수 $\dfrac12$, (2) $g(0)=-\dfrac16$, $g''(0)=\dfrac{1}{60}$`,
        solution: M`
(1) $e^w=\sum_{k=0}^\infty \frac{w^k}{k!}$에 $w=z^2$을 대입하면
$$f(z)=\left(1+z^2+\frac{z^4}{2!}+\frac{z^6}{3!}+\cdots\right)-1-z^2=\frac{1}{2}z^4+\frac{1}{6}z^6+\cdots.$$
따라서 영점의 차수는 $m=4$이고 $z^4$의 계수 $\frac{f^{(4)}(0)}{4!}=\dfrac12$이다.

(2) $\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\frac{z^7}{7!}+\cdots$이므로 $z\ne 0$에서
$$g(z)=\frac{-z^3/6+z^5/120-z^7/5040+\cdots}{z^3}=-\frac{1}{6}+\frac{1}{120}z^2-\frac{1}{5040}z^4+\cdots.$$
우변 멱급수는 $\mathbb C$ 전체에서 수렴하므로 $g(0)=-\dfrac16$으로 정의하면 전해석함수이고, $z^2$ 계수가 $\dfrac{g''(0)}{2!}=\dfrac{1}{120}$이므로 $g''(0)=\dfrac{1}{60}$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`다항식의 원판 외부 성장 부등식`,
        problem: M`차수가 $n$인 다항식 $P(z)$가 $|z|\le 1$에서 $|P(z)|\le M$을 만족하면, 모든 $|z|\ge 1$에 대해 $|P(z)|\le M|z|^n$임을 최대절댓값 원리로 증명하여라.`,
        hint: M`보조함수 $Q(z)=z^n P(1/z)$가 다항식임을 관찰하자.`,
        solution: M`
$P(z)=a_0+a_1z+\cdots+a_nz^n$에 대해 보조함수
$$Q(z)=z^n P(1/z)=a_0z^n+a_1z^{n-1}+\cdots+a_n$$
을 정의하면 $Q$는 다항식(전해석함수)이다.
단위원 $|z|=1$ 위에서는 $|1/z|=1$이고 $|z|^n=1$이므로
$$|Q(z)|=|z|^n|P(1/z)|=|P(1/z)|\le M.$$
최대절댓값 원리를 단위닫힌원판 $|z|\le 1$ 위의 $Q$에 적용하면, 모든 $|w|\le 1$에 대해 $|Q(w)|\le M$이다.
이제 임의의 $|z|\ge 1$에 대해 $w=1/z$ ($|w|\le 1$)를 대입하면
$$\frac{|P(z)|}{|z|^n}=|w|^n|P(1/w)|=|Q(w)|\le M \implies |P(z)|\le M|z|^n.$$`,
      },
    ],
  },

  // ==================================================================
  // 4. Laurent 급수와 고립특이점의 분류
  // ==================================================================
  {
    id: 'u-cpx-laurent',
    title: 'Laurent 급수와 고립특이점의 분류',
    summary: '환형영역의 Laurent 급수 전개와 계수 공식, 고립특이점의 세 가지 분류, Riemann 제거가능 특이점 정리, Casorati-Weierstrass 정리, 무한원점 특이점과 유리함수.',
    easy: M`Taylor 급수는 함수가 원판 전체에서 매끈할 때만 쓸 수 있다. 만약 원판 한가운데에 **구멍(특이점)**이 뚫려 있다면? 음수 거듭제곱 $(z-z_0)^{-1},(z-z_0)^{-2},\dots$까지 허용한 **Laurent 급수**가 그 구멍의 정체를 완벽히 해부한다.

- **주부(Principal Part)로 보는 3가지 운명:** 음수항이 아예 없으면 가짜 특이점(**제거가능**), 음수항이 유한 개면 매끈하게 무한대로 폭발하는 **극점(pole)**, 음수항이 무한히 많으면 감당 불가로 미친 듯이 날뛰는 **본질적 특이점**이다.
- **Riemann 제거가능 특이점 정리:** 구멍 주위에서 함수가 폭발하지 않고 유계이기만 해도, 구멍을 한 점 메워서 완벽한 해석함수로 고칠 수 있다.
- **Casorati-Weierstrass 정리:** 본질적 특이점($e^{1/z}$ 등)은 아무리 작은 바늘구멍 근방만 들여다봐도 복소평면 전체의 거의 모든 값에 임의로 가까이 다가간다.`,
    concept: M`
**Laurent 급수 전개 정리.** 환형영역 $A=\{z\in\mathbb C:r<|z-z_0|<R\}$ ($0\le r<R\le\infty$)에서 해석적인 함수 $f$는 유일한 **Laurent 급수**
$$f(z)=\sum_{n=-\infty}^{\infty} a_n(z-z_0)^n = \underbrace{\sum_{n=0}^{\infty} a_n(z-z_0)^n}_{\text{해석부 (analytic part)}} + \underbrace{\sum_{n=1}^{\infty} \frac{a_{-n}}{(z-z_0)^n}}_{\text{주부 (principal part)}}$$
로 전개되며, 임의의 $r<\rho<R$에 대해 계수는 다음 적분공식으로 주어진다:
$$a_n = \frac{1}{2\pi i}\oint_{|\zeta-z_0|=\rho}\frac{f(\zeta)}{(\zeta-z_0)^{n+1}}\,d\zeta\qquad (n\in\mathbb Z).$$
급수는 임의의 닫힌 부분환형영역 $r<r_1\le |z-z_0|\le R_1<R$에서 절대균등수렴한다.

**고립특이점(Isolated Singularity)의 분류.** $f$가 구멍난 원판 $D'(z_0,R)=\{0<|z-z_0|<R\}$에서 해석적일 때 $z_0$를 $f$의 고립특이점이라 한다. $D'(z_0,R)$에서의 Laurent 급수 주부 $\sum_{n=1}^\infty a_{-n}(z-z_0)^{-n}$에 따라 정확히 세 가지로 분류된다:

| 분류 | Laurent 급수 조건 | 극한 $\lim_{z\to z_0}f(z)$ 거동 | 대표 예시 ($z_0=0$) |
| :--- | :--- | :--- | :--- |
| **제거가능 특이점** | $a_{-n}=0$ ($\forall n\ge 1$) | 유한 극한 존재 (유계) | $\dfrac{\sin z}{z}$ |
| **$m$차 극점(Pole)** | $a_{-m}\ne 0$, $a_{-k}=0$ ($\forall k>m$) | $\lim_{z\to z_0}\lvert f(z)\rvert = \infty$ | $\dfrac{1}{z^m}$ |
| **본질적 특이점** | $a_{-n}\ne 0$인 $n\ge 1$이 무한히 많음 | 극한 없음 (상이 $\mathbb C$에서 조밀) | $e^{1/z}$ |

**핵심 특성화 정리들.**
- **Riemann 제거가능 특이점 정리:** $f\in\mathcal O(D'(z_0,R))$가 $z_0$ 근방에서 유계(더 약하게는 $\lim_{z\to z_0}(z-z_0)f(z)=0$)이면 $z_0$는 제거가능 특이점이다.
- **극점의 특성화:** $z_0$가 $f$의 $m$차 극점 $\iff$ $f(z)=\frac{h(z)}{(z-z_0)^m}$ ($h$는 $z_0$ 근방 해석, $h(z_0)\ne 0$) $\iff$ $1/f$가 $z_0$에서 $m$차 영점을 가진다. 또한 $\lim_{z\to z_0}|f(z)|=\infty \iff z_0$는 극점이다.
- **Casorati-Weierstrass 정리:** $z_0$가 본질적 특이점이면 임의의 $r>0$에 대해 $f(D'(z_0,r))$은 $\mathbb C$에서 조밀하다. (더 강한 **Picard 대정리**: 많아야 한 점만 제외하고 모든 복소값을 무한히 많이 취한다.)

**무한원점 특이점과 유리형 함수.** $f$가 $\{|z|>R\}$에서 해석적일 때, $f$의 $z=\infty$에서의 특이점 유형은 $g(w)=f(1/w)$의 $w=0$에서의 특이점 유형으로 정의한다.
- 열린집합 $\Omega$에서 고립된 극점 외에는 모두 해석적인 함수를 **유리형(meromorphic) 함수**라 한다.
- **리만구면의 유리형 함수:** 확장복소평면 $\widehat{\mathbb C}$ 전체에서 유리형인 함수는 **유리함수 $P(z)/Q(z)$뿐**이다.

> 주의: $\frac{1}{\sin(1/z)}$의 $z=0$처럼 극점 수열 $z_k=\frac{1}{k\pi}\to 0$이 몰려 있는 점은 **비고립(non-isolated) 특이점**이며, 위 3가지 분류(및 Laurent 전개)의 대상이 아니다.
`,
    proofs: [
      {
        title: 'Laurent 급수 전개 정리',
        statement: M`$f$가 환형영역 $A=\{r<|z-z_0|<R\}$에서 해석적이면 $f(z)=\displaystyle\sum_{n=-\infty}^\infty a_n(z-z_0)^n$이고 $a_n=\dfrac{1}{2\pi i}\displaystyle\oint_{|\zeta-z_0|=\rho}\frac{f(\zeta)}{(\zeta-z_0)^{n+1}}\,d\zeta$ ($r<\rho<R$)이다.`,
        proof: M`
일반성을 잃지 않고 $z_0=0$이라 하자. 임의의 $z\in A$를 고정하고 $r<r_1<|z|<R_1<R$인 $r_1, R_1$을 잡는다.
두 동심원 $C_{R_1}$(반시계)과 $C_{r_1}$(반시계) 사이의 환형영역에서 $z$ 주위에 작은 원을 뚫고 Cauchy 정리를 적용하면
$$f(z)=\frac{1}{2\pi i}\oint_{C_{R_1}}\frac{f(\zeta)}{\zeta-z}\,d\zeta - \frac{1}{2\pi i}\oint_{C_{r_1}}\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$

1. **바깥 원 $C_{R_1}$ ($|z|/|\zeta|=|z|/R_1<1$):** Taylor 전개와 똑같이
$$\frac{1}{\zeta-z}=\sum_{n=0}^\infty \frac{z^n}{\zeta^{n+1}}$$
이 $C_{R_1}$ 위에서 균등수렴하므로 첫째 항은 $\sum_{n=0}^\infty a_n z^n$, $a_n=\frac{1}{2\pi i}\oint_{C_{R_1}}\frac{f(\zeta)}{\zeta^{n+1}}\,d\zeta$다.

2. **안쪽 원 $C_{r_1}$ ($|\zeta|/|z|=r_1/|z|<1$):**
$$-\frac{1}{\zeta-z}=\frac{1}{z-\zeta}=\frac{1}{z}\cdot\frac{1}{1-\zeta/z}=\sum_{k=1}^\infty \frac{\zeta^{k-1}}{z^k}$$
이 $C_{r_1}$ 위에서 균등수렴하므로 둘째 항은 $\sum_{k=1}^\infty a_{-k} z^{-k}$, 여기서 $n=-k$라 두면
$$a_{-k}=\frac{1}{2\pi i}\oint_{C_{r_1}}f(\zeta)\zeta^{k-1}\,d\zeta=\frac{1}{2\pi i}\oint_{C_{r_1}}\frac{f(\zeta)}{\zeta^{n+1}}\,d\zeta.$$

마지막으로 피적분함수 $\frac{f(\zeta)}{\zeta^{n+1}}$이 환형영역 $A$ 전체에서 해석적이므로, Cauchy 정리에 의해 적분경로 $C_{R_1}, C_{r_1}$을 임의의 동심원 $C_\rho$ ($r<\rho<R$)로 바꿔도 모든 $a_n$ ($n\in\mathbb Z$)의 값이 동일하다.`,
      },
      {
        title: 'Riemann 제거가능 특이점 정리',
        statement: M`$f$가 $D'(z_0,R)$에서 해석적이고 $\displaystyle\lim_{z\to z_0}(z-z_0)f(z)=0$ (특히 $f$가 $z_0$ 근방에서 유계)이면 $z_0$는 $f$의 제거가능 특이점이다.`,
        proof: M`
보조함수 $g:D(z_0,R)\to\mathbb C$를
$$g(z)=\begin{cases}(z-z_0)^2 f(z) & (z\ne z_0),\\ 0 & (z=z_0)\end{cases}$$
로 정의하자. $g$는 $D'(z_0,R)$에서 명백히 해석적이다. $z=z_0$에서의 미분계수를 정의대로 계산하면
$$g'(z_0)=\lim_{z\to z_0}\frac{(z-z_0)^2 f(z)-0}{z-z_0}=\lim_{z\to z_0}(z-z_0)f(z)=0.$$
따라서 $g$는 $D(z_0,R)$ **전체에서 해석적**이며 $g(z_0)=g'(z_0)=0$이다.
$g$의 Taylor 전개는 $n=2$부터 시작한다:
$$g(z)=\sum_{n=2}^\infty c_n(z-z_0)^n = (z-z_0)^2\sum_{k=0}^\infty c_{k+2}(z-z_0)^k.$$
$z\ne z_0$에서 양변을 $(z-z_0)^2$으로 나누면 $f(z)=\sum_{k=0}^\infty c_{k+2}(z-z_0)^k$이다.
따라서 $f(z_0)=c_2$로 정의하면 $f$는 $D(z_0,R)$ 전체에서 해석적으로 확장되며 $z_0$는 제거가능 특이점이다. (Laurent 계수 공식을 써서 $|a_{-n}|\le \rho^n\sup_{|\zeta-z_0|=\rho}|f(\zeta)|\to 0$으로 증명할 수도 있다.)`,
      },
      {
        title: '극점의 극한 특성화',
        statement: M`$f\in\mathcal O(D'(z_0,R))$에 대해 $z_0$가 $f$의 극점일 필요충분조건은 $\displaystyle\lim_{z\to z_0}|f(z)|=\infty$인 것이다.`,
        proof: M`
**($\Rightarrow$)** $z_0$가 $m$차 극점($m\ge 1$)이면 $f(z)=\dfrac{h(z)}{(z-z_0)^m}$으로 쓸 수 있으며, $h$는 $z_0$ 근방에서 해석적이고 $h(z_0)=a_{-m}\ne 0$이다.
$z\to z_0$일 때 $|h(z)|\to |a_{-m}|>0$이고 $|z-z_0|^m\to 0^+$이므로 $|f(z)|=\dfrac{|h(z)|}{|z-z_0|^m}\to\infty$이다.

**($\Leftarrow$)** $\lim_{z\to z_0}|f(z)|=\infty$라 하자. 그러면 충분히 작은 $r\in(0,R)$이 존재하여 $0<|z-z_0|<r$에서 $|f(z)|>1$이다.
따라서 $g(z)=\dfrac{1}{f(z)}$는 $D'(z_0,r)$에서 해석적이고 $|g(z)|<1$로 유계다.
Riemann 제거가능 특이점 정리에 의해 $g$는 $D(z_0,r)$ 전체에서 해석적으로 확장되며 $g(z_0)=\lim_{z\to z_0}\frac{1}{f(z)}=0$이다.
$g\not\equiv 0$이므로 $z_0$는 $g$의 유한 차수 $m\ge 1$ 영점이다. 즉 $g(z)=(z-z_0)^m \tilde g(z)$ ($\tilde g$ 해석, $\tilde g(z_0)\ne 0$).
역수를 취하면 $f(z)=\dfrac{1/\tilde g(z)}{(z-z_0)^m}$이고 $h=1/\tilde g$는 $z_0$ 근방에서 해석적이며 $h(z_0)\ne 0$이므로 $z_0$는 $f$의 $m$차 극점이다.`,
      },
      {
        title: 'Casorati-Weierstrass 정리',
        statement: M`$z_0$가 $f\in\mathcal O(D'(z_0,R))$의 본질적 특이점이면 임의의 $0<r<R$에 대해 $f(D'(z_0,r))$은 $\mathbb C$에서 조밀하다.`,
        proof: M`
결론을 부정하여 어떤 $r\in(0,R)$, $w_0\in\mathbb C$, $\varepsilon>0$이 존재해 모든 $z\in D'(z_0,r)$에서 $|f(z)-w_0|\ge \varepsilon$이라 가정하자.
그러면 보조함수
$$g(z)=\frac{1}{f(z)-w_0}$$
는 $D'(z_0,r)$에서 해석적이고 $|g(z)|\le \dfrac{1}{\varepsilon}$로 유계다.
Riemann 제거가능 특이점 정리에 의해 $g$는 $z_0$에서 해석적으로 확장된다.
이제 $g(z_0)$의 값에 따라 두 경우로 나뉜다:
1. $g(z_0)\ne 0$이면 $f(z)=w_0+\dfrac{1}{g(z)}$는 $z_0$ 근방에서 유한 극한 $w_0+1/g(z_0)$을 가지므로 $z_0$는 **제거가능 특이점**이다.
2. $g(z_0)=0$이면 ($g\not\equiv 0$이므로) $z_0$는 $g$의 유한 차수 $m\ge 1$ 영점이고, 따라서 $\lim_{z\to z_0}|f(z)|=\lim_{z\to z_0}|w_0+1/g(z)|=\infty$이므로 $z_0$는 **$m$차 극점**이다.

어느 경우든 $z_0$가 본질적 특이점이라는 가정에 모순이다. 따라서 $f(D'(z_0,r))$은 $\mathbb C$에서 조밀하다.`,
      },
    ],
    examples: [
      {
        title: '환형영역에 따라 달라지는 Laurent 급수 전개',
        problem: M`$f(z)=\dfrac{1}{(z-1)(z-2)}$을 다음 네 영역에서 각각 Laurent 급수로 전개하여라: (1) $|z|<1$, (2) $1<|z|<2$, (3) $|z|>2$, (4) $0<|z-1|<1$.`,
        solution: M`
부분분수로 $f(z)=\dfrac{1}{z-2}-\dfrac{1}{z-1}$이다.

(1) $|z|<1$ (Taylor 급수): $\left|\frac{z}{2}\right|<1,\ |z|<1$이므로
$$f(z)=-\frac12\cdot\frac{1}{1-z/2}+\frac{1}{1-z}=\sum_{n=0}^\infty\left(1-\frac{1}{2^{n+1}}\right)z^n.$$

(2) $1<|z|<2$: $\left|\frac{z}{2}\right|<1$이고 $\left|\frac{1}{z}\right|<1$이므로
$$f(z)=-\frac12\cdot\frac{1}{1-z/2}-\frac{1}{z}\cdot\frac{1}{1-1/z}=-\sum_{n=0}^\infty \frac{z^n}{2^{n+1}}-\sum_{k=1}^\infty \frac{1}{z^k}.$$

(3) $|z|>2$: $\left|\frac{2}{z}\right|<1$이고 $\left|\frac{1}{z}\right|<1$이므로
$$f(z)=\frac{1}{z}\cdot\frac{1}{1-2/z}-\frac{1}{z}\cdot\frac{1}{1-1/z}=\sum_{k=1}^\infty \frac{2^{k-1}-1}{z^k}=\sum_{k=2}^\infty \frac{2^{k-1}-1}{z^k}.$$

(4) $0<|z-1|<1$: $w=z-1$이라 두면 $z-2=w-1=-(1-w)$이고 $|w|<1$이므로
$$f(z)=-\frac{1}{1-w}-\frac{1}{w}=-\frac{1}{z-1}-\sum_{n=0}^\infty (z-1)^n.$$`,
      },
      {
        title: '고립특이점과 비고립특이점의 판별',
        problem: M`다음 함수들의 $z=0$에서의 특이점을 분류하여라: (1) $\dfrac{\sin z}{z}$, (2) $\dfrac{1-\cos z}{z^4}$, (3) $e^{1/z}$, (4) $\dfrac{1}{\sin(1/z)}$.`,
        solution: M`
(1) $\dfrac{\sin z}{z}=1-\dfrac{z^2}{3!}+\dfrac{z^4}{5!}-\cdots$: 주부가 없으므로 **제거가능 특이점**이다.

(2) $1-\cos z=\dfrac{z^2}{2!}-\dfrac{z^4}{4!}+\cdots$이므로 $\dfrac{1-\cos z}{z^4}=\dfrac{1}{2z^2}-\dfrac{1}{24}+\dfrac{z^2}{720}-\cdots$. 최고 음수차항이 $z^{-2}$이므로 **2차 극점**이다.

(3) $e^{1/z}=\sum_{n=0}^\infty \dfrac{1}{n!\,z^n}$: 음수차항이 무한히 많으므로 **본질적 특이점**이다.

(4) $\sin(1/z)=0 \iff z=\dfrac{1}{k\pi}$ ($k\in\mathbb Z\setminus\{0\}$). 극점 수열 $z_k=\dfrac{1}{k\pi}$이 $z=0$으로 수렴하므로, $z=0$의 어떤 구멍난 근방에서도 해석적이지 않다. 따라서 $z=0$은 **비고립 특이점**이다.`,
      },
      {
        title: '무한원점에서의 특이점 분류',
        problem: M`$e^z$, $z^3+2z$, $\dfrac{z^2+1}{z^3-1}$의 $z=\infty$에서의 특이점을 각각 분류하여라.`,
        solution: M`
$g(w)=f(1/w)$의 $w=0$에서의 특이점을 조사한다.
1. $f(z)=e^z \implies g(w)=e^{1/w}$: $w=0$이 본질적 특이점이므로 $z=\infty$는 **본질적 특이점**이다.
2. $f(z)=z^3+2z \implies g(w)=\dfrac{1}{w^3}+\dfrac{2}{w}$: $w=0$이 3차 극점이므로 $z=\infty$는 **3차 극점**이다.
3. $f(z)=\dfrac{z^2+1}{z^3-1} \implies g(w)=\dfrac{w^{-2}+1}{w^{-3}-1}=\dfrac{w+w^3}{1-w^3}$: $w=0$에서 $g(0)=0$으로 해석적이므로 $z=\infty$는 **제거가능 특이점**(심지어 영점)이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 Laurent 급수 전개`,
        problem: M`다음 함수를 주어진 영역에서 Laurent 급수로 전개하여라: (1) $z^2 e^{1/z}$ ($|z|>0$), (2) $\dfrac{1}{z(z+2)}$ ($0<|z|<2$ 및 $|z|>2$).`,
        answer: M`(1) $z^2+z+\dfrac12+\displaystyle\sum_{k=1}^\infty \frac{1}{(k+2)!\,z^k}$, (2) $0<|z|<2$: $\displaystyle\sum_{n=0}^\infty \frac{(-1)^n}{2^{n+1}}z^{n-1}$, $|z|>2$: $\displaystyle\sum_{k=2}^\infty \frac{(-2)^{k-2}}{z^k}$`,
        solution: M`
(1) $z^2 e^{1/z}=z^2\sum_{m=0}^\infty \frac{1}{m!\,z^m}=z^2+z+\frac12+\sum_{k=1}^\infty \frac{1}{(k+2)!\,z^k}$ ($m=k+2$).

(2) $0<|z|<2$에서는 $\left|\frac{z}{2}\right|<1$이므로
$$\frac{1}{z(z+2)}=\frac{1}{2z}\cdot\frac{1}{1+z/2}=\frac{1}{2z}\sum_{n=0}^\infty (-1)^n\frac{z^n}{2^n}=\sum_{n=0}^\infty \frac{(-1)^n}{2^{n+1}}z^{n-1}.$$
$|z|>2$에서는 $\left|\frac{2}{z}\right|<1$이므로
$$\frac{1}{z(z+2)}=\frac{1}{z^2}\cdot\frac{1}{1+2/z}=\frac{1}{z^2}\sum_{m=0}^\infty (-1)^m\frac{2^m}{z^m}=\sum_{k=2}^\infty \frac{(-2)^{k-2}}{z^k}.$$`,
      },
      {
        difficulty: 1,
        title: M`고립특이점의 분류와 극점 차수`,
        problem: M`다음 각 함수의 유한 복소평면 내 모든 특이점을 찾고 분류(극점이면 차수까지)하여라: (1) $\dfrac{e^z-1}{z^3}$, (2) $\dfrac{z-\sin z}{z^3}$, (3) $z\sin\dfrac1z$, (4) $\dfrac{1}{(z^2+1)^2}$.`,
        answer: M`(1) $z=0$: 2차 극점, (2) $z=0$: 제거가능, (3) $z=0$: 본질적, (4) $z=\pm i$: 각각 2차 극점`,
        solution: M`
(1) $e^z-1=z+\frac{z^2}{2}+\cdots$이므로 $\dfrac{e^z-1}{z^3}=\dfrac{1}{z^2}+\dfrac{1}{2z}+\dfrac{1}{6}+\cdots$. $z=0$은 **2차 극점**.

(2) $z-\sin z=\frac{z^3}{6}-\frac{z^5}{120}+\cdots$이므로 $\dfrac{z-\sin z}{z^3}=\dfrac{1}{6}-\dfrac{z^2}{120}+\cdots$. $z=0$은 **제거가능 특이점**.

(3) $z\sin\frac1z=z\left(\frac1z-\frac{1}{3!z^3}+\frac{1}{5!z^5}-\cdots\right)=1-\frac{1}{6z^2}+\frac{1}{120z^4}-\cdots$. 음수차항이 무한히 많으므로 $z=0$은 **본질적 특이점**.

(4) $(z^2+1)^2=(z-i)^2(z+i)^2$이므로 $z=i$와 $z=-i$는 각각 **2차 극점**이다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`Laurent 계수 공식과 베셀(Bessel) 함수 적분표현`,
        problem: M`고정된 $w\in\mathbb C$에 대해 $f(z)=\exp\left(\dfrac{w}{2}\left(z-\dfrac{1}{z}\right)\right)=\displaystyle\sum_{n=-\infty}^\infty J_n(w)z^n$ ($z\ne 0$)으로 $n$차 베셀함수 $J_n(w)$를 정의할 때, Laurent 계수 공식을 이용해 $J_n(w)=\dfrac{1}{\pi}\displaystyle\int_0^\pi \cos(n\theta-w\sin\theta)\,d\theta$임을 증명하여라.`,
        solution: M`
단위원 $|\zeta|=1$ 위에서 Laurent 계수 공식을 적용하고 $\zeta=e^{i\theta}$ ($-\pi\le\theta\le\pi$, $d\zeta=ie^{i\theta}\,d\theta$)로 매개화하자.
$\zeta-\zeta^{-1}=e^{i\theta}-e^{-i\theta}=2i\sin\theta$이므로
$$J_n(w)=\frac{1}{2\pi i}\oint_{|\zeta|=1}\frac{e^{\frac{w}{2}(\zeta-\zeta^{-1})}}{\zeta^{n+1}}\,d\zeta = \frac{1}{2\pi}\int_{-\pi}^{\pi} e^{iw\sin\theta - in\theta}\,d\theta.$$
$e^{-i(n\theta-w\sin\theta)}=\cos(n\theta-w\sin\theta)-i\sin(n\theta-w\sin\theta)$에서, $\sin(n\theta-w\sin\theta)$는 $\theta$의 홀함수이므로 $[-\pi,\pi]$ 위 적분이 $0$이고 $\cos(n\theta-w\sin\theta)$는 짝함수이다. 따라서
$$J_n(w)=\frac{1}{2\pi}\int_{-\pi}^\pi \cos(n\theta-w\sin\theta)\,d\theta = \frac{1}{\pi}\int_0^\pi \cos(n\theta-w\sin\theta)\,d\theta.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`Laurent 급수의 유일성`,
        problem: M`환형영역 $A=\{r<|z-z_0|<R\}$에서 급수 $\displaystyle\sum_{n=-\infty}^\infty c_n(z-z_0)^n$이 $f(z)$로 수렴(부분환형영역마다 균등수렴)하면, 모든 $k\in\mathbb Z$에 대해 $c_k=\dfrac{1}{2\pi i}\displaystyle\oint_{|\zeta-z_0|=\rho}\frac{f(\zeta)}{(\zeta-z_0)^{k+1}}\,d\zeta$ ($r<\rho<R$)임을 증명하여라.`,
        solution: M`
임의의 $k\in\mathbb Z$와 $r<\rho<R$을 고정하자. 원 $C_\rho:|\zeta-z_0|=\rho$ 위에서 급수 $\sum_{n=-\infty}^\infty c_n(\zeta-z_0)^n$이 $f(\zeta)$로 균등수렴하고 $(\zeta-z_0)^{-(k+1)}$은 유계이므로, 양변에 $(\zeta-z_0)^{-(k+1)}$을 곱한 급수도 $C_\rho$ 위에서 균등수렴한다.
따라서 항별적분이 가능하다:
$$\frac{1}{2\pi i}\oint_{C_\rho}\frac{f(\zeta)}{(\zeta-z_0)^{k+1}}\,d\zeta = \sum_{n=-\infty}^\infty c_n\cdot\frac{1}{2\pi i}\oint_{C_\rho}(\zeta-z_0)^{n-k-1}\,d\zeta.$$
그런데 $\frac{1}{2\pi i}\oint_{C_\rho}(\zeta-z_0)^{m}\,d\zeta$는 $m=-1$일 때만 $1$이고 나머지 정수에서는 $0$이다. 즉 $n=k$인 항만 살아남아 우변은 $c_k$가 된다. 따라서 계수는 유일하다.`,
      },
      {
        difficulty: 2,
        title: M`중심이 이동된 환형영역에서의 Laurent 전개`,
        problem: M`$f(z)=\dfrac{1}{z(z-1)(z-2)}$을 $z=1$ 중심으로 (1) $0<|z-1|<1$, (2) $|z-1|>1$ 두 영역에서 각각 Laurent 급수로 전개하여라.`,
        answer: M`(1) $-\dfrac{1}{z-1}-\displaystyle\sum_{n=0}^\infty (z-1)^{2n+1}$, (2) $\displaystyle\sum_{n=1}^\infty \frac{1}{(z-1)^{2n+1}}$`,
        solution: M`
$w=z-1$로 치환하면 $z=w+1$, $z-2=w-1$이므로
$$f(z)=\frac{1}{w(w^2-1)}=-\frac{1}{w}+\frac{w}{w^2-1}.$$
(1) $0<|w|<1$: $\dfrac{w}{w^2-1}=-\dfrac{w}{1-w^2}=-\sum_{n=0}^\infty w^{2n+1}$. 따라서
$$f(z)=-\frac{1}{z-1}-\sum_{n=0}^\infty (z-1)^{2n+1}.$$

(2) $|w|>1$: $\dfrac{w}{w^2-1}=\dfrac{1}{w}\cdot\dfrac{1}{1-w^{-2}}=\sum_{n=0}^\infty \dfrac{1}{w^{2n+1}}=\dfrac{1}{w}+\sum_{n=1}^\infty \dfrac{1}{w^{2n+1}}$.
앞의 $-\dfrac{1}{w}$과 상쇄되므로
$$f(z)=\sum_{n=1}^\infty \frac{1}{(z-1)^{2n+1}}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`무한원점에서 극점을 갖는 전해석함수는 다항식뿐`,
        problem: M`전해석함수 $f$가 $z=\infty$에서 (1) 제거가능 특이점을 가지면 상수이고, (2) $m$차 극점을 가지면 차수 $m$인 다항식이며, (3) 다항식이 아닌 전해석함수(초월 전해석함수)는 반드시 $z=\infty$에서 본질적 특이점을 가짐을 증명하여라.`,
        solution: M`
$f(z)=\sum_{n=0}^\infty a_n z^n$은 $\mathbb C$ 전체에서 수렴하는 Taylor 급수다. $w=1/z$로 두면 $0<|w|<\infty$에서
$$g(w)=f(1/w)=\sum_{n=0}^\infty \frac{a_n}{w^n}$$
이 $g$의 $w=0$ 중심의 Laurent 급수다(계수 유일성).
- (1) $z=\infty$가 제거가능 특이점 $\iff$ $g$의 주부가 $0$ $\iff$ 모든 $n\ge 1$에서 $a_n=0$ $\iff$ $f(z)\equiv a_0$ (상수).
- (2) $z=\infty$가 $m$차 극점 $\iff$ $a_m\ne 0$이고 모든 $n>m$에서 $a_n=0$ $\iff$ $f(z)=\sum_{n=0}^m a_n z^n$ ($m$차 다항식).
- (3) 위 두 경우에 속하지 않으면 $a_n\ne 0$인 $n$이 무한히 많으므로 $g$의 주부에 무한히 많은 비영항이 존재하고, 따라서 $z=\infty$는 본질적 특이점이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`리만구면 위의 유리형 함수는 유리함수뿐이다`,
        problem: M`확장복소평면 $\widehat{\mathbb C}=\mathbb C\cup\{\infty\}$ 전체에서 유리형(meromorphic)인 함수 $f$는 반드시 유리함수 $P(z)/Q(z)$임을 증명하여라.`,
        hint: M`$\widehat{\mathbb C}$가 콤팩트하므로 극점은 유한 개뿐이다. 각 유한 극점의 주부를 빼면 남는 함수가 전해석함수이고 $\infty$에서 극점 이하임을 보이자.`,
        solution: M`
$f$의 극점은 고립점이므로, 콤팩트 공간 $\widehat{\mathbb C}$ 위에서 극점의 개수는 유한하다(무한히 많다면 집적점이 존재해 비고립 특이점이 되어 모순).
유한 복소평면 $\mathbb C$에 있는 $f$의 극점들을 $z_1,\dots,z_k$라 하고, 각 $z_j$에서의 Laurent 급수 주부를 $P_j\left(\frac{1}{z-z_j}\right)$라 하자(유한 합이므로 유리함수다).
또한 $z=\infty$가 극점이면 $f(1/w)$의 $w=0$에서의 주부 $P_\infty(1/w)=P_\infty(z)$는 $z$에 대한 다항식이다($\infty$가 제거가능이면 $P_\infty=0$).

이제 보조함수
$$h(z)=f(z)-\sum_{j=1}^k P_j\left(\frac{1}{z-z_j}\right)-P_\infty(z)$$
를 정의하자.
- 각 $z_j$에서 주부가 정확히 상쇄되므로 $h$는 제거가능 특이점만 가지며, 따라서 $\mathbb C$ 전체에서 **전해석함수**로 확장된다.
- $z\to\infty$일 때 각 $P_j\left(\frac{1}{z-z_j}\right)\to 0$이고 $f(z)-P_\infty(z)$는 $z=\infty$에서 유계이므로 $h$는 $\mathbb C$ 전체에서 유계다.

Liouville 정리에 의해 $h(z)\equiv c$ (상수)이다. 따라서
$$f(z)=c+P_\infty(z)+\sum_{j=1}^k P_j\left(\frac{1}{z-z_j}\right)$$
로 유리함수들의 유한합, 즉 유리함수이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`본질적 특이점 근방에서의 무한히 많은 해 구성`,
        problem: M`임의의 $w\in\mathbb C\setminus\{0\}$과 임의의 $\delta>0$에 대해, 구멍난 원판 $0<|z|<\delta$ 안에 방정식 $e^{1/z}=w$의 해가 무한히 많이 존재함을 직접 해를 구해 보여라. (참고: 제외되는 값은 오직 $w=0$ 하나뿐이다.)`,
        solution: M`
$w=re^{i\theta}$ ($r=|w|>0$, $\theta\in(-\pi,\pi]$)라 쓰자. $e^{1/z}=w$의 모든 해는
$$\frac{1}{z}=\ln r + i(\theta+2k\pi)\qquad (k\in\mathbb Z)$$
이므로 $z_k = \dfrac{1}{\ln r + i(\theta+2k\pi)}$이다.
이때
$$|z_k|=\frac{1}{\sqrt{(\ln r)^2+(\theta+2k\pi)^2}}\xrightarrow{|k|\to\infty} 0.$$
따라서 충분히 큰 모든 정수 $|k|\ge K$에 대해 $0<|z_k|<\delta$가 되어, 구멍난 원판 $D'(0,\delta)$ 안에 서로 다른 해가 무한히 많이 존재한다. (Picard 대정리의 대표적 사례다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`본질적 특이점과 극점의 지수함수 합성`,
        problem: M`$f\in\mathcal O(D'(z_0,R))$가 $z_0$에서 (1) 극점을 가지거나, (2) 본질적 특이점을 가지면, $e^{f(z)}$는 $z_0$에서 반드시 **본질적 특이점**을 가짐을 증명하여라.`,
        hint: M`(1) $f(z)\approx c/(z-z_0)^m$에서 실수부가 $+\infty$로 가는 방향과 $-\infty$로 가는 방향을 잡자. (2) Casorati-Weierstrass 정리로 $e^{f(z)}$의 상이 조밀함을 보이자.`,
        solution: M`
(1) $z_0$가 $f$의 $m$차 극점이라 하자. 그러면 $f(z)=\dfrac{h(z)}{(z-z_0)^m}$ ($h(z_0)=re^{i\alpha}\ne 0$, $r>0$).
$z=z_0+\rho e^{i\theta}$ ($\rho\to 0^+$)로 접근하면
$$f(z)=\frac{re^{i\alpha}+o(1)}{\rho^m e^{im\theta}}=\frac{r}{\rho^m}e^{i(\alpha-m\theta)}+o(\rho^{-m}).$$
- 방향 $\theta_1=\alpha/m$을 따라가면 $\operatorname{Re}f(z)\sim +\dfrac{r}{\rho^m}\to +\infty$이므로 $|e^{f(z)}|=e^{\operatorname{Re}f(z)}\to\infty$.
- 방향 $\theta_2=(\alpha+\pi)/m$을 따라가면 $\operatorname{Re}f(z)\sim -\dfrac{r}{\rho^m}\to -\infty$이므로 $|e^{f(z)}|=e^{\operatorname{Re}f(z)}\to 0$.
따라서 $\lim_{z\to z_0}|e^{f(z)}|$가 유한하지도 않고 $\infty$도 아니므로, $z_0$는 제거가능 특이점도 극점도 아니다. 곧 **본질적 특이점**이다.

(2) $z_0$가 $f$의 본질적 특이점이면 Casorati-Weierstrass 정리에 의해 임의의 $\delta>0$에서 $f(D'(z_0,\delta))$가 $\mathbb C$에서 조밀하다.
연속 전사 사상 $\exp:\mathbb C\to\mathbb C\setminus\{0\}$은 조밀집합을 조밀집합으로 보내므로, $e^{f(D'(z_0,\delta))}$ 역시 $\mathbb C$에서 조밀하다.
만약 $e^f$가 $z_0$에서 제거가능 특이점이나 극점을 가진다면 작은 근방의 상이 유계이거나 어떤 원판 바깥에 놓여 조밀할 수 없다. 따라서 $e^{f(z)}$의 $z_0$는 **본질적 특이점**이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`구멍난 원판에서 단사인 해석함수의 특이점`,
        problem: M`$f:D'(z_0,R)\to\mathbb C$가 단사(일대일) 해석함수이면 $z_0$는 본질적 특이점이 될 수 없고, 제거가능 특이점이거나 단순극(1차 극점)임을 증명하여라.`,
        hint: M`열린사상정리와 Casorati-Weierstrass 정리를 결합하면 본질적 특이점이 불가능함을 바로 모순으로 이끌어낼 수 있다.`,
        solution: M`
**1단계 (본질적 특이점 불가):** $z_0$가 본질적 특이점이라고 가정하자. $0<r_1<r_2<R$에 대해 두 서로소 열린집합 $U_1=D'(z_0,r_1)$과 $U_2=\{r_1<|z-z_0|<r_2\}$를 잡는다.
열린사상정리에 의해 $f(U_2)$는 공집합이 아닌 열린집합이므로 어떤 열린원판 $D(w_0,\varepsilon)\subset f(U_2)$을 포함한다.
한편 Casorati-Weierstrass 정리에 의해 $f(U_1)$은 $\mathbb C$에서 조밀하므로 $f(U_1)\cap D(w_0,\varepsilon)\ne\emptyset$이다.
따라서 $f(U_1)\cap f(U_2)\ne\emptyset$이 되어 $U_1\cap U_2=\emptyset$인 두 점에서 함숫값이 같아지므로 $f$의 단사성에 모순이다.

**2단계 (극점 차수는 최대 1):** $z_0$가 $m\ge 2$차 극점이라고 가정하자. 그러면 $g(z)=1/f(z)$는 $z_0$에서 $m$차 영점을 가지므로 작은 근방에서 $g(z)=(z-z_0)^m h(z)$ ($h(z_0)\ne 0$)이고, 해석적 $m$제곱근을 취하면 $g(z)=(\psi(z))^m$ ($\psi(z_0)=0,\ \psi'(z_0)\ne 0$)으로 쓸 수 있다.
역함수 정리에 의해 $\psi$는 $z_0$의 작은 근방을 원점 근방으로 전단사 사상하므로, 충분히 작은 $c\ne 0$에 대해 $w^m=c$의 서로 다른 $m$개의 근에 대응하는 서로 다른 $m$개의 점이 모두 같은 $g$값(따라서 같은 $f$값)을 갖는다. $m\ge 2$이면 단사성에 모순이다.
그러므로 $z_0$는 제거가능 특이점이거나 단순극이다.`,
      },
      {
        difficulty: 3,
        title: M`$\dfrac{1}{e^z-1}$의 Laurent 전개와 베르누이 수`,
        problem: M`함수 $f(z)=\dfrac{1}{e^z-1}$의 $0<|z|<2\pi$에서의 Laurent 급수에서 처음 네 개의 $0$이 아닌 항($z^{-1}, z^0, z^1, z^3$ 항)을 구하여라.`,
        answer: M`$\dfrac{1}{z}-\dfrac{1}{2}+\dfrac{z}{12}-\dfrac{z^3}{720}+\cdots$`,
        solution: M`
$e^z-1=z\left(1+\dfrac{z}{2}+\dfrac{z^2}{6}+\dfrac{z^3}{24}+\dfrac{z^4}{120}+\cdots\right)$이고 $z=0$은 단순극, 다음 가장 가까운 극점은 $z=\pm 2\pi i$이므로 $0<|z|<2\pi$에서 전개된다.
$\dfrac{z}{e^z-1}=c_0+c_1z+c_2z^2+c_3z^3+c_4z^4+\cdots$라 두고 양변에 $\left(1+\frac{z}{2}+\frac{z^2}{6}+\frac{z^3}{24}+\frac{z^4}{120}+\cdots\right)$을 곱해 계수를 비교한다:
- $z^0$: $c_0=1$.
- $z^1$: $c_1+\frac12 c_0=0 \implies c_1=-\dfrac12$.
- $z^2$: $c_2+\frac12 c_1+\frac16 c_0=0 \implies c_2=\frac14-\frac16=\dfrac{1}{12}$.
- $z^3$: $c_3+\frac12 c_2+\frac16 c_1+\frac{1}{24}c_0=0 \implies c_3=-\frac{1}{24}+\frac{1}{12}-\frac{1}{24}=0$.
- $z^4$: $c_4+\frac12 c_3+\frac16 c_2+\frac{1}{24}c_1+\frac{1}{120}c_0=0 \implies c_4=-\frac{1}{72}+\frac{1}{48}-\frac{1}{120}=\frac{-10+15-6}{720}=-\dfrac{1}{720}$.

양변을 $z$로 나누면
$$\frac{1}{e^z-1}=\frac{1}{z}-\frac{1}{2}+\frac{z}{12}-\frac{z^3}{720}+\cdots.$$
(여기서 $c_n=B_n/n!$이며 $B_n$이 베르누이 수다. 짝함수 성질 때문에 $f(z)+\frac12=\frac12\coth(z/2)$가 홀함수여서 $z^2, z^4,\dots$ 항은 모두 $0$이다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`복소평면의 자기동형사상군 $\mathrm{Aut}(\mathbb C)$ 분류`,
        problem: M`전단사 전해석함수 $f:\mathbb C\to\mathbb C$는 반드시 일차함수 $f(z)=az+b$ ($a\in\mathbb C\setminus\{0\},\ b\in\mathbb C$) 꼴임을 증명하여라.`,
        hint: M`문제 10의 결과를 $g(w)=f(1/w)$의 $w=0$에서의 특이점에 적용하자.`,
        solution: M`
$f:\mathbb C\to\mathbb C$가 전단사 전해석함수이므로 $g(w)=f(1/w)$는 $D'(0,\infty)=\mathbb C\setminus\{0\}$에서 단사 해석함수이다.
앞선 문제 10에 의해 $w=0$($z=\infty$)은 $g$의 본질적 특이점이 될 수 없고, 제거가능 특이점이거나 단순극이어야 한다.
1. $z=\infty$가 제거가능 특이점이면 문제 6에 의해 $f$는 상수함수이므로 단사성에 모순이다.
2. 따라서 $z=\infty$는 반드시 **단순극(1차 극점)**이어야 하며, 문제 6에 의해 $f$는 차수 $1$인 다항식, 즉 $f(z)=az+b$ ($a\ne 0$)이다.

역으로 모든 $az+b$ ($a\ne 0$)는 전단사 전해석함수이므로 $\mathrm{Aut}(\mathbb C)=\{az+b:a\in\mathbb C^*,\ b\in\mathbb C\}$다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 유수 정리와 정적분·편각의 원리
  // ==================================================================
  {
    id: 'u-cpx-residue',
    title: '유수 정리와 정적분·편각의 원리',
    summary: '유수 계산 공식, Cauchy 유수 정리, 실함수 정적분(유리·삼각·Jordan 보조정리·함몰경로·분지절단·급수합), 편각의 원리, Rouché 정리.',
    easy: M`Laurent 급수에서 수많은 계수 가운데 **오직 하나, $(z-z_0)^{-1}$의 계수 $a_{-1}$**만이 닫힌경로 적분에서 살아남는다. 이 마법의 숫자 $a_{-1}$을 **유수(Residue)**라 부른다.

- **Cauchy 유수 정리:** 고리 안에 특이점이 몇 개가 들어 있든, 경로적분은 "안쪽 유수들을 전부 더해 $2\pi i$를 곱한 값"으로 한 번에 끝난다.
- **실수 적분의 복소화:** 초등 역도함수가 없는 실수 정적분 $\int_{-\infty}^\infty \frac{dx}{x^4+1}$이나 $\int_0^\infty \frac{\sin x}{x}\,dx$도, 실축을 복소평면의 반원이나 열쇠구멍 경로로 닫아 유수 정리를 쓰면 놀랍도록 깔끔하게 계산된다.
- **편각의 원리와 Rouché 정리:** $\frac{f'}{f}$의 유수를 세면 영역 안의 **영점과 극점의 개수 차이**가 정확히 나온다. 개를 데리고 산책할 때 목줄 길이가 사람과 나무 사이 거리보다 짧으면 사람과 개가 나무를 도는 바퀴 수가 같다는 직관이 바로 Rouché 정리다.`,
    concept: M`
**유수(Residue)와 계산 공식.** $z_0$가 $f$의 고립특이점일 때 $D'(z_0,R)$에서의 Laurent 전개 $f(z)=\sum_{n=-\infty}^\infty a_n(z-z_0)^n$에서 $a_{-1}$을 $z_0$에서의 **유수** $\operatorname{Res}(f;z_0)$라 한다.
- **단순극 (1차 극점):** $\operatorname{Res}(f;z_0)=\lim_{z\to z_0}(z-z_0)f(z)$. 특히 $f=p/q$ ($p(z_0)\ne 0,\ q(z_0)=0,\ q'(z_0)\ne 0$)이면
$$\operatorname{Res}(f;z_0)=\frac{p(z_0)}{q'(z_0)}.$$
- **$m$차 극점:**
$$\operatorname{Res}(f;z_0)=\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\bigl[(z-z_0)^m f(z)\bigr].$$
- **무한원점 유수:** $\operatorname{Res}(f;\infty)=-\operatorname{Res}\left(\frac{1}{w^2}f\left(\frac{1}{w}\right);0\right)$. $\widehat{\mathbb C}$에서 고립특이점이 유한 개뿐이면 모든 유한 유수와 무한원점 유수의 합은 $0$이다.

**Cauchy 유수 정리(Residue Theorem).** 단순연결영역 $\Omega$에서 유한 개의 고립특이점 $z_1,\dots,z_n$을 제외하고 해석적인 $f$와, 특이점을 지나지 않는 양의 방향 단순닫힌경로 $\gamma\subset\Omega$에 대해
$$\oint_\gamma f(z)\,dz = 2\pi i \sum_{z_k\in\operatorname{int}(\gamma)}\operatorname{Res}(f;z_k).$$

**실함수 정적분과 급수합 응용 전략.**
1. **삼각함수 적분 $\int_0^{2\pi} R(\cos\theta,\sin\theta)\,d\theta$:** $z=e^{i\theta}$, $\cos\theta=\frac{z+z^{-1}}{2}$, $\sin\theta=\frac{z-z^{-1}}{2i}$, $d\theta=\frac{dz}{iz}$로 단위원 적분으로 변환.
2. **유리함수 적분 $\int_{-\infty}^\infty \frac{P(x)}{Q(x)}\,dx$:** $\deg Q\ge \deg P+2$이고 실축에 극점이 없으면 상반원 경로 $C_R$에서 적분이 $O(R^{-1})\to 0$.
3. **푸리에형 적분과 Jordan 보조정리:** $a>0$이고 상반원 $C_R$ 위에서 $\max_{z\in C_R}|f(z)|\to 0$이면
$$\lim_{R\to\infty}\int_{C_R}f(z)e^{iaz}\,dz = 0.$$
4. **함몰경로(Indentation):** 실축 위에 단순극 $x_0$가 있으면 반지름 $\varepsilon$인 작은 반원으로 우회하고, $\varepsilon\to 0^+$일 때 소반원(반시계) 적분은 $i\pi\operatorname{Res}(f;x_0)$ (시계방향이면 $-i\pi\operatorname{Res}(f;x_0)$)로 수렴하여 코시 주값(P.V.)을 얻는다.
5. **분지절단(열쇠구멍/부채꼴) 경로:** $x^\alpha$나 $\ln x$가 포함된 적분은 양의 실축(또는 음의 허수축)을 분지절단으로 두고 위·아래 경계의 차이를 이용한다.
6. **무한급수 합:** $\pi\cot(\pi z)$ (모든 정수 $n$에서 유수 $1$) 또는 $\pi\csc(\pi z)$ (유수 $(-1)^n$)를 곱해 큰 정사각형 경로에서 적분하면 $\sum f(n)$을 유수 합으로 구한다.

**편각의 원리(Argument Principle)와 Rouché 정리.**
- **편각의 원리:** $\gamma$ 위에서 영점과 극점이 없고 내부에서 유리형인 $f$의 내부 영점 총개수(중복도 포함)를 $Z$, 극점 총개수를 $P$라 하면
$$\frac{1}{2\pi i}\oint_\gamma \frac{f'(z)}{f(z)}\,dz = Z - P = \frac{1}{2\pi}\Delta_\gamma\arg f(z).$$
- **Rouché 정리:** $\gamma$와 그 내부에서 해석적인 $f,g$가 경계 $\gamma$ 위의 모든 점에서 $|g(z)|<|f(z)|$를 만족하면, $f$와 $f+g$는 $\gamma$ 내부에 **중복도를 포함해 같은 개수의 영점**을 가진다.

> 직관: Rouché 정리에서 큰 항 $f$가 "주인", 작은 항 $g$가 "목줄에 매인 강아지"다. 경계에서 $|g|<|f|$이므로 강아지가 원점을 건드리지 못해 두 함수의 회전수(영점 개수)가 같다.
`,
    proofs: [
      {
        title: M`Cauchy 유수 정리와 $m$차 극점 유수 공식`,
        statement: M`양의 방향 단순닫힌경로 $\gamma$ 내부의 고립특이점 $z_1,\dots,z_n$ 외에서 해석적인 $f$에 대해 $\displaystyle\oint_\gamma f(z)\,dz = 2\pi i\sum_{k=1}^n\operatorname{Res}(f;z_k)$이며, $z_0$가 $m$차 극점이면 $\operatorname{Res}(f;z_0)=\dfrac{1}{(m-1)!}\lim_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f(z)]$.`,
        proof: M`
각 특이점 $z_k$를 중심으로 충분히 작은 반지름 $r_k>0$의 원 $C_k:|z-z_k|=r_k$ (반시계방향)를 서로 겹치지 않고 $\gamma$ 내부에 완전히 들어가도록 잡자.
다중연결영역에서의 Cauchy 정리(보조 절단선으로 각 $C_k$를 $\gamma$에 연결)에 의해
$$\oint_\gamma f(z)\,dz = \sum_{k=1}^n \oint_{C_k} f(z)\,dz.$$
각 원 $C_k$는 $z_k$ 주위의 구멍난 원판에 속하므로 Laurent 계수 공식($n=-1$)에 의해
$$\oint_{C_k} f(z)\,dz = 2\pi i\,a_{-1}^{(k)} = 2\pi i\operatorname{Res}(f;z_k).$$
이를 모두 더하면 $\oint_\gamma f(z)\,dz = 2\pi i\sum_{k=1}^n\operatorname{Res}(f;z_k)$이다.

이제 $z_0$가 $m$차 극점이라 하자. 그러면 $D'(z_0,r)$에서
$$f(z)=\frac{a_{-m}}{(z-z_0)^m}+\cdots+\frac{a_{-1}}{z-z_0}+a_0+a_1(z-z_0)+\cdots.$$
양변에 $(z-z_0)^m$을 곱해 $h(z)=(z-z_0)^m f(z)$를 만들면 $h$는 $z_0$에서 해석적으로 확장되고
$$h(z)=a_{-m}+a_{-m+1}(z-z_0)+\cdots+a_{-1}(z-z_0)^{m-1}+a_0(z-z_0)^m+\cdots.$$
Taylor 계수 공식에 의해 $(z-z_0)^{m-1}$의 계수 $a_{-1}$은 $\dfrac{h^{(m-1)}(z_0)}{(m-1)!}=\dfrac{1}{(m-1)!}\lim_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f(z)]$이다.`,
      },
      {
        title: 'Jordan 보조정리 (Jordan Lemma)',
        statement: M`상반원 $C_R:z=Re^{i\theta}$ ($0\le\theta\le\pi$) 위에서 $M_R=\sup_{z\in C_R}|f(z)|\to 0$ ($R\to\infty$)이고 $a>0$이면 $\displaystyle\lim_{R\to\infty}\int_{C_R}f(z)e^{iaz}\,dz = 0$이다.`,
        proof: M`
$z=Re^{i\theta}$ ($0\le\theta\le\pi$)이면 $dz=iRe^{i\theta}\,d\theta$이고 $\operatorname{Im}z=R\sin\theta$이므로 $|e^{iaz}|=e^{-aR\sin\theta}$이다.
따라서
$$\left|\int_{C_R}f(z)e^{iaz}\,dz\right| \le \int_0^\pi |f(Re^{i\theta})|\,e^{-aR\sin\theta}\,R\,d\theta \le M_R R\int_0^\pi e^{-aR\sin\theta}\,d\theta.$$
$\sin(\pi-\theta)=\sin\theta$ 대칭성을 쓰면 $\int_0^\pi = 2\int_0^{\pi/2}$이다.
구간 $[0,\pi/2]$에서 $\sin\theta$는 위로 볼록(오목함수)이므로 두 끝점 $(0,0)$과 $(\pi/2,1)$을 잇는 직선 위에 놓인다. 곧 **Jordan 부등식**
$$\sin\theta \ge \frac{2}{\pi}\theta\qquad \left(0\le\theta\le\frac{\pi}{2}\right)$$
이 성립한다. 이를 지수에 대입하면
$$\left|\int_{C_R}f(z)e^{iaz}\,dz\right| \le 2M_R R\int_0^{\pi/2}e^{-\frac{2aR}{\pi}\theta}\,d\theta = 2M_R R\cdot\frac{\pi}{2aR}\left(1-e^{-aR}\right) < \frac{\pi}{a}M_R.$$
$R\to\infty$일 때 $M_R\to 0$이므로 적분은 $0$으로 수렴한다.`,
      },
      {
        title: '편각의 원리 (Argument Principle)',
        statement: M`단순닫힌경로 $\gamma$ 위에서 영점·극점이 없고 내부에서 유리형인 $f$의 내부 영점과 극점의 중복도 포함 총개수를 각각 $Z, P$라 하면 $\dfrac{1}{2\pi i}\displaystyle\oint_\gamma \frac{f'(z)}{f(z)}\,dz = Z-P$이다.`,
        proof: M`
로그도함수 $h(z)=\dfrac{f'(z)}{f(z)}$의 특이점은 오직 $f$의 영점과 극점뿐이다.
1. **$z_0$가 $f$의 $m$차 영점일 때:** $z_0$ 근방에서 $f(z)=(z-z_0)^m g(z)$ ($g$ 해석, $g(z_0)\ne 0$)로 쓸 수 있다. 미분하면
$$f'(z)=m(z-z_0)^{m-1}g(z)+(z-z_0)^m g'(z) \implies \frac{f'(z)}{f(z)}=\frac{m}{z-z_0}+\frac{g'(z)}{g(z)}.$$
$\frac{g'}{g}$는 $z_0$에서 해석적이므로 $z_0$는 $h$의 단순극이고 $\operatorname{Res}(f'/f;z_0)=+m$이다.

2. **$p_0$가 $f$의 $k$차 극점일 때:** $f(z)=(z-p_0)^{-k} g(z)$ ($g$ 해석, $g(p_0)\ne 0$)로 쓰면 동일한 계산으로
$$\frac{f'(z)}{f(z)}=\frac{-k}{z-p_0}+\frac{g'(z)}{g(z)}$$
이므로 $p_0$는 $h$의 단순극이고 $\operatorname{Res}(f'/f;p_0)=-k$이다.

이제 Cauchy 유수 정리를 $h=f'/f$에 적용하면
$$\frac{1}{2\pi i}\oint_\gamma \frac{f'(z)}{f(z)}\,dz = \sum_{\text{영점}} m_j - \sum_{\text{극점}} k_l = Z - P.$$`,
      },
      {
        title: 'Rouché 정리',
        statement: M`단순닫힌경로 $\gamma$와 그 내부에서 해석적인 $f,g$가 모든 $z\in\gamma$에서 $|g(z)|<|f(z)|$를 만족하면 $f$와 $f+g$는 $\gamma$ 내부에 같은 개수의 영점(중복도 포함)을 가진다.`,
        proof: M`
매개변수 $t\in[0,1]$에 대해 연속 변형(호모토피) 함수족
$$f_t(z)=f(z)+t g(z)$$
를 정의하자. 임의의 $t\in[0,1]$과 $z\in\gamma$에 대해 $|g(z)|<|f(z)|$이므로 역삼각부등식으로
$$|f_t(z)|\ge |f(z)|-t|g(z)|\ge |f(z)|-|g(z)|>0.$$
즉 모든 $t\in[0,1]$에 대해 $f_t$는 경계 $\gamma$ 위에서 영점을 갖지 않으며 내부에서 극점도 없다.
따라서 편각의 원리에 의해 $f_t$의 $\gamma$ 내부 영점 개수 $N(t)$는
$$N(t)=\frac{1}{2\pi i}\oint_\gamma \frac{f'(z)+tg'(z)}{f(z)+tg(z)}\,dz$$
로 주어진다.
피적분함수가 콤팩트 집합 $\gamma\times[0,1]$ 위에서 연속이므로 $N(t)$는 $[0,1]$ 위의 **연속함수**이다.
그런데 $N(t)$는 항상 **정수값**만을 취하므로, 연결구간 $[0,1]$에서 상수함수여야 한다.
따라서 $N(0)=N(1)$, 즉 $f$와 $f+g$의 내부 영점 개수는 같다.`,
      },
    ],
    examples: [
      {
        title: '유리함수 적분과 Jordan 보조정리 적용',
        problem: M`다음 두 이상적분을 유수 정리로 계산하여라: (1) $\displaystyle\int_{-\infty}^\infty \frac{dx}{x^4+1}$, (2) $\displaystyle\int_0^\infty \frac{\cos(ax)}{x^2+b^2}\,dx$ ($a,b>0$).`,
        solution: M`
(1) $f(z)=\dfrac{1}{z^4+1}$을 반지름 $R>1$인 상반원 폐경로 $\Gamma_R=[-R,R]\cup C_R$ 위에서 적분하자.
$C_R$ 위에서 $|f(z)|\le \dfrac{1}{R^4-1}$이므로 $\left|\int_{C_R}f\right|\le \dfrac{\pi R}{R^4-1}\to 0$.
상반평면의 극점은 $z_1=e^{i\pi/4}$와 $z_2=e^{i3\pi/4}$ (모두 단순극)이며, $z_k^4=-1$을 이용하면
$$\operatorname{Res}(f;z_k)=\frac{1}{4z_k^3}=\frac{z_k}{4z_k^4}=-\frac{z_k}{4}.$$
따라서
$$\int_{-\infty}^\infty \frac{dx}{x^4+1}=2\pi i\left(-\frac{e^{i\pi/4}+e^{i3\pi/4}}{4}\right)=2\pi i\left(-\frac{i\sqrt2}{4}\right)=\frac{\pi}{\sqrt2}.$$

(2) $g(z)=\dfrac{e^{iaz}}{z^2+b^2}$을 같은 상반원 경로 $\Gamma_R$ ($R>b$) 위에서 적분하자.
$C_R$ 위에서 $\left|\dfrac{1}{z^2+b^2}\right|\le \dfrac{1}{R^2-b^2}\to 0$이므로 Jordan 보조정리에 의해 $\int_{C_R}g(z)\,dz\to 0$.
상반평면의 유일한 극점은 단순극 $z=ib$이며 유수는 $\operatorname{Res}(g;ib)=\dfrac{e^{ia(ib)}}{2ib}=\dfrac{e^{-ab}}{2ib}$.
따라서 $\int_{-\infty}^\infty \frac{e^{iax}}{x^2+b^2}\,dx = 2\pi i\cdot\frac{e^{-ab}}{2ib}=\frac{\pi}{b}e^{-ab}$.
실수부를 취하고 짝함수이므로 반으로 나누면
$$\int_0^\infty \frac{\cos(ax)}{x^2+b^2}\,dx = \frac{\pi}{2b}e^{-ab}.$$`,
      },
      {
        title: '함몰경로(Indented Contour)로 디리클레 적분 계산',
        problem: M`유수 정리와 함몰경로를 이용해 디리클레 적분 $\displaystyle\int_0^\infty \frac{\sin x}{x}\,dx=\frac{\pi}{2}$를 증명하여라.`,
        solution: M`
$f(z)=\dfrac{e^{iz}}{z}$는 $z=0$에 단순극(유수 $1$)을 가진다. 원점을 반지름 $\varepsilon>0$인 상반원 $\gamma_\varepsilon$ (시계방향)으로 피하고 반지름 $R>\varepsilon$인 큰 상반원 $C_R$ (반시계방향)으로 닫은 경로 $\Gamma_{\varepsilon,R}=[-R,-\varepsilon]\cup\gamma_\varepsilon\cup[\varepsilon,R]\cup C_R$을 잡자.
$\Gamma_{\varepsilon,R}$ 내부에는 극점이 없으므로 Cauchy 정리에 의해 $\oint_{\Gamma_{\varepsilon,R}}\frac{e^{iz}}{z}\,dz=0$이다.
각 구간의 극한($\varepsilon\to 0^+,\ R\to\infty$)을 계산하면:
1. 실축 합: $\int_{-R}^{-\varepsilon}\frac{e^{ix}}{x}\,dx + \int_\varepsilon^R\frac{e^{ix}}{x}\,dx = \int_\varepsilon^R \frac{e^{ix}-e^{-ix}}{x}\,dx = 2i\int_\varepsilon^R \frac{\sin x}{x}\,dx$.
2. 큰 상반원 $C_R$: $|1/z|=1/R\to 0$이므로 Jordan 보조정리에 의해 $\int_{C_R}\frac{e^{iz}}{z}\,dz\to 0$.
3. 작은 시계방향 반원 $\gamma_\varepsilon$: $z=\varepsilon e^{i\theta}$ ($\theta:\pi\to 0$)이므로
$$\int_{\gamma_\varepsilon}\frac{e^{iz}}{z}\,dz = \int_\pi^0 \frac{1+O(\varepsilon)}{\varepsilon e^{i\theta}}\,i\varepsilon e^{i\theta}\,d\theta = -i\pi + O(\varepsilon)\xrightarrow{\varepsilon\to 0^+} -i\pi.$$

따라서 $2i\int_0^\infty \frac{\sin x}{x}\,dx - i\pi = 0 \implies \displaystyle\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$.`,
      },
      {
        title: 'Rouché 정리로 복소다항식의 영점 개수 세기',
        problem: M`방정식 $z^5+4z+1=0$의 근 중 (1) $|z|<1$에 있는 개수와 (2) $1<|z|<2$에 있는 개수를 구하여라.`,
        solution: M`
(1) 원 $|z|=1$ 위에서 $f(z)=4z$, $g(z)=z^5+1$이라 두자.
$|z|=1$이면 $|f(z)|=4$이고 $|g(z)|\le |z|^5+1=2<4=|f(z)|$이다.
Rouché 정리에 의해 $f+g=z^5+4z+1$은 $|z|<1$에서 $f(z)=4z$와 같은 개수의 영점, 즉 **1개**를 가진다. (또한 부등식이 엄격하므로 $|z|=1$ 위에는 근이 없다.)

(2) 원 $|z|=2$ 위에서 $F(z)=z^5$, $G(z)=4z+1$이라 두자.
$|z|=2$이면 $|F(z)|=32$이고 $|G(z)|\le 4(2)+1=9<32=|F(z)|$이다.
Rouché 정리에 의해 $z^5+4z+1$은 $|z|<2$에서 $z^5$과 같은 **5개**의 영점을 가진다.
따라서 환형영역 $1<|z|<2$에는 $5-1=$ **4개**의 근이 존재한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`단순극과 고차극에서의 유수 계산`,
        problem: M`다음 각 함수의 주어진 극점에서의 유수를 구하여라: (1) $\dfrac{e^z}{z(z-1)^2}$ ($z=0, 1$), (2) $\dfrac{\cos z}{z^3}$ ($z=0$), (3) $\cot z$ ($z=k\pi,\ k\in\mathbb Z$), (4) $\dfrac{1}{(z^2+1)^2}$ ($z=i$).`,
        answer: M`(1) $z=0$에서 $1$, $z=1$에서 $0$, (2) $-\dfrac12$, (3) $1$, (4) $-\dfrac{i}{4}$`,
        solution: M`
(1) $z=0$은 단순극: $\operatorname{Res}=\lim_{z\to 0}\dfrac{e^z}{(z-1)^2}=1$.
$z=1$은 2차 극점: $\operatorname{Res}=\lim_{z\to 1}\dfrac{d}{dz}\left(\dfrac{e^z}{z}\right)=\left.\dfrac{ze^z-e^z}{z^2}\right|_{z=1}=0$.

(2) $\dfrac{\cos z}{z^3}=\dfrac{1}{z^3}-\dfrac{1}{2z}+\dfrac{z}{24}-\cdots$이므로 $z^{-1}$의 계수는 $-\dfrac12$.

(3) $\cot z=\dfrac{\cos z}{\sin z}$는 $z=k\pi$에서 단순극이므로 $\operatorname{Res}(\cot z;k\pi)=\dfrac{\cos(k\pi)}{(\sin z)'|_{z=k\pi}}=\dfrac{\cos(k\pi)}{\cos(k\pi)}=1$.

(4) $z=i$는 2차 극점이므로
$$\operatorname{Res}=\lim_{z\to i}\frac{d}{dz}\left(\frac{1}{(z+i)^2}\right)=\left.\frac{-2}{(z+i)^3}\right|_{z=i}=\frac{-2}{(2i)^3}=\frac{-2}{-8i}=-\frac{i}{4}.$$`,
      },
      {
        difficulty: 1,
        title: M`단위원 치환으로 삼각함수 정적분 계산`,
        problem: M`실수 $a>1$에 대해 $\displaystyle\int_0^{2\pi}\frac{d\theta}{a+\cos\theta}$를 유수 정리로 구하여라.`,
        answer: M`$\dfrac{2\pi}{\sqrt{a^2-1}}$`,
        solution: M`
$z=e^{i\theta}$ ($|z|=1$, 반시계방향)로 치환하면 $\cos\theta=\dfrac{z+z^{-1}}{2}$, $d\theta=\dfrac{dz}{iz}$이므로
$$I=\oint_{|z|=1}\frac{1}{a+\frac{z+z^{-1}}{2}}\cdot\frac{dz}{iz}=\frac{2}{i}\oint_{|z|=1}\frac{dz}{z^2+2az+1}.$$
분모의 두 근은 $z_\pm=-a\pm\sqrt{a^2-1}$이다. $a>1$이므로 $z_+z_-=1$이고 $z_-<-1$, 따라서 $|z_+|<1<|z_-|$이다.
원 내부의 유일한 극점은 단순극 $z_+$이며 유수는 $\dfrac{1}{z_+-z_-}=\dfrac{1}{2\sqrt{a^2-1}}$이다.
유수 정리에 의해
$$I=\frac{2}{i}\cdot 2\pi i\cdot\frac{1}{2\sqrt{a^2-1}}=\frac{2\pi}{\sqrt{a^2-1}}.$$`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`Rouché 정리로 환형영역 내 다항식 근의 개수 판정`,
        problem: M`방정식 $z^4-5z+1=0$의 근 중 $|z|<1$에 있는 개수와 $1<|z|<2$에 있는 개수를 각각 구하여라.`,
        answer: M`$|z|<1$에 $1$개, $1<|z|<2$에 $3$개`,
        solution: M`
1. $|z|=1$ 위에서 $|-5z|=5 > 2 = |z|^4+1 \ge |z^4+1|$. Rouché 정리에 의해 $-5z$와 같은 개수인 **1개**의 근이 $|z|<1$에 있으며 $|z|=1$ 위에는 근이 없다.
2. $|z|=2$ 위에서 $|z^4|=16 > 11 = 5(2)+1 \ge |-5z+1|$. Rouché 정리에 의해 $z^4$과 같은 **4개**의 근이 모두 $|z|<2$에 있다.
따라서 $1<|z|<2$에는 $4-1=$ **3개**의 근이 존재한다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`유리형 함수의 단순극 유수 공식과 모든 유수의 합`,
        problem: M`(1) $p,q$가 $z_0$ 근방에서 해석적이고 $p(z_0)\ne 0$, $q(z_0)=0$, $q'(z_0)\ne 0$이면 $\operatorname{Res}(p/q;z_0)=\dfrac{p(z_0)}{q'(z_0)}$임을 증명하여라. (2) $f$가 유한 개의 고립특이점 $z_1,\dots,z_n\in\mathbb C$ 외에서 해석적이면 $\displaystyle\sum_{k=1}^n\operatorname{Res}(f;z_k)+\operatorname{Res}(f;\infty)=0$임을 증명하여라.`,
        solution: M`
(1) $q(z_0)=0,\ q'(z_0)\ne 0$이므로 $z_0$는 $q$의 단순영점, 곧 $p/q$의 단순극이다. 따라서
$$\operatorname{Res}\left(\frac{p}{q};z_0\right)=\lim_{z\to z_0}(z-z_0)\frac{p(z)}{q(z)}=\lim_{z\to z_0}\frac{p(z)}{\frac{q(z)-q(z_0)}{z-z_0}}=\frac{p(z_0)}{q'(z_0)}.$$

(2) 모든 $z_k$를 내부에 포함하는 큰 원 $C_R:|z|=R$ (반시계방향)을 잡으면 유수 정리에 의해
$$\frac{1}{2\pi i}\oint_{C_R}f(z)\,dz = \sum_{k=1}^n\operatorname{Res}(f;z_k).$$
한편 $z=1/w$ ($dz=-w^{-2}\,dw$)로 치환하면 $C_R$은 작은 원 $|w|=1/R$의 **시계방향**($-C_{1/R}$)으로 옮겨지므로
$$\frac{1}{2\pi i}\oint_{C_R}f(z)\,dz = \frac{1}{2\pi i}\oint_{-C_{1/R}}f\left(\frac{1}{w}\right)\left(-\frac{dw}{w^2}\right)=\frac{1}{2\pi i}\oint_{C_{1/R}}\frac{1}{w^2}f\left(\frac{1}{w}\right)dw = -\operatorname{Res}(f;\infty).$$
따라서 $\sum_{k=1}^n\operatorname{Res}(f;z_k)+\operatorname{Res}(f;\infty)=0$이다.`,
      },
      {
        difficulty: 2,
        title: M`열쇠구멍(Keyhole) 경로로 분지절단 정적분 계산`,
        problem: M`$0<\alpha<1$일 때 열쇠구멍 경로를 이용해 $\displaystyle\int_0^\infty \frac{x^{\alpha-1}}{1+x}\,dx = \frac{\pi}{\sin(\pi\alpha)}$를 증명하여라.`,
        hint: M`양의 실축 $[0,\infty)$을 분지절단으로 두고 $\arg z\in(0,2\pi)$인 분지 $f(z)=\frac{z^{\alpha-1}}{1+z}$을 잡자. 위쪽 경계에서는 $x^{\alpha-1}$, 아래쪽 경계에서는 $e^{2\pi i(\alpha-1)}x^{\alpha-1}$이 된다.`,
        answer: M`$\dfrac{\pi}{\sin(\pi\alpha)}$`,
        solution: M`
양의 실축 $[0,\infty)$을 분지절단으로 하여 $z=re^{i\theta}$ ($0<\theta<2\pi$)에서 $f(z)=\dfrac{r^{\alpha-1}e^{i(\alpha-1)\theta}}{1+z}$을 정의한다.
반지름 $R>1$인 바깥 원 $C_R$, 반지름 $\varepsilon<1$인 안쪽 원 $C_\varepsilon$, 그리고 양의 실축의 위·아래 선분을 잇는 열쇠구멍 폐경로 $\Gamma_{\varepsilon,R}$을 잡자.
- $C_R$ 위 적분: $\left|\int_{C_R}f\right|\le \dfrac{R^{\alpha-1}}{R-1}\cdot 2\pi R = \dfrac{2\pi R^\alpha}{R-1}\to 0$ ($R\to\infty$, $\alpha<1$).
- $C_\varepsilon$ 위 적분: $\left|\int_{C_\varepsilon}f\right|\le \dfrac{\varepsilon^{\alpha-1}}{1-\varepsilon}\cdot 2\pi\varepsilon = \dfrac{2\pi\varepsilon^\alpha}{1-\varepsilon}\to 0$ ($\varepsilon\to 0^+$, $\alpha>0$).
- 위쪽 선분($\theta\to 0^+$)과 아래쪽 선분($\theta\to 2\pi^-$, 반대방향)의 합:
$$\left(1-e^{2\pi i(\alpha-1)}\right)\int_\varepsilon^R \frac{x^{\alpha-1}}{1+x}\,dx = \left(1-e^{2\pi i\alpha}\right)\int_\varepsilon^R \frac{x^{\alpha-1}}{1+x}\,dx.$$
경로 내부의 유일한 극점은 단순극 $z=-1=e^{i\pi}$이며 유수는 $(e^{i\pi})^{\alpha-1}=-e^{i\pi\alpha}$이다.
유수 정리를 적용하고 $\varepsilon\to 0^+,\ R\to\infty$를 취하면
$$\left(1-e^{2\pi i\alpha}\right)\int_0^\infty \frac{x^{\alpha-1}}{1+x}\,dx = 2\pi i(-e^{i\pi\alpha}) \implies \int_0^\infty \frac{x^{\alpha-1}}{1+x}\,dx = \frac{-2\pi i\,e^{i\pi\alpha}}{1-e^{2\pi i\alpha}} = \frac{2\pi i}{e^{i\pi\alpha}-e^{-i\pi\alpha}} = \frac{\pi}{\sin(\pi\alpha)}.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`초월방정식 $e^z=3z^n$의 단위열린원판 내 근의 개수`,
        problem: M`임의의 자연수 $n\ge 1$에 대해 방정식 $e^z=3z^n$이 단위열린원판 $|z|<1$ 안에서 중복도를 포함해 정확히 $n$개의 근을 가지며, 그 근들이 모두 **단순근**임을 증명하여라.`,
        solution: M`
단위원 $|z|=1$ 위에서 $f(z)=-3z^n$, $g(z)=e^z$라 두자.
$|z|=1$이면 $\operatorname{Re}z\le 1$이므로
$$|g(z)|=e^{\operatorname{Re}z}\le e < 3 = |-3z^n| = |f(z)|.$$
Rouché 정리에 의해 $f+g=e^z-3z^n$은 $|z|<1$에서 $-3z^n$과 같은 개수인 **$n$개의 근**을 가진다.

이제 $z_0\in\mathbb D$가 중근이라고 가정하자. 그러면 $e^{z_0}=3z_0^n$이면서 도함수도 $0$, 즉 $e^{z_0}=3nz_0^{n-1}$이다.
$e^{z_0}\ne 0$이므로 $z_0\ne 0$이고 두 식을 나누면 $1=\dfrac{z_0}{n}$, 즉 $z_0=n\ge 1$이 되어 $|z_0|<1$에 모순이다. 따라서 $n$개의 근은 모두 서로 다른 단순근이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`소원호(함몰경로) 보조정리 (Indentation Lemma)`,
        problem: M`$z_0$가 $f$의 단순극이고 $\gamma_\varepsilon(\theta)=z_0+\varepsilon e^{i\theta}$ ($\theta_1\le\theta\le\theta_2$)가 $z_0$ 중심의 반지름 $\varepsilon$인 원호일 때, $\displaystyle\lim_{\varepsilon\to 0^+}\int_{\gamma_\varepsilon}f(z)\,dz = i(\theta_2-\theta_1)\operatorname{Res}(f;z_0)$임을 증명하여라.`,
        solution: M`
$z_0$가 단순극이므로 $z_0$ 근방에서 $f(z)=\dfrac{a_{-1}}{z-z_0}+h(z)$로 쓸 수 있으며 $a_{-1}=\operatorname{Res}(f;z_0)$이고 $h$는 $z_0$ 근방에서 해석적(따라서 작은 원판에서 $|h(z)|\le M$으로 유계)이다.
$\gamma_\varepsilon$ 위에서 적분하면
$$\int_{\gamma_\varepsilon}f(z)\,dz = a_{-1}\int_{\theta_1}^{\theta_2}\frac{i\varepsilon e^{i\theta}}{\varepsilon e^{i\theta}}\,d\theta + \int_{\gamma_\varepsilon}h(z)\,dz = i(\theta_2-\theta_1)a_{-1} + \int_{\gamma_\varepsilon}h(z)\,dz.$$
둘째 적분은 ML-부등식으로 $\left|\int_{\gamma_\varepsilon}h(z)\,dz\right|\le M\cdot\varepsilon|\theta_2-\theta_1|\xrightarrow{\varepsilon\to 0^+} 0$이다.
따라서 $\lim_{\varepsilon\to 0^+}\int_{\gamma_\varepsilon}f(z)\,dz = i(\theta_2-\theta_1)\operatorname{Res}(f;z_0)$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Rouché 정리로 대수학의 기본정리와 해석적 고정점 정리 증명`,
        problem: M`Rouché 정리를 이용해 다음 두 명제를 증명하여라: (1) 차수 $n\ge 1$ 다항식 $P(z)=a_nz^n+\cdots+a_0$ ($a_n\ne 0$)은 $\mathbb C$에 정확히 $n$개의 근을 가진다. (2) $\overline{\mathbb D}$ 근방에서 해석적인 $f$가 모든 $z\in\overline{\mathbb D}$에서 $|f(z)|<1$을 만족하면, $f$는 $\mathbb D$ 안에 **유일한 고정점**($f(z_0)=z_0$)을 가진다.`,
        solution: M`
(1) $F(z)=a_nz^n$, $G(z)=a_{n-1}z^{n-1}+\cdots+a_0$라 두면 $|z|=R$이 충분히 클 때 $\frac{|G(z)|}{|F(z)|}\to 0$이므로 $|G(z)|<|F(z)|$이다.
Rouché 정리에 의해 $P=F+G$는 $|z|<R$에서 $a_nz^n$과 같은 $n$개의 근을 가진다. $R$을 임의로 크게 잡을 수 있으므로 $\mathbb C$ 전체에 정확히 $n$개의 근이 있다.

(2) 고정점 방정식 $f(z)-z=0$에 대해, 단위원 $|z|=1$ 위에서 $F(z)=-z$, $G(z)=f(z)$라 두자.
가정에 의해 $|z|=1$에서 $|G(z)|=|f(z)|<1=|-z|=|F(z)|$이다.
Rouché 정리에 의해 $f(z)-z=F(z)+G(z)$는 $\mathbb D$ 안에 $-z$와 같은 개수, 즉 **정확히 1개**의 영점을 가진다. 곧 $f$는 $\mathbb D$ 안에 유일한 고정점을 가진다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`유수 정리로 바젤 문제 $\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6}$ 증명`,
        problem: M`함수 $f(z)=\dfrac{\pi\cot(\pi z)}{z^2}$을 꼭짓점이 $\left(\pm 1\pm i\right)\left(N+\frac12\right)$인 정사각형 경계 $\Gamma_N$ 위에서 적분하여 $\displaystyle\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6}$임을 증명하여라.`,
        hint: M`$\Gamma_N$ 위에서 $|\cot(\pi z)|\le C$ (상수)임을 확인하면 $\oint_{\Gamma_N}f(z)\,dz=O(N^{-1})\to 0$이 된다. $z=0$의 3차 극점 유수와 $z=n\ne 0$의 단순극 유수를 모두 합하면 $0$이다.`,
        solution: M`
**1단계 ($\Gamma_N$ 위 적분의 극한):** $M=N+\frac12$이라 하자.
- 세로 변 $z=\pm M+iy$: $\cot(\pi(\pm M+iy))=-\tan(i\pi y)=-i\tanh(\pi y)$이므로 $|\cot(\pi z)|=|\tanh(\pi y)|\le 1$.
- 가로 변 $z=x\pm iM$: $|\cot(\pi z)|=\left|\dfrac{e^{i\pi x\mp\pi M}+e^{-i\pi x\pm\pi M}}{e^{i\pi x\mp\pi M}-e^{-i\pi x\pm\pi M}}\right|\le \dfrac{e^{\pi M}+e^{-\pi M}}{e^{\pi M}-e^{-\pi M}}=\coth(\pi M)\le \coth(\pi/2)<2$.
따라서 $\Gamma_N$ 전체에서 $|\cot(\pi z)|\le 2$이고 $|z|\ge M$이며 둘레는 $8M$이므로
$$\left|\oint_{\Gamma_N}\frac{\pi\cot(\pi z)}{z^2}\,dz\right|\le \frac{2\pi}{M^2}\cdot 8M = \frac{16\pi}{N+1/2}\xrightarrow{N\to\infty} 0.$$

**2단계 (유수 계산):** $\Gamma_N$ 내부의 극점은 정수 $n=-N,\dots,N$이다.
- $n\ne 0$: 단순극이며 $\operatorname{Res}(\pi\cot(\pi z);n)=1$이므로 $\operatorname{Res}(f;n)=\dfrac{1}{n^2}$.
- $n=0$: $\pi\cot(\pi z)=\dfrac{1}{z}\cdot\dfrac{\pi z\cos(\pi z)}{\sin(\pi z)}=\dfrac{1}{z}\cdot\dfrac{1-\frac{\pi^2 z^2}{2}+\cdots}{1-\frac{\pi^2 z^2}{6}+\cdots}=\dfrac{1}{z}\left(1-\dfrac{\pi^2}{3}z^2+\cdots\right)=\dfrac{1}{z}-\dfrac{\pi^2}{3}z+\cdots$.
  따라서 $f(z)=\dfrac{1}{z^3}-\dfrac{\pi^2}{3z}+\cdots$이므로 $\operatorname{Res}(f;0)=-\dfrac{\pi^2}{3}$.

유수 정리에 의해 $0=\lim_{N\to\infty}\left(-\dfrac{\pi^2}{3}+2\sum_{n=1}^N \dfrac{1}{n^2}\right)$, 즉 $\displaystyle\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6}$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Hurwitz 정리`,
        problem: M`연결열린집합 $\Omega$에서 영점을 갖지 않는 해석함수열 $\{f_n\}$이 $\Omega$의 모든 콤팩트 부분집합 위에서 $f$로 균등수렴할 때, $f\equiv 0$이거나 $f$ 역시 $\Omega$에서 영점을 갖지 않음을 Rouché 정리로 증명하여라.`,
        solution: M`
$f\not\equiv 0$이고 어떤 $z_0\in\Omega$에서 $f(z_0)=0$이라고 가정하자.
$f$는 콤팩트 균등극한이므로 $\Omega$에서 해석적이고, 항등적으로 $0$이 아니므로 영점이 고립되어 있다.
따라서 작은 닫힌원판 $\overline{D(z_0,r)}\subset\Omega$를 잡아 경계 원 $C:|z-z_0|=r$ 위에서 $f(z)\ne 0$이 되게 할 수 있다.
$C$는 콤팩트하므로 $m=\min_{z\in C}|f(z)|>0$이다.
$f_n\to f$가 $C$ 위에서 균등수렴하므로 충분히 큰 $N$에 대해 모든 $z\in C$에서
$$|f_N(z)-f(z)| < m \le |f(z)|.$$
Rouché 정리를 $f$와 $g=f_N-f$에 적용하면 $f_N=f+g$는 $D(z_0,r)$ 안에 $f$와 같은 개수(적어도 1개)의 영점을 가져야 한다.
이는 $f_N$이 $\Omega$에서 영점을 갖지 않는다는 가정에 모순이다. 따라서 $f\equiv 0$이거나 $f$는 $\Omega$에 영점이 없다.`,
      },
      {
        difficulty: 3,
        title: M`로그 인자를 포함한 이상적분 계산`,
        problem: M`상반원 함몰경로와 분지 $\operatorname{Log} z$ ($\arg z\in(-\pi/2,3\pi/2)$)를 이용해 다음 두 적분을 계산하여라: (1) $\displaystyle\int_0^\infty \frac{\ln x}{x^2+a^2}\,dx$ ($a>0$), (2) $\displaystyle\int_0^\infty \frac{(\ln x)^2}{x^2+1}\,dx$.`,
        answer: M`(1) $\dfrac{\pi\ln a}{2a}$, (2) $\dfrac{\pi^3}{8}$`,
        solution: M`
음의 허수축을 분지절단으로 하여 $\arg z\in(-\pi/2,3\pi/2)$인 해석적 로그 $L(z)=\ln|z|+i\arg z$를 잡자. 원점을 반지름 $\varepsilon$인 상반원으로 피하고 반지름 $R$인 상반원으로 닫은 경로 $\Gamma_{\varepsilon,R}$을 사용한다. 양쪽 원호 적분은 $\varepsilon\ln\varepsilon\to 0$, $\frac{\ln^2 R}{R}\to 0$으로 소멸한다.

(1) $f(z)=\dfrac{L(z)}{z^2+a^2}$의 상반평면 극점은 $z=ia$ ($L(ia)=\ln a+i\frac{\pi}{2}$)뿐이며
$$\operatorname{Res}(f;ia)=\frac{\ln a+i\pi/2}{2ia} \implies 2\pi i\operatorname{Res}=\frac{\pi}{a}\left(\ln a+i\frac{\pi}{2}\right).$$
실축 적분은 양의 실축($\arg=0$)과 음의 실축($\arg=\pi$, $x=-t$ 치환)을 합쳐
$$\int_0^\infty \frac{\ln x}{x^2+a^2}\,dx + \int_0^\infty \frac{\ln t+i\pi}{t^2+a^2}\,dt = 2\int_0^\infty \frac{\ln x}{x^2+a^2}\,dx + i\pi\int_0^\infty \frac{dx}{x^2+a^2}.$$
실수부를 비교하면 $\displaystyle\int_0^\infty \frac{\ln x}{x^2+a^2}\,dx = \frac{\pi\ln a}{2a}$. (특히 $a=1$이면 $0$이다.)

(2) $g(z)=\dfrac{(L(z))^2}{z^2+1}$의 $z=i$에서의 유수는 $\dfrac{(i\pi/2)^2}{2i}=\dfrac{-\pi^2/4}{2i}$이므로 $2\pi i\operatorname{Res}=-\dfrac{\pi^3}{4}$.
실축 적분은
$$\int_0^\infty \frac{(\ln x)^2+(\ln x+i\pi)^2}{x^2+1}\,dx = 2\int_0^\infty \frac{(\ln x)^2}{x^2+1}\,dx + 2i\pi\int_0^\infty \frac{\ln x}{x^2+1}\,dx - \pi^2\int_0^\infty \frac{dx}{x^2+1}.$$
(1)에서 $a=1$일 때 $\int_0^\infty \frac{\ln x}{x^2+1}\,dx=0$이고 $\int_0^\infty \frac{dx}{x^2+1}=\frac{\pi}{2}$이므로
$$2\int_0^\infty \frac{(\ln x)^2}{x^2+1}\,dx - \frac{\pi^3}{2} = -\frac{\pi^3}{4} \implies \int_0^\infty \frac{(\ln x)^2}{x^2+1}\,dx = \frac{\pi^3}{8}.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`대칭 Rouché 정리 (Estermann 버전)`,
        problem: M`단순닫힌경로 $\gamma$와 그 내부에서 해석적인 $f,g$가 모든 $z\in\gamma$에서 $|f(z)+g(z)|<|f(z)|+|g(z)|$를 만족하면, $f$와 $g$는 $\gamma$ 내부에 같은 개수의 영점을 가짐을 증명하여라.`,
        hint: M`부등식 $|f+g|<|f|+|g|$은 $f(z)/g(z)$가 절대로 음이 아닌 실수 $[0,\infty)$ (혹은 $g/f$가 양의 실수)가 될 수 없음을 뜻한다! $f(z)/g(z)$의 편각 변화가 $0$임을 보이자.`,
        solution: M`
먼저 $\gamma$ 위의 모든 $z$에서 $f(z)\ne 0$이고 $g(z)\ne 0$이다(어느 하나가 $0$이면 좌변과 우변이 같아져 모순).
이제 $h(z)=\dfrac{f(z)}{g(z)}$를 생각하자. 만약 어떤 $z\in\gamma$에서 $h(z)=\lambda\ge 0$ (음이 아닌 실수)라면 $f(z)=\lambda g(z)$이므로
$$|f(z)+g(z)|=(\lambda+1)|g(z)|=\lambda|g(z)|+|g(z)|=|f(z)|+|g(z)|$$
가 되어 엄격한 부등식에 모순이다.
따라서 곡선 $h(\gamma)$는 음이 아닌 실축 $[0,\infty)$과 만나지 않는다!
즉 $h(\gamma)$는 단순연결영역 $\Omega=\mathbb C\setminus[0,\infty)$에 완전히 포함되며, $\Omega$에서는 해석적 로그함수 $L(w)=\ln|w|+i\arg w$ ($\arg\in(0,2\pi)$)가 일가로 정의되어 $(L\circ h)'=\dfrac{h'}{h}$가 원시함수를 가진다.
따라서
$$0=\frac{1}{2\pi i}\oint_\gamma \frac{h'(z)}{h(z)}\,dz = \frac{1}{2\pi i}\oint_\gamma \left(\frac{f'(z)}{f(z)}-\frac{g'(z)}{g(z)}\right)dz = Z(f)-Z(g).$$
곧 $Z(f)=Z(g)$이다. (표준 Rouché 정리의 $|g|<|f|$은 $|(f+g)-f|<|f+g|+|f|$를 함의하므로 이 대칭 버전이 더 강력하다.)`,
      },
    ],
  },

  // ==================================================================
  // 6. 등각사상, Möbius 변환과 조화함수
  // ==================================================================
  {
    id: 'u-cpx-conformal',
    title: '등각사상, Möbius 변환과 조화함수',
    summary: '등각사상의 국소 기하, Möbius 변환(교차비·일반화된 원 보존·대칭원리), 단위열린원판·상반평면 자기동형사상군, 조화함수의 평균값·최대원리·Poisson 적분공식.',
    easy: M`해석함수는 대수적으로만 아름다운 게 아니라, 기하적으로도 놀라운 성질을 가진다. 미분계수가 $0$이 아닌 점에서는 두 곡선이 이루는 **각도와 방향을 완벽히 보존하는 등각사상(Conformal Mapping)**이 된다.

- **Möbius 변환:** $T(z)=\frac{az+b}{cz+d}$는 리만구면 전체를 일대일로 옮기는 가장 기본적인 등각사상이다. 원과 직선을 구분하지 않고 항상 "원 또는 직선"으로 보내며, 임의의 3점을 원하는 3점으로 보내는 변환이 유일하게 존재한다.
- **자기동형사상군 $\mathrm{Aut}(\mathbb D)$:** 단위열린원판을 자기 자신으로 일대일 해석 사상하는 방법은 회전과 블라슈케 인자 $e^{i\theta}\frac{z-a}{1-\bar a z}$뿐이다.
- **조화함수와 Dirichlet 문제:** 열전도나 정전기 포텐셜은 조화함수($\Delta u=0$)다. 복잡한 영역의 경계값 문제도 등각사상으로 단위열린원판이나 상반평면으로 펴 버리면, **Poisson 적분공식**으로 단번에 해를 구할 수 있다.`,
    concept: M`
**등각사상(Conformal Mapping).** 영역 $\Omega$ 위의 해석함수 $f$가 $z_0\in\Omega$에서 $f'(z_0)=re^{i\alpha}\ne 0$이면, $z_0$를 지나는 임의의 두 매끄러운 곡선 $\gamma_1,\gamma_2$의 접선벡터는 $f$에 의해 각각 크기 $r=|f'(z_0)|$배 확대되고 각도 $\alpha=\arg f'(z_0)$만큼 회전한다. 따라서 두 곡선 사이의 **각도와 방향이 보존**된다(야코비 행렬식 $\det Df(z_0)=|f'(z_0)|^2>0$). 전단사 해석함수 $f:\Omega_1\to\Omega_2$를 **등각동형(biholomorphism / conformal equivalence)**이라 한다(자동으로 $f'(z)\ne 0$이고 $f^{-1}$도 해석적).

**Möbius 변환 (일차분수변환).** $ad-bc\ne 0$인 $a,b,c,d\in\mathbb C$에 대해 확장복소평면 $\widehat{\mathbb C}$ 위의 사상
$$T(z)=\frac{az+b}{cz+d}\qquad \left(T(\infty)=\frac{a}{c},\ T\left(-\frac{d}{c}\right)=\infty\right)$$
을 **Möbius 변환**이라 한다.
- **군 구조:** $\mathrm{Aut}(\widehat{\mathbb C})\cong \mathrm{PSL}_2(\mathbb C)=\mathrm{SL}_2(\mathbb C)/\{\pm I\}$이며, 모든 Möbius 변환은 평행이동($z+b$), 회전확대($az$), 반전($1/z$)의 합성으로 분해된다.
- **일반화된 원 보존:** $\widehat{\mathbb C}$의 원과 직선(리만구면의 원)을 항상 원 또는 직선으로 보낸다.
- **3점 결정과 교차비(Cross-Ratio):** 서로 다른 세 점 $z_1,z_2,z_3\in\widehat{\mathbb C}$을 서로 다른 세 점 $w_1,w_2,w_3\in\widehat{\mathbb C}$으로 보내는 Möbius 변환은 유일하게 존재하며, **교차비**
$$(z,z_1;z_2,z_3)=\frac{(z-z_2)(z_1-z_3)}{(z-z_3)(z_1-z_2)}$$
는 Möbius 변환 아래 불변이다.
- **대칭원리:** 원 $|z-z_0|=R$에 대한 $z$의 대칭점은 $z^*=z_0+\frac{R^2}{\bar z-\bar z_0}$이며, Möbius 변환은 일반화된 원에 대한 대칭점을 대칭점으로 보낸다.

**표준 영역의 자기동형사상군.**
- **단위열린원판:** $\mathrm{Aut}(\mathbb D)=\left\{e^{i\theta}\dfrac{z-a}{1-\bar a z}:\theta\in\mathbb R,\ a\in\mathbb D\right\}$.
- **상반평면 $\mathbb H=\{\operatorname{Im}z>0\}$:** Cayley 변환 $C(z)=\dfrac{z-i}{z+i}$가 $\mathbb H\xrightarrow{\sim}\mathbb D$를 주고,
$$\mathrm{Aut}(\mathbb H)=\left\{\frac{az+b}{cz+d}:a,b,c,d\in\mathbb R,\ ad-bc=1\right\}\cong\mathrm{PSL}_2(\mathbb R).$$

**조화함수와 Dirichlet 문제.**
- **평균값 성질:** $\overline{D(z_0,R)}$에서 조화인 $u$는 $u(z_0)=\frac{1}{2\pi}\int_0^{2\pi}u(z_0+Re^{i\theta})\,d\theta$를 만족한다.
- **최대·최소 원리:** 연결열린집합 $\Omega$에서 비상수 조화함수 $u$는 내부에서 국소 최댓값도 국소 최솟값도 갖지 않는다. 따라서 유계영역의 Dirichlet 문제($\Delta u=0$ in $\Omega$, $u=g$ on $\partial\Omega$)의 해는 존재하면 **유일**하다.
- **단위열린원판의 Poisson 적분공식:** 경계 연속함수 $g\in C(\partial\mathbb D)$에 대한 Dirichlet 문제의 유일한 해는
$$u(re^{i\theta})=\frac{1}{2\pi}\int_{-\pi}^{\pi} P_r(\theta-t)\,g(e^{it})\,dt,\qquad P_r(\varphi)=\operatorname{Re}\left(\frac{1+re^{i\varphi}}{1-re^{i\varphi}}\right)=\frac{1-r^2}{1-2r\cos\varphi+r^2}.$$
- **등각불변성:** $f:\Omega_1\to\Omega_2$가 해석이고 $u$가 $\Omega_2$에서 조화이면 $u\circ f$도 $\Omega_1$에서 조화다.

> 핵심 기법: 복잡한 영역의 등각사상을 구성할 때는 (1) Möbius 변환으로 경계의 교점을 $0,\infty$로 보내 부채꼴/띠로 만들고, (2) 거듭제곱 $z^\alpha$나 지수 $e^z$로 상반평면 $\mathbb H$로 펼친 뒤, (3) Cayley 변환으로 원판 $\mathbb D$로 옮기는 3단계가 정석이다.
`,
    proofs: [
      {
        title: M`$f'(z_0)\ne 0$에서의 등각성 (각도와 방향 보존)`,
        statement: M`$f\in\mathcal O(\Omega)$가 $f'(z_0)=re^{i\alpha}\ne 0$을 만족하면 $z_0$를 지나는 두 정칙곡선의 교각(방향 포함)이 $f$에 의해 보존되며 야코비 행렬식은 $|f'(z_0)|^2>0$이다.`,
        proof: M`
$z_0$를 지나는 두 $C^1$ 곡선 $\gamma_1,\gamma_2:(-\varepsilon,\varepsilon)\to\Omega$가 $\gamma_1(0)=\gamma_2(0)=z_0$이고 접선벡터 $\gamma_1'(0),\gamma_2'(0)\ne 0$을 갖는다고 하자.
상곡선 $\sigma_k(t)=f(\gamma_k(t))$ ($k=1,2$)의 $t=0$에서의 접선벡터는 연쇄법칙에 의해
$$\sigma_k'(0)=f'(z_0)\,\gamma_k'(0).$$
$f'(z_0)=re^{i\alpha}\ne 0$이므로 편각을 취하면($\bmod\,2\pi$)
$$\arg\sigma_k'(0)=\arg f'(z_0)+\arg\gamma_k'(0)=\alpha+\arg\gamma_k'(0).$$
따라서 두 상곡선의 접선벡터가 이루는 유향각은
$$\arg\sigma_2'(0)-\arg\sigma_1'(0)=\arg\gamma_2'(0)-\arg\gamma_1'(0)\pmod{2\pi}$$
로 각도의 크기와 회전 방향이 모두 보존된다.
또한 CR 방정식 $u_x=v_y,\ u_y=-v_x$에 의해 실 야코비 행렬식은
$$\det Df(z_0)=u_x v_y - u_y v_x = u_x^2+v_x^2 = |f'(z_0)|^2 > 0$$
이므로 국소적으로 방향을 보존하는 미분동형사상이며 국소 면적 확대비는 $|f'(z_0)|^2$이다.`,
      },
      {
        title: 'Möbius 변환의 일반화된 원 보존과 교차비 불변성',
        statement: M`모든 Möbius 변환 $T(z)=\dfrac{az+b}{cz+d}$ ($ad-bc\ne 0$)은 (1) $\widehat{\mathbb C}$의 원·직선을 원·직선으로 보내고, (2) 네 점의 교차비 $(z_1,z_2;z_3,z_4)$를 보존한다.`,
        proof: M`
**(1) 생성원 분해:** $c=0$이면 $T(z)=\frac{a}{d}z+\frac{b}{d}$는 회전확대와 평행이동의 합성이므로 원과 직선을 명백히 보존한다.
$c\ne 0$이면 나눗셈으로
$$T(z)=\frac{a}{c}+\frac{bc-ad}{c^2}\cdot\frac{1}{z+d/c}$$
이므로 평행이동, 반전 $J(z)=1/z$, 회전확대, 평행이동의 합성이다.
따라서 반전 $J(z)=1/z$만 확인하면 충분하다. $\mathbb C$의 모든 원과 직선은 $A|z|^2+Bz+\bar B\bar z+D=0$ ($A,D\in\mathbb R,\ B\in\mathbb C$) 꼴이다.
$z=1/w$를 대입하고 $|w|^2$을 곱하면
$$A + B\bar w + \bar B w + D|w|^2 = 0$$
이 되어 다시 원 또는 직선의 방정식이 된다.

**(2) 교차비 불변성:** 직접 계산하면
$$T(z)-T(w)=\frac{(ad-bc)(z-w)}{(cz+d)(cw+d)}.$$
따라서 교차비 $\dfrac{(T(z_1)-T(z_3))(T(z_2)-T(z_4))}{(T(z_1)-T(z_4))(T(z_2)-T(z_3))}$에서 분자·분모의 공통인수 $(ad-bc)^2$과 네 분모 $(cz_k+d)$가 완벽히 약분되어 $(z_1,z_2;z_3,z_4)$와 같아진다.
특히 $T(z_2)=1, T(z_3)=0, T(z_4)=\infty$인 유일한 Möbius 변환은 $T(z)=(z,z_2;z_3,z_4)$이며, 이를 합성하면 임의의 서로 다른 3점을 원하는 3점으로 보내는 Möbius 변환의 존재성과 유일성이 바로 따른다.`,
      },
      {
        title: M`단위열린원판 자기동형사상군 $\mathrm{Aut}(\mathbb D)$ 완전 분류`,
        statement: M`전단사 해석함수 $f:\mathbb D\to\mathbb D$는 반드시 $f(z)=e^{i\theta}\dfrac{z-a}{1-\bar a z}$ ($\theta\in\mathbb R,\ a\in\mathbb D$) 꼴이다.`,
        proof: M`
**1단계 ($f(0)=0$인 경우):** $f\in\mathrm{Aut}(\mathbb D)$가 $f(0)=0$을 만족한다고 하자. 그러면 역함수 $f^{-1}\in\mathrm{Aut}(\mathbb D)$도 $f^{-1}(0)=0$을 만족한다.
$f$와 $f^{-1}$ 모두에 Schwarz 보조정리를 적용하면 모든 $z\in\mathbb D$에 대해
$$|f(z)|\le |z|\qquad\text{그리고}\qquad |z|=|f^{-1}(f(z))|\le |f(z)|.$$
따라서 모든 $z\in\mathbb D$에서 $|f(z)|=|z|$이다. Schwarz 보조정리의 등호 조건에 의해 어떤 $\theta\in\mathbb R$가 존재하여 $f(z)=e^{i\theta}z$이다.

**2단계 (일반적인 경우):** 임의의 $f\in\mathrm{Aut}(\mathbb D)$에 대해 $f(a)=0$인 유일한 점 $a\in\mathbb D$가 존재한다.
블라슈케 인자 $\varphi_a(z)=\dfrac{z-a}{1-\bar a z}$는 $\varphi_a\in\mathrm{Aut}(\mathbb D)$이고 $\varphi_a(a)=0$, $\varphi_a^{-1}=\varphi_{-a}$이다.
이제 합성함수 $g=f\circ\varphi_a^{-1}$를 생각하면 $g\in\mathrm{Aut}(\mathbb D)$이고 $g(0)=f(\varphi_a^{-1}(0))=f(a)=0$이다.
1단계에 의해 $g(w)=e^{i\theta}w$ ($\theta\in\mathbb R$)이므로, $w=\varphi_a(z)$를 대입하면
$$f(z)=g(\varphi_a(z))=e^{i\theta}\frac{z-a}{1-\bar a z}.$$`,
      },
      {
        title: '조화함수의 평균값 성질과 단위열린원판의 Poisson 적분공식',
        statement: M`$u$가 $\overline{\mathbb D}$ 근방에서 조화함수이면 모든 $z=re^{i\theta}\in\mathbb D$에 대해 $u(re^{i\theta})=\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^\pi \frac{1-r^2}{1-2r\cos(\theta-t)+r^2}\,u(e^{it})\,dt$이다.`,
        proof: M`
**1단계 (원점에서의 평균값 성질):** $\overline{\mathbb D}$ 근방의 원판 $D(0,1+\varepsilon)$은 단순연결이므로 조화함수 $u$의 공액조화함수 $v$가 존재해 $f=u+iv$가 $D(0,1+\varepsilon)$에서 해석적이다.
해석함수 $f$의 평균값 성질 $f(0)=\frac{1}{2\pi}\int_{-\pi}^\pi f(e^{it})\,dt$의 실수부를 취하면
$$u(0)=\frac{1}{2\pi}\int_{-\pi}^\pi u(e^{it})\,dt.$$

**2단계 (임의의 점 $z\in\mathbb D$로의 이동):** $z=re^{i\theta}\in\mathbb D$를 고정하고 $\mathbb D$의 자기동형사상 $\psi(w)=\dfrac{w+z}{1+\bar z w}$를 잡자. $\psi(0)=z$이고 $\psi(\partial\mathbb D)=\partial\mathbb D$이며 $u\circ\psi$ 역시 $\overline{\mathbb D}$ 근방에서 조화함수다.
1단계를 $u\circ\psi$에 적용하면
$$u(z)=(u\circ\psi)(0)=\frac{1}{2\pi}\int_{|\zeta|=1}u(\psi(\zeta))\frac{d\zeta}{i\zeta}.$$
경계 치환 $\eta=\psi(\zeta)$ ($\zeta=\frac{\eta-z}{1-\bar z\eta}$)을 수행하자. $|\eta|=1$에서 $\bar\eta=\eta^{-1}$이므로
$$\frac{d\zeta}{\zeta}=\left(\frac{1}{\eta-z}+\frac{\bar z}{1-\bar z\eta}\right)d\eta = \frac{1-|z|^2}{(\eta-z)(1-\bar z\eta)}\,d\eta = \frac{1-|z|^2}{|\eta-z|^2}\cdot\frac{d\eta}{\eta}.$$
(마지막 등호는 $\eta(1-\bar z\eta)=\eta-\bar z\eta^2$ 대신 $|\eta-z|^2=(\eta-z)(\bar\eta-\bar z)=(\eta-z)\eta^{-1}(1-\bar z\eta)$에서 바로 나온다!)
$\eta=e^{it}$ ($d\eta/(i\eta)=dt$)를 대입하면 $|\eta-z|^2=|e^{it}-re^{i\theta}|^2=1-2r\cos(\theta-t)+r^2$이므로
$$u(re^{i\theta})=\frac{1}{2\pi}\int_{-\pi}^\pi \frac{1-r^2}{1-2r\cos(\theta-t)+r^2}\,u(e^{it})\,dt.$$
(경계 연속성만 있는 $g\in C(\partial\mathbb D)$의 경우에도 Poisson 핵 $P_r(\varphi)>0$, $\frac{1}{2\pi}\int P_r=1$ 및 원점 밖 집중 성질에 의해 $r\to 1^-$일 때 $u(re^{i\theta})\to g(e^{i\theta})$가 균등수렴한다.)`,
      },
    ],
    examples: [
      {
        title: '교차비를 이용한 Möbius 변환 구성과 영역 판별',
        problem: M`세 점 $1, i, -1$을 각각 $0, 1, \infty$로 보내는 Möbius 변환 $T(z)$를 구하고, 단위열린원판 $\mathbb D$의 상 $T(\mathbb D)$를 판정하여라.`,
        solution: M`
교차비 불변성 $(T(z),1;0,\infty)=(z,i;1,-1)$을 바로 쓰자:
- 좌변: $\dfrac{(T(z)-0)(1-\infty)}{(T(z)-\infty)(1-0)}=T(z)$.
- 우변: $\dfrac{(z-1)(i-(-1))}{(z-(-1))(i-1)}=\dfrac{z-1}{z+1}\cdot\dfrac{1+i}{-1+i}=-i\,\dfrac{z-1}{z+1}$.
따라서 $T(z)=-i\,\dfrac{z-1}{z+1}$이다. (검산: $T(1)=0,\ T(i)=-i\cdot i=1,\ T(-1)=\infty$.)

단위원 $|z|=1$은 $1\to i\to -1$을 지나므로 $T$에 의해 $0\to 1\to\infty$, 즉 실축 $\mathbb R\cup\{\infty\}$로 사상된다.
원판 내부의 한 시험점 $z=0\in\mathbb D$를 대입하면 $T(0)=-i(-1)=i\in\mathbb H$이므로 $T(\mathbb D)=\mathbb H$ (상반평면)이다.`,
      },
      {
        title: 'Cayley 변환과 부채꼴·반원판의 등각사상',
        problem: M`상반원판 $D_+=\{|z|<1,\ \operatorname{Im}z>0\}$을 상반평면 $\mathbb H$로 보내는 등각동형사상을 단계별로 구성하여라.`,
        solution: M`
경계인 지름 $[-1,1]$과 상반원 호가 두 점 $z=-1, 1$에서 직각($\pi/2$)으로 만난다.
1. **Möbius 변환으로 두 교점을 $0, \infty$로 보내기:** $w_1=\dfrac{1+z}{1-z}$ ($z=-1\mapsto 0$, $z=1\mapsto\infty$).
   - 지름 $[-1,1]$은 양의 실축 $[0,\infty)$으로 사상된다.
   - 상반원 호 $z=e^{i\theta}$ ($0<\theta<\pi$)는 $\dfrac{1+e^{i\theta}}{1-e^{i\theta}}=i\cot\left(\dfrac{\theta}{2}\right)$로 양의 허수축 $i(0,\infty)$로 사상된다.
   - 내부 시험점 $z=i/2$의 상이 제1사분면에 놓이므로 $w_1(D_+)=\{u_1>0,\ v_1>0\}$ (제1사분면)이다.
2. **제곱으로 제1사분면을 상반평면으로 펼치기:** $w=w_1^2=\left(\dfrac{1+z}{1-z}\right)^2$은 각도를 2배로 벌려 제1사분면을 $\mathbb H$로 전단사 등각 사상한다.

따라서 구하는 등각사상은 $f(z)=\left(\dfrac{1+z}{1-z}\right)^2$이다.`,
      },
      {
        title: '등각사상으로 Dirichlet 경계값 문제 풀기',
        problem: M`상반평면 $\mathbb H=\{\operatorname{Im}z>0\}$에서 유계 조화함수 $u(x,y)$가 실축 경계에서 $u(x,0)=1$ ($x>0$), $u(x,0)=0$ ($x<0$)을 만족할 때 $u(x,y)$를 구하여라. 이어서 이를 단위열린원판 $\mathbb D$의 상반원 호에서 $1$, 하반원 호에서 $0$인 Dirichlet 문제로 옮겨라.`,
        solution: M`
1. 상반평면에서 $\operatorname{Log} z=\ln|z|+i\operatorname{Arg} z$는 해석적이고, 그 허수부 $\operatorname{Arg} z\in(0,\pi)$는 조화함수이다.
   경계 조건은 $x>0$ ($\operatorname{Arg}=0$)에서 $1$, $x<0$ ($\operatorname{Arg}=\pi$)에서 $0$이므로 일차결합으로 맞추면
   $$u(z)=1-\frac{1}{\pi}\operatorname{Arg} z = 1-\frac{1}{\pi}\left(\frac{\pi}{2}-\arctan\frac{x}{y}\right)=\frac12+\frac{1}{\pi}\arctan\frac{x}{y}.$$

2. 단위열린원판 $\mathbb D$에서 상반원 호를 $\mathbb R_+$, 하반원 호를 $\mathbb R_-$로 보내는 등각사상 $w=T(z)$를 잡자.
   $z=-1\mapsto 0$, $z=i\mapsto 1$, $z=1\mapsto\infty$로 보내면 $w=-i\,\dfrac{z+1}{z-1}$이다(확인: $z=0\mapsto i\in\mathbb H$, $z=e^{i\theta}\mapsto \cot(\theta/2)$이므로 상반원 $0<\theta<\pi$는 $(0,\infty)$, 하반원 $-\pi<\theta<0$는 $(-\infty,0)$으로 간다).
   조화함수의 등각불변성에 의해 원판의 해는
   $$U(z)=1-\frac{1}{\pi}\operatorname{Arg}\left(-i\,\frac{z+1}{z-1}\right).$$`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본 영역(사분면과 띠영역)을 상반평면으로 사상`,
        problem: M`다음 두 영역을 각각 상반평면 $\mathbb H$로 보내는 등각동형사상을 구하여라: (1) 제1사분면 $\{x>0, y>0\}$, (2) 무한 띠영역 $\{z\in\mathbb C:0<\operatorname{Im}z<\pi\}$.`,
        answer: M`(1) $f(z)=z^2$, (2) $g(z)=e^z$`,
        solution: M`
(1) 극형식 $z=re^{i\theta}$ ($r>0,\ 0<\theta<\pi/2$)에 대해 $f(z)=z^2=r^2 e^{i(2\theta)}$는 편각을 $(0,\pi)$로, 반지름을 $(0,\infty)$로 일대일 사상하므로 제1사분면을 $\mathbb H$로 등각동형 사상한다.

(2) $z=x+iy$ ($x\in\mathbb R,\ 0<y<\pi$)에 대해 $g(z)=e^z=e^x e^{iy}$는 크기 $e^x\in(0,\infty)$와 편각 $y\in(0,\pi)$를 일대일로 주므로 띠영역을 $\mathbb H$로 등각동형 사상한다.`,
      },
      {
        difficulty: 1,
        title: M`Möbius 변환의 고정점과 원·직선의 상`,
        problem: M`$T(z)=\dfrac{2z+1}{z+2}$에 대해 (1) 모든 고정점을 구하고, (2) 단위원 $|z|=1$과 단위열린원판 $\mathbb D$의 상을 각각 구하여라.`,
        answer: M`(1) $z=\pm 1$, (2) 단위원 $|w|=1$ 및 단위열린원판 $\mathbb D$ 자신`,
        solution: M`
(1) $\dfrac{2z+1}{z+2}=z \iff z^2+2z=2z+1 \iff z^2=1 \iff z=\pm 1$.

(2) $|z|=1$일 때 $|2z+1|^2=4|z|^2+4\operatorname{Re}z+1=5+4\operatorname{Re}z$이고 $|z+2|^2=|z|^2+4\operatorname{Re}z+4=5+4\operatorname{Re}z$이므로 $|T(z)|=1$이다. 즉 단위원은 단위원으로 사상된다.
또한 $T(0)=\frac12\in\mathbb D$이므로 내부 $\mathbb D$는 내부 $\mathbb D$로 사상된다(실제로 $T(z)=\frac{z+1/2}{1+(1/2)z}\in\mathrm{Aut}(\mathbb D)$).`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`Joukowsky 사상과 항공역학의 타원·익형`,
        problem: M`Joukowsky 사상 $w=J(z)=\dfrac{1}{2}\left(z+\dfrac{1}{z}\right)$가 (1) 단위원 외부 $\{|z|>1\}$을 슬릿평면 $\mathbb C\setminus[-1,1]$로 등각동형 사상하고, (2) 반지름 $r>1$인 원 $|z|=r$을 초점이 $\pm 1$인 타원으로 보냄을 보여라.`,
        solution: M`
(1) $w=\frac12(z+z^{-1}) \iff z^2-2wz+1=0$. 두 근의 곱이 $z_1z_2=1$이다.
- $w\in[-1,1]$이면 $w=\cos\theta$라 쓸 때 근이 $z=e^{\pm i\theta}$로 모두 단위원 $|z|=1$ 위에 있어 $|z|>1$에 해가 없다.
- $w\notin[-1,1]$이면 두 근 중 어느 것도 $|z|=1$에 있지 않으며, $z_1z_2=1$이므로 정확히 하나가 $|z|>1$에, 다른 하나가 $|z|<1$에 놓인다.
따라서 $J:\{|z|>1\}\to\mathbb C\setminus[-1,1]$는 전단사 해석함수(등각동형)다.

(2) $z=re^{i\theta}$ ($r>1$)를 대입하면
$$w=u+iv=\frac12\left(r+\frac{1}{r}\right)\cos\theta + \frac{i}{2}\left(r-\frac{1}{r}\right)\sin\theta.$$
$a=\frac12(r+r^{-1})$, $b=\frac12(r-r^{-1})$라 두면 $\dfrac{u^2}{a^2}+\dfrac{v^2}{b^2}=1$인 타원이며 초점 거리는 $\sqrt{a^2-b^2}=1$, 즉 초점은 $\pm 1$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`Möbius 변환군과 $\mathrm{PSL}_2(\mathbb C)$의 군 동형`,
        problem: M`행렬 $A=\begin{pmatrix}a & b\\ c & d\end{pmatrix}\in\mathrm{GL}_2(\mathbb C)$에 Möbius 변환 $T_A(z)=\dfrac{az+b}{cz+d}$을 대응시키는 사상 $\Phi:\mathrm{GL}_2(\mathbb C)\to\mathcal M$이 전사 군 준동형사상임을 보이고, $\mathrm{SL}_2(\mathbb C)$로 제한했을 때 핵(kernel)이 $\{\pm I\}$임을 증명하여라.`,
        solution: M`
$A=\begin{pmatrix}a & b\\ c & d\end{pmatrix}$, $B=\begin{pmatrix}p & q\\ r & s\end{pmatrix}$에 대해
$$T_A(T_B(z))=\frac{a\frac{pz+q}{rz+s}+b}{c\frac{pz+q}{rz+s}+d}=\frac{(ap+br)z+(aq+bs)}{(cp+dr)z+(cq+ds)}=T_{AB}(z).$$
따라서 $\Phi(AB)=\Phi(A)\circ\Phi(B)$로 군 준동형사상이고 정의상 전사다.
$\Phi(A)=\mathrm{id}$일 조건은 모든 $z$에서 $\frac{az+b}{cz+d}=z \iff cz^2+(d-a)z-b=0$이므로 $b=c=0$이고 $a=d\ne 0$, 즉 $A=\lambda I$ ($\lambda\in\mathbb C^*$)이다.
$\mathrm{SL}_2(\mathbb C)$로 제한하면 $\det(\lambda I)=\lambda^2=1 \implies \lambda=\pm 1$이므로 $\ker(\Phi|_{\mathrm{SL}_2})=\{\pm I\}$. 제1동형정리에 의해 $\mathcal M\cong\mathrm{SL}_2(\mathbb C)/\{\pm I\}=\mathrm{PSL}_2(\mathbb C)$다.`,
      },
      {
        difficulty: 2,
        title: M`두 원의 교집합(렌즈 영역)을 상반평면으로 사상`,
        problem: M`렌즈 모양 영역 $L=\{z\in\mathbb C:|z-1|<\sqrt2\text{ 및 }|z+1|<\sqrt2\}$을 상반평면 $\mathbb H$로 보내는 등각동형사상을 구하여라.`,
        hint: M`두 원의 교점 $i, -i$를 $0, \infty$로 보내는 Möbius 변환을 적용해 부채꼴의 중심각을 먼저 계산하자.`,
        answer: M`$f(z)=i\left(\dfrac{z-i}{z+i}\right)^2$`,
        solution: M`
두 원 $(x-1)^2+y^2=2$와 $(x+1)^2+y^2=2$의 교점은 $z=i$와 $z=-i$이다. 중심 $1,-1$에서 $i$로 가는 반지름 벡터 $(-1,1)$과 $(1,1)$의 내적이 $0$이므로 두 원은 직각($\pi/2$)으로 만난다.
1. $w_1=\dfrac{i-z}{z+i}$ ($i\mapsto 0,\ -i\mapsto\infty$)를 적용하면 두 원은 원점을 지나는 직교 반직선으로 간다.
   - $z=0\in L \implies w_1(0)=1$.
   - 오른쪽 호 위의 점 $z=\sqrt2-1 \implies w_1(\sqrt2-1)=\dfrac{i-(\sqrt2-1)}{\sqrt2-1+i}=\dfrac{1+i}{\sqrt2}=e^{i\pi/4}$.
   - 왼쪽 호 위의 점 $z=1-\sqrt2 \implies w_1(1-\sqrt2)=e^{-i\pi/4}$.
   따라서 $w_1(L)=\left\{-\dfrac{\pi}{4}<\arg w_1<\dfrac{\pi}{4}\right\}$이다.
2. 반시계로 $\pi/4$ 회전($w_2=e^{i\pi/4}w_1$)하여 제1사분면으로 옮긴 뒤 제곱한다:
   $$f(z)=w_2^2=\left(e^{i\pi/4}\frac{i-z}{z+i}\right)^2=i\left(\frac{z-i}{z+i}\right)^2.$$
(검산: $f(0)=i\in\mathbb H$.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Möbius 변환의 대칭원리 (Symmetry Principle)`,
        problem: M`단위원 $|z|=1$에 대한 $z\in\widehat{\mathbb C}$의 대칭점을 $z^*=1/\bar z$ ($0^*=\infty$)라 하고, 실축 $\mathbb R$에 대한 대칭점을 $\bar z$라 하자. Möbius 변환 $T$가 단위원을 실축으로 보낼 때, 모든 $z$에 대해 $T(1/\bar z)=\overline{T(z)}$임을 교차비 불변성으로 증명하여라.`,
        solution: M`
단위원 위의 서로 다른 세 점 $z_1,z_2,z_3$ ($|z_k|=1$, 즉 $1/\bar z_k=z_k$)을 잡자. $T(z_k)\in\mathbb R\cup\{\infty\}$이므로 $\overline{T(z_k)}=T(z_k)$이다.
교차비 불변성에 의해
$$(T(z),T(z_1);T(z_2),T(z_3))=(z,z_1;z_2,z_3).$$
양변에 복소켤레를 취하자. 좌변의 $T(z_1),T(z_2),T(z_3)$은 실수이므로
$$\text{좌변의 켤레}=\bigl(\overline{T(z)},T(z_1);T(z_2),T(z_3)\bigr).$$
우변의 켤레에서는 $\bar z_k=1/z_k$를 대입하면
$$\overline{(z,z_1;z_2,z_3)}=(\bar z,\bar z_1;\bar z_2,\bar z_3)=\left(\bar z,\frac{1}{z_1};\frac{1}{z_2},\frac{1}{z_3}\right)=\left(\frac{1}{\bar z},z_1;z_2,z_3\right)$$
(마지막 등호는 Möbius 변환 $w\mapsto 1/w$의 교차비 불변성!).
다시 $T$의 교차비 불변성에 의해 우변은 $\bigl(T(1/\bar z),T(z_1);T(z_2),T(z_3)\bigr)$과 같다.
교차비의 첫째 인수가 같으므로 $T(1/\bar z)=\overline{T(z)}$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`상반평면 자기동형사상군 $\mathrm{Aut}(\mathbb H)=\mathrm{PSL}_2(\mathbb R)$`,
        problem: M`상반평면 $\mathbb H$의 모든 자기동형사상 $f\in\mathrm{Aut}(\mathbb H)$은 $f(z)=\dfrac{az+b}{cz+d}$ ($a,b,c,d\in\mathbb R,\ ad-bc=1$) 꼴임을 증명하여라.`,
        hint: M`Cayley 변환 $C(z)=\frac{z-i}{z+i}$로 $\mathrm{Aut}(\mathbb D)$와 켤레 대응을 취한 뒤, 실축을 실축으로 보내는 Möbius 변환의 계수가 실수로 정규화됨을 보이자.`,
        solution: M`
Cayley 변환 $C(z)=\dfrac{z-i}{z+i}$는 $\mathbb H\to\mathbb D$의 등각동형이므로, 임의의 $f\in\mathrm{Aut}(\mathbb H)$에 대해 $g=C\circ f\circ C^{-1}\in\mathrm{Aut}(\mathbb D)$이다.
$\mathrm{Aut}(\mathbb D)$의 모든 원소는 Möbius 변환이므로, $f=C^{-1}\circ g\circ C$ 역시 Möbius 변환 $f(z)=\dfrac{az+b}{cz+d}$ ($ad-bc\ne 0$)이며 실축 $\mathbb R\cup\{\infty\}$를 자기 자신으로 보낸다.

실축의 서로 다른 세 점(예: $0,1,\infty$)의 상이 모두 $\mathbb R\cup\{\infty\}$에 속한다:
- $c=0$이면 $f(z)=\alpha z+\beta$ ($\alpha\ne 0$). $f(0)=\beta\in\mathbb R$, $f(1)-f(0)=\alpha\in\mathbb R$. $\operatorname{Im}f(i)=\alpha>0$이므로 $\alpha>0$이고 $\sqrt\alpha$로 나누어 $a=\sqrt\alpha, d=1/\sqrt\alpha, b=\beta/\sqrt\alpha, c=0$을 실수로 잡으면 $ad-bc=1$.
- $c\ne 0$이면 분자·분모를 $c$로 나누어 $c=1$로 정규화할 수 있다. 그러면 $f(\infty)=a\in\mathbb R$, $f^{-1}(\infty)=-d\in\mathbb R$, 그리고 $f(0)=b/d\in\mathbb R$ ($d=0$이면 $f(1)=a+b\in\mathbb R$)이므로 $a,b,c,d$가 모두 실수이다.
마지막으로 $\operatorname{Im}f(i)=\operatorname{Im}\dfrac{ai+b}{ci+d}=\dfrac{ad-bc}{c^2+d^2}>0$이므로 $ad-bc>0$이다. 네 계수를 모두 $\sqrt{ad-bc}>0$으로 나누면 실수 계수이면서 $ad-bc=1$이 된다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`반원판 위의 정상상태 온도 분포 (Dirichlet 문제)`,
        problem: M`상반원판 $D_+=\{|z|<1,\ \operatorname{Im}z>0\}$에서 조화함수 $u(x,y)$가 지름 $[-1,1]$ 위에서는 $u=0$, 반원 호 $\{|z|=1,\ y>0\}$ 위에서는 $u=1$을 만족할 때, 유계 해 $u(x,y)$를 직교좌표 $(x,y)$의 명시적 식으로 구하여라.`,
        answer: M`$u(x,y)=\dfrac{2}{\pi}\arctan\left(\dfrac{2y}{1-x^2-y^2}\right)$`,
        solution: M`
앞선 예시 2의 등각사상 $w=\dfrac{1+z}{1-z}$은 $D_+$을 제1사분면 $\{u_1>0, v_1>0\}$으로 보내며, 지름 $[-1,1]$을 양의 실축 $\mathbb R_+$로, 상반원 호를 양의 허수축 $i\mathbb R_+$로 보낸다.
제1사분면에서 $\mathbb R_+$ 위 $0$, $i\mathbb R_+$ 위 $1$인 유계 조화함수는 $U(w)=\dfrac{2}{\pi}\operatorname{Arg}(w)$이다.
$w=\dfrac{1+x+iy}{1-x-iy}=\dfrac{(1+x+iy)(1-x+iy)}{(1-x)^2+y^2}=\dfrac{(1-x^2-y^2)+2iy}{(1-x)^2+y^2}$이다.
$D_+$ 안에서는 $1-x^2-y^2>0$이고 $2y>0$이므로 $\operatorname{Arg}(w)=\arctan\left(\dfrac{2y}{1-x^2-y^2}\right)$이다.
따라서
$$u(x,y)=\frac{2}{\pi}\arctan\left(\frac{2y}{1-x^2-y^2}\right).$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`조화함수의 Harnack 부등식`,
        problem: M`열린원판 $D(0,R)$에서 양의 조화함수 $u>0$에 대해, 모든 $0\le r<R$과 $\theta\in\mathbb R$에서 $\dfrac{R-r}{R+r}u(0)\le u(re^{i\theta})\le \dfrac{R+r}{R-r}u(0)$임을 Poisson 적분공식으로 증명하여라.`,
        solution: M`
임의의 $r<\rho<R$에 대해 $u$는 $\overline{D(0,\rho)}$ 근방에서 조화함수이므로 반지름 $\rho$로 스케일링된 Poisson 적분공식이 성립한다:
$$u(re^{i\theta})=\frac{1}{2\pi}\int_{-\pi}^\pi \frac{\rho^2-r^2}{\rho^2-2\rho r\cos(\theta-t)+r^2}\,u(\rho e^{it})\,dt.$$
모든 $\varphi$에 대해 $-1\le\cos\varphi\le 1$이므로 $(\rho-r)^2\le \rho^2-2\rho r\cos\varphi+r^2\le (\rho+r)^2$이다.
따라서 Poisson 핵은 다음 상·하계를 가진다:
$$\frac{\rho-r}{\rho+r}=\frac{\rho^2-r^2}{(\rho+r)^2}\le \frac{\rho^2-r^2}{\rho^2-2\rho r\cos(\theta-t)+r^2}\le \frac{\rho^2-r^2}{(\rho-r)^2}=\frac{\rho+r}{\rho-r}.$$
$u(\rho e^{it})>0$이므로 적분 부등식을 취하고 평균값 성질 $\frac{1}{2\pi}\int_{-\pi}^\pi u(\rho e^{it})\,dt=u(0)$을 대입하면
$$\frac{\rho-r}{\rho+r}u(0)\le u(re^{i\theta})\le \frac{\rho+r}{\rho-r}u(0).$$
이제 $\rho\to R^-$ 극한을 취하면 원하는 Harnack 부등식을 얻는다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`유계 조화함수의 제거가능 특이점 정리`,
        problem: M`구멍난 원판 $D'(0,1)=\{0<|z|<1\}$에서 조화이고 유계($|u(z)|\le M$)인 실함수 $u$는 $z=0$에서의 값을 적절히 정의하여 $D(0,1)$ 전체의 조화함수로 확장할 수 있음을 증명하여라.`,
        hint: M`경계 $|z|=r<1$에서의 값으로 Poisson 적분 $v$를 만든 뒤, $u-v$에 로그 장벽함수 $\pm\varepsilon\ln(|z|/r)$을 더해 환형영역 $\delta\le|z|\le r$에서 최대원리를 적용하고 $\delta\to 0^+$, 이어서 $\varepsilon\to 0^+$를 취하자.`,
        solution: M`
반지름 $r\in(0,1)$을 고정하자. $u$는 원 $|z|=r$ 위에서 연속이므로, 경계값이 $u$와 같은 $D(0,r)$ 위의 유일한 조화함수 $v$ (Poisson 적분)가 존재하고 $|v|\le M$이다.
이제 $w(z)=u(z)-v(z)$는 $D'(0,r)$에서 조화이고 $|w(z)|\le 2M$이며, $|z|=r$에서 $w=0$이다.
임의의 $\varepsilon>0$에 대해 보조 조화함수
$$h_\varepsilon(z)=w(z)+\varepsilon\ln\frac{|z|}{r}$$
를 생각하자. $\ln|z|=\operatorname{Re}\log z$는 $D'(0,r)$에서 국소적으로 조화이므로 $h_\varepsilon$도 조화함수다.
충분히 작은 $\delta\in(0,r)$를 잡아 $2M+\varepsilon\ln(\delta/r)<0$이 되게 하면:
- $|z|=r$에서 $h_\varepsilon(z)=0+0=0$,
- $|z|=\delta$에서 $h_\varepsilon(z)\le 2M+\varepsilon\ln(\delta/r)<0$.
조화함수의 최대원리에 의해 환형영역 $\delta\le |z|\le r$ 전체에서 $h_\varepsilon(z)\le 0$, 즉 $w(z)\le \varepsilon\ln(r/|z|)$이다.
임의의 $z\in D'(0,r)$에 대해 $\delta<|z|$인 충분히 작은 $\delta$를 잡으면 위 부등식이 성립하고, 이제 $\varepsilon\to 0^+$를 취하면 $w(z)\le 0$이다.
$-w$에 같은 논법을 적용하면 $-w(z)\le 0$이므로 모든 $z\in D'(0,r)$에서 $u(z)=v(z)$이다.
따라서 $u(0)=v(0)$으로 정의하면 $u$는 $D(0,1)$ 전체에서 조화함수다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`상반평면의 Poisson 적분공식과 계단 경계값 해`,
        problem: M`상반평면 $\mathbb H$의 경계값 $f(t)$ ($t\in\mathbb R$)에 대한 Poisson 적분공식이 $u(x,y)=\dfrac{1}{\pi}\displaystyle\int_{-\infty}^\infty \frac{y}{(x-t)^2+y^2}f(t)\,dt$임을 확인하고, $f(t)=1$ ($|t|\le 1$), $f(t)=0$ ($|t|>1$)일 때의 해 $u(x,y)$를 구하여라.`,
        answer: M`$u(x,y)=\dfrac{1}{\pi}\left(\arctan\dfrac{1-x}{y}+\arctan\dfrac{1+x}{y}\right)=\dfrac{1}{\pi}\bigl(\operatorname{Arg}(z-1)-\operatorname{Arg}(z+1)\bigr)$`,
        solution: M`
단위원판의 Poisson 적분공식에 Cayley 변환 $\zeta=\frac{t-i}{t+i}$, $w=\frac{z-i}{z+i}$을 대입하면
$$|w|^2=\frac{x^2+(y-1)^2}{x^2+(y+1)^2}\implies 1-|w|^2=\frac{4y}{x^2+(y+1)^2},$$
$$|\zeta-w|^2=\left|\frac{2i(t-z)}{(t+i)(z+i)}\right|^2=\frac{4((x-t)^2+y^2)}{(t^2+1)(x^2+(y+1)^2)},\qquad \frac{d\zeta}{i\zeta}=\frac{2\,dt}{t^2+1}.$$
대입해 정리하면 상반평면의 Poisson 핵 $P_y(x-t)=\dfrac{1}{\pi}\dfrac{y}{(x-t)^2+y^2}$을 얻는다.
이제 $f=\mathbf{1}_{[-1,1]}$을 대입하면
$$u(x,y)=\frac{1}{\pi}\int_{-1}^{1}\frac{y}{(x-t)^2+y^2}\,dt = \frac{1}{\pi}\left[\arctan\frac{t-x}{y}\right]_{t=-1}^{t=1}=\frac{1}{\pi}\left(\arctan\frac{1-x}{y}+\arctan\frac{1+x}{y}\right).$$
기하적으로 이는 점 $z=x+iy$에서 선분 $[-1,1]$을 바라보는 사잇각 $\operatorname{Arg}(z-1)-\operatorname{Arg}(z+1)$을 $\pi$로 나눈 값이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Poisson 핵의 근사항등원 성질과 Dirichlet 해의 경계 연속성`,
        problem: M`Poisson 핵 $P_r(\varphi)=\dfrac{1-r^2}{1-2r\cos\varphi+r^2}$ ($0\le r<1$)이 다음 세 성질 (1) $P_r(\varphi)>0$, (2) $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^\pi P_r(\varphi)\,d\varphi=1$, (3) 임의의 $\delta>0$에 대해 $\sup_{\delta\le|\varphi|\le\pi}P_r(\varphi)\to 0$ ($r\to 1^-$)을 만족함을 보이고, 이를 이용해 $g\in C(\partial\mathbb D)$의 Poisson 적분 $u(re^{i\theta})$가 $r\to 1^-$일 때 $g(e^{i\theta})$로 균등수렴함을 증명하여라.`,
        solution: M`
**(1)** $1-2r\cos\varphi+r^2=(1-r)^2+2r(1-\cos\varphi)\ge (1-r)^2>0$이고 $1-r^2>0$이므로 $P_r(\varphi)>0$.
**(2)** $P_r(\varphi)=\operatorname{Re}\left(\frac{1+re^{i\varphi}}{1-re^{i\varphi}}\right)=1+2\sum_{n=1}^\infty r^n\cos(n\varphi)$ (균등수렴). 항별적분하면 $\int_{-\pi}^\pi \cos(n\varphi)\,d\varphi=0$ ($n\ge 1$)이므로 $\frac{1}{2\pi}\int_{-\pi}^\pi P_r(\varphi)\,d\varphi=1$.
**(3)** $\delta\le|\varphi|\le\pi$이면 $\cos\varphi\le\cos\delta<1$이므로 $1-2r\cos\varphi+r^2\ge (1-r)^2+2r(1-\cos\delta)\ge 2r(1-\cos\delta)$. 따라서
$$0<P_r(\varphi)\le \frac{1-r^2}{2r(1-\cos\delta)}\xrightarrow{r\to 1^-} 0.$$

**균등수렴 증명:** $g\in C(\partial\mathbb D)$는 콤팩트 집합 위에서 유계($|g|\le M$)이고 균등연속이다. 임의의 $\varepsilon>0$에 대해 $\delta>0$을 잡아 $|t|<\delta\implies |g(e^{i(\theta-t)})-g(e^{i\theta})|<\varepsilon/2$ ($\forall\theta$)가 되게 하자.
성질 (2)와 (1)을 이용해 적분을 $|t|<\delta$와 $\delta\le|t|\le\pi$로 나누면
$$|u(re^{i\theta})-g(e^{i\theta})|\le \frac{1}{2\pi}\int_{-\pi}^\pi P_r(t)|g(e^{i(\theta-t)})-g(e^{i\theta})|\,dt \le \frac{\varepsilon}{2}\cdot 1 + 2M\sup_{\delta\le|t|\le\pi}P_r(t).$$
성질 (3)에 의해 $r$이 $1$에 충분히 가까우면 둘째 항이 $\varepsilon/2$보다 작아지므로, 모든 $\theta$에 대해 $|u(re^{i\theta})-g(e^{i\theta})|<\varepsilon$이다.`,
      },
    ],
  },

  // ==================================================================
  // 7. 정규족, Riemann 사상정리와 해석적 연속
  // ==================================================================
  {
    id: 'u-cpx-advanced',
    title: '정규족, Riemann 사상정리와 해석적 연속',
    summary: '콤팩트 균등수렴(Weierstrass 정리), 정규족과 Montel 정리, Riemann 사상정리, 무한곱과 Weierstrass 인수분해, Schwarz 반사원리와 해석적 연속, 감마함수와 리만 제타함수.',
    easy: M`복소해석학의 클라이맥스는 **공간 전체의 구조**와 **특수함수의 해석적 확장**이다.

- **Montel 정리 (해석함수의 볼차노-바이어슈트라스):** 실수 연속함수에서는 유계성만으로 수렴 부분수열을 못 뽑고 "동등연속성"이 추가로 필요하다. 하지만 해석함수는 Cauchy 부등식이 도함수 크기를 자동으로 묶어 주므로 **유계이기만 해도** 수렴 부분수열이 나온다!
- **Riemann 사상정리:** 복소평면 전체 $\mathbb C$만 빼면, 구멍이 없는(단순연결) 열린영역은 모양이 아무리 찌그러져 있어도 전부 **단위열린원판 $\mathbb D$와 등각동형**이다. 위상과 기하의 궁극적 통일 정리다.
- **해석적 연속과 $\Gamma(z), \zeta(s)$:** 멱급수나 적분이 수렴하는 좁은 반평면에서 정의된 함수라도, 함수방정식을 디딤돌 삼아 복소평면 전체로 유일하게 확장할 수 있다. 오일러 감마함수와 리만 제타함수가 대표적이다.`,
    concept: M`
**콤팩트 균등수렴과 정규족(Normal Families).** 열린집합 $\Omega$ 위의 해석함수족 $\mathcal F\subset\mathcal O(\Omega)$가 **정규족**이라는 것은, $\mathcal F$의 임의의 수열 $\{f_n\}$이 $\Omega$의 모든 콤팩트 부분집합 위에서 균등수렴하는 부분수열을 가진다는 뜻이다(Weierstrass 정리에 의해 극한도 $\mathcal O(\Omega)$에 속한다).
- **국소 균등유계성:** 모든 콤팩트 $K\subset\Omega$에 대해 상수 $M_K$가 존재해 $\sup_{f\in\mathcal F,\,z\in K}|f(z)|\le M_K$인 성질.
- **Montel 정리:** $\mathcal F\subset\mathcal O(\Omega)$가 국소 균등유계이면 $\mathcal F$는 정규족이다.

**Riemann 사상정리(Riemann Mapping Theorem).** $\Omega\subsetneq\mathbb C$가 공집합이 아닌 **단순연결영역**이고 $z_0\in\Omega$라 하자. 그러면
$$f(z_0)=0,\qquad f'(z_0)>0$$
을 만족하는 등각동형사상 $f:\Omega\xrightarrow{\sim}\mathbb D$가 **유일하게** 존재한다.
- 핵심 아이디어: 단사 해석함수족 $\mathcal F=\{g:\Omega\to\mathbb D\text{ 단사 해석},\ g(z_0)=0,\ g'(z_0)>0\}$에서 $g'(z_0)$을 최대화하는 극값함수 $f$를 Montel·Hurwitz 정리로 찾은 뒤, 만약 전사가 아니라면 제곱근 트릭으로 더 큰 도함수를 갖는 함수를 만들어 모순을 이끈다.

**무한곱(Infinite Products)과 Weierstrass 인수분해.** 수열 $\{a_n\}$에 대해 $\sum|a_n|<\infty$이면 무한곱 $\prod_{n=1}^\infty(1+a_n)$은 수렴하며, 그 값이 $0$일 필요충분조건은 어떤 항 $1+a_n=0$인 것이다. 콤팩트 부분집합마다 $\sum|f_n(z)|$가 균등수렴하면 $F(z)=\prod(1+f_n(z))$는 해석적이고 영점은 각 인수의 영점의 합집합이다.
- **Weierstrass 인수분해 정리:** $\mathbb C$에서 임의의 고립된 영점 수열 $\{a_n\}$ ($|a_n|\to\infty$)을 원하는 중복도로 갖는 전해석함수가 기본인자 $E_p(u)=(1-u)\exp\left(u+\frac{u^2}{2}+\cdots+\frac{u^p}{p}\right)$의 무한곱으로 존재한다. 대표 예: 오일러 사인 곱
$$\sin(\pi z)=\pi z\prod_{n=1}^\infty\left(1-\frac{z^2}{n^2}\right).$$

**해석적 연속(Analytic Continuation)과 Schwarz 반사원리.** 영역 $\Omega_1$ 위의 해석함수 $f_1$이 더 큰 연결열린집합 $\Omega_2\supset\Omega_1$ 위의 해석함수 $f_2$로 확장될 때, 항등정리에 의해 확장은 존재하면 **유일**하다. (다만 원점 주위를 돌면 다른 분지로 갈 수 있으며, 단위원 $|z|=1$ 너머로 아예 확장 불가능한 **자연경계**도 존재한다.)
- **Schwarz 반사원리:** 실축 구간 $I$에 대칭인 영역 $\Omega$의 상반부 $\Omega^+=\Omega\cap\mathbb H$에서 해석이고 $\Omega^+\cup I$에서 연속이며 $I$ 위에서 실수값을 갖는 $f$는, 하반부에 $f(z)=\overline{f(\bar z)}$로 정의함으로써 $\Omega$ 전체의 해석함수로 확장된다.

**감마함수 $\Gamma(z)$와 리만 제타함수 $\zeta(s)$.**
- **감마함수:** $\operatorname{Re}z>0$에서 $\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}\,dt$로 정의되어 $\Gamma(z+1)=z\Gamma(z)$를 만족한다. 이 함수방정식으로 $\mathbb C\setminus\{0,-1,-2,\dots\}$까지 유리형 확장되며 $z=-n$ ($n\ge 0$)에서 단순극(유수 $\frac{(-1)^n}{n!}$)을 갖고, 오일러 반사공식 $\Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin(\pi z)}$에 의해 영점이 없다($1/\Gamma$는 전해석함수).
- **리만 제타함수:** $\operatorname{Re}s>1$에서 $\zeta(s)=\sum_{n=1}^\infty n^{-s}=\prod_{p\text{ 소수}}(1-p^{-s})^{-1}$ (오일러 곱). $\zeta(s)$는 $\mathbb C\setminus\{1\}$ 전체로 유리형 확장되며 $s=1$에서 유수 $1$인 유일한 단순극을 가진다. 완비 제타함수 $\xi(s)=\pi^{-s/2}\Gamma(s/2)\zeta(s)$는 대칭 함수방정식 $\xi(s)=\xi(1-s)$를 만족한다.

> 핵심 요약: Weierstrass 인수분해는 "다항식의 인수분해를 전해석함수로 일반화한 것"이고, Riemann 사상정리는 "해석학(Montel)이 기하학(등각동형)을 정복한 대표적 승리"다.
`,
    proofs: [
      {
        title: M`Montel 정리 (국소 균등유계 $\implies$ 정규족)`,
        statement: M`열린집합 $\Omega$에서 해석함수족 $\mathcal F\subset\mathcal O(\Omega)$가 국소 균등유계이면, 임의의 수열 $\{f_n\}\subset\mathcal F$는 $\Omega$의 모든 콤팩트 부분집합 위에서 균등수렴하는 부분수열을 가진다.`,
        proof: M`
**1단계 (콤팩트 소진과 동등연속성):** $\Omega$를 콤팩트 부분집합들의 증가열 $K_1\subset K_2\subset\cdots$ ($\bigcup K_m=\Omega$, $K_m\subset K_{m+1}^\circ$)로 덮자(예: $K_m=\{z\in\Omega:|z|\le m,\ \operatorname{dist}(z,\partial\Omega)\ge 1/m\}$).
고정된 $K_m$에 대해 $r=\frac12\operatorname{dist}(K_m,\partial K_{m+1})>0$이라 두고, 콤팩트 집합 $L_m=\{z:\operatorname{dist}(z,K_m)\le r\}\subset K_{m+1}$ 위에서 $\mathcal F$의 균등상계 $M=\sup_{f\in\mathcal F,\,\zeta\in L_m}|f(\zeta)|<\infty$를 잡자.
임의의 $z,w\in K_m$ ($|z-w|<r/2$)에 대해 선분 $[z,w]$ 위의 각 점 $\xi$에서 원 $|\zeta-\xi|=r/2$에 Cauchy 부등식을 쓰면
$$|f'(\xi)|\le \frac{M}{r/2}=\frac{2M}{r}\qquad (\forall f\in\mathcal F).$$
따라서 선적분 ML-부등식에 의해 모든 $f\in\mathcal F$와 $z,w\in K_m$ ($|z-w|<r/2$)에 대해
$$|f(z)-f(w)|=\left|\int_{[w,z]}f'(\xi)\,d\xi\right|\le \frac{2M}{r}|z-w|.$$
즉 $\mathcal F$는 $K_m$ 위에서 균등유계이면서 동시에 **동등연속(equicontinuous)**이다.

**2단계 (Arzelà-Ascoli 정리와 대각선 논법):** 임의의 수열 $\{f_n\}\subset\mathcal F$에 대해, Arzelà-Ascoli 정리를 $K_1$에 적용해 $K_1$ 위에서 균등수렴하는 부분수열 $\{f_{1,n}\}$을 뽑는다. 귀납적으로 $\{f_{m-1,n}\}$에서 $K_m$ 위에서 균등수렴하는 부분수열 $\{f_{m,n}\}$을 뽑는다.
이제 대각선 부분수열 $g_k=f_{k,k}$를 택하면, 임의의 콤팩트 집합 $K\subset\Omega$는 어떤 $K_m$에 포함되므로 $\{g_k\}$는 $K_m$ (따라서 $K$) 위에서 균등수렴한다.`,
      },
      {
        title: 'Riemann 사상정리 (존재성과 유일성)',
        statement: M`단순연결영역 $\Omega\subsetneq\mathbb C$와 $z_0\in\Omega$에 대해 $f(z_0)=0,\ f'(z_0)>0$인 등각동형 $f:\Omega\xrightarrow{\sim}\mathbb D$가 유일하게 존재한다.`,
        proof: M`
**1단계 ($\mathcal F\ne\emptyset$):** 가족 $\mathcal F=\{g:\Omega\to\mathbb D\text{ 단사 해석},\ g(z_0)=0,\ g'(z_0)>0\}$을 생각하자.
$\Omega\ne\mathbb C$이므로 $a\in\mathbb C\setminus\Omega$가 존재한다. $\Omega$가 단순연결이고 $z-a\ne 0$이므로 해석적 제곱근 $h(z)=\sqrt{z-a}$가 $\Omega$에서 일가로 존재한다. $h$는 단사이고, $h(\Omega)$가 어떤 열린원판 $D(w_0,r)$을 포함하면 $h(\Omega)$는 $-D(w_0,r)=D(-w_0,r)$과 만나지 않는다($h(z_1)=-h(z_2)\implies z_1=z_2\implies h=0$ 모순).
따라서 $\tilde g(z)=\dfrac{r}{h(z)+w_0}$는 $\Omega$에서 단사이고 유계($|\tilde g|<1$)다. 여기에 $\mathrm{Aut}(\mathbb D)$ 원소를 합성해 $g(z_0)=0, g'(z_0)>0$으로 정규화하면 $g\in\mathcal F$, 즉 $\mathcal F\ne\emptyset$이다.

**2단계 (극값함수의 존재):** $\mathcal F$는 $|\cdot|<1$로 균등유계이므로 Montel 정리에 의해 정규족이며, Cauchy 부등식으로 $S=\sup_{g\in\mathcal F}g'(z_0)<\infty$ (또한 $S>0$)다.
$f_n'(z_0)\to S$인 수열 $\{f_n\}\subset\mathcal F$에서 콤팩트 균등수렴하는 부분수열을 뽑아 극한을 $f\in\mathcal O(\Omega)$라 하자.
Weierstrass 정리에 의해 $f(z_0)=0$, $f'(z_0)=S>0$이므로 $f$는 비상수다.
최대절댓값 원리로 $f(\Omega)\subset\mathbb D$이며, 임의의 $w_1\in\Omega$에 대해 $f_n(z)-f_n(w_1)$이 $\Omega\setminus\{w_1\}$에서 영점이 없으므로 Hurwitz 정리에 의해 $f(z)-f(w_1)$도 영점이 없다(비상수이므로). 즉 $f$는 단사이고 $f\in\mathcal F$다.

**3단계 (전사성 — 제곱근 트릭):** $f$가 전사가 아니라고 가정하여 $\alpha\in\mathbb D\setminus f(\Omega)$를 잡자.
$\varphi_\alpha(w)=\frac{w-\alpha}{1-\bar\alpha w}\in\mathrm{Aut}(\mathbb D)$에 대해 $\varphi_\alpha\circ f:\Omega\to\mathbb D\setminus\{0\}$은 단순연결영역 $\Omega$에서 $0$이 되지 않으므로 해석적 제곱근 $q(z)=\sqrt{\varphi_\alpha(f(z))}$가 존재하고 $q:\Omega\to\mathbb D$는 단사다.
$\beta=q(z_0)\in\mathbb D$ ($\beta^2=-\alpha$)라 하고 $g_0=\varphi_\beta\circ q$를 두면 $g_0:\Omega\to\mathbb D$는 단사이고 $g_0(z_0)=0$이다.
위상 회전 $e^{i\gamma}$을 곱해 $g=e^{i\gamma}g_0\in\mathcal F$로 만들자.
이제 $s(w)=w^2$이라 두면 $f=\Psi\circ g_0$, 여기서 $\Psi=\varphi_{-\alpha}\circ s\circ\varphi_{-\beta}:\mathbb D\to\mathbb D$는 $\Psi(0)=\varphi_{-\alpha}(\beta^2)=\varphi_{-\alpha}(-\alpha)=0$을 만족하지만 $s$ 때문에 단사가 아니다($\mathrm{Aut}(\mathbb D)$가 아님).
따라서 Schwarz 보조정리에 의해 $|\Psi'(0)|<1$이 엄격히 성립하며, 연쇄법칙으로
$$S=f'(z_0)=|\Psi'(0)|\,|g_0'(z_0)| < |g_0'(z_0)| = g'(z_0)$$
이 되어 $S$의 최대성에 모순이다. 그러므로 $f(\Omega)=\mathbb D$ (전사)다.

**4단계 (유일성):** $f_1, f_2$가 조건을 만족하면 $h=f_2\circ f_1^{-1}\in\mathrm{Aut}(\mathbb D)$는 $h(0)=0,\ h'(0)=f_2'(z_0)/f_1'(z_0)>0$을 만족한다. $\mathrm{Aut}(\mathbb D)$ 분류에 의해 $h(w)=e^{i\theta}w$이고 $h'(0)=e^{i\theta}>0$이므로 $h(w)=w$, 즉 $f_1=f_2$다.`,
      },
      {
        title: 'Schwarz 반사원리 (Schwarz Reflection Principle)',
        statement: M`실축에 대칭인 영역 $\Omega$의 상반부 $\Omega^+=\Omega\cap\mathbb H$에서 해석적이고 $\Omega^+\cup I$ ($I=\Omega\cap\mathbb R$)에서 연속이며 $I$ 위에서 실수값을 갖는 $f$는, $\Omega^-$에서 $f(z)=\overline{f(\bar z)}$로 정의할 때 $\Omega$ 전체에서 해석적이다.`,
        proof: M`
확장된 함수 $F:\Omega\to\mathbb C$를 $\Omega^+\cup I$에서는 $f(z)$, $\Omega^-=\Omega\cap\{\operatorname{Im}z<0\}$에서는 $\overline{f(\bar z)}$로 정의하자.
1. **$\Omega^-$에서의 해석성:** 1단원 문제 10에서 증명했듯 $z\mapsto\overline{f(\bar z)}$는 $\Omega^-$에서 복소미분가능하며 도함수는 $\overline{f'(\bar z)}$다.
2. **$I$ 위에서의 연속성:** $x_0\in I$에서 $f(x_0)\in\mathbb R$이므로 $\overline{f(x_0)}=f(x_0)$. $\Omega^-$에서 $z\to x_0$일 때 $\bar z\to x_0$ ($\bar z\in\Omega^+$)이므로 $F(z)=\overline{f(\bar z)}\to \overline{f(x_0)}=f(x_0)=F(x_0)$. 따라서 $F$는 $\Omega$ 전체에서 연속이다.
3. **$I$ 근방에서의 해석성 (Morera 정리):** $I$ 위의 임의의 점 주위의 열린원판 $D\subset\Omega$에서 임의의 닫힌 삼각형 $T\subset D$에 대해 $\oint_{\partial T}F(z)\,dz=0$임을 보이면 된다.
   - $T$가 $\Omega^+$ 또는 $\Omega^-$에 완전히 놓이면 Cauchy 정리에 의해 $0$이다.
   - $T$가 실축 $I$와 만나면, $I$를 따라 $T$를 위·아래 조각으로 나누고 각각을 실축에서 $\pm i\varepsilon$만큼 띄운 내부 다각형 $T_\varepsilon^+\subset\Omega^+$와 $T_\varepsilon^-\subset\Omega^-$에 대해 $\oint_{\partial T_\varepsilon^\pm}F(z)\,dz=0$이다.
   - $F$가 $T$에서 균등연속이므로 $\varepsilon\to 0^+$를 취하면 실축 위의 왕복 변이 서로 상쇄되어 $\oint_{\partial T}F(z)\,dz=0$이다.

Morera 정리에 의해 $F$는 $D$ (따라서 $\Omega$ 전체)에서 해석적이다.`,
      },
      {
        title: M`감마함수 $\Gamma(z)$의 유리형 확장과 극점의 유수`,
        statement: M`$\Gamma(z)=\displaystyle\int_0^\infty t^{z-1}e^{-t}\,dt$ ($\operatorname{Re}z>0$)는 $\mathbb C\setminus\{0,-1,-2,\dots\}$ 전체로 유리형 확장되며, 각 음이 아닌 정수 $n$에 대해 $z=-n$은 단순극이고 $\operatorname{Res}(\Gamma;-n)=\dfrac{(-1)^n}{n!}$이다.`,
        proof: M`
**1단계 ($\operatorname{Re}z>0$에서의 해석성과 함수방정식):** 콤팩트 부분집합 $0<a\le\operatorname{Re}z\le b$에서 $|t^{z-1}e^{-t}|\le t^{a-1}e^{-t}$ ($0<t\le 1$), $t^{b-1}e^{-t}$ ($t\ge 1$)로 지배되므로 $\Gamma(z)$는 $\operatorname{Re}z>0$에서 해석적이다(Morera 정리 + Fubini 정리로 삼각형 적분 $0$).
부분적분을 적용하면 $\operatorname{Re}z>0$에서
$$\Gamma(z+1)=\int_0^\infty t^z e^{-t}\,dt = \Bigl[-t^z e^{-t}\Bigr]_0^\infty + z\int_0^\infty t^{z-1}e^{-t}\,dt = z\Gamma(z).$$

**2단계 (유리형 확장):** 함수방정식을 거꾸로 쓰면
$$\Gamma(z)=\frac{\Gamma(z+1)}{z}=\frac{\Gamma(z+2)}{z(z+1)}=\cdots=\frac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}.$$
우변의 분자 $\Gamma(z+n+1)$은 $\operatorname{Re}z>-(n+1)$에서 해석적이고, 분모의 영점은 $z=0,-1,\dots,-n$뿐이다.
항등정리에 의해 서로 다른 $n$에 대한 정의들이 겹치는 영역에서 일치하므로, $\Gamma(z)$는 $\mathbb C$ 전체의 유리형 함수로 유일하게 확장되며 극점은 $z=-n$ ($n=0,1,2,\dots$)뿐이다.

**3단계 ($z=-n$에서의 유수):** 위 공식에서 $z=-n$은 분모의 단순영점이고 분자는 $\Gamma(1)=1\ne 0$이므로 $z=-n$은 단순극이며
$$\operatorname{Res}(\Gamma;-n)=\lim_{z\to -n}(z+n)\frac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}=\frac{\Gamma(1)}{(-n)(-n+1)\cdots(-1)}=\frac{1}{(-1)^n n!}=\frac{(-1)^n}{n!}.$$`,
      },
    ],
    examples: [
      {
        title: '오일러 사인 무한곱의 로그미분과 바젤 문제 재유도',
        problem: M`오일러 사인 공식 $\sin(\pi z)=\pi z\displaystyle\prod_{n=1}^\infty\left(1-\frac{z^2}{n^2}\right)$의 양변에 로그미분을 취하여 $\pi\cot(\pi z)$의 부분분수 전개를 구하고, $z=0$ 근방의 계수 비교로 $\zeta(2)=\dfrac{\pi^2}{6}$를 유도하여라.`,
        solution: M`
$z\notin\mathbb Z$에서 무한곱의 양변에 로그미분 $\frac{d}{dz}\log(\cdot)$을 적용하면(콤팩트 절대균등수렴이므로 항별미분 가능)
$$\pi\cot(\pi z)=\frac{1}{z}+\sum_{n=1}^\infty \frac{-2z/n^2}{1-z^2/n^2}=\frac{1}{z}+\sum_{n=1}^\infty \frac{2z}{z^2-n^2}.$$
$|z|<1$에서 $\dfrac{2z}{z^2-n^2}=-\dfrac{2z}{n^2}\cdot\dfrac{1}{1-z^2/n^2}=-2\sum_{k=1}^\infty \dfrac{z^{2k-1}}{n^{2k}}$이므로 이중합의 순서를 바꾸면
$$\pi\cot(\pi z)=\frac{1}{z}-2\sum_{k=1}^\infty \zeta(2k)\,z^{2k-1}\qquad (0<|z|<1).$$
한편 $\pi\cot(\pi z)=\dfrac{1}{z}-\dfrac{\pi^2}{3}z-\dfrac{\pi^4}{45}z^3-\cdots$이므로 $z^1$의 계수를 비교하면 $-2\zeta(2)=-\dfrac{\pi^2}{3}$, 즉 $\zeta(2)=\dfrac{\pi^2}{6}$ (덤으로 $z^3$ 계수에서 $\zeta(4)=\dfrac{\pi^4}{90}$)를 얻는다.`,
      },
      {
        title: '감마함수 반사공식과 반정수 값',
        problem: M`오일러 반사공식 $\Gamma(z)\Gamma(1-z)=\dfrac{\pi}{\sin(\pi z)}$ ($z\notin\mathbb Z$)을 이용해 (1) $\Gamma(1/2)=\sqrt\pi$를 보이고, (2) $1/\Gamma(z)$가 전해석함수임을 설명하여라.`,
        solution: M`
(1) $z=\frac12$을 대입하면 $\Gamma\left(\frac12\right)^2=\dfrac{\pi}{\sin(\pi/2)}=\pi$. 정의 적분 $\Gamma(1/2)=\int_0^\infty t^{-1/2}e^{-t}\,dt>0$이므로 $\Gamma(1/2)=\sqrt\pi$다.

(2) $\Gamma(z)=\dfrac{\pi}{\sin(\pi z)\Gamma(1-z)}$이다. 만약 어떤 $z_0\in\mathbb C$에서 $\Gamma(z_0)=0$이라면:
- $z_0\notin\mathbb Z$일 때 $\sin(\pi z_0)\ne 0$이고 $\Gamma(1-z_0)$도 유한하므로 우변이 $0$이 될 수 없어 모순이다.
- $z_0\in\mathbb Z$일 때는 $z_0\ge 1$이면 $\Gamma(z_0)=(z_0-1)!\ne 0$, $z_0\le 0$이면 극점이므로 영점이 아니다.
따라서 $\Gamma(z)$는 $\mathbb C$ 어디에서도 영점을 갖지 않는다. 그 역수 $1/\Gamma(z)$는 극점이 전혀 없으며 $\Gamma$의 단순극 $z=0,-1,-2,\dots$이 $1/\Gamma$의 단순영점이 되는 **전해석함수**다.`,
      },
      {
        title: '해석적 연속과 자연경계 대비',
        problem: M`(1) $f_1(z)=\displaystyle\sum_{n=0}^\infty z^n$ ($|z|<1$)은 단위원 너머로 해석적 연속이 가능함을 보이고, (2) $f_2(z)=\displaystyle\sum_{n=0}^\infty z^{2^n}$ ($|z|<1$)은 단위원 위의 모든 $2^k$제곱근 $e^{2\pi i m/2^k}$에서 발산함을 보여라.`,
        solution: M`
(1) $|z|<1$에서 $f_1(z)=\dfrac{1}{1-z}$이며, 우변은 $\mathbb C\setminus\{1\}$ 전체에서 해석적이다. 따라서 단위원 $|z|=1$의 $z=1$을 제외한 모든 점을 넘어 해석적 연속이 가능하다.

(2) $f_2$는 함수방정식 $f_2(z)=z+f_2(z^2)$를 만족한다. 반복 적용하면
$$f_2(z)=z+z^2+z^4+\cdots+z^{2^{k-1}}+f_2(z^{2^k}).$$
이제 $w=e^{2\pi i m/2^k}$ (임의의 $2^k$제곱근)이라 하고 $z=rw$ ($r\to 1^-$)로 방사 방향 극한을 취하자.
그러면 $z^{2^k}=r^{2^k}w^{2^k}=r^{2^k}\in(0,1)$이므로
$$f_2(rw)=P_k(rw)+\sum_{j=0}^\infty r^{2^{k+j}}$$
($P_k$는 유한 다항식). $r\to 1^-$일 때 $\sum_{j=0}^\infty r^{2^{k+j}}\to +\infty$이므로 $|f_2(rw)|\to\infty$다.
이러한 점들 $\{e^{2\pi i m/2^k}\}$은 단위원 $|z|=1$에서 **조밀**하므로, 단위원의 어느 작은 호를 통해서도 해석적 연속이 불가능하다(자연경계).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`무한곱의 수렴 판정과 값 계산`,
        problem: M`(1) $\displaystyle\prod_{n=2}^\infty\left(1-\frac{1}{n^2}\right)$의 값을 구하여라. (2) 무한곱 $G(z)=\displaystyle\prod_{n=1}^\infty\left(1+\frac{z}{n}\right)e^{-z/n}$이 $\mathbb C$ 전체에서 전해석함수로 수렴함을 보이고 모든 영점을 구하여라.`,
        answer: M`(1) $\dfrac12$, (2) 전해석함수로 수렴, 영점은 $z=-1,-2,-3,\dots$ (모두 단순영점)`,
        solution: M`
(1) 부분곱 $P_N=\prod_{n=2}^N\dfrac{(n-1)(n+1)}{n^2}=\dfrac{1\cdot 3}{2^2}\cdot\dfrac{2\cdot 4}{3^2}\cdots\dfrac{(N-1)(N+1)}{N^2}=\dfrac{N+1}{2N}\xrightarrow{N\to\infty}\dfrac12$.

(2) 임의의 $R>0$에 대해 $|z|\le R$과 $n>2R$을 잡자. $\left|\frac{z}{n}\right|<\frac12$이므로
$$\operatorname{Log}\left(\left(1+\frac{z}{n}\right)e^{-z/n}\right)=\operatorname{Log}\left(1+\frac{z}{n}\right)-\frac{z}{n}=-\frac{z^2}{2n^2}+\frac{z^3}{3n^3}-\cdots.$$
절댓값이 $\le \dfrac{R^2}{n^2}$이므로 $1+f_n(z)=\left(1+\frac{z}{n}\right)e^{-z/n}$에서 $|f_n(z)|=O\left(\dfrac{R^2}{n^2}\right)$이다.
$\sum_{n=1}^\infty \frac{1}{n^2}<\infty$이므로 콤팩트 부분집합마다 절대균등수렴하여 $G(z)$는 전해석함수이고, 각 인수 $1+\frac{z}{n}=0$에서 오는 $z=-1,-2,-3,\dots$이 모든 단순영점이다.`,
      },
      {
        difficulty: 1,
        title: M`감마함수의 특수값과 극점 유수`,
        problem: M`감마함수의 함수방정식과 $\Gamma(1/2)=\sqrt\pi$를 이용해 $\Gamma(5/2)$, $\Gamma(-3/2)$, 그리고 $\operatorname{Res}(\Gamma;-3)$을 구하여라.`,
        answer: M`$\Gamma(5/2)=\dfrac{3\sqrt\pi}{4}$, $\Gamma(-3/2)=\dfrac{4\sqrt\pi}{3}$, $\operatorname{Res}(\Gamma;-3)=-\dfrac16$`,
        solution: M`
- $\Gamma(5/2)=\dfrac32\Gamma(3/2)=\dfrac32\cdot\dfrac12\Gamma(1/2)=\dfrac{3\sqrt\pi}{4}$.
- $\Gamma(1/2)=-\dfrac12\Gamma(-1/2)=\left(-\dfrac12\right)\left(-\dfrac32\right)\Gamma(-3/2)=\dfrac34\Gamma(-3/2)$, 따라서 $\Gamma(-3/2)=\dfrac{4\sqrt\pi}{3}$.
- $\operatorname{Res}(\Gamma;-n)=\dfrac{(-1)^n}{n!}$에 $n=3$을 대입하면 $\operatorname{Res}(\Gamma;-3)=\dfrac{(-1)^3}{3!}=-\dfrac16$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`정규족과 비정규족의 판별`,
        problem: M`(1) $\mathcal F_1=\{z^n:n\ge 1\}$은 단위열린원판 $\mathbb D$에서는 정규족이지만 $\mathbb C$에서는 정규족이 아님을 증명하여라. (2) $\mathcal F_2=\{nz:n\ge 1\}$은 $\mathbb D$에서 정규족이 아님을 증명하여라.`,
        solution: M`
(1) $\mathbb D$에서 모든 $n\ge 1$에 대해 $|z^n|<1$로 균등유계이므로 Montel 정리에 의해 $\mathcal F_1$은 $\mathbb D$에서 정규족이다(실제로 $z^n\to 0$이 콤팩트 균등수렴).
반면 $\mathbb C$에서는 $|z|=2$에서 $|z^n|=2^n\to\infty$이므로 어떤 부분수열도 콤팩트 집합 $\{|z|\le 2\}$ 위에서 수렴할 수 없다. 따라서 $\mathbb C$에서는 정규족이 아니다.

(2) $f_n(z)=nz$는 $z=0$에서는 $f_n(0)=0$으로 수렴하지만 $z=1/2\in\mathbb D$에서는 $|f_n(1/2)|=n/2\to\infty$로 발산한다. 따라서 $\{f_n\}$의 어떤 부분수열도 콤팩트 집합 $\{0,1/2\}\subset\mathbb D$ 위에서 수렴할 수 없으므로 $\mathcal F_2$는 $\mathbb D$에서 정규족이 아니다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`단위원 값을 갖는 해석함수의 Schwarz 반사`,
        problem: M`상반평면 $\mathbb H$에서 해석이고 $\mathbb H\cup(a,b)$까지 연속이며 열린구간 $(a,b)\subset\mathbb R$ 위에서 $|f(x)|=1$ (그리고 $f$는 $\mathbb H$에서 영점이 없음)을 만족하는 $f$가 하반평면으로 $F(z)=1/\overline{f(\bar z)}$에 의해 해석적으로 확장됨을 증명하여라.`,
        hint: M`Cayley 변환으로 단위원을 실축으로 옮기거나, $g(z)=i\log f(z)$가 $(a,b)$ 위에서 실수값을 가짐을 이용하자.`,
        solution: M`
구간 $(a,b)$의 각 점 $x_0$ 주위의 충분히 작은 상반원판 $U^+=D(x_0,r)\cap\mathbb H$에서 $f$는 $0$이 되지 않으므로 해석적 로그 $\log f(z)$가 존재한다.
$g(z)=-i\log f(z)=\arg f(z)-i\ln|f(z)|$로 두면 $g$는 $U^+$에서 해석이고 $U^+\cup(x_0-r,x_0+r)$에서 연속이며, 구간 $(x_0-r,x_0+r)$ 위에서는 $|f(x)|=1\implies \ln|f(x)|=0$이므로 $g(x)\in\mathbb R$이다.
Schwarz 반사원리에 의해 $g$는 하반원판 $U^-$로 $G(z)=\overline{g(\bar z)}$까지 해석적으로 확장된다.
이제 $F(z)=e^{iG(z)}$를 정의하면 $U^+$에서는 $e^{ig(z)}=f(z)$이고, $U^-$에서는
$$F(z)=e^{i\overline{g(\bar z)}}=\frac{1}{\overline{e^{ig(\bar z)}}}=\frac{1}{\overline{f(\bar z)}}$$
이다($\overline{e^w}=e^{\bar w}$이므로 $\overline{e^{ig}}=e^{-i\bar g}$, 역수는 $e^{i\bar g}$).
항등정리에 의해 이 확장은 전체 영역에서 일치하며, $f$가 하반평면(엄밀히는 영점의 반사점 제외 유리형)으로 $1/\overline{f(\bar z)}$로 확장된다.`,
      },
      {
        difficulty: 2,
        title: M`리만 제타함수의 오일러 곱과 산술함수 디리클레 급수`,
        problem: M`$\operatorname{Re}s>1$에서 오일러 곱 $\zeta(s)=\displaystyle\prod_{p\text{ 소수}}\frac{1}{1-p^{-s}}$을 이용해 다음 두 항등식을 유도하여라: (1) $\dfrac{1}{\zeta(s)}=\displaystyle\sum_{n=1}^\infty \frac{\mu(n)}{n^s}$ ($\mu$: 뫼비우스 함수), (2) $-\dfrac{\zeta'(s)}{\zeta(s)}=\displaystyle\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$ ($\Lambda$: 폰 망골트 함수, $n=p^k$이면 $\ln p$, 그 외 $0$).`,
        answer: M`(1) $\prod_p(1-p^{-s})=\sum_{n=1}^\infty\frac{\mu(n)}{n^s}$, (2) $\sum_p\frac{\ln p}{p^s-1}=\sum_{n=1}^\infty\frac{\Lambda(n)}{n^s}$`,
        solution: M`
(1) $\operatorname{Re}s>1$에서 $\sum_p p^{-\operatorname{Re}s}<\infty$이므로 오일러 곱이 절대수렴하여 $\zeta(s)\ne 0$이고 역수는
$$\frac{1}{\zeta(s)}=\prod_p(1-p^{-s}).$$
이를 전개하면 소인수분해의 유일성에 의해 제곱인수가 없는 자연수 $n=p_1\cdots p_r$에는 $(-1)^r=\mu(n)$이, 제곱인수가 있는 자연수에는 $0=\mu(n)$이 계수로 붙는다(절대수렴하므로 재배열 정당). 따라서 $\dfrac{1}{\zeta(s)}=\sum_{n=1}^\infty \dfrac{\mu(n)}{n^s}$.

(2) 오일러 곱에 로그를 취하면 $\log\zeta(s)=-\sum_p\log(1-p^{-s})=\sum_p\sum_{k=1}^\infty \dfrac{p^{-ks}}{k}$.
콤팩트 균등수렴이므로 $s$에 대해 항별미분하고 $-1$을 곱하면
$$-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k=1}^\infty \frac{\ln p}{p^{ks}}=\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`Vitali 수렴정리 (Montel 정리의 응용)`,
        problem: M`연결열린집합 $\Omega$에서 국소 균등유계인 해석함수열 $\{f_n\}$이 $\Omega$ 안에 극한점을 갖는 집합 $E\subset\Omega$의 모든 점에서 점별수렴하면, $\{f_n\}$은 $\Omega$의 모든 콤팩트 부분집합 위에서 어떤 해석함수 $f$로 균등수렴함을 증명하여라.`,
        hint: M`임의의 두 수렴 부분수열의 극한이 $E$ 위에서 같으므로 항등정리에 의해 $\Omega$ 전체에서 같아진다!`,
        solution: M`
$\{f_n\}$이 국소 균등유계이므로 Montel 정리에 의해 $\{f_n\}$은 정규족이다.
만약 $\{f_{n_k}\}$와 $\{f_{m_k}\}$가 $\Omega$에서 각각 $f,g\in\mathcal O(\Omega)$로 콤팩트 균등수렴하는 두 부분수열이라면, 모든 $z\in E$에서
$$f(z)=\lim_{k\to\infty}f_{n_k}(z)=\lim_{n\to\infty}f_n(z)=\lim_{k\to\infty}f_{m_k}(z)=g(z).$$
집합 $E$가 $\Omega$ 안에 극한점을 가지므로 항등정리에 의해 $\Omega$ 전체에서 $f\equiv g$이다.
즉 $\{f_n\}$의 모든 수렴 부분수열은 **유일한 극한 $f$**를 가진다.

이제 $\{f_n\}$ 자체가 $f$로 콤팩트 균등수렴함을 귀류법으로 보이자. 만약 어떤 콤팩트 집합 $K\subset\Omega$와 $\varepsilon>0$이 존재해 무한히 많은 $n_j$에 대해 $\sup_{z\in K}|f_{n_j}(z)-f(z)|\ge\varepsilon$이라면, 정규족 성질로 $\{f_{n_j}\}$에서 콤팩트 균등수렴하는 부분수열을 뽑을 수 있다. 위에서 보인 바에 따라 그 부분수열의 극한은 반드시 $f$여야 하는데, 이는 $\sup_K|f_{n_j}-f|\ge\varepsilon$에 모순이다. 따라서 $f_n\to f$가 콤팩트 균등수렴한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`복소평면 $\mathbb C$는 단위열린원판 $\mathbb D$와 등각동형이 아니다`,
        problem: M`Riemann 사상정리에서 $\Omega\subsetneq\mathbb C$ 조건이 필수적임을(즉 $\mathbb C$와 $\mathbb D$는 등각동형이 아님을) 증명하고, 단순연결이 아닌 구멍난 원판 $\mathbb D\setminus\{0\}$ 역시 $\mathbb D$와 등각동형이 아님을 증명하여라.`,
        solution: M`
1. **$\mathbb C\not\cong\mathbb D$:** 등각동형 $f:\mathbb C\to\mathbb D$가 존재한다고 가정하자. 그러면 $f$는 전해석함수이면서 $|f(z)|<1$로 유계다. Liouville 정리에 의해 $f$는 상수함수여야 하므로 전단사성에 모순이다.

2. **$\mathbb D\setminus\{0\}\not\cong\mathbb D$:** 등각동형 $f:\mathbb D\setminus\{0\}\to\mathbb D$가 존재한다고 가정하자. $|f(z)|<1$로 유계이므로 Riemann 제거가능 특이점 정리에 의해 $f$는 $z=0$을 포함한 $\mathbb D$ 전체의 해석함수 $\tilde f:\mathbb D\to\mathbb C$로 확장된다.
   열린사상정리에 의해 $\tilde f(0)\in\tilde f(\mathbb D)$이고(최대절댓값 원리로 $|\tilde f(0)|<1$, 즉 $\tilde f(0)\in\mathbb D$), $f$가 전사이므로 어떤 $z_1\in\mathbb D\setminus\{0\}$에 대해 $f(z_1)=\tilde f(0)$이다.
   서로소 열린근방 $U_0\ni 0$과 $U_1\ni z_1$에 대해 열린사상정리로 $\tilde f(U_0)$과 $\tilde f(U_1)$이 모두 $\tilde f(0)$을 포함하는 열린집합이므로 교집합에 $\tilde f(0)$과 다른 점 $w$가 존재한다. 그러면 $U_0\setminus\{0\}$의 한 점과 $U_1$의 한 점이 같은 값 $w$로 사상되어 $f$의 단사성에 모순이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`원판 사슬을 따른 해석적 연속과 모노드로미(Monodromy)`,
        problem: M`원판 $D(1,1)$에서 정의된 멱급수 $f_0(z)=\displaystyle\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}(z-1)^n$을 원점 주위의 단위원 $|z|=1$을 따라 반시계방향으로 한 바퀴 해석적 연속하면, 출발점 $z=1$로 돌아왔을 때 원래 함수와 $2\pi i$만큼 달라짐을 보여라.`,
        solution: M`
$D(1,1)$에서 $f_0(z)=\operatorname{Log} z=\ln|z|+i\theta$ ($-\frac{\pi}{2}<\theta<\frac{\pi}{2}$)이다.
단위원을 따라 중심 $z_k=e^{i k\pi/2}$ ($k=0,1,2,3,4$), 반지름 $1$인 원판 사슬 $D_k=D(z_k,1)$을 잡자. 각 인접한 원판 $D_k\cap D_{k+1}$은 연결열린집합이다.
- $D_0=D(1,1)$: $f_0(z)=\ln|z|+i\theta$, $\theta\in(-\frac{\pi}{2},\frac{\pi}{2})$.
- $D_1=D(i,1)$: $f_1(z)=\ln|z|+i\theta$, $\theta\in(0,\pi)$ ($D_0\cap D_1$은 제1사분면이므로 $f_0=f_1$).
- $D_2=D(-1,1)$: $f_2(z)=\ln|z|+i\theta$, $\theta\in(\frac{\pi}{2},\frac{3\pi}{2})$ ($D_1\cap D_2$에서 $f_1=f_2$).
- $D_3=D(-i,1)$: $f_3(z)=\ln|z|+i\theta$, $\theta\in(\pi,2\pi)$ ($D_2\cap D_3$에서 $f_2=f_3$).
- $D_4=D(1,1)$: $f_4(z)=\ln|z|+i\theta$, $\theta\in(\frac{3\pi}{2},\frac{5\pi}{2})$ ($D_3\cap D_4$에서 $f_3=f_4$).

원래 원판 $D(1,1)$로 돌아왔을 때 $f_4(z)=f_0(z)+2\pi i$이다. 이는 영역 $\mathbb C\setminus\{0\}$이 단순연결이 아니기 때문에 발생하는 모노드로미 현상이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`틈새급수(Lacunary Series)의 자연경계 증명`,
        problem: M`$f(z)=\displaystyle\sum_{n=0}^\infty z^{2^n}$ ($|z|<1$)은 단위원 $|z|=1$의 어떤 점에서도 그 근방으로 해석적으로 확장될 수 없음(즉 $|z|=1$이 자연경계임)을 증명하여라.`,
        solution: M`
어떤 점 $\zeta_0\in\partial\mathbb D$의 열린근방 $U=D(\zeta_0,\delta)$로 $f$가 해석적으로 확장될 수 있다고 가정하자(확장함수를 $F\in\mathcal O(\mathbb D\cup U)$라 하자).
그러면 $F$는 $U$ 위에서 연속이므로, 원호 $\partial\mathbb D\cap U$ 안의 모든 점 $w$에서 $\lim_{r\to 1^-}f(rw)=F(w)$가 유한하게 존재해야 한다.
그런데 $2$의 거듭제곱근들의 집합 $A=\{e^{2\pi i m/2^k}:k\ge 0,\ m\in\mathbb Z\}$은 단위원 $\partial\mathbb D$에서 조밀하므로, 공집합이 아닌 열린 호 $\partial\mathbb D\cap U$ 안에 어떤 $w_0=e^{2\pi i m/2^k}\in A$가 존재한다.
앞선 예시 3에서 보였듯이 함수방정식 $f(z)=\sum_{j=0}^{k-1}z^{2^j}+f(z^{2^k})$에 $z=rw_0$ ($0<r<1$)를 대입하면 $w_0^{2^k}=1$이므로
$$f(rw_0)=\sum_{j=0}^{k-1}(rw_0)^{2^j}+\sum_{j=0}^\infty r^{2^{k+j}}\xrightarrow{r\to 1^-} +\infty.$$
이는 $\lim_{r\to 1^-}f(rw_0)=F(w_0)$가 유한하다는 사실에 모순이다. 따라서 단위원 $|z|=1$ 전체가 $f$의 자연경계다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`리만 제타함수 $\zeta(s)$의 반평면 $\operatorname{Re}s>0$으로의 해석적 연속`,
        problem: M`디리클레 교대급수 $\eta(s)=\displaystyle\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n^s}$가 $\operatorname{Re}s>0$에서 해석함수임을 보이고, $\operatorname{Re}s>1$에서의 관계식 $\eta(s)=(1-2^{1-s})\zeta(s)$를 이용해 $\zeta(s)$가 $\operatorname{Re}s>0$에서 $s=1$의 단순극(유수 $1$)만을 갖는 유리형 함수로 확장됨을 증명하여라.`,
        hint: M`아벨 부분합 공식(또는 인접한 두 항을 묶기: $(2k-1)^{-s}-(2k)^{-s}=s\int_{2k-1}^{2k}t^{-s-1}\,dt$)을 쓰면 $\operatorname{Re}s>0$의 콤팩트 집합에서 균등수렴이 즉시 보인다.`,
        solution: M`
**1단계 ($\eta(s)$의 $\operatorname{Re}s>0$ 해석성):** 인접한 두 항을 묶어 쓰면
$$a_k(s)=\frac{1}{(2k-1)^s}-\frac{1}{(2k)^s}=s\int_{2k-1}^{2k}\frac{dt}{t^{s+1}}.$$
콤팩트 집합 $K\subset\{\operatorname{Re}s>0\}$에서 $\sigma=\operatorname{Re}s\ge \delta>0$이고 $|s|\le M$이라 하면
$$|a_k(s)|\le M\int_{2k-1}^{2k}\frac{dt}{t^{\sigma+1}}\le \frac{M}{(2k-1)^{1+\delta}}.$$
$\sum_{k=1}^\infty (2k-1)^{-(1+\delta)}<\infty$이므로 $\sum_{k=1}^\infty a_k(s)$는 $K$ 위에서 균등수렴한다(또한 홀수항 $(2k+1)^{-s}\to 0$이 $K$에서 균등수렴하므로 원래 교대급수 $\eta(s)$도 콤팩트 균등수렴). Weierstrass 정리에 의해 $\eta(s)$는 $\operatorname{Re}s>0$에서 해석적이다.

**2단계 ($\zeta(s)$의 유리형 확장):** $\operatorname{Re}s>1$에서 절대수렴하므로 짝수항을 빼서 정리하면
$$\eta(s)=\sum_{n=1}^\infty \frac{1}{n^s}-2\sum_{m=1}^\infty \frac{1}{(2m)^s}=(1-2^{1-s})\zeta(s).$$
따라서 $\zeta(s)=\dfrac{\eta(s)}{1-2^{1-s}}$로 $\operatorname{Re}s>0$에 유리형 확장된다.
분모 $1-2^{1-s}=0$의 근은 $s_k=1+\dfrac{2\pi i k}{\ln 2}$ ($k\in\mathbb Z$)이다.
- $s=1$ ($k=0$): $\eta(1)=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}=\ln 2\ne 0$이고 $(1-2^{1-s})'|_{s=1}=2^{1-s}\ln 2|_{s=1}=\ln 2$이므로 $s=1$은 단순극이고 유수는 $\dfrac{\ln 2}{\ln 2}=1$이다.
- $k\ne 0$인 $s_k$는 가짜 극점이다: $1-3^{1-s}$을 이용한 3주기 교대급수 $\eta_3(s)=\sum_{n=1}^\infty c_n n^{-s}=(1-3^{1-s})\zeta(s)$ ($c_n=1,1,-2$ 반복)를 동일하게 구성하면, $1-2^{1-s}=0$과 $1-3^{1-s}=0$의 공통근은 $\frac{\ln 3}{\ln 2}\notin\mathbb Q$이므로 오직 $s=1$뿐이다. 따라서 $s_k$ ($k\ne 0$)는 모두 제거가능 특이점이고 $\zeta(s)$의 $\operatorname{Re}s>0$ 내 유일한 극점은 $s=1$이다.`,
      },
      {
        difficulty: 3,
        title: M`베타함수와 감마함수의 관계로 정적분 계산`,
        problem: M`베타함수 $B(p,q)=\displaystyle\int_0^1 t^{p-1}(1-t)^{q-1}\,dt=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ ($\operatorname{Re}p,\operatorname{Re}q>0$)를 이용해 다음을 구하여라: (1) $\displaystyle\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta$, (2) $\displaystyle\int_0^\infty \frac{x^{1/2}}{(1+x)^2}\,dx$.`,
        answer: M`(1) $\dfrac{\Gamma(p)\Gamma(q)}{2\Gamma(p+q)}$, (2) $\dfrac{\pi}{2}$`,
        solution: M`
(1) $t=\sin^2\theta$ ($0\le\theta\le\pi/2$)로 치환하면 $1-t=\cos^2\theta$, $dt=2\sin\theta\cos\theta\,d\theta$이므로
$$B(p,q)=\int_0^{\pi/2}(\sin^2\theta)^{p-1}(\cos^2\theta)^{q-1}\cdot 2\sin\theta\cos\theta\,d\theta = 2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta.$$
따라서 구하는 적분은 $\dfrac{1}{2}B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{2\Gamma(p+q)}$이다.

(2) $t=\dfrac{x}{1+x}$ ($x=\dfrac{t}{1-t}$, $1+x=\dfrac{1}{1-t}$, $dx=\dfrac{dt}{(1-t)^2}$)로 치환하면
$$\int_0^\infty \frac{x^{1/2}}{(1+x)^2}\,dx = \int_0^1 \frac{t^{1/2}(1-t)^{-1/2}}{(1-t)^{-2}}\cdot\frac{dt}{(1-t)^2}=\int_0^1 t^{1/2}(1-t)^{-1/2}\,dt = B\left(\frac32,\frac12\right).$$
감마함수로 계산하면
$$B\left(\frac32,\frac12\right)=\frac{\Gamma(3/2)\Gamma(1/2)}{\Gamma(2)}=\frac{\frac12\sqrt\pi\cdot\sqrt\pi}{1}=\frac{\pi}{2}.$$`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`무한곱의 수렴성과 로그미분 공식`,
        problem: M`열린집합 $\Omega$ 위의 해석함수열 $\{f_n\}$에 대해 $\displaystyle\sum_{n=1}^\infty |f_n(z)|$가 $\Omega$의 모든 콤팩트 부분집합 위에서 균등수렴할 때, $F(z)=\displaystyle\prod_{n=1}^\infty(1+f_n(z))$가 $\Omega$에서 해석적이고 영점이 아닌 모든 점 $z\in\Omega$에서 $\dfrac{F'(z)}{F(z)}=\displaystyle\sum_{n=1}^\infty \frac{f_n'(z)}{1+f_n(z)}$임을 증명하여라.`,
        solution: M`
콤팩트 부분집합 $K\subset\Omega$를 고정하자. $\sum|f_n|$이 $K$에서 균등수렴하므로 충분히 큰 $N$이 존재해 모든 $n>N$과 $z\in K$에서 $|f_n(z)|\le \frac12$이다.
$|w|\le\frac12$일 때 $|\operatorname{Log}(1+w)|\le 2|w|$이므로 급수 $\sum_{n=N+1}^\infty \operatorname{Log}(1+f_n(z))$는 $K$ 위에서 절대균등수렴한다.
따라서 그 합 $H_N(z)=\sum_{n=N+1}^\infty \operatorname{Log}(1+f_n(z))$는 $K^\circ$에서 해석적이고, 부분곱
$$P_M(z)=\prod_{n=1}^M(1+f_n(z))=\left(\prod_{n=1}^N(1+f_n(z))\right)\exp\left(\sum_{n=N+1}^M \operatorname{Log}(1+f_n(z))\right)$$
은 $M\to\infty$일 때 $F(z)=\left(\prod_{n=1}^N(1+f_n(z))\right)e^{H_N(z)}$로 $K$ 위에서 균등수렴한다.
Weierstrass 정리에 의해 $F\in\mathcal O(\Omega)$이고, $P_M'(z)\to F'(z)$도 $K$ 위에서 균등수렴한다.
이제 $F(z)\ne 0$인 점 $z\in\Omega$에서는 모든 $n$에 대해 $1+f_n(z)\ne 0$이고 충분히 큰 $M$에 대해 $P_M(z)\ne 0$이므로
$$\frac{F'(z)}{F(z)}=\lim_{M\to\infty}\frac{P_M'(z)}{P_M(z)}=\lim_{M\to\infty}\sum_{n=1}^M \frac{f_n'(z)}{1+f_n(z)}=\sum_{n=1}^\infty \frac{f_n'(z)}{1+f_n(z)}.$$`,
      },
    ],
  },
  ],
});
})();
