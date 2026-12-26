# 6장. VCF의 유전형 우도(genotype likelihood)와 품질 지표

T에서 C로 바뀌는 variant를 조사했습니다. 한 시료에서는 read 여섯 개가 T를, 네 개가 C를 지지합니다. 다른 시료에서는 35개가 T를, 하나가 C를 지지합니다. 두 시료 모두 C allele을 지지하는 read가 있습니다. 그런데 왜 첫 번째 시료는 이형접합(heterozygous)으로, 두 번째 시료는 해당 위치의 두 allele이 모두 reference allele인 동형접합(homozygous reference)으로 판정할 수 있을까요(**그림6-1**)? Read를 분석해 variant와 유전형(genotype)을 판정하는 프로그램인 variant caller가 해당 위치의 품질 점수(quality score)도 보고한다면 세 번째 사람의 유전형을 모르는 상태에서도 그 점수가 높을 수 있는 이유는 무엇일까요?

![같은 위치에서 두 시료의 C를 지지하는 read](../assets/figures/ch06_fig01_read_stacks_v2.png)

**그림 6-1. 같은 위치에서 두 시료의 C를 지지하는 read.** 선 하나는 read 하나입니다. 첫 시료에서는 T를 여섯 번, C를 네 번 관찰했습니다. 두 번째 시료에서는 열두 개씩 세 묶음으로 나타낸 read 36개 중 하나가 C입니다. 시료 안에서 read를 나열한 순서에는 의미가 없습니다.

답은 각 숫자가 무엇을 설명하느냐에 달려 있습니다. 염기 판정(base call)은 시퀀싱한 분자 하나에 관한 것입니다. 유전형 판정(genotype call)은 시료 하나의 근거를 종합합니다. Genome 위치 수준의 판정(site-level decision)에는 여러 시료의 정보를 종합할 수 있습니다. 각 수준마다 검토할 가능성과 오류의 원인이 다릅니다.

---

## Variant 레코드의 구조

Variant 레코드 하나를 왼쪽부터 읽어 봅시다. 앞쪽 필드는 genome의 한 위치를 설명하고 뒤쪽 필드는 개별 시료에서 얻은 근거를 설명합니다.

기준 서열에 있는 allele을 reference allele, 그와 다른 allele을 alternate allele이라고 합니다. 이 순서로 allele을 나열합니다. FORMAT은 시료 필드를 읽는 공통 순서를 지정합니다. 같은 위치에서도 시료 두 개의 열에 서로 다른 유전형이 기록될 수 있습니다.

### 위치 정보와 시료 정보

