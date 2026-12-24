# Chapter 7. Molecular Subtypes and Multi-Omics Integration

Two breast tumors receive the same luminal A label from a panel of messenger RNAs. Their protein abundances tell a different story. One tumor shows a pattern associated with proliferation, while the other contains a strong contribution from stromal tissue. What would it mean for a molecular classification to change when proteins and phosphorylation sites enter the analysis (Figure 7-1)?

![Same RNA classification → Contrasting patterns](../assets/figures/ch07_fig01_passage_010.png)

**Figure 7-1. Two tumors with one RNA subtype.** Both tumors in the opening example carry the luminal A label. Their protein patterns distinguish a prominent proliferation signal in one from a prominent stromal contribution in the other.

<iframe src="../assets/animations/ch07-010.html" title="Matched specimen → Protein abundance → Additional site evidence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Matched specimen → Protein abundance → Additional site evidence](../assets/animations/ch07-010.png)

</iframe>

A **molecular subtype** groups specimens by a recurring pattern of molecular measurements. The biological content of that label depends on the tumors sampled, the measurements included and the way similarities are defined. A classification can change because a newly measured process distinguishes the tumors. It can also change because one assay contributed many more variables than the others.

---

## From an Expression Pattern to a Latent Component

Two genes that rise together across many tumors suggest a way to describe both measurements with a single number per tumor. A factorization extends this idea to overlapping patterns (Figure 7-2).

![First transcript → Second transcript → Shared contribution](../assets/figures/ch07_fig02_passage_020.png)

**Figure 7-2. Two genes described by one pattern.** A shared pattern can describe genes that rise together across tumors. Its feature weights describe which genes participate, and each tumor has a loading for that pattern.

<iframe src="../assets/animations/ch07-020.html" title="Describe a pattern → Measure its contribution → Combine patterns" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Describe a pattern → Measure its contribution → Combine patterns](../assets/animations/ch07-020.png)

</iframe>

Group the recurring changes into a feature profile. Assign a weight to that profile for the tumor being reconstructed. When patterns overlap, sum the contributions to each measured feature.

### Why a Tumor Can Belong Partly to Several Groups

A bulk tumor contains malignant cells, immune cells, fibroblasts and other cells. Programs such as proliferation can operate in several populations at once. Each observed transcript may therefore reflect multiple processes. Early work on expression-based cancer classification used nonnegative matrix factorization (NMF) to describe samples as combinations of recurring expression patterns called metagenes ([Brunet et al. 2004, PNAS](https://doi.org/10.1073/pnas.0308531101)) (Figure 7-3).

![Mixed tumor → Possible cycling cells → Shared program](../assets/figures/ch07_fig03_passage_030.png)

**Figure 7-3. Multiple cellular sources of a tumor profile.** A, B and C represent malignant cells, immune cells and fibroblasts in a schematic specimen. Proliferation can occur in more than one population, so a learned component need not correspond to one cell type.

<iframe src="../assets/animations/ch07-030.html" title="Immune population → Within-cell expression → Two possible sources" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Immune population → Within-cell expression → Two possible sources](../assets/animations/ch07-030.png)

</iframe>

A **latent component** is a pattern inferred from measured variables. An expression component rich in immune genes might reflect infiltration, expression changes within resident immune cells, or both. A component learned without cell counts has no automatic calibration in units of cells.

### A Factorization Small Enough to Inspect

Let V contain features in rows and tumors in columns. In V ≈ WH, each column of W gives a pattern across features. Each column of H gives the weights of the patterns in a particular tumor. The number of columns in W is the chosen factorization rank k. Table 7-1 uses two patterns and three features in arbitrary nonnegative units.

**Table 7-1. Two component profiles can reconstruct different tumor measurements.**

| Feature | Component P | Component I | Tumor A | Tumor B |
|---|---:|---:|---:|---:|
| Cell cycle marker | 4 | 0 | 12 | 4 |
| Immune marker | 0 | 4 | 4 | 12 |
| Shared marker | 2 | 2 | 8 | 8 |

Tumor A has component weights 3 and 1. Its first feature is 4 × 3 + 0 × 1 = 12. Tumor B has weights 1 and 3. The shared marker stays at 8 because it depends on the sum of the two weights. A feature can be abundant and still carry little information about which program dominates (Figure 7-4).

![Profiles W → Loadings H → Fitted tumors A and B](../assets/figures/ch07_fig04_passage_040.png)

**Figure 7-4. Feature profiles and tumor loadings.** The columns of W give the P and I profiles for the cycle, immune and shared markers in order. The columns of H contain the two loadings for tumors A and B, whose fitted values appear in the last grid.

<iframe src="../assets/animations/ch07-040.html" title="Tumor A loadings → Cell cycle marker → Shared marker" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Tumor A loadings → Cell cycle marker → Shared marker](../assets/animations/ch07-040.png)

</iframe>

Read the two loadings down the column for tumor A. The cycle marker has zero weight in I, so P supplies its entire value. The shared marker depends only on the sum of the loadings, explaining why swapping them in B leaves it unchanged.

