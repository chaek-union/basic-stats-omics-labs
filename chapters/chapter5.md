# Chapter 5. Inferring Transcription Factor Activity From Gene Expression

A cytokine reaches a cell, a signaling cascade modifies a transcription factor, and the protein accumulates in the nucleus. Within an hour, dozens of genes change expression. The messenger RNA (mRNA) encoding the transcription factor barely changes. Which RNA measurement best captures the response (Figure 5-1)?

![Input to TF synthesis → Regulatory protein → Downstream response](../assets/figures/ch05_fig01_passage_010.png)

**Figure 5-1. Two RNA readouts of a cytokine response.** The transcript encoding a transcription factor (TF) supplies an input to protein synthesis. Expression of downstream targets can change within an hour even when that transcript barely changes.

<iframe src="../assets/animations/ch05-010.html" title="Cell receives cytokine → Protein relocalization → Regulation at DNA" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cell receives cytokine → Protein relocalization → Regulation at DNA](../assets/animations/ch05-010.png)

</iframe>

A **transcription factor** (TF) is a protein that regulates transcription through interactions with DNA and other proteins. A measurement of its own transcript tells us how much of one input to protein synthesis is present. Its downstream targets can tell us something about what the protein has done. Reading this second signal requires a model of which genes respond, in which direction, and against what background.

---

## From a Tube of RNA to a Column of Numbers

Transcription produces RNA from a DNA template. The amount of a particular RNA in a cell depends on synthesis and removal. A fast transcriptional response can take time to become visible in a pool of long-lived transcripts. A change in RNA degradation can also change abundance while transcription stays constant. Assigning a measured change to a transcription factor therefore requires evidence from more than one transcript (Figure 5-2).

![Production → Removal](../assets/figures/ch05_fig02_passage_012.png)

**Figure 5-2. Inflows and outflows of the RNA pool.** Synthesis adds transcripts and degradation removes them. A count at a single time reflects the molecules remaining from both new and earlier transcription.

<iframe src="../assets/animations/ch05-012.html" title="Long-lived RNA → Change in production → Pool at sampling" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Long-lived RNA → Change in production → Pool at sampling](../assets/animations/ch05-012.png)

</iframe>

Long-lived transcripts can remain abundant after a signal changes. The new transcription rate changes the supply of fresh molecules. A specimen contains newly made RNA together with surviving molecules from earlier production.

### What an RNA Sequencing Count Measures

In a typical bulk RNA sequencing experiment, RNA molecules from a specimen contribute fragments to a sequencing library. Sequencing produces short reads that can be assigned to genes or transcripts using their sequences. A gene count is the number of assigned units under a specified counting rule. The same read may match multiple isoforms. A paired read originating from one fragment should not supply two independent fragments.

Suppose a gene accounts for 100 of one million assigned fragments in one library and 200 of two million in another. The raw count doubled. The share of the library stayed at one in ten thousand. Multiplying each proportion by one million gives 100 counts per million in both. This simple comparison explains why sequencing depth matters. A few very abundant transcripts can also change the denominator for every other gene. More elaborate normalizations estimate scale from the behavior of many genes (Figure 5-3).

![Fragments for the gene → Library A share → Library B share](../assets/figures/ch05_fig03_passage_014.png)

**Figure 5-3. Sequencing depth and the share of a library.** The gene has twice as many assigned fragments in library B. The total number of assigned fragments also doubles, leaving both libraries at 100 counts per million.

<iframe src="../assets/animations/ch05-014.html" title="RNA from a specimen → Paired reads → Counting rule" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![RNA from a specimen → Paired reads → Counting rule](../assets/animations/ch05-014.png)

</iframe>

Within a gene, length is often similar across samples. Across genes, a long transcript can yield more fragments per molecule than a short one. Comparing two conditions for the same gene and comparing two different genes in one sample require different interpretations of a large count.

### From Counts to a Response Variable

A gene-by-sample matrix has a column for each specimen. A contrast can condense several columns into one estimated difference per gene. For example, two control replicates with normalized values of 18 and 22 give a mean of 20. Two treated replicates with values of 36 and 44 give a mean of 40. The ratio of those means is two. If the treated values were 1 and 79, the same mean would conceal far greater uncertainty (Figure 5-4).

![Consistent treatment → Variable treatment → Means in both examples](../assets/figures/ch05_fig04_passage_016.png)

