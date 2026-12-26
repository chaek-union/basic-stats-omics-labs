# 오믹스 생물정보학과 생물통계학의 원리와 응용

지은이 [안준용, 고려대학교](https://joonanlab.github.io/team/)

*마지막 수정: 2026년 12월 26일*

![오믹스 생물정보학과 생물통계학의 원리와 응용 표지](assets/basic-stats-omics-labs-cover-ko.png)

---

## 이 책을 읽는 분께

시퀀서는 유전자 중복으로 생긴 두 유전자(duplicated genes)에 똑같이 잘 정렬되는 read에 대해 Phred 품질 점수 30을 보고합니다. 각 실험 처리 배치(processing batch)에서는 약물 처리 후 단백질의 양이 줄어들지만 모든 배치의 데이터를 합쳐 보면 오히려 늘어난 것처럼 보입니다. 종양 genome에는 여러 해에 걸친 DNA 손상이 기록되어 있고 혈액 시료에는 분화 중인 여러 세포가 섞여 있습니다. 이런 측정값으로 세포 안에서 어떤 일이 일어났는지 어떻게 알아낼 수 있을까요?

실험에서 얻은 측정 결과(assay readout)로부터 생물학적 결론에 도달하려면 거의 언제나 통계적 추론이 필요합니다. Read 6개가 한 allele(한 locus에서 관찰되는 서로 다른 서열 형태)을 지지하고 4개가 다른 allele을 지지하면 이형접합 유전형(heterozygous genotype)이라는 근거가 될 수 있습니다. 변화한 유전자가 하나도 없더라도 가설검정(hypothesis testing) 2만 개를 한꺼번에 수행하면 작은 p-value가 수백 개 나옵니다. 각 장에서는 물리적 측정과 계수 단위(counting unit)에서 출발해 확률 모형(probability model)의 설정과 해석의 한계에 이르기까지 하나의 통계적 추론(statistical inference) 과정을 살펴봅니다.

이 책은 분자생물학과 유전학의 기초 지식을 전제로 하며 생물학적 질문이 요구하는 지점에서 컴퓨팅과 통계적 추론, 수학적 원리를 전개합니다. 모든 재현 가능한 오믹스 분석은 유닉스 커맨드라인에서 출발합니다. 중첩된 디렉터리 트리를 탐색하고 0바이트 작업 실패를 점검하며 수십 기가바이트 압축 파일을 안전하게 옮기고 일정한 메모리 파이프로 스트리밍한 뒤 관측값이 어떻게 만들어지는지 살핍니다. 염기 판정(base calling)과 정렬(alignment)에서 발생하는 불확실성과 실제 서열 변이(sequence variation)를 구분하고 모형 적합(model fitting) 전에 배치에 의한 교란(batch confounding)을 알아차리며 수천 개 가설을 동시에 검정할 때 생기는 위양성(false discoveries)을 제어해야 비로소 생물학적 신호를 읽을 수 있습니다. 이러한 측정의 기초 위에서 원시 시퀀싱 read(raw sequencing reads)를 이용해 개인의 유전형을 집단 내 allele 빈도와 시료 품질(sample quality), 혈연관계(relatedness), 유전적 계통(genetic ancestry)으로 연결하고 나아가 코호트(cohort)와 가계 자료에서의 연관성 추론(association inference), 위험도 점수 산출(risk scoring), 검정의 통계적 보정(test calibration), 공변량을 보정한 burden 모형화(covariate-adjusted burden modeling), 범주 단위 비코딩 연관 분석(category-wide association study)으로 분석을 확장합니다.

DNA 변이에서 유전자 조절(gene regulation)과 세포 상태(cellular state)로 시선을 옮기면 같은 성격의 통계적 질문을 마주하게 됩니다. 유전자 집합(gene set)의 enrichment나 전사인자(transcription factor)가 결합하는 짧은 DNA 서열 패턴인 motif의 enrichment를 평가하고 gene co-expression 모듈과 gene regulatory network를 복원하며 단일세포 발달 trajectory(developmental trajectory)를 재구성하고 무분할 공간전사체학(spatial transcriptomics) 지도를 그리는 일은 모두 분석 목적에 맞는 배경 집합(background set), null distribution, 공간 사전확률(spatial prior) 또는 동역학 모형(dynamic model)을 설정하는 데 달려 있습니다. 같은 확률적 추론은 질량분석(mass spectrometry) 기반 단백질체 분석(proteomics), 인산화 단백질체 분석(phosphoproteomics) 데이터를 이용한 인산화효소 활성(kinase activity) 추론, 암 genome의 mutation 시그니처(mutational signature)와 copy number 시그니처, 멀티오믹스 분자 아형 분류(molecular subtyping)로 이어지며 숨겨진 데이터 누출이나 전처리 지름길, 교란 요인에서 실제 생물학적 신호를 가려내는 데이터 계보(data lineage) 점검과 ablation study로 마무리합니다.

---

## 차례

* [1장. 오믹스를 위한 유닉스 파일시스템, 텍스트 스트림과 재현 가능한 커맨드라인 워크플로](chapters/chapter1.md)
* [2장. 시퀀싱 화학, Phred 염기 품질 및 정렬 매핑 품질(mapping quality)](chapters/chapter2.md)
* [3장. RNA 시퀀싱과 단백질체 분석에서의 탐색적 데이터 분석(EDA)과 배치 효과(batch effect)](chapters/chapter3.md)
* [4장. 다중가설검정과 위양성 발견율(false discovery rate, FDR) 제어](chapters/chapter4.md)
* [5장. 개인의 유전형에서 집단의 allele 빈도까지](chapters/chapter5.md)
* [6장. VCF의 유전형 우도(genotype likelihood)와 품질 지표](chapters/chapter6.md)
* [7장. Hail에서 VCF 병합과 allele 빈도 해석](chapters/chapter7.md)
* [8장. Hail에서의 시료 품질 관리, 혈연관계(relatedness) 및 유전적 계통(ancestry) 분석](chapters/chapter8.md)
* [9장. GWAS 추정치에서 양적유전점수(polygenic score)까지](chapters/chapter9.md)
* [10장. 흔한 변이(common variant)와 희귀변이(rare variant) GWAS의 quantile–quantile plot과 검정 보정(calibration)](chapters/chapter10.md)
* [11장. 베이즈 추론(Bayesian inference)과 enrichment 검정](chapters/chapter11.md)
* [12장. 신생 변이(de novo variant) burden 검정, 공변량 보정(covariate adjustment) 및 잔차](chapters/chapter12.md)
* [13장. 범주 단위 연관 분석(CWAS), 유효 다중검정 임계값과 비코딩 위험 추론](chapters/chapter13.md)
* [14장. 유전자 집합 over-representation analysis(ORA), 배경 유전자 집합 설정과 enrichment 히트맵](chapters/chapter14.md)
* [15장. 순위 기반 gene set enrichment analysis(GSEA), permutation 및 고속 GSEA](chapters/chapter15.md)
* [16장. 유전자 네트워크의 커뮤니티(community)와 통계적 근거](chapters/chapter16.md)
* [17장. 가중 유전자 co-expression 네트워크 분석(WGCNA)과 모듈 eigengene](chapters/chapter17.md)
* [18장. 조절 요소(regulatory elements)와 전사인자 motif enrichment 분석](chapters/chapter18.md)
* [19장. 유전자 발현으로 전사인자 활성 추론하기](chapters/chapter19.md)
* [20장. Gene regulatory network(GRN)와 세포 상태](chapters/chapter20.md)
* [21장. 단일세포 lineage와 trajectory 추론](chapters/chapter21.md)
* [22장. 무분할 공간전사체학(spatial transcriptomics), 온톨로지 기반 주석과 공간 통계 추론](chapters/chapter22.md)
* [23장. 전반적 단백질체 분석(global proteomics), 질량분석법 및 비지도 군집화(unsupervised clustering)](chapters/chapter23.md)
* [24장. 인산화 단백질체 분석(phosphoproteomics)을 통한 인산화효소 활성 추론](chapters/chapter24.md)
* [25장. 암의 mutation 시그니처(mutational signature)](chapters/chapter25.md)
* [26장. 암의 copy number 시그니처와 whole-genome doubling](chapters/chapter26.md)
* [27장. 분자 아형(molecular subtype)과 멀티오믹스 통합](chapters/chapter27.md)
* [28장. 오믹스 파이프라인과 모형의 데이터 계보(data lineage) 및 ablation study](chapters/chapter28.md)
* [용어 해설](glossary.md)

---

## 이용 허락

이 책에는 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)이 적용됩니다. 저작자를 표시하고 비영리 목적으로 원본을 공유할 수 있습니다. 상업적 이용과 변경한 저작물의 배포는 허용하지 않습니다. 자세한 내용은 [LICENSE](LICENSE)를 참조하십시오.

제3자가 저작권을 가진 그림과 자료에는 각 설명에 적힌 원래의 이용 조건이 적용됩니다.