### Scale and Membership

Multiplying the first column of W by four and dividing the first row of H by four leaves every fitted value unchanged. The weights of A would now read 0.75 and 1. A rule that assigns A to the largest weight would flip its label. To compare contributions, the factorization needs a consistent scale convention. One convention normalizes each profile to sum to one and transfers its previous sum to the corresponding row of H.

With equally scaled profiles, A's fractional weights are 0.75 and 0.25. A second tumor with weights 0.51 and 0.49 receives the same label despite much weaker separation. A **membership score** describes relative loading under the chosen representation. It is neither a probability of correct classification nor an estimate of tumor purity (Figure 7-5).

![Clearer separation → Near the boundary](../assets/figures/ch07_fig05_passage_050.png)

**Figure 7-5. Membership with equally scaled profiles.** The strips show fractional weights of P followed by I. P wins in both tumors, but a small change could reverse the second assignment much more easily.

<iframe src="../assets/animations/ch07-050.html" title="Original loadings → Rescale the component → Equivalent fit" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Original loadings → Rescale the component → Equivalent fit](../assets/animations/ch07-050.png)

</iframe>

Tumor A initially has a larger loading on P. Multiply the profile for P by four and divide its corresponding loading by four. The reconstructed values stay fixed while the largest raw loading now belongs to I.

---

## Why Negative Values Appear in Abundance Data

A protein cannot occur in a negative amount. A measurement relative to a reference, however, can fall below zero after a logarithmic transformation (Figure 7-6).

![Abundance in each sample → Relative abundance → Log contrast](../assets/figures/ch07_fig06_passage_060.png)

**Figure 7-6. Positive abundance and a negative log ratio.** A measured protein amount of four is positive. Relative to a reference amount of eight, the ratio is below one and the log₂ ratio is negative.

<iframe src="../assets/animations/ch07-060.html" title="Tumor measurement → Pooled reference → Meaning of zero" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Tumor measurement → Pooled reference → Meaning of zero](../assets/animations/ch07-060.png)

</iframe>

Measure the protein in the tumor sample. Compare it with the reference value for the same protein. An abundance equal to the reference gives zero on this scale even though protein is present.

### The Reference Defines Zero

A protein abundance is nonnegative. A log₂ ratio to a pooled reference can be negative. An abundance of 4 against a reference of 8 gives a ratio of 0.5 and a log₂ ratio of −1. Setting the negative value to zero and leaving a value of zero unchanged would erase the difference between depletion and equality with the reference (Figure 7-7).

![Reference of eight → Log₂ ratios → After clipping](../assets/figures/ch07_fig07_passage_070.png)

**Figure 7-7. The loss of depletion after clipping.** A value below the reference and a value equal to it are distinct before truncation. Replacing negative log₂ ratios with zero makes those two observations indistinguishable.

<iframe src="../assets/animations/ch07-070.html" title="Protein reference → RNA reference → Align contrasts" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Protein reference → RNA reference → Align contrasts](../assets/animations/ch07-070.png)

</iframe>

The Clinical Proteomic Tumor Analysis Consortium (CPTAC) study of breast cancer brought together somatic copy number, RNA, protein, phosphorylation and acetylation measurements ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). Its protein-based measurements used a common reference within each multiplexed experiment. RNA measurements used a computational reference. Matching patient identifiers and establishing comparable contrasts preceded the factorization.

### Standardization Changes the Biological Question

The arithmetic mean describes the center of a feature across tumors. The sample variance sums squared deviations from the mean and divides by the number of observations minus one, since the deviations must sum to zero. The square root of variance restores the original units. A **z score** subtracts the mean and divides by that standard deviation.

For three measurements 2, 4 and 6, the mean is 4 and the sample standard deviation is 2. Their z scores are −1, 0 and 1. A feature measured at 200, 400 and 600 gives the same standardized values. Each now describes relative position among the tumors. A small, noisy difference in a nearly constant feature can also expand under this transformation. In the CPTAC study the lowest 5% of features by standard deviation were removed before row standardization (Figure 7-8).

![First feature → Second feature → Standardized rows](../assets/figures/ch07_fig08_passage_080.png)

**Figure 7-8. Feature scale before and after standardization.** Each raw feature has its own abundance scale. In the grid the top row gives z scores for the first feature and the bottom row for the second, with tumors kept in the same order.

<iframe src="../assets/animations/ch07-080.html" title="Deviations from four → Sample variance and SD → Divide by the SD" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Deviations from four → Sample variance and SD → Divide by the SD](../assets/animations/ch07-080.png)

</iframe>

Subtract the mean of four from each value in the first feature. Sum the squared deviations and divide by two, leaving variance four and standard deviation two. Dividing each deviation by two expresses its distance from the mean in standard deviations.

### Preserving Both Directions

The investigators split each standardized feature into two rows. The positive row stores the larger of z and zero. The negative row stores the larger of −z and zero. Thus (−1, 0, 1) becomes (0, 0, 1) and (1, 0, 0). Subtracting the second row from the first recovers the original values. One component can now load on relative depletion and another on relative abundance (Figure 7-9).

