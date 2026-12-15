(function () {
const M = String.raw;
MATH.addTopics('u3', [
  // ------------------------------------------------------------------
  {
    id: 'u-ldu',
    title: '기본행렬, 블록행렬과 LDU 분해',
    summary: M`기본행렬과 가역성 동치조건, 블록행렬 곱과 슈어 여원소, $LU$·$LDU$·$PLU$ 분해, 4대 기본부분공간과 계수 성질, 론스키안 응용.`,
    easy: M`가우스 소거법은 행렬 곱셈으로 그대로 번역된다. 기본 행 연산 하나가 곧 **기본행렬** 하나를 왼쪽에 곱하는 일이다.

- 소거 과정을 한꺼번에 모으면 $A=LU$(행 교환이 필요하면 $PA=LU$)가 된다. 한 번 분해해 두면 우변 $\mathbf b$가 몇 번 바뀌어도 전진·후진 대입만으로 금방 푼다.
- 큰 행렬을 작은 조각으로 잘라 다루는 것이 **블록행렬**이고, 블록 소거에서 튀어나오는 나머지 대각 블록이 **슈어 여원소**다.
- $m\times n$ 행렬 하나에는 4개의 핵심 공간(행공간·열공간·영공간·좌영공간)이 짝을 이루며, 계수(rank) 하나로 네 차원이 전부 결정된다.
- 미분방정식의 해들이 일차독립인지 판정하는 **론스키안(Wronskian)**도 결국 함수로 만든 행렬이 가역인지 묻는 도구다.`,
    concept: M`
**기본행렬(Elementary Matrices).** 단위행렬 $I_n$에 기본 행 연산을 한 번 적용해 얻는 세 종류의 행렬:
- 행 교환 $E_{ij}$: $i,j$행을 교환 ($E_{ij}^{-1}=E_{ij}$, $\det=-1$).
- 상수배 $E_i(c)$ ($c\ne 0$): $i$행에 $c$를 곱함 ($E_i(c)^{-1}=E_i(c^{-1})$, $\det=c$).
- 행 덧셈 $E_{ij}(c)$ ($i\ne j$): $i$행에 $j$행의 $c$배를 더함 ($E_{ij}(c)^{-1}=E_{ij}(-c)$, $\det=1$).

$A$의 왼쪽에 기본행렬 $E$를 곱하면 $A$에 해당 행 연산을 적용한 것과 같고, 오른쪽에 곱하면 열 연산이 적용된다.

**가역성 동치조건(Invertible Matrix Theorem).** $A\in M_n(F)$에 대해 다음은 모두 동치다:
(1) $A$는 가역이다. (2) $A$는 기본행렬들의 곱이다. (3) $A$의 RREF가 $I_n$이다. (4) $\operatorname{rank}A=n$. (5) $\det A\ne 0$. (6) $A\mathbf x=\mathbf 0$의 해는 $\mathbf x=\mathbf 0$뿐이다. (7) 모든 $\mathbf b\in F^n$에 대해 $A\mathbf x=\mathbf b$가 유일한 해를 가진다.

**블록행렬과 슈어 여원소(Schur Complement).** 크기가 호환되는 블록분할에서는 블록을 원소처럼 취급해 행렬 곱셈을 수행할 수 있다. $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$에서 $A$가 가역이면 블록 가우스 소거로
$$\begin{pmatrix}I&0\\-CA^{-1}&I\end{pmatrix}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\begin{pmatrix}A&B\\0&D-CA^{-1}B\end{pmatrix}$$
을 얻는다. 여기서 $S=D-CA^{-1}B$를 $M$에서 $A$에 대한 **슈어 여원소**라 하며, $\det M=\det A\cdot\det(D-CA^{-1}B)$가 성립한다.

**$LU$·$LDU$·$PLU$ 분해.** $A\in M_n(F)$가 행 교환 없이 상삼각행렬 $U$로 소거되면(소거 연산이 모두 아래로 더하는 $E_{ij}(c)$, $i>j$뿐), 그 역행렬들의 곱 $L$은 대각성분이 모두 $1$인 단위하삼각행렬이 되어 $A=LU$를 얻는다.
- **존재성과 유일성**: 가역행렬 $A$가 $A=LU$ 분해를 가질 필요충분조건은 모든 선행 주부분행렬식 $\det A_k\ne 0$ ($k=1,\dots,n$)이며, 이때 $L,U$는 유일하다.
- **$LDU$ 분해**: $U$의 피벗(대각성분)들을 대각행렬 $D=\operatorname{diag}(d_1,\dots,d_n)$으로 뽑아내면 $A=LD\tilde U$ ($L$ 단위하삼각, $\tilde U$ 단위상삼각)가 유일하다. 특히 $A$가 대칭이면 $\tilde U=L^T$이므로 $A=LDL^T$.
- **$PLU$ 분해**: 임의의 행렬 $A$는 적당한 치환행렬(permutation matrix) $P$에 대해 $PA=LU$로 분해된다.

**4대 기본부분공간과 계수 성질.** $A\in M_{m\times n}(F)$, $r=\operatorname{rank}A$에 대해:
- 행공간 $\mathcal R(A^T)\subseteq F^n$ ($\dim=r$), 영공간 $\mathcal N(A)\subseteq F^n$ ($\dim=n-r$).
- 열공간 $\mathcal R(A)\subseteq F^m$ ($\dim=r$), 좌영공간 $\mathcal N(A^T)\subseteq F^m$ ($\dim=m-r$).
- 기본 행 연산은 행공간과 영공간을 보존하지만 열공간은 바꿀 수 있다(단, 열들 사이의 선형종속 관계는 보존).
- **행계수 $=$ 열계수**: $\operatorname{rank}A=\operatorname{rank}A^T$.
- 계수 부등식: $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$, $\operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B$, 실베스터 부등식 $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$ ($A\in M_{m\times n},B\in M_{n\times p}$).

**론스키안(Wronskian).** $f_1,\dots,f_n\in C^{n-1}(I)$에 대해
$$W(f_1,\dots,f_n)(x)=\det\begin{pmatrix}f_1(x)&f_2(x)&\cdots&f_n(x)\\f_1'(x)&f_2'(x)&\cdots&f_n'(x)\\\vdots&\vdots&\ddots&\vdots\\f_1^{(n-1)}(x)&f_2^{(n-1)}(x)&\cdots&f_n^{(n-1)}(x)\end{pmatrix}.$$
$c_1f_1+\cdots+c_nf_n\equiv 0$을 $n-1$번 미분하면 각 $x\in I$에서 론스키 행렬의 동차 연립방정식을 얻으므로, 어떤 $x_0\in I$에서 $W(x_0)\ne 0$이면 $f_1,\dots,f_n$은 $I$ 위에서 일차독립이다.
`,
    proofs: [
      {
        title: '가역행렬과 기본행렬의 곱',
        statement: M`$A\in M_n(F)$가 가역일 필요충분조건은 $A$가 기본행렬들의 곱으로 표현되는 것이다.`,
        proof: M`
($\Leftarrow$) 모든 기본행렬은 가역이고, 가역행렬들의 곱도 가역이므로 자명하다.

($\Rightarrow$) $A$를 기본 행 연산으로 RREF $R$로 바꾸면 기본행렬 $E_1,\dots,E_k$가 존재해 $E_k\cdots E_1A=R$이다. $A$와 각 $E_i$가 모두 가역이므로 $R$도 가역이다. 그런데 RREF인 정방행렬에 영행이 하나라도 있으면 $\det R=0$이 되어 가역성에 모순이므로, $R$은 모든 행에 피벗 $1$을 가져야 하고 따라서 $R=I_n$이다. 양변 왼쪽에 $E_1^{-1}\cdots E_k^{-1}$을 곱하면
$$A=E_1^{-1}\cdots E_k^{-1}.$$
기본행렬의 역행렬도 기본행렬이므로 $A$는 기본행렬들의 곱이다.`,
      },
      {
        title: '슈어 여원소와 블록행렬식 공식',
        statement: M`블록행렬 $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$에서 $A\in M_p(F)$가 가역이고 $D\in M_q(F)$일 때, $\det M=\det A\cdot\det(D-CA^{-1}B)$이다.`,
        proof: M`
블록 하삼각행렬 $L=\begin{pmatrix}I_p&0\\-CA^{-1}&I_q\end{pmatrix}$을 왼쪽에 곱하면
$$LM=\begin{pmatrix}I_p&0\\-CA^{-1}&I_q\end{pmatrix}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\begin{pmatrix}A&B\\0&D-CA^{-1}B\end{pmatrix}.$$
$L$은 대각성분이 모두 $1$인 하삼각행렬이므로 $\det L=1$이다. 또한 블록 상삼각행렬 $\begin{pmatrix}A&B\\0&S\end{pmatrix}$의 행렬식은 $\det A\cdot\det S$이다($A$와 $S$를 각각 기본 행 연산으로 상삼각화해 대각곱을 취하면 즉시 확인된다). 따라서 $\det M=\det(LM)=\det A\cdot\det(D-CA^{-1}B)$.`,
      },
      {
        title: M`$LDU$ 분해의 존재성과 유일성`,
        statement: M`가역행렬 $A\in M_n(F)$의 모든 선행 주부분행렬 $A_k$ ($1\le k\le n$)가 가역이면, 단위하삼각 $L$, 가역 대각 $D$, 단위상삼각 $U$가 유일하게 존재하여 $A=LDU$이다.`,
        proof: M`
**존재성**은 $n$에 대한 귀납법으로 보인다. $n=1$이면 $L=U=(1),\ D=A$로 자명하다. $n-1$에서 성립한다 가정하고 $A=\begin{pmatrix}A_{n-1}&\mathbf b\\\mathbf c^T&a_{nn}\end{pmatrix}$로 쓰면, $A_{n-1}=L_1D_1U_1$이 존재한다.
$$A=\begin{pmatrix}L_1&0\\\mathbf l^T&1\end{pmatrix}\begin{pmatrix}D_1&0\\0&d_n\end{pmatrix}\begin{pmatrix}U_1&\mathbf u\\0&1\end{pmatrix}=\begin{pmatrix}L_1D_1U_1&L_1D_1\mathbf u\\\mathbf l^TD_1U_1&\mathbf l^TD_1\mathbf u+d_n\end{pmatrix}$$
가 되도록 $\mathbf u=(L_1D_1)^{-1}\mathbf b$, $\mathbf l^T=\mathbf c^T(D_1U_1)^{-1}$, $d_n=a_{nn}-\mathbf l^TD_1\mathbf u$를 잡으면 된다($L_1,D_1,U_1$이 가역이므로 잘 정의된다). 또한 $\det A=(\det D_1)d_n\ne 0$이므로 $d_n\ne 0$.

**유일성**: $L_1D_1U_1=L_2D_2U_2$이면 $L_2^{-1}L_1D_1=D_2U_2U_1^{-1}$이다. 좌변은 하삼각(대각성분이 $D_1$), 우변은 상삼각(대각성분이 $D_2$)이므로 양변은 모두 대각행렬이어야 한다. 따라서 $D_1=D_2$이고, $L_2^{-1}L_1=I\Rightarrow L_1=L_2$, $U_2U_1^{-1}=I\Rightarrow U_1=U_2$.`,
      },
      {
        title: '행계수 = 열계수 정리',
        statement: M`임의의 행렬 $A\in M_{m\times n}(F)$에 대해 행공간의 차원과 열공간의 차원은 같다: $\dim\mathcal R(A^T)=\dim\mathcal R(A)$.`,
        proof: M`
$A$의 열공간 차원을 $c=\dim\mathcal R(A)$라 하고 열공간의 기저 $\mathbf c_1,\dots,\mathbf c_c\in F^m$을 열로 모아 $C\in M_{m\times c}$를 만든다. $A$의 각 열 $\mathbf a_j$는 $\mathbf c_1,\dots,\mathbf c_c$의 일차결합 $\mathbf a_j=\sum_{i=1}^c r_{ij}\mathbf c_i$이므로 $R=(r_{ij})\in M_{c\times n}$에 대해 $A=CR$이다.

이제 $A$의 각 행을 보면 $A$의 $k$번째 행은 $R$의 $c$개 행들의 일차결합(계수가 $C$의 $k$행)이다. 따라서 $\mathcal R(A^T)\subseteq\mathcal R(R^T)$이고, $\dim\mathcal R(A^T)\le\dim\mathcal R(R^T)\le c=\dim\mathcal R(A)$이다. 같은 논리를 $A^T$에 적용하면 $\dim\mathcal R(A)\le\dim\mathcal R(A^T)$이므로 두 차원은 같다.`,
      },
    ],
    examples: [
      {
        title: M`$LU$·$LDU$ 분해와 연립방정식 풀이`,
        problem: M`$A=\begin{pmatrix}2&1&1\\4&-6&0\\-2&7&2\end{pmatrix}$의 $LU$ 분해와 $LDU$ 분해를 구하고, 이를 이용해 $A\mathbf x=(5,-2,9)^T$를 풀어라.`,
        solution: M`
소거 단계마다 승수(multiplier)를 $L$에 기록한다.
- $R_2\leftarrow R_2-2R_1$ ($l_{21}=2$), $R_3\leftarrow R_3-(-1)R_1$ ($l_{31}=-1$):
$$\begin{pmatrix}2&1&1\\0&-8&-2\\0&8&3\end{pmatrix}.$$
- $R_3\leftarrow R_3-(-1)R_2$ ($l_{32}=-1$):
$$U=\begin{pmatrix}2&1&1\\0&-8&-2\\0&0&1\end{pmatrix},\qquad L=\begin{pmatrix}1&0&0\\2&1&0\\-1&-1&1\end{pmatrix}.$$
$U$의 피벗을 뽑아내면 $D=\operatorname{diag}(2,-8,1)$, $\tilde U=\begin{pmatrix}1&\frac12&\frac12\\0&1&\frac14\\0&0&1\end{pmatrix}$로 $A=LD\tilde U$.

이제 $L\mathbf y=(5,-2,9)^T$를 전진대입하면 $y_1=5$, $10+y_2=-2\Rightarrow y_2=-12$, $-5+12+y_3=9\Rightarrow y_3=2$.
$U\mathbf x=(5,-12,2)^T$를 후진대입하면 $x_3=2$, $-8x_2-4=-12\Rightarrow x_2=1$, $2x_1+1+2=5\Rightarrow x_1=1$. 따라서 $\mathbf x=(1,1,2)^T$.`,
      },
      {
        title: M`슈어 여원소로 $4\times 4$ 블록행렬식 구하기`,
        problem: M`$M=\begin{pmatrix}1&2&1&0\\0&1&2&1\\2&4&5&1\\1&2&3&4\end{pmatrix}$의 행렬식을 슈어 여원소를 이용해 구하여라.`,
        solution: M`
$2\times 2$ 블록 $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$, $C=\begin{pmatrix}2&4\\1&2\end{pmatrix}$, $D=\begin{pmatrix}5&1\\3&4\end{pmatrix}$로 나눈다.
$\det A=1$, $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$이므로
$$CA^{-1}=\begin{pmatrix}2&4\\1&2\end{pmatrix}\begin{pmatrix}1&-2\\0&1\end{pmatrix}=\begin{pmatrix}2&0\\1&0\end{pmatrix},\qquad CA^{-1}B=\begin{pmatrix}2&0\\1&0\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}2&0\\1&0\end{pmatrix}.$$
슈어 여원소는 $S=D-CA^{-1}B=\begin{pmatrix}3&1\\2&4\end{pmatrix}$이므로 $\det M=\det A\cdot\det S=1\cdot(12-2)=10$.`,
      },
      {
        title: '4대 기본부분공간과 론스키안 판정',
        problem: M`(1) $A=\begin{pmatrix}1&2&0&1\\2&4&1&3\\3&6&1&4\end{pmatrix}$의 4대 기본부분공간의 기저를 구하여라.
(2) 론스키안을 이용해 $e^x,\ xe^x,\ e^{2x}$가 $\mathbb R$에서 일차독립임을 보여라.`,
        solution: M`
(1) $R_2-2R_1$, $R_3-3R_1$, 이어서 $R_3-R_2$를 하면 RREF는 $R=\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}$ (계수 $r=2$).
- 행공간 $\mathcal R(A^T)$: $R$의 영 아닌 행 $\{(1,2,0,1),(0,0,1,1)\}$ (차원 $2$).
- 열공간 $\mathcal R(A)$: $A$의 피벗 열(1, 3열) $\{(1,2,3)^T,(0,1,1)^T\}$ (차원 $2$).
- 영공간 $\mathcal N(A)$: $x_1=-2x_2-x_4$, $x_3=-x_4$에서 $\{(-2,1,0,0)^T,(-1,0,-1,1)^T\}$ (차원 $2$).
- 좌영공간 $\mathcal N(A^T)$: $R_3=R_1+R_2$이므로 $(-1,-1,1)A=\mathbf 0$, 기저 $\{(-1,-1,1)^T\}$ (차원 $1$).

(2) 론스키안을 계산하면
$$W(x)=\det\begin{pmatrix}e^x&xe^x&e^{2x}\\e^x&(x+1)e^x&2e^{2x}\\e^x&(x+2)e^x&4e^{2x}\end{pmatrix}=e^{4x}\det\begin{pmatrix}1&x&1\\1&x+1&2\\1&x+2&4\end{pmatrix}=e^{4x}\det\begin{pmatrix}1&x&1\\0&1&1\\0&2&3\end{pmatrix}=e^{4x}\ne 0.$$
모든 $x$에서 $W(x)\ne 0$이므로 세 함수는 일차독립이다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기본행렬의 곱과 역행렬`,
        problem: M`$3\times 3$ 행렬에 먼저 "2행에 1행의 $-3$배를 더하고($E_1$)", 이어서 "2행과 3행을 교환하는($E_2$)" 연산을 나타내는 기본행렬 $E_1,E_2$와 합성행렬 $(E_2E_1)^{-1}$을 구하여라.`,
        answer: M`$E_1=\begin{pmatrix}1&0&0\\-3&1&0\\0&0&1\end{pmatrix},\ E_2=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix},\ (E_2E_1)^{-1}=\begin{pmatrix}1&0&0\\3&0&1\\0&1&0\end{pmatrix}$`,
        solution: M`
$E_1=E_{21}(-3)=\begin{pmatrix}1&0&0\\-3&1&0\\0&0&1\end{pmatrix}$, $E_2=E_{23}=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}$.
각각의 역행렬은 $E_1^{-1}=E_{21}(3)$, $E_2^{-1}=E_{23}$이므로
$$(E_2E_1)^{-1}=E_1^{-1}E_2^{-1}=\begin{pmatrix}1&0&0\\3&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}=\begin{pmatrix}1&0&0\\3&0&1\\0&1&0\end{pmatrix}.$$`,
      },
      {
        difficulty: 1,
        title: M`$PLU$ 분해 구하기`,
        problem: M`행렬 $A=\begin{pmatrix}0&2&1\\1&-2&-3\\-1&1&2\end{pmatrix}$의 $PA=LU$ 분해를 구하여라.`,
        answer: M`$P=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$, $L=\begin{pmatrix}1&0&0\\0&1&0\\-1&-\frac12&1\end{pmatrix}$, $U=\begin{pmatrix}1&-2&-3\\0&2&1\\0&0&-\frac12\end{pmatrix}$`,
        solution: M`
$(1,1)$ 성분이 $0$이므로 먼저 1행과 2행을 교환한다($P=E_{12}$):
$$PA=\begin{pmatrix}1&-2&-3\\0&2&1\\-1&1&2\end{pmatrix}.$$
$R_3\leftarrow R_3+R_1$ ($l_{31}=-1$)로 $(0,-1,-1)$, 이어서 $R_3\leftarrow R_3+\frac12R_2$ ($l_{32}=-\frac12$)로 $(0,0,-\frac12)$을 얻는다.
따라서 $L=\begin{pmatrix}1&0&0\\0&1&0\\-1&-\frac12&1\end{pmatrix}$, $U=\begin{pmatrix}1&-2&-3\\0&2&1\\0&0&-\frac12\end{pmatrix}$이고 검산하면 $LU=PA$이다.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`론스키안으로 삼각함수 독립성 판정`,
        problem: M`론스키안을 계산하여 $\{1,\ \sin x,\ \cos x\}$가 $\mathbb R$ 위에서 일차독립임을 보여라.`,
        answer: M`$W(x)=-1\ne 0$이므로 일차독립`,
        solution: M`
$$W(x)=\det\begin{pmatrix}1&\sin x&\cos x\\0&\cos x&-\sin x\\0&-\sin x&-\cos x\end{pmatrix}=1\cdot(-\cos^2 x-\sin^2 x)=-1.$$
모든 $x\in\mathbb R$에서 $W(x)=-1\ne 0$이므로 $\{1,\sin x,\cos x\}$는 일차독립이다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`단위하삼각행렬의 곱과 역행렬`,
        problem: M`대각성분이 모두 $1$인 $n\times n$ 단위하삼각행렬 두 개의 곱과 단위하삼각행렬의 역행렬도 단위하삼각행렬임을 증명하여라.`,
        solution: M`
$L_1=(a_{ij}),\ L_2=(b_{ij})$가 단위하삼각이면 $i<j$일 때 $a_{ij}=b_{ij}=0$, $a_{ii}=b_{ii}=1$.
곱 $C=L_1L_2$의 성분은 $c_{ij}=\sum_{k=1}^n a_{ik}b_{kj}$이다. $i<j$이면 모든 $k$에 대해 $i<k$ 또는 $k<j$이므로 $a_{ik}b_{kj}=0$, 즉 $c_{ij}=0$. $i=j$이면 $k=i$ 항만 남아 $c_{ii}=a_{ii}b_{ii}=1$.

역행렬: $L$을 $I$로 줄일 때 필요한 연산은 아래 행에 위 행의 상수배를 더하는 $E_{ij}(c)$ ($i>j$)뿐이다. 이 기본행렬들은 모두 단위하삼각이므로 $L^{-1}=E_k\cdots E_1$도 위 성질에 의해 단위하삼각이다.`,
      },
      {
        difficulty: 2,
        title: M`대칭행렬의 $LDL^T$ 분해`,
        problem: M`대칭행렬 $A=\begin{pmatrix}2&4&-2\\4&9&-3\\-2&-3&7\end{pmatrix}$을 $A=LDL^T$ ($L$ 단위하삼각, $D$ 대각)로 분해하여라.`,
        answer: M`$L=\begin{pmatrix}1&0&0\\2&1&0\\-1&1&1\end{pmatrix}$, $D=\operatorname{diag}(2,1,4)$`,
        solution: M`
$R_2-2R_1$ ($l_{21}=2$), $R_3+R_1$ ($l_{31}=-1$)을 적용하면 $\begin{pmatrix}2&4&-2\\0&1&1\\0&1&5\end{pmatrix}$.
$R_3-R_2$ ($l_{32}=1$)을 적용하면 $U=\begin{pmatrix}2&4&-2\\0&1&1\\0&0&4\end{pmatrix}$.
피벗을 빼내면 $D=\operatorname{diag}(2,1,4)$이고 $D^{-1}U=\begin{pmatrix}1&2&-1\\0&1&1\\0&0&1\end{pmatrix}=L^T$. 검산: $LDL^T=A$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`대칭행렬의 $LDU$ 분해는 $LDL^T$`,
        problem: M`가역 대칭행렬 $A$가 $A=LDU$ ($L$ 단위하삼각, $D$ 대각, $U$ 단위상삼각)로 분해될 때, 반드시 $U=L^T$임을 증명하여라.`,
        solution: M`
$A=A^T$이므로
$$LDU=A=A^T=(LDU)^T=U^TD^TL^T=U^TDL^T.$$
여기서 $U^T$는 단위하삼각, $D$는 가역 대각, $L^T$는 단위상삼각이다. $LDU$ 분해의 유일성에 의해 $L=U^T$, 즉 $U=L^T$이다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`블록 역행렬 공식과 계산`,
        problem: M`$M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$에서 $A$와 슈어 여원소 $S=D-CA^{-1}B$가 모두 가역일 때,
$$M^{-1}=\begin{pmatrix}A^{-1}+A^{-1}BS^{-1}CA^{-1}&-A^{-1}BS^{-1}\\-S^{-1}CA^{-1}&S^{-1}\end{pmatrix}$$
임을 블록 $LDU$ 분해로 유도하고, 이를 이용해 $\begin{pmatrix}I_2&B\\0&I_2\end{pmatrix}^{-1}$을 구하여라.`,
        hint: M`$M=\begin{pmatrix}I&0\\CA^{-1}&I\end{pmatrix}\begin{pmatrix}A&0\\0&S\end{pmatrix}\begin{pmatrix}I&A^{-1}B\\0&I\end{pmatrix}$의 역을 순서대로 취하라.`,
        answer: M`$\begin{pmatrix}I_2&-B\\0&I_2\end{pmatrix}$`,
        solution: M`
블록 $LDU$ 분해는
$$M=\begin{pmatrix}I&0\\CA^{-1}&I\end{pmatrix}\begin{pmatrix}A&0\\0&S\end{pmatrix}\begin{pmatrix}I&A^{-1}B\\0&I\end{pmatrix}.$$
양변의 역을 취하면
$$M^{-1}=\begin{pmatrix}I&-A^{-1}B\\0&I\end{pmatrix}\begin{pmatrix}A^{-1}&0\\0&S^{-1}\end{pmatrix}\begin{pmatrix}I&0\\-CA^{-1}&I\end{pmatrix}=\begin{pmatrix}A^{-1}+A^{-1}BS^{-1}CA^{-1}&-A^{-1}BS^{-1}\\-S^{-1}CA^{-1}&S^{-1}\end{pmatrix}.$$
$A=D=I_2,\ C=0$이면 $S=I_2$이므로 $\begin{pmatrix}I_2&B\\0&I_2\end{pmatrix}^{-1}=\begin{pmatrix}I_2&-B\\0&I_2\end{pmatrix}$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`곱과 합의 계수 부등식`,
        problem: M`크기가 호환되는 행렬 $A,B$에 대해 다음을 증명하여라.
(1) $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\ \operatorname{rank}B)$
(2) $\operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B$`,
        solution: M`
(1) $AB$의 각 열은 $A$의 열들의 일차결합이므로 $\mathcal R(AB)\subseteq\mathcal R(A)$, 따라서 $\operatorname{rank}(AB)\le\operatorname{rank}A$. 마찬가지로 $AB$의 각 행은 $B$의 행들의 일차결합이므로 $\mathcal R((AB)^T)\subseteq\mathcal R(B^T)$, 따라서 $\operatorname{rank}(AB)\le\operatorname{rank}B$.

(2) 임의의 $\mathbf x$에 대해 $(A+B)\mathbf x=A\mathbf x+B\mathbf x\in\mathcal R(A)+\mathcal R(B)$이므로 $\mathcal R(A+B)\subseteq\mathcal R(A)+\mathcal R(B)$. 따라서
$$\operatorname{rank}(A+B)\le\dim(\mathcal R(A)+\mathcal R(B))\le\dim\mathcal R(A)+\dim\mathcal R(B)=\operatorname{rank}A+\operatorname{rank}B.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`풀랭크 분해(Rank Factorization)`,
        problem: M`$0$이 아닌 $A\in M_{m\times n}(F)$에 대해 $\operatorname{rank}A=r$일 필요충분조건은 열계수가 $r$인 $C\in M_{m\times r}$과 행계수가 $r$인 $R\in M_{r\times n}$이 존재해 $A=CR$이 되는 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) 정리 4의 증명과 같이 $\mathcal R(A)$의 기저 $r$개를 열로 모아 $C\in M_{m\times r}$을 만들면 $A=CR$인 $R\in M_{r\times n}$이 존재한다. 이때 $r=\operatorname{rank}(CR)\le\operatorname{rank}R\le r$이므로 $\operatorname{rank}R=r$이고 $\operatorname{rank}C=r$.

($\Leftarrow$) $C$가 열독립($\mathcal N(C)=\{\mathbf 0\}$)이므로 $A\mathbf x=CR\mathbf x=\mathbf 0\iff R\mathbf x=\mathbf 0$, 즉 $\mathcal N(A)=\mathcal N(R)$. 차원 정리에 의해 $\operatorname{rank}A=n-\dim\mathcal N(A)=n-\dim\mathcal N(R)=\operatorname{rank}R=r$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`실베스터 계수 부등식(Sylvester's Rank Inequality)`,
        problem: M`$A\in M_{m\times n}(F)$, $B\in M_{n\times p}(F)$일 때 $\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n$임을 증명하여라.`,
        hint: M`$A$를 선형사상으로 보고 $\mathcal R(B)$로 제한한 사상 $A|_{\mathcal R(B)}$에 차원 정리를 적용하라.`,
        solution: M`
선형사상 $T:\mathcal R(B)\to F^m$을 $T(\mathbf y)=A\mathbf y$로 정의하자. 그러면 $\operatorname{im}T=\mathcal R(AB)$이고 $\ker T=\mathcal N(A)\cap\mathcal R(B)\subseteq\mathcal N(A)$이다.
$T$에 차원 정리를 적용하면
$$\operatorname{rank}(AB)=\dim\operatorname{im}T=\dim\mathcal R(B)-\dim\ker T\ge\operatorname{rank}B-\dim\mathcal N(A).$$
그런데 $\dim\mathcal N(A)=n-\operatorname{rank}A$이므로 $\operatorname{rank}(AB)\ge\operatorname{rank}B-(n-\operatorname{rank}A)=\operatorname{rank}A+\operatorname{rank}B-n$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`프로베니우스 계수 부등식`,
        problem: M`크기가 호환되는 행렬 $A,B,C$에 대해 $\operatorname{rank}(ABC)\ge\operatorname{rank}(AB)+\operatorname{rank}(BC)-\operatorname{rank}B$임을 증명하여라.`,
        hint: M`블록행렬 $\begin{pmatrix}B&0\\0&ABC\end{pmatrix}$와 $\begin{pmatrix}B&BC\\AB&0\end{pmatrix}$이 기본 블록 연산으로 동치임을 이용하라.`,
        solution: M`
다음 블록행렬 항등식을 생각한다:
$$\begin{pmatrix}I&0\\-A&I\end{pmatrix}\begin{pmatrix}B&BC\\AB&0\end{pmatrix}\begin{pmatrix}I&-C\\0&I\end{pmatrix}=\begin{pmatrix}B&0\\0&-ABC\end{pmatrix}.$$
양쪽의 블록 삼각행렬이 가역이므로 좌변과 우변의 계수가 같다:
$$\operatorname{rank}B+\operatorname{rank}(ABC)=\operatorname{rank}\begin{pmatrix}B&BC\\AB&0\end{pmatrix}.$$
한편 블록행렬 $\begin{pmatrix}B&BC\\AB&0\end{pmatrix}$은 $\begin{pmatrix}I&0\\A&I\end{pmatrix}$를 곱해도 계수가 같으므로, 조금 더 직접적으로는 $\begin{pmatrix}B&BC\\AB&0\end{pmatrix}$의 부분블록 행·열을 이용해 하한을 잡는다. 더 깔끔하게는 선형사상 $B$의 상 $W=\mathcal R(B)$ 위에서 $\mathcal R(BC)\subseteq W$로 제한된 $A$를 본다:
$\ker(A|_{\mathcal R(BC)})=\mathcal N(A)\cap\mathcal R(BC)\subseteq\mathcal N(A)\cap\mathcal R(B)=\ker(A|_{\mathcal R(B)})$.
차원 정리로 두 식을 빼면
$$\operatorname{rank}(BC)-\operatorname{rank}(ABC)=\dim\ker(A|_{\mathcal R(BC)})\le\dim\ker(A|_{\mathcal R(B)})=\operatorname{rank}B-\operatorname{rank}(AB).$$
이항하면 $\operatorname{rank}(ABC)\ge\operatorname{rank}(AB)+\operatorname{rank}(BC)-\operatorname{rank}B$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`론스키안이 항등적으로 $0$인 일차독립 함수(페아노 반례)`,
        problem: M`함수 $f(x)=x^2$, $g(x)=x|x|$가 $\mathbb R$에서 $C^1$이고 모든 $x\in\mathbb R$에서 $W(f,g)(x)=0$이지만 $\mathbb R$ 위에서 일차독립임을 보여라. 왜 선형미분방정식의 해공간에서는 이런 반례가 생기지 않는가?`,
        hint: M`$x>0$과 $x<0$에서 각각 $W(x)$를 계산하고, $c_1f(x)+c_2g(x)=0$에 $x=1,-1$을 대입하라.`,
        solution: M`
$g'(x)=2|x|$는 연속이므로 $g\in C^1(\mathbb R)$.
- $x\ge 0$: $g(x)=x^2$이므로 $W(x)=\det\begin{pmatrix}x^2&x^2\\2x&2x\end{pmatrix}=0$.
- $x<0$: $g(x)=-x^2$이므로 $W(x)=\det\begin{pmatrix}x^2&-x^2\\2x&-2x\end{pmatrix}=0$.

그러나 $c_1x^2+c_2x|x|\equiv 0$에 $x=1$과 $x=-1$을 넣으면 $c_1+c_2=0$, $c_1-c_2=0$이므로 $c_1=c_2=0$ — 일차독립이다.

반면 $y''+p(x)y'+q(x)y=0$ ($p,q$ 연속)의 두 해 $y_1,y_2$에 대해서는 **아벨 공식** $W(x)=W(x_0)\exp\left(-\int_{x_0}^x p(t)\,dt\right)$가 성립하므로 $W$는 항등적으로 $0$이거나 절대 $0$이 되지 않는다. 해의 유일성 정리에 의해 어떤 점 $x_0$에서 $W(x_0)=0$이면 초기조건이 비례하는 자명하지 않은 일차결합이 구간 전체에서 항등적으로 $0$이 되어 일차종속이 된다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-dual',
    title: '기저변환, 유사성과 쌍대공간',
    summary: M`선형변환 공간 $\mathcal L(V,W)$의 차원, 기저변환 행렬, 유사행렬과 유사 불변량, 쌍대공간 $V^*$와 쌍대기저, 영공간자, 자연적 동형 $V\cong V^{**}$, 전치사상 $T^*$.`,
    easy: M`같은 선형변환이라도 **어떤 좌표계(기저)**로 보느냐에 따라 행렬의 생김새가 달라진다. 기저를 바꾸는 행렬이 $P$일 때 새 행렬은 $P^{-1}AP$가 된다.

- 이렇게 기저만 바꿔 얻을 수 있는 두 행렬을 **유사(similar)**하다고 한다. 행렬식·대각합·계수·고유값은 좌표계와 무관한 변환 자체의 성질이라 유사변환에서 불변이다.
- **쌍대공간 $V^*$**는 벡터를 받아 스칼라를 내놓는 선형 "측정기(선형범함수)"들의 모임이다. 좌표 추출기들이 바로 **쌍대기저**가 된다.
- **영공간자 $W^0$**는 부분공간 $W$ 위에서 $0$이 되는 선형방정식 전체다. 공간의 차원과 방정식 개수의 합이 전체 차원이 된다($\dim W+\dim W^0=\dim V$).
- 선형사상 $T:V\to W$를 뒤에서 합성하면 쌍대공간 사이의 사상 $T^*:W^*\to V^*$가 생기는데, 그 행렬표현이 정확히 원래 행렬의 **전치 $A^T$**다.`,
    concept: M`
**선형변환 공간 $\mathcal L(V,W)$.** 체 $F$ 위 두 벡터공간 $V,W$ 사이의 선형사상 전체 $\mathcal L(V,W)$는 점별 덧셈·스칼라곱으로 벡터공간이 된다. $\dim V=n,\ \dim W=m$이고 순서기저 $\beta,\gamma$를 고정하면 사상 $T\mapsto [T]_\beta^\gamma$는 $\mathcal L(V,W)\cong M_{m\times n}(F)$인 동형사상이다. 따라서 $\dim\mathcal L(V,W)=mn$.

**기저변환 행렬(Change of Basis).** $V$의 두 순서기저 $\beta=\{v_1,\dots,v_n\}$, $\beta'=\{v_1',\dots,v_n'\}$에 대해
$$P=[I_V]_{\beta'}^\beta=\begin{pmatrix}[v_1']_\beta & \cdots & [v_n']_\beta\end{pmatrix}$$
를 $\beta'$에서 $\beta$로의 기저변환 행렬이라 한다. 임의의 $v\in V$에 대해 $[v]_\beta=P[v]_{\beta'}$, 즉 $[v]_{\beta'}=P^{-1}[v]_\beta$이다.

**유사행렬(Similarity)과 유사 불변량.** $T\in\mathcal L(V)$의 두 기저에 대한 행렬표현은
$$[T]_{\beta'}=P^{-1}[T]_\beta P$$
로 연결된다. $A,B\in M_n(F)$에 대해 가역행렬 $P$가 존재해 $B=P^{-1}AP$일 때 $A$와 $B$가 **유사하다($A\sim B$)**고 한다. 유사는 동치관계이며 다음은 모두 **유사 불변량**이다:
- $\operatorname{rank}A$, $\det A$, 대각합 $\operatorname{tr}A=\sum a_{ii}$, 특성다항식 $p_A(\lambda)=\det(\lambda I-A)$, 고유값과 각 고유값의 대수적·기하적 중복도.

**쌍대공간(Dual Space)과 쌍대기저.** $V^*=\mathcal L(V,F)$를 $V$의 **쌍대공간**, 그 원소 $f:V\to F$를 **선형범함수(linear functional)**라 한다. $\dim V=n$이고 $\beta=\{v_1,\dots,v_n\}$이 기저일 때, $f_i(v_j)=\delta_{ij}$로 유일하게 정의되는 $\beta^*=\{f_1,\dots,f_n\}$은 $V^*$의 기저(**쌍대기저**)다. 따라서 $\dim V^*=\dim V=n$이며,
$$\forall f\in V^*,\quad f=\sum_{i=1}^n f(v_i)f_i;\qquad \forall v\in V,\quad v=\sum_{i=1}^n f_i(v)v_i.$$

**영공간자(Annihilator).** 부분집합 $S\subseteq V$의 영공간자는 $S^0=\{f\in V^*: f(v)=0\ \forall v\in S\}$로 정의되며 항상 $V^*$의 부분공간이다. 유한차원 $V$의 부분공간 $W,W_1,W_2$에 대해:
- $\dim W+\dim W^0=\dim V$.
- $W_1\subseteq W_2\Rightarrow W_2^0\subseteq W_1^0$, $(W_1+W_2)^0=W_1^0\cap W_2^0$, $(W_1\cap W_2)^0=W_1^0+W_2^0$.

**자연적 동형 $V\cong V^{**}$.** 이중쌍대공간 $V^{**}=(V^*)^*$로 가는 대입 사상(evaluation map)
$$\Phi:V\to V^{**},\qquad \Phi(v)(f)=f(v)\quad(v\in V,\ f\in V^*)$$
는 기저 선택에 의존하지 않는 **단사** 선형사상이며, $V$가 유한차원이면 동형사상(**자연적 동형**, canonical isomorphism)이다. 또한 이 동형 아래 $\Phi(W)=W^{00}$이 성립한다.

**전치사상(Transpose / Dual Map).** $T\in\mathcal L(V,W)$에 대해 $T^*:W^*\to V^*$를 $(T^*g)(v)=g(T(v))$ (즉 $T^*g=g\circ T$)로 정의한다.
- 행렬표현: $[T^*]_{\gamma^*}^{\beta^*}=([T]_\beta^\gamma)^T$.
- 핵과 상: $\ker(T^*)=(\operatorname{im}T)^0$, $\operatorname{im}(T^*)=(\ker T)^0$ (유한차원), $\operatorname{rank}(T^*)=\operatorname{rank}(T)$.
- 합성 규칙: $(S\circ T)^*=T^*\circ S^*$, $(I_V)^*=I_{V^*}$.
`,
    proofs: [
      {
        title: '기저변환 공식과 유사 불변량',
        statement: M`$T\in\mathcal L(V)$와 두 기저 $\beta,\beta'$에 대해 $P=[I_V]_{\beta'}^\beta$이면 $[T]_{\beta'}=P^{-1}[T]_\beta P$이다. 또한 $B=P^{-1}AP$이면 $\operatorname{tr}B=\operatorname{tr}A$이고 $p_B(\lambda)=p_A(\lambda)$이다.`,
        proof: M`
합성 행렬표현 공식 $[S\circ R]_\alpha^\gamma=[S]_\beta^\gamma[R]_\alpha^\beta$을 $T=I_V\circ T\circ I_V$에 적용한다:
$$[T]_{\beta'}=[I_V]_\beta^{\beta'}[T]_\beta[I_V]_{\beta'}^\beta=P^{-1}[T]_\beta P.$$
($[I_V]_\beta^{\beta'}[I_V]_{\beta'}^\beta=[I_V]_{\beta'}=I_n$이므로 $[I_V]_\beta^{\beta'}=P^{-1}$.)

불변량: $\operatorname{tr}(XY)=\sum_{i,j}x_{ij}y_{ji}=\operatorname{tr}(YX)$이므로 $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$.
특성다항식:
$$p_B(\lambda)=\det(\lambda I-P^{-1}AP)=\det\big(P^{-1}(\lambda I-A)P\big)=\det(P^{-1})\det(\lambda I-A)\det P=p_A(\lambda).$$`,
      },
      {
        title: '쌍대기저의 존재·유일성과 전개 공식',
        statement: M`$\beta=\{v_1,\dots,v_n\}$이 $V$의 기저이면 $f_i(v_j)=\delta_{ij}$를 만족하는 $\beta^*=\{f_1,\dots,f_n\}$은 $V^*$의 기저이고, 임의의 $f\in V^*$는 $f=\sum_{i=1}^n f(v_i)f_i$로 쓰인다.`,
        proof: M`
기저에서의 함숫값을 임의로 지정하면 선형사상이 유일하게 결정되므로, 각 $i$에 대해 $f_i(v_j)=\delta_{ij}$인 $f_i\in V^*$가 유일하게 존재한다.

먼저 전개 공식(생성): $g=\sum_{i=1}^n f(v_i)f_i\in V^*$라 두면 각 기저벡터 $v_j$에서
$$g(v_j)=\sum_{i=1}^n f(v_i)\delta_{ij}=f(v_j).$$
두 선형사상이 기저에서 일치하므로 $f=g$. 따라서 $\beta^*$는 $V^*$를 생성한다.

일차독립: $\sum_{i=1}^n c_if_i=0$이면 양변에 $v_j$를 대입해 $c_j=0$ ($j=1,\dots,n$). 그러므로 $\beta^*$는 $V^*$의 기저이며 $\dim V^*=n=\dim V$.`,
      },
      {
        title: '영공간자의 차원 공식',
        statement: M`유한차원 벡터공간 $V$의 부분공간 $W$에 대해 $\dim W+\dim W^0=\dim V$이다.`,
        proof: M`
$\dim V=n$, $\dim W=k$라 하고 $W$의 기저 $\{v_1,\dots,v_k\}$를 확장하여 $V$의 기저 $\beta=\{v_1,\dots,v_k,v_{k+1},\dots,v_n\}$을 만든다. 대응하는 쌍대기저를 $\beta^*=\{f_1,\dots,f_n\}$이라 하자.

임의의 $f\in V^*$는 $f=\sum_{i=1}^n f(v_i)f_i$로 유일하게 쓰인다. 여기서
$$f\in W^0\iff f(v_1)=\cdots=f(v_k)=0\iff f=\sum_{i=k+1}^n f(v_i)f_i.$$
따라서 $\{f_{k+1},\dots,f_n\}$은 $W^0$의 기저이고 $\dim W^0=n-k=\dim V-\dim W$.`,
      },
      {
        title: M`자연적 동형 $V\cong V^{**}$와 전치사상의 행렬표현`,
        statement: M`(1) 유한차원 $V$에서 $\Phi(v)(f)=f(v)$는 동형사상 $V\cong V^{**}$이다.
(2) $T\in\mathcal L(V,W)$에 대해 $[T^*]_{\gamma^*}^{\beta^*}=([T]_\beta^\gamma)^T$이고 $\ker(T^*)=(\operatorname{im}T)^0$이다.`,
        proof: M`
(1) $\Phi(av+bw)(f)=f(av+bw)=af(v)+bf(w)=(a\Phi(v)+b\Phi(w))(f)$이므로 $\Phi$는 선형이다.
단사성: $v\ne\mathbf 0$이면 $\{v\}$를 확장해 $V$의 기저 $\beta=\{v,v_2,\dots,v_n\}$을 만들고 첫 쌍대기저 $f_1\in\beta^*$를 잡으면 $\Phi(v)(f_1)=f_1(v)=1\ne 0$이므로 $\Phi(v)\ne 0$. 따라서 $\ker\Phi=\{\mathbf 0\}$. 유한차원에서 $\dim V^{**}=\dim V^*=\dim V$이므로 $\Phi$는 동형이다.

(2) $\beta=\{v_1,\dots,v_n\}$, $\gamma=\{w_1,\dots,w_m\}$, $A=[T]_\beta^\gamma=(a_{ij})$, 즉 $Tv_j=\sum_{i=1}^m a_{ij}w_i$라 하자. $\gamma^*=\{g_1,\dots,g_m\}$, $\beta^*=\{f_1,\dots,f_n\}$에 대해 $T^*g_i\in V^*$를 $\beta^*$로 전개하면 $j$번째 계수는
$$(T^*g_i)(v_j)=g_i(Tv_j)=g_i\!\left(\sum_{k=1}^m a_{kj}w_k\right)=a_{ij}.$$
즉 $[T^*]_{\gamma^*}^{\beta^*}$의 $(j,i)$ 성분이 $a_{ij}$이므로 $[T^*]_{\gamma^*}^{\beta^*}=A^T$.

마지막으로 $g\in\ker(T^*)\iff T^*g=0\iff \forall v\in V,\ g(Tv)=0\iff g\in(\operatorname{im}T)^0$.`,
      },
    ],
    examples: [
      {
        title: '기저변환 행렬과 유사행렬 계산',
        problem: M`$T:\mathbb R^2\to\mathbb R^2$, $T(x,y)=(x+2y,\ 3x+2y)$에 대해 표준기저 $\epsilon$과 $\beta'=\{(2,3),(1,-1)\}$ 사이의 기저변환 행렬 $P$와 $[T]_{\beta'}$을 구하여라.`,
        solution: M`
$[T]_\epsilon=\begin{pmatrix}1&2\\3&2\end{pmatrix}$, $P=[I]_{\beta'}^\epsilon=\begin{pmatrix}2&1\\3&-1\end{pmatrix}$.
$\det P=-5$이므로 $P^{-1}=\frac15\begin{pmatrix}1&1\\3&-2\end{pmatrix}$.
따라서
$$[T]_{\beta'}=P^{-1}[T]_\epsilon P=\frac15\begin{pmatrix}1&1\\3&-2\end{pmatrix}\begin{pmatrix}1&2\\3&2\end{pmatrix}\begin{pmatrix}2&1\\3&-1\end{pmatrix}=\frac15\begin{pmatrix}4&4\\-3&2\end{pmatrix}\begin{pmatrix}2&1\\3&-1\end{pmatrix}=\begin{pmatrix}4&0\\0&-1\end{pmatrix}.$$
(실제로 $\beta'$이 $T$의 고유기저여서 대각행렬이 된다. $\operatorname{tr}=3$, $\det=-4$ 모두 불변!)`,
      },
      {
        title: M`$\mathbb R^3$ 기저의 쌍대기저 구하기`,
        problem: M`$\mathbb R^3$의 기저 $\beta=\{(1,0,1),(0,1,1),(1,1,0)\}$에 대한 쌍대기저 $\beta^*=\{f_1,f_2,f_3\}$을 명시적으로 구하여라.`,
        solution: M`
$f_i(x,y,z)=a_ix+b_iy+c_iz$로 쓰고 계수를 행으로 쌓은 행렬을 $F$, $\beta$의 벡터들을 열로 쌓은 행렬을 $M=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}$이라 하면 조건 $f_i(v_j)=\delta_{ij}$는 정확히 $FM=I_3$, 즉 $F=M^{-1}$이다.
$\det M=-2$이고 역행렬을 구하면
$$M^{-1}=\frac12\begin{pmatrix}1&-1&1\\-1&1&1\\1&1&-1\end{pmatrix}.$$
따라서 $f_1(x,y,z)=\frac12(x-y+z)$, $f_2(x,y,z)=\frac12(-x+y+z)$, $f_3(x,y,z)=\frac12(x+y-z)$.`,
      },
      {
        title: '영공간자와 미분연산자의 전치사상',
        problem: M`(1) $W=\operatorname{span}\{(1,1,1,0),(1,0,-1,2)\}\subseteq\mathbb R^4$의 영공간자 $W^0$의 기저를 구하여라.
(2) 미분사상 $D:P_2(\mathbb R)\to P_1(\mathbb R)$의 전치사상 $D^*$에 대해, $\varphi(p)=\int_0^1 p(t)\,dt$일 때 $(D^*\varphi)(q)$를 구하여라.`,
        solution: M`
(1) $f(x_1,x_2,x_3,x_4)=a_1x_1+a_2x_2+a_3x_3+a_4x_4\in W^0$일 조건은
$$a_1+a_2+a_3=0,\qquad a_1-a_3+2a_4=0.$$
자유변수 $a_3,a_4$로 풀면 $a_1=a_3-2a_4$, $a_2=-a_1-a_3=-2a_3+2a_4$.
$(a_3,a_4)=(1,0),(0,1)$을 넣으면 $W^0$의 기저:
$$g_1(\mathbf x)=x_1-2x_2+x_3,\qquad g_2(\mathbf x)=-2x_1+2x_2+x_4.$$
($\dim W+\dim W^0=2+2=4$ 확인.)

(2) 정의에 의해 임의의 $q\in P_2(\mathbb R)$에 대해
$$(D^*\varphi)(q)=\varphi(Dq)=\int_0^1 q'(t)\,dt=q(1)-q(0).$$
즉 $D^*\varphi=\mathrm{ev}_1-\mathrm{ev}_0$ (미적분학의 기본정리가 전치사상으로 표현된다!).`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`기저변환과 좌표 계산`,
        problem: M`$\mathbb R^2$의 두 기저 $\beta=\{(1,1),(1,-1)\}$, $\beta'=\{(2,1),(1,2)\}$에 대해 기저변환 행렬 $P=[I]_{\beta'}^\beta$를 구하고, $\mathbf v=(4,2)$의 좌표 $[\mathbf v]_\beta$와 $[\mathbf v]_{\beta'}$을 구하여라.`,
        answer: M`$P=\frac12\begin{pmatrix}3&3\\1&-1\end{pmatrix}$, $[\mathbf v]_\beta=(3,1)^T$, $[\mathbf v]_{\beta'}=(2,0)^T$`,
        solution: M`
$(2,1)=\frac32(1,1)+\frac12(1,-1)$, $(1,2)=\frac32(1,1)-\frac12(1,-1)$이므로 $P=\frac12\begin{pmatrix}3&3\\1&-1\end{pmatrix}$.
$\mathbf v=(4,2)=3(1,1)+1(1,-1)$이므로 $[\mathbf v]_\beta=(3,1)^T$. 또한 $(4,2)=2(2,1)+0(1,2)$이므로 $[\mathbf v]_{\beta'}=(2,0)^T$. 검산: $P(2,0)^T=(3,1)^T=[\mathbf v]_\beta$.`,
      },
      {
        difficulty: 1,
        title: M`유사성 판별(유사 불변량 활용)`,
        problem: M`다음 두 쌍의 행렬이 각각 유사한지 판정하여라.
(1) $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, $B=\begin{pmatrix}2&0\\0&2\end{pmatrix}$
(2) $C=\begin{pmatrix}1&2\\0&3\end{pmatrix}$, $D=\begin{pmatrix}3&0\\5&1\end{pmatrix}$`,
        answer: M`(1) 유사하지 않다 (2) 유사하다`,
        solution: M`
(1) $B=2I$이므로 임의의 가역 $P$에 대해 $P^{-1}BP=2I=B\ne A$. 따라서 유사하지 않다(특성다항식·trace·det가 모두 같아도 유사하지 않을 수 있는 대표적 예).

(2) $C$와 $D$는 모두 서로 다른 고유값 $1,3$을 가지므로 둘 다 $\operatorname{diag}(1,3)$과 유사하다. 유사의 추이성에 의해 $C\sim D$.`,
      },
      {
        difficulty: 1,
        kind: '응용',
        title: M`라그랑주 보간 다항식과 쌍대기저`,
        problem: M`$P_2(\mathbb R)$에서 대입 범함수 $f_0(p)=p(0)$, $f_1(p)=p(1)$, $f_2(p)=p(2)$가 $P_2(\mathbb R)^*$의 기저임을 보이고, $\{f_0,f_1,f_2\}$를 쌍대기저로 가지는 $P_2(\mathbb R)$의 기저 $\{p_0,p_1,p_2\}$를 구하여라.`,
        answer: M`$p_0(x)=\frac12(x-1)(x-2)$, $p_1(x)=-x(x-2)$, $p_2(x)=\frac12 x(x-1)$`,
        solution: M`
$p_j(i)=\delta_{ij}$ ($i,j\in\{0,1,2\}$)를 만족하는 2차 다항식은 라그랑주 보간 기저다:
$$p_0(x)=\frac{(x-1)(x-2)}{2},\qquad p_1(x)=-x(x-2),\qquad p_2(x)=\frac{x(x-1)}{2}.$$
임의의 $p\in P_2(\mathbb R)$는 $p=p(0)p_0+p(1)p_1+p(2)p_2$로 쓰이므로 $\{p_0,p_1,p_2\}$는 $P_2(\mathbb R)$의 기저이고, $f_i(p_j)=\delta_{ij}$이므로 $\{f_0,f_1,f_2\}$가 그 쌍대기저다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`$\mathcal L(V,W)$의 차원`,
        problem: M`$\dim V=n$, $\dim W=m$일 때 기저 행렬단위 $E_{ij}\in\mathcal L(V,W)$를 구성하여 $\dim\mathcal L(V,W)=mn$임을 증명하여라.`,
        solution: M`
$V$의 기저 $\{v_1,\dots,v_n\}$과 $W$의 기저 $\{w_1,\dots,w_m\}$을 고정한다. 각 $1\le i\le m,\ 1\le j\le n$에 대해 $E_{ij}(v_k)=\delta_{jk}w_i$로 정의되는 선형사상 $E_{ij}\in\mathcal L(V,W)$를 잡자.
- 생성: 임의의 $T\in\mathcal L(V,W)$에서 $Tv_j=\sum_{i=1}^m a_{ij}w_i$이면 $T=\sum_{i,j}a_{ij}E_{ij}$ (양변이 각 $v_k$에서 일치).
- 독립: $\sum_{i,j}c_{ij}E_{ij}=0$에 $v_k$를 대입하면 $\sum_i c_{ik}w_i=\mathbf 0$, $\{w_i\}$의 독립성으로 모든 $c_{ik}=0$.
따라서 $\{E_{ij}\}$는 기저이고 $\dim\mathcal L(V,W)=mn$.`,
      },
      {
        difficulty: 2,
        title: M`전치사상의 행렬과 핵 구하기`,
        problem: M`$T:\mathbb R^3\to\mathbb R^2$가 $T(x,y,z)=(x+2y-z,\ 2x+4y-2z)$일 때, 표준 쌍대기저에 대한 $[T^*]$과 $\ker(T^*)$의 기저를 구하여라.`,
        answer: M`$[T^*]=\begin{pmatrix}1&2\\2&4\\-1&-2\end{pmatrix}$, $\ker(T^*)=\operatorname{span}\{2e_1^*-e_2^*\}$`,
        solution: M`
$[T]=\begin{pmatrix}1&2&-1\\2&4&-2\end{pmatrix}$이므로 $[T^*]=[T]^T=\begin{pmatrix}1&2\\2&4\\-1&-2\end{pmatrix}$.
$[T^*]\begin{pmatrix}a\\b\end{pmatrix}=\mathbf 0\iff a+2b=0$이므로 $a=-2b$.
따라서 $\ker(T^*)=\operatorname{span}\{2e_1^*-e_2^*\}$ (즉 $g(u,v)=2u-v$). 실제로 $\operatorname{im}T=\operatorname{span}\{(1,2)\}$이고 $g(1,2)=0$이므로 $\ker(T^*)=(\operatorname{im}T)^0$과 일치한다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`선형범함수의 핵은 초평면`,
        problem: M`유한차원 벡터공간 $V$ ($\dim V=n$)에서 $0$이 아닌 선형범함수 $f\in V^*$에 대해 $\dim(\ker f)=n-1$임을 보이고, 두 범함수 $f,g\in V^*$가 $\ker f=\ker g$일 필요충분조건은 $g=cf$ ($c\ne 0$)임을 증명하여라.`,
        solution: M`
$f\ne 0$이므로 $\operatorname{im}f=F$ (1차원). 차원 정리에 의해 $\dim(\ker f)=n-\dim F=n-1$.

($\Leftarrow$) $g=cf$ ($c\ne 0$)이면 $g(v)=0\iff f(v)=0$이므로 자명.
($\Rightarrow$) $f=0$이면 $g=0$ (자명). $f\ne 0$이면 $f(v_0)=1$인 $v_0\in V$를 잡는다. 임의의 $v\in V$에 대해 $v-f(v)v_0\in\ker f=\ker g$이므로
$$0=g(v-f(v)v_0)=g(v)-f(v)g(v_0)\implies g(v)=g(v_0)f(v).$$
$c=g(v_0)$이라 두면 $g=cf$이고, $g\ne 0$ ($\ker g=\ker f\ne V$)이므로 $c\ne 0$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`쌍대기저의 기저변환 법칙`,
        problem: M`$V$의 두 기저 $\beta,\beta'$ 사이의 기저변환 행렬이 $P=[I]_{\beta'}^\beta$일 때, 쌍대기저 $\beta^*,\beta'^*$ 사이의 기저변환 행렬 $[I]_{\beta'^*}^{\beta^*}$가 $(P^{-1})^T$임을 증명하여라.`,
        hint: M`항등사상 $I_V$의 전치사상 $I_V^*=I_{V^*}$에 전치사상의 행렬표현 공식을 적용하라.`,
        solution: M`
전치사상 공식 $[T^*]_{\gamma^*}^{\alpha^*}=([T]_\alpha^\gamma)^T$을 $T=I_V$, $\alpha=\beta$, $\gamma=\beta'$에 적용한다.
$$[I_{V^*}]_{\beta'^*}^{\beta^*}=([I_V]_\beta^{\beta'})^T=(P^{-1})^T.$$
(물리·미분기하에서 벡터 좌표는 $P^{-1}$로 변하는 반변(contravariant), 쌍대벡터 좌표는 $P^T$로 변하는 공변(covariant) 변환을 하는 이유가 바로 이 식이다.)`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`합과 교집합의 영공간자`,
        problem: M`유한차원 벡터공간 $V$의 두 부분공간 $W_1,W_2$에 대해 다음을 증명하여라.
(1) $(W_1+W_2)^0=W_1^0\cap W_2^0$
(2) $(W_1\cap W_2)^0=W_1^0+W_2^0$`,
        solution: M`
(1) $f\in(W_1+W_2)^0\iff \forall w_1\in W_1,w_2\in W_2,\ f(w_1+w_2)=0\iff f|_{W_1}=0\text{ 그리고 }f|_{W_2}=0\iff f\in W_1^0\cap W_2^0$.

(2) $W_1\cap W_2\subseteq W_1,W_2$이므로 $W_1^0,W_2^0\subseteq(W_1\cap W_2)^0$, 따라서 $W_1^0+W_2^0\subseteq(W_1\cap W_2)^0$. 이제 양변의 차원을 비교한다:
$$\begin{aligned}
\dim(W_1^0+W_2^0)&=\dim W_1^0+\dim W_2^0-\dim(W_1^0\cap W_2^0)\\
&=(n-\dim W_1)+(n-\dim W_2)-\dim(W_1+W_2)^0\\
&=2n-\dim W_1-\dim W_2-(n-\dim(W_1+W_2))\\
&=n-\dim(W_1\cap W_2)=\dim(W_1\cap W_2)^0.
\end{aligned}$$
포함관계와 차원 일치가 성립하므로 두 부분공간은 같다.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`적분 범함수로 주어진 $P_2(\mathbb R)^*$의 기저`,
        problem: M`$P_2(\mathbb R)^*$의 세 범함수 $f_1(p)=p(0)$, $f_2(p)=p'(0)$, $f_3(p)=\int_0^1 p(t)\,dt$가 기저임을 보이고, $g(p)=p(1)$을 $f_1,f_2,f_3$의 일차결합으로 나타내어라.`,
        answer: M`$g=-2f_1-\frac12 f_2+3f_3$`,
        solution: M`
표준기저 $\{1,x,x^2\}$에 각 범함수를 적용해 행렬을 만든다:
- $f_1(1,x,x^2)=(1,0,0)$
- $f_2(1,x,x^2)=(0,1,0)$
- $f_3(1,x,x^2)=(1,\frac12,\frac13)$

행렬 $\begin{pmatrix}1&0&0\\0&1&0\\1&\frac12&\frac13\end{pmatrix}$의 행렬식이 $\frac13\ne 0$이므로 $\{f_1,f_2,f_3\}$은 $P_2(\mathbb R)^*$의 기저다.
$g=c_1f_1+c_2f_2+c_3f_3$을 $1,x,x^2$에 대입하면:
- $p=1$: $1=c_1+c_3$
- $p=x$: $1=c_2+\frac12 c_3$
- $p=x^2$: $1=\frac13 c_3\implies c_3=3$, $c_2=-\frac12$, $c_1=-2$.

따라서 $g=-2f_1-\frac12 f_2+3f_3$. (검산: $p(x)=a+bx+cx^2$이면 $-2a-\frac12 b+3(a+\frac12 b+\frac13 c)=a+b+c=p(1)$.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`이중영공간자 $\Phi(W)=W^{00}$과 전치사상의 상`,
        problem: M`유한차원 벡터공간 $V$의 부분공간 $W$에 대해 자연적 동형 $\Phi:V\to V^{**}$ 아래 $\Phi(W)=W^{00}$임을 증명하고, 이를 이용해 $T\in\mathcal L(V,W)$에 대해 $\operatorname{im}(T^*)=(\ker T)^0$임을 증명하여라.`,
        solution: M`
(1) $w\in W$이고 $f\in W^0$이면 $\Phi(w)(f)=f(w)=0$이므로 $\Phi(w)\in(W^0)^0=W^{00}$, 즉 $\Phi(W)\subseteq W^{00}$.
차원을 비교하면 $\dim\Phi(W)=\dim W$ ($\Phi$ 단사)이고, 영공간자 차원 공식을 두 번 쓰면
$$\dim W^{00}=\dim V^*-\dim W^0=n-(n-\dim W)=\dim W.$$
따라서 $\Phi(W)=W^{00}$.

(2) $g\in W^*$, $v\in\ker T$이면 $(T^*g)(v)=g(Tv)=g(\mathbf 0)=0$이므로 $\operatorname{im}(T^*)\subseteq(\ker T)^0$.
한편 차원은
$$\dim\operatorname{im}(T^*)=\operatorname{rank}(T^*)=\operatorname{rank}(T)=\dim V-\dim\ker T=\dim(\ker T)^0.$$
따라서 $\operatorname{im}(T^*)=(\ker T)^0$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`대각합이 $0$인 행렬은 교환자의 합`,
        problem: M`$\operatorname{tr}(AB-BA)=0$임을 보이고, 반대로 $M_n(\mathbb R)$ 위에서 $\operatorname{tr}$이 상수배를 제외하고 $\varphi(XY)=\varphi(YX)$를 만족하는 유일한 선형범함수임을 증명하여라.`,
        hint: M`기저 행렬 $E_{ij}$들에 대해 $E_{ij}E_{jk}-E_{jk}E_{ij}$와 $E_{ij}E_{ji}-E_{ji}E_{ij}$를 계산하라.`,
        solution: M`
$\operatorname{tr}(AB)=\sum_{i,j}a_{ij}b_{ji}=\operatorname{tr}(BA)$이므로 $\operatorname{tr}(AB-BA)=0$.

이제 $\varphi\in M_n(\mathbb R)^*$가 모든 $X,Y$에 대해 $\varphi(XY)=\varphi(YX)$라 하자.
1. $i\ne j$일 때 $E_{ij}=E_{ij}E_{jj}-E_{jj}E_{ij}$이므로 $\varphi(E_{ij})=0$.
2. 임의의 $i,j$에 대해 $E_{ii}-E_{jj}=E_{ij}E_{ji}-E_{ji}E_{ij}$이므로 $\varphi(E_{ii})=\varphi(E_{jj})$.

이 공통값을 $c=\varphi(E_{11})$라 두면 임의의 $A=(a_{ij})=\sum_{i,j}a_{ij}E_{ij}$에 대해
$$\varphi(A)=\sum_{i=1}^n a_{ii}\varphi(E_{ii})=c\sum_{i=1}^n a_{ii}=c\,\operatorname{tr}(A).$$
(이는 또한 교환자 부분공간 $\operatorname{span}\{XY-YX\}$가 정확히 $\ker(\operatorname{tr})$임을 의미한다.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`체 확장에 무관한 유사성`,
        problem: M`두 실행렬 $A,B\in M_n(\mathbb R)$가 복소수 체 위에서 유사하다(즉 가역 $P\in M_n(\mathbb C)$가 존재해 $PA=BP$)면, 실수 체 위에서도 유사함(가역 $Q\in M_n(\mathbb R)$ 존재)을 증명하여라.`,
        hint: M`$P=X+iY$ ($X,Y\in M_n(\mathbb R)$)로 쓰고 다항식 $f(t)=\det(X+tY)$를 생각하라.`,
        solution: M`
$P=X+iY$ ($X,Y\in M_n(\mathbb R)$)라 쓰면 $PA=BP$의 실수부와 허수부를 비교해
$$XA=BX,\qquad YA=BY.$$
따라서 모든 실수 $t\in\mathbb R$에 대해 $(X+tY)A=B(X+tY)$가 성립한다.
이제 $f(t)=\det(X+tY)$는 실계수 다항식(차수 $\le n$)이고 $f(i)=\det P\ne 0$이므로 $f$는 영다항식이 아니다.
영다항식이 아닌 다항식은 근이 최대 $n$개뿐이므로 $f(t_0)\ne 0$인 실수 $t_0\in\mathbb R$이 존재한다.
$Q=X+t_0Y\in M_n(\mathbb R)$로 두면 $\det Q=f(t_0)\ne 0$으로 가역이고 $QA=BQ$, 즉 $B=Q^{-1}AQ$이다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-orthproj',
    title: '직교여공간, 사영행렬과 최소제곱해',
    summary: M`내적의 행렬표현(그람 행렬), 직교여공간과 직합분해 $V=W\oplus W^\perp$, 4대 기본부분공간의 직교 정리, 직교사영 행렬 $P=A(A^TA)^{-1}A^T$, 정규방정식과 최소제곱·다항식 근사.`,
    easy: M`일반 내적은 행렬 하나로 깔끔하게 적힌다: $\langle\mathbf x,\mathbf y\rangle=\mathbf x^TG\mathbf y$ (그람 행렬 $G$는 대칭·양의 정부호).

- 부분공간 $W$와 이에 수직인 모든 벡터의 모임 $W^\perp$는 공간을 빈틈없이 둘로 가른다($V=W\oplus W^\perp$). 임의의 벡터는 $W$ 위 그림자(정사영)와 수직 오차로 유일하게 쪼개진다.
- 행렬 $A$의 4대 기본부분공간은 정확히 두 쌍의 직교여공간이다: **행공간 $\perp$ 영공간**, **열공간 $\perp$ 좌영공간**.
- 직교사영 행렬 $P$는 "두 번 눌러도 같고($P^2=P$) 대칭($P^T=P$)"이라는 두 식으로 완전히 특징지어진다.
- 해가 없는 연립방정식 $A\mathbf x=\mathbf b$에서 오차를 최소로 만드는 최소제곱해는 $\mathbf b$를 열공간에 정사영해 푸는 것 — 곧 **정규방정식 $A^TA\hat{\mathbf x}=A^T\mathbf b$**다.`,
    concept: M`
**내적의 행렬표현(그람 행렬).** 유한차원 실내적공간 $(V,\langle\cdot,\cdot\rangle)$과 순서기저 $\beta=\{v_1,\dots,v_n\}$에 대해 **그람 행렬(Gram matrix)** $G=(g_{ij})$를 $g_{ij}=\langle v_i,v_j\rangle$로 정의하면
$$\langle u,v\rangle=[u]_\beta^T\,G\,[v]_\beta.$$
$G$는 실대칭($G^T=G$)이며 양의 정부호($\forall\mathbf x\ne\mathbf 0,\ \mathbf x^TG\mathbf x>0$)다. 역으로 임의의 대칭 양의 정부호 행렬 $G\in M_n(\mathbb R)$는 $\mathbb R^n$ 위에 내적 $\langle\mathbf x,\mathbf y\rangle_G=\mathbf x^TG\mathbf y$를 정의한다. ($\beta$가 정규직교기저 $\iff G=I_n$.)

**직교여공간(Orthogonal Complement)과 직합분해.** $S\subseteq V$에 대해
$$S^\perp=\{v\in V:\langle v,s\rangle=0\ \forall s\in S\}$$
는 항상 $V$의 부분공간이다. 유한차원 내적공간 $V$의 부분공간 $W$에 대해:
- $V=W\oplus W^\perp$, 따라서 $\dim W+\dim W^\perp=\dim V$.
- $(W^\perp)^\perp=W$, $(W_1+W_2)^\perp=W_1^\perp\cap W_2^\perp$, $(W_1\cap W_2)^\perp=W_1^\perp+W_2^\perp$.

**4대 기본부분공간의 직교 정리.** $A\in M_{m\times n}(\mathbb R)$와 표준내적에 대해:
$$\mathcal R(A^T)^\perp=\mathcal N(A),\qquad \mathcal N(A)^\perp=\mathcal R(A^T)\qquad(\mathbb R^n\text{에서}),$$
$$\mathcal R(A)^\perp=\mathcal N(A^T),\qquad \mathcal N(A^T)^\perp=\mathcal R(A)\qquad(\mathbb R^m\text{에서}).$$
따라서 **프레드홀름 대안(Fredholm Alternative)**: $A\mathbf x=\mathbf b$가 해를 가질 필요충분조건은 $\mathbf b\perp\mathcal N(A^T)$이다.

**직교사영 행렬(Orthogonal Projection Matrix).** $V=W\oplus W^\perp$에서 $v=w+w^\perp$ ($w\in W, w^\perp\in W^\perp$)일 때 $P_Wv=w$를 $W$로의 직교사영이라 한다.
- **대수적 특성화**: 선형연산자(또는 실행렬) $P$가 어떤 부분공간으로의 직교사영일 필요충분조건은 $P^2=P$ (멱등, idempotent)이고 $P^T=P$ (대칭)인 것이다. 이때 $\mathcal R(P)=W$, $\mathcal N(P)=W^\perp$, $P_{W^\perp}=I-P_W$.
- **행렬 공식**: $W=\mathcal R(A)$이고 $A\in M_{m\times k}$가 열독립($\operatorname{rank}A=k$)이면 $A^TA$가 가역이고
$$P_W=A(A^TA)^{-1}A^T.$$
특히 $A=Q$의 열들이 정규직교($Q^TQ=I_k$)이면 $P_W=QQ^T$.

**최소제곱해와 정규방정식.** 불능일 수 있는 연립방정식 $A\mathbf x=\mathbf b$ ($A\in M_{m\times n}$)에서 잔차 노름 $\|A\mathbf x-\mathbf b\|_2$를 최소화하는 $\hat{\mathbf x}$는 $A\hat{\mathbf x}=P_{\mathcal R(A)}\mathbf b$, 즉 $\mathbf b-A\hat{\mathbf x}\in\mathcal R(A)^\perp=\mathcal N(A^T)$를 만족한다. 이는 곧 **정규방정식(Normal Equations)**
$$A^TA\hat{\mathbf x}=A^T\mathbf b$$
과 동치다.
- $\mathcal R(A^TA)=\mathcal R(A^T)$이므로 정규방정식은 **항상 해가 존재**한다.
- $A$가 열독립($\mathcal N(A)=\{\mathbf 0\}$)이면 $A^TA$가 가역이므로 최소제곱해는 유일하다: $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$.
- **응용**: 데이터 점 $(x_i,y_i)$에 대한 다항식 최소제곱 회귀, 내적공간 $C[a,b]$ ($\langle f,g\rangle=\int_a^b fg\,dx$)에서 $P_k[a,b]$로의 최소제곱 다항식 근사(르장드르 다항식) 및 삼각다항식(푸리에) 근사.
`,
    proofs: [
      {
        title: M`직교 분해 정리 ($V=W\oplus W^\perp$)`,
        statement: M`유한차원 내적공간 $V$의 부분공간 $W$에 대해 $V=W\oplus W^\perp$이고 $(W^\perp)^\perp=W$이다.`,
        proof: M`
$W$에 그람-슈미트 과정을 적용해 정규직교기저 $\{e_1,\dots,e_k\}$를 잡는다. 임의의 $v\in V$에 대해
$$w=\sum_{i=1}^k\langle v,e_i\rangle e_i\in W,\qquad w^\perp=v-w$$
로 두면 각 $j=1,\dots,k$에 대해
$$\langle w^\perp,e_j\rangle=\langle v,e_j\rangle-\sum_{i=1}^k\langle v,e_i\rangle\delta_{ij}=0.$$
기저벡터 모두와 직교하므로 $w^\perp\in W^\perp$이다. 따라서 $V=W+W^\perp$.
또한 $x\in W\cap W^\perp$이면 $\langle x,x\rangle=0\Rightarrow x=\mathbf 0$이므로 직합 $V=W\oplus W^\perp$이다.

마지막으로 $W\subseteq(W^\perp)^\perp$는 정의상 자명하고, 직합에서 $\dim W^\perp=\dim V-\dim W$이므로 $\dim(W^\perp)^\perp=\dim V-\dim W^\perp=\dim W$. 따라서 $(W^\perp)^\perp=W$.`,
      },
      {
        title: '4대 기본부분공간의 직교 정리',
        statement: M`$A\in M_{m\times n}(\mathbb R)$에 대해 $\mathcal R(A^T)^\perp=\mathcal N(A)$이고 $\mathcal R(A)^\perp=\mathcal N(A^T)$이다.`,
        proof: M`
$A$의 행벡터들을 $\mathbf r_1^T,\dots,\mathbf r_m^T$라 하자. $\mathbf x\in\mathbb R^n$에 대해
$$\mathbf x\in\mathcal N(A)\iff A\mathbf x=\mathbf 0\iff \forall i,\ \mathbf r_i^T\mathbf x=\langle\mathbf r_i,\mathbf x\rangle=0.$$
행공간 $\mathcal R(A^T)=\operatorname{span}\{\mathbf r_1,\dots,\mathbf r_m\}$이므로, 모든 $\mathbf r_i$와 직교하는 것은 $\mathcal R(A^T)$ 전체와 직교하는 것과 동치다. 즉 $\mathcal N(A)=\mathcal R(A^T)^\perp$.

위 결과를 $A$ 대신 $A^T$에 적용하면 $\mathcal N(A^T)=\mathcal R((A^T)^T)^\perp=\mathcal R(A)^\perp$을 얻는다. 양변에 $\perp$을 취하면 $\mathcal N(A)^\perp=\mathcal R(A^T)$와 $\mathcal N(A^T)^\perp=\mathcal R(A)$도 따른다.`,
      },
      {
        title: '직교사영의 대수적 특성화',
        statement: M`행렬 $P\in M_n(\mathbb R)$가 어떤 부분공간 $W\subseteq\mathbb R^n$으로의 직교사영일 필요충분조건은 $P^2=P$이고 $P^T=P$인 것이다.`,
        proof: M`
($\Rightarrow$) $\mathbf x=\mathbf w+\mathbf w^\perp$ ($W\oplus W^\perp$)이면 $P\mathbf x=\mathbf w$이고 $P^2\mathbf x=P\mathbf w=\mathbf w=P\mathbf x$이므로 $P^2=P$.
임의의 $\mathbf x=\mathbf w_1+\mathbf w_1^\perp$, $\mathbf y=\mathbf w_2+\mathbf w_2^\perp$에 대해
$$\langle P\mathbf x,\mathbf y\rangle=\langle\mathbf w_1,\mathbf w_2+\mathbf w_2^\perp\rangle=\langle\mathbf w_1,\mathbf w_2\rangle=\langle\mathbf w_1+\mathbf w_1^\perp,\mathbf w_2\rangle=\langle\mathbf x,P\mathbf y\rangle.$$
따라서 $P^T=P$.

($\Leftarrow$) $W=\mathcal R(P)$라 하자. 임의의 $\mathbf x\in\mathbb R^n$을 $\mathbf x=P\mathbf x+(\mathbf x-P\mathbf x)$로 분해하면 $P\mathbf x\in W$이다. 또한 임의의 $P\mathbf y\in W$에 대해
$$\langle\mathbf x-P\mathbf x,P\mathbf y\rangle=\langle P^T(\mathbf x-P\mathbf x),\mathbf y\rangle=\langle(P-P^2)\mathbf x,\mathbf y\rangle=\langle\mathbf 0,\mathbf y\rangle=0.$$
따라서 $\mathbf x-P\mathbf x\in W^\perp$이고, 직교분해의 유일성에 의해 $P\mathbf x$는 $\mathbf x$의 $W$ 위로의 직교사영이다.`,
      },
      {
        title: '정규방정식과 최소제곱해 정리',
        statement: M`$A\in M_{m\times n}(\mathbb R)$, $\mathbf b\in\mathbb R^m$에 대해 $\hat{\mathbf x}$가 $\|A\mathbf x-\mathbf b\|_2$를 최소화할 필요충분조건은 $A^TA\hat{\mathbf x}=A^T\mathbf b$이다.`,
        proof: M`
$\mathbf p=P_{\mathcal R(A)}\mathbf b\in\mathcal R(A)$라 하면 $\mathbf b-\mathbf p\in\mathcal R(A)^\perp$. 임의의 $\mathbf x\in\mathbb R^n$에 대해 $A\mathbf x-\mathbf p\in\mathcal R(A)$이므로 피타고라스 정리에 의해
$$\|A\mathbf x-\mathbf b\|^2=\|(A\mathbf x-\mathbf p)+(\mathbf p-\mathbf b)\|^2=\|A\mathbf x-\mathbf p\|^2+\|\mathbf p-\mathbf b\|^2\ge\|\mathbf p-\mathbf b\|^2.$$
등호가 성립할 필요충분조건은 $A\hat{\mathbf x}=\mathbf p$, 즉
$$\mathbf b-A\hat{\mathbf x}\in\mathcal R(A)^\perp=\mathcal N(A^T)\iff A^T(\mathbf b-A\hat{\mathbf x})=\mathbf 0\iff A^TA\hat{\mathbf x}=A^T\mathbf b.$$
$\mathbf p\in\mathcal R(A)$이므로 $A\hat{\mathbf x}=\mathbf p$의 해 $\hat{\mathbf x}$는 항상 존재한다.`,
      },
    ],
    examples: [
      {
        title: '평면으로의 직교사영 행렬 구하기',
        problem: M`$W=\operatorname{span}\{(1,1,0)^T,(1,0,1)^T\}\subseteq\mathbb R^3$으로의 직교사영 행렬 $P_W$와 $W^\perp$로의 사영 행렬 $P_{W^\perp}$을 구하여라.`,
        solution: M`
기저를 열로 모아 $A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$이라 두면 $A$는 열독립이다.
$$A^TA=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad (A^TA)^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.$$
따라서
$$P_W=A(A^TA)^{-1}A^T=\frac13\begin{pmatrix}1&1\\2&-1\\-1&2\end{pmatrix}\begin{pmatrix}1&1&0\\1&0&1\end{pmatrix}=\frac13\begin{pmatrix}2&1&1\\1&2&-1\\1&-1&2\end{pmatrix}.$$
검산: $P_W^T=P_W$, $\operatorname{tr}P_W=2=\dim W$, $P_W(1,1,0)^T=(1,1,0)^T$.
여공간 사영은 $P_{W^\perp}=I-P_W=\frac13\begin{pmatrix}1&-1&-1\\-1&1&1\\-1&1&1\end{pmatrix}$ ($W^\perp=\operatorname{span}\{(1,-1,-1)^T\}$).`,
      },
      {
        title: '이차다항식 최소제곱 회귀',
        problem: M`다섯 점 $(-2,4),(-1,0),(0,0),(1,2),(2,4)$에 가장 잘 맞는 이차함수 $y=c_0+c_1x+c_2x^2$을 최소제곱법으로 구하여라.`,
        solution: M`
설계행렬 $A=\begin{pmatrix}1&-2&4\\1&-1&1\\1&0&0\\1&1&1\\1&2&4\end{pmatrix}$, $\mathbf y=(4,0,0,2,4)^T$.
대칭인 $x$좌표 덕분에 홀수 거듭제곱 합이 $0$이 되어 정규방정식이 깔끔해진다:
$$A^TA=\begin{pmatrix}5&0&10\\0&10&0\\10&0&34\end{pmatrix},\qquad A^T\mathbf y=\begin{pmatrix}10\\2\\34\end{pmatrix}.$$
- $10c_1=2\Rightarrow c_1=\frac15$.
- $5c_0+10c_2=10$ ($c_0+2c_2=2$)과 $10c_0+34c_2=34$ ($5c_0+17c_2=17$)을 연립하면 $7c_2=7\Rightarrow c_2=1,\ c_0=0$.

따라서 최소제곱 이차함수는 $y=\frac15 x+x^2$.`,
      },
      {
        title: '연속함수의 최소제곱 일차다항식 근사',
        problem: M`내적 $\langle f,g\rangle=\int_{-1}^1 f(x)g(x)\,dx$를 가진 $C[-1,1]$에서 $f(x)=x^3$에 가장 가까운 일차다항식 $p^*\in P_1[-1,1]$과 최소 $L^2$-오차를 구하여라.`,
        solution: M`
$\langle 1,x\rangle=\int_{-1}^1 x\,dx=0$이므로 $\{1,x\}$는 $P_1[-1,1]$의 직교기저다.
$$\|1\|^2=2,\qquad \|x\|^2=\frac23,\qquad \langle x^3,1\rangle=0,\qquad \langle x^3,x\rangle=\int_{-1}^1 x^4\,dx=\frac25.$$
정사영 공식에 의해
$$p^*(x)=\frac{\langle x^3,1\rangle}{\|1\|^2}\cdot 1+\frac{\langle x^3,x\rangle}{\|x\|^2}\cdot x=\frac{2/5}{2/3}x=\frac35 x.$$
피타고라스 정리로 최소 제곱오차는
$$\|x^3-p^*\|^2=\|x^3\|^2-\|p^*\|^2=\frac27-\frac{9}{25}\cdot\frac23=\frac27-\frac{6}{25}=\frac{8}{175},$$
따라서 최소 $L^2$-오차는 $\sqrt{\frac{8}{175}}=\frac{2\sqrt{14}}{35}$.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`그람 행렬로 정의된 내적`,
        problem: M`$\mathbb R^2$에 내적 $\langle\mathbf x,\mathbf y\rangle=\mathbf x^T\begin{pmatrix}2&1\\1&2\end{pmatrix}\mathbf y$를 줄 때, $\mathbf u=(1,0)^T$와 $\mathbf v=(1,-1)^T$의 노름, 내적, 그리고 두 벡터가 이루는 각 $\theta$를 구하여라.`,
        answer: M`$\|\mathbf u\|=\sqrt2$, $\|\mathbf v\|=\sqrt2$, $\langle\mathbf u,\mathbf v\rangle=1$, $\theta=\frac\pi3$`,
        solution: M`
$\langle\mathbf u,\mathbf u\rangle=(1,0)\begin{pmatrix}2&1\\1&2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=2\Rightarrow\|\mathbf u\|=\sqrt2$.
$\langle\mathbf v,\mathbf v\rangle=(1,-1)\begin{pmatrix}1\\-1\end{pmatrix}=2\Rightarrow\|\mathbf v\|=\sqrt2$.
$\langle\mathbf u,\mathbf v\rangle=(1,0)\begin{pmatrix}1\\-1\end{pmatrix}=1$.
따라서 $\cos\theta=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$, $\theta=\frac\pi3$.`,
      },
      {
        difficulty: 1,
        title: M`직교여공간과 직교분해`,
        problem: M`$\mathbb R^4$의 부분공간 $W=\operatorname{span}\{(1,1,1,1),(1,-1,1,-1)\}$에 대해 $W^\perp$의 기저를 구하고, $\mathbf v=(1,2,3,4)$를 $\mathbf v=\mathbf w+\mathbf w^\perp$ ($\mathbf w\in W,\ \mathbf w^\perp\in W^\perp$)로 분해하여라.`,
        answer: M`$W^\perp=\operatorname{span}\{(1,0,-1,0),(0,1,0,-1)\}$, $\mathbf w=(2,3,2,3)$, $\mathbf w^\perp=(-1,-1,1,1)$`,
        solution: M`
$W^\perp$의 조건은 $x_1+x_2+x_3+x_4=0$과 $x_1-x_2+x_3-x_4=0$. 두 식을 더하고 빼면 $x_1+x_3=0$, $x_2+x_4=0$이므로 $W^\perp$의 기저는 $\{(1,0,-1,0),(0,1,0,-1)\}$.
$W$의 두 기저벡터 $\mathbf u_1=(1,1,1,1)$, $\mathbf u_2=(1,-1,1,-1)$은 이미 서로 직교하고 $\|\mathbf u_1\|^2=\|\mathbf u_2\|^2=4$이다.
$$\mathbf w=\frac{\mathbf v\cdot\mathbf u_1}{4}\mathbf u_1+\frac{\mathbf v\cdot\mathbf u_2}{4}\mathbf u_2=\frac{10}{4}(1,1,1,1)-\frac{2}{4}(1,-1,1,-1)=(2,3,2,3),$$
$\mathbf w^\perp=\mathbf v-\mathbf w=(-1,-1,1,1)$.`,
      },
      {
        difficulty: 1,
        title: M`직선 사영과 하우스홀더 반사행렬`,
        problem: M`$\mathbf u=(1,2,2)^T$가 생성하는 직선으로의 직교사영 행렬 $P$와, 이 직선에 수직인 평면에 대한 대칭반사 행렬(하우스홀더 행렬) $H=I-2P$를 구하고 $H^2=I$, $H^T=H$를 확인하여라.`,
        answer: M`$P=\frac19\begin{pmatrix}1&2&2\\2&4&4\\2&4&4\end{pmatrix}$, $H=\frac19\begin{pmatrix}7&-4&-4\\-4&1&-8\\-4&-8&1\end{pmatrix}$`,
        solution: M`
$\|\mathbf u\|^2=1+4+4=9$이므로
$$P=\frac{\mathbf u\mathbf u^T}{\mathbf u^T\mathbf u}=\frac19\begin{pmatrix}1&2&2\\2&4&4\\2&4&4\end{pmatrix},\qquad H=I-2P=\frac19\begin{pmatrix}7&-4&-4\\-4&1&-8\\-4&-8&1\end{pmatrix}.$$
$P^T=P$이고 $P^2=P$이므로 $H^T=I-2P^T=H$이며 $H^2=I-4P+4P^2=I$ (즉 $H$는 대칭 직교행렬).`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`직교여공간의 기본 성질`,
        problem: M`내적공간 $V$의 부분집합 $S,S_1,S_2$와 부분공간 $W_1,W_2$에 대해 다음을 증명하여라.
(1) $S^\perp$는 $V$의 부분공간이다.
(2) $S_1\subseteq S_2\Rightarrow S_2^\perp\subseteq S_1^\perp$.
(3) $(W_1+W_2)^\perp=W_1^\perp\cap W_2^\perp$.`,
        solution: M`
(1) $\langle\mathbf 0,s\rangle=0$이므로 $\mathbf 0\in S^\perp$. $u,v\in S^\perp$, $c\in\mathbb R$이면 모든 $s\in S$에 대해 $\langle u+cv,s\rangle=\langle u,s\rangle+c\langle v,s\rangle=0$이므로 $u+cv\in S^\perp$.

(2) $v\in S_2^\perp$이면 모든 $s\in S_2$에 대해 $\langle v,s\rangle=0$. $S_1\subseteq S_2$이므로 모든 $s\in S_1$에 대해서도 $\langle v,s\rangle=0$, 즉 $v\in S_1^\perp$.

(3) $v\in(W_1+W_2)^\perp\iff \forall w_1\in W_1,w_2\in W_2,\ \langle v,w_1+w_2\rangle=0\iff \langle v,w_1\rangle=0\text{ 그리고 }\langle v,w_2\rangle=0\iff v\in W_1^\perp\cap W_2^\perp$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`최소제곱 직선 적합`,
        problem: M`네 점 $(-1,0),(0,1),(1,1),(2,3)$에 가장 잘 맞는 직선 $y=a+bx$를 정규방정식으로 구하고, 잔차 벡터 $\mathbf r=\mathbf b-A\hat{\mathbf x}$가 $A$의 두 열과 직교함을 확인하여라.`,
        answer: M`$y=\frac45+\frac{9}{10}x$`,
        solution: M`
$A=\begin{pmatrix}1&-1\\1&0\\1&1\\1&2\end{pmatrix}$, $\mathbf b=(0,1,1,3)^T$.
$$A^TA=\begin{pmatrix}4&2\\2&6\end{pmatrix},\qquad A^T\mathbf b=\begin{pmatrix}5\\7\end{pmatrix}.$$
$(A^TA)^{-1}=\frac1{20}\begin{pmatrix}6&-2\\-2&4\end{pmatrix}$이므로
$$\hat{\mathbf x}=\frac1{20}\begin{pmatrix}30-14\\-10+28\end{pmatrix}=\begin{pmatrix}4/5\\9/10\end{pmatrix}.$$
직선은 $y=\frac45+\frac{9}{10}x$. 예측값 $A\hat{\mathbf x}=(-\frac1{10},\frac{8}{10},\frac{17}{10},\frac{26}{10})^T$, 잔차 $\mathbf r=\frac1{10}(1,2,-7,4)^T$.
실제로 $\mathbf r\cdot(1,1,1,1)=\frac{1+2-7+4}{10}=0$, $\mathbf r\cdot(-1,0,1,2)=\frac{-1+0-7+8}{10}=0$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`$A^TA$의 영공간과 가역성`,
        problem: M`실행렬 $A\in M_{m\times n}(\mathbb R)$에 대해 $\mathcal N(A^TA)=\mathcal N(A)$이고 $\operatorname{rank}(A^TA)=\operatorname{rank}(A)$임을 증명하여라. 특히 $A^TA$가 가역일 필요충분조건이 $A$의 열들이 일차독립인 것임을 결론지어라.`,
        solution: M`
$\mathcal N(A)\subseteq\mathcal N(A^TA)$는 자명하다($A\mathbf x=\mathbf 0\Rightarrow A^TA\mathbf x=\mathbf 0$).
반대로 $A^TA\mathbf x=\mathbf 0$이면 양변 왼쪽에 $\mathbf x^T$를 곱해
$$\|A\mathbf x\|^2=(A\mathbf x)^T(A\mathbf x)=\mathbf x^T A^TA\mathbf x=0\implies A\mathbf x=\mathbf 0.$$
따라서 $\mathcal N(A^TA)=\mathcal N(A)$.

차원 정리에 의해 $\operatorname{rank}(A^TA)=n-\dim\mathcal N(A^TA)=n-\dim\mathcal N(A)=\operatorname{rank}(A)$.
따라서 $A^TA\in M_n(\mathbb R)$ 가역 $\iff\operatorname{rank}(A^TA)=n\iff\operatorname{rank}(A)=n\iff A$의 열들이 일차독립.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`직교사영 행렬의 고유값과 대각합`,
        problem: M`$P\in M_n(\mathbb R)$가 직교사영 행렬($P^2=P=P^T$)일 때, $P$의 고유값은 $0$ 또는 $1$뿐이며 $\operatorname{rank}(P)=\operatorname{tr}(P)$임을 증명하여라.`,
        solution: M`
$P\mathbf v=\lambda\mathbf v$ ($\mathbf v\ne\mathbf 0$)이면 $\lambda\mathbf v=P\mathbf v=P^2\mathbf v=\lambda^2\mathbf v$, 즉 $(\lambda^2-\lambda)\mathbf v=\mathbf 0$이므로 $\lambda\in\{0,1\}$.
$P$는 실대칭이므로 직교대각화 가능($P=QDQ^T$)이고, $D$의 대각성분은 고유값 $1$이 $r=\operatorname{rank}P$개, $0$이 $n-r$개다.
대각합은 유사 불변량이므로 $\operatorname{tr}(P)=\operatorname{tr}(D)=r\cdot 1+(n-r)\cdot 0=\operatorname{rank}(P)$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`르장드르 기저를 이용한 $|x|$의 이차 최소제곱 근사`,
        problem: M`$C[-1,1]$에 내적 $\langle f,g\rangle=\int_{-1}^1 f(x)g(x)\,dx$를 줄 때, 직교기저 $\{1,\ x,\ x^2-\frac13\}$을 이용하여 $f(x)=|x|$의 $P_2[-1,1]$ 위로의 최소제곱 근사 다항식 $p^*(x)$를 구하여라.`,
        answer: M`$p^*(x)=\frac{3}{16}+\frac{15}{16}x^2$`,
        solution: M`
각 기저의 노름 제곱은 $\|1\|^2=2$, $\|x\|^2=\frac23$, $\|x^2-\frac13\|^2=\int_{-1}^1(x^4-\frac23 x^2+\frac19)\,dx=\frac{8}{45}$.
$|x|$는 짝함수이므로 $\langle |x|,x\rangle=0$이고,
$$\langle |x|,1\rangle=2\int_0^1 x\,dx=1,\qquad \langle |x|,x^2-\tfrac13\rangle=2\int_0^1\!\left(x^3-\tfrac13 x\right)dx=2\!\left(\tfrac14-\tfrac16\right)=\frac16.$$
따라서
$$p^*(x)=\frac12\cdot 1+\frac{1/6}{8/45}\!\left(x^2-\frac13\right)=\frac12+\frac{15}{16}\!\left(x^2-\frac13\right)=\frac{3}{16}+\frac{15}{16}x^2.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`프레드홀름 대안(Fredholm Alternative)`,
        problem: M`$A\in M_{m\times n}(\mathbb R)$, $\mathbf b\in\mathbb R^m$에 대해 다음 두 명제 중 정확히 하나만 성립함을 증명하여라:
(i) $A\mathbf x=\mathbf b$는 해를 가진다.
(ii) $A^T\mathbf y=\mathbf 0$이고 $\mathbf y^T\mathbf b\ne 0$인 $\mathbf y\in\mathbb R^m$가 존재한다.`,
        solution: M`
4대 기본부분공간의 직교 정리에 의해 $\mathcal R(A)=\mathcal N(A^T)^\perp$이다.
따라서
$$A\mathbf x=\mathbf b\text{가 해를 가진다}\iff \mathbf b\in\mathcal R(A)\iff \mathbf b\in\mathcal N(A^T)^\perp\iff \forall\mathbf y\in\mathcal N(A^T),\ \mathbf y^T\mathbf b=0.$$
이 명제의 부정이 정확히 "$\mathbf y\in\mathcal N(A^T)$ (즉 $A^T\mathbf y=\mathbf 0$)이면서 $\mathbf y^T\mathbf b\ne 0$인 $\mathbf y$가 존재한다"이므로 (i)과 (ii) 중 정확히 하나만 성립한다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`두 직교사영의 합과 곱`,
        problem: M`$P,Q\in M_n(\mathbb R)$가 각각 부분공간 $U,W$로의 직교사영 행렬일 때 다음을 증명하여라.
(1) $P+Q$가 직교사영 $\iff PQ=0$ ($\iff U\perp W$).
(2) $PQ$가 직교사영 $\iff PQ=QP$, 이때 $PQ$는 $U\cap W$로의 직교사영이다.`,
        hint: M`(1) $(P+Q)^2=P+Q$에서 $PQ+QP=0$을 얻은 뒤 왼쪽·오른쪽에 $P$를 곱하라.`,
        solution: M`
(1) $P+Q$는 이미 대칭이다. $(P+Q)^2=P+Q\iff P^2+PQ+QP+Q^2=P+Q\iff PQ+QP=0$.
($\Leftarrow$) $PQ=0$이면 $QP=(PQ)^T=0$이므로 성립.
($\Rightarrow$) $PQ+QP=0$의 왼쪽에 $P$를 곱하면 $PQ+PQP=0$, 오른쪽에 $P$를 곱하면 $PQP+QP=0$. 두 식을 빼면 $PQ=QP$. 다시 $PQ+QP=0$에 넣으면 $2PQ=0\Rightarrow PQ=0$. 이는 $\mathcal R(Q)\subseteq\mathcal N(P)=U^\perp$, 즉 $U\perp W$와 동치.

(2) ($\Rightarrow$) $PQ$가 직교사영이면 대칭이므로 $PQ=(PQ)^T=Q^TP^T=QP$.
($\Leftarrow$) $PQ=QP$이면 $(PQ)^T=QP=PQ$이고 $(PQ)^2=P(QP)Q=P^2Q^2=PQ$이므로 직교사영이다.
상 공간: $\mathcal R(PQ)\subseteq\mathcal R(P)=U$이고 $PQ=QP$이므로 $\mathcal R(PQ)\subseteq\mathcal R(Q)=W$, 즉 $\mathcal R(PQ)\subseteq U\cap W$. 반대로 $\mathbf v\in U\cap W$이면 $PQ\mathbf v=P\mathbf v=\mathbf v\in\mathcal R(PQ)$. 따라서 $\mathcal R(PQ)=U\cap W$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`최소노름 최소제곱해의 유일성`,
        problem: M`$A\in M_{m\times n}(\mathbb R)$가 열종속이어도 $A\mathbf x=\mathbf b$의 최소제곱해들 중 유클리드 노름 $\|\hat{\mathbf x}\|_2$가 최소인 해 $\mathbf x^+$는 유일하게 존재하며, $\mathbf x^+\in\mathcal R(A^T)$로 특징지어짐을 증명하여라.`,
        hint: M`임의의 최소제곱해 $\hat{\mathbf x}$를 $\mathbb R^n=\mathcal R(A^T)\oplus\mathcal N(A)$로 직교분해하라.`,
        solution: M`
한 최소제곱해 $\hat{\mathbf x}_0$를 택하면, 임의의 최소제곱해는 $\hat{\mathbf x}=\hat{\mathbf x}_0+\mathbf z$ ($\mathbf z\in\mathcal N(A)$) 꼴이다($A\hat{\mathbf x}=P_{\mathcal R(A)}\mathbf b=A\hat{\mathbf x}_0$).
$\mathbb R^n=\mathcal R(A^T)\oplus\mathcal N(A)$로 $\hat{\mathbf x}_0=\mathbf x^++\mathbf z_0$ ($\mathbf x^+\in\mathcal R(A^T),\ \mathbf z_0\in\mathcal N(A)$)라 쓰면, $\mathbf x^+$도 최소제곱해이고 임의의 최소제곱해는 $\mathbf x^++\mathbf h$ ($\mathbf h\in\mathcal N(A)$) 꼴이다.
$\mathbf x^+\perp\mathbf h$이므로 피타고라스 정리에 의해
$$\|\mathbf x^++\mathbf h\|^2=\|\mathbf x^+\|^2+\|\mathbf h\|^2\ge\|\mathbf x^+\|^2,$$
등호는 $\mathbf h=\mathbf 0$일 때뿐이다. 따라서 $\mathcal R(A^T)$에 속하는 최소제곱해 $\mathbf x^+$가 유일한 최소노름 최소제곱해다(무어-펜로즈 유사역행렬 $\mathbf x^+=A^+\mathbf b$).`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`가중 최소제곱법(Weighted Least Squares)`,
        problem: M`측정 오차의 신뢰도가 다를 때 양의 정부호 대칭행렬 $W\in M_m(\mathbb R)$로 내적 $\langle\mathbf u,\mathbf v\rangle_W=\mathbf u^TW\mathbf v$를 정의하고 $\|A\mathbf x-\mathbf b\|_W^2=(A\mathbf x-\mathbf b)^TW(A\mathbf x-\mathbf b)$를 최소화하려 한다.
(1) 최적해 $\hat{\mathbf x}$가 가중 정규방정식 $A^TWA\hat{\mathbf x}=A^TW\mathbf b$를 만족함을 증명하여라.
(2) $W=\operatorname{diag}(w_1,\dots,w_m)$ ($w_i>0$)일 때 이 문제의 의미를 설명하여라.`,
        solution: M`
(1) 내적 $\langle\cdot,\cdot\rangle_W$에서 $\mathcal R(A)$ 위로의 직교사영 조건은 잔차 $\mathbf b-A\hat{\mathbf x}$가 모든 $A\mathbf z\in\mathcal R(A)$와 $W$-직교하는 것이다:
$$\forall\mathbf z\in\mathbb R^n,\quad 0=\langle A\mathbf z,\mathbf b-A\hat{\mathbf x}\rangle_W=\mathbf z^T A^TW(\mathbf b-A\hat{\mathbf x}).$$
이는 $A^TW(\mathbf b-A\hat{\mathbf x})=\mathbf 0$, 즉 $A^TWA\hat{\mathbf x}=A^TW\mathbf b$와 동치다.

(2) $W=\operatorname{diag}(w_1,\dots,w_m)$이면 목적함수는 $\sum_{i=1}^m w_i\big((A\mathbf x)_i-b_i\big)^2$이다. 분산이 $\sigma_i^2$인 독립 관측에서는 $w_i=1/\sigma_i^2$로 두어 정밀도가 높은(분산이 작은) 데이터에 더 큰 가중치를 부여하는 가중 회귀가 된다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-complex-la',
    title: '복소벡터공간, 정규행렬과 복소 스펙트럼 정리',
    summary: M`복소내적과 수반행렬 $A^*$, 에르미트·반에르미트·유니타리·정규 행렬, 슈어 삼각화 정리, 복소 스펙트럼 정리, 실대칭·직교 스펙트럼 정리 재유도와 특이값 분해(SVD) 연결.`,
    easy: M`실수 행렬은 회전행렬처럼 실수 고유값이 없을 수 있지만, **복소수 $\mathbb C$**로 올라가면 대수학의 기본정리 덕분에 모든 행렬이 고유값을 가진다.

- 복소내적에서는 길이가 항상 $0$ 이상이 되도록 한쪽 성분에 켤레를 취한다($\langle\mathbf u,\mathbf v\rangle=\mathbf v^*\mathbf u$). 전치 $A^T$의 복소 버전이 켤레전치(수반행렬) $A^*=\overline{A}^T$다.
- **슈어 삼각화 정리**: 모든 복소 정방행렬은 유니타리 변환으로 상삼각행렬이 된다. 대각화가 불가능한 행렬도 직교좌표계에서 최소한 상삼각까지는 정리된다는 뜻이다.
- 그중 $A^*A=AA^*$를 만족하는 **정규행렬**은 상삼각이 자동으로 대각이 된다 — 이것이 **복소 스펙트럼 정리**(유니타리 대각화 $\iff$ 정규행렬)다.
- 에르미트·유니타리·실대칭·직교행렬이 모두 정규행렬의 특수한 경우이고, 일반 직사각행렬 $A$에서 $A^*A$에 스펙트럼 정리를 적용하면 바로 **특이값 분해(SVD)**가 나온다.`,
    concept: M`
**복소내적(Hermitian Inner Product).** 복소벡터공간 $V$ 위의 함수 $\langle\cdot,\cdot\rangle:V\times V\to\mathbb C$가 (1) 첫 성분에 선형, (2) 켤레대칭 $\langle u,v\rangle=\overline{\langle v,u\rangle}$ (따라서 둘째 성분에 반선형 $\langle u,cv\rangle=\bar c\langle u,v\rangle$ — 반쌍선형성, sesquilinearity), (3) 양의 정부호 $\langle v,v\rangle>0$ ($v\ne\mathbf 0$)을 만족하면 복소내적이다. $\mathbb C^n$의 표준내적은
$$\langle\mathbf u,\mathbf v\rangle=\sum_{i=1}^n u_i\overline{v_i}=\mathbf v^*\mathbf u,\qquad \|\mathbf u\|=\sqrt{\mathbf u^*\mathbf u}.$$
코시-슈바르츠 부등식 $|\langle u,v\rangle|\le\|u\|\|v\|$와 삼각부등식이 그대로 성립한다.

**수반연산자와 수반행렬(Adjoint).** $T\in\mathcal L(V)$의 수반연산자 $T^*$는 $\langle Tu,v\rangle=\langle u,T^*v\rangle$ ($\forall u,v\in V$)로 유일하게 정의된다. 정규직교기저에서 $T^*$의 행렬은 $A$의 켤레전치(conjugate transpose) $A^*=\overline{A}^T$이다. 성질: $(AB)^*=B^*A^*$, $(cA)^*=\bar cA^*$, $(A^*)^*=A$.

**특수 행렬족(모두 정규행렬의 부분족).** $A\in M_n(\mathbb C)$에 대해:
- **에르미트(Hermitian / 자기수반)**: $A^*=A$. 고유값은 모두 실수. (실행렬이면 실대칭.)
- **반에르미트(Skew-Hermitian)**: $A^*=-A$. 고유값은 모두 순허수 또는 $0$.
- **유니타리(Unitary)**: $A^*A=AA^*=I$. 내적과 노름을 보존($\|U\mathbf x\|=\|\mathbf x\|$), 고유값은 모두 $|\lambda|=1$. (실행렬이면 직교행렬.)
- **정규(Normal)**: $A^*A=AA^*$. 동치조건은 모든 $\mathbf x\in\mathbb C^n$에 대해 $\|A\mathbf x\|=\|A^*\mathbf x\|$.

**슈어 삼각화 정리(Schur's Triangularization Theorem).** 임의의 $A\in M_n(\mathbb C)$에 대해 유니타리 행렬 $U$와 상삼각행렬 $T$가 존재하여
$$U^*AU=T.$$
$T$의 대각성분은 $A$의 고유값(중복도 포함)이다. 따라서 $\operatorname{tr}A=\sum\lambda_i$, $\det A=\prod\lambda_i$가 즉시 나온다.

**복소 스펙트럼 정리(Complex Spectral Theorem).** $A\in M_n(\mathbb C)$에 대해 다음은 동치다:
(1) $A$는 정규행렬이다($A^*A=AA^*$).
(2) $A$는 유니타리 대각화 가능하다($U^*AU=D$, $U$ 유니타리, $D$ 대각).
(3) $\mathbb C^n$은 $A$의 고유벡터들로 이루어진 정규직교기저를 가진다.

**실수 스펙트럼 정리 재유도와 특이값 분해(SVD) 연결.**
- **실대칭행렬** $A=A^T\in M_n(\mathbb R)$는 에르미트이므로 고유값이 모두 실수다. 슈어 삼각화의 각 단계를 실수 고유벡터와 실직교행렬로 수행하면 $Q^TAQ=D$ (실 스펙트럼 정리)를 얻는다.
- **실직교행렬** $Q\in O(n)$은 복소에서 유니타리 대각화(고유값 $|\lambda|=1$, 비실수 고유값은 켤레쌍)되며, 실수에서는 $1\times 1$ 블록 $(\pm 1)$과 $2\times 2$ 회전블록으로 직교 블록대각화된다.
- **특이값 분해(SVD)**: 임의의 직사각행렬 $A\in M_{m\times n}(\mathbb C)$에 대해 $A^*A$는 에르미트 양의 반정부호($\mathbf x^*A^*A\mathbf x=\|A\mathbf x\|^2\ge 0$)다. 스펙트럼 정리로 $A^*A$의 양의 고유값 $\sigma_1^2\ge\cdots\ge\sigma_r^2>0$과 정규직교 고유기저 $\{\mathbf v_1,\dots,\mathbf v_n\}$을 잡고 $\mathbf u_i=\frac{1}{\sigma_i}A\mathbf v_i$ ($1\le i\le r$)를 $\mathbb C^m$의 정규직교기저로 확장하면
$$A=U\Sigma V^*$$
($U\in U(m),\ V\in U(n)$, $\Sigma$의 대각성분은 특이값 $\sigma_1\ge\cdots\ge\sigma_r>0$).
`,
    proofs: [
      {
        title: '정규행렬의 기본 성질',
        statement: M`$A\in M_n(\mathbb C)$가 정규행렬($A^*A=AA^*$)이면: (1) 모든 $\mathbf x$에 대해 $\|A\mathbf x\|=\|A^*\mathbf x\|$, (2) $A\mathbf v=\lambda\mathbf v\iff A^*\mathbf v=\bar\lambda\mathbf v$, (3) 서로 다른 고유값에 대응하는 고유벡터는 직교한다.`,
        proof: M`
(1) $\|A\mathbf x\|^2=\langle A\mathbf x,A\mathbf x\rangle=\langle A^*A\mathbf x,\mathbf x\rangle=\langle AA^*\mathbf x,\mathbf x\rangle=\langle A^*\mathbf x,A^*\mathbf x\rangle=\|A^*\mathbf x\|^2$.

(2) $A-\lambda I$도 정규행렬이다: $(A-\lambda I)^*(A-\lambda I)=(A^*-\bar\lambda I)(A-\lambda I)=A^*A-\bar\lambda A-\lambda A^*+|\lambda|^2I=(A-\lambda I)(A-\lambda I)^*$.
(1)을 $A-\lambda I$에 적용하면 $\|(A-\lambda I)\mathbf v\|=\|(A^*-\bar\lambda I)\mathbf v\|$, 따라서 $A\mathbf v=\lambda\mathbf v\iff A^*\mathbf v=\bar\lambda\mathbf v$.

(3) $A\mathbf u=\lambda\mathbf u$, $A\mathbf v=\mu\mathbf v$ ($\lambda\ne\mu$)이면 (2)에 의해 $A^*\mathbf v=\bar\mu\mathbf v$.
$$\lambda\langle\mathbf u,\mathbf v\rangle=\langle A\mathbf u,\mathbf v\rangle=\langle\mathbf u,A^*\mathbf v\rangle=\langle\mathbf u,\bar\mu\mathbf v\rangle=\mu\langle\mathbf u,\mathbf v\rangle.$$
$\lambda\ne\mu$이므로 $\langle\mathbf u,\mathbf v\rangle=0$.`,
      },
      {
        title: '슈어 삼각화 정리(Schur Triangularization)',
        statement: M`임의의 $A\in M_n(\mathbb C)$에 대해 유니타리 행렬 $U$와 상삼각행렬 $T$가 존재하여 $U^*AU=T$이다.`,
        proof: M`
$n$에 대한 귀납법으로 증명한다. $n=1$이면 $U=(1)$로 자명하다. $n-1$에서 성립한다고 가정하자.
대수학의 기본정리에 의해 $A$는 복소 고유값 $\lambda_1$과 단위 고유벡터 $\mathbf u_1$ ($\|\mathbf u_1\|=1$)을 가진다. 그람-슈미트 과정으로 $\mathbf u_1$을 $\mathbb C^n$의 정규직교기저 $\{\mathbf u_1,\mathbf u_2,\dots,\mathbf u_n\}$으로 확장하고 이를 열로 모아 유니타리 행렬 $U_1$을 만든다.
$A\mathbf u_1=\lambda_1\mathbf u_1$이고 $\mathbf u_j^*\mathbf u_1=\delta_{j1}$이므로
$$U_1^*AU_1=\begin{pmatrix}\lambda_1&\mathbf w^*\\0&B\end{pmatrix}\qquad(B\in M_{n-1}(\mathbb C)).$$
귀납가정에 의해 $(n-1)\times(n-1)$ 유니타리 행렬 $V$가 존재하여 $V^*BV=T_1$이 상삼각이다. $U_2=\begin{pmatrix}1&0\\0&V\end{pmatrix}$라 두면 $U_2$는 유니타리이고 $U=U_1U_2$도 유니타리이며
$$U^*AU=U_2^*(U_1^*AU_1)U_2=\begin{pmatrix}\lambda_1&\mathbf w^*V\\0&V^*BV\end{pmatrix}=\begin{pmatrix}\lambda_1&\mathbf w^*V\\0&T_1\end{pmatrix}$$
는 상삼각행렬이다.`,
      },
      {
        title: '복소 스펙트럼 정리',
        statement: M`$A\in M_n(\mathbb C)$가 유니타리 대각화 가능할 필요충분조건은 $A$가 정규행렬($A^*A=AA^*$)인 것이다.`,
        proof: M`
($\Rightarrow$) $U^*AU=D$ ($U$ 유니타리, $D$ 대각)이면 $A=UDU^*$, $A^*=UD^*U^*$이므로
$$A^*A=UD^*DU^*=UDD^*U^*=AA^*$$
(대각행렬끼리는 가환).

($\Leftarrow$) 슈어 삼각화 정리에 의해 유니타리 $U$가 존재해 $T=U^*AU$가 상삼각이다. $A$가 정규이면 $T$도 정규다:
$$T^*T=U^*A^*UU^*AU=U^*A^*AU=U^*AA^*U=TT^*.$$
이제 **상삼각 정규행렬 $T=(t_{ij})$는 대각행렬**임을 보인다. $T^*T=TT^*$의 $(1,1)$ 성분을 비교하면
$$|t_{11}|^2=\sum_{k=1}^n |t_{1k}|^2\implies t_{12}=t_{13}=\cdots=t_{1n}=0.$$
귀납적으로 $i-1$행까지 대각 외 성분이 모두 $0$이면 $(i,i)$ 성분을 비교해
$$|t_{ii}|^2=\sum_{k=i}^n |t_{ik}|^2\implies t_{i,i+1}=\cdots=t_{in}=0.$$
따라서 $T$는 대각행렬이다.`,
      },
      {
        title: '특이값 분해(SVD)의 존재성',
        statement: M`임의의 행렬 $A\in M_{m\times n}(\mathbb C)$ ($\operatorname{rank}A=r$)에 대해 유니타리 행렬 $U\in U(m),\ V\in U(n)$과 특이값 $\sigma_1\ge\cdots\ge\sigma_r>0$이 존재하여 $A=U\Sigma V^*$이다.`,
        proof: M`
$H=A^*A\in M_n(\mathbb C)$는 에르미트($H^*=H$)이고 모든 $\mathbf x$에 대해 $\mathbf x^*H\mathbf x=\|A\mathbf x\|^2\ge 0$이므로 고유값이 모두 음이 아닌 실수다. 스펙트럼 정리로 $H$의 고유값을 $\lambda_1\ge\cdots\ge\lambda_r>0=\lambda_{r+1}=\cdots=\lambda_n$으로 배열하고 대응하는 정규직교 고유기저 $\{\mathbf v_1,\dots,\mathbf v_n\}$을 잡는다($r=\operatorname{rank}(A^*A)=\operatorname{rank}A$).

$\sigma_i=\sqrt{\lambda_i}$ ($1\le i\le r$)로 두고 $\mathbf u_i=\frac1{\sigma_i}A\mathbf v_i\in\mathbb C^m$을 정의하면 $1\le i,j\le r$에 대해
$$\langle\mathbf u_i,\mathbf u_j\rangle=\frac1{\sigma_i\sigma_j}\langle A\mathbf v_i,A\mathbf v_j\rangle=\frac1{\sigma_i\sigma_j}\langle A^*A\mathbf v_i,\mathbf v_j\rangle=\frac{\sigma_i^2}{\sigma_i\sigma_j}\delta_{ij}=\delta_{ij}.$$
즉 $\{\mathbf u_1,\dots,\mathbf u_r\}$은 $\mathbb C^m$의 정규직교 집합이다. 이를 정규직교기저 $\{\mathbf u_1,\dots,\mathbf u_m\}$으로 확장하여 $U=[\mathbf u_1\cdots\mathbf u_m]$, $V=[\mathbf v_1\cdots\mathbf v_n]$을 만들면 $A\mathbf v_i=\sigma_i\mathbf u_i$ ($i\le r$)이고 $A\mathbf v_i=\mathbf 0$ ($i>r$, $\|A\mathbf v_i\|^2=\lambda_i=0$)이므로 $AV=U\Sigma$, 즉 $A=U\Sigma V^*$.`,
      },
    ],
    examples: [
      {
        title: '에르미트 행렬의 유니타리 대각화',
        problem: M`에르미트 행렬 $A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$을 유니타리 대각화($U^*AU=D$)하여라.`,
        solution: M`
특성다항식은
$$\det(\lambda I-A)=(\lambda-2)(\lambda-3)-(1-i)(1+i)=\lambda^2-5\lambda+4=(\lambda-1)(\lambda-4).$$
고유값은 모두 실수 $\lambda_1=1,\ \lambda_2=4$이다.
- $\lambda_1=1$: $A-I=\begin{pmatrix}1&1-i\\1+i&2\end{pmatrix}\Rightarrow\mathbf v_1=(1-i,-1)^T$, $\|\mathbf v_1\|=\sqrt3$, $\mathbf u_1=\frac1{\sqrt3}\begin{pmatrix}1-i\\-1\end{pmatrix}$.
- $\lambda_2=4$: $A-4I=\begin{pmatrix}-2&1-i\\1+i&-1\end{pmatrix}\Rightarrow\mathbf v_2=(1,1+i)^T$, $\|\mathbf v_2\|=\sqrt3$, $\mathbf u_2=\frac1{\sqrt3}\begin{pmatrix}1\\1+i\end{pmatrix}$.

직교 확인: $\langle\mathbf u_1,\mathbf u_2\rangle=\frac13\big((1-i)\cdot 1+(-1)(1-i)\big)=0$.
따라서 $U=\frac1{\sqrt3}\begin{pmatrix}1-i&1\\-1&1+i\end{pmatrix}$, $D=\operatorname{diag}(1,4)$에 대해 $U^*AU=D$.`,
      },
      {
        title: '실수 회전행렬의 복소 유니타리 대각화',
        problem: M`$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$이 정규행렬임을 확인하고, $\mathbb C$ 위에서 유니타리 대각화하여라.`,
        solution: M`
$R^*=R^T=-R$이므로 $R^*R=I=RR^*$ (유니타리이자 반에르미트, 따라서 정규).
특성다항식 $\lambda^2+1=0$에서 고유값 $\lambda_1=i,\ \lambda_2=-i$ ($|\lambda|=1$, 순허수).
- $\lambda_1=i$: $R-iI=\begin{pmatrix}-i&-1\\1&-i\end{pmatrix}\Rightarrow\mathbf u_1=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}$.
- $\lambda_2=-i$: $R+iI=\begin{pmatrix}i&-1\\1&i\end{pmatrix}\Rightarrow\mathbf u_2=\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$.

$\langle\mathbf u_1,\mathbf u_2\rangle=\frac12(1+(-i)(-i))=0$. 따라서 $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\-i&i\end{pmatrix}$에 대해 $U^*RU=\operatorname{diag}(i,-i)$.`,
      },
      {
        title: '직사각행렬의 특이값 분해(SVD)',
        problem: M`행렬 $A=\begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix}$의 특이값 분해 $A=U\Sigma V^T$를 구하여라.`,
        solution: M`
$A^TA=\begin{pmatrix}2&1\\1&2\end{pmatrix}$의 고유값은 $\lambda_1=3,\ \lambda_2=1$이므로 특이값은 $\sigma_1=\sqrt3,\ \sigma_2=1$.
정규직교 고유벡터는 $\mathbf v_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$, $\mathbf v_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}$.
좌측 특이벡터를 계산하면
$$\mathbf u_1=\frac1{\sqrt3}A\mathbf v_1=\frac1{\sqrt6}\begin{pmatrix}2\\1\\1\end{pmatrix},\qquad \mathbf u_2=\frac1{1}A\mathbf v_2=\frac1{\sqrt2}\begin{pmatrix}0\\-1\\1\end{pmatrix}.$$
$\mathbf u_1,\mathbf u_2$ 모두에 직교하는 단위벡터는 $\mathbf u_3=\frac1{\sqrt3}\begin{pmatrix}1\\-1\\-1\end{pmatrix}$.
따라서
$$U=\begin{pmatrix}\frac2{\sqrt6}&0&\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&-\frac1{\sqrt3}\\\frac1{\sqrt6}&\frac1{\sqrt2}&-\frac1{\sqrt3}\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix},\qquad V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`복소내적과 노름 계산`,
        problem: M`$\mathbb C^3$의 표준내적에서 $\mathbf u=(1,\ i,\ 1-i)^T$, $\mathbf v=(i,\ 2,\ 1+i)^T$일 때 $\langle\mathbf u,\mathbf v\rangle$, $\langle\mathbf v,\mathbf u\rangle$, $\|\mathbf u\|$, $\|\mathbf v\|$를 구하여라.`,
        answer: M`$\langle\mathbf u,\mathbf v\rangle=-i$, $\langle\mathbf v,\mathbf u\rangle=i$, $\|\mathbf u\|=2$, $\|\mathbf v\|=\sqrt7$`,
        solution: M`
$$\langle\mathbf u,\mathbf v\rangle=1\cdot\overline{i}+i\cdot\overline{2}+(1-i)\cdot\overline{1+i}=-i+2i+(1-i)^2=i-2i=-i.$$
켤레대칭으로 $\langle\mathbf v,\mathbf u\rangle=\overline{-i}=i$.
$$\|\mathbf u\|=\sqrt{1^2+|i|^2+|1-i|^2}=\sqrt{1+1+2}=2,\qquad \|\mathbf v\|=\sqrt{1+4+2}=\sqrt7.$$`,
      },
      {
        difficulty: 1,
        title: M`에르미트·반에르미트·유니타리·정규 판별`,
        problem: M`다음 세 행렬이 각각 에르미트, 반에르미트, 유니타리, 정규 행렬인지 판정하여라.
$$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix},\qquad B=\begin{pmatrix}0&i\\i&0\end{pmatrix},\qquad C=\begin{pmatrix}1&1\\0&1\end{pmatrix}$$`,
        answer: M`$A$: 정규; $B$: 반에르미트·유니타리·정규; $C$: 해당 없음`,
        solution: M`
- $A^*=\begin{pmatrix}1&-1\\1&1\end{pmatrix}$: $A^*A=AA^*=2I$이므로 정규(에르미트·반에르미트·유니타리는 아님).
- $B^*=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}=-B$이므로 반에르미트, $B^*B=I$이므로 유니타리, 따라서 정규.
- $C^*C=\begin{pmatrix}1&1\\1&2\end{pmatrix}\ne\begin{pmatrix}2&1\\1&1\end{pmatrix}=CC^*$이므로 정규조차 아니다(유니타리 대각화 불가).`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`특수 행렬들의 고유값 위치`,
        problem: M`$A\in M_n(\mathbb C)$의 고유값 $\lambda$에 대해 다음을 증명하여라.
(1) $A$가 에르미트이면 $\lambda\in\mathbb R$.
(2) $A$가 반에르미트이면 $\lambda$는 순허수(또는 $0$).
(3) $A$가 유니타리이면 $|\lambda|=1$.`,
        solution: M`
단위 고유벡터 $\mathbf v$ ($A\mathbf v=\lambda\mathbf v$, $\|\mathbf v\|=1$)를 잡는다.
(1) $\lambda=\langle A\mathbf v,\mathbf v\rangle=\langle\mathbf v,A^*\mathbf v\rangle=\langle\mathbf v,A\mathbf v\rangle=\bar\lambda\Rightarrow\lambda\in\mathbb R$.
(2) $\lambda=\langle A\mathbf v,\mathbf v\rangle=\langle\mathbf v,-A\mathbf v\rangle=-\bar\lambda\Rightarrow\operatorname{Re}\lambda=0$.
(3) $1=\|\mathbf v\|^2=\|A\mathbf v\|^2=\|\lambda\mathbf v\|^2=|\lambda|^2\Rightarrow|\lambda|=1$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`복소 편극항등식(Polarization Identity)`,
        problem: M`복소내적공간에서 임의의 $u,v$에 대해
$$\langle u,v\rangle=\frac14\Big(\|u+v\|^2-\|u-v\|^2+i\|u+iv\|^2-i\|u-iv\|^2\Big)$$
임을 증명하여라.`,
        solution: M`
$\|u\pm v\|^2=\|u\|^2+\|v\|^2\pm(\langle u,v\rangle+\langle v,u\rangle)$이므로
$$\|u+v\|^2-\|u-v\|^2=2\langle u,v\rangle+2\langle v,u\rangle.$$
한편 $\langle u,iv\rangle=-i\langle u,v\rangle$, $\langle iv,u\rangle=i\langle v,u\rangle$이므로
$$\|u\pm iv\|^2=\|u\|^2+\|v\|^2\pm(-i\langle u,v\rangle+i\langle v,u\rangle),$$
$$i(\|u+iv\|^2-\|u-iv\|^2)=i(-2i\langle u,v\rangle+2i\langle v,u\rangle)=2\langle u,v\rangle-2\langle v,u\rangle.$$
두 식을 더하고 $4$로 나누면 $\langle u,v\rangle$가 된다.`,
      },
      {
        difficulty: 2,
        title: M`비정규 행렬의 슈어 삼각화`,
        problem: M`행렬 $A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}$이 대각화 불가능함을 확인하고, 유니타리 행렬 $U$와 상삼각행렬 $T$를 구해 $U^*AU=T$ (슈어 분해)로 나타내어라.`,
        answer: M`$U=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$, $T=\begin{pmatrix}2&2\\0&2\end{pmatrix}$`,
        solution: M`
$p_A(\lambda)=(\lambda-1)(\lambda-3)+1=(\lambda-2)^2$이므로 고유값은 $\lambda=2$ 중근.
$A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$은 계수 $1$이므로 기하적 중복도가 $1<2$ — 대각화 불가.
단위 고유벡터 $\mathbf u_1=\frac1{\sqrt2}(1,1)^T$와 이에 직교하는 단위벡터 $\mathbf u_2=\frac1{\sqrt2}(-1,1)^T$로 $U=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$을 만들면
$$U^*AU=\frac12\begin{pmatrix}1&1\\-1&1\end{pmatrix}\begin{pmatrix}1&1\\-1&3\end{pmatrix}\begin{pmatrix}1&-1\\1&1\end{pmatrix}=\begin{pmatrix}2&2\\0&2\end{pmatrix}.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`특이값 분해와 프로베니우스 노름`,
        problem: M`행렬 $A=\begin{pmatrix}3&2&2\\2&3&-2\end{pmatrix}$의 특이값 분해 $A=U\Sigma V^T$를 구하고, 프로베니우스 노름 제곱 $\|A\|_F^2=\sum_{i,j}|a_{ij}|^2$이 특이값 제곱합 $\sigma_1^2+\sigma_2^2$과 같음을 확인하여라.`,
        answer: M`$\sigma_1=5,\ \sigma_2=3$, $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $V=\begin{pmatrix}\frac1{\sqrt2}&\frac1{3\sqrt2}&\frac23\\\frac1{\sqrt2}&-\frac1{3\sqrt2}&-\frac23\\0&\frac4{3\sqrt2}&-\frac13\end{pmatrix}$`,
        solution: M`
$AA^T=\begin{pmatrix}17&8\\8&17\end{pmatrix}$의 고유값은 $25,9$이므로 특이값은 $\sigma_1=5,\ \sigma_2=3$.
$AA^T$의 정규직교 고유벡터는 $\mathbf u_1=\frac1{\sqrt2}(1,1)^T$, $\mathbf u_2=\frac1{\sqrt2}(1,-1)^T$.
우측 특이벡터는 $\mathbf v_i=\frac1{\sigma_i}A^T\mathbf u_i$로 구한다:
$$\mathbf v_1=\frac1{5\sqrt2}(5,5,0)^T=\frac1{\sqrt2}(1,1,0)^T,\qquad \mathbf v_2=\frac1{3\sqrt2}(1,-1,4)^T.$$
$\mathcal N(A)$에서 $\mathbf v_1,\mathbf v_2$에 직교하는 단위벡터는 $\mathbf v_3=\frac13(2,-2,-1)^T$.
프로베니우스 노름 확인: $\|A\|_F^2=9+4+4+4+9+4=34=5^2+3^2=\sigma_1^2+\sigma_2^2$ (일반적으로 $\|A\|_F^2=\operatorname{tr}(A^*A)=\sum\sigma_i^2$).`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`에르미트 분해(카르테시안 분해)와 정규성`,
        problem: M`임의의 $A\in M_n(\mathbb C)$는 에르미트 행렬 $H,K$에 대해 $A=H+iK$로 유일하게 표현되며, $A$가 정규행렬일 필요충분조건은 $HK=KH$인 것임을 증명하여라.`,
        solution: M`
$H=\frac{A+A^*}{2}$, $K=\frac{A-A^*}{2i}$로 두면 $H^*=H$, $K^*=K$이고 $H+iK=A$.
유일성: $A=H+iK$이면 $A^*=H-iK$이므로 두 식을 더하고 빼면 $H,K$가 유일하게 결정된다.

정규성 조건:
$$A^*A=(H-iK)(H+iK)=H^2+K^2+i(HK-KH),$$
$$AA^*=(H+iK)(H-iK)=H^2+K^2-i(HK-KH).$$
따라서 $A^*A=AA^*\iff 2i(HK-KH)=0\iff HK=KH$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`유니타리 행렬의 동치조건`,
        problem: M`$U\in M_n(\mathbb C)$에 대해 다음 세 조건이 동치임을 증명하여라:
(1) $U^*U=I$, (2) 모든 $\mathbf x,\mathbf y\in\mathbb C^n$에 대해 $\langle U\mathbf x,U\mathbf y\rangle=\langle\mathbf x,\mathbf y\rangle$, (3) 모든 $\mathbf x\in\mathbb C^n$에 대해 $\|U\mathbf x\|=\|\mathbf x\|$.`,
        solution: M`
(1)$\Rightarrow$(2): $\langle U\mathbf x,U\mathbf y\rangle=\langle U^*U\mathbf x,\mathbf y\rangle=\langle\mathbf x,\mathbf y\rangle$.
(2)$\Rightarrow$(3): $\mathbf y=\mathbf x$를 대입하면 $\|U\mathbf x\|^2=\|\mathbf x\|^2$.
(3)$\Rightarrow$(2): 복소 편극항등식(문제 4)에 의해 내적은 노름만으로 결정되므로, $U$가 모든 벡터의 노름을 보존하면 내적도 보존한다.
(2)$\Rightarrow$(1): $\langle(U^*U-I)\mathbf x,\mathbf y\rangle=0$이 모든 $\mathbf x,\mathbf y$에 성립하므로 표준기저를 대입하면 $U^*U-I=0$, 즉 $U^*U=I$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`정규행렬의 수반은 자신의 다항식`,
        problem: M`$A\in M_n(\mathbb C)$가 정규행렬이면 적당한 복소 다항식 $p(z)$가 존재하여 $A^*=p(A)$임을 증명하여라.`,
        hint: M`복소 스펙트럼 정리 $A=UDU^*$와 라그랑주 보간 다항식을 이용하라.`,
        solution: M`
복소 스펙트럼 정리에 의해 유니타리 $U$와 대각행렬 $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$이 존재하여 $A=UDU^*$, $A^*=UD^*U^*$이다.
$A$의 서로 다른 고유값들을 $\mu_1,\dots,\mu_k$라 하자. 라그랑주 보간 공식으로 $p(\mu_j)=\overline{\mu_j}$ ($j=1,\dots,k$)를 만족하는 다항식 $p(z)$를 잡으면 $p(D)=\operatorname{diag}(p(\lambda_1),\dots,p(\lambda_n))=D^*$.
따라서 $p(A)=Up(D)U^*=UD^*U^*=A^*$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`가환 정규행렬의 동시 유니타리 대각화`,
        problem: M`두 정규행렬 $A,B\in M_n(\mathbb C)$가 가환($AB=BA$)일 필요충분조건은 하나의 유니타리 행렬 $U$가 존재해 $U^*AU$와 $U^*BU$가 동시에 대각행렬이 되는 것임을 증명하여라.`,
        hint: M`$A$의 각 고유공간 $E_\lambda(A)$가 $B$-불변이자 $B^*$-불변임을 보여 $E_\lambda(A)$ 위에서 $B$를 유니타리 대각화하라.`,
        solution: M`
($\Leftarrow$) $U^*AU=D_1$, $U^*BU=D_2$가 대각이면 $D_1D_2=D_2D_1$이므로 $AB=UD_1D_2U^*=UD_2D_1U^*=BA$.

($\Rightarrow$) $A$의 서로 다른 고유값들을 $\lambda_1,\dots,\lambda_k$, 각 고유공간을 $E_j=\ker(A-\lambda_j I)$라 하자. $A$가 정규이므로 $\mathbb C^n=E_1\oplus^\perp\cdots\oplus^\perp E_k$ (직교직합)이다.
$\mathbf v\in E_j$이면 $A(B\mathbf v)=BA\mathbf v=\lambda_j(B\mathbf v)$이므로 $B(E_j)\subseteq E_j$이다. 또한 $A$가 정규이므로 문제 9에 의해 $A^*=p(A)$이고 $AB=BA\Rightarrow A^*B=BA^*$, 양변에 수반을 취하면 $B^*A=AB^*$이므로 $E_j$는 $B^*$-불변이기도 하다.
따라서 제한 사상 $B|_{E_j}$는 $(B|_{E_j})^*=B^*|_{E_j}$를 만족하는 $E_j$ 위의 정규연산자다! 복소 스펙트럼 정리로 각 $E_j$에서 $B|_{E_j}$의 정규직교 고유기저를 구해 합치면, 이것이 $A$와 $B$ 모두의 공통 정규직교 고유기저가 된다.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`실직교행렬의 실수 블록대각화`,
        problem: M`실직교행렬 $Q\in O(n)$은 적당한 실직교행렬 $P\in O(n)$에 의해 $1\times 1$ 블록 $(\pm 1)$과 $2\times 2$ 회전블록 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$들의 블록대각행렬 $P^TQP$와 유사함을 증명하여라.`,
        hint: M`비실수 고유값 $\lambda=e^{i\theta}$의 고유벡터 $\mathbf v=\mathbf x+i\mathbf y$ ($\mathbf x,\mathbf y\in\mathbb R^n$)가 만드는 $2$차원 $Q$-불변 실부분공간과 그 직교여공간을 이용하라.`,
        solution: M`
$n$에 대한 귀납법으로 보인다. $Q\in O(n)$의 복소 고유값 $\lambda$는 $|\lambda|=1$이다.
- 경우 1: $\lambda=\pm 1$이 실고유값이면 실단위 고유벡터 $\mathbf u\in\mathbb R^n$이 존재한다. $W=\operatorname{span}\{\mathbf u\}$는 $Q$-불변이고 $Q$가 직교이므로 $W^\perp$도 $Q$-불변이다($\mathbf w\perp\mathbf u\Rightarrow\langle Q\mathbf w,\mathbf u\rangle=\langle\mathbf w,Q^T\mathbf u\rangle=\lambda\langle\mathbf w,\mathbf u\rangle=0$). $W^\perp$에 귀납가정을 적용한다.
- 경우 2: 비실수 고유값 $\lambda=e^{i\theta}=\cos\theta+i\sin\theta$ ($\sin\theta\ne 0$)와 고유벡터 $\mathbf v=\mathbf x+i\mathbf y$ ($\mathbf x,\mathbf y\in\mathbb R^n$)를 잡자. $Q$가 실행렬이므로 $\bar{\mathbf v}=\mathbf x-i\mathbf y$는 $\bar\lambda\ne\lambda$의 고유벡터이고, 정규성으로 $\langle\mathbf v,\bar{\mathbf v}\rangle=0$.
$$0=\langle\mathbf x+i\mathbf y,\mathbf x-i\mathbf y\rangle=(\|\mathbf x\|^2-\|\mathbf y\|^2)+2i\langle\mathbf x,\mathbf y\rangle$$
이므로 $\|\mathbf x\|=\|\mathbf y\|>0$이고 $\mathbf x\perp\mathbf y$! 정규화한 $\mathbf e_1=\frac{\mathbf x}{\|\mathbf x\|},\ \mathbf e_2=-\frac{\mathbf y}{\|\mathbf y\|}$는 $2$차원 실부분공간 $W=\operatorname{span}\{\mathbf e_1,\mathbf e_2\}$의 정규직교기저다.
$Q(\mathbf x+i\mathbf y)=(\cos\theta+i\sin\theta)(\mathbf x+i\mathbf y)=(\cos\theta\,\mathbf x-\sin\theta\,\mathbf y)+i(\sin\theta\,\mathbf x+\cos\theta\,\mathbf y)$의 실수·허수부를 비교하면
$$Q\mathbf e_1=\cos\theta\,\mathbf e_1+\sin\theta\,\mathbf e_2,\qquad Q\mathbf e_2=-\sin\theta\,\mathbf e_1+\cos\theta\,\mathbf e_2,$$
즉 $Q|_W$의 행렬이 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$이다. $W^\perp$도 $Q$-불변이므로 귀납가정으로 증명 끝.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`극분해(Polar Decomposition)`,
        problem: M`복소수 $z=e^{i\theta}r$ ($|e^{i\theta}|=1,\ r\ge 0$)의 행렬 일반화로, 임의의 $A\in M_n(\mathbb C)$는 $A=QP$ ($Q$ 유니타리, $P$ 에르미트 양의 반정부호)로 분해되며 $P=(A^*A)^{1/2}$는 유일함을 SVD를 이용해 증명하여라. ($A$가 가역이면 $Q$도 유일함을 보여라.)`,
        hint: M`$A=U\Sigma V^*=(UV^*)(V\Sigma V^*)$로 묶어 보라.`,
        solution: M`
$A$의 특이값 분해를 $A=U\Sigma V^*$ ($U,V$ 유니타리, $\Sigma=\operatorname{diag}(\sigma_1,\dots,\sigma_n)$, $\sigma_i\ge 0$)라 하자.
$$A=(UV^*)(V\Sigma V^*)=QP$$
로 두면 $Q=UV^*$는 유니타리이고 $P=V\Sigma V^*$는 에르미트이며 고유값이 모두 $\sigma_i\ge 0$이므로 양의 반정부호다.

유일성: $A=QP$이면 $A^*A=P^*Q^*QP=P^2$. 에르미트 양의 반정부호 행렬은 유일한 양의 반정부호 제곱근을 가지므로($A^*A$의 각 고유공간에서 고유값의 음이 아닌 제곱근이 유일하게 결정됨), $P=(A^*A)^{1/2}$는 유일하다.
$A$가 가역이면 $P$도 가역이므로 $Q=AP^{-1}$ 역시 유일하다.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-quadform',
    title: '쌍선형형식과 이차형식',
    summary: M`쌍선형형식과 행렬표현, 합동관계 $B=P^TAP$, 이차형식의 직교대각화(주축정리), 실베스터 관성법칙과 부호수, 양의 정부호성(실베스터 판정법), 레일리 몫과 제약 최적화.`,
    easy: M`**쌍선형형식**은 벡터 두 개를 받아 스칼라를 내놓되 양쪽 모두에 선형인 함수다(내적에서 대칭·양수 조건을 뗀 일반화). 행렬로 쓰면 $f(\mathbf x,\mathbf y)=\mathbf x^TA\mathbf y$.

- **이차형식**은 대칭 쌍선형형식에 같은 벡터를 두 번 넣은 $q(\mathbf x)=\mathbf x^TA\mathbf x$ — 이차곡선이나 다변수 헤세 행렬의 2차 항이 바로 이것이다.
- 기저를 바꾸면 행렬은 유사가 아니라 **합동** $B=P^TAP$으로 바뀐다. 특히 직교변환으로 바꾸면 교차항이 싹 사라지고 제곱합만 남는다(**주축정리**).
- 어떤 가역변환으로 제곱합을 만들어도 양수 항 개수($p$)와 음수 항 개수($q$)는 절대 안 바뀐다 — **실베스터 관성법칙**.
- $q(\mathbf x)>0$ (양의 정부호) 여부는 고유값 전부 양수, 또는 왼쪽 위부터 행렬식이 전부 양수(**실베스터 판정법**)로 판별하며, **레일리 몫**으로 제약 최대·최소값을 고유값으로 바로 구한다.`,
    concept: M`
**쌍선형형식(Bilinear Form).** 체 $F$ 위 벡터공간 $V$에서 함수 $f:V\times V\to F$가 두 변수 각각에 선형이면 쌍선형형식이라 한다. 순서기저 $\beta=\{v_1,\dots,v_n\}$에 대한 행렬표현은 $[f]_\beta=(f(v_i,v_j))\in M_n(F)$이며
$$f(u,v)=[u]_\beta^T\,[f]_\beta\,[v]_\beta.$$
$f$가 대칭($f(u,v)=f(v,u)$) $\iff [f]_\beta$가 대칭행렬.

**합동관계(Congruence).** 기저변환 행렬 $P=[I]_{\beta'}^\beta$에 대해 $[f]_{\beta'}=P^T[f]_\beta P$이다. 두 행렬 $A,B\in M_n(F)$에 대해 가역행렬 $P$가 존재해 $B=P^TAP$일 때 $A$와 $B$가 **합동(congruent)**이라 한다. 대칭성과 계수($\operatorname{rank}A$)는 합동 불변량이다(유사 불변량인 고유값 자체는 보존되지 않음!).

**이차형식(Quadratic Form).** $\operatorname{char}F\ne 2$일 때 대칭 쌍선형형식 $f$에 대해 $q(v)=f(v,v)$를 이차형식이라 한다. 편극공식 $f(u,v)=\frac12\big(q(u+v)-q(u)-q(v)\big)$에 의해 대칭 쌍선형형식과 일대일 대응한다. $\mathbb R^n$에서 임의의 이차형식은 유일한 실대칭행렬 $A$로 $q(\mathbf x)=\mathbf x^TA\mathbf x=\sum_i a_{ii}x_i^2+2\sum_{i<j}a_{ij}x_ix_j$로 쓰인다.

**주축정리(Principal Axis Theorem).** 실대칭행렬 $A$에 대해 실 스펙트럼 정리로 $Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ ($Q$ 직교)이므로 직교변수변환 $\mathbf x=Q\mathbf y$를 하면 교차항이 소거된다:
$$q(\mathbf x)=\lambda_1y_1^2+\lambda_2y_2^2+\cdots+\lambda_ny_n^2.$$

**실베스터 관성법칙(Sylvester's Law of Inertia).** 임의의 실대칭행렬 $A\in M_n(\mathbb R)$는 가역행렬 $P$에 의해 대각행렬 $\operatorname{diag}(I_p,-I_q,0_{n-p-q})$와 합동이며, 양수 개수 $p$와 음수 개수 $q$는 $P$의 선택과 무관하게 **유일**하다. 쌍 $(p,q)$ (또는 $p-q$)를 **부호수(signature)**라 한다.
- **합동 분류 정리**: 두 실대칭행렬이 $\mathbb R$ 위에서 합동 $\iff$ 부호수 $(p,q)$가 같다 (즉 양·음·영 고유값의 개수가 각각 같다).

**정부호성(Definiteness)과 실베스터 판정법.** 실대칭행렬 $A$와 이차형식 $q(\mathbf x)=\mathbf x^TA\mathbf x$에 대해:
- **양의 정부호(PD)**: $\forall\mathbf x\ne\mathbf 0,\ q(\mathbf x)>0 \iff$ 모든 고유값 $>0 \iff$ 모든 **선행 주부분행렬식(leading principal minors)** $\Delta_1,\Delta_2,\dots,\Delta_n>0$ (**실베스터 판정법**) $\iff$ 가역 $R$에 대해 $A=R^TR$ (특히 콜레스키 분해 $A=LL^T$).
- **음의 정부호(ND)**: $\forall\mathbf x\ne\mathbf 0,\ q(\mathbf x)<0 \iff$ 모든 고유값 $<0 \iff (-1)^k\Delta_k>0$ ($k=1,\dots,n$).
- **양의 반정부호(PSD)**: $\forall\mathbf x,\ q(\mathbf x)\ge 0 \iff$ 모든 고유값 $\ge 0 \iff$ **모든** 주부분행렬식이 $\ge 0$.
- **부정부호(Indefinite)**: $q(\mathbf x)$가 양수와 음수를 모두 취함 $\iff$ 양·음 고유값이 모두 존재.

**레일리 몫(Rayleigh Quotient)과 제약 최적화.** 실대칭 $A$의 고유값을 $\lambda_1\le\lambda_2\le\cdots\le\lambda_n$이라 할 때 $R_A(\mathbf x)=\dfrac{\mathbf x^TA\mathbf x}{\mathbf x^T\mathbf x}$ ($\mathbf x\ne\mathbf 0$)에 대해
$$\lambda_1=\min_{\|\mathbf x\|=1}\mathbf x^TA\mathbf x\le R_A(\mathbf x)\le\max_{\|\mathbf x\|=1}\mathbf x^TA\mathbf x=\lambda_n.$$
일반적으로 **쿠랑-피셔 최소최대 정리(Courant-Fischer Min-Max Theorem)**:
$$\lambda_k=\min_{\dim W=k}\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)=\max_{\dim W=n-k+1}\min_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x).$$
`,
    proofs: [
      {
        title: '주축정리와 합동 표준형 존재성',
        statement: M`임의의 실대칭행렬 $A\in M_n(\mathbb R)$는 직교변환으로 대각화되며, 가역행렬 $P$에 의해 $\operatorname{diag}(I_p,-I_q,0_r)$과 합동이다.`,
        proof: M`
실 스펙트럼 정리에 의해 직교행렬 $Q$가 존재하여 $Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$이다. 행·열 순서를 적당히 바꾸어 $\lambda_1,\dots,\lambda_p>0$, $\lambda_{p+1},\dots,\lambda_{p+q}<0$, 나머지 $r=n-p-q$개는 $0$이라 하자.
대각행렬 $S=\operatorname{diag}\!\left(\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_p}},\frac1{\sqrt{-\lambda_{p+1}}},\dots,\frac1{\sqrt{-\lambda_{p+q}}},1,\dots,1\right)$을 잡고 $P=QS$로 두면 $P$는 가역이고
$$P^TAP=S^T(Q^TAQ)S=\operatorname{diag}(I_p,-I_q,0_r).$$`,
      },
      {
        title: '실베스터 관성법칙(Sylvester\'s Law of Inertia)',
        statement: M`실대칭행렬 $A\in M_n(\mathbb R)$가 가역행렬 $P,R$에 의해 두 대각행렬 $D_1=\operatorname{diag}(I_p,-I_q,0_r)$과 $D_2=\operatorname{diag}(I_{p'},-I_{q'},0_{r'})$ 모두와 합동이면 $p=p'$, $q=q'$, $r=r'$이다.`,
        proof: M`
먼저 합동은 계수를 보존하므로 $p+q=\operatorname{rank}A=p'+q'$이고 $r=n-\operatorname{rank}A=r'$이다. 따라서 $p=p'$만 보이면 충분하다.

$P=[\mathbf u_1\cdots\mathbf u_n]$, $R=[\mathbf v_1\cdots\mathbf v_n]$이라 하고 두 부분공간을 잡는다:
$$V_+=\operatorname{span}\{\mathbf u_1,\dots,\mathbf u_p\},\qquad W_{\le 0}=\operatorname{span}\{\mathbf v_{p'+1},\dots,\mathbf v_n\}.$$
임의의 $\mathbf x\in V_+\setminus\{\mathbf 0\}$를 $\mathbf x=\sum_{i=1}^p c_i\mathbf u_i$로 쓰면 $\mathbf x^TA\mathbf x=\sum_{i=1}^p c_i^2>0$이다.
반면 임의의 $\mathbf y\in W_{\le 0}$를 $\mathbf y=\sum_{j=p'+1}^n d_j\mathbf v_j$로 쓰면 $\mathbf y^TA\mathbf y=-\sum_{j=p'+1}^{p'+q'} d_j^2\le 0$이다.

따라서 $V_+\cap W_{\le 0}=\{\mathbf 0\}$이어야 한다. 차원 공식에 의해
$$p+(n-p')=\dim V_++\dim W_{\le 0}=\dim(V_++W_{\le 0})\le n\implies p\le p'.$$
대칭성으로 $P$와 $R$의 역할을 바꾸면 $p'\le p$이므로 $p=p'$, 따라서 $q=q'$.`,
      },
      {
        title: '실베스터 판정법(Sylvester\'s Criterion)',
        statement: M`실대칭행렬 $A\in M_n(\mathbb R)$가 양의 정부호일 필요충분조건은 모든 선행 주부분행렬식 $\Delta_k=\det A_k>0$ ($k=1,\dots,n$)인 것이다.`,
        proof: M`
($\Rightarrow$) $A$가 양의 정부호이면 임의의 $1\le k\le n$과 $\mathbf y\in\mathbb R^k\setminus\{\mathbf 0\}$에 대해 $\mathbf x=(\mathbf y^T,\mathbf 0^T)^T\in\mathbb R^n\setminus\{\mathbf 0\}$을 잡으면 $\mathbf y^TA_k\mathbf y=\mathbf x^TA\mathbf x>0$. 즉 각 선행 주부분행렬 $A_k$도 양의 정부호이므로 고유값이 모두 양수이고 $\Delta_k=\det A_k>0$.

($\Leftarrow$) $n$에 대한 귀납법을 쓴다. $n=1$이면 $A=(\Delta_1)$이고 $\Delta_1>0$이므로 자명하다. $n-1$에서 성립한다고 가정하면 $A_{n-1}$이 양의 정부호(특히 가역)이다. 블록분할 $A=\begin{pmatrix}A_{n-1}&\mathbf b\\\mathbf b^T&a_{nn}\end{pmatrix}$에 대해 블록 합동 변환
$$P^TAP=\begin{pmatrix}I_{n-1}&0\\-\mathbf b^TA_{n-1}^{-1}&1\end{pmatrix}\begin{pmatrix}A_{n-1}&\mathbf b\\\mathbf b^T&a_{nn}\end{pmatrix}\begin{pmatrix}I_{n-1}&-A_{n-1}^{-1}\mathbf b\\0&1\end{pmatrix}=\begin{pmatrix}A_{n-1}&0\\0&s\end{pmatrix}$$
을 얻는다(여기서 $s=a_{nn}-\mathbf b^TA_{n-1}^{-1}\mathbf b$는 슈어 여원소). 양변의 행렬식을 취하면 $\Delta_n=\det A=\Delta_{n-1}\cdot s$. 가정이 $\Delta_n>0,\ \Delta_{n-1}>0$이므로 $s>0$이다. 이제 $A_{n-1}$과 $(s)$가 모두 양의 정부호이므로 블록대각행렬 $\operatorname{diag}(A_{n-1},s)$가 양의 정부호이고, 이와 합동인 $A$도 양의 정부호다.`,
      },
      {
        title: '레일리 몫 극값 정리와 쿠랑-피셔 최소최대 정리',
        statement: M`실대칭행렬 $A\in M_n(\mathbb R)$의 고유값이 $\lambda_1\le\cdots\le\lambda_n$일 때, 모든 $\mathbf x\ne\mathbf 0$에 대해 $\lambda_1\le R_A(\mathbf x)\le\lambda_n$이며 $\lambda_k=\min_{\dim W=k}\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)$이다.`,
        proof: M`
$A$의 정규직교 고유기저 $\{\mathbf q_1,\dots,\mathbf q_n\}$ ($A\mathbf q_i=\lambda_i\mathbf q_i$)로 $\mathbf x=\sum_{i=1}^n c_i\mathbf q_i$를 전개하면
$$\mathbf x^TA\mathbf x=\sum_{i=1}^n \lambda_i c_i^2,\qquad \mathbf x^T\mathbf x=\sum_{i=1}^n c_i^2.$$
$\lambda_1\sum c_i^2\le\sum\lambda_i c_i^2\le\lambda_n\sum c_i^2$이므로 $\lambda_1\le R_A(\mathbf x)\le\lambda_n$ (등호는 각각 $\mathbf q_1,\mathbf q_n$에서 달성).

쿠랑-피셔: $W_0=\operatorname{span}\{\mathbf q_1,\dots,\mathbf q_k\}$ ($\dim W_0=k$) 위에서는 $c_{k+1}=\cdots=c_n=0$이므로 $R_A(\mathbf x)\le\lambda_k$, 따라서 $\min_{\dim W=k}\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)\le\lambda_k$.
반대로 임의의 $k$차원 부분공간 $W$와 $(n-k+1)$차원 부분공간 $U=\operatorname{span}\{\mathbf q_k,\dots,\mathbf q_n\}$에 대해
$$\dim(W\cap U)=\dim W+\dim U-\dim(W+U)\ge k+(n-k+1)-n=1.$$
따라서 $0$ 아닌 $\mathbf x^*\in W\cap U$가 존재하고, $\mathbf x^*\in U$이므로 $R_A(\mathbf x^*)\ge\lambda_k$. 즉 모든 $k$차원 $W$에서 $\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)\ge\lambda_k$. 두 부등식을 합치면 등호가 성립한다.`,
      },
    ],
    examples: [
      {
        title: M`주축정리로 $3$변수 이차형식 직교대각화`,
        problem: M`이차형식 $q(x,y,z)=2x^2+2y^2+2z^2+2xy+2xz+2yz$를 직교변수변환으로 대각화하고 부호수를 구하여라.`,
        solution: M`
대칭행렬은 $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=I_3+\mathbf 1\mathbf 1^T$ ($\mathbf 1=(1,1,1)^T$).
$\mathbf 1\mathbf 1^T$의 고유값은 $3,0,0$이므로 $A$의 고유값은 $\lambda_1=4$, $\lambda_2=\lambda_3=1$.
정규직교 고유기저:
- $\lambda_1=4$: $\mathbf q_1=\frac1{\sqrt3}(1,1,1)^T$.
- $\lambda=1$ ($x+y+z=0$): $\mathbf q_2=\frac1{\sqrt2}(1,-1,0)^T$, $\mathbf q_3=\frac1{\sqrt6}(1,1,-2)^T$.

$Q=[\mathbf q_1\ \mathbf q_2\ \mathbf q_3]$로 $\mathbf x=Q\mathbf u$를 두면 $q(\mathbf x)=4u_1^2+u_2^2+u_3^2$.
고유값이 모두 양수이므로 양의 정부호이고 부호수는 $(3,0)$.`,
      },
      {
        title: '실베스터 판정법과 라그랑주 완전제곱',
        problem: M`(1) $A(c)=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&c\end{pmatrix}$이 양의 정부호가 될 실수 $c$의 범위를 구하여라.
(2) $q(x,y,z)=x^2+3y^2+z^2+4xy-2xz+2yz$를 완전제곱의 합·차로 변형해 부호수를 구하여라.`,
        solution: M`
(1) 선행 주부분행렬식을 차례로 계산한다:
$$\Delta_1=2>0,\qquad \Delta_2=\det\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=3>0,\qquad \Delta_3=2(2c-1)-(-1)(-c)=3c-2.$$
실베스터 판정법에 의해 양의 정부호 $\iff 3c-2>0\iff c>\frac23$.

(2) $x$를 포함한 항부터 묶어 완전제곱을 만든다:
$$\begin{aligned}
q(x,y,z)&=(x+2y-z)^2-(2y-z)^2+3y^2+2yz+z^2\\
&=(x+2y-z)^2-y^2+6yz\\
&=(x+2y-z)^2-(y-3z)^2+9z^2.
\end{aligned}$$
$u_1=x+2y-z,\ u_2=y-3z,\ u_3=3z$는 가역 선형변환이고 $q=u_1^2-u_2^2+u_3^2$이므로 실베스터 관성법칙에 의해 부호수는 $(2,1)$ (부정부호).`,
      },
      {
        title: '레일리 몫을 이용한 제약 최적화',
        problem: M`$q(x,y,z)=3x^2+2xy+3y^2+5z^2$에 대해
(1) $x^2+y^2+z^2=1$일 때의 최댓값과 최솟값을 구하여라.
(2) $x^2+y^2+z^2=1$이고 $z=0$일 때의 최댓값을 구하여라.`,
        solution: M`
대칭행렬 $A=\begin{pmatrix}3&1&0\\1&3&0\\0&0&5\end{pmatrix}$의 고유값은 $\lambda_1=2,\ \lambda_2=4,\ \lambda_3=5$이고 대응하는 정규직교 고유벡터는 $\mathbf q_1=\frac1{\sqrt2}(1,-1,0)^T$, $\mathbf q_2=\frac1{\sqrt2}(1,1,0)^T$, $\mathbf q_3=(0,0,1)^T$.

(1) 레일리 몫 극값 정리에 의해 최솟값은 $\lambda_1=2$ ($\mathbf x=\pm\mathbf q_1$), 최댓값은 $\lambda_3=5$ ($\mathbf x=\pm\mathbf q_3$).

(2) 조건 $z=0$은 $\mathbf x\perp\mathbf q_3$, 즉 $\mathbf x\in\operatorname{span}\{\mathbf q_1,\mathbf q_2\}$를 뜻한다. 이 부분공간에서 레일리 몫의 최댓값은 $\lambda_2=4$이며 $\mathbf x=\pm\frac1{\sqrt2}(1,1,0)^T$에서 달성된다.`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`이차형식의 대칭행렬과 정부호성 판정`,
        problem: M`$q(x,y,z)=x^2+2y^2+4z^2-2xy+4yz$의 대칭행렬 $A$와 선행 주부분행렬식 $\Delta_1,\Delta_2,\Delta_3$을 구하고, 완전제곱으로 정리하여 정부호성과 부호수를 판정하여라.`,
        answer: M`$A=\begin{pmatrix}1&-1&0\\-1&2&2\\0&2&4\end{pmatrix}$, $\Delta_1=1,\ \Delta_2=1,\ \Delta_3=0$; 양의 반정부호, 부호수 $(2,0)$`,
        solution: M`
$A=\begin{pmatrix}1&-1&0\\-1&2&2\\0&2&4\end{pmatrix}$. 선행 주부분행렬식은 $\Delta_1=1$, $\Delta_2=2-1=1$, $\Delta_3=1(8-4)-(-1)(-4)=0$.
완전제곱으로 쓰면 $q(x,y,z)=(x-y)^2+(y+2z)^2\ge 0$.
$(1,1,-\frac12)\ne\mathbf 0$에서 $q=0$이므로 양의 정부호는 아니고 **양의 반정부호**, 부호수는 $(2,0)$.`,
      },
      {
        difficulty: 1,
        title: M`대각항이 없는 이차형식의 부호수`,
        problem: M`이차형식 $q(x,y,z)=2xy+2yz$의 부호수 $(p,q)$를 라그랑주 치환(또는 고유값 계산)으로 구하여라.`,
        answer: M`부호수 $(1,1)$ (부정부호, 계수 $2$)`,
        solution: M`
$x=u+v$, $y=u-v$로 치환하면
$$q=2(u^2-v^2)+2(u-v)z=2\!\left(u+\frac z2\right)^2-2\!\left(v+\frac z2\right)^2.$$
가역변환이므로 실베스터 관성법칙에 의해 부호수는 $(1,1)$이다.
(대칭행렬 $A=\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$의 고유값을 구해도 $\sqrt2,0,-\sqrt2$로 일치한다.)`,
      },
      {
        difficulty: 1,
        title: M`실대칭행렬의 합동 판정과 변환행렬`,
        problem: M`$A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$과 $B=\begin{pmatrix}2&0\\0&-5\end{pmatrix}$가 $\mathbb R$ 위에서 합동인지 판정하고, 합동이면 $P^TAP=B$를 만족하는 가역행렬 $P$를 하나 구하여라.`,
        answer: M`합동이다; 예: $P=\begin{pmatrix}\frac1{\sqrt3}&\sqrt{\frac52}\\\frac1{\sqrt3}&-\sqrt{\frac52}\end{pmatrix}$`,
        solution: M`
$A$의 고유값은 $3,-1$이므로 부호수 $(1,1)$이고, $B$도 부호수 $(1,1)$이므로 두 행렬은 합동이다.
$Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$에 대해 $Q^TAQ=\operatorname{diag}(3,-1)$.
$S=\operatorname{diag}\!\left(\sqrt{\frac23},\sqrt5\right)$을 곱해 $P=QS=\begin{pmatrix}\frac1{\sqrt3}&\sqrt{\frac52}\\\frac1{\sqrt3}&-\sqrt{\frac52}\end{pmatrix}$로 두면 $P^TAP=S^T(Q^TAQ)S=\operatorname{diag}(2,-5)=B$.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`쌍선형형식의 기저변환과 합동 불변량`,
        problem: M`쌍선형형식 $f:V\times V\to F$와 두 기저 $\beta,\beta'$ ($P=[I]_{\beta'}^\beta$)에 대해 $[f]_{\beta'}=P^T[f]_\beta P$임을 증명하고, 합동 행렬은 계수와 대칭성 여부가 같음을 보여라.`,
        solution: M`
임의의 $u,v\in V$에 대해 $[u]_\beta=P[u]_{\beta'}$, $[v]_\beta=P[v]_{\beta'}$이므로
$$[u]_{\beta'}^T[f]_{\beta'}[v]_{\beta'}=f(u,v)=[u]_\beta^T[f]_\beta[v]_\beta=[u]_{\beta'}^T\big(P^T[f]_\beta P\big)[v]_{\beta'}.$$
모든 좌표벡터에 대해 성립하므로 $[f]_{\beta'}=P^T[f]_\beta P$.

$B=P^TAP$ ($P$ 가역)일 때, 가역행렬을 곱해도 계수는 변하지 않으므로 $\operatorname{rank}B=\operatorname{rank}A$. 또한 $A^T=A$이면 $B^T=(P^TAP)^T=P^TA^TP=P^TAP=B$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`단위원 위 이차형식의 최대·최소`,
        problem: M`$x^2+y^2=1$일 때 $q(x,y)=5x^2+4xy+2y^2$의 최댓값과 최솟값, 그리고 각각을 달성하는 점 $(x,y)$를 구하여라.`,
        answer: M`최댓값 $6$ ($\pm\frac1{\sqrt5}(2,1)$), 최솟값 $1$ ($\pm\frac1{\sqrt5}(1,-2)$)`,
        solution: M`
$A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$의 특성다항식은 $\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)$이므로 고유값은 $\lambda_1=1,\ \lambda_2=6$.
- $\lambda_2=6$: $(A-6I)=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}\Rightarrow\mathbf q_2=\pm\frac1{\sqrt5}(2,1)^T$에서 최댓값 $6$.
- $\lambda_1=1$: $(A-I)=\begin{pmatrix}4&2\\2&1\end{pmatrix}\Rightarrow\mathbf q_1=\pm\frac1{\sqrt5}(1,-2)^T$에서 최솟값 $1$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`콜레스키 분해(Cholesky Decomposition)`,
        problem: M`실대칭행렬 $A\in M_n(\mathbb R)$가 양의 정부호일 필요충분조건은 대각성분이 모두 양수인 하삼각행렬 $L$이 존재하여 $A=LL^T$인 것임을 증명하여라.`,
        hint: M`실베스터 판정법으로 모든 $\Delta_k>0$임을 얻고, 대칭행렬의 $LDL^T$ 분해를 적용하라.`,
        solution: M`
($\Leftarrow$) $L$의 대각성분이 모두 양수이므로 $L$은 가역이다. 임의의 $\mathbf x\ne\mathbf 0$에 대해 $L^T\mathbf x\ne\mathbf 0$이고 $\mathbf x^TA\mathbf x=\mathbf x^TLL^T\mathbf x=\|L^T\mathbf x\|^2>0$, 따라서 $A$는 양의 정부호다.

($\Rightarrow$) 실베스터 판정법에 의해 모든 선행 주부분행렬식 $\Delta_k>0$이다. 따라서 $A$는 $A=L_0DL_0^T$ ($L_0$ 단위하삼각, $D=\operatorname{diag}(d_1,\dots,d_n)$)로 분해된다. 이때 각 선행 주부분행렬식은 $\Delta_k=d_1\cdots d_k$이므로 $d_k=\Delta_k/\Delta_{k-1}>0$ ($\Delta_0=1$).
$D^{1/2}=\operatorname{diag}(\sqrt{d_1},\dots,\sqrt{d_n})$으로 두고 $L=L_0D^{1/2}$로 정의하면 $L$은 대각성분이 모두 양수인 하삼각행렬이고 $LL^T=L_0DL_0^T=A$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`음의 정부호성의 실베스터 판정법`,
        problem: M`실대칭행렬 $A\in M_n(\mathbb R)$가 음의 정부호일 필요충분조건은 모든 $k=1,\dots,n$에 대해 $(-1)^k\Delta_k>0$ (즉 $\Delta_1<0,\ \Delta_2>0,\ \Delta_3<0,\dots$)임을 증명하여라.`,
        solution: M`
$A$가 음의 정부호 $\iff -A$가 양의 정부호.
$-A$의 $k\times k$ 선행 주부분행렬은 $-A_k$이므로 그 행렬식은 $\det(-A_k)=(-1)^k\det A_k=(-1)^k\Delta_k$이다.
$-A$에 실베스터 판정법을 적용하면 $-A$가 양의 정부호 $\iff \forall k=1,\dots,n,\ (-1)^k\Delta_k>0$.`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`반정부호성과 선행 주부분행렬식의 함정`,
        problem: M`모든 선행 주부분행렬식이 $\Delta_k\ge 0$이지만 양의 반정부호가 아닌 $2\times 2$ 실대칭행렬의 예를 들고, 실대칭행렬이 양의 반정부호일 필요충분조건이 왜 "**모든** 주부분행렬식 $\ge 0$"인지 설명하여라.`,
        answer: M`예: $A=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$ ($\Delta_1=0,\ \Delta_2=0$이지만 $\mathbf e_2^TA\mathbf e_2=-1<0$)`,
        solution: M`
$A=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$은 $\Delta_1=0\ge 0$, $\Delta_2=0\ge 0$이지만 $(0,1)A(0,1)^T=-1<0$이므로 양의 반정부호가 아니다.
$A$가 양의 반정부호이면 임의의 인덱스 부분집합 $I\subseteq\{1,\dots,n\}$에 대응하는 주부분행렬 $A_{I,I}$도 양의 반정부호이므로 $\det A_{I,I}\ge 0$이다. 역으로 모든 주부분행렬식이 $\ge 0$이면 임의의 $\varepsilon>0$에 대해 $A+\varepsilon I$의 모든 선행 주부분행렬식은 $\det(A_k+\varepsilon I_k)=\varepsilon^k+\sum_{j=1}^k \varepsilon^{k-j}(\text{크기 }j\text{ 주부분행렬식 합})>0$이므로 $A+\varepsilon I$가 양의 정부호이고, $\varepsilon\to 0^+$를 취하면 $A$가 양의 반정부호임을 얻는다.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`양의 정부호 행렬의 닫힘 성질`,
        problem: M`$A,B\in M_n(\mathbb R)$가 양의 정부호 대칭행렬이고 $P\in M_n(\mathbb R)$가 가역행렬일 때, (1) $A+B$, (2) $P^TAP$, (3) $A^{-1}$이 모두 양의 정부호이며, (4) $A$의 모든 대각성분 $a_{ii}>0$임을 증명하여라.`,
        solution: M`
임의의 $\mathbf x\ne\mathbf 0$에 대해:
(1) $\mathbf x^T(A+B)\mathbf x=\mathbf x^TA\mathbf x+\mathbf x^TB\mathbf x>0$.
(2) $P$ 가역이므로 $\mathbf y=P\mathbf x\ne\mathbf 0$, 따라서 $\mathbf x^T(P^TAP)\mathbf x=\mathbf y^TA\mathbf y>0$.
(3) $A$가 양의 정부호이므로 고유값이 모두 양수이고 가역이다. $\mathbf y=A^{-1}\mathbf x\ne\mathbf 0$으로 두면 $\mathbf x^TA^{-1}\mathbf x=(A\mathbf y)^T\mathbf y=\mathbf y^TA\mathbf y>0$ (또는 $A^{-1}=(A^{-1})^TA(A^{-1})$에 (2)를 적용).
(4) 표준기저벡터 $\mathbf e_i$에 대해 $a_{ii}=\mathbf e_i^TA\mathbf e_i>0$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`코시 끼워넣기 정리(Cauchy Interlacing Theorem)`,
        problem: M`실대칭행렬 $A\in M_n(\mathbb R)$의 고유값을 $\lambda_1\le\cdots\le\lambda_n$, $A$의 마지막 행과 열을 지워 얻은 $(n-1)\times(n-1)$ 주부분행렬 $B$의 고유값을 $\mu_1\le\cdots\le\mu_{n-1}$이라 할 때,
$$\lambda_1\le\mu_1\le\lambda_2\le\mu_2\le\cdots\le\mu_{n-1}\le\lambda_n$$
임을 쿠랑-피셔 정리로 증명하여라.`,
        hint: M`$B$의 이차형식은 $A$의 이차형식을 부분공간 $H=\{\mathbf x\in\mathbb R^n:x_n=0\}$으로 제한한 것이다.`,
        solution: M`
$H=\{\mathbf x\in\mathbb R^n:x_n=0\}\cong\mathbb R^{n-1}$이라 두면, $\mathbf y\in\mathbb R^{n-1}$에 대해 $\tilde{\mathbf y}=(\mathbf y^T,0)^T\in H$일 때 $R_B(\mathbf y)=R_A(\tilde{\mathbf y})$이다.
쿠랑-피셔 최소최대 정리에 의해:
1. $H$ 안의 모든 $k$차원 부분공간 $W\subseteq H$는 $\mathbb R^n$의 $k$차원 부분공간이기도 하므로
$$\lambda_k=\min_{\dim W=k,\ W\subseteq\mathbb R^n}\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)\le\min_{\dim W=k,\ W\subseteq H}\max_{\mathbf x\in W\setminus\{\mathbf 0\}}R_A(\mathbf x)=\mu_k.$$
2. 반면 최대최소 표현을 쓰면, $\mathbb R^n$의 $(n-k)$차원 부분공간 $U$에 대해 $U\cap H$는 $H$ 안에서 차원이 $\ge (n-k)-1=(n-1)-k$이다. 정확히는 $\lambda_{k+1}=\max_{\dim U=n-k}\min_{\mathbf x\in U\setminus\{\mathbf 0\}}R_A(\mathbf x)$에서 $U$를 $H$의 $(n-k)$차원 부분공간으로 제한하면
$$\lambda_{k+1}\ge\max_{\dim U=n-k,\ U\subseteq H}\min_{\mathbf x\in U\setminus\{\mathbf 0\}}R_A(\mathbf x)=\mu_k$$
($H$의 차원이 $n-1$이므로 $(n-1)-k+1=n-k$).
따라서 모든 $1\le k\le n-1$에 대해 $\lambda_k\le\mu_k\le\lambda_{k+1}$.`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`두 대칭행렬의 동시 합동 대각화`,
        problem: M`$A,B\in M_n(\mathbb R)$가 실대칭행렬이고 $A$가 양의 정부호이면, 가역행렬 $P$가 존재하여 $P^TAP=I_n$이고 $P^TBP$가 대각행렬이 됨을 증명하여라.`,
        hint: M`먼저 $A$를 $R^TAR=I_n$으로 만든 뒤, 대칭행렬 $R^TBR$을 직교대각화하라.`,
        solution: M`
$A$가 양의 정부호 대칭행렬이므로 콜레스키 분해(또는 $A=Q_1D_1Q_1^T$에서 $R=Q_1D_1^{-1/2}$)로 가역행렬 $R$을 잡아 $R^TAR=I_n$이 되게 한다.
이제 $C=R^TBR$은 실대칭행렬($C^T=R^TB^TR=C$)이므로 실 스펙트럼 정리에 의해 직교행렬 $Q$가 존재하여 $Q^TCQ=D$가 대각행렬이다.
$P=RQ$로 두면 $P$는 가역이고
$$P^TAP=Q^T(R^TAR)Q=Q^TI_nQ=I_n,\qquad P^TBP=Q^T(R^TBR)Q=Q^TCQ=D.$$
(이 정리는 역학의 연성 진동자 $M\ddot{\mathbf x}+K\mathbf x=\mathbf 0$에서 운동에너지와 위치에너지를 동시에 대각화해 기준진동모드(normal modes)를 찾는 원리다.)`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`헤세 행렬과 실베스터 판정법으로 극솟값 판정`,
        problem: M`삼변수 함수 $f(x,y,z)=x^2+2y^2+3z^2+2xy+2yz+2y+2z$의 임계점을 구하고, 헤세 행렬에 실베스터 판정법을 적용하여 이 점이 유일한 극솟점임을 보인 뒤 최솟값을 구하여라.`,
        answer: M`임계점 $(1,-1,0)$, 최솟값 $-1$`,
        solution: M`
그래디언트 $\nabla f=\mathbf 0$을 푼다:
$$2x+2y=0,\qquad 2x+4y+2z+2=0,\qquad 2y+6z+2=0.$$
첫 식에서 $x=-y$. 둘째 식에 대입하면 $2y+2z+2=0\Rightarrow y+z=-1$. 셋째 식은 $y+3z=-1$.
두 식을 빼면 $2z=0\Rightarrow z=0$, $y=-1$, $x=1$. 따라서 유일한 임계점은 $(1,-1,0)$.

헤세 행렬은 상수 대칭행렬
$$H=\begin{pmatrix}2&2&0\\2&4&2\\0&2&6\end{pmatrix}.$$
선행 주부분행렬식을 계산하면 $\Delta_1=2>0$, $\Delta_2=8-4=4>0$, $\Delta_3=2(24-4)-2(12)=16>0$.
실베스터 판정법으로 $H$는 모든 점에서 양의 정부호이므로 $f$는 엄격 볼록함수이고 $(1,-1,0)$은 유일한 전역 최솟점이다. 최솟값은 $f(1,-1,0)=1+2+0-2+0-2+0=-1$.`,
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    id: 'u-jordan',
    title: '케일리-해밀턴 정리와 조르당 표준형',
    summary: M`최소다항식과 대각화 판정, 케일리-해밀턴 정리, 일반화 고유공간 분해, 멱영 연산자의 순환부분공간, 조르당 표준형(JCF)의 구성·유일성과 행렬지수 $e^{At}$.`,
    easy: M`행렬 $A$에 다항식을 대입해 영행렬이 되게 하는 가장 차수 낮은(최고차 계수 $1$) 다항식이 **최소다항식**이다. $A$의 진짜 구조를 특성다항식보다 더 정밀하게 보여 준다.

- **케일리-해밀턴 정리**: 모든 정방행렬은 자기 자신의 특성다항식을 만족한다($p_A(A)=0$). 덕분에 $A^{-1}$이나 $A^{100}$을 $I,A,\dots,A^{n-1}$의 일차결합으로 깎아 내릴 수 있다.
- 고유벡터가 모자라 대각화가 안 되는 행렬도, $(A-\lambda I)^k\mathbf v=\mathbf 0$을 만족하는 **일반화 고유벡터**를 모으면 공간 전체가 직합으로 깔끔하게 갈라진다.
- 각 조각에서 $A-\lambda I$는 거듭제곱하면 $0$이 되는 **멱영(nilpotent) 행렬**이고, 이를 사슬(순환부분공간)로 정리하면 대각에 $\lambda$, 바로 위 부대각에 $1$이 붙은 **조르당 블록**들이 나온다.
- **조르당 표준형**은 복소 정방행렬이 도달할 수 있는 "가장 대각에 가까운" 유일한 표준형이며, 두 행렬이 유사할 필요충분조건이자 연립미분방정식의 행렬지수 $e^{At}$를 계산하는 핵심 도구다.`,
    concept: M`
**최소다항식(Minimal Polynomial).** $A\in M_n(F)$에 대해 $f(A)=0$을 만족하는 $0$ 아닌 최고차항 계수 $1$(monic) 다항식 중 차수가 가장 작은 것을 $A$의 **최소다항식** $m_A(x)$라 한다.
- **나눗셈 성질**: $f(A)=0\iff m_A(x)\mid f(x)$. 따라서 $m_A(x)$는 유일하고 유사 불변량이다.
- **대각화 판정 정리**: $A\in M_n(F)$가 체 $F$ 위에서 대각화 가능할 필요충분조건은 $m_A(x)$가 $F$ 위에서 **서로 다른 일차인수의 곱** $(x-\lambda_1)\cdots(x-\lambda_k)$ (중근 없음)으로 인수분해되는 것이다.

**케일리-해밀턴 정리(Cayley-Hamilton Theorem).** 임의의 정방행렬 $A\in M_n(F)$와 특성다항식 $p_A(x)=\det(xI-A)$에 대해
$$p_A(A)=0.$$
따라서 항상 $m_A(x)\mid p_A(x)$이고 $\deg m_A\le n$이며, $m_A(x)$와 $p_A(x)$는 복소수 체에서 정확히 같은 근(고유값)을 공유한다.
- 응용: $A$가 가역이면 $p_A(A)=0$의 상수항 $(-1)^n\det A\cdot I$를 이항해 $A^{-1}$을 $A$의 다항식으로 구하고, 다항식 나눗셈 $x^k=q(x)p_A(x)+r(x)$로 $A^k=r(A)$를 계산한다.

**일반화 고유벡터와 일반화 고유공간 분해.** $A\in M_n(\mathbb C)$의 특성다항식이 $p_A(x)=\prod_{i=1}^s(x-\lambda_i)^{a_i}$ ($\lambda_i$ 서로 다름)일 때, 각 $\lambda_i$에 대한 **일반화 고유공간** $K_{\lambda_i}=\ker(A-\lambda_i I)^{a_i}$는 $A$-불변부분공간이며 **일차분해 정리(Primary Decomposition)**에 의해
$$\mathbb C^n=K_{\lambda_1}\oplus K_{\lambda_2}\oplus\cdots\oplus K_{\lambda_s},\qquad \dim K_{\lambda_i}=a_i.$$
각 $K_{\lambda_i}$ 위에서 $N_i=(A-\lambda_i I)|_{K_{\lambda_i}}$는 **멱영(nilpotent)** ($N_i^{a_i}=0$)이다.

**멱영 연산자와 조르당 블록.** 멱영 연산자 $N$ ($N^k=0$)에 대해, $N^r\mathbf v=\mathbf 0$이고 $N^{r-1}\mathbf v\ne\mathbf 0$인 벡터 $\mathbf v$가 생성하는 **조르당 사슬(순환부분공간 기저)** $\{N^{r-1}\mathbf v,\dots,N\mathbf v,\mathbf v\}$에서 $N$의 행렬은 크기 $r$의 멱영 조르당 블록 $J_r(0)$이 된다. 임의의 멱영 연산자는 이런 순환부분공간들의 직합으로 분해된다.

**조르당 표준형(Jordan Canonical Form, JCF).** 크기 $r$의 조르당 블록은
$$J_r(\lambda)=\lambda I_r+J_r(0)=\begin{pmatrix}\lambda&1&0&\cdots&0\\0&\lambda&1&\cdots&0\\\vdots&\vdots&\ddots&\ddots&\vdots\\0&0&\cdots&\lambda&1\\0&0&\cdots&0&\lambda\end{pmatrix}.$$
- **존재성과 유일성**: 모든 $A\in M_n(\mathbb C)$는 조르당 블록들의 블록대각행렬 $J=\operatorname{diag}(J_{r_1}(\lambda_1),\dots,J_{r_t}(\lambda_t))$와 유사($A=PJP^{-1}$)이며, 블록의 순서를 제외하고 **유일**하다. 따라서 두 복소행렬이 유사 $\iff$ 조르당 표준형이 같다.
- **블록 개수 공식**: $n_k=\operatorname{nullity}(A-\lambda I)^k$ ($n_0=0$)이라 두면 $d_k=n_k-n_{k-1}$는 크기 $\ge k$인 $\lambda$-블록의 개수이고, **크기 정확히 $k$인 $\lambda$-블록 개수**는 $d_k-d_{k+1}=2n_k-n_{k-1}-n_{k+1}$이다.
- 최소다항식 $m_A(x)=\prod_i(x-\lambda_i)^{m_i}$에서 지수 $m_i$는 고유값 $\lambda_i$에 해당하는 **가장 큰 조르당 블록의 크기**다.

**행렬지수(Matrix Exponential) $e^{At}$.** $e^{At}=\sum_{k=0}^\infty\frac{t^k}{k!}A^k$는 초기값 문제 $\mathbf x'=A\mathbf x,\ \mathbf x(0)=\mathbf x_0$의 유일해 $\mathbf x(t)=e^{At}\mathbf x_0$을 준다.
- $AB=BA\Rightarrow e^{(A+B)t}=e^{At}e^{Bt}$, $A=PJP^{-1}\Rightarrow e^{At}=Pe^{Jt}P^{-1}$.
- 조르당 블록 $J_r(\lambda)=\lambda I_r+N$ ($\lambda I_r$과 $N$이 가환, $N^r=0$)에 대해
$$e^{J_r(\lambda)t}=e^{\lambda t}\!\left(I_r+tN+\frac{t^2}{2!}N^2+\cdots+\frac{t^{r-1}}{(r-1)!}N^{r-1}\right).$$
`,
    proofs: [
      {
        title: '케일리-해밀턴 정리(Cayley-Hamilton Theorem)',
        statement: M`임의의 행렬 $A\in M_n(F)$의 특성다항식 $p_A(x)=\det(xI-A)$에 대해 $p_A(A)=0$이다.`,
        proof: M`
**증명 1(복소 위, 슈어 삼각화 이용).** $A\in M_n(\mathbb C)$에 슈어 삼각화를 적용하면 $U^*AU=T$가 상삼각이고 대각성분은 고유값 $\lambda_1,\dots,\lambda_n$이다. 그러면 $p_A(T)=\prod_{i=1}^n(T-\lambda_i I)$.
$k$번째 단계에서 $T-\lambda_k I$의 $k$열은 상위 $k-1$행에만 $0$ 아닌 성분이 있을 수 있으므로, $(T-\lambda_1I)\cdots(T-\lambda_kI)$의 처음 $k$개 열이 모두 $\mathbf 0$임을 귀납법으로 바로 확인한다. $k=n$이면 $p_A(T)=0$, 따라서 $p_A(A)=Up_A(T)U^*=0$.

**증명 2(일반 체 $F$ 위, 수반행렬 이용).** 다항식 행렬 $B(x)=\operatorname{adj}(xI-A)$의 각 성분은 차수 $\le n-1$인 다항식이므로 $B(x)=\sum_{k=0}^{n-1} B_k x^k$ ($B_k\in M_n(F)$)로 쓸 수 있다. 수반행렬 항등식은
$$(xI-A)B(x)=\det(xI-A)I=p_A(x)I=\sum_{k=0}^n c_k x^k I$$
(여기서 $p_A(x)=\sum_{k=0}^n c_k x^k$). 양변의 $x^k$ 계수 행렬을 비교하면
$$B_{n-1}=c_n I,\qquad B_{k-1}-AB_k=c_k I\ (1\le k\le n-1),\qquad -AB_0=c_0 I.$$
(다항식 환의 계수 비교이므로 $x$에 $A$를 무작정 대입하는 오류를 피한다!) 이제 $k$번째 식의 왼쪽에 $A^k$를 곱해 모두 더하면 좌변이 망원합으로 전부 상쇄되어
$$0=\sum_{k=0}^n c_k A^k=p_A(A).$$`,
      },
      {
        title: '최소다항식과 대각화 판정 정리',
        statement: M`$A\in M_n(F)$가 체 $F$ 위에서 대각화 가능할 필요충분조건은 최소다항식 $m_A(x)$가 $F$ 위에서 서로 다른 일차인수의 곱 $(x-\lambda_1)\cdots(x-\lambda_k)$로 분해되는 것이다.`,
        proof: M`
($\Rightarrow$) $A=PDP^{-1}$ ($D$ 대각)이고 $D$의 서로 다른 대각성분이 $\lambda_1,\dots,\lambda_k$라 하자. $g(x)=(x-\lambda_1)\cdots(x-\lambda_k)$는 $g(D)=0$이므로 $g(A)=Pg(D)P^{-1}=0$, 따라서 $m_A(x)\mid g(x)$. 한편 각 $\lambda_i$는 $A$의 고유값이므로 $A\mathbf v_i=\lambda_i\mathbf v_i$ ($\mathbf v_i\ne\mathbf 0$)에서 $0=m_A(A)\mathbf v_i=m_A(\lambda_i)\mathbf v_i\Rightarrow m_A(\lambda_i)=0$. 즉 $(x-\lambda_i)\mid m_A(x)$이므로 $m_A(x)=g(x)$.

($\Leftarrow$) $m_A(x)=(x-\lambda_1)\cdots(x-\lambda_k)$ ($\lambda_i$ 서로 다름)라 하자. 각 $i$에 대해 라그랑주 다항식
$$q_i(x)=\prod_{j\ne i}\frac{x-\lambda_j}{\lambda_i-\lambda_j}$$
를 정의하면 차수 $\le k-1$인 다항식 $\sum_{i=1}^k q_i(x)$가 $k$개의 점 $\lambda_1,\dots,\lambda_k$에서 모두 $1$이므로 항등적으로 $\sum_{i=1}^k q_i(x)=1$이다.
이제 임의의 $\mathbf v\in F^n$에 대해 $\mathbf v=\sum_{i=1}^k q_i(A)\mathbf v$. 그런데 $(x-\lambda_i)q_i(x)$는 $m_A(x)$의 배수이므로 $(A-\lambda_i I)q_i(A)\mathbf v=\mathbf 0$, 즉 $q_i(A)\mathbf v\in E_{\lambda_i}$. 따라서 $F^n=E_{\lambda_1}+\cdots+E_{\lambda_k}$이고, 서로 다른 고유값의 고유공간은 직합이므로 $F^n=\bigoplus_{i=1}^k E_{\lambda_i}$ — 대각화 가능하다.`,
      },
      {
        title: '일반화 고유공간 분해 정리',
        statement: M`$A\in M_n(\mathbb C)$의 특성다항식이 $p_A(x)=\prod_{i=1}^s(x-\lambda_i)^{a_i}$ ($\lambda_i$ 서로 다름)이면 $K_{\lambda_i}=\ker(A-\lambda_i I)^{a_i}$에 대해 $\mathbb C^n=\bigoplus_{i=1}^s K_{\lambda_i}$이고 $\dim K_{\lambda_i}=a_i$이다.`,
        proof: M`
각 $i=1,\dots,s$에 대해 $g_i(x)=\frac{p_A(x)}{(x-\lambda_i)^{a_i}}=\prod_{j\ne i}(x-\lambda_j)^{a_j}$라 하자. 다항식 $g_1,\dots,g_s$의 최대공약수는 $1$이므로 베주 항등식에 의해 다항식 $h_1,\dots,h_s$가 존재하여 $\sum_{i=1}^s h_i(x)g_i(x)=1$이다.

임의의 $\mathbf v\in\mathbb C^n$에 대해 $\mathbf v=\sum_{i=1}^s h_i(A)g_i(A)\mathbf v$. 각 항 $\mathbf v_i=h_i(A)g_i(A)\mathbf v$에 $(A-\lambda_i I)^{a_i}$를 곱하면 $(x-\lambda_i)^{a_i}g_i(x)=p_A(x)$이고 케일리-해밀턴 정리로 $p_A(A)=0$이므로 $(A-\lambda_i I)^{a_i}\mathbf v_i=\mathbf 0$, 즉 $\mathbf v_i\in K_{\lambda_i}$. 따라서 $\mathbb C^n=K_{\lambda_1}+\cdots+K_{\lambda_s}$.

직합성: $\sum_{i=1}^s \mathbf w_i=\mathbf 0$ ($\mathbf w_i\in K_{\lambda_i}$)이면 양변에 $h_j(A)g_j(A)$를 곱한다. $i\ne j$이면 $(x-\lambda_i)^{a_i}\mid g_j(x)$이므로 $g_j(A)\mathbf w_i=\mathbf 0$이고, $i=j$ 항은 $h_j(A)g_j(A)\mathbf w_j=\mathbf w_j-\sum_{i\ne j}h_i(A)g_i(A)\mathbf w_j=\mathbf w_j$. 따라서 $\mathbf w_j=\mathbf 0$.

차원: 각 $K_{\lambda_i}$는 $A$-불변이고 $A|_{K_{\lambda_i}}-\lambda_i I$가 멱영이므로 $A|_{K_{\lambda_i}}$의 특성다항식은 $(x-\lambda_i)^{\dim K_{\lambda_i}}$이다. 직합 분해로 $p_A(x)=\prod_i(x-\lambda_i)^{\dim K_{\lambda_i}}$이므로 $\dim K_{\lambda_i}=a_i$.`,
      },
      {
        title: '조르당 표준형의 블록 개수 공식과 유일성',
        statement: M`$A\in M_n(\mathbb C)$가 조르당 행렬 $J$와 유사할 때, 각 고유값 $\lambda$와 $k\ge 1$에 대해 크기 $k$인 $\lambda$-조르당 블록의 개수는 $2n_k-n_{k-1}-n_{k+1}$ ($n_k=\operatorname{nullity}(A-\lambda I)^k$, $n_0=0$)로 유일하게 결정된다.`,
        proof: M`
유사변환 $J=P^{-1}AP$에 대해 $(J-\lambda I)^k=P^{-1}(A-\lambda I)^kP$이므로 $n_k=\operatorname{nullity}(A-\lambda I)^k=\operatorname{nullity}(J-\lambda I)^k$는 유사 불변량이다.

이제 각 조르당 블록 $J_r(\mu)$가 $\operatorname{nullity}(J-\lambda I)^k$에 기여하는 값을 계산한다:
- $\mu\ne\lambda$이면 $J_r(\mu)-\lambda I_r$는 대각성분이 $\mu-\lambda\ne 0$인 상삼각행렬이므로 가역, 거듭제곱의 nullity는 항상 $0$.
- $\mu=\lambda$이면 $J_r(\lambda)-\lambda I_r=J_r(0)$이고, $J_r(0)^k$는 부대각선이 $k$칸 위로 밀리므로 $\operatorname{nullity}(J_r(0)^k)=\min(k,r)$이다.

따라서 $k\ge 1$에 대해
$$n_k-n_{k-1}=\sum_{\lambda\text{-블록 }J_r(\lambda)}\big(\min(k,r)-\min(k-1,r)\big)=\#\{\text{크기 }r\ge k\text{인 }\lambda\text{-블록}\}.$$
이를 $d_k$라 두면 크기 정확히 $k$인 $\lambda$-블록의 개수는 $d_k-d_{k+1}=2n_k-n_{k-1}-n_{k+1}$이다. 모든 고유값 $\lambda$와 모든 $k\ge 1$에 대해 블록 개수가 $A$의 유사 불변량만으로 완전히 결정되므로 조르당 표준형은 블록 순서를 제외하고 유일하다.`,
      },
    ],
    examples: [
      {
        title: M`$3\times 3$ 행렬의 조르당 표준형 $J$와 변환행렬 $P$`,
        problem: M`$A=\begin{pmatrix}3&1&0\\-1&1&0\\1&0&2\end{pmatrix}$의 특성다항식, 최소다항식, 조르당 표준형 $J$, 그리고 $A=PJP^{-1}$인 가역행렬 $P$를 구하여라.`,
        solution: M`
특성다항식은 $p_A(\lambda)=(\lambda-2)\big((\lambda-3)(\lambda-1)+1\big)=(\lambda-2)^3$.
$N=A-2I=\begin{pmatrix}1&1&0\\-1&-1&0\\1&0&0\end{pmatrix}$의 거듭제곱을 계산하면
$$N^2=\begin{pmatrix}0&0&0\\0&0&0\\1&1&0\end{pmatrix}\ne 0,\qquad N^3=0.$$
따라서 $\operatorname{nullity}N=1,\ \operatorname{nullity}N^2=2,\ \operatorname{nullity}N^3=3$이므로 $d_1=d_2=d_3=1$: 크기 $3$인 조르당 블록 하나뿐이다.
$$J=J_3(2)=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix},\qquad m_A(x)=(x-2)^3.$$
조르당 사슬 구성: $N^2\mathbf v_3\ne\mathbf 0$인 벡터로 $\mathbf v_3=(1,0,0)^T$를 잡으면
$$\mathbf v_2=N\mathbf v_3=(1,-1,1)^T,\qquad \mathbf v_1=N\mathbf v_2=(0,0,1)^T.$$
$P=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]=\begin{pmatrix}0&1&1\\0&-1&0\\1&1&0\end{pmatrix}$ ($\det P=1$)로 두면 $A\mathbf v_1=2\mathbf v_1$, $A\mathbf v_2=2\mathbf v_2+\mathbf v_1$, $A\mathbf v_3=2\mathbf v_3+\mathbf v_2$이므로 $AP=PJ$, 즉 $A=PJP^{-1}$.`,
      },
      {
        title: M`계수 계산으로 $4\times 4$ 행렬의 조르당 블록 결정`,
        problem: M`$A=\begin{pmatrix}1&1&0&1\\0&1&0&0\\0&0&1&1\\0&0&0&1\end{pmatrix}$의 조르당 표준형과 최소다항식을 구하여라.`,
        solution: M`
