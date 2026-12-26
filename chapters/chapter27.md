# Chapter 27. Molecular Subtypes and Multi-Omics Integration

Two breast tumors receive the same luminal A label from a panel of messenger RNAs. Their protein abundances tell a different story. One tumor shows a pattern associated with proliferation, while the other contains a strong contribution from stromal tissue. What would it mean for a molecular classification to change when proteins and phosphorylation sites enter the analysis?

A **molecular subtype** groups specimens by a recurring pattern of molecular measurements. The biological content of that label depends on the tumors sampled, the measurements included and the way similarities are defined. A classification can change because a newly measured process distinguishes the tumors. It can also change because one assay contributed many more variables than the others.

---

## From an Expression Pattern to a Latent Component

Two genes that rise together across many tumors suggest a way to describe both measurements with a single number per tumor. A factorization extends this idea to overlapping patterns.

A useful test of that description is to look for a tumor in which one gene rises without the other. That departure tells us what the shared pattern misses.

### Why a Tumor Can Belong Partly to Several Groups

A bulk tumor contains malignant cells, immune cells, fibroblasts and other cells. Programs such as proliferation can operate in several populations at once. Each observed transcript may therefore reflect multiple processes. Early work on expression-based cancer classification used nonnegative matrix factorization (NMF) to describe samples as combinations of recurring expression patterns, each called a **metagene** ([Brunet et al. 2004, PNAS](https://doi.org/10.1073/pnas.0308531101)).

A **latent component** is a pattern inferred from measured variables. An expression component rich in immune genes might reflect infiltration, expression changes within resident immune cells, or both. A component learned without cell counts has no automatic calibration in units of cells.

Suppose only immune cells express a marker and each cell contributes equally to the sample. Its average expression is the fraction of immune cells times their mean expression. A fraction of 0.25 with four units per immune cell gives the same bulk average as a fraction of 0.5 with two units. Which measurement could distinguish the two tissues? An independent cell count would fix one factor in the product (**Figure 27-1**).

![Different mixtures can give the same bulk signal](../assets/figures/ch27_fig01_mixture_v2.png)

**Figure 27-1. Different mixtures can give the same bulk signal.** Each curve traces combinations of immune cell fraction and expression per immune cell that give a fixed tissue average. The two marked mixtures give the same average despite a twofold difference in cell fraction.

### A Factorization Small Enough to Inspect

Let V contain features in rows and tumors in columns. In V ≈ WH, each column of W gives a pattern across features. Each column of H gives the weights of the patterns in a particular tumor. An entry of W is a feature weight and an entry of H is a component loading. The number of columns in W is the chosen **factorization rank** k, which equals the number of latent components. **Table 27-1** uses two patterns and three features in arbitrary nonnegative units.

**Table 27-1. Two component profiles can reconstruct different tumor measurements.**

| Feature | Component P | Component I | Tumor A | Tumor B |
|---|---:|---:|---:|---:|
| Cell cycle marker | 4 | 0 | 12 | 4 |
| Immune marker | 0 | 4 | 4 | 12 |
| Shared marker | 2 | 2 | 8 | 8 |

Tumor A has component weights 3 and 1. Its first feature is 4 × 3 + 0 × 1 = 12. Tumor B has weights 1 and 3. The shared marker stays at 8 because it depends on the sum of the two weights. A feature can be abundant and still carry little information about which program dominates (**Figure 27-2**).

![Only two markers distinguish the mixtures](../assets/figures/ch27_fig02_reconstruction_v2.png)

**Figure 27-2. Only two markers distinguish the mixtures.** (a) Circle area represents the weight of each marker in the two profiles. Open symbols mark zero weights. (b) As the loading on P rises and the loading on I falls by the same amount, the cycle and immune predictions cross. The shared marker stays at eight.

### Scale and Membership

Multiplying the first column of W by four and dividing the first row of H by four leaves every fitted value unchanged. The weights of A would now read 0.75 and 1. A rule that assigns A to the largest weight would flip its label. To compare contributions, the factorization needs a consistent scale convention. One convention normalizes each profile to sum to one and transfers its previous sum to the corresponding row of H.

With equally scaled profiles, A's fractional weights are 0.75 and 0.25. A second tumor with weights 0.51 and 0.49 receives the same label despite much weaker separation. A **membership score** describes relative loading under the chosen representation. It is neither a probability of correct classification nor an estimate of tumor purity (**Figure 27-3**).

![A change of scale can reverse a label](../assets/figures/ch27_fig03_scale_v3.png)

**Figure 27-3. A change of scale can reverse a label.** (a) Before rescaling, P has the larger loading. After a fourfold rescaling, I does. (b) With both profiles on the original scale, the distance from the midpoint distinguishes a narrow lead from a wide one.

<iframe src="../assets/animations/ch27-scaling.html" title="Changing the scale of a profile while holding its contribution fixed" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Changing the scale of a profile while holding its contribution fixed](../assets/animations/ch27-scaling.png)

</iframe>

The rectangle represents the cycle marker in tumor A. Its width measures the weight of that marker in P and its height measures the loading. The area stays at 12 even as the larger loading changes from P to I.

---

## Why Negative Values Appear in Abundance Data

A mass spectrometer can detect a protein in every tumor and still yield negative entries in the data matrix. The sign depends on what the analyst chooses as the reference.

### The Reference Defines Zero

For a positive abundance x and reference of 8, the contrast is log₂(x/8). At x = 4 the contrast is log₂(1/2) = −1. At x = 8 it is zero. Clipping the two contrasts at zero makes a twofold depletion indistinguishable from equality with the reference (**Figure 27-4**).

![Clipping erases differences below the reference](../assets/figures/ch27_fig04_clipping_v2.png)

**Figure 27-4. Clipping erases differences below the reference.** The solid curve gives the log₂ ratio to a reference of eight. The dashed trace shows the clipped values. Every positive abundance below eight now coincides with the reference on the transformed scale.

The Clinical Proteomic Tumor Analysis Consortium (CPTAC) study of breast cancer brought together somatic copy number, RNA, protein, phosphorylation and acetylation measurements ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). Its protein-based measurements used a common reference within each multiplexed experiment. RNA measurements used a computational reference. Matching patient identifiers and establishing comparable contrasts preceded the factorization.