![Input z scores → Positive then negative → First row minus second](../assets/figures/ch07_fig09_passage_090.png)

**Figure 7-9. A reversible encoding for signed data.** The upper row holds the positive part and the lower row holds the magnitude of the negative part. Their difference recovers the original signed values in all three columns.

The transformation preserves the signed input but changes distances. Two values −1 and 1 are separated by 2 on the original line. Their two-row representations (0, 1) and (1, 0) are separated by √2. A preprocessing decision has changed the geometry that the algorithm sees.

<iframe src="../assets/animations/ch07-split-features.html" title="Splitting a signed feature into two nonnegative rows" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Splitting a signed feature into two nonnegative rows](../assets/animations/ch07-split-features.png)

</iframe>

The positive row records abundance above the reference. The negative row records the magnitude of depletion. Subtraction recovers the original signed values, although the Euclidean distance between the endpoints changes from two to the square root of two.

### When Preprocessing Determines Which Tumors Look Alike

The integrated breast cancer study restricted the matrix to features quantified in all tumors before removing low-variance rows. This avoids making predictions for missing values. It also removes features that can be measured only in a particular subtype. A marker absent from most tumors because it is strongly expressed in one small group may be particularly informative and particularly vulnerable to this rule (Figure 7-10).

![Breast study → Leukemia study](../assets/figures/ch07_fig10_passage_095.png)

**Figure 7-10. Two responses to incomplete assay coverage.** The breast study retained features measured in every included tumor, then filtered low variability. The leukemia study estimated missing protein and phosphosite values from neighbors before standardization.

<iframe src="../assets/animations/ch07-095.html" title="Mixed tissue → Group-specific marker → Complete-row selection" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mixed tissue → Group-specific marker → Complete-row selection](../assets/animations/ch07-095.png)

</iframe>

An acute myeloid leukemia study used a different solution for 159 patients with all three assay types. Its investigators imputed missing global protein and phosphorylation measurements with the nearest-neighbor option of DreamAI before standardization and joint factorization ([Pino et al. 2024, Cell Reports Medicine](https://doi.org/10.1016/j.xcrm.2023.101359)). Similarities that guided imputation can reappear in the learned components. Agreement of an imputed feature with the final labels is weaker evidence for that feature than agreement in separately measured tumors.

---

## At What Stage Should the Assays Meet?

Suppose the same tumors have measurements of RNA, protein abundance and phosphorylation. We could combine the measurements before clustering or ask each assay to group the tumors separately (Figure 7-11).

![Early integration → Late integration](../assets/figures/ch07_fig11_passage_100.png)

**Figure 7-11. Where the assays enter a classification.** Early integration combines features before estimating groups. Late integration allows each assay to make its own assignments before comparing the results.

<iframe src="../assets/animations/ch07-100.html" title="RNA measurement → Protein abundance → Site measurement" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![RNA measurement → Protein abundance → Site measurement](../assets/animations/ch07-100.png)

</iframe>

Start with RNA from an identified tumor. Find the protein measurements for that same tumor. Keep its phosphosite measurements aligned as well, so the decision about when to combine assays refers to the same specimens.

### Early Integration

In **early integration**, measurements from different assays are combined before fitting the joint model. If the columns refer to the same tumors in the same order, stacking RNA rows above protein rows creates one rectangular matrix. In a shared factorization, each assay has its own rows in W and all assays use the same sample weights H. This is the approach used in the integrated breast cancer analysis.

Each feature contributes a term to the loss. Under squared error, 10,000 standardized RNA features with mean squared residual 0.2 contribute 2,000 units. A block of 500 standardized proteins with the same mean residual contributes 100. Equalizing the scale of individual features leaves the larger assay with twenty times the total cost. Dividing each block's squared loss by its feature count would give each assay equal average influence. Other losses require their own weighting rationale (Figure 7-12).

![Feature counts → Total squared loss → Loss per feature](../assets/figures/ch07_fig12_passage_110.png)

**Figure 7-12. How feature counts weight a joint loss.** The RNA and protein rows each have a mean squared residual of 0.2. Summing by feature makes RNA contribute twenty times the protein loss, while averaging within each block removes that size difference.

<iframe src="../assets/animations/ch07-110.html" title="Match the tumors → One feature matrix → Shared tumor weights" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Match the tumors → One feature matrix → Shared tumor weights](../assets/animations/ch07-110.png)

</iframe>

The study retained features measured in all included tumors. This makes the joint matrix complete but favors consistently detected molecules. If a phosphosite is missing preferentially when its abundance is low, the retained features can differ biologically from the discarded ones.

### Late Integration

In **late integration**, each assay first yields a result such as a partition of the samples. The results are then combined. A label of group 1 in RNA has no inherent correspondence to group 1 in protein. Pairwise membership avoids this alignment problem. Define a value of one for a pair in the same group and zero for a separated pair.

Table 7-2 illustrates a possible late integration using three independently fitted assays. It is a teaching comparison with the CPTAC study's early integration.

**Table 7-2. Agreement across assays can be expressed without matching cluster names.**

| Tumor pair | RNA | Protein | Phosphosites | Mean agreement |
|---|---:|---:|---:|---:|
| A and B | 1 | 1 | 0 | 2/3 |
| A and C | 0 | 0 | 0 | 0 |
| B and C | 0 | 0 | 1 | 1/3 |

A and B agree in two assays. The phosphorylation result instead groups B with C. Averaging expresses the disagreement but discards the magnitude of the differences that produced each partition. Once the original matrices have been reduced to labels, a borderline assignment and a decisive assignment cast equal votes.

The two examples in Figure 7-13 use different units. One sums discrepancies across features, while the other counts agreement across assays.

![Blockwise squared errors and pairwise cluster agreement across assays](../assets/figures/ch07_fig13_assay_weight.png)

**Figure 7-13. The stage of integration determines what receives weight.** (a) When the mean squared residual per feature is 0.2, the larger RNA block contributes twenty times the total squared error of the protein block. (b) In the separate late integration example, each of three assays contributes one vote per tumor pair. Agreement is the fraction of assays in which both tumors belong to the same cluster.

<iframe src="../assets/animations/ch07-120.html" title="Pairs AB, AC and BC → Assays grouping the pair → Mean agreement" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Pairs AB, AC and BC → Assays grouping the pair → Mean agreement](../assets/animations/ch07-120.png)

