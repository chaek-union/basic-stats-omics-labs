# Chapter 20. Gene Regulatory Networks and Cell States

A dividing cell in a melanoma and a dividing cell in a brain tumor express some of the same genes. A second cell from the same melanoma may share the first cell's genetic background yet express few of those genes. Should cells be grouped by their tumor of origin, their lineage, or what they are doing at the moment of sampling?

Each answer describes a source of variation in single-cell RNA sequencing (scRNA-seq). If a common transcriptional program operates in several tumors, the genes under its control may change together even when the absolute abundance of individual transcripts differs between patients. This observation motivates a search for the regulators that organize the shared response.

---

## How Individual Cells Become an Expression Matrix

Suppose a bulk tumor measurement contains equal amounts of RNA from two cell populations. A gene with average count 10 could have a count near 10 in both populations or counts near 20 and zero in the two populations. A second gene can have the same bulk average while appearing in either the same cells or different cells. For either gene, (20 + 0)/2 = (10 + 10)/2 = 10. Pooling erases the information about which genes occur together (**Figure 20-1**).

![Equal bulk means can conceal opposite patterns of coexpression](../assets/figures/ch20_fig01_pooling_v3.png)

**Figure 20-1. Equal bulk means can conceal opposite patterns of coexpression.** Grouped bars compare Gene 1 and Gene 2 across populations A and B and their equal-RNA bulk average (dashed line at 10). (a) Both genes are expressed at 20 in population A and 0 in B. (b) Gene 1 is expressed only in A and Gene 2 only in B, yet both scenarios yield the identical bulk average of 10 for each gene.

### Cell Barcodes and Molecular Counts

In a common droplet-based assay, molecules from a captured cell acquire a shared sequence tag called a **cell barcode**. This tag allows pooled reads to be grouped by the compartment from which they originated. A second tag, the **unique molecular identifier** (UMI), helps distinguish captured molecules from repeated copies made during amplification. Reads assigned to the same gene and cell with the same UMI can represent one captured molecule. Errors in the tag and occasional use of the same tag by different molecules complicate this inference (**Figure 20-2**).

![A barcode and a UMI answer different counting questions](../assets/figures/ch20_fig02_molecule_tags_v2.png)

**Figure 20-2. A barcode and a UMI answer different counting questions.** The reads all map to gene X. Matching segments link reads to a possible molecule of origin. The same UMI can label separate molecules in different compartments.

<iframe src="../assets/animations/ch20-read-families.html" title="From six reads to three captured molecules" loading="lazy" style="display:block;width:100%;height:442px;margin:1.5em 0 1em;border:0">

![From six reads to three captured molecules](../assets/animations/ch20-read-families.png)

</iframe>

UMI 1 appears under both barcodes. Merging those reads across barcodes would erase a molecule from the second cell.

A count matrix usually places genes in rows and barcodes in columns. A column may contain RNA from two cells captured together. It can also include free RNA from broken cells. If two lineage markers appear in the same column, one hypothesis is a cell in transition. Another is a mixed capture. A network learned from these observations inherits the ambiguity.

### Why Many Entries Are Zero

Suppose a cell contains m copies of a **transcript**, the RNA molecule made when a gene is transcribed, and each has probability p of being captured, independently in a simplified model. Each molecule escapes capture with probability 1 − p. Multiplying this probability over m independent molecules gives P(zero) = (1 − p)ᵐ. At p = 0.1, five molecules give a probability of 0.9⁵ ≈ 0.59 of observing zero. With 50 molecules the probability falls to about 0.005. Two genes expressed in the same cell can have very different chances of appearing in a count matrix (**Figure 20-3**).

![The chance of an empty count falls as copy number rises](../assets/figures/ch20_fig03_missed_rna_v2.png)

**Figure 20-3. The chance of an empty count falls as copy number rises.** Each molecule has a 10% chance of capture. (a) The marked points correspond to five and fifty copies. (b) An expanded probability scale shows the remaining chance of missing an abundant transcript.

