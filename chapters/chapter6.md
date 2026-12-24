# Chapter 6. Gene Regulatory Networks and Cell States

A dividing cell in a melanoma and a dividing cell in a brain tumor express some of the same genes. A second cell from the same melanoma may share the first cell's genetic background yet express few of those genes. Should cells be grouped by their tumor of origin, their lineage, or what they are doing at the moment of sampling (Figure 6-1)?

![Melanoma → Brain tumor → Shared cycling state](../assets/figures/ch06_fig01_passage_010.png)

**Figure 6-1. A cell state shared across tumor types.** A marks a dividing cell and B a cell with little expression of the same program. The two dividing cells can resemble each other in expression despite their different tumor origins.

<iframe src="../assets/animations/ch06-010.html" title="Same melanoma → Cell division program → Group by current state" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Same melanoma → Cell division program → Group by current state](../assets/animations/ch06-010.png)

</iframe>

Each answer describes a source of variation in single-cell RNA sequencing (scRNA-seq). If a common transcriptional program operates in several tumors, the genes under its control may change together even when the absolute abundance of individual transcripts differs between patients. This observation motivates a search for the regulators that organize the shared response.

---

## How Individual Cells Become an Expression Matrix

Suppose a bulk tumor measurement contains equal amounts of RNA from two cell populations. A gene with average count 10 could have a count near 10 in both populations or counts near 20 and zero in the two populations. A second gene can have the same bulk average while appearing in either the same cells or different cells. Information about which genes occur together was lost when the molecules were pooled (Figure 6-2).

![Similar expression → Restricted expression → Equal RNA contributions](../assets/figures/ch06_fig02_passage_012.png)

**Figure 6-2. Population averages behind the same bulk count.** The bars give counts for one gene in two populations contributing equally to the RNA pool. Both patterns produce a bulk average of ten, concealing the difference between widespread and restricted expression.

<iframe src="../assets/animations/ch06-012.html" title="Same population → Different populations → Bulk averages" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Same population → Different populations → Bulk averages](../assets/animations/ch06-012.png)

</iframe>

Read the two gene rows across populations A and B, with both genes initially concentrated in A. Move expression of the second gene to B so the two genes now occupy different populations. Pooling equal RNA contributions erases this distinction for both genes.

### Cell Barcodes and Molecular Counts

In a common droplet-based assay, molecules from a captured cell acquire a shared sequence tag called a **cell barcode**. This tag allows pooled reads to be grouped by the compartment from which they originated. A second tag, the **unique molecular identifier** (UMI), helps distinguish captured molecules from repeated copies made during amplification. Reads assigned to the same gene and cell with the same UMI can represent one captured molecule. Errors in the tag and occasional use of the same tag by different molecules complicate this inference (Figure 6-3).

![Captured cell → Sequence tags → Possible duplicate reads](../assets/figures/ch06_fig03_passage_014.png)

**Figure 6-3. Two tags for two counting decisions.** A cell barcode identifies the captured compartment. Within one barcode and gene, matching unique molecular identifiers (UMIs) can indicate repeated reads from the same captured molecule.

<iframe src="../assets/animations/ch06-014.html" title="Two cells → Shared droplet → One matrix column" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two cells → Shared droplet → One matrix column](../assets/animations/ch06-014.png)

</iframe>

A count matrix usually places genes in rows and barcodes in columns. A column may contain RNA from two cells captured together. It can also include free RNA from broken cells. If two lineage markers appear in the same column, one hypothesis is a cell in transition. Another is a mixed capture. A network learned from these observations inherits the ambiguity.

### Why Many Entries Are Zero

Suppose a cell contains m copies of a transcript and each has probability p of being captured, independently in a simplified model. The probability of missing all of them is (1 − p) raised to m. At p = 0.1, five molecules give a probability of 0.9⁵ ≈ 0.59 of observing zero. With 50 molecules the probability falls to about 0.005. Two genes expressed in the same cell can have very different chances of appearing in a count matrix (Figure 6-4).

![Miss one molecule → Miss every molecule](../assets/figures/ch06_fig04_passage_016.png)

**Figure 6-4. The probability of missing every transcript.** Each molecule independently escapes capture with probability 0.9 in this example. With five molecules an empty count is common, whereas fifty copies make that outcome unlikely.

Cells with more captured RNA tend to have more nonzero entries. Dividing counts by the cell total and multiplying by a common scale can reduce variation in library size. It also makes the coordinates depend on a shared denominator. If one cell expresses a single transcript very strongly, the relative shares of many other genes can fall together. Even the direction of a measured association can depend on which variation the normalization removes.

