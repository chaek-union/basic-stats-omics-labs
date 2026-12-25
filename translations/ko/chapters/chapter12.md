# 12장. 유전자 집합 over-representation analysis(ORA), 배경 유전자 집합 설정과 enrichment 히트맵

인간 대뇌피질 신경세포(cortical neuron)로 수행한 벌크 RNA 시퀀싱(bulk RNA sequencing) 실험에서 약물 처리 뒤 differential expression을 보인 단백질 코딩 유전자(protein-coding gene) 200개가 검출됐습니다. 이 200개 가운데 24개는 신경세포 돌기(neuronal projection)와 관련된 유전자 1,200개로 구성된 포괄적인 유전자 집합(gene set)에 속합니다. 분석가가 인간 genome의 단백질 코딩 유전자 20,000개를 배경으로 표준 enrichment 도구를 실행하면 이 신경세포 유전자 집합은 매우 유의한 p-value 9.44 × 10⁻⁴와 두 배의 enrichment를 보입니다. 그러나 똑같은 differentially expressed gene(DEG) 200개를 대뇌피질 신경세포에서 실제로 발현되는 유전자 10,000개를 배경으로 검정하면 fold enrichment는 정확히 1.00으로 떨어지고 p-value는 0.533으로 올라갑니다. 실험도 DEG 목록도 경로(pathway)도 전혀 바뀌지 않았습니다. 바뀐 것은 목록에 오를 수 있다고 본 유전자의 범위뿐입니다.

DESeq2(2장) 같은 differential expression 파이프라인은 측정된 유전자마다 연속적인 fold change와 보정 p-value(adjusted p-value)를 부여합니다. 처리에 반응한 유전자들이 어떤 생물학적 과정에 특히 많이 속하는지 알아보기 위해 분석가는 흔히 명확한 유의성 임계값(hard cutoff)을 적용합니다. 예를 들어 위양성 발견율(false discovery rate, FDR) 0.05 미만, 로그 배수 변화량(log₂ fold change) 절댓값 1 초과라는 기준을 적용해 유전자를 선택 여부에 따라 이분하면 genome 전체의 연속적인 결과표가 유전자 K개의 후보 목록으로 바뀝니다. 유전자 N개로 이뤄진 배경 유전자 집합(background universe, 이하 배경 집합)을 기준으로, 미리 정한 유전자 M개짜리 경로에 후보 유전자(k개)가 우연히 기대되는 것보다 많이 들어 있는지 검정하는 방법을 **over-representation analysis**(ORA)라고 합니다.

임계값을 적용하면 유전자 상태(선택됨 또는 선택되지 않음)와 경로 소속 여부(pathway membership, 경로 안 또는 경로 밖)가 모두 이진 레이블(binary label)로 바뀌므로 모든 ORA 검정은 2×2 분할표(contingency table) 하나로 나타낼 수 있습니다. 이러한 단순함 덕분에 ORA는 빠르고 이해하기 쉽습니다. 그러나 분석 결과가 실제 생물학적 변화를 반영하는지, 아니면 조직 특이적 유전자 발현에서 비롯된 가짜 신호를 반영하는지는 세 가지 분석 결정에 달려 있습니다. 배경 집합을 어떻게 정의하는지, 전문가가 선별하고 검증한 큐레이션(curation) 카탈로그와 사용자 정의 카탈로그 중 어떤 유전자 집합 카탈로그를 쓰는지, 그리고 결과를 이끄는 소수의 핵심 유전자(leading gene)를 중복해서 세지 않으면서 서로 겹치는 enrichment 항목(enriched terms)을 어떻게 시각적으로 요약하는지입니다.

---

## Hypergeometric distribution과 단측 Fisher exact test

작은 genome에서 측정한 모든 유전자를 대표하는 구슬 N = 20개가 든 항아리를 떠올려 봅시다. 그중 다섯 개(M = 5)는 시냅스전 신호전달 경로(presynaptic signaling pathway)에 속해 파란색으로 칠해져 있고 나머지 열다섯 개(N − M = 15)는 흰색입니다. 이제 눈을 가리고 항아리에 손을 넣어 구슬 K = 4개를 되돌려 넣지 않고 뽑아 봅시다. 이는 경로 소속 여부가 처리 반응과 무관하다는 **귀무가설**(null hypothesis) 아래 순전히 무작위로 뽑힌 네 개 유전자의 DEG 목록(differential expression list)을 모형화한 것입니다. 각 유전자는 목록에 최대 한 번만 나올 수 있으므로 뽑힌 파란 구슬의 개수 X는 유한 모집단(finite population)에서 비복원 추출(sampling without replacement)할 때의 정확한 확률 법칙인 **hypergeometric distribution**을 따릅니다.

동일한 확률을 갖는 네 개 유전자 조합을 모두 세면 선택된 K개 유전자 가운데 정확히 x개의 경로 유전자를 관찰할 확률을 얻습니다.

P(X = x) = C(M, x) × C(N − M, K − x) / C(N, K),

여기서 C(a, b) = a! / (b! (a − b)!)는 a개 항목 가운데 순서 없이 b개를 고르는 경우의 수로, 분자의 C(M, x)는 경로 유전자 M개 중 x개를 뽑는 경우의 수이고 C(N − M, K − x)는 비경로 유전자 N − M개 중 나머지 K − x개를 뽑는 경우의 수이며 분모의 C(N, K)는 전체 N개에서 K개를 뽑는 모든 경우의 수입니다. 유전자 20개짜리 항아리에서는 C(20, 4) = 4,845가지의 네 개 유전자 목록이 가능합니다. 관찰된 후보 목록에 경로 유전자가 k = 3개 들어 있다고 합시다. 그러면 선택된 유전자 1개는 경로 밖에 놓이고 경로 유전자 2개는 선택되지 않으며 14개 유전자는 어느 쪽에도 속하지 않아 **그림12-1a**의 2×2 분할표 네 칸이 모두 채워집니다. 정확히 C(5, 3) × C(15, 1) = 10 × 15 = 150가지 추출이 x = 3을 만들며(확률 150 / 4,845 = 0.03096), C(5, 4) × C(15, 0) = 5 × 1 = 5가지 추출이 x = 4를 만듭니다(확률 5 / 4,845 = 0.00103).

Enrichment **p-value**는 귀무가설 아래 배경 집합에서 K개 유전자를 무작위로 뽑았을 때 경로 유전자를 k개 이상 관찰할 확률입니다. 관찰된 개수 k부터 가능한 최댓값 min(M, K), 곧 경로 크기 M과 후보 수 K 중 작은 값까지의 확률을 모두 더해 구합니다. 여기서는 P(X ≥ 3) = P(X = 3) + P(X = 4) = (150 + 5) / 4,845 = 155 / 4,845 = 0.03199입니다(**그림12-1b**). 고정된 행 합계(선택된 유전자 K개, 선택되지 않은 유전자 N − K개)와 고정된 열 합계(경로 유전자 M개, 비경로 유전자 N − M개)를 조건으로 두면 이 hypergeometric distribution의 우측 꼬리(upper tail) 확률 합은 2×2 분할표에서 양의 연관성(positive association)을 검정하는 단측 **Fisher exact test**와 대수적으로 완전히 같습니다.