Cells with more captured RNA tend to have more nonzero entries. Dividing counts by the cell total and multiplying by a common scale can reduce variation in library size. It also makes the coordinates depend on a shared denominator. If one cell expresses a single transcript very strongly, the relative shares of many other genes can fall together. Even the direction of a measured association can depend on which variation the normalization removes.

Regulator-activity scoring assumes a known regulatory network and scores a regulator's targets from expression changes. Here the first task is to propose the targets themselves from cell-to-cell variation. A relationship generated by capture efficiency or cell composition can enter the network before any activity score is calculated.

---

## What Counts as Evidence for a Regulatory Edge?

If two genes are abundant in the same cells, one might regulate the other. Both could also respond to a third signal. The distinction matters when drawing an arrow between them (**Figure 20-4**).

![Two regulatory histories can produce the same coexpression](../assets/figures/ch20_fig04_common_input_v3.png)

**Figure 20-4. Two regulatory histories can produce the same coexpression.** (a) Direct regulation in which TF gene A activates target B. (b) A shared upstream signal independently drives both Gene A and Gene B. Underneath each diagram, the observed RNA profiles across two cells are identical, so measuring both transcripts together cannot distinguish the two mechanisms.

### A Network Learned From the Cells Themselves

A **gene regulatory network** represents genes or regulators as nodes and proposed regulatory relationships as edges. A directed edge from a transcription factor (TF) to a target gene expresses a hypothesis about which molecule acts upstream. An experimentally curated regulon starts with targets reported in previous studies. A new tissue may contain a combination of regulators and targets missing from those studies. Its expression matrix offers another source of candidates.

Single-Cell rEgulatory Network Inference and Clustering (SCENIC) links three questions. Which TFs help predict expression of a gene across cells? Which groups of predicted targets carry DNA sequences compatible with regulation by those factors? In which cells do those targets rank near the top of the expression profile? These questions concern different objects, a gene pair, a set of genes and an individual cell ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)).

### Why Coexpression Can Be Misleading

Suppose two genes are abundant in neurons and scarce in glia. Within neurons the genes fluctuate independently. The same holds within glia. Pooling the cells can produce a strong positive correlation because both values track cell identity. The genes may be parts of the same program without either regulating the other.

A **correlation coefficient** measures how strongly two measurements move together along a straight line, scaling the average product of centered deviations by each gene's variability (positive when both rise together, negative when one falls as the other rises, and near zero when no linear trend exists). Pearson correlation divides covariance by the product of the two standard deviations. A positive value means that large values of one variable tend to occur with large values of the other along a linear trend. Exchanging the two genes leaves the coefficient unchanged. Direction in a TF-to-target model comes partly from the biological decision to use TFs as candidate predictors.

### Separating Within-Group and Between-Group Association

Take two genes X and Y with values (1, 1), (1, 3), (3, 1) and (3, 3) in four cells of one type. Each gene has mean 2. The centered products are 1, −1, −1 and 1, summing to zero. A second cell type has exactly the same four pairs with 8 added to each coordinate. Its means are 10 and its centered products also sum to zero.

Pooled across eight cells, both genes have mean 6. The means of the two cell types are four units below or above 6 on both coordinates. Each group contributes a positive between-type product of 16. Using the population divisor eight, the pooled covariance is 16 and each variance is 1 + 16 = 17. The pooled correlation is 16/17 ≈ 0.94 despite a correlation of zero within each type.

The association can correctly identify a lineage program while telling us little about regulation within a lineage. Examining within-type associations asks whether cells of similar identity still vary together. Removing all differences among types would also remove genuine lineage regulation. The comparison should match the biological question (**Figure 20-5**).

![Cell identity can account for a pooled correlation](../assets/figures/ch20_fig05_pooled_cells_v2.png)

**Figure 20-5. Cell identity can account for a pooled correlation.** (a) The dashed line fits Y to X across eight cells. The slope equals the correlation here because the two variances are equal. (b) After centering each type separately, a circle and a square coincide at each of four positions.

<iframe src="../assets/animations/ch20-centering.html" title="Removing the distance between the two cell types" loading="lazy" style="display:block;width:100%;height:442px;margin:1.5em 0 1em;border:0">

![Removing the distance between the two cell types](../assets/animations/ch20-centering.png)