<iframe src="../assets/animations/ch06-016.html" title="One transcript rises → Shared denominator → Relative expression" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One transcript rises → Shared denominator → Relative expression](../assets/animations/ch06-016.png)

</iframe>

The question in Chapter 5 was how to score the targets of a regulator given a network. Here the first task is to propose the targets themselves from cell-to-cell variation. A relationship generated by capture efficiency or cell composition can enter the network before any activity score is calculated.

---

## What Counts as Evidence for a Regulatory Edge?

If two genes are abundant in the same cells, one might regulate the other. Both could also respond to a third signal. The distinction matters when drawing an arrow between them (Figure 6-5).

![Candidate regulation → Common input](../assets/figures/ch06_fig05_passage_020.png)

**Figure 6-5. Two explanations for genes that vary together.** A direct regulatory relationship and a common upstream signal can both give high abundance of two genes in the same cells. Expression alone leaves these mechanisms unresolved.

<iframe src="../assets/animations/ch06-020.html" title="One cell → First transcript → Second transcript" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One cell → First transcript → Second transcript](../assets/animations/ch06-020.png)

</iframe>

Focus on one cell in which both genes are abundant. The first count records the presence of RNA from gene A. A high count for B in the same cell provides no timing information about which gene acted first.

### A Network Learned From the Cells Themselves

A **gene regulatory network** represents genes or regulators as nodes and proposed regulatory relationships as edges. A directed edge from a transcription factor (TF) to a target gene expresses a hypothesis about which molecule acts upstream. An experimentally curated regulon starts with targets reported in previous studies. A new tissue may contain a combination of regulators and targets missing from those studies. Its expression matrix offers another source of candidates.

Single-Cell rEgulatory Network Inference and Clustering (SCENIC) links three questions. Which TFs help predict expression of a gene across cells? Which groups of predicted targets carry DNA sequences compatible with regulation by those factors? In which cells do those targets rank near the top of the expression profile? These questions concern different objects, a gene pair, a set of genes and an individual cell ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)) (Figure 6-6).

![Predictive pair → Candidate target set → Scored cell](../assets/figures/ch06_fig06_passage_030.png)

**Figure 6-6. Three units of evidence in SCENIC.** Expression prediction concerns a regulator and a target, motif enrichment concerns a set of genes, and activity scoring concerns one cell. The analysis changes its unit at each step.

<iframe src="../assets/animations/ch06-030.html" title="Compare expression → Possible motif match → Within-cell scoring" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Compare expression → Possible motif match → Within-cell scoring](../assets/animations/ch06-030.png)

</iframe>

Compare cells to find regulator expression that predicts a target. Examine whether regulatory DNA near proposed targets carries a compatible motif, which leaves binding unproven. Rank genes in an individual cell and ask how early the retained targets appear.

### Why Coexpression Can Be Misleading

Suppose two genes are abundant in neurons and scarce in glia. Within neurons the genes fluctuate independently. The same holds within glia. Pooling the cells can produce a strong positive correlation because both values track cell identity. The genes may be parts of the same program without either regulating the other (Figure 6-7).

![Glial cell → Neuron → Common source](../assets/figures/ch06_fig07_passage_040.png)

**Figure 6-7. A common cell identity behind two high counts.** Both genes are scarce in glia and abundant in neurons in this example. Either gene can predict lineage even when their fluctuations are independent within each lineage.

<iframe src="../assets/animations/ch06-040.html" title="Lower-expression group → Higher-expression group → Pooled X and Y" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Lower-expression group → Higher-expression group → Pooled X and Y](../assets/animations/ch06-040.png)

</iframe>

A **correlation coefficient** measures how often centered values point in the same direction, scaled by their variability. Pearson correlation divides covariance by the product of the two standard deviations. A positive value means that large values of one variable tend to occur with large values of the other along a linear trend. Exchanging the two genes leaves the coefficient unchanged. Direction in a TF-to-target model comes partly from the biological decision to use TFs as candidate predictors.

### Separating Within-Group and Between-Group Association

Take two genes X and Y with values (1, 1), (1, 3), (3, 1) and (3, 3) in four cells of one type. Each gene has mean 2. The centered products are 1, −1, −1 and 1, summing to zero. A second cell type has exactly the same four pairs with 8 added to each coordinate. Its means are 10 and its centered products also sum to zero.