</iframe>

Read each row as a partition from RNA, protein or phosphosites, with a one for each pair grouped together. Count votes down the columns so cluster names never need to match across assays. Dividing by three gives two thirds for AB, one third for BC and zero for AC.

### Intermediate Integration

An intermediate strategy learns representations for each assay while allowing information to pass between them. In a coupled factorization, separate sample weights can be penalized for departing from a shared pattern. A small penalty lets assays disagree. A large penalty pushes them toward a common representation. Comparing the unexplained variation in each assay helps reveal whether a forced consensus has hidden a specific signaling program (Figure 7-14).

![Coupled representations → Stronger coupling](../assets/figures/ch07_fig14_passage_130.png)

**Figure 7-14. Shared and assay-specific tumor representations.** A coupled model retains distinct assay loadings and penalizes their departures from a shared pattern. The strength of that penalty determines how much disagreement remains visible.

<iframe src="../assets/animations/ch07-130.html" title="Assay-specific pattern → Site-specific pattern → Inspect each assay" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Assay-specific pattern → Site-specific pattern → Inspect each assay](../assets/animations/ch07-130.png)

</iframe>

Begin with the tumor pattern supported by the RNA measurements. Phosphosite measurements can carry a signaling pattern absent from RNA. As the penalty increases, examine residual variation in each assay for evidence that a shared representation obscures that signal.

---

## Why Repeated Factorizations Produce Different Clusters

Even with the assays and the number of components fixed, two fits can disagree about which tumors belong together. The intermediate calculations help explain where this disagreement begins (Figure 7-15).

![One partition → Another partition](../assets/figures/ch07_fig15_passage_140.png)

**Figure 7-15. Changing the start while holding rank fixed.** The example fits four tumors at rank two. Two of the observed partitions group A with different neighbors despite having the same number of groups.

<iframe src="../assets/animations/ch07-140.html" title="Starting matrices → One run → Compare across runs" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Starting matrices → One run → Compare across runs](../assets/animations/ch07-140.png)

</iframe>

Choose starting profiles and loadings at a fixed rank. Alternate the two updates until the stopping rule is met. Compare the pairs placed together by this fit with pairs from a different initialization.

### The Criterion for a Good Reconstruction

In the Brunet approach implemented in the R package [NMF](https://search.r-project.org/CRAN/refmans/NMF/help/nmf.html), a generalized Kullback–Leibler loss compares observed values v with positive predictions μ. Each term is v log(v/μ) − v + μ. It reaches its minimum of zero at μ = v. For positive v the derivative with respect to μ is 1 − v/μ. If v exceeds μ, the derivative is negative, so increasing the prediction lowers the cost (Figure 7-16).

![Observed values → Predicted values → Derivative 1 − v ÷ μ](../assets/figures/ch07_fig16_passage_150.png)

**Figure 7-16. Direction of a change in reconstruction loss.** The initial predictions for tumor A are eight for all three markers. A negative derivative favors raising the cycle prediction, a positive derivative favors lowering the immune prediction and the shared marker already matches.

<iframe src="../assets/animations/ch07-150.html" title="Underprediction → Local slope of loss → Match at μ = 12" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Underprediction → Local slope of loss → Match at μ = 12](../assets/animations/ch07-150.png)

</iframe>

The algorithm alternates updates of W and H. With W fixed, a component's weight rises when the features it emphasizes are systematically underpredicted. Holding H fixed then lets the profiles adjust. The two matrices together form a problem with multiple possible local solutions. Random initializations explore some of these alternatives. For standardized, sign-split proteomic data, this loss measures reconstruction of transformed features. The values are not literal counts of independent molecular events.

### How the Brunet Algorithm Updates a Sample

