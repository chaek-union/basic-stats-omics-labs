# Chapter 4. Gene Regulatory Networks and Cell States

A dividing cell in a melanoma and a dividing cell in a brain tumor express some of the same genes. A second cell from the same melanoma may share the first cell's genetic background yet express few of those genes. Should cells be grouped by their tumor of origin, their lineage, or what they are doing at the moment of sampling?

Each answer describes a source of variation in single-cell RNA sequencing (scRNA-seq). If a common transcriptional program operates in several tumors, the genes under its control may change together even when the absolute abundance of individual transcripts differs between patients. This observation motivates a search for the regulators that organize the shared response.

---

## What Counts as Evidence for a Regulatory Edge?

### A Network Learned From the Cells Themselves

A **gene regulatory network** represents genes or regulators as nodes and proposed regulatory relationships as edges. A directed edge from a transcription factor (TF) to a target gene expresses a hypothesis about which molecule acts upstream. An experimentally curated regulon starts with targets reported in previous studies. A new tissue may contain a combination of regulators and targets missing from those studies. Its expression matrix offers another source of candidates.

Single-Cell rEgulatory Network Inference and Clustering (SCENIC) links three questions. Which TFs help predict expression of a gene across cells? Which groups of predicted targets carry DNA sequences compatible with regulation by those factors? In which cells do those targets rank near the top of the expression profile? These questions concern different objects, a gene pair, a set of genes and an individual cell ([Aibar et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4463)).

### Why Coexpression Can Be Misleading

Suppose two genes are abundant in neurons and scarce in glia. Within neurons the genes fluctuate independently. The same holds within glia. Pooling the cells can produce a strong positive correlation because both values track cell identity. The genes may be parts of the same program without either regulating the other.

A **correlation coefficient** measures how often centered values point in the same direction, scaled by their variability. Pearson correlation divides covariance by the product of the two standard deviations. A positive value means that large values of one variable tend to occur with large values of the other along a linear trend. Exchanging the two genes leaves the coefficient unchanged. Direction in a TF-to-target model comes partly from the biological decision to use TFs as candidate predictors.

### Dependence Beyond a Straight Line

A target might be high only at intermediate TF levels. Equally frequent low and high extremes can cancel in a covariance. **Mutual information** instead compares the probability of each pair of values with the product of their individual probabilities. If two binary measurements are independent, each joint probability equals that product, every probability ratio is one and every log ratio is zero.

Consider a TF with low, medium and high levels of equal frequency. The target is on only at the medium level. Its probability of being on is 1/3. Conditional on the medium level it is 1. Observing that pair contributes (1/3) log₂ 3 to mutual information. The other two pairs each contribute (1/3) log₂(3/2), giving about 0.92 bits in total despite a zero linear correlation for equally spaced TF levels. This describes dependence, with no direction attached. Tree-based network inference approaches nonlinear dependence through prediction.

---

## How a Forest Finds Candidate Regulators

### One Split and Its Reduction in Error