Pooled across eight cells, both genes have mean 6. The means of the two cell types are four units below or above 6 on both coordinates. Each group contributes a positive between-type product of 16. Using the population divisor eight, the pooled covariance is 16 and each variance is 1 + 16 = 17. The pooled correlation is 16/17 ≈ 0.94 despite a correlation of zero within each type.

The association can correctly identify a lineage program while telling us little about regulation within a lineage. Examining within-type associations asks whether cells of similar identity still vary together. Removing all differences among types would also remove genuine lineage regulation. The comparison should match the biological question.

The same eight cells appear twice in Figure 6-8. Centering each type separately reveals which part of the association depends on the distance between the two group means.

![Pooled and cell-type centered gene expression for eight cells](../assets/figures/ch06_fig08_pooled_cells.png)

**Figure 6-8. Cell identity can account for a pooled correlation.** (a) The eight cells form two groups around (2, 2) and (10, 10). The pooled correlation is approximately 0.94. The dashed line is the least-squares fit of gene Y on gene X across all eight cells. Its slope equals the correlation here because both genes have the same variance. (b) Subtracting the mean of each gene within its cell type places both sets of four cells at the same four positions. The correlation within each type is zero.

<iframe src="../assets/animations/ch06-045.html" title="Within-type products → Between-type products → Pooled correlation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Within-type products → Between-type products → Pooled correlation](../assets/animations/ch06-045.png)

</iframe>

Each type has two positive and two negative centered products that cancel. Measure the group centers from the pooled center of six and each group contributes a positive product of sixteen. Divide the pooled covariance by the common variance of seventeen to obtain the correlation.

### Dependence Beyond a Straight Line

A target might be high only at intermediate TF levels. Equally frequent low and high extremes can cancel in a covariance. **Mutual information** instead compares the probability of each pair of values with the product of their individual probabilities. If two binary measurements are independent, each joint probability equals that product, every probability ratio is one and every log ratio is zero.

Consider a TF with low, medium and high levels of equal frequency. The target is on only at the medium level. Its probability of being on is 1/3. Conditional on the medium level it is 1. Observing that pair contributes (1/3) log₂ 3 to mutual information. The other two pairs each contribute (1/3) log₂(3/2), giving about 0.92 bits in total despite a zero linear correlation for equally spaced TF levels. This describes dependence, with no direction attached. Tree-based network inference approaches nonlinear dependence through prediction (Figure 6-9).

![Target state, 1 is on → Overall chance of on → Chance at middle level](../assets/figures/ch06_fig09_passage_050.png)

**Figure 6-9. A target expressed only at intermediate TF levels.** Each TF level occurs equally often. An on state at the middle level alone gives a symmetric pattern with zero linear correlation, although knowing the TF level determines the target state.

<iframe src="../assets/animations/ch06-050.html" title="Middle and on → Two extremes and off → Mutual information" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Middle and on → Two extremes and off → Mutual information](../assets/animations/ch06-050.png)

</iframe>

At the middle TF level the on state occurs three times as often as independence predicts. Each off pair contributes its one-third probability times the log₂ ratio of three halves. Add the three weighted contributions to detect dependence that a straight line misses.

### Reading Information in Bits

For independent variables, the probability of observing a particular pair equals the product of its marginal probabilities. The ratio of the joint probability to that product is then one. A base-two logarithm converts this ratio to zero. A pair twice as common as independence predicts contributes a log ratio of one bit before weighting. Rare observations receive little weight because mutual information averages the log ratio under the joint distribution (Figure 6-10).

![Observed to expected → Log₂ enrichment](../assets/figures/ch06_fig10_passage_055.png)

**Figure 6-10. Information relative to independence.** A probability ratio of one gives zero bits and a ratio of two gives one bit. These are log ratios for individual outcomes before weighting by how often the outcomes occur.

<iframe src="../assets/animations/ch06-055.html" title="On and off frequencies → Initial uncertainty → Uncertainty in bits" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![On and off frequencies → Initial uncertainty → Uncertainty in bits](../assets/animations/ch06-055.png)

</iframe>

In the three-level example the target is completely determined by the TF level. Once we know that level, there is no uncertainty left about whether the target is on. The target itself is on one third of the time, so its initial uncertainty is −(1/3) log₂(1/3) − (2/3) log₂(2/3) ≈ 0.918 bits. All of that uncertainty is removed. A positive result establishes dependence under this distribution. Exchanging the two variables leaves the mutual information unchanged, so the calculation alone cannot establish direction.

---

