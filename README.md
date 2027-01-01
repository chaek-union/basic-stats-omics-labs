# Principles and Applications of Bioinformatics and Biostatistics in Omics

Author: [Joon-Yong An, Korea University](https://joonanlab.github.io/team/joonan)

*Last updated: January 1, 2027*

![Front cover of Principles and Applications of Bioinformatics and Biostatistics in Omics](assets/basic-stats-omics-labs-cover-en.png)

---

## About This Book

A sequencer reports a Phred quality score of 30 on a read that aligns equally well to two duplicated genes. A protein appears to rise after drug treatment even when it falls within every processing batch. A tumor genome records years of DNA damage while a blood sample captures a mixture of differentiating cells. How can these measurements tell us what happened inside a cell?

The distance between an assay readout and a biological conclusion is almost always a statistical question. Six reads supporting one allele and four supporting another can provide evidence for a heterozygous genotype. Twenty thousand hypothesis tests run together produce hundreds of small p-values even when no gene changed. Each chapter follows one inference from the physical measurement and counting unit to the probability model and limits of interpretation.

The book assumes a background in molecular biology and genetics and develops computing, statistical, and mathematical reasoning wherever a biological question calls for it. The book opens with folders, paths, permissions, and basic Unix commands, which a student needs in order to work with an AI agent and check what it has done. It then examines how raw observations are produced and mapped onto the genome: separating base-calling and alignment uncertainty from real sequence variation, reconciling genomic coordinate systems, GENCODE transcript hierarchies, and constrained interval overlaps, recognizing batch confounding before fitting a model, and controlling false discoveries when thousands of hypotheses are evaluated together. From that measurement basis, raw sequencing reads link individual genotypes to population allele frequencies, sample quality, relatedness, and genetic ancestry, and then to association inference, risk scoring, test calibration, covariate-adjusted de novo burden modeling, case-control rare-variant collapsing with external control harmonization and oligogenic inheritance, category-wide noncoding association studies, long-read-calibrated structural variant and tandem repeat inference, haplotype-resolved PacBio HiFi DNA methylation modeling, and integrated whole-genome and RNA-seq cis-eQTL mapping with Bayesian colocalization across cohorts and families.

Moving from DNA variation to gene regulation and cellular state raises parallel statistical questions. Evaluating gene-set or transcription-factor motif enrichment, recovering co-expression modules and gene regulatory networks, modeling single-base RNA modifications across antibody peaks and chemical-conversion stoichiometry, grounding single-cell RNA sequencing in adaptive quality control, reference mapping, donor-level pseudobulk differential expression, compositional testing, and cell-cell communication, auditing cell-type annotation through shrinkage-regularized out-of-reference uncertainty, ontology-guided marker consensus, and circularity-free cluster validation, reconstructing single-cell developmental trajectories, and mapping segmentation-free spatial transcriptomics all turn on defining a valid background set, null distribution, spatial prior, or dynamic model. The same probabilistic reasoning carries into mass-spectrometry proteomics, kinase activity inference from phosphoproteomics, mutational and copy number signatures in cancer genomes, multi-omics molecular subtyping, and longitudinal mixed-effects, survival, and joint modeling in clinical omics, closing with data lineage audits and ablation studies that separate genuine biological signal from hidden leakage, preprocessing shortcuts, and confounding.

---

## License

This book is licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). You may share it for non-commercial purposes if you give credit, without distributing modified versions. Commercial use and distribution of derivative works are not permitted. See [LICENSE](LICENSE) for details.

Figures and other material from third parties keep their original licenses, as noted in their captions.
