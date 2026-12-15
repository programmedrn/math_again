(function () {
const M = String.raw;
MATH.addCourse({
  id: 'u8',
  level: '대학',
  title: '미분기하학',
  desc: '공간의 곡선과 곡면의 곡률에서 출발해 내재적 기하(Theorema Egregium), 측지선, 가우스-보네 정리, 미분다양체 입문까지 다룬다.',
  topics: [
  // ==================================================================
  // 1. R^3의 곡선론과 Frenet-Serret 공식
  // ==================================================================
  {
    id: 'u-dg-curve',
    title: M`$\mathbb R^3$의 곡선론과 Frenet-Serret 공식`,
    summary: '정칙곡선과 호의 길이 재매개화, Frenet-Serret 틀(T, N, B), 곡률 κ와 비틀림률 τ, 공간곡선의 기본정리, 평면곡선의 회전수와 등주부등식.',
    easy: M`공간 속을 달리는 롤러코스터의 궤적을 상상해 보자. 속력을 늘렸다 줄였다 하면 같은 길이라도 가속도가 달라지므로, 먼저 **속력을 항상 $1$로 고정(호의 길이 재매개화)**해서 순수한 '모양'만 떼어 낸다.

- **Frenet-Serret 틀 $(T,N,B)$:** 롤러코스터에 붙은 움직이는 좌표축이다. 진행 방향이 접선 $T$, 꺾이는 안쪽 방향이 주법선 $N$, 그 둘에 수직인 축이 종법선 $B=T\times N$이다.
- **곡률 $\kappa$와 비틀림률 $\tau$:** 곡률 $\kappa$는 "핸들을 얼마나 세게 꺾는가"(직선에서 벗어난 정도), 비틀림률 $\tau$는 "트랙이 한 평면에서 얼마나 비틀어져 빠져나가는가"를 잰다. $\tau\equiv 0$이면 평면곡선이다.
- **공간곡선의 기본정리:** 매 순간의 $\kappa(s)>0$와 $\tau(s)$만 주어지면, 공간 곡선의 모양은 위치와 회전(강체운동)을 빼고 **유일하게 결정**된다. 마치 조향 각도와 비틀림 기록표만으로 트랙 전체를 완벽히 복원하는 셈이다.`,
    concept: M`
**정칙곡선과 호의 길이 재매개화.** 열린구간 $I\subset\mathbb R$ 위 매끄러운($C^\infty$) 사상 $\alpha:I\to\mathbb R^3$가 모든 $t\in I$에서 $\alpha'(t)\ne\mathbf 0$을 만족하면 **정칙곡선(Regular Curve)**이라 한다. 기준점 $t_0\in I$로부터의 **호의 길이 함수**는
$$s(t)=\int_{t_0}^t\|\alpha'(u)\|\,du$$
이며, $s'(t)=\|\alpha'(t)\|>0$이므로 $s:I\to J$는 매끄러운 역함수 $t=t(s)$를 갖는다. 합성곡선 $\beta(s)=\alpha(t(s))$는 모든 $s\in J$에서 $\|\beta'(s)\|=1$인 **단위속력곡선(호장 매개화)**이다.

**Frenet-Serret 틀과 곡률·비틀림률.** 단위속력곡선 $\beta:J\to\mathbb R^3$의 **단위접벡터**는 $T(s)=\beta'(s)$다. $\langle T,T\rangle=1$을 미분하면 $\langle T',T\rangle=0$이므로 $T'\perp T$다. **곡률(Curvature)**은 $\kappa(s)=\|T'(s)\|=\|\beta''(s)\|\ge 0$로 정의한다. $\kappa(s)>0$인 구간에서 **주법선벡터**와 **종법선벡터**를
$$N(s)=\frac{T'(s)}{\kappa(s)},\qquad B(s)=T(s)\times N(s)$$
로 정의하면 $\{T(s),N(s),B(s)\}$는 $\mathbb R^3$의 오른손 정규직교기저(**Frenet-Serret 틀**)를 이룬다. $\langle B,B\rangle=1$과 $\langle B,T\rangle=0$을 미분하면 $B'$는 $N$에 평행하므로, **비틀림률(열률, Torsion)** $\tau(s)$를 $B'(s)=-\tau(s)N(s)$, 즉 $\tau(s)=-\langle B'(s),N(s)\rangle$로 정의한다.

**Frenet-Serret 방정식.** 단위속력곡선($\kappa>0$)의 틀은 다음 반대칭 행렬 미분방정식을 만족한다:
$$\begin{pmatrix}T'\\ N'\\ B'\end{pmatrix}=\begin{pmatrix}0 & \kappa & 0\\ -\kappa & 0 & \tau\\ 0 & -\tau & 0\end{pmatrix}\begin{pmatrix}T\\ N\\ B\end{pmatrix}.$$

**임의 속력 곡선의 공식.** 정칙곡선 $\alpha(t)$에 대해 속력 $v=\|\alpha'(t)\|$라 하면 $\alpha'=vT$, $\alpha''=v'T+v^2\kappa N$이므로
$$\kappa(t)=\frac{\|\alpha'(t)\times\alpha''(t)\|}{\|\alpha'(t)\|^3},\qquad \tau(t)=\frac{\langle\alpha'(t)\times\alpha''(t),\alpha'''(t)\rangle}{\|\alpha'(t)\times\alpha''(t)\|^2}\quad(\kappa(t)>0).$$

**접촉평면과 국소 표준형.** $\operatorname{span}\{T,N\}$을 **접촉평면(Osculating Plane)**이라 한다. $s=0$에서 테일러 전개하면
$$\beta(s)=\beta(0)+\left(s-\frac{\kappa_0^2}{6}s^3\right)T_0+\left(\frac{\kappa_0}{2}s^2+\frac{\kappa_0'}{6}s^3\right)N_0+\frac{\kappa_0\tau_0}{6}s^3B_0+o(s^3)$$
이므로, $\kappa_0$는 접촉평면 내 2차 굽힘을, $\tau_0$의 부호는 곡선이 접촉평면을 뚫고 나가는 방향을 결정한다.

**공간곡선의 기본정리.** 구간 $I$ 위에서 매끄러운 함수 $\kappa:I\to(0,\infty)$와 $\tau:I\to\mathbb R$가 주어지면, 곡률이 $\kappa$이고 비틀림률이 $\tau$인 단위속력곡선 $\beta:I\to\mathbb R^3$가 존재한다. 또한 같은 $(\kappa,\tau)$를 갖는 두 단위속력곡선 $\beta_1,\beta_2$는 방향보존 강체운동($\beta_2(s)=A\beta_1(s)+\mathbf c$, $A\in SO(3)$)까지 유일하다.

**평면곡선의 대역 성질.** 평면 단위속력곡선에서는 $T$를 반시계 방향으로 $\frac\pi2$ 회전한 법선 $N_s$에 대해 $T'=k_s N_s$로 **부호 있는 곡률** $k_s$를 정의한다. 길이 $L$인 단순 닫힌 정칙 평면곡선에 대해 다음이 성립한다.
- **회전수 정리(Hopf Umlaufsatz):** $\displaystyle\int_0^L k_s(s)\,ds=\pm 2\pi$ (반시계 방향이면 $+2\pi$).
- **네 꼭짓점 정리(Four-Vertex Theorem):** 볼록 닫힌 곡선에서 $k_s'(s)=0$인 꼭짓점은 적어도 $4$개 존재한다.
- **등주부등식(Isoperimetric Inequality):** 둘러싸인 넓이 $A$에 대해 $L^2\ge 4\pi A$이며, 등호는 원일 때만 성립한다.
`,
    proofs: [
      {
        title: 'Frenet-Serret 방정식의 유도',
        statement: M`$\kappa(s)>0$인 단위속력곡선 $\beta$의 Frenet 틀 $(T,N,B)$는 $T'=\kappa N$, $N'=-\kappa T+\tau B$, $B'=-\tau N$을 만족한다.`,
        proof: M`
첫째 식 $T'=\kappa N$은 $N=T'/\kappa$의 정의 자체다.

둘째로 $B'$를 구하자. $\{T,N,B\}$는 정규직교기저이므로 임의의 벡터 $V$는 $V=\langle V,T\rangle T+\langle V,N\rangle N+\langle V,B\rangle B$로 전개된다.
- $\langle B,B\rangle=1$을 미분하면 $2\langle B',B\rangle=0$, 즉 $\langle B',B\rangle=0$.
- $\langle B,T\rangle=0$을 미분하면 $\langle B',T\rangle+\langle B,T'\rangle=0$. 그런데 $T'=\kappa N$이고 $B\perp N$이므로 $\langle B,T'\rangle=0$, 따라서 $\langle B',T\rangle=0$.
그러므로 $B'=\langle B',N\rangle N=-\tau N$이다($\tau:=-\langle B',N\rangle$).

셋째로 $N'$을 전개하자. $\langle N,N\rangle=1$에서 $\langle N',N\rangle=0$이다.
- $\langle N,T\rangle=0$을 미분하면 $\langle N',T\rangle=-\langle N,T'\rangle=-\langle N,\kappa N\rangle=-\kappa$.
- $\langle N,B\rangle=0$을 미분하면 $\langle N',B\rangle=-\langle N,B'\rangle=-\langle N,-\tau N\rangle=\tau$.
따라서 $N'=-\kappa T+\tau B$가 성립한다.`,
      },
      {
        title: '임의 속력 곡선의 곡률과 비틀림률 공식',
        statement: M`정칙곡선 $\alpha(t)$에 대해 $\kappa=\dfrac{\|\alpha'\times\alpha''\|}{\|\alpha'\|^3}$이고, $\kappa>0$일 때 $\tau=\dfrac{\langle\alpha'\times\alpha'',\alpha'''\rangle}{\|\alpha'\times\alpha''\|^2}$이다.`,
        proof: M`
호의 길이 $s(t)$와 속력 $v(t)=s'(t)=\|\alpha'(t)\|>0$에 대해 연쇄법칙과 Frenet-Serret 방정식을 반복 적용한다.
$$\alpha'=vT,$$
$$\alpha''=v'T+v(T'\cdot v)=v'T+v^2\kappa N.$$
외적을 취하면 $T\times T=\mathbf 0$, $T\times N=B$이므로
$$\alpha'\times\alpha''=v^3\kappa B.$$
양변의 노름을 취하면 $\|\alpha'\times\alpha''\|=v^3\kappa$이므로 $\kappa=\dfrac{\|\alpha'\times\alpha''\|}{v^3}=\dfrac{\|\alpha'\times\alpha''\|}{\|\alpha'\|^3}$이다.

한 번 더 미분하면
$$\alpha'''=v''T+v'(v\kappa N)+(v^2\kappa)'N+v^2\kappa\cdot v(-\kappa T+\tau B)=(\cdots)T+(\cdots)N+v^3\kappa\tau B.$$
따라서 $\alpha'\times\alpha''=v^3\kappa B$와 내적하면 $T,N$ 항은 모두 사라지고
$$\langle\alpha'\times\alpha'',\alpha'''\rangle=v^6\kappa^2\tau=\|\alpha'\times\alpha''\|^2\tau.$$
$\kappa>0$이면 $\|\alpha'\times\alpha''\|=v^3\kappa>0$이므로 양변을 나누어 $\tau$ 공식을 얻는다.`,
      },
      {
        title: '공간곡선의 기본정리 (강체운동까지 유일성)',
        statement: M`같은 구간 $I$ 위에서 정의된 두 단위속력곡선 $\beta_1,\beta_2$가 모든 $s\in I$에서 $\kappa_1(s)=\kappa_2(s)>0$이고 $\tau_1(s)=\tau_2(s)$이면, 방향보존 강체운동 $M(\mathbf x)=A\mathbf x+\mathbf c$ ($A\in SO(3)$)가 존재하여 모든 $s\in I$에서 $\beta_2(s)=M(\beta_1(s))$이다.`,
        proof: M`
기준점 $s_0\in I$를 잡자. $\{T_1(s_0),N_1(s_0),B_1(s_0)\}$과 $\{T_2(s_0),N_2(s_0),B_2(s_0)\}$은 모두 $\mathbb R^3$의 오른손 정규직교기저이므로, $A T_1(s_0)=T_2(s_0)$, $A N_1(s_0)=N_2(s_0)$, $A B_1(s_0)=B_2(s_0)$를 만족하는 유일한 회전행렬 $A\in SO(3)$가 존재한다.
$\mathbf c=\beta_2(s_0)-A\beta_1(s_0)$라 두고 $\tilde\beta_1(s)=A\beta_1(s)+\mathbf c$로 정의하자. 직교변환 $A\in SO(3)$는 내적과 외적을 보존하므로 $\tilde\beta_1$도 단위속력곡선이고 같은 $(\kappa,\tau)$를 가지며, $s_0$에서 위치와 Frenet 틀 $(\tilde T_1,\tilde N_1,\tilde B_1)$이 $\beta_2$와 완전히 일치한다.

이제 함수 $f(s)=\|\tilde T_1-T_2\|^2+\|\tilde N_1-N_2\|^2+\|\tilde B_1-B_2\|^2=6-2(\langle\tilde T_1,T_2\rangle+\langle\tilde N_1,N_2\rangle+\langle\tilde B_1,B_2\rangle)$를 미분하자. Frenet-Serret 방정식을 대입하면
$$\begin{aligned}
-\frac12 f'(s)&=\langle\kappa\tilde N_1,T_2\rangle+\langle\tilde T_1,\kappa N_2\rangle\\
&\quad+\langle-\kappa\tilde T_1+\tau\tilde B_1,N_2\rangle+\langle\tilde N_1,-\kappa T_2+\tau B_2\rangle\\
&\quad+\langle-\tau\tilde N_1,B_2\rangle+\langle\tilde B_1,-\tau N_2\rangle=0.
\end{aligned}$$
모든 항이 정확히 쌍으로 상쇄되어 $f'(s)\equiv 0$이다. $f(s_0)=0$이므로 모든 $s\in I$에서 $f(s)=0$, 즉 $\tilde T_1(s)=T_2(s)$이다. 따라서 $(\tilde\beta_1-\beta_2)'\equiv\mathbf 0$이고 $\tilde\beta_1(s_0)=\beta_2(s_0)$이므로 모든 $s\in I$에서 $\beta_2(s)=\tilde\beta_1(s)=A\beta_1(s)+\mathbf c$다.
(존재성은 Frenet-Serret 선형 ODE계의 해 $(T,N,B)$에 대해 행렬 $Q=(T\;N\;B)$가 $(Q^TQ)'=0$을 만족함을 보여 직교틀을 얻고 $\beta(s)=\int_{s_0}^s T(u)\,du$로 적분해 완성한다.)`,
      },
      {
        title: M`평면곡선 판정법 ($\tau\equiv 0$)`,
        statement: M`$\kappa(s)>0$인 단위속력곡선 $\beta:I\to\mathbb R^3$가 한 평면 위에 놓일 필요충분조건은 모든 $s\in I$에서 $\tau(s)=0$인 것이다.`,
        proof: M`
($\Leftarrow$) 모든 $s\in I$에서 $\tau(s)=0$이면 Frenet-Serret 공식에 의해 $B'(s)=-\tau(s)N(s)=\mathbf 0$이므로 $B(s)\equiv B_0$는 상수 단위벡터다. 기준점 $s_0\in I$에 대해 $g(s)=\langle\beta(s)-\beta(s_0),B_0\rangle$라 두면
$$g'(s)=\langle\beta'(s),B_0\rangle=\langle T(s),B(s)\rangle=0.$$
$g(s_0)=0$이므로 모든 $s\in I$에서 $\langle\beta(s)-\beta(s_0),B_0\rangle=0$이다. 즉 $\beta$는 점 $\beta(s_0)$을 지나고 법벡터가 $B_0$인 평면 위에 놓인다.

($\Rightarrow$) 반대로 $\beta(I)$가 법단위벡터 $\mathbf n$을 갖는 평면 $\langle\mathbf x-\mathbf p,\mathbf n\rangle=0$ 위에 있다고 하자. $\langle\beta(s)-\mathbf p,\mathbf n\rangle=0$을 두 번 미분하면
$$\langle T(s),\mathbf n\rangle=0,\qquad \langle T'(s),\mathbf n\rangle=\kappa(s)\langle N(s),\mathbf n\rangle=0.$$
$\kappa(s)>0$이므로 $\mathbf n$은 $T(s)$와 $N(s)$ 모두에 수직이다. 두 벡터에 수직인 단위벡터는 $\pm B(s)$뿐이고 $B(s)$가 연속이므로 $B(s)\equiv\mathbf n$ 또는 $B(s)\equiv -\mathbf n$으로 상수다. 따라서 $B'(s)=\mathbf 0$, 즉 $\tau(s)=-\langle B'(s),N(s)\rangle\equiv 0$이다.`,
      },
    ],
    examples: [
      {
        title: '원형 나선(Circular Helix)의 Frenet 틀, 곡률, 비틀림률',
        problem: M`상수 $a>0, b\in\mathbb R$에 대해 원형 나선 $\alpha(t)=(a\cos t,a\sin t,bt)$를 호의 길이로 재매개화하고, $T,N,B,\kappa,\tau$를 모두 구하여라.`,
        solution: M`
$\alpha'(t)=(-a\sin t,a\cos t,b)$이므로 속력은 상수 $c=\sqrt{a^2+b^2}>0$이다. 호의 길이는 $s=ct$, 즉 $t=s/c$이므로 단위속력 재매개화는
$$\beta(s)=\left(a\cos\frac{s}{c},\;a\sin\frac{s}{c},\;\frac{b}{c}s\right).$$
미분하면
$$T(s)=\beta'(s)=\left(-\frac{a}{c}\sin\frac{s}{c},\;\frac{a}{c}\cos\frac{s}{c},\;\frac{b}{c}\right),$$
$$T'(s)=\left(-\frac{a}{c^2}\cos\frac{s}{c},\;-\frac{a}{c^2}\sin\frac{s}{c},\;0\right).$$
따라서 곡률과 주법선은
$$\kappa=\|T'(s)\|=\frac{a}{a^2+b^2},\qquad N(s)=\left(-\cos\frac{s}{c},\;-\sin\frac{s}{c},\;0\right).$$
외적으로 종법선을 구하면
$$B(s)=T(s)\times N(s)=\left(\frac{b}{c}\sin\frac{s}{c},\;-\frac{b}{c}\cos\frac{s}{c},\;\frac{a}{c}\right).$$
이를 미분하면 $B'(s)=\frac{b}{c^2}(\cos\frac{s}{c},\sin\frac{s}{c},0)=-\frac{b}{c^2}N(s)$이므로 비틀림률은
$$\tau=\frac{b}{a^2+b^2}.$$
주목할 점은 $\kappa,\tau$가 모두 상수라는 것이다. 반대로 $\kappa>0,\tau$가 모두 상수인 곡선은 기본정리에 의해 원형 나선(또는 $\tau=0$일 때 원)뿐이다.`,
      },
      {
        title: '비틀린 삼차곡선(Twisted Cubic)의 곡률과 비틀림률',
        problem: M`$\alpha(t)=(t,t^2,t^3)$의 곡률 $\kappa(t)$와 비틀림률 $\tau(t)$를 임의 속력 공식으로 구하여라.`,
        solution: M`
차례로 미분하면
$$\alpha'(t)=(1,2t,3t^2),\qquad \alpha''(t)=(0,2,6t),\qquad \alpha'''(t)=(0,0,6).$$
속력의 제곱은 $\|\alpha'(t)\|^2=1+4t^2+9t^4$. 외적을 계산하면
$$\alpha'(t)\times\alpha''(t)=(6t^2,-6t,2)=2(3t^2,-3t,1),$$
$$\|\alpha'(t)\times\alpha''(t)\|=2\sqrt{9t^4+9t^2+1}.$$
또한 스칼라 삼중적은 $\langle\alpha'\times\alpha'',\alpha'''\rangle=2(3t^2,-3t,1)\cdot(0,0,6)=12$다.
따라서 임의 속력 공식에 의해
$$\kappa(t)=\frac{2\sqrt{9t^4+9t^2+1}}{(1+4t^2+9t^4)^{3/2}},\qquad \tau(t)=\frac{12}{4(9t^4+9t^2+1)}=\frac{3}{9t^4+9t^2+1}.$$
모든 $t$에서 $\tau(t)>0$이므로 이 곡선의 어느 작은 조각도 한 평면 위에 놓이지 않는다.`,
      },
      {
        title: '접촉평면과 접촉원(Osculating Circle) 구하기',
        problem: M`곡선 $\alpha(t)=(t,t^2,t^3)$ 위의 점 $p=\alpha(1)=(1,1,1)$에서 접촉평면의 방정식과 접촉원의 중심·반지름을 구하여라.`,
        solution: M`
예시 2의 결과에 $t=1$을 대입하면
$$\alpha'(1)=(1,2,3),\qquad \alpha''(1)=(0,2,6),\qquad \alpha'(1)\times\alpha''(1)=2(3,-3,1).$$
접촉평면은 $p=(1,1,1)$을 지나고 종법선 $B\parallel(3,-3,1)$에 수직이므로 방정식은
$$3(x-1)-3(y-1)+(z-1)=0\iff 3x-3y+z=1.$$
접촉원의 반지름은 곡률반지름 $R=1/\kappa(1)$이다. $\|\alpha'(1)\|=\sqrt{14}$, $\|\alpha'(1)\times\alpha''(1)\|=2\sqrt{19}$이므로
$$\kappa(1)=\frac{2\sqrt{19}}{14\sqrt{14}}=\frac{\sqrt{19}}{7\sqrt{14}},\qquad R=\frac{7\sqrt{14}}{\sqrt{19}}.$$
주법선 $N=B\times T$를 구하면
$$T=\frac{(1,2,3)}{\sqrt{14}},\qquad B=\frac{(3,-3,1)}{\sqrt{19}},\qquad N=B\times T=\frac{(-11,-8,9)}{\sqrt{266}}.$$
따라서 접촉원의 중심은
$$\mathbf c=p+RN=(1,1,1)+\frac{7\sqrt{14}}{\sqrt{19}}\cdot\frac{(-11,-8,9)}{\sqrt{14\cdot 19}}=\left(-\frac{58}{19},\;-\frac{37}{19},\;\frac{82}{19}\right).$$`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`로그 나선의 호의 길이 재매개화와 $\kappa,\tau$`,
        problem: M`공간곡선 $\alpha(t)=(e^t\cos t,e^t\sin t,e^t)$를 기준점 $t_0=0$으로부터의 호의 길이 $s$로 재매개화하고, $\kappa(s)$와 $\tau(s)$를 구하여라.`,
        answer: M`$s=\sqrt{3}(e^t-1)$, $\kappa(s)=\dfrac{\sqrt{2}}{3(s/\sqrt{3}+1)}=\dfrac{\sqrt{2}}{\sqrt{3}(s+\sqrt{3})}$, $\tau(s)=\dfrac{1}{\sqrt{3}(s+\sqrt{3})}$`,
        solution: M`
$\alpha'(t)=e^t(\cos t-\sin t,\;\sin t+\cos t,\;1)$이므로
$$\|\alpha'(t)\|=e^t\sqrt{(\cos t-\sin t)^2+(\sin t+\cos t)^2+1}=\sqrt{3}e^t.$$
따라서 $s(t)=\int_0^t\sqrt{3}e^u\,du=\sqrt{3}(e^t-1)$이고, $e^t=\frac{s}{\sqrt{3}}+1=\frac{s+\sqrt{3}}{\sqrt{3}}$ ($s>-\sqrt{3}$)이다.
임의 속력 공식을 쓰자:
$$\alpha''(t)=e^t(-2\sin t,\;2\cos t,\;1),\qquad \alpha'''(t)=e^t(-2\sin t-2\cos t,\;2\cos t-2\sin t,\;1).$$
회전 대칭을 쓰면 $t=0$에서 계산한 뒤 $e^t$ 거듭제곱만 곱하면 된다: $t=0$에서 $\alpha'=(1,1,1)$, $\alpha''=(0,2,1)$, $\alpha'''=(-2,2,1)$이므로
$$\alpha'\times\alpha''=(-1,-1,2),\quad \|\alpha'\times\alpha''\|=\sqrt{6},\quad \langle\alpha'\times\alpha'',\alpha'''\rangle=2.$$
일반 $t$에서는 $\|\alpha'\times\alpha''\|=\sqrt{6}e^{2t}$, $\langle\alpha'\times\alpha'',\alpha'''\rangle=2e^{3t}$이므로
$$\kappa(t)=\frac{\sqrt{6}e^{2t}}{3\sqrt{3}e^{3t}}=\frac{\sqrt{2}}{3e^t},\qquad \tau(t)=\frac{2e^{3t}}{6e^{4t}}=\frac{1}{3e^t}.$$
$e^t=(s+\sqrt{3})/\sqrt{3}$를 대입하면 $\kappa(s)=\dfrac{\sqrt{2}}{\sqrt{3}(s+\sqrt{3})}$, $\tau(s)=\dfrac{1}{\sqrt{3}(s+\sqrt{3})}$이다.`,
      },
      {
        difficulty: 1,
        title: M`평면 그래프 $y=f(x)$의 곡률과 포물선의 접촉원`,
        problem: M`평면곡선 $\alpha(x)=(x,f(x),0)$의 곡률 공식을 유도하고, 포물선 $y=ax^2$ ($a>0$)의 꼭짓점 $(0,0)$에서 곡률과 접촉원의 방정식을 구하여라.`,
        answer: M`$\kappa(x)=\dfrac{|f''(x)|}{(1+f'(x)^2)^{3/2}}$, 꼭짓점 곡률 $2a$, 접촉원 $x^2+\left(y-\dfrac{1}{2a}\right)^2=\dfrac{1}{4a^2}$`,
        solution: M`
$\alpha'(x)=(1,f'(x),0)$, $\alpha''(x)=(0,f''(x),0)$이므로 $\alpha'\times\alpha''=(0,0,f''(x))$이고 $\|\alpha'\|=\sqrt{1+f'(x)^2}$.
따라서
$$\kappa(x)=\frac{\|\alpha'\times\alpha''\|}{\|\alpha'\|^3}=\frac{|f''(x)|}{(1+f'(x)^2)^{3/2}}.$$
$f(x)=ax^2$일 때 $f'(0)=0, f''(0)=2a>0$이므로 꼭짓점 곡률은 $\kappa(0)=2a$, 곡률반지름은 $R=\frac{1}{2a}$이다.
꼭짓점에서 주법선 방향은 $(0,1)$이므로 접촉원의 중심은 $(0,\frac{1}{2a})$이고 방정식은 $x^2+(y-\frac{1}{2a})^2=\frac{1}{4a^2}$이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`직선과 원호의 곡률·비틀림률 특성화`,
        problem: M`단위속력곡선 $\beta:I\to\mathbb R^3$에 대해 다음을 증명하여라. (1) $\beta$가 직선의 일부 $\iff \kappa\equiv 0$. (2) $\beta$가 반지름 $R>0$인 원의 일부 $\iff \kappa\equiv 1/R$이고 $\tau\equiv 0$.`,
        solution: M`
(1) $\kappa=\|\beta''\|\equiv 0\iff\beta''\equiv\mathbf 0\iff\beta(s)=\mathbf p+s\mathbf v$ ($\|\mathbf v\|=1$), 즉 직선의 일부다.

(2) ($\Rightarrow$) 원은 한 평면 위에 있으므로 $\tau\equiv 0$이고, 반지름 $R$인 원의 호장 매개화 $\beta(s)=\mathbf c+R\cos\frac{s}{R}\mathbf e_1+R\sin\frac{s}{R}\mathbf e_2$에서 $\|\beta''(s)\|=1/R$이다.
($\Leftarrow$) $\tau\equiv 0$이므로 $\beta$는 한 평면 위에 놓이고 $B\equiv B_0$는 상수다. 중심 후보 $\mathbf c(s)=\beta(s)+R N(s)$를 미분하면 Frenet 공식($\kappa=1/R,\tau=0$)으로
$$\mathbf c'(s)=T(s)+R(-\kappa T(s)+\tau B(s))=T(s)-T(s)=\mathbf 0.$$
따라서 $\mathbf c(s)\equiv\mathbf c_0$는 상수벡터이고 $\|\beta(s)-\mathbf c_0\|=\|-RN(s)\|=R$이므로 $\beta$는 중심이 $\mathbf c_0$, 반지름이 $R$인 평면 위 원의 일부다.`,
      },
      {
        difficulty: 2,
        title: M`곡률과 비틀림률이 같은 공간곡선`,
        problem: M`정칙곡선 $\alpha(t)=(3t-t^3,\;3t^2,\;3t+t^3)$의 곡률 $\kappa(t)$와 비틀림률 $\tau(t)$를 구하고 $\kappa(t)=\tau(t)$임을 보여라.`,
        answer: M`$\kappa(t)=\tau(t)=\dfrac{1}{3(1+t^2)^2}$`,
        solution: M`
도함수를 계산하면
$$\alpha'(t)=3(1-t^2,\;2t,\;1+t^2),\quad \alpha''(t)=6(-t,\;1,\;t),\quad \alpha'''(t)=6(-1,\;0,\;1).$$
속력은 $\|\alpha'(t)\|=3\sqrt{(1-t^2)^2+4t^2+(1+t^2)^2}=3\sqrt{2(1+t^2)^2}=3\sqrt{2}(1+t^2)$.
외적은
$$\alpha'\times\alpha''=18\big(2t^2-(1+t^2),\;-(t(1-t^2)+t(1+t^2)),\;1-t^2+2t^2\big)=18(t^2-1,\;-2t,\;t^2+1),$$
그 노름은 $\|\alpha'\times\alpha''\|=18\sqrt{2}(1+t^2)$.
삼중적은 $\langle\alpha'\times\alpha'',\alpha'''\rangle=108(-(t^2-1)+(t^2+1))=216$.
따라서
$$\kappa(t)=\frac{18\sqrt{2}(1+t^2)}{(3\sqrt{2}(1+t^2))^3}=\frac{1}{3(1+t^2)^2},\qquad \tau(t)=\frac{216}{648(1+t^2)^2}=\frac{1}{3(1+t^2)^2}.$$
모든 $t\in\mathbb R$에서 $\kappa(t)=\tau(t)$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`강체운동과 반사 아래에서 $\kappa,\tau$의 변환`,
        problem: M`$M(\mathbf x)=A\mathbf x+\mathbf c$ ($A\in O(3)$)가 $\mathbb R^3$의 등거리변환일 때, 단위속력곡선 $\beta$와 상곡선 $\tilde\beta=M\circ\beta$의 곡률과 비틀림률이 $\tilde\kappa=\kappa$, $\tilde\tau=(\det A)\tau$를 만족함을 증명하여라.`,
        solution: M`
$A\in O(3)$는 내적을 보존하므로 $\tilde T=AT$는 단위벡터이고, $\tilde T'=AT'$에서 $\tilde\kappa=\|AT'\|=\|T'\|=\kappa$다.
$\kappa>0$일 때 $\tilde N=\tilde T'/\tilde\kappa=AN$이다.
직교행렬에 대해 $(A\mathbf u)\times(A\mathbf v)=(\det A)A(\mathbf u\times\mathbf v)$이므로
$$\tilde B=\tilde T\times\tilde N=(AT)\times(AN)=(\det A)AB.$$
이를 미분하면 $\tilde B'=(\det A)AB'=(\det A)(-\tau AN)=-(\det A)\tau\tilde N$.
따라서 $\tilde\tau=-\langle\tilde B',\tilde N\rangle=(\det A)\tau$이다.
즉 회전($\det A=+1$)은 $\tau$를 보존하고, 거울 반사($\det A=-1$)는 오른손 나선을 왼손 나선으로 바꾸며 $\tau$의 부호를 뒤집는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`일반 나선과 Lancret 정리`,
        problem: M`$\kappa(s)>0$인 단위속력곡선 $\beta$가 **일반 나선(Generalized Helix)**(즉 고정 단위벡터 $\mathbf u$가 존재하여 $\langle T(s),\mathbf u\rangle=\cos\theta$가 상수)일 필요충분조건은 $\tau(s)/\kappa(s)$가 상수임을 증명하여라.`,
        hint: M`$\langle T,\mathbf u\rangle=\text{상수}$를 미분해 $\mathbf u$를 $T,B$의 선형결합으로 표현하자.`,
        solution: M`
($\Rightarrow$) $\langle T(s),\mathbf u\rangle=\cos\theta$ (상수)라 하자. $\theta=0,\pi$이면 $T$가 상수여야 하는데 $\kappa>0$에 모순이므로 $\sin\theta\ne 0$이다.
미분하면 $\kappa\langle N,\mathbf u\rangle=0$, 즉 $\langle N,\mathbf u\rangle=0$이다. 따라서 $\mathbf u$는 $T$와 $B$의 평면에 놓이며 단위벡터이므로
$$\mathbf u=\cos\theta\,T(s)+\sin\theta\,B(s)$$
(부호는 $\theta$를 $-\theta$로 조정해 흡수). 양변을 $s$로 미분하면
$$\mathbf 0=(\kappa\cos\theta-\tau\sin\theta)N(s).$$
따라서 $\dfrac{\tau(s)}{\kappa(s)}=\cot\theta$로 상수다.

($\Leftarrow$) $\tau/\kappa=c$ (상수)라 하고 $\cot\theta=c$인 $\theta\in(0,\pi)$를 잡자. 벡터 $\mathbf u(s)=\cos\theta\,T(s)+\sin\theta\,B(s)$는 단위벡터이며 미분하면
$$\mathbf u'(s)=(\kappa\cos\theta-\tau\sin\theta)N(s)=\kappa\sin\theta(\cot\theta-\tau/\kappa)N(s)=\mathbf 0.$$
따라서 $\mathbf u$는 고정 단위벡터이고 $\langle T(s),\mathbf u\rangle=\cos\theta$는 상수이므로 $\beta$는 일반 나선이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`국소 표준형과 비틀림률 $\tau$의 기하적 의미`,
        problem: M`단위속력곡선 $\beta(s)$의 $s=0$에서의 국소 표준형을 유도하고, $\kappa(0)>0, \tau(0)>0$일 때 곡선이 $s=0$을 지나면서 접촉평면을 $B(0)$의 음의 쪽에서 양의 쪽으로 통과함을 보여라.`,
        solution: M`
$s=0$에서 $T_0=T(0), N_0=N(0), B_0=B(0), \kappa_0=\kappa(0), \tau_0=\tau(0)$라 하자.
Frenet-Serret 공식으로 3계 도함수까지 구하면
$$\beta'(0)=T_0,\qquad \beta''(0)=\kappa_0 N_0,$$
$$\beta'''(0)=(\kappa N)'(0)=\kappa_0' N_0+\kappa_0(-\kappa_0 T_0+\tau_0 B_0)=-\kappa_0^2 T_0+\kappa_0' N_0+\kappa_0\tau_0 B_0.$$
3차 테일러 전개하면
$$\beta(s)-\beta(0)=\left(s-\frac{\kappa_0^2}{6}s^3\right)T_0+\left(\frac{\kappa_0}{2}s^2+\frac{\kappa_0'}{6}s^3\right)N_0+\frac{\kappa_0\tau_0}{6}s^3 B_0+o(s^3).$$
접촉평면으로부터의 부호 있는 높이는 $z(s)=\langle\beta(s)-\beta(0),B_0\rangle=\frac{\kappa_0\tau_0}{6}s^3+o(s^3)$다.
$\kappa_0\tau_0>0$이므로 $0$에 충분히 가까운 $s<0$에서는 $z(s)<0$, $s>0$에서는 $z(s)>0$이다. 따라서 곡선은 $s=0$에서 접촉평면을 $-B_0$ 쪽에서 $+B_0$ 쪽으로 뚫고 지나간다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`평면곡선의 신개선(Involute)의 곡률`,
        problem: M`곡률 $\kappa(s)>0$인 평면 단위속력곡선 $\beta(s)$의 **신개선(Involute)**을 $\gamma(s)=\beta(s)+(c-s)T(s)$ ($s<c$)로 정의하자(팽팽한 실을 곡선에서 풀 때 끝점의 궤적). $\gamma$가 정칙곡선임을 보이고, $\gamma$의 곡률이 $\kappa_\gamma(s)=\dfrac{1}{c-s}$임을 증명하여라.`,
        solution: M`
$\gamma(s)$를 미분하면 $T'=\kappa N$이므로
$$\gamma'(s)=T(s)-T(s)+(c-s)\kappa(s)N(s)=(c-s)\kappa(s)N(s).$$
$s<c$이고 $\kappa(s)>0$이므로 $\|\gamma'(s)\|=(c-s)\kappa(s)>0$, 즉 $\gamma$는 정칙곡선이다.
한 번 더 미분하면 ($N'=-\kappa T$이므로)
$$\gamma''(s)=((c-s)\kappa)'N(s)-(c-s)\kappa(s)^2 T(s).$$
평면곡선이므로 $N\times T=-B$를 이용해 외적의 노름을 구하면
$$\|\gamma'(s)\times\gamma''(s)\|=(c-s)^2\kappa(s)^3.$$
임의 속력 곡률 공식에 대입하면
$$\kappa_\gamma(s)=\frac{\|\gamma'\times\gamma''\|}{\|\gamma'\|^3}=\frac{(c-s)^2\kappa^3}{(c-s)^3\kappa^3}=\frac{1}{c-s}.$$
즉 신개선의 곡률반지름은 정확히 풀린 실의 길이 $c-s$와 같다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Bertrand 곡선쌍의 특성화`,
        problem: M`$\tau(s)\ne 0$인 단위속력곡선 $\beta$가 **Bertrand 곡선**(즉 모든 $s$에서 $\beta(s)$와 주법선 직선을 공유하는 또 다른 곡선 $\tilde\beta(s)=\beta(s)+r(s)N(s)$가 존재)일 필요충분조건은 상수 $a\ne 0, b\in\mathbb R$가 존재하여 $a\kappa(s)+b\tau(s)=1$이 성립하는 것임을 증명하여라.`,
        hint: M`$\tilde\beta'$와 $N$의 직교성에서 $r$이 상수임을 먼저 보인 뒤, $\tilde T$와 $T$의 사잇각이 상수임을 이용하자.`,
        solution: M`
($\Rightarrow$) $\tilde\beta(s)=\beta(s)+r(s)N(s)$가 $\beta$와 같은 주법선을 가지므로 $\tilde N=\pm N$이고, 따라서 $\langle\tilde\beta'(s),N(s)\rangle=0$이다.
한편 $\tilde\beta'=(1-r\kappa)T+r'N+r\tau B$이므로 $N$과 내적하면 $r'(s)=0$, 즉 $r(s)\equiv a\ne 0$는 상수다.
이제 $\tilde T$와 $T$는 모두 $N$에 수직이므로 어떤 각 함수 $\theta(s)$에 대해 $\tilde T=\cos\theta\,T+\sin\theta\,B$라 쓰자.
$\langle\tilde T,T\rangle=\cos\theta$를 $s$로 미분하면 $\tilde N=\pm N$이므로
$$(\cos\theta)'=\langle\tilde\kappa\tilde N\frac{d\tilde s}{ds},T\rangle+\langle\tilde T,\kappa N\rangle=0+0=0.$$
즉 $\theta$는 상수다. 그런데 $\tilde\beta'=(1-a\kappa)T+a\tau B$는 $\tilde T=\cos\theta\,T+\sin\theta\,B$에 평행하므로
$$\frac{1-a\kappa}{\cos\theta}=\frac{a\tau}{\sin\theta}\quad(\sin\theta\ne 0\text{는 }a\tau\ne 0\text{에서 보장}).$$
정리하면 $a\kappa+(a\cot\theta)\tau=1$이다.

($\Leftarrow$) $a\kappa+b\tau=1$ ($a\ne 0$)이라 하고 $\tilde\beta(s)=\beta(s)+aN(s)$로 두자. 그러면
$$\tilde\beta'=(1-a\kappa)T+a\tau B=\tau(bT+aB).$$
단위벡터 $\tilde T=\pm\frac{bT+aB}{\sqrt{a^2+b^2}}$를 미분하면
$$\frac{d\tilde T}{ds}=\pm\frac{(b\kappa-a\tau)N}{\sqrt{a^2+b^2}},$$
따라서 $\tilde N=\pm N$이 되어 $\beta$와 $\tilde\beta$는 주법선을 공유한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`구면곡선의 필요충분조건`,
        problem: M`$\kappa(s)>0, \tau(s)\ne 0, \kappa'(s)\ne 0$인 단위속력곡선 $\beta$가 반지름 $R$인 구면 위에 놓일 필요충분조건은
$$\frac{1}{\kappa^2}+\left(\frac{\kappa'}{\kappa^2\tau}\right)^2=R^2$$
임을 증명하여라.`,
        hint: M`$\|\beta(s)-\mathbf c\|^2=R^2$을 세 번 미분해 $\beta-\mathbf c$를 $N,B$로 표현하자.`,
        solution: M`
($\Rightarrow$) $\|\beta(s)-\mathbf c\|^2=R^2$을 차례로 미분하자.
1회 미분: $\langle\beta-\mathbf c,T\rangle=0$.
2회 미분: $\langle T,T\rangle+\langle\beta-\mathbf c,\kappa N\rangle=0\implies\langle\beta-\mathbf c,N\rangle=-\dfrac{1}{\kappa}$.
3회 미분: $\langle T,N\rangle+\langle\beta-\mathbf c,-\kappa T+\tau B\rangle=\left(-\dfrac{1}{\kappa}\right)'=\dfrac{\kappa'}{\kappa^2}\implies\langle\beta-\mathbf c,B\rangle=\dfrac{\kappa'}{\kappa^2\tau}$.
$\{T,N,B\}$는 정규직교기저이므로
$$\beta(s)-\mathbf c=-\frac{1}{\kappa}N+\frac{\kappa'}{\kappa^2\tau}B,$$
양변의 노름 제곱을 취하면 $R^2=\dfrac{1}{\kappa^2}+\left(\dfrac{\kappa'}{\kappa^2\tau}\right)^2$이다.

($\Leftarrow$) 등식을 미분하면 $\rho=1/\kappa$라 둘 때 $\rho^2+(\rho'/\tau)^2=R^2$이므로
$$2\rho\rho'+2\frac{\rho'}{\tau}\left(\frac{\rho'}{\tau}\right)'=0.$$
$\kappa'\ne 0\implies\rho'\ne 0$이므로 양변을 $2\rho'$로 나누면 $\rho+\frac{1}{\tau}(\rho'/\tau)'=0$, 즉 $(\rho'/\tau)'=-\rho\tau$이다.
이제 $\mathbf c(s)=\beta(s)+\rho N(s)+(\rho'/\tau)B(s)$를 미분하면
$$\mathbf c'=T+\rho'N+\rho(-\kappa T+\tau B)+(\rho'/\tau)'B+(\rho'/\tau)(-\tau N)=(1-\rho\kappa)T+(\rho'-\rho')N+(\rho\tau+(\rho'/\tau)')B=\mathbf 0.$$
따라서 $\mathbf c(s)\equiv\mathbf c_0$는 상수이고 $\|\beta(s)-\mathbf c_0\|^2=\rho^2+(\rho'/\tau)^2=R^2$이므로 $\beta$는 반지름 $R$인 구면 위에 놓인다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`볼록 닫힌 평면곡선의 전곡률과 구면접선상`,
        problem: M`길이 $L$인 매끄러운 단순 닫힌 볼록 평면곡선 $\beta:[0,L]\to\mathbb R^2$가 반시계 방향으로 매개화되어 있고 $k_s(s)>0$이라 하자. 연속인 접선각 함수 $\theta(s)$를 통해 $\displaystyle\int_0^L k_s(s)\,ds=2\pi$임을 증명하고, 공간 닫힌 곡선의 경우 $\int_0^L\kappa(s)\,ds\ge 2\pi$ (Fenchel 정리)가 단위구면 $S^2$ 위 접선상 $T(s)$의 길이와 어떻게 연결되는지 설명하여라.`,
        solution: M`
단위접벡터 $T(s)=(\cos\theta(s),\sin\theta(s))$에서 $\theta:[0,L]\to\mathbb R$를 연속으로 잡으면 $T'(s)=\theta'(s)(-\sin\theta(s),\cos\theta(s))=\theta'(s)N_s(s)$이므로 $k_s(s)=\theta'(s)>0$이다.
따라서 $\theta(s)$는 순증가 함수이고, $T(L)=T(0)$이므로 $\theta(L)-\theta(0)=2\pi n$ ($n\in\mathbb Z^+$)이다.
곡선이 단순 볼록이므로 각 단위방향 $v\in S^1$에 대해 지지직선(접선)이 최대 하나씩 접해야 한다(같은 방향의 접벡터 $T(s_1)=T(s_2)$가 서로 다른 두 점에 있으면 곡선이 그 방향 직선에 평행한 두 지지선 사이에 갇히면서 $k_s>0$인 단순 닫힌 볼록성에 모순). 즉 $T:[0,L)\to S^1$는 단사이고, $\theta(L)-\theta(0)<4\pi$이므로 $n=1$이다.
따라서 $\int_0^L k_s(s)\,ds=\theta(L)-\theta(0)=2\pi$.

공간 닫힌 곡선 $\beta$에 대해서는 단위접선상(tangent indicatrix) $\gamma(s)=T(s)\in S^2$의 호의 길이가
$$\int_0^L\|T'(s)\|\,ds=\int_0^L\kappa(s)\,ds$$
이다. $\int_0^L T(s)\,ds=\beta(L)-\beta(0)=\mathbf 0$이므로 $T([0,L])$는 $S^2$의 어떤 열린 반구에도 완전히 포함될 수 없다($\langle T,\mathbf u\rangle>0$이면 적분도 $>0$). 구면 위 닫힌 곡선이 어느 열린 반구에도 속하지 않으면 그 길이는 대원의 둘레 $2\pi$ 이상이라는 보조정리(Crofton/구면기하)로부터 Fenchel 정리 $\int_0^L\kappa\,ds\ge 2\pi$가 얻어진다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`Wirtinger 부등식을 이용한 등주부등식의 증명`,
        problem: M`길이 $L=2\pi$인 매끄러운 단순 닫힌 평면곡선 $\beta(s)=(x(s),y(s))$ ($s\in[0,2\pi]$)에 대해, 푸리에 급수로부터 얻어지는 **Wirtinger 부등식**("$\int_0^{2\pi}f(s)\,ds=0$인 $2\pi$-주기 $C^1$ 함수 $f$에 대해 $\int_0^{2\pi}f'(s)^2\,ds\ge\int_0^{2\pi}f(s)^2\,ds$, 등호는 $f(s)=a\cos s+b\sin s$")을 이용해 등주부등식 $L^2\ge 4\pi A$와 등호 조건(원)을 증명하여라.`,
        hint: M`평행이동으로 $\int_0^{2\pi}x(s)\,ds=0$을 맞추고, 넓이 공식 $A=\int_0^{2\pi}x(s)y'(s)\,ds$와 $x'^2+y'^2=1$을 결합하자.`,
        solution: M`
일반적으로 길이 $L$인 곡선은 상사변환으로 길이 $2\pi$로 맞출 수 있고 $L^2/(4\pi A)$는 불변이므로 $L=2\pi$라 가정해도 충분하다. 평행이동으로 $\int_0^{2\pi}x(s)\,ds=0$이 되게 하자.
반시계 방향 단순 닫힌 곡선의 넓이는 그린 정리로 $A=\int_0^{2\pi}x(s)y'(s)\,ds$이다. 단위속력 조건 $x'(s)^2+y'(s)^2=1$을 적분하면 $2\pi=\int_0^{2\pi}(x'^2+y'^2)\,ds$이므로
$$2\pi-2A=\int_0^{2\pi}\big(x'^2+y'^2-2xy'\big)\,ds=\int_0^{2\pi}(x'^2-x^2)\,ds+\int_0^{2\pi}(x-y')^2\,ds.$$
첫째 적분은 Wirtinger 부등식에 의해 $\ge 0$이고, 둘째 적분도 제곱의 적분이므로 $\ge 0$이다.
따라서 $2\pi-2A\ge 0$, 즉 $A\le\pi=\frac{L^2}{4\pi}$ ($L^2\ge 4\pi A$)이다.

등호가 성립하려면 두 적분이 모두 $0$이어야 한다:
1. $x(s)=a\cos s+b\sin s$ (Wirtinger 등호 조건),
2. $y'(s)=x(s)=a\cos s+b\sin s\implies y(s)=a\sin s-b\cos s+c$.
그러면 $x'^2+y'^2=a^2+b^2=1$이므로 $(x(s))^2+(y(s)-c)^2=a^2+b^2=1$, 즉 $\beta$는 반지름 $1$인 원이다.`,
      },
    ],
  },

  // ==================================================================
  // 2. 정칙곡면과 제1기본형식
  // ==================================================================
  {
    id: 'u-dg-surface',
    title: '정칙곡면과 제1기본형식',
    summary: '좌표조각(Patch)과 정칙곡면, 정칙값 정리, 접평면과 미분사상, 방향성과 가우스 사상, 제1기본형식(E, F, G)을 이용한 길이·각도·넓이 계산.',
    easy: M`지구본(곡면)을 연구하려면 평평한 세계지도(2차원 영역 $U$)를 여러 장 펼쳐 덮어야 한다. 이 한 장 한 장의 매끄러운 지도가 **좌표조각(Patch)**이다.

- **정칙곡면:** 지도가 찢어지거나 한 점으로 찌그러지지 않도록($\mathbf x_u\times\mathbf x_v\ne\mathbf 0$) 모든 점 근처에 반듯한 접평면이 붙는 매끄러운 곡면이다. 원뿔의 뾰족한 꼭짓점은 탈락한다.
- **방향성과 가우스 사상:** 곡면의 '바깥쪽'을 가리키는 단위법벡터를 끊김 없이 전체에 붙일 수 있으면 방향가능하다. 뫼비우스 띠는 한 바퀴 돌면 위아래가 뒤집혀 방향이 없다.
- **제1기본형식 $(E,F,G)$:** 평면 지도 위에서 자를 대고 잰 길이를 실제 곡면 위 길이로 환산해 주는 **축척·왜곡 공식**이다. 이것만 알면 곡면 위 곡선의 길이, 두 곡선의 교각, 곡면의 넓이를 모두 구할 수 있다.`,
    concept: M`
**정칙곡면과 좌표조각.** 부분집합 $M\subset\mathbb R^3$가 **정칙곡면(Regular Surface)**이라는 것은, 모든 점 $p\in M$에 대해 $p$의 $\mathbb R^3$-열린근방 $V$, 열린집합 $U\subset\mathbb R^2$, 그리고 매끄러운 사상 $\mathbf x:U\to V\cap M$ (**좌표조각, Coordinate Patch**)이 존재하여 다음을 만족하는 것이다:
1. $\mathbf x:U\to V\cap M$은 위상동형사상(전단사·연속·역사상 연속),
2. 모든 $q\in U$에서 미분 $d\mathbf x_q:\mathbb R^2\to\mathbb R^3$가 단사, 즉 **정칙성 조건** $\mathbf x_u(q)\times\mathbf x_v(q)\ne\mathbf 0$.

**정칙값 정리(Regular Value Theorem).** 열린집합 $W\subset\mathbb R^3$ 위 매끄러운 함수 $f:W\to\mathbb R$에 대해, $a\in f(W)$가 **정칙값**($f(p)=a$인 모든 $p$에서 $\nabla f(p)\ne\mathbf 0$)이면 역상 $f^{-1}(a)$는 정칙곡면이다. 특히 매끄러운 함수의 그래프 $z=h(x,y)$는 $f(x,y,z)=z-h(x,y)$의 $0$-역상이므로 항상 정칙곡면이다.

**좌표변환과 매끄러운 사상.** 두 좌표조각 $\mathbf x:U\to M$, $\mathbf y:\tilde U\to M$의 치역이 겹칠 때, **좌표변환(Transition Map)** $\mathbf y^{-1}\circ\mathbf x:\mathbf x^{-1}(\mathbf x(U)\cap\mathbf y(\tilde U))\to\tilde U$는 자동으로 미분동형($C^\infty$ 전단사, 역도 $C^\infty$)이다. 이를 통해 곡면 사이의 사상 $F:M_1\to M_2$의 매끄러움을 국소좌표 표현 $\mathbf y^{-1}\circ F\circ\mathbf x$의 매끄러움으로 좌표에 무관하게 정의한다.

**접평면과 미분사상.** 점 $p\in M$에서의 **접평면(Tangent Plane)** $T_pM$은 $p$를 지나는 곡면 위 곡선들의 속도벡터 전체의 집합
$$T_pM=\{\alpha'(0):\alpha:(-\varepsilon,\varepsilon)\to M\text{ 매끄러움},\;\alpha(0)=p\}$$
이며, 좌표조각 $\mathbf x(q)=p$에 대해 2차원 부분공간 $\operatorname{span}\{\mathbf x_u(q),\mathbf x_v(q)\}$와 일치한다. 매끄러운 사상 $F:M_1\to M_2$의 **미분사상(Differential)** $dF_p:T_pM_1\to T_{F(p)}M_2$는 $dF_p(\alpha'(0))=(F\circ\alpha)'(0)$으로 정의되는 선형사상이다.

**방향성과 가우스 사상.** 좌표조각 $\mathbf x$ 위에서 단위법벡터는 $\mathbf n=\dfrac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}$다. $M$ 전체에서 매끄러운 단위법벡터장 $\mathbf n:M\to S^2$ (**가우스 사상, Gauss Map**)이 존재할 때 $M$을 **방향가능(Orientable)**이라 한다. 이는 모든 좌표변환의 야코비 행렬식이 양수인 좌표근방계가 존재하는 것과 동치다.

**제1기본형식(First Fundamental Form).** $\mathbb R^3$의 표준 내적을 $T_pM$에 제한한 양의 정부호 대칭 쌍선형형식을 **제1기본형식** $I_p(v,w)=\langle v,w\rangle$라 한다. 좌표기저 $\{\mathbf x_u,\mathbf x_v\}$에 대한 계수는
$$E=\langle\mathbf x_u,\mathbf x_u\rangle,\qquad F=\langle\mathbf x_u,\mathbf x_v\rangle,\qquad G=\langle\mathbf x_v,\mathbf x_v\rangle$$
이며, 흔히 선요소(Line Element) 꼴로 $ds^2=I=E\,du^2+2F\,du\,dv+G\,dv^2$라 쓴다. 정칙성 조건은 판별식 $EG-F^2=\|\mathbf x_u\times\mathbf x_v\|^2>0$과 동치다.

**길이, 각도, 넓이 공식.** 좌표조각 안에서 곡선 $\alpha(t)=\mathbf x(u(t),v(t))$의 속력 벡터는 $\alpha'=u'\mathbf x_u+v'\mathbf x_v$이므로:
- **호의 길이:** $\displaystyle L(\alpha)=\int_a^b\sqrt{E(u')^2+2Fu'v'+G(v')^2}\,dt$.
- **교각:** 두 접벡터 $v=a_1\mathbf x_u+b_1\mathbf x_v$, $w=a_2\mathbf x_u+b_2\mathbf x_v$ 사이의 각 $\theta$는
  $$\cos\theta=\frac{Ea_1a_2+F(a_1b_2+a_2b_1)+Gb_1b_2}{\sqrt{Ea_1^2+2Fa_1b_1+Gb_1^2}\sqrt{Ea_2^2+2Fa_2b_2+Gb_2^2}}.$$
- **곡면 넓이:** 유계 영역 $R=\mathbf x(D)$의 넓이는 좌표조각 선택에 무관하게
  $$A(R)=\iint_D\|\mathbf x_u\times\mathbf x_v\|\,du\,dv=\iint_D\sqrt{EG-F^2}\,du\,dv.$$
`,
    proofs: [
      {
        title: '좌표변환의 매끄러움과 접평면의 좌표 독립성',
        statement: M`정칙곡면 $M$의 두 좌표조각 $\mathbf x:U\to M$, $\mathbf y:\tilde U\to M$이 겹치는 영역 $W=\mathbf x(U)\cap\mathbf y(\tilde U)\ne\varnothing$에서 좌표변환 $h=\mathbf y^{-1}\circ\mathbf x:\mathbf x^{-1}(W)\to\mathbf y^{-1}(W)$은 매끄러운 미분동형사상이며, $\operatorname{span}\{\mathbf x_u,\mathbf x_v\}=T_pM$은 조각 선택에 무관하다.`,
        proof: M`
$q_0\in\mathbf x^{-1}(W)$, $p=\mathbf x(q_0)=\mathbf y(\tilde q_0)$라 하자. $\mathbf y_{\tilde u}(\tilde q_0)\times\mathbf y_{\tilde v}(\tilde q_0)\ne\mathbf 0$이므로 $\mathbf y$의 야코비 행렬의 어떤 $2\times 2$ 부분행렬(일반성을 잃지 않고 첫 두 행 $(y_1,y_2)$)의 행렬식이 $\tilde q_0$에서 $0$이 아니다.
사상 $\Phi:\tilde U\times\mathbb R\to\mathbb R^3$를 $\Phi(\tilde u,\tilde v,t)=(y_1(\tilde u,\tilde v),y_2(\tilde u,\tilde v),y_3(\tilde u,\tilde v)+t)$로 정의하면 $\Phi(\tilde u,\tilde v,0)=\mathbf y(\tilde u,\tilde v)$이고, $d\Phi_{(\tilde q_0,0)}$의 행렬식은 $\det\frac{\partial(y_1,y_2)}{\partial(\tilde u,\tilde v)}\ne 0$이다.
역함수 정리에 의해 $(\tilde q_0,0)$의 열린근방에서 $\Phi$는 매끄러운 역함수 $\Phi^{-1}$를 갖는다. $\mathbf x$가 연속이므로 $q_0$의 작은 근방에서 $\mathbf x(q)$는 $\Phi$의 치역에 들어가며, $\Phi(\tilde u,\tilde v,0)=\mathbf y(\tilde u,\tilde v)$이므로
$$(h(q),0)=\Phi^{-1}(\mathbf x(q)).$$
$\Phi^{-1}$와 $\mathbf x$가 모두 매끄러우므로 $h=\mathbf y^{-1}\circ\mathbf x$는 $q_0$ 근방에서 매끄럽다. 대칭적으로 $h^{-1}=\mathbf x^{-1}\circ\mathbf y$도 매끄러워 $h$는 미분동형사상이다.

이제 $p$를 지나는 매끄러운 곡선 $\alpha$에 대해 $\mathbf x^{-1}\circ\alpha(t)=(u(t),v(t))$는 위와 같이 $\Phi^{-1}\circ\alpha$의 앞 두 성분이므로 매끄럽다. 연쇄법칙으로 $\alpha'(0)=u'(0)\mathbf x_u(q_0)+v'(0)\mathbf x_v(q_0)\in\operatorname{span}\{\mathbf x_u,\mathbf x_v\}$. 역으로 임의의 $a\mathbf x_u+b\mathbf x_v$는 곡선 $\alpha(t)=\mathbf x(q_0+t(a,b))$의 속도벡터이므로 $T_pM=\operatorname{span}\{\mathbf x_u(q_0),\mathbf x_v(q_0)\}$가 좌표조각에 무관하게 성립한다.`,
      },
      {
        title: '정칙값 정리 (Regular Value Theorem)',
        statement: M`$f:W\subset\mathbb R^3\to\mathbb R$가 매끄럽고 $a\in f(W)$가 정칙값이면 $M=f^{-1}(a)$는 정칙곡면이다.`,
        proof: M`
임의의 $p=(x_0,y_0,z_0)\in f^{-1}(a)$를 잡자. $a$가 정칙값이므로 $\nabla f(p)=(f_x(p),f_y(p),f_z(p))\ne\mathbf 0$이다. 일반성을 잃지 않고 $f_z(p)\ne 0$이라 가정하자.
음함수 정리(Implicit Function Theorem)에 의해 $(x_0,y_0)$의 열린근방 $U\subset\mathbb R^2$, $z_0$의 열린근방 $J\subset\mathbb R$, 그리고 매끄러운 함수 $h:U\to J$가 존재하여 $V=U\times J\subset W$ 안에서
$$f(x,y,z)=a\iff z=h(x,y).$$
따라서 사상 $\mathbf x:U\to V\cap M$, $\mathbf x(u,v)=(u,v,h(u,v))$는 전단사이고 연속이며, 역함수가 사영 $(x,y,z)\mapsto(x,y)$의 제한이므로 연속이다(위상동형).
또한 $\mathbf x_u=(1,0,h_u)$, $\mathbf x_v=(0,1,h_v)$이므로 $\mathbf x_u\times\mathbf x_v=(-h_u,-h_v,1)\ne\mathbf 0$이다. 모든 $p\in M$ 주위에 이러한 좌표조각이 존재하므로 $f^{-1}(a)$는 정칙곡면이다.`,
      },
      {
        title: '곡면 넓이 적분의 좌표 불변성',
        statement: M`두 좌표조각 $\mathbf x:U\to M$, $\mathbf y:\tilde U\to M$이 영역 $R\subset\mathbf x(U)\cap\mathbf y(\tilde U)$을 덮을 때, $D=\mathbf x^{-1}(R)$, $\tilde D=\mathbf y^{-1}(R)$에 대해 $\displaystyle\iint_D\|\mathbf x_u\times\mathbf x_v\|\,du\,dv=\iint_{\tilde D}\|\mathbf y_{\tilde u}\times\mathbf y_{\tilde v}\|\,d\tilde u\,d\tilde v$이다.`,
        proof: M`
좌표변환 $h=\mathbf y^{-1}\circ\mathbf x:D\to\tilde D$를 $h(u,v)=(\tilde u(u,v),\tilde v(u,v))$라 하자. 그러면 $\mathbf x(u,v)=\mathbf y(\tilde u(u,v),\tilde v(u,v))$이므로 연쇄법칙에 의해
$$\mathbf x_u=\tilde u_u\mathbf y_{\tilde u}+\tilde v_u\mathbf y_{\tilde v},\qquad \mathbf x_v=\tilde u_v\mathbf y_{\tilde u}+\tilde v_v\mathbf y_{\tilde v}.$$
두 벡터의 외적을 취하면 $\mathbf y_{\tilde u}\times\mathbf y_{\tilde u}=\mathbf y_{\tilde v}\times\mathbf y_{\tilde v}=\mathbf 0$과 반대칭성에 의해
$$\mathbf x_u\times\mathbf x_v=(\tilde u_u\tilde v_v-\tilde v_u\tilde u_v)(\mathbf y_{\tilde u}\times\mathbf y_{\tilde v})=(\det dh)(\mathbf y_{\tilde u}\times\mathbf y_{\tilde v}).$$
노름을 취하면 $\|\mathbf x_u\times\mathbf x_v\|=|\det dh|\,\|\mathbf y_{\tilde u}\times\mathbf y_{\tilde v}\|$.
다변수 적분의 변수변환 공식에 의해
$$\iint_{\tilde D}\|\mathbf y_{\tilde u}\times\mathbf y_{\tilde v}\|\,d\tilde u\,d\tilde v=\iint_D\|\mathbf y_{\tilde u}\times\mathbf y_{\tilde v}\|\,|\det dh|\,du\,dv=\iint_D\|\mathbf x_u\times\mathbf x_v\|\,du\,dv.$$
따라서 곡면 넓이는 좌표조각 선택에 무관하게 잘 정의된다.`,
      },
      {
        title: '방향가능성의 동치 조건과 뫼비우스 띠의 비방향성',
        statement: M`정칙곡면 $M$에 전역 매끄러운 단위법벡터장 $\mathbf n:M\to S^2$가 존재할 필요충분조건은 모든 좌표변환의 야코비 행렬식이 양수인 좌표근방계가 존재하는 것이다. 또한 뫼비우스 띠는 방향불가능하다.`,
        proof: M`
($\Rightarrow$) 전역 $\mathbf n$이 존재하면 각 연결 좌표조각 $\mathbf x_\alpha:U_\alpha\to M$에서 $\langle\mathbf n,\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}\rangle=\pm 1$이 연속이므로 상수다. $-1$인 조각은 $(u,v)\mapsto(v,u)$로 변수를 맞바꾸어 모두 $+1$이 되게 한다. 겹치는 영역에서 $\mathbf x_u\times\mathbf x_v=(\det dh)(\mathbf y_{\tilde u}\times\mathbf y_{\tilde v})$이므로 두 조각의 단위법벡터가 일치하려면 $\det dh>0$이어야 한다.

($\Leftarrow$) 모든 좌표변환이 $\det dh>0$을 만족하면, 각 조각에서 정의한 $\mathbf n_\alpha=\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}$가 겹치는 영역에서 정확히 일치하므로 전역 매끄러운 단위법벡터장 $\mathbf n:M\to S^2$를 얻는다.

**뫼비우스 띠의 비방향성.** 반지름 $2$인 중심원 위의 뫼비우스 띠를
$$\mathbf x(u,v)=\left(\left(2-v\sin\frac u2\right)\cos u,\;\left(2-v\sin\frac u2\right)\sin u,\;v\cos\frac u2\right),\quad (u,v)\in\mathbb R\times(-1,1)$$
로 쓰자($u$와 $u+2\pi$에서 $(u,v)$는 $(u+2\pi,-v)$와 같은 점). 중심원 $v=0$을 따라 직접 계산하면
$$\mathbf x_u(u,0)=(-2\sin u,2\cos u,0),\qquad \mathbf x_v(u,0)=\left(-\sin\frac u2\cos u,-\sin\frac u2\sin u,\cos\frac u2\right),$$
$$\mathbf n(u,0)=\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}=\left(\cos\frac u2\cos u,\;\cos\frac u2\sin u,\;\sin\frac u2\right).$$
만약 전역 연속 단위법벡터장 $N$이 존재하고 $N(\mathbf x(0,0))=\mathbf n(0,0)=(1,0,0)$이라면, 연결구간 $[0,2\pi]$ 위에서 $N(\mathbf x(u,0))=\pm\mathbf n(u,0)$의 부호가 일정해야 하므로 $N(\mathbf x(u,0))=\mathbf n(u,0)$이다. 그러나 $u=2\pi$에서 같은 점 $\mathbf x(2\pi,0)=\mathbf x(0,0)$에 대해 $\mathbf n(2\pi,0)=(-1,0,0)=-\mathbf n(0,0)$이 되어 모순이다.`,
      },
    ],
    examples: [
      {
        title: M`구면 $S^2(R)$의 구면좌표·입체사영 조각과 제1기본형식`,
        problem: M`반지름 $R>0$인 구면 $S^2(R)$에 대해 (1) 구면좌표 $\mathbf x(\phi,\theta)=(R\sin\phi\cos\theta,R\sin\phi\sin\theta,R\cos\phi)$와 (2) 북극 $(0,0,R)$에서의 입체사영 역조각의 제1기본형식을 구하여라.`,
        solution: M`
(1) $\mathbf x_\phi=(R\cos\phi\cos\theta,R\cos\phi\sin\theta,-R\sin\phi)$, $\mathbf x_\theta=(-R\sin\phi\sin\theta,R\sin\phi\cos\theta,0)$.
따라서
$$E=\langle\mathbf x_\phi,\mathbf x_\phi\rangle=R^2,\qquad F=\langle\mathbf x_\phi,\mathbf x_\theta\rangle=0,\qquad G=\langle\mathbf x_\theta,\mathbf x_\theta\rangle=R^2\sin^2\phi,$$
즉 $I=R^2\,d\phi^2+R^2\sin^2\phi\,d\theta^2$. 넓이는 $\int_0^{2\pi}\int_0^\pi R^2\sin\phi\,d\phi\,d\theta=4\pi R^2$다.

(2) 북극 $(0,0,R)$에서 평면 $z=0$의 점 $(u,v,0)$으로 내린 입체사영의 역조각은 $r^2=u^2+v^2$에 대해
$$\mathbf y(u,v)=\frac{R}{r^2+R^2}\big(2Ru,\;2Rv,\;r^2-R^2\big).$$
직접 편미분하여 내적하면 $\langle\mathbf y_u,\mathbf y_v\rangle=0$이고
$$E=G=\frac{4R^4}{(u^2+v^2+R^2)^2},\qquad F=0,\qquad I=\frac{4R^4}{(u^2+v^2+R^2)^2}(du^2+dv^2).$$
$E=G, F=0$이므로 입체사영은 평면과 구면 사이의 **등각사상(각도 보존)**이다.`,
      },
      {
        title: '회전면과 원환면(Torus)의 제1기본형식과 넓이',
        problem: M`모선 $(r(u),0,z(u))$ ($r(u)>0$)을 $z$축 둘레로 회전한 회전면 $\mathbf x(u,v)=(r(u)\cos v,r(u)\sin v,z(u))$의 제1기본형식을 구하고, 이를 이용해 원환면($r(u)=R+a\cos u, z(u)=a\sin u$, $R>a>0$)의 넓이를 계산하여라.`,
        solution: M`
편미분하면
$$\mathbf x_u=(r'\cos v,\;r'\sin v,\;z'),\qquad \mathbf x_v=(-r\sin v,\;r\cos v,\;0).$$
따라서 제1기본형식의 계수는
$$E=(r')^2+(z')^2,\qquad F=0,\qquad G=r(u)^2.$$
(특히 모선이 단위속력 $(r')^2+(z')^2=1$이면 $I=du^2+r(u)^2\,dv^2$로 극히 간단해진다.)

원환면에서는 $r'=-a\sin u, z'=a\cos u$이므로 $E=a^2, F=0, G=(R+a\cos u)^2$.
따라서 넓이는
$$A=\int_0^{2\pi}\int_0^{2\pi}\sqrt{a^2(R+a\cos u)^2}\,du\,dv=2\pi a\int_0^{2\pi}(R+a\cos u)\,du=4\pi^2 Ra.$$`,
      },
      {
        title: '나선면(Helicoid) 위 곡선의 길이와 좌표곡선의 교각',
        problem: M`나선면 $\mathbf x(u,v)=(u\cos v,u\sin v,av)$ ($a>0$)의 제1기본형식을 구하고, 곡선 $u=v$ ($0\le v\le 1$)의 길이와 이 곡선이 $v$-좌표곡선($u=\text{상수}$)과 이루는 교각 $\theta$를 $v=1$에서 구하여라.`,
        solution: M`
$\mathbf x_u=(\cos v,\sin v,0)$, $\mathbf x_v=(-u\sin v,u\cos v,a)$이므로
$$E=1,\qquad F=0,\qquad G=u^2+a^2,\qquad I=du^2+(u^2+a^2)\,dv^2.$$
곡선 $\alpha(t)=\mathbf x(t,t)$ ($0\le t\le 1$)은 $u'=1, v'=1$이므로 길이는
$$L=\int_0^1\sqrt{1+t^2+a^2}\,dt=\frac12\sqrt{a^2+2}+\frac{a^2+1}{2}\ln\frac{1+\sqrt{a^2+2}}{\sqrt{a^2+1}}.$$
$t=1$에서 곡선 접벡터는 $w_1=\mathbf x_u+\mathbf x_v$, $v$-좌표곡선 접벡터는 $w_2=\mathbf x_v$이다. $F=0$이므로
$$\cos\theta=\frac{I(w_1,w_2)}{\sqrt{I(w_1,w_1)I(w_2,w_2)}}=\frac{G}{\sqrt{(E+G)G}}=\sqrt{\frac{1+a^2}{2+a^2}}.$$`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`쌍곡포물면의 제1기본형식과 접평면`,
        problem: M`쌍곡포물면 $z=x^2-y^2$을 $\mathbf x(u,v)=(u,v,u^2-v^2)$로 매개화할 때 제1기본형식 $E,F,G$를 구하고, 점 $p=(1,1,0)$에서의 접평면 방정식을 구하여라.`,
        answer: M`$E=1+4u^2$, $F=-4uv$, $G=1+4v^2$; 접평면 $2x-2y-z=0$`,
        solution: M`
$\mathbf x_u=(1,0,2u)$, $\mathbf x_v=(0,1,-2v)$이므로
$$E=1+4u^2,\qquad F=-4uv,\qquad G=1+4v^2.$$
$p=(1,1,0)$은 $(u,v)=(1,1)$에 대응하며 $\mathbf x_u=(1,0,2)$, $\mathbf x_v=(0,1,-2)$.
법벡터는 $\mathbf x_u\times\mathbf x_v=(-2,2,1)$이므로 접평면 방정식은
$$-2(x-1)+2(y-1)+(z-0)=0\iff 2x-2y-z=0.$$`,
      },
      {
        difficulty: 1,
        title: M`원뿔의 제1기본형식과 곡면 위 곡선 길이`,
        problem: M`상반 원뿔 $z=\sqrt{x^2+y^2}$ ($z>0$)을 $\mathbf x(u,v)=(u\cos v,u\sin v,u)$ ($u>0$)로 매개화할 때 제1기본형식을 구하고, 곡선 $u=e^v$ ($0\le v\le 1$)의 호의 길이를 계산하여라.`,
        answer: M`$I=2\,du^2+u^2\,dv^2$, 길이 $\sqrt{3}(e-1)$`,
        solution: M`
$\mathbf x_u=(\cos v,\sin v,1)$, $\mathbf x_v=(-u\sin v,u\cos v,0)$이므로 $E=2, F=0, G=u^2$, 즉 $I=2\,du^2+u^2\,dv^2$.
곡선 $u(v)=e^v$에서 $u'(v)=e^v, v'=1$이므로
$$L=\int_0^1\sqrt{2(e^v)^2+(e^v)^2\cdot 1^2}\,dv=\int_0^1\sqrt{3}e^v\,dv=\sqrt{3}(e-1).$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`일엽쌍곡면과 원환면의 정칙성`,
        problem: M`정칙값 정리를 이용해 (1) 일엽쌍곡면 $x^2+y^2-z^2=1$과 (2) 원환면 $(\sqrt{x^2+y^2}-R)^2+z^2=r^2$ ($R>r>0$)이 정칙곡면임을 증명하여라.`,
        solution: M`
(1) $f(x,y,z)=x^2+y^2-z^2$은 $\mathbb R^3$에서 매끄럽고 $\nabla f=(2x,2y,-2z)$. $\nabla f=\mathbf 0\iff(x,y,z)=(0,0,0)$인데 $f(0,0,0)=0\ne 1$이다. 따라서 $1$은 $f$의 정칙값이므로 $f^{-1}(1)$은 정칙곡면이다.

(2) 열린집합 $W=\{(x,y,z)\in\mathbb R^3:x^2+y^2>0\}$ 위에서 $g(x,y,z)=(\sqrt{x^2+y^2}-R)^2+z^2$는 매끄럽다(원환면 위의 점은 $\sqrt{x^2+y^2}\ge R-r>0$이므로 모두 $W$ 안에 놓인다).
$\rho=\sqrt{x^2+y^2}$라 두면
$$\nabla g=\left(2(\rho-R)\frac{x}{\rho},\;2(\rho-R)\frac{y}{\rho},\;2z\right).$$
$\nabla g=\mathbf 0$이면 $z=0$이고 $\rho=R$이어야 하므로 $g=0\ne r^2$. 따라서 $r^2>0$은 $g$의 정칙값이므로 원환면은 정칙곡면이다.`,
      },
      {
        difficulty: 2,
        title: M`구면 위 항정선(Loxodrome)의 방정식과 전체 길이`,
        problem: M`단위구면의 구면좌표 $I=d\phi^2+\sin^2\phi\,d\theta^2$에서 모든 자오선($\theta=\text{상수}$)과 일정한 각 $\alpha\in(0,\pi/2)$를 이루며 북극을 향해 올라가는 곡선(항정선)의 방정식을 구하고, 적도($\phi=\pi/2$)에서 북극($\phi=0$)까지의 총 호의 길이를 구하여라.`,
        answer: M`$\theta-\theta_0=\tan\alpha\cdot\ln\left(\tan\dfrac\phi2\right)$ (또는 $-\tan\alpha\ln\tan\frac\phi2$), 총 길이 $\dfrac{\pi}{2\cos\alpha}$`,
        solution: M`
항정선 $\phi=\phi(t),\theta=\theta(t)$의 접벡터는 $w=\phi'\mathbf x_\phi+\theta'\mathbf x_\theta$, 자오선의 북향 단위접벡터는 $-\mathbf x_\phi$이다.
자오선과 이루는 각이 $\alpha$이므로
$$\cos\alpha=\frac{-\phi'}{\sqrt{(\phi')^2+\sin^2\phi\,(\theta')^2}},\qquad \sin\alpha=\frac{\sin\phi\,|\theta'|}{\sqrt{(\phi')^2+\sin^2\phi\,(\theta')^2}}.$$
나누면 ($\phi$가 감소하고 $\theta$가 증가하는 방향을 택할 때)
$$\frac{d\theta}{d\phi}=-\frac{\tan\alpha}{\sin\phi}\implies \theta-\theta_0=-\tan\alpha\int\csc\phi\,d\phi=-\tan\alpha\ln\left(\tan\frac\phi2\right).$$
호의 길이 원소는 $ds=\sqrt{d\phi^2+\sin^2\phi\,d\theta^2}=\sqrt{1+\tan^2\alpha}\,|d\phi|=\sec\alpha\,|d\phi|$.
따라서 적도($\phi=\pi/2$)에서 북극($\phi\to 0^+$)까지의 총 길이는
$$L=\int_0^{\pi/2}\sec\alpha\,d\phi=\frac{\pi}{2\cos\alpha}<\infty.$$
항정선은 북극 주위를 무한히 감고 돌면서도 유한한 길이를 갖는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`직교좌표와 등온(등각)좌표의 특성화`,
        problem: M`좌표조각 $\mathbf x:U\to M$에 대해 다음을 증명하여라. (1) 두 좌표곡선족($u$-곡선, $v$-곡선)이 모든 점에서 직교할 필요충분조건은 $F\equiv 0$이다. (2) $\mathbf x$가 $U\subset\mathbb R^2$의 유클리드 각도를 보존하는 **등각(등온) 좌표조각**일 필요충분조건은 $E=G$이고 $F=0$이다.`,
        solution: M`
(1) $u$-곡선과 $v$-곡선의 접벡터는 각각 $\mathbf x_u$와 $\mathbf x_v$이므로 두 곡선이 직교 $\iff\langle\mathbf x_u,\mathbf x_v\rangle=F=0$.

(2) ($\Leftarrow$) $E=G=\lambda^2>0, F=0$이면 임의의 평면 벡터 $a=(a_1,a_2), b=(b_1,b_2)$의 상 $v=d\mathbf x(a), w=d\mathbf x(b)$에 대해 $I(v,w)=\lambda^2\langle a,b\rangle_{\mathbb R^2}$이다. 따라서
$$\frac{I(v,w)}{\sqrt{I(v,v)I(w,w)}}=\frac{\lambda^2\langle a,b\rangle}{\lambda^2\|a\|\|b\|}=\frac{\langle a,b\rangle}{\|a\|\|b\|}$$
로 모든 각도가 보존된다.

($\Rightarrow$) 각도가 보존된다고 하자. 우선 $(1,0)$과 $(0,1)$이 직교하므로 $F=\langle\mathbf x_u,\mathbf x_v\rangle=0$이다. 다음으로 $(1,1)$과 $(1,-1)$도 직교하므로 그 상 $\mathbf x_u+\mathbf x_v$와 $\mathbf x_u-\mathbf x_v$도 직교해야 한다:
$$0=\langle\mathbf x_u+\mathbf x_v,\mathbf x_u-\mathbf x_v\rangle=E-G.$$
따라서 $E=G$이고 $F=0$이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`정칙역상 곡면의 방향가능성`,
        problem: M`열린집합 $W\subset\mathbb R^3$ 위 매끄러운 함수 $f:W\to\mathbb R$의 정칙값 $a$에 대해 정칙곡면 $M=f^{-1}(a)$는 항상 방향가능함을 증명하여라.`,
        solution: M`
$p\in M$을 지나는 임의의 매끄러운 곡선 $\alpha(t)\subset M$ ($\alpha(0)=p$)에 대해 $f(\alpha(t))\equiv a$를 $t=0$에서 미분하면
$$\langle\nabla f(p),\alpha'(0)\rangle=0.$$
따라서 $\nabla f(p)$는 모든 $v\in T_pM$에 수직이다. $a$가 정칙값이므로 모든 $p\in M$에서 $\|\nabla f(p)\|>0$이다.
그러므로 $\mathbf n:M\to S^2$를
$$\mathbf n(p)=\frac{\nabla f(p)}{\|\nabla f(p)\|}$$
로 정의하면 $\mathbf n$은 $M$ 전체에서 잘 정의된 매끄러운 단위법벡터장이다. 따라서 $M$은 방향가능하다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`원뿔의 꼭짓점은 정칙곡면이 아니다`,
        problem: M`원뿔 $C=\{(x,y,z)\in\mathbb R^3:z=\sqrt{x^2+y^2}\}$은 원점 $(0,0,0)$에서 정칙곡면이 될 수 없음을 증명하여라.`,
        hint: M`원점 근방에서 $C$가 정칙곡면이면 좌표면 중 하나의 매끄러운 그래프가 되어야 함을 이용하자.`,
        solution: M`
원점 $(0,0,0)$ 근방에 좌표조각 $\mathbf x(u,v)=(x(u,v),y(u,v),z(u,v))$ ($\mathbf x(0,0)=(0,0,0)$)가 존재한다고 가정하자.
$C$는 $z\ge 0$을 만족하므로 함수 $z(u,v)$는 $(0,0)$에서 최솟값 $0$을 가지며, 따라서 $z_u(0,0)=z_v(0,0)=0$이다.
정칙성 조건 $\mathbf x_u(0,0)\times\mathbf x_v(0,0)\ne\mathbf 0$에 의해 $\det\frac{\partial(x,y)}{\partial(u,v)}(0,0)\ne 0$이어야 한다.
역함수 정리에 의해 $(x,y)\mapsto(u,v)$가 $(0,0)$ 근방에서 매끄럽고, 합성함수 $z=z(u(x,y),v(x,y))=\sqrt{x^2+y^2}$도 $(0,0)$에서 매끄러워야 한다.
그러나 $g(x)=\sqrt{x^2}=|x|$는 $x=0$에서 미분불가능하므로 모순이다. 따라서 $C$는 원점에서 정칙곡면이 아니다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`메르카토르(Mercator) 지도의 등각성 유도`,
        problem: M`단위구면의 구면좌표 $I=d\phi^2+\sin^2\phi\,d\theta^2$ ($\phi\in(0,\pi)$)에서 위도 변수 $\phi$를 새로운 변수 $y=y(\phi)$로 바꾸어 제1기본형식이 등각 꼴 $I=\lambda(y)^2(dy^2+d\theta^2)$가 되게 하는 함수 $y(\phi)$를 구하여라. (이 지도에서는 모든 항정선이 직선으로 그려진다.)`,
        solution: M`
$d\phi^2+\sin^2\phi\,d\theta^2=\sin^2\phi\left(\frac{d\phi^2}{\sin^2\phi}+d\theta^2\right)$이므로
$$dy=\pm\frac{d\phi}{\sin\phi}$$
로 두면 $I=\sin^2\phi\,(dy^2+d\theta^2)$가 되어 정확히 등각 꼴이 된다.
북반구($\phi\to 0^+$)가 $y\to +\infty$로 가도록 부호를 택해 적분하면(적도 $\phi=\pi/2$에서 $y=0$)
$$y(\phi)=-\ln\left(\tan\frac\phi2\right)=\ln\left(\cot\frac\phi2\right)=\ln(\csc\phi+\cot\phi).$$
문제 4의 항정선 방정식 $\theta-\theta_0=-\tan\alpha\ln\tan\frac\phi2=\tan\alpha\cdot y$가 $(\theta,y)$ 평면에서 기울기 $\cot\alpha$인 직선이 됨을 바로 확인할 수 있다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`모든 회전면은 국소 등온(등각) 좌표계를 가진다`,
        problem: M`임의의 회전면 $\mathbf x(u,v)=(r(u)\cos v,r(u)\sin v,z(u))$ ($r(u)>0$, $(r')^2+(z')^2>0$)은 변수변환 $\tilde u=\tilde u(u)$를 통해 국소적으로 등온 좌표($\tilde E=\tilde G, \tilde F=0$)로 매개화할 수 있음을 증명하여라.`,
        solution: M`
회전면의 제1기본형식은 $E(u)=(r')^2+(z')^2>0$, $F=0$, $G(u)=r(u)^2>0$이므로
$$I=E(u)\,du^2+r(u)^2\,dv^2=r(u)^2\left(\frac{E(u)}{r(u)^2}\,du^2+dv^2\right).$$
새로운 좌표 $\tilde u(u)=\int_{u_0}^u\frac{\sqrt{E(t)}}{r(t)}\,dt$를 정의하면 $\frac{d\tilde u}{du}=\frac{\sqrt{E(u)}}{r(u)}>0$이므로 $u\mapsto\tilde u$는 매끄러운 역함수 $u=u(\tilde u)$를 갖는다.
그러면 $d\tilde u^2=\frac{E(u)}{r(u)^2}\,du^2$이므로 새 좌표 $(\tilde u,v)$에서의 제1기본형식은
$$I=r(u(\tilde u))^2(d\tilde u^2+dv^2).$$
따라서 $\tilde E=\tilde G=r(u(\tilde u))^2$이고 $\tilde F=0$인 등온 좌표계가 얻어진다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`곡면 위의 역함수 정리`,
        problem: M`두 정칙곡면 사이의 매끄러운 사상 $F:M_1\to M_2$가 점 $p\in M_1$에서 미분사상 $dF_p:T_pM_1\to T_{F(p)}M_2$가 선형동형이면, $p$의 열린근방 $V\subset M_1$이 존재하여 $F|_V:V\to F(V)$가 미분동형사상임을 증명하여라.`,
        solution: M`
$p$와 $F(p)$ 주위의 좌표조각 $\mathbf x:U_1\to M_1$ ($\mathbf x(q_1)=p$), $\mathbf y:U_2\to M_2$ ($\mathbf y(q_2)=F(p)$)를 잡자. $F$가 연속이므로 $U_1$을 축소해 $F(\mathbf x(U_1))\subset\mathbf y(U_2)$가 되게 할 수 있다.
국소좌표 표현 $\hat F=\mathbf y^{-1}\circ F\circ\mathbf x:U_1\to U_2$는 매끄러운 사상이며 연쇄법칙에 의해
$$d\mathbf y_{q_2}\circ d\hat F_{q_1}=dF_p\circ d\mathbf x_{q_1}.$$
$d\mathbf x_{q_1}:\mathbb R^2\to T_pM_1$과 $d\mathbf y_{q_2}:\mathbb R^2\to T_{F(p)}M_2$는 모두 선형동형이고 가정에 의해 $dF_p$도 동형이므로, $d\hat F_{q_1}:\mathbb R^2\to\mathbb R^2$는 가역행렬이다.
유클리드 공간 $\mathbb R^2$의 역함수 정리에 의해 $q_1$의 열린근방 $W_1\subset U_1$과 $q_2$의 열린근방 $W_2\subset U_2$가 존재하여 $\hat F|_{W_1}:W_1\to W_2$가 미분동형사상이다.
따라서 $V=\mathbf x(W_1)$로 두면 $F|_V=\mathbf y\circ\hat F|_{W_1}\circ\mathbf x^{-1}$는 $V$에서 $F(V)=\mathbf y(W_2)$로 가는 미분동형사상이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`콤팩트 정칙곡면과 원점 최대거리 점의 접평면`,
        problem: M`$M\subset\mathbb R^3$가 콤팩트 정칙곡면일 때, 원점으로부터의 거리가 최대인 점 $p_0\in M$이 존재하고, 그 점에서 위치벡터 $p_0$가 접평면 $T_{p_0}M$에 수직임을 증명하여라. 이를 이용해 임의의 콤팩트 정칙곡면은 어떤 한 평면에도 완전히 포함될 수 없음을 보여라.`,
        solution: M`
연속함수 $f(p)=\|p\|^2$는 콤팩트 집합 $M$ 위에서 최댓값을 어떤 점 $p_0\in M$에서 달성한다.
임의의 $v\in T_{p_0}M$에 대해 $\alpha(0)=p_0, \alpha'(0)=v$인 곡면 위 곡선 $\alpha:(-\varepsilon,\varepsilon)\to M$을 잡으면 $g(t)=\|\alpha(t)\|^2$는 $t=0$에서 극댓값을 가지므로
$$0=g'(0)=2\langle\alpha(0),\alpha'(0)\rangle=2\langle p_0,v\rangle.$$
따라서 $p_0\perp T_{p_0}M$이다.
만약 콤팩트 정칙곡면 $M$이 어떤 평면 $\Pi$ 안에 완전히 포함된다면, 평행이동으로 원점이 $\Pi$ 위에 있고 $p_0\ne\mathbf 0$이 되게 잡을 수 있다. 그런데 $M\subset\Pi$이면 모든 $p\in M$에서 $T_pM=\Pi$이므로 $p_0\in\Pi=T_{p_0}M$이면서 동시에 $p_0\perp T_{p_0}M$이 되어 $p_0=\mathbf 0$, 즉 $M=\{\mathbf 0\}$이 되어 2차원 정칙곡면임에 모순이다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`아르키메데스의 모자 정리 (Lambert 원통 등적 사영)`,
        problem: M`반지름 $R$인 구면 $S^2(R)$ (양극 제외)에서 외접 원기둥 $C=\{(x,y,z):x^2+y^2=R^2,\;|z|<R\}$로 가는 수평 사영 $F(x,y,z)=\left(\dfrac{Rx}{\sqrt{x^2+y^2}},\dfrac{Ry}{\sqrt{x^2+y^2}},z\right)$가 곡면의 넓이를 보존함을 제1기본형식으로 증명하여라.`,
        solution: M`
구면을 원통 높이 $z=R\cos\phi\in(-R,R)$와 경도 $\theta\in(0,2\pi)$로 매개화하자: $\sin\phi=\sqrt{1-z^2/R^2}$이므로
$$\mathbf x(\theta,z)=\left(\sqrt{R^2-z^2}\cos\theta,\;\sqrt{R^2-z^2}\sin\theta,\;z\right).$$
편미분하면
$$\mathbf x_\theta=\left(-\sqrt{R^2-z^2}\sin\theta,\;\sqrt{R^2-z^2}\cos\theta,\;0\right),\qquad \mathbf x_z=\left(\frac{-z\cos\theta}{\sqrt{R^2-z^2}},\;\frac{-z\sin\theta}{\sqrt{R^2-z^2}},\;1\right).$$
제1기본형식 계수는
$$E_S=R^2-z^2,\qquad F_S=0,\qquad G_S=\frac{z^2}{R^2-z^2}+1=\frac{R^2}{R^2-z^2}.$$
따라서 넓이 요소는 $\sqrt{E_SG_S-F_S^2}=\sqrt{(R^2-z^2)\cdot\frac{R^2}{R^2-z^2}}=R$이다.
한편 수평 사영 $F\circ\mathbf x(\theta,z)=(R\cos\theta,R\sin\theta,z)$는 원기둥의 표준 조각이며, $E_C=R^2, F_C=0, G_C=1$이므로 원기둥의 넓이 요소도 $\sqrt{E_CG_C-F_C^2}=R$이다.
두 넓이 요소가 모든 $(\theta,z)$에서 정확히 일치하므로 임의의 영역 $D$에 대해 $A_S(\mathbf x(D))=A_C(F(\mathbf x(D)))$, 즉 $F$는 넓이를 보존한다.`,
      },
    ],
  },

  // ==================================================================
  // 3. 모양연산자, 제2기본형식과 곡면의 곡률
  // ==================================================================
  {
    id: 'u-dg-curv',
    title: '모양연산자, 제2기본형식과 곡면의 곡률',
    summary: '모양연산자(Weingarten 사상)의 자기수반성, 제2기본형식(L, M, N), 법곡률·Meusnier 정리·Euler 공식, 주곡률과 가우스·평균곡률(K, H), 점의 분류, 극소곡면.',
    easy: M`제1기본형식이 곡면 자체의 '자'였다면, 이제는 곡면이 3차원 공간 속에서 **어떻게 휘어 있는지**를 잰다. 핵심 도구는 단위법벡터 $\mathbf n$이 움직일 때 얼마나 빨리 기울어지는지 재는 **모양연산자** $S_p$다.

- **주곡률 $k_1,k_2$:** 곡면 위 한 점에서 사방으로 잘라 단면 곡률을 재면, 가장 많이 휘는 방향과 가장 적게 휘는 방향은 언제나 **수직**으로 만난다(선형대수의 대칭행렬 스펙트럼 정리!).
- **가우스 곡률 $K=k_1k_2$:** 두 주곡률의 곱이다. 그릇처럼 같은 쪽으로 휘면 $K>0$(타원점), 말안장처럼 서로 반대로 휘면 $K<0$(쌍곡점), 원기둥처럼 한쪽이 곧으면 $K=0$(포물점)이다.
- **평균곡률 $H=\frac{k_1+k_2}{2}$:** 두 주곡률의 평균이다. 비눗방울 막은 표면적을 줄이려 애쓰다가 결국 안쪽·바깥쪽 휨이 정확히 상쇄되는 $H=0$(극소곡면) 모양을 만든다.`,
    concept: M`
> **표기 규약:** 이 단원 이후 혼동을 피하기 위해 단위법벡터(가우스 사상)는 $\mathbf n$, 제2기본형식의 계수는 $L,M,N$으로 표기한다.

**모양연산자(Shape Operator / Weingarten 사상).** 방향가능 정칙곡면 $M$과 가우스 사상 $\mathbf n:M\to S^2$에 대해, 점 $p\in M$에서 $T_{\mathbf n(p)}S^2=\mathbf n(p)^\perp=T_pM$이므로 미분사상 $d\mathbf n_p$는 $T_pM$ 위의 선형변환이다. **모양연산자** $S_p:T_pM\to T_pM$를
$$S_p(v)=-d\mathbf n_p(v)=-(\mathbf n\circ\alpha)'(0)\qquad(\alpha(0)=p,\;\alpha'(0)=v)$$
로 정의한다. 핵심 성질은 $S_p$가 제1기본형식에 대해 **자기수반(Self-adjoint)**이라는 것이다: 모든 $v,w\in T_pM$에 대해 $\langle S_p(v),w\rangle=\langle v,S_p(w)\rangle$.

**제2기본형식과 Weingarten 행렬.** 점 $p\in M$의 **제2기본형식(Second Fundamental Form)**은 대칭 쌍선형형식 $II_p(v,w)=\langle S_p(v),w\rangle$다. 좌표조각 $\mathbf x(u,v)$에서 계수는
$$L=\langle S_p(\mathbf x_u),\mathbf x_u\rangle=\langle\mathbf x_{uu},\mathbf n\rangle,\quad M=\langle S_p(\mathbf x_u),\mathbf x_v\rangle=\langle\mathbf x_{uv},\mathbf n\rangle,\quad N=\langle S_p(\mathbf x_v),\mathbf x_v\rangle=\langle\mathbf x_{vv},\mathbf n\rangle$$
이며 $II=L\,du^2+2M\,du\,dv+N\,dv^2$라 쓴다. 기저 $\{\mathbf x_u,\mathbf x_v\}$에 대한 모양연산자 행렬(**Weingarten 방정식**)은
$$[S_p]=\begin{pmatrix}E & F\\ F & G\end{pmatrix}^{-1}\begin{pmatrix}L & M\\ M & N\end{pmatrix}=\frac{1}{EG-F^2}\begin{pmatrix}GL-FM & GM-FN\\ EM-FL & EN-FM\end{pmatrix}.$$

**법곡률, Meusnier 정리, 주곡률과 Euler 공식.** 단위접벡터 $v\in T_pM$ ($\|v\|=1$) 방향의 **법곡률(Normal Curvature)**은 $k_n(v)=II_p(v,v)=\langle S_p(v),v\rangle$다.
- **Meusnier 정리:** $\alpha'(0)=v$인 단위속력곡선 $\alpha\subset M$의 곡률 $\kappa$, 주법선 $N_\alpha$와 $\mathbf n$의 사잇각 $\theta$에 대해 $k_n(v)=\langle\alpha''(0),\mathbf n\rangle=\kappa\cos\theta$. 즉 같은 접선 $v$를 갖는 모든 곡면 위 곡선은 동일한 법곡률을 갖는다.
- **주곡률과 주방향:** $S_p$는 2차원 실내적공간의 자기수반 연산자이므로 실고윳값 $k_1\ge k_2$ (**주곡률, Principal Curvatures**)와 직교 단위고유벡터 $e_1,e_2$ (**주방향**)를 갖는다.
- **Euler 공식:** $v=\cos\theta\,e_1+\sin\theta\,e_2$에 대해
  $$k_n(\theta)=k_1\cos^2\theta+k_2\sin^2\theta.$$
  따라서 $k_1=\max_{\|v\|=1}k_n(v)$, $k_2=\min_{\|v\|=1}k_n(v)$이다.

**가우스 곡률과 평균곡률.** 모양연산자의 행렬식과 대각합의 절반으로 각각 정의한다:
$$K=\det S_p=k_1k_2=\frac{LN-M^2}{EG-F^2}\quad(\text{가우스 곡률}),\qquad H=\frac12\operatorname{tr}S_p=\frac{k_1+k_2}{2}=\frac{EN-2FM+GL}{2(EG-F^2)}\quad(\text{평균곡률}).$$
주곡률은 이차방정식 $k^2-2Hk+K=0$의 두 근 $k=H\pm\sqrt{H^2-K}$다.

**곡면 위 점의 분류.**

| 점의 유형 | 조건 | 기하적 모양 (국소 접평면 기준) | 대표 예시 |
| :--- | :--- | :--- | :--- |
| **타원점(Elliptic)** | $K>0$ ($k_1k_2>0$) | 접평면의 한쪽에 놓임(그릇 모양) | 구면, 타원면 |
| **쌍곡점(Hyperbolic)** | $K<0$ ($k_1k_2<0$) | 접평면을 양쪽으로 가로지름(말안장) | 쌍곡포물면, 현수면 |
| **포물점(Parabolic)** | $K=0$, $S_p\ne 0$ | 한 주방향이 직선처럼 곧음 | 원기둥, 원뿔 |
| **평면점(Planar)** | $S_p=0$ ($k_1=k_2=0$) | 2차 근사까지 평면과 일치 | 평면, 원숭이 안장 원점 |
| **배꼽점(Umbilic)** | $k_1=k_2$ ($S_p=kI$) | 모든 방향의 법곡률이 같음 | 구면·평면의 모든 점 |

**특수 곡면.**
- **회전면:** 단위속력 모선 $(r(u),0,z(u))$에 대해 자오선과 위선이 주방향이고 $K=-r''(u)/r(u)$.
- **선직면(Ruled Surface):** $\mathbf x(u,v)=\alpha(u)+v\beta(u)$는 직선 모선 방향의 법곡률이 $0$이므로 항상 $K\le 0$.
- **극소곡면(Minimal Surface):** 모든 점에서 $H\equiv 0$인 곡면. 곡면 넓이의 제1변분이 $0$인 임계곡면과 동치이며(예: 평면, 현수면, 나선면, 에네퍼 곡면), 항상 $K=-k_1^2\le 0$이다.
`,
    proofs: [
      {
        title: '모양연산자의 자기수반성과 Weingarten 행렬 공식',
        statement: M`모든 $v,w\in T_pM$에 대해 $\langle S_p(v),w\rangle=\langle v,S_p(w)\rangle$이며, 좌표기저 $\{\mathbf x_u,\mathbf x_v\}$에 대한 $S_p$의 행렬은 $[S_p]=I^{-1}II$이다.`,
        proof: M`
좌표조각 $\mathbf x(u,v)$에서 $\langle\mathbf x_u,\mathbf n\rangle=0$, $\langle\mathbf x_v,\mathbf n\rangle=0$을 각각 $u,v$로 편미분하자.
$$\langle\mathbf x_{uu},\mathbf n\rangle+\langle\mathbf x_u,\mathbf n_u\rangle=0,\quad \langle\mathbf x_{uv},\mathbf n\rangle+\langle\mathbf x_u,\mathbf n_v\rangle=0,\quad \langle\mathbf x_{vu},\mathbf n\rangle+\langle\mathbf x_v,\mathbf n_u\rangle=0,\quad \langle\mathbf x_{vv},\mathbf n\rangle+\langle\mathbf x_v,\mathbf n_v\rangle=0.$$
$S_p(\mathbf x_u)=-\mathbf n_u$, $S_p(\mathbf x_v)=-\mathbf n_v$이고 매끄러운 함수의 혼합편미분은 $\mathbf x_{uv}=\mathbf x_{vu}$이므로
$$\langle S_p(\mathbf x_u),\mathbf x_v\rangle=-\langle\mathbf n_u,\mathbf x_v\rangle=\langle\mathbf x_{vu},\mathbf n\rangle=\langle\mathbf x_{uv},\mathbf n\rangle=-\langle\mathbf x_u,\mathbf n_v\rangle=\langle\mathbf x_u,S_p(\mathbf x_v)\rangle.$$
기저 벡터들에서 대칭성이 성립하므로 쌍선형성에 의해 모든 $v,w\in T_pM$에 대해 $\langle S_p(v),w\rangle=\langle v,S_p(w)\rangle$다.

이제 $S_p(\mathbf x_u)=a_{11}\mathbf x_u+a_{21}\mathbf x_v$, $S_p(\mathbf x_v)=a_{12}\mathbf x_u+a_{22}\mathbf x_v$라 두면 행렬 $[S_p]=(a_{ij})$에 대해
$$L=\langle S_p(\mathbf x_u),\mathbf x_u\rangle=a_{11}E+a_{21}F,\qquad M=\langle S_p(\mathbf x_u),\mathbf x_v\rangle=a_{11}F+a_{21}G,$$
$$M=\langle S_p(\mathbf x_v),\mathbf x_u\rangle=a_{12}E+a_{22}F,\qquad N=\langle S_p(\mathbf x_v),\mathbf x_v\rangle=a_{12}F+a_{22}G.$$
행렬곱으로 묶으면 $\begin{pmatrix}E & F\\ F & G\end{pmatrix}\begin{pmatrix}a_{11} & a_{12}\\ a_{21} & a_{22}\end{pmatrix}=\begin{pmatrix}L & M\\ M & N\end{pmatrix}$이다. $EG-F^2>0$이므로 양변 왼쪽에 $I^{-1}$을 곱해 $[S_p]=I^{-1}II$를 얻는다.`,
      },
      {
        title: 'Meusnier 정리와 Euler 공식',
        statement: M`단위속력곡선 $\alpha\subset M$이 $\alpha(0)=p, \alpha'(0)=v$를 만족하면 $\langle\alpha''(0),\mathbf n(p)\rangle=k_n(v)$이며, 주방향 $e_1,e_2$에 대해 $v=\cos\theta\,e_1+\sin\theta\,e_2$이면 $k_n(v)=k_1\cos^2\theta+k_2\sin^2\theta$이다.`,
        proof: M`
**Meusnier 정리.** 곡선 $\alpha(s)$를 따라 $\langle\alpha'(s),\mathbf n(\alpha(s))\rangle\equiv 0$이므로 $s=0$에서 미분하면
$$\langle\alpha''(0),\mathbf n(p)\rangle+\langle\alpha'(0),(\mathbf n\circ\alpha)'(0)\rangle=0.$$
그런데 $(\mathbf n\circ\alpha)'(0)=-S_p(\alpha'(0))=-S_p(v)$이므로
$$\langle\alpha''(0),\mathbf n(p)\rangle=\langle S_p(v),v\rangle=k_n(v).$$
Frenet 공식으로 $\alpha''(0)=\kappa N_\alpha$이므로 $k_n(v)=\kappa\langle N_\alpha,\mathbf n(p)\rangle=\kappa\cos\theta$다.

**Euler 공식.** $S_p$는 2차원 실내적공간 $T_pM$ 위의 자기수반 선형연산자이므로, 스펙트럼 정리에 의해 정규직교 고유기저 $\{e_1,e_2\}$와 실고윳값 $k_1,k_2$가 존재하여 $S_p(e_1)=k_1e_1$, $S_p(e_2)=k_2e_2$다. 임의의 단위벡터 $v=\cos\theta\,e_1+\sin\theta\,e_2$에 대해
$$k_n(v)=\langle S_p(\cos\theta\,e_1+\sin\theta\,e_2),\;\cos\theta\,e_1+\sin\theta\,e_2\rangle=\langle k_1\cos\theta\,e_1+k_2\sin\theta\,e_2,\;\cos\theta\,e_1+\sin\theta\,e_2\rangle=k_1\cos^2\theta+k_2\sin^2\theta.$$`,
      },
      {
        title: '전배꼽(All-Umbilic) 연결곡면의 분류',
        statement: M`연결 정칙곡면 $M\subset\mathbb R^3$의 모든 점이 배꼽점($S_p=\lambda(p)\operatorname{id}$)이면 $M$은 한 평면의 일부이거나 한 구면의 일부다.`,
        proof: M`
좌표조각 $\mathbf x(u,v)$ 위에서 모든 점이 배꼽점이므로 $-\mathbf n_u=\lambda\mathbf x_u$, $-\mathbf n_v=\lambda\mathbf x_v$이다.
첫째 식을 $v$로, 둘째 식을 $u$로 편미분해 빼면 $\mathbf n_{uv}=\mathbf n_{vu}$와 $\mathbf x_{uv}=\mathbf x_{vu}$에 의해
$$\mathbf 0=-\mathbf n_{uv}+\mathbf n_{vu}=\lambda_v\mathbf x_u-\lambda_u\mathbf x_v.$$
$\mathbf x_u,\mathbf x_v$는 일차독립이므로 $\lambda_u=\lambda_v=0$, 즉 각 연결 조각에서 $\lambda$는 상수다. $M$이 연결이므로 $\lambda(p)\equiv c$는 $M$ 전체에서 상수다.

**경우 1 ($c=0$).** $\mathbf n_u=\mathbf n_v=\mathbf 0$이므로 $\mathbf n\equiv\mathbf n_0$는 상수다. 고정점 $p_0\in M$에 대해 $g(p)=\langle p-p_0,\mathbf n_0\rangle$의 미분이 $\langle\mathbf x_u,\mathbf n_0\rangle=\langle\mathbf x_v,\mathbf n_0\rangle=0$이므로 $g\equiv 0$, 즉 $M$은 평면 $\langle p-p_0,\mathbf n_0\rangle=0$의 일부다.

**경우 2 ($c\ne 0$).** $\mathbf c(p)=p+\frac{1}{c}\mathbf n(p)$라 두면 좌표편미분이 $\mathbf c_u=\mathbf x_u+\frac{1}{c}(-c\mathbf x_u)=\mathbf 0$, $\mathbf c_v=\mathbf 0$이므로 $\mathbf c(p)\equiv\mathbf c_0$는 상수다. 그러면 $\|p-\mathbf c_0\|=\left\|-\frac{1}{c}\mathbf n(p)\right\|=\frac{1}{|c|}$이므로 $M$은 중심 $\mathbf c_0$, 반지름 $1/|c|$인 구면의 일부다.`,
      },
      {
        title: '콤팩트 곡면의 타원점 존재성',
        statement: M`$\mathbb R^3$의 임의의 콤팩트 정칙곡면 $M$에는 가우스 곡률 $K(p_0)>0$인 타원점 $p_0\in M$이 적어도 하나 존재한다.`,
        proof: M`
$f(p)=\|p\|^2$은 콤팩트 집합 $M$ 위에서 최댓값 $R^2>0$을 어떤 점 $p_0\in M$에서 달성한다(정칙곡면은 한 점이 아니므로 $R>0$).
$p_0$를 지나는 임의의 단위속력곡선 $\alpha\subset M$ ($\alpha(0)=p_0, \alpha'(0)=v$)에 대해 $g(s)=\|\alpha(s)\|^2$는 $s=0$에서 극댓값을 가지므로
$$g'(0)=2\langle p_0,v\rangle=0,\qquad g''(0)=2\|v\|^2+2\langle p_0,\alpha''(0)\rangle\le 0.$$
첫째 식에서 $p_0\perp T_{p_0}M$이므로 단위법벡터 $\mathbf n(p_0)$을 안쪽 방향 $-\frac{p_0}{R}$로 택하자(방향을 뒤집어도 $K$는 불변).
그러면 $\langle p_0,\alpha''(0)\rangle=-R\langle\mathbf n(p_0),\alpha''(0)\rangle=-R\,k_n(v)$이므로 둘째 식은
$$2-2R\,k_n(v)\le 0\iff k_n(v)\ge\frac{1}{R}>0.$$
이는 모든 단위접벡터 $v\in T_{p_0}M$에 대해 성립하므로 두 주곡률 모두 $k_1,k_2\ge\frac{1}{R}>0$이다. 따라서 $K(p_0)=k_1k_2\ge\frac{1}{R^2}>0$이다.`,
      },
    ],
    examples: [
      {
        title: '원환면(Torus)의 가우스·평균곡률과 점의 분류',
        problem: M`원환면 $\mathbf x(u,v)=((R+a\cos u)\cos v,\;(R+a\cos u)\sin v,\;a\sin u)$ ($R>a>0$)의 주곡률, 가우스 곡률 $K$, 평균곡률 $H$를 구하고 모든 점을 타원·쌍곡·포물점으로 분류하여라.`,
        solution: M`
예시 2(단원 2)에서 $E=a^2, F=0, G=(R+a\cos u)^2$.
$\mathbf x_u=(-a\sin u\cos v,-a\sin u\sin v,a\cos u)$, $\mathbf x_v=(-(R+a\cos u)\sin v,(R+a\cos u)\cos v,0)$.
바깥쪽 단위법벡터는 $\mathbf n=\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}=(-\cos u\cos v,-\cos u\sin v,-\sin u)$ (부호는 바깥쪽 $(+\cos u\cos v,+\cos u\sin v,+\sin u)$로 택해 계산하면 더 직관적이다; 여기서는 바깥쪽 $\mathbf n=(\cos u\cos v,\cos u\sin v,\sin u)$를 쓰자).
2계 편도함수는
$$\mathbf x_{uu}=(-a\cos u\cos v,-a\cos u\sin v,-a\sin u)=-a\mathbf n,$$
$$\mathbf x_{uv}=(a\sin u\sin v,-a\sin u\cos v,0)\perp\mathbf n,$$
$$\mathbf x_{vv}=(-(R+a\cos u)\cos v,-(R+a\cos u)\sin v,0).$$
따라서 제2기본형식 계수는
$$L=-a,\qquad M=0,\qquad N=-(R+a\cos u)\cos u.$$
$F=M=0$이므로 좌표방향이 주방향이고 주곡률은
$$k_1=\frac{L}{E}=-\frac{1}{a},\qquad k_2=\frac{N}{G}=-\frac{\cos u}{R+a\cos u}.$$
따라서
$$K=k_1k_2=\frac{\cos u}{a(R+a\cos u)},\qquad H=\frac{k_1+k_2}{2}=-\frac{R+2a\cos u}{2a(R+a\cos u)}.$$
점의 분류 ($R+a\cos u>0$이므로 $K$의 부호는 $\cos u$가 결정):
- 바깥쪽 절반 ($-\frac\pi2<u<\frac\pi2$): $\cos u>0\implies K>0$ (**타원점**),
- 안쪽 절반 ($\frac\pi2<u<\frac{3\pi}{2}$): $\cos u<0\implies K<0$ (**쌍곡점**),
- 꼭대기와 바닥의 두 원 ($u=\pm\frac\pi2$): $\cos u=0, k_1=-1/a\ne 0\implies K=0, S_p\ne 0$ (**포물점**).`,
      },
      {
        title: M`그래프 곡면 $z=f(x,y)$의 $K,H$ 공식과 말안장`,
        problem: M`그래프 $\mathbf x(x,y)=(x,y,f(x,y))$의 가우스 곡률 $K$와 평균곡률 $H$를 $f$의 편도함수로 나타내고, 쌍곡포물면 $z=x^2-y^2$의 원점에서의 곡률을 구하여라.`,
        solution: M`
$\mathbf x_x=(1,0,f_x)$, $\mathbf x_y=(0,1,f_y)$이므로 $E=1+f_x^2, F=f_xf_y, G=1+f_y^2$, $EG-F^2=1+f_x^2+f_y^2=:W^2$.
단위법벡터는 $\mathbf n=\frac{1}{W}(-f_x,-f_y,1)$.
2계 편도함수는 $\mathbf x_{xx}=(0,0,f_{xx}), \mathbf x_{xy}=(0,0,f_{xy}), \mathbf x_{yy}=(0,0,f_{yy})$이므로
$$L=\frac{f_{xx}}{W},\qquad M=\frac{f_{xy}}{W},\qquad N=\frac{f_{yy}}{W}.$$
따라서
$$K=\frac{LN-M^2}{W^2}=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2},\qquad H=\frac{(1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}}{2(1+f_x^2+f_y^2)^{3/2}}.$$
$f(x,y)=x^2-y^2$에서는 $f_x=2x, f_y=-2y, f_{xx}=2, f_{xy}=0, f_{yy}=-2$. 원점 $(0,0,0)$에서 $W=1$이므로 $K=-4<0$ (쌍곡점), $H=0$, 주곡률은 $k_1=2, k_2=-2$다.`,
      },
      {
        title: '현수면(Catenoid)과 나선면(Helicoid)은 극소곡면이다',
        problem: M`현수면 $\mathbf x(u,v)=(\cosh u\cos v,\cosh u\sin v,u)$와 나선면 $\mathbf y(u,v)=(u\cos v,u\sin v,av)$ ($a>0$) 모두 평균곡률 $H\equiv 0$임을 보여라.`,
        solution: M`
**1. 현수면:** $\mathbf x_u=(\sinh u\cos v,\sinh u\sin v,1)$, $\mathbf x_v=(-\cosh u\sin v,\cosh u\cos v,0)$.
$E=\cosh^2 u, F=0, G=\cosh^2 u$, $\|\mathbf x_u\times\mathbf x_v\|=\cosh^2 u$.
단위법벡터는 $\mathbf n=\frac{1}{\cosh u}(-\cos v,-\sin v,\sinh u)$.
$\mathbf x_{uu}=(\cosh u\cos v,\cosh u\sin v,0)$, $\mathbf x_{uv}=(-\sinh u\sin v,\sinh u\cos v,0)$, $\mathbf x_{vv}=(-\cosh u\cos v,-\cosh u\sin v,0)$이므로
$$L=-1,\qquad M=0,\qquad N=1.$$
따라서 $H=\frac{EN-2FM+GL}{2(EG-F^2)}=\frac{\cosh^2 u(1-1)}{2\cosh^4 u}=0$, 그리고 $K=-\frac{1}{\cosh^4 u}<0$이다.

**2. 나선면:** $\mathbf y_u=(\cos v,\sin v,0)$, $\mathbf y_v=(-u\sin v,u\cos v,a)$, $E=1, F=0, G=u^2+a^2$.
$\mathbf y_{uu}=\mathbf 0$, $\mathbf y_{vv}=(-u\cos v,-u\sin v,0)$, $\mathbf y_{uv}=(-\sin v,\cos v,0)$.
$\mathbf n=\frac{1}{\sqrt{u^2+a^2}}(a\sin v,-a\cos v,u)$와 내적하면
$$L=0,\qquad M=\frac{-a}{\sqrt{u^2+a^2}},\qquad N=0.$$
따라서 $H=\frac{E\cdot 0-2\cdot 0\cdot M+G\cdot 0}{2(EG-F^2)}=0$이고, $K=\frac{-M^2}{u^2+a^2}=-\frac{a^2}{(u^2+a^2)^2}<0$이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`원기둥의 모양연산자, 주곡률, $K,H$`,
        problem: M`반지름 $R>0$인 원기둥 $\mathbf x(u,v)=(R\cos u,R\sin u,v)$에 대해 바깥쪽 단위법벡터 $\mathbf n$을 택할 때, $I, II$, 모양연산자 행렬 $[S_p]$, 주곡률 $k_1,k_2$, $K,H$를 구하여라.`,
        answer: M`$k_1=0$, $k_2=-\dfrac{1}{R}$, $K=0$, $H=-\dfrac{1}{2R}$`,
        solution: M`
$\mathbf x_u=(-R\sin u,R\cos u,0)$, $\mathbf x_v=(0,0,1)$이므로 $E=R^2, F=0, G=1$.
바깥쪽 단위법벡터는 $\mathbf n=(\cos u,\sin u,0)$.
$\mathbf x_{uu}=(-R\cos u,-R\sin u,0)=-R\mathbf n$, $\mathbf x_{uv}=\mathbf x_{vv}=\mathbf 0$이므로 $L=-R, M=0, N=0$.
따라서 $[S_p]=\begin{pmatrix}R^{-2} & 0\\ 0 & 1\end{pmatrix}\begin{pmatrix}-R & 0\\ 0 & 0\end{pmatrix}=\begin{pmatrix}-1/R & 0\\ 0 & 0\end{pmatrix}$.
주곡률은 $k_1=0, k_2=-1/R$이고, $K=0, H=-1/(2R)$이다. 모든 점이 포물점이다.`,
      },
      {
        difficulty: 1,
        title: M`타원포물면의 원점 곡률과 점근선 판정`,
        problem: M`타원포물면 $z=ax^2+by^2$ ($a>b>0$)의 원점 $(0,0,0)$에서 위쪽 법벡터 $\mathbf n=(0,0,1)$에 대한 주곡률, 주방향, $K, H$를 구하여라.`,
        answer: M`$k_1=2a$ ($x$축 방향), $k_2=2b$ ($y$축 방향), $K=4ab$, $H=a+b$`,
        solution: M`
원점에서 $f_x=f_y=0$, $f_{xx}=2a, f_{xy}=0, f_{yy}=2b$이므로 $E=1, F=0, G=1$, $L=2a, M=0, N=2b$.
따라서 $[S_0]=\begin{pmatrix}2a & 0\\ 0 & 2b\end{pmatrix}$이다.
주곡률은 $k_1=2a$ ($x$축 방향), $k_2=2b$ ($y$축 방향)이고 $K=4ab>0$, $H=a+b$다. $K>0$인 타원점이므로 법곡률이 $0$이 되는 실수 방향(점근방향)은 존재하지 않는다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`방향 반전 아래 $S_p, k_1, k_2, H, K$의 변환`,
        problem: M`방향가능 정칙곡면 $M$의 단위법벡터장을 $\tilde{\mathbf n}=-\mathbf n$으로 반전시킬 때, $\tilde S_p=-S_p$, $\tilde H=-H$이지만 가우스 곡률 $\tilde K=K$는 불변임을 증명하여라.`,
        solution: M`
정의에 의해 $\tilde S_p(v)=-d\tilde{\mathbf n}_p(v)=-d(-\mathbf n)_p(v)=d\mathbf n_p(v)=-S_p(v)$다.
따라서 고윳값(주곡률)은 $\{-k_1,-k_2\}$로 부호가 모두 바뀐다.
2차원 공간에서 선형변환 $-S_p$의 대각합과 행렬식은
$$\tilde H=\frac12\operatorname{tr}(-S_p)=-\frac12\operatorname{tr}(S_p)=-H,$$
$$\tilde K=\det(-S_p)=(-1)^2\det(S_p)=K.$$
따라서 $K$는 곡면의 방향 선택에 무관하다(비방향가능 곡면 위에서도 $K$는 국소적으로 잘 정의된 전역 함수다).`,
      },
      {
        difficulty: 2,
        title: M`가짜구면(Pseudosphere)의 상수 음의 가우스 곡률`,
        problem: M`상수 $a>0$에 대해 추적선(Tractrix)을 단위속력으로 매개화한 회전면 $\mathbf x(u,v)=(r(u)\cos v,r(u)\sin v,z(u))$에서 $r(u)=ae^{-u/a}$, $z(u)=\int_0^u\sqrt{1-e^{-2t/a}}\,dt$ ($u>0$)을 **가짜구면(Pseudosphere)**이라 한다. 이 곡면의 제1·제2기본형식과 가우스 곡률 $K$를 구하여라.`,
        answer: M`$E=1, F=0, G=a^2e^{-2u/a}$, $K=-\dfrac{1}{a^2}$ (상수)`,
        solution: M`
$r'(u)=-e^{-u/a}$, $z'(u)=\sqrt{1-e^{-2u/a}}$이므로 $(r')^2+(z')^2=1$.
따라서 $E=1, F=0, G=r(u)^2=a^2e^{-2u/a}$다.
단위속력 모선을 갖는 회전면의 단위법벡터는 $\mathbf n=(-z'\cos v,-z'\sin v,r')$이며,
$$L=\langle\mathbf x_{uu},\mathbf n\rangle=r'z''-r''z'=-\frac{r''}{z'},\qquad M=0,\qquad N=\langle\mathbf x_{vv},\mathbf n\rangle=rz'.$$
(여기서 $r'r''+z'z''=0\implies r'z''-r''z'=-r''((r')^2+(z')^2)/z'=-r''/z'$.)
따라서
$$K=\frac{LN-M^2}{EG-F^2}=\frac{(-r''/z')(rz')}{r^2}=-\frac{r''(u)}{r(u)}.$$
$r(u)=ae^{-u/a}$에 대해 $r''(u)=\frac{1}{a}e^{-u/a}=\frac{1}{a^2}r(u)$이므로 모든 점에서 $K=-\dfrac{1}{a^2}$로 상수다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`선직면(Ruled Surface)의 가우스 곡률은 항상 $K\le 0$`,
        problem: M`정칙 선직면 $\mathbf x(u,v)=\alpha(u)+v\beta(u)$ ($\|\beta(u)\|=1$) 위의 모든 점에서 가우스 곡률 $K\le 0$임을 증명하고, $K\equiv 0$일 조건($\det(\alpha',\beta,\beta')=0$)을 유도하여라.`,
        solution: M`
$\mathbf x_u=\alpha'+v\beta'$, $\mathbf x_v=\beta$이다. 2계 편도함수를 구하면 $\mathbf x_{vv}=\mathbf 0$이므로
$$N=\langle\mathbf x_{vv},\mathbf n\rangle=0.$$
따라서 제2기본형식의 행렬식은 $LN-M^2=-M^2\le 0$이고 $EG-F^2>0$이므로
$$K=\frac{-M^2}{EG-F^2}\le 0.$$
등호 $K=0\iff M=\langle\mathbf x_{uv},\mathbf n\rangle=0$이다. 그런데 $\mathbf x_{uv}=\beta'$이고 $\mathbf n\parallel\mathbf x_u\times\mathbf x_v=(\alpha'+v\beta')\times\beta=\alpha'\times\beta+v(\beta'\times\beta)$이므로
$$\langle\beta',\mathbf x_u\times\mathbf x_v\rangle=\langle\beta',\alpha'\times\beta\rangle+v\langle\beta',\beta'\times\beta\rangle=\det(\alpha',\beta,\beta').$$
따라서 $K\equiv 0\iff\det(\alpha',\beta,\beta')\equiv 0$이다(이를 **전개가능 곡면, Developable Surface**이라 한다).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`점근방향(Asymptotic Direction)과 $K\le 0, H=0$의 관계`,
        problem: M`점 $p\in M$에서 $0$이 아닌 접벡터 $v\in T_pM$가 $II_p(v,v)=0$을 만족할 때 $v$를 **점근방향**이라 한다. (1) 점근방향이 존재할 필요충분조건은 $K(p)\le 0$임을 증명하여라. (2) $K(p)<0$일 때 서로 다른 두 점근방향이 직교할 필요충분조건은 $H(p)=0$임을 증명하여라.`,
        solution: M`
주방향 정규직교기저 $\{e_1,e_2\}$에 대해 단위벡터 $v=\cos\theta\,e_1+\sin\theta\,e_2$의 법곡률은 Euler 공식에 의해
$$II_p(v,v)=k_1\cos^2\theta+k_2\sin^2\theta.$$
(1) $K=k_1k_2>0$이면 $k_1,k_2$가 같은 부호이므로 $k_1\cos^2\theta+k_2\sin^2\theta$는 절대 $0$이 될 수 없다. 반대로 $K=k_1k_2\le 0$이면 $k_1=0$ 또는 $k_2=0$일 때 그 주방향이 점근방향이고, $k_1>0>k_2$일 때 $\tan\theta=\pm\sqrt{-k_1/k_2}$인 두 실수 방향이 점근방향이다.

(2) $K<0$ ($k_1>0>k_2$)일 때 두 점근방향의 각도 $\theta_1,\theta_2$는 $\tan\theta_1=\sqrt{-k_1/k_2}$, $\tan\theta_2=-\sqrt{-k_1/k_2}$를 만족한다. 두 방향이 직교할 필요충분조건은
$$\tan\theta_1\tan\theta_2=-1\iff -\left(-\frac{k_1}{k_2}\right)=-1\iff k_1=-k_2\iff H=\frac{k_1+k_2}{2}=0.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`상수 가우스 곡률 $K\equiv 1$인 회전면의 형태`,
        problem: M`단위속력 모선 $(r(u),0,z(u))$을 갖는 회전면의 가우스 곡률이 $K=-r''/r$임을 이용하여, $K\equiv 1$이고 $r(0)=c>0, r'(0)=0$을 만족하는 회전면의 모선 방정식 $r(u)$와 정의역 조건을 구하여라. ($c=1$일 때와 $c\ne 1$일 때의 기하적 차이를 설명하여라.)`,
        solution: M`
$K=-r''/r\equiv 1\implies r''+r=0$. 초기조건 $r(0)=c, r'(0)=0$을 풀면
$$r(u)=c\cos u.$$
모선이 단위속력 $(r')^2+(z')^2=1$이어야 하므로
$$z'(u)=\sqrt{1-r'(u)^2}=\sqrt{1-c^2\sin^2 u},\qquad z(u)=\int_0^u\sqrt{1-c^2\sin^2 t}\,dt.$$
- $c=1$이면 $r(u)=\cos u, z(u)=\sin u$ ($u\in(-\frac\pi2,\frac\pi2)$)로 정확히 반지름 $1$인 **단위구면**이다.
- $0<c<1$이면 모든 $u$에서 $1-c^2\sin^2 u>0$이며, $u=\pm\frac\pi2$에서 $r=0$에 도달할 때 접선이 수평이 아니므로 양극이 뾰족한 **방추(Spindle) 모양**의 곡면이 된다.
- $c>1$이면 $|c\sin u|\le 1$, 즉 $|u|\le\arcsin(1/c)$까지만 정의되고 경계에서 $z'=0$이 되어 모서리가 생기는 **타이어(Bulge) 모양**이 된다.
즉 콤팩트하고 매끄러운 $K\equiv 1$ 회전면은 구면($c=1$)뿐이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`$\mathbb R^3$에는 콤팩트 극소곡면이 존재하지 않는다`,
        problem: M`$\mathbb R^3$ 안의 임의의 극소곡면($H\equiv 0$)은 모든 점에서 $K\le 0$임을 보이고, 이를 이용해 $\mathbb R^3$에는 경계 없는 콤팩트 극소곡면이 존재하지 않음을 증명하여라.`,
        solution: M`
극소곡면은 모든 점에서 $H=\frac{k_1+k_2}{2}=0$, 즉 $k_2=-k_1$이다.
따라서 모든 점 $p\in M$에서
$$K(p)=k_1k_2=-k_1^2\le 0.$$
한편 정리 4(콤팩트 곡면의 타원점 존재성)에 의해, $\mathbb R^3$의 임의의 콤팩트 정칙곡면에는 $K(p_0)>0$인 타원점 $p_0$가 적어도 하나 존재해야 한다.
이는 모든 점에서 $K\le 0$이라는 사실과 모순이므로, $\mathbb R^3$에는 경계가 없는 콤팩트 극소곡면이 존재하지 않는다. (그래서 실제 비눗막은 항상 철사 테두리 같은 경계에 매달려 있거나 무한히 뻗어야 한다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`극소곡면과 넓이의 제1변분 공식`,
        problem: M`좌표조각 $\mathbf x(u,v)$ 위 컴팩트 영역 $D$와 경계 $\partial D$에서 $0$인 매끄러운 함수 $h:D\to\mathbb R$에 대해, 법변분(Normal Variation) $\mathbf x^t(u,v)=\mathbf x(u,v)+th(u,v)\mathbf n(u,v)$의 넓이 $A(t)$가
$$\left.\frac{d}{dt}\right|_{t=0}A(t)=-2\iint_D hH\sqrt{EG-F^2}\,du\,dv$$
를 만족함을 증명하여라. (따라서 모든 법변분에 대해 넓이의 임계점 $\iff H\equiv 0$.)`,
        hint: M`$\mathbf x^t_u=\mathbf x_u+th_u\mathbf n+th\mathbf n_u$로부터 $E(t), F(t), G(t)$를 $t$의 1차항까지 전개하자.`,
        solution: M`
편미분하면 $\mathbf x^t_u=\mathbf x_u+th_u\mathbf n+th\mathbf n_u$, $\mathbf x^t_v=\mathbf x_v+th_v\mathbf n+th\mathbf n_v$이다.
$\langle\mathbf x_u,\mathbf n\rangle=\langle\mathbf x_v,\mathbf n\rangle=0$이고 $-\langle\mathbf x_u,\mathbf n_u\rangle=L$, $-\langle\mathbf x_u,\mathbf n_v\rangle=-\langle\mathbf x_v,\mathbf n_u\rangle=M$, $-\langle\mathbf x_v,\mathbf n_v\rangle=N$이므로 $t$의 1차항까지 전개하면
$$E(t)=E-2thL+O(t^2),\qquad F(t)=F-2thM+O(t^2),\qquad G(t)=G-2thN+O(t^2).$$
따라서
$$E(t)G(t)-F(t)^2=(EG-F^2)-2th(EN-2FM+GL)+O(t^2)=(EG-F^2)(1-4thH)+O(t^2).$$
양변의 제곱근을 취하면 $\sqrt{1-4thH+O(t^2)}=1-2thH+O(t^2)$이므로
$$A(t)=\iint_D\sqrt{E(t)G(t)-F(t)^2}\,du\,dv=\iint_D(1-2thH+O(t^2))\sqrt{EG-F^2}\,du\,dv.$$
적분 기호 안에서 $t=0$으로 미분하면
$$A'(0)=-2\iint_D hH\sqrt{EG-F^2}\,du\,dv.$$
변분법의 기본 보조정리에 의해 모든 컴팩트 지지 $h$에 대해 $A'(0)=0$일 필요충분조건은 $H\equiv 0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`가우스 사상의 넓이 왜곡률과 $K$의 기하적 해석`,
        problem: M`정칙곡면 $M$의 좌표조각 $\mathbf x(u,v)$와 가우스 사상 $\mathbf n$에 대해 $\mathbf n_u\times\mathbf n_v=K(\mathbf x_u\times\mathbf x_v)$임을 증명하고, $K(p)\ne 0$일 때 $p$ 주위의 작은 영역 $R$에 대해 $|K(p)|=\displaystyle\lim_{R\to\{p\}}\frac{\operatorname{Area}(\mathbf n(R))}{\operatorname{Area}(R)}$임을 보여라.`,
        solution: M`
Weingarten 방정식에서 $\mathbf n_u=-S_p(\mathbf x_u)=-(a_{11}\mathbf x_u+a_{21}\mathbf x_v)$, $\mathbf n_v=-S_p(\mathbf x_v)=-(a_{12}\mathbf x_u+a_{22}\mathbf x_v)$다.
외적의 쌍선형성과 반대칭성으로 계산하면
$$\mathbf n_u\times\mathbf n_v=(a_{11}a_{22}-a_{12}a_{21})(\mathbf x_u\times\mathbf x_v)=(\det S_p)(\mathbf x_u\times\mathbf x_v)=K(\mathbf x_u\times\mathbf x_v).$$
$K(p)\ne 0$이면 $d\mathbf n_p=-S_p$가 가역이므로 역함수 정리에 의해 $p$의 충분히 작은 근방 $V$에서 $\mathbf n:V\to S^2$는 미분동형사상이다.
$R=\mathbf x(D)\subset V$에 대해 $\mathbf n(R)$의 구면 위 넓이는
$$\operatorname{Area}(\mathbf n(R))=\iint_D\|\mathbf n_u\times\mathbf n_v\|\,du\,dv=\iint_D|K|\,\|\mathbf x_u\times\mathbf x_v\|\,du\,dv.$$
적분의 평균값 정리에 의해 어떤 $q\in R$에서 $\operatorname{Area}(\mathbf n(R))=|K(q)|\operatorname{Area}(R)$이므로, $R\to\{p\}$일 때 $K$의 연속성으로부터
$$\lim_{R\to\{p\}}\frac{\operatorname{Area}(\mathbf n(R))}{\operatorname{Area}(R)}=|K(p)|.$$
(부호까지 고려하면 $K>0$일 때 $\mathbf n$은 방향을 보존하고, $K<0$일 때 방향을 반전한다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Rodrigues 공식과 Joachimsthal 정리`,
        problem: M`(1) 정칙곡선 $\alpha\subset M$이 모든 점에서 주방향에 접하는 **곡률선(Line of Curvature)**일 필요충분조건은 스칼라 함수 $k(t)$가 존재하여 $(\mathbf n\circ\alpha)'(t)=-k(t)\alpha'(t)$임을 증명하여라(**Rodrigues 공식**). (2) 두 곡면 $M_1,M_2$가 곡선 $\alpha$를 따라 일정한 각 $\theta$로 만나고 $\alpha$가 $M_1$의 곡률선이면, $\alpha$는 $M_2$의 곡률선이기도 함을 증명하여라(**Joachimsthal 정리**).`,
        solution: M`
(1) 정의에 의해 $(\mathbf n\circ\alpha)'(t)=d\mathbf n(\alpha'(t))=-S(\alpha'(t))$다. 따라서 $(\mathbf n\circ\alpha)'(t)=-k(t)\alpha'(t)\iff S(\alpha'(t))=k(t)\alpha'(t)$, 즉 $\alpha'(t)$가 모양연산자 $S$의 고유벡터(주방향)인 것과 정확히 동치다.

(2) $M_1,M_2$의 단위법벡터를 $\mathbf n_1,\mathbf n_2$라 하면 $\alpha$를 따라 $\langle\mathbf n_1,\mathbf n_2\rangle=\cos\theta$ (상수)다. 미분하면
$$\langle\mathbf n_1',\mathbf n_2\rangle+\langle\mathbf n_1,\mathbf n_2'\rangle=0.$$
$\alpha$가 $M_1$의 곡률선이므로 Rodrigues 공식에 의해 $\mathbf n_1'=-k_1\alpha'$이다. 그런데 $\alpha'$는 $M_2$의 접벡터이기도 하므로 $\langle\alpha',\mathbf n_2\rangle=0$, 따라서 $\langle\mathbf n_1',\mathbf n_2\rangle=0$이다.
위 식에서 $\langle\mathbf n_1,\mathbf n_2'\rangle=0$을 얻는다. 한편 $\mathbf n_2'$는 $T_{\alpha}M_2$에 속하므로 $\langle\mathbf n_2,\mathbf n_2'\rangle=0$이다.
$\sin\theta\ne 0$이면 $\mathbf n_1,\mathbf n_2$는 일차독립이고 두 벡터 모두에 수직인 방향은 교선 $\alpha'$뿐이다($\mathbf n_1\times\mathbf n_2\parallel\alpha'$). 따라서 $\mathbf n_2'$는 $\alpha'$에 평행하므로 $\mathbf n_2'=-k_2\alpha'$, 즉 Rodrigues 공식에 의해 $\alpha$는 $M_2$의 곡률선이다. ($\sin\theta=0$이면 $\mathbf n_2=\pm\mathbf n_1$이므로 자명하게 $\mathbf n_2'=\pm\mathbf n_1'=\mp k_1\alpha'$.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`에네퍼(Enneper) 극소곡면의 계량과 곡률`,
        problem: M`에네퍼 곡면 $\mathbf x(u,v)=\left(u-\dfrac{u^3}{3}+uv^2,\;v-\dfrac{v^3}{3}+u^2v,\;u^2-v^2\right)$이 등온 좌표조각($E=G, F=0$)을 이루며 극소곡면($H\equiv 0$)임을 보이고, 가우스 곡률 $K(u,v)$를 구하여라.`,
        solution: M`
편미분하면
$$\mathbf x_u=(1-u^2+v^2,\;2uv,\;2u),\qquad \mathbf x_v=(2uv,\;1+u^2-v^2,\;-2v).$$
$r^2=u^2+v^2$라 두면
$$E=(1-u^2+v^2)^2+4u^2v^2+4u^2=1+u^4+v^4+2u^2+2v^2+2u^2v^2=(1+r^2)^2,$$
$$G=(1+u^2-v^2)^2+4u^2v^2+4v^2=(1+r^2)^2,$$
$$F=2uv(1-u^2+v^2)+2uv(1+u^2-v^2)-4uv=0.$$
따라서 등온 좌표조각이다. 외적은 $\mathbf x_u\times\mathbf x_v=(1+r^2)(-2u,\;2v,\;1-r^2)$이므로 단위법벡터는
$$\mathbf n=\frac{1}{1+r^2}(-2u,\;2v,\;1-r^2).$$
2계 편도함수는 $\mathbf x_{uu}=(-2u,2v,2)$, $\mathbf x_{uv}=(2v,2u,0)$, $\mathbf x_{vv}=(2u,-2v,-2)$이므로
$$L=\frac{4u^2+4v^2+2(1-r^2)}{1+r^2}=2,\qquad M=0,\qquad N=-2.$$
따라서 평균곡률은 $H=\frac{E(-2)+G(2)}{2EG}=0$ (극소곡면)이고, 가우스 곡률은
$$K=\frac{LN-M^2}{EG-F^2}=\frac{-4}{(1+u^2+v^2)^4}.$$`,
      },
    ],
  },

  // ==================================================================
  // 4. 내재적 기하학과 Theorema Egregium
  // ==================================================================
  {
    id: 'u-dg-intrinsic',
    title: '내재적 기하학과 Theorema Egregium',
    summary: '등거리사상과 등각사상, Christoffel 기호, Gauss-Codazzi-Mainardi 구조방정식, Gauss의 Theorema Egregium(K의 내재성), Bonnet 정리, 구면과 평면의 국소 비등거리성.',
    easy: M`곡면 위에 납작하게 붙어 사는 2차원 개미를 상상하자. 개미는 3차원 바깥 우주를 볼 수 없고, 오직 곡면 위에서 자로 길이 재고 각도 재는 것(**제1기본형식 $E,F,G$**)만 할 수 있다. 개미가 알아낼 수 있는 성질을 **내재적(Intrinsic)** 성질이라 한다.

- **등거리사상:** 종이를 찢거나 늘이지 않고 돌돌 말아 원기둥을 만들면, 종이 위 개미 입장에서는 모든 길이와 각도가 그대로다(국소 등거리).
- **Theorema Egregium(경이로운 정리):** 가우스 곡률 $K$는 원래 3차원 법벡터 $\mathbf n$의 변화(외재적 정의)로 만들었는데, 놀랍게도 가우스가 **$K$를 오직 $E,F,G$와 그 편도함수만으로 계산할 수 있음**을 증명했다!
- **결과:** 지구는 $K=1/R^2>0$, 평면은 $K=0$이므로 지구의 작은 조각조차 길이 왜곡 없이 평면 지도로 그릴 수 없다. 피자 조각을 가로로 살짝 접으면($K=0$ 유지) 세로 방향 곡률이 $0$이 되어 끝이 처지지 않는 이유도 바로 이 정리다.`,
    concept: M`
**등거리사상과 등각사상.** 두 정칙곡면 사이의 미분동형사상 $F:M_1\to M_2$가 모든 $p\in M_1$과 $v,w\in T_pM_1$에 대해 $\langle dF_p(v),dF_p(w)\rangle=\langle v,w\rangle$를 만족하면 **등거리사상(Isometry)**이라 한다. 모든 점 근방에서 등거리인 사상은 **국소 등거리사상**이며, 좌표조각 $\mathbf x:U\to M_1$에 대해 $\mathbf y=F\circ\mathbf x$의 제1기본형식 계수가 정확히 일치($E_1=E_2, F_1=F_2, G_1=G_2$)하는 것과 동치다. 한편 $I_2=\lambda^2 I_1$ ($\lambda>0$)이면 각도를 보존하는 **등각사상(Conformal Map)**이다.

**Gauss 공식과 Christoffel 기호.** 좌표조각 $\mathbf x(u^1,u^2)$ ($u^1=u, u^2=v$)의 각 점에서 $\{\mathbf x_1,\mathbf x_2,\mathbf n\}$은 $\mathbb R^3$의 기저다. 2계 편도함수 $\mathbf x_{ij}$를 이 기저로 전개한 식을 **Gauss 공식**이라 한다:
$$\mathbf x_{ij}=\sum_{k=1}^2\Gamma_{ij}^k\mathbf x_k+h_{ij}\mathbf n\qquad(h_{11}=L,\;h_{12}=h_{21}=M,\;h_{22}=N).$$
여기서 계수 $\Gamma_{ij}^k$를 **Christoffel 기호**라 한다. $\mathbf x_{ij}=\mathbf x_{ji}$이므로 아래 첨자에 대해 대칭($\Gamma_{ij}^k=\Gamma_{ji}^k$)이다. 제1기본형식 행렬 $(g_{ij})=\begin{pmatrix}E & F\\ F & G\end{pmatrix}$와 그 역행렬 $(g^{ij})$에 대해 Christoffel 기호는 완전히 내재적으로 결정된다:
$$\Gamma_{ij}^k=\frac12\sum_{l=1}^2 g^{kl}\left(\frac{\partial g_{jl}}{\partial u^i}+\frac{\partial g_{il}}{\partial u^j}-\frac{\partial g_{ij}}{\partial u^l}\right).$$
특히 **직교좌표계($F=0$)**에서는 $6$개 계수가 다음처럼 간결하다:
$$\Gamma_{11}^1=\frac{E_u}{2E},\quad \Gamma_{11}^2=-\frac{E_v}{2G},\quad \Gamma_{12}^1=\frac{E_v}{2E},\quad \Gamma_{12}^2=\frac{G_u}{2G},\quad \Gamma_{22}^1=-\frac{G_u}{2E},\quad \Gamma_{22}^2=\frac{G_v}{2G}.$$

**Gauss-Codazzi-Mainardi 구조방정식.** Gauss 공식과 Weingarten 방정식($\mathbf n_i=-\sum_k S_i^k\mathbf x_k$)에 가적분 조건 $\mathbf x_{112}=\mathbf x_{121}$과 $\mathbf x_{122}=\mathbf x_{221}$을 적용해 접성분과 법성분을 비교하면 다음 핵심 방정식들을 얻는다.
- **Gauss 방정식 (접성분):**
  $$EK=\frac{\partial\Gamma_{11}^2}{\partial v}-\frac{\partial\Gamma_{12}^2}{\partial u}+\Gamma_{11}^1\Gamma_{12}^2+\Gamma_{11}^2\Gamma_{22}^2-\Gamma_{12}^1\Gamma_{11}^2-(\Gamma_{12}^2)^2.$$
- **Codazzi-Mainardi 방정식 (법성분):**
  $$L_v-M_u=L\Gamma_{12}^1+M(\Gamma_{12}^2-\Gamma_{11}^1)-N\Gamma_{11}^2,\qquad M_v-N_u=L\Gamma_{22}^1+M(\Gamma_{22}^2-\Gamma_{12}^1)-N\Gamma_{12}^2.$$

**Gauss의 Theorema Egregium (경이로운 정리, 1827).** Gauss 방정식의 우변은 오직 $E,F,G$와 그 1·2계 편도함수에만 의존한다. 따라서 **가우스 곡률 $K$는 내재적 불변량**이며, 국소 등거리사상은 가우스 곡률을 보존한다($K_2(F(p))=K_1(p)$).
- **직교좌표($F=0$) 공식:** $\displaystyle K=-\frac{1}{2\sqrt{EG}}\left[\frac{\partial}{\partial v}\left(\frac{E_v}{\sqrt{EG}}\right)+\frac{\partial}{\partial u}\left(\frac{G_u}{\sqrt{EG}}\right)\right]$.
- **등온좌표($E=G=\lambda^2, F=0$) 공식:** $\displaystyle K=-\frac{1}{\lambda^2}\Delta(\ln\lambda)=-\frac{1}{2\lambda^2}\left(\frac{\partial^2}{\partial u^2}+\frac{\partial^2}{\partial v^2}\right)\ln(\lambda^2)$.

**곡면의 기본정리(Bonnet 정리).** 단일연결 열린집합 $U\subset\mathbb R^2$ 위에 매끄러운 함수 $E,F,G$ ($E>0, EG-F^2>0$)와 $L,M,N$이 Gauss 방정식과 Codazzi-Mainardi 방정식을 모두 만족하면, 이들을 제1·제2기본형식으로 갖는 정칙곡면 $\mathbf x:U\to\mathbb R^3$가 존재하며 $\mathbb R^3$의 방향보존 강체운동까지 유일하다. (공간곡선의 기본정리의 2차원 판이다!)
`,
    proofs: [
      {
        title: 'Christoffel 기호의 내재적 공식 유도',
        statement: M`제1기본형식 $(g_{ij})$와 역행렬 $(g^{kl})$에 대해 $\Gamma_{ij}^k=\dfrac12\sum_{l=1}^2 g^{kl}\left(\dfrac{\partial g_{jl}}{\partial u^i}+\dfrac{\partial g_{il}}{\partial u^j}-\dfrac{\partial g_{ij}}{\partial u^l}\right)$이다.`,
        proof: M`
Gauss 공식 $\mathbf x_{ij}=\sum_m\Gamma_{ij}^m\mathbf x_m+h_{ij}\mathbf n$의 양변을 $\mathbf x_l$과 내적하면 $\langle\mathbf n,\mathbf x_l\rangle=0$이므로
$$\langle\mathbf x_{ij},\mathbf x_l\rangle=\sum_{m=1}^2\Gamma_{ij}^m g_{ml}.$$
한편 $g_{ij}=\langle\mathbf x_i,\mathbf x_j\rangle$를 편미분하면 다음 세 식을 얻는다:
$$\frac{\partial g_{jl}}{\partial u^i}=\langle\mathbf x_{ji},\mathbf x_l\rangle+\langle\mathbf x_j,\mathbf x_{li}\rangle,\quad \frac{\partial g_{il}}{\partial u^j}=\langle\mathbf x_{ij},\mathbf x_l\rangle+\langle\mathbf x_i,\mathbf x_{lj}\rangle,\quad \frac{\partial g_{ij}}{\partial u^l}=\langle\mathbf x_{il},\mathbf x_j\rangle+\langle\mathbf x_i,\mathbf x_{jl}\rangle.$$
앞의 두 식을 더하고 셋째 식을 빼면 혼합편미분의 대칭성($\mathbf x_{ab}=\mathbf x_{ba}$)에 의해 뒤쪽 항들이 정확히 상쇄되어
$$\frac{\partial g_{jl}}{\partial u^i}+\frac{\partial g_{il}}{\partial u^j}-\frac{\partial g_{ij}}{\partial u^l}=2\langle\mathbf x_{ij},\mathbf x_l\rangle=2\sum_{m=1}^2\Gamma_{ij}^m g_{ml}.$$
양변에 $\frac12 g^{kl}$을 곱해 $l=1,2$에 대해 합하면 $\sum_l g_{ml}g^{kl}=\delta_m^k$이므로
$$\Gamma_{ij}^k=\frac12\sum_{l=1}^2 g^{kl}\left(\frac{\partial g_{jl}}{\partial u^i}+\frac{\partial g_{il}}{\partial u^j}-\frac{\partial g_{ij}}{\partial u^l}\right).$$`,
      },
      {
        title: 'Gauss-Codazzi-Mainardi 방정식과 Theorema Egregium',
        statement: M`좌표조각 $\mathbf x(u,v)$에서 $\mathbf x_{112}=\mathbf x_{121}$로부터 Gauss 방정식과 첫째 Codazzi-Mainardi 방정식이 유도되며, 따라서 가우스 곡률 $K$는 내재적 불변량이다.`,
        proof: M`
$u^1=u, u^2=v$, $(h_{ij})=\begin{pmatrix}L & M\\ M & N\end{pmatrix}$, Weingarten 계수 $\mathbf n_i=-\sum_k S_i^k\mathbf x_k$ (여기서 $S_1^2=\frac{EM-FL}{EG-F^2}, S_2^2=\frac{EN-FM}{EG-F^2}$)를 쓰자.
Gauss 공식 $\mathbf x_{11}=\sum_m\Gamma_{11}^m\mathbf x_m+L\mathbf n$을 $v$로 편미분하면
$$\mathbf x_{112}=\sum_k(\partial_v\Gamma_{11}^k)\mathbf x_k+\sum_{m,k}\Gamma_{11}^m\Gamma_{m2}^k\mathbf x_k+\sum_m\Gamma_{11}^m h_{m2}\mathbf n+L_v\mathbf n-L\sum_k S_2^k\mathbf x_k.$$
마찬가지로 $\mathbf x_{12}=\sum_m\Gamma_{12}^m\mathbf x_m+M\mathbf n$을 $u$로 편미분하면
$$\mathbf x_{121}=\sum_k(\partial_u\Gamma_{12}^k)\mathbf x_k+\sum_{m,k}\Gamma_{12}^m\Gamma_{m1}^k\mathbf x_k+\sum_m\Gamma_{12}^m h_{m1}\mathbf n+M_u\mathbf n-M\sum_k S_1^k\mathbf x_k.$$
매끄러운 사상에서 $\mathbf x_{112}-\mathbf x_{121}=\mathbf 0$이고 $\{\mathbf x_1,\mathbf x_2,\mathbf n\}$은 일차독립이므로 각 성분이 모두 $0$이어야 한다.

1. **$\mathbf n$ 성분 비교:**
   $$L_v-M_u+\Gamma_{11}^1 M+\Gamma_{11}^2 N-\Gamma_{12}^1 L-\Gamma_{12}^2 M=0\iff L_v-M_u=L\Gamma_{12}^1+M(\Gamma_{12}^2-\Gamma_{11}^1)-N\Gamma_{11}^2$$
   (첫째 Codazzi-Mainardi 방정식; $\mathbf x_{122}=\mathbf x_{221}$에서 둘째 식을 얻는다).

2. **$\mathbf x_2$ 성분 비교:**
   $$\partial_v\Gamma_{11}^2-\partial_u\Gamma_{12}^2+\Gamma_{11}^1\Gamma_{12}^2+\Gamma_{11}^2\Gamma_{22}^2-\Gamma_{12}^1\Gamma_{11}^2-(\Gamma_{12}^2)^2-(LS_2^2-MS_1^2)=0.$$
   그런데
   $$LS_2^2-MS_1^2=\frac{L(EN-FM)-M(EM-FL)}{EG-F^2}=\frac{E(LN-M^2)}{EG-F^2}=EK.$$
   따라서
   $$EK=\frac{\partial\Gamma_{11}^2}{\partial v}-\frac{\partial\Gamma_{12}^2}{\partial u}+\Gamma_{11}^1\Gamma_{12}^2+\Gamma_{11}^2\Gamma_{22}^2-\Gamma_{12}^1\Gamma_{11}^2-(\Gamma_{12}^2)^2.$$
   $E>0$이고 우변의 모든 $\Gamma_{ij}^k$는 오직 $E,F,G$와 그 1계 편도함수만으로 결정되므로, $K$는 전적으로 제1기본형식에만 의존하는 **내재적 불변량**이다.`,
      },
      {
        title: '직교좌표계와 등온좌표계의 가우스 곡률 공식',
        statement: M`직교좌표계($F=0$)에서 $K=-\dfrac{1}{2\sqrt{EG}}\left[\left(\dfrac{E_v}{\sqrt{EG}}\right)_v+\left(\dfrac{G_u}{\sqrt{EG}}\right)_u\right]$이며, 특히 등온좌표계($E=G=\lambda^2, F=0$)에서는 $K=-\dfrac{1}{\lambda^2}\Delta(\ln\lambda)$이다.`,
        proof: M`
$F=0$일 때 Christoffel 기호 $\Gamma_{11}^1=\frac{E_u}{2E}$, $\Gamma_{11}^2=-\frac{E_v}{2G}$, $\Gamma_{12}^1=\frac{E_v}{2E}$, $\Gamma_{12}^2=\frac{G_u}{2G}$, $\Gamma_{22}^2=\frac{G_v}{2G}$를 Gauss 방정식에 대입하자.
$$EK=-\left(\frac{E_v}{2G}\right)_v-\left(\frac{G_u}{2G}\right)_u+\frac{E_uG_u}{4EG}-\frac{E_vG_v}{4G^2}+\frac{E_v^2}{4EG}-\frac{G_u^2}{4G^2}.$$
양변을 $E$로 나누어 정리하면
$$\begin{aligned}
K&=-\frac{E_{vv}}{2EG}+\frac{E_vG_v}{2EG^2}-\frac{G_{uu}}{2EG}+\frac{G_u^2}{2EG^2}+\frac{E_uG_u}{4E^2G}-\frac{E_vG_v}{4EG^2}+\frac{E_v^2}{4E^2G}-\frac{G_u^2}{4EG^2}\\
&=-\frac{1}{2\sqrt{EG}}\left[\frac{E_{vv}\sqrt{EG}-E_v(\sqrt{EG})_v}{EG}+\frac{G_{uu}\sqrt{EG}-G_u(\sqrt{EG})_u}{EG}\right]\\
&=-\frac{1}{2\sqrt{EG}}\left[\left(\frac{E_v}{\sqrt{EG}}\right)_v+\left(\frac{G_u}{\sqrt{EG}}\right)_u\right].
\end{aligned}$$
(여기서 $(\sqrt{EG})_v=\frac{E_vG+EG_v}{2\sqrt{EG}}$와 $(\sqrt{EG})_u=\frac{E_uG+EG_u}{2\sqrt{EG}}$를 대입해 두 줄이 항등임을 직접 확인한다.)

이제 $E=G=\lambda^2>0$을 대입하면 $\sqrt{EG}=\lambda^2$이고 $\frac{E_v}{\sqrt{EG}}=\frac{2\lambda\lambda_v}{\lambda^2}=2(\ln\lambda)_v$, $\frac{G_u}{\sqrt{EG}}=2(\ln\lambda)_u$이므로
$$K=-\frac{1}{2\lambda^2}\big(2(\ln\lambda)_{vv}+2(\ln\lambda)_{uu}\big)=-\frac{1}{\lambda^2}\Delta(\ln\lambda).$$`,
      },
      {
        title: '구면과 평면의 국소 비등거리성과 Minding 정리',
        statement: M`반지름 $R>0$인 구면 $S^2(R)$의 어떤 열린부분집합도 평면 $\mathbb R^2$의 열린부분집합과 등거리가 될 수 없다. 반대로 가우스 곡률이 같은 상수 $K_0$인 두 곡면은 항상 국소적으로 등거리다(Minding 정리).`,
        proof: M`
**비등거리성:** 만약 $S^2(R)$의 열린부분집합 $V$에서 평면 $\mathbb R^2$의 열린부분집합 $W$로 가는 등거리사상 $F:V\to W$가 존재한다면, Theorema Egregium에 의해 모든 $p\in V$에서
$$K_{S^2(R)}(p)=K_{\mathbb R^2}(F(p)).$$
그러나 구면에서는 $K_{S^2(R)}\equiv\frac{1}{R^2}>0$이고 평면에서는 $K_{\mathbb R^2}\equiv 0$이므로 모순이다. 따라서 지구의 아무리 작은 영역도 모든 거리를 정확히 보존하는 평면 지도로 제작할 수 없다.

**Minding 정리 개요:** 두 곡면 $M_1,M_2$가 모두 상수 가우스 곡률 $K_0$를 갖는다고 하자. 각 점 근방에 **측지극좌표** $(r,\theta)$를 잡으면 제1기본형식은 $ds^2=dr^2+G(r,\theta)\,d\theta^2$ 꼴이고, 직교좌표 가우스 곡률 공식에 의해 $h=\sqrt{G}$는 야코비 상미분방정식
$$h_{rr}+K_0 h=0,\qquad h(0,\theta)=0,\quad h_r(0,\theta)=1$$
을 만족한다. 이 초기값 문제의 해는 유일하므로 $K_0>0$이면 $h=\frac{1}{\sqrt{K_0}}\sin(\sqrt{K_0}r)$, $K_0=0$이면 $h=r$, $K_0<0$이면 $h=\frac{1}{\sqrt{-K_0}}\sinh(\sqrt{-K_0}r)$로 두 곡면에서 완전히 동일한 제1기본형식을 얻는다. 따라서 같은 좌표 $(r,\theta)$를 대응시키는 사상이 국소 등거리사상이다.`,
      },
    ],
    examples: [
      {
        title: '현수면(Catenoid)과 나선면(Helicoid) 사이의 국소 등거리사상',
        problem: M`현수면 $\mathbf x(u,v)=(\cosh u\cos v,\cosh u\sin v,u)$와 나선면 $\mathbf y(u,v)=(\sinh u\sin v,-\sinh u\cos v,v)$가 국소 등거리임을 제1기본형식으로 확인하여라.`,
        solution: M`
현수면의 제1기본형식은 단원 3 예시 3에서 $E_1=\cosh^2 u, F_1=0, G_1=\cosh^2 u$였다.
나선면을 $\tilde r=\sinh u$로 재매개화한 $\mathbf y(u,v)=(\sinh u\sin v,-\sinh u\cos v,v)$를 편미분하면
$$\mathbf y_u=(\cosh u\sin v,\;-\cosh u\cos v,\;0),\qquad \mathbf y_v=(\sinh u\cos v,\;\sinh u\sin v,\;1).$$
내적을 계산하면
$$E_2=\cosh^2 u,\qquad F_2=0,\qquad G_2=\sinh^2 u+1=\cosh^2 u.$$
두 조각의 제1기본형식이 $I=\cosh^2 u\,(du^2+dv^2)$로 완전히 일치한다!
따라서 사상 $\mathbf x(u,v)\mapsto\mathbf y(u,v)$는 현수면과 나선면 사이의 **국소 등거리사상**이다. 실제로 두 곡면의 가우스 곡률도 $K=-\frac{1}{\cosh^4 u}$로 완벽히 일치하지만, 현수면은 $v$에 대해 $2\pi$-주기이고 나선면은 아니므로 전역 등거리는 아니다.`,
      },
      {
        title: '푸앵카레 상반평면 계량의 가우스 곡률 계산',
        problem: M`상반평면 $\mathbb H^2=\{(u,v)\in\mathbb R^2:v>0\}$에 계량 $ds^2=\dfrac{du^2+dv^2}{v^2}$를 줄 때, 등온좌표 공식으로 가우스 곡률 $K$를 구하여라.`,
        solution: M`
$E=G=\lambda^2=\dfrac{1}{v^2}$, $F=0$이므로 $\lambda(u,v)=\dfrac{1}{v}$이고 $\ln\lambda=-\ln v$이다.
라플라시안을 계산하면
$$(\ln\lambda)_{uu}=0,\qquad (\ln\lambda)_v=-\frac{1}{v},\qquad (\ln\lambda)_{vv}=\frac{1}{v^2}.$$
등온좌표 가우스 곡률 공식에 대입하면
$$K=-\frac{1}{\lambda^2}\Delta(\ln\lambda)=-v^2\cdot\frac{1}{v^2}=-1.$$
즉 푸앵카레 상반평면은 모든 점에서 상수 가우스 곡률 $K\equiv -1$을 갖는 2차원 쌍곡기하의 표준 모델이다. (Hilbert 정리에 의해 완비 $K\equiv -1$ 곡면 전체는 $\mathbb R^3$ 안에 매끄럽게 등거리 매장할 수 없으므로 추상 계량으로 다루는 것이 핵심이다.)`,
      },
      {
        title: '원기둥과 원뿔(꼭짓점 제외)의 평면 전개도 (국소 등거리)',
        problem: M`반지름 $R$인 원기둥 $\mathbf x(u,v)=(R\cos(u/R),R\sin(u/R),v)$와 꼭짓점을 뺀 원뿔 $\mathbf y(r,\theta)=(r\sin\alpha\cos\theta,r\sin\alpha\sin\theta,r\cos\alpha)$ ($r>0$, 반꼭지각 $\alpha\in(0,\pi/2)$)가 평면과 국소 등거리임을 보여라.`,
        solution: M`
**원기둥:** $\mathbf x_u=(-\sin(u/R),\cos(u/R),0)$, $\mathbf x_v=(0,0,1)$이므로 $E=1, F=0, G=1$.
즉 $I=du^2+dv^2$로 평면의 표준 직교좌표 계량과 완전히 같다. 따라서 $(u,v)\mapsto\mathbf x(u,v)$는 평면에서 원기둥으로 가는 국소 등거리사상이다.

**원뿔:** $\mathbf y_r=(\sin\alpha\cos\theta,\sin\alpha\sin\theta,\cos\alpha)$, $\mathbf y_\theta=(-r\sin\alpha\sin\theta,r\sin\alpha\cos\theta,0)$이므로
$$I=dr^2+(r\sin\alpha)^2\,d\theta^2=dr^2+r^2\,d\varphi^2\qquad(\varphi=\theta\sin\alpha).$$
이는 평면 극좌표 $(r,\varphi)$의 제1기본형식 $dr^2+r^2\,d\varphi^2$와 완전히 일치한다! 즉 원뿔을 모선 하나를 따라 잘라 펼치면 중심각이 $2\pi\sin\alpha$인 평면 부채꼴과 정확히 등거리다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`평면 극좌표의 Christoffel 기호`,
        problem: M`평면의 극좌표 $\mathbf x(r,\theta)=(r\cos\theta,r\sin\theta,0)$ ($r>0$)에서 $E,F,G$와 모든 Christoffel 기호 $\Gamma_{ij}^k$를 구하고, Gauss 방정식으로 $K=0$임을 확인하여라.`,
        answer: M`$E=1, F=0, G=r^2$; $0$이 아닌 기호는 $\Gamma_{12}^2=\Gamma_{21}^2=\dfrac{1}{r}$, $\Gamma_{22}^1=-r$뿐`,
        solution: M`
$E=1, F=0, G=r^2$ ($u^1=r, u^2=\theta$). 직교좌표 공식($F=0$)을 적용하면 $E_r=E_\theta=G_\theta=0, G_r=2r$이므로
$$\Gamma_{11}^1=0,\quad \Gamma_{11}^2=0,\quad \Gamma_{12}^1=0,\quad \Gamma_{12}^2=\frac{G_r}{2G}=\frac{1}{r},\quad \Gamma_{22}^1=-\frac{G_r}{2E}=-r,\quad \Gamma_{22}^2=0.$$
Gauss 방정식에 대입하면
$$1\cdot K=\partial_\theta(0)-\partial_r\left(\frac{1}{r}\right)+0+0-0-\left(\frac{1}{r}\right)^2=\frac{1}{r^2}-\frac{1}{r^2}=0.$$
평평한 평면이라도 곡선좌표(극좌표)를 쓰면 Christoffel 기호는 $0$이 아니지만, 그 조합인 곡률 $K$는 항상 $0$이다.`,
      },
      {
        difficulty: 1,
        title: M`단위구면의 Christoffel 기호와 Gauss 방정식 검증`,
        problem: M`단위구면의 구면좌표 $I=d\phi^2+\sin^2\phi\,d\theta^2$ ($u^1=\phi, u^2=\theta$)에서 모든 Christoffel 기호 $\Gamma_{ij}^k$를 구하고, Gauss 방정식으로 $K=1$임을 확인하여라.`,
        answer: M`$0$이 아닌 기호는 $\Gamma_{12}^2=\Gamma_{21}^2=\cot\phi$, $\Gamma_{22}^1=-\sin\phi\cos\phi$뿐; $K=1$`,
        solution: M`
$E=1, F=0, G=\sin^2\phi$이므로 $E_\phi=E_\theta=G_\theta=0$, $G_\phi=2\sin\phi\cos\phi$.
직교좌표 Christoffel 공식에 대입하면
$$\Gamma_{11}^1=\Gamma_{11}^2=\Gamma_{12}^1=\Gamma_{22}^2=0,\qquad \Gamma_{12}^2=\frac{2\sin\phi\cos\phi}{2\sin^2\phi}=\cot\phi,\qquad \Gamma_{22}^1=-\frac{2\sin\phi\cos\phi}{2}=-\sin\phi\cos\phi.$$
Gauss 방정식에 대입하면
$$1\cdot K=0-\frac{\partial}{\partial\phi}(\cot\phi)-(\cot\phi)^2=\csc^2\phi-\cot^2\phi=1.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`평균곡률 $H$는 내재적 불변량이 아니다`,
        problem: M`가우스 곡률 $K$와 달리 평균곡률 $H$와 주곡률 $k_1,k_2$는 내재적 불변량이 아님을 구체적인 국소 등거리 곡면 쌍을 들어 증명하여라.`,
        solution: M`
평면 $\mathbb R^2$와 반지름 $R>0$인 원기둥 $C_R$을 고려하자.
사상 $F:\mathbb R^2\to C_R$, $F(u,v)=(R\cos(u/R),R\sin(u/R),v)$는 제1기본형식이 둘 다 $du^2+dv^2$이므로 국소 등거리사상이다.
그러나 평면에서는 $k_1=k_2=0, H=0$인 반면, 원기둥에서는 $\{k_1,k_2\}=\{0,-1/R\}$, $|H|=\frac{1}{2R}\ne 0$이다.
따라서 국소 등거리사상은 $H$와 주곡률을 보존하지 않으며, 이들은 곡면이 $\mathbb R^3$에 놓인 방식에 의존하는 **외재적** 양이다.`,
      },
      {
        difficulty: 2,
        title: M`푸앵카레 원판(Poincaré Disk)의 가우스 곡률`,
        problem: M`열린 단위 원판 $D=\{(u,v):u^2+v^2<1\}$ 위에 계량 $ds^2=\dfrac{4(du^2+dv^2)}{(1-u^2-v^2)^2}$를 줄 때, 모든 점에서 가우스 곡률이 $K=-1$임을 계산하여라.`,
        answer: M`$K=-1$`,
        solution: M`
등온좌표 $E=G=\lambda^2, F=0$에서 $\lambda=\dfrac{2}{1-u^2-v^2}$, 즉 $\ln\lambda=\ln 2-\ln(1-r^2)$ ($r^2=u^2+v^2$)이다.
편미분하면
$$(\ln\lambda)_u=\frac{2u}{1-r^2},\qquad (\ln\lambda)_{uu}=\frac{2(1-r^2)+4u^2}{(1-r^2)^2}=\frac{2+2u^2-2v^2}{(1-r^2)^2}.$$
대칭적으로 $(\ln\lambda)_{vv}=\dfrac{2-2u^2+2v^2}{(1-r^2)^2}$이므로
$$\Delta(\ln\lambda)=(\ln\lambda)_{uu}+(\ln\lambda)_{vv}=\frac{4}{(1-r^2)^2}.$$
따라서 등온좌표 공식에 의해
$$K=-\frac{1}{\lambda^2}\Delta(\ln\lambda)=-\frac{(1-r^2)^2}{4}\cdot\frac{4}{(1-r^2)^2}=-1.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`반지름이 다른 두 구면: 비등거리이지만 전역 등각 동형`,
        problem: M`반지름이 $R_1\ne R_2$ ($R_1,R_2>0$)인 두 구면 $S^2(R_1)$과 $S^2(R_2)$는 국소적으로도 등거리가 아니지만, 전역 등각 미분동형사상이 존재함을 증명하여라.`,
        solution: M`
**비등거리성:** $S^2(R_1)$의 가우스 곡률은 $K_1=1/R_1^2$, $S^2(R_2)$의 가우스 곡률은 $K_2=1/R_2^2$로 서로 다르다. Theorema Egregium에 의해 국소 등거리사상은 $K$를 보존하므로, $S^2(R_1)$의 어떤 열린부분집합도 $S^2(R_2)$의 열린부분집합과 등거리일 수 없다.

**전역 등각 동형:** 방사 확대 사상 $F:S^2(R_1)\to S^2(R_2)$, $F(p)=\dfrac{R_2}{R_1}p$를 정의하자. $F$는 매끄러운 전단사이고 역함수 $F^{-1}(q)=\frac{R_1}{R_2}q$도 매끄러우므로 전역 미분동형사상이다.
임의의 $p\in S^2(R_1)$과 $v,w\in T_pS^2(R_1)$에 대해 $dF_p(v)=\frac{R_2}{R_1}v$이므로
$$\langle dF_p(v),dF_p(w)\rangle=\left(\frac{R_2}{R_1}\right)^2\langle v,w\rangle.$$
비율 $\lambda=R_2/R_1>0$가 양수이므로 $F$는 전역 등각사상이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`국소 등거리사상은 Christoffel 기호를 보존한다`,
        problem: M`$F:M_1\to M_2$가 국소 등거리사상이고 $\mathbf x:U\to M_1$이 좌표조각일 때, $\mathbf y=F\circ\mathbf x:U\to M_2$의 Christoffel 기호 $\tilde\Gamma_{ij}^k$가 $\mathbf x$의 Christoffel 기호 $\Gamma_{ij}^k$와 모든 $(u,v)\in U$에서 일치함을 증명하여라.`,
        solution: M`
$F$가 국소 등거리사상이므로 모든 $q\in U$에서 $dF_{\mathbf x(q)}$는 내적을 보존한다. 연쇄법칙에 의해 $\mathbf y_i=dF(\mathbf x_i)$ ($i=1,2$)이므로
$$\tilde g_{ij}(q)=\langle\mathbf y_i,\mathbf y_j\rangle=\langle dF(\mathbf x_i),dF(\mathbf x_j)\rangle=\langle\mathbf x_i,\mathbf x_j\rangle=g_{ij}(q).$$
따라서 역행렬 $\tilde g^{kl}=g^{kl}$과 모든 편도함수 $\frac{\partial\tilde g_{ab}}{\partial u^c}=\frac{\partial g_{ab}}{\partial u^c}$가 $U$ 전체에서 일치한다.
정리 1의 내재적 Christoffel 공식
$$\Gamma_{ij}^k=\frac12\sum_{l=1}^2 g^{kl}\left(\frac{\partial g_{jl}}{\partial u^i}+\frac{\partial g_{il}}{\partial u^j}-\frac{\partial g_{ij}}{\partial u^l}\right)$$
에 의해 우변이 완벽히 같으므로 $\tilde\Gamma_{ij}^k=\Gamma_{ij}^k$다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`가우스-피자 원리 (왜 피자를 가로로 접으면 끝이 안 처지는가)`,
        problem: M`원래 평평한 피자 조각($K=0$)을 찢거나 늘이지 않고(등거리 변형) 손으로 가로 방향(반지름에 수직인 방향)을 구부려 법곡률 $k_1\ne 0$을 만들었을 때, 피자 조각의 길이 방향(반지름 방향)은 반드시 직선으로 꼿꼿이 유지됨을 Theorema Egregium으로 설명하여라.`,
        solution: M`
피자 도우가 늘어나거나 찢어지지 않는 변형은 평면($K\equiv 0$)에서의 등거리 변형이다.
Theorema Egregium에 의해 변형된 피자 곡면 위의 모든 점에서도 가우스 곡률은 $K=k_1k_2=0$을 유지해야 한다.
따라서 각 점에서 두 주곡률 중 적어도 하나는 반드시 $0$이어야 한다.
손으로 가로 방향을 단단히 구부려 그 방향의 주곡률 $k_1\ne 0$을 강제하면, 이에 직교하는 세로(길이) 방향의 주곡률은 반드시 $k_2=0$이 되어야 한다. 즉 피자 조각은 길이 방향의 직선 모선을 갖는 전개가능 곡면(원기둥/원뿔 조각)처럼 꼿꼿이 펴져 중력에 의한 처짐을 견딘다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`원뿔에서 평면 부채꼴로의 국소 등거리 전개도`,
        problem: M`원뿔 $z=c\sqrt{x^2+y^2}$ ($c>0$, $z>0$)에서 원점과 양의 $x$축 반직선을 뺀 영역을 평면의 열린 부채꼴로 보내는 명시적 등거리사상을 구성하고, 그 부채꼴의 중심각을 $c$로 나타내어라.`,
        solution: M`
원뿔을 $\mathbf x(u,v)=(u\cos v,u\sin v,cu)$ ($u>0, v\in(0,2\pi)$)로 매개화하자.
$\mathbf x_u=(\cos v,\sin v,c)$, $\mathbf x_v=(-u\sin v,u\cos v,0)$이므로
$$I=(1+c^2)\,du^2+u^2\,dv^2.$$
새 변수 $r=\sqrt{1+c^2}\,u>0$, $\varphi=\dfrac{v}{\sqrt{1+c^2}}\in\left(0,\dfrac{2\pi}{\sqrt{1+c^2}}\right)$로 치환하면
$$dr^2+r^2\,d\varphi^2=(1+c^2)\,du^2+(1+c^2)u^2\cdot\frac{dv^2}{1+c^2}=(1+c^2)\,du^2+u^2\,dv^2=I.$$
따라서 평면의 열린 부채꼴 $S=\left\{(r\cos\varphi,r\sin\varphi):r>0,\;0<\varphi<\frac{2\pi}{\sqrt{1+c^2}}\right\}$로 보내는 사상
$$F(\mathbf x(u,v))=\left(\sqrt{1+c^2}\,u\cos\frac{v}{\sqrt{1+c^2}},\;\sqrt{1+c^2}\,u\sin\frac{v}{\sqrt{1+c^2}}\right)$$
이 등거리사상이며, 부채꼴의 중심각은 $\dfrac{2\pi}{\sqrt{1+c^2}}$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`회전면 $K=-f''/f$의 내재적 증명과 $K\equiv -1$ 곡면의 분류`,
        problem: M`(1) 제1기본형식이 $I=du^2+f(u)^2\,dv^2$ ($f(u)>0$)인 곡면의 가우스 곡률이 $K=-f''(u)/f(u)$임을 직교좌표 공식으로 내재적으로 증명하여라. (2) $K\equiv -1$을 만족하는 모든 양수 해 $f(u)$를 대칭·평행이동까지 세 가지 유형($c\cosh u, e^u, c\sinh u$)으로 분류하여라.`,
        solution: M`
(1) $E=1, F=0, G=f(u)^2$이므로 $\sqrt{EG}=f(u)$, $E_v=0$, $G_u=2f(u)f'(u)$다.
직교좌표 가우스 곡률 공식에 대입하면
$$K=-\frac{1}{2f(u)}\left[0+\frac{\partial}{\partial u}\left(\frac{2f(u)f'(u)}{f(u)}\right)\right]=-\frac{1}{2f(u)}\cdot 2f''(u)=-\frac{f''(u)}{f(u)}.$$
이는 제2기본형식을 전혀 쓰지 않은 순수 내재적 증명이다.

(2) $K\equiv -1\iff f''(u)-f(u)=0$. 일반해는 $f(u)=Ae^u+Be^{-u}$ ($A,B\in\mathbb R$)다. $u\mapsto u+u_0$ 평행이동과 $u\mapsto -u$ 반사를 이용하면 세 유형으로 나뉜다:
- $AB>0$ ($A,B>0$): $c=2\sqrt{AB}>0$, $e^{2u_0}=B/A$로 이동해 $f(u)=c\cosh u$ (쌍곡형 회전면).
- $AB=0$ (예: $B=0, A>0$): $u$를 평행이동해 $f(u)=e^u$ (포물형: $u\mapsto -u$로 가짜구면 $ae^{-u}$와 대응).
- $AB<0$: $c=2\sqrt{-AB}>0$로 평행이동해 $f(u)=c\sinh u$ ($u>0$, 원뿔형 회전면).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Codazzi-Mainardi 방정식을 통한 곡면 비존재성 증명`,
        problem: M`$U=\{(u,v):-\frac\pi2<u<\frac\pi2\}$ 위에서 $E=1, F=0, G=\cos^2 u$와 $L=\cos^2 u, M=0, N=1$을 제1·제2기본형식으로 갖는 정칙곡면 $\mathbf x:U\to\mathbb R^3$가 존재하지 않음을 증명하여라.`,
        hint: M`Gauss 방정식은 만족되지만 Codazzi-Mainardi 방정식이 깨짐을 확인하자.`,
        solution: M`
먼저 $E=1, F=0, G=\cos^2 u$의 Christoffel 기호를 구하면 $G_u=-2\cos u\sin u$이므로
$$\Gamma_{11}^1=\Gamma_{11}^2=\Gamma_{12}^1=\Gamma_{22}^2=0,\qquad \Gamma_{12}^2=\frac{G_u}{2G}=-\tan u,\qquad \Gamma_{22}^1=-\frac{G_u}{2E}=\cos u\sin u.$$
Gauss 방정식을 확인하면 내재적 곡률은 $K=-(\cos u)''/\cos u=+1$이고, 제2기본형식에서 계산한 곡률도 $\frac{LN-M^2}{EG-F^2}=\frac{\cos^2 u\cdot 1}{\cos^2 u}=1$로 Gauss 방정식은 성립한다!
이제 첫째 Codazzi-Mainardi 방정식 $L_v-M_u=L\Gamma_{12}^1+M(\Gamma_{12}^2-\Gamma_{11}^1)-N\Gamma_{11}^2$는 $0=0$으로 성립한다.
그러나 둘째 Codazzi-Mainardi 방정식에 대입하면
$$\text{좌변}=M_v-N_u=0-0=0,$$
$$\text{우변}=L\Gamma_{22}^1+M(\Gamma_{22}^2-\Gamma_{12}^1)-N\Gamma_{12}^2=\cos^2 u(\cos u\sin u)+0-1\cdot(-\tan u)=\sin u(\cos^3 u+\sec u).$$
$u\ne 0$에서 $\cos^3 u+\sec u>0$이므로 우변 $\ne 0$이다. Codazzi-Mainardi 방정식이 위배되므로 이러한 정칙곡면은 국소적으로도 존재할 수 없다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Bonnet 정리의 유일성 (제1·제2기본형식이 같으면 합동)`,
        problem: M`연결 열린집합 $U\subset\mathbb R^2$ 위 두 좌표조각 $\mathbf x,\tilde{\mathbf x}:U\to\mathbb R^3$가 모든 점에서 동일한 제1·제2기본형식($E=\tilde E, F=\tilde F, G=\tilde G$이고 $L=\tilde L, M=\tilde M, N=\tilde N$)을 가지면, 방향보존 강체운동 $T(\mathbf p)=A\mathbf p+\mathbf c$ ($A\in SO(3)$)가 존재하여 $\tilde{\mathbf x}=T\circ\mathbf x$임을 증명하여라.`,
        hint: M`기준점 $q_0$에서 틀 $(\mathbf x_u,\mathbf x_v,\mathbf n)$을 강체운동으로 일치시킨 뒤, 두 틀의 내적 합이 상수임을 Gauss-Weingarten 방정식으로 보이자.`,
        solution: M`
기준점 $q_0\in U$에서 $E=\tilde E, F=\tilde F, G=\tilde G$이므로 $\{\mathbf x_u(q_0),\mathbf x_v(q_0),\mathbf n(q_0)\}$와 $\{\tilde{\mathbf x}_u(q_0),\tilde{\mathbf x}_v(q_0),\tilde{\mathbf n}(q_0)\}$는 같은 내적 행렬과 같은 방향(오른손)을 갖는다. 따라서 $A\mathbf x_u(q_0)=\tilde{\mathbf x}_u(q_0)$, $A\mathbf x_v(q_0)=\tilde{\mathbf x}_v(q_0)$, $A\mathbf n(q_0)=\tilde{\mathbf n}(q_0)$인 유일한 $A\in SO(3)$가 존재한다.
$\mathbf c=\tilde{\mathbf x}(q_0)-A\mathbf x(q_0)$로 두고 $\mathbf x$를 $A\mathbf x+\mathbf c$로 대체하면, 두 곡면은 $q_0$에서 위치와 틀이 모두 일치하고 모든 점에서 같은 $\Gamma_{ij}^k, h_{ij}, S_i^k$를 갖는다.

이제 Gram-Schmidt 정규직교화로 제1기본형식 계수만의 함수로 만든 정규직교틀 $e_1=\frac{\mathbf x_u}{\sqrt{E}}$, $e_2=\frac{E\mathbf x_v-F\mathbf x_u}{\sqrt{E(EG-F^2)}}$, $e_3=\mathbf n$ (그리고 대응하는 $\tilde e_1,\tilde e_2,\tilde e_3$)을 잡자. 두 틀은 동일한 계수행렬 $\Omega_i$ ($i=1,2$, 반대칭 행렬)를 갖는 선형 편미분방정식 $\partial_i e_a=\sum_b (\Omega_i)_{ab}e_b$, $\partial_i\tilde e_a=\sum_b(\Omega_i)_{ab}\tilde e_b$를 만족한다.
함수 $\Phi=\sum_{a=1}^3\|e_a-\tilde e_a\|^2=6-2\sum_{a=1}^3\langle e_a,\tilde e_a\rangle$의 편미분은 $\Omega_i$의 반대칭성 때문에
$$-\frac12\partial_i\Phi=\sum_{a,b}(\Omega_i)_{ab}\big(\langle e_b,\tilde e_a\rangle+\langle e_a,\tilde e_b\rangle\big)=0\qquad(i=1,2).$$
$U$가 연결이고 $\Phi(q_0)=0$이므로 모든 $q\in U$에서 $\Phi(q)=0$, 즉 $e_a=\tilde e_a$다. 따라서 $\mathbf x_u=\tilde{\mathbf x}_u, \mathbf x_v=\tilde{\mathbf x}_v$이고 $\mathbf x(q_0)=\tilde{\mathbf x}(q_0)$이므로 $U$ 전체에서 $\tilde{\mathbf x}=\mathbf x$다.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`현수면에서 나선면으로의 등거리 극소곡면 변형족`,
        problem: M`현수면 $\mathbf x_0(u,v)=(\cosh u\cos v,\cosh u\sin v,u)$와 나선면 $\mathbf x_1(u,v)=(\sinh u\sin v,-\sinh u\cos v,v)$의 1-매개변수 족
$$\mathbf x_\theta(u,v)=\cos\theta\,\mathbf x_0(u,v)+\sin\theta\,\mathbf x_1(u,v)\qquad(\theta\in[0,\pi/2])$$
가 모든 $\theta$에 대해 동일한 제1기본형식 $I=\cosh^2 u\,(du^2+dv^2)$을 가지며 항상 극소곡면($H_\theta\equiv 0$)임을 증명하여라.`,
        solution: M`
편도함수를 직접 비교하면 놀라운 코시-리만형 관계식이 성립한다:
$$\mathbf x_{0,u}=(\sinh u\cos v,\sinh u\sin v,1)=\mathbf x_{1,v},$$
$$\mathbf x_{0,v}=(-\cosh u\sin v,\cosh u\cos v,0)=-\mathbf x_{1,u}.$$
따라서 $\mathbf x_{\theta,u}=\cos\theta\,\mathbf x_{0,u}-\sin\theta\,\mathbf x_{0,v}$, $\mathbf x_{\theta,v}=\cos\theta\,\mathbf x_{0,v}+\sin\theta\,\mathbf x_{0,u}$이다.
$\langle\mathbf x_{0,u},\mathbf x_{0,u}\rangle=\langle\mathbf x_{0,v},\mathbf x_{0,v}\rangle=\cosh^2 u$이고 $\langle\mathbf x_{0,u},\mathbf x_{0,v}\rangle=0$이므로
$$E_\theta=(\cos^2\theta+\sin^2\theta)\cosh^2 u=\cosh^2 u,\qquad G_\theta=\cosh^2 u,$$
$$F_\theta=\cos\theta\sin\theta(\cosh^2 u-\cosh^2 u)=0.$$
즉 모든 $\theta$에서 제1기본형식이 $I=\cosh^2 u\,(du^2+dv^2)$로 변하지 않으며(등거리 변형), 등온 좌표조각이다.

또한 등온 좌표조각($E=G=\lambda^2, F=0$)에서는 $H=\frac{L+N}{2\lambda^2}=\frac{\langle\mathbf x_{uu}+\mathbf x_{vv},\mathbf n\rangle}{2\lambda^2}$이다. 그런데
$$\mathbf x_{0,uu}+\mathbf x_{0,vv}=\mathbf 0,\qquad \mathbf x_{1,uu}+\mathbf x_{1,vv}=\mathbf 0$$
(각 좌표성분이 조화함수!)이므로 선형결합 $\mathbf x_{\theta,uu}+\mathbf x_{\theta,vv}=\mathbf 0$이다. 따라서 모든 $\theta$에서 $H_\theta\equiv 0$, 즉 현수면을 늘이지 않고 매끄럽게 비틀어 극소곡면 상태를 유지한 채 나선면으로 연속 변형할 수 있다.`,
      },
    ],
  },

  // ==================================================================
  // 5. 측지선과 Gauss-Bonnet 정리
  // ==================================================================
  {
    id: 'u-dg-geodesic',
    title: '측지선과 Gauss-Bonnet 정리',
    summary: '공변미분과 평행이동, 측지곡률 κ_g, 측지선 방정식과 국소 최단성, Clairaut 관계식, 지수사상과 측지극좌표, 국소·대역 Gauss-Bonnet 정리, Hopf-Rinow 정리.',
    easy: M`곡면 위 개미가 "똑바로 앞으로만" 걸어가면 어떤 길이 나올까? 3차원 공간에서는 곡면을 따라 휘어지더라도, 개미 입장에서는 좌우로 핸들을 전혀 꺾지 않는 길 — 그것이 바로 **측지선(Geodesic)**이다.

- **공변미분과 평행이동:** 3차원 가속도에서 곡면 수직 성분(중력처럼 곡면에 붙어 있게 하는 힘)을 버리고 접평면 성분만 남긴 것이 **공변미분**이다. 공변미분이 $0$이 되도록 화살표를 옮기는 것이 **평행이동**인데, 구면 위에서 삼각형을 한 바퀴 돌고 돌아오면 화살표가 돌아가 있다!
- **측지선:** 속도벡터가 자기 자신을 따라 평행이동되는 곡선이다. 평면에서는 직선, 지구에서는 적도 같은 대원(Great Circle)이며, 충분히 가까운 두 점 사이에서는 언제나 최단경로다.
- **Gauss-Bonnet 정리:** 미분기하학 최고의 명정리다. 곡면의 모든 점에서 가우스 곡률 $K$를 싹 다 적분하면, 곡면이 얼마나 울퉁불퉁하게 생겼든 상관없이 오직 **구멍 개수($g$)**만으로 정해지는 위상 불변량 $2\pi(2-2g)$가 나온다!`,
    concept: M`
**공변미분과 평행이동.** 곡면 $M$ 위 곡선 $\alpha:I\to M$을 따르는 접벡터장 $V(t)\in T_{\alpha(t)}M$의 **공변미분(Covariant Derivative)** $\frac{DV}{dt}$는 $\mathbb R^3$에서의 보통 미분 $V'(t)$를 접평면 $T_{\alpha(t)}M$에 정사영한 벡터 $(V'(t))^\top$이다. 좌표조각 $\mathbf x(u^1,u^2)$에서 $V=\sum_k v^k\mathbf x_k$라 쓰면 Gauss 공식에 의해 완전히 내재적으로 표현된다:
$$\frac{DV}{dt}=\sum_{k=1}^2\left(\frac{dv^k}{dt}+\sum_{i,j=1}^2\Gamma_{ij}^k v^i\frac{du^j}{dt}\right)\mathbf x_k.$$
공변미분은 선형성, 라이프니츠 법칙, 그리고 **계량 호환성** $\frac{d}{dt}\langle V,W\rangle=\langle\frac{DV}{dt},W\rangle+\langle V,\frac{DW}{dt}\rangle$을 만족한다. $\frac{DV}{dt}\equiv\mathbf 0$일 때 $V$는 $\alpha$를 따라 **평행(Parallel)**하다 하며, 초기벡터 $v_0\in T_{\alpha(a)}M$에 대해 유일한 평행벡터장(**평행이동, Parallel Transport**)이 존재하고 벡터의 길이와 각도를 보존한다.

**측지곡률과 측지선.** 단위속력곡선 $\alpha(s)\subset M$의 가속도를 접성분과 법성분으로 분해하면 $\alpha''=\frac{D\alpha'}{ds}+\kappa_n\mathbf n$이다. **측지곡률(Geodesic Curvature)**은 $\kappa_g=\left\langle\frac{D\alpha'}{ds},\,\mathbf n\times\alpha'\right\rangle$이며 $\kappa^2=\kappa_g^2+\kappa_n^2$이 성립한다. 정칙곡선 $\alpha$가 **측지선(Geodesic)**이라는 것은 $\frac{D\alpha'}{dt}\equiv\mathbf 0$인 것이다. 이는 다음 조건들과 동치다:
1. 모든 $t$에서 $\alpha''(t)\perp T_{\alpha(t)}M$ (자동으로 속력 $\|\alpha'(t)\|$가 상수),
2. 단위속력일 때 $\kappa_g\equiv 0$,
3. 좌표방정식(**측지선 방정식**):
   $$\frac{d^2 u^k}{dt^2}+\sum_{i,j=1}^2\Gamma_{ij}^k\frac{du^i}{dt}\frac{du^j}{dt}=0\qquad(k=1,2).$$
ODE 존재·유일 정리에 의해 임의의 $p\in M$과 $v\in T_pM$에 대해 $\gamma(0)=p, \gamma'(0)=v$인 유일한 극대 측지선 $\gamma_v$가 존재한다.

**회전면의 측지선과 Clairaut 관계식.** 회전면 $I=du^2+r(u)^2\,dv^2$ 위의 단위속력 측지선 $\gamma(s)$가 각 점에서 자오선(meridian)과 이루는 각을 $\theta(s)$라 하면(**위선과의 각** $\psi=\frac\pi2-\theta$),
$$r(\gamma(s))\sin\theta(s)=r(\gamma(s))\cos\psi(s)=c\quad(\text{상수})$$
가 성립한다(**Clairaut 관계식**). 따라서 측지선은 반지름이 $|c|$보다 작은 영역($r<|c|$)으로 들어갈 수 없다.

**지수사상과 측지극좌표.** 충분히 작은 $\varepsilon>0$에 대해 **지수사상(Exponential Map)** $\exp_p:B_\varepsilon(\mathbf 0)\subset T_pM\to M$을 $\exp_p(v)=\gamma_v(1)$로 정의하면 $d(\exp_p)_0=\operatorname{id}$이므로 원점 근방에서 미분동형사상이다. $T_pM$의 극좌표 $(r,\theta)$를 옮겨 만든 **측지극좌표**에서는 **Gauss 보조정리**(방사 측지선과 측지원이 항상 직교)에 의해
$$ds^2=dr^2+G(r,\theta)\,d\theta^2,\qquad \sqrt{G(r,\theta)}=r-\frac{K(p)}{6}r^3+O(r^4).$$
이로부터 측지선은 충분히 가까운 두 점 사이에서 항상 **유일한 최단곡선**이다.

**Gauss-Bonnet 정리.**
- **국소 정리:** 양의 방향으로 경계가 조각별 매끄러운 단순영역 $R\subset M$ (위상원판과 동형)과 경계 꼭짓점의 외각 $\theta_1,\dots,\theta_m\in(-\pi,\pi)$에 대해
  $$\iint_R K\,dA+\int_{\partial R}\kappa_g\,ds+\sum_{i=1}^m\theta_i=2\pi.$$
  특히 세 변이 측지선($\kappa_g=0$)이고 내각이 $\alpha,\beta,\gamma$인 측지삼각형에서는 $\displaystyle\iint_T K\,dA=(\alpha+\beta+\gamma)-\pi$.
- **대역 정리:** 경계가 없는 콤팩트 방향가능 정칙곡면 $M$의 오일러 지표 $\chi(M)=V-E+F=2-2g$ ($g$는 종수/구멍 수)에 대해
  $$\iint_M K\,dA=2\pi\chi(M)=2\pi(2-2g).$$

**측지 완비성과 Hopf-Rinow 정리.** 모든 측지선이 $(-\infty,\infty)$ 전체로 연장 가능할 때 $M$을 **측지 완비(Geodesically Complete)**라 한다. **Hopf-Rinow 정리**에 따르면 연결 정칙곡면 $M$에서 다음은 모두 동치다: (i) $M$이 측지 완비, (ii) 내재 거리공간 $(M,d)$가 완비, (iii) 모든 닫힌 유계부분집합이 콤팩트(Heine-Borel 성질). 또한 완비 곡면의 임의의 두 점 $p,q\in M$은 길이가 $d(p,q)$인 **최단 측지선**으로 연결된다.
`,
    proofs: [
      {
        title: '측지선 방정식과 호장(에너지)의 제1변분',
        statement: M`좌표조각에서 $\frac{D\alpha'}{dt}=0$은 $\ddot u^k+\sum_{i,j}\Gamma_{ij}^k\dot u^i\dot u^j=0$과 동치이며, 끝점이 고정된 곡선족에서 단위속력곡선이 호장의 임계점일 필요충분조건은 측지선인 것이다.`,
        proof: M`
**1단계 (좌표방정식):** $\alpha(t)=\mathbf x(u^1(t),u^2(t))$를 두 번 미분하면
$$\alpha'=\sum_i\dot u^i\mathbf x_i,\qquad \alpha''=\sum_k\ddot u^k\mathbf x_k+\sum_{i,j}\dot u^i\dot u^j\mathbf x_{ij}.$$
Gauss 공식 $\mathbf x_{ij}=\sum_k\Gamma_{ij}^k\mathbf x_k+h_{ij}\mathbf n$을 대입하고 접평면 성분만 취하면
$$\frac{D\alpha'}{dt}=(\alpha'')^\top=\sum_{k=1}^2\left(\ddot u^k+\sum_{i,j=1}^2\Gamma_{ij}^k\dot u^i\dot u^j\right)\mathbf x_k.$$
따라서 $\frac{D\alpha'}{dt}=\mathbf 0\iff\ddot u^k+\sum_{i,j}\Gamma_{ij}^k\dot u^i\dot u^j=0$ ($k=1,2$).

**2단계 (호장의 제1변분):** 끝점이 고정된 단위속력곡선 $\alpha:[a,b]\to M$의 매끄러운 변분 $\gamma(s,t)$ ($\gamma(s,0)=\alpha(s)$, $\gamma(a,t)=\alpha(a)$, $\gamma(b,t)=\alpha(b)$)와 변분벡터장 $W(s)=\frac{\partial\gamma}{\partial t}(s,0)\in T_{\alpha(s)}M$ ($W(a)=W(b)=\mathbf 0$)을 잡자. 길이 $L(t)=\int_a^b\|\gamma_s(s,t)\|\,ds$를 $t=0$에서 미분하면 $\|\gamma_s(s,0)\|=1$이므로
$$L'(0)=\int_a^b\frac{\langle\gamma_{st},\gamma_s\rangle}{\|\gamma_s\|}\Big|_{t=0}\,ds=\int_a^b\langle W'(s),\alpha'(s)\rangle\,ds.$$
부분적분하면 $W(a)=W(b)=\mathbf 0$이므로
$$L'(0)=\big[\langle W(s),\alpha'(s)\rangle\big]_a^b-\int_a^b\langle W(s),\alpha''(s)\rangle\,ds=-\int_a^b\left\langle W(s),\frac{D\alpha'}{ds}(s)\right\rangle ds$$
($W(s)\in T_{\alpha(s)}M$이므로 $\alpha''$의 법성분은 내적에서 사라진다).
따라서 끝점이 고정된 모든 변분에 대해 $L'(0)=0$일 필요충분조건은 $\frac{D\alpha'}{ds}\equiv\mathbf 0$, 즉 $\alpha$가 측지선인 것이다.`,
      },
      {
        title: 'Clairaut 관계식의 증명',
        statement: M`회전면 $I=du^2+r(u)^2\,dv^2$ 위의 단위속력 측지선 $\gamma(s)=\mathbf x(u(s),v(s))$가 자오선과 이루는 각을 $\theta(s)$라 하면 $r(u(s))\sin\theta(s)$는 상수다.`,
        proof: M`
$E=1, F=0, G=r(u)^2$이므로 직교좌표 Christoffel 공식에 의해
$$\Gamma_{11}^2=0,\qquad \Gamma_{12}^2=\frac{G_u}{2G}=\frac{r'(u)}{r(u)},\qquad \Gamma_{22}^2=0.$$
따라서 $v$-성분($k=2$)의 측지선 방정식은
$$v''+2\frac{r'(u)}{r(u)}u'v'=0.$$
양변에 $r(u)^2>0$을 곱하면
$$r^2 v''+2rr'u'v'=\frac{d}{ds}\big(r(u(s))^2 v'(s)\big)=0.$$
즉 $r(u)^2 v'=c$ (상수)다.
한편 자오선 단위접벡터는 $\mathbf e_1=\mathbf x_u$, 위선 단위접벡터는 $\mathbf e_2=\frac{1}{r}\mathbf x_v$이며, 단위속력 접벡터 $\gamma'=u'\mathbf x_u+v'\mathbf x_v=u'\mathbf e_1+(rv')\mathbf e_2$가 자오선 $\mathbf e_1$과 이루는 각이 $\theta$이므로
$$\cos\theta=u',\qquad \sin\theta=r(u)v'$$
(부호는 위선 방향 기준). 따라서 $r(u)\sin\theta=r(u)^2 v'=c$로 상수다.`,
      },
      {
        title: 'Gauss 보조정리와 측지선의 국소 최단성',
        statement: M`측지극좌표 $\mathbf x(r,\theta)=\exp_p(r(\cos\theta\,e_1+\sin\theta\,e_2))$에서 $E=1$이고 $F=0$이다. 따라서 $p$와 $q=\exp_p(r_0\mathbf u)$ ($r_0<\varepsilon$)를 잇는 곡면 위 임의의 곡선 $\alpha$는 $L(\alpha)\ge r_0$을 만족하며, 등호는 방사 측지선일 때만 성립한다.`,
        proof: M`
**1단계 (Gauss 보조정리):** 각 고정된 $\theta$에 대해 $r\mapsto\mathbf x(r,\theta)$는 단위속력 측지선이므로 $\|\mathbf x_r\|\equiv 1$, 즉 $E=\langle\mathbf x_r,\mathbf x_r\rangle\equiv 1$이고 $\frac{D\mathbf x_r}{\partial r}=\mathbf 0$이다.
이제 $F=\langle\mathbf x_r,\mathbf x_\theta\rangle$를 $r$로 미분하자. 공변미분의 대칭성 $\frac{D\mathbf x_\theta}{\partial r}=\frac{D\mathbf x_r}{\partial\theta}$ ($\mathbf x_{\theta r}=\mathbf x_{r\theta}$의 접성분)와 계량 호환성을 쓰면
$$\frac{\partial F}{\partial r}=\left\langle\frac{D\mathbf x_r}{\partial r},\mathbf x_\theta\right\rangle+\left\langle\mathbf x_r,\frac{D\mathbf x_r}{\partial\theta}\right\rangle=0+\frac12\frac{\partial}{\partial\theta}\langle\mathbf x_r,\mathbf x_r\rangle=\frac12\frac{\partial(1)}{\partial\theta}=0.$$
따라서 $F(r,\theta)$는 $r$에 무관하다. 그런데 $r\to 0^+$일 때 $\mathbf x(0,\theta)=p$가 상수이므로 $\lim_{r\to 0^+}\mathbf x_\theta(r,\theta)=\mathbf 0$, 즉 $\lim_{r\to 0^+}F(r,\theta)=0$이다. 그러므로 모든 $(r,\theta)$에서 $F(r,\theta)\equiv 0$이다.

**2단계 (국소 최단성):** $\alpha:[0,1]\to M$이 $p$에서 $q=\exp_p(r_0\mathbf u)$로 가는 조각별 매끄러운 곡선이라 하자. 먼저 $\alpha$가 측지공 $B_\varepsilon(p)$ 안에 머무른다고 가정하고 극좌표로 $\alpha(t)=\mathbf x(r(t),\theta(t))$라 쓰자. $I=dr^2+G\,d\theta^2$ ($G>0$)이므로
$$L(\alpha)=\int_0^1\sqrt{(r')^2+G(\theta')^2}\,dt\ge\int_0^1|r'(t)|\,dt\ge\left|\int_0^1 r'(t)\,dt\right|=r_0.$$
등호가 성립하려면 모든 $t$에서 $\theta'(t)=0$ (즉 $\theta\equiv\theta_0$ 상수)이고 $r'(t)\ge 0$이어야 하므로 $\alpha$는 방사 측지선의 재매개화뿐이다. ($\alpha$가 $B_\varepsilon(p)$ 밖으로 나간다면 처음 경계 $r=r_0$에 닿기까지의 부분곡선 길이만으로 이미 $\ge r_0$이며 더 크다.)`,
      },
      {
        title: '국소에서 대역 Gauss-Bonnet 정리의 유도',
        statement: M`경계 없는 콤팩트 방향가능 정칙곡면 $M$에 대해 $\displaystyle\iint_M K\,dA=2\pi\chi(M)$이다.`,
        proof: M`
$M$을 $F$개의 매끄러운 삼각형(각 면이 단일 좌표조각 안에 들어가는 단순영역 $T_1,\dots,T_F$)으로 삼각분할하자. 전체 꼭짓점 수를 $V$, 모서리 수를 $E$라 하면 오일러 지표는 $\chi(M)=V-E+F$다.
각 삼각형 $T_j$의 세 내각을 $\alpha_{j,1},\alpha_{j,2},\alpha_{j,3}$이라 하면 외각은 $\theta_{j,k}=\pi-\alpha_{j,k}$이므로 국소 Gauss-Bonnet 정리를 적용해 정리하면
$$\iint_{T_j}K\,dA+\int_{\partial T_j}\kappa_g\,ds+\sum_{k=1}^3(\pi-\alpha_{j,k})=2\pi\iff \iint_{T_j}K\,dA+\int_{\partial T_j}\kappa_g\,ds=\sum_{k=1}^3\alpha_{j,k}-\pi.$$
이제 모든 $j=1,\dots,F$에 대해 양변을 더하자.
1. **곡률 적분 합:** $\sum_{j=1}^F\iint_{T_j}K\,dA=\iint_M K\,dA$.
2. **측지곡률 선적분 합:** $M$은 방향가능하고 경계가 없으므로 모든 모서리는 정확히 두 삼각형에 의해 **서로 반대 방향**으로 공유된다. 반대 방향에서 $\kappa_g$는 부호가 반전되므로 모든 모서리의 선적분이 쌍으로 정확히 상쇄되어 $\sum_{j=1}^F\int_{\partial T_j}\kappa_g\,ds=0$이다.
3. **내각의 합:** 각 꼭짓점 둘레의 내각을 모두 모으면 정확히 한 바퀴 $2\pi$이므로 $\sum_{j=1}^F\sum_{k=1}^3\alpha_{j,k}=2\pi V$.
4. **삼각분할 조합 항등식:** 각 삼각형은 $3$개의 모서리를 갖고 각 모서리는 정확히 $2$개의 삼각형에 공유되므로 $3F=2E$, 즉 $F=2E-2F$.
따라서
$$\iint_M K\,dA=2\pi V-\pi F=2\pi V-\pi(2E-2F)=2\pi(V-E+F)=2\pi\chi(M).$$`,
      },
    ],
    examples: [
      {
        title: '구면 위선 둘레의 평행이동 홀로노미와 Gauss-Bonnet 검증',
        problem: M`단위구면 $S^2$의 위선 $\phi=\phi_0\in(0,\pi/2)$를 따라 단위접벡터 $V$를 반시계 방향으로 한 바퀴 평행이동할 때, 처음 벡터와 돌아온 벡터 사이의 회전각(홀로노미)을 직접 계산하고 Gauss-Bonnet 정리와 비교하여라.`,
        solution: M`
단위구면의 위선 $\alpha(\theta)=(\sin\phi_0\cos\theta,\sin\phi_0\sin\theta,\cos\phi_0)$ ($\theta\in[0,2\pi]$)의 호의 길이는 $s=\theta\sin\phi_0$이고 총 길이는 $L=2\pi\sin\phi_0$다.
위선 방향 단위접벡터는 $T=\frac{1}{\sin\phi_0}\mathbf x_\theta$, 북극 쪽 단위접벡터는 $W=\mathbf n\times T=-\mathbf x_\phi$이다.
위선의 측지곡률은 $\kappa_g=\cot\phi_0$다(단원 5 문제 1 참고).
$\alpha$를 따르는 평행 단위벡터장을 $V(s)=\cos\psi(s)\,T(s)+\sin\psi(s)\,W(s)$라 두면 $\frac{DT}{ds}=\kappa_g W$, $\frac{DW}{ds}=-\kappa_g T$이므로
$$\frac{DV}{ds}=(\psi'(s)+\kappa_g)(-\sin\psi\,T+\cos\psi\,W)=\mathbf 0\iff \psi'(s)=-\kappa_g=-\cot\phi_0.$$
$s=0$에서 $s=L=2\pi\sin\phi_0$까지 적분하면
$$\psi(L)-\psi(0)=-\int_0^{2\pi\sin\phi_0}\cot\phi_0\,ds=-2\pi\cos\phi_0.$$
한 바퀴 돌면 $T(L)=T(0)$이므로, 원래 위치로 돌아온 벡터 $V(L)$은 초기벡터 $V(0)$에 비해 시계 방향으로 $2\pi\cos\phi_0$만큼(반시계 방향으로 $2\pi(1-\cos\phi_0)$만큼) 회전해 있다!
한편 위선 안쪽 북극 모자 $R=\{\phi\le\phi_0\}$의 전곡률은 $K\equiv 1$이므로
$$\iint_R K\,dA=\operatorname{Area}(R)=2\pi(1-\cos\phi_0).$$
홀로노미 회전각이 내부의 가우스 곡률 적분 $\iint_R K\,dA$와 정확히 일치한다! (적도 $\phi_0=\pi/2$는 측지선이라 $\kappa_g=0$이므로 한 바퀴 돌아도 회전각이 $0$이다.)`,
      },
      {
        title: '푸앵카레 상반평면의 측지선 구하기',
        problem: M`푸앵카레 상반평면 $\mathbb H^2=\{(u,v):v>0\}$, $ds^2=\dfrac{du^2+dv^2}{v^2}$의 모든 측지선이 $u$축에 수직인 반직선 또는 $u$축 위에 중심을 둔 반원임을 증명하여라.`,
        solution: M`
$E=G=v^{-2}, F=0$에서 직교좌표 Christoffel 기호를 구하면 $E_u=G_u=0$, $E_v=G_v=-2v^{-3}$이므로
$$\Gamma_{11}^1=0,\quad \Gamma_{11}^2=\frac{1}{v},\quad \Gamma_{12}^1=-\frac{1}{v},\quad \Gamma_{12}^2=0,\quad \Gamma_{22}^1=0,\quad \Gamma_{22}^2=-\frac{1}{v}.$$
따라서 $u$-성분 측지선 방정식은
$$u''-\frac{2}{v}u'v'=0\iff \frac{d}{ds}\left(\frac{u'}{v^2}\right)=0\implies \frac{u'}{v^2}=c\quad(\text{상수}).$$
단위속력 조건은 $\frac{(u')^2+(v')^2}{v^2}=1$, 즉 $(u')^2+(v')^2=v^2$이다.

- **경우 1 ($c=0$):** $u'\equiv 0$이므로 $u\equiv u_0$ (상수). 이는 $u$축에 수직인 반직선이다.
- **경우 2 ($c\ne 0$):** $u'=cv^2\ne 0$이므로 $v$를 $u$의 함수로 볼 수 있다. $(v')^2=v^2-(u')^2=v^2(1-c^2v^2)$이므로
  $$\left(\frac{dv}{du}\right)^2=\frac{(v')^2}{(u')^2}=\frac{1-c^2v^2}{c^2v^2}\implies \frac{cv\,dv}{\sqrt{1-c^2v^2}}=\pm\,du.$$
  적분하면 $-\frac{1}{c}\sqrt{1-c^2v^2}=\pm(u-a)$, 양변을 제곱해 정리하면
  $$(u-a)^2+v^2=\frac{1}{c^2}\qquad(v>0).$$
  이는 중심이 $(a,0)$ ($u$축 위), 반지름이 $1/|c|$인 반원이다.`,
      },
      {
        title: '대역 Gauss-Bonnet 정리의 대표 곡면 적용',
        problem: M`구면($g=0$), 원환면($g=1$), 구멍이 $2$개인 콤팩트 곡면($g=2$)의 전곡률 $\iint_M K\,dA$를 대역 Gauss-Bonnet 정리로 구하고, 원환면의 실제 적분과 비교하여라.`,
        solution: M`
대역 Gauss-Bonnet 정리에 의해 종수(구멍 수) $g$인 콤팩트 방향가능 곡면의 오일러 지표는 $\chi(M)=2-2g$이므로
$$\iint_M K\,dA=2\pi(2-2g).$$
- **구면 ($g=0, \chi=2$):** $\iint_{S^2}K\,dA=4\pi$. 실제로 반지름 $R$인 구면에서 $K=1/R^2$, 넓이 $4\pi R^2$이므로 곱은 $4\pi$다(반지름 $R$을 아무리 바꾸거나 구면을 찌그러뜨려도 항상 $4\pi$!).
- **원환면 ($g=1, \chi=0$):** $\iint_{T^2}K\,dA=0$. 실제로 단원 3 예시 1의 원환면에서 $K=\frac{\cos u}{a(R+a\cos u)}$, $dA=a(R+a\cos u)\,du\,dv$이므로
  $$\iint_{T^2}K\,dA=\int_0^{2\pi}\int_0^{2\pi}\cos u\,du\,dv=0.$$
  바깥쪽의 양의 곡률 총합과 안쪽의 음의 곡률 총합이 정확히 상쇄된다.
- **2-구멍 곡면 ($g=2, \chi=-2$):** $\iint_M K\,dA=-4\pi<0$. 따라서 $g\ge 2$인 곡면은 어떤 계량을 주더라도 반드시 $K<0$인 영역을 가져야 한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`구면 위선의 측지곡률과 법곡률 계산`,
        problem: M`반지름 $R>0$인 구면 $S^2(R)$ 위의 위선 $\phi=\phi_0\in(0,\pi/2)$의 곡률 $\kappa$, 법곡률 $\kappa_n$, 측지곡률 $\kappa_g$를 구하고, $\kappa_g=0$인 위선이 적도뿐임을 확인하여라.`,
        answer: M`$\kappa=\dfrac{1}{R\sin\phi_0}$, $\kappa_n=-\dfrac{1}{R}$ (바깥 법선 기준), $\kappa_g=\dfrac{\cot\phi_0}{R}$; $\kappa_g=0\iff\phi_0=\dfrac\pi2$`,
        solution: M`
위선은 반지름 $r=R\sin\phi_0$인 평면 원이므로 곡률은 $\kappa=\dfrac{1}{R\sin\phi_0}$이고 주법선 $N_\alpha=(-\cos\theta,-\sin\theta,0)$은 $z$축을 향한다.
바깥쪽 단위법벡터 $\mathbf n=(\sin\phi_0\cos\theta,\sin\phi_0\sin\theta,\cos\phi_0)$와 반시계 방향 단위접벡터 $T=(-\sin\theta,\cos\theta,0)$에 대해 $\mathbf n\times T=(-\cos\phi_0\cos\theta,-\cos\phi_0\sin\theta,\sin\phi_0)$이다.
따라서
$$\kappa_n=\kappa\langle N_\alpha,\mathbf n\rangle=\frac{-\sin\phi_0}{R\sin\phi_0}=-\frac{1}{R},$$
$$\kappa_g=\kappa\langle N_\alpha,\mathbf n\times T\rangle=\frac{\cos\phi_0}{R\sin\phi_0}=\frac{\cot\phi_0}{R}.$$
$\kappa_g^2+\kappa_n^2=\frac{\cot^2\phi_0+1}{R^2}=\frac{1}{R^2\sin^2\phi_0}=\kappa^2$이 성립하며, $\kappa_g=0\iff\cos\phi_0=0\iff\phi_0=\frac\pi2$(적도)다.`,
      },
      {
        difficulty: 1,
        title: M`구면삼각형의 넓이 공식 (Girard 정리)`,
        problem: M`반지름 $R>0$인 구면 위의 세 대원호로 이루어진 측지삼각형 $T$의 세 내각이 $\alpha,\beta,\gamma$일 때, 국소 Gauss-Bonnet 정리를 이용해 넓이 $A(T)=R^2(\alpha+\beta+\gamma-\pi)$임을 유도하고, 내각이 $\frac\pi2,\frac\pi2,\frac\pi3$인 구면삼각형의 넓이를 구하여라.`,
        answer: M`$A(T)=R^2(\alpha+\beta+\gamma-\pi)$; $\dfrac{\pi R^2}{3}$`,
        solution: M`
세 변이 모두 측지선(대원호)이므로 $\kappa_g\equiv 0$이다. 세 꼭짓점의 외각은 $\pi-\alpha,\;\pi-\beta,\;\pi-\gamma$이므로 국소 Gauss-Bonnet 정리에 의해
$$\iint_T K\,dA+0+(\pi-\alpha)+(\pi-\beta)+(\pi-\gamma)=2\pi.$$
$K\equiv\frac{1}{R^2}$이므로 $\frac{A(T)}{R^2}=\alpha+\beta+\gamma-\pi$, 즉 $A(T)=R^2(\alpha+\beta+\gamma-\pi)$다.
내각이 $\frac\pi2,\frac\pi2,\frac\pi3$이면 $A=R^2\left(\frac\pi2+\frac\pi2+\frac\pi3-\pi\right)=\dfrac{\pi R^2}{3}$이다(구면 전체 넓이 $4\pi R^2$의 $1/12$).`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`측지선의 주법선과 곡면 법선의 일치`,
        problem: M`곡면 $M$ 위의 단위속력곡선 $\alpha$가 측지선일 필요충분조건은 곡률 $\kappa(s)>0$인 모든 점에서 곡선의 주법선 $N_\alpha(s)$이 곡면의 법벡터 $\mathbf n(\alpha(s))$과 평행한 것임을 증명하여라.`,
        solution: M`
단위속력곡선 $\alpha$의 2계 도함수는 $\alpha''(s)=\kappa(s)N_\alpha(s)$이다.
정의에 의해 $\alpha$가 측지선 $\iff\frac{D\alpha'}{ds}=(\alpha'')^\top\equiv\mathbf 0\iff$ 모든 $s$에서 $\alpha''(s)\perp T_{\alpha(s)}M\iff\alpha''(s)\parallel\mathbf n(\alpha(s))$.
$\kappa(s)=0$인 점에서는 $\alpha''(s)=\mathbf 0$이므로 조건이 자동 성립하고, $\kappa(s)>0$인 점에서는 $\kappa(s)N_\alpha(s)\parallel\mathbf n(\alpha(s))\iff N_\alpha(s)=\pm\mathbf n(\alpha(s))$다.`,
      },
      {
        difficulty: 2,
        title: M`원기둥의 모든 측지선 분류`,
        problem: M`반지름 $R>0$인 원기둥 $\mathbf x(u,v)=(R\cos u,R\sin u,v)$의 측지선 방정식을 세우고, 원기둥의 모든 측지선이 수직선(모선), 수평원, 원형 나선 중 하나임을 증명하여라.`,
        answer: M`$u(t)=at+b,\; v(t)=ct+d$ ($a=0$: 수직선, $c=0$: 원, $ac\ne 0$: 원형 나선)`,
        solution: M`
$E=R^2, F=0, G=1$로 모두 상수이므로 모든 편도함수가 $0$, 따라서 모든 Christoffel 기호 $\Gamma_{ij}^k\equiv 0$이다.
측지선 방정식은
$$u''(t)=0,\qquad v''(t)=0.$$
적분하면 $u(t)=at+b$, $v(t)=ct+d$ (상수 $a,b,c,d$, 단 정칙성으로 $(a,c)\ne(0,0)$).
- $a=0, c\ne 0$: 수직 직선(모선),
- $a\ne 0, c=0$: 반지름 $R$인 수평 원,
- $a\ne 0, c\ne 0$: 원형 나선.
(원기둥은 평면과 국소 등거리이므로 평면의 직선을 감아 올린 곡선들이 정확히 원기둥의 측지선이다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`평행이동의 등거리성 (길이와 각도 보존)`,
        problem: M`곡선 $\alpha:[a,b]\to M$을 따라 평행이동된 두 접벡터장 $V,W$에 대해 $\langle V(t),W(t)\rangle$가 상수임을 증명하고, 따라서 평행이동 $P_{\alpha}:T_{\alpha(a)}M\to T_{\alpha(b)}M$이 선형 등거리동형사상임을 보여라.`,
        solution: M`
$V,W$가 $\alpha$를 따라 평행하므로 $\frac{DV}{dt}\equiv\mathbf 0$, $\frac{DW}{dt}\equiv\mathbf 0$이다.
먼저 계량 호환성을 확인하자: $V(t),W(t)\in T_{\alpha(t)}M$이므로 $V'(t)-\frac{DV}{dt}\perp T_{\alpha(t)}M$이다. 따라서 $\langle V'(t),W(t)\rangle=\langle\frac{DV}{dt},W(t)\rangle$. 그러므로
$$\frac{d}{dt}\langle V(t),W(t)\rangle=\langle V'(t),W(t)\rangle+\langle V(t),W'(t)\rangle=\left\langle\frac{DV}{dt},W(t)\right\rangle+\left\langle V(t),\frac{DW}{dt}\right\rangle=0+0=0.$$
즉 $\langle V(t),W(t)\rangle=\langle V(a),W(a)\rangle$로 상수다.
평행 방정식 $\frac{DV}{dt}=0$은 선형 1계 ODE이므로 초기값 $v_0\mapsto V(b)$ 사상 $P_\alpha$는 선형이고, 내적을 보존하므로 단사이며 같은 차원($2$차원) 사이의 선형 등거리동형사상이다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`회전면의 자오선과 위선의 측지선 조건`,
        problem: M`회전면 $I=du^2+r(u)^2\,dv^2$ ($r(u)>0$)에서 (1) 모든 자오선($v=\text{상수}$)은 측지선이며, (2) 위선($u=u_0$)이 측지선일 필요충분조건은 $r'(u_0)=0$임을 측지선 방정식으로 증명하여라.`,
        solution: M`
$E=1, F=0, G=r(u)^2$의 $0$이 아닌 Christoffel 기호는 $\Gamma_{12}^2=\Gamma_{21}^2=\frac{r'}{r}$와 $\Gamma_{22}^1=-rr'$뿐이다.
따라서 측지선 방정식은
$$u''-r(u)r'(u)(v')^2=0,\qquad v''+2\frac{r'(u)}{r(u)}u'v'=0.$$
(1) **자오선:** $v(s)\equiv v_0$ ($v'=0$), $u(s)=s$ ($u'=1, u''=0$)을 대입하면 두 방정식 모두 $0=0$으로 항등적으로 성립한다. 따라서 모든 자오선은 측지선이다.

(2) **위선:** $u(s)\equiv u_0$ ($u'=u''=0$)이고 일정 속력 $v'=c\ne 0$을 대입하면 둘째 식은 $0=0$으로 자동 성립하고, 첫째 식은
$$-r(u_0)r'(u_0)c^2=0.$$
$r(u_0)>0, c\ne 0$이므로 위선이 측지선일 필요충분조건은 $r'(u_0)=0$이다(예: 구면의 적도, 현수면의 목, 원환면의 가장 바깥·안쪽 원).`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`Clairaut 관계식으로 포물면 위 측지선의 거동 분석`,
        problem: M`회전포물면 $z=x^2+y^2$ 위의 단위속력 측지선 $\gamma(s)$가 자오선이 아닐 때(Clairaut 상수 $c\ne 0$), $\gamma$는 원점 $(0,0,0)$에 도달할 수 없고 반지름 $r=|c|$인 위선에 접한 뒤 다시 위로 올라감을 Clairaut 관계식으로 증명하여라.`,
        solution: M`
회전포물면에서 축까지의 거리는 $r=\sqrt{x^2+y^2}$이고 Clairaut 관계식에 의해 $r(s)\sin\theta(s)=c\ne 0$이다($\theta$는 자오선과의 각).
$|\sin\theta(s)|\le 1$이므로 모든 $s$에서
$$r(s)=\frac{|c|}{|\sin\theta(s)|}\ge |c|>0.$$
따라서 측지선은 반지름 $|c|$의 원 안쪽(특히 원점 $r=0$)으로 절대 들어갈 수 없다.
측지선이 아래로 내려오면서 $r(s)$가 감소하면 $|\sin\theta(s)|=|c|/r(s)$가 증가해 $r=|c|$에서 $|\sin\theta|=1$, 즉 위선에 접하게 된다.
한편 포물면 모선 $z=r^2$에서 $r'(u)=\frac{1}{\sqrt{1+4r^2}}>0$이므로 $r'(u_0)\ne 0$이어서 어떤 위선도 측지선이 아니다(문제 6). 따라서 측지선은 위선 $r=|c|$에 머무를 수 없으며, 호장 방정식 $(u')^2=1-\frac{c^2}{r^2}$의 $u''=r(u)r'(u)(v')^2=\frac{c^2r'(u)}{r^3}>0$에 의해 극솟값 $r=|c|$를 찍고 대칭적으로 다시 $z\to+\infty$ 방향으로 올라간다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`대역 Gauss-Bonnet 정리의 위상적 제약`,
        problem: M`대역 Gauss-Bonnet 정리를 이용해 다음을 증명하여라. (1) 경계 없는 콤팩트 방향가능 곡면 $M$의 모든 점에서 $K\le 0$이면 종수 $g\ge 1$이다. (2) 원환면($g=1$) 위에는 모든 점에서 $K>0$ (또는 모든 점에서 $K<0$)인 리만 계량을 줄 수 없다.`,
        solution: M`
대역 Gauss-Bonnet 정리에 의해
$$\iint_M K\,dA=2\pi(2-2g).$$
(1) 모든 점에서 $K\le 0$이면 좌변 $\iint_M K\,dA\le 0$이다. 따라서 $2-2g\le 0$, 즉 $g\ge 1$이다. (특히 구면 $g=0$에는 $K\le 0$인 계량을 절대 줄 수 없다.)

(2) 원환면은 $g=1$이므로 $\chi(T^2)=0$, 즉 어떤 계량을 주든 $\iint_{T^2}K\,dA=0$이어야 한다.
만약 모든 점에서 $K>0$이라면 연속함수 $K$의 콤팩트 곡면 위 적분이 엄격히 양수($>0$)가 되어 모순이다. 마찬가지로 모든 점에서 $K<0$일 수도 없다. (평평한 계량 $K\equiv 0$은 $\mathbb R^2/\mathbb Z^2$로 가능하지만, $\mathbb R^3$ 안의 정칙곡면은 타원점이 있어야 하므로 반드시 $K>0$인 점과 $K<0$인 점을 모두 가져야 한다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$K\le 0$인 곡면에는 단순 측지 이각형(Geodesic Bigon)이 없다`,
        problem: M`모든 점에서 $K\le 0$인 곡면 $M$ 위에서, 두 개의 측지선이 서로 다른 두 점 $p,q$에서 만나 단순영역(위상원판과 동형인 영역 $R$)을 둘러쌀 수 없음을 국소 Gauss-Bonnet 정리로 증명하여라. 또한 하나의 측지선이 자기 자신과 만나 단순영역을 둘러쌀 수도 없음을 보여라.`,
        hint: M`이각형의 두 꼭짓점에서 외각 $\theta_1,\theta_2<\pi$임을 이용하자.`,
        solution: M`
두 측지선이 $p,q$에서 만나 단순영역 $R$을 둘러싼다고 가정하자.
경계 $\partial R$은 두 개의 측지선 호로 이루어져 있으므로 $\kappa_g\equiv 0$이고, 두 꼭짓점 $p,q$의 내각 $\alpha_1,\alpha_2\in(0,\pi)$에 대해 외각은 $\theta_1=\pi-\alpha_1<\pi$, $\theta_2=\pi-\alpha_2<\pi$이다.
국소 Gauss-Bonnet 정리를 적용하면
$$\iint_R K\,dA+0+\theta_1+\theta_2=2\pi\implies \iint_R K\,dA=2\pi-\theta_1-\theta_2=\alpha_1+\alpha_2>0.$$
그러나 모든 점에서 $K\le 0$이므로 $\iint_R K\,dA\le 0$이 되어 모순이다!

마찬가지로 하나의 측지선이 한 점 $p$에서 자기 자신과 만나 단순영역 $R$을 둘러싼다면(측지 일각형), 외각 $\theta_1\in(-\pi,\pi)$ 하나만 존재하므로
$$\iint_R K\,dA=2\pi-\theta_1>\pi>0$$
이 되어 역시 $K\le 0$에 모순이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`$K>0$인 콤팩트 곡면의 두 단순 닫힌 측지선은 반드시 만난다`,
        problem: M`모든 점에서 $K>0$인 경계 없는 콤팩트 방향가능 곡면 $M$ 위의 임의의 두 단순 닫힌 측지선 $\gamma_1,\gamma_2$는 반드시 적어도 한 점에서 교차함을 Gauss-Bonnet 정리로 증명하여라.`,
        hint: M`먼저 $M$이 구면과 위상동형($\chi=2$)임을 보이고, 만나지 않는 두 단순 닫힌 곡선이 원통형 띠($\chi=0$)를 자름을 이용하자.`,
        solution: M`
모든 점에서 $K>0$이므로 대역 Gauss-Bonnet 정리에 의해 $2\pi(2-2g)=\iint_M K\,dA>0$, 따라서 $g=0$이고 $M$은 구면 $S^2$와 위상동형이다.
만약 두 단순 닫힌 측지선 $\gamma_1,\gamma_2$가 서로 만나지 않는다고 가정하자.
조르당 곡선 정리에 의해 $S^2$ 위에서 서로 소인 두 단순 닫힌 곡선 $\gamma_1,\gamma_2$는 구면을 세 영역으로 나눈다: $\gamma_1$ 바깥의 원판 $D_1$, $\gamma_2$ 바깥의 원판 $D_2$, 그리고 경계가 $\gamma_1\cup\gamma_2$인 원환 띠(원통, Annulus) $A$.
원환 띠 $A$의 오일러 지표는 $\chi(A)=0$이다(또는 $D_1$과 $D_2$에 각각 국소 Gauss-Bonnet 정리를 적용하자!).
더 간단하게, 두 원판 $D_1,D_2$에 국소 Gauss-Bonnet 정리를 각각 적용하자. 경계 $\gamma_1,\gamma_2$는 꼭짓점이 없는 매끄러운 측지선($\kappa_g\equiv 0$)이므로
$$\iint_{D_1}K\,dA=2\pi,\qquad \iint_{D_2}K\,dA=2\pi.$$
그런데 $D_1,D_2,A$는 서로 소이고 $M=D_1\cup D_2\cup A$이며 $A$는 비어 있지 않은 열린영역이고 $K>0$이므로
$$4\pi=\iint_M K\,dA=\iint_{D_1}K\,dA+\iint_{D_2}K\,dA+\iint_A K\,dA=2\pi+2\pi+\iint_A K\,dA>4\pi,$$
모순이다! 따라서 $\gamma_1$과 $\gamma_2$는 반드시 교차한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`측지극좌표의 야코비 방정식과 Bertrand-Diguet-Puiseux 정리`,
        problem: M`측지극좌표 $ds^2=dr^2+G(r,\theta)\,d\theta^2$에서 $h(r,\theta)=\sqrt{G(r,\theta)}$가 야코비 방정식 $h_{rr}+K h=0$과 초기조건 $h(0,\theta)=0, h_r(0,\theta)=1, h_{rr}(0,\theta)=0, h_{rrr}(0,\theta)=-K(p)$를 만족함을 보이고, 반지름 $r$인 작은 측지원 둘레의 길이 $L(r)$로부터
$$K(p)=\lim_{r\to 0^+}\frac{3}{\pi}\cdot\frac{2\pi r-L(r)}{r^3}$$
가 성립함을 증명하여라.`,
        solution: M`
$E=1, F=0, G=h^2$이므로 $\sqrt{EG}=h$, $G_r=2hh_r$이다. 직교좌표 가우스 곡률 공식(단원 4)에 대입하면
$$K=-\frac{1}{2h}\left(\frac{2hh_r}{h}\right)_r=-\frac{h_{rr}}{h}\iff h_{rr}+Kh=0.$$
원점 $p$ 근방에서 지수사상은 $d(\exp_p)_0=\operatorname{id}$이므로 유클리드 극좌표에 1차 근사된다:
$$h(0,\theta)=0,\qquad h_r(0,\theta)=1.$$
방정식 $h_{rr}=-Kh$에 $r=0$을 대입하면 $h_{rr}(0,\theta)=-K(p)h(0,\theta)=0$이다.
방정식을 $r$로 한 번 더 미분하면 $h_{rrr}=-K_r h-Kh_r$이므로 $r=0$에서
$$h_{rrr}(0,\theta)=-K_r(p)\cdot 0-K(p)\cdot 1=-K(p).$$
따라서 $r=0$에서의 3차 테일러 전개는
$$h(r,\theta)=r-\frac{K(p)}{6}r^3+O(r^4).$$
반지름 $r$인 측지원($r$ 고정, $\theta\in[0,2\pi]$)의 둘레 길이는
$$L(r)=\int_0^{2\pi}h(r,\theta)\,d\theta=2\pi r-\frac{\pi K(p)}{3}r^3+O(r^4).$$
정리하면 $\dfrac{2\pi r-L(r)}{r^3}=\dfrac{\pi}{3}K(p)+O(r)$이므로 $r\to 0^+$에서 $K(p)=\displaystyle\lim_{r\to 0^+}\frac{3}{\pi}\cdot\frac{2\pi r-L(r)}{r^3}$이다.
(즉 $K(p)>0$이면 작은 원의 둘레가 $2\pi r$보다 짧고, $K(p)<0$이면 $2\pi r$보다 길다!)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`측지 완비성과 Hopf-Rinow 정리의 적용`,
        problem: M`(1) 원점을 뺀 평면 $M=\mathbb R^2\setminus\{(0,0)\}$이 측지 완비가 아님을 보이고, 두 점 $(-1,0)$과 $(1,0)$ 사이에 길이가 내재 거리 $d((-1,0),(1,0))=2$를 달성하는 최단 측지선이 존재하지 않음을 보여라. (2) 모든 콤팩트 연결 정칙곡면은 측지 완비이며 임의의 두 점을 잇는 최단 측지선이 존재함을 Hopf-Rinow 정리로 설명하여라.`,
        solution: M`
(1) $M=\mathbb R^2\setminus\{(0,0)\}$의 측지선은 원점을 피하는 평면 직선이다. 예를 들어 $\gamma(t)=(1-t,0)$은 $\gamma(0)=(1,0), \gamma'(0)=(-1,0)$인 단위속력 측지선이지만 $t\to 1^-$일 때 $(0,0)\notin M$으로 빠져나가므로 $t=1$ 이후로 연장할 수 없다. 따라서 $M$은 측지 완비가 아니다.
또한 $p=(-1,0), q=(1,0)$에 대해 임의의 작은 $\varepsilon>0$마다 $(0,\varepsilon)$을 거치는 꺾은선(또는 매끄러운 곡선)의 길이가 $2\sqrt{1+\varepsilon^2}\to 2$이므로 내재 거리는 $d(p,q)=2$다. 그러나 유클리드 평면에서 길이 $2$인 유일한 경로는 원점을 지나는 선분뿐이므로 $M$ 안에는 길이 $2$를 달성하는 최단곡선이 존재하지 않는다.

(2) 콤팩트 연결 정칙곡면 $M$은 내재 거리 $d$에 대해 원래의 부분공간 위상과 같은 위상을 가지므로 콤팩트 거리공간이다. 모든 콤팩트 거리공간은 완비 거리공간이다. 따라서 Hopf-Rinow 정리에 의해 $M$은 **측지 완비**(모든 측지선이 $\mathbb R$ 전체로 무한히 연장됨)이며, 임의의 두 점 $p,q\in M$에 대해 길이 $L(\gamma)=d(p,q)$를 달성하는 최단 측지선 $\gamma$가 반드시 존재한다.`,
      },
    ],
  },

  // ==================================================================
  // 6. 미분다양체와 미분형식 입문
  // ==================================================================
  {
    id: 'u-dg-manifold',
    title: '미분다양체와 미분형식 입문',
    summary: '추상 매끄러운 다양체와 아틀라스, 접공간(미분연산자)·접다발·리 괄호 [X, Y], 미분형식과 쐐기곱·당김·외미분(d² = 0), 일반화된 Stokes 정리, 리만 계량과 Levi-Civita 접속.',
    easy: M`지금까지 곡면은 항상 3차원 공간 $\mathbb R^3$ 안에 들어 있었다. 하지만 아인슈타인의 4차원 시공간이나 고차원 상공간에는 "바깥 우주"가 없다! 바깥 공간 없이 **지도책(Atlas)만으로 $n$차원 곡면**을 정의한 것이 **미분다양체**다.

- **접벡터 = 미분연산자:** 바깥 공간이 없으니 화살표를 그림으로 그리는 대신, "함수를 이 방향으로 얼마나 변화시키는가($v(f)$)"라는 **방향미분 연산자** 자체를 접벡터로 정의한다.
- **미분형식($k$-form)과 외미분 $d$:** $dx, dx\wedge dy$처럼 적분 기호 뒤에 붙는 방향 있는 부피 조각이다. 고교 미적분·벡터해석의 $\operatorname{grad}, \operatorname{curl}, \operatorname{div}$가 단 하나의 연산자 $d$로 통합되고, $d^2=0$이 $\operatorname{curl}(\operatorname{grad})=0$과 $\operatorname{div}(\operatorname{curl})=0$을 한 번에 설명한다.
- **일반화된 Stokes 정리:** $\int_M d\omega=\int_{\partial M}\omega$. 이 한 줄짜리 공식이 미적분학 기본정리, 그린 정리, 스토크스 정리, 가우스 발산 정리를 모두 특수 경우로 품는다.`,
    concept: M`
**매끄러운 다양체(Smooth Manifold).** 하우스도르프(Hausdorff)·제2가산 위상공간 $M$이 다음을 만족할 때 **$n$차원 매끄러운 다양체**라 한다: 열린덮개 $\{U_\alpha\}$와 각 $U_\alpha$에서 $\mathbb R^n$의 열린집합으로 가는 위상동형사상(**차트, Chart**) $\varphi_\alpha:U_\alpha\to\varphi_\alpha(U_\alpha)\subset\mathbb R^n$이 존재하여, $U_\alpha\cap U_\beta\ne\varnothing$일 때마다 **좌표변환(Transition Map)**
$$\varphi_\beta\circ\varphi_\alpha^{-1}:\varphi_\alpha(U_\alpha\cap U_\beta)\to\varphi_\beta(U_\alpha\cap U_\beta)$$
이 모두 $C^\infty$ 미분동형사상이다(이러한 극대 차트 모음을 **매끄러운 아틀라스**라 한다). 대표 예: $S^n$, 실사영공간 $\mathbb R P^n$, 원환면 $T^n=(S^1)^n$, 일반선형군 $GL(n,\mathbb R)$.

**접공간, 접다발, 밀기(Pushforward).** 점 $p\in M$에서의 **접벡터** $v\in T_pM$은 $C^\infty(M)$에서 $\mathbb R$로 가는 선형 **미분연산자(Derivation)**, 즉 모든 $f,g\in C^\infty(M)$에 대해
$$v(fg)=v(f)g(p)+f(p)v(g)$$
를 만족하는 연산자로 정의한다. 국소좌표 $(x^1,\dots,x^n)$에서 기저는 $\left\{\left.\frac{\partial}{\partial x^1}\right|_p,\dots,\left.\frac{\partial}{\partial x^n}\right|_p\right\}$이므로 $\dim T_pM=n$이다. **접다발(Tangent Bundle)** $TM=\bigsqcup_{p\in M}T_pM$은 자연스럽게 $2n$차원 매끄러운 다양체가 된다. 매끄러운 사상 $F:M\to N$의 **밀기(Pushforward / 미분)** $F_*:T_pM\to T_{F(p)}N$는 $(F_*v)(g)=v(g\circ F)$로 정의된다.

**벡터장과 리 괄호(Lie Bracket).** 매끄러운 벡터장 $X,Y\in\mathfrak X(M)$의 **리 괄호** $[X,Y]\in\mathfrak X(M)$는
$$[X,Y](f)=X(Y(f))-Y(X(f))$$
로 정의한다. 국소좌표 $X=\sum_i X^i\partial_i$, $Y=\sum_j Y^j\partial_j$에서 2계 미분항이 상쇄되어
$$[X,Y]=\sum_{k=1}^n\sum_{i=1}^n\left(X^i\frac{\partial Y^k}{\partial x^i}-Y^i\frac{\partial X^k}{\partial x^i}\right)\frac{\partial}{\partial x^k}$$
가 된다. $[X,Y]$는 쌍선형, 반대칭($[X,Y]=-[Y,X]$), **야코비 항등식** $[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$을 만족해 $\mathfrak X(M)$에 리 대수 구조를 준다.

**여접공간, 미분형식, 쐐기곱, 당김.** $T_pM$의 쌍대공간 $T_p^*M=(T_pM)^*$를 **여접공간**이라 하며 좌표기저는 $\{dx^1,\dots,dx^n\}$ ($dx^i(\partial_j)=\delta^i_j$)다. **$k$-차 미분형식($k$-form)** $\omega\in\Omega^k(M)$는 각 점 $p$에 교대 $k$-중선형형식 $\omega_p\in\Lambda^k(T_p^*M)$을 매끄럽게 대응시키는 단면이다:
$$\omega=\sum_{1\le i_1<\dots<i_k\le n}\omega_{i_1\dots i_k}\,dx^{i_1}\wedge\dots\wedge dx^{i_k}.$$
- **쐐기곱($\wedge$):** 결합적·쌍선형이며 **등급 가환성** $\alpha\wedge\beta=(-1)^{kl}\beta\wedge\alpha$ ($\alpha\in\Omega^k,\beta\in\Omega^l$)을 만족한다. 특히 $dx^i\wedge dx^i=0$.
- **당김(Pullback):** 매끄러운 사상 $F:M\to N$은 $F^*:\Omega^k(N)\to\Omega^k(M)$을 $(F^*\omega)_p(v_1,\dots,v_k)=\omega_{F(p)}(F_*v_1,\dots,F_*v_k)$로 유도하며 $F^*(\alpha\wedge\beta)=(F^*\alpha)\wedge(F^*\beta)$를 만족한다.

**외미분(Exterior Derivative).** 유일한 선형연산자 $d:\Omega^k(M)\to\Omega^{k+1}(M)$가 존재하여 다음을 만족한다:
1. $0$-형식(함수) $f$에 대해 $df(X)=X(f)$, 즉 $df=\sum_i\frac{\partial f}{\partial x^i}\,dx^i$,
2. **등급 라이프니츠 법칙:** $d(\alpha\wedge\beta)=d\alpha\wedge\beta+(-1)^k\alpha\wedge d\beta$ ($\alpha\in\Omega^k$),
3. **핵심 항등식 $d^2=d\circ d=0$**,
4. **당김과 가환:** $F^*(d\omega)=d(F^*\omega)$.

$d\omega=0$인 형식을 **닫힌 형식(Closed)**, $\omega=d\eta$인 형식을 **완전 형식(Exact)**이라 한다. $d^2=0$이므로 모든 완전 형식은 닫혀 있으며, 몫공간 $H^k_{\text{dR}}(M)=\ker d/\operatorname{im} d$를 **드 람 코호몰로지(de Rham Cohomology)**라 한다(Poincaré 보조정리: 축약가능 공간에서는 $k\ge 1$일 때 $H^k_{\text{dR}}=0$).

**일반화된 Stokes 정리.** 방향가능한 $n$차원 경계다양체 $M$ (경계 $\partial M$에는 바깥 법선 규약으로 유도된 방향 부여)과 콤팩트 지지를 갖는 $(n-1)$-형식 $\omega\in\Omega_c^{n-1}(M)$에 대해
$$\int_M d\omega=\int_{\partial M}\omega.$$

**리만 계량과 Levi-Civita 접속 개요.** 매끄러운 다양체 $M$의 각 $T_pM$에 매끄럽게 변하는 내적 $g_p$를 부여한 $(M,g)$를 **리만 다양체**라 한다. **리만 기하의 기본정리**에 의해 비틀림이 없고($\nabla_X Y-\nabla_Y X=[X,Y]$) 계량과 호환되는($X\langle Y,Z\rangle=\langle\nabla_X Y,Z\rangle+\langle Y,\nabla_X Z\rangle$) 유일한 공변미분(**Levi-Civita 접속** $\nabla$)이 존재하며, 리만 곡률 텐서는 $R(X,Y)Z=\nabla_X\nabla_Y Z-\nabla_Y\nabla_X Z-\nabla_{[X,Y]}Z$로 정의된다.
`,
    proofs: [
      {
        title: M`리 괄호 $[X,Y]$의 미분연산자성과 야코비 항등식`,
        statement: M`매끄러운 벡터장 $X,Y,Z\in\mathfrak X(M)$에 대해 $[X,Y]=XY-YX$는 1계 미분연산자(벡터장)이며, 야코비 항등식 $[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$을 만족한다.`,
        proof: M`
**1단계 (라이프니츠 법칙):** 임의의 $f,g\in C^\infty(M)$에 대해
$$X(Y(fg))=X\big(Y(f)g+fY(g)\big)=X(Y(f))g+Y(f)X(g)+X(f)Y(g)+fX(Y(g)).$$
$X$와 $Y$를 맞바꾸면
$$Y(X(fg))=Y(X(f))g+X(f)Y(g)+Y(f)X(g)+fY(X(g)).$$
두 식을 빼면 교차항 $Y(f)X(g)+X(f)Y(g)$가 정확히 상쇄되어
$$[X,Y](fg)=\big(X(Y(f))-Y(X(f))\big)g+f\big(X(Y(g))-Y(X(g))\big)=([X,Y]f)g+f([X,Y]g).$$
선형성은 자명하므로 $[X,Y]$는 매끄러운 벡터장이다.

**2단계 (야코비 항등식):** 임의의 $f\in C^\infty(M)$에 대해 전개하면
$$[X,[Y,Z]]f=X(Y(Zf))-X(Z(Yf))-Y(Z(Xf))+Z(Y(Xf)),$$
$$[Y,[Z,X]]f=Y(Z(Xf))-Y(X(Zf))-Z(X(Yf))+X(Z(Yf)),$$
$$[Z,[X,Y]]f=Z(X(Yf))-Z(Y(Xf))-X(Y(Zf))+Y(X(Zf)).$$
세 식의 $12$개 항이 모두 반대 부호로 $6$쌍씩 완벽히 상쇄되어 합은 $0$이다.`,
      },
      {
        title: M`외미분의 기본 성질 $d^2=0$`,
        statement: M`임의의 미분형식 $\omega\in\Omega^k(M)$에 대해 $d(d\omega)=0$이다.`,
        proof: M`
선형성에 의해 국소좌표 차트 위에서 단일 항 $\omega=f\,dx^I$ ($I=(i_1,\dots,i_k)$, $dx^I=dx^{i_1}\wedge\dots\wedge dx^{i_k}$)에 대해 보이면 충분하다.
외미분의 좌표 정의에 의해
$$d\omega=df\wedge dx^I=\sum_{j=1}^n\frac{\partial f}{\partial x^j}\,dx^j\wedge dx^I.$$
다시 $d$를 적용하면
$$d(d\omega)=\sum_{j=1}^n d\left(\frac{\partial f}{\partial x^j}\right)\wedge dx^j\wedge dx^I=\sum_{j=1}^n\sum_{l=1}^n\frac{\partial^2 f}{\partial x^l\partial x^j}\,dx^l\wedge dx^j\wedge dx^I.$$
$j=l$인 항은 $dx^j\wedge dx^j=0$이므로 사라진다. $j<l$인 쌍을 묶으면 매끄러운 함수의 혼합편미분 대칭성 $\frac{\partial^2 f}{\partial x^l\partial x^j}=\frac{\partial^2 f}{\partial x^j\partial x^l}$과 쐐기곱의 반대칭성 $dx^j\wedge dx^l=-dx^l\wedge dx^j$에 의해
$$\sum_{1\le j<l\le n}\left(\frac{\partial^2 f}{\partial x^l\partial x^j}-\frac{\partial^2 f}{\partial x^j\partial x^l}\right)dx^l\wedge dx^j\wedge dx^I=0.$$
따라서 모든 미분형식 $\omega$에 대해 $d^2\omega=0$이다.`,
      },
      {
        title: '일반화된 Stokes 정리의 반공간 증명과 단위분할 확장',
        statement: M`방향가능한 $n$차원 경계다양체 $M$과 콤팩트 지지 $(n-1)$-형식 $\omega\in\Omega_c^{n-1}(M)$에 대해 $\displaystyle\int_M d\omega=\int_{\partial M}\omega$이다.`,
        proof: M`
**1단계 (반공간 $\mathbb H^n=\{(x^1,\dots,x^n):x^n\ge 0\}$):** $\omega$가 $\mathbb H^n$ 위의 콤팩트 지지 $(n-1)$-형식이라 하고, $dx^i$가 빠진 기저로
$$\omega=\sum_{i=1}^n f_i(x)\,dx^1\wedge\dots\wedge\widehat{dx^i}\wedge\dots\wedge dx^n$$
라 쓰자(모든 $f_i$는 충분히 큰 상자 $[-R,R]^{n-1}\times[0,R]$ 밖에서 $0$). 외미분을 계산하면 $dx^i$를 $i$번째 자리로 옮길 때 부호 $(-1)^{i-1}$이 붙으므로
$$d\omega=\left(\sum_{i=1}^n(-1)^{i-1}\frac{\partial f_i}{\partial x^i}\right)dx^1\wedge\dots\wedge dx^n.$$
푸비니 정리와 1차원 미적분학의 기본정리를 적용하자. $i=1,\dots,n-1$에 대해서는 $x^i=\pm R$에서 $f_i=0$이므로
$$\int_{-R}^R\frac{\partial f_i}{\partial x^i}\,dx^i=f_i\Big|_{x^i=-R}^{x^i=R}=0.$$
유일하게 남는 항은 $i=n$이며 $x^n=R$에서 $f_n=0$이므로
$$\int_{\mathbb H^n}d\omega=(-1)^{n-1}\int_{\mathbb R^{n-1}}\left(\int_0^R\frac{\partial f_n}{\partial x^n}\,dx^n\right)dx^1\cdots dx^{n-1}=(-1)^n\int_{\mathbb R^{n-1}}f_n(x^1,\dots,x^{n-1},0)\,dx^1\cdots dx^{n-1}.$$
한편 경계 $\partial\mathbb H^n=\{x^n=0\}$의 바깥 법벡터는 $-\partial_n$이므로, 바깥 법선 유도 방향은 $(-1)^n\,dx^1\wedge\dots\wedge dx^{n-1}$이다(바깥 법선 $-\partial_n$을 맨 앞에 넣었을 때 $(-\partial_n)\wedge((-1)^n\partial_1\wedge\dots\wedge\partial_{n-1})=\partial_1\wedge\dots\wedge\partial_n$). 또한 $\partial\mathbb H^n$에서 $dx^n=0$이므로 $i<n$ 항은 모두 사라지고
$$\int_{\partial\mathbb H^n}\omega=(-1)^n\int_{\mathbb R^{n-1}}f_n(x^1,\dots,x^{n-1},0)\,dx^1\cdots dx^{n-1}=\int_{\mathbb H^n}d\omega.$$
(경계와 만나지 않는 내부 차트 $\mathbb R^n$에서는 $i=n$ 항도 $0$이므로 $\int_{\mathbb R^n}d\omega=0$이다.)

**2단계 (단위분할로 일반 다양체 $M$ 확장):** $\operatorname{supp}\omega$를 유한 개의 양의 방향 차트 $\{U_\alpha\}$로 덮고 이에 종속된 매끄러운 단위분할 $\{\rho_\alpha\}$ ($\sum_\alpha\rho_\alpha=1$)를 잡자. $\omega_\alpha=\rho_\alpha\omega$는 각 차트 안에 콤팩트 지지를 가지므로 1단계와 외미분의 당김 가환성에 의해 $\int_M d\omega_\alpha=\int_{\partial M}\omega_\alpha$다. 모든 $\alpha$에 대해 합하면 $\sum_\alpha\omega_\alpha=\omega$이므로 $\int_M d\omega=\int_{\partial M}\omega$를 얻는다.`,
      },
      {
        title: '리만 기하의 기본정리 (Levi-Civita 접속의 유일성과 Koszul 공식)',
        statement: M`리만 다양체 $(M,g)$ 위에 비틀림이 없고($\nabla_X Y-\nabla_Y X=[X,Y]$) 계량과 호환되는($X\langle Y,Z\rangle=\langle\nabla_X Y,Z\rangle+\langle Y,\nabla_X Z\rangle$) 아핀 접속 $\nabla$는 유일하게 존재한다.`,
        proof: M`
그러한 접속 $\nabla$가 존재한다고 가정하자. 임의의 벡터장 $X,Y,Z\in\mathfrak X(M)$에 대해 계량 호환 조건을 순환적으로 세 번 쓰면
$$(1)\quad X\langle Y,Z\rangle=\langle\nabla_X Y,Z\rangle+\langle Y,\nabla_X Z\rangle,$$
$$(2)\quad Y\langle Z,X\rangle=\langle\nabla_Y Z,X\rangle+\langle Z,\nabla_Y X\rangle,$$
$$(3)\quad Z\langle X,Y\rangle=\langle\nabla_Z X,Y\rangle+\langle X,\nabla_Z Y\rangle.$$
$(1)+(2)-(3)$을 계산하고 내적의 대칭성으로 묶으면
$$\begin{aligned}
X\langle Y,Z\rangle+Y\langle Z,X\rangle-Z\langle X,Y\rangle&=\langle\nabla_X Y+\nabla_Y X,Z\rangle+\langle\nabla_X Z-\nabla_Z X,Y\rangle+\langle\nabla_Y Z-\nabla_Z Y,X\rangle.
\end{aligned}$$
비틀림 없음 조건 $\nabla_U V-\nabla_V U=[U,V]$를 이용하면 $\nabla_Y X=\nabla_X Y-[X,Y]$, $\nabla_X Z-\nabla_Z X=[X,Z]$, $\nabla_Y Z-\nabla_Z Y=[Y,Z]$이므로 정리해 **Koszul 공식**을 얻는다:
$$2\langle\nabla_X Y,Z\rangle=X\langle Y,Z\rangle+Y\langle Z,X\rangle-Z\langle X,Y\rangle+\langle[X,Y],Z\rangle-\langle[X,Z],Y\rangle-\langle[Y,Z],X\rangle.$$
우변은 접속 $\nabla$에 전혀 의존하지 않고 오직 계량 $g$와 리 괄호만으로 결정된다. 내적 $g$가 비퇴화이므로 모든 $Z$에 대해 $\langle\nabla_X Y,Z\rangle$가 결정되면 $\nabla_X Y$가 **유일하게** 결정된다. (역으로 Koszul 공식의 우변이 $Z$에 대해 $C^\infty(M)$-선형임을 확인하면 리스 표현정리로 $\nabla_X Y$의 존재성과 접속 공리들도 바로 검증된다.)`,
      },
    ],
    examples: [
      {
        title: M`실사영공간 $\mathbb R P^n$의 매끄러운 다양체 구조`,
        problem: M`$\mathbb R^{n+1}\setminus\{\mathbf 0\}$에서 원점을 지나는 직선들의 집합 $\mathbb R P^n=(\mathbb R^{n+1}\setminus\{\mathbf 0\})/\sim$ ($\mathbf x\sim\lambda\mathbf x$, $\lambda\ne 0$)의 표준 아틀라스를 구성하고 좌표변환이 $C^\infty$임을 확인하여라.`,
        solution: M`
동치류를 동차좌표 $[x^0:x^1:\dots:x^n]$으로 쓰자. 각 $i=0,1,\dots,n$에 대해 열린집합 $U_i=\{[x^0:\dots:x^n]\in\mathbb R P^n:x^i\ne 0\}$과 차트 $\varphi_i:U_i\to\mathbb R^n$을
$$\varphi_i([x^0:\dots:x^n])=\left(\frac{x^0}{x^i},\dots,\widehat{\frac{x^i}{x^i}},\dots,\frac{x^n}{x^i}\right)$$
로 정의한다($i$번째 성분 생략). $\varphi_i^{-1}(y^1,\dots,y^n)=[y^1:\dots:y^i:1:y^{i+1}:\dots:y^n]$이므로 각 $\varphi_i$는 위상동형사상이고 $\{U_0,\dots,U_n\}$은 $\mathbb R P^n$을 덮는다.
$i<j$일 때 겹치는 영역 $\varphi_i(U_i\cap U_j)=\{y\in\mathbb R^n:y^j\ne 0\}$ 위에서 좌표변환은
$$(\varphi_j\circ\varphi_i^{-1})(y^1,\dots,y^n)=\left(\frac{y^1}{y^j},\dots,\frac{y^i}{y^j},\frac{1}{y^j},\frac{y^{i+1}}{y^j},\dots,\widehat{\frac{y^j}{y^j}},\dots,\frac{y^n}{y^j}\right).$$
분모 $y^j\ne 0$인 유리함수이므로 명백히 $C^\infty$다. 따라서 $\mathbb R P^n$은 콤팩트 $n$차원 매끄러운 다양체다.`,
      },
      {
        title: M`$\mathbb R^3$의 외미분 $d$와 벡터해석 ($\operatorname{grad}, \operatorname{curl}, \operatorname{div}$)의 통합`,
        problem: M`$\mathbb R^3$에서 $0,1,2,3$-형식에 외미분 $d$를 적용할 때 각각 기울기($\operatorname{grad}$), 회전($\operatorname{curl}$), 발산($\operatorname{div}$)이 나타남을 보이고, $d^2=0$의 의미를 해석하여라.`,
        solution: M`
1. **$0$-형식 $f\in\Omega^0(\mathbb R^3)$:**
   $$df=\frac{\partial f}{\partial x}\,dx+\frac{\partial f}{\partial y}\,dy+\frac{\partial f}{\partial z}\,dz\quad\longleftrightarrow\quad \nabla f=\operatorname{grad}f.$$
2. **$1$-형식 $\alpha=P\,dx+Q\,dy+R\,dz\in\Omega^1(\mathbb R^3)$:**
   $$\begin{aligned}
   d\alpha&=\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\wedge dy+\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)dy\wedge dz+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)dz\wedge dx\\
   &\longleftrightarrow\quad \operatorname{curl}(P,Q,R)=\left(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\right).
   \end{aligned}$$
3. **$2$-형식 $\beta=A\,dy\wedge dz+B\,dz\wedge dx+C\,dx\wedge dy\in\Omega^2(\mathbb R^3)$:**
   $$d\beta=\left(\frac{\partial A}{\partial x}+\frac{\partial B}{\partial y}+\frac{\partial C}{\partial z}\right)dx\wedge dy\wedge dz\quad\longleftrightarrow\quad \operatorname{div}(A,B,C).$$

따라서 $d(df)=0$은 $\operatorname{curl}(\operatorname{grad}f)=\mathbf 0$, $d(d\alpha)=0$은 $\operatorname{div}(\operatorname{curl}\mathbf F)=0$이라는 벡터해석의 두 핵심 항등식을 하나의 원리 $d^2=0$으로 통합한다.`,
      },
      {
        title: '구멍 뚫린 평면의 닫혔지만 완전하지 않은 1-형식',
        problem: M`$M=\mathbb R^2\setminus\{(0,0)\}$ 위의 1-형식 $\omega=\dfrac{-y\,dx+x\,dy}{x^2+y^2}$가 닫혀 있음($d\omega=0$)을 보이고, 단위원 적분을 통해 완전 형식($\omega=df$)이 될 수 없음을 증명하여라.`,
        solution: M`
$P=\frac{-y}{x^2+y^2}$, $Q=\frac{x}{x^2+y^2}$라 두고 외미분을 계산하면
$$\frac{\partial Q}{\partial x}=\frac{(x^2+y^2)-x(2x)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2},\qquad \frac{\partial P}{\partial y}=\frac{-(x^2+y^2)-(-y)(2y)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}.$$
따라서 $d\omega=(Q_x-P_y)\,dx\wedge dy=0$, 즉 $\omega$는 닫힌 1-형식이다(국소적으로는 극좌표 각도 $d\theta$).

이제 반시계 방향 단위원 $C:\gamma(t)=(\cos t,\sin t)$ ($t\in[0,2\pi]$) 위에서 적분하면
$$\gamma^*\omega=\frac{-\sin t(-\sin t\,dt)+\cos t(\cos t\,dt)}{1}=dt\implies \int_C\omega=\int_0^{2\pi}dt=2\pi\ne 0.$$
만약 $\omega=df$인 전역 함수 $f\in C^\infty(M)$가 존재한다면 Stokes 정리($\partial C=\varnothing$)에 의해 $\int_C\omega=\int_C df=f(\gamma(2\pi))-f(\gamma(0))=0$이어야 하므로 모순이다!
즉 $[\omega]\ne 0\in H^1_{\text{dR}}(\mathbb R^2\setminus\{(0,0)\})$이며, 미분형식이 공간의 구멍(위상)을 감지한다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`미분형식의 쐐기곱과 외미분 계산`,
        problem: M`$\mathbb R^3$ 위의 미분형식 $\alpha=x\,dx+y\,dy+z\,dz$와 $\beta=y\,dx\wedge dz-x\,dy\wedge dz$에 대해 $\alpha\wedge\beta$, $d\alpha$, $d\beta$를 계산하여라.`,
        answer: M`$\alpha\wedge\beta=-(x^2+y^2)\,dx\wedge dy\wedge dz$, $d\alpha=0$, $d\beta=-2\,dx\wedge dy\wedge dz$`,
        solution: M`
같은 $1$-형식의 쐐기곱은 $0$이므로
$$\begin{aligned}
\alpha\wedge\beta&=(x\,dx+y\,dy+z\,dz)\wedge(y\,dx\wedge dz-x\,dy\wedge dz)\\
&=x(-x)\,dx\wedge dy\wedge dz+y(y)\,dy\wedge dx\wedge dz\\
&=(-x^2-y^2)\,dx\wedge dy\wedge dz=-(x^2+y^2)\,dx\wedge dy\wedge dz.
\end{aligned}$$
외미분을 계산하면:
- $d\alpha=dx\wedge dx+dy\wedge dy+dz\wedge dz=0$ (실제로 $\alpha=d(\frac12(x^2+y^2+z^2))$).
- $d\beta=dy\wedge dx\wedge dz-dx\wedge dy\wedge dz=-dx\wedge dy\wedge dz-dx\wedge dy\wedge dz=-2\,dx\wedge dy\wedge dz$.`,
      },
      {
        difficulty: 1,
        title: M`미분형식의 당김(Pullback) 계산`,
        problem: M`매끄러운 사상 $F:\mathbb R^2\to\mathbb R^3$, $F(u,v)=(u\cos v,u\sin v,v)$와 $\mathbb R^3$의 2-형식 $\omega=x\,dy\wedge dz+z\,dx\wedge dy$에 대해 당김 $F^*\omega$를 구하여라.`,
        answer: M`$F^*\omega=u(\cos v\sin v+v)\,du\wedge dv$`,
        solution: M`
$x=u\cos v,\; y=u\sin v,\; z=v$를 대입하고 각 1-형식을 당기면
$$F^*dx=\cos v\,du-u\sin v\,dv,\qquad F^*dy=\sin v\,du+u\cos v\,dv,\qquad F^*dz=dv.$$
따라서 쐐기곱을 계산하면 ($du\wedge du=dv\wedge dv=0$, $dv\wedge du=-du\wedge dv$)
$$F^*(dy\wedge dz)=(\sin v\,du+u\cos v\,dv)\wedge dv=\sin v\,du\wedge dv,$$
$$F^*(dx\wedge dy)=(\cos v\,du-u\sin v\,dv)\wedge(\sin v\,du+u\cos v\,dv)=(u\cos^2 v+u\sin^2 v)\,du\wedge dv=u\,du\wedge dv.$$
계수 함수를 합성해 합하면
$$F^*\omega=(u\cos v)(\sin v\,du\wedge dv)+v(u\,du\wedge dv)=u(\cos v\sin v+v)\,du\wedge dv.$$`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`구면 $S^n$의 입체사영 아틀라스`,
        problem: M`단위구면 $S^n=\{(x^1,\dots,x^{n+1})\in\mathbb R^{n+1}:\sum_{i=1}^{n+1}(x^i)^2=1\}$에서 북극 $N=(0,\dots,0,1)$과 남극 $S=(0,\dots,0,-1)$을 각각 뺀 열린집합 $U_N=S^n\setminus\{N\}$, $U_S=S^n\setminus\{S\}$ 위의 입체사영 $\varphi_N(x)=\dfrac{(x^1,\dots,x^n)}{1-x^{n+1}}$, $\varphi_S(x)=\dfrac{(x^1,\dots,x^n)}{1+x^{n+1}}$이 $S^n$에 매끄러운 다양체 구조를 줌을 좌표변환을 직접 구해 증명하여라.`,
        solution: M`
$y=(y^1,\dots,y^n)=\varphi_N(x)$라 두면 $\|y\|^2=\frac{1-(x^{n+1})^2}{(1-x^{n+1})^2}=\frac{1+x^{n+1}}{1-x^{n+1}}$이므로 역함수는
$$\varphi_N^{-1}(y)=\frac{1}{\|y\|^2+1}\big(2y,\;\|y\|^2-1\big).$$
$x\in U_N\cap U_S$는 $y\ne\mathbf 0$에 대응한다. 좌표변환 $\varphi_S\circ\varphi_N^{-1}:\mathbb R^n\setminus\{\mathbf 0\}\to\mathbb R^n\setminus\{\mathbf 0\}$을 계산하면
$$1+x^{n+1}=1+\frac{\|y\|^2-1}{\|y\|^2+1}=\frac{2\|y\|^2}{\|y\|^2+1}$$
이므로
$$(\varphi_S\circ\varphi_N^{-1})(y)=\frac{\frac{2y}{\|y\|^2+1}}{\frac{2\|y\|^2}{\|y\|^2+1}}=\frac{y}{\|y\|^2}.$$
$y\ne\mathbf 0$에서 $\|y\|^2=\sum(y^i)^2>0$이므로 반전사상 $y\mapsto y/\|y\|^2$는 명백히 $C^\infty$이며 자기 자신이 역함수다. 대칭적으로 $\varphi_N\circ\varphi_S^{-1}(z)=z/\|z\|^2$도 $C^\infty$이므로 $\{(U_N,\varphi_N),(U_S,\varphi_S)\}$는 $S^n$의 매끄러운 아틀라스를 이룬다.`,
      },
      {
        difficulty: 2,
        title: M`회전 벡터장과 확대 벡터장의 리 괄호`,
        problem: M`$\mathbb R^2$의 두 벡터장 $X=-y\dfrac{\partial}{\partial x}+x\dfrac{\partial}{\partial y}$ (회전 생성자)와 $Y=x\dfrac{\partial}{\partial x}+y\dfrac{\partial}{\partial y}$ (방사 확대 생성자)의 리 괄호 $[X,Y]$를 계산하고 그 기하적 의미를 설명하여라.`,
        answer: M`$[X,Y]=0$ (회전 흐름과 확대 흐름이 서로 가환함)`,
        solution: M`
좌표공식 $[X,Y]^k=\sum_i(X^i\partial_i Y^k-Y^i\partial_i X^k)$에 $X^1=-y, X^2=x$, $Y^1=x, Y^2=y$를 대입하면
$$[X,Y]^1=(-y\partial_x+x\partial_y)(x)-(x\partial_x+y\partial_y)(-y)=(-y)-(-y)=0,$$
$$[X,Y]^2=(-y\partial_x+x\partial_y)(y)-(x\partial_x+y\partial_y)(x)=x-x=0.$$
따라서 $[X,Y]=0$이다. 기하적으로 $X$의 흐름은 원점 중심 회전 $R_\theta$, $Y$의 흐름은 원점 중심 확대 $e^t I$인데, 회전과 확대는 순서에 상관없이 가환($R_\theta(e^t\mathbf x)=e^t R_\theta(\mathbf x)$)하기 때문에 리 괄호가 정확히 $0$이 된다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`미분연산자(접벡터)의 기본 성질`,
        problem: M`접벡터 $v\in T_pM$이 $C^\infty(M)\to\mathbb R$ 선형 미분연산자일 때, 다음을 증명하여라. (1) 임의의 상수함수 $c$에 대해 $v(c)=0$. (2) $f(p)=g(p)=0$이면 $v(fg)=0$. (3) $f$가 $p$의 어떤 열린근방에서 $0$이면 $v(f)=0$ (국소성).`,
        hint: M`(1) $1=1\cdot 1$에 라이프니츠 법칙을 쓰고, (3)에는 $p$에서 $1$이고 근방 밖에서 $0$인 매끄러운 턱함수(Bump function) $\psi$를 곱하자.`,
        solution: M`
(1) 상수함수 $1$에 대해 $v(1)=v(1\cdot 1)=v(1)\cdot 1+1\cdot v(1)=2v(1)$이므로 $v(1)=0$. 선형성에 의해 임의의 상수 $c$에 대해 $v(c)=c\,v(1)=0$.

(2) $f(p)=g(p)=0$이면 라이프니츠 법칙에 의해
$$v(fg)=v(f)g(p)+f(p)v(g)=v(f)\cdot 0+0\cdot v(g)=0.$$

(3) $f$가 열린근방 $U\ni p$에서 $0$이라 하자. 매끄러운 턱함수 $\psi\in C^\infty(M)$를 잡아 $\psi(p)=1$이고 $\operatorname{supp}\psi\subset U$가 되게 하자. 그러면 모든 $x\in M$에서 $f(x)\psi(x)=0$이다($U$ 안에서는 $f=0$, 밖에서는 $\psi=0$).
따라서 $0=v(f\psi)=v(f)\psi(p)+f(p)v(\psi)=v(f)\cdot 1+0\cdot v(\psi)=v(f)$. 즉 접벡터의 작용은 $p$의 아무리 작은 근방 위 함수값에만 의존한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`당김과 외미분의 가환성 $F^*(d\omega)=d(F^*\omega)$`,
        problem: M`매끄러운 사상 $F:M\to N$과 임의의 미분형식 $\omega\in\Omega^k(N)$에 대해 $F^*(d\omega)=d(F^*\omega)$임을 증명하여라.`,
        solution: M`
**1단계 ($0$-형식 $f\in C^\infty(N)$):** 임의의 $p\in M$과 $v\in T_pM$에 대해
$$(F^*(df))_p(v)=(df)_{F(p)}(F_*v)=(F_*v)(f)=v(f\circ F)=v(F^*f)=(d(F^*f))_p(v).$$
따라서 $F^*(df)=d(F^*f)$다.

**2단계 (일반 $k$-형식):** 선형성과 국소성에 의해 $\omega=f\,dy^{i_1}\wedge\dots\wedge dy^{i_k}$ 꼴에 대해 증명하면 충분하다. $F^*$가 쐐기곱을 보존하고 1단계에서 $F^*(dy^i)=d(F^*y^i)$임을 이용하면
$$\begin{aligned}
F^*(d\omega)&=F^*(df\wedge dy^{i_1}\wedge\dots\wedge dy^{i_k})=F^*(df)\wedge F^*(dy^{i_1})\wedge\dots\wedge F^*(dy^{i_k})\\
&=d(F^*f)\wedge d(F^*y^{i_1})\wedge\dots\wedge d(F^*y^{i_k}).
\end{aligned}$$
한편 $F^*\omega=(F^*f)\,d(F^*y^{i_1})\wedge\dots\wedge d(F^*y^{i_k})$에 외미분 $d$를 적용하면 등급 라이프니츠 법칙과 $d^2(F^*y^{i_r})=0$에 의해
$$d(F^*\omega)=d(F^*f)\wedge d(F^*y^{i_1})\wedge\dots\wedge d(F^*y^{i_k})=F^*(d\omega).$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`일반화된 Stokes 정리에서 그린 정리와 가우스 발산 정리 유도`,
        problem: M`일반화된 Stokes 정리 $\displaystyle\int_M d\omega=\int_{\partial M}\omega$에 적절한 미분형식 $\omega$를 대입해 (1) $\mathbb R^2$의 그린 정리와 (2) $\mathbb R^3$의 가우스 발산 정리를 유도하여라.`,
        solution: M`
(1) **그린 정리:** $\mathbb R^2$의 유계 매끄러운 영역 $D$와 1-형식 $\omega=P\,dx+Q\,dy$를 잡자.
외미분은 $d\omega=\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\wedge dy$이다.
일반화된 Stokes 정리에 대입하면
$$\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy=\int_D d\omega=\int_{\partial D}\omega=\oint_{\partial D}(P\,dx+Q\,dy).$$

(2) **가우스 발산 정리:** $\mathbb R^3$의 유계 매끄러운 영역 $\Omega$와 벡터장 $\mathbf F=(F_1,F_2,F_3)$에 대응하는 2-형식
$$\omega=F_1\,dy\wedge dz+F_2\,dz\wedge dx+F_3\,dx\wedge dy$$
를 잡자. 외미분은 $d\omega=(\operatorname{div}\mathbf F)\,dx\wedge dy\wedge dz$다.
경계 $\partial\Omega$에서 바깥 단위법벡터 $\mathbf n=(n_1,n_2,n_3)$와 면적요소 $dS$에 대해 $dy\wedge dz=n_1\,dS$, $dz\wedge dx=n_2\,dS$, $dx\wedge dy=n_3\,dS$이므로 $\omega|_{\partial\Omega}=(\mathbf F\cdot\mathbf n)\,dS$다.
따라서 $\int_\Omega d\omega=\int_{\partial\Omega}\omega$는 곧
$$\iiint_\Omega(\operatorname{div}\mathbf F)\,dV=\iint_{\partial\Omega}(\mathbf F\cdot\mathbf n)\,dS$$
이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`리 군 $SO(3)$의 접공간 $\mathfrak{so}(3)$와 반대칭 행렬`,
        problem: M`회전군 $SO(3)=\{A\in M_{3\times 3}(\mathbb R):A^TA=I,\;\det A=1\}$의 항등원 $I$에서의 접공간 $T_I SO(3)=\mathfrak{so}(3)$이 $3\times 3$ 반대칭 행렬들의 공간 $\{X:X^T+X=0\}$과 일치함을 보이고, 임의의 $X,Y\in\mathfrak{so}(3)$에 대해 행렬 교환자 $[X,Y]=XY-YX$가 다시 $\mathfrak{so}(3)$에 속함을 증명하여라.`,
        solution: M`
$SO(3)$ 위에서 $I$를 지나는 임의의 매끄러운 곡선 $A(t)$ ($A(0)=I, A'(0)=X$)에 대해 $A(t)^TA(t)=I$를 $t=0$에서 미분하면
$$A'(0)^TA(0)+A(0)^TA'(0)=0\implies X^T+X=0.$$
따라서 $T_I SO(3)\subseteq\{X:X^T=-X\}$.
역으로 임의의 반대칭 행렬 $X$ ($X^T=-X$)에 대해 행렬지수곡선 $A(t)=e^{tX}$는 $A(0)=I, A'(0)=X$를 만족하고
$$A(t)^TA(t)=e^{tX^T}e^{tX}=e^{-tX}e^{tX}=I,\qquad \det(e^{tX})=e^{t\operatorname{tr}X}=e^0=1$$
이므로 $A(t)\in SO(3)$다. 따라서 $T_I SO(3)=\mathfrak{so}(3)=\{X\in M_{3\times 3}(\mathbb R):X^T=-X\}$ ($\dim=3$).

이제 $X^T=-X, Y^T=-Y$이면
$$[X,Y]^T=(XY-YX)^T=Y^TX^T-X^TY^T=(-Y)(-X)-(-X)(-Y)=YX-XY=-[X,Y].$$
따라서 $[X,Y]\in\mathfrak{so}(3)$이다(이 리 대수는 $\mathbb R^3$의 외적 대수와 동형이다).`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`1-형식 외미분의 좌표독립 공식 (Cartan 공식)`,
        problem: M`매끄러운 다양체 $M$ 위의 1-형식 $\omega\in\Omega^1(M)$과 두 벡터장 $X,Y\in\mathfrak X(M)$에 대해
$$d\omega(X,Y)=X(\omega(Y))-Y(\omega(X))-\omega([X,Y])$$
가 성립함을 증명하여라.`,
        hint: M`양변이 모두 $X,Y$에 대해 $C^\infty(M)$-선형임을 확인한 뒤 $\omega=f\,dg$와 좌표기저 $X=\partial_i, Y=\partial_j$에 대해 검증하자.`,
        solution: M`
먼저 우변 $T(X,Y)=X(\omega(Y))-Y(\omega(X))-\omega([X,Y])$가 $X,Y$에 대해 $C^\infty(M)$-선형임을 확인하자. 임의의 $h\in C^\infty(M)$에 대해 $[hX,Y]=h[X,Y]-Y(h)X$이므로
$$\begin{aligned}
T(hX,Y)&=hX(\omega(Y))-Y(h\omega(X))-\omega\big(h[X,Y]-Y(h)X\big)\\
&=hX(\omega(Y))-Y(h)\omega(X)-hY(\omega(X))-h\omega([X,Y])+Y(h)\omega(X)\\
&=h\,T(X,Y).
\end{aligned}$$
$T$는 반대칭($T(Y,X)=-T(X,Y)$)이므로 $Y$에 대해서도 $C^\infty(M)$-선형이다.
따라서 양변이 일치함을 보이려면 국소좌표에서 $\omega=f\,dg$ 꼴과 좌표기저 $X=\partial_i, Y=\partial_j$에 대해 확인하면 충분하다(이때 $[\partial_i,\partial_j]=0$).

- **좌변:** $d\omega=df\wedge dg$이므로 쐐기곱 정의에 의해
  $$(df\wedge dg)(\partial_i,\partial_j)=df(\partial_i)dg(\partial_j)-df(\partial_j)dg(\partial_i)=(\partial_i f)(\partial_j g)-(\partial_j f)(\partial_i g).$$
- **우변:** $\omega(\partial_j)=f\partial_j g$, $\omega(\partial_i)=f\partial_i g$, $[\partial_i,\partial_j]=0$이므로
  $$\partial_i(f\partial_j g)-\partial_j(f\partial_i g)-0=(\partial_i f)(\partial_j g)+f\partial_i\partial_j g-(\partial_j f)(\partial_i g)-f\partial_j\partial_i g=(\partial_i f)(\partial_j g)-(\partial_j f)(\partial_i g).$$
양변이 완벽히 일치하므로 공식이 증명되었다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`콤팩트 방향가능 다양체의 최상차 드 람 코호몰로지 $H^n_{\text{dR}}(M)\ne 0$`,
        problem: M`경계가 없는($\partial M=\varnothing$) 콤팩트 방향가능 $n$차원 다양체 $M$ 위에서 (1) 모든 완전 $n$-형식 $d\eta$의 적분은 $0$임을 보이고, (2) 이를 이용해 $M$ 위의 방향과 일치하는 부피형식 $\omega\in\Omega^n(M)$ (어디서도 $0$이 아님)은 완전 형식이 될 수 없으므로 $H^n_{\text{dR}}(M)\ne 0$임을 증명하여라.`,
        solution: M`
(1) $\eta\in\Omega^{n-1}(M)$이면 $M$이 콤팩트하므로 $\eta$는 자동으로 콤팩트 지지를 갖는다. 경계가 없으므로($\partial M=\varnothing$) 일반화된 Stokes 정리에 의해
$$\int_M d\eta=\int_{\partial M}\eta=0.$$

(2) $M$이 방향가능하므로 양의 방향 차트 덮개 $\{U_\alpha\}$와 단위분할 $\{\rho_\alpha\}$를 써서 각 차트의 양의 부피형식 $dx^1\wedge\dots\wedge dx^n$을 붙인 전역 $n$-형식 $\omega=\sum_\alpha\rho_\alpha\,dx_\alpha^1\wedge\dots\wedge dx_\alpha^n$을 만들면, 모든 점에서 양의 방향을 갖는 부피형식이 되어 $\int_M\omega>0$이다.
$\omega$는 $n$-형식이므로 $d\omega\in\Omega^{n+1}(M)=\{0\}$, 즉 닫혀 있다. 그러나 만약 $\omega=d\eta$라면 (1)에 의해 $\int_M\omega=0$이어야 하므로 $\int_M\omega>0$에 모순이다!
따라서 $[\omega]\ne 0\in H^n_{\text{dR}}(M)$이므로 $H^n_{\text{dR}}(M)\ne 0$이다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`Stokes 정리로 증명하는 Brouwer 수축 불가능성 정리`,
        problem: M`닫힌 단위공 $B^n=\{x\in\mathbb R^n:\|x\|\le 1\}$에서 그 경계 구면 $S^{n-1}=\partial B^n$으로 가는 매끄러운 **수축(Retraction)**(즉 $r:B^n\to S^{n-1}$이 매끄럽고 모든 $x\in S^{n-1}$에서 $r(x)=x$)이 존재하지 않음을 일반화된 Stokes 정리로 증명하여라.`,
        hint: M`$S^{n-1}$ 위의 부피형식 $\omega$를 $r$로 당겨 $B^n$ 위에서 $d(r^*\omega)$를 적분하자.`,
        solution: M`
매끄러운 수축 $r:B^n\to S^{n-1}$이 존재한다고 가정하자. 포함사상 $\iota:S^{n-1}\hookrightarrow B^n$에 대해 $r\circ\iota=\operatorname{id}_{S^{n-1}}$이다.
$S^{n-1}$은 경계 없는 콤팩트 방향가능 $(n-1)$-다양체이므로 문제 10과 같이 $\int_{S^{n-1}}\omega>0$인 $(n-1)$-부피형식 $\omega\in\Omega^{n-1}(S^{n-1})$이 존재한다.
$\omega$는 $(n-1)$-다양체 위의 최상차 형식이므로 $d\omega=0$이다.
이제 당김 $r^*\omega\in\Omega^{n-1}(B^n)$에 일반화된 Stokes 정리를 적용하자.
- **좌변:** 당김과 외미분의 가환성에 의해 $d(r^*\omega)=r^*(d\omega)=r^*(0)=0$이므로
  $$\int_{B^n}d(r^*\omega)=0.$$
- **우변:** 경계 제한 $\iota^*(r^*\omega)=(r\circ\iota)^*\omega=\operatorname{id}^*\omega=\omega$이므로
  $$\int_{\partial B^n}r^*\omega=\int_{S^{n-1}}\omega>0.$$
$0=\int_{B^n}d(r^*\omega)=\int_{\partial B^n}r^*\omega>0$으로 모순이다! 따라서 매끄러운 수축 $r:B^n\to S^{n-1}$은 존재하지 않는다(이로부터 연속 사상의 Brouwer 고정점 정리가 바로 따라 나온다).`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`리만 곡률 텐서의 텐서성과 2차원 단면곡률의 기저 독립성`,
        problem: M`리만 다양체 $(M,g)$의 Levi-Civita 접속 $\nabla$에 대해 리만 곡률 텐서 $R(X,Y)Z=\nabla_X\nabla_Y Z-\nabla_Y\nabla_X Z-\nabla_{[X,Y]}Z$가 (1) $X$와 $Z$에 대해 $C^\infty(M)$-선형임을 보이고, (2) 2차원 공간 $T_pM$에서 단면곡률 $K=\dfrac{\langle R(X,Y)Y,X\rangle}{\|X\|^2\|Y\|^2-\langle X,Y\rangle^2}$가 일차독립 기저 $\{X,Y\}$의 선택에 무관함을 증명하여라.`,
        solution: M`
(1) 임의의 $f\in C^\infty(M)$에 대해 접속 공리 $\nabla_{fX}U=f\nabla_X U$, $\nabla_U(fV)=U(f)V+f\nabla_U V$와 $[fX,Y]=f[X,Y]-Y(f)X$를 적용하자.
- **$X$에 대한 $C^\infty$-선형성:**
  $$\begin{aligned}
  R(fX,Y)Z&=\nabla_{fX}\nabla_Y Z-\nabla_Y(f\nabla_X Z)-\nabla_{f[X,Y]-Y(f)X}Z\\
  &=f\nabla_X\nabla_Y Z-Y(f)\nabla_X Z-f\nabla_Y\nabla_X Z-f\nabla_{[X,Y]}Z+Y(f)\nabla_X Z=fR(X,Y)Z.
  \end{aligned}$$
- **$Z$에 대한 $C^\infty$-선형성:**
  $$\begin{aligned}
  \nabla_X\nabla_Y(fZ)&=\nabla_X(Y(f)Z+f\nabla_Y Z)=X(Y(f))Z+Y(f)\nabla_X Z+X(f)\nabla_Y Z+f\nabla_X\nabla_Y Z,\\
  \nabla_Y\nabla_X(fZ)&=Y(X(f))Z+X(f)\nabla_Y Z+Y(f)\nabla_X Z+f\nabla_Y\nabla_X Z,\\
  \nabla_{[X,Y]}(fZ)&=[X,Y](f)Z+f\nabla_{[X,Y]}Z.
  \end{aligned}$$
  앞 식에서 뒤의 두 식을 빼면 $X(Y(f))-Y(X(f))-[X,Y](f)=0$이고 교차항도 모두 상쇄되어 $R(X,Y)(fZ)=fR(X,Y)Z$다. ($Y$에 대해서는 반대칭성으로 동일.)

(2) $T_pM$의 다른 기저 $\tilde X=aX+bY$, $\tilde Y=cX+dY$ ($\Delta=ad-bc\ne 0$)를 잡자.
$R$의 쌍선형성과 반대칭성($R(X,X)=R(Y,Y)=0$, $R(Y,X)=-R(X,Y)$, 그리고 $\langle R(U,V)W,W\rangle=0$이므로 $\langle R(U,V)W,Z\rangle$가 $(W,Z)$에서도 반대칭)을 쓰면
$$R(\tilde X,\tilde Y)=\Delta\,R(X,Y),\qquad \langle R(\tilde X,\tilde Y)\tilde Y,\tilde X\rangle=\Delta\langle R(X,Y)(cX+dY),aX+bY\rangle=\Delta^2\langle R(X,Y)Y,X\rangle.$$
한편 분모의 그람 행렬식(평행사변형 넓이 제곱) 역시
$$\|\tilde X\|^2\|\tilde Y\|^2-\langle\tilde X,\tilde Y\rangle^2=\Delta^2\big(\|X\|^2\|Y\|^2-\langle X,Y\rangle^2\big).$$
따라서 $\Delta^2>0$이 약분되어 단면곡률 $K$는 기저 선택에 완전히 무관하다(2차원 곡면에서는 정확히 가우스 곡률 $K$와 일치한다).`,
      },
    ],
  },
  ],
});
})();