## How a Forest Finds Candidate Regulators

Suppose we hide the expression of one target gene and try to predict it from candidate regulators. A tree divides cells into groups that make the prediction easier (Figure 6-11).

![TF A above TF B → Target by cell](../assets/figures/ch06_fig11_passage_060.png)

**Figure 6-11. Predictors and a held-out target value.** Columns correspond to the six cells in Table 6-1. The two rows of candidate regulator values are available to the predictor, while the target measurements supply the outcomes against which predictions are checked.

<iframe src="../assets/animations/ch06-060.html" title="Six observations → Divide by TF level → Group predictions" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Six observations → Divide by TF level → Group predictions](../assets/animations/ch06-060.png)

</iframe>

Each cell in the example contributes one observation for the target model. Assign cells according to which side of the TF A threshold they occupy. Use the average target expression in each group as its prediction.

### One Split and Its Reduction in Error

GENIE3 builds a separate prediction model for each target gene, using candidate regulators as predictors ([Huynh-Thu et al. 2010, PLOS ONE](https://doi.org/10.1371/journal.pone.0012776)). A **regression tree** divides observations into groups. Within each group it predicts the average target value. A split helps when its groups have more homogeneous target values than the parent group.

Table 6-1 shows six cells ordered by the expression of TF A. The target has mean 4 across the cells. Predicting 4 for every cell gives squared errors of 9, 9, 4, 4, 9 and 9, totaling 44.

**Table 6-1. A split between the third and fourth cells separates two expression levels.**

| Cell | TF A | TF B | Target |
|---|---:|---:|---:|
| 1 | 0 | 0 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 2 | 0 | 2 |
| 4 | 3 | 1 | 6 |
| 5 | 4 | 0 | 7 |
| 6 | 5 | 1 | 7 |

A split at TF A = 2.5 predicts 4/3 for the first three cells and 20/3 for the remaining cells. The residual sum of squares is 2/3 in each group, or 4/3 in total. The reduction in error is 44 − 4/3 ≈ 42.67. A split on TF B gives groups with means 10/3 and 14/3 and reduces error by only 8/3. In this small example A is the more informative predictor (Figure 6-12).

![Target against TF A → Target against TF B → Error reduction](../assets/figures/ch06_fig12_passage_070.png)

**Figure 6-12. Two predictors for the same six cells.** The target is plotted vertically against TF A and TF B in turn. A separates the low and high target measurements more clearly, giving a larger reduction in squared error.

<iframe src="../assets/animations/ch06-070.html" title="Squared errors at mean 4 → Split at 2.5 → Gain from the split" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Squared errors at mean 4 → Split at 2.5 → Gain from the split](../assets/animations/ch06-070.png)

</iframe>

Predicting four for each cell gives a total squared error of 44. Splitting at TF A equal to 2.5 replaces the common prediction with two group means. The two residual sums of squares now total four thirds, saving about 42.67 units.

### Why the Size of Each Daughter Group Matters

For a proposed split let n₁ and n₂ be the sizes of the daughter groups and m₁ and m₂ their target means. Replacing the parent mean by each daughter's mean saves n₁(m₁ − m)² + n₂(m₂ − m)² in squared error, where m is the parent mean. This follows by expanding squared deviations around each daughter mean. The cross terms vanish because deviations within a daughter sum to zero.

Substitute m = (n₁m₁ + n₂m₂)/(n₁ + n₂). The gain simplifies to

[n₁n₂/(n₁ + n₂)] × (m₁ − m₂)².

For TF A the size factor is 9/6 and the difference of means has magnitude 16/3. The gain is 128/3. For TF B the size factor is identical but the difference is just 4/3, so the gain is 8/3. A split isolating one unusual cell can also achieve a large difference. A minimum group size limits how readily the tree spends a split on such a cell (Figure 6-13).

![Cells on each side → Absolute mean difference → Gain in squared error](../assets/figures/ch06_fig13_passage_075.png)

**Figure 6-13. Group size and separation in a tree split.** Both candidate splits put three cells on each side. The fourfold larger mean difference for TF A yields a sixteenfold larger gain because the difference enters as a square.

<iframe src="../assets/animations/ch06-075.html" title="Group size factor → Squared gap for TF A → Error saved" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Group size factor → Squared gap for TF A → Error saved](../assets/animations/ch06-075.png)

</iframe>

Multiply the two group sizes and divide by the parent size. Square the difference between the two group means. Their product gives the reduction in squared error, so an extreme mean in a tiny group receives less weight.