**Figure 5-4. Replicate spread behind a twofold change.** The top row contains the two normalized control values and the bottom row the two treated values. Both examples double the mean, with very different agreement between treated replicates.

<iframe src="../assets/animations/ch05-016.html" title="Control mean → Treated mean → Response for one gene" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Control mean → Treated mean → Response for one gene](../assets/animations/ch05-016.png)

</iframe>

In many analyses a count model estimates the change and its uncertainty together. The comparison might then use estimated log fold changes or signed test statistics. A signed statistic gives relatively less influence to an imprecise change of the same magnitude. A zero count also makes an unmodified log ratio undefined. Adding an arbitrary constant can dominate changes at low counts, so the choice of response belongs in the definition of an activity score.

---

## Where a Transcriptional Response Comes From

An RNA measurement captures molecules that have accumulated by the time of sampling. Several steps separate that count from the action of a transcription factor (Figure 5-5).

![Regulator → DNA interaction → Target RNA](../assets/figures/ch05_fig05_passage_020.png)

**Figure 5-5. From nuclear protein to sampled RNA.** The TF protein, the regulatory region and the accumulated transcript represent distinct objects. A sequencing measurement samples the transcript pool after the regulatory event.

<iframe src="../assets/animations/ch05-020.html" title="Accessible site → Productive interaction → Later measurement" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Accessible site → Productive interaction → Later measurement](../assets/animations/ch05-020.png)

</iframe>

An accessible regulatory site permits binding. A bound factor may need a partner to recruit transcriptional machinery. The later RNA measurement reflects both production and removal since the binding event.

### Binding, Regulation, and the Time of Measurement

A binding site may be inaccessible in one cell type and exposed in another. A bound factor may require a coactivator to recruit the transcriptional machinery. Two cells with identical concentrations of a TF can therefore transcribe different genes. Conversely, different signaling pathways can converge on the same downstream response (Figure 5-6).

![Two cell types → Chromatin context → Accessible target](../assets/figures/ch05_fig06_passage_030.png)

**Figure 5-6. Accessibility and the response to a bound factor.** Two cell types can carry the same TF concentration. An exposed binding site permits a regulatory interaction that may be unavailable in the other cell type.

<iframe src="../assets/animations/ch05-030.html" title="During induction → After synthesis slows → Change over an interval" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![During induction → After synthesis slows → Change over an interval](../assets/animations/ch05-030.png)

</iframe>

For a target transcript, the change in abundance over a short interval is approximately the amount synthesized minus the amount degraded. A long-lived transcript can remain abundant after synthesis slows. The measured RNA profile integrates past transcription over a time window that varies among genes. This is one reason why a TF activity score from RNA can lag behind a phosphorylation measurement of the same protein.

### From One Target to a Regulon

A **regulon** is a set of genes assigned to a common regulator. A positive regulatory edge means that more activity of the regulator is expected to increase transcription of the target in the modeled context. A negative edge means that the regulator represses the target. A rise in an activated target and a fall in a repressed target can thus support the same biological conclusion (Figure 5-7).

![Signed regulon → Activated target rises → Repressed target falls](../assets/figures/ch05_fig07_passage_040.png)

**Figure 5-7. Opposite regulatory signs in a regulon.** A plus sign predicts activation and a minus sign predicts repression. An increase in the first transcript and a decrease in the second can both support higher activity of the same regulator.

<iframe src="../assets/animations/ch05-040.html" title="Mixed tissue → More lymphocytes → Bulk target RNA" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mixed tissue → More lymphocytes → Bulk target RNA](../assets/animations/ch05-040.png)

</iframe>

In a bulk tissue, cell abundance supplies another explanation. A tumor sample enriched in lymphocytes can contain more transcripts from lymphocyte-specific targets even when regulation inside each lymphocyte is unchanged. The distinction between activity per cell and abundance of the responding population matters before any statistical calculation begins.

---

## How Evidence Becomes a Regulatory Network

To read a response across genes we need to know which genes a factor might affect, in which direction and under what conditions (Figure 5-8).

![Candidate target → Regulatory signs → Cellular context](../assets/figures/ch05_fig08_passage_050.png)

**Figure 5-8. Three attributes of a regulatory edge.** A target assignment links a factor to a gene. The expected sign and the conditions in which the relationship holds determine how to interpret that gene's response.

