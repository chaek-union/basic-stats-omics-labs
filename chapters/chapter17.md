# Chapter 17. Inferring Transcription Factor Activity From Gene Expression

A cytokine reaches a cell, a signaling cascade modifies a transcription factor, and the protein accumulates in the nucleus. Within an hour, dozens of genes change expression. The messenger RNA (mRNA) encoding the transcription factor barely changes. Which RNA measurement best captures the response (**Figure 17-1**)?

![Two RNA measurements after a cytokine signal](../assets/figures/ch17_fig01_signal_v2.png)

**Figure 17-1. Two RNA measurements after a cytokine signal.** A signaling cascade modifies an existing transcription factor (TF). More of the protein reaches the nucleus, where it can activate a target gene. The target RNA can increase while the RNA encoding the TF changes little.

A **transcription factor** (TF) is a protein that regulates transcription through interactions with DNA and other proteins. A measurement of its own transcript tells us how much of one input to protein synthesis is present. Its downstream targets can tell us something about what the protein has done. Reading this second signal requires a model of which genes respond, in which direction, and against what background.

---

## From a Tube of RNA to a Column of Numbers

Transcription produces RNA from a DNA template. The amount of a particular RNA in a cell depends on synthesis and removal. A pulse of transcription can leave a long-lived RNA abundant well after production has stopped. A change in RNA degradation can also change abundance while transcription stays constant. Assigning a measured change to a transcription factor therefore requires evidence from more than one transcript.

<iframe src="../assets/animations/ch17-rna-pulse.html" title="Two RNA pools after the same transcription pulse" loading="lazy" style="display:block;width:100%;height:455px;margin:1.5em 0 1em;border:0">

![Two RNA pools after the same transcription pulse](../assets/animations/ch17-rna-pulse.png)

</iframe>

A late sample can contain abundant RNA even when both genes have stopped producing it. The sequencing library captures fragments of the molecules still present at collection.

### What an RNA Sequencing Count Measures

In a typical bulk RNA sequencing experiment, RNA molecules from a specimen contribute fragments to a sequencing library. Sequencing produces short reads that can be assigned to genes or transcripts using their sequences. A gene count is the number of assigned units under a specified counting rule. The same read may match multiple isoforms. In paired-end sequencing, two reads can come from a single fragment (**Figure 17-2**).

![Two reads can describe one fragment](../assets/figures/ch17_fig02_fragment_v2.png)

**Figure 17-2. Two reads can describe one fragment.** The reads start at opposite ends of a single library fragment. Both map to the same transcript in this example. Counting the pair once preserves the fragment as the unit of observation.

Suppose a gene accounts for 100 of one million assigned fragments in one library and 200 of two million in another. The raw count doubled. The share of the library stayed at one in ten thousand. The counts per million are (100 / 1,000,000) × 1,000,000 = 100 in the first library and (200 / 2,000,000) × 1,000,000 = 100 in the second. This simple comparison explains why sequencing depth matters. A few very abundant transcripts can also change the denominator for every other gene. More elaborate normalizations estimate scale from the behavior of many genes.

Within a gene, length is often similar across samples. Across genes, a long transcript can yield more fragments per molecule than a short one. Comparing two conditions for the same gene and comparing two different genes in one sample require different interpretations of a large count.

### From Counts to a Response Variable

A gene-by-sample matrix has a column for each specimen. A contrast summarizes a biological comparison (such as treated versus control) by condensing several sample columns into one estimated difference per gene. For example, two control replicates with normalized values of 18 and 22 give a mean of 20. Two treated replicates with values of 36 and 44 give a mean of 40. The ratio of those means is two. If the treated values were 1 and 79, the same mean would conceal far greater uncertainty (**Figure 17-3**).

![The same mean can hide very different replicates](../assets/figures/ch17_fig03_replicates_v2.png)

**Figure 17-3. The same mean can hide very different replicates.** Circles mark individual measurements and diamonds mark their means. The two possible treated pairs have the same midpoint of 40, but one spans 8 units and the other spans 78.