</iframe>

The two groups move without changing shape. When their centers coincide, every blue square shares its position with an orange circle.

### Dependence Beyond a Straight Line

A target might be high only at intermediate TF levels. Equally frequent low and high extremes can cancel in a covariance, leaving a linear correlation of zero even when the TF level predicts the target perfectly. **Mutual information** captures such curved or switch-like relationships by comparing the probability of each pair of values with the product of their individual probabilities expected under independence. If two binary measurements are independent, each joint probability equals that product, every probability ratio is one and every log ratio is zero.

Consider a TF with low, medium and high levels of equal frequency. The target is on only at the medium level. Its probability of being on is 1/3. Conditional on the medium level it is 1. Observing that pair contributes (1/3) log₂ 3 to mutual information. The other two pairs each contribute (1/3) log₂(3/2), giving about 0.92 bits in total despite a zero linear correlation for equally spaced TF levels. This describes dependence, with no direction attached. Tree-based network inference approaches nonlinear dependence through prediction (**Figure 20-6**).

![A linear correlation of zero can hide a predictable response](../assets/figures/ch20_fig06_joint_mass_v3.png)

**Figure 20-6. A linear correlation of zero can hide a predictable response.** Stacked bars show the joint probabilities across three equally frequent TF levels (each column sums to 1/3). (a) Only the middle TF level turns the target on, yielding zero linear correlation (r = 0) yet 0.92 bits of mutual information. (b) Under independence the same 1/3 total on-state probability spreads evenly as 1/9 on and 2/9 off at every level (MI = 0.00 bits).

### Reading Information in Bits

For independent variables, the probability of observing a particular pair equals the product of its marginal probabilities. The ratio of the joint probability to that product is then one. Measuring information in bits uses base-2 logarithms so that one bit corresponds to resolving a single equally likely yes-or-no choice: for a pair of values (x, y) (such as a TF level x and a target state y), the information is log₂[P(x, y)/(P(x)P(y))]. A ratio of one therefore gives zero bits. A pair twice as common as independence predicts contributes a log ratio of one bit before weighting. Rare observations receive little weight because mutual information averages the log ratio under the joint distribution.

In the three-level example the target is completely determined by the TF level. Once we know that level, there is no uncertainty left about whether the target is on. The target itself is on one third of the time, so its initial uncertainty is −(1/3) log₂(1/3) − (2/3) log₂(2/3) ≈ 0.918 bits. All of that uncertainty is removed. A positive result establishes dependence under this distribution. Exchanging the two variables leaves the mutual information unchanged, so the calculation alone cannot establish direction.

---

## How a Forest Finds Candidate Regulators

Suppose we hide the expression of one target gene and try to predict it from candidate regulators. A tree divides cells into groups that make the prediction easier.

### One Split and Its Reduction in Error