### Random Forests and Variable Importance

A single tree can change abruptly if one influential cell is removed. A **random forest** fits many trees using resampled observations and random subsets of candidate predictors at each split. Averaging their predictions reduces the variation attributable to any one tree. A measure of variable importance accumulates reductions in prediction error credited to splits on that TF across the forest (Figure 6-14).

![Groups of cells → Prediction task → Importance task](../assets/figures/ch06_fig14_passage_080.png)

**Figure 6-14. Prediction and regulator importance in a forest.** A tree predicts target expression from a group mean. The forest also credits the TF used at a split with a reduction in error, which by itself lacks a regulatory sign.

<iframe src="../assets/animations/ch06-080.html" title="Resample cells → Competing predictors → Accumulate credit" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Resample cells → Competing predictors → Accumulate credit](../assets/animations/ch06-080.png)

</iframe>

If a second TF tracks A almost exactly, trees can substitute one for the other. Their importance may be divided even when both predict the response well. An importance score is usually nonnegative. It cannot tell whether the TF activates or represses the target. The coexpression sign, when used to form positive and negative modules, comes from a separate comparison.

### Why Randomizing the Trees Can Help

Suppose errors from different trees have equal variance σ² and pairwise correlation ρ. For T trees, the average prediction has error variance σ²[ρ + (1 − ρ)/T]. The T individual variance terms shrink under averaging. The T(T − 1) covariance terms leave a contribution that persists. With 100 trees and ρ = 0.4, the variance is 0.406σ². Adding another hundred trees brings it only to 0.403σ² (Figure 6-15).

![Variance by tree count → Further reduction](../assets/figures/ch06_fig15_passage_085.png)

**Figure 6-15. A variance floor for correlated tree errors.** The values are fractions of the error variance of one tree. With correlation 0.4, averaging an additional hundred trees removes only 0.003 of that variance.

<iframe src="../assets/animations/ch06-085.html" title="Shared error fraction → Shrinking contribution → Variance in units of σ²" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Shared error fraction → Shrinking contribution → Variance in units of σ²](../assets/animations/ch06-085.png)

</iframe>

Random subsets of predictors give different regulators a chance to compete at different splits. They can lower the correlation between tree errors at the cost of sometimes withholding a strong predictor. Averaging reduces variance, but it cannot erase a bias common to all trees. If a batch effect makes one TF predict a target across every tree, the forest may reproduce that association very precisely.

### Why Boosting Can Give a Different Ranking

A boosted tree model begins with a simple prediction and uses subsequent trees to improve it. Under squared error, the next tree predicts the residuals left by the current ensemble. If the initial prediction is 4 and the observation is 7, the residual is 3. A learning rate of 0.1 applied to a predicted correction of 3 moves the estimate to 4.3. Many small corrections accumulate. GRNBoost uses this family of methods to rank regulators. A correlated TF selected early can leave little residual variation for a second TF to explain (Figure 6-16).

![Initial fit → After one correction](../assets/figures/ch06_fig16_passage_090.png)

**Figure 6-16. A small correction in a boosted prediction.** The observed target value stays at seven. A learning rate of 0.1 moves the initial prediction of four to 4.3, leaving most of the discrepancy for later trees.

<iframe src="../assets/animations/ch06-090.html" title="Current residual → Scale the correction → Update the prediction" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Current residual → Scale the correction → Update the prediction](../assets/animations/ch06-090.png)

</iframe>

Subtract the current fit from the observation to obtain the next tree's target. If the tree predicts the full residual, use only one tenth of that correction. Add the step to the old fit before calculating the residual available to the next regulator.

---

## Does the DNA Sequence Support the Proposed Targets?

A regulator that predicts a target may share an upstream signal with it. The sequence near the target offers an independent kind of evidence about possible binding (Figure 6-17).

![Expression evidence → Sequence evidence](../assets/figures/ch06_fig17_passage_100.png)

**Figure 6-17. Expression and DNA evidence for a candidate edge.** Expression can nominate a gene that shares a signal with the TF. Searching nearby regulatory DNA for a compatible binding site adds evidence with a different origin.

<iframe src="../assets/animations/ch06-100.html" title="Candidate predictor → Expression to predict → Binding hypothesis" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Candidate predictor → Expression to predict → Binding hypothesis](../assets/animations/ch06-100.png)

</iframe>

Start with a factor whose expression varies across the measured cells. Ask whether those differences predict the target transcript. A compatible target sequence supports a binding hypothesis that still needs testing in the relevant cells.

