# 13장. 순위 기반 gene set enrichment analysis(GSEA), permutation 및 고속 GSEA

Perturbation 실험에서 처리군 세포와 짝지은 대조군 세포의 발현된 전사산물(transcript) 수천 개를 비교합니다. 보정 p-value(adjusted p-value) 0.05 미만, 로그 배수 변화량(log₂ fold change) 절댓값 1 초과라는 통상적인 differential expression 임계값으로 각 유전자를 따로 평가하면 핵심 대사 경로의 유전자가 단 하나도 목록에 오르지 못합니다. 그러나 검정 통계량(test statistic) 전체 표를 살펴보면 그 경로에서 효소를 암호화하는 거의 모든 유전자의 전사산물 양이 함께 30%에서 55%씩 증가해 있습니다. 생화학 연쇄 반응 전체에서 유전자 발현이 분명히 변했는데도 12장의 over-representation analysis는 빈 질의 목록(query list)을 받아 아무것도 보고하지 못합니다.

생물학적 경로는 전사산물 하나가 10배 증가할 때뿐 아니라 수십 개 유전자에서 함께 나타나는 작지만 일관된 변화(coordinated shifts)가 생길 때도 생리 상태를 크게 바꿀 수 있습니다. 제2형 당뇨병 환자와 건강 대조군의 인간 골격근을 비교한 연구에서는 개별 산화적 인산화(oxidative phosphorylation) 유전자의 변화가 너무 작아 유전체(genome) 전반의 다중가설검정 보정(multiple-testing correction)을 통과하지 못했지만 측정된 모든 유전자를 순위에 따라 평가하자 경로 전체에서 발현이 일관되게 감소한 양상이 드러났습니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)). **Gene set enrichment analysis**(GSEA)는 임의의 임계값 없이 측정된 모든 유전자를 보존한 **순위 유전자 목록**(ranked gene list)에서 미리 정한 유전자 집합의 구성원들이 상단이나 하단에 몰려 있는지 검정해 이처럼 여러 유전자에서 함께 나타나는 변화를 찾아냅니다.

숨은 소프트웨어 기본값 없이 모든 단계를 투명하게 확인하기 위해 **표13-1**은 자유도 10의 두 집단 비교에서 얻은 moderated t-통계량(moderated t-statistic) 내림차순으로 발현 유전자 20개(G01부터 G20까지)의 유전체 전반 순위 목록을 구성합니다. Moderated t-통계량은 여러 유전자의 정보를 함께 써서 유전자별 분산 추정치를 안정화한 t-통계량입니다. 이 20개 유전자 배경 집합(gene universe) 안에는 주석된 경로(annotated pathway) 두 개가 들어 있습니다. 경로 P는 여섯 유전자(G01, G02, G04, G05, G07, G14)로 이뤄져 다섯 개가 상단에 몰리고 G14만 0 아래에 놓입니다. 경로 Q는 다섯 유전자(G09, G16, G18, G19, G20)로 이뤄져 네 개가 하단에 몰리고 G09만 양수 구간에 놓입니다. 20개 유전자 가운데 Benjamini–Hochberg 보정 p-value 0.05 미만이나 로그 배수 변화량 절댓값 1.0 이상을 만족하는 유전자는 하나도 없지만 유전자들의 순위 배열에는 이미 경로별로 뚜렷하게 구분되는 분포 패턴이 담겨 있습니다.

**표 13-1. Moderated t-통계량 순으로 정렬한 유전자 20개 목록과 경로 P 및 경로 Q 소속 여부.**

| 순위 | 유전자 | Moderated t | 축소 log₂FC(shrunk log₂FC) | 보정 전 p-value(raw p-value) | BH 보정 p | 부호 있는 −log₁₀(p)(signed −log₁₀(p)) | 경로 |
|---:|---|---:|---:|---:|---:|---:|---|
| 1 | G01 | 2.60 | 0.65 | 0.0265 | 0.2279 | 1.58 | P |
| 2 | G02 | 2.35 | 0.59 | 0.0406 | 0.2279 | 1.39 | P |
| 3 | G03 | 2.10 | 0.52 | 0.0621 | 0.2279 | 1.21 | 없음 |
| 4 | G04 | 1.95 | 0.49 | 0.0797 | 0.2279 | 1.10 | P |
| 5 | G05 | 1.80 | 0.45 | 0.1021 | 0.2551 | 0.99 | P |
| 6 | G06 | 1.55 | 0.39 | 0.1522 | 0.3044 | 0.82 | 없음 |
| 7 | G07 | 1.40 | 0.35 | 0.1918 | 0.3446 | 0.72 | P |
| 8 | G08 | 1.15 | 0.29 | 0.2769 | 0.4260 | 0.56 | 없음 |
| 9 | G09 | 0.85 | 0.21 | 0.4152 | 0.5536 | 0.38 | Q |
| 10 | G10 | 0.50 | 0.12 | 0.6279 | 0.7359 | 0.20 | 없음 |
| 11 | G11 | 0.20 | 0.05 | 0.8455 | 0.8837 | 0.07 | 없음 |
| 12 | G12 | −0.15 | −0.04 | 0.8837 | 0.8837 | −0.05 | 없음 |
| 13 | G13 | −0.45 | −0.11 | 0.6623 | 0.7359 | −0.18 | 없음 |
| 14 | G14 | −0.75 | −0.19 | 0.4705 | 0.5882 | −0.33 | P |
| 15 | G15 | −1.05 | −0.26 | 0.3184 | 0.4549 | −0.50 | 없음 |
| 16 | G16 | −1.35 | −0.34 | 0.2068 | 0.3446 | −0.68 | Q |
| 17 | G17 | −1.65 | −0.41 | 0.1300 | 0.2888 | −0.89 | 없음 |
| 18 | G18 | −1.95 | −0.49 | 0.0797 | 0.2279 | −1.10 | Q |
| 19 | G19 | −2.25 | −0.56 | 0.0482 | 0.2279 | −1.32 | Q |
| 20 | G20 | −2.55 | −0.64 | 0.0289 | 0.2279 | −1.54 | Q |

이 장의 모든 계산은 수천 개 유전자를 포함하는 유전체 전반의 분석으로 확장하기 전에 **표13-1**의 정확한 값 20개로 되돌아옵니다. 누적합 변화 과정(running-sum walk), 전수 permutation(exact permutations), 정규화(normalization), 중복 필터링(redundancy filtering) 전 과정에서 같은 작은 표를 계속 사용하면 모든 설계 결정을 구체적으로 확인할 수 있습니다.

---

## 임계값이 경로 전체의 일관된 변화를 놓치는 이유

Over-representation analysis(12장)는 경로 데이터베이스를 조회하기 전에 발현된 모든 유전자를 두 집단으로 엄격하게 구분합니다. 유의한 differentially expressed gene(DEG)은 질의 집합(query set)에 들어가고 나머지 모든 유전자는 가중치 0을 받습니다. 이 이진 필터(binary filter)는 보정 p = 0.049인 유전자를 완전히 포함된 것으로, 보정 p = 0.051인 유전자를 완전히 빠진 것으로 취급해 실제 발현 변화가 거의 구분되지 않는데도 정반대로 다룹니다.