<iframe src="../assets/animations/ch05-050.html" title="Binding evidence → Response evidence → Possible routes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Binding evidence → Response evidence → Possible routes](../assets/animations/ch05-050.png)

</iframe>

Binding near a gene makes it a candidate target. Changing TF function and measuring the transcript tests whether a response follows. A response may travel through an intermediate, leaving the direct edge uncertain.

### Four Ways to Nominate a Target

Early regulatory maps brought together individual experiments that tested particular TF–gene pairs. Genome-wide assays and computational inference expanded the number of candidate relationships. The evidence supplied by these approaches differs. Chromatin immunoprecipitation followed by sequencing (ChIP-seq) locates DNA fragments associated with a protein. A motif search finds sequences compatible with binding. Expression data can identify genes that covary with a regulator. A targeted perturbation tests whether expression changes following altered regulator function, although part of the response may be indirect (Figure 5-9).

![Sequence and binding → Expression evidence](../assets/figures/ch05_fig09_passage_060.png)

**Figure 5-9. Sources of evidence for a proposed target.** ChIP-seq can associate a protein with a DNA fragment, and a motif can suggest compatible binding. Expression covariation and a response to perturbation address different aspects of regulation.

<iframe src="../assets/animations/ch05-060.html" title="Candidate targets → Independent experiment → Recovery benchmark" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Candidate targets → Independent experiment → Recovery benchmark](../assets/animations/ch05-060.png)

</iframe>

The study underlying [DoRothEA](https://saezlab.github.io/dorothea/) compared curated interactions, binding data, motif predictions and networks inferred from expression. A central question was whether a given set of targets could recover the regulator that had been perturbed in independent experiments ([Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118)). This changed how a network could be evaluated. A longer list of targets was useful only to the extent that it improved inference in the intended setting.

### Confidence and Direction Answer Different Questions

The original collection grouped TF–target evidence into confidence levels A through E. Well-supported interactions received higher confidence. An edge supported only by computational predictions could fall in E. The letters describe evidence behind the edge. They do not encode the direction of regulation or a measured fold change. An A-level repressor edge can carry a negative sign.

Restricting a network to the strongest evidence can leave only a handful of measured targets for a poorly studied regulator. Expanding the network adds information when the new targets respond coherently. It can dilute the signal when an interaction is inactive in the tissue being studied. Reporting both the evidence levels and the number of observed targets makes these cases distinguishable.

Consider a hypothetical factor with eight A targets and four B targets. The original study sought the most stringent evidence cutoff that still supplied at least ten targets. A alone supplies eight. Including B brings the count to twelve, and B becomes the confidence level of the assembled regulon. The eight individual A edges retain their original ratings. The minimum of ten was a choice in the construction of that resource ([Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118)) (Figure 5-10).

![Targets at each level → Coverage at each cutoff](../assets/figures/ch05_fig10_passage_070.png)

**Figure 5-10. Confidence levels and the size of a regulon.** The example starts with eight A-level edges and adds four B-level edges to reach the minimum of ten targets. The regulon receives level B and each edge retains its own rating.

<iframe src="../assets/animations/ch05-070.html" title="Evidence for an edge → Strong negative edge → Expected decrease" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Evidence for an edge → Strong negative edge → Expected decrease](../assets/animations/ch05-070.png)

</iframe>

First ask how well the relationship is supported. Even a well-supported A-level interaction can encode repression. Under increased regulator activity the predicted response for that target is a decrease.

---

## What a Signed Expression Pattern Measures

Imagine a factor that activates one gene and represses another. If the first rises by one unit and the second falls by one, their mean change is zero. Their directions together suggest a coherent response (Figure 5-11).

![Illustrative signs → Observed changes → Signed contributions](../assets/figures/ch05_fig11_passage_080.png)

**Figure 5-11. Direction changes the meaning of a target response.** One target rises one unit while a second falls one. When the model assigns activation to the first and repression to the second, multiplying by the two signs makes their contributions agree.

<iframe src="../assets/animations/ch05-080.html" title="First gene → Second gene → Both treated as positive" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First gene → Second gene → Both treated as positive](../assets/animations/ch05-080.png)

</iframe>

