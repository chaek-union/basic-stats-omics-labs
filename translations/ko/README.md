# 오믹스 생물정보학과 생물통계학의 원리와 응용

지은이 [안준용, 고려대학교](https://joonanlab.github.io/team/)

*마지막 수정: 2026년 12월 25일*

![오믹스 생물정보학과 생물통계학의 원리와 응용 표지](assets/basic-stats-omics-labs-cover-ko.png)

---

## 이 책을 읽는 분께

시퀀서는 중복된 두 유전자에 똑같이 잘 정렬되는 read에 Phred 품질 점수 30을 부여합니다. 약물 처리 뒤 모든 처리 배치(batch) 안에서 양이 줄어든 단백질이 전체에서는 오히려 늘어난 것처럼 보입니다. 종양 genome에는 여러 해에 걸친 DNA 손상이 기록되어 있고 혈액 시료에는 분화 중인 여러 세포가 섞여 있습니다. 이런 측정값으로 세포 안에서 어떤 일이 일어났는지 어떻게 알아낼 수 있을까요?

측정 결과에서 생물학적 결론을 이끌어 내는 과정은 거의 언제나 통계적 질문입니다. Read 6개가 한 allele을 지지하고 4개가 다른 allele을 지지하면 이형접합 유전형(genotype)이라는 근거가 될 수 있습니다. 변화한 유전자가 하나도 없더라도 가설검정 2만 개를 한꺼번에 수행하면 작은 p-value가 수백 개 나옵니다. 각 장에서는 물리적 측정값과 집계 단위에서 출발해 확률 모형과 해석의 한계에 이르기까지 하나의 추론을 따라갑니다.

이 책은 분자생물학과 유전학의 기초 지식을 전제로 하며 생물학적 질문이 요구하는 지점에서 통계적 추론과 수학적 원리를 전개합니다. 모든 오믹스 분석은 관측값이 어떻게 만들어지는지 살피는 데서 출발합니다. 염기 판독과 정렬의 불확실성을 실제 서열 차이와 가려내고 모형을 적합하기 전에 배치 교란을 알아차리며 수천 개 가설을 함께 검정할 때 생기는 위양성을 제어해야 비로소 생물학적 신호를 읽을 수 있습니다. 이러한 측정의 기초 위에서 시퀀싱 read는 개인의 유전형을 집단 내 allele 빈도와 시료 품질, 혈연관계, 유전적 계통으로 연결하고 이어서 대규모 집단과 가계에서의 연관성 추론, 위험도 점수 계산, 검정 보정, 공변량 보정 burden 모형화로 이어집니다.

DNA 변이에서 유전자 조절과 세포 상태로 시선을 옮기면 같은 성격의 통계적 질문을 마주하게 됩니다. 유전자 집합과 전사인자 motif의 enrichment를 평가하고 gene co-expression 모듈과 gene regulatory network를 복원하며 단일세포 발생 trajectory를 재구성하는 일은 모두 적절한 배경 집합, null distribution, 동역학 모형을 어떻게 정하는지에 달려 있습니다. 같은 확률적 추론은 질량분석 단백질체 분석, 인산화 단백질체에서의 인산화효소 활성 추론, 암 genome의 mutation 시그니쳐와 copy number 시그니쳐, 멀티오믹스 분자 아형 분류로 확장됩니다. 마지막으로 분석 파이프라인과 예측 모형이 숨겨진 데이터 누수에 기대지 않고 실제 생물학적 신호를 포착하는지 점검하는 데이터 계보 감사와 ablation study로 논의를 마무리합니다.

---

## 차례

* [1장. 시퀀싱 화학, Phred 염기 품질 및 매핑 품질](chapters/chapter1.md)
* [2장. RNA 시퀀싱과 단백질체 분석에서의 탐색적 자료 분석과 배치 효과(batch effect)](chapters/chapter2.md)
* [3장. 다중가설검정과 위양성 발견율(false discovery rate) 제어](chapters/chapter3.md)
* [4장. 개인의 유전형에서 집단의 allele 빈도까지](chapters/chapter4.md)
* [5장. VCF의 유전형 우도와 품질 지표](chapters/chapter5.md)
* [6장. Hail에서 VCF 합치기와 allele 빈도 해석](chapters/chapter6.md)
* [7장. Hail에서 시료 품질 관리와 혈연관계, 유전적 계통 분석하기](chapters/chapter7.md)
* [8장. GWAS 추정치에서 양적유전점수(polygenic score)까지](chapters/chapter8.md)
* [9장. 흔한 변이(common variant)와 희귀변이(rare variant) GWAS의 quantile–quantile plot과 보정](chapters/chapter9.md)
* [10장. 베이즈 추론과 enrichment 검정](chapters/chapter10.md)
* [11장. 신생 변이(de novo variant) burden 검정, 공변량 보정과 잔차](chapters/chapter11.md)
* [12장. 유전자 집합 over-representation 분석, 배경 유전자 설정과 enrichment 히트맵](chapters/chapter12.md)
* [13장. 순위 기반 gene set enrichment 분석, permutation과 고속 GSEA](chapters/chapter13.md)
* [14장. 유전자 네트워크의 community와 통계적 근거](chapters/chapter14.md)
* [15장. 가중 유전자 coexpression 네트워크 분석과 모듈 eigengene](chapters/chapter15.md)
* [16장. 조절 부위와 전사인자 motif enrichment 분석](chapters/chapter16.md)
* [17장. 유전자 발현으로 전사인자 활성 추론하기](chapters/chapter17.md)
* [18장. Gene regulatory network와 세포 상태](chapters/chapter18.md)
* [19장. 단일세포 lineage와 trajectory 추론](chapters/chapter19.md)
* [20장. 전체 단백질체 분석과 질량분석법, 비지도 군집화](chapters/chapter20.md)
* [21장. 인산화 단백질체 분석으로 인산화효소 활성 추론하기](chapters/chapter21.md)
* [22장. 암의 mutation 시그니쳐](chapters/chapter22.md)
* [23장. 암의 copy number 시그니쳐와 whole-genome doubling](chapters/chapter23.md)
* [24장. 분자 아형과 멀티오믹스 통합](chapters/chapter24.md)
* [25장. 오믹스 파이프라인과 모형의 데이터 계보(data lineage) 및 ablation 연구](chapters/chapter25.md)
* [용어 해설](glossary.md)

---

## 이용 허락

이 책에는 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)이 적용됩니다. 저작자를 표시하고 비영리 목적으로 원본을 공유할 수 있습니다. 상업적 이용과 변경한 저작물의 배포는 허용하지 않습니다. 자세한 내용은 [LICENSE](LICENSE)를 참조하십시오.

제3자가 저작권을 가진 그림과 자료에는 각 설명에 적힌 원래의 이용 조건이 적용됩니다.