**표13-1**에서 유전자 20개 전체의 가장 작은 보정 p-value는 0.2279이고 가장 큰 축소 로그 배수 변화량 절댓값은 0.65(약 1.57배)입니다. 위양성 발견율(false discovery rate, FDR) 0.05 미만과 로그 배수 변화량 절댓값 1.0 이상이라는 표준 이중 임계값(dual cutoff) 아래에서는 DEG 목록이 비어 있어 over-representation analysis가 경로 P나 경로 Q를 아예 검정할 수 없습니다(**그림13-1a**). 설령 분석가가 다중가설검정 보정 없이 보정 전 p < 0.05로 기준을 크게 완화하더라도 발현이 증가한 쪽에서는 G01과 G02만 통과합니다(감소한 쪽에서는 G19와 G20). 부호를 가리지 않고 통과한 네 유전자를 20개 배경의 경로 P 여섯 유전자에 대해 검정하면 hit(경로에 속하는 유전자)가 두 개이고 hypergeometric distribution으로 계산한 p-value는 0.3426입니다. 양수 쪽에서 t 절댓값 ≥ 2.50인 유전자 하나만 검정하면 한 번 추출에 hit 하나로 p = 6/20 = 0.30에 그칩니다.

![엄격한 FDR 임계값을 통과하는 유전자가 하나도 없는 volcano plot과 경로 P가 상단에, 경로 Q가 하단에 몰린 전체 유전자 20개 순위 막대그래프 비교](../assets/figures/ch13_fig01_cutoff_vs_rank.png)

**그림 13-1. 엄격한 differential expression 임계값은 전체 순위가 보존하는 경로의 일관된 신호를 버립니다.** (a) 표 13-1의 유전자 20개 전체에 대해 축소 로그 배수 변화량과 −log₁₀(p-value)을 그리면 음영으로 표시한 이중 임계값 영역(FDR < 0.05 및 log₂ fold change 절댓값 ≥ 1.0) 안에 들어가는 유전자가 0개여서 over-representation analysis에 질의 집합이 남지 않습니다. (b) 측정된 유전자 20개 전체를 moderated t-통계량 내림차순으로 정렬하면 부호와 상대 위치가 모두 보존되어 1–7위 부근에 몰린 경로 P와 16–20위 부근에 몰린 경로 Q가 드러납니다.

측정된 모든 유전자를 하나의 정렬된 축에 유지하면 두 문제가 동시에 해결됩니다(**그림13-1b**). 임의로 정한 p-value 기준 때문에 사라지는 유전자가 없고 양의 통계량은 순위의 왼쪽 끝에, 음의 통계량은 오른쪽 끝에 놓이므로 변화 방향도 분명히 유지됩니다. 발현 유전자가 12,000개에서 20,000개인 실제 RNA-seq 연구에서 임계값 기반 유전자 목록은 표본 크기, 분산 추정(variance estimation), fold change 기준에 따라 크게 흔들립니다. 반면 순위 기반 검정은 differential expression 모형이 산출한 연속적인 통계량을 그대로 평가합니다.

### 유전체 전반의 순위 유전자 목록 만들기

어떤 enrichment 통계량을 계산하기 전에 분석가는 발현된 모든 유전자를 변화 방향과 선택한 순위 지표(ranking metric)의 크기에 따라 발현 증가 쪽에서 감소 쪽으로 순서대로 세우는 부호 있는 단일 숫자로 요약해야 합니다. 순위 기반 enrichment score는 이 순서에 직접 의존하고 가중 점수를 쓸 때는 순위 지표의 상대 크기에도 의존하므로 지표 선택에 따라 강조되는 생물학적 성질이 달라집니다.

전사체학(transcriptomics) 및 단백질체학(proteomics) 워크플로에서는 네 가지 순위 지표가 주로 쓰입니다.

