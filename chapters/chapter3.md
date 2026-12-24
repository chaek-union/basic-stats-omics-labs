# Chapter 3. Inferring Transcription Factor Activity From Gene Expression

A cytokine reaches a cell, a signaling cascade modifies a transcription factor, and the protein accumulates in the nucleus. Within an hour, dozens of genes change expression. The messenger RNA (mRNA) encoding the transcription factor barely changes. Which RNA measurement best captures the response?

A **transcription factor** (TF) is a protein that regulates transcription through interactions with DNA and other proteins. A measurement of its own transcript tells us how much of one input to protein synthesis is present. Its downstream targets can tell us something about what the protein has done. Reading this second signal requires a model of which genes respond, in which direction, and against what background.

---

## Where a Transcriptional Response Comes From

### Binding, Regulation, and the Time of Measurement

A binding site may be inaccessible in one cell type and exposed in another. A bound factor may require a coactivator to recruit the transcriptional machinery. Two cells with identical concentrations of a TF can therefore transcribe different genes. Conversely, different signaling pathways can converge on the same downstream response.

For a target transcript, the change in abundance over a short interval is approximately the amount synthesized minus the amount degraded. A long-lived transcript can remain abundant after synthesis slows. The measured RNA profile integrates past transcription over a time window that varies among genes. This is one reason why a TF activity score from RNA can lag behind a phosphorylation measurement of the same protein.

### From One Target to a Regulon

A **regulon** is a set of genes assigned to a common regulator. A positive regulatory edge means that more activity of the regulator is expected to increase transcription of the target in the modeled context. A negative edge means that the regulator represses the target. A rise in an activated target and a fall in a repressed target can thus support the same biological conclusion.

In a bulk tissue, cell abundance supplies another explanation. A tumor sample enriched in lymphocytes can contain more transcripts from lymphocyte-specific targets even when regulation inside each lymphocyte is unchanged. The distinction between activity per cell and abundance of the responding population matters before any statistical calculation begins.

---

## How Evidence Becomes a Regulatory Network

### Four Ways to Nominate a Target

Early regulatory maps brought together individual experiments that tested particular TF–gene pairs. Genome-wide assays and computational inference expanded the number of candidate relationships. The evidence supplied by these approaches differs. Chromatin immunoprecipitation followed by sequencing (ChIP-seq) locates DNA fragments associated with a protein. A motif search finds sequences compatible with binding. Expression data can identify genes that covary with a regulator. A targeted perturbation tests whether expression changes following altered regulator function, although part of the response may be indirect.