In many analyses a count model estimates the change and its uncertainty together. The comparison might then use estimated log fold changes or signed test statistics. A signed statistic gives relatively less influence to an imprecise change of the same magnitude. A zero count also makes an unmodified log ratio undefined. Adding an arbitrary constant can dominate changes at low counts, so the choice of response belongs in the definition of an activity score.

---

## Where a Transcriptional Response Comes From

An RNA measurement captures molecules that have accumulated by the time of sampling. How can two cells with the same amount of a TF produce different amounts of its target RNA?

### Binding, Regulation, and the Time of Measurement

A binding site may be inaccessible in one cell type and exposed in another. A bound factor may require a coactivator to recruit the transcriptional machinery. Two cells with identical concentrations of a TF can therefore transcribe different genes. Conversely, different signaling pathways can converge on the same downstream response (**Figure 17-4**).

![A binding site can be exposed in only one cell type](../assets/figures/ch17_fig04_access_v2.png)

**Figure 17-4. A binding site can be exposed in only one cell type.** The same segment of DNA lies against a nucleosome in one cell and between nucleosomes in the other. At the exposed site a TF can bind and, with a coactivator, help recruit RNA polymerase.

For a target transcript, the change in abundance over a short interval is approximately the amount synthesized minus the amount degraded. A long-lived transcript can remain abundant after synthesis slows. The measured RNA profile integrates past transcription over a time window that varies among genes. This is one reason why a TF activity score from RNA can lag behind a phosphorylation measurement of the same protein.

### From One Target to a Regulon

A **regulon** is a set of genes assigned to a common regulator. A positive regulatory edge means that more activity of the regulator is expected to increase transcription of the target in the modeled context. A negative edge means that the regulator represses the target. A rise in an activated target and a fall in a repressed target can thus support the same biological conclusion (**Figure 17-5**).

![A regulator can drive two targets in opposite directions](../assets/figures/ch17_fig05_regulon_v2.png)

**Figure 17-5. A regulator can drive two targets in opposite directions.** An arrow marks activation of A and a blunt end marks repression of C. With higher TF activity, more RNA from A and less from C both support the same inference.

In a bulk tissue, cell abundance supplies another explanation. A tumor sample enriched in lymphocytes can contain more transcripts from lymphocyte-specific targets even when regulation inside each lymphocyte is unchanged. The distinction between activity per cell and abundance of the responding population matters before any statistical calculation begins.

---

## How Evidence Becomes a Regulatory Network

A TF can bind near a gene without changing its transcription. The reverse is possible too. Changing TF activity can affect a gene through another regulator. What evidence would distinguish these explanations?

### Four Ways to Nominate a Target

Early regulatory maps brought together individual experiments that tested particular TF–gene pairs. Genome-wide assays and computational inference expanded the number of candidate relationships. The evidence supplied by these approaches differs. Chromatin immunoprecipitation followed by sequencing (ChIP-seq) locates DNA fragments associated with a protein. A motif search finds sequences compatible with binding. Expression data can identify genes that covary with a regulator. A targeted perturbation tests whether expression changes following altered regulator function, although part of the response may be indirect (**Figure 17-6**).

![Two paths can explain a perturbation response](../assets/figures/ch17_fig06_evidence_v2.png)

**Figure 17-6. Two paths can explain a perturbation response.** A change in TF activity can affect a target directly or through an intermediate regulator. A motif and a ChIP-seq signal near the target help assess the direct path. Covariation and a response to perturbation alone cannot distinguish the paths.