### Motif Rankings and the Gene Universe

A **binding motif** summarizes sequence preferences of a DNA-binding protein. A high motif score identifies a sequence consistent with those preferences. Several members of one TF family can recognize similar motifs. Whether a factor binds in a particular cell also depends on accessibility, concentration and interaction partners.

RcisTarget compares a candidate module with genome-wide gene rankings for individual motifs. A gene ranks highly when its associated regulatory regions carry strong motif evidence under the database definition. The species, genome assembly and definition of those regions determine which sequences can contribute. A promoter-focused database can miss a relationship mediated by a distant enhancer (Figure 6-18).

![Nearby candidate → Distant candidate → Database comparison](../assets/figures/ch06_fig18_passage_110.png)

**Figure 6-18. Which regulatory regions enter the ranking?.** A promoter-focused database can score a nearby motif while missing one in a distant enhancer. The region definition therefore determines which sequences can support a target assignment.

<iframe src="../assets/animations/ch06-110.html" title="One compatible TF → Similar preference → Cellular requirements" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One compatible TF → Similar preference → Cellular requirements](../assets/animations/ch06-110.png)

</iframe>

A motif can match the sequence preference of a proposed regulator. Another member of the same family may recognize a similar site. Accessibility, interaction partners and factor concentration help determine which binding events can occur.

### Recovery Curves and Motif Enrichment

Imagine a module of 20 genes among 1,000 genes in a motif database. Under random ordering the expected number recovered in the first 50 positions is 20 × 50/1,000 = 1. Finding eight is unexpected under that simple background. The **recovery curve** records how many module genes have appeared as one moves down the ranking. A module concentrated near the beginning accumulates a large area early.

RcisTarget compares the early areas obtained for different motifs. A normalized enrichment score subtracts the mean area across the motif collection and divides by its standard deviation. A score of three places the area three standard deviations above that mean. Motifs are correlated and their scores need not be normally distributed, so this number has no automatic interpretation as a tail probability.

The original SCENIC analysis retained enriched motifs linked to the candidate TF and used early-recovered genes to refine the module. A putative regulon emerging from this step has both expression and sequence support. Independent binding measurements or perturbations can test which proposed edges operate in the cells of interest.

In the original study, a motif had to score above 3.0 and carry an annotation linking it to the candidate factor ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)). Consider two motifs scoring 3.4 and 4.1. If only the first is linked to the proposed factor, the higher score cannot rescue the second for that factor. The score asks whether a sequence pattern is unusually common near the genes. The annotation asks which protein could recognize it (Figure 6-19).

![Motif scores → Linked candidate](../assets/figures/ch06_fig19_passage_120.png)

**Figure 6-19. Two filters for motif support.** Both normalized enrichment scores exceed three. Only the motif scoring 3.4 has the required annotation linking it to the candidate TF, so the higher score alone cannot establish that connection.

<iframe src="../assets/animations/ch06-120.html" title="Module share → Expected in top 50 → Genes recovered" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Module share → Expected in top 50 → Genes recovered](../assets/animations/ch06-120.png)

</iframe>

The module contains twenty of the thousand genes in the ranking. A random ordering would recover one module gene on average in the first fifty ranks. Eight early hits suggest concentration near the top, while an area calculation would also use their exact positions.

### What Recovery Would Look Like by Chance

For a fixed module of 20 genes among 1,000, imagine every ordering equally likely. Drawing the first 50 ranks samples genes without replacement. To recover exactly j module genes, choose j of the 20 members and 50 − j of the other 980 genes. Divide the product of these two counts by the number of ways to choose 50 genes from 1,000. This is a **hypergeometric distribution** (Figure 6-20).

![Members and other genes → First fifty ranks → Remaining genes](../assets/figures/ch06_fig20_passage_125.png)

**Figure 6-20. Sampling without replacement from a motif ranking.** The database contains twenty module members and 980 other genes. Exactly eight hits in the first fifty ranks require eight members and 42 other genes, leaving fewer of both kinds available.

<iframe src="../assets/animations/ch06-125.html" title="Choose module members → Fill the other ranks → Probability of j hits" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Choose module members → Fill the other ranks → Probability of j hits](../assets/animations/ch06-125.png)

</iframe>

Writing C(n, r) for the number of unordered choices of r objects from n, the probability of eight or more hits is the sum of C(20, j) C(980, 50 − j) / C(1,000, 50) over j from 8 to 20. This simple null gives meaning to an unusually early concentration. It ignores the ordering within the first 50 ranks. The recovery area used in motif analysis keeps that information. Nor does a random list account for similarities among related DNA motifs. Several factors in one family can recognize closely related sequences.