**Variant Call Format**(VCF)은 여러 연구에서 서열 차이와 시료별 유전형을 공통된 방식으로 표현할 수 있게 했습니다([Danecek et al. 2011](https://doi.org/10.1093/bioinformatics/btr330)). 앞쪽 필드들은 레코드의 위치와 기준 서열, 대체 서열(alternate sequence)을 알려 줍니다. QUAL은 이 위치에서 서열 차이가 있다는 판정의 신뢰도를 요약합니다. FILTER에는 위치 수준 필터(site-level filter)를 적용한 결과가, INFO에는 레코드의 주석(annotation)이 담깁니다(**그림6-2**).

![레코드 하나에 담긴 두 판정](../assets/figures/ch06_fig02_record_scope_v2.png)

**그림 6-2. 레코드 하나에 담긴 두 판정.** 위치 주석은 두 시료에 모두 적용됩니다. QUAL의 점은 이 레코드에서 점수를 이용할 수 없다는 뜻입니다. FORMAT은 모든 시료를 같은 순서로 읽을 수 있도록 항목을 알려 줍니다. 여기서 첫 시료는 C를 지니고 두 번째 시료는 두 allele이 모두 reference allele이라는 판정(reference call)을 받았습니다.

FORMAT은 뒤에 나오는 시료 열에 어떤 필드가 어떤 순서로 들어 있는지 정의합니다. 유전형이 0/1인 시료는 reference allele과 첫 번째 alternate allele을 한 사본씩 지닙니다. 같은 레코드에서 다른 사람의 유전형은 0/0일 수 있습니다. 위치에 관한 QUAL과 FILTER를 공유해도 개인별 근거는 다릅니다.

### 헤더를 읽어야 하는 이유

[VCF 명세서](https://samtools.github.io/hts-specs/VCFv4.5.pdf)에서는 Number 선언으로 필드에 저장하는 값의 수를 나타냅니다. Number=A는 alternate allele마다 하나씩, Number=R은 reference allele까지 포함해 하나씩, Number=G는 가능한 유전형마다 하나씩이라는 뜻입니다. **표6-1**은 기준 염기가 T이고 alternate allele이 C와 G 두 종류인 이배체(diploid) 위치에 이 규칙을 적용한 결과입니다.

**표 6-1. 필드가 가리키는 대상에 따라 값의 수가 다릅니다.**

| 예 | 적용 범위 | Number | 순서 또는 의미 |
|---|---|---|---|
| AC | INFO | A | C 사본 수, G 사본 수 |
| AN | INFO | 1 | 판정된 전체 allele 사본 수 |
| AD | FORMAT | R | T, C, G에 각각 배정한 read 수 |
| PL | FORMAT | G | TT, TC, CC, TG, CG, GG |
| DP | FORMAT | 1 | variant caller의 규칙에 따라 이 시료에서 센 read depth |
| DP | INFO | 1 | variant caller의 집계 규칙에 따라 구한 해당 위치의 read depth |

Allele이 세 종류이면 동형접합 유전형(homozygous genotype)이 세 가지이고 순서를 구별하지 않은 이형접합 유전형(heterozygous genotype)도 세 가지입니다. 일반적으로 이배체 locus에서 고려하는 allele이 k종류라면 순서를 구별하지 않은 유전형은 k(k + 1)/2가지입니다. PL의 순서는 명세서의 유전형 인덱스 규칙(genotype-index convention)을 따릅니다. 두 번째 자리가 모든 이형접합체를 뒷받침하는 근거라고 해석하면 allele이 여러 종류인 위치(multiallelic site)의 레코드를 잘못 읽게 됩니다.

### 여러 필드에서 한 시료 따라가기

기준 염기가 T이고 대체 염기가 C인 레코드를 생각해 봅시다. 첫 시료에서 보고한 유전형(GT)은 0/1, **allele별 read 수**(allele depth, AD)는 6과 4, read depth(DP)는 10, 정규화된 Phred 척도의 유전형 우도(normalized Phred-scaled likelihood, PL)는 50, 0, 90입니다. 이 숫자들은 네 가지 서로 다른 대상을 설명합니다. GT는 선택한 유전형입니다. AD는 개별 allele에 배정한 관찰값의 수를 셉니다. DP는 집계 기준을 충족한 read를 요약합니다. PL은 가능한 유전형들을 비교합니다.

같은 위치의 두 번째 시료에서 allele별 read 수가 35와 1이고 GT가 0/0이라고 합시다. 이 둘만 판정했다면 행에 기록할 alternate allele 사본 수(alternate allele count, AC)는 1이고 판정된 전체 allele 사본 수(allele number, AN)는 4입니다. 판정한 염색체 사본 중 C의 빈도는 1/4 = 0.25입니다. Read 중 C의 비율은 (4 + 1)/(10 + 36) = 5/46 ≈ 0.109입니다. 해당 위치의 read depth가 더 높은 시료는 read를 36개 제공하지만 allele 빈도 계산에는 염색체 사본 두 개만 기여합니다. 시료별 read depth를 단순히 더해서는 유전형을 요약한 위치 주석을 재구성할 수 없습니다(**그림6-3**).

![두 시료가 제공하는 read 수는 다르지만 사본 수는 같습니다.](../assets/figures/ch06_fig03_copy_counts_v2.png)

**그림 6-3. 두 시료가 제공하는 read 수는 다르지만 사본 수는 같습니다.** Variant caller는 시료마다 이배체 유전형 하나를 배정합니다. 첫 시료에서 C를 네 번 관찰한 결과는 C 한 사본을 지녔다는 판정을 뒷받침합니다. 두 번째 시료에서 C를 한 번 관찰했지만 C로 판정한 사본은 없습니다.

이 예에서는 allele별 read 수의 합이 DP와 같습니다. 일부 variant caller는 AD에서 특정 allele에 확실히 배정할 수 없는 read도 DP에 포함합니다. 두 값이 같아야 하는지는 파일 헤더와 variant caller 설명서의 정의에 달려 있습니다. 두 값이 맞지 않는 것처럼 보여도 집계 대상 선정 규칙이 달라서 생긴 차이일 수 있습니다.

### Allele이 여러 종류인 위치에서 유전형 순서 정하기

이배체의 allele 인덱스(allele index)를 i ≤ j로 놓고 큰 쪽 인덱스가 0인 쌍부터 나열한 다음 큰 쪽 인덱스가 1인 쌍을 나열합니다. 이 순서로 계속하면 큰 쪽 인덱스가 j인 묶음에는 유전형이 j + 1가지 있습니다. 앞에 있는 자리는 1 + 2 + … + j = j(j + 1)/2개입니다. 따라서 인덱스를 0부터 매기면 i/j의 인덱스는 j(j + 1)/2 + i입니다(**그림6-4**).

![이배체 PL 벡터의 여섯 원소](../assets/figures/ch06_fig04_genotype_order_v2.png)

**그림 6-4. 이배체 PL 벡터의 여섯 원소.** 각 열을 위에서 아래로 읽으면 큰 쪽 allele 인덱스가 그보다 작거나 같은 가능한 인덱스와 차례로 짝을 이룹니다. C/G는 다섯 번째 자리인 인덱스 4에 놓입니다. 여기서 j는 두 allele 인덱스 중 큰 쪽입니다. 각 자리는 유전형 하나에 해당합니다.

<iframe src="../assets/animations/ch06-pl-order.html" title="이배체 유전형 목록에 G 추가하기" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![이배체 유전형 목록에 G 추가하기](../assets/animations/ch06-pl-order.png)

</iframe>

레코드에 G가 추가되면 기존의 T와 C 쌍은 제자리에 남고 새로 생긴 세 쌍이 목록 끝의 연속된 자리를 차지합니다.

T, C, G의 인덱스가 각각 0, 1, 2이면 유전형 C/G에서는 i = 1, j = 2입니다. **표6-1**의 다섯 번째 자리인 인덱스 4에 해당합니다. C/G를 지지하는 근거는 G가 없는 유전형뿐 아니라 T/G와 G/G를 지지하는 근거와도 비교해야 합니다. G allele을 빼면 비교할 후보가 바뀝니다. 레코드를 나눌 때 보존하거나 합쳐야 할 정보도 달라집니다.

---

## 확률(probability)과 우도(likelihood)는 같은 모형(model)을 사용합니다

유전형을 하나 가정하면 어떤 read를 관찰할지 예측할 수 있습니다. Read를 관찰한 뒤에는 그 결과를 고정하고 여러 유전형의 예측을 비교할 수 있습니다.

이형접합이라면 T와 C가 섞여서 관찰될 것으로 예측합니다. 결과가 T를 읽은 read 여섯 개와 C를 읽은 read 네 개였다고 합시다. 이 수를 고정하면 가능한 유전형 세 가지를 비교할 수 있습니다.

### 무작위 관찰값(random observation)으로서의 read

설명을 위해 allele이 두 종류뿐이라고 단순화한 모형을 생각해 봅시다. 유전형을 구별하는 데 쓸 수 있는 read(informative read)는 각각 서로 독립인 DNA 분자 하나에서 나오며 T와 C 중 하나를 보고합니다. 0.01의 확률로 실제와 다른 쪽 allele을 보고합니다. 염색체 두 사본이 뽑힐 확률은 같으며 어느 쪽에서 나온 read도 더 쉽게 매핑(mapping)되지 않습니다. 이렇게 가정하면 C를 관찰할 확률은 T/T에서 0.01, T/C에서 0.5, C/C에서 0.99입니다. 따라서 read 열 개에서 C를 관찰하는 횟수의 분포는 유전형마다 다르게 예측됩니다(**그림6-5**).

![Read 열 개에 대한 세 가지 예측](../assets/figures/ch06_fig05_count_profiles_v2.png)

**그림 6-5. Read 열 개에 대한 세 가지 예측.** 각 점은 유전형을 하나 가정했을 때 해당 횟수만큼 C를 관찰할 확률입니다. 로그 척도(logarithmic scale)에서 1e-4는 0.0001을 뜻합니다. 세로 안내선은 관찰값을 C를 읽은 read 네 개로 고정합니다. 두 동형접합 유전형에서 C 관찰 횟수의 확률질량(probability mass)은 횟수 축의 서로 반대쪽 끝 부근에 거의 모두 모여 있습니다.

이형접합체에서도 read마다 어느 염색체를 뽑느냐가 달라지므로 열 개 중 네 개에서 C가 나올 수 있습니다. 관찰 횟수의 기댓값(expected count)은 5회입니다. Binomial distribution을 따르는 성공 횟수(number of successes)의 표준편차(standard deviation)는 √[np(1 − p)]입니다. 여기서 n은 read 수, p는 read 하나에서 C를 관찰할 확률입니다. n = 10, p = 0.5이면 약 1.58입니다. 4회와 6회는 모두 기대 횟수에 가깝습니다. 각 allele을 지지하는 read가 정확히 절반씩이어야 한다고 요구하면 일반적인 이형접합체를 많이 제외하게 됩니다.

### Read 하나의 품질이 다를 때

오류 확률(error probability)이 같다고 가정한 모형은 관찰 횟수로 우도를 구하는 법을 이해하기에 좋습니다. 우도비(likelihood ratio)는 같은 read가 관찰될 확률이 한 후보 유전형에서 다른 후보 유전형보다 몇 배 높은지를 나타냅니다. 이제 read 두 개가 C를 보고했다고 합시다. 한쪽이 다른 allele로 바뀌어 보고될 확률은 0.01이고 다른 쪽은 0.001입니다. T/T라면 두 관찰이 독립이라는 가정 아래 이 결과의 확률은 0.01 × 0.001 = 0.00001입니다. T/C라면 두 염색체 중 어느 쪽도 뽑힐 수 있습니다. 오류 확률이 e인 read 하나가 C를 보고할 확률은 0.5e + 0.5(1 − e) = 0.5입니다. 두 개가 모두 C를 보고할 확률은 0.25입니다.

따라서 T/T에 비해 T/C를 지지하는 우도비는 25,000입니다. 둘 다 품질이 낮은 쪽과 같았다면 비는 2,500이었을 것입니다. 두 경우 모두 alternate allele을 지지하는 read 수는 2개입니다. 이 우도비는 두 가설(hypothesis)만 비교합니다. 두 read를 모두 잘 설명하는 또 다른 가능성으로 C/C도 있습니다(**그림6-6**).

![오류 확률이 서로 다른 두 번의 C 관찰](../assets/figures/ch06_fig06_error_weight_v3.png)

**그림 6-6. 오류 확률이 서로 다른 두 번의 C 관찰.** (a) C를 읽은 read가 두 개(AD에서 alternate allele에 해당하는 값이 2)이고 첫째 read가 e₁ = 0.01로 고정되어 있을 때 둘째 read가 e₂ = 0.01(Q20)에서 e₂ = 0.001(Q30)로 개선되면 T/T 대비 T/C의 우도비가 2,500×에서 25,000×로 열 배 커집니다. (b) 둘째 read의 오류 확률 e₂를 두 값 사이에서 바꾸어 로그 척도로 나타내면 e₂가 커질수록 두 유전형의 우도비가 0.25 / (0.01 × e₂) 곡선을 따라 매끄럽게 줄어듭니다.

이 모형에서는 염기를 잘못 읽으면 반드시 다른 쪽 allele로 읽는다고 가정합니다. 염기 네 종류를 고려하고 오류가 틀린 염기 세 종류에 고르게 분포하는 모형에서는 특정한 잘못 판정된 염기가 나올 확률이 e/3입니다. 매핑 위치의 불확실성(mapping uncertainty), 분자 손상(molecular damage), indel 주변의 정렬(alignment)에 따라 이 확률은 더 달라질 수 있습니다. e의 의미가 모형으로 설명하려는 관찰값에 맞아야 합니다.

### 열 번 중 네 번 관찰할 확률

C를 읽은 read 네 개와 T를 읽은 read 여섯 개가 특정한 순서로 나올 확률은 p⁴(1 − p)⁶입니다. 열 자리 중 C가 놓일 네 자리를 고르는 방법은 10!/(4! × 6!) = 210가지입니다. 따라서 C를 네 번 관찰할 확률은 210p⁴(1 − p)⁶입니다. p = 0.5이면 210/1,024 ≈ 0.205입니다. 시료가 실제로 T/C일 때 이 모형에서 C를 읽은 read를 정확히 네 개 관찰할 확률입니다(**그림6-7**).

![Read 열 개 중 C 네 개를 놓는 210가지 방법](../assets/figures/ch06_fig07_orders_v2.png)

**그림 6-7. Read 열 개 중 C 네 개를 놓는 210가지 방법.** 좁은 열을 하나씩 위에서 아래로 읽으면 한 가지 순서가 됩니다. 황갈색은 C가 놓인 네 자리, 연한 파란색은 T가 놓인 여섯 자리입니다. 첫 C의 위치에 따라 순서를 묶었습니다.

이번에는 관찰값을 고정하고 유전형 세 가지를 모두 비교해 봅시다. 같은 식을 이렇게 쓰면 **유전형 우도**(genotype likelihood)를 얻습니다. **표6-2**에서는 행마다 각 유전형에서 예측한 C의 확률을 대입했습니다. 달라지는 것은 가정한 유전형뿐입니다.

**표 6-2. 두 allele을 서로 잘못 읽을 확률이 같은 모형(symmetric two-allele error model)에서 T를 읽은 read 여섯 개와 C를 읽은 read 네 개는 이형접합을 지지합니다.**

| 가정한 유전형 | C가 나올 확률 | 관찰 횟수에 대한 우도 | 상대 PL |
|---|---:|---:|---:|
| T/T | 0.01 | 1.98 × 10⁻⁶ | 50 |
| T/C | 0.50 | 0.205 | 0 |
| C/C | 0.99 | 2.02 × 10⁻¹⁰ | 90 |

처음 두 우도의 비는 약 1 대 104,000입니다. 같은 관찰값을 비교하므로 인수 210은 약분됩니다. 0.205는 이 사람이 이형접합일 확률이 20.5%라는 뜻이 아닙니다. 세 우도의 합이 1일 필요도 없습니다.

### 어느 read에서 어떤 염기가 관찰되었는지가 중요할 때

**표6-2**에서 왜 210을 곱했을까요? 순서를 구별하지 않고 횟수만 관찰했다면 read 열 개 중 어느 네 개가 C여도 됩니다. 다른 allele로 잘못 보고할 확률이 같다면 이 모든 배치의 확률은 같습니다. 반면 어느 read에 어떤 염기가 있었는지까지 기록했다면 순서 한 가지만 평가합니다. 두 방식으로 구한 우도는 세 유전형에서 똑같이 210배 차이가 납니다. 따라서 정규화하면 같은 PL 값을 얻습니다.

<iframe src="../assets/animations/ch06-read-swap.html" title="Read의 품질을 고정하고 두 염기 맞바꾸기" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Read의 품질을 고정하고 두 염기 맞바꾸기](../assets/animations/ch06-read-swap.png)

</iframe>

C 관찰을 신뢰도가 낮은 read에서 높은 read로 옮겨도 allele별 read 수는 그대로지만 T/T에서 두 배치가 나올 확률은 달라집니다.

다른 allele로 잘못 보고할 확률이 각각 0.01과 0.001인 read 한 쌍을 생각해 봅시다. T/T에서 첫 read가 C이고 두 번째가 T일 확률은 0.01 × 0.999 = 0.00999입니다. 염기를 맞바꾸면 0.99 × 0.001 = 0.00099입니다.

따라서 관찰값 열 개와 각각의 오류 확률을 적은 목록에는 횟수 이상의 정보가 있습니다. 이를 AD로만 요약하면 가정한 유전형을 평가하는 데 꼭 필요한 차이가 사라질 수 있습니다.

### T/T 유전형과 일치하지 않는 read가 하나 있어도 T/T가 잘 맞는 이유

T를 읽은 read 35개와 T/T 유전형과 일치하지 않고 C를 읽은 read(discordant read) 하나에 대해 T/T에서의 우도는 36 × 0.01 × 0.99³⁵로 약 0.253입니다. T/C에서는 36 × 0.5³⁶으로 약 5.24 × 10⁻¹⁰입니다. 가정한 오류율과 이 정도의 read depth에서는 T/T여도 C를 한 번 관찰하는 일이 충분히 가능합니다. 같은 C를 관찰한 read라도 염기 품질(base quality)이 이례적으로 높거나 주변 서열 때문에 정렬이 불확실하다면 유전형 판정에 기여하는 근거의 강도가 달라집니다(**그림6-8**).

![Read depth가 36일 때 유전형과 일치하지 않는 read 하나](../assets/figures/ch06_fig08_discordant_read_v2.png)

**그림 6-8. Read depth가 36일 때 유전형과 일치하지 않는 read 하나.** T/T에서는 관찰 횟수가 분포의 꼭대기 근처에 있습니다. T/C에서는 18에서 가장 높습니다. 두 분포의 안내선은 같은 관찰값을 가리킵니다.

특정 read 하나가 다른 염기로 바뀌어 보고되고 나머지 35개는 T를 보고해야 합니다. 36개 중 어느 read든 C를 보고하는 하나가 될 수 있습니다. 서로 배타적인(mutually exclusive) 이 경우들의 확률을 더하면 T/T에서 약 4분의 1입니다.

---

## 관찰 근거에서 신뢰도 점수(confidence score)로

우도비는 같은 자료가 관찰될 확률이 한 유전형에서 다른 유전형보다 몇 배 높은지를 나타냅니다. 판정이 틀릴 확률을 구하려면 그 밖에 무엇이 이 자료를 만들어 냈을 수 있는지 명시해야 합니다.

Allele이 두 종류인 이배체 위치(biallelic diploid site)에서는 유전형 세 가지로 read를 설명할 수 있습니다. 우도가 가장 크면 정규화한 PL이 가장 작습니다. 점수 차이는 상대적인 지지 정도를 변환한 척도로 나타냅니다.

### 유전체학(genomics)에서 로그를 사용하는 이유

**Phred 점수**(Phred score) Q는 오류 확률 e를 Q = −10 log₁₀ e라는 척도로 나타냅니다. 오류 확률이 0.01이면 Q20, 0.001이면 Q30입니다. 점수가 10점 오르면 해당 오류 확률이 10분의 1로 줄어듭니다. 독립적인 여러 관찰의 확률은 서로 곱하지만 로그를 취하면 서로 더해지므로 아주 작은 개별 read 확률의 곱을 다루기 쉬운 합으로 바꾸고 여러 자릿수 차이를 한 척도에 압축할 수 있습니다.

**PL 필드**는 우도비에 비슷한 변환을 적용합니다. 각 유전형 우도를 가장 큰 우도로 나누고 밑이 10인 로그를 취한 다음 −10을 곱해 정수로 반올림합니다. 가장 큰 우도는 변환 전에는 1, 변환 뒤에는 0이 됩니다. **표6-2**에서 정규화한 값은 약 50, 0, 90입니다. PL이 0이라는 말은 고려한 후보 중 그 유전형이 자료에 가장 잘 맞는다는 뜻입니다. 이 값만으로는 두 번째 후보와 얼마나 차이가 나는지 알 수 없습니다.

<iframe src="../assets/animations/ch06-pl-scan.html" title="C를 관찰한 횟수에 따라 유전형별 지지 정도 비교하기" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![C를 관찰한 횟수에 따라 유전형별 지지 정도 비교하기](../assets/animations/ch06-pl-scan.png)

</iframe>

모든 관찰 횟수에서 가장 강하게 지지받는 유전형이 그래프 맨 위의 PL 0에 놓입니다. C를 네 번 읽었을 때 두 동형접합 유전형은 T/C보다 각각 50단위와 90단위 아래에 있습니다.

### 우도 척도를 거꾸로 읽는 법

**표6-2**에서 T/T의 상대우도(relative likelihood)는 약 1.98 × 10⁻⁶을 0.205로 나눈 9.65 × 10⁻⁶입니다. −10 log₁₀을 적용하면 약 50.2입니다. T/C에서는 비가 1이므로 0이 됩니다. 따라서 반올림한 값이 50이면 가장 잘 맞는 유전형의 약 10만 분의 1만큼 지지를 받는다는 뜻입니다. PL이 10단위씩 늘 때마다 상대우도는 10분의 1로 줄어듭니다.

상대우도의 근삿값을 복원하려면 10의 −PL/10제곱을 구합니다. 50, 0, 90에서 얻는 상대 가중치(relative weight)는 0.00001, 1, 0.000000001입니다. 세 값이 공유하던 절대 척도는 사라졌습니다. 세 유전형에 같은 prior probability를 배정하고 variant caller에서 이 우도 모형을 그대로 사용했다면 각 가중치를 총합으로 나누어 posterior probability의 근삿값을 구할 수 있습니다. 유전형의 빈도가 다르면 계산 결과도 달라집니다(**그림6-9**).

![PL 척도에서 유전형 사이의 거리](../assets/figures/ch06_fig09_phred_ruler_v2.png)

**그림 6-9. PL 척도에서 유전형 사이의 거리.** PL이 10단위 커지는 구간마다 상대적인 지지 정도가 10분의 1로 줄어듭니다. 첫 번째 차이는 이런 구간 다섯 개에 해당합니다. 반올림했기 때문에 아래쪽 눈금에 표시한 가중치는 근삿값입니다.

### GQ와 QUAL이 다를 수 있는 이유

**유전형 품질**(genotype quality, GQ)은 특정 유전형의 불확실성(uncertainty)을 요약합니다. [GATK의 PL과 GQ 설명](https://gatk.broadinstitute.org/hc/en-us/articles/360035890451-Calculation-of-PL-and-GQ-by-HaplotypeCaller-and-GenotypeGVCFs)에 따르면 가장 작은 두 PL 값의 차이로 신뢰도를 표시하며 최대 99까지 보고합니다. **표6-2**에서 이 차이는 약 50입니다. 다른 variant caller는 유전형의 prior probability를 반영하거나 다른 계산법을 쓸 수 있습니다. 정규화한 우도 점수의 차이와 정확한 **사후 오류 확률**(posterior error probability)은 서로 다른 양입니다.

Variant 레코드에서 QUAL은 해당 위치에 서열 차이가 있다는 판정의 신뢰도를 다룹니다. 한 시료가 read를 하나만 제공해도 다른 시료에서 alternate allele이 있는 유전형을 강하게 지지하면 그 위치에 차이가 있다는 강력한 근거가 됩니다. Variant caller가 이 위치에 높은 QUAL을 보고했다고 합시다. 같은 위치에서 0/0을 강하게 지지하는 시료도 GQ가 높을 수 있습니다. **그림6-2**에서는 variant caller가 QUAL을 제공하지 않아 이 필드로 위치에 대한 신뢰도를 평가할 수 없습니다. 위치 수준의 PASS는 적용한 위치 수준 필터를 통과했다는 뜻입니다. FILTER의 점은 필터를 적용하지 않았다는 뜻입니다. 어느 값도 레코드 안의 모든 유전형을 보증하지 않습니다.

### 관찰 전에 가정한 allele 빈도(prior allele frequency)는 어떤 역할을 할까요?

**Posterior probability**는 반대 방향의 질문에 답합니다. 관찰값과 가정한 모형이 주어졌을 때 특정 유전형일 확률은 얼마일까요? 각 우도에 해당 유전형의 prior probability를 곱한 뒤 세 곱의 합으로 나눕니다. Read를 관찰하기 전에 모집단에서 alternate allele의 빈도(alternate allele frequency)를 0.001로 가정하고 두 allele의 무작위 결합(random pairing)을 가정하면 T/T, T/C, C/C의 prior probability는 각각 0.998001, 0.001998, 0.000001입니다(**그림6-10**).

![집단의 빈도에 따라 variant caller에 주어지는 오즈가 달라집니다.](../assets/figures/ch06_fig10_frequency_v2.png)

**그림 6-10. 집단의 빈도에 따라 variant caller에 주어지는 오즈(odds)가 달라집니다.** 두 allele이 무작위로 결합하면 C의 빈도가 높아질수록 T/T 대비 T/C의 사전 오즈(prior odds)가 커집니다. Read 열 개 중 C 네 개를 관찰한 우도비를 곱하면 곡선이 위로 이동합니다. 빈도가 0.001일 때 사후 오즈(posterior odds)는 약 208 대 1입니다. 두 축 모두 로그 척도입니다.

C의 빈도가 f이면 T/T 대비 T/C의 사전 오즈는 2f(1 − f)/(1 − f)² = 2f/(1 − f)입니다. **표6-2**의 우도를 반올림하지 않고 사용하면 T/T 대비 T/C의 사후 오즈는 약 104,000 × 0.001998/0.998001, 즉 약 208 대 1입니다. 자료는 여전히 이형접합을 지지하지만 오즈는 우도비와 상당히 다릅니다. 유전형에 부여하는 사전분포(prior distribution)는 모집단(population)과 질문에 맞아야 합니다. 새로 생긴 mutation을 찾으면서 유전된 variant(inherited variant)에 대한 사전분포를 그대로 적용하면 잘못된 설명을 더 지지할 수 있습니다.

### 집단에 따라 사후 판단이 바뀔 수 있습니다

오즈는 한 유전형 확률을 다른 유전형 확률로 나눈 비를 나타냅니다. 후보가 T/T와 T/C 두 가지뿐이라면 사후 오즈 100 대 1은 T/C의 posterior probability 99.0%(100/101)에 해당하고 1 대 10은 9.1%(1/11)에 해당합니다. 관찰값 두 개에서 T/T에 비해 T/C를 지지하는 우도비가 100이라고 합시다. 두 유전형의 prior probability가 같으면 이 비교의 사후 오즈는 100 대 1입니다. T/C의 사전 오즈가 1 대 1,000이면 같은 근거를 반영한 사후 오즈는 1 대 10입니다. 이제 모형은 T/T를 더 지지합니다. Read는 그대로입니다. 달라진 것은 후보 유전형들에 부여한 상대적인 prior probability입니다(**그림6-11**).

![사전분포 두 가지를 쓰면 같은 근거로도 오즈가 1보다 크거나 작아집니다.](../assets/figures/ch06_fig11_odds_shift_v3.png)

**그림 6-11. 사전분포 두 가지를 쓰면 같은 근거로도 오즈가 1보다 크거나 작아집니다.** (a) 같은 우도비 100을 곱하면 두 경우 모두 오즈가 100배 커지며 상용로그 척도에서는 2단위 증가합니다. 두 유전형의 prior probability가 같으면(equal prior) 오즈는 1:1에서 100:1로 바뀌고 T/C에 낮은 prior probability를 부여하면(rare prior) 1:1,000에서 1:10으로 바뀝니다. (b) 후보를 T/T와 T/C로 한정해 posterior probability P(T/C | data)로 나타내면 같은 근거라도 prior probability가 같을 때는 99.0%(T/C 지지)가 되지만 T/C의 prior probability가 낮을 때는 9.1%(T/T 지지)에 그칩니다.

해당 개인과 잘 맞지 않는 집단에서 추정한 사전분포는 결과에 편향(bias)을 일으킬 수 있습니다. 관찰값을 두 번 사용하면 근거가 실제보다 강해 보일 수도 있습니다. 이미 그 사람의 read를 포함한 자료에서 얻은 사전분포는 지금 평가하려는 근거와 독립적이지 않을 수 있습니다. 집단을 함께 분석하는 모형(joint population model)에서는 이 의존성(dependence)을 고려해야 합니다.

### Haplotype 기반 variant caller가 더하는 정보

다른 allele로 잘못 보고할 확률을 1%로 고정해서는 실제 정렬에 담긴 근거를 충분히 설명할 수 없습니다. 염기 품질은 염기를 정확히 읽었는지에 관한 지표입니다. Mapping quality는 read가 유래한 genome 위치에 올바르게 매핑되었는지에 관한 지표입니다. 엉뚱한 위치에 매핑된 read에서 품질이 높은 염기는 잘못된 variant를 지지할 수 있습니다. 근처에 insertion이나 deletion이 있으면 여러 염기의 정렬이 함께 바뀔 수 있습니다.

Haplotype 기반 variant caller는 해당 구간에 있을 법한 서열을 평가합니다. 두 서열 사이의 가능한 정렬 경로를 확률적으로 모형화하는 Pair-HMM(pair hidden Markov model)은 염기의 정렬, insertion, deletion이 이뤄지는 여러 경로의 확률을 더합니다. 적절한 위치에 갭(gap)을 둔 정렬 경로 하나로 겉보기에는 여러 개인 불일치(mismatch)를 한꺼번에 설명할 수 있습니다. 이배체 유전형에 대해서는 후보 haplotype 두 개의 우도를 평균해 read 하나의 우도를 구한 뒤 여러 read의 근거를 종합할 수 있습니다. 따라서 allele별 read 수가 같은 두 시료도 PL 값이 다를 수 있습니다. **표6-2**의 계산은 척도와 비교 방법을 설명합니다. AD만으로 실제 분석에 쓰는 variant caller의 계산을 재현할 수 있다는 뜻은 아닙니다(**그림6-12**).

![같은 정렬 격자를 지나는 두 경로](../assets/figures/ch06_fig12_path_lattice_v2.png)

**그림 6-12. 같은 정렬 격자(alignment grid)를 지나는 두 경로.** 왼쪽 아래에서 오른쪽 위로 읽습니다. 대각선으로 한 칸 가면 두 서열에서 염기를 하나씩 사용합니다. 수직으로 가면 read의 염기만, 수평으로 가면 haplotype의 염기만 하나 사용합니다. 돌아가는 경로와 대각선 경로는 같은 좌표에 도착합니다.

### 정렬 경로 사이에서는 더하고 분자 사이에서는 곱하는 이유

직관적으로 read 하나가 후보 haplotype에 서로 배타적인 두 방식으로 정렬할 수 있다면 두 정렬 경로 모두 같은 haplotype을 지지하는 근거가 되므로 둘 중 하나만 선택하는 대신 각 경로의 확률을 합산합니다. 한 후보 haplotype에 read 하나를 정렬하는 서로 배타적인 경로가 두 가지이고 각 경로와 관찰한 read의 결합확률(joint probability)이 0.006과 0.004라고 합시다. 이 두 경로만 있다면 두 값을 더한 0.010이 read의 우도입니다. 더 좋은 경로만 고르면 0.006입니다. 경쟁하는 haplotype에 확률이 0.008인 경로 하나만 있다면 최선의 경로끼리 비교할 때는 이 후보가 앞서지만 합을 비교하면 순위가 뒤바뀝니다(**그림6-13**).

![경로별 확률을 더하면 haplotype의 순위가 바뀝니다.](../assets/figures/ch06_fig13_path_sums_v3.png)

**그림 6-13. 경로별 확률을 더하면 haplotype의 순위가 바뀝니다.** (a) 누적 막대그래프(stacked bar chart)는 haplotype A가 서로 배타적인 두 정렬 경로(0.006 + 0.004 = 0.010)를 합산하는 반면 haplotype B에는 경로 하나(0.008)만 있음을 보여 줍니다. (b) 같은 척도에서 점수 산정 방식(scoring rule)을 비교하면 최선 경로 선택 방식(best-path rule)에서는 haplotype B가 앞서고(0.008 대 0.006) 모든 경로를 더하면 haplotype A가 앞섭니다(0.010 대 0.008).

가능한 경로 수는 서열이 길어지면 빠르게 늘어납니다. 동적 계획법(dynamic programming)에서는 read와 후보 서열에서 같은 위치에 같은 정렬 상태(alignment state)로 도착하는 경로를 묶습니다. 그 위치까지의 부분확률(partial probability)은 직전 상태들의 확률에 각각 **상태 전이 확률**(transition probability)과 해당 염기가 관찰될 확률을 곱한 뒤 모두 더한 값입니다. 계산을 이어 갈 때 각 부분합(partial sum)을 다시 쓸 수 있습니다. 이것이 Pair-HMM의 전방 알고리즘(forward algorithm)이 작동하는 원리입니다.

여기에는 서로 다른 세 연산이 있습니다. 같은 read가 거칠 수 있는 여러 정렬 경로의 확률은 더합니다. 같은 read가 부모 중 어느 쪽에서 물려받은 사본에서 왔을지 고려할 때는 가중평균(weighted average)을 구합니다. 후보 유전형이 주어졌을 때 서로 조건부 독립(conditional independence)인 분자들에서 얻은 관찰값의 우도는 서로 곱합니다. 같은 출발 분자를 복제해 얻은 read 두 개는 마지막 가정을 위반할 수 있습니다. 그러면 원래 DNA가 제공한 것보다 근거가 강해 보입니다.

---

## 품질 지표(quality metric)마다 드러내는 오류 유형이 다릅니다

두 위치에서 read depth가 같아도 신뢰도는 크게 다를 수 있습니다. 한 가닥(strand)이나 read의 한쪽 끝에만 근거가 몰려 있으면 총수만으로 답할 수 없는 질문이 생깁니다.

### Read depth와 allele balance

Allele이 두 종류인 이형접합체에서 **allele balance**(AB)는 흔히 alternate allele을 지지하는 read 수를 reference allele과 alternate allele을 지지하는 read 수의 합으로 나눈 값입니다. 앞서 read가 여섯 개와 네 개였을 때는 0.4입니다. 단순한 이항 모형(binomial model)에서 read depth가 n일 때 이 비율의 표준편차는 √[0.25/n]입니다. Read depth가 10이면 약 0.158, 100이면 0.05입니다. AB가 0.4이면 read depth가 10일 때는 평균보다 약 0.63표준편차 낮고 100일 때는 2표준편차 낮습니다(**그림6-14**).

![Read depth가 늘면 표본추출에 따른 allele balance의 변동이 줄어듭니다.](../assets/figures/ch06_fig14_balance_band_v2.png)

**그림 6-14. Read depth가 늘면 표본추출에 따른 allele balance의 변동이 줄어듭니다.** 음영은 두 사본을 뽑을 확률이 같은 이항 모형에서 0.5를 중심으로 양쪽으로 1표준편차씩 뻗은 영역입니다. 관찰한 값 0.4는 read depth가 10이면 이 띠 안에, 100이면 밖에 놓입니다.

AD에서는 allele을 구별할 수 없는 read를 제외할 수 있습니다. DP에는 다른 필터를 적용할 수 있습니다. 이들로 계산한 AB 필드를 이형접합체에만 정의하면 동형접합체에서는 AD가 있어도 AB가 결측값(missing value)입니다. Allele이 여러 종류인 위치의 유전형에서는 분모와 관심 있는 allele을 명시해야 합니다.

가족 자료를 보면 필터가 어느 수준부터 타당할 가능성이 있는 유전형 판정까지 버리기 시작하는지 평가할 수 있습니다. [Pedersen et al. 2021](https://doi.org/10.1038/s41525-021-00227-3)에서는 부모와 자녀로 이뤄진 exome trio 149가족을 대상으로 필터를 강화하면서 두 집단을 추적했습니다. 이형접합인 자녀의 부모 중 한 명이 이형접합이면 allele이 부모에게서 전달(transmission)됐다는 근거가 됩니다. 자녀는 이형접합인데 부모 모두 reference allele의 동형접합으로 판정되면 겉보기에는 통상적인 유전 규칙을 벗어납니다. 그중 일부는 실제로 새로 생긴 mutation일 수 있습니다. 이 비교를 통해 규칙을 벗어난 듯한 사례는 많이 사라지고 부모에게서 전달된 듯한 사례는 대부분 남는 필터 설정 범위를 찾을 수 있었습니다.

### 분할표(contingency table)로 살펴보는 가닥 편향

Reference allele을 지지하는 read 열두 개는 정방향 정렬과 역방향 정렬(forward and reverse alignments)에 반씩 나뉘고 alternate allele을 지지하는 read 여덟 개는 모두 정방향으로 정렬됐다고 합시다. 여기서 확인하려는 질문은 alternate allele을 지지하는 신호가 read의 정렬 방향에 따라 달라지느냐입니다. 이런 양상을 **가닥 편향**(strand bias)이라고 합니다. 관찰한 행과 열의 주변합(margins)을 고정한다는 것은 정방향 read 14개, 역방향 read 6개, alternate allele read 8개, reference allele read 12개라는 네 총합을 그대로 유지하는 모든 재배치 가운데 관찰한 가닥 분포가 얼마나 드문지 묻는다는 뜻입니다. 두 특성이 독립(independence)이면 스무 자리 중 어느 여덟 자리에 alternate allele 표시가 놓일 가능성도 같습니다.

정방향으로 정렬된 read는 열네 개입니다. 여덟 개의 alternate allele 표시가 모두 그 안에 놓일 확률은 열네 개 중 여덟 개를 고르는 방법의 수를 스무 개 중 여덟 개를 고르는 방법의 수로 나눈 3,003/125,970 ≈ 0.0238입니다. 이는 분할표 한 가지의 확률입니다. 양측 **Fisher exact test**에서는 귀무가설(null hypothesis) 아래에서 이 표와 확률이 같거나 더 낮은 다른 표들의 확률도 더합니다. 여기서는 두 표가 더 해당합니다. Alternate allele을 지지하는 read가 정방향에 둘, 역방향에 여섯이면 배치가 91가지입니다. 정방향에 셋, 역방향에 다섯이면 2,184가지입니다. 따라서 양측 Fisher exact test의 p-value는 (91 + 2,184 + 3,003)/125,970 ≈ 0.0419입니다.

Fisher exact test에 기반한 Fisher strand statistic(FS)은 이 꼬리확률(tail probability)을 Phred 척도로 변환한 값입니다. 단순화한 이 예에서 0.0419에 −10 log₁₀을 적용하면 약 13.8입니다. 값이 크면 allele에 따라 read의 가닥 방향이 달라질 가능성(strand dependence)을 살펴야 합니다. Strand odds ratio(SOR)는 다른 계산법으로 비대칭을 나타내며 척도도 다릅니다.

Alternate allele을 지지하는 정방향 read의 가능한 수를 k라 합시다. 각 k에 대해 정방향 열네 자리에서 k개를 고르고 역방향 여섯 자리에서 나머지 8 − k개를 고릅니다. 관찰한 횟수는 **그림6-15**의 맨 오른쪽 점입니다.

![세 가지 가닥별 배치가 정확검정에 들어갑니다.](../assets/figures/ch06_fig15_strand_tail_v2.png)

**그림 6-15. 세 가지 가닥별 배치가 정확검정(exact test)에 들어갑니다.** 각 화살표는 read와 정렬 방향을 나타냅니다. Alternate allele을 지지하는 read 여덟 개는 모두 정방향입니다. 오른쪽 분포에서는 가닥별 합과 allele별 합을 고정했습니다. 강조한 결과들의 확률은 관찰한 결과의 확률보다 크지 않습니다.

<iframe src="../assets/animations/ch06-strand-margins.html" title="가닥을 고정하고 alternate allele 표시 여덟 개 다시 배정하기" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![가닥을 고정하고 alternate allele 표시 여덟 개 다시 배정하기](../assets/animations/ch06-strand-margins.png)

</iframe>

Alternate allele 표시 하나와 reference allele 표시 하나를 맞바꿀 때마다 각 allele 집단 안의 가닥별 수는 달라지지만 행의 합과 열의 합은 모두 그대로 유지됩니다.

### 매핑과 read 안에서의 위치

위치 수준의 mapping quality에 대한 제곱평균의 제곱근(root mean square, RMS)인 MQ는 read별 mapping quality를 제곱해 평균한 뒤 그 평균의 제곱근을 취한 값입니다. 여러 read의 매핑 근거를 요약합니다. MQRankSum은 다른 질문을 다룹니다. Alternate allele을 지지하는 read가 reference allele을 지지하는 read보다 매핑 신뢰도가 낮은 경향이 있을까요? ReadPosRankSum은 각 allele이 read 안에서 어디에 놓이는지 비교합니다. Alternate allele을 관찰한 자리가 read 양 끝에 몰려 있으면 기술적 문제일 수 있습니다(**그림6-16**).

![관찰 횟수가 같아도 read 안의 위치를 보면 두 자료를 구분할 수 있습니다.](../assets/figures/ch06_fig16_read_ends_v2.png)

**그림 6-16. 관찰 횟수가 같아도 read 안의 위치를 보면 두 자료를 구분할 수 있습니다.** 각 묶음에서 T를 네 번, C를 세 번 관찰했습니다. 세로선은 두 묶음에서 genome의 같은 위치를 가리킵니다. 첫 묶음에서는 alternate allele이 read 끝 근처에, 둘째 묶음에서는 가운데 근처에 놓입니다. Read의 길이와 상대적인 정렬 위치(offset)를 달리해 가능한 배치를 나타냈습니다.

순위합(rank sum)을 비교하려면 두 집단의 관찰값을 합쳐 순서대로 놓고 한 집단에 배정된 순위를 더합니다. 귀무가설 아래에서 집단 표시가 **교환가능성**(exchangeability)을 만족한다면 각 집단에는 크기에 비례해 낮은 순위와 높은 순위가 돌아갈 것으로 기대합니다. Alternate 쪽의 순위가 상대적으로 낮을 때 음수가 되도록 정의한 규칙(alternate-minus-reference convention)에서 표준화(standardization)한 값이 음수이면 alternate 쪽의 순위가 낮다는 뜻입니다. 한 집단에 비교에 쓸 수 있는 read가 없으면 비교가 정의되지 않을 수 있습니다. 순위 통계량(rank statistic)이 결측값이라는 사실은 두 분포가 같다는 근거가 되지 않습니다.

### 작은 예로 순위합 계산하기

원래 품질 점수를 순서대로 매긴 순위(1에서 5)로 바꾸면 종 모양 분포(bell-shaped distribution)를 가정하지 않고도 한 allele의 read가 체계적으로 낮은 쪽에 몰리는지 검정할 수 있습니다. Alternate allele을 지지하는 read 두 개의 mapping quality가 10과 20이고 reference allele을 지지하는 세 개의 값이 30, 40, 50이라고 합시다. 관찰값 다섯 개에서 alternate 쪽 순위가 1과 2이므로 순위합은 3입니다. 두 표시를 무작위로 배정하면 각 순위에 alternate 표시가 붙을 확률은 2/5입니다. 합의 기댓값(expected value)은 (2/5)(1 + 2 + 3 + 4 + 5) = 6입니다.

두 순위를 고르는 방법은 확률이 같은 열 가지입니다. 합이 3인 쌍은 하나뿐이고 반대편에서 대칭을 이루는 극단값(extreme value) 9인 쌍도 하나뿐입니다. 6에서 떨어진 거리로 정확한 양측 비교를 하면 2/10 = 0.2입니다. Alternate 쪽 두 read의 mapping quality가 reference 쪽 어느 read보다도 낮지만 관찰값이 다섯 개뿐입니다. 특히 동순위(tied ranks)가 있거나 표본이 작을 때 variant caller가 보고한 표준화 통계량(standardized statistic)은 이 정확한 계산 결과와 다를 수 있습니다(**그림6-17**).

![Alternate 쪽 순위로 가능한 열 쌍](../assets/figures/ch06_fig17_rank_pairs_v2.png)

**그림 6-17. Alternate 쪽 순위로 가능한 열 쌍.** 왼쪽은 mapping quality 다섯 개에 순위를 매긴 것입니다. C는 alternate allele, T는 reference allele을 지지하는 read입니다. 오른쪽의 점 하나는 순위 한 쌍입니다. 순위합이 기댓값 6에서 3만큼 떨어진 쌍은 (1, 2)와 (4, 5)뿐입니다.

<iframe src="../assets/animations/ch06-rank-walk.html" title="Alternate 쪽 순위로 가능한 열 쌍 모두 나열하기" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Alternate 쪽 순위로 가능한 열 쌍 모두 나열하기](../assets/animations/ch06-rank-walk.png)

</iframe>

각 쌍은 가로축의 순위합 위치에 대응합니다. 서로 다른 쌍이 같은 합에 도달할 수 있으므로 배치마다 점을 하나씩 따로 표시합니다.

Read depth는 근거가 얼마나 쌓였는지 알려 줍니다. 순위 비교는 서로 다른 allele을 지지하는 근거가 체계적으로 다른 종류의 read에서 나왔는지 묻습니다. Read depth가 늘어나면 지속적인 기술적 차이가 더 뚜렷해질 수 있습니다.

### Read depth를 고려한 품질

Read가 이례적으로 많은 위치에서는 체계적 오류(systematic error)만으로도 겉보기에 상당한 근거가 쌓일 수 있습니다. Quality by depth(QD)는 variant에 대한 신뢰도를 variant caller가 정한 기준에 따라 계산에 기여한 read depth로 나눈 값입니다. 여러 시료를 담은 [GATK 레코드](https://gatk.broadinstitute.org/hc/en-us/articles/360035531692-VCF-Variant-Call-Format)에서는 해당 위치에서 alternate allele을 하나 이상 포함하는 유전형(nonreference genotype)으로 판정된 시료의 read depth만 분모에 포함할 수 있습니다. 따라서 모든 시료에 걸쳐 집계한 INFO의 전체 read depth로 QUAL을 나눠도 QD와 일치하지 않을 수 있습니다.

Read depth가 10과 36인 두 시료 중 첫 시료만 nonreference genotype으로 판정되었습니다. Variant caller가 QUAL을 제공하고 이 시료의 read 열 개를 모두 셌다면 QD는 QUAL/10입니다. **그림6-2**에서는 QUAL이 없어 수치로 계산할 수 없습니다. QUAL/46을 쓰면 0/0으로 판정한 시료의 read 36개까지 포함하게 됩니다.

---

## 가족 정보가 판정의 해석을 어떻게 바꿀까요?

자녀에게서 같은 모호한 read를 얻어도 부모의 유전형에 따라 결론이 달라질 수 있습니다. 유전 양상은 자녀의 서열만으로 알 수 없는 정보를 제공합니다(**그림6-18**).

![부모 중 한 명의 판정이 빠지면 trio의 해석이 달라집니다.](../assets/figures/ch06_fig18_trio_calls_v2.png)

**그림 6-18. 부모 중 한 명의 판정이 빠지면 trio의 해석이 달라집니다.** 위쪽 원 두 개는 부모입니다. 자녀의 이형접합 판정은 내내 같습니다. 부모 중 한 명이 C를 지닌 보유자(carrier)라면 일반적인 유전으로 설명할 수 있습니다. 부모 모두 reference allele 동형접합 판정을 받으면 새로 생긴 de novo mutation일 가능성이 있습니다. 근거가 약해 한쪽 부모의 판정을 보류하면 부모로부터의 allele 유전(transmission) 여부를 결정할 수 없습니다.

가운데 trio를 생각해 봅시다. 부모 각각이 reference allele 동형접합 판정을 뒷받침하는 근거는 얼마나 될까요?

### 새로 생긴 mutation 후보

한 자녀의 유전형이 높은 신뢰도로 이형접합이라고 판정되었습니다. 부모 중 한 명은 reference allele을 지지하는 read가 30개이고 다른 한 명은 하나입니다. 유전형 표에는 부모 둘 다 0/0으로 기록될 수 있습니다. 두 사본이 뽑힐 확률이 같을 때 이형접합인 부모에게서 독립적으로 n번 뽑아 모두 reference allele만 관찰할 확률은 (1/2)ⁿ입니다. Read가 하나이면 0.5이고 서른 개이면 1/1,073,741,824입니다. 따라서 *de novo* mutation으로 추정되는 사례(apparent *de novo* event)를 뒷받침하는 정도가 두 부모의 판정에서 매우 다릅니다(**그림6-19**).

![이형접합인 부모도 T만 지닌 것처럼 보일 수 있습니다.](../assets/figures/ch06_fig19_parental_depth_v2.png)

**그림 6-19. 이형접합인 부모도 T만 지닌 것처럼 보일 수 있습니다.** 독립인 read를 하나씩 추가할 때마다 지금까지 모두 T만 관찰할 확률은 반으로 줄어듭니다. 왼쪽 곡선은 금세 평평해 보입니다. 오른쪽의 로그 척도에서는 확률이 계속 줄어 read가 서른 개일 때 10억 분의 1보다 작아지는 모습이 보입니다.

한 가족 연구에서는 read depth, 유전형 품질, allele balance, 집단에서의 빈도에 따라 후보 variant가 몇 개 남는지 평가했습니다. 희귀성과 예측된 기능적 영향에 관한 조건을 추가하자 exome trio당 후보 variant 수의 최빈값(mode)이 세 개에서 한 개로 줄었습니다([Pedersen et al. 2021](https://doi.org/10.1038/s41525-021-00227-3)). 남은 후보 수는 후속 조사에 드는 작업량을 나타냅니다. 실제 de novo mutation을 얼마나 놓쳤는지는 알 수 없습니다.

이 exome 비교에서 유전형 품질이 20 이상이고 이형접합체의 allele balance가 0.2에서 0.8 사이인 경우를 남겼더니 부모로부터 유전된 것으로 추정한 사례의 98.6%가 남았습니다. 연구진은 exome trio 36가족을 추가로 조사해 비슷한 절충 관계(trade-off)를 관찰했습니다. 여기서 98.6%는 유전된 variant의 대리 지표(proxy)로 사용한 추정 유전 사례 가운데 필터를 통과한 사례의 비율입니다. 부모 모두 reference allele 동형접합 유전형일 때 자녀에게 새로 생긴 de novo mutation을 정확히 판정했다면 이 사례는 다른 집단에 들어갑니다. 필터가 새로 생긴 de novo mutation을 얼마나 놓치는지 추정하려면 독립적으로 검증한 de novo mutation 사례 집합이 따로 필요합니다.

### 유전형 판정이 결측이면 불확실성이 남습니다

엄격한 필터로 다른 시료를 그대로 두면서 신뢰하기 어려운 유전형만 제거할 수 있습니다. 그러면 빈도 추정(frequency estimate)의 분모가 줄고 정보를 얻을 수 있는 가족이 달라질 수도 있습니다. 불확실성이 특정 시퀀싱 batch나 특정 allele에 몰려 있으면 이런 누락 때문에 비교가 편향될 수 있습니다. 이 가족에서 두 번째 부모의 판정을 보류하면 판정한 부모의 염색체 사본 수는 넷에서 둘로 줄어듭니다. 자녀가 C를 지닌다는 사실은 그대로입니다. 두 번째 부모에게서 얻은 read 하나만으로는 이 부모도 C를 지녔는지 알 수 없습니다.