GENIE3 builds a separate prediction model for each target gene, using candidate regulators as predictors ([Huynh-Thu et al. 2010, PLOS ONE](https://doi.org/10.1371/journal.pone.0012776)). A **regression tree** divides observations into groups. Within each group it predicts the average target value. A split helps when its groups have more homogeneous target values than the parent group.

Table 4-1 shows six cells ordered by the expression of TF A. The target has mean 4 across the cells. Predicting 4 for every cell gives squared errors of 9, 9, 4, 4, 9 and 9, totaling 44.

**Table 4-1. A split between the third and fourth cells separates two expression levels.**

| Cell | TF A | TF B | Target |
|---|---:|---:|---:|
| 1 | 0 | 0 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 2 | 0 | 2 |
| 4 | 3 | 1 | 6 |
| 5 | 4 | 0 | 7 |
| 6 | 5 | 1 | 7 |

A split at TF A = 2.5 predicts 4/3 for the first three cells and 20/3 for the remaining cells. The residual sum of squares is 2/3 in each group, or 4/3 in total. The reduction in error is 44 − 4/3 ≈ 42.67. A split on TF B gives groups with means 10/3 and 14/3 and reduces error by only 8/3. In this small example A is the more informative predictor.

### Random Forests and Variable Importance

A single tree can change abruptly if one influential cell is removed. A **random forest** fits many trees using resampled observations and random subsets of candidate predictors at each split. Averaging their predictions reduces the variation attributable to any one tree. A measure of variable importance accumulates reductions in prediction error credited to splits on that TF across the forest.

If a second TF tracks A almost exactly, trees can substitute one for the other. Their importance may be divided even when both predict the response well. An importance score is usually nonnegative. It cannot tell whether the TF activates or represses the target. The coexpression sign, when used to form positive and negative modules, comes from a separate comparison.

### Why Boosting Can Give a Different Ranking

A boosted tree model begins with a simple prediction and uses subsequent trees to improve it. Under squared error, the next tree predicts the residuals left by the current ensemble. If the initial prediction is 4 and the observation is 7, the residual is 3. A learning rate of 0.1 applied to a predicted correction of 3 moves the estimate to 4.3. Many small corrections accumulate. GRNBoost uses this family of methods to rank regulators. A correlated TF selected early can leave little residual variation for a second TF to explain.

---

## Does the DNA Sequence Support the Proposed Targets?

### Motif Rankings and the Gene Universe

A **binding motif** summarizes sequence preferences of a DNA-binding protein. A high motif score identifies a sequence consistent with those preferences. Several members of one TF family can recognize similar motifs. Whether a factor binds in a particular cell also depends on accessibility, concentration and interaction partners.

RcisTarget compares a candidate module with genome-wide gene rankings for individual motifs. A gene ranks highly when its associated regulatory regions carry strong motif evidence under the database definition. The species, genome assembly and definition of those regions determine which sequences can contribute. A promoter-focused database can miss a relationship mediated by a distant enhancer.

### Recovery Curves and Motif Enrichment

Imagine a module of 20 genes among 1,000 genes in a motif database. Under random ordering the expected number recovered in the first 50 positions is 20 × 50/1,000 = 1. Finding eight is unexpected under that simple background. The **recovery curve** records how many module genes have appeared as one moves down the ranking. A module concentrated near the beginning accumulates a large area early.

RcisTarget compares the early areas obtained for different motifs. A normalized enrichment score subtracts the mean area across the motif collection and divides by its standard deviation. A score of three places the area three standard deviations above that mean. Motifs are correlated and their scores need not be normally distributed, so this number has no automatic interpretation as a tail probability.

The original SCENIC analysis retained enriched motifs linked to the candidate TF and used early-recovered genes to refine the module. A putative regulon emerging from this step has both expression and sequence support. Independent binding measurements or perturbations can test which proposed edges operate in the cells of interest.

---

## Measuring Regulon Activity Within a Cell

### Two Rankings With Different Meanings

Motif enrichment ranks genes by DNA sequence evidence. AUCell ranks genes anew in each cell by measured expression. A cell receives a high score when many members of a regulon appear early in its ranking. This change of axis is essential. Inferring coexpression requires variation across cells. Scoring a fixed regulon can be done for one cell.

### The Area Under a Recovery Curve

Suppose a regulon contains three detected genes. In cell A they occupy ranks 1, 3 and 8. In cell B they occupy ranks 3, 4 and 8. Consider a cutoff at rank 5. With the discrete convention used in [AUCell](https://github.com/aertslab/AUCell/blob/master/R/02_calcAUC.R), each hit at rank r before the cutoff contributes 5 − r. It contributes once for every interval that remains before the cutoff.

Cell A has area 4 + 2 = 6. Cell B has area 2 + 1 = 3. Both cells recovered two genes before the cutoff, but the earlier hit in A matters. The largest possible area for three genes occurs at ranks 1, 2 and 3 and equals 4 + 3 + 2 = 9. Dividing by 9 gives normalized areas of 0.67 and 0.33. This **area under the curve** measures early recovery of a gene set. There is no sensitivity-versus-specificity curve in this calculation.

### Sparse Counts and Tied Ranks

A shallowly sequenced cell may have fewer detected genes than the chosen cutoff. Many genes then share zero counts. Their internal order reflects tie handling rather than observed expression. A short regulon can change appreciably when one target moves across the cutoff. Comparing cells at matched detection depth and examining how scores change with the cutoff helps separate a biological pattern from a technical one.

A continuous score preserves gradual changes. Turning it into a binary indicator requires a threshold. Two clear modes can support a distinction between active and inactive cells. A single broad distribution may instead reflect a continuum. A binary map will draw a boundary in either case.

---

## Regulatory Programs Shared Across Tumors

### What Reappeared in Independent Lesions

The original SCENIC study examined 4,043 cells from six oligodendrogliomas and 1,252 cells from fourteen melanoma lesions. In the brain tumors, regulon profiles highlighted oligodendrocyte-like, astrocyte-like and cycling states across patients. SOX and OLIG factors characterized lineage-associated programs, whereas E2F factors and FOXM1 marked cycling cells. Melanoma cells also showed a cycling program involving E2F factors and MYBL2.

The recurrence of a proliferation program in distinct tumors changes what can be inferred from a cluster. Cells can be similar because both are moving through the cell cycle while retaining very different lineage identities. A useful comparison asks whether the same state appears in several tumors after accounting for the number of cells contributed by each.

### Which Evidence Is Independent?

A network inferred from all the cells has already used the variation later displayed in a regulon map. Clustering those same cells gives an informative description of the dataset. Testing portability requires a different design. One can learn candidate regulons in a group of donors, keep the gene sets fixed and examine their recovery in previously unseen donors. Holding out individual cells from the same tumor leaves much of the donor-specific information in the training data.

The resulting evidence has several levels. A TF may predict a target, the target may carry a compatible motif, and a coherent group of targets may recur across patients. Whether that TF is necessary for the state remains a distinct biological question. A perturbation that alters the predicted program in the expected cells would address it directly.
