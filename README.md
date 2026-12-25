# Principles and Applications of Bioinformatics and Biostatistics in Omics

Author: [Joon-Yong An, Korea University](https://joonanlab.github.io/team/)

*Last updated: December 25, 2026*

![Front cover of Principles and Applications of Bioinformatics and Biostatistics in Omics](assets/basic-stats-omics-labs-cover-en.png)

---

## About This Book

A sequencer reports a Phred quality score of 30 on a read that aligns equally well to two duplicated genes. A protein appears to rise after drug treatment even when it falls within every processing batch. A tumor genome records years of DNA damage while a blood sample captures a mixture of differentiating cells. How can these measurements tell us what happened inside a cell?

The distance between an assay readout and a biological conclusion is almost always a statistical question. Six reads supporting one allele and four supporting another can provide evidence for a heterozygous genotype. Twenty thousand hypothesis tests run together produce hundreds of small p-values even when no gene changed. Each chapter follows one inference from the physical measurement and counting unit to the probability model and limits of interpretation.

These twenty-five chapters assume a background in molecular biology and genetics and develop statistical and mathematical reasoning where biological questions require it. Chapters 1 through 3 build shared measurement foundations: sequencing chemistry, Phred base quality and alignment mapping quality, exploratory data analysis and batch confounding, and multiple hypothesis testing with false discovery rate control. Chapters 4 through 11 trace genetic variants from diploid genotype matrices and Variant Call Format likelihoods through Hail harmonization, sample quality control, relatedness and ancestry, genome-wide association studies and polygenic scores, quantile–quantile calibration across common and rare variants, Bayesian rare-variant enrichment, and de novo variant burden adjustment for paternal age.

Chapters 12 through 19 follow gene expression, networks, regulatory DNA, and single-cell trajectories: thresholded over-representation analysis and enrichment heatmaps, rank-based gene set enrichment with permutations and fast multilevel splitting, gene network communities and randomization nulls, weighted co-expression modules and module eigengenes, enhancer and promoter transcription factor motif enrichment, transcription factor activity inference, single-cell gene regulatory networks, and developmental lineage and RNA velocity inference. Chapters 20 through 25 turn to mass-spectrometry proteomics, kinase activity from phosphoproteomics, somatic mutational and copy number signatures in cancer, multi-omics molecular subtyping, and finally data lineage audits and ablation studies that test whether an omics pipeline or predictive model genuinely relies on biological signal rather than hidden leakage.

---

## Contents

* [Chapter 1. Sequencing Chemistry, Phred Base Quality, and Alignment Mapping Quality](chapters/chapter1.md)
* [Chapter 2. Exploratory Data Analysis and Batch Effects in RNA Sequencing and Proteomics](chapters/chapter2.md)
* [Chapter 3. Multiple Hypothesis Testing and False Discovery Rate Control](chapters/chapter3.md)
* [Chapter 4. From Individual Genotypes to Population Allele Frequencies](chapters/chapter4.md)
* [Chapter 5. Genotype Likelihoods and Quality Metrics in the Variant Call Format](chapters/chapter5.md)
* [Chapter 6. Combining VCFs in Hail and Interpreting Allele Frequencies](chapters/chapter6.md)
* [Chapter 7. Sample Quality Control, Relatedness, and Ancestry in Hail](chapters/chapter7.md)
* [Chapter 8. From GWAS Estimates to Polygenic Scores](chapters/chapter8.md)
* [Chapter 9. Quantile–Quantile Plots and Calibration in Common- and Rare-Variant GWAS](chapters/chapter9.md)
* [Chapter 10. Bayesian Inference and Enrichment Tests](chapters/chapter10.md)
* [Chapter 11. De Novo Variant Burden Tests, Covariate Adjustment, and Residuals](chapters/chapter11.md)
* [Chapter 12. Gene Set Over-Representation Analysis, Background Selection, and Enrichment Heatmaps](chapters/chapter12.md)
* [Chapter 13. Rank-Based Gene Set Enrichment Analysis, Permutations, and Fast GSEA](chapters/chapter13.md)
* [Chapter 14. Communities and Statistical Evidence in Gene Networks](chapters/chapter14.md)
* [Chapter 15. Weighted Gene Co-Expression Network Analysis and Module Eigengenes](chapters/chapter15.md)
* [Chapter 16. Regulatory Elements and Transcription Factor Motif Enrichment](chapters/chapter16.md)
* [Chapter 17. Inferring Transcription Factor Activity From Gene Expression](chapters/chapter17.md)
* [Chapter 18. Gene Regulatory Networks and Cell States](chapters/chapter18.md)
* [Chapter 19. Single-Cell Lineage and Trajectory Inference](chapters/chapter19.md)
* [Chapter 20. Global Proteomics, Mass Spectrometry, and Unsupervised Clustering](chapters/chapter20.md)
* [Chapter 21. Inferring Kinase Activity From Phosphoproteomics](chapters/chapter21.md)
* [Chapter 22. Mutational Signatures in Cancer](chapters/chapter22.md)
* [Chapter 23. Copy Number Signatures and Whole-Genome Doubling in Cancer](chapters/chapter23.md)
* [Chapter 24. Molecular Subtypes and Multi-Omics Integration](chapters/chapter24.md)
* [Chapter 25. Data Lineage and Ablation Studies in Omics Pipelines and Models](chapters/chapter25.md)
* [Glossary](glossary.md)

---

## License

This book is licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). You may share it for non-commercial purposes if you give credit, without distributing modified versions. Commercial use and distribution of derivative works are not permitted. See [LICENSE](LICENSE) for details.

Figures and other material from third parties keep their original licenses, as noted in their captions.