The study underlying [DoRothEA](https://saezlab.github.io/dorothea/) compared curated interactions, binding data, motif predictions and networks inferred from expression. A central question was whether a given set of targets could recover the regulator that had been perturbed in independent experiments ([Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118)). This changed how a network could be evaluated. A longer list of targets was useful only to the extent that it improved inference in the intended setting.

### Confidence and Direction Answer Different Questions

The original collection grouped TF–target evidence into confidence levels A through E. Well-supported interactions received higher confidence. An edge supported only by computational predictions could fall in E. The letters describe evidence behind the edge. They do not encode the direction of regulation or a measured fold change. An A-level repressor edge can carry a negative sign.

Restricting a network to the strongest evidence can leave only a handful of measured targets for a poorly studied regulator. Expanding the network adds information when the new targets respond coherently. It can dilute the signal when an interaction is inactive in the tissue being studied. Reporting both the evidence levels and the number of observed targets makes these cases distinguishable.

Consider a hypothetical factor with eight A targets and four B targets. The original study sought the most stringent evidence cutoff that still supplied at least ten targets. A alone supplies eight. Including B brings the count to twelve, and B becomes the confidence level of the assembled regulon. The eight individual A edges retain their original ratings. The minimum of ten was a choice in the construction of that resource ([Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118)) (**Figure 17-7**).

![Adding level B edges keeps the original A ratings intact](../assets/figures/ch17_fig07_confidence_v2.png)

**Figure 17-7. Adding level B edges keeps the original A ratings intact.** Each spoke connects the TF to one target. Eight A edges fall short of the ten-target minimum. Including all four B edges brings the total to twelve, giving the regulon level B.

---

## What a Signed Expression Pattern Measures

Imagine a factor that activates one gene and represses another. If the first rises by one unit and the second falls by one, their mean change is zero. Their directions together suggest a coherent response.

<iframe src="../assets/animations/ch17-sign-reflection.html" title="Reflecting the response of a repressed target" loading="lazy" style="display:block;width:100%;height:455px;margin:1.5em 0 1em;border:0">

![Reflecting the response of a repressed target](../assets/animations/ch17-sign-reflection.png)

</iframe>

Multiplying the second change by −1 reflects it across zero. Both targets now contribute +1 to the signed average.

If both edges are entered as activating, the two observed changes cancel in a signed score as well. [Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118) found that factors capable of both activation and repression were harder to recover than factors with a single mode of action in several collections of targets, including those based on binding data. A binding experiment can correctly identify both targets while leaving their opposite responses unresolved.

### Defining a Contrast

Suppose expression rises from 20 to 40 normalized units in treated cells. The fold change is 40/20 = 2 and the log₂ fold change is 1. A fall from 40 to 20 gives −1. The log scale makes equal proportional changes in opposite directions comparable. Reversing the definition of treated and control reverses every sign in the contrast.

In **Table 17-1**, y is the log₂ fold change of each gene. The network weight x is 1 for activation, −1 for repression and 0 for a gene without an edge to this TF in the chosen network. A zero describes the information available to the model. It does not prove biological independence.

**Table 17-1. Opposite changes in activated and repressed targets support the same regulator.**

| Gene | Weight x | Change y | Product xy |
|---|---:|---:|---:|
| A | 1 | 2 | 2 |
| B | 1 | 1 | 1 |
| C | −1 | −2 | 2 |
| D | −1 | −1 | 1 |
| E | 0 | 1 | 0 |
| F | 0 | −1 | 0 |

The four target changes average (2 + 1 − 2 − 1) / 4 = 0. After weighting, the same four genes give (2 + 1 + 2 + 1) / 4 = 1.5 (**Figure 17-8**). Including E and F in the denominator would answer a different question. Neither gene belongs to this regulon.

![Four targets agree after their signs are applied](../assets/figures/ch17_fig08_contributions_v3.png)

**Figure 17-8. Four targets agree after their signs are applied.** (a) Paired bars compare each gene's observed log₂ fold change y against its signed contribution xy from Table 17-1: A and B keep their values, C and D flip sign, and unassigned genes E and F become zero. (b) Across regulon targets A–D, the unsigned mean cancels to 0.0 whereas the signed mean reaches +1.5.

### The Direction of the Regression

In a conventional expression analysis one might fix a gene and ask how its abundance depends on treatment across patients. Here we fix a regulator and ask whether genes with different regulatory weights have different responses. The six observations in **Table 17-1** are genes. The single slope summarizes a pattern across them. That change of observational unit determines what the residuals mean.

Imagine placing each gene on a graph with network weight on the horizontal axis and expression change on the vertical axis. The two activated genes have horizontal coordinate 1 and average height 1.5. The repressed pair has coordinate −1 and average height −1.5. The background pair lies at zero with mean zero. A rising line passes through all three group means even though none of the individual measurements sits exactly on it.

### How a Regression Estimates Activity

In a **linear regression**, a straight line approximates the measured response y from a predictor x as an intercept a plus a slope b times x. Here each point is a gene: the intercept sets a fitted background level, and the slope estimates how much expression changes per unit of network weight. Fitting the model means choosing the line that passes closest to the measured genes; each point on that line is a **fitted value**, and the leftover gap e between the measured gene and the line is the **residual**, so y = a + bx + e.

Least squares minimizes the sum of squared residuals. For a fixed slope, the residuals average to zero at the best intercept, so a equals the mean of y minus b times the mean of x. Subtracting the means from both variables reduces the problem to a line through the origin. The best slope equals the sum of the products of centered x and y divided by the sum of squared centered x values. The numerator measures whether the variables move together. The denominator accounts for the scale and spread of x.

Both means in **Table 17-1** are zero. The products sum to 6, and the squared weights sum to 4. Thus b = 6 / 4 = 1.5. The intercept is zero and the expected changes are 1.5, 1.5, −1.5, −1.5, 0 and 0. This agreement with the signed target average depends on the balanced weights. When activated targets greatly outnumber repressed targets, centering and the choice of background matter.

**Figure 17-9** follows each gene from its network weight to its fitted response. The two background genes contribute to the residual variation even though their weights are zero.

![A gene can influence the residual variance without moving the slope](../assets/figures/ch17_fig09_fit_v2.png)

**Figure 17-9. A gene can influence the residual variance without moving the slope.** Each circle is one gene. Diamonds mark the predictions at the three weights. The vertical distances from E and F to the line are the largest, yet both genes sit at the mean weight.

### Deriving the Least-Squares Slope

To choose a single best line across all six genes, least squares scores every candidate line by its total squared mismatch, the sum of squared residuals. Squaring prevents positive and negative misses from canceling out and penalizes large errors more strongly than small ones. Let x̄ and ȳ be the sample means. For any slope b write the fitted value as a + bxᵢ. Increasing the intercept a moves every prediction up by the same amount. If the residuals have a positive mean, shifting the line up by that mean reduces the sum of squares. The best intercept must make their sum zero, which gives a = ȳ − bx̄.

After substitution the residual becomes (yᵢ − ȳ) − b(xᵢ − x̄). Define Sxx as the sum of squared centered x values, Syy as the corresponding sum for y, and Sxy as the sum of their centered products. Expanding and collecting the squares gives

S(b) = Syy − 2b Sxy + b² Sxx.

For **Table 17-1** this is 12 − 12b + 4b². Completing the square gives 3 + 4(b − 1.5)². The minimum is 3 and occurs at b = 1.5. In general, differentiating gives −2 Sxy + 2b Sxx. Equating the slope of this loss to zero gives b = Sxy/Sxx whenever Sxx is positive. If every gene has the same weight, Sxx is zero. No comparison among weights is possible, however many genes we observed (**Figure 17-10**).

![The least-squares line lies between two equally poor fits](../assets/figures/ch17_fig10_loss_v3.png)

**Figure 17-10. The least-squares line lies between two equally poor fits.** (a) Three candidate slopes through the origin overlaid on the six genes from Table 17-1: a flat line (b = 0) and an overly steep line (b = 3.0) both miss the targets badly, whereas b = 1.5 passes through the group means. (b) The sum of squared residuals S(b) = 3 + 4(b − 1.5)² equals 12 at slopes 0 and 3 and reaches its minimum of 3 at b = 1.5.

### Why the Slope Has a Sampling Distribution

Suppose the underlying mean response is α + βxᵢ and the observed value is that mean plus an error εᵢ. Imagine repeating the experiment with the same network. Different measurements give different fitted slopes. Substituting this model into the slope formula gives

b = β + Σᵢ[(xᵢ − x̄)εᵢ] / Sxx.

This expression separates two sources of precision. Less noise reduces the variability of the numerator. More spread among the predictor values increases the denominator. Adding background genes at the mean of x leaves Sxx unchanged in this balanced example. These genes can help estimate noise without directly sharpening the contrast between positive and negative targets.

### Why Two Degrees of Freedom Disappear

After fitting a line, the residuals obey two constraints. Their sum is zero because the intercept was fitted. Their weighted sum with weights xᵢ is zero because the slope was fitted. The second condition follows by differentiating the total squared error with respect to b. With six genes and two independent constraints, only four residual directions are free to vary. In symbols, Σᵢeᵢ = 0 and Σᵢxᵢeᵢ = 0.

<iframe src="../assets/animations/ch17-residual-balance.html" title="Four independent choices among six residuals" loading="lazy" style="display:block;width:100%;height:455px;margin:1.5em 0 1em;border:0">

![Four independent choices among six residuals](../assets/animations/ch17-residual-balance.png)

</iframe>

Denoting the residuals of the six genes by A through F, the weighted sum requires A + B = C + D, so C = A + B − D. The ordinary sum then fixes F = −2(A + B) − E. Choosing A, B, D and E determines the entire set.

A **degree of freedom** counts how many independent values are still free to vary after model constraints lock the rest in place. Here six genes supply six residuals, but fitting an intercept and a slope ties two of them down, leaving four independent directions of noise. Under independent errors with common variance, fitting two coefficients absorbs two directions of noise along with the signal. Dividing the residual sum of squares by four estimates the original variance in this example. Dividing by six would systematically underestimate it.

### From the Slope to a t Statistic

Two TFs can have the same slope even when their targets differ greatly in consistency. The four target residuals in **Table 17-1** have magnitude 0.5. The two background residuals have magnitude 1. The sum of squared residuals is therefore 3. Estimating two coefficients uses two degrees of freedom, leaving 6 − 2 = 4. The estimated residual variance is 3/4.

A **standard error** measures how much an estimate would vary across repeated experiments under the model; a wide standard error means the slope is uncertain. For the slope, its squared value is the residual variance divided by the centered sum of squares of x. Here the standard error is √(0.75/4) ≈ 0.433. Dividing the estimated slope by its standard error turns it into a dimensionless signal-to-noise ratio, the **t statistic**: 1.5 / 0.433 ≈ 3.46. Doubling every y doubles both the slope and its standard error, leaving the t statistic unchanged. A score of 3.46 therefore measures consistency relative to noise rather than a 3.46-fold increase in TF abundance (**Figure 17-11**).

![The slope and its uncertainty change together](../assets/figures/ch17_fig11_scale_v3.png)

**Figure 17-11. The slope and its uncertainty change together.** (a) Fitted slopes and ±1 standard error intervals for the original responses (1.50 ± 0.433) and for doubled responses (3.00 ± 0.866). (b) Dividing slope by standard error yields the same t statistic of 3.46 in both conditions because the scale factor cancels.

The univariate linear model in [decoupleR](https://bioc-release.r-universe.dev/decoupleR/doc/manual.html) uses the slope t statistic as its activity score. DoRothEA supplies the relationships. The inference method determines how those relationships become numbers.

### Where Student’s t Distribution Comes From

If errors are independent normal variables with known common standard deviation σ, the centered slope divided by σ/√Sxx is standard normal because its numerator is a weighted sum of normal errors. In practice, however, σ is unknown and must be estimated from the same few genes. When the residuals happen by chance to look unusually tight, the estimated denominator shrinks and the ratio spikes, producing heavier tails than a normal bell curve, especially when few residual degrees of freedom remain.

The sum of the squares of ν independent standard normal variables has a chi-squared distribution with ν degrees of freedom. Under the normal linear model, projecting the error vector onto the subspace spanned by the intercept and model predictor and onto its orthogonal residual subspace separates independent normal components. The residual sum of squares divided by σ² therefore has a chi-squared distribution with n − 2 degrees of freedom and is independent of the fitted slope.

Dividing a standard normal variable by the square root of an independent chi-squared variable divided by its degrees of freedom gives **Student’s t distribution**. Write Z = (b − β) / (σ / √Sxx) and Q = Σᵢeᵢ² / σ². For the six genes, t = Z / √(Q / 4). With four degrees of freedom the middle 95% extends approximately from −2.776 to 2.776. The model-based 95% interval for the slope is 1.5 ± 2.776 × 0.433, or about 0.30 to 2.70 (**Figure 17-12**).

![Estimating the error scale gives heavier tails](../assets/figures/ch17_fig12_tails_v2.png)

**Figure 17-12. Estimating the error scale gives heavier tails.** The solid curve shows the t distribution with four degrees of freedom. The dashed curve shows the standard normal density. Each shaded tail beyond ±2.776 contains 2.5% of the t distribution.

Genes can share upstream signals or measurement errors. Their residuals may then be correlated, violating the calculation above. A slope statistic can still rank candidate regulators, but a reference t distribution may give misleading tail probabilities. Replicated treatment contrasts and independent perturbations supply evidence that a gene-level fit alone cannot provide.

---

## Alternative Readings of the Same Regulon

A very large response in one gene can dominate a signed average. Another regulator may share that gene. Ranking responses addresses the influence of magnitude. Fitting both regulators addresses the attribution of a shared response.

### Rank Enrichment and VIPER

A few exceptionally large expression changes can dominate products of weights and changes. To resist single-gene outliers, a rank-based method replaces raw fold changes with each gene's position in the sorted list and asks whether a regulator's targets cluster unusually often near the expected extremes. If the most induced gene jumps from a fourfold to a fortyfold increase while keeping first place, its log₂ change rises from 2 to about 5.32 while its rank stays the same (**Figure 17-13**).

![The highest response can grow without changing the order](../assets/figures/ch17_fig13_ranks_v3.png)

**Figure 17-13. The highest response can grow without changing the order.** (a) Log₂ fold changes of the six genes from Table 17-1 when gene A is fourfold (2.00) versus fortyfold (5.32), with all other genes unchanged. (b) Descending ranks match exactly across both profiles (1, 2.5, 2.5, 4.5, 4.5, 6), preserving both gene A's top rank and the ties between B/E and D/F.

VIPER, short for Virtual Inference of Protein-activity by Enriched Regulon analysis, uses an analytic rank-based enrichment statistic. Its signed component rewards activated targets near the induced end and repressed targets near the opposite end. It can also use information about enrichment at either extreme when the regulatory direction is uncertain. Confidence weights modulate how much individual targets contribute ([Alvarez et al. 2016, Nature Genetics](https://doi.org/10.1038/ng.3593)). A large score depends on the network and on which genes were ranked. Removing weakly expressed genes changes the reference population.

### Shared Targets and Multiple Regression

Suppose regulators A and B have identical weights on every measured gene. A joint regression predicts a background plus b₁x + b₂x, which depends only on the sum b₁ + b₂. Because any split with the same total produces the exact same prediction for every gene, the separate contributions are unidentifiable: for the six genes, (1.5, 0), (0.75, 0.75) and (0, 1.5) all reproduce the fitted line, and no amount of algebra can separate the two activities from these data (**Figure 17-14**).

![Many pairs of slopes give the same fitted responses](../assets/figures/ch17_fig14_nonidentifiability_v3.png)

**Figure 17-14. Many pairs of slopes give the same fitted responses.** (a) Stacked contributions of regulator A (b₁) and regulator B (b₂) for three pairs, (1.5, 0), (0.75, 0.75) and (0, 1.5), all summing to the same combined slope of 1.5. (b) All equivalent pairs lie along the diagonal ridge b₁ + b₂ = 1.5, leaving every gene's predicted response unchanged.

With nearly identical weights, a small number of unique targets can determine which TF receives the larger coefficient. Such strong linear dependence among predictors, called **multicollinearity**, makes the individual coefficient estimates unstable. A separate regression for each TF can assign high scores to both. A joint model asks how much unique information remains after accounting for the other regulator. Comparing the two results can reveal how much of the interpretation rests on shared genes.

### How Much Information Is Unique to a Regulator?

Suppose one regulator's weights can be predicted from the weights of a second. Regress the first weight vector on the second with an intercept. The residual vector contains the part unique to the first predictor in this linear comparison. Remove the second predictor's contribution from the response in the same way. The slope between the two residual vectors is the first regulator's coefficient in the joint model.

If the second predictor explains 90% of the first predictor's centered sum of squares (R² = 0.90), only the remaining 10% (1 − R² = 0.10) is unique information available to estimate its separate effect. Because that effective predictor spread shrinks tenfold, with the same residual noise the coefficient variance is multiplied by 1/0.1 = 10 and the standard error by √10 ≈ 3.16. A regulator with several unique targets can therefore be easier to distinguish than a regulator with hundreds of shared targets. If the predictors agree exactly, no amount of precision on those shared targets can identify separate coefficients (**Figure 17-15**).

![Shared target weights reduce precision](../assets/figures/ch17_fig15_precision_v3.png)

**Figure 17-15. Shared target weights reduce precision.** (a) Partition of regulator A's predictor variation into the fraction explained by B (R²) and the unique fraction remaining for A (1 − R²) when R² is 0%, 50% and 90%. (b) Standard error multiplier 1 / √(1 − R²) rises from 1.00× at R² = 0% to 1.41× at 50% and 3.16× at 90% for the same noise and predictor scale.

<iframe src="../assets/animations/ch17-projection.html" title="The part of a regulatory profile that distinguishes two factors" loading="lazy" style="display:block;width:100%;height:455px;margin:1.5em 0 1em;border:0">

![The part of a regulatory profile that distinguishes two factors](../assets/animations/ch17-projection.png)

</iframe>

The length of the perpendicular segment measures how much of profile A remains after accounting for B. For profiles of unit length, a segment of length 0.32 leaves about 10% of the original variation because 0.32² ≈ 0.10.

---

## When Activity Scores Separate Cell Types

A regulator can appear more active in a tissue sample simply because cells that express its targets are more abundant there. Cell identity is part of the interpretation (**Figure 17-16**).

![Cell composition changes the amount of target RNA in bulk](../assets/figures/ch17_fig16_mixture_v2.png)

**Figure 17-16. Cell composition changes the amount of target RNA in bulk.** Blue cells are lymphocytes. They account for two of eight cells in sample 1 and six of eight in sample 2. If only lymphocytes express the target and each makes the same contribution, the pooled amount triples.

### A Benchmark With and Without a Known Answer

In perturbation experiments the identity of the manipulated regulator provides a partial answer key. In a heterogeneous sample of blood cells and a cultured cell line, activities are unknown. A different question is whether cells with the same independently assigned type group together. A benchmark spanning 13 single-cell protocols found that DoRothEA-derived activity profiles produced purer cell clusters than TF expression alone in that comparison ([Holland et al. 2020, Genome Biology](https://doi.org/10.1186/s13059-020-1949-z)).

Cluster purity is the fraction of observations assigned to the majority class within each cluster, aggregated across clusters. A cluster containing eight B cells and two T cells has purity 8 / 10 = 0.8. Splitting every cell into its own cluster gives perfect purity, so comparisons need a common clustering design. A score that recovers cell identity can still misidentify which upstream protein was perturbed.

<iframe src="../assets/animations/ch17-partition.html" title="Changing cluster boundaries around the same ten cells" loading="lazy" style="display:block;width:100%;height:455px;margin:1.5em 0 1em;border:0">

![Changing cluster boundaries around the same ten cells](../assets/animations/ch17-partition.png)

</iframe>

The ten cells keep their original labels throughout. Purity rises from 0.8 to 1 as the clusters split. Comparing two activity scores therefore requires keeping the cell labels and the clustering procedure fixed.

### The Unit of Evidence

The usual reference distribution for a regression t statistic assumes independent errors with common variance and, for an exact small-sample test, normally distributed errors. Genes from the same pathway can violate those assumptions. A t statistic can remain a useful summary of agreement while its nominal probability exaggerates the evidence.

For a comparison of patients, a patient supplies a biological replicate. Thousands of target genes or cells from one person cannot supply thousands of independent patient responses. Evidence for a treatment effect comes from reproducible changes across the appropriate biological units (**Figure 17-17**).

![Cells from the same patient share a biological source](../assets/figures/ch17_fig17_replication_v2.png)

**Figure 17-17. Cells from the same patient share a biological source.** Each diamond summarizes four cells from one patient. The dashed line connects the three observations used for comparison. A comparison across patients uses those summaries as independent observations when the patients were sampled independently.

A defensible interpretation names the contrast, the responding cells, the target coverage and the alternatives left open by shared regulation.