GENIE3 builds a separate prediction model for each target gene, using candidate regulators as predictors ([Huynh-Thu et al. 2010, PLOS ONE](https://doi.org/10.1371/journal.pone.0012776)). A **regression tree** works like a sequence of yes-or-no threshold questions (such as whether TF A exceeds 2.5) that divide cells into smaller groups. Within each group it predicts the average target value. A split helps when its groups have more homogeneous target values than the parent group.

**Table 20-1** shows six cells ordered by the expression of TF A. The target has mean 4 across the cells. Predicting 4 for every cell gives squared errors of 9, 9, 4, 4, 9 and 9, totaling 44.

**Table 20-1. A split between the third and fourth cells separates two expression levels.**

| Cell | TF A | TF B | Target |
|---|---:|---:|---:|
| 1 | 0 | 0 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 2 | 0 | 2 |
| 4 | 3 | 1 | 6 |
| 5 | 4 | 0 | 7 |
| 6 | 5 | 1 | 7 |

A split at TF A = 2.5 predicts 4/3 for the first three cells and 20/3 for the remaining cells. The residual sum of squares is 2/3 in each group, or 4/3 in total. The reduction in error is 44 − 4/3 ≈ 42.67. A split on TF B gives groups with means 10/3 and 14/3 and reduces error by only 8/3. In this small example A is the more informative predictor (**Figure 20-7**).

![Two splits give different errors for the same six cells](../assets/figures/ch20_fig07_split_residuals_v2.png)

**Figure 20-7. Two splits give different errors for the same six cells.** The horizontal lines give the predictions. Each vertical segment spans the residual for one cell. (a) A cut at 2.5 on TF A separates cells with low and high target expression. (b) Both values of TF B occur among cells with low and high target expression.

<iframe src="../assets/animations/ch20-split-search.html" title="Testing all five possible splits on TF A" loading="lazy" style="display:block;width:100%;height:442px;margin:1.5em 0 1em;border:0">

![Testing all five possible splits on TF A](../assets/animations/ch20-split-search.png)

</iframe>

The split at 2.5 gives the smallest error. Moving the cut one cell farther puts a target value of six in the same group as one, one and two.

### Why the Size of Each Daughter Group Matters

For a proposed split let n₁ and n₂ be the sizes of the daughter groups and m₁ and m₂ their target means. Replacing the parent mean by each daughter's mean saves n₁(m₁ − m)² + n₂(m₂ − m)² in squared error, where m is the parent mean. This follows by expanding squared deviations around each daughter mean. The cross terms vanish because deviations within a daughter sum to zero.

Substitute m = (n₁m₁ + n₂m₂)/(n₁ + n₂). The gain simplifies to [n₁n₂/(n₁ + n₂)] × (m₁ − m₂)².

For TF A the weight set by the two group sizes is 9/6 and the difference of means has magnitude 16/3. The gain is 128/3. For TF B that weight is identical but the difference is just 4/3, so the gain is 8/3. A split isolating one unusual cell can also achieve a large difference. A minimum group size limits how readily the tree spends a split on such a cell (**Figure 20-8**).

![Balanced groups give more weight to a fixed difference in means](../assets/figures/ch20_fig08_size_penalty_v2.png)

**Figure 20-8. Balanced groups give more weight to a fixed difference in means.** (a) The weight peaks at three cells per group. (b) Holding each of the two mean gaps from Table 20-1 fixed gives two gain curves. Only the middle points describe the two actual splits.

### Random Forests and Variable Importance

A single tree can change abruptly if one influential cell is removed. To stabilize those predictions, a **random forest** fits many diverse trees (each trained on a resampled set of cells and allowed to consider only a random subset of candidate predictors at every split) and averages their outputs. Averaging their predictions reduces the variation attributable to any one tree. A measure of **variable importance** accumulates reductions in prediction error credited to splits on that TF across the forest.

If a second TF tracks A almost exactly, trees can substitute one for the other. Their importance may be divided even when both predict the response well. An importance score is usually nonnegative. It cannot tell whether the TF activates or represses the target. The coexpression sign, when used to form positive and negative modules, comes from a separate comparison.

### Why Randomizing the Trees Can Help

Suppose errors from different trees have equal variance σ² and pairwise correlation ρ. For T trees, the average prediction has error variance σ²[ρ + (1 − ρ)/T]. The T individual variance terms shrink under averaging. The T(T − 1) covariance terms leave a contribution that persists. With 100 trees and ρ = 0.4, the variance is 0.406σ². Adding another hundred trees brings it only to 0.403σ² (**Figure 20-9**).

![Correlated errors limit the benefit of averaging](../assets/figures/ch20_fig09_forest_floor_v2.png)

**Figure 20-9. Correlated errors limit the benefit of averaging.** (a) The fraction of single-tree error variance approaches 0.4 as the forest grows. (b) The expanded scale shows the small change from 100 to 200 trees. The dashed line marks the limiting value.

Random subsets of predictors give different regulators a chance to compete at different splits. They can lower the correlation between tree errors at the cost of sometimes withholding a strong predictor. Averaging reduces variance, but it cannot erase a bias common to all trees. If a batch effect makes one TF predict a target across every tree, the forest may reproduce that association very precisely.

### Why Boosting Can Give a Different Ranking

Unlike a random forest that fits separate trees in parallel and averages their predictions, a boosted tree model builds trees sequentially, starting from a simple prediction and letting each new tree focus only on the errors still left behind. Under squared error, the next tree predicts the residuals left by the current ensemble. If the initial prediction is 4 and the observation is 7, the residual is 3. A learning rate of 0.1 applied to a predicted correction of 3 moves the estimate to 4.3. If each tree predicts the entire residual, the next fit is 4.3 + 0.1 × (7 − 4.3) = 4.57. The residual after t steps is 3 × 0.9ᵗ. GRNBoost uses this approach, called **boosting**, to rank regulators. A correlated TF selected early can leave little residual variation for a second TF to explain (**Figure 20-10**).

![Successive corrections shrink as the fit approaches the observation](../assets/figures/ch20_fig10_boosting_path_v2.png)

**Figure 20-10. Successive corrections shrink as the fit approaches the observation.** Suppose each new tree predicts the entire remaining residual and the learning rate stays at 0.1. (a) The fit approaches seven. (b) The residual shrinks by a tenth of its current value at each step.

---

## Does the DNA Sequence Support the Proposed Targets?

A regulator that predicts a target may share an upstream signal with it. The sequence near the target offers an independent kind of evidence about possible binding.

### Motif Rankings and the Gene Universe

A **binding motif** summarizes sequence preferences of a DNA-binding protein. A high motif score identifies a sequence consistent with those preferences. Several members of one TF family can recognize similar motifs. Whether a factor binds in a particular cell also depends on accessibility, concentration and interaction partners.

RcisTarget compares a candidate module with genome-wide gene rankings for individual motifs. A gene ranks highly when its associated regulatory regions carry strong motif evidence under the database definition. The species, genome assembly and definition of those regions determine which sequences can contribute. A promoter-focused database can miss a relationship mediated by a distant enhancer (**Figure 20-11**).

![A promoter search can miss a distant motif](../assets/figures/ch20_fig11_motif_window_v2.png)

**Figure 20-11. A promoter search can miss a distant motif.** The two tracks show the same locus. The brackets mark regions included in each search. The distal site enters only the broader search. The arc indicates a possible enhancer contact.

### Recovery Curves and Motif Enrichment

Imagine a module of 20 genes among 1,000 genes in a motif database. Under random ordering the expected number recovered in the first 50 positions is 20 × 50/1,000 = 1. Finding eight is unexpected under that simple background. The **recovery curve** records how many module genes have appeared as one moves down the ranking. A module concentrated near the beginning accumulates a large area early.

RcisTarget compares the early areas obtained for different motifs. A normalized enrichment score subtracts the mean area across the motif collection and divides by its standard deviation. A score of three places the area three standard deviations above that mean. Motifs are correlated and their scores need not be normally distributed, so this number has no automatic interpretation as a tail probability.

The original SCENIC analysis retained enriched motifs linked to the candidate TF and used early-recovered genes to refine the module. A putative regulon emerging from this step has both expression and sequence support. Independent binding measurements or perturbations can test which proposed edges operate in the cells of interest.

In the original study, a motif had to score above 3.0 and carry an annotation linking it to the candidate factor ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)). Consider two motifs scoring 3.4 and 4.1. If only the first is linked to the proposed factor, the higher score cannot rescue the second for that factor. The score asks whether module genes cluster unusually near the top of that motif's sequence-based ranking. The annotation asks which protein could recognize it (**Figure 20-12**).

