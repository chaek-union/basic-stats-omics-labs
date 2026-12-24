# Chapter 5. Molecular Subtypes and Multi-Omics Integration

Two breast tumors receive the same luminal A label from a panel of messenger RNAs. Their protein abundances tell a different story. One tumor shows a pattern associated with proliferation, while the other contains a strong contribution from stromal tissue. What would it mean for a molecular classification to change when proteins and phosphorylation sites enter the analysis?

A **molecular subtype** groups specimens by a recurring pattern of molecular measurements. The biological content of that label depends on the tumors sampled, the measurements included and the way similarities are defined. A classification can change because a newly measured process distinguishes the tumors. It can also change because one assay contributed many more variables than the others.

---

## From an Expression Pattern to a Latent Component

### Why a Tumor Can Belong Partly to Several Groups

A bulk tumor contains malignant cells, immune cells, fibroblasts and other cells. Programs such as proliferation can operate in several populations at once. Each observed transcript may therefore reflect multiple processes. Early work on expression-based cancer classification used nonnegative matrix factorization (NMF) to describe samples as combinations of recurring expression patterns called metagenes ([Brunet et al. 2004, PNAS](https://doi.org/10.1073/pnas.0308531101)).

A **latent component** is a pattern inferred from measured variables. An expression component rich in immune genes might reflect infiltration, expression changes within resident immune cells, or both. A component learned without cell counts has no automatic calibration in units of cells.

### A Factorization Small Enough to Inspect

Let V contain features in rows and tumors in columns. In V ≈ WH, each column of W gives a pattern across features. Each column of H gives the weights of the patterns in a particular tumor. The number of columns in W is the chosen factorization rank k. Table 5-1 uses two patterns and three features in arbitrary nonnegative units.

**Table 5-1. Two component profiles can reconstruct different tumor measurements.**

| Feature | Component P | Component I | Tumor A | Tumor B |
|---|---:|---:|---:|---:|
| Cell cycle marker | 4 | 0 | 12 | 4 |
| Immune marker | 0 | 4 | 4 | 12 |
| Shared marker | 2 | 2 | 8 | 8 |

Tumor A has component weights 3 and 1. Its first feature is 4 × 3 + 0 × 1 = 12. Tumor B has weights 1 and 3. The shared marker stays at 8 because it depends on the sum of the two weights. A feature can be abundant and still carry little information about which program dominates.

### Scale and Membership

Multiplying the first column of W by four and dividing the first row of H by four leaves every fitted value unchanged. The weights of A would now read 0.75 and 1. A rule that assigns A to the largest weight would flip its label. To compare contributions, the factorization needs a consistent scale convention. One convention normalizes each profile to sum to one and transfers its previous sum to the corresponding row of H.

With equally scaled profiles, A's fractional weights are 0.75 and 0.25. A second tumor with weights 0.51 and 0.49 receives the same label despite much weaker separation. A **membership score** describes relative loading under the chosen representation. It is neither a probability of correct classification nor an estimate of tumor purity.

---

## Why Negative Values Appear in Abundance Data

### The Reference Defines Zero

A protein abundance is nonnegative. A log₂ ratio to a pooled reference can be negative. An abundance of 4 against a reference of 8 gives a ratio of 0.5 and a log₂ ratio of −1. Setting the negative value to zero and leaving a value of zero unchanged would erase the difference between depletion and equality with the reference.

The Clinical Proteomic Tumor Analysis Consortium (CPTAC) study of breast cancer brought together somatic copy number, RNA, protein, phosphorylation and acetylation measurements ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). Its protein-based measurements used a common reference within each multiplexed experiment. RNA measurements used a computational reference. Matching patient identifiers and establishing comparable contrasts preceded the factorization.

### Standardization Changes the Biological Question

The arithmetic mean describes the center of a feature across tumors. The sample variance sums squared deviations from the mean and divides by the number of observations minus one, since the deviations must sum to zero. The square root of variance restores the original units. A **z score** subtracts the mean and divides by that standard deviation.

For three measurements 2, 4 and 6, the mean is 4 and the sample standard deviation is 2. Their z scores are −1, 0 and 1. A feature measured at 200, 400 and 600 gives the same standardized values. Each now describes relative position among the tumors. A small, noisy difference in a nearly constant feature can also expand under this transformation. In the CPTAC study the lowest 5% of features by standard deviation were removed before row standardization.

### Preserving Both Directions

The investigators split each standardized feature into two rows. The positive row stores the larger of z and zero. The negative row stores the larger of −z and zero. Thus (−1, 0, 1) becomes (0, 0, 1) and (1, 0, 0). Subtracting the second row from the first recovers the original values. One component can now load on relative depletion and another on relative abundance.

The transformation preserves the signed input but changes distances. Two values −1 and 1 are separated by 2 on the original line. Their two-row representations (0, 1) and (1, 0) are separated by √2. A preprocessing decision has changed the geometry that the algorithm sees.

---

## At What Stage Should the Assays Meet?

### Early Integration

In **early integration**, measurements from different assays are combined before fitting the joint model. If the columns refer to the same tumors in the same order, stacking RNA rows above protein rows creates one rectangular matrix. In a shared factorization, each assay has its own rows in W and all assays use the same sample weights H. This is the approach used in the integrated breast cancer analysis.

Each feature contributes a term to the loss. Under squared error, 10,000 standardized RNA features with mean squared residual 0.2 contribute 2,000 units. A block of 500 standardized proteins with the same mean residual contributes 100. Equalizing the scale of individual features leaves the larger assay with twenty times the total cost. Dividing each block's squared loss by its feature count would give each assay equal average influence. Other losses require their own weighting rationale.

The study retained features measured in all included tumors. This makes the joint matrix complete but favors consistently detected molecules. If a phosphosite is missing preferentially when its abundance is low, the retained features can differ biologically from the discarded ones.

### Late Integration

In **late integration**, each assay first yields a result such as a partition of the samples. The results are then combined. A label of group 1 in RNA has no inherent correspondence to group 1 in protein. Pairwise membership avoids this alignment problem. Define a value of one for a pair in the same group and zero for a separated pair.

Table 5-2 illustrates a possible late integration using three independently fitted assays. It is a teaching comparison with the CPTAC study's early integration.

**Table 5-2. Agreement across assays can be expressed without matching cluster names.**

| Tumor pair | RNA | Protein | Phosphosites | Mean agreement |
|---|---:|---:|---:|---:|
| A and B | 1 | 1 | 0 | 2/3 |
| A and C | 0 | 0 | 0 | 0 |
| B and C | 0 | 0 | 1 | 1/3 |

A and B agree in two assays. The phosphorylation result instead groups B with C. Averaging expresses the disagreement but discards the magnitude of the differences that produced each partition. Once the original matrices have been reduced to labels, a borderline assignment and a decisive assignment cast equal votes.

### Intermediate Integration

An intermediate strategy learns representations for each assay while allowing information to pass between them. In a coupled factorization, separate sample weights can be penalized for departing from a shared pattern. A small penalty lets assays disagree. A large penalty pushes them toward a common representation. Comparing the unexplained variation in each assay helps reveal whether a forced consensus has hidden a specific signaling program.

---

## Why Repeated Factorizations Produce Different Clusters

### The Criterion for a Good Reconstruction

In the Brunet approach implemented in the R package [NMF](https://search.r-project.org/CRAN/refmans/NMF/help/nmf.html), a generalized Kullback–Leibler loss compares observed values v with positive predictions μ. Each term is v log(v/μ) − v + μ. It reaches its minimum of zero at μ = v. For positive v the derivative with respect to μ is 1 − v/μ. If v exceeds μ, the derivative is negative, so increasing the prediction lowers the cost.

The algorithm alternates updates of W and H. With W fixed, a component's weight rises when the features it emphasizes are systematically underpredicted. Holding H fixed then lets the profiles adjust. The two matrices together form a problem with multiple possible local solutions. Random initializations explore some of these alternatives. For standardized, sign-split proteomic data, this loss measures reconstruction of transformed features. The values are not literal counts of independent molecular events.

### Consensus Across Runs

A **consensus matrix** records how often two samples cluster together across repeated fits ([Monti et al. 2003, Machine Learning](https://doi.org/10.1023/A:1023949509487)). If both tumors appear in 40 resamples and share a cluster in 32, the consensus is 32/40 = 0.8. With only random initializations and no subsampling, every pair is present on every run. Those repeats measure optimization stability. Resampling people addresses variation in the cohort.

A dispersion measure can average 4(c − 0.5)² over consensus values c. It assigns 1 to pairs that always agree or always separate and 0 to pairs split evenly between the two outcomes. A stable partition can still be determined by an instrument batch. Stability is evidence about repeatability under a specified perturbation.

### How the Breast Cancer Study Chose Four Groups

The investigators evaluated ranks 2 through 8 with 50 random starts per rank. To assess whether a hierarchy represented the consensus, they converted agreement into dissimilarity and built a tree. For a pair of tumors the **cophenetic distance** is the height at which their branches first merge. Correlating those heights with the original pairwise dissimilarities measures how faithfully the hierarchy represents the data.

They selected the maximum product of cophenetic correlation and dispersion over ranks 3 through 8. The integrated data yielded four groups. The final analysis used 1,000 random initializations and assigned tumors according to their largest loading. Tumors whose largest fractional weight exceeded 0.5 formed cluster cores. The study's choice of ranks and threshold defined the resolution of this analysis. Applying the same values to another cohort would require a new justification.

---

## What Changed When Protein Measurements Entered the Classification?

### A Discordance Worth Explaining

The RNA-based PAM50 panel assigns intrinsic breast cancer subtypes. The integrated basal-inclusive group contained nearly every PAM50 basal tumor, while the luminal B-inclusive group also contained a subset of PAM50 luminal A tumors. The integrated luminal groups differed in stromal infiltration and mutation patterns. These differences suggested testable explanations for the discordance. A tumor's expression label and its position in a joint molecular classification summarize different evidence.

A bulk stromal signal may vary with tissue composition. A high phosphosite abundance can also result from more parent protein. Independent histology and comparisons with protein-adjusted site changes help distinguish those explanations. The component loadings identify which measurements led to a subgroup and which independent observations might clarify it.

### Discovery and Validation Use Different Evidence

If a protein helped define the clusters, testing its abundance across those clusters on the same patients reuses information. A small probability under a test that assumes fixed, independently supplied labels can overstate evidence for a new biomarker. Even a correction for many tested proteins does not remove that selection effect.

An independent cohort allows a more demanding question. With the original feature definitions, transformations and profiles fixed, do new patients receive similar assignments, and do the biological differences recur? If independently refitted profiles are used instead, the study tests whether a pattern can be rediscovered. Both questions matter. The first evaluates a classifier that could travel between studies. The second evaluates the reproducibility of a proposed biological subtype.