상삼각행렬이므로 $p_A(x)=(x-1)^4$.
$N=A-I=\begin{pmatrix}0&1&0&1\\0&0&0&0\\0&0&0&1\\0&0&0&0\end{pmatrix}$에 대해 직접 곱하면 $N^2=0$이다.
$\operatorname{rank}N=2$이므로 $n_0=0,\ n_1=\operatorname{nullity}N=2,\ n_2=\operatorname{nullity}N^2=4$.
블록 개수 공식:
- $d_1=n_1-n_0=2$ (전체 블록 $2$개)
- $d_2=n_2-n_1=2$ (크기 $\ge 2$인 블록 $2$개)
- $d_3=0$

따라서 크기 $1$ 블록 $d_1-d_2=0$개, 크기 $2$ 블록 $d_2-d_3=2$개이다.
$$J=\begin{pmatrix}1&1&0&0\\0&1&0&0\\0&0&1&1\\0&0&0&1\end{pmatrix}=J_2(1)\oplus J_2(1),\qquad m_A(x)=(x-1)^2.$$`,
      },
      {
        title: M`행렬지수 $e^{At}$와 연립미분방정식 풀이`,
        problem: M`$A=\begin{pmatrix}4&1\\-1&2\end{pmatrix}$에 대해 행렬지수 $e^{At}$를 구하고, 초기값 문제 $\mathbf x'=A\mathbf x,\ \mathbf x(0)=(1,2)^T$을 풀어라.`,
        solution: M`
$p_A(\lambda)=(\lambda-4)(\lambda-2)+1=(\lambda-3)^2$이므로 고유값은 $\lambda=3$ 중근.
$N=A-3I=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$을 계산하면 $N^2=0$이다!
$A=3I+N$에서 $3I$와 $N$은 가환이므로
$$e^{At}=e^{3It}e^{Nt}=e^{3t}(I+tN)=e^{3t}\begin{pmatrix}1+t&t\\-t&1-t\end{pmatrix}.$$
초기값 문제의 해는
$$\mathbf x(t)=e^{At}\begin{pmatrix}1\\2\end{pmatrix}=e^{3t}\begin{pmatrix}1+3t\\2-3t\end{pmatrix}.$$
(일반적으로 크기 $3$인 블록 $J_3(\lambda)$에서는 $e^{J_3(\lambda)t}=e^{\lambda t}\begin{pmatrix}1&t&\frac12 t^2\\0&1&t\\0&0&1\end{pmatrix}$이 된다.)`,
      },
    ],
    problems: [
      {
        difficulty: 1,
        title: M`케일리-해밀턴으로 $A^{-1}$과 $A^4$ 계산`,
        problem: M`$A=\begin{pmatrix}2&1\\-1&3\end{pmatrix}$에 케일리-해밀턴 정리를 적용하여 $A^{-1}$과 $A^4$를 구하여라.`,
        answer: M`$A^{-1}=\frac17\begin{pmatrix}3&-1\\1&2\end{pmatrix}$, $A^4=\begin{pmatrix}-16&55\\-55&39\end{pmatrix}$`,
        solution: M`
$p_A(x)=x^2-5x+7$이므로 케일리-해밀턴 정리에 의해 $A^2-5A+7I=0$, 즉 $A^2=5A-7I$.
- 역행렬: $A(5I-A)=7I\Rightarrow A^{-1}=\frac17(5I-A)=\frac17\begin{pmatrix}3&-1\\1&2\end{pmatrix}$.
- 거듭제곱: $A^3=5A^2-7A=5(5A-7I)-7A=18A-35I$,
$$A^4=18A^2-35A=18(5A-7I)-35A=55A-126I=\begin{pmatrix}-16&55\\-55&39\end{pmatrix}.$$`,
      },
      {
        difficulty: 1,
        title: M`최소다항식과 대각화 가능성 판정`,
        problem: M`다음 세 행렬의 특성다항식, 최소다항식, 그리고 대각화 가능 여부를 각각 구하여라.
$$A=\begin{pmatrix}1&0&0\\0&2&0\\0&0&2\end{pmatrix},\qquad B=\begin{pmatrix}1&0&0\\0&2&1\\0&0&2\end{pmatrix},\qquad C=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$$`,
        answer: M`$A$: $(x-1)(x-2)^2,\ (x-1)(x-2)$, 가능; $B$: $(x-1)(x-2)^2,\ (x-1)(x-2)^2$, 불가; $C$: $(x-2)^3,\ (x-2)^3$, 불가`,
        solution: M`
- $A$: 이미 대각행렬, $p_A(x)=(x-1)(x-2)^2$. $(A-I)(A-2I)=0$이므로 $m_A(x)=(x-1)(x-2)$ (중근 없음 → 대각화 가능).
- $B$: $p_B(x)=(x-1)(x-2)^2$. $(B-I)(B-2I)\ne 0$이므로 $m_B(x)=(x-1)(x-2)^2$ (중근 있음 → 대각화 불가).
- $C$: $p_C(x)=(x-2)^3$. $(C-2I)^2\ne 0$이므로 $m_C(x)=(x-2)^3$ (중근 있음 → 대각화 불가).`,
      },
      {
        difficulty: 1,
        title: M`특성·최소다항식으로 가능한 조르당 표준형 모두 찾기`,
        problem: M`$6\times 6$ 복소행렬 $A$의 특성다항식이 $p_A(x)=(x-1)^4(x+2)^2$이고 최소다항식이 $m_A(x)=(x-1)^2(x+2)^2$일 때, $A$의 조르당 표준형으로 가능한 형태를 모두 구하여라.`,
        answer: M`$J_2(1)\oplus J_2(1)\oplus J_2(-2)$ 및 $J_2(1)\oplus J_1(1)\oplus J_1(1)\oplus J_2(-2)$ (총 2가지)`,
        solution: M`
- 고유값 $\lambda=1$: 블록 크기의 합은 $4$($p_A$의 지수), 가장 큰 블록의 크기는 $2$($m_A$의 지수)이므로 크기 분할은 $(2,2)$ 또는 $(2,1,1)$.
- 고유값 $\lambda=-2$: 블록 크기의 합이 $2$, 가장 큰 블록이 $2$이므로 $(2)$ 한 가지뿐.

따라서 가능한 조르당 표준형은 $J_2(1)\oplus J_2(1)\oplus J_2(-2)$와 $J_2(1)\oplus J_1(1)\oplus J_1(1)\oplus J_2(-2)$의 $2$가지다.`,
      },
      {
        difficulty: 1,
        kind: '증명',
        title: M`최소다항식의 유일성과 나눗셈 성질`,
        problem: M`$A\in M_n(F)$에 대해 최소다항식 $m_A(x)$가 유일하게 존재하고, 임의의 다항식 $f\in F[x]$에 대해 $f(A)=0\iff m_A(x)\mid f(x)$임을 증명하여라.`,
        solution: M`
$M_n(F)$의 차원이 $n^2$이므로 $I,A,A^2,\dots,A^{n^2}$은 일차종속이다. 따라서 $g(A)=0$인 $0$ 아닌 다항식 $g$가 존재하고, 그중 최소 차수의 최고차 계수 $1$인 다항식 $m_A(x)$를 택할 수 있다.

나눗셈 알고리즘으로 $f(x)=q(x)m_A(x)+r(x)$ ($\deg r<\deg m_A$ 또는 $r=0$)라 쓰면 $f(A)=q(A)m_A(A)+r(A)=r(A)$.
- $m_A\mid f$이면 $r=0$이므로 $f(A)=0$.
- $f(A)=0$이면 $r(A)=0$인데, $r\ne 0$이면 $\deg r<\deg m_A$가 최소성에 모순이므로 $r=0$, 즉 $m_A\mid f$.

유일성: $m_1,m_2$가 모두 최소다항식이면 $m_1\mid m_2$이고 $m_2\mid m_1$이며 둘 다 최고차 계수가 $1$이므로 $m_1=m_2$.`,
      },
      {
        difficulty: 2,
        title: M`조르당 표준형 $J$와 변환행렬 $P$ 구하기`,
        problem: M`$A=\begin{pmatrix}0&1&0\\-1&2&0\\1&-1&1\end{pmatrix}$의 조르당 표준형 $J$와 $P^{-1}AP=J$를 만족하는 가역행렬 $P$를 구하여라.`,
        answer: M`$J=\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$, 예: $P=\begin{pmatrix}-1&1&0\\-1&0&0\\1&0&1\end{pmatrix}$`,
        solution: M`
$p_A(\lambda)=(\lambda-1)(\lambda(\lambda-2)+1)=(\lambda-1)^3$.
$N=A-I=\begin{pmatrix}-1&1&0\\-1&1&0\\1&-1&0\end{pmatrix}$은 $\operatorname{rank}N=1$이고 $N^2=0$이다.
따라서 $n_1=2,\ n_2=3\Rightarrow d_1=2,\ d_2=1$: 크기 $2$ 블록 $1$개, 크기 $1$ 블록 $1$개이므로 $J=J_2(1)\oplus J_1(1)$.

기저 구성: $\mathbf v_2=(1,0,0)^T\notin\ker N$을 잡으면 $\mathbf v_1=N\mathbf v_2=(-1,-1,1)^T\in\ker N$.
$\ker N=\{(x,x,z)^T\}$에서 $\mathbf v_1$과 독립인 고유벡터로 $\mathbf v_3=(0,0,1)^T$를 택한다.
$P=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]=\begin{pmatrix}-1&1&0\\-1&0&0\\1&0&1\end{pmatrix}$ ($\det P=1$)에 대해 $P^{-1}AP=J$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`멱영 행렬의 특성화`,
        problem: M`$A\in M_n(\mathbb C)$에 대해 다음 세 조건이 동치임을 증명하여라:
(1) $A$는 멱영이다(어떤 $k\ge 1$에 대해 $A^k=0$).
(2) $A$의 모든 고유값이 $0$이다.
(3) $A^n=0$이다.`,
        solution: M`
(3)$\Rightarrow$(1): 자명.
(1)$\Rightarrow$(2): $A\mathbf v=\lambda\mathbf v$ ($\mathbf v\ne\mathbf 0$)이면 $\mathbf 0=A^k\mathbf v=\lambda^k\mathbf v$이므로 $\lambda^k=0\Rightarrow\lambda=0$.
(2)$\Rightarrow$(3): $A$의 모든 고유값이 $0$이면 특성다항식은 $p_A(x)=x^n$. 케일리-해밀턴 정리에 의해 $A^n=p_A(A)=0$.`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`최소다항식과 특성다항식의 근 일치`,
        problem: M`$A\in M_n(\mathbb C)$에 대해 $\lambda\in\mathbb C$가 최소다항식 $m_A(x)$의 근일 필요충분조건은 $\lambda$가 특성다항식 $p_A(x)$의 근(즉 $A$의 고유값)인 것임을 증명하여라.`,
        solution: M`
($\Rightarrow$) 케일리-해밀턴 정리에 의해 $p_A(A)=0$이므로 $m_A(x)\mid p_A(x)$. 따라서 $m_A(\lambda)=0\Rightarrow p_A(\lambda)=0$.

($\Leftarrow$) $\lambda$가 $A$의 고유값이면 $A\mathbf v=\lambda\mathbf v$인 $\mathbf v\ne\mathbf 0$이 존재한다. 그러면 임의의 다항식 $f$에 대해 $f(A)\mathbf v=f(\lambda)\mathbf v$이므로
$$\mathbf 0=m_A(A)\mathbf v=m_A(\lambda)\mathbf v\implies m_A(\lambda)=0.$$`,
      },
      {
        difficulty: 2,
        kind: '응용',
        title: M`조르당 블록의 행렬지수로 연립미분방정식 풀이`,
        problem: M`연립 선형미분방정식 $\mathbf x'=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}\mathbf x$, $\mathbf x(0)=\begin{pmatrix}1\\0\\2\end{pmatrix}$의 해 $\mathbf x(t)$를 행렬지수 $e^{At}$로 구하여라.`,
        answer: M`$\mathbf x(t)=e^t(1+t^2,\ 2t,\ 2)^T$`,
        solution: M`
$A=I+N$ ($N=J_3(0)$, $N^3=0$)이고 $I$와 $N$이 가환이므로
$$e^{At}=e^t\left(I+tN+\frac{t^2}{2}N^2\right)=e^t\begin{pmatrix}1&t&\frac12 t^2\\0&1&t\\0&0&1\end{pmatrix}.$$
따라서
$$\mathbf x(t)=e^{At}\begin{pmatrix}1\\0\\2\end{pmatrix}=e^t\begin{pmatrix}1+t^2\\2t\\2\end{pmatrix}.$$`,
      },
      {
        difficulty: 2,
        kind: '증명',
        title: M`모든 복소 정방행렬은 전치행렬과 유사`,
        problem: M`임의의 행렬 $A\in M_n(\mathbb C)$는 자신의 전치행렬 $A^T$와 유사함($A\sim A^T$)을 조르당 표준형을 이용해 증명하여라.`,
        hint: M`먼저 단일 조르당 블록 $J_r(\lambda)$에 대해 반대각 치환행렬 $R_r$을 이용해 $R_r J_r(\lambda) R_r^{-1}=J_r(\lambda)^T$임을 보여라.`,
        solution: M`
먼저 단일 조르당 블록 $J_r(\lambda)$를 보자. 기저 순서를 뒤집는 치환행렬 $R_r=[\mathbf e_r\ \mathbf e_{r-1}\ \cdots\ \mathbf e_1]$ ($R_r^2=I_r$)을 잡으면 $R_r J_r(\lambda) R_r^{-1}$은 행과 열의 순서가 모두 뒤집혀 바로 위 부대각선의 $1$들이 바로 아래 부대각선으로 이동한다, 즉 $R_r J_r(\lambda) R_r^{-1}=J_r(\lambda)^T$.

조르당 행렬 $J=\operatorname{diag}(J_{r_1}(\lambda_1),\dots,J_{r_t}(\lambda_t))$에 대해 $R=\operatorname{diag}(R_{r_1},\dots,R_{r_t})$로 두면 $RJR^{-1}=J^T$, 즉 $J\sim J^T$이다.
이제 임의의 $A=PJP^{-1}$에 대해 $A^T=(P^{-1})^TJ^TP^T\sim J^T\sim J\sim A$. (유사는 동치관계이므로 $A\sim A^T$.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`멱영 연산자 핵 차원 증가분의 단조감소`,
        problem: M`멱영 행렬 $N\in M_n(\mathbb C)$에 대해 $n_k=\operatorname{nullity}(N^k)$ ($n_0=0$)라 할 때, 조르당 표준형을 쓰지 않고 직접 선형사상만으로 $n_{k+1}-n_k\le n_k-n_{k-1}$ ($k\ge 1$)임을 증명하여라.`,
        hint: M`$N$이 몫공간 $\ker(N^{k+1})/\ker(N^k)$를 $\ker(N^k)/\ker(N^{k-1})$ 안으로 단사 사상함을 보여라.`,
        solution: M`
선형사상 $\varphi:\ker(N^{k+1})\to\ker(N^k)/\ker(N^{k-1})$을 $\varphi(\mathbf v)=N\mathbf v+\ker(N^{k-1})$로 정의하자.
($\mathbf v\in\ker(N^{k+1})\Rightarrow N^k(N\mathbf v)=\mathbf 0\Rightarrow N\mathbf v\in\ker(N^k)$이므로 잘 정의된다.)

이제 $\ker\varphi$를 계산한다:
$$\mathbf v\in\ker\varphi\iff N\mathbf v\in\ker(N^{k-1})\iff N^{k-1}(N\mathbf v)=\mathbf 0\iff \mathbf v\in\ker(N^k).$$
따라서 $\ker\varphi=\ker(N^k)$이고, 제1동형정리(차원 정리)에 의해 $\varphi$는 $\ker(N^{k+1})/\ker(N^k)$에서 $\ker(N^k)/\ker(N^{k-1})$ 안으로의 **단사** 선형사상을 유도한다.
차원을 비교하면
$$n_{k+1}-n_k=\dim\big(\ker(N^{k+1})/\ker(N^k)\big)\le\dim\big(\ker(N^k)/\ker(N^{k-1})\big)=n_k-n_{k-1}.$$
(이 단조감소성이 크기 $k$인 블록 개수 $d_k-d_{k+1}\ge 0$을 보장하는 구조적 이유다.)`,
      },
      {
        difficulty: 3,
        kind: '증명',
        title: M`조르당-슈발레 분해(Jordan-Chevalley Decomposition)`,
        problem: M`임의의 $A\in M_n(\mathbb C)$는 대각화 가능한 행렬 $S$와 멱영 행렬 $N$에 대해 $A=S+N$, $SN=NS$로 표현되며, $S$와 $N$은 모두 $A$의 다항식으로 쓸 수 있고 이 분해는 유일함을 증명하여라.`,
        hint: M`조르당 표준형 $J=D+N_0$에서 존재성을 보이고, 유일성에는 $S,N$이 $A$의 다항식이므로 $A$와 가환인 임의의 행렬과도 가환임을 이용하라.`,
        solution: M`
**존재성 및 다항식 표현**: $A=PJP^{-1}$에서 $J=D+N_0$ ($D$는 대각, $N_0$는 엄격 상삼각)로 쪼개면 $D$와 $N_0$는 각 블록에서 $\lambda I_r$과 $J_r(0)$이므로 가환이다. $S=PDP^{-1}$, $N=PN_0P^{-1}$로 두면 $S$는 대각화 가능, $N$은 멱영, $A=S+N$, $SN=NS$.
다항식 표현: 정리 3(일반화 고유공간 분해)의 베주 다항식 $e_i(x)=h_i(x)g_i(x)$를 쓰면 $e_i(A)$는 $K_{\lambda_i}$ 위로의 사영이므로 $S=\sum_{i=1}^s \lambda_i e_i(A)=q(A)$이고 $N=A-S=r(A)$이다.

**유일성**: 또 다른 분해 $A=S'+N'$ ($S'$ 대각화 가능, $N'$ 멱영, $S'N'=N'S'$)이 있다고 하자. $S',N'$은 $A$와 가환이므로 $A$의 다항식인 $S,N$과도 모두 가환이다.
$$S-S'=N'-N.$$
가환인 두 대각화 가능 행렬의 차 $S-S'$는 대각화 가능(동시 대각화)이고, 가환인 두 멱영 행렬의 차 $N'-N$은 이항정리로 멱영이다($N^a=0,(N')^b=0\Rightarrow (N'-N)^{a+b}=0$).
대각화 가능하면서 동시에 멱영인 행렬은 모든 고유값이 $0$인 대각행렬과 유사하므로 영행렬뿐이다. 따라서 $S=S'$, $N=N'$.`,
      },
      {
        difficulty: 3,
        kind: '응용',
        title: M`거듭제곱 $A^k$의 수렴 판정(스펙트럼 반지름 정리)`,
        problem: M`$A\in M_n(\mathbb C)$의 스펙트럼 반지름을 $\rho(A)=\max\{|\lambda|:\lambda\text{는 }A\text{의 고유값}\}$이라 할 때, $\lim_{k\to\infty}A^k=0$일 필요충분조건은 $\rho(A)<1$임을 조르당 표준형으로 증명하여라.`,
        hint: M`$J_r(\lambda)^k=(\lambda I+N)^k=\sum_{j=0}^{r-1}\binom{k}{j}\lambda^{k-j}N^j$의 각 성분의 극한을 조사하라.`,
        solution: M`
($\Rightarrow$) $A\mathbf v=\lambda\mathbf v$ ($\mathbf v\ne\mathbf 0$)이면 $A^k\mathbf v=\lambda^k\mathbf v$. $A^k\to 0$이면 $\lambda^k\mathbf v\to\mathbf 0$, 즉 $|\lambda|^k\to 0$이므로 $|\lambda|<1$. 모든 고유값에 성립하므로 $\rho(A)<1$.

($\Leftarrow$) $A=PJP^{-1}$이면 $A^k=PJ^kP^{-1}$이므로 $J^k\to 0$, 즉 모든 조르당 블록에 대해 $J_r(\lambda)^k\to 0$만 보이면 된다.
$J_r(\lambda)=\lambda I+N$ ($N^r=0$)이므로 $k\ge r$일 때 이항정리로
$$J_r(\lambda)^k=\sum_{j=0}^{r-1}\binom{k}{j}\lambda^{k-j}N^j.$$
$|\lambda|\le\rho(A)<1$이고 $j$는 고정($0\le j\le r-1$)되어 있으므로, $\binom{k}{j}$는 $k$의 $j$차 다항식이고 $|\lambda|^{k-j}$는 지수적으로 $0$으로 감소한다. 따라서 $\lim_{k\to\infty}\binom{k}{j}\lambda^{k-j}=0$이고 $J_r(\lambda)^k\to 0$, 결국 $A^k\to 0$.
(이 정리는 선형 이산 동역학계 $\mathbf x_{k+1}=A\mathbf x_k$의 원점 점근 안정성과 반복법 $\mathbf x^{(k+1)}=T\mathbf x^{(k)}+\mathbf c$의 수렴 판정 핵심이다.)`,
      },
    ],
  },
]);
})();