![The highest enrichment score can belong to an unrelated motif](../assets/figures/ch20_fig12_motif_link_v3.png)

**Figure 20-12. The highest enrichment score can belong to an unrelated motif.** (a) Normalized enrichment scores for a linked motif (3.4) and an unlinked motif (4.1), both exceeding the threshold of 3.0 (dashed line). (b) A two-stage filter requires both NES > 3.0 and an annotation link to the candidate TF, retaining the linked motif (3.4) while excluding the unlinked motif (4.1).

### What Recovery Would Look Like by Chance

For a fixed module of 20 genes among 1,000, imagine every ordering equally likely. Drawing the first 50 ranks samples genes without replacement, like drawing 50 marbles from an urn containing 20 marked and 980 unmarked marbles. To recover exactly j module genes, choose j of the 20 members and 50 − j of the other 980 genes. Divide the product of these two counts by the number of ways to choose 50 genes from 1,000. This is a **hypergeometric distribution** (**Figure 20-13**).

![Eight hits lie far beyond the usual count in a random ranking](../assets/figures/ch20_fig13_motif_tail_v2.png)

**Figure 20-13. Eight hits lie far beyond the usual count in a random ranking.** (a) Each dot gives the probability of an exact count among the first 50 genes. (b) Each dot includes that count and all larger counts. The logarithmic scale makes the tail at eight visible.