The **Brunet algorithm** used for expression clustering alternates two nonnegative updates based on generalized Kullback–Leibler loss. Its distinguishing calculation is the ratio between an observed entry and its current reconstruction. Consider one tumor while keeping the profiles fixed. For feature i, write vᵢ for the measurement, μᵢ for the reconstruction and wᵢ for the weight of that feature in the profile currently under consideration. Increasing that profile's loading h by a small amount increases μᵢ at rate wᵢ (Figure 7-17).

![Profiles P then I → Observed over predicted → Loading multipliers](../assets/figures/ch07_fig17_passage_151.png)

**Figure 7-17. Profile weights in a multiplicative update.** The two rows in the grid give profiles P and I across cycle, immune and shared markers. Both use the same ratios, but P emphasizes the underpredicted marker while I emphasizes the overpredicted one.

From the derivative above, the slope of total loss with respect to h is the sum of wᵢ(1 − vᵢ/μᵢ) across features. The first part of that sum is the total profile weight A = Σᵢ wᵢ. The second is the ratio-weighted total B = Σᵢ wᵢ(vᵢ/μᵢ). A stationary positive loading has A = B. A scaled downhill step, subtracting (h/A)(A − B) from h, gives the rule

h(new) = h × [Σᵢ wᵢ(vᵢ/μᵢ)] / [Σᵢ wᵢ].

<iframe src="../assets/animations/ch07-151.html" title="Sum the P weights → Weight the ratios → New loading for P" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Sum the P weights → Weight the ratios → New loading for P](../assets/animations/ch07-151.png)

</iframe>

This is a weighted average of observed-to-predicted ratios multiplying the current loading. A large ratio influences a component most strongly when that component assigns the corresponding feature substantial weight. An exact reconstruction gives ratios of one for positive entries and leaves the loading unchanged. Compare this with the squared-error rule in Chapter 1. The average of ratios here generally differs from the ratio of weighted sums used there.

### One Iteration With Three Protein Measurements

Return to tumor A in Table 7-1. Its measurement vector is (12, 4, 8). Start with both loadings equal to 2. Profile P is (4, 0, 2) and profile I is (0, 4, 2). Their weighted sum predicts (8, 8, 8). The three ratios are 1.5, 0.5 and 1.

For P the multiplier is (4 × 1.5 + 0 × 0.5 + 2 × 1)/6 = 4/3. For I the multiplier is (0 × 1.5 + 4 × 0.5 + 2 × 1)/6 = 2/3. Both use the same old predictions. The updated loadings are therefore 8/3 and 4/3. The new reconstruction is (32/3, 16/3, 8). The observed difference between the two specific markers has begun to emerge. The shared marker still matches exactly.

The first update did not take the loadings all the way to the exact solution (3, 1). The shared marker has ratio one and contributes one third of each profile's total weight. It pulls each multiplier toward one. A second update uses ratios 9/8, 3/4 and 1, giving loadings 26/9 and 10/9. In this example the sum of the loadings stays at four, while the error in each loading shrinks by a factor of three at each step with W held fixed (Figure 7-18).

![Initial contributions → After one update → Exact reconstruction](../assets/figures/ch07_fig18_passage_152.png)

**Figure 7-18. The shared marker and the speed of convergence.** Each strip gives the contributions of P and I to the shared marker. Their total stays at eight as P's loading approaches three and I's approaches one.

<iframe src="../assets/animations/ch07-brunet-update.html" title="Updating two tumor loadings with the Brunet rule" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Updating two tumor loadings with the Brunet rule](../assets/animations/ch07-brunet-update.png)

</iframe>

The shared marker matches its observed value throughout both updates. Its ratio of one enters both weighted averages. Each update therefore corrects only part of the discrepancy in the other two markers.

### Learning the Profiles as Well as the Loadings

The previous arithmetic adjusts one column of H. Applying it to all tumors completes the loading update. Next, hold those new loadings fixed and recompute the predicted matrix. For feature i and component j, let rᵢₛ be the ratio of observed to newly predicted abundance in sample s. The profile update is

Wᵢⱼ(new) = Wᵢⱼ × [Σₛ Hⱼₛ rᵢₛ] / [Σₛ Hⱼₛ] (Figure 7-19).

![Observed tumors A and B → Column for tumor A → Row for cycle marker](../assets/figures/ch07_fig19_passage_153.png)

**Figure 7-19. The two directions of an alternating update.** Rows represent cycle, immune and shared markers and columns represent tumors A and B. Updating A's loadings uses one column, while updating the cycle profile uses a row across tumors.

The indices reveal the biological difference between the two operations. A loading is learned by comparing features within a tumor. A profile entry is learned by comparing tumors for one feature. Tumors that barely express a component exert little influence over its feature weights. One full iteration uses both updates.

<iframe src="../assets/animations/ch07-153.html" title="Compare features → Recompute predictions → Compare tumors" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Compare features → Recompute predictions → Compare tumors](../assets/animations/ch07-153.png)

</iframe>