The study underlying [DoRothEA](https://saezlab.github.io/dorothea/) compared curated interactions, binding data, motif predictions and networks inferred from expression. A central question was whether a given set of targets could recover the regulator that had been perturbed in independent experiments ([Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118)). This changed how a network could be evaluated. A longer list of targets was useful only to the extent that it improved inference in the intended setting.

### Confidence and Direction Answer Different Questions

The original collection grouped TF–target evidence into confidence levels A through E. Well-supported interactions received higher confidence. An edge supported only by computational predictions could fall in E. The letters describe evidence behind the edge. They do not encode the direction of regulation or a measured fold change. An A-level repressor edge can carry a negative sign.

Restricting a network to the strongest evidence can leave only a handful of measured targets for a poorly studied regulator. Expanding the network adds information when the new targets respond coherently. It can dilute the signal when an interaction is inactive in the tissue being studied. Reporting both the evidence levels and the number of observed targets makes these cases distinguishable.

---

## What a Signed Expression Pattern Measures

### Defining a Contrast

Suppose expression rises from 20 to 40 normalized units in treated cells. The fold change is 40/20 = 2 and the log₂ fold change is 1. A fall from 40 to 20 gives −1. The log scale makes equal proportional changes in opposite directions comparable. Reversing the definition of treated and control reverses every sign in the contrast.

In Table 3-1, y is the log₂ fold change of each gene. The network weight x is 1 for activation, −1 for repression and 0 for a gene without an edge to this TF in the chosen network. A zero describes the information available to the model. It does not prove biological independence.

**Table 3-1. Opposite changes in activated and repressed targets support the same regulator.**

| Gene | Weight x | Change y | Product xy |
|---|---:|---:|---:|
| A | 1 | 2 | 2 |
| B | 1 | 1 | 1 |
| C | −1 | −2 | 2 |
| D | −1 | −1 | 1 |
| E | 0 | 1 | 0 |
| F | 0 | −1 | 0 |

The ordinary mean change across the four targets is zero. Multiplying each target change by its direction before averaging gives 1.5. The cancellation in the first calculation carries biological information that the signed calculation preserves.

### How a Regression Estimates Activity

In a **linear regression**, a response y is approximated by an intercept a plus a slope b times a predictor x. Here each point is a gene. The intercept describes a fitted background and the slope estimates the change associated with one unit of network weight. The residual e is what remains, so y = a + bx + e.

Least squares minimizes the sum of squared residuals. For a fixed slope, the residuals average to zero at the best intercept, so a equals the mean of y minus b times the mean of x. Subtracting the means from both variables reduces the problem to a line through the origin. The best slope equals the sum of the products of centered x and y divided by the sum of squared centered x values. The numerator measures whether the variables move together. The denominator accounts for the scale and spread of x.

Both means in Table 3-1 are zero. The numerator is 6 and the denominator is 4. The fitted slope is 1.5, the intercept is zero and the expected changes are 1.5, 1.5, −1.5, −1.5, 0 and 0. This agreement with the signed target average depends on the balanced weights. When activated targets greatly outnumber repressed targets, centering and the choice of background matter.

### From the Slope to a t Statistic

Two TFs can have the same slope even when their targets differ greatly in consistency. The four target residuals in Table 3-1 have magnitude 0.5. The two background residuals have magnitude 1. The sum of squared residuals is therefore 3. Estimating two coefficients uses two degrees of freedom, leaving 6 − 2 = 4. The estimated residual variance is 3/4.

A **standard error** measures how much an estimate would vary across repeated observations under the model. For the slope, its squared value is the residual variance divided by the centered sum of squares of x. Here the standard error is √(0.75/4) ≈ 0.433. Dividing 1.5 by 0.433 gives a **t statistic** of approximately 3.46. Doubling every y doubles the slope and its standard error, leaving the t statistic unchanged. A score of 3.46 cannot be read as a 3.46-fold increase in TF abundance.

The univariate linear model in [decoupleR](https://bioc-release.r-universe.dev/decoupleR/doc/manual.html) uses the slope t statistic as its activity score. DoRothEA supplies the relationships. The inference method determines how those relationships become numbers.

---

## Alternative Readings of the Same Regulon

### Rank Enrichment and VIPER

A few exceptionally large expression changes can dominate products of weights and changes. A rank-based method first orders genes along a response and asks whether a regulator's targets occur unusually often near the expected extremes. If the most induced gene changes from a fourfold to a fortyfold increase while keeping first place, its rank remains the same.

VIPER, short for Virtual Inference of Protein-activity by Enriched Regulon analysis, uses an analytic rank-based enrichment statistic. Its signed component rewards activated targets near the induced end and repressed targets near the opposite end. It can also use information about enrichment at either extreme when the regulatory direction is uncertain. Confidence weights modulate how much individual targets contribute ([Alvarez et al. 2016, Nature Genetics](https://doi.org/10.1038/ng.3593)). A large score depends on the network and on which genes were ranked. Removing weakly expressed genes changes the reference population.

### Shared Targets and Multiple Regression

Suppose regulators A and B have identical weights on every measured gene. A joint regression predicts a background plus b₁x + b₂x. It can estimate the sum b₁ + b₂, because any two coefficients with that sum give the same predictions. No amount of algebra can determine the two separate activities from these data.

With nearly identical weights, a small number of unique targets can determine which TF receives the larger coefficient. This instability is **multicollinearity**. A separate regression for each TF can assign high scores to both. A joint model asks how much unique information remains after accounting for the other regulator. Comparing the two results can reveal how much of the interpretation rests on shared genes.

---

## When Activity Scores Separate Cell Types

### A Benchmark With and Without a Known Answer

In perturbation experiments the identity of the manipulated regulator provides a partial answer key. In a heterogeneous sample of blood cells and a cultured cell line, activities are unknown. A different question is whether cells with the same independently assigned type group together. A benchmark spanning 13 single-cell protocols found that DoRothEA-derived activity profiles produced purer cell clusters than TF expression alone in that comparison ([Holland et al. 2020, Genome Biology](https://doi.org/10.1186/s13059-020-1949-z)).

Cluster purity is the fraction of observations assigned to the majority class within each cluster, aggregated across clusters. A cluster containing eight B cells and two T cells has purity 0.8. Splitting every cell into its own cluster gives perfect purity, so comparisons need a common clustering design. A score that recovers cell identity can still misidentify which upstream protein was perturbed.

### The Unit of Evidence

The usual reference distribution for a regression t statistic assumes independent errors with common variance and, for an exact small-sample test, normally distributed errors. Genes from the same pathway can violate those assumptions. A t statistic can remain a useful summary of agreement while its nominal probability exaggerates the evidence.

For a comparison of patients, a patient supplies a biological replicate. Thousands of target genes or cells from one person cannot supply thousands of independent patient responses. Evidence for a treatment effect comes from reproducible changes across the appropriate biological units. A defensible interpretation names the contrast, the responding cells, the target coverage and the alternatives left open by shared regulation.