Writing C(n, r) for the number of unordered choices of r objects from n, the probability of eight or more hits is the sum of C(20, j) C(980, 50 − j) / C(1,000, 50) over j from 8 to 20. The sum is about 0.00000177. This probability refers to a fixed module and a single random ordering. It ignores the ordering within the first 50 ranks. The recovery area used in motif analysis keeps that information. Nor does a random list account for similarities among related DNA motifs. Several factors in one family can recognize closely related sequences.

---

## Measuring Regulon Activity Within a Cell

Once a target set has been proposed, we can ask where its members fall in the expression ranking of a particular cell. This changes the unit of analysis from a gene pair to a whole set of genes.

### Two Rankings With Different Meanings

Motif enrichment ranks genes by DNA sequence evidence. AUCell ranks genes anew in each cell by measured expression. A cell receives a high score when many members of a regulon appear early in its ranking. This change of axis is essential. Inferring coexpression requires variation across cells. Scoring a fixed regulon can be done for one cell. For example, the same three targets might occupy ranks 1, 3 and 8 in cell A and ranks 3, 4 and 8 in cell B (**Figure 20-14**).

![The same targets can occupy different expression ranks](../assets/figures/ch20_fig14_rank_tracks_v3.png)

**Figure 20-14. The same targets can occupy different expression ranks.** Schematic descending expression bars rank eight genes separately in (a) cell A and (b) cell B, highlighting the three regulon targets (filled bars with markers). Both cells place two targets before the rank-5 cutoff (dashed line between ranks 4 and 5) and one target at rank 8, but cell A recovers its first hit earlier.

### The Area Under a Recovery Curve

Keep these two rankings and set the cutoff at rank 5. With the discrete convention used in [AUCell](https://github.com/aertslab/AUCell/blob/master/R/02_calcAUC.R), each hit at rank r before the cutoff contributes 5 − r. It contributes once for every interval that remains before the cutoff (**Figure 20-15**).

![Earlier hits increase the area even when hit counts match](../assets/figures/ch20_fig15_recovery_v2.png)

**Figure 20-15. Earlier hits increase the area even when hit counts match.** (a) The steps count the targets encountered by each rank. (b) Each interval adds the current height of the step to the running area. At rank five the areas differ by three. Both curves stop accumulating at the cutoff.

Cell A has area 4 + 2 = 6. Cell B has area 2 + 1 = 3. Both cells recovered two genes before the cutoff, but the earlier hit in A matters. The largest possible area for three genes occurs at ranks 1, 2 and 3 and equals 4 + 3 + 2 = 9. Dividing by 9 gives normalized areas of 0.67 and 0.33. This **area under the curve** measures early recovery of a gene set. There is no sensitivity-versus-specificity curve in this calculation.

<iframe src="../assets/animations/ch20-intervals.html" title="How long each target contributes to recovery" loading="lazy" style="display:block;width:100%;height:442px;margin:1.5em 0 1em;border:0">

![How long each target contributes to recovery](../assets/animations/ch20-intervals.png)

</iframe>

A target at rank one contributes through four intervals. A target at rank eight never enters the window. Both cells have two early hits, but those hits contribute for twice as many intervals in A.

### Sparse Counts and Tied Ranks

A shallowly sequenced cell may have fewer detected genes than the chosen cutoff. Many genes then share zero counts. Their internal order reflects tie handling rather than observed expression. A short regulon can change appreciably when one target moves across the cutoff. Comparing cells at matched detection depth and examining how scores change with the cutoff helps separate a biological pattern from a technical one.

A continuous score preserves gradual changes. Turning it into a binary indicator requires a threshold. Two clear modes can support a distinction between active and inactive cells. A single broad distribution may instead reflect a continuum. A binary map will draw a boundary in either case.

In the original AUCell description, genes with equal expression were ordered at random ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)). Suppose four genes tie for ranks 3 through 6, and just one belongs to the regulon. At a cutoff of 5, its possible contributions are 2, 1, 0 and 0. Half the random orders give no contribution. The mean contribution over all orders is 3/4, even if all four genes have zero observed counts. Restricting the ranking window to detected genes avoids this particular source of apparent activity (**Figure 20-16**).