Zeros require care. A positive observation with a zero prediction makes the ratio undefined. An entry initialized at zero cannot increase under pure multiplication. Positive random starts avoid that initial trap, and software may impose small numerical floors. The exact zeros in Table 7-1 specify profiles for an arithmetic example. They would restrict the solutions if fixed as structural zeros when learning W.

### When to Stop One Run and Start Another

For a fixed rank, assign each sample to the component with its largest loading under the chosen scaling convention. Record a one for each pair assigned together and a zero for each pair assigned apart. This symmetric array is a **connectivity matrix**. Its diagonal is one for every assigned sample. Reversing component labels leaves it unchanged (Figure 7-20).

![Initial labels → Exchanged labels → Same connectivity](../assets/figures/ch07_fig20_passage_154.png)

**Figure 7-20. Connectivity under a relabeling of two components.** Rows and columns of the grid follow tumors A through D. Exchanging the names of the two components leaves every pair entry unchanged because the groups AB and CD stay together.

<iframe src="../assets/animations/ch07-154.html" title="Initial loadings → After one update → After two updates" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Initial loadings → After one update → After two updates](../assets/animations/ch07-154.png)

</iframe>

The original clustering approach monitored whether pair assignments stopped changing ([Brunet et al. 2004, PNAS](https://doi.org/10.1073/pnas.0308531101)). A stopping rule based on unchanged connectivity can terminate while small numerical changes in the factors continue. A stopping rule based on the relative decrease in loss can instead declare two successive reconstructions similar even when a tumor near a boundary switches its label. A run means an entire sequence of alternating updates from one starting pair of matrices. Repeating the run from another start addresses sensitivity to that starting point.

### Consensus Across Runs

A **consensus matrix** records how often two samples cluster together across repeated fits ([Monti et al. 2003, Machine Learning](https://doi.org/10.1023/A:1023949509487)). If both tumors appear in 40 resamples and share a cluster in 32, the consensus is 32/40 = 0.8. With only random initializations and no subsampling, every pair is present on every run. Those repeats measure optimization stability. Resampling people addresses variation in the cohort (Figure 7-21).

![Together and apart → Consensus for this pair](../assets/figures/ch07_fig21_passage_160.png)

**Figure 7-21. Which fits enter the pairwise denominator?.** Among forty resamples containing both tumors, 32 place them together and eight separate them. A fit missing one of the tumors provides no vote for that pair.

<iframe src="../assets/animations/ch07-160.html" title="Agreement → Distance from a tie → Dispersion contribution" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Agreement → Distance from a tie → Dispersion contribution](../assets/animations/ch07-160.png)

</iframe>

A dispersion measure can average 4(c − 0.5)² over consensus values c. It assigns 1 to pairs that always agree or always separate and 0 to pairs split evenly between the two outcomes. A stable partition can still be determined by an instrument batch. Stability is evidence about repeatability under a specified perturbation.

### Building a Consensus From Ten Runs

Consider four tumors and a fixed rank of two. In six runs the partition is AB together and CD together. In two runs it is AC and BD. One run gives AD and BC. The last gives ABC together and D alone. For each pair divide its number of joint assignments by ten to obtain agreement S. Define dissimilarity d = 1 − S. A large value now means that two samples rarely join the same group (Figure 7-22).

![Counts by partition → Runs together → Pairwise agreement](../assets/figures/ch07_fig22_passage_161.png)

**Figure 7-22. Ten runs summarized by six tumor pairs.** The ten fits produce six AB and CD partitions, two AC and BD partitions, one AD and BC partition and one ABC and D partition. Dividing the pair counts by ten gives the consensus matrix in A to D order.

<iframe src="../assets/animations/ch07-161.html" title="First partition → One additional AB vote → Agreement for A and B" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First partition → One additional AB vote → Agreement for A and B](../assets/animations/ch07-161.png)

</iframe>

Table 7-3 follows the six distinct pairs. Diagonal entries are omitted because a tumor must agree with itself. Each off-diagonal pair is counted once even though a full matrix contains its mirror image.

**Table 7-3. A hierarchy replaces six dissimilarities with three joining heights.**

| Pair | Runs together | Agreement | Dissimilarity | Joining height |
|---|---:|---:|---:|---:|
| AB | 7 | 0.7 | 0.3 | 0.3 |
| AC | 3 | 0.3 | 0.7 | 0.8 |
| AD | 1 | 0.1 | 0.9 | 0.8 |
| BC | 2 | 0.2 | 0.8 | 0.8 |
| BD | 2 | 0.2 | 0.8 | 0.8 |
| CD | 6 | 0.6 | 0.4 | 0.4 |

### From a Matrix to a Dendrogram

A **dendrogram** is a tree that records the order and heights at which groups join. Begin with each tumor alone. The smallest dissimilarity is 0.3, so A and B merge first. How far is the new group from C? Under **average linkage** we average the distances of its members to C. The result is (0.7 + 0.8)/2 = 0.75. Its distance to D is (0.9 + 0.8)/2 = 0.85. C and D are only 0.4 apart, so they merge next.

Now two groups remain. The four cross-group distances are 0.7, 0.9, 0.8 and 0.8. Their mean is 0.8, the final joining height. A horizontal cut between 0.4 and 0.8 gives two clusters. Moving the cut changes the number of groups in this tree. It does not refit the original factorization at another rank.

The **cophenetic distance** of a pair is the height of the first branch that contains both members. A and C first meet at 0.8. So do A and D, although their input dissimilarity was 0.9. The tree has compressed several distinct numbers into one. Using the minimum or maximum distance between groups in place of their average would change that compression.

Compare the matrix with the tree in Figure 7-23. A and C join at the same height as A and D even though the two pairs differ in how often they clustered together.

![Consensus dissimilarities and an average-linkage dendrogram](../assets/figures/ch07_fig23_consensus_tree.png)

**Figure 7-23. A tree replaces four cross-group dissimilarities with one height.** (a) Pairs that cluster together frequently have low dissimilarity. The matrix records one minus the fraction of ten runs in which each pair clustered together. (b) A and B merge at 0.3, followed by C and D at 0.4. The mean of the four dissimilarities across these two groups determines their final joining height of 0.8.

<iframe src="../assets/animations/ch07-162.html" title="Rows A, B against C, D → Mean across groups → Average-linkage tree" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Rows A, B against C, D → Mean across groups → Average-linkage tree](../assets/animations/ch07-162.png)

</iframe>

After A joins B at 0.3 and C joins D at 0.4, read the four distances between members of different groups. Average all four distances to obtain the final height. Follow each pair up the tree to its first common branch, where every cross-group pair now meets at 0.8.

### Calculating the Cophenetic Correlation Coefficient

The **cophenetic correlation coefficient** compares two lists in the same pair order. The first holds the original dissimilarities and the second holds distances read from the tree. The [NMF package](https://search.r-project.org/CRAN/refmans/NMF/html/cophcor.html) uses this comparison to assess a hierarchy built from consensus dissimilarities. Using agreement instead of dissimilarity would reverse the sign (Figure 7-24).

![Input dissimilarity → Cophenetic distance](../assets/figures/ch07_fig24_passage_163.png)

**Figure 7-24. A tree compared with its original distances.** Each bar corresponds to one distinct tumor pair. The tree preserves AB and CD exactly while placing all four cross-group pairs at 0.8, which removes some variation from the original distances.

For the two columns in Table 7-3 the means both equal 0.65. Subtract 0.65 from every entry. For AB the product of centered values is (−0.35)(−0.35) = 0.1225. For AC it is 0.05 × 0.15 = 0.0075. Across all six pairs the sum of these products is 0.275. The sums of squared deviations are 0.295 for the input and 0.275 for the tree.

<iframe src="../assets/animations/ch07-163.html" title="Centered product for AB → All six pairs → Cophenetic correlation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Centered product for AB → All six pairs → Cophenetic correlation](../assets/animations/ch07-163.png)

</iframe>

Pearson correlation divides the sum of cross-products by the geometric mean of those two sums of squares. Here it is 0.275/√(0.295 × 0.275) ≈ 0.966. Subtracting the means removes an offset. Dividing by the lengths of the centered vectors removes the scale. A high value means the pairs that were far apart generally join high in the tree. It does not mean that 96.6% of the assignments agreed. The six pairs also share tumors, so a test treating them as six independent patients would be misleading.

### Why a Faithful Tree Can Describe Unstable Groups

The highest agreement in the example is just 0.7. Even A and B separate in three runs. Averaging 4(S − 0.5)² over the six distinct off-diagonal entries gives about 0.287. Including the four diagonal ones in a full 4 × 4 matrix gives 0.465. Both calculations express how close the agreements are to zero or one, but their denominators differ. A published dispersion value needs its precise convention (Figure 7-25).

![Pair agreement → Dispersion contributions](../assets/figures/ch07_fig25_passage_164.png)

**Figure 7-25. Tree fidelity and assignment stability.** Agreement for the strongest pair reaches just 0.7, yet the tree reproduces the dissimilarity pattern with a correlation of 0.966. Each pair's contribution to dispersion depends on its distance from a tie.

<iframe src="../assets/animations/ch07-164.html" title="Six distinct pairs → With mirrors and self → All sixteen entries" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Six distinct pairs → With mirrors and self → All sixteen entries](../assets/animations/ch07-164.png)

</iframe>

Cophenetic correlation asks how well a tree represents the dissimilarities. Dispersion asks how decisive the pairwise assignments are. A useful tree can represent indecisive data very well. If every dissimilarity were identical, the input list would have zero variance and its correlation would be undefined. A rank selection rule must address this possibility before comparing products of scores.

### How the Breast Cancer Study Chose Four Groups

For each candidate rank from 2 through 8, the CPTAC investigators ran 50 random starts and evaluated the resulting consensus. They selected the maximum product of cophenetic correlation and dispersion over ranks 3 through 8 ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). The integrated data yielded four groups. The final analysis used 1,000 random initializations and assigned tumors according to their largest loading. Tumors whose largest fractional weight exceeded 0.5 formed cluster cores.