If both edges are entered as activating, the two observed changes cancel in a signed score as well. [Garcia-Alonso et al. 2019, Genome Research](https://doi.org/10.1101/gr.240663.118) found that factors capable of both activation and repression were harder to recover than factors with a single mode of action in several collections of targets, including those based on binding data. A binding experiment can correctly identify both targets while leaving their opposite responses unresolved.

### Defining a Contrast

Suppose expression rises from 20 to 40 normalized units in treated cells. The fold change is 40/20 = 2 and the log₂ fold change is 1. A fall from 40 to 20 gives −1. The log scale makes equal proportional changes in opposite directions comparable. Reversing the definition of treated and control reverses every sign in the contrast.

In Table 5-1, y is the log₂ fold change of each gene. The network weight x is 1 for activation, −1 for repression and 0 for a gene without an edge to this TF in the chosen network. A zero describes the information available to the model. It does not prove biological independence.

**Table 5-1. Opposite changes in activated and repressed targets support the same regulator.**

| Gene | Weight x | Change y | Product xy |
|---|---:|---:|---:|
| A | 1 | 2 | 2 |
| B | 1 | 1 | 1 |
| C | −1 | −2 | 2 |
| D | −1 | −1 | 1 |
| E | 0 | 1 | 0 |
| F | 0 | −1 | 0 |

The ordinary mean change across the four targets is zero. Multiplying each target change by its direction before averaging gives 1.5. The cancellation in the first calculation carries biological information that the signed calculation preserves (Figure 5-12).

![Network weight → Expression change → Product](../assets/figures/ch05_fig12_passage_090.png)

**Figure 5-12. Gene contributions to a signed contrast.** For genes A through F, multiply each log₂ expression change by its network weight. The two background genes have zero weight and the four targets have a mean signed contribution of 1.5.

<iframe src="../assets/animations/ch05-090.html" title="Normalized expression → Treated over control → Reverse the contrast" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Normalized expression → Treated over control → Reverse the contrast](../assets/animations/ch05-090.png)

</iframe>

One gene rises from 20 normalized units to 40. The treated-to-control ratio gives a positive log₂ change. Exchanging numerator and denominator reverses the sign for every gene in the contrast.

### The Direction of the Regression

In a conventional expression analysis one might fix a gene and ask how its abundance depends on treatment across patients. Here we fix a regulator and ask whether genes with different regulatory weights have different responses. The six observations in Table 5-1 are genes. The single slope summarizes a pattern across them. That change of observational unit determines what the residuals mean (Figure 5-13).

![Genes A through F → Mean by network weight](../assets/figures/ch05_fig13_passage_095.png)

**Figure 5-13. The gene as the unit of a regulator fit.** Each column in the grid is a gene from A through F, with network weights above expression changes. The bars compare mean responses at the three weights.

<iframe src="../assets/animations/ch05-095.html" title="Weight and response → Three group means → Slope across means" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Weight and response → Three group means → Slope across means](../assets/animations/ch05-095.png)

</iframe>

Imagine placing each gene on a graph with network weight on the horizontal axis and expression change on the vertical axis. The two activated genes have horizontal coordinate 1 and average height 1.5. The repressed pair has coordinate −1 and average height −1.5. The background pair lies at zero with mean zero. A rising line passes through all three group means even though none of the individual measurements sits exactly on it.

### How a Regression Estimates Activity

In a **linear regression**, a response y is approximated by an intercept a plus a slope b times a predictor x. Here each point is a gene. The intercept describes a fitted background and the slope estimates the change associated with one unit of network weight. The residual e is what remains, so y = a + bx + e.

Least squares minimizes the sum of squared residuals. For a fixed slope, the residuals average to zero at the best intercept, so a equals the mean of y minus b times the mean of x. Subtracting the means from both variables reduces the problem to a line through the origin. The best slope equals the sum of the products of centered x and y divided by the sum of squared centered x values. The numerator measures whether the variables move together. The denominator accounts for the scale and spread of x.

Both means in Table 5-1 are zero. The numerator is 6 and the denominator is 4. The fitted slope is 1.5, the intercept is zero and the expected changes are 1.5, 1.5, −1.5, −1.5, 0 and 0. This agreement with the signed target average depends on the balanced weights. When activated targets greatly outnumber repressed targets, centering and the choice of background matter.

Figure 5-14 follows each gene from its network weight to its fitted response. The two background genes contribute to the residual variation even though their weights are zero.

![Signed target weights, fitted changes and gene-specific residuals](../assets/figures/ch05_fig14_signed_fit.png)