![Breaking a tie can give a silent target a positive score](../assets/figures/ch20_fig16_tie_orders_v3.png)

**Figure 20-16. Breaking a tie can give a silent target a positive score.** (a) Four random rank assignments place one zero-count regulon target across tied ranks 3 to 6, with the dashed cutoff between ranks 4 and 5 showing which slots score. (b) Resulting AUC contributions (2, 1, 0 and 0) average to 3/4 (0.75, dashed line) even though all four genes have zero counts.

---

## Regulatory Programs Shared Across Tumors

A program observed in hundreds of cells may come from a single patient. Evidence that it recurs across patients requires keeping track of which tumor contributed each cell.

### What Reappeared in Independent Lesions

The original SCENIC study ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)) examined 4,043 cells from six oligodendrogliomas and 1,252 cells from fourteen melanoma lesions. In the brain tumors, regulon profiles highlighted oligodendrocyte-like, astrocyte-like and cycling states across patients. SOX and OLIG factors characterized lineage-associated programs, whereas E2F factors and FOXM1 marked cycling cells. Melanoma cells also showed a cycling program involving E2F factors and MYBL2 (**Figure 20-17**).

![The two tumor collections share a cycling program](../assets/figures/ch20_fig17_cycling_v3.png)

**Figure 20-17. The two tumor collections share a cycling program.** Structured program blocks summarize the reported associations in oligodendroglioma (6 tumors, 4,043 cells) and melanoma (14 lesions, 1,252 cells). SOX and OLIG mark brain lineage programs, FOXM1 and MYBL2 appear in each cohort's cycling program, and shared E2F factors connect both cycling programs across distinct tumor lineages.

The recurrence of a proliferation program in distinct tumors changes what can be inferred from a cluster. Cells can be similar because both are moving through the cell cycle while retaining very different lineage identities. A useful comparison asks whether the same state appears in several tumors after accounting for the number of cells contributed by each.

### Which Evidence Is Independent?

A network inferred from all the cells has already used the variation later displayed in a regulon map, so evaluating it on those same cells cannot distinguish memorization of the training data from generalization to new data. Clustering those same cells gives an informative description of the dataset. Testing portability requires a different design. One can learn candidate regulons in a group of donors, keep the gene sets fixed and examine their recovery in previously unseen donors. Holding out individual cells from the same tumor leaves much of the donor-specific information in the training data (**Figure 20-18**).

![Holding out a whole donor changes the test of recurrence](../assets/figures/ch20_fig18_donors_v3.png)

**Figure 20-18. Holding out a whole donor changes the test of recurrence.** Each tile represents one cell in a hypothetical study, labeled as training or test. (a) Under a cell-level split, every donor contributes three training cells and one test cell. (b) Under a donor-level split, donors 1 and 2 supply all training cells while donor 3 is held out entirely for testing.

<iframe src="../assets/animations/ch20-held-out-donor.html" title="Withholding a donor before learning the regulon" loading="lazy" style="display:block;width:100%;height:442px;margin:1.5em 0 1em;border:0">

![Withholding a donor before learning the regulon](../assets/animations/ch20-held-out-donor.png)

</iframe>

The first split tests cells from familiar donors. The second split instead tests whether the targets selected in donors 1 and 2 also rank highly in donor 3.

The resulting evidence has several levels. A TF may predict a target, the target may carry a compatible motif, and a coherent group of targets may recur across patients. Whether that TF is necessary for the state remains a distinct biological question. A perturbation that alters the predicted program in the expected cells would address it directly.
