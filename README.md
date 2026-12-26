# Principles and Applications of Bioinformatics and Biostatistics in Omics

Author: [Joon-Yong An, Korea University](https://joonanlab.github.io/team/)

*Last updated: December 26, 2026*

![Front cover of Principles and Applications of Bioinformatics and Biostatistics in Omics](assets/basic-stats-omics-labs-cover-en.png)

---

## About This Book

A sequencer reports a Phred quality score of 30 on a read that aligns equally well to two duplicated genes. A protein appears to rise after drug treatment even when it falls within every processing batch. A tumor genome records years of DNA damage while a blood sample captures a mixture of differentiating cells. How can these measurements tell us what happened inside a cell?

The distance between an assay readout and a biological conclusion is almost always a statistical question. Six reads supporting one allele and four supporting another can provide evidence for a heterozygous genotype. Twenty thousand hypothesis tests run together produce hundreds of small p-values even when no gene changed. Each chapter follows one inference from the physical measurement and counting unit to the probability model and limits of interpretation.

The book assumes a background in molecular biology and genetics and develops computing, statistical, and mathematical reasoning wherever a biological question calls for it. Every reproducible omics analysis starts on the Unix command line—navigating nested directory trees, auditing zero-byte job failures, moving multi-gigabyte archives safely, and streaming compressed sequence files through constant-memory pipes—before examining how raw observations are produced: separating base-calling and alignment uncertainty from real sequence variation, recognizing batch confounding before fitting a model, and controlling false discoveries when thousands of hypotheses are evaluated together. From that measurement basis, raw sequencing reads link individual genotypes to population allele frequencies, sample quality, relatedness, and genetic ancestry, and then to association inference, risk scoring, test calibration, covariate-adjusted burden modeling, and category-wide noncoding association studies across cohorts and families.

Moving from DNA variation to gene regulation and cellular state raises parallel statistical questions. Evaluating gene-set or transcription-factor motif enrichment, recovering co-expression modules and gene regulatory networks, reconstructing single-cell developmental trajectories, and mapping segmentation-free spatial transcriptomics all turn on defining a valid background set, null distribution, spatial prior, or dynamic model. The same probabilistic reasoning carries into mass-spectrometry proteomics, kinase activity inference from phosphoproteomics, mutational and copy number signatures in cancer genomes, and multi-omics molecular subtyping, closing with data lineage audits and ablation studies that separate genuine biological signal from hidden leakage, preprocessing shortcuts, and confounding.

---

## Contents

* [Chapter 1. Unix File Systems, Text Streams, and Reproducible Command-Line Workflows for Omics](chapters/chapter1.md)
* [Chapter 2. Sequencing Chemistry, Phred Base Quality, and Alignment Mapping Quality](chapters/chapter2.md)
* [Chapter 3. Exploratory Data Analysis and Batch Effects in RNA Sequencing and Proteomics](chapters/chapter3.md)
* [Chapter 4. Multiple Hypothesis Testing and False Discovery Rate Control](chapters/chapter4.md)
* [Chapter 5. From Individual Genotypes to Population Allele Frequencies](chapters/chapter5.md)
* [Chapter 6. Genotype Likelihoods and Quality Metrics in the Variant Call Format](chapters/chapter6.md)
* [Chapter 7. Combining VCFs in Hail and Interpreting Allele Frequencies](chapters/chapter7.md)
* [Chapter 8. Sample Quality Control, Relatedness, and Ancestry in Hail](chapters/chapter8.md)
* [Chapter 9. From GWAS Estimates to Polygenic Scores](chapters/chapter9.md)
* [Chapter 10. Quantile–Quantile Plots and Calibration in Common- and Rare-Variant GWAS](chapters/chapter10.md)
* [Chapter 11. Bayesian Inference and Enrichment Tests](chapters/chapter11.md)
* [Chapter 12. De Novo Variant Burden Tests, Covariate Adjustment, and Residuals](chapters/chapter12.md)
* [Chapter 13. Category-Wide Association Studies, Effective Multiple-Testing Thresholds, and Noncoding Risk Inference](chapters/chapter13.md)
* [Chapter 14. Gene Set Over-Representation Analysis, Background Selection, and Enrichment Heatmaps](chapters/chapter14.md)
* [Chapter 15. Rank-Based Gene Set Enrichment Analysis, Permutations, and Fast GSEA](chapters/chapter15.md)
* [Chapter 16. Communities and Statistical Evidence in Gene Networks](chapters/chapter16.md)
* [Chapter 17. Weighted Gene Co-Expression Network Analysis and Module Eigengenes](chapters/chapter17.md)
* [Chapter 18. Regulatory Elements and Transcription Factor Motif Enrichment](chapters/chapter18.md)
* [Chapter 19. Inferring Transcription Factor Activity From Gene Expression](chapters/chapter19.md)
* [Chapter 20. Gene Regulatory Networks and Cell States](chapters/chapter20.md)
* [Chapter 21. Single-Cell Lineage and Trajectory Inference](chapters/chapter21.md)
* [Chapter 22. Segmentation-Free Spatial Transcriptomics, Ontology-Guided Annotation, and Spatial Inference](chapters/chapter22.md)
* [Chapter 23. Global Proteomics, Mass Spectrometry, and Unsupervised Clustering](chapters/chapter23.md)
* [Chapter 24. Inferring Kinase Activity From Phosphoproteomics](chapters/chapter24.md)
* [Chapter 25. Mutational Signatures in Cancer](chapters/chapter25.md)
* [Chapter 26. Copy Number Signatures and Whole-Genome Doubling in Cancer](chapters/chapter26.md)
* [Chapter 27. Molecular Subtypes and Multi-Omics Integration](chapters/chapter27.md)
* [Chapter 28. Data Lineage and Ablation Studies in Omics Pipelines and Models](chapters/chapter28.md)
* [Glossary](glossary.md)

---

## License

This book is licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). You may share it for non-commercial purposes if you give credit, without distributing modified versions. Commercial use and distribution of derivative works are not permitted. See [LICENSE](LICENSE) for details.

Figures and other material from third parties keep their original licenses, as noted in their captions.