**Figure 5-14. A signed slope retains changes that cancel in the mean.** (a) The fitted line predicts a change of 1.5 for an activated target and −1.5 for a repressed target. The vertical segments connect each observation to its prediction. (b) The six residuals sum to zero. The two genes with zero weight have the largest absolute residuals.

<iframe src="../assets/animations/ch05-100.html" title="Products xy and x² → Fit the slope → Predicted log₂ changes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Products xy and x² → Fit the slope → Predicted log₂ changes](../assets/animations/ch05-100.png)

</iframe>

The variables are already centered, so sum the top row of products and the bottom row of squared weights. Dividing six by four gives the fitted slope with an intercept of zero. Multiply each gene's weight by 1.5 to recover its prediction.

### Deriving the Least-Squares Slope

Let x̄ and ȳ be the sample means. For any slope b write the fitted value as a + bxᵢ. Increasing the intercept a moves every prediction up by the same amount. If the residuals have a positive mean, shifting the line up by that mean reduces the sum of squares. The best intercept must make their sum zero, which gives a = ȳ − bx̄.

After substitution the residual becomes (yᵢ − ȳ) − b(xᵢ − x̄). Define Sxx as the sum of squared centered x values, Syy as the corresponding sum for y, and Sxy as the sum of their centered products. Expanding and collecting the squares gives

S(b) = Syy − 2b Sxy + b² Sxx.

For Table 5-1 this is 12 − 12b + 4b². Completing the square gives 3 + 4(b − 1.5)². The minimum is 3 and occurs at b = 1.5. In general, differentiating gives −2 Sxy + 2b Sxx. Equating the slope of this loss to zero gives b = Sxy/Sxx whenever Sxx is positive. If every gene has the same weight, Sxx is zero. No comparison among weights is possible, however many genes we observed (Figure 5-15).

![Expanded loss → Completed square → Loss by slope](../assets/figures/ch05_fig15_passage_105.png)

**Figure 5-15. The minimum of the squared-error criterion.** For the six genes the same quadratic can be expressed as a sum of a constant and a nonnegative square. The square vanishes at the slope 1.5, leaving a residual sum of squares of three.

<iframe src="../assets/animations/ch05-105.html" title="Center the line → Slope of the loss → Stationary point" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Center the line → Slope of the loss → Stationary point](../assets/animations/ch05-105.png)

</iframe>

Choose the intercept so the mean residual is zero at the candidate slope. Differentiate the remaining loss with respect to b. The derivative reaches zero at 1.5 and the positive quadratic coefficient makes this a minimum.

### Why the Slope Has a Sampling Distribution

Suppose the underlying mean response is α + βxᵢ and the observed value is that mean plus an error εᵢ. Imagine repeating the experiment with the same network. Different measurements give different fitted slopes. Substituting this model into the slope formula gives

b = β + Σᵢ[(xᵢ − x̄)εᵢ] / Sxx (Figure 5-16).

![Centered weight → Contribution to Sxx](../assets/figures/ch05_fig16_passage_106.png)

**Figure 5-16. Leverage of signed weights on slope precision.** The balanced weights already have mean zero. Squaring them shows why the two genes with weight zero add nothing to the denominator Sxx, although their residuals still inform the noise estimate.

The intercept disappears because the centered x values sum to zero. If the errors have mean zero given the weights, the fitted slope averages to β across repetitions. If they are independent with common variance σ², the variance of their weighted sum equals σ² times the sum of the squared weights. Here that sum is Sxx/Sxx² = 1/Sxx. Thus Var(b) = σ²/Sxx.

<iframe src="../assets/animations/ch05-106.html" title="Weights on errors → Sum of squares → Sampling variance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Weights on errors → Sum of squares → Sampling variance](../assets/animations/ch05-106.png)

</iframe>

This expression separates two sources of precision. Less noise reduces the numerator. More spread among the predictor values increases the denominator. Adding background genes at the mean of x leaves Sxx unchanged in this balanced example. These genes can help estimate noise without directly sharpening the contrast between positive and negative targets.

### Why Two Degrees of Freedom Disappear

After fitting a line, the residuals obey two constraints. Their sum is zero because the intercept was fitted. Their weighted sum with weights xᵢ is zero because the slope was fitted. The second condition follows by differentiating the total squared error with respect to b. With six genes and two independent constraints, only four residual directions are free to vary (Figure 5-17).