### Standardization Changes the Biological Question

The arithmetic mean describes the center of a feature across tumors. The sample variance sums squared deviations from the mean and divides by the number of observations minus one, since the deviations must sum to zero. The square root of variance restores the original units. A **z score** subtracts the mean and divides by that standard deviation.

For three measurements 2, 4 and 6, the mean is 4. The sample variance is (4 + 0 + 4)/2 = 4, so the standard deviation is 2. Their z scores are −1, 0 and 1. A feature measured at 200, 400 and 600 gives the same standardized values. Each now describes relative position among the tumors. A small, noisy difference in a nearly constant feature can also expand under this transformation. In the CPTAC study the lowest 5% of features by standard deviation were removed before row standardization (**Figure 27-5**).

![Standardization removes a hundredfold difference in scale](../assets/figures/ch27_fig05_standardization_v3.png)

**Figure 27-5. Standardization removes a hundredfold difference in scale.** (a) Each point pairs readings from the two features in one tumor. (b) The open circles and filled centers coincide at all three standardized positions.

### Preserving Both Directions

The investigators split each standardized feature into two rows. For a score z the two entries are max(z, 0) and max(−z, 0). Thus (−1, 0, 1) becomes (0, 0, 1) and (1, 0, 0). Subtracting the second row from the first recovers the original values. One component can now load on relative depletion and another on relative abundance.

The transformation preserves the signed input but changes distances. Two values −1 and 1 are separated by 2 on the original line. Their two-row representations (0, 1) and (1, 0) are separated by √2. A preprocessing decision has changed the geometry that the algorithm sees.

<iframe src="../assets/animations/ch27-fold.html" title="Folding a signed axis into two nonnegative coordinates" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Folding a signed axis into two nonnegative coordinates](../assets/animations/ch27-fold.png)

</iframe>

Rotating the negative half of the signed z-score axis ninety degrees creates a perpendicular nonnegative coordinate while keeping each tumor's distance from zero unchanged. The dashed segment tracks the resulting Euclidean separation between the two tumors, which shrinks from 2.000 to √2 (about 1.414) in the split representation.

### When Preprocessing Determines Which Tumors Look Alike

The integrated breast cancer study restricted the matrix to features quantified in all tumors before removing low-variance rows. This avoids making predictions for missing values. It also removes features that can be measured only in a particular subtype. A marker absent from most tumors because it is strongly expressed in one small group may be particularly informative and particularly vulnerable to this rule.

