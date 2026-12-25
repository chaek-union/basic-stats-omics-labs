# Chapter 15. Weighted Gene Co-Expression Network Analysis and Module Eigengenes

When bulk RNA sequencing profiles postmortem cerebral cortex from dozens of donors, thousands of transcripts shift together across samples. Testing each of 20,000 genes one at a time against a clinical diagnosis treats every gene as an isolated variable, ignoring the fact that synaptic proteins rise and fall in concert while microglial immune genes move together along a separate axis. In postmortem autism cerebral cortex, grouping genes by their correlated variation across donors separated a down-regulated neuronal and synaptic module from an up-regulated immune and glial module without relying on pre-annotated pathway lists ([Voineagu et al. 2011, Nature](https://doi.org/10.1038/nature10110)). Similarly, across 135 female mouse livers, co-expression grouping across 3,421 filtered transcripts isolated discrete modules whose summary profiles correlated strongly with body weight ([Ghazalpour et al. 2006, PLOS Genetics](https://doi.org/10.1371/journal.pgen.0020130)).

**Weighted gene co-expression network analysis** (WGCNA) turns a normalized gene-by-sample expression matrix into a weighted network of genes, identifies tightly interconnected modules, and compresses each module into a single consensus expression profile called its module eigengene ([Zhang & Horvath 2005, Statistical Applications in Genetics and Molecular Biology](https://doi.org/10.2202/1544-6115.1128); [Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)). Whereas Chapter 14 examined fixed binary protein interaction graphs, WGCNA builds continuous edge weights directly from sample-to-sample **coexpression**, letting statistical evidence control which links persist.

Every calculation in this chapter uses the same constructed eight-gene, eight-donor normalized expression dataset in **Table 15-1**. Donors S1 through S4 represent lower clinical severity (trait score y from 1.0 to 2.5), while donors S5 through S8 represent higher severity (y from 5.5 to 7.0). Genes G1 through G4 form a coordinated pathway that falls with severity, genes G5 through G7 form an opposing pathway that rises with severity, and gene G8 represents background noise except for a single technical outlier spike shared with G4 in donor S6.

**Table 15-1. Eight simulated genes measured across eight donors with a clinical severity trait y.**

| Gene | S1 (y = 1.0) | S2 (y = 1.5) | S3 (y = 2.0) | S4 (y = 2.5) | S5 (y = 5.5) | S6 (y = 6.0) | S7 (y = 6.5) | S8 (y = 7.0) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| G1 | 9.4 | 8.7 | 8.2 | 7.7 | 5.4 | 4.9 | 4.4 | 3.9 |
| G2 | 8.8 | 8.0 | 8.3 | 6.9 | 5.5 | 4.6 | 4.9 | 3.8 |
| G3 | 7.9 | 6.8 | 7.6 | 6.3 | 5.8 | 4.2 | 5.1 | 4.0 |
| G4 | 7.3 | 6.5 | 6.2 | 6.4 | 4.8 | 7.6 | 4.6 | 4.2 |
| G5 | 4.2 | 4.4 | 5.3 | 5.4 | 7.6 | 8.6 | 8.7 | 9.5 |
| G6 | 4.6 | 4.0 | 5.5 | 5.8 | 7.2 | 8.8 | 8.2 | 9.1 |
| G7 | 5.1 | 5.3 | 4.5 | 6.1 | 6.9 | 8.1 | 8.7 | 8.5 |
| G8 | 5.1 | 4.9 | 5.2 | 4.8 | 5.0 | 9.8 | 5.1 | 4.9 |

Following **Table 15-1** step by step reveals why seemingly technical choices—correlation estimator, network sign, soft-threshold power β, shared-neighbor overlap, and eigenvector sign alignment—directly determine which biological pathways separate and how their summary profiles behave.

---

## From Expression Matrices to Signed Co-Expression Similarity

Building a co-expression network starts by measuring pairwise similarity between every pair of genes across all measured samples. The most familiar measure is the Pearson **correlation coefficient** r_ij = cor(x_i, x_j), which ranges from −1 to +1 and tracks how closely two genes move linearly together across donors. In **Table 15-1**, core genes G1 and G2 move nearly in lockstep across all eight donors (r = 0.983), whereas G1 and G5 move in opposite directions (r = −0.994).

Pearson correlation has a well-known vulnerability in clinical omics: a single extreme outlier donor can manufacture a strong linear correlation between two otherwise unrelated genes. Look at G4 and G8 across the eight donors in **Table 15-1**. Across seven donors, G8 hovers flatly between 4.8 and 5.2 and shows almost no relationship with G4 (r = 0.08). In donor S6 alone, both G4 (7.6) and G8 (9.8) jump upward. The numerator of the Pearson coefficient sums the products of the two genes' deviations from their sample means, and the denominator scales that sum by the squared deviations of each gene. A donor far from both means therefore dominates the result. Donor S6 contributes 6.93 of the 8.00 total in the numerator and pulls the Pearson correlation to r(G4, G8) = 0.528 (**Figure 15-1a**).

To guard against single-sample artifacts, WGCNA supports **biweight midcorrelation** (bicor), a median-based robust correlation estimator ([Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)). For each gene vector x, bicor scales each sample's deviation from the median by nine times the **median absolute deviation** (MAD, Chapter 7): u_m = (x_m − median(x)) / (9 × MAD(x)). Samples with |u_m| < 1 receive weight w_m = (1 − u_m²)², while extreme outliers with |u_m| ≥ 1 receive weight zero. Computing the normalized inner product of these downweighted centered profiles leaves coherent pairs essentially unchanged—bicor(G1, G2) = 0.981—while cutting the outlier-driven pair (G4, G8) more than in half from 0.528 down to 0.217.

![Outlier robustness comparing Pearson r versus bicor on G4 and G8 paired with unsigned versus signed eight-gene adjacency heatmaps](../assets/figures/ch15_fig01_similarity_and_sign.png)

**Figure 15-1. Biweight midcorrelation limits outlier leverage and signed similarity keeps opposing pathways separate.** (a) Across donors S1–S8, a single co-spike in donor S6 pulls Pearson correlation between G4 and G8 to 0.53 (dashed line), whereas Tukey biweight midcorrelation downweights S6 to bicor = 0.22 (solid line). (b) At soft power β = 6, unsigned adjacency |r|⁶ treats strong negative correlations as strong edges and fuses opposing pathways M1 (G1–G4) and M2 (G5–G7) into one dense block, while signed adjacency ((1 + r)/2)⁶ separates them cleanly.

After estimating pairwise correlations r_ij, we must map values in [−1, 1] onto nonnegative co-expression similarities s_ij in [0, 1]. WGCNA provides three standard mappings ([Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)):

- Unsigned similarity: s_ij = |r_ij|. Both r = +0.95 and r = −0.95 map to s = 0.95.
- Signed similarity: s_ij = (1 + r_ij) / 2. Positive correlation r = +1 maps to 1, zero correlation maps to 0.5, and strong negative correlation r = −1 maps to 0.
- Signed-hybrid similarity: s_ij = max(0, r_ij). All negative correlations collapse immediately to zero while positive correlations retain their exact magnitude.

The choice between unsigned and signed transforms changes the biological meaning of a module fundamentally. In an unsigned network, G1 and G5 have |r| = 0.994, so raising similarity to β = 6 gives an unsigned edge weight of 0.965—virtually indistinguishable from the core link between G1 and G2 (**Figure 15-1b**). An unsigned network therefore merges down-regulated neuronal genes (G1–G4) and up-regulated glial genes (G5–G7) into a single mixed module whose genes move in opposite directions.

In a **signed network**, the negative correlation r(G1, G5) = −0.994 maps to s = (1 − 0.994)/2 = 0.003, whose sixth power is 7 × 10⁻¹⁶ (effectively zero). Meanwhile positively correlated pairs such as G1 and G2 map to s = (1 + 0.983)/2 = 0.992 and retain strong weight 0.949 at β = 6. Signed and signed-hybrid networks keep positively co-expressed genes in coherent, directionally consistent modules, which is why signed networks are generally preferred when biological interpretation relies on pathway activation or repression.

### Defining Network Edges With Soft Thresholding

How should a continuous similarity matrix s_ij become the **adjacency matrix** a_ij of a gene co-expression network? The simplest strategy is hard thresholding: pick a fixed cutoff τ such as 0.70, set a_ij = 1 for every gene pair with s_ij ≥ τ, and set a_ij = 0 for every pair below τ. Hard thresholding turns the data into an unweighted binary graph like the fixed interaction networks in Chapter 14, but it introduces two serious statistical flaws ([Zhang & Horvath 2005, Statistical Applications in Genetics and Molecular Biology](https://doi.org/10.2202/1544-6115.1128)).

First, hard thresholding discards all information about edge magnitude above and below the cutoff. A strongly co-expressed pair at s = 0.99 and a borderline pair at s = 0.71 both receive identical weight 1, while a pair at s = 0.69 is erased to 0. Second, hard thresholding behaves discontinuously right at the boundary: sampling noise from a single donor that nudges a correlation from 0.69 to 0.71 flips an **edge** from absent to fully present, making downstream module boundaries brittle to minor changes in τ or sample composition.

WGCNA avoids binary cutoffs through **soft thresholding**, defining continuous weighted adjacencies by raising every similarity to a fixed positive exponent β: a_ij = s_ijᵝ (with diagonal a_ii = 0). Because s_ij lies between 0 and 1, raising s_ij to a power β > 1 shrinks smaller similarities dramatically faster than large similarities while remaining completely smooth and monotonic everywhere on [0, 1].

Concrete arithmetic shows the power of this nonlinear separation. At β = 6, a strong co-expressed pair with s = 0.90 retains a substantial edge weight of 0.90⁶ = 0.531. A weak background pair at s = 0.30—one-third as large before powering—drops to 0.30⁶ = 0.00073, more than 700 times smaller than the strong link. Raising s to power β therefore acts as a continuous noise-suppression filter: it silences thousands of weak chance correlations across a transcriptome without ever imposing a sharp jump discontinuity.

<iframe src="../assets/animations/ch15-soft-threshold.html" title="How soft-threshold power beta suppresses noisy edges while preserving strong co-expression" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Two-panel animation showing the power curve s to the beta and the eight-gene signed co-expression network as beta rises from 1 to 6 and 12](../assets/animations/ch15-soft-threshold.png)

</iframe>

Raising each pairwise similarity s to a power β greater than one bends the adjacency curve downward for weak correlations while keeping strong pairs elevated. At β = 6, a weak pair at s = 0.30 falls to 0.001 while a strong pair at s = 0.90 stays at 0.53, stripping away background noise across the eight-gene network without imposing a discontinuous hard cutoff.

Because every pair retains a continuous weight in [0, 1], each gene's weighted degree—called **strength** or connectivity k_i = Σ_{j ≠ i} a_ij—varies smoothly as β changes. Setting β too low leaves the graph drowned in weak background edges, whereas setting β too high shrinks even genuine peripheral module members (such as G4 in **Table 15-1**) close to zero. Choosing β systematically requires an objective criterion balancing noise suppression against network connectivity.

### Choosing the Power Beta by Scale-Free Topology

Instead of guessing the exponent β by eye, WGCNA selects β using the approximate **scale-free network** topology criterion ([Zhang & Horvath 2005, Statistical Applications in Genetics and Molecular Biology](https://doi.org/10.2202/1544-6115.1128); [Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)). In a scale-free network (Chapter 14; [Barabási & Albert 1999, Science](https://doi.org/10.1126/science.286.5439.509)), most genes have modest connectivity while a small minority of highly connected hub genes bridge many partners, so the fraction of genes p(k) with connectivity k decays approximately as a **power law** p(k) ∝ k⁻ᵞ. Taking base-10 logarithms turns a power law into a straight line with negative slope: log₁₀(p(k)) ≈ c − γ log₁₀(k).

To evaluate how closely a candidate soft-threshold power β produces a scale-free connectivity distribution, WGCNA's pickSoftThreshold and scaleFreeFitIndex routines compute each gene's weighted connectivity k_i = Σ_{j ≠ i} a_ij across a candidate power grid (by default β = 1, 2, …, 10, 12, …, 20), bin k into ten equal-width intervals, and fit ordinary least-squares linear regression log₁₀(p(k) + 10⁻⁹) ~ log₁₀(k) across bin averages. The goodness of fit is summarized by the signed scale-free fit index −sign(slope) × R². Unlike an ordinary R², which lies between 0 and 1, this index stays positive only when the fitted slope is genuinely negative (many low-connectivity genes, few hubs) and turns negative if the degree distribution rises with k.

An eight-gene graph is too small to populate ten connectivity bins, so **Figure 15-2** evaluates the exact scaleFreeFitIndex regression on a simulated 240-gene, 32-sample signed co-expression cohort with realistic hub-and-periphery module structure. At β = 1, weak correlations give nearly every gene high connectivity (mean k = 124.3), yielding a positive slope and signed R² = −0.11. As β increases, background links vanish and the signed scale-free R² climbs steeply across 0.26 (β = 3), 0.63 (β = 4), and 0.81 (β = 5), crossing the standard threshold R² ≥ 0.85 for the first time at β = 6 (signed R² = 0.864, slope = −2.06, mean k = 8.69).

![Soft-threshold curves against hard cutoff, pickSoftThreshold scale-free R-squared and mean connectivity curves, and log-log connectivity fit at beta equals six](../assets/figures/ch15_fig02_soft_threshold_sft.png)

**Figure 15-2. The approximate scale-free topology criterion selects the smallest power β achieving high power-law fit without collapsing connectivity.** (a) Continuous soft powers sᵝ bend downward smoothly compared with a discontinuous hard cutoff at 0.70. (b) Across a 240-gene signed cohort, signed scale-free fit −sign(slope) × R² crosses the 0.85 threshold at β = 6 while mean connectivity k drops from 124.3 to 8.69. (c) At β = 6, binned log₁₀(p(k)) declines linearly against log₁₀(k) with slope −2.06 and R² = 0.86.

Always inspect both panels of **Figure 15-2b** together rather than maximizing R² blindly. Raising β from 6 to 16 barely improves scale-free fit while slashing mean connectivity from 8.69 down to 0.57, shredding genuine pathways into isolated fragments. The standard rule selects the lowest power β where the signed R² curve reaches the plateau near 0.85 while retaining adequate mean connectivity. Note also that signed networks transform r into (1 + r)/2, compressing positive correlations into [0.5, 1.0], so real transcriptomes often require a larger power for signed networks (commonly β = 12) than for unsigned networks (commonly β = 6, as in the 135-mouse liver study of [Ghazalpour et al. 2006, PLOS Genetics](https://doi.org/10.1371/journal.pgen.0020130)). When signed R² never approaches 0.80 at any reasonable β, suspect a strong global confounder—such as batch effects (Chapter 2), sample outliers, or an unbalanced tissue mixture—driving high correlation across most of the transcriptome.

---

## From Direct Adjacency to Topological Overlap and Modules

Even after soft thresholding, direct pairwise adjacency a_ij relies solely on the single correlation between gene i and gene j. If one noisy sample creates a moderate spurious link between two unrelated genes, direct adjacency accepts that link at face value. Imagine judging whether two researchers belong to the same scientific collaboration: a single coincidental email between them is weak evidence, whereas discovering that they share twenty close co-authors provides strong evidence that they work inside the same group.

WGCNA formalizes that shared-neighborhood principle through the **topological overlap measure** (TOM) ([Zhang & Horvath 2005, Statistical Applications in Genetics and Molecular Biology](https://doi.org/10.2202/1544-6115.1128); [Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)). For any two distinct genes i and j in a weighted network with nonnegative adjacencies a_ij ∈ [0, 1] and node connectivities k_i = Σ_{u ≠ i} a_iu, let l_ij = Σ_{u ≠ i, j} a_iu a_uj sum the products of edge weights along every two-step path connecting i and j through a shared neighbor u. Then:

TOM_ij = (l_ij + a_ij) / (min(k_i, k_j) + 1 − a_ij),

with TOM_ii = 1. Every term has a clean meaning. The numerator rewards both direct co-expression (a_ij) and shared neighbors (l_ij). The denominator normalizes the score to lie strictly in [0, 1] by bounding the maximum possible shared overlap of the less-connected gene (with an optional mean-connectivity denominator (k_i + k_j)/2 in WGCNA when desired).

Our eight-gene signed network at β = 6 illustrates both sides of TOM numerically (**Figure 15-3a**). Core pair (G2, G3) has direct adjacency a = 0.932 and massive shared-neighbor support through hub G1 and peripheral G4 (l = 0.801), yielding TOM = (0.801 + 0.932) / (min(2.107, 1.876) + 1 − 0.932) = 0.892. Even more strikingly, peripheral member G4 and core hub G1 have only a modest direct signed adjacency of 0.294 (weakened by G4's outlier in donor S6), yet because both connect strongly to G2 and G3 (l = 0.320), TOM lifts their overlap upward by a third from 0.294 to 0.395. By contrast, the outlier-driven bridge (G4, G8) starts at direct Pearson adjacency 0.199, shares virtually zero common neighbors (l = 0.0009), and drops to TOM = 0.150—and down to 0.063 when paired with robust bicor.

![Direct adjacency versus signed TOM bars paired with 1 minus TOM dendrogram, fixed versus Dynamic Tree Cut module tracks, and ordered TOM heatmap](../assets/figures/ch15_fig03_tom_and_clustering.png)

**Figure 15-3. Shared-neighbor topological overlap strengthens coherent modules and isolates them cleanly under Dynamic Tree Cut.** (a) Paired bars across five gene pairs contrast direct signed adjacency a (sky) against signed TOM (marine): shared neighbors lift peripheral link G1–G4 from 0.29 to 0.39 while pushing isolated bridge G4–G8 down from 0.20 to 0.15 (0.06 under bicor). (b) Average-linkage hierarchical clustering on dissimilarity 1 − TOM separates Module 1 (G1–G4) and Module 2 (G5–G7) cleanly from unassigned G8; a single fixed cut at height 0.50 drops peripheral G4, whereas Dynamic Tree Cut retains all four Module 1 members alongside the ordered TOM block heatmap.

<iframe src="../assets/animations/ch15-tom-shared-neighbors.html" title="How shared neighbors raise topological overlap and suppress spurious links" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Two-panel animation contrasting shared-neighbor path accumulation l_ij and Topological Overlap Measure for intramodular pair G2–G3, peripheral link G1–G4, and isolated bridge G4–G8](../assets/animations/ch15-tom-shared-neighbors.png)

</iframe>

Topological overlap combines a direct edge with the sum of shared-neighbor products across the rest of the network. Inside Module 1, G2 and G3 share strong paths through G1 and G4, while G1 and G4 rise from direct adjacency 0.29 to TOM 0.39; by contrast, the outlier-driven bridge between G4 and G8 shares almost no neighbors (l = 0.001) and drops from 0.20 to 0.15.

To extract discrete gene modules from the TOM matrix, WGCNA converts similarity into dissimilarity d_ij = 1 − TOM_ij and builds an **average linkage** hierarchical clustering **dendrogram** (Chapter 24). In our signed network (**Figure 15-3b**), core M1 genes (G1–G3) join at low heights 0.11–0.16, peripheral G4 joins M1 at 0.63, M2 genes (G5–G7) join at 0.14–0.16, and the two opposing pathways remain separated all the way to height 0.98. Notice why slicing a dendrogram with one static horizontal line fails on real biological networks: a single cutoff at height 0.50 slices off peripheral member G4, whereas raising the line high enough to capture looser pathways would inadvertently fuse distinct nested sub-modules elsewhere in a 15,000-gene tree.

**Dynamic tree cut** solves this limitation by inspecting the local branch shape—evaluating branch length, gap heights between successive merges, and minimum module size—rather than applying one global height threshold ([Langfelder et al. 2008, Bioinformatics](https://doi.org/10.1093/bioinformatics/btm563)). In hybrid mode, it first detects tightly shaped core branches and then assigns remaining peripheral genes to their closest compatible module if they pass a dissimilarity threshold, leaving genuine noise genes such as G8 unassigned (conventionally labeled the grey module in WGCNA).

---

## Eigenvalues and Eigenvectors From First Principles

Once Dynamic Tree Cut groups hundreds of co-expressed genes into a module, how can we summarize the entire module with a single number per donor without losing its dominant biological signal? In WGCNA, that summary profile is the module eigengene, built directly from eigenvalues, eigenvectors, and singular value decomposition. Before defining the module eigengene, we build those linear-algebra tools from the ground up.

Picture a square matrix A as a geometric machine that grabs every arrow (vector) drawn from the origin and stretches, shrinks, or rotates it into a new arrow A v. Apply that machine to almost any vector and the output arrow points in a different direction from the input arrow. Yet for a symmetric matrix such as a gene correlation or **covariance** matrix, a special set of mutually perpendicular directions stays on its own lines: feeding one of those special directions into the machine produces an arrow along the exact same line, rescaled by a single number.

That geometric property defines the eigen-equation A v = λ v. Any nonzero vector v that A maps onto its own line is an **eigenvector** of A, and the scalar stretch factor λ multiplying it is its corresponding **eigenvalue** (Chapter 7). A negative λ would reverse the arrow along that line, but the eigenvalues of a correlation or covariance matrix are never negative.

A two-gene correlation matrix lets us check A v = λ v by hand with zero mystery. Suppose two standardized genes (each centered to mean zero and variance one across donors) have correlation r = 0.80, giving the 2 × 2 correlation matrix R with entries 1 on the diagonal and 0.80 off the diagonal. First feed in a generic axis vector e₁ = (1, 0): multiplying gives R e₁ = (1.0, 0.8), which swings upward by 38.7 degrees—so e₁ is not an eigenvector (**Figure 15-4a**). Now feed in the 45-degree diagonal unit vector v₁ = (1/√2, 1/√2), where both genes rise together equally:

R v₁ = ((1 + 0.8)/√2, (0.8 + 1)/√2) = 1.8 × v₁.

The direction never rotates at all, and its length stretches by exact eigenvalue λ₁ = 1.8. Next feed in the perpendicular direction v₂ = (−1/√2, 1/√2), where the two genes move in opposite directions:

R v₂ = ((−1 + 0.8)/√2, (−0.8 + 1)/√2) = 0.2 × v₂.

Again the direction stays fixed, shrinking by exact eigenvalue λ₂ = 0.2. Look at the sum of the two eigenvalues: λ₁ + λ₂ = 1.8 + 0.2 = 2.0, which equals the sum of the diagonal variances of the two standardized genes. Because eigenvectors of a symmetric correlation matrix are perpendicular (orthogonal), they partition the dataset's total variation into non-overlapping pieces: λ₁ = 1.8 captures 1.8 / 2.0 = 90% of total variance along the shared co-expression axis, while λ₂ = 0.2 captures the remaining 10% of discordant gene-specific noise.

![Unit circle transformed by two-gene correlation matrix showing eigenvalues 1.8 and 0.2, Module 1 eigenvalue spectrum, and standardized donor profiles with aligned versus unflipped module eigengene](../assets/figures/ch15_fig04_eigenvalues_svd.png)

**Figure 15-4. Eigenvalues measure exact variance along orthogonal co-expression axes and connect directly to singular value decomposition.** (a) Multiplying the unit circle (dashed) by correlation matrix R with r = 0.80 stretches it into an ellipse: generic vector e₁ rotates to R e₁, whereas eigenvectors v₁ and v₂ stay on their rays scaled by λ₁ = 1.8 (90% variance) and λ₂ = 0.2 (10% variance). (b) Across the four standardized genes of Module 1, the leading eigenvalue λ₁ = 3.31 captures 82.7% of total variance (Σλ = 4.00). (c) Overlaying standardized gene tracks (thin lines) across donors S1–S8 shows how sign alignment flips raw SVD output (dashed amber) onto the consensus module eigengene ME₁ (solid marine).

The exact same geometry scales seamlessly from two genes to a module containing p genes measured across n donors. Let Z be the p × n standardized module expression matrix, where every gene row has mean 0 and variance 1 across the n donors. Its **singular value decomposition** (SVD, Chapter 7) factors Z into Z = U D Vᵀ, where the columns of U hold perpendicular gene weights (loadings), the diagonal matrix D holds nonnegative singular values d₁ ≥ d₂ ≥ … ≥ 0, and the columns of V hold perpendicular donor profiles. Multiplying Z by its transpose gives the gene-by-gene correlation matrix R = Z Zᵀ / (n − 1) = U (D² / (n − 1)) Uᵀ. Therefore, the columns of U are the exact eigenvectors of the gene correlation matrix, every squared singular value divided by (n − 1) gives the exact eigenvalue λ_k = d_k² / (n − 1) of axis k, and the first right singular vector v₁ in V is the sample-by-sample coordinate vector capturing the largest possible fraction λ₁ / Σ λ_j of the module's total variance.

Applying SVD to the 4 × 8 standardized expression matrix of Module 1 (G1–G4 across donors S1–S8 in **Table 15-1**) yields singular values d = (4.811, 2.141, 0.499, 0.163). Squaring and dividing by n − 1 = 7 gives exact eigenvalues λ = (3.306, 0.655, 0.036, 0.004), summing to exactly 4.000—one unit of variance per standardized gene (**Figure 15-4b**). The first axis alone captures 3.306 / 4.000 = 82.65% of all variation across the four genes, while PC2 captures 16.36% (driven largely by peripheral gene G4's spike in donor S6) and the remaining two axes account for less than 1% combined.

### Biological and Statistical Meaning of the Module Eigengene

With SVD in hand, we can define the central summary statistic of WGCNA precisely. For a gene module q whose standardized expression matrix across n samples is Z⁽q⁾, the **module eigengene** (ME) is the first principal component—specifically, the first right singular vector v₁ of Z⁽q⁾—with its sign oriented to correlate positively with the module's average standardized expression ([Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)).

Why is sign alignment mandatory? Notice from A v = λ v that if v is an eigenvector with eigenvalue λ, then −v satisfies A(−v) = λ(−v) with the exact same eigenvalue and variance share. Numerical SVD routines return either +v₁ or −v₁ arbitrarily depending on machine precision and solver convention. In our Module 1 calculation from **Table 15-1**, raw SVD returns a vector correlated at −0.998 with the mean standardized expression of G1–G4, peaking in the low-expression case donors S5–S8 rather than the high-expression controls S1–S4 (**Figure 15-4c**). WGCNA's moduleEigengenes routine computes the sample-wise mean of standardized module expression and checks cor(averExpr, PC1); whenever that correlation is negative, it multiplies PC1 by −1. After that flip, our aligned ME₁ runs from +0.519 in donor S1 down to −0.544 in donor S8, correlating at +0.998 with average standardized expression so that higher ME₁ unambiguously means higher representative Module 1 expression.

<iframe src="../assets/animations/ch15-eigengene-consensus.html" title="How a module eigengene extracts consensus activity and aligns its sign" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation showing singular value decomposition extracting PC1 (82.7% variance) across four standardized Module 1 genes and flipping its sign to match average module expression](../assets/animations/ch15-eigengene-consensus.png)

</iframe>

Singular value decomposition extracts the first principal axis across the four standardized genes of Module 1, capturing 82.7% of the module's total variance (λ₁ = 3.31 of 4.00). Because an eigenvector's sign is arbitrary, the raw PC1 starts anticorrelated with average expression (r = −0.998) until WGCNA flips its sign so high ME₁ values represent higher representative module expression across the eight donors.

A module eigengene carries a dual biological and statistical meaning that explains why it is more informative than a simple unweighted average across genes:

- Biologically, the module eigengene summarizes the representative expression profile of a coordinated gene module across patients, tissues, or developmental stages, rather than directly measuring biochemical pathway activity. In autism cerebral cortex, the neuronal/synaptic module eigengene declined systematically in cases relative to controls while the microglial/immune module eigengene rose ([Voineagu et al. 2011, Nature](https://doi.org/10.1038/nature10110)). Across human brain development, co-expression module eigengenes mapped onto specific mid-fetal cortical laminae enriched for autism-associated risk genes ([Willsey et al. 2013, Cell](https://doi.org/10.1016/j.cell.2013.10.020)). In 135 mouse livers, individual hepatic module eigengenes tracked continuous body weight across animals ([Ghazalpour et al. 2006, PLOS Genetics](https://doi.org/10.1371/journal.pgen.0020130)).
- Statistically, whenever the leading singular value is distinct, the sign-aligned module eigengene is the unique unit-norm sample profile that maximizes captured variance (λ₁ / Σ λ_j = 82.7% for Module 1 and 96.6% for Module 2 in **Table 15-1**) and minimizes rank-one squared reconstruction error across the standardized module matrix. Unlike an equal-weight mean—which gives noisy peripheral gene G4 the exact same vote as tight hub G1—SVD weights each gene in proportion to its loading in u₁. In this module G4 has the smallest loading (0.376, against 0.519 to 0.544 for the other genes), so its spike in donor S6 moves the eigengene less than the equal-weight mean (note how ME₁ stays smooth at −0.220 in S6 while raw mean Z bumps upward). This result does not make SVD robust to outliers in general: an extreme value shared by several genes can itself define PC1.

Inspecting the proportion of variance explained λ₁ / Σ λ_j serves as an immediate module quality check. When a module is genuinely cohesive, PC1 typically explains 50%–85% of total standardized variance; if PC1 explains only 20%–25%, the module likely merges two distinct sub-programs or retains substantial background noise and should be re-examined before interpreting its eigengene as one biological process.

---

## Hub Genes, Module Membership, and Trait Correlations

Compressing each module into one eigengene unlocks two powerful downstream analyses: prioritizing central hub genes inside each module and linking modules to external clinical or physiological traits while avoiding thousands of redundant gene-level tests.

Discrete cluster labels tell us only whether a gene was assigned to Module 1 or Module 2, treating core gene G1 and noisy peripheral member G4 identically. **Module membership** replaces binary membership with a continuous fuzzy score defined as the correlation between gene i's expression profile and a module's eigengene: kME_i(q) = cor(x_i, ME_q) ([Langfelder & Horvath 2008, BMC Bioinformatics](https://doi.org/10.1186/1471-2105-9-559)). A gene with kME near +1 moves in tight synchrony with the module consensus and occupies the core of the module (an intramodular hub gene); a gene with kME near 0 is unrelated to that module; and a gene with kME near −1 moves in direct opposition to that module.

To connect individual genes to an external sample trait y—such as clinical severity, body weight, or treatment response—WGCNA defines **gene significance** as the correlation between gene i and the trait: GS_i = cor(x_i, y) (or an analogous regression z-statistic or −log₁₀ p-value). **Table 15-2** collects signed connectivity k_i, mean intramodular TOM within M1, module membership with respect to both eigengenes, and gene significance against severity y for all eight genes in **Table 15-1**.

**Table 15-2. Network connectivity, topological overlap, module membership, and trait significance for all eight simulated genes.**

| Gene | Signed module | Connectivity k | Mean TOM in M1 | kME (M1) | kME (M2) | Gene significance GS |
|---|---|---:|---:|---:|---:|---:|
| G1 | M1 | 2.058 | 0.692 | 0.988 | −0.987 | −0.998 |
| G2 | M1 | 2.107 | 0.706 | 0.986 | −0.982 | −0.979 |
| G3 | M1 | 1.876 | 0.690 | 0.943 | −0.947 | −0.926 |
| G4 | M1 | 0.849 | 0.372 | 0.683 | −0.537 | −0.619 |
| G5 | M2 | 1.886 | 0.003 | −0.975 | 0.992 | 0.994 |
| G6 | M2 | 1.878 | 0.004 | −0.937 | 0.986 | 0.967 |
| G7 | M2 | 1.710 | 0.003 | −0.944 | 0.970 | 0.950 |
| G8 | Unassigned | 0.528 | 0.060 | −0.217 | 0.385 | 0.318 |

Plotting kME(M1) against absolute gene significance |GS| reveals a striking diagnostic pattern (**Figure 15-5a**). Within Module 1, intramodular hub genes G1 (kME = 0.988, |GS| = 0.998) and G2 (0.986, 0.979) sit at the upper right corner, whereas peripheral gene G4 (0.683, 0.619) drops cleanly along a tight linear trend (cor(kME, |GS|) = 0.999 across M1). When a module's central hubs are simultaneously its most trait-associated genes, the trait tracks the entire coordinated module rather than a handful of isolated peripheral transcripts.

![Module membership kME versus absolute gene significance identifying Module 1 hubs paired with opposing ME1 and ME2 trajectories against donor severity](../assets/figures/ch15_fig05_kme_traits_metacells.png)

**Figure 15-5. Module membership pinpoints intramodular hubs while eigengenes compress pathway–trait associations to the donor level.** (a) Across the eight genes from **Table 15-2**, absolute gene significance |GS| rises tightly with Module 1 membership kME (dashed trend across G1–G4), placing hubs G1 and G2 at the upper right and opposing M2 hubs G5–G7 at the upper left while unassigned G8 sits near the bottom. (b) Correlating module eigengenes directly with clinical severity y across the eight independent donors yields r = −0.983 for ME₁ (marine) and r = +0.987 for ME₂ (amber).

Testing module eigengenes directly against clinical traits also brings a major statistical advantage. Instead of running 20,000 correlated gene-by-trait hypothesis tests and paying a steep multiple-testing penalty, correlating 10 to 25 module eigengenes with each phenotype restricts the primary screen to a compact set of largely distinct biological axes (**Figure 15-5b**), here yielding cor(ME₁, y) = −0.983 (p = 1.0 × 10⁻⁵) and cor(ME₂, y) = +0.987 (p = 5.4 × 10⁻⁶) across the eight donors. Equally important, correlating ME₁ and ME₂ against recorded technical covariates (such as RNA integrity, postmortem interval, or extraction batch) and biological covariates (such as sex) immediately exposes whether a prominent co-expression module actually tracks a technical batch artifact or another covariate rather than disease biology (Chapter 2).

### Eigengene Networks and Module Preservation

Modules do not operate as isolated islands inside a cell; coordinated transcriptional programs frequently activate or repress one another across physiological states. Treating each module eigengene ME_q itself as a single meta-node lets us compute pairwise eigengene correlations cor(ME_p, ME_q) and assemble an **eigengene network** that maps higher-order relationships among modules ([Langfelder & Horvath 2007, BMC Systems Biology](https://doi.org/10.1186/1752-0509-1-54)).

In our eight-donor cortex example, the eigengene network captures the antagonistic relationship between the two signed pathways immediately: cor(ME₁, ME₂) = −0.969. In a full transcriptome containing fifteen modules, clustering the eigengene dissimilarity matrix 1 − cor(ME_p, ME_q) builds a meta-dendrogram of pathway families, revealing whether two small closely related modules (say with eigengene correlation above 0.80, WGCNA's typical mergeCutHeight threshold of 0.20–0.25) actually reflect fragments of one larger pathway that should be merged, while keeping negatively correlated pathways such as neuronal M1 and glial M2 strictly apart.

A recurring practical question is whether a module discovered in one cohort—or under one gene-filtering threshold—is genuinely reproducible in an independent dataset. Upstream preprocessing matters substantially: in the classic mouse liver dataset, changing how many variable genes were retained prior to network construction altered the exact number and boundaries of detected modules ([Ghazalpour et al. 2006, PLOS Genetics](https://doi.org/10.1371/journal.pgen.0020130)). Even more subtly, two cohorts can assign slightly different Dynamic Tree Cut boundaries to the same underlying biological pathway, making raw gene-list overlap look weaker than the true structural similarity.

Rather than relying on cross-tabulation of discrete module labels alone, WGCNA evaluates **module preservation** directly on the continuous expression matrix of a test dataset ([Langfelder et al. 2011, PLOS Computational Biology](https://doi.org/10.1371/journal.pcbi.1001057)). Permutation-based preservation metrics test two complementary aspects of network structure: whether the genes belonging to reference module q remain tightly connected to one another in the test cohort (density preservation, including whether their test-cohort module eigengene still explains a high fraction of variance), and whether the internal hub-and-periphery ranking of kME values persists in the test cohort (connectivity preservation). Combining standardized density and connectivity permutation z-scores into a composite preservation statistic separates genuinely reproducible modules from weak or cohort-specific noise partitions. As rough guidelines, Z_summary > 10 gives strong evidence of preservation, values from 2 to 10 give weak to moderate evidence, and Z_summary < 2 gives no evidence ([Langfelder et al. 2011, PLOS Computational Biology](https://doi.org/10.1371/journal.pcbi.1001057)). These checks guard against over-interpreting unstable clusters as disease-specific network rewiring.

### Single-Cell Co-Expression and Donor-Replication Limits

WGCNA was originally built for bulk tissue samples containing continuous, deeply sequenced expression measurements across dozens to hundreds of independent donors. Applying Pearson or biweight midcorrelation directly to a raw single-cell RNA sequencing count matrix runs into extreme dropout sparsity: when 80%–95% of entries for a moderately expressed gene are zero, pairwise correlations shrink toward zero and become dominated by library-size differences rather than true gene-to-gene co-expression.

High-dimensional WGCNA (hdWGCNA) adapts the co-expression framework to single-cell datasets by introducing an intermediate aggregation layer called a **metacell** ([Morabito et al. 2023, Cell Reports Methods](https://doi.org/10.1016/j.crmeth.2023.100498)). Within each annotated cell type and biological sample, hdWGCNA identifies local neighborhoods of k nearest cells (commonly k = 25 to 50) in reduced PCA or Harmony space and aggregates each gene's counts across those cells, by sum or by average, into denoised metacell expression profiles. Soft-threshold power selection, signed TOM computation, and Dynamic Tree Cut are performed on the dense metacell matrix to define cell-type-specific co-expression modules; module eigengenes are then computed for individual cells from the single-cell expression matrix of each module, optionally corrected for batch effects with Harmony, to visualize representative module expression across tissues or trajectories (Chapter 19).

Two critical interpretive boundaries apply to both bulk WGCNA and single-cell hdWGCNA. The first is the unit of biological replication. In single-cell studies, profiling 20,000 neurons from four disease donors and four control donors still provides only eight independent donors, not 20,000 independent replicates. Correlating cell-level or metacell-level module eigengenes directly with a donor-level diagnosis treats hundreds of correlated cells from the same brain as independent samples, inflating test statistics dramatically (pseudoreplication, Chapter 2). Valid donor-level trait testing aggregates module eigengenes to one summary per donor (or fits a mixed-effects model with donor random intercepts) so statistical inference reflects true donor sample size.

The second boundary separates co-expression from both tissue composition and causal regulation. In bulk tissue WGCNA, a strong negative correlation between a "neuronal" module eigengene and a "microglial" module eigengene across cortical biopsies may reflect genuine transcriptional reprogramming inside living neurons, a shift in the relative fraction of neurons versus microglia in the dissected tissue block, or both together. Likewise, high module membership kME and high gene significance GS identify a central hub gene whose expression tracks a phenotype, but correlation across samples cannot distinguish an upstream transcriptional regulator from a downstream responder sharing the same cellular state. Confirming whether a co-expression hub truly drives a pathway requires orthogonal causal evidence—such as genetic perturbation, regulatory motif binding paired with functional validation, or longitudinal intervention—rather than network topology alone.