![Residuals → Weight times residual](../assets/figures/ch05_fig17_passage_107.png)

**Figure 5-17. Two constraints on the six residuals.** The fitted intercept makes the residuals sum to zero and the fitted slope makes their weighted sum zero. These two independent conditions leave four degrees of freedom.

<iframe src="../assets/animations/ch05-107.html" title="Fit the intercept → Fit the slope → Residual variance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Fit the intercept → Fit the slope → Residual variance](../assets/animations/ch05-107.png)

</iframe>

A **degree of freedom** counts an independent direction of variation left after constraints are imposed. Under independent errors with common variance, fitting two coefficients absorbs two directions of noise along with the signal. Dividing the residual sum of squares by four estimates the original variance in this example. Dividing by six would systematically underestimate it.

### From the Slope to a t Statistic

Two TFs can have the same slope even when their targets differ greatly in consistency. The four target residuals in Table 5-1 have magnitude 0.5. The two background residuals have magnitude 1. The sum of squared residuals is therefore 3. Estimating two coefficients uses two degrees of freedom, leaving 6 − 2 = 4. The estimated residual variance is 3/4.

A **standard error** measures how much an estimate would vary across repeated observations under the model. For the slope, its squared value is the residual variance divided by the centered sum of squares of x. Here the standard error is √(0.75/4) ≈ 0.433. Dividing 1.5 by 0.433 gives a **t statistic** of approximately 3.46. Doubling every y doubles the slope and its standard error, leaving the t statistic unchanged. A score of 3.46 cannot be read as a 3.46-fold increase in TF abundance (Figure 5-18).

![Original responses → Doubled responses](../assets/figures/ch05_fig18_passage_110.png)

**Figure 5-18. The effect of doubling every expression change.** Doubling the responses doubles the slope and its standard error (SE). Dividing each slope by its own SE yields the same t statistic of about 3.46.

<iframe src="../assets/animations/ch05-110.html" title="Squared residuals → Uncertainty of slope → Standardized slope" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Squared residuals → Uncertainty of slope → Standardized slope](../assets/animations/ch05-110.png)

</iframe>

The univariate linear model in [decoupleR](https://bioc-release.r-universe.dev/decoupleR/doc/manual.html) uses the slope t statistic as its activity score. DoRothEA supplies the relationships. The inference method determines how those relationships become numbers.

### Where Student’s t Distribution Comes From

If errors are independent normal variables with known common standard deviation σ, the centered slope divided by σ/√Sxx is standard normal. Its numerator is a weighted sum of normal errors. In practice the same data also estimate σ. Occasionally the residuals happen to be very small, making the ratio unusually large. This additional variability matters most with few residual degrees of freedom.

The sum of the squares of ν independent standard normal variables has a chi-squared distribution with ν degrees of freedom. Under the normal linear model, projecting the errors onto the fitted line and onto the perpendicular residual directions separates independent normal components. The residual sum of squares divided by σ² therefore has a chi-squared distribution with n − 2 degrees of freedom and is independent of the fitted slope.

Dividing a standard normal variable by the square root of an independent chi-squared variable divided by its degrees of freedom gives **Student’s t distribution**. This is exactly the ratio obtained by replacing σ with the residual standard deviation. With four degrees of freedom the middle 95% extends approximately from −2.776 to 2.776. The model-based 95% interval for the slope is 1.5 ± 2.776 × 0.433, or about 0.30 to 2.70 (Figure 5-19).

![Normal numerator → Chi-squared with 4 df → Student ratio](../assets/figures/ch05_fig19_passage_115.png)

**Figure 5-19. Uncertainty from estimating the error scale.** Under independent normal errors with equal variance, the standardized slope error Z and scaled residual sum of squares Q are independent. Estimating the scale from four residual directions gives the t reference distribution.

<iframe src="../assets/animations/ch05-115.html" title="Central 95% at 4 df → Margin on slope scale → Model-based interval" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Central 95% at 4 df → Margin on slope scale → Model-based interval](../assets/animations/ch05-115.png)

</iframe>

Genes can share upstream signals or measurement errors. Their residuals may then be correlated, violating the calculation above. A slope statistic can still rank candidate regulators, but a reference t distribution may give misleading tail probabilities. Replicated treatment contrasts and independent perturbations supply evidence that a gene-level fit alone cannot provide.