An acute myeloid leukemia study used a different solution for 159 patients with all three assay types. Its investigators imputed missing global protein and phosphorylation measurements with the nearest-neighbor option of DreamAI before standardization and joint factorization ([Pino et al. 2024, Cell Reports Medicine](https://doi.org/10.1016/j.xcrm.2023.101359)). Similarities that guided imputation can reappear in the learned components. Agreement of an imputed feature with the final labels is weaker evidence for that feature than agreement in separately measured tumors (**Figure 27-6**).

![A coverage rule can remove a group-specific marker](../assets/figures/ch27_fig06_coverage_v3.png)

**Figure 27-6. A coverage rule can remove a group-specific marker.** Coverage is the fraction of tumors in which a feature was measured. The same hypothetical measurements across four features and six tumors enter both procedures. (a) Observed measurements with missing entries in Features 2 and 3. (b) Complete-case filtering excludes an entire row (×) whenever any value is missing. (c) Nearest-neighbor imputation retains every row but introduces predicted entries (+) at the missing positions.

---

## At What Stage Should the Assays Meet?

Suppose the same tumors have measurements of RNA, protein abundance and phosphorylation. We could combine the measurements before clustering or ask each assay to group the tumors separately.

First check which specimen occupies each column. If the protein file lists C, A, B and the RNA file lists A, B, C, stacking them in that order would give A the proteins of C. Matching by patient and specimen identifiers prevents that error.

<iframe src="../assets/animations/ch27-alignment.html" title="Matching tumor identities before combining assays" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Matching tumor identities before combining assays](../assets/animations/ch27-alignment.png)

</iframe>

Colors identify the three tumors (A, B, and C) across RNA, protein, and phosphosite assays. Each intact column moves as a unit to match RNA's specimen order (Protein C,A,B and Sites B,C,A reordered to A,B,C), so every vertical block in the aligned matrix pairs measurements from the same specimen.

Once the columns refer to the same specimens across assays, multi-omics methods differ in the stage at which information crosses assay boundaries: stacking matrices into one joint factorization (early integration), coupling separate assay-specific factorizations through a shared latent representation (intermediate integration), or clustering each assay separately and combining their partitions afterward (late integration) (**Figure 27-7**).

![Early, intermediate, and late multi-omics integration](../assets/figures/ch27_fig07_integration_strategies.png)

**Figure 27-7. Early, intermediate, and late multi-omics integration.** All three routes begin with the same specimen-aligned RNA, protein, and phosphosite matrices (rows represent features and columns represent matched tumors). (a) Early integration stacks the assays into one joint matrix V and fits a single factorization V ≈ W × H with shared sample loadings H. (b) Intermediate integration fits assay-specific factors (W1–W3 and H1–H3) linked by a coupling penalty toward a shared latent representation H*. (c) Late integration clusters each assay separately into pairwise connectivity matrices M1, M2, and M3 and combines their pairwise votes into a consensus matrix S.

### Early Integration

In **early integration**, measurements from different assays are combined before fitting the joint model. If the columns refer to the same tumors in the same order, stacking RNA rows above protein rows creates one rectangular matrix. In a shared factorization, each assay has its own rows in W and all assays use the same sample weights H. This is the approach used in the integrated breast cancer analysis.

Each feature contributes a term to the loss. Under squared error, 10,000 standardized RNA features with mean squared residual 0.2 contribute 2,000 units. A block of 500 standardized proteins with the same mean squared residual contributes 100. Equalizing the scale of individual features leaves the larger assay with twenty times the total cost. Dividing each block's squared loss by its feature count would give each assay equal weight per block average. Other losses require their own weighting rationale.

To examine the effect of weighting, divide each total by its feature count raised to a power p. The RNA-to-protein loss ratio in this example is 20 raised to the power 1 − p. At p = 0 the ratio is 20. At p = 1 it is one. Intermediate choices let us test how strongly the result depends on block size (**Figure 27-8**).

![Block size can determine which assay dominates](../assets/figures/ch27_fig08_block_weight_v3.png)

**Figure 27-8. Block size can determine which assay dominates.** (a) At a fixed mean squared residual, the total grows with the number of features. (b) The ratio of RNA to protein loss falls from twenty to one as the divisor changes from one to the full feature count.

### Late Integration

In **late integration**, each assay first yields a result such as a partition of the samples. The results are then combined. A label of group 1 in RNA has no inherent correspondence to group 1 in protein. Pairwise membership avoids this alignment problem. Define a value of one for a pair in the same group and zero for a separated pair.

**Table 27-2** illustrates a possible late integration in which a clustering model is fitted independently to each of three assays. It is a teaching comparison with the CPTAC study's early integration.

**Table 27-2. Agreement across assays can be expressed without matching cluster names.**

| Tumor pair | RNA | Protein | Phosphosites | Mean agreement |
|---|---:|---:|---:|---:|
| A and B | 1 | 1 | 0 | 2/3 |
| A and C | 0 | 0 | 0 | 0 |
| B and C | 0 | 0 | 1 | 1/3 |

A and B agree in two assays. The phosphorylation result instead groups B with C. Averaging expresses the disagreement but discards the magnitude of the differences that produced each partition. Once the original matrices have been reduced to labels, a borderline assignment and a decisive assignment cast equal votes (**Figure 27-9**).

![A tumor can have different partners across assays](../assets/figures/ch27_fig09_assay_edges_v3.png)

**Figure 27-9. A tumor can have different partners across assays.** (a) Within each assay, a line joins tumors placed in the same cluster; tumor B (amber) switches partner in the phosphosite partition. (b) Averaging the pairwise votes across all three assays gives an agreement of 2/3 for AB and 1/3 for BC, while no assay groups A with C.

### Intermediate Integration

In **intermediate integration**, a method learns representations for each assay while allowing information to pass between them. In a coupled factorization, separate sample weights can be penalized for departing from a shared pattern. A small penalty lets assays disagree. A large penalty pushes them toward a common representation. Comparing the unexplained variation in each assay helps reveal whether a forced consensus has hidden a specific signaling program.

Consider a simplified model with one RNA target at 0 and one phosphosite target at 1. Give their fitted weights u and v equal importance. Minimize u² + (v − 1)² + λ[(u − 0.5)² + (v − 0.5)²] for a nonnegative penalty λ. The midpoint is 0.5 by symmetry. Setting both derivatives to zero gives u = 0.5λ/(1 + λ) and v = 1 − u. At λ = 1, the gap has halved. Both weights now miss their own targets by 0.25 (**Figure 27-10**).

![Stronger coupling has a cost within each assay](../assets/figures/ch27_fig10_coupling_v3.png)

**Figure 27-10. Stronger coupling has a cost within each assay.** (a) Fitted weights approach a shared midpoint as the penalty increases. (b) Both assays incur the same squared discrepancy from their separate targets. These curves describe a two-target model.

---

## Why Repeated Factorizations Produce Different Clusters

Even with the assays and the number of components fixed, two fits can disagree about which tumors belong together. The intermediate calculations help explain where this disagreement begins.

Suppose one fit puts A with B and another puts A with C. Did the algorithm merely exchange the names of its components? Following the pairs through a run gives a way to tell.

### The Criterion for a Good Reconstruction

In the Brunet approach implemented in the R package [NMF](https://search.r-project.org/CRAN/refmans/NMF/help/nmf.html), a generalized Kullback–Leibler loss compares observed values v with positive predictions μ. For positive v the contribution is v ln(v/μ) − v + μ. It reaches zero at μ = v. When v is zero, the contribution reduces to μ. For positive v the derivative with respect to μ is 1 − v/μ. For the three observations 12, 4 and 8 in tumor A, a common prediction of 8 gives slopes of −0.5, 0.5 and 0. If v exceeds μ, the derivative is negative, so increasing the prediction lowers the cost (**Figure 27-11**).

![A common prediction can call for opposite corrections](../assets/figures/ch27_fig11_loss_v3.png)

**Figure 27-11. A common prediction can call for opposite corrections.** (a) Each loss curve reaches zero at its observed value. (b) At the initial prediction of eight, the cycle marker favors an increase and the immune marker favors a decrease. The shared marker is already at its minimum.

The algorithm alternates updates of W and H. With W fixed, a component's weight rises when the features it emphasizes are systematically underpredicted. Holding H fixed then lets the profiles adjust. The two matrices together form a problem with multiple possible local solutions. Random initializations explore some of these alternatives. For standardized, sign-split proteomic data, this loss measures reconstruction of transformed features. The values are not literal counts of independent molecular events.

### How the Brunet Algorithm Updates a Sample

The **Brunet algorithm** used for expression clustering alternates two nonnegative updates based on generalized Kullback–Leibler loss. Its distinguishing calculation is the ratio between an observed entry and its current reconstruction. Consider one tumor while keeping the profiles fixed. For feature i, write vᵢ for the measurement, μᵢ for the reconstruction and wᵢ for the weight of that feature in the profile currently under consideration. Increasing that profile's loading h by a small amount increases μᵢ at rate wᵢ.

From the derivative above, the slope of total loss with respect to h is the sum of wᵢ(1 − vᵢ/μᵢ) across features. The first part of that sum is the total profile weight A = Σᵢ wᵢ. The second is the ratio-weighted total B = Σᵢ wᵢ(vᵢ/μᵢ). A stationary positive loading has A = B. A scaled downhill step, subtracting (h/A)(A − B) from h, gives the rule

h(new) = h × [Σᵢ wᵢ(vᵢ/μᵢ)] / [Σᵢ wᵢ].

This is a weighted average of observed-to-predicted ratios multiplying the current loading. A large ratio influences a component most strongly when that component assigns the corresponding feature substantial weight. An exact reconstruction gives ratios of one for positive entries and leaves the loading unchanged. Compare this with the squared-error update rule used for mutational signatures. The average of ratios here generally differs from the ratio of weighted sums used there.

### One Iteration With Three Protein Measurements

Return to tumor A in **Table 27-1**. Its measurement vector is (12, 4, 8). Start with both loadings equal to 2. Profile P is (4, 0, 2) and profile I is (0, 4, 2). Their weighted sum predicts (8, 8, 8). The three ratios are 1.5, 0.5 and 1.

For P the multiplier is (4 × 1.5 + 0 × 0.5 + 2 × 1)/6 = 4/3. For I the multiplier is (0 × 1.5 + 4 × 0.5 + 2 × 1)/6 = 2/3. Both use the same old predictions. The updated loadings are therefore 8/3 and 4/3. The new reconstruction is (32/3, 16/3, 8). The observed difference between the two specific markers has begun to emerge. The shared marker still matches exactly.

The first update did not take the loadings all the way to the exact solution (3, 1). The shared marker has ratio one and contributes one third of each profile's total weight. It pulls each multiplier toward one. A second update uses ratios 9/8, 3/4 and 1, giving loadings 26/9 and 10/9. In this example the sum of the loadings stays at four, while the error in each loading shrinks by a factor of three at each step with W held fixed (**Figure 27-12**).

![The shared marker fits throughout the updates](../assets/figures/ch27_fig12_convergence_v3.png)

**Figure 27-12. The shared marker fits throughout the updates.** (a) The loadings approach three and one from a common start. Each absolute error falls from one to a third and then to a ninth. (b) The predicted cycle and immune measurements move apart. The shared measurement stays at eight. Dashed lines indicate the targets.

### Learning the Profiles as Well as the Loadings

The previous arithmetic adjusts one column of H. Applying it to all tumors completes the loading update. Next, hold those new loadings fixed and recompute the predicted matrix. For feature i and component j, let rᵢₛ be the ratio of observed to newly predicted abundance in sample s. The profile update is

Wᵢⱼ(new) = Wᵢⱼ × [Σₛ Hⱼₛ rᵢₛ] / [Σₛ Hⱼₛ].

The indices reveal the biological difference between the two operations. A loading is learned by comparing features within a tumor. A profile entry is learned by comparing tumors for one feature. Tumors that barely express a component exert little influence over its feature weights. One full iteration uses both updates.

Start both tumors with loadings (2, 2). After the loading update the cycle marker predictions for A and B are 32/3 and 16/3. The ratios for the profile update are now 12/(32/3) = 9/8 and 4/(16/3) = 3/4. Using the old ratios of 1.5 and 0.5 would ignore the part of the discrepancy already corrected (**Figure 27-13**).

![The second update uses fresh predictions](../assets/figures/ch27_fig13_alternating_v3.png)

**Figure 27-13. The second update uses fresh predictions.** Circle area encodes the observed-to-predicted ratio v/μ. (a) Before updating H, the highlighted Tumor A column supplies ratios for A's loadings. (b) After both tumors receive new loadings, the highlighted Cycle row supplies updated ratios for the cycle marker in W.

Zeros require care. A positive observation with a zero prediction makes the ratio undefined. An entry initialized at zero cannot increase under pure multiplication. Positive random starts avoid that initial trap, and software may impose small numerical floors. The exact zeros in **Table 27-1** specify profiles for an arithmetic example. They would restrict the solutions if fixed as structural zeros when learning W.

<iframe src="../assets/animations/ch27-brunet.html" title="Alternating Brunet updates for both W and H from a positive start" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Alternating Brunet updates for both W and H from a positive start](../assets/animations/ch27-brunet.png)

</iframe>

Starting from strictly positive factors W and H on **Table 27-1** allows every entry to move without zero lock. Each iteration first updates the loadings H with W fixed, recomputes fresh predictions WH, and then updates the profiles W, reducing the generalized KL divergence monotonically from 2.43 to 0.008 over six iterations.

### When to Stop One Run and Start Another

For a fixed rank, assign each sample to the component with its largest loading under the chosen scaling convention. Record a one for each pair assigned together and a zero for each pair assigned apart. This symmetric array is a **connectivity matrix**. Its diagonal is one for every assigned sample. Reversing component labels leaves it unchanged (**Figure 27-14**).

![Renaming clusters preserves every pair](../assets/figures/ch27_fig14_connectivity_v3.png)

**Figure 27-14. Renaming clusters preserves every pair.** Dark squares mark joint assignments (1) and white squares mark separations (0). (a) Partition 1,1,2,2 places AB and CD together. (b) Relabeling the groups as 2,2,1,1 produces the identical connectivity matrix. (c) Repartitioning into 1,2,1,2 moves B and C to different partners and changes the off-diagonal blocks.

The original clustering approach monitored whether pair assignments stopped changing ([Brunet et al. 2004, PNAS](https://doi.org/10.1073/pnas.0308531101)). A stopping rule based on unchanged connectivity can terminate while small numerical changes in the factors continue. A stopping rule based on the relative decrease in loss can instead declare two successive reconstructions similar even when a tumor near a boundary switches its label. A run means an entire sequence of alternating updates from one starting pair of matrices. Repeating the run from another start addresses sensitivity to that starting point.

### Consensus Across Runs

A **consensus matrix** records how often two samples cluster together across repeated fits ([Monti et al. 2003, Machine Learning](https://doi.org/10.1023/A:1023949509487)). If both tumors appear in 40 resamples and share a cluster in 32, the consensus is 32/40 = 0.8. With only random initializations and no subsampling, every pair is present on every run. Those repeats measure optimization stability. Resampling people addresses variation in the cohort.

The **consensus dispersion** (shortened to dispersion below) averages 4(c − 0.5)² over consensus values c. It measures how close those values are to zero or one and therefore how consistent the pairwise assignments are. It assigns 1 to pairs that always agree or always separate and 0 to pairs split evenly between the two outcomes. A stable partition can still be determined by an instrument batch. Stability is evidence about repeatability under a specified perturbation.

<iframe src="../assets/animations/ch27-votes.html" title="Recording six pairwise votes from each partition" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Recording six pairwise votes from each partition](../assets/animations/ch27-votes.png)

</iframe>

Each of the ten complete clustering runs adds one column that records whether each pair of tumors was assigned to the same cluster. A filled circle marks a pair assigned together and a dash marks a separation, producing shares independent of cluster labels (AB 0.70, CD 0.60, AC 0.30, BC 0.20, BD 0.20, AD 0.10).

### Building a Consensus From Ten Runs

Consider four tumors and a fixed rank of two. In six runs the partition is AB together and CD together. In two runs it is AC and BD. One run gives AD and BC. The last gives ABC together and D alone. For each pair divide its number of joint assignments by ten to obtain agreement S. Define dissimilarity d = 1 − S. A large value now means that two samples rarely join the same group (**Figure 27-15**).

![Ten partitions give six histories of co-membership](../assets/figures/ch27_fig15_runs_v3.png)

**Figure 27-15. Ten partitions give six histories of co-membership.** A filled tile records one joint assignment. The last run puts A, B and C together and leaves D alone. It contributes to three pairs, compared with two in each earlier run.

**Table 27-3** follows the six distinct pairs. Diagonal entries are omitted because a tumor must agree with itself. Each off-diagonal pair is counted once even though a full matrix contains its mirror image.

**Table 27-3. A hierarchy replaces six dissimilarities with three joining heights.**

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

The **cophenetic distance** of a pair is the height of the first branch that contains both members. A and C first meet at 0.8. So do A and D, although their input dissimilarity was 0.9. The tree has compressed several distinct numbers into one. Using the minimum or maximum distance between groups in place of their average would change that compression (**Figure 27-16**).

![A tree replaces four distances with one height](../assets/figures/ch27_fig16_tree_v3.png)

**Figure 27-16. A tree replaces four distances with one height.** (a) Circle size and shading encode dissimilarity. (b) The first two joins occur at 0.3 and 0.4. Average linkage places the last join at 0.8.

<iframe src="../assets/animations/ch27-cut.html" title="Changing a tree cut without fitting another model" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Changing a tree cut without fitting another model](../assets/animations/ch27-cut.png)

</iframe>

The dashed line sets the cut height. Colored squares identify tumor pairs below a common branch at that height. Moving the line changes the classification without another fit.

### Calculating the Cophenetic Correlation Coefficient

The **cophenetic correlation coefficient** compares two lists in the same pair order. The first holds the original dissimilarities and the second holds distances read from the tree. The [NMF package](https://search.r-project.org/CRAN/refmans/NMF/html/cophcor.html) uses this comparison to assess a hierarchy built from consensus dissimilarities. Using agreement instead of dissimilarity would reverse the sign.

For the two columns in **Table 27-3** the means both equal 0.65. Subtract 0.65 from every entry. For AB the product of centered values is (−0.35)(−0.35) = 0.1225. For AC it is 0.05 × 0.15 = 0.0075. Across all six pairs the sum of these products is 0.275. The sums of squared deviations are 0.295 for the input and 0.275 for the tree.

Pearson correlation divides the sum of cross-products by the geometric mean of those two sums of squares. Here it is 0.275/√(0.295 × 0.275) ≈ 0.966. Subtracting the means removes an offset. Dividing by the lengths of the centered vectors removes the scale. A high value means the pairs that were far apart generally join high in the tree. It does not mean that 96.6% of the assignments agreed. The six pairs also share tumors, so a test treating them as six independent patients would be misleading (**Figure 27-17**).

![Only two pairs move away from the identity line](../assets/figures/ch27_fig17_fidelity_v3.png)

**Figure 27-17. Only two pairs move away from the identity line.** The tree raises AC from 0.7 to 0.8 and lowers AD from 0.9 to 0.8. BC and BD occupy the same point. Each of the other symbols represents one pair.

### Why a Faithful Tree Can Describe Unstable Groups

The highest agreement in the example is just 0.7. Even A and B separate in three runs. Averaging 4(S − 0.5)² over the six distinct off-diagonal entries gives about 0.287. The six contributions sum to 1.72. Counting both halves of the matrix and the four diagonal ones gives (2 × 1.72 + 4)/16 = 0.465. Both calculations express how close the agreements are to zero or one, but they average over different sets of matrix entries (changing both the numerator and the denominator). A published dispersion value needs its precise convention (**Figure 27-18**).

![Self-pairs increase the reported dispersion](../assets/figures/ch27_fig18_dispersion_v3.png)

**Figure 27-18. Self-pairs increase the reported dispersion.** (a) Pairs near a 0.50 tie contribute little to dispersion. (b) Circle area and blue shading encode each entry of the full 4 × 4 dispersion matrix, with exact values printed on the diagonal (1.00) and upper triangle (0.04 to 0.64), showing why counting both halves plus the four diagonal entries raises the mean from 0.287 to 0.465.

Cophenetic correlation asks how well a tree represents the dissimilarities. Dispersion asks how decisive the pairwise assignments are. A useful tree can represent indecisive data very well. If every dissimilarity were identical, the input list would have zero variance and its correlation would be undefined. A rank selection rule must address this possibility before comparing products of scores.

### How the Breast Cancer Study Chose Four Groups

For each candidate rank from 2 through 8, the CPTAC investigators ran 50 random starts across 122 breast tumors and evaluated the resulting consensus. They selected the maximum product of cophenetic correlation and dispersion over ranks 3 through 8, excluding rank 2 so the search would not stop at a single broad split ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). The integrated multi-omics data yielded four groups (Basal-I, HER2-I, LumA-I, and LumB-I). The final analysis used 1,000 random initializations and assigned tumors according to their largest loading. Tumors whose largest fractional weight exceeded 0.50 formed the **cluster core** of each group.

The product was a study-specific selection rule, and inspecting how patients move across ranks clarifies what each increase in k resolves. To illustrate this joint workflow without substituting for raw CPTAC measurements, consider an illustrative 120-tumor breast cancer cohort modeled on the same four biological subtypes. Within ranks 3 through 8, the product peaks at k = 4 (0.787). Tracking patients across k = 2 to 5 with an alluvial flow shows Basal separating first at k = 2, HER2 separating at k = 3, LumA-I and LumB-I resolving cleanly at k = 4, and k = 5 over-splitting the luminal tumors into a mixed intermediate group (Lum-mix) alongside smaller LumA-5 and LumB-5 clusters.

At the chosen rank k = 4, membership scores separate decisive assignments from borderline cases within each subtype. For example, fractional loadings of (0.45, 0.35, 0.15, 0.05) assign a tumor to LumA-I, yet the other three components together account for 0.55, so the tumor falls outside the core. A second tumor with (0.65, 0.20, 0.10, 0.05) receives the same label and enters the core. Comparing only the cores (102 of 120 tumors in the illustrative cohort) can make the groups look more distinct because the comparison has excluded ambiguous borderline tumors (**Figure 27-19**).

![Rank selection, subtype flow, and core membership across breast cancer subtypes](../assets/figures/ch27_fig19_rank_alluvial_membership_v3.png)

**Figure 27-19. Rank selection, subtype flow, and core membership across breast cancer subtypes.** Panels illustrate the CPTAC multi-omics NMF rank-selection and membership workflow on an illustrative 120-tumor breast cancer cohort modeled on the four integrated subtypes ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)) rather than raw cohort measurements. (a) Cophenetic correlation (Coph), dispersion (Disp), and their product (Prod) across candidate ranks k = 2 to 8; k = 2 sits in the shaded exclusion region, and the product peaks at k = 4 (0.787) over k = 3 to 8. (b) Alluvial flow of the 120 tumors across k = 2, 3, 4, and 5: Basal separates at k = 2, HER2 separates at k = 3, LumA-I (n = 40) and LumB-I (n = 28) resolve at k = 4 (dashed box), and k = 5 splits the luminal tumors into LumA-5, LumB-5, and a mixed Lum-mix cluster (16 from LumA-I and 8 from LumB-I). (c) Ranked maximum fractional membership scores at k = 4 across all 120 tumors, separating 102 core tumors (> 0.50; Basal-I 28/30, HER2-I 19/22, LumA-I 33/40, LumB-I 22/28) from 18 borderline tumors (≤ 0.50), with diamond markers highlighting the worked LumA-I core (0.65) and borderline (0.45) examples.

---

## What Changed When Protein Measurements Entered the Classification?

When a protein measurement separates tumors grouped together by RNA, the difference could reflect new biology or the way an assay entered the model. A study of matched specimens lets us examine both explanations.

Return to the two luminal A tumors. If one has a stronger stromal signal, an independent estimate of the tissue composition can help explain why its protein profile differs.

### A Discordance Worth Explaining

The RNA-based PAM50 panel assigns intrinsic breast cancer subtypes. The integrated basal-inclusive group contained nearly every PAM50 basal tumor, while the luminal B-inclusive group also contained a subset of PAM50 luminal A tumors. The integrated luminal groups differed in stromal infiltration and mutation patterns. These differences suggested testable explanations for the discordance. A tumor's expression label and its position in a joint molecular classification summarize different evidence.

A bulk stromal signal may vary with tissue composition. A high phosphosite abundance can also result from more parent protein. Independent histology and comparisons with protein-adjusted site changes help distinguish those explanations. Read together with the feature weights, the component loadings show which measurements led to a subgroup and which independent observations might clarify it.

### Discovery and Validation Use Different Evidence

If a protein helped define the clusters, testing its abundance across those clusters on the same patients reuses information. A small p-value under a test that assumes fixed, independently supplied labels can overstate evidence for a new biomarker. Even a correction for many tested proteins does not remove that selection effect.

An independent cohort allows a more demanding question. With the original feature definitions, transformations and profiles fixed, do new patients receive similar assignments, and do the biological differences recur? If independently refitted profiles are used instead, the study tests whether a pattern can be rediscovered. Both questions matter. The first evaluates a classifier that could travel between studies. The second evaluates the reproducibility of a proposed biological subtype.

A third design, the **pooled analysis**, brings both cohorts into the same fit. In their combined protein analysis, Krug and colleagues standardized protein measurements within each of two studies, aligned the rows by gene symbol and clustered 167 tumors together ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). They specified six clusters to match the earlier study. The four groups from the integrated analysis and the six groups in this comparison answer different questions. The combined protein analysis asked how tumors from two sources grouped at a chosen resolution. It could not show that a search over ranks independently favored six groups (**Figure 27-20**).

![Three ways to use a second cohort](../assets/figures/ch27_fig20_validation_v3.png)

**Figure 27-20. Three ways to use a second cohort.** Rounded rectangles denote cohorts and amber diamonds denote fitted profiles W. (a) Fixed-profile transfer applies the profiles WA learned in Cohort A to assign labels in Cohort B. (b) Independent rediscovery fits WA and WB separately in each cohort and compares the resulting profiles. (c) A pooled analysis merges both cohorts (167 tumors in the combined CPTAC protein comparison) and fits a single model at a specified rank (k = 6).

For the two luminal A tumors, the strongest test would keep the original classifier fixed and ask whether it predicts a difference in independently measured tissue composition in new patients.