The product was a study-specific selection rule. It is possible to have competing ranks with similar products, one producing a slightly more faithful tree and another producing more decisive assignments. Reporting both curves makes that trade-off visible. Repeating the analysis across patient subsets addresses a further question that random starts on the same patients cannot settle.

For example, fractional loadings of (0.45, 0.35, 0.15, 0.05) assign a tumor to the first group. The other three components together account for 0.55, so the tumor falls outside the core. A second tumor with (0.65, 0.20, 0.10, 0.05) receives the same label and enters the core. Comparing only the cores can make the groups look more distinct because the comparison has excluded ambiguous cases (Figure 7-26).

![Outside the core → Inside the core](../assets/figures/ch07_fig26_passage_170.png)

**Figure 7-26. A shared label with different core membership.** Both tumors have their largest fractional loading on the first of four components. Only the second tumor exceeds the study's strict 0.5 threshold for core membership.

<iframe src="../assets/animations/ch07-170.html" title="Assess each rank → Select the rank → Final classification" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Assess each rank → Select the rank → Final classification](../assets/animations/ch07-170.png)

</iframe>

The investigators built a consensus from fifty starts at each candidate rank. Among ranks three through eight the largest product of cophenetic correlation and dispersion selected four. They used one thousand starts in the final analysis and distinguished core members from other assignments.