---

## Measuring Regulon Activity Within a Cell

Once a target set has been proposed, we can ask where its members fall in the expression ranking of a particular cell. This changes the unit of analysis from a gene pair to a whole set of genes (Figure 6-21).

![Fixed gene set → One cell → Within-cell evidence](../assets/figures/ch06_fig21_passage_130.png)

**Figure 6-21. A fixed regulon viewed inside one cell.** The expression ranking includes all eligible genes in one cell. The positions of a fixed set of targets in that ranking carry information about the cell's activity profile.

<iframe src="../assets/animations/ch06-130.html" title="Expression per gene → Order genes in one cell → Cell A target ranks" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Expression per gene → Order genes in one cell → Cell A target ranks](../assets/animations/ch06-130.png)

</iframe>

Begin with measured RNA in a single cell. Order its genes from highest expression to lowest. In the worked example the three members of the target set in cell A appear at ranks one, three and eight.

### Two Rankings With Different Meanings

Motif enrichment ranks genes by DNA sequence evidence. AUCell ranks genes anew in each cell by measured expression. A cell receives a high score when many members of a regulon appear early in its ranking. This change of axis is essential. Inferring coexpression requires variation across cells. Scoring a fixed regulon can be done for one cell (Figure 6-22).

![RcisTarget → AUCell](../assets/figures/ch06_fig22_passage_140.png)

**Figure 6-22. Two meanings of an early rank.** A motif ranking orders genes by the sequence evidence associated with their regulatory regions. An AUCell ranking orders genes by expression in one cell and can change from cell to cell.

<iframe src="../assets/animations/ch06-140.html" title="Sequence support → Target ranks in cell A → Target ranks in cell B" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Sequence support → Target ranks in cell A → Target ranks in cell B](../assets/animations/ch06-140.png)

</iframe>

Use sequence evidence to help refine a set of candidate targets. Keep that set fixed and identify the first, second and third target hits in cell A. Rank expression again for cell B, where the earliest hit now comes at rank three.

### The Area Under a Recovery Curve

Suppose a regulon contains three detected genes. In cell A they occupy ranks 1, 3 and 8. In cell B they occupy ranks 3, 4 and 8. Consider a cutoff at rank 5. With the discrete convention used in [AUCell](https://github.com/aertslab/AUCell/blob/master/R/02_calcAUC.R), each hit at rank r before the cutoff contributes 5 − r. It contributes once for every interval that remains before the cutoff (Figure 6-23).

![Cell A by hit rank → Cell B by hit rank → Best possible ranks](../assets/figures/ch06_fig23_passage_150.png)

**Figure 6-23. Rank contributions to an AUCell score.** Each bar counts intervals remaining before rank five for a target hit in order of appearance. The best possible ranking gives nine intervals in total, compared with six in A and three in B.

Cell A has area 4 + 2 = 6. Cell B has area 2 + 1 = 3. Both cells recovered two genes before the cutoff, but the earlier hit in A matters. The largest possible area for three genes occurs at ranks 1, 2 and 3 and equals 4 + 3 + 2 = 9. Dividing by 9 gives normalized areas of 0.67 and 0.33. This **area under the curve** measures early recovery of a gene set. There is no sensitivity-versus-specificity curve in this calculation.

<iframe src="../assets/animations/ch06-regulon-recovery.html" title="Counting the area under two regulon recovery curves" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Counting the area under two regulon recovery curves](../assets/animations/ch06-regulon-recovery.png)

</iframe>

Each shaded square spans one rank interval for one recovered target. Both cells recover two targets before rank five. The earlier hit in cell A contributes four squares by itself, so the order of recovery separates the cells even when their hit counts agree.

### Sparse Counts and Tied Ranks

A shallowly sequenced cell may have fewer detected genes than the chosen cutoff. Many genes then share zero counts. Their internal order reflects tie handling rather than observed expression. A short regulon can change appreciably when one target moves across the cutoff. Comparing cells at matched detection depth and examining how scores change with the cutoff helps separate a biological pattern from a technical one.

A continuous score preserves gradual changes. Turning it into a binary indicator requires a threshold. Two clear modes can support a distinction between active and inactive cells. A single broad distribution may instead reflect a continuum. A binary map will draw a boundary in either case.