R과 `enrichit` C++ 백엔드(`clusterProfiler` 4.0이 사용, [Wu et al. 2021](https://doi.org/10.1016/j.xinn.2021.100141), [Xu et al. 2024](https://doi.org/10.1038/s41596-024-01020-z))에서는 이 정확한 우측 꼬리 확률 합을 `phyper(k − 1, M, N − M, K, lower.tail = FALSE)`로 계산합니다. `k − 1`을 `k` 대신 전달하는 것이 필수입니다. `phyper(q, ..., lower.tail = FALSE)`가 엄격한 부등호 확률 P(X > q)를 계산하기 때문입니다. 따라서 q = k − 1로 두어야 P(X > k − 1) = P(X ≥ k)를 구할 수 있습니다. 실수로 `k`를 넣으면 관찰된 개수 P(X = k) 자체가 빠져 유전자 스무 개 예시의 p-value가 0.03199에서 0.00103으로 잘못 줄어듭니다.

![유전자 스무 개를 네 칸으로 나눈 2×2 분할표와 이산 hypergeometric distribution의 우측 꼬리](../assets/figures/ch12_fig01_hypergeometric_ora.png)

**그림 12-1. Over-representation analysis는 임계값을 적용한 유전자 목록을 2×2 분할표와 이산 hypergeometric distribution의 우측 꼬리에 대응시킵니다.** (a) 측정된 유전자 N = 20개를 경로 소속 여부(M = 5)와 선택 여부(K = 4)에 따라 교차 분류했습니다. 두 집단에 함께 속하는 중첩 유전자는 k = 3개이며 네 칸의 개수는 (3, 1, 2, 14)입니다. (b) 중첩 유전자 수 X = 0부터 4까지의 전체 hypergeometric 확률질량함수(probability mass function, PMF)입니다. 음영으로 표시한 우측 꼬리 X ≥ 3에서 P(X = 3) = 0.03096과 P(X = 4) = 0.00103을 더하면 단측 Fisher exact test의 p = 0.03199가 나옵니다.

<iframe src="../assets/animations/ch12-ora-urn-tail.html" title="비복원 추출로 유전자 네 개를 뽑고 hypergeometric distribution의 우측 꼬리를 칠하는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![경로 유전자 다섯 개가 포함된 스무 개 배경 유전자에서 네 개를 차례로 비복원 추출하며 2×2 분할표 개수를 갱신하고 hypergeometric 막대그래프에서 X가 3 이상인 구간을 음영으로 표시한 그림](../assets/animations/ch12-ora-urn-tail.png)

</iframe>

경로 유전자 다섯 개를 포함한 배경 유전자 스무 개에서 유전자 네 개가 하나씩 비복원 추출되어 후보 목록에 들어옵니다. 경로 유전자가 세 개 뽑히면 2×2 분할표(3, 1, 2, 14)가 채워지고 음영으로 표시한 우측 꼬리 X ≥ 3이 구분되며 그 확률의 합은 0.0320입니다.

### GeneRatio, BgRatio, Fold Enrichment와 Odds Ratio

작은 p-value 하나만으로는 무작위 추출에서 이런 중첩이 드물다는 사실만 알 수 있을 뿐 생물학적 enrichment가 얼마나 큰지는 알 수 없습니다. 따라서 `clusterProfiler`와 `enrichit`([Wu et al. 2021](https://doi.org/10.1016/j.xinn.2021.100141))가 반환하는 표를 비롯한 현대의 ORA 결과표는 모든 p-value 옆에 네 개의 개수(k, K, M, N)로 직접 계산한 네 가지 상보적 효과 크기(effect size) 비율을 함께 제시합니다.

**Gene ratio**(`GeneRatio`로 표시됨)는 k / K로, 분석할 후보 유전자 목록 가운데 검정한 유전자 집합에 속하는 비율입니다. **배경 비율**(background ratio, `BgRatio`)은 M / N으로, 전체 배경 집합 가운데 같은 유전자 집합에 속하는 비율입니다. 후보 목록에서 관찰된 비율을 배경 비율로 나누면 **fold enrichment**가 됩니다.

FoldEnrichment = (k / K) / (M / N) = k / (K × M / N).

분모 K × (M / N)은 무작위 표집(random sampling)에서 기대되는 중첩 유전자 수이므로 fold enrichment는 관찰값 / 기댓값(expected value)과 같습니다. Fold enrichment가 1.00이면 후보 목록에 든 경로 유전자의 비율이 배경 비율과 정확히 같다는 뜻입니다. Fold enrichment가 10.0이면 경로 유전자가 배경 집합보다 후보 목록에서 열 배 더 높은 비율로 나타난다는 뜻입니다.

Fold enrichment와 함께 두 가지 요약 지표가 자주 제시됩니다. Rich factor(`RichFactor = k / M`)는 경로 전체 유전자 가운데 DEG 목록과 겹치는 비율입니다. 이 지표는 20개 유전자 경로에서 16개가 변한 경우(rich factor 0.80)와 500개 유전자 경로에서 16개가 변한 경우(rich factor 0.032)를 구분하는 데 유용합니다. **Odds ratio**는 후보 유전자가 해당 경로에 속할 오즈(odds)를 후보로 선택되지 않은 유전자가 해당 경로에 속할 오즈로 나눈 비율입니다.

OddsRatio = (k × (N − M − K + k)) / ((K − k) × (M − k)).

여기서 k는 경로 안이면서 후보인 유전자 수, N − M − K + k는 경로와 후보 목록 어느 쪽에도 속하지 않는 유전자 수, K − k는 경로 밖의 후보 유전자 수, M − k는 후보에서 빠진 경로 유전자 수입니다. 경로 비율 M / N과 후보 비율 K / N이 모두 작을 때 odds ratio는 fold enrichment와 거의 같습니다. 둘 중 하나라도 커지면 odds ratio는 나머지 유전자 집단이 그만큼 줄어드는 효과까지 반영하므로 fold enrichment보다 더 가파르게 커집니다. 대뇌피질 신경세포 예시에서 DEG K = 200개, 중첩 유전자 k = 24개, 시냅스전 소포(presynaptic vesicle) 유전자 M = 120개, 뇌 발현 유전자 N = 10,000개일 때 GeneRatio는 24 / 200 = 0.120이고 BgRatio는 120 / 10,000 = 0.012이며 기대 중첩은 2.4개, FoldEnrichment는 10.0, RichFactor는 24 / 120 = 0.200, OddsRatio는 (24 × 9,704) / (176 × 96) = 13.78입니다.

ORA는 수백 개에서 수천 개의 유전자 집합을 동시에 검정하므로 보정 전 hypergeometric p-value에 다중가설검정 보정(multiple testing correction)을 적용해야 합니다. 대개 Benjamini–Hochberg **위양성 발견율**(FDR)이나 Storey q-value를 사용합니다(3장에서 자세히 설명했습니다). `enrichit` 소스 코드(`R/ora_gson.R`, `clusterProfiler`의 기반)에서 확인된 중요한 구현 세부 사항이 하나 있습니다. 이 패키지는 `p.adjust(method = "BH")`를 실행하기 전에 `Count > 0`인 유전자 집합(후보 유전자와 1개 이상 겹치는 집합)만 남기므로 겹치는 유전자가 하나도 없는 집합은 보정 대상 가설의 수에 들어가지 않습니다. 이 관행 때문에 짧은 유전자 목록으로 큰 온톨로지(ontology)를 검정하면 보정 p-value가 전체 카탈로그를 기준으로 보정할 때보다 약간 작아집니다. 그러므로 ORA 결과를 보고하는 분석가는 정확한 카탈로그 크기와 최소 및 최대 집합 크기 필터(기본값 `minGSSize = 10`, `maxGSSize = 500`)를 모두 기록해야 합니다.

---

## 배경 집합이 enrichment 결과를 좌우하는 이유

**배경 집합**(background universe)은 실험 결과가 달라졌더라면 후보 목록에 들어올 현실적인 기회가 있었던 유전자들의 정확한 명단이라고 생각할 수 있습니다. 대뇌피질 신경세포의 벌크 RNA-seq 실험에서는 단백질 코딩 유전자 약 10,000개가 최소 발현 필터를 통과해 DESeq2 검정에 들어갑니다. 나머지 단백질 코딩 유전자 10,000개(후각 수용체, 간 사이토크롬 효소, 고환 특이 구조 단백질, 발현이 억제된 발달 관련 인자 등)는 read count가 거의 0이어서 differential expression으로 판정될 가능성이 아예 없었습니다. 뇌에서 발현되지 않는 유전자 10,000개를 hypergeometric 분모 N에 포함하면 뇌에서 발현되는 모든 경로의 BgRatio = M / N이 인위적으로 절반으로 줄어들어 신경세포 발현 유전자 200개를 완전히 무작위로 뽑아도 enrichment가 강한 것처럼 보입니다.

**표12-1**은 후보 목록과의 중첩이 똑같은(대뇌피질 신경세포 DEG K = 200개 중 k = 24개, GeneRatio = 0.120) 두 경로를 나란히 놓고 조직 발현이 만드는 이 함정을 수치로 보여 줍니다. 집합 A는 모두 대뇌피질 신경세포에서 발현되는 M = 1,200개 유전자로 이뤄진 광범위한 신경세포 발현 기준 유전자 집합입니다. 인간 단백질 코딩 유전자 전체(N = 20,000)를 배경으로 삼으면 집합 A의 배경 비율은 1,200 / 20,000 = 0.060(기대 중첩 12.0개)에 불과해 fold enrichment가 2.00으로, odds ratio가 2.16으로 부풀고 hypergeometric p = 9.44 × 10⁻⁴가 나옵니다. 배경 집합을 발현된 대뇌피질 신경세포 유전자 N = 10,000개로 제한하면 BgRatio가 1,200 / 10,000 = 0.120으로 두 배가 되어 GeneRatio와 정확히 일치합니다. 그 결과 기대 중첩은 24.0개로 올라가고 fold enrichment는 1.00으로, odds ratio도 1.00으로 떨어지며 p는 0.533으로 올라갑니다. 집합 A에서는 약물 처리에 특이적인 enrichment가 나타나지 않았으며 전체 genome 배경에서의 신호는 단지 뇌세포가 뇌 유전자를 발현한다는 사실을 반영했을 뿐입니다.

반면 신경세포에서 발현되는 M = 120개 유전자로 구성된 특이적인 시냅스전 소포 순환 경로(presynaptic vesicle-cycle pathway)인 집합 B는 전혀 다른 결과를 보입니다. 전체 genome(N = 20,000)에서 뇌 발현 배경 집합(N = 10,000)으로 바꾸면 fold enrichment가 절반으로 줄고(20.0에서 10.0으로) p가 1.16 × 10⁻²⁴에서 8.60 × 10⁻¹⁸로 올라가지만 관찰된 중첩 유전자 24개는 여전히 뇌 발현 유전자를 배경으로 계산한 기댓값 2.4개의 10배입니다(**그림12-2**). 배경을 올바르게 설정해도 진정한 생물학적 발견은 지워지지 않습니다. 오히려 perturbation에 특이적인 실제 enrichment를 그 조직 고유의 유전자 발현 특성에서 비롯된 배경 신호와 구분할 수 있습니다.

**표 12-1. 배경 집합을 바꾸면 조직 편향 위양성(false positive)은 사라지고 실제 경로 enrichment는 유지됩니다.**

| 경로와 배경 집합 | 중첩 (k / K) | 배경 (M / N) | GeneRatio | BgRatio | 기댓값 | FoldEnrichment | OddsRatio | 단측 p-value |
|---|---|---|---|---|---|---|---|---|
| 광범위 신경세포 집합 (전체 genome) | 24 / 200 | 1,200 / 20,000 | 0.120 | 0.060 | 12.0 | 2.00 | 2.16 | 9.44 × 10⁻⁴ |
| 광범위 신경세포 집합 (뇌 발현) | 24 / 200 | 1,200 / 10,000 | 0.120 | 0.120 | 24.0 | 1.00 | 1.00 | 0.533 |
| 시냅스전 소포 (전체 genome) | 24 / 200 | 120 / 20,000 | 0.120 | 0.006 | 1.2 | 20.00 | 27.99 | 1.16 × 10⁻²⁴ |
| 시냅스전 소포 (뇌 발현, 지정 배경 강제 적용) | 24 / 200 | 120 / 10,000 | 0.120 | 0.012 | 2.4 | 10.00 | 13.78 | 8.60 × 10⁻¹⁸ |
| 시냅스전 소포 (SynGO 주석 한정) | 24 / 35 | 120 / 1,050 | 0.686 | 0.114 | 4.0 | 6.00 | 20.89 | 4.02 × 10⁻¹⁶ |

소프트웨어 기본값은 덜 알려졌지만 중요한 두 번째 배경 집합 함정을 낳습니다. `clusterProfiler`(`enricher`, `enrichGO`)와 `enrichit` 백엔드(`ora_gson.R`)에서 `universe = NULL`로 두면 배경은 전체 genome이 아니라 검정에 쓴 주석 데이터베이스(annotation database)에 들어 있는, 중복을 제외한 유전자(`unique(TERM2GENE[, 2])`)로 설정됩니다. 분석가가 뇌 발현 유전자 10,000개를 `universe` 벡터로 직접 지정해도 `enrichit`은 기본적으로 그 벡터와 주석 데이터베이스 유전자의 교집합을 배경으로 씁니다(`extID <- intersect(extID, universe)`). 단 `options(enrichment_force_universe = TRUE)`를 설정하면 지정한 벡터를 그대로 씁니다. **표12-1**의 마지막 행은 SynGO 같은 전문 데이터베이스를 쓸 때 이 동작이 어떤 결과를 내는지 보여 줍니다. 뇌 발현 유전자 10,000개 가운데 1,050개만 SynGO 주석을 갖고 DEG 200개 중 35개만 SynGO에 속할 때 배경을 주석이 있는 유전자로 좁히면 생물학적 질문이 달라집니다. "모든 뇌 발현 DEG 가운데 시냅스전 소포 유전자의 enrichment가 있는가?"(GeneRatio = 0.120, FoldEnrichment = 10.0)라는 질문이 "이미 시냅스와 관련된 DEG 가운데 다른 시냅스 구획에 비해 시냅스전 소포 유전자의 enrichment가 있는가?"(GeneRatio = 24 / 35 = 0.686, FoldEnrichment = 6.0)로 바뀌는 것입니다. 두 질문 모두 타당하지만 둘을 혼동하면 분모와 생물학적 주장을 모두 잘못 진술하게 됩니다.

![배경 집합 크기 N에 따른 ORA 유의성과 배경 비율의 민감도](../assets/figures/ch12_fig02_universe_shift.png)

**그림 12-2. 배경 집합 크기는 조직 발현 유전자 집합의 fold enrichment와 p-value를 모두 결정합니다.** (a) 대뇌피질 신경세포 DEG K = 200개 중 중첩 유전자 k = 24개일 때 배경 크기 N을 4,000개에서 20,000개까지 변화시키며 hypergeometric 검정으로 계산한 −log₁₀(p) 곡선입니다. 뇌 발현 유전자 N = 10,000개를 배경으로 삼으면 광범위 신경세포 집합(M = 1,200)은 점선으로 표시한 p = 0.05 기준보다 훨씬 아래에 있지만(FoldEnrichment = 1.00, p = 0.533) 특이적인 시냅스전 소포 집합(M = 120)은 여전히 −log₁₀(p) = 17.1에 이릅니다. (b) 광범위 집합은 전체 genome과 뇌 발현 배경에서, 소포 집합은 뇌 발현과 SynGO 주석 한정 배경에서 GeneRatio와 BgRatio를 직접 비교한 결과입니다. GeneRatio는 앞의 세 비교에서 0.120이고 SynGO 주석 한정 배경에서는 0.686입니다.

<iframe src="../assets/animations/ch12-universe-shrink.html" title="배경 집합을 전체 genome에서 뇌 발현 유전자로 축소하는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![뇌에서 발현되지 않는 유전자 만 개를 제거해 N을 20,000에서 10,000으로 줄이면 광범위 신경세포 유전자의 BgRatio가 두 배로 커져 FoldEnrichment가 2.0에서 1.0으로 떨어지는 반면 시냅스전 소포 enrichment는 유지되는 과정](../assets/animations/ch12-universe-shrink.png)

</iframe>

뇌에서 발현되지 않는 유전자 10,000개를 제외하면 DEG 200개는 그대로 둔 채 배경 집합 N이 20,000에서 10,000으로 줄어듭니다. 광범위 신경세포 배경 비율이 0.060에서 0.120으로 두 배 커지면서 그 enrichment는 사라지지만(FoldEnrichment 1.00, p = 0.533) 시냅스전 소포 유전자는 여전히 열 배의 enrichment를 유지합니다.

---

## 전문가가 큐레이션한 분야 특화 온톨로지와 SynGO

ORA의 통계적 정확도는 hypergeometric 공식만큼이나 유전자 집합 카탈로그의 품질에 달려 있습니다. 범용 Gene Ontology(GO) 데이터베이스는 수십 종의 생물에서 얻은 주석과 자동 계산 파이프라인이 만든 주석을 한데 모읍니다. 직접적인 실험 확인 없이 서열 상동성(sequence homology)만으로 추론한 전산 추론 기반 주석(electronic annotation)이 그 예입니다. 포유류 뇌 같은 특수 조직에서는 범용 GO 카탈로그가 상반된 두 가지 결함을 자주 보입니다. "신경계 발달"이나 "시냅스" 같은 상위 항목에는 기능적으로 세분되지 않은 유전자 수천 개가 포괄적으로 주석되어 있어 세부 기능을 구분하기 어려운 한편 미세한 시냅스 세부 구획은 주석이 드물거나 일관성이 떨어집니다.

신경과학에서 이러한 한계를 극복하기 위해 국제 시냅스 연구실 열다섯 곳이 Gene Ontology Consortium과 협력해 분야 특화 온톨로지(domain ontology)인 **SynGO**(Synaptic Gene Ontologies, 버전 1.0)를 구축했습니다([Koopmans et al. 2019](https://doi.org/10.1016/j.neuron.2019.05.002)). 시냅스 분야 전문가들은 전문가 검토 없이 자동으로 전이된 주석(automated annotation transfer)을 단순 수집하는 대신 중복을 제외한 인간 시냅스 관련 유전자 1,112개에 대해 주석 2,922건을 수작업으로 큐레이션했습니다. 이를 세포 구성 요소(Cellular Component, CC) 용어 142개와 생물학적 과정(Biological Process, BP) 용어 256개로 이뤄진 전용 계층 구조에 배치했습니다. CC 용어는 시냅스전 활성대(presynaptic active zone), 시냅스 소포막(synaptic vesicle membrane), 시냅스후 치밀질(postsynaptic density, PSD), 시냅스 틈(synaptic cleft) 같은 구획을 구분하고 BP 용어는 시냅스 소포의 세포외배출(synaptic vesicle exocytosis), 신경전달물질 재흡수(neurotransmitter reuptake), 시냅스에서 일어나는 단백질 번역(synaptic translation) 같은 과정을 다룹니다(**그림12-3a**).

모든 SynGO 주석에는 Evidence and Conclusion Ontology(ECO)에 따라 세 가지 차원으로 정리한 근거의 출처 정보(provenance)가 붙어 있어 각 주장을 원천 PubMed 논문, 실험 분석법(예: 면역전자현미경법(immunoelectron microscopy) 또는 직접적 기능 perturbation), 출판된 그림과 패널까지 추적할 수 있습니다. 통계적 관점에서도 마찬가지로 중요한 점은 SynGO 포털이 전체 genome 대신 조직에 맞춘 뇌 발현 배경 집합을 명시적으로 기본 설정하고 권장한다는 것입니다. 신경정신질환의 genome-wide association study(GWAS) locus와 자폐 신생 변이(de novo variant) 코호트에서 평가했을 때 SynGO는 기존의 범용 GO 시냅스 용어보다 훨씬 높은 생물학적 특이성(biological specificity)과 statistical power를 달성했습니다([Koopmans et al. 2019](https://doi.org/10.1016/j.neuron.2019.05.002)).

최근 세포 신경생물학 연구들은 SynGO와 발현 유전자 배경의 결합이 실제 분석에서 어떻게 작동하는지 잘 보여 줍니다. 케타민을 처리한 인간 유도만능줄기세포(induced pluripotent stem cell, iPSC) 유래 신경세포의 전사체 분석(transcriptomic analysis)에서는 배경을 뇌 발현 유전자로 명시했을 때 단백질 코딩 DEG 225개 중 15개가 큐레이션된 SynGO 항목에 대응됐고 그중 14개는 발현이 감소한 유전자(down-regulated)였습니다. 신경세포의 일반적 특성을 나타내는 포괄적 용어의 enrichment를 부풀리지 않으면서도 일관된 시냅스전 및 시냅스후 재구성(presynaptic and postsynaptic remodeling)을 짚어 낸 것입니다([Pagano et al. 2026](https://doi.org/10.1038/s41398-026-04525-1)). **그림12-3b**는 이 책의 대뇌피질 신경세포 자료에서 SynGO 용어 다섯 개와 광범위 GO 용어 하나로 바로 이 대조를 보여 줍니다. 전체 genome 배경을 뇌 발현 배경으로 바꾸면 광범위 신경세포 돌기 용어의 허위 신호(artifact)는 사라지지만(FDR = 0.533) 큐레이션된 시냅스전 및 시냅스후 SynGO enrichment 다섯 개는 모두 유지됩니다(FDR 4.3 × 10⁻⁴부터 5.2 × 10⁻¹⁷까지).

![SynGO 큐레이션 구획 계층 구조와 뇌 발현 배경 대비 전체 genome 배경 enrichment 비교](../assets/figures/ch12_fig03_syngo_hierarchy.png)

**그림 12-3. 큐레이션된 분야 특화 온톨로지는 세밀한 구획 분류를 원천 실험 근거 및 조직 맞춤형 배경과 결합합니다.** (a) 큐레이션된 시냅스 유전자 1,112개와 근거가 추적되는 주석 2,922건을 세포 구성 요소(CC) 142개와 생물학적 과정(BP) 256개 용어에 걸쳐 배치하고 원천 PubMed ID, 그림, 패널로 이어지는 3D ECO 연결을 갖춘 SynGO 1.0 계층 구조입니다. (b) 전체 genome(N = 20,000) 배경과 뇌 발현(N = 10,000) 배경에서 큐레이션된 SynGO 용어 다섯 개와 광범위 GO 용어 하나의 Benjamini–Hochberg 보정 −log₁₀(FDR) 비교입니다. 시냅스 구획 다섯 개는 모두 유의하게 남는 반면 광범위 신경세포 용어는 점선 FDR = 0.05 아래로 떨어집니다.

### 사용자 정의 유전자 목록, TERM2GENE과 GMT 형식

표준 온톨로지로는 연구실이 검증하려는 모든 생물학적 가설을 다룰 수 없습니다. 신경유전학 연구팀은 대뇌피질 오가노이드(cortical organoid)의 DEG가 Simons Foundation Autism Research Initiative(SFARI)의 신뢰도가 높은 자폐 위험 유전자, 이온 채널 하위 계열(ion-channel subfamily), 영장류에서 진화가 가속된 조절 요소의 표적(primate-accelerated regulatory target), 약물 표적이 될 수 있는 G 단백질 결합 수용체(G protein-coupled receptor, GPCR) 패널과 겹치는지 묻고 싶을 수 있습니다. 사용자 정의 유전자 집합에 ORA를 수행할 때도 집합 정의의 형식을 깔끔하게 맞추고 배경 집합을 올바르게 설정한다면 완전히 동일한 hypergeometric 계산을 사용합니다.

`clusterProfiler`와 `enrichit` 생태계에서 사용자 정의 유전자 집합은 `enricher()`에 입력되며 이때 관례적으로 `TERM2GENE`이라 부르는 두 열짜리 표를 사용합니다([Wu et al. 2021](https://doi.org/10.1016/j.xinn.2021.100141), [Xu et al. 2024](https://doi.org/10.1038/s41596-024-01020-z)). `clusterProfiler/R/enricher.R`에서 직접 확인되듯 이 함수는 열을 엄격히 위치에 따라 배정합니다. 즉 1열은 유전자 집합 식별자(gene-set identifier, `gsid`)로, 2열은 구성 유전자 식별자(gene identifier, `gene`)로 강제 변환하며 집합과 유전자의 소속 쌍마다 한 행을 둡니다. 선택적인 두 번째 두 열짜리 표(`TERM2NAME`, 열 이름 `gsid`와 `name`)는 사람이 읽을 수 있는 경로 설명을 제공합니다. 이 표를 생략하면 각 집합은 식별자를 그대로 이름으로 유지합니다.

여러 소프트웨어 플랫폼(GSEA, MSigDB, `clusterProfiler::read.gmt()`, 파이썬 enrichment 파이프라인 등) 사이에서 사용자 정의 유전자 집합은 **GMT 형식**(GMT format, Gene Matrix Transposed)으로 교환됩니다. GMT 파일은 각 행이 하나의 유전자 집합을 정의하는 단순한 탭 구분 텍스트 파일입니다. 1열에는 고유한 유전자 집합 이름을, 2열에는 짧은 설명이나 출처 URL을, 3열부터는 탭으로 구분된 모든 구성 유전자 식별자를 나열합니다. 경로마다 포함된 유전자 수가 다르므로 GMT의 각 행 길이는 자연히 들쭉날쭉하며 `read.gmt()`는 이를 집합과 유전자의 쌍마다 한 행을 둔 long format의 두 열짜리 `TERM2GENE` 데이터 프레임(data frame)으로 곧바로 풀어냅니다.

사용자 정의 ORA 분석은 수학적 오류보다 식별자와 데이터 형식을 관리하면서 생기는 다음 세 가지 평범한 실수 때문에 더 자주 잘못됩니다. 첫째, 유전자 식별자 체계(gene identifier namespace)를 섞어 쓰는 실수입니다. 예를 들어 후보 목록에는 Ensembl ID(`ENSG00000106089`)를 넣고 GMT 파일에는 HGNC 유전자 기호(gene symbol, `STX1A`)나 Entrez ID(`6804`)를 쓰거나 GENCODE 버전 사이의 구식 별칭 기호를 섞으면 중첩 유전자 수 k가 경고 없이 0에 가깝게 줄어듭니다. 둘째, 유전자 3–5개짜리 아주 작은 목록이나 2,000개짜리 거대한 목록을 검정하면 기본 크기 필터(`minGSSize = 10`, `maxGSSize = 500`, `enricher()` 기준)에 걸려 의도적으로 한계를 조정하지 않는 한 경고 없이 결과표에서 사라집니다. 셋째, `universe`를 생략한 채 `enricher()`를 작은 사용자 정의 `TERM2GENE`(예: 중복을 제외하면 유전자가 모두 400개뿐인 연구실 패널 다섯 개)에 호출하면 hypergeometric 분모 N이 그 400개 유전자로만 국한되고 그 400개 밖의 후보 DEG는 모두 탈락합니다. RNA-seq이나 exome 전체를 대상으로 한 탐색(exome-wide scan) 결과로 사용자 정의 패널을 검정할 때는 발현되거나 시퀀싱된 전체 배경 벡터를 제공하고 주석되지 않은 배경 유전자를 N에 남기기 위해 `options(enrichment_force_universe = TRUE)`가 필요한지 명시적으로 결정해야 합니다.

---

## MSigDB 컬렉션과 Hallmark 정제 과정

연구가 단일 장기나 SynGO 같은 전문 데이터베이스를 넘어 확장될 때 가장 널리 쓰이는 범용 기준 카탈로그는 Molecular Signatures Database(MSigDB)입니다. 초기 버전의 MSigDB는 발표된 수천 개의 발현 시그니처(expression signature)와 경로 목록을 축적했습니다. 풍부한 자원이었지만 심각한 중복과 불균일한 집합 크기가 큰 걸림돌이었습니다. 수십 개의 겹치는 시그니처가 세포 주기 진행(cell-cycle progression)이나 인터페론 신호전달(interferon signaling) 같은 동일한 생물학적 과정을 중복 표현해 거의 같은 검정들에 statistical power가 분산되고 결과표가 어지러워졌습니다.

이 중복 문제를 체계적으로 해결하기 위해 Liberzon과 동료들은 MSigDB v4.0 컬렉션 C1–C6에서 정제의 출발점으로 삼은 기반 유전자 집합(founder set) 8,380개를 정제해 50개의 **Hallmark 유전자 집합**(Hallmark gene set) 시그니처(컬렉션 `H`)를 구축했습니다([Liberzon et al. 2015](https://doi.org/10.1016/j.cels.2015.12.004)). 이 정제 파이프라인은 기반 유전자 집합 8,380개 전체의 쌍별 자카드 거리(Jaccard distance)를 계산하고 consensus clustering(k = 600)으로 군집을 나눈 뒤 명확하게 정의된 생물학적 상태를 나타내는 군집만 선별했습니다. 이어 여러 독립적인 Gene Expression Omnibus(GEO) 데이터셋을 메타분석(meta-analysis)해 구성 유전자들의 발현 패턴 일관성을 평가하고(FDR < 0.01 요건) 잡음이 많거나 일관되지 않은 구성 유전자를 제거했으며 최종 Hallmark 집합의 크기를 모두 15–200개 유전자로 균형 있게 제한했습니다(**그림12-4a**). 50개 Hallmark는 쌍별 겹침을 최소화하면서 균일한 집합 크기를 유지하므로 ORA와 순위 기반 enrichment(rank-based enrichment, 13장) 모두에서 이상적인 1차 선별 도구가 됩니다.

MSigDB는 `H`와 함께 상보적인 생물학적 층위를 다루는 전문 컬렉션을 제공합니다. `C1`(염색체 위치 밴드), `C2`(Reactome, KEGG, WikiPathways, BioCarta의 큐레이션된 정준 경로(canonical pathway)와 화학적 및 genetic perturbation), `C3`(전사인자 및 microRNA의 표적 유전자 집합), `C4`(전산 분석으로 도출한 암 관련 모듈), `C5`(Gene Ontology BP, CC, 분자 기능(Molecular Function, MF)과 Human Phenotype Ontology), `C6`(발암 관련 시그니처), `C7`(면역학 시그니처), `C8`(단일세포 연구에서 얻은 세포 유형 시그니처)이 이에 해당합니다. R에서는 `msigdbr` 패키지(버전 10 이상)가 이러한 컬렉션을 `TERM2GENE` 입력에 바로 쓸 수 있도록 정리된 tidy 형식의 표로 제공합니다. 이때 `collection`과 `subcollection` 인수를 사용하며(기존 스크립트에서 쓰던, 이제 사용이 권장되지 않는(deprecated) 인수 `category`와 `subcategory`를 대체) 인간 유전자를 생쥐의 직계상동유전자(ortholog)에 매핑하는 방식에만 의존하지 않고 생쥐 고유 MSigDB 컬렉션(`db_species = "MM"`, 컬렉션 `MH` 및 `M1`–`M8`)도 직접 제공합니다.

**표12-2**는 분석가가 모든 데이터베이스를 무분별하게 한꺼번에 검정하지 않고 생물학적 질문에 맞춰 카탈로그의 세분성(granularity), 중복도(redundancy), 배경 정책을 고를 수 있도록 주요 유전자 집합 카탈로그 다섯 가지를 나란히 비교합니다(**그림12-4b**).

**표 12-2. Over-representation analysis에 쓰이는 주요 유전자 집합 카탈로그 비교.**

| 자원 또는 컬렉션 | 대략적인 집합 수 | 전형적인 집합 크기 | 큐레이션과 근거 기준 | 중복 수준 | 권장 배경 집합 |
|---|---|---|---|---|---|
| MSigDB Hallmark (`H`) | 50개 집합 | 15–200개 유전자 | 기반 유전자 집합 8,380개의 consensus clustering과 GEO 검증 | 매우 낮음 | 발현되거나 측정된 모든 유전자 |
| SynGO 1.0 (CC + BP) | 398개 용어 (CC 142, BP 256) | 5–300개 유전자 (총 1,112개) | 15개 시냅스 연구실의 수작업 큐레이션과 3D ECO PMID 및 그림 연결 | 낮음에서 중간 | 뇌 또는 신경세포 발현 유전자 |
| MSigDB Curated (`C2:CP`) | 약 3,000개 이상 경로 | 10–500개 유전자 | Reactome, KEGG, WikiPathways, BioCarta 큐레이션 경로 | 중간에서 높음 | 발현되거나 측정된 모든 유전자 |
| MSigDB Ontology (`C5:GO`) | 약 10,000개 이상 용어 | 10–2,000개 이상 유전자 | 광범위한 GO Consortium 주석 (실험 + 전산 추론) | 매우 높음 (방향성 비순환 그래프(directed acyclic graph, DAG) 계층) | 조직 발현 유전자 (중복 제거 병행) |
| 사용자 정의 `TERM2GENE` / GMT | 연구실 정의 (예: 5–50개) | 패널에 따라 다름 | 연구 특이적 큐레이션 패널 (SFARI, 약물 표적, 마커) | 분석가 통제 | 전체 측정 배경 (`enrichment_force_universe = TRUE`) |

![MSigDB Hallmark 정제 파이프라인과 컬렉션 규모 및 중복도 비교](../assets/figures/ch12_fig04_msigdb_hallmark_distill.png)

**그림 12-4. MSigDB는 수천 개의 서로 겹치는 기반 시그니처를 50개의 간결한 Hallmark 집합으로 정제합니다.** (a) MSigDB C1–C6의 기반 유전자 집합 8,380개에서 쌍별 자카드 군집화(k = 600), 메타분석 GEO 검증(FDR < 0.01), 크기 제한(15–200개 유전자)을 거쳐 비중복 Hallmark 집합 50개로 이어지는 구축 파이프라인입니다. (b) MSigDB Hallmark(H), SynGO 1.0, MSigDB 정준 경로(C2:CP), Gene Ontology(C5:GO) 사이의 규모(log₁₀ 집합 수)와 주석 중복도 비교입니다.

---

## Enrichment 히트맵 설계와 해석

막대그래프나 점 그래프(dot plot)는 약물 처리 대 대조 신경세포처럼 단일 대비(contrast)의 ORA 결과를 잘 요약합니다. 그러나 실제 오믹스 연구가 단일 대비에서 멈추는 경우는 드뭅니다. 연구자는 여러 약물, 유전자 녹아웃(genetic knockout), 기능 회복 조건(rescue condition), 발달 시점, 뇌 세포 유형을 나란히 비교합니다. 점 그래프 여섯 개를 따로 그리면 독자가 패널 사이를 오가며 눈으로 대조해야 하고 공통 반응 모듈과 조건 특이적 반응 모듈의 구분이 가려집니다.

Enrichment 히트맵(heatmap)은 경로를 행으로, 실험 조건을 열로, 정량적 enrichment 강도를 칸 색상으로 배치해 여러 조건을 한눈에 비교하게 합니다([Xu et al. 2024](https://doi.org/10.1038/s41596-024-01020-z)). 임의의 알파벳순 나열 대신 일관된 반응 블록을 드러내기 위해 분석가는 **계층적 군집화**(hierarchical clustering)로 행과 열의 순서를 재배열합니다. 이는 유클리드 거리(Euclidean distance)나 상관 거리(correlation distance) 같은 쌍별 거리에 따라 가장 가까운 두 행(또는 열)을 반복적으로 병합하고 각 병합 높이를 **덴드로그램**(dendrogram)에 기록하는 병합형 군집화(agglomerative clustering) 절차입니다(멀티오믹스 군집화를 다루는 24장에서 자세히 다룹니다).

좋은 enrichment 히트맵은 오독을 막는 네 가지 엄격한 시각 규칙을 따릅니다. 첫째, 나타낼 지표가 양수와 음수를 모두 가질 수 있는지에 맞춰 색상 척도를 고릅니다. −log₁₀(FDR)처럼 방향 정보가 없고 0 이상의 값만 갖는 유의성 지표에는 밝은 색에서 어두운 색으로 이어지는 순차형 색상 척도(sequential color scale, 예: 흰색에서 진한 군청색)를 써야 합니다. 반면 over-representation과 under-representation을 양수와 음수로 구분하는 log₂ odds ratio나 발현 증가와 감소 방향을 나타내는 z-점수(z-score)처럼 부호를 갖는 지표에는 정확히 0을 중심으로 한 발산형 색상 팔레트(diverging palette)를 써야 합니다. 둘째, 극단값에 명시적으로 상한을 둡니다(예: −log₁₀(FDR)을 8 또는 10에서 포화시키고 색상 막대(colorbar)에 상한을 표기). 이렇게 하지 않으면 p = 10⁻²⁵인 경로 하나 때문에 p = 10⁻⁴인 모든 경로가 구분할 수 없는 옅은 색 칸으로 눌려 버립니다. 셋째, 연속적인 효과 또는 유의성 칸 위에 유의성 표시(예: FDR < 0.05를 뜻하는 검은 점)를 명시적으로 겹쳐 그려 독자가 큰 효과 크기와 통계적 유의성을 한눈에 구분하게 합니다. 넷째, 변환하지 않은 p-value는 절대로 군집화하지 않습니다. 선형 [0, 1] 척도에서 p = 0.05와 p = 10⁻¹⁰은 겨우 0.05 차이로 붙어 있어 함께 묶이는 반면 p = 0.50은 멀리 떨어지기 때문입니다.

**그림12-5a**는 대뇌피질 신경세포의 네 가지 perturbation(`Drug A`, `Drug B`, `Knockout`, `Rescue`)과 enrichment를 보인 여섯 개 경로에서 이 설계 원칙을 보여 줍니다. 계층적 군집화는 두 약물 perturbation(`Drug A`, `Drug B`)과 genetic perturbation(`Knockout`, `Rescue`)이라는 두 열 무리를 깔끔하게 가르고 두 행 블록도 뚜렷이 분리합니다. 위쪽 시냅스 관련 경로 네 개는 `Drug A`, `Drug B`, `Knockout`에서 강한 enrichment를 보였으나 기능 회복 조건인 `Rescue`에서는 더 이상 유의하지 않았습니다(−log₁₀(FDR) = 0.2–0.5, 점 없음). 아래쪽 미토콘드리아 경로 두 개는 오직 `Knockout`과 `Rescue`에서만 enrichment를 보였습니다(−log₁₀(FDR) = 4.9–6.2). 하지만 **그림12-5a**만 읽으면 중요한 숨은 함정이 남습니다. 위쪽 시냅스 행 세 개는 서로 독립적인 세 가지 생물학적 기전일까요, 아니면 완전히 같은 유전자들에 붙은 세 가지 이름일까요? 이 질문에 답하려면 경로 대 조건 히트맵을 **그림12-5b**에서 각 유전자의 경로 소속을 0과 1로 표시한 유전자–경로 **소속 관계 행렬**(incidence matrix)과 짝지어 보아야 합니다.

![군집화된 경로 대 조건 enrichment 히트맵과 유전자–경로 소속 관계 행렬의 결합](../assets/figures/ch12_fig05_enrichment_heatmaps.png)

**그림 12-5. 군집화된 경로 대 조건 히트맵과 유전자–경로 소속 관계 행렬을 나란히 배치하면 조건 구조와 항목 중복이 모두 드러납니다.** (a) 경로 여섯 개와 perturbation 네 가지(`Drug A`, `Drug B`, `Knockout`, `Rescue`)에 걸쳐 −log₁₀(FDR)을 흰색에서 군청색으로 이어지는 순차형 색상 척도로 표시한 계층적 군집화 히트맵입니다. FDR < 0.05인 칸은 검은 테두리가 있는 흰 점으로 표시했습니다. (b) enrichment를 보인 각 경로 행을 이끄는 핵심 유전자를 보여 주는 정렬된 6 × 13 이진 유전자–경로 소속 관계 행렬입니다. 위쪽 시냅스 관련 항목 세 개는 정확히 같은 핵심 시냅스전 유전자 다섯 개(`STX1A`, `SNAP25`, `VAMP2`, `SYT1`, `UNC13A`, 쌍별 자카드 지수(Jaccard index) 0.71–0.86)를 공유하는 반면 아래쪽 미토콘드리아 관련 항목 두 개는 산화적 인산화(oxidative phosphorylation) 유전자 세 개(`COX4I1`, `ATP5F1A`, `UQCRC1`, 자카드 지수 0.75)를 공유하며 시냅스 군집과는 겹침이 전혀 없습니다.

### 기능 항목 중복과 겹치는 핵심 유전자

**그림12-5b**의 위쪽 세 행을 자세히 살펴봅시다. `Synaptic vesicle exocytosis`(시냅스 소포의 세포외배출, 중첩 유전자 7개), `Neurotransmitter secretion`(신경전달물질 분비, 중첩 유전자 6개), `Presynaptic membrane fusion`(시냅스전 막 융합, 중첩 유전자 5개)이 나란히 놓여 있습니다. 세 행 모두 `Drug A`, `Drug B`, `Knockout`에서 10⁻⁴ 미만의 아주 작은 FDR 값을 보입니다. 그런데 이진 유전자–경로 소속 관계 행렬을 확인하면 핵심 SNARE(soluble NSF attachment protein receptor) 및 소포 방출 유전자 다섯 개(`STX1A`, `SNAP25`, `VAMP2`, `SYT1`, `UNC13A`)가 세 행 모두에 등장한다는 사실이 즉시 드러납니다. 이 세 행을 "처리에 의해 변한 세 가지 서로 다른 생물학적 과정"이라고 부르면 완전히 같은 다섯 유전자 신호를 두 번 세 번 중복 계산하는 셈입니다.

경로 이름만 보고 눈짐작하는 대신 유전자 집합의 겹침을 직접 수치화하려면 enrichment를 보인 두 항목 사이의 **자카드 지수**(Jaccard index)를 계산합니다. 여기서 A와 B는 각 항목의 전체 구성 유전자가 아니라 그 항목과 후보 목록에 함께 속하는 중첩 유전자의 집합입니다.

J(A, B) = |A ∩ B| / |A ∪ B|,

여기서 |A ∩ B|는 두 집합의 교집합에 속하는 공유 중첩 유전자 수이고 |A ∪ B|는 두 집합의 합집합에 속하는 중첩 유전자를 중복 없이 센 수입니다. 자카드 지수는 두 행 중 적어도 한 행에서 색이 칠해진 유전자 열의 수를 분모로 하고 두 행 모두에서 색이 칠해진 유전자 열의 수를 분자로 하는 비율로 이해할 수 있습니다. J = 0은 완전히 분리된 유전자 목록을, J = 1은 완전히 동일한 목록을 뜻합니다. **그림12-5b**에서 `Synaptic vesicle exocytosis`(7개 유전자)와 `Neurotransmitter secretion`(6개 유전자)은 중복 없이 센 유전자 총 7개 중 6개를 공유해 J = 6 / 7 = 0.857입니다. `Neurotransmitter secretion`과 `Presynaptic membrane fusion`은 6개 중 5개를 공유하며(J = 5 / 6 = 0.833), `Synaptic vesicle exocytosis`와 `Presynaptic membrane fusion`은 7개 중 5개를 공유합니다(J = 5 / 7 = 0.714). 미토콘드리아 항목 두 개인 `Oxidative phosphorylation`(산화적 인산화, 4개 유전자)과 `ATP synthesis coupled transport`(ATP 합성과 연계된 수송, 3개 유전자) 역시 4개 중 3개(`COX4I1`, `ATP5F1A`, `UQCRC1`)를 공유해 J = 0.750인 반면 시냅스전 군집과는 겹치는 유전자가 하나도 없습니다(J = 0.000).

<iframe src="../assets/animations/ch12-redundancy-collapse.html" title="유전자–경로 소속 관계 행렬로 중복된 여섯 개 경로를 축약하는 과정" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![상위 여섯 개 enrichment 경로가 6 × 13 유전자–경로 소속 관계 행렬로 펼쳐져 공유된 다섯 개 SNARE 유전자 블록과 세 개 미토콘드리아 유전자 블록을 드러낸 뒤 유전자 중복을 기준으로 구분되는 세 가지 생물학적 신호로 군집화되는 과정](../assets/animations/ch12-redundancy-collapse.png)

</iframe>

Enrichment를 보인 경로 행 여섯 개가 그 바탕의 6 × 13 이진 유전자–경로 소속 관계 행렬로 펼쳐집니다. 공유된 다섯 유전자 시냅스전 군집(자카드 지수 0.71–0.86)과 세 유전자 미토콘드리아 군집(자카드 지수 0.75)을 강조하면 겹치는 여섯 행이 시냅스전 방출, 시냅스후 지지 구조 형성(postsynaptic scaffolding), 산화적 인산화라는 세 가지 서로 다른 생물학적 신호로 축약됩니다.

실제 ORA 결과에서 이처럼 심한 겹침이 일상적으로 일어나는 이유는 무엇일까요? Gene Ontology 같은 방향성 비순환 그래프(DAG)는 구체적인 하위 항목의 주석을 더 넓은 상위 항목으로 전파하며 Reactome, KEGG, WikiPathways 같은 큐레이션 데이터베이스도 같은 핵심 효소 복합체에 조금씩 다른 경로 이름을 붙여 주석합니다. 편향을 줄이려는 해석 프레임워크인 GOREA는 enrichment 결과를 생물학적으로 잘못 해석하지 않도록 막는 두 가지 핵심 안전장치로 적절한 배경 선택과 중복 제거(redundancy pruning)를 강조합니다([Lee et al. 2025](https://doi.org/10.1016/j.mocell.2025.100283)). 실제 분석에서는 세 가지 간단한 방법으로 중복 계산을 막습니다. 탐색적 선별은 MSigDB Hallmark(`H`) 같은 비중복 카탈로그로 시작합니다. Enrichment를 보인 GO 및 경로 항목은 쌍별 자카드 유사도(Jaccard similarity)로 군집화해 약 J ≈ 0.5 수준의 유사도 기준을 넘는 중복 군집을 대표 항목 하나로 요약합니다. 생물학적 결론을 쓰기 전에는 반드시 유전자–경로 소속 관계 히트맵(또는 [Xu et al. 2024](https://doi.org/10.1038/s41596-024-01020-z)의 `enrichplot::heatplot`과 `cnetplot`)을 확인합니다.

---

## 임계값 기반 over-representation analysis의 한계

정확한 발현 유전자 배경, 큐레이션된 분야 특화 온톨로지, 자카드 중복 점검을 모두 갖추더라도 임계값 기반 over-representation analysis에는 2×2 분할표 자체에 내재된 세 가지 구조적 한계가 남습니다.

첫째, 모든 ORA 검정은 임의의 유의성 임계값에 의존합니다. 대사 경로 하나에 속한 유전자 40개의 발현량이 모두 일관되게 25%씩 증가했다고 합시다(log₂ fold change +0.32, 개별 p = 0.07–0.12). 이분 임계값인 FDR < 0.05를 만족하는 유전자가 하나도 없으므로 ORA는 k = 0을 기록해 경로 전체에서 나타나는 일관된 발현 변화를 완전히 놓칩니다. 반대로 기준을 FDR < 0.05에서 FDR < 0.10으로 살짝만 늦춰도 K가 두 배로 늘고 표 최상단에 오르는 경로가 뒤바뀔 수 있습니다. 또한 선택된 목록 안에서 ORA는 발현량이 20배 변하고 p = 10⁻³⁰인 유전자와 경계선상의 p = 0.049 유전자를 똑같이 취급하므로 발현이 증가한 유전자와 감소한 유전자를 따로 검정하지 않는 한 정량적 효과 크기와 방향 정보를 버립니다.

둘째, hypergeometric null model은 고르게 섞인 항아리에서 구슬을 뽑듯 배경 집합에서 유전자 K개를 고른 모든 목록이 똑같은 확률로 나온다고 가정합니다. 그러나 실제 유전자들은 전사인자, 염색질 도메인(chromatin domain), 단백질 복합체를 공유하므로 함께 조절되는(co-regulated) 유전자들은 생물학적 반복 시료(biological replicate)에 걸쳐 같이 오르내리고 후보 목록에도 한꺼번에 들어오기 쉽습니다. 우연한 batch 변동이나 생물학적 공변량(biological covariate) 때문에 공동 조절 모듈 하나가 통째로 움직이면 그 구성 유전자들이 동시에 DEG 임계값을 통과합니다. 그 결과 여러 공여자(donor)의 독립적인 반복 시료가 실제로 뒷받침하는 수준보다 훨씬 작은 hypergeometric p-value가 나올 수 있습니다.

셋째, ORA는 기존 유전자 집합 데이터베이스에 이미 주석된 내용만 발견할 수 있습니다. 연구가 많이 된 암, 면역, 대표적 시냅스 유전자는 수십 개 경로에 등재되어 enrichment 표를 차지하는 반면 특성이 규명되지 않은 개방 판독틀(open reading frame, ORF)과 비코딩 RNA(noncoding RNA)는 큐레이션된 유전자 집합에 거의 속하지 않아 실험에서 아무리 강하게 반응해도 ORA로는 찾을 수 없습니다. 앞의 두 한계를 보완하려면 이분적인 DEG 임계값을 없애 genome 전체 순위를 그대로 보존하고 반복 시료 수가 허용하는 경우 유전자 간 상관관계(gene–gene correlation) 구조를 유지하는 시료 수준 permutation(sample-level permutation)으로 유의성을 검정할 수 있습니다. 이러한 접근법은 13장에서 다룰 순위 기반 Gene Set Enrichment Analysis(GSEA)로 이어집니다.