---

## What Changed When Protein Measurements Entered the Classification?

When a protein measurement separates tumors grouped together by RNA, the difference could reflect new biology or the way an assay entered the model. A study of matched specimens lets us examine both explanations (Figure 7-27).

![Mixed tumor → Composition signal → Assay weight](../assets/figures/ch07_fig27_passage_180.png)

**Figure 7-27. Biological and statistical sources of reclassification.** Matched tumors allow a direct comparison between RNA and protein patterns. Tissue composition can add a biological distinction, while a large assay can influence the joint fit through its many rows.

<iframe src="../assets/animations/ch07-180.html" title="RNA classification → Proliferation signal → Compare classifications" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![RNA classification → Proliferation signal → Compare classifications](../assets/animations/ch07-180.png)

</iframe>

Keep the RNA-based label for the original tumor. Check whether a protein pattern identifies a difference in proliferation. Compare the joint assignments with the RNA labels and ask which measurements drove the separation.

### A Discordance Worth Explaining

The RNA-based PAM50 panel assigns intrinsic breast cancer subtypes. The integrated basal-inclusive group contained nearly every PAM50 basal tumor, while the luminal B-inclusive group also contained a subset of PAM50 luminal A tumors. The integrated luminal groups differed in stromal infiltration and mutation patterns. These differences suggested testable explanations for the discordance. A tumor's expression label and its position in a joint molecular classification summarize different evidence (Figure 7-28).

![Nearly all basal tumors → Some luminal A tumors](../assets/figures/ch07_fig28_passage_190.png)

**Figure 7-28. Where RNA and integrated classifications disagree.** Nearly all PAM50 basal tumors entered the basal-inclusive group. Some PAM50 luminal A tumors entered the luminal B-inclusive group, motivating a closer look at the biology behind those assignments.

<iframe src="../assets/animations/ch07-190.html" title="Stromal contribution → Parent abundance → Independent checks" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Stromal contribution → Parent abundance → Independent checks](../assets/animations/ch07-190.png)

</iframe>

A bulk stromal signal may vary with tissue composition. A high phosphosite abundance can also result from more parent protein. Independent histology and comparisons with protein-adjusted site changes help distinguish those explanations. The component loadings identify which measurements led to a subgroup and which independent observations might clarify it.

### Discovery and Validation Use Different Evidence

If a protein helped define the clusters, testing its abundance across those clusters on the same patients reuses information. A small probability under a test that assumes fixed, independently supplied labels can overstate evidence for a new biomarker. Even a correction for many tested proteins does not remove that selection effect.

An independent cohort allows a more demanding question. With the original feature definitions, transformations and profiles fixed, do new patients receive similar assignments, and do the biological differences recur? If independently refitted profiles are used instead, the study tests whether a pattern can be rediscovered. Both questions matter. The first evaluates a classifier that could travel between studies. The second evaluates the reproducibility of a proposed biological subtype (Figure 7-29).

![Transfer → Rediscovery](../assets/figures/ch07_fig29_passage_200.png)

**Figure 7-29. Testing transfer and rediscovering a subtype.** A transfer study applies fixed transformations and profiles to a new cohort. A rediscovery study fits profiles again and asks whether comparable groups emerge independently.

<iframe src="../assets/animations/ch07-200.html" title="Standardize separately → Combine protein data → Specified resolution" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Standardize separately → Combine protein data → Specified resolution](../assets/animations/ch07-200.png)

</iframe>

A third design brings both cohorts into the same fit. [Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036) standardized protein measurements within each of two studies, aligned the rows by gene symbol and clustered 167 tumors together. They specified six clusters to match the earlier study. The four groups from the integrated analysis and the six groups in this comparison answer different questions. The combined protein analysis asked how tumors from two sources grouped at a chosen resolution. It could not show that a search over ranks independently favored six groups.