In the original AUCell description, genes with equal expression were ordered at random ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)). Suppose four genes tie for ranks 3 through 6, and just one belongs to the regulon. At a cutoff of 5, its possible contributions are 2, 1, 0 and 0. Half the random orders give no contribution. The mean contribution over all orders is 3/4, even if all four genes have zero observed counts. Restricting the ranking window to detected genes avoids this particular source of apparent activity (Figure 6-24).

![Observed counts by rank → Contribution by position](../assets/figures/ch06_fig24_passage_160.png)

**Figure 6-24. A single target inside a four-way tie.** Four genes share a count of zero at ranks three through six. If only one is a target, random placement gives a contribution in half the possible positions even without measured expression.

<iframe src="../assets/animations/ch06-160.html" title="Before the cutoff → At or beyond the cutoff → Mean across positions" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Before the cutoff → At or beyond the cutoff → Mean across positions](../assets/animations/ch06-160.png)

</iframe>

Placing the target at rank three or four contributes two or one intervals. Moving it to either of the last two tied positions removes its contribution. Averaging over these placements gives 0.75 despite the absence of detected RNA.

---

## Regulatory Programs Shared Across Tumors

A program observed in hundreds of cells may come from a single patient. Evidence that it recurs across patients requires keeping track of which tumor contributed each cell (Figure 6-25).

![One tumor → Another donor → Same state across tumors](../assets/figures/ch06_fig25_passage_170.png)

**Figure 6-25. Cell abundance and recurrence across tumors.** A and B mark two states within each schematic specimen. Several observations of A in one tumor show that the state occurs there, while its appearance in another donor provides evidence of recurrence.

<iframe src="../assets/animations/ch06-170.html" title="Cells with a program → Recover donor identity → Check recurrence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cells with a program → Recover donor identity → Check recurrence](../assets/animations/ch06-170.png)

</iframe>

Begin with cells sharing a regulatory program. Trace each cell back to the specimen and the patient who supplied it. Check how many patients contribute that state before interpreting the number of cells as independent support.

### What Reappeared in Independent Lesions

The original SCENIC study examined 4,043 cells from six oligodendrogliomas and 1,252 cells from fourteen melanoma lesions. In the brain tumors, regulon profiles highlighted oligodendrocyte-like, astrocyte-like and cycling states across patients. SOX and OLIG factors characterized lineage-associated programs, whereas E2F factors and FOXM1 marked cycling cells. Melanoma cells also showed a cycling program involving E2F factors and MYBL2 (Figure 6-26).

![Oligodendroglioma → Melanoma](../assets/figures/ch06_fig26_passage_180.png)

**Figure 6-26. Lineage and cycling in two tumor collections.** The brain tumor study associated E2F factors and FOXM1 with cycling cells. Melanoma also showed an E2F-associated cycling program, alongside MYBL2, despite its distinct lineage.

<iframe src="../assets/animations/ch06-180.html" title="Cells examined → Tumors or lesions → Compare sources" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cells examined → Tumors or lesions → Compare sources](../assets/animations/ch06-180.png)

</iframe>

The recurrence of a proliferation program in distinct tumors changes what can be inferred from a cluster. Cells can be similar because both are moving through the cell cycle while retaining very different lineage identities. A useful comparison asks whether the same state appears in several tumors after accounting for the number of cells contributed by each.

### Which Evidence Is Independent?

A network inferred from all the cells has already used the variation later displayed in a regulon map. Clustering those same cells gives an informative description of the dataset. Testing portability requires a different design. One can learn candidate regulons in a group of donors, keep the gene sets fixed and examine their recovery in previously unseen donors. Holding out individual cells from the same tumor leaves much of the donor-specific information in the training data (Figure 6-27).

![Hold out cells → Training cohort → Hold out a donor](../assets/figures/ch06_fig27_passage_190.png)

**Figure 6-27. Different ways of holding out observations.** A within-tumor split can leave donor-specific signals in both subsets. Separating donors before learning the regulon asks whether the fixed program can be recovered in previously unseen individuals.

<iframe src="../assets/animations/ch06-190.html" title="Expression evidence → Compatible motif → Perturbation evidence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Expression evidence → Compatible motif → Perturbation evidence](../assets/animations/ch06-190.png)

</iframe>

The resulting evidence has several levels. A TF may predict a target, the target may carry a compatible motif, and a coherent group of targets may recur across patients. Whether that TF is necessary for the state remains a distinct biological question. A perturbation that alters the predicted program in the expected cells would address it directly.
