# 11장. 흔한 변이(common variant)와 희귀변이(rare variant) GWAS의 quantile–quantile plot과 검정 보정(calibration)

같은 날 오후 두 건의 genome-wide association 분석이 끝납니다. 두 연구 모두에서 검정한 모든 유전 표지(genetic marker)의 검정 통계량(test statistic) 중앙값은 연관성이 없을 때 기대되는 중앙값보다 약 50% 크며 수천 개의 표지가 진단 그래프의 대각선 위로 가파르게 올라갑니다. 한 연구는 교란 요인(confounding factor)을 적절히 통제하여 참여자 약 133,000명의 키를 분석한 결과입니다. 전반적인 상승은 genome 전역에 퍼진 작은 효과의 실제 variant 수천 개에서 비롯합니다([Yang et al. 2011](https://doi.org/10.1038/ejhg.2011.39)). 다른 연구에서는 환자군과 대조군의 유전적 계통(genetic ancestry) 구성이 서로 다른데도 이를 통제하지 않았습니다. 여기에 환자군과 대조군이 불균형한 바이오뱅크 코호트의 rare allele에서 점근적 근사(asymptotic approximation)가 부정확한 p-value까지 더해져 순수한 잡음이 genome 전체 유의성을 보이는 발견처럼 나타났습니다. 두 분석 모두 검정 통계량의 팽창(inflation)으로 인해 기대보다 작은 p-value를 보이지만 한쪽은 출판할 수 있고 다른 쪽은 단 하나의 locus를 해석하기 전에 반드시 고쳐야 합니다.

**Genome-wide association study**(GWAS)에서는 검정하는 모든 variant마다 해당 variant에 실제 효과가 없을 때 관찰된 유전형(genotype)과 표현형(phenotype)의 연관성이 얼마나 극단적인지를 요약하는 검정 통계량과 **p-value**가 산출됩니다. 다중검정 기준값(multiple-testing threshold)을 적용하기 전부터 유전적 계통의 차이나 상관된 코호트 구조가 개별 variant의 marginal 회귀 추정값(marginal regression estimate)을 왜곡할 수 있습니다. 따라서 GWAS 분석 결과를 평가하려면 **calibration** 상태를 점검해야 합니다. 여기서 calibration은 유전적 효과가 없다는 **귀무가설**(null hypothesis) 아래에서 보고된 꼬리 확률(tail probability)이 관찰된 검정 통계량의 빈도와 일치하는 성질을 뜻합니다.

분석 전체의 calibration 상태를 확인하는 표준 시각 진단 도구는 **quantile–quantile plot**(QQ plot)입니다. QQ plot은 관찰된 모든 검정 통계량이나 변환된 p-value를 작은 값부터 큰 값 순으로 정렬해 각 순위를 모든 표지가 null일 때 기대되는 값과 짝지어 그립니다. QQ plot을 제대로 읽는 일은 점들이 45도 직선에 붙어 있는지만 확인하는 것처럼 단순하지 않습니다. 다유전자성(polygenicity)이 강한 형질의 흔한 변이 분석은 표본 크기가 수십만 명으로 커지면서 자연스럽게 대각선 위로 올라갑니다. 반면 희귀변이 exome 분석에서는 이산적인 allele 사본 수(allele count, AC)와 한쪽으로 치우친 환자군-대조군 비율 때문에 이와 다른 패턴의 calibration 실패가 나타납니다. 중앙값은 높아지지 않은 채 정규근사 기반 점수 검정(Gaussian score test)의 통계량이 극단 꼬리에서 급격하게 팽창합니다. 실제 다유전자 신호(polygenic signal), 집단 구조에 의한 교란(population confounding), 희귀변이에서 나타나는 수치적 근사의 실패를 구별하려면 순서통계량(order statistic), linkage disequilibrium, 안장점 꼬리 근사(saddlepoint tail approximation), 유전자 단위 collapsing 검정(gene-level collapsing test)을 함께 이해해야 합니다.

---

## 균등분포 null p-value와 순서통계량

수백만 개의 variant를 다룬 GWAS 분석을 읽기 전에 먼저 서로 독립인 null 표지 열 개에서 시작해 봅시다. 어떤 유전 variant가 형질에 미치는 효과가 0이고 검정 통계량이 연속적이며 calibration이 적절하다면 그 p-value는 Uniform(0, 1) 분포에서 무작위로 하나를 뽑은 값처럼 행동합니다. 0.00과 0.10 사이든 0.50과 0.60 사이든 폭이 0.10인 모든 구간은 그 p-value를 포함할 확률이 똑같이 10%입니다.

작은 실험에서 null 표지 m = 10개를 검정하고 얻은 p-value를 작은 것부터 큰 것 순으로 정렬해 p_(1) ≤ p_(2) ≤ ... ≤ p_(10)이라고 합시다. 무작위 표본을 오름차순으로 정렬하면 각 순위 i마다 **순서통계량**이 하나씩 만들어집니다. 개별 추출값이 모두 [0, 1] 구간에 고르게 퍼져 있더라도 정렬한 값들이 0부터 1까지 양 끝점을 포함해 균등하게 배치되지는 않습니다. 균등분포(uniform distribution)에서 추출한 서로 독립인 표본 m개는 구간 [0, 1]을 평균 길이가 1 / (m + 1)인 m + 1개의 무작위 간격으로 나눕니다. 따라서 i번째로 작은 null p-value의 정확한 기댓값은 E[U_(i)] = i / (m + 1)입니다.

Null 표지 m = 10개에 대한 기대 순위 위치(expected plotting position), 즉 QQ plot에서 각 순위에 대응시키는 이론적 확률값은 1/11 = 0.0909, 2/11 = 0.1818부터 10/11 = 0.9091까지 열 개입니다. 일부 GWAS 스크립트는 기대 순위 위치를 (i − 0.5) / m으로 두어 m = 10일 때 0.05부터 0.95까지로 그립니다. 표지가 m = 10,000개 또는 m = 1,000,000개인 GWAS 분석에서는 가장 작은 p-value에 해당하는 단 하나의 순위를 제외하면 두 관례가 매우 가깝게 일치합니다. 그러나 선형 확률 축에서는 관심이 집중되는 10⁻⁴, 10⁻⁶, 10⁻⁸ 같은 p-value가 모두 0 부근에 눌려 보이지 않습니다. 이 때문에 유전학자들은 p-value가 10배 작아질 때마다 가로축과 세로축이 한 단위씩 늘어나도록 기대 −log₁₀(p) 대비 관찰 −log₁₀(p)를 그립니다. 이 변환 아래에서 null p-value의 이론적 중앙값인 0.50은 −log₁₀(0.50) = 0.301 부근에 놓이고 m = 10개 null 표지 중 가장 작은 p-value의 기댓값은 −log₁₀(1/11) = 1.041에 놓입니다(**그림11-1a**).

순수한 null model 아래에서도 무작위 표집 때문에 관찰점은 대각선 주변을 오르내립니다. 서로 독립인 Uniform(0, 1) 표본 m개 중 i번째 순서통계량 U_(i)의 정확한 null distribution은 Beta(i, m + 1 − i)입니다. Beta(i, m + 1 − i)의 2.5번째와 97.5번째 백분위수(percentile)에 −log₁₀을 취하면 모든 순위에서 95% 점별 신뢰한계(pointwise confidence bounds)를 얻습니다. Null p-value 열 개 중 최솟값 U_(1)은 Beta(1, 10)을 따르며 그 95% 구간은 p 기준으로 0.00253부터 0.3085까지, 즉 −log₁₀(p) 기준으로 0.511부터 2.597까지 펼쳐집니다. 정확히 같은 구성을 서로 독립인 null 표지 m = 10,000개로 확장하면 기대 가로축은 −log₁₀(1/10,001) = 4.000까지 뻗어 나갑니다. 순위별 신뢰한계를 이은 95% 점별 신뢰대(pointwise confidence envelope)는 기대 −log₁₀(p) = 1.5 아래에서는 폭이 좁다가 오른쪽 위로 갈수록 깔때기 모양으로 넓게 벌어집니다(**그림11-1b**).

![선형 척도와 음의 상용로그 척도에 베타 신뢰대와 함께 그린 정렬된 null p-value](../assets/figures/ch11_fig01_uniform_order_qq.png)

**그림 11-1. Null p-value 순서통계량은 음의 상용로그 척도에서 깔때기 모양으로 넓어지는 신뢰대를 형성합니다.** (a) 정렬된 null p-value 열 개를 정확한 Beta(i, 11 − i) 95% 구간과 함께 기대 순위 위치 i / 11에 대해 나타냈습니다. (b) 서로 독립인 null 표지 10,000개를 기대 −log₁₀(p) 대비 관찰 −log₁₀(p)로 변환했습니다. 왼쪽 아래에서는 관찰점 대부분이 대각선 주변에 좁게 밀집하고 오른쪽 위 꼬리로 갈수록 95% 점별 신뢰대(confidence band)가 깔때기 모양으로 넓어집니다.

<iframe src="../assets/animations/ch11-qq-order-funnel.html" title="균등분포 순서통계량이 깔때기 모양의 QQ 신뢰대를 형성하는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![균등분포에서 뽑은 null 표본 열 개를 순서통계량으로 정렬하고 로그 변환한 뒤 깔때기 모양의 베타 신뢰대와 함께 10,000개 표지로 확장한 그림](../assets/animations/ch11-qq-order-funnel.png)

</iframe>

균등분포에서 무작위로 뽑은 p-value 열 개가 오름차순 순서통계량으로 정렬되어 기대 위치 i / 11 부근에 배열됩니다. 두 축을 −log₁₀(p)로 변환하면 아주 작은 확률이 오른쪽 위로 펼쳐집니다. Null 표지를 10,000개로 늘리면 대각선 주위에서 깔때기 모양으로 벌어지는 베타 95% 점별 신뢰대가 드러납니다.

이 기하학적 구조는 입문자들이 자주 저지르는 오해를 설명합니다. 기대 −log₁₀(p) = 4.0 부근에서 점 하나가 대각선 위로 살짝 떠 있다고 해서 체계적인 팽창이 입증되는 것은 아닙니다. Null p-value 10,000개 중 최솟값의 95% 구간은 −log₁₀(p) 기준으로 3.43부터 5.60까지 걸쳐 있기 때문입니다. 또한 점별 베타 신뢰대는 서로 독립인 표지를 가정한다는 점에 유의해야 합니다. 인접한 variant들이 강한 **linkage disequilibrium**(LD) 상태에 놓여 있으면 상관된 SNP 블록이 함께 오르내리므로 국소적으로 점들이 수직으로 몰리는 정도의 변동은 독립 표본에서 예측되는 것보다 훨씬 더 큽니다.

### 흔한 변이의 QQ 패턴 읽기

Null 대각선과 점별 베타 신뢰대가 정해지면 흔한 변이 GWAS의 QQ plot은 반복적으로 나타나는 네 가지 진단 패턴을 구분해 줍니다. **그림11-2**는 네 가지 패턴을 모두 동일한 기본 자료에서 만들었습니다. 이 자료는 자유도(degrees of freedom, df)가 1인 모의 카이제곱 통계량(chi-squared statistic, χ²) m = 10,000개입니다. 따라서 대각선에서 벗어나는 모든 패턴의 원인을 바탕이 되는 통계적 기전에서 직접 찾을 수 있습니다.

Calibration이 적절한 null 분석(**그림11-2a**)에서는 관찰점이 기대 −log₁₀(p) = 0에서 4.0까지 전 구간에 걸쳐 대각선을 따라가고 95% 신뢰대 안에 머뭅니다. 이때 관찰 자료에서 구한 χ² 중앙값은 0.455로 이론적인 null 중앙값과 가깝게 일치합니다. 이런 그래프는 검정 통계량이 체계적으로 팽창하거나 과도하게 보수적이지 않음을 확인해 줍니다. 동시에 이번 분석에서 강한 연관성 근거를 보인 locus가 없었음도 뜻합니다.

분포의 대부분에 걸쳐 일찍부터 위로 들리는 패턴은 null model에서 전역적으로 벗어났다는 신호입니다(**그림11-2b**). 이 패널에서는 통제되지 않은 **population stratification**, batch 특이적 유전형 분석 오류(genotyping error), 모형에 반영되지 않은 참여자 간 숨은 혈연관계(cryptic relatedness)를 모사하기 위해 모든 검정 통계량에 일정한 팽창 계수(inflation factor) 1.38을 곱했습니다. 곡선은 기대 −log₁₀(p)가 0.5에 이르기도 전에 대각선 위로 뚜렷하게 떨어져 나옵니다. 기대 −log₁₀(p) = 4.0에서는 순수한 잡음이 관찰 −log₁₀(p) > 5.5에 도달합니다. 유전적 계통의 차이가 원인일 때는 유전적 계통 주성분(ancestry principal components)을 공변량(covariate)으로 추가하면 이러한 전역적 상승이 사라집니다([Price et al. 2006](https://doi.org/10.1038/ng1847)). 가족 구조나 숨은 혈연관계가 원인일 때는 genetic relatedness 행렬을 포함한 linear mixed model을 적합합니다.

유전적 계통의 차이는 왜 수천 개 표지의 통계량을 한꺼번에 키울까요? 환자의 70%와 대조군의 30%가 집단 A에서 왔고 나머지는 모두 집단 B에서 왔다고 가정해 봅시다. 질환에 아무 영향을 주지 않는 표지 하나의 allele 빈도가 A에서는 0.60, B에서는 0.40입니다. 이 표지의 기대 빈도는 환자군에서 0.7 × 0.60 + 0.3 × 0.40 = 0.54, 대조군에서 0.3 × 0.60 + 0.7 × 0.40 = 0.46입니다. 환자군과 대조군에 두 집단이 섞인 비율이 다르기 때문에 질환과 무관한 표지가 연관된 것처럼 보입니다. A와 B의 allele 빈도는 크든 작든 genome 전역의 표지에서 차이가 납니다. 따라서 같은 비율 차이가 수천 개 표지의 χ² 통계량을 함께 키우고 꼬리뿐 아니라 중앙값도 올라갑니다.

주성분은 두 집단이 섞인 비율의 차이를 보정합니다. 유전형 자료로 주성분 분석(principal component analysis, PCA)을 하면 참여자마다 유전적 변동이 큰 축 위의 좌표를 얻습니다. 위의 예에서는 첫째 축이 A와 B를 가릅니다. 이 좌표를 회귀모형에 공변량으로 넣으면 모형은 질환 상태와 유전형에서 유전적 계통으로 예측되는 부분을 먼저 설명합니다. 그런 다음 남은 유전형 차이가 남은 질환 상태의 차이와 관련되는지 검정합니다. 축에서 비슷한 위치에 있는 환자와 대조군을 서로 비교하는 셈입니다. 집단 A 안에서만 보면 이 표지의 기대 빈도는 환자와 대조군 모두 0.60이므로 거짓 연관성이 사라집니다. 두 집단의 빈도 차이가 큰 표지는 많이 보정되고 빈도가 비슷한 표지는 거의 그대로입니다.

그러나 축 몇 개로는 누가 누구의 형제자매이고 사촌인지 나타낼 수 없습니다. 일반적인 회귀분석은 모든 참여자를 서로 독립인 관측값으로 셉니다. 실제로 형제자매는 많은 allele을 공유하고 형질도 서로 닮는 경향이 있어 두 사람이 주는 정보는 혈연관계가 없는 두 사람보다 적습니다. 이 겹침을 무시하면 대체로 표준오차가 실제보다 작아지고 검정 통계량은 커지며 이런 일 역시 genome 전역의 표지에서 일어납니다. Linear mixed model에는 참여자 두 명씩의 모든 쌍에 대해 유전형이 얼마나 비슷한지를 적은 표, 곧 genetic relatedness 행렬이 들어갑니다. 모형은 이 표에 따라 공분산이 정해지는 확률효과(random effect)를 더해, 검정하는 표지에 효과가 없더라도 유전적으로 비슷한 사람끼리는 형질 값이 비슷할 것으로 예상합니다. 이렇게 예상한 닮음보다 형질을 더 잘 설명하는 표지만 큰 통계량을 얻습니다.

따라서 두 방법이 잘 맞는 상황은 서로 다릅니다. 두 집단이 섞여 있고 형제자매 쌍도 포함된 모의실험에서 λ_GC(관찰 χ² 중앙값을 null 중앙값으로 나눈 값)는 보정하지 않으면 1.57, 주성분 하나를 넣으면 1.17, mixed model을 쓰면 1.01이었습니다. 두 집단의 빈도 차이가 유난히 큰 표지만 보면 mixed model만으로는 λ_GC가 1.62로 남았고 모형에 주성분을 함께 넣자 1.01이 됐습니다([Price et al. 2010](https://doi.org/10.1038/nrg2813)). 주성분은 혈연관계가 없는 참여자들 사이의 큰 유전적 계통 차이를 잘 보정하고 mixed model은 가족 구조와 숨은 혈연관계를 잘 반영합니다. 두 문제가 모두 있는 표본에는 둘을 함께 쓸 수 있습니다. 여러 표지에 공통으로 작용하던 원인을 이렇게 반영하면 genome 전역에서 null 표지의 통계량이 함께 작아집니다. 그 결과 χ² 중앙값이 0.455 쪽으로 돌아오고 QQ plot의 곡선도 왼쪽 아래의 분포 대부분부터 대각선으로 내려옵니다. 실제 연관성은 보정 뒤에도 남으므로 작은 유전 효과가 많이 모여 나타나는 형질에서는 상승이 어느 정도 남을 수 있습니다.

주로 오른쪽 위 꼬리에만 국한된 가파른 상승은 calibration이 적절한 null 배경 위에 실제 연관 locus가 겹쳐 있음을 나타냅니다(**그림11-2c**). 여기서는 10,000개 표지 중 99.4%가 엄격한 null 상태를 유지하고 60개의 원인 표지(causal marker)가 실제 효과를 지닙니다. 분포의 대부분은 기대 −log₁₀(p) = 2.0을 지나서까지 대각선에 붙어 있다가 가파르게 위로 꺾입니다. 26개 표지가 전통적인 흔한 변이의 genome 전체 유의성 기준(genome-wide significance threshold) p ≤ 5 × 10⁻⁸(−log₁₀(p) ≥ 7.30)을 충족하며 −log₁₀(p)의 최댓값은 13.66입니다. 그러나 수만 개의 원인 variant(causal variant)가 관여하는 실제 인간의 복합 형질(complex trait)에서는 다유전자 신호가 중간 순위까지 함께 끌어올리므로 초기 상승과 꼬리에 국한된 상승의 경계가 흐려집니다. 이 미묘한 차이는 이어지는 두 절에서 다룹니다.

마지막으로 대각선 아래로 체계적으로 처지는 곡선은 수축(deflation)을 뜻하며(**그림11-2d**) 모든 χ²에 0.84를 곱해 나타냈습니다. 수축은 분석이 검정 통계량을 과도하게 보정(over-correction)할 때 일어납니다. 예를 들어 genomic control을 두 번 적용하거나 형질 분산을 흡수하는 상관된 공변량을 지나치게 많이 넣거나 작은 표본의 이분형 형질(binary trait)에 지나치게 보수적인 정확검정(exact test)을 적용할 때 발생합니다. 수축은 위양성(false positive)을 만들지 않지만 실제 연관성이 있는 locus의 검정 통계량을 null에 가깝게 밀어 넣어 진정한 생물학적 신호를 가립니다.

![표지 10,000개에서 나타나는 common variant GWAS QQ의 네 가지 패턴](../assets/figures/ch11_fig02_common_qq_regimes.png)

**그림 11-2. 흔한 변이 QQ 형태는 calibration이 적절한 null, 전역적 교란, 꼬리 집중 locus, 수축을 구분합니다.** 네 패널 모두 자유도 1인 χ² 기본 통계량 10,000개를 공유하며 파선 대각선과 음영 처리된 95% 점별 베타 신뢰대를 함께 표시했습니다. 가로 점선은 genome 전체 유의성 기준 p = 5 × 10⁻⁸(−log₁₀(p) = 7.30)을 가리킵니다. (a) Calibration이 적절한 null 분석(λ_GC = 1.00). (b) 곱셈형 교란(multiplicative confounding)으로 일찍부터 상승하는 전역 팽창(λ_GC = 1.38). (c) Calibration이 적절한 null 분포 위에 실제 locus 60개가 얹혀 꼬리에만 국한된 상승(λ_GC = 1.01, genome 전체 유의성 기준 p ≤ 5 × 10⁻⁸을 충족한 표지 26개). (d) 과도한 보정으로 대각선 아래로 처진 수축(λ_GC = 0.84).

---

## Genomic inflation factor와 다유전자 유전

QQ plot의 시각적 점검은 거의 예외 없이 단 하나의 요약 수치인 **genomic inflation factor** λ_GC와 함께 제시됩니다([Devlin & Roeder 1999](https://doi.org/10.1111/j.0006-341X.1999.00997.x)). 귀무가설 아래에서 표준적인 자유도 1 GWAS Wald 통계량이나 점수 통계량(score statistic) Z는 표준정규분포를 따르므로 그 제곱 χ² = Z²은 자유도 1인 카이제곱분포를 따릅니다. χ²₁ 확률변수의 정확한 중앙값은 p = 0.50에서 나타납니다. 이때 표준정규 누적분포함수(cumulative distribution function, CDF) Φ의 역함수로 구한, 양측 p-value 0.50에 해당하는 양의 표준정규 분위수는 Φ⁻¹(0.75) = 0.6745(반올림하기 전 0.674490)이고 그 제곱은 0.454936으로 흔히 0.4549로 반올림합니다.

검정한 모든 표지의 관찰 χ² 중앙값을 이 이론적 null 중앙값으로 나눈 값이 λ_GC = median(χ²_obs) / 0.4549입니다. 같은 원리로 요약 파일에 p-value만 주어졌다면 관찰 p-value의 중앙값을 자유도 1인 χ² 분위수로 변환한 뒤 0.4549로 나눕니다. **그림11-2**에서 calibration이 적절한 null은 λ_GC = 1.001, 교란된 분석은 λ_GC = 1.381, 희소한 locus가 꼬리에만 나타난 분석은 λ_GC = 1.013, 과도하게 보정된 분석은 λ_GC = 0.840을 보입니다. 중앙값은 소수의 극단적으로 큰 값에 덜 민감하므로 λ_GC는 멘델 유전 관련 locus나 HLA 영역에서 나타나는 소수의 매우 강한 연관성 피크(HLA peak)에 의해 왜곡되지 않습니다.

Genomic control이 도입된 뒤 10년 동안 분석가들은 1.05를 눈에 띄게 넘는 모든 λ_GC를 population stratification의 증거로 취급했고 λ_GC를 1.00으로 되돌리기 위해 모든 표지의 χ²을 λ_GC로 일괄 나누는 관행을 따랐습니다. 이 규칙은 GWAS 표본 크기가 100,000명을 넘어서면서 무너졌습니다. 다유전자 유전(polygenic inheritance)에 관한 기념비적 분석에서 사람의 키를 조사한 GIANT 컨소시엄 GWAS(약 133,000명)는 유전적 계통의 영향을 세심하게 통제했음에도 λ_GC = 1.55를 보였습니다. 이 수치는 common SNP와 linkage disequilibrium 상태에 있는, 각각 작은 효과를 지닌 수천 개 locus의 영향을 받는 형질에 대한 이론적 예측 범위인 1.32~1.59와 일치했습니다([Yang et al. 2011](https://doi.org/10.1038/ejhg.2011.39)).

실제 생물학적 신호가 왜 genome 전역에서 검정 통계량의 중앙값을 끌어올릴까요? 복합 형질의 SNP 유전력(SNP heritability) h²_g가 수천 개의 원인 variant에 퍼져 있다고 가정해 봅시다. 사람의 염색체는 수십에서 수백 킬로베이스에 이르는 LD 블록 단위로 유전됩니다. 따라서 무작위로 고른 common 표지는 가장 가까운 연관성 피크에서 멀리 떨어져 있더라도 같은 염색체에 있는 여러 원인 variant와의 LD를 통해 그 유전적 효과를 조금씩 간접적으로 포착(tagging)하는 경우가 많습니다. 표본 크기 N이 커지면 각 variant의 z-score 제곱의 기댓값은 LD를 통해 간접적으로 포착되는 유전력(tagged heritability)에 N을 곱한 값에 비례해 선형으로 증가합니다. Genome 전체 검정 통계량 분포의 50번째 백분위수, 즉 중앙값에서도 원인 locus와의 0이 아닌 LD로 인해 χ²이 0.4549보다 커지므로 λ_GC는 N과 함께 꾸준히 상승합니다. 교란을 적절히 통제한 다유전자 연구에서 genomic control을 맹목적으로 적용해 모든 χ²을 1.55로 나누면 실제 검정 통계량이 35% 줄어들어 진정한 발견을 버리게 되고 후속 유전 상관(genetic correlation) 추정값까지 왜곡됩니다. 따라서 교란과 다유전자 신호를 분리하려면 중앙값만 보지 말고 각 variant의 주변 variant와의 linkage disequilibrium 구조에 따라 χ²이 어떻게 달라지는지를 살펴봐야 합니다.

### LD score regression으로 교란과 다유전자성 분리하기

붐비는 동네를 걸으며 어떤 국소 신호가 사회적 연결망을 따라 퍼지는지 아니면 연결성과 무관하게 모든 집에 똑같이 영향을 미치는지를 추정한다고 상상해 봅시다. 한 variant의 **LD score** ℓ_j = Σ_k r²_jk는 주변 구간(대개 1센티모르간)에 있는 모든 variant k에 대해 allele dosage 상관계수의 제곱 r²을 합한 값입니다. 이 값은 표지 j가 LD를 통해 주변 variant를 얼마나 많이 간접적으로 포착하는지를 나타냅니다. 조밀하고 긴 LD 블록 안에 있는 variant는 LD score가 커서(예: ℓ_j = 180) 인근의 많은 원인 변이 위치(causal site)를 간접적으로 포착합니다. 반면 재조합 핫스폿(recombination hotspot)에 있는 variant는 LD score가 작아(예: ℓ_j = 10) 이웃을 거의 포착하지 못합니다.

교란이 없는 다유전자 유전 아래에서는 LD score가 높은 variant일수록 원인 variant가 설명하는 유전력(causal heritability)을 LD를 통해 평균적으로 더 많이 간접 포착하므로 GWAS χ² 통계량이 체계적으로 커집니다. 반면 순수한 population stratification이나 숨은 혈연관계에서는 유전적 계통 구성의 불일치로 인해 LD의 크기와 관계없이 genome 전반에서 집단 간 allele 빈도(allele frequency, AF) 차이가 나타납니다. 그 결과 χ²은 ℓ_j와 무관하게 거의 일정한 상수만큼 커집니다. **LD score regression**(LDSC)은 관찰된 χ²_j 통계량을 reference panel의 LD score ℓ_j에 대해 회귀함으로써 이러한 기하학적 차이를 활용합니다([Bulik-Sullivan et al. 2015](https://doi.org/10.1038/ng.3211)).

E[χ²_j | ℓ_j] = 1 + N a + (N h²_g / M) ℓ_j.

여기서 N은 표본 크기, M은 common 표지 수, h²_g는 SNP 유전력이며 a는 population stratification이나 숨은 혈연관계 같은 교란 편향이 표지당 분산에 기여하는 크기입니다. 이 직선에서 두 가지 핵심 수량이 바로 도출됩니다. 기울기(slope) (N h²_g / M)은 유전력에 비례하는 실제 다유전자 신호를 포착합니다. 절편(intercept) (1 + N a)는 인접한 원인 변이 위치를 하나도 포착하지 않는 가상의 지점 ℓ_j = 0으로 외삽했을 때 평균 χ²이 얼마인지를 추정합니다. 절편이 1.00에 가까우면 평균 χ²과 λ_GC가 크더라도 교란이 미미함을 뜻하며 절편이 1.00을 크게 넘으면 전역적 편향이 드러납니다.

1을 초과하는 전체 χ² 초과분 가운데 다유전자성이 아니라 교란에서 비롯된 비율을 나타내기 위해 분석가들은 (절편 − 1) / (평균 χ² − 1)로 정의되는 **감쇠비**(attenuation ratio)를 계산합니다. **표11-1**은 genome 전체 평균 χ²이 정확히 1.521로 같도록 구성한 다섯 구간 GWAS 시나리오 두 개와 대표적인 대규모 발표 코호트 두 개를 대조합니다. 다유전자 시나리오에서는 평균 χ²이 가장 낮은 LD score 구간(ℓ = 10)의 1.078에서 가장 높은 구간(ℓ = 180)의 2.069까지 꾸준히 상승해 절편 1.020, LD score 단위당 양의 기울기 0.0058, 감쇠비 0.038을 보입니다. 이는 χ² 초과분의 96% 이상이 다유전자성을 반영함을 뜻합니다. 교란 시나리오에서는 다섯 개 LD score 구간 모두가 1.521에 평평하게 놓여 절편 1.521, 기울기 0, 감쇠비 1.000이 됩니다(**그림11-3**).

**표 11-1. LD score regression은 같은 평균 χ² 통계량에서 다유전자 신호와 교란을 분리합니다.**

| 시나리오 또는 연구 | 평균 χ² | LDSC 절편 | LDSC 기울기 | 감쇠비 | 주요 원인 |
|---|---|---|---|---|---|
| 다유전자 시나리오의 LD score 구간 (ℓ = 10~180) | 1.521 | 1.020 | 0.0058 | 0.038 | LD 블록 전반의 다유전자 유전력 |
| Population stratification 시나리오의 LD score 구간 (ℓ = 10~180) | 1.521 | 1.521 | 0.0000 | 1.000 | 통제되지 않은 population stratification |
| PGC 조현병 (유럽계 약 70,000명) | 1.613 | 1.070 | 양수 | 0.114 | 주로 다유전자성 (초과분의 약 89%) |
| UK Biobank 23개 형질 (BOLT-LMM, n = 459,327) | > 1.50 | 1.00 초과 (n에 따라 증가) | 양수 | 0.082 | 주로 다유전자성 (초과분의 약 92%) |

발표된 대규모 코호트에서도 이러한 분리가 뚜렷하게 확인됩니다. 정신유전체학 컨소시엄(Psychiatric Genomics Consortium, PGC)의 조현병 GWAS(유럽계 참여자 약 70,000명)에서는 genome 전체 평균 χ²이 1.613에 달했지만 LDSC 절편은 1.07에 불과해 감쇠비가 (1.07 − 1) / (1.613 − 1) = 0.114였습니다. 팽창의 약 89%가 population stratification이 아니라 실제 polygenic architecture에서 비롯했음을 보여 줍니다([Bulik-Sullivan et al. 2015](https://doi.org/10.1038/ng.3211)). 마찬가지로 UK Biobank 참여자 459,327명의 복합 형질 23개에 BOLT-LMM 혼합 모형 연관 분석을 적용한 연구에서는 평균 감쇠비가 0.082로 나타났습니다([Loh et al. 2018](https://doi.org/10.1038/s41588-018-0144-6)). λ_GC가 1을 훨씬 넘더라도 교란을 적절히 통제한 바이오뱅크 분석에서는 감쇠비가 작게 유지됨을 보여 줍니다. 저자들이 감쇠비를 기준으로 삼은 이유는 절편 자체가 표본 크기와 유전력이 커질수록 1보다 커져 이 정도 규모에서는 절편만으로 해석하기 어렵기 때문입니다.

![동일한 평균 카이제곱에서 다유전자성과 population stratification을 분리하는 LD score regression](../assets/figures/ch11_fig03_ldsc_separation.png)

**그림 11-3. LD score regression은 같은 genome 전체 평균 χ²에서 다유전자 유전력과 교란을 분리합니다.** (a) 평균 χ² = 1.521을 공유하는 두 시나리오에서 구간별 평균 χ²을 기준 LD score ℓ_j에 대해 나타냈습니다. 순수한 다유전자성에서는 직선이 절편 1.020에서 가파르게 상승하는 반면 순수한 population stratification에서는 절편 1.521에 평평하게 머뭅니다. (b) 구성한 두 시나리오의 감쇠비를 발표된 PGC 조현병(0.114) 및 UK Biobank BOLT-LMM 23개 형질 평균(0.082) 기준치와 비교했습니다.

<iframe src="../assets/animations/ch11-ldsc-tilt.html" title="평균 카이제곱을 고정한 채 LD score 회귀 직선을 회전시키는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![평균 카이제곱 1.521을 고정한 다섯 개 LD score 구간에서 절편이 1.521에서 1.020으로 낮아지며 평평한 population stratification 직선이 가파른 다유전자성 직선으로 회전하는 그림](../assets/animations/ch11-ldsc-tilt.png)

</iframe>

다섯 개 LD score 구간 전체의 총평균 χ²은 1.521로 고정된 채 적합된 회귀 직선이 평평한 population stratification 직선(절편 1.521, 감쇠비 1.00)에서 다유전자성을 반영하는 양의 기울기 직선(절편 1.020, 감쇠비 0.04)으로 회전합니다. λ_GC가 구분하지 못할 때도 절편은 교란과 유전력을 분리합니다.

LDSC 절편이 1.12인 경우처럼 약한 잔여 population stratification(residual stratification)이 남아 있을 때는 χ² 통계량을 λ_GC가 아니라 LDSC 절편으로 나누면 다유전자 신호를 과도하게 지우지 않으면서 추정된 교란 성분의 영향을 완화할 수 있습니다. 다만 한 가지 적용상의 제한 조건에 주의해야 합니다. 표준 LDSC는 유전적 계통에 맞는 LD reference panel과 짝지어진 흔한 변이(보통 **minor allele 빈도**(minor allele frequency, MAF) 1% 초과)를 가정합니다. 따라서 적은 allele 관측 수(sparse counts)나 불균형한 환자군-대조군 비율 때문에 생기는 희귀변이의 calibration 실패는 진단하지 못합니다.

---

## 희귀변이의 calibration과 환자군-대조군 불균형

흔한 변이(MAF ≥ 1%)에서 시퀀싱으로 찾은 희귀변이(MAF < 0.1%)로 옮겨 가면 QQ plot의 패턴이 근본적으로 달라집니다. 첫째로 훨씬 많은 테스트를 하게 되므로 genome 전체 다중검정 기준값이 더 엄격해집니다. 흔한 변이는 대부분 전 세계 집단이 공유하지만 희귀변이는 유전적 계통이 같은 특정 집단에만 있는 경우가 많습니다. 1000 Genomes Project에서 찾은 variant의 86%는 한 대륙 집단에서만 발견됐습니다([1000 Genomes Project Consortium 2015](https://doi.org/10.1038/nature15393)). 그래서 희귀변이까지 시퀀싱하면 여러 집단이 공유하는 흔한 변이에 집단마다 고유한 variant가 대거 더해집니다. Variant가 하나 늘 때마다 테스트도 한 번 늘어나므로 다중검정에서 보정할 테스트의 수가 그만큼 많아집니다. 전통적인 5 × 10⁻⁸ 기준은 유럽계의 흔한 변이 유전형 분석 array(genotyping array)를 토대로 유도됐으며 0.05를 서로 독립인 테스트 약 1,000,000번으로 나눈 값과 같습니다. 희귀변이가 더해져 테스트의 수가 이보다 많아지면 이 기준은 너무 느슨합니다. 유럽계 2,875명의 시퀀싱 자료에서 MAF 0.1%인 variant까지 포함해 서로 독립인 variant를 세었더니 기준값은 1 × 10⁻⁸으로 더 엄격해졌습니다([Fadista et al. 2016](https://doi.org/10.1038/ejhg.2015.269)). 둘째로 QQ plot에서 훨씬 극적으로 드러나는 문제는 바이오뱅크 표현형의 환자 수가 대조군보다 훨씬 적을 때 환자군 내 rare allele 관측 수의 null distribution이 이산적이고 오른쪽으로 심하게 치우친다는 점입니다.

혈연관계가 없는 참여자 N = 20,000명 가운데 환자 200명과 대조군 19,800명으로 구성된 바이오뱅크 코호트를 구체적으로 살펴봅시다. 이는 인구 집단 바이오뱅크의 개별 ICD-10 질환 코드에서 흔히 볼 수 있는 1:99의 환자군-대조군 비율(분석 표본 내 환자 비율 μ = 0.01)입니다. Minor allele 사본 수(minor allele count, MAC)가 20(MAF = 20 / 40,000 = 0.0005)이고 보유자가 모두 이형접합체(heterozygote)인 희귀변이 하나를 검정한다고 합시다. 그러면 변이 보유자(carrier)는 정확히 20명입니다. 유전 효과가 0이라는 귀무가설 아래에서는 변이를 보유했는지와 환자인지가 서로 무관합니다. 따라서 보유자 20명은 전체 20,000명에서 무작위로 뽑은 20명과 같고 X는 그 20명 가운데 우연히 포함된 환자의 수입니다. 이런 X의 분포를 Hypergeometric(20,000, 200, 20)으로 씁니다. 괄호 안의 세 수는 차례로 전체 참여자 수, 그중 환자 수, 뽑은 사람 수입니다. 보유자 한 명이 환자일 확률은 1%이므로 이 분포는 Binomial(20, 0.01)으로 가깝게 근사됩니다. 평균은 E[X] = 20 × 0.01 = 0.20, 표준편차는 SD(X) = 0.445입니다.

X는 사람을 센 수이므로 정수이고 variant 하나에서 보유 환자가 0.20명일 수는 없습니다. 평균 0.20의 뜻은 여러 variant를 모아 보면 드러납니다. 이런 null variant가 1,000개 있다면 보유 환자가 0명인 variant가 약 818개, 1명인 variant가 165개, 2명인 variant가 16개, 3명 이상인 variant가 1개일 것으로 기대합니다. 보유 환자를 모두 더하면 약 200명이고 200 / 1,000 = 0.20입니다. X는 0보다 작아질 수 없으므로 대부분의 variant가 0에 쌓이고 일부만 오른쪽으로 길게 뻗습니다. 그래서 X의 분포는 이산적이고 오른쪽으로 치우칩니다.

<iframe src="../assets/animations/ch11-carrier-draws.html" title="무작위로 배치한 변이 보유자 20명 가운데 환자 수 세기" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![20,000명 가운데 변이 보유자 20명을 무작위로 배치하고 그중 환자 수를 1,000번 센 결과가 대부분 0에 쌓이고 오른쪽으로 짧게 이어지는 그림](../assets/animations/ch11-carrier-draws.png)

</iframe>

변이 보유자 20명을 전체 20,000명 가운데 무작위로 배치하고 그중 환자 수를 셉니다. 1,000번 되풀이한 이 모의실험에서 보유 환자는 0명이 818번, 1명이 166번, 2명이 15번, 3명이 1번 나왔습니다. 초기하분포로 계산한 정확한 확률은 차례로 81.8%, 16.5%, 1.6%이고 3명 이상은 0.1%입니다. 1,000번에 걸쳐 나온 보유 환자는 모두 199명이고 199 / 1,000은 기대 평균 0.20에 가깝습니다.

우연히 환자 X = 3명이 이 variant를 보유했다고 합시다. 표준 GWAS 로지스틱 점수 검정(logistic score test)은 전체 참여자 N명에 걸쳐 중심화된 점수(centered score) T = Σ g̃_i (Y_i − μ_i) = 3 − 0.20 = 2.80을 구합니다. 여기서 Y_i는 참여자 i의 질환 상태로 환자이면 1, 대조군이면 0입니다. μ_i는 null 모형에서 공변량으로 예측한 참여자 i가 환자군에 속할 확률이며 이 예에서는 0.01입니다. g̃_i는 공변량의 영향을 제거한 allele dosage입니다. 공변량이 없으면 개인별 allele dosage인 0 또는 1에서 표본 평균 0.001을 뺀 값입니다. T를 null 표준편차 0.445로 나누면 Z = 6.296을 얻습니다. Z가 표준정규분포를 따른다고 보면 단측 p-value는 1.53 × 10⁻¹⁰(양측 p = 3.06 × 10⁻¹⁰)이 되어 genome 전체 유의성 기준인 5 × 10⁻⁸보다 100배 이상 작습니다. 그러나 정확한 초기하분포의 상측 꼬리 확률(hypergeometric upper-tail probability) P(X ≥ 3)은 9.91 × 10⁻⁴(binomial distribution으로는 1.00 × 10⁻³)로 단측 정규근사 값보다 600만 배 이상 큽니다. 종 모양의 정규분포 곡선이 왜 이토록 크게 빗나갔을까요? X의 범위가 0에서 20까지여서 중심화된 점수 T는 T ≥ −0.20에 막혀 있는 반면 양의 꼬리는 X = 20(T = 19.80)까지 길게 뻗어 있으므로 실제 null distribution은 대칭이 아니라 오른쪽으로 심하게 치우쳐 있습니다. 따라서 평균과 분산만으로 대칭인 종 모양 곡선을 맞추면 오른쪽 꼬리 확률을 극단적으로 과소평가하게 됩니다.

공변량을 통제한 모든 locus마다 정확한 이산 분할표(discrete contingency table)를 일일이 열거하지 않고도 바이오뱅크 규모에서 희귀변이의 꼬리 확률을 정확하게 계산하기 위해 SAIGE 같은 최신 GWAS 방법은 정규분포의 꼬리 대신 **안장점 근사**(saddlepoint approximation, SPA)를 사용합니다([Zhou et al. 2018](https://doi.org/10.1038/s41588-018-0184-y); [Zhou et al. 2022](https://doi.org/10.1038/s41588-022-01178-w)). 정규근사가 한쪽으로 치우친 산을 중심과 폭만으로 요약하는 것이라면 SPA는 확률 꼬리 전체의 정확한 기울기와 곡률을 추적하는 것과 같습니다. 수학적으로 SPA는 이분형 형질에 대한 중심화된 점수 통계량 T의 **누적량 생성함수**(cumulant generating function, CGF) K(t)를 이용하며 여기서 t는 실수 보조 변수입니다. 전체 참여자 N명에 대한 합은 T의 평균, 분산, 왜도(skewness), 첨도(kurtosis)에 관한 정보를 하나의 함수에 담습니다. 이 정보는 t = 0에서 K(t)를 미분해 읽어 냅니다. 항 − t g̃_i μ_i는 참여자마다 기대되는 기여분을 빼 주므로 K′(0) = 0이 되어 T의 평균이 0이라는 사실과 맞습니다.

K(t) = Σ_i [log(1 − μ_i + μ_i exp(g̃_i t)) − t g̃_i μ_i].

관찰된 중심화 점수 q(예: 앞선 q = 2.80)에서 상측 꼬리를 평가할 때 SAIGE는 표준화한 점수 통계량이 SPAcutoff = 2(|Z| > 2)를 넘으면 SPA를 작동시킵니다. 먼저 Newton–Raphson 방법으로 1차 도함수 방정식 K′(ζ̂) = q를 만족하는 유일한 안장점 ζ̂를 찾습니다. 이어서 2차 도함수로 곡률 K″(ζ̂)를 계산한 뒤 Lugannani–Rice 꼬리 공식을 적용합니다. 아래 식에서 sign(ζ̂)는 ζ̂의 부호입니다. w와 v를 결합하면 SPA로 계산한 꼬리 확률에 대응하는 표준정규 점수 Z_SPA를 얻습니다. Φ는 표준정규 누적분포함수이므로 1 − Φ(Z_SPA)가 상측 꼬리 확률이 됩니다.

w = sign(ζ̂) √(2(ζ̂ q − K(ζ̂))),  v = ζ̂ √(K″(ζ̂)),  Z_SPA = w + (1 / w) log(v / w),  p_SPA = 1 − Φ(Z_SPA).

이 이분형 SPA 식을 앞선 X = 3 예제(q = 2.80)에 적용하면 단측 p_SPA = 3.09 × 10⁻⁴(양측 6.18 × 10⁻⁴)을 얻습니다. 정규근사는 수백만 배 어긋났지만 SPA 값은 정확한 초기하 확률 9.91 × 10⁻⁴와 약 3배 차이에 그칩니다(**그림11-4a**). 완전히 null인 희귀변이 m = 10,000개(MAC = 20, 환자군-대조군 비율 1:99)에 걸쳐 비교하면 정규근사 기반 점수 검정은 오른쪽 위 QQ 꼬리에서 −log₁₀(p) = 16.89까지 수직으로 치솟아 p < 5 × 10⁻⁸인 위양성 발견을 아홉 개 만들어 냅니다. 반면 SAIGE의 이분형 SPA에서는 이런 급격한 팽창이 사라집니다. −log₁₀(p)의 최댓값은 95% null 신뢰대 안에 드는 4.62이고 genome 전체 유의성 기준을 충족하는 위양성은 0개입니다(**그림11-4b**).

![불균형한 rare variant 카운트에서 정규근사의 실패와 안장점 근사의 비교](../assets/figures/ch11_fig04_rare_spa_calibration.png)

**그림 11-4. 환자군-대조군 불균형은 정규근사에 기반한 희귀변이 QQ plot의 꼬리를 팽창시키며 안장점 근사가 calibration 상태를 회복합니다.** (a) 참여자 20,000명(환자 200명, 대조군 19,800명), MAC = 20에서 보유 환자 수 X = 1~6에 대한 단측 null 꼬리 확률입니다. X = 3에서 정규근사 점수 검정의 값은 정확한 초기하 꼬리 확률보다 600만 배 이상 작지만 이분형 Lugannani–Rice SPA는 정확한 꼬리를 가깝게 따라갑니다. (b) 동일한 1:99 비율에서 모의 생성한 null 희귀변이 10,000개의 QQ plot입니다. 정규근사 기반 점수 검정은 −log₁₀(p) = 16.89에 달하며 p < 5 × 10⁻⁸인 위양성 발견 아홉 개를 내지만 SPA(`SPAcutoff = 2`)의 최댓값은 95% null 신뢰대 안에 드는 4.62입니다. 보유 환자 수가 이산적이므로 두 곡선 모두 계단처럼 움직입니다.

<iframe src="../assets/animations/ch11-spa-tail-fix.html" title="환자군-대조군 불균형에 따른 rare variant 꼬리 팽창과 SPA의 calibration 회복" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![MAC 20에서 표본 내 환자군의 비율이 50퍼센트에서 1퍼센트로 낮아질 때 정확한 분포가 정규곡선에서 크게 치우치고 SPA가 실제 꼬리를 따라가며 QQ plot의 calibration 상태를 회복하는 그림](../assets/animations/ch11-spa-tail-fix.png)

</iframe>

MAC = 20에서 분석 표본 내 환자군의 비율을 50%(1:1)에서 1%(1:99)로 낮추면 null distribution이 0 쪽으로 눌리고 양의 꼬리가 길게 늘어납니다. 대칭인 정규근사는 꼬리 확률을 수 자릿수 이상 과소평가해 희귀변이 QQ 꼬리를 팽창시킵니다. 이분형 SPA가 치우친 누적량 생성함수를 따라가야 비로소 점들이 대각선 쪽으로 돌아옵니다.

희귀변이 QQ plot을 해석할 때 한 가지 미묘한 결과에 유의해야 합니다. SPA로 꼬리 팽창을 바로잡은 뒤에도 희귀변이 QQ plot의 왼쪽 아래 부분은 약간 처지거나 계단처럼 보이는 경우가 많습니다. 이산적인 카운트(X = 0, 1, 2)가 소수의 서로 다른 p-value만 취할 수 있기 때문입니다. 대다수 null variant의 보유 환자 수가 0일 때는 λ_GC가 1.00보다 훨씬 낮게 나올 수 있습니다. 따라서 희귀변이의 calibration 상태를 평가할 때는 모든 variant를 합친 단일 λ_GC만 믿지 말고 minor allele 사본 수나 빈도 구간별로 나누어(stratification) 그린 QQ plot을 확인해야 합니다.

---

## 유전자 단위 collapsing과 희귀변이 가중치 부여

단일 variant SPA 검정의 calibration이 완벽하더라도 개별 rare allele 하나만으로는 statistical power가 거의 없습니다. Exome 시퀀싱을 마친 200,000명 중 단 한 명에게만 존재하는 loss-of-function mutation, 곧 표본 전체에서 allele 사본이 단 하나만 관찰된 singleton을 생각해 봅시다. 보유자 한 명만으로 exome 전체 유의성(exome-wide significance) 기준에 도달할 수 있는 단일 표지 검정은 존재하지 않습니다. 새롭게 발생한(de novo) rare 코딩 allele과 부모로부터 유전된(inherited) rare 코딩 allele 모두에서 희귀변이 연관 연구는 각 유전자나 기능적 도메인(functional domain) 안에서 조건을 충족하는 variant를 집합화(aggregation)해 하나의 유전자 단위 집합 검정(gene-based set test)으로 분석함으로써 이러한 희소성(sparsity) 문제를 해결합니다([Povysil et al. 2019](https://doi.org/10.1038/s41576-019-0177-4)).

p-value를 계산하기 전 개별 allele이 유전자 수준 통계량에 들어가는 방식은 두 가지 설계 선택으로 결정됩니다. 첫째는 극희귀변이(ultra-rare variant) 위치를 하나의 가상 표지로 collapsing하는 일입니다. 둘째는 덜 드문 allele보다 더 드문 allele에 더 큰 가중치를 주는 일입니다. UK Biobank 같은 바이오뱅크의 전체 exome 연구에서는 수십만 명을 통틀어 코딩 variant의 80% 이상이 열 개 이하의 염색체 사본에서만 관찰됩니다. 모든 극희귀변이를 유전자의 점수 공분산 행렬(score covariance matrix) 안에서 개별적으로 검정하면 메모리가 낭비되고 0에 가까운 분산 때문에 수치적 불안정(numerical instability)이 생깁니다.

SAIGE-GENE+는 `MACCutoff_to_CollapseUltraRare = 10`으로 제어되는 명시적 collapsing 규칙으로 극희귀변이의 희소성을 직접 처리합니다([Zhou et al. 2022](https://doi.org/10.1038/s41588-022-01178-w)). 이 규칙은 유전자마다 기능 주석 범주(functional annotation class)와 MAF 기준 마스크(MAF cutoff mask) m별로 적용됩니다. 극희귀변이 집합 UR_m에 속하는 MAC ≤ 10인 모든 variant j는 참여자 i마다 극희귀변이 가상 표지(pseudo-marker) G_UR(i, m) 하나로 합쳐집니다. G_UR(i, m)은 참여자 i가 collapsing 대상인 각 변이 위치 j에서 지닌 alternate allele dosage G_ij(0, 1 또는 2) 중 최댓값입니다.

G_UR(i, m) = max_(j ∈ UR_m) G_ij.

상한 없는 합 대신 참여자별 최댓값을 취하면 같은 haplotype에 함께 연관되어 존재하는 극희귀 allele 두 개를 지닌 한 사람이 가상 표지를 지배하는 일을 막을 수 있습니다. Collapsing된 allele dosage도 allele이 두 종류인 단일 biallelic locus와 같은 [0, 2] 척도에 머무르므로 이분형 SPA를 바로 적용할 수 있습니다.

극희귀변이 기준을 넘는 variant(그리고 collapsing된 표지 자체)에 대해 희귀변이 검정은 MAF = 0.05%인 allele과 MAF = 1% 또는 5%인 allele을 똑같이 취급하지 않습니다. **정화선택**(purifying selection) 아래에서는 단백질 기능을 심하게 손상시키는 variant가 집단에서 매우 낮은 빈도로 유지되는 반면 더 높은 빈도에 도달한 variant에서는 benign variant의 비중이 높습니다. `SKAT`과 `SAIGE-GENE+`는 모두 베타 밀도 가중치(Beta density weight) w_j = Beta(MAF_j; 1, 25) = 25 × (1 − MAF_j)²⁴로 이 진화적 사전 가정(evolutionary prior)을 정식화합니다([Lee et al. 2012](https://doi.org/10.1016/j.ajhg.2012.06.007); [Zhou et al. 2022](https://doi.org/10.1038/s41588-022-01178-w)).

다섯 가지 allele 빈도에서 25 × (1 − MAF)²⁴를 계산해 보면 이 곡선이 통계적 가중치를 희귀변이에 얼마나 가파르게 집중시키는지 드러납니다. MAF = 0.0005에서는 가중치가 24.70, MAF = 0.002에서는 23.83, MAF = 0.01에서는 19.64로 떨어지고 MAF = 0.05에서는 7.30, MAF = 0.10에서는 1.99로 급락해 MAF = 0.0005일 때의 1/12보다 작아집니다. 이 가중치는 각 variant의 점수 기여분에 곱해져 척도화되며 점수 분산-공분산 행렬(score variance-covariance matrix)에 w_j w_k의 이차 형태로 들어갑니다. 따라서 protein-truncating allele 가운데 rare한 것은 저빈도 범위의 상한에 가까운 missense variant보다 유전자 검정에 훨씬 강한 영향력을 행사합니다.

### 효과 방향에 따른 burden 검정, SKAT, SKAT-O

유전자 안에서 조건을 충족하는 variant를 collapsing하고(MAC ≤ 10) 각 variant에 Beta(MAF; 1, 25) 가중치 w_1, w_2, ..., w_p를 부여한 뒤에는 이 가중치와 p개 개별 variant의 부호 있는 단일 variant 점수 통계량 S_1, S_2, ..., S_p를 하나의 유전자 수준 검정 통계량으로 결합하는 방식을 골라야 합니다. 두 가지 고전적 통계 철학은 코딩 mutation의 서로 다른 두 가지 생물학적 효과 구조(biological architecture)를 반영합니다.

**Burden 검정**(burden test)은 부호가 있는 가중 점수를 먼저 모두 더한 뒤 그 합을 제곱합니다. 즉 Q_Burden = (Σ_j w_j S_j)²입니다. Burden 검정은 모든 variant의 방향성 근거를 하나의 통계량으로 합산하는 방식입니다. 정상적으로 기능하는 copy 하나만으로는 정상 기능을 유지하기에 부족한 haploinsufficiency가 질환 기전인 경우처럼 조기 종결 코돈(premature stop codon)과 frameshift가 모두 단백질 기능을 없애 질환 위험을 같은 방향으로 밀어 올린다면 양의 점수가 서로 보강되어 모든 statistical power가 단 하나의 자유도 1 검정에 집중됩니다. 반면 유전자 안의 missense variant 중 절반은 gain of function으로 질환 위험을 높이고 나머지 절반은 loss of function으로 질환 위험을 낮추는 경우를 가정하면 합 안에서 양수 항과 음수 항이 서로 상쇄되어 burden 검정은 statistical power를 거의 모두 잃습니다.

**Sequence kernel association test**(SKAT)는 정반대 전략을 취해 가중 variant 점수를 각각 제곱한 뒤 더합니다. 즉 Q_SKAT = Σ_j w_j² S_j²입니다. 먼저 제곱하면 부호 상쇄가 사라지므로 위험을 높이는 allele과 낮추는 allele 모두 Q_SKAT에 양의 근거를 보탭니다. 다만 모든 variant가 실제로 한 방향으로만 작용할 때는 SKAT이 부호를 유지한 하나의 점수 합에 집중하지 않고 여러 자유도에 걸쳐 statistical power를 분산시키므로 약간의 통계적 손실이 따릅니다.

연구자는 유전자의 missense allele이 모두 한 방향으로 작용하는지 서로 반대 방향으로 작용하는지 미리 알기 어렵습니다. 그래서 **SKAT-O**는 상관 가중치(correlation weight) ρ ∈ [0, 1]로 두 검정을 하나의 적응형 계열로 통합합니다([Lee et al. 2012](https://doi.org/10.1016/j.ajhg.2012.06.007)).

Q_ρ = (1 − ρ) Q_SKAT + ρ Q_Burden.

ρ = 0으로 두면 순수한 SKAT이 되고 ρ = 1로 두면 순수한 burden 검정이 됩니다. `SKAT`(`method = "optimal.adj"`)과 `SAIGE-GENE+`는 모두 검증된 7점 격자 ρ ∈ {0, 0.01, 0.04, 0.09, 0.25, 0.5, 1}에서 Q_ρ를 평가해 격자 전체의 최소 p-value를 찾습니다. 그런 다음 일곱 개 ρ 값을 탐색한 효과를 반영해 calibration이 적절한(calibrated) 유전자 수준 p-value 하나를 계산합니다.

Variant 열 개로 직접 계산해 보면 이 절충 관계가 뚜렷해집니다. 한 유전자에서 가중치가 같고 서로 독립인 variant 열 개의 표준화 점수 크기가 2.2, 1.9, 1.7, 1.5, 1.4, 1.3, 1.1, 0.9, 0.8, 0.6이라고 합시다. 열 개 variant가 모두 위험을 높이는 같은 방향으로 작용하면 Q_SKAT은 제곱합인 20.26입니다. 자유도 10인 χ² 분포에서 이 값은 p = 0.0269에 해당합니다. Q_Burden은 합의 제곱인 13.4² = 179.56입니다. 서로 독립인 표준정규 점수 열 개를 더하면 분산이 10이므로 burden 검정은 179.56 / 10 = 17.956을 자유도 1인 χ² 분포와 비교해 p = 2.26 × 10⁻⁵를 얻습니다. 열 개의 양의 신호가 한 축으로 보강되면서 burden 검정의 p-value는 SKAT의 p-value보다 1,000배 이상 작아집니다. 이제 gain of function과 loss of function이 섞인 missense allele을 모사해 번갈아 다섯 개 variant의 부호를 뒤집어 2.2, −1.9, 1.7, −1.5, 1.4, −1.3, 1.1, −0.9, 0.8, −0.6으로 바꿔 봅시다. 제곱은 부호를 무시하므로 Q_SKAT은 20.26(p = 0.0269)으로 완전히 그대로 남지만 Q_Burden은 179.56에서 1.00(1.00 / 10 = 0.10, p = 0.752)으로 무너집니다. 일곱 점 ρ 격자 전반에서 SKAT-O는 생물학적 방향을 미리 추측하지 않아도 가장 강한 통계적 근거를 주는 검정 방식에 자동으로 적응하며 방향이 같은 효과에서는 ρ = 1을, 방향이 엇갈리는 효과에서는 ρ = 0을 택합니다.

### 코시 결합과 exome 전체의 calibration

실제 exome 전체 희귀변이 연구에서는 유전자마다 둘 이상의 variant 마스크를 검정합니다. 단백질을 절단하는 variant가 질환을 일으킬 때는 MAF ≤ 0.0001인, 단백질 기능을 없앨 것으로 예측된 극희귀 loss-of-function(predicted loss-of-function, pLoF) variant 마스크가 특이도(specificity)를 극대화합니다. 반면 missense allele도 기여할 때는 유해 missense variant(damaging missense variant)를 추가하거나 기준을 MAF ≤ 0.001이나 MAF ≤ 0.01로 넓혀야 statistical power를 되살릴 수 있습니다. 모든 유전자에 대해 주석과 MAF 기준을 조합한 겹치는 마스크 여섯 개를 검정하면 강하게 상관된 p-value의 다중검정 문제가 생깁니다. MAF ≤ 0.0001 안의 variant는 그대로 MAF ≤ 0.001과 MAF ≤ 0.01의 부분집합이므로 단순하게 6으로 나누는 Bonferroni correction은 불필요하게 보수적입니다. 반대로 다중검정에 대해 보정하지 않은 최소 p-value(raw minimum p-value)를 그대로 쓰면 유전자 수준 QQ plot이 팽창합니다.

Permutation test나 마스크 간 정확한 상관 행렬 추정 없이 임의의 상관 구조를 갖는 p-value를 결합하기 위해 `SAIGE-GENE+`는 **코시 결합 검정**(Cauchy combination test, CCT; aggregated Cauchy association test, ACAT)을 적용합니다([Liu et al. 2019](https://doi.org/10.1016/j.ajhg.2019.01.002); [Zhou et al. 2022](https://doi.org/10.1038/s41588-022-01178-w)). 핵심 직관은 표준 코시분포의 유난히 두꺼운 꼬리(heavy tail)에 있습니다. 각 마스크의 p-value p_i를 탄젠트 변환 tan((0.5 − p_i)π)로 실수선 위에 사상하면 아주 작은 p-value는 거대한 양수로 치솟고(p_i < 10⁻¹⁶이면 tan((0.5 − p_i)π) ≈ 1 / (π p_i)) 0.5 부근의 null p-value는 0 부근으로 옮겨집니다. 꼬리가 두꺼운 코시 확률변수들의 가중합에서 극단 꼬리는 성분들이 강하게 상관돼 있더라도 가장 큰 항 하나에 의해 지배됩니다. 따라서 결합 통계량의 상측 꼬리는 거의 모든 상관 구조 아래에서 단일 표준 코시 꼬리에 놀라울 만큼 가깝게 유지됩니다.

T_CCT = Σ w_i tan((0.5 − p_i)π) (마스크 i = 1, ..., L에 대한 합),  p_CCT = 0.5 − arctan(T_CCT) / π (큰 T_CCT에서는 약 1 / (π T_CCT)),

여기서 L은 한 유전자에서 검정한 마스크 총수이고 p_i는 i번째 마스크의 p-value이며 가중치 w_i는 Σ w_i = 1이 되도록 정규화합니다(기본값은 균등 가중치 w_i = 1 / L). 어느 한 마스크라도 정확히 p_i = 1을 반환하면 tan(−0.5π) = −∞가 합산 결과를 왜곡하므로 `SAIGE` 구현(`CCT_modified.R`)은 1인 성분이 하나라도 있으면 min(1, L × min_i p_i)를 반환하는 명시적 안전장치를 포함합니다.

**표11-2**는 표준 exome 전체 Bonferroni 기준인 2.5 × 10⁻⁶(0.05 / 단백질 코딩 유전자(protein-coding gene) 20,000개, −log₁₀(p) = 5.60)에 대해 대조적인 두 유전자의 마스크 여섯 개를 결합하는 계산을 그대로 보여 줍니다. 유전자 A에서는 극희귀 pLoF variant 일곱 개(MAC ≤ 10)가 하나의 극희귀변이 표지로 collapsing되어 MAF ≤ 0.0001에서 p = 6.2 × 10⁻⁷을 산출합니다. 여기에 missense variant를 포함하고 MAF ≤ 0.01까지 넓힌 마스크를 추가하면 연관성 신호가 희석되어 p-value가 0.082까지 커집니다. 단독으로 exome 전체 유의성 기준을 충족하는 마스크는 pLoF 마스크 두 개(6.2 × 10⁻⁷과 1.8 × 10⁻⁶)이며 p = 3.1 × 10⁻⁶인 pLoF + missense 마스크는 기준에 조금 못 미칩니다. 이 세 개의 강한 마스크가 T_CCT = 133,554.4의 약 99%를 차지합니다. 그 결과 exome 전체 기준 2.5 × 10⁻⁶을 충족하며 calibration이 적절한 단일 코시 결합 p-value 2.38 × 10⁻⁶이 산출됩니다. 반면 synonymous variant를 이용한 음성 대조(negative control) 유전자 검정에서는 여섯 마스크의 p-value가 모두 0.38에서 0.81 사이에 놓여 T_CCT = −0.365와 p_CCT = 0.611로 null distribution의 한가운데에 자리합니다(**그림11-5**).

**표 11-2. 코시 결합 검정으로 상관된 주석 및 MAF 마스크 여섯 개 결합하기.**

| Variant 마스크 | Collapsing한 극희귀변이 위치 수 (MAC ≤ 10) | 유전자 A 마스크 p-value | 유전자 A 코시 항 w_i tan((0.5 − p_i)π) | Synonymous variant 음성 대조 p-value |
|---|---|---|---|---|
| pLoF (MAF ≤ 0.0001) | 7 | 6.2 × 10⁻⁷ | 85,567.2 | 0.61 |
| pLoF (MAF ≤ 0.001) | 7 | 1.8 × 10⁻⁶ | 29,473.1 | 0.44 |
| pLoF (MAF ≤ 0.01) | 7 | 4.5 × 10⁻⁵ | 1,178.9 | 0.73 |
| pLoF + missense (MAF ≤ 0.0001) | 14 | 3.1 × 10⁻⁶ | 17,113.4 | 0.38 |
| pLoF + missense (MAF ≤ 0.001) | 14 | 2.4 × 10⁻⁴ | 221.0 | 0.52 |
| pLoF + missense (MAF ≤ 0.01) | 14 | 8.2 × 10⁻² | 0.6 | 0.81 |
| 코시 결합 (CCT) | 해당 없음 | 2.38 × 10⁻⁶ | T_CCT = 133,554.4 | 0.611 |

![Rare variant 가중치 부여, SKAT-O rho 격자, 여섯 마스크의 코시 결합 과정](../assets/figures/ch11_fig05_rare_set_pipeline.png)

**그림 11-5. 유전자 단위 희귀변이 검정은 베타 가중치, 효과 방향에 적응하는 SKAT-O, 코시 결합을 이용한 마스크별 검정 결과의 결합(mask aggregation)을 함께 사용합니다.** (a) Beta(MAF; 1, 25) 가중치 곡선은 MAF = 0.0005(가중치 24.70)에서 MAF = 0.10(가중치 1.99)으로 약 1/12로 감소하며 왼쪽에는 MAC ≤ 10 극희귀변이 collapsing 구간을 개략적으로 음영 처리했습니다. (b) 일곱 점 SKAT-O ρ 격자 {0, 0.01, 0.04, 0.09, 0.25, 0.5, 1}에 따른 정확한 −log₁₀(p)를 나타냈습니다. Variant 열 개가 한 방향으로 일관되게 작용할 때는 ρ = 1인 burden 검정에서 최댓값(p = 2.26 × 10⁻⁵)에 이릅니다. 반대 방향이 섞여 있을 때는 ρ = 0인 SKAT에서 최댓값(p = 0.0269)을 보이고 burden 검정은 p = 0.752로 무너집니다. (c) 유전자 A의 상관된 마스크 여섯 개를 ACAT/CCT로 결합하면 p_CCT = 2.38 × 10⁻⁶을 얻습니다. 이 p-value는 exome 전체 유의성 기준 2.5 × 10⁻⁶(파선)보다 작아 기준을 충족하므로 −log₁₀(p) 막대가 파선 바로 오른쪽에서 끝납니다. Synonymous variant를 이용한 음성 대조 유전자 검정(p_CCT = 0.611)과 대조됩니다.

---

## 바이오뱅크의 calibration 평가 사례와 해석의 한계

대규모 인구 집단의 exome 분석은 이러한 calibration 도구들이 실제 규모에서 어떻게 함께 작동하는지 보여 줍니다. UK Biobank의 전체 exome 시퀀싱 참여자 166,955명을 SAIGE-GENE+로 분석한 연구는 MAC ≤ 10인 극희귀변이를 collapsing하고 Beta(MAF; 1, 25) 가중치를 적용했습니다. 환자군과 대조군이 불균형한 이분형 형질 분석에는 SPA(`SPAcutoff = 2`)를 적용하여 꼬리 확률의 근사 정확도를 개선했고 마스크별 검정 결과는 코시 결합으로 합쳤습니다. 그 결과 양적 형질(quantitative trait)과 불균형한 이분형 형질 모두에서 유전자 단위 검정의 적절한 calibration 상태를 유지하여 QQ plot이 귀무가설 아래의 기대 대각선에 가깝게 나타나면서도 exome 전체 유의성 기준 2.5 × 10⁻⁶을 충족하는 연관성을 찾아냈습니다([Zhou et al. 2022](https://doi.org/10.1038/s41588-022-01178-w)). 한층 더 큰 규모의 Genebass 자원은 UK Biobank exome 394,841명과 수천 개 표현형에 대해 단일 variant 검정과 유전자 단위 burden 검정, SKAT, SKAT-O를 평가했습니다. 요약 통계량(summary statistics)을 공개하기 전에 체계적인 λ_GC 점검, 형질별 및 MAF 구간별 QQ plot 확인, synonymous variant 대조 마스크를 활용해 calibration 상태가 불량한 검정 결과를 보이는 형질을 식별했습니다([Karczewski et al. 2022](https://doi.org/10.1016/j.xgen.2022.100168)).

Synonymous 코딩 variant는 희귀변이 exome 연구에서 없어서는 안 될 경험적 calibration 점검 기준(empirical calibration gate)입니다. Synonymous 치환은 아미노산 서열을 바꾸지 않고 대부분 표현형에 거의 영향을 주지 않을 것으로 기대됩니다. 따라서 synonymous variant에 한정한 유전자 단위 QQ plot은 다유전자성이 강한 형질에서도 null 대각선을 가깝게 따라가야 합니다. 만약 극희귀변이에서 모형에 반영되지 않은 미세한 population stratification, 환자군과 대조군 사이의 시퀀싱 coverage 차이, 점근적 꼬리 근사의 실패 때문에 synonymous QQ plot이 95% 신뢰대 위로 가파르게 들린다면 근본적인 교란이나 검정 통계량 오류를 고치기 전에는 같은 분석에서 나온 pLoF나 missense 발견도 신뢰할 수 없습니다.

모든 calibration 진단 도구에는 분명한 해석의 한계도 따릅니다. 첫째로 λ_GC = 1.00과 LDSC 절편 1.00을 보이는 깔끔한 QQ plot은 수만 번의 테스트에서 나타나는 평균적인 패턴을 점검할 뿐 유전자 세 개나 매핑 품질(MAPQ)이 낮은 분절 중복(segmental duplication) 구간 몇 곳에 국한된 유전형 분석 오류나 variant calling 과정에서 발생한 인공 신호(variant calling artifact)를 잡아내지 못합니다. 또한 실제 생물학적 효과를 검출할 충분한 표본 크기나 statistical power가 있다는 보장도 주지 않습니다. 둘째로 LDSC 절편은 분석 대상 집단의 유전적 계통과 잘 맞는 LD reference panel과 흔한 변이를 가정하므로 유럽계 LD score를 유전적 계통이 혼합된 코호트(admixed cohort)나 시퀀싱으로 찾은 희귀변이에 적용하면 편향된 기울기와 절편이 나옵니다. 셋째로 전체 환자 수가 매우 적거나(예: 50~100명 미만) 유전자 누적 allele 사본 수가 burden 검정의 최소 누적 MAC 기준(`minGroupMAC_in_BurdenTest = 5`) 아래로 떨어지면 SPA를 켜 두어도 희귀변이의 calibration 상태가 빠르게 나빠집니다. 따라서 올바른 통계 분석에서는 genome 전체나 exome 전체 p-value를 생물학적 추론으로 옮기기 전에 전역 QQ 진단을 MAF 구간별 점검, synonymous variant를 이용한 음성 대조, 흔한 변이용 LDSC 감쇠비, locus 수준의 variant 품질 검토와 함께 활용합니다.