---

## Alternative Readings of the Same Regulon

The same targets can supply their measured changes, their ranks or their joint response to several regulators. Each choice changes the question a score answers (Figure 5-20).

![Target log₂ changes → Order by response → Two regulators](../assets/figures/ch05_fig20_passage_120.png)

**Figure 5-20. Three representations of a regulon.** Target changes retain magnitude, ranks retain order and a joint model can condition on another regulator. Each representation uses a different part of the evidence.

<iframe src="../assets/animations/ch05-120.html" title="Signed edges → Aligned changes → Signed mean" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Signed edges → Aligned changes → Signed mean](../assets/animations/ch05-120.png)

</iframe>

Begin with two activated and two repressed targets from the worked example. Reverse the signs of changes in repressed targets to align them with predicted activation. The resulting average uses the magnitude of every measured response.

### Rank Enrichment and VIPER

A few exceptionally large expression changes can dominate products of weights and changes. A rank-based method first orders genes along a response and asks whether a regulator's targets occur unusually often near the expected extremes. If the most induced gene changes from a fourfold to a fortyfold increase while keeping first place, its rank remains the same (Figure 5-21).

![Fold change → Position in ranking](../assets/figures/ch05_fig21_passage_130.png)

**Figure 5-21. What ordering retains from an expression change.** An induced gene can rise from a fourfold to a fortyfold response and keep first place. Its magnitude changes tenfold while its contribution through rank alone stays fixed.

<iframe src="../assets/animations/ch05-130.html" title="Rank all eligible genes → Bring in edge signs → Weight target evidence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Rank all eligible genes → Bring in edge signs → Weight target evidence](../assets/animations/ch05-130.png)

</iframe>

VIPER, short for Virtual Inference of Protein-activity by Enriched Regulon analysis, uses an analytic rank-based enrichment statistic. Its signed component rewards activated targets near the induced end and repressed targets near the opposite end. It can also use information about enrichment at either extreme when the regulatory direction is uncertain. Confidence weights modulate how much individual targets contribute ([Alvarez et al. 2016, Nature Genetics](https://doi.org/10.1038/ng.3593)). A large score depends on the network and on which genes were ranked. Removing weakly expressed genes changes the reference population.

### Shared Targets and Multiple Regression

Suppose regulators A and B have identical weights on every measured gene. A joint regression predicts a background plus b₁x + b₂x. It can estimate the sum b₁ + b₂, because any two coefficients with that sum give the same predictions. No amount of algebra can determine the two separate activities from these data (Figure 5-22).

![Regulator A → Regulator B → Combined contribution](../assets/figures/ch05_fig22_passage_140.png)

**Figure 5-22. Shared weights and separate activity estimates.** With identical weights x on every measured gene, two regulators contribute only through the sum of their slopes. A model can therefore make a unique prediction while leaving the individual coefficients unresolved.

<iframe src="../assets/animations/ch05-140.html" title="Initial sum → Transfer a contribution → Change in prediction" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Initial sum → Transfer a contribution → Change in prediction](../assets/animations/ch05-140.png)

</iframe>

With nearly identical weights, a small number of unique targets can determine which TF receives the larger coefficient. This instability is **multicollinearity**. A separate regression for each TF can assign high scores to both. A joint model asks how much unique information remains after accounting for the other regulator. Comparing the two results can reveal how much of the interpretation rests on shared genes.

### How Much Information Is Unique to a Regulator?

Suppose one regulator's weights can be predicted from the weights of a second. Regress the first weight vector on the second with an intercept. The residual vector contains the part unique to the first predictor in this linear comparison. Remove the second predictor's contribution from the response in the same way. The slope between the two residual vectors is the first regulator's coefficient in the joint model.

If the second predictor explains 90% of the first predictor's centered sum of squares, only 10% remains for estimating its separate effect. With the same residual noise, the coefficient variance is multiplied by 1/0.1 = 10 and the standard error by √10. A regulator with several unique targets can therefore be easier to distinguish than a regulator with hundreds of shared targets. If the predictors agree exactly, no amount of precision on those shared targets can identify separate coefficients (Figure 5-23).

![Shared and unique, % → Variance multiplier → SE multiplier](../assets/figures/ch05_fig23_passage_145.png)

**Figure 5-23. Precision after removing a shared predictor.** Of the centered variation in A, 90% is explained by B and 10% remains available to estimate A separately. For fixed residual noise, the coefficient variance rises tenfold and the standard error rises by √10.

<iframe src="../assets/animations/ch05-shared-targets.html" title="How shared target weights inflate uncertainty" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![How shared target weights inflate uncertainty](../assets/animations/ch05-shared-targets.png)

</iframe>

The two arrows represent centered, unit-length vectors of regulatory weights across genes. Projecting A onto B removes their shared direction. The squared length of the perpendicular remainder measures how much variation is available to estimate a separate coefficient for A.

---

## When Activity Scores Separate Cell Types

A regulator can appear more active in a tissue sample simply because cells that express its targets are more abundant there. Cell identity is part of the interpretation (Figure 5-24).

![Lower A contribution → Higher A contribution → Population-specific RNA](../assets/figures/ch05_fig24_passage_150.png)

**Figure 5-24. Cell composition in a bulk activity score.** Let A represent a lymphocyte and B another cell type. The specimen with more lymphocytes can supply more of their characteristic target RNA even at the same activity per lymphocyte.

<iframe src="../assets/animations/ch05-150.html" title="Responding cell → Regulation within A → Pooled transcripts" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Responding cell → Regulation within A → Pooled transcripts](../assets/animations/ch05-150.png)

