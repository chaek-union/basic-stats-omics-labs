# Chapter 19. Single-Cell Lineage and Trajectory Inference

A tissue biopsy collected at a single moment often contains progenitor cells, intermediate cells mid-transition, and mature cells occupying distinct fates. Bulk RNA sequencing averages those subpopulations together, hiding rapid molecular switches behind nearly flat collection-day means. In primary human myoblasts differentiating in culture, single-cell transcriptomes revealed that inactivation of the transcriptional repressor ID1 systematically preceded activation of the differentiation regulator MYOG, even though cells harvested on the same day spanned both states and blurred the order in bulk averages ([Trapnell et al. 2014, Nature Biotechnology](https://doi.org/10.1038/nbt.2859)).

Because cells inside a developing tissue progress at different speeds, a single experimental snapshot acts like a photograph of runners spread along a marathon course. Some cells have just left the starting line, others are approaching a fork in the road, and still others have already reached separate finish lines. **Trajectory inference** uses similarities among individual transcriptomes to reconstruct that underlying continuum of developmental states and order each cell by its inferred progress rather than by collection time alone.

Standard **unsupervised clustering** (Chapter 20) partitions cells into discrete groups with hard boundaries. That partition works well when cell types are well separated, such as circulating T cells and B cells, but imposes artificial walls when cells glide smoothly across a continuous differentiation program (**Figure 19-1**). Chopping a smooth transition into adjacent clusters treats cells sitting just across a boundary as belonging to different categories while lumping early and late cells inside the same cluster together.

![Single-cell ID1 and MYOG switching against bulk means paired with a twelve-cell branching developmental continuum](../assets/figures/ch19_fig01_asynchronous_continuum.png)

**Figure 19-1. Asynchronous differentiation turns one static tissue snapshot into a continuous developmental path.** (a) Across simulated developmental progress in one snapshot, ID1 declines before MYOG rises, leaving a clear switch lag that disappears in the horizontal dashed bulk means. (b) Twelve simulated single cells span progenitor stem cluster P, transition cluster T, and two diverging branches A and B in reduced expression coordinates; dashed lines indicate how discrete clustering chops a smooth continuum.

To trace how trajectory methods work and where they disagree, the rest of this chapter reuses the twelve simulated single cells plotted in **Figure 19-1b** and listed in **Table 19-1**. Three progenitor cells (P1, P2, P3) progress through three transition cells (T1, T2, T3), where the lineage forks into three cells along Lineage A (A1, A2, A3) and three cells along Lineage B (B1, B2, B3). Each cell has two reduced expression coordinates (PC1 and PC2) obtained after normalization, selection of highly variable genes, and **principal component analysis** (Chapter 7).

**Table 19-1. Twelve simulated single cells trace a curved bifurcation in reduced expression space.**

| Cell | Cluster | PC1 | PC2 | Euclidean distance from P1 | Manifold arc length |
|---|---|---|---|---:|---:|
| P1 | P | 0.0 | 0.00 | 0.00 | 0.00 |
| P2 | P | 0.9 | 0.25 | 0.93 | 0.93 |
| P3 | P | 1.8 | 0.20 | 1.81 | 1.84 |
| T1 | T | 2.6 | 1.00 | 2.79 | 2.97 |
| T2 | T | 3.1 | 1.75 | 3.56 | 3.87 |
| T3 | T | 3.2 | 2.55 | 4.09 | 4.67 |
| A1 | A | 2.6 | 3.10 | 4.05 | 5.49 |
| A2 | A | 1.7 | 3.35 | 3.76 | 6.42 |
| A3 | A | 0.7 | 2.95 | 3.03 | 7.50 |
| B1 | B | 4.2 | 2.25 | 4.77 | 5.72 |
| B2 | B | 5.1 | 1.35 | 5.28 | 6.99 |
| B3 | B | 5.6 | 0.25 | 5.61 | 8.20 |

Notice the geometry built into **Table 19-1**. Along Lineage A, mature cells fold back above the progenitor stem, creating an empty gap between P and A. Every trajectory algorithm examined in the following sections faces the same core challenge: measuring progress along the populated ribbon of cells without jumping straight across empty expression space.

---

## Why Straight Distances Cut Across Developmental Paths

A single-cell RNA sequencing count matrix begins with thousands of genes per cell, most of which stay silent or fluctuate with technical sampling noise. Preprocessing normalizes counts for capture depth, applies a variance-stabilizing log transformation, retains highly variable genes whose fluctuations reflect biological state transitions, and compresses those genes into a handful of top principal components. Even inside that lower-dimensional space, developing cells rarely travel along a straight line. Sequential waves of transcription factors turn genes on and off in staggered cascades, bending cell states along curved ribbons and branching sheets.

A **developmental manifold** is the lower-dimensional curved surface inside expression space along which real cells actually reside. Think of a curved mountain trail wrapping around a steep valley. Two hikers standing on opposite walls of the valley may be separated by only a short straight line through empty air, yet walking from one to the other requires hours along the trail. In expression space, straight-line **Euclidean distance** measures the chord through empty air rather than the biological path cells actually traverse.

**Table 19-1** illustrates this shortcut numerically. Starting at root progenitor P1 at (0.0, 0.00), the straight-line Euclidean distance to intermediate bifurcation cell T3 at (3.2, 2.55) is √(3.2² + 2.55²) = 4.09 units. Yet the straight-line distance from P1 to mature terminal cell A3 at (0.7, 2.95) is only √(0.7² + 2.95²) = 3.03 units. Any ordering rule based on raw Euclidean distance from the root therefore places the fully differentiated cell A3 ahead of the transition state T3.

To stay inside the populated manifold, trajectory methods build a **k-nearest neighbors** (kNN) graph linking each cell only to its k closest transcriptional neighbors (Chapter 20). Across short local steps, a curved ribbon is nearly flat, so Euclidean distance between immediate neighbors accurately approximates local biological change. Linking those local hops end to end prevents jumps across unpopulated gaps: in our twelve-cell example with a symmetric k = 2 neighborhood graph, every edge follows the true developmental ribbon, and summing edge lengths from P1 gives a manifold arc length of 4.67 at T3 and 7.50 at A3.

<iframe src="../assets/animations/ch19-manifold-shortcut.html" title="Why straight-line distance misorders a curved lineage" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel comparison of straight-line Euclidean chords against cumulative kNN manifold arc length across the twelve cells of a curved developmental bifurcation](../assets/animations/ch19-manifold-shortcut.png)

</iframe>

The developmental lineage curves back above the progenitor cluster, so straight-line Euclidean distance jumps across empty expression space and places mature cell A3 (3.03) closer to root P1 than intermediate cell T3 (4.09). Stepping along local k-nearest-neighbor edges measures manifold arc length and restores the true progression from P1 through T3 (4.67) to A3 (7.50).

Neighborhood size k introduces an unavoidable trade-off. Too small a value of k fragments sparse transitional regions into disconnected islands, breaking a continuous lineage in two. Too large a value of k reaches across the empty valley between P and A, inserting a spurious shortcut edge that collapses the manifold back toward straight-line Euclidean distance. Inspecting the neighborhood graph before fitting a trajectory verifies that bridges connect genuinely transitional cells rather than distant mature states.

### Ordering Cells With Pseudotime and Minimum Spanning Trees

Once a local graph preserves manifold geometry, each cell needs a continuous numerical coordinate summarizing how far it has progressed from the starting state. Imagine sorting undated photographs of hikers taken along one mountain trail by measuring their distance along the path from the trailhead. That distance orders the photographs sequentially even though it does not record how many minutes each hiker walked. **Pseudotime** plays the same role for single cells: it is a quantitative ordering coordinate inferred from transcriptional progression along a developmental manifold rather than chronological wall-clock time. Two cells separated by equal pseudotime intervals may have spent very different numbers of hours transitioning if cells pause in metastable states and accelerate rapidly across unstable intermediates.

The earliest single-cell trajectory algorithm, Monocle, combined independent component analysis (ICA) with a cell-level **minimum spanning tree** (MST) ([Trapnell et al. 2014, Nature Biotechnology](https://doi.org/10.1038/nbt.2859)). A spanning tree of a weighted graph is a subset of edges that connects every node without forming any closed loops; the minimum spanning tree is the spanning tree with the smallest possible total edge length. Connecting all single cells by an MST forces the shortest possible acyclic backbone through the cloud of cells, and measuring distance along the longest path (the diameter) or from a designated root cell yields each cell's pseudotime.

On our clean twelve-cell dataset, the cell-level MST connects P1–P2–P3–T1–T2–T3, then branches at T3 into A1–A2–A3 and B1–B2–B3, exactly matching the manifold arc lengths in **Table 19-1** and reversing the Euclidean inversion at A3 (**Figure 19-2**).

![Curved manifold Euclidean shortcut versus kNN path paired with normalized Euclidean, arc-length, and diffusion pseudotime orderings across all twelve cells](../assets/figures/ch19_fig02_pseudotime_dpt.png)

**Figure 19-2. Local manifold steps and diffusion random walks remove the Euclidean ordering inversion.** (a) In the twelve-cell PC1–PC2 map, the dashed Euclidean chord from P1 to A3 (3.03) is shorter than the dotted chord to T3 (4.09), whereas the solid k-nearest-neighbor path traces 7.50 units along the populated manifold. (b) Normalized progress from P1 along Lineage A and Lineage B shows straight-line Euclidean distance dropping backward from T3 to A3, while manifold arc length and density-normalized diffusion pseudotime (DPT) increase monotonically along both branches.

A single-cell MST is transparent, yet connecting individual noisy cells directly makes the backbone brittle. When hundreds or thousands of cells contain technical dropout and biological jitter, removing or resampling a few cells near a branch point can rewire shortest edges, sprout spurious side twigs, or shift the inferred bifurcation point ([Street et al. 2018, BMC Genomics](https://doi.org/10.1186/s12864-018-4772-0)). Two major strategies emerged to stabilize trajectory ordering against single-cell noise: averaging over random walks of every length across the neighborhood graph, and replacing cell-level trees with cluster-level trees smoothed by continuous curves.

### Averaging Random Walks in Diffusion Pseudotime

Rather than committing to a single shortest path through a noisy cloud of cells, a trajectory can be measured by asking how easily a random walker travels from one cell to another across all possible multi-step paths. Picture dropping ink into a winding stream filled with pebbles. The dye cannot jump across dry land between bends of the stream; instead it spreads along every interconnected channel, smoothing out local eddies and dead ends. **Diffusion pseudotime** (DPT) turns that physical intuition into a multiscale distance metric on the single-cell neighborhood graph ([Haghverdi et al. 2016, Nature Methods](https://doi.org/10.1038/nmeth.3971)).

Constructing a Markov random walk begins with pairwise local affinities W_ij between neighboring cells i and j, commonly using a Gaussian kernel W_ij = exp(−d_ij² / (2σ²)) restricted to the k-nearest-neighbor graph with W_ii = 0. To prevent densely sampled clusters from trapping the walker solely because they contain more cells, density normalization divides each affinity by the product of the endpoint degrees before normalizing each row to sum to one. The resulting row-stochastic transition matrix T holds the probability T_ij of hopping from cell i to cell j in one step. Raising T to power m gives Tᵐ, whose entry (Tᵐ)_ij is the total probability of moving from cell i to cell j across all paths of length m.

As the number of steps m grows large, the random walk forgets its starting cell and converges to the stationary distribution π, represented by the rank-one equilibrium matrix 1 πᵀ. Subtracting that equilibrium baseline and summing over every walk length m = 1, 2, 3, … yields the accumulated multi-scale transition matrix M = Σ (Tᵐ − 1 πᵀ) = (I − (T − 1 πᵀ))⁻¹ − I. In spectral form, if T has eigenvalues 1 = λ₁ > λ₂ ≥ … ≥ λ_n, each non-trivial diffusion component k receives weight λ_k / (1 − λ_k), emphasizing slow, large-scale developmental modes with λ_k near 1 while dampening fast local noise modes with small λ_k.

The DPT distance between root cell x and any cell y is the stationary-weighted L2 distance between their rows in M, measuring how differently random walks starting from x and y explore the entire manifold across all timescales simultaneously. Applying density-normalized DPT with σ = 1.0 to our twelve-cell symmetric k = 2 graph yields top eigenvalues 1.000, 0.958, 0.931, 0.695, and 0.303. Normalizing DPT by its maximum produces strictly monotonic progression along both branches: from 0.000 at P1 through 0.034 (P2), 0.098 (P3), 0.298 (T1), 0.529 (T2), and 0.727 (T3), rising to 0.918, 0.992, and 1.000 along Lineage A and 0.736, 0.840, and 0.852 along Lineage B (**Figure 19-2b**).

Because DPT averages across all multi-step paths rather than relying on one shortest-path tree, it remains stable when individual cells are perturbed or subsampled. In mouse early hematopoiesis, DPT cleanly ordered mesodermal precursors into diverging erythroid and endothelial branches and identified the branching transition window without forcing a rigid cluster hierarchy ([Haghverdi et al. 2016, Nature Methods](https://doi.org/10.1038/nmeth.3971)). Yet DPT still requires choosing a root cell to orient time and does not by itself fit parametric curves through separate lineages.

---

## Fitting Smooth Branching Lineages With Slingshot

A complementary way to suppress single-cell jitter is to infer global branching structure at the level of cell clusters first and smooth that skeleton back into continuous cell-level curves afterward. Slingshot implements this two-stage architecture ([Street et al. 2018, BMC Genomics](https://doi.org/10.1186/s12864-018-4772-0)). Because clusters average over many cells, a cluster-level minimum spanning tree is dramatically more reproducible under bootstrap resampling than a tree drawn through individual cells.

In Stage 1, Slingshot computes each cluster's **centroid** μ_k and within-cluster **covariance** matrix Σ_k in reduced expression space. Rather than measuring Euclidean distance between centroids, Slingshot scales the centroid difference by the combined cluster spread using a covariance-scaled **Mahalanobis distance**: d(C₁, C₂) = √((μ₁ − μ₂)ᵀ (Σ₁ + Σ₂)⁻¹ (μ₁ − μ₂)). Intuitively, Mahalanobis distance measures separation in units of cluster width along the direction connecting the two centroids. Moving along the long axis of an elongated developmental cluster covers many coordinates per standard deviation and counts as a small step, whereas jumping perpendicular to the cluster across an unpopulated gap crosses many standard deviations and incurs a steep penalty. When any cluster contains too few cells to invert a full p × p covariance matrix (specifically when the smallest cluster size is at most the number of reduced dimensions p), Slingshot automatically falls back to diagonal covariance scaling using only the per-axis variances.

Our twelve-cell dataset shows why covariance scaling protects developmental topology (**Figure 19-3a**). Each of the four clusters contains three non-collinear cells in two dimensions (n = 3 > p = 2), permitting full 2 × 2 covariance inversion. In raw Euclidean distance, centroids P and A sit only 3.08 units apart—barely farther than P and T at 2.62 units. Because clusters P and A are stretched horizontally along PC1 while narrow vertically along PC2, crossing the empty vertical gap between them yields a Mahalanobis distance of 14.19, more than five times the P–T distance of 2.50. The resulting cluster MST cleanly joins P–T (2.50), T–A (2.71), and T–B (2.73), defining two ordered cluster lineages from root P: P → T → A and P → T → B.

![Cluster covariance ellipses and Mahalanobis MST paired with unshrunk versus cosine-shrunk simultaneous principal curves](../assets/figures/ch19_fig03_slingshot_curves.png)

**Figure 19-3. Slingshot combines a covariance-scaled cluster tree with simultaneous cosine-shrunk principal curves.** (a) Dashed ellipses depict cluster spread around each centroid (diamonds); horizontal elongation of P and A inflates their cross-gap Mahalanobis distance to 14.2, locking the cluster minimum spanning tree onto P–T–A and P–T–B. (b) Independent lineage smoothers (dashed) separate along the shared progenitor stem, whereas cosine-shrunk simultaneous principal curves (solid) stay unified along P–T before diverging cleanly into Lineage A and Lineage B.

In Stage 2, Slingshot converts each piecewise-linear cluster lineage into a smooth **principal curve**, a one-dimensional curved ridge passing through the middle of a multidimensional point cloud so that each point's orthogonal projection onto the curve minimizes squared distance. Fitting each lineage's principal curve independently creates an artifact: mature cells in A pull the Lineage A curve upward even inside the shared progenitor stem P–T, while mature cells in B pull the Lineage B curve downward. In our twelve-cell example, independent smoothers open a gap of 0.50 coordinate units across the shared stem.

Slingshot eliminates premature splitting through iterative simultaneous fitting with **shrinkage** toward a shared consensus stem. Along the shared segment, each curve s_orig,j(λ) is pulled toward the average curve s_avg,j(λ) via the convex combination s_shrunk,j(λ) = w(λ) s_avg,j(λ) + (1 − w(λ)) s_orig,j(λ), where the default cosine kernel w(λ) equals 1 over the shared progenitor trunk and tapers smoothly to 0 past the bifurcation point. Projecting every cell orthogonally onto each converged curve yields smooth, lineage-specific arc-length pseudotimes together with soft lineage weights indicating how strongly each cell belongs to each branch.

<iframe src="../assets/animations/ch19-slingshot-shrinkage.html" title="How Slingshot aligns shared stems across branching lineages" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation of Slingshot Stage 1 cluster minimum spanning tree construction and Stage 2 cosine shrinkage merging two principal curves on the shared progenitor stem](../assets/animations/ch19-slingshot-shrinkage.png)

</iframe>

Slingshot first connects the four cluster centroids into a branching tree using covariance-scaled distances, then fits smooth principal curves to Lineage A and Lineage B. Without shrinkage, the two curves pull apart prematurely across the shared progenitor stem; applying cosine shrinkage draws both curves onto their consensus average along the stem while leaving the distal branches free to diverge.

Like DPT, Slingshot treats the global cluster tree as a point estimate conditioned on the input clustering and root choice. If an upstream clustering splits one transient state too coarsely or merges two distinct branches, the downstream curves inherit that choice without reporting uncertainty over alternative topologies ([Street et al. 2018, BMC Genomics](https://doi.org/10.1186/s12864-018-4772-0)).

### Graph Abstraction and Absorbing Fate Probabilities

Tree-based models such as minimum spanning trees assume that developmental trajectories never loop back, converge, or contain disconnected cell lineages. Real tissues frequently violate strict tree structure: an atlas of a whole organ mixes unrelated immune, endothelial, and epithelial lineages alongside cycling progenitors whose cell-cycle gene expression forms a closed loop. Partition-based graph abstraction (PAGA) reconciles discrete clusters with arbitrary continuous topologies by quantifying statistical connectivity directly from the single-cell k-nearest-neighbor graph ([Wolf et al. 2019, Genome Biology](https://doi.org/10.1186/s13059-019-1663-x)).

For every pair of clusters, PAGA counts how many kNN edges cross between them and compares that count against the number expected under a random-graph null model matching the cluster sizes and node degrees. Pairs linked by far more inter-cluster edges than expected by chance receive high connectivity scores and thick edges in the abstracted graph, whereas unrelated cell populations remain disconnected rather than being forced into one spanning tree. In our twelve-cell example using a symmetric k = 3 neighborhood graph, exactly three edges cross between P and T, four cross between T and A, and four cross between T and B, while zero edges cross between P and A, P and B, or A and B—recovering the exact bifurcation without presupposing a tree.

Even when the branching topology is known, cells approaching a bifurcation do not switch instantaneously from uncommitted progenitor to fully committed fate. Palantir models fate commitment as a continuous probabilistic process using an **absorbing Markov chain** built over the single-cell neighborhood graph ([Setty et al. 2019, Nature Biotechnology](https://doi.org/10.1038/s41587-019-0068-4)). An absorbing state is a terminal state from which a random walker can never leave (transition probability 1 to itself and 0 elsewhere). Partitioning the transition matrix T into transient-to-transient moves Q and transient-to-absorbing moves R lets us compute the fundamental matrix N = (I − Q)⁻¹, whose entries record expected visit counts among transient states before absorption. Multiplying B = N R gives exact branch fate probabilities (p_A, p_B) for every cell—the chance that a random walk launched from that cell terminates in Fate A versus Fate B.

From each cell's fate-probability vector, Palantir summarizes multipotency by Shannon branch entropy, H = −Σ p_k log₂(p_k) (measured in bits). A progenitor poised equally between two fates (p_A = p_B = 0.50) has maximum **differentiation potential** of H = 1.00 bit, whereas a cell fully committed to one fate (p_A = 1.00, p_B = 0.00) has H = 0.00 bits. **Table 19-2** places our twelve cells' DPT values, manifold arc lengths, absorbing-chain fate probabilities (with A3 and B3 as absorbing terminal states), and branch entropies side by side.

**Table 19-2. Twelve simulated cells compared across diffusion pseudotime, arc length, absorbing fate probabilities, and branch entropy.**

| Cell | Cluster | DPT | Arc length | Fate A (p_A) | Fate B (p_B) | Entropy H (bits) |
|---|---|---:|---:|---:|---:|---:|
| P1 | P | 0.000 | 0.00 | 0.382 | 0.618 | 0.959 |
| P2 | P | 0.034 | 0.93 | 0.382 | 0.618 | 0.959 |
| P3 | P | 0.098 | 1.84 | 0.382 | 0.618 | 0.959 |
| T1 | T | 0.298 | 2.97 | 0.382 | 0.618 | 0.959 |
| T2 | T | 0.529 | 3.87 | 0.382 | 0.618 | 0.959 |
| T3 | T | 0.727 | 4.67 | 0.503 | 0.497 | 1.000 |
| A1 | A | 0.918 | 5.49 | 0.809 | 0.191 | 0.703 |
| A2 | A | 0.992 | 6.42 | 0.933 | 0.067 | 0.356 |
| A3 | A | 1.000 | 7.50 | 1.000 | 0.000 | 0.000 |
| B1 | B | 0.736 | 5.72 | 0.241 | 0.759 | 0.797 |
| B2 | B | 0.840 | 6.99 | 0.058 | 0.942 | 0.319 |
| B3 | B | 0.852 | 8.20 | 0.000 | 1.000 | 0.000 |

Read **Table 19-2** from top to bottom alongside **Figure 19-5b**. Every stem and early transition cell retains high entropy (0.959–1.000 bits), reflecting genuine multipotency before commitment; note that T2 shares a local edge with B1, slightly tilting early stem probability toward Fate B until cells reach the exact fork at T3 (p_A = 0.503, H = 1.000 bit). Once cells step into Lineage A or Lineage B, fate probability sharpens rapidly toward 1.000 and differentiation potential collapses to 0.000 bits at A3 and B3. Yet every metric in **Table 19-2** still relies on designating P1 as the starting state. Without biological markers or time-series sampling, nothing in the static spliced transcript matrix alone tells an algorithm whether cells move from P1 to A3 or backward from A3 to P1.

---

## Inferring Direction From Splicing Kinetics

Standard single-cell counts tally only mature spliced mRNAs whose introns have already been removed. Because spliced counts measure where a cell currently stands rather than where it is heading, a static transcriptome snapshot leaves the direction of time reversible. Yet routine single-cell sequencing protocols capture a substantial fraction of reads mapping inside introns—newly transcribed, unspliced pre-mRNA molecules that have not yet undergone splicing. **RNA velocity** turns the imbalance between unspliced intronic pre-mRNA u and spliced exonic mRNA s into an instantaneous time derivative ds/dt predicting a cell's future transcriptional state over the next few hours ([La Manno et al. 2018, Nature](https://doi.org/10.1038/s41586-018-0414-6)).

Think of unspliced pre-mRNA as water pouring into an upper basin and spliced mRNA as water collecting in a lower basin fed by a drain from the upper one. Whenever the faucet turns on, the upper basin fills before the lower basin catches up; whenever the faucet shuts off, the upper basin empties first while water still lingers in the lower basin. A differential equation simply writes down that balance of inflows and outflows as rates of change per unit time. Letting α denote the transcription rate, β the splicing rate, and γ the mature mRNA degradation rate gives the coupled kinetic pair du/dt = α − βu and ds/dt = βu − γs.

At transcriptional equilibrium (steady state), neither pool changes, so du/dt = 0 and ds/dt = 0. Solving these two equations gives the steady-state abundances u* = α/β and s* = α/γ. Dividing u* by s* eliminates α and yields a straight steady-state diagonal through the origin: u = (γ/β)s. Every cell resting at steady state—whether transcription is fully off at (0, 0) or fully on at (s*, u*)—sits along that line.

To see the dynamics numerically, consider a gene with transcription rate α = 12 molecules per hour during induction (and α = 0 during repression), splicing rate β = 1.0 per hour, and degradation rate γ = 0.5 per hour. Its steady-state ratio is γ/β = 0.5, so its steady-state diagonal is u = 0.5s with induced equilibrium (s*, u*) = (24, 12). Plotting spliced abundance s on the horizontal axis against unspliced abundance u on the vertical axis creates a **phase portrait** (**Figure 19-4**).

![RNA velocity splicing time courses, full phase portrait around steady-state line u = 0.5 s, and truncated-induction steady-state bias](../assets/figures/ch19_fig04_rna_velocity.png)

**Figure 19-4. Splicing lag separates transcriptional induction above the steady-state diagonal from repression below it.** (a) Under α = 12, β = 1.0, and γ = 0.5, unspliced pre-mRNA u rises ahead of spliced mRNA s during induction (0–6 hours) and drops ahead of s after transcription turns off (6–12 hours). (b) Across 60 simulated cells on the full cycle, induction traces an upper arc above u = 0.5s with positive velocity (v = +5.73 at 1 hour) and repression traces a lower arc below the line with negative velocity (v = −5.73 at 1 hour). (c) When observed cells capture only early induction (≤ 1.8 hours) and never reach steady state, fitting the extreme quantiles inflates the estimated slope to 1.25 and mislabels induced cells as repressed (v < 0).

Starting from zero at induction, exact integration yields u(τ) = 12(1 − e⁻ᵀ) and s(τ) = 24(1 − 2e⁻⁰·⁵ᵀ + e⁻ᵀ) at elapsed time τ. At τ = 1.0 hour, unspliced abundance has already jumped to u = 7.59 while spliced abundance lags at s = 3.72; the vertical residual above the steady-state diagonal is v = u − 0.5s = 7.59 − 1.86 = +5.73 molecules per cell, signaling active induction (ds/dt > 0). Conversely, starting from steady state (24, 12) and shutting transcription off (α = 0), unspliced transcripts fall to u = 4.41 after 1.0 hour while spliced transcripts remain high at s = 20.28, leaving a negative residual v = 4.41 − 10.14 = −5.73 and signaling active repression (ds/dt < 0).

<iframe src="../assets/animations/ch19-rna-velocity-phase.html" title="Why unspliced transcripts lead spliced transcripts around a phase portrait" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel kinetic animation showing unspliced pre-mRNA rising and falling ahead of spliced mRNA to trace induction above and repression below the steady-state line u = 0.5 s](../assets/animations/ch19-rna-velocity-phase.png)

</iframe>

When transcription switches on, unspliced pre-mRNA rises faster than mature spliced mRNA can accumulate, pushing the cell above the steady-state diagonal u = 0.5s with positive velocity. Once transcription shuts off, unspliced transcripts clear first and pull the cell below the diagonal with negative velocity, turning static intronic and exonic counts into a directional arrow.

Aggregating these gene-wise velocity estimates across hundreds of dynamic genes yields a high-dimensional velocity vector for each cell. Comparing that velocity vector with the expression differences between a cell and its local kNN neighbors assigns directional transition probabilities pointing from progenitors toward differentiated fates without requiring an arbitrary root cell.

### Steady-State Estimation and Dynamical Models

In real single-cell data, the true splicing rate β and degradation rate γ are unknown for every gene and must be estimated from the observed scatter of spliced and unspliced counts across cells. Because individual UMI counts of intronic reads are sparse and noisy, workflows such as scVelo first smooth counts across local kNN neighborhoods to obtain first-order moments (M_s, M_u) before estimating kinetic parameters ([Bergen et al. 2020, Nature Biotechnology](https://doi.org/10.1038/s41587-020-0591-3)).

The classical steady-state model assumes that every dynamic gene includes cells resting near both its inactive lower equilibrium and its induced upper equilibrium, and that splicing rate β is shared across genes so relative degradation γ′ = γ/β can be inferred from the slope of the diagonal. In scVelo, steady-state estimation ranks cells by normalized combined expression M_s / max(M_s) + M_u / max(M_u), retains only cells in the bottom 5% and top 5% extreme quantiles (the default 5th and 95th percentile trim), and fits ordinary least squares through the origin to estimate γ̂ = Σ(u_i s_i) / Σ(s_i²). Each cell's velocity is then simply the vertical residual v = M_u − γ̂ M_s. On our 60-cell full-cycle simulation in **Figure 19-4b**, trimming to the 5th and 95th quantiles recovers γ̂ = 0.523, closely matching the true ratio 0.500 and assigning positive velocity to induced cells and negative velocity to repressed cells.

Steady-state regression fails sharply whenever a gene violates equilibrium assumptions. Suppose a rapidly differentiating population captures cells only during the first 1.8 hours of transcriptional induction, before the gene ever approaches its upper steady state (24, 12). The top 5% quantile then consists of transiently induced cells sitting high on the upper arc where u/s is still much steeper than γ/β. Fitting a line through the origin to those extreme points inflates the estimated slope from 0.500 to 1.252 (**Figure 19-4c**). Under that inflated diagonal, 13.3% of truly induced cells now fall below the line and receive a spurious negative velocity—pointing developmental arrows backward!

To overcome steady-state bias, scVelo's dynamical model fits the full closed-form analytical solution of the splicing differential equations—u(τ) = u₀ e⁻ᵝᵀ + (α/β)(1 − e⁻ᵝᵀ) and s(τ) = s₀ e⁻ᵞᵀ + (α/γ)(1 − e⁻ᵞᵀ) + ((α − u₀ β)/(γ − β))(e⁻ᵞᵀ − e⁻ᵝᵀ)—jointly estimating gene-specific rates (α, β, γ), transcriptional state switching times, and a shared latent time across cells via expectation–maximization ([Bergen et al. 2020, Nature Biotechnology](https://doi.org/10.1038/s41587-020-0591-3)). Even the dynamical model retains strict assumptions: it presumes constant kinetic rates per state across all branches, whereas rapid lineage bursts such as erythroid hemoglobin synthesis can exhibit transcriptional boosts where α or γ jumps mid-trajectory, motivating cell-specific kinetic extensions such as DeepVelo ([Cui et al. 2024, Genome Biology](https://doi.org/10.1186/s13059-023-03148-9)).

Practical pitfalls extend beyond the ODE equations. Intronic read capture depends heavily on internal poly(A) priming tracts inside long introns, causing gene-length and platform biases between 3′-end droplet protocols and full-length sequencing. Furthermore, projecting high-dimensional velocity vectors onto a two-dimensional UMAP or t-SNE embedding can exaggerate apparent flow along dense cluster boundaries even when single-gene phase portraits show weak signal. Inspecting individual marker phase portraits alongside kinetic goodness-of-fit diagnostics is essential before trusting arrow fields drawn on a low-dimensional plot.

---

## Testing Gene Expression Along Branches

Once a trajectory assigns pseudotime coordinates and lineage membership weights to every cell, the central biological question turns from geometry to genes: which transcription factors turn on transiently near the branch point, and which effector programs diverge between Lineage A and Lineage B? Fitting an ordinary straight line against pseudotime misses almost every interesting developmental pattern, because genes frequently surge mid-transition and fall again, or remain flat across the progenitor stem before rising sharply along only one branch.

A **generalized additive model** (GAM) extends generalized linear count regression (such as the negative binomial models with sequencing-depth offsets in Chapter 2) by replacing a rigid straight-line slope with a flexible smooth curve built from joined local polynomial pieces called splines. Imagine tracing a winding road with a few smoothly glued bends rather than forcing a single straight ruler across the map; a smoothness penalty prevents the curve from wiggling through every noisy cell while letting it bend wherever expression genuinely rises, peaks, or forks.

In the tradeSeq framework, a separate smooth spline f_l(t) is fitted for each lineage l using negative binomial count regression weighted by each cell's lineage assignment probability, enabling targeted Wald or likelihood-ratio hypothesis tests along and between branches ([Van den Berge et al. 2020, Nature Communications](https://doi.org/10.1038/s41467-020-14766-3)). Testing whether f_l(t) is constant across pseudotime identifies dynamic genes changing within a lineage (association test), whereas testing whether f_A(t) and f_B(t) differ after the shared stem identifies branch-diverging fate regulators (pattern test).

**Figure 19-5a** demonstrates a branch-divergence test on simulated single-cell counts along our manifold pseudotime (arc length 0 to 8). Along the shared progenitor stem up to T3 (arc length 4.67), expression stays near four transcripts per cell on both branches; after T3, counts surge above 25 along Lineage A while drifting gently downward along Lineage B. Fitting a single pooled Poisson GAM across both branches leaves a large residual deviance of 281.2 because one curve cannot simultaneously follow both fates. Allowing branch-specific smoothers drops the residual deviance to 80.1—a deviance reduction of 201.1—cleanly flagging the gene as branch-dependent and localizing divergence right past T3.

![Branch-specific Poisson GAM smoothers against pooled null paired with Palantir absorbing fate probabilities and Shannon entropy across all twelve cells](../assets/figures/ch19_fig05_branch_gams_limits.png)

**Figure 19-5. Branch-specific smoothers separate diverging fate programs as absorbing-chain entropy collapses.** (a) Simulated single-cell counts remain flat along the shared stem before surging on Lineage A (marine) and staying low on Lineage B (amber); branch-specific Poisson GAM smoothers with 95% confidence bands reduce residual deviance by 201.1 relative to the dashed pooled smoother. (b) Across the twelve cells from Table 19-2, Palantir absorbing-chain fate probabilities split evenly across stem and transition states (Shannon entropy H near 1.00 bit) before locking onto Fate A or Fate B (H = 0.00 bits at A3 and B3).

Two statistical cautions govern trajectory differential expression. First, because the same single-cell count matrix was already used to select variable genes, build the PCA embedding, and infer pseudotime, naive p-values testing genes along that inferred pseudotime suffer from selection bias ("double dipping"), inflating false discoveries unless validated on held-out genes, independent cohorts, or permutation controls. Second, cells drawn from the same biological donor share donor-level variation and batch effects (Chapter 2): treating thousands of cells from two donors as independent observations overstates statistical confidence when comparing trajectories between disease and control groups.

### Root Ambiguity, Method Disagreement, and Clonal Lineage

Every trajectory plot invites a vivid biological story of stem cells progressing toward mature fates, yet three structural limitations separate an inferred expression path from proven developmental ancestry.

The first limit is root-state ambiguity. Pairwise distances, kNN graphs, minimum spanning trees, diffusion operators, and principal curves are all symmetric with respect to time: reversing the direction of a path leaves every distance and curve fit unchanged. Designating P1 as the root places P1 at pseudotime 0 and A3 at 7.50, whereas designating A3 as the root flips the entire ordering without contradicting a single spliced count. Grounding direction requires external evidence—early developmental collection times, known stem-cell markers, perturbation time courses, or well-calibrated RNA velocity supported by clean single-gene phase portraits.

The second limit is genuine disagreement across trajectory inference methods. In a systematic benchmark evaluating 45 trajectory inference algorithms across 110 real and 229 synthetic single-cell datasets, no single method dominated across all topologies: even the best-performing method ranked first on only 27% of benchmarked datasets ([Saelens et al. 2019, Nature Biotechnology](https://doi.org/10.1038/s41587-019-0071-9)). Furthermore, accuracy in recovering global branching topology often diverged from accuracy in fine-grained cell ordering. Tree methods such as Slingshot excelled when the true biology followed linear or cleanly bifurcating lineages, whereas graph-abstraction methods such as PAGA proved far more reliable when tissues contained disconnected components, cycles, or complex reticulate meshes. Checking robustness across at least two distinct algorithmic families—for instance pairing PAGA graph connectivity with Slingshot curves or diffusion pseudotime—guards against building biological conclusions on an artifact of one embedding or clustering parameter.

The third and deepest limit is the distinction between transcriptional state similarity and true clonal lineage. Trajectory inference assumes that cells with similar gene expression are close relatives in developmental time. That assumption breaks down whenever two unrelated embryonic lineages converge onto a similar transcriptional phenotype (convergent differentiation), when cells dedifferentiate or transdifferentiate across mature fates, or when rapid proliferation biases the cell density along one branch. Conversely, sister cells descended from the same progenitor division can diverge rapidly in gene expression and appear far apart on a manifold. Establishing true ancestor–descendant lineage relationships requires direct genetic history—such as heritable CRISPR–Cas9 lineage barcodes, lentiviral tags, or endogenous somatic mitochondrial mutations—integrated alongside single-cell transcriptomes rather than inferred from expression snapshots alone.