- 신호 대 잡음비(signal-to-noise ratio): 두 집단 A와 B에 대해 (μA − μB) / (σA + σB)로 정의하며 여기서 μ와 σ는 각 집단의 유전자 발현 평균과 표준편차입니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)). 시료 수준 발현 행렬(expression matrix)이 필요하고 효과 크기(effect size)를 집단 내 변동성으로 척도화하며 시료 라벨 permutation(sample-label permutation)과 함께 쓰기에 알맞지만 집단당 반복 시료가 서너 개뿐이면 표본 표준편차 추정의 불확실성이 커집니다.
- **Moderated t-통계량**: `limma`에 구현된 것처럼 경험적 베이즈 축소(empirical Bayes shrinkage)를 통해 발현된 모든 유전자에서 정보를 빌려 유전자별 분산 추정치를 안정화해 t-통계량의 분모(표준오차)에 반영한 통계량입니다. 카운트 자료(count data)에 쓰는 generalized linear model의 Wald 통계량은 이와 다른 통계량이지만 DESeq2처럼 음이항 모형의 유전자별 산포 모수(dispersion parameter) 추정치에도 축소를 적용해 구했다면 같은 방식으로 순위를 매길 수 있습니다. 분산을 안정화하면 fold change가 아주 작은 유전자가 분산이 우연히 너무 낮게 추정되었다는 이유만으로 1위에 오르는 일을 막을 수 있고 read count가 적어 추정이 불확실한 유전자의 순위도 적절히 낮출 수 있습니다.
- 부호 있는 −log₁₀(p-value): sign(log₂FC) × (−log₁₀ p)로 계산하며 여기서 sign(log₂FC)는 발현이 증가했으면 +1, 감소했으면 −1을 부여하는 부호 함수이고 p는 개별 유전자의 보정 전 p-value입니다. 이 지표는 요약표만 있을 때 방향과 통계적 근거를 결합합니다. 주된 약점은 수치적 언더플로(numerical underflow)와 지나치게 넓은 동적 범위(dynamic range)입니다. 아주 큰 코호트에서는 소수 유전자가 부동소수점(floating-point) 연산에서 p = 0(무한대 순위 점수)으로 반올림되거나 지나치게 큰 값을 만들어 가중 합에서 다른 모든 유전자를 압도할 수 있습니다.
- 축소된 로그 배수 변화량: DESeq2의 경험적 베이즈 축소 추정량처럼([Love et al. 2014](https://doi.org/10.1186/s13059-014-0550-8)) read count가 적어 추정이 불확실한 유전자의 로그 배수 변화량 추정값은 0 쪽으로 당기면서 정밀하게 측정된 값은 거의 그대로 두는 사후 추정값(posterior estimate)입니다. 축소된 로그 배수 변화량으로 순위를 매기면 표본 크기에 따라 높아지는 정밀도보다 생물학적 변화 크기를 우선하게 됩니다. 반면 축소하지 않은 로그 배수 변화량을 쓰면 read가 0개 대 2개인 유전자도 순위 목록의 양극단에 놓이기 쉬우므로 read count가 낮은 유전자를 엄격하게 걸러 내지 않았다면 순위 지표로 적합하지 않습니다.

두 가지 전처리 규칙이 순위 목록의 무결성을 지킵니다. 첫째, 유의한 유전자만 미리 추린 부분집합이 아니라 read count가 낮은 유전자를 걸러 내는 표준 필터링(low-count filtering)을 거친 발현 유전자 배경 집합 전체를 유지해야 합니다. 목록을 잘라 내면 기준이 되는 null distribution이 왜곡됩니다. 둘째, 목록에 중복 식별자(duplicate identifiers)와 순위 지표값이 완전히 같은 동순위(exact ties)가 없는지 점검합니다. 프로브(probe)나 전사산물(transcript)을 유전자 기호(gene symbol)로 대응하면 유전자 하나당 여러 행이 생기기 쉬우므로 순위를 매기기 전에 일관된 규칙으로(예: isoform 통합 또는 가장 높게 발현된 전사산물 선택) 정리해야 합니다. 순위 지표에 정확한 동순위가 있으면 동순위 유전자들의 순서가 임의로 정해져 누적합 극값(running-sum extrema)이 바뀔 수 있습니다. 이산적인 보정 전 p-value나 과도하게 반올림한 fold change를 쓰면 동순위 집단이 인위적으로 생기므로 `fgsea`는 동순위 통계량이 나타나면 경고를 띄웁니다. 반면 모형 적합 결과를 반올림하지 않고 수치 정밀도를 유지한 연속적인 moderated t-통계량은 **표13-1**의 20개 항목처럼 거의 항상 고유한 값을 제공합니다.

---

## 누적합 enrichment score와 leading-edge 부분집합

0에서 시작하는 계수기를 들고 **표13-1**의 1위(G01)부터 20위(G20)까지 유전자 20개를 따라 걸어간다고 상상해 봅시다. 검정 대상 유전자 집합인 경로 P에 속하는 유전자(hit)를 밟을 때마다 계수기는 위로 올라가고 경로 P 밖의 유전자(miss)를 밟을 때마다 아래로 내려갑니다. 경로 구성원 전체에 걸친 총 상승량과 비구성원 전체에 걸친 총 하강량이 모두 1.0이 되도록 눈금을 맞추므로 이 누적합은 수학적으로 반드시 0에서 출발해 20위에서 다시 0으로 돌아옵니다. 경로 P 유전자들이 유전체 전체에 뒤섞여 있다면 상승과 하강이 대략 상쇄되어 계수기가 0 근처를 맴돕니다. 반대로 경로 P 유전자들이 목록 상단에 몰려 있으면 초반에 가파르게 오른 뒤 남은 miss 구간을 지나며 천천히 0으로 내려옵니다.

이 누적 무작위 보행(random walk)이 Subramanian과 동료들이 도입하고([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)) `fgsea::calcGseaStat`에 구현된 가중 Kolmogorov–Smirnov **enrichment score**(ES)를 정의합니다. 측정된 N개 유전자의 순위 지표값이 내림차순 r₁ ≥ r₂ ≥ … ≥ rN으로 정렬되어 있고 크기 m(m < N)인 경로 S가 정렬된 hit 위치 s₁ < s₂ < … < sm을 차지한다고 합시다. 가중치 지수(weighting exponent) p(`gseaParam`이라 부름, `fgsea` 기준)가 주어지면 k번째 hit는 지수 p를 적용한 가중치 wₖ = |r(sₖ)|의 p제곱을 받고 경로 전체 hit 가중치 총합(total hit weight)은 NR = Σ wₖ가 됩니다. 순위 sₖ에서 k번째 hit를 만난 뒤 누적합은 상향 누적 비율 Phit(k) = (1 / NR) × Σ wⱼ(j = 1부터 k까지)를 쌓고 비경로 유전자 정확히 (sₖ − k)개를 지나쳐 각 miss마다 일정한 감소량(miss penalty) 1 / (N − m)을 뺍니다. 각 hit 직후의 누적합 값을 `tops`에 기록하고 여기서 해당 hit의 증가분 wₖ / NR을 빼면 hit 직전의 누적합 값 `bottoms`를 얻습니다.

tops(k) = Phit(k) − (sₖ − k) / (N − m)이고 bottoms(k) = tops(k) − wₖ / NR입니다.

NR = 0(모든 hit의 순위 지표값이 0)이면 가중치는 균일하게 1/m로 설정됩니다. 모든 hit k = 1, …, m에 걸쳐 maxP = max tops(k)와 minP = min bottoms(k)를 정의합니다. 기본값은 부호를 유지하는 양측 점수 산정 옵션(signed two-tailed option)인 `scoreType = "std"`이며 이때는 0에서 더 멀리 떨어진 편차를 enrichment score로 고릅니다. 즉 maxP > −minP이면 ES = maxP, maxP < −minP이면 ES = minP, 같으면 0입니다. `scoreType = "pos"`는 항상 maxP를 반환하며(상관계수 절댓값이나 발현량 크기처럼 부호 없는 양수 점수로 순위를 매길 때 적합) `scoreType = "neg"`는 항상 minP를 반환합니다.

가중 점수(p = 1)로 경로 P(hit 위치 1, 2, 4, 5, 7, 14위; m = 6, N − m = 14, miss당 감소량 1/14 ≈ 0.0714)를 계산하면 NR = 2.60 + 2.35 + 1.95 + 1.80 + 1.40 + 0.75 = 10.85입니다. 1위의 첫 hit G01은 곧바로 tops(1) = 2.60 / 10.85 = +0.2396까지 올라가고 2위의 G02는 누적합을 +0.4562로 끌어올립니다. 3위의 miss G03이 1/14만큼 내려 +0.3848이 된 뒤 G04와 G05가 +0.5645와 +0.7304까지 다시 올립니다. 6위의 miss G06이 +0.6590으로 낮춘 다음 7위의 G07이 누적합을 전역 최댓값 maxP = +0.7880에 올려놓습니다(**그림13-2a**). 모든 bottoms 값이 0 이상을 유지하므로 minP = 0.0000이고 ES = +0.7880입니다. 비가중 점수(unweighted scoring, p = 0, 고전적 비가중 Kolmogorov–Smirnov 통계량)에서는 moderated t가 +2.60이든 −0.75이든 모든 hit가 동일한 가중치 1/6 ≈ 0.1667을 받으므로 7위의 최댓값이 5/6 − 2/14 = +0.6905로 낮아집니다. 따라서 p = 1 가중치는 순위 목록 양극단에 가까운 hit에 더 큰 비중을 주고 중립적인 중앙 부근 유전자의 영향은 줄입니다.

경로 Q(hit 위치 9, 16, 18, 19, 20위; m = 5, N − m = 15, miss당 감소량 1/15 ≈ 0.0667, NR = 8.95)에서는 초반 여덟 번의 연속 miss가 누적합을 −8/15 = −0.5333까지 끌어내린 뒤 동떨어진 G09가 −0.4384로 살짝 밀어 올립니다. 이어 여섯 번의 miss가 계수기를 16위 직전의 가장 낮은 지점 bottoms(2) = −0.8384까지 낮춘 다음 발현이 강하게 감소한 네 유전자 G16, G18, G19, G20이 차례로 누적합을 끌어올려 20위에서 0.0000으로 돌아옵니다(**그림13-2b**). |minP| = 0.8384가 maxP = 0.0000보다 크므로 경로 Q는 음의 enrichment score ES = −0.8384를 받습니다.

![유전자 20개에서 가중 및 비가중 경로 P 누적합 경로, 음의 경로 Q 누적합 경로, 정렬된 순위 바코드 hit 트랙을 비교한 세 패널 그림](../assets/figures/ch13_fig02_running_sum_es.png)

**그림 13-2. 가중 누적합 enrichment 경로, 반대 부호와 leading-edge 부분집합.** (a) 경로 P는 1–7위에 걸쳐 가파르게 올라 가중 점수(p = 1, 진한 군청 실선)에서 최댓값 ES = +0.788, 비가중 점수(p = 0, 점선)에서 ES = +0.690에 도달합니다. 음영 띠는 주요 유전자가 밀집한 구간에서 떨어진 G14를 제외하고 최댓값에 도달하는 위치까지 포함한 leading-edge 유전자 다섯 개를 표시합니다. (b) 경로 Q는 초반 miss 구간을 지나며 내려가 16위에서 최솟값 ES = −0.838에 닿은 뒤 발현이 감소한 leading-edge 유전자 네 개(16–20위)를 따라 0으로 돌아옵니다. (c) 정렬된 바코드 hit 트랙은 경로 P와 경로 Q 구성원의 밀집 위치를 위쪽 누적합 극값과 직접 연결합니다.

<iframe src="../assets/animations/ch13-running-sum.html" title="순위 목록을 따라 걸으며 enrichment score를 계산하는 과정" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![순위 유전자 20개를 따라 이동하며 경로 P의 누적합 enrichment score가 7위에서 최댓값에 도달하는 과정](../assets/animations/ch13-running-sum.png)

</iframe>

0에서 출발한 누적합은 경로 P의 hit마다 해당 순위 지표의 절댓값에 비례해 올라가고 비구성원마다 14분의 1씩 내려갑니다. 누적합은 7위에서 +0.788의 최댓값에 도달해 leading-edge 유전자 다섯 개와 밀집 구간에서 떨어진 G14를 분리한 뒤 20위에서 0으로 돌아옵니다.

Enrichment가 관찰된 경로에 속하는 것으로 주석된 모든 유전자가 누적합을 극값까지 이동시키는 데 기여하는 것은 아닙니다. **Leading-edge 부분집합**(leading-edge subset)은 양의 enrichment score에서는 최댓값 이전(포함)에, 음의 enrichment score에서는 최솟값 이후(포함)에 나타나는 경로 구성원들을 가리킵니다. 경로 P의 leading-edge 부분집합은 여섯 구성원 중 다섯 개(G01, G02, G04, G05, G07)를 포함하며 음의 t-통계량(−0.75)으로 경로 신호와 반대로 움직인 14위의 G14를 제외합니다. 다만 G14도 전체 hit 가중치 NR과 miss당 감소량을 통해 점수에 영향을 주므로 경로에서 G14를 빼면 ES는 +0.788이 아니라 +0.867이 됩니다. 경로 Q의 leading-edge 부분집합은 하단 극단부터 역순으로 다섯 구성원 중 네 개(G20, G19, G18, G16)를 포함하며 동떨어진 G09를 제외합니다. 실제 유전체학 분석에서는 enrichment가 관찰된 두 경로가 같은 핵심 전사인자나 사이토카인 십여 개를 공유해 두 점수를 함께 이끄는 일이 잦으므로 leading-edge 부분집합을 점검하는 일이 필수입니다.

### 유전자 집합 컬렉션과 MSigDB 구조

누적합 enrichment score는 입력으로 제공된 유전자 집합만 평가합니다. 중복된 용어 수천 개가 뒤섞인 컬렉션을 검정하면 다중가설검정 보정의 부담이 커지고 비슷한 이름들이 결과표를 가득 채우는 반면 너무 좁은 라이브러리를 쓰면 예상하지 못한 생물학적 현상을 놓칩니다. Molecular Signatures Database(MSigDB)는 순위 기반 enrichment 분석에 맞게 설계된 구별된 컬렉션으로 큐레이션된 유전자 집합을 정리합니다([Liberzon et al. 2015](https://doi.org/10.1016/j.cels.2015.12.004)).

MSigDB의 중심에는 각각 15–200개 유전자로 구성된 일관되고 중복 없는 유전자 집합 정확히 50개로 이뤄진 Hallmark 컬렉션(`H`)이 있습니다. Hallmark 파이프라인은 개별 논문의 잡음이 섞인 가공 전 시그니처(raw signature)를 그대로 복사하지 않고 이전 MSigDB 컬렉션의 원천 유전자 집합(founder gene sets) 8,380개를 자카드 겹침 군집화(Jaccard overlap clustering)와 합의 분할(consensus partitioning)로 정제한 뒤 독립적인 Gene Expression Omnibus 데이터셋에서 여러 유전자가 함께 변화하는 발현 패턴(coordinated expression)을 FDR < 0.01 기준으로 검증해 모든 집합을 다듬었습니다([Liberzon et al. 2015](https://doi.org/10.1016/j.cels.2015.12.004)). 이 15–200개 유전자 범위는 순위 기반 GSEA에 직접 맞춰져 있습니다. 15개 미만 집합은 ES가 계단식으로 크고 불규칙하게 변하고 500개를 넘는 거대한 집합은 특이적 조절 프로그램을 이질적인 세포 내 기능적 시스템 전반에 희석합니다.

최근의 R 워크플로에서는 `msigdbr` 패키지(버전 10 이상)가 `collection` 및 `subcollection` 인수로 MSigDB 컬렉션에 접근합니다. 이 두 인수는 더 이상 사용이 권장되지 않는(deprecated) `category`와 `subcategory` 매개변수를 대체합니다. 또한 오류가 생기기 쉬운 종간 직계상동유전자 매핑(ortholog mapping)을 거치지 않고 인간(`db_species = "HS"`)과 생쥐(`db_species = "MM"`, 컬렉션 `MH` 및 `M1`–`M8`) 각각의 종에 맞게 구축된 MSigDB 배포판을 모두 지원합니다. **표13-2**는 순위 기반 GSEA와 가장 자주 함께 쓰이는 컬렉션과 각각의 장단점을 요약합니다.

**표 13-2. 순위 기반 GSEA에 쓰이는 주요 인간 MSigDB 컬렉션과 msigdbr v10 식별자.**

| 컬렉션 | msigdbr v10 하위 컬렉션 | 생물학적 범위 | 전형적인 집합 크기와 개수 | 주요 장점 | 중복도와 주의 사항 |
|---|---|---|---|---|---|
| H | 없음 | 명확히 정의된 Hallmark 생물학적 상태와 과정 | 50개 집합; 15–200개 유전자 | 낮은 중복도; 검증된 일관성; 이상적인 1차 요약 | 넓은 상위 과정 위주; 세밀한 하위 경로 분기 부족 |
| C2 | CP:REACTOME, CP:KEGG_MEDICUS, CP:KEGG_LEGACY, CP:WIKIPATHWAYS, CGP | 큐레이션된 정준 생화학 경로(canonical biochemical pathways)와 perturbation 시그니처 | 하위 컬렉션당 수백 개에서 약 3,000개 집합 | 기전적 생화학 세부 정보와 잘 알려진 신호전달 지도 | Reactome과 KEGG 경로 간 높은 계층적 겹침 |
| C5 | GO:BP, GO:CC, GO:MF, HPO | Gene Ontology 계층과 Human Phenotype Ontology(HPO) | 온톨로지 전체에 걸쳐 10,000개 이상 집합 | HPO의 임상 표현형까지 포함하는 가장 넓은 기능적 범위 | 심한 상하위 중첩; 크기 제한과 축약 절차 필요 |
| C7 | IMMUNESIGDB, VAX | 면역 perturbation 및 백신 접종 시그니처 | 수천 개의 실험 대비 집합 | 백혈구의 세부 아형과 사이토카인 상태를 세밀하게 구분 | 유사한 면역 실험들 사이에 중복도가 매우 높음 |
| C8 | 없음 | 단일세포 아틀라스 세포 유형 표지자(cell-type marker) 시그니처 | 수백 개의 조직 특이적 세포 유형 집합 | 세포 유형 구성이나 세포 계통 정체성(lineage identity)의 변화 포착 | 세포 내재적 상태(cell-intrinsic state) 변화만큼 세포 비율 변화도 쉽게 반영 |

합리적인 크기 필터(`minSize`와 `maxSize`)를 고르는 일도 통계 검정 설계의 일부입니다. 원래 GSEA 프레임워크는 발현된 유전자 전체와 교집합을 구한 뒤 최소 집합 크기 15개를 권장했습니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)). 반면 `fgsea`는 사용자가 모르는 사이에 걸러지는 집합이 없도록 기본값을 `minSize = 1`과 `maxSize = length(stats) − 1`로 둡니다. 실제 분석에서는 `minSize = 15`와 `maxSize = 500`을 설정해 유전자 세 개짜리 작은 집합이 잡음이 많은 permutation 결과를 좌우하거나 유전자 2,000개짜리 거대한 범용 대사 온톨로지가 불필요한 다중가설검정 부담을 늘리는 일을 막습니다.

---

## Permutation null model과 유전자 간 상관관계

**표13-1**에서 경로 P는 +0.7880의 enrichment score를, 경로 Q는 −0.8384를 냈습니다. 이 두 편차는 얼마나 이례적일까요? 누적합 통계량은 유전자 순위를 따라가는 종속적인 무작위 보행의 최댓값이나 최솟값이므로 그 null distribution은 순위 통계량의 정확한 분포와 여러 생물학적 시료에 걸쳐 유전자들의 발현이 서로 어떻게 공변동하는지에 달려 있습니다. 폐쇄형 수식에 기반한 정규 근사(closed-form normal approximation)를 가정하는 대신 순위 기반 enrichment는 경로와 생물학적 대비 사이의 연관성을 반복적으로 끊어 ES를 다시 계산하고 무작위 보행 중 관찰 크기 이상에 도달하는 비율을 묻는 **permutation test**를 구성합니다.

근본적으로 다른 두 가지 permutation 전략이 존재하며 둘을 혼동하는 것은 전사체학에서 가장 중대한 통계적 오류 가운데 하나입니다.

- **표현형 permutation**(phenotype permutation)은 독립적인 생물학적 시료에 걸쳐 처리군과 대조군 라벨(label)을 뒤섞은 뒤 발현 행렬에서 모든 유전자의 검정 통계량(moderated t나 신호 대 잡음비 등)을 새로 계산해 유전체 전반의 순위를 다시 매기고 ES를 재계산합니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102), [Fang et al. 2023](https://doi.org/10.1093/bioinformatics/btac757)). 시료 열 전체가 함께 움직이므로 null model 아래에서도 경로 안의 자연스러운 유전자 간 상관관계(inter-gene correlation)가 그대로 유지됩니다. 한계는 표본 크기입니다. 처리군 3명과 대조군 3명으로 구성된 실험은 서로 다른 라벨 배정이 C(6, 3) = 20가지뿐이어서 p-value가 0.05보다 작아질 수 없습니다. 신뢰할 만한 표현형 permutation을 쓰려면 대개 집단당 최소 7개의 생물학적 반복 시료(biological replicate)가 필요합니다. 또한 귀무가설(null hypothesis) 아래에서 라벨을 서로 바꾸어도 자료의 분포가 같다는 교환가능성(exchangeability)이 성립해야 하므로 짝 설계나 블록 설계에서는 각 짝이나 블록 안에서만 라벨을 섞어야 합니다.
- **유전자 라벨 permutation**(gene-label permutation)은 순위 유전자 목록을 고정해 두고 N개 순위 유전자 가운데 m개 위치를 무작위로 뽑습니다(고정된 지표 벡터 위에서 유전자 이름만 뒤섞는 것과 같습니다). 이 사전 순위화 방식(preranked formulation)은 집단당 반복 시료가 3개뿐이거나 요약 통계량(summary statistics)만 공개된 경우에도 작동하며 `fgsea`와 GSEApy `prerank`의 핵심 엔진입니다([Fang et al. 2023](https://doi.org/10.1093/bioinformatics/btac757)).

**표13-1**의 유전자 20개 예시에서는 무작위 표집 없이 유전자 라벨 permutation을 전수로 열거할 수 있습니다. 경로 P(m = 6)에서는 가능한 6개 유전자 부분집합이 정확히 C(20, 6) = 38,760가지이며 그중 314개가 ES ≥ +0.7880에 도달해 정확한 단측(one-sided) 유전자 라벨 p-value는 314 / 38,760 = 0.0081(정확한 양측(two-sided) p = 0.0139)입니다. 경로 Q(m = 5)에서는 C(20, 5) = 15,504가지 5개 유전자 부분집합 가운데 86개가 ES ≤ −0.8384에 도달해 정확한 단측 p = 0.0055(양측 p = 0.0125)입니다.

그런데 실제 생물학적 코호트에서 유전자 라벨 p-value가 불확실성을 과소평가하는 일이 흔한 이유는 무엇일까요? 같은 경로를 공유하는 유전자들은 통계적으로 독립인 경우가 드물기 때문입니다. 공유된 전사인자, 염색질 도메인(chromatin domain), 세포 유형 비율 때문에 처리 효과가 전혀 없을 때도 경로 구성원 사이에 양의 쌍별 상관관계(pairwise correlation) r이 생깁니다. 귀무가설 아래에서 모든 유전자 쌍의 상관계수가 r로 같을 때 표준화된 유전자별 값 m개 평균의 분산은 1/m이 아니라 (1/m) × [1 + (m − 1)r]입니다. 승수 VIF = 1 + (m − 1)r은 CAMERA 경쟁 검정(competitive test)에서 유도된 **분산 팽창 인자**(variance inflation factor)입니다([Wu & Smyth 2012](https://doi.org/10.1093/nar/gks461)).

아주 작은 상관관계는 경로 크기를 곱하기 전까지는 영향이 없어 보입니다. 실제 Hallmark와 Reactome 경로에서 일상적으로 관찰되는 완만한 평균 쌍별 유전자 간 상관관계 r = 0.05만 되어도 50개 유전자 경로의 VIF는 1 + 49 × 0.05 = 3.45에 달해 null 분산을 세 배 넘게 키우고 유전자들이 서로 독립이라고 가정한 검정의 명목 위양성률(nominal false-positive rate) 5%를 29.1%로 높입니다(정규 근사와 양측 기준 ±1.96으로 계산한 값입니다). r = 0.05인 100개 유전자 경로에서는 VIF가 1 + 99 × 0.05 = 5.95까지 커져 null 표준편차가 1.0에서 2.44로 늘어나고 명목 5% 위양성률이 42.2%로 높아집니다. 이는 Wu와 Smyth가 보고한 37%–42% 수준까지 높아진 위양성률과 일치합니다([Wu & Smyth 2012](https://doi.org/10.1093/nar/gks461))(**그림13-3**).

![r = 0.05에서 좁은 독립 유전자 라벨 null 밀도와 넓은 상관 경로 null 밀도를 비교하고 경로 크기 m = 20, 50, 100에 따른 제1종 오류 증가를 나타낸 두 패널 그림](../assets/figures/ch13_fig03_permutation_correlation.png)

**그림 13-3. 약한 유전자 간 상관관계도 단순 유전자 라벨 permutation에서 위양성률을 크게 높입니다.** (a) 귀무가설이 참인 조건 아래 100개 유전자 경로에서 쌍별 상관관계 r = 0.05를 무시하고 좁은 N(0, 1) 기준(±1.96)을 상관관계 때문에 분산이 VIF = 5.95배로 커진 null distribution에 적용하면 5%가 아니라 귀무가설이 참인 경로의 42.2%가 음영으로 표시한 꼬리 부분의 기각역에 들어갑니다. (b) 명목 α = 0.05에서 수식으로 계산한 제1종 오류(Type I error) 곡선은 평균 유전자 간 상관관계 r과 경로 크기 m이 커질수록 가파르게 올라 r = 0.05에서 16.2%(m = 20), 29.1%(m = 50), 42.2%(m = 100)에 이릅니다.

<iframe src="../assets/animations/ch13-permutation-null.html" title="유전자 간 상관관계가 경로 null distribution을 넓히는 원리" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![r = 0.05 조건에서 좁은 독립 유전자 라벨 permutation null distribution과 더 넓은 상관 경로 null distribution의 비교](../assets/animations/ch13-permutation-null.png)

</iframe>

유전자 라벨을 뒤섞으면 co-expression 유전자들이 공유하는 시료 패턴이 깨져 좁은 표준정규 null distribution이 만들어집니다. 시료 열을 유지하면 r = 0.05의 완만한 쌍별 상관관계가 남아 100개 유전자 null 분산이 5.95배로 늘어나고 명목 5% 위양성률이 42.2%로 높아집니다.

연구에 생물학적 반복 시료가 충분하다면(대략 집단당 일곱 개 이상) 표현형 permutation이나 CAMERA 같은 분산 팽창 보정 경쟁 검정(variance-inflation-adjusted competitive test)으로 상관관계 때문에 생기는 위양성을 막을 수 있습니다. 작은 표본 크기나 요약 통계량만 주어진 상황 때문에 사전 순위화한 유전자 라벨 permutation을 써야 한다면 분석가는 명목 p-value(nominal p-value)를 공여자(donor) 수준의 생물학적 변이를 적절히 반영해 보정된 통계적 유의성으로 해석하지 말고 무작위 유전자 집합과 비교한 순위 집중도의 척도로 해석하며 상위 경로가 독립된 코호트나 서로 다른 측정 원리에 기반한 검증 실험(orthogonal assays)에서 재현되는지 확인해야 합니다.

### 정규화 enrichment score와 다중 경로 위양성 발견율

정규화하지 않은 enrichment score(raw ES)는 크기가 다른 경로끼리 직접 비교할 수 없습니다. 동전을 15번 던진 평균이 150번 던진 평균보다 50%에서 더 멀리 벗어나는 것처럼 무작위 유전자 배정 아래에서는 유전자 15개짜리 작은 경로가 150개짜리 큰 경로보다 훨씬 넓은 무작위 보행 변동을 보입니다. **그림13-4a**는 1,000개 유전자 순위 목록에서 이 크기 왜곡을 보여 줍니다. 정규화 전 관찰 점수 ES = +0.50은 15개 유전자 집합의 양의 null distribution에서 비교적 흔한 범위에 놓이지만 150개 유전자 집합에서는 오른쪽 꼬리 바깥으로 완전히 벗어납니다.

모든 크기의 경로를 하나의 비교 가능한 척도에 놓기 위해 GSEA는 정규화 전의 각 ES를 부호가 같은 null permutation 점수(ESnull)의 평균 절댓값으로 나누어 **정규화 enrichment score**(normalized enrichment score, NES)로 변환합니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)).

ES > 0일 때 NES = ES / mean(ESnull, 단 ESnull > 0), ES < 0일 때 NES = ES / mean(|ESnull|, 단 ESnull < 0).

여기서 ESnull은 무작위 permutation에서 얻은 null enrichment score들을 뜻합니다. 양수와 음수 점수를 각각 부호가 같은 null 점수의 평균 절댓값(sign-specific null mean)으로 나누면 enrichment 방향을 유지하면서 순위 유전자 목록의 비대칭성도 반영할 수 있습니다. 어떤 perturbation이 발현이 감소한 유전자보다 증가한 유전자를 훨씬 많이 만들면 양의 null 점수의 평균 크기가 음의 null 점수의 평균 크기보다 자연히 조금 커집니다. 양쪽 꼬리를 하나의 통합 상수로 나누면 한 방향이 다른 방향에 비해 체계적으로 왜곡됩니다.

**표13-1**에서 경로 P(m = 6)의 정확한 38,760개 부분집합 null distribution은 양수 평균 +0.4541, 음수 평균 크기 0.4367을 가져 ES = +0.7880을 NES = 0.7880 / 0.4541 = +1.735로 변환합니다. 경로 Q(m = 5)의 정확한 15,504개 부분집합 null distribution은 양수 평균 +0.4786, 음수 평균 크기 0.4609를 가져 ES = −0.8384를 NES = −0.8384 / 0.4609 = −1.819로 변환합니다. **그림13-4b**의 1,000개 유전자 비교에서는 정규화 전의 똑같은 점수 ES = +0.50을 각 집합에서 부호가 같은 null 점수의 평균 크기로 나누어 m = 15에서 NES = +1.44(흔한 수준), m = 150에서 NES = +2.36(강한 enrichment)을 얻고 두 null distribution을 하나의 공통 축에 정렬합니다.

![부호별 NES 정규화 이후 작은 집합의 넓은 정규화 전 ES null distribution과 큰 집합의 좁은 정규화 전 ES null distribution이 하나의 공통 척도로 정렬되는 두 패널 밀도 비교](../assets/figures/ch13_fig04_nes_scaling.png)

**그림 13-4. 부호별 정규화(sign-specific normalization)는 enrichment score에서 유전자 집합 크기에 따른 편향을 제거합니다.** (a) 1,000개 유전자 목록에서 무작위 유전자 라벨 추출 1,800회를 수행하면 15개 유전자 집합(호박색)이 150개 유전자 집합(군청색)보다 훨씬 넓은 정규화 전 ES 분포를 만들어 정규화 전의 똑같은 점수 ES = +0.50도 m = 15에서는 흔한 값이지만 m = 150에서는 극단적입니다. (b) 양의 ES는 양의 null ES 평균으로, 음의 ES는 음의 null ES 절댓값의 평균으로 나누면 두 null distribution이 공통 NES 축에 정렬되어 두 경로가 뚜렷이 구분됩니다(+1.44 대 +2.36).

전형적인 MSigDB 탐색은 Hallmark 경로 50개나 Reactome 및 Gene Ontology 용어 수천 개를 한꺼번에 검정하므로 개별 경로 p-value에는 검정 컬렉션 전체에 걸친 **위양성 발견율**(false discovery rate, FDR, 유의하다고 판정한 경로 중 거짓 발견 비율의 기댓값) 제어가 필요합니다. 이는 앞서 살펴본 개별 귀무가설의 위양성률(false-positive rate)과 구별되는 척도입니다. 고전적 Broad Institute GSEA는 검정된 모든 경로와 permutation에서 얻은 정규화 null 점수 NES\*를 부호별로 한데 모은 뒤 주어진 양의 기준 NES₀에서의 FDR을 관찰된 양의 경로 중 NES ≥ NES₀인 비율 대비 양의 null 점수 중 NES\* ≥ NES₀인 비율로 추정합니다([Subramanian et al. 2005](https://doi.org/10.1073/pnas.0506580102)). 반면 현대의 `fgsea`는 개별 경로 p-value를 정밀하게 계산한 뒤 검정된 모든 집합에 Benjamini–Hochberg 보정(`padj = p.adjust(pval, method = "BH")`)을 적용합니다(3장에서 Storey q-value와 함께 수식으로 자세히 다룹니다). 두 전략 모두 정확한 꼬리 p-value를 필요로 합니다. 강하게 enrichment된 경로 수십 개가 같은 permutation 하한에서 동순위를 이루면 순위를 매길 수도 FDR을 제대로 제어할 수도 없습니다.

---

## 고속 GSEA와 적응형 다단계 분할

약물 perturbation이 Hallmark 경로 15개를 강하게 활성화해 실제 유전자 라벨 permutation p-value가 10⁻⁶에서 10⁻¹⁸ 사이에 놓인다고 합시다. 경로당 무작위 추출 B = 1,000회로 단순 permutation test를 돌리면 곧바로 추정 가능한 p-value의 한계에 도달합니다. 1,000번의 무작위 보행 가운데 관찰된 enrichment score를 넘는 경우가 0번이어도 경험적 p-value(empirical p-value)의 하한이 1 / (B + 1) = 1 / 1,001 ≈ 10⁻³에 고정되기 때문입니다. 15개 경로가 모두 p ≈ 0.001에서 동순위를 이루어 상대적으로 약한 신호와 강력한 전사 프로그램을 구분할 수 없고 Reactome 용어 1,500개에 걸쳐 Benjamini–Hochberg 보정을 적용해도 경로들을 명확히 구분할 수 없습니다. 단순 몬테카를로(Monte Carlo) 반복으로 10⁻⁸까지 내려가려면 경로마다 수억 번의 전체 누적합 계산이 필요해 몇 시간에서 며칠이 걸립니다.

`fgsea` 패키지는 두 가지 서로 다른 알고리즘으로 실행 시간 병목과 10⁻³ 해상도 한계를 함께 해결합니다([Korotkevich et al. 2016](https://doi.org/10.1101/060012)). 첫째, `fgseaSimple`은 크기가 다른 유전자 집합 사이의 중복 표집을 없앱니다. 경로마다 독립적인 무작위 유전자 부분집합을 새로 뽑는 대신 가장 큰 경로 크기 K까지 무작위 permutation을 뽑아 하나의 무작위 배열에서 처음 1부터 m까지의 원소로 이루어진 부분 배열(prefix)을 크기 m인 모든 경로에서 동시에 재사용합니다. 누적 보행을 √K개 블록으로 나누고 각 블록의 상부 볼록 포락선(upper convex hull)을 유지함으로써 질의마다 선형보다 낮은 연산량(sub-linear work)으로 여러 집합 크기의 prefix 구간 최대 편차를 계산합니다. 이로써 Reactome 경로 700개에서 약 420초 걸리던 계산을 약 4초로 줄이는 약 100배의 속도 향상을 얻습니다.

둘째, 대규모 반복 표집에 의존하지 않고 매우 작은 꼬리 확률(tail probability)을 정밀하게 추정하기 위해 기본 엔진 `fgseaMultilevel`은 단순 표집을 **적응형 다단계 분할**(adaptive multilevel splitting)로 대체합니다. 직관적으로 조건 없는 단 한 번의 도약으로 극단적 enrichment score에 도달하려는 것은 해수면에서 높이 4,000미터 산 정상까지 한 걸음에 뛰어오르려는 것과 같아 거의 모든 시도가 실패합니다. 대신 다단계 분할은 등반로를 따라 일련의 베이스캠프를 세웁니다. 각 캠프에서 가장 높이 오른 등반가 절반이 살아남아 자신을 복제하고 그 캠프부터 더 높은 지대를 탐색하는 한편 각 고도 관문을 통과한 비율(1/2)을 기록합니다. 캠프별 조건부 생존 비율(conditional survival fraction)을 차례로 곱하면 캠프당 등반가 몇백 명만으로도 정상 도달 확률을 정확하게 추정할 수 있습니다.

`alserglab/fgsea` 구현에서 직접 확인되듯 `fgseaMultilevel`은 먼저 `nPermSimple = 1000`회의 단순 permutation 탐색으로 시작합니다(`denomProb = (modeFraction + 1) / (nPermSimple + 1)`을 기록하고 관측 ES와 부호가 같은 null ES가 10개 미만이어서 추정이 불안정한 경로(degenerate pathway)는 결측으로 표시). `sampleSize = 101`로부터 `floor(−log₂(pval) + 1)`개의 반감 단계(halving stage)에 걸친 trigamma 분산으로 해석적으로 계산한 기대 다단계 log₂ 오차가 단순 permutation의 베타 분포 기반 신뢰구간(Beta confidence interval, CI) 폭의 절반(half-width)보다 작아지면 `fgsea`가 다단계 분할로 전환합니다. 각 단계는 크기 m인 무작위 유전자 집합 `sampleSize = 101`개를 유지하고 순위가 51번째인 점수(정확한 표본 중앙값으로 단계당 조건부 생존 확률(conditional survival probability) 약 1/2, 따라서 i개 반감 단계를 거치면 꼬리 확률 P ≈ (1/2)ⁱ = 2⁻ⁱ 탐색)를 다음 기준 수준으로 삼습니다. 하위 50개 집합은 버리고 생존 집합을 복제한 뒤 ES가 현재 캠프 기준보다 높게 유지되는 유전자 교환(gene swap)만 수락하는 조건부 Metropolis–Hastings 단계로 각 생존 집합을 반복해서 갱신합니다. 반감 캠프 하나당 탐색 가능한 −log₁₀(p) 범위가 약 log₁₀(2) ≈ 0.301만큼 확장되므로 p = 10⁻⁹에 도달하는 데 단순 무작위 추출 100억 번 대신 캠프 약 30개만 필요합니다(**그림13-5a**). 극단적인 시그니처에서 계산이 끝없이 이어지지 않도록 `fgseaMultilevel`은 보고되는 p-value의 하한을 `eps = 1e-50`으로 둡니다(버전 1.19.2에서 기존 기본값 `1e-10`에서 갱신됐으며 `eps = 0`으로 설정하면 하한이 완전히 제거됩니다).

![단순 B = 1,000 하한을 넘어서는 fgseaMultilevel의 로그 꼬리 해상도와 중복 하위 경로 R_red 및 독립 경로 R_ind를 구분하는 collapsePathways 조건부 p-value를 나타낸 두 패널 그림](../assets/figures/ch13_fig05_fgsea_multilevel_collapse.png)

**그림 13-5. 적응형 다단계 분할은 단순 permutation의 하한보다 작은 p-value를 추정하고 조건부 검정(conditional testing)은 중복 유전자 집합을 축약합니다.** (a) B = 1,000인 단순 permutation은 −log₁₀(p) = 3.0에서 추정 해상도의 한계에 도달하지만(호박색 점선) 적응형 다단계 분할(`sampleSize = 101`)은 조건부 반감 단계(P ≈ 2⁻ⁱ, 군청 실선)를 거쳐 음영으로 표시한 희귀 사건의 꼬리 영역(rare-tail zone)까지 올라가 `eps = 10⁻⁵⁰` 수준의 매우 작은 p-value까지 추정할 수 있습니다. (b) 표 13-1의 상위 경로 P가 주어졌을 때 서로소 부분 배경 집합(disjoint sub-universes) U \ P와 P에서의 조건부 enrichment는 겹치는 하위 경로 `R_red`에서 p ≤ 0.05에 이르지 못하지만(바깥 p = 0.43, 안쪽 p = 0.067, 축약됨) 서로소 경로 `R_ind`는 U \ P에서 유의성을 유지합니다(p = 0.006, 유지됨).

<iframe src="../assets/animations/ch13-multilevel-splitting.html" title="적응형 다단계 분할에서 단계별 중앙값 기준을 오르는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![적응형 다단계 분할이 무작위 유전자 집합 101개를 단계별 중앙값 기준 너머로 전진시켜 희귀 꼬리 확률을 추정하는 과정](../assets/animations/ch13-multilevel-splitting.png)

</iframe>

극단적인 enrichment score를 넘기기 위해 조건 없는 permutation 수백만 개를 뽑는 대신 적응형 다단계 분할은 후보 유전자 집합 101개를 중앙값 기준을 따라 단계적으로 전진시킵니다. 각 캠프가 남은 꼬리 확률을 1/2로 줄이는 동안 조건부 유전자 교환이 분포의 더 극단적인 꼬리 영역을 탐색합니다.

### 중복되고 겹치는 경로 축약하기

`fgseaMultilevel`을 MSigDB `C2` Reactome이나 `C5` Gene Ontology에 대해 실행하면 통계적으로 매우 유의한 경로가 흔히 20–30개씩 검출됩니다. 이 경로들은 생물학적 이름이 다양해 보이지만 leading-edge 유전자를 비교해 보면 똑같은 핵심 유전자 20개가 서로 겹치는 상위, 하위, 형제 경로 15개의 점수를 모두 이끄는 경우가 많습니다. 단순히 p-value 순으로만 나열하면 같은 생물학적 해석이 반복되어 결과 그림이 복잡해지고 쌍별 자카드 유사도(Jaccard similarity)만으로 걸러내면 넓은 상위 용어 안에 우연히 포함된 실제로 독립적인 작은 경로까지 버릴 위험이 있습니다.

실제로 별개인 생물학적 신호와 다른 경로와 공유하는 유전자 때문에 중복 검출된 유의 경로(redundant shadow hits)를 구분하기 위해 `fgsea::collapsePathways`는 순위 목록 위에서 조건부 독립성(conditional independence)을 직접 검정합니다([Korotkevich et al. 2016](https://doi.org/10.1101/060012)). p-value 오름차순으로 정렬한 유의 경로들에서 시작해 알고리즘은 남은 가장 강한 경로 p를 독립 주요 경로로 채택하고 아직 배정되지 않은 나머지 모든 경로 q를 p에 조건부로 검정합니다. 이때 전체 유전자 배경 집합 U를 p의 유전자를 모두 뺀 차집합(u₁ = U \ p)과 p 안쪽 유전자만 모은 집합(u₂ = p)이라는 서로소 부분 배경 집합 둘로 분할합니다. 각 부분 배경 집합에서 q의 부호에 맞는 단측 `fgseaSimple` 검정(ES ≥ 0이면 `scoreType = "pos"`, ES < 0이면 `"neg"`, 기본값 `pval.threshold = 0.05` 및 `nperm = 10 / pval.threshold = 200`)을 따로 실행해 minPval(q) = min(U \ p에서의 pval, p에서의 pval)을 기록합니다.

이 이분할 구조는 두 번째 경로 q가 상위 경로 p로 설명되지 않는 새로운 정보를 담을 수 있는 두 가지 방식을 모두 포착합니다. q가 p 바깥에 강하게 enrichment된 유전자를 포함한다면 U \ p에서 유의성을 유지합니다. 반대로 q가 넓은 상위 경로 p 안에 속한 특화된 하위 경로이면서 그 구성원들이 p 자체의 최상단에 집중적으로 몰려 있다면 u₂ = p에서 유의성을 유지합니다. 두 검정 모두 p ≤ 0.05에 이르지 못할 때, 즉 min(U \ p에서의 pval, p에서의 pval) > 0.05일 때만 설정한 기준에서 q가 상위 경로 p와 구별되는 추가적인 enrichment 신호를 보이지 않는다고 판단해 `parentPathways[q] = p`에 기록합니다. 끝까지 남은 경로 가운데 상위 경로가 없는 것은 모두 `mainPathways`로 반환됩니다.

**표13-1**의 유전자 20개의 배경 집합으로 돌아오면 두 결과가 정확히 드러납니다(**그림13-5b**). 상위 경로 P = {G01, G02, G04, G05, G07, G14}가 이미 채택됐다고 합시다. P의 leading-edge 유전자 네 개에 P 바깥의 중립 유전자 G11 하나를 덧붙인 중복 집합 `R_red` = {G01, G02, G04, G05, G11}을 생각해 봅시다. U \ P(유전자 14개)로 제한하면 14개 중 6위에 놓인 단일 유전자 G11만 남고(정확한 조건부 단측 p = 0.4286), P(유전자 6개)로 제한하면 P 안에서 {G01, G02, G04, G05}를 검정합니다(정확한 단측 p = 0.0667). min(0.4286, 0.0667) = 0.0667이 0.05를 넘으므로 `R_red`는 상위 경로 P 아래로 축약됩니다. 반면 P와 겹치는 유전자가 하나도 없는 독립 다섯 유전자 경로 `R_ind` = {G03, G06, G08, G10, G12}는 U \ P로 제한했을 때 다섯 구성원 모두가 남은 14개 유전자의 상단 부근에 놓이므로(정확한 단측 p = 0.0060 ≤ 0.05) `R_ind`는 P와 나란히 독립적인 주요 경로로 유지됩니다.

---

## 순위 기반 enrichment 분석의 적용 범위와 한계

순위 기반 enrichment는 임의의 differential expression 임계값이 놓치는 작지만 일관된 경로 수준의 변화를 검출하며 고속 다단계 분할은 상위 경로들의 p-value가 같은 값에 묶이던 계산 한계를 없앱니다. 정확한 누적합 원리와 조건부 중복 축약을 갖추더라도 모든 GSEA 출력을 해석할 때는 네 가지 해석상의 한계를 고려해야 합니다.

첫째, permutation 방식이 검정하는 귀무가설과 독립적인 공여자들에 걸친 생물학적 재현성(biological replication across donors)을 구별해야 합니다. 사전 순위화한 `fgseaMultilevel` p-value 10⁻¹²는 고정된 단일 순위 목록의 한쪽 끝에 경로 유전자들이 무작위 독립 유전자 추출 대비 얼마나 강하게 몰려 있는지를 측정할 뿐 유전자 간 co-expression 상관관계(r > 0)나 differential expression 표를 만들기 전 단계에서 실험 조건과 교락된(confounded) 배치 효과(batch effect, 2장)로 생기는 위양성 증가를 없애지 못합니다. 반복 시료 수가 허용하는 경우에는 표현형 permutation GSEA나 CAMERA 같은 분산 팽창 보정 경쟁 검정([Wu & Smyth 2012](https://doi.org/10.1093/nar/gks461))과의 일치를 반드시 확인해야 합니다.

둘째, leading-edge 부분집합은 수치 점수를 이끈 유전자를 설명할 뿐 표현형의 원인이 된 유전자를 증명하지는 않습니다. 상위 핵심 조절인자(upstream master regulator)는 전사산물 양이 조금만 변하고 그 하위 표적(downstream target)들이 순위 목록 최상단을 차지하는 경우가 많습니다. 마찬가지로 벌크 조직(bulk tissue) 내부의 세포 유형 비율이 달라지면 세포 내재적 경로 활성화가 없어도 MSigDB C8의 세포 유형 표지자 집합이 두드러지게 enrichment됩니다.

셋째, 부호를 유지하는 기본 enrichment 점수 산정 방식(`scoreType = "std"`)은 구성원들이 주로 한 방향으로 움직이는 경로에 맞춰 설계되었습니다. 활성화된 양의 효과인자(positive effector)와 억제된 음의 되먹임 억제인자(negative feedback inhibitor)가 함께 들어 있는 경로에서는 순위 목록의 상단에서 올라간 누적합이 하단에서도 다시 올라가 서로 반대 방향의 신호가 상쇄되므로 실제 양방향 반응이 점수에서 약해지거나 사라질 수 있습니다. 이런 경우에는 경로를 발현 변화 방향에 따른 하위 집합으로 나누거나 통계량의 절댓값으로 유전자 순위를 다시 매긴 뒤 `scoreType = "pos"`로 검정해야 합니다. 이 옵션만 설정한다고 해서 부호 있는 통계량이 부호 없는 값으로 바뀌지는 않습니다.

넷째, 모든 경로 enrichment 분석 결과는 특정 시점의 기준 데이터베이스 스냅샷에 의존합니다. 정확한 순위 지표, 동순위 처리 규칙, MSigDB 배포판과 컬렉션(`msigdbr` 버전), `minSize`와 `maxSize` 한계, permutation 방식, `eps` 하한, `collapsePathways` 임계값을 모두 보고해야 다른 연구실이 보고된 모든 NES와 보정 p-value를 검증하고 재현할 수 있습니다. 임의의 임계값 없이 연속 순위로 큐레이션된 경로 전반의 약한 신호를 모으는 방법을 살펴보았으므로 14장과 15장에서는 미리 정의된 유전자 집합에서 상호작용 및 co-expression 네트워크로 시야를 넓혀 연결된 유전자 무리가 우연의 산물이 아니라 실제 community나 가중 모듈(weighted module)을 이루는지 따져 봅니다.