</iframe>

Start with the cell type that expresses the targets. The action of a factor within that cell can shape its transcript pool. Pooling across cells makes that response depend on the representation of the cell type in the specimen.

### A Benchmark With and Without a Known Answer

In perturbation experiments the identity of the manipulated regulator provides a partial answer key. In a heterogeneous sample of blood cells and a cultured cell line, activities are unknown. A different question is whether cells with the same independently assigned type group together. A benchmark spanning 13 single-cell protocols found that DoRothEA-derived activity profiles produced purer cell clusters than TF expression alone in that comparison ([Holland et al. 2020, Genome Biology](https://doi.org/10.1186/s13059-020-1949-z)).

Cluster purity is the fraction of observations assigned to the majority class within each cluster, aggregated across clusters. A cluster containing eight B cells and two T cells has purity 0.8. Splitting every cell into its own cluster gives perfect purity, so comparisons need a common clustering design. A score that recovers cell identity can still misidentify which upstream protein was perturbed (Figure 5-25).

![Eight B and two T cells → B and T cell counts → Majority fraction](../assets/figures/ch05_fig25_passage_160.png)

**Figure 5-25. Purity of a mixed cluster.** The illustrative cluster contains eight B cells and two T cells. The majority fraction is 0.8, a measure of cell identity distinct from recovery of a perturbed regulator.

<iframe src="../assets/animations/ch05-160.html" title="Start with one cluster → One singleton cluster → Purity per singleton" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Start with one cluster → One singleton cluster → Purity per singleton](../assets/animations/ch05-160.png)

</iframe>

A single cluster of ten cells contains a minority population. Split every observation into a separate cluster and inspect one such cluster. Its sole member defines its majority, so a fair benchmark must control the clustering design.

### The Unit of Evidence

The usual reference distribution for a regression t statistic assumes independent errors with common variance and, for an exact small-sample test, normally distributed errors. Genes from the same pathway can violate those assumptions. A t statistic can remain a useful summary of agreement while its nominal probability exaggerates the evidence.

For a comparison of patients, a patient supplies a biological replicate. Thousands of target genes or cells from one person cannot supply thousands of independent patient responses. Evidence for a treatment effect comes from reproducible changes across the appropriate biological units. A defensible interpretation names the contrast, the responding cells, the target coverage and the alternatives left open by shared regulation (Figure 5-26).

![Nested observations → Patient-level evidence](../assets/figures/ch05_fig26_passage_170.png)

**Figure 5-26. Biological replication in a patient comparison.** Many cells and target genes can contribute to a single patient's score. Independent responses across patients supply evidence about a treatment effect in the patient population.

<iframe src="../assets/animations/ch05-170.html" title="Shared input → Dependent measurements → Compare across people" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Shared input → Dependent measurements → Compare across people](../assets/animations/ch05-170.png)

</iframe>

Targets in one pathway can share upstream variation. If their errors move together, counting genes as independent can exaggerate the precision of a slope. Examine whether the contrast recurs in independent patients to address the patient-level question.
