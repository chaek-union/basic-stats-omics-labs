# 오믹스 생물정보학과 생물통계학의 원리와 응용

지은이 [안준용, 고려대학교](https://joonanlab.github.io/team/joonan)

*마지막 수정: 2027년 1월 1일*

![오믹스 생물정보학과 생물통계학의 원리와 응용 표지](assets/basic-stats-omics-labs-cover-ko.png)

---

## 이 책을 읽는 분께

시퀀서는 유전자 중복으로 생긴 두 유전자(duplicated genes)에 똑같이 잘 정렬되는 read에 대해 Phred 품질 점수 30을 보고합니다. 각 실험 처리 배치(processing batch)에서는 약물 처리 후 단백질의 양이 줄어들지만 모든 배치의 데이터를 합쳐 보면 오히려 늘어난 것처럼 보입니다. 종양 genome에는 여러 해에 걸친 DNA 손상이 기록되어 있고 혈액 시료에는 분화 중인 여러 세포가 섞여 있습니다. 이런 측정값으로 세포 안에서 어떤 일이 일어났는지 어떻게 알아낼 수 있을까요?

실험에서 얻은 측정 결과(assay readout)로부터 생물학적 결론에 도달하려면 거의 언제나 통계적 추론이 필요합니다. Read 6개가 한 allele(한 locus에서 관찰되는 서로 다른 서열 형태)을 지지하고 4개가 다른 allele을 지지하면 이형접합 유전형(heterozygous genotype)이라는 근거가 될 수 있습니다. 변화한 유전자가 하나도 없더라도 가설검정(hypothesis testing) 2만 개를 한꺼번에 수행하면 작은 p-value가 수백 개 나옵니다. 각 장에서는 물리적 측정과 계수 단위(counting unit)에서 출발해 확률 모형(probability model)의 설정과 해석의 한계에 이르기까지 하나의 통계적 추론(statistical inference) 과정을 살펴봅니다.

이 책은 분자생물학과 유전학의 기초 지식을 전제로 하며 생물학적 질문이 요구하는 지점에서 컴퓨팅과 통계적 추론, 수학적 원리를 전개합니다. 책은 폴더와 경로, 권한, 기본 유닉스 명령어에서 시작합니다. AI 에이전트와 함께 일하고 에이전트가 한 일을 확인하려면 필요한 내용입니다. 이어서 관측값이 어떻게 만들어지고 genome 위에 배치되는지 살핍니다. 염기 판정(base calling)과 정렬(alignment)에서 발생하는 불확실성과 실제 서열 변이(sequence variation)를 구분하고 유전체 좌표계(genomic coordinate system)와 GENCODE 전사체 계층(transcript hierarchy), 제약된 구간 겹침(constrained interval overlap)을 일치시키며 모형 적합(model fitting) 전에 배치에 의한 교란(batch confounding)을 알아차리고 수천 개 가설을 동시에 검정할 때 생기는 위양성(false discoveries)을 제어해야 비로소 생물학적 신호를 읽을 수 있습니다. 이러한 측정의 기초 위에서 원시 시퀀싱 read(raw sequencing reads)를 이용해 개인의 유전형을 집단 내 allele 빈도와 시료 품질(sample quality), 혈연관계(relatedness), 유전적 계통(genetic ancestry)으로 연결하고 나아가 코호트(cohort)와 가계 자료에서의 연관성 추론(association inference), 위험도 점수 산출(risk scoring), 검정의 통계적 보정(test calibration), 공변량을 보정한 신생 변이 burden 모형화(covariate-adjusted de novo burden modeling), 외부 대조군 정합과 소수유전자 유전(oligogenic inheritance)을 아우르는 환자-대조군 희귀변이 축약(case-control rare-variant collapsing), 범주 단위 비코딩 연관 분석(category-wide association study), 롱리드 보정 구조변이와 직렬반복 추론(structural variant and tandem repeat inference), 일배체형 분리 PacBio HiFi DNA 메틸화 모형화(DNA methylation modeling), 베이즈 공국소화(Bayesian colocalization)를 포함한 전장유전체와 RNA-seq 통합 cis-eQTL 매핑으로 분석을 확장합니다.

DNA 변이에서 유전자 조절(gene regulation)과 세포 상태(cellular state)로 시선을 옮기면 같은 성격의 통계적 질문을 마주하게 됩니다. 유전자 집합(gene set)의 enrichment나 전사인자(transcription factor)가 결합하는 짧은 DNA 서열 패턴인 motif의 enrichment를 평가하고 gene co-expression 모듈과 gene regulatory network를 복원하며 항체 피크와 화학 전환 stoichiometry를 가로지르는 단일염기 RNA 수식(single-base RNA modification)을 모형화하고 적응형 품질 관리(adaptive quality control), 참조 매핑(reference mapping), 공여자 단위 pseudobulk 차등 발현(pseudobulk differential expression), 조성 검정(compositional testing), 세포 간 신호전달(cell-cell communication)에 기반해 단일세포 RNA 시퀀싱(single-cell RNA sequencing)을 분석하며 대각 수축 참조 밖 불확실성과 온톨로지 기반 마커 합의 및 순환성 배제 군집 검증으로 세포형 주석(cell-type annotation)을 점검하고 단일세포 발달 trajectory(developmental trajectory)를 재구성하며 무분할 공간전사체학(spatial transcriptomics) 지도를 그리는 일은 모두 분석 목적에 맞는 배경 집합(background set), null distribution, 공간 사전확률(spatial prior) 또는 동역학 모형(dynamic model)을 설정하는 데 달려 있습니다. 같은 확률적 추론은 질량분석(mass spectrometry) 기반 단백질체 분석(proteomics), 인산화 단백질체 분석(phosphoproteomics) 데이터를 이용한 인산화효소 활성(kinase activity) 추론, 암 genome의 mutation 시그니처(mutational signature)와 copy number 시그니처, 멀티오믹스 분자 아형 분류(molecular subtyping), 임상 오믹스 종단 혼합효과 모형과 생존 및 공동 모형(longitudinal, survival, and joint modeling)으로 이어지며 숨겨진 데이터 누출이나 전처리 지름길, 교란 요인에서 실제 생물학적 신호를 가려내는 데이터 계보(data lineage) 점검과 ablation study로 마무리합니다.

---

## 이용 허락

이 책에는 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)이 적용됩니다. 저작자를 표시하고 비영리 목적으로 원본을 공유할 수 있습니다. 상업적 이용과 변경한 저작물의 배포는 허용하지 않습니다. 자세한 내용은 [LICENSE](LICENSE)를 참조하십시오.

제3자가 저작권을 가진 그림과 자료에는 각 설명에 적힌 원래의 이용 조건이 적용됩니다.
