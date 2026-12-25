# Chapter 16. Regulatory Elements and Transcription Factor Motif Enrichment

An open-chromatin analysis of cortical cells returns a striking result. A six-base GC-rich binding sequence appears in 54.0% of accessible peaks, compared with only 24.9% of random genomic windows, yielding an odds ratio of 3.54 and a hypergeometric p-value of 2.4 × 10⁻¹⁵. Yet after matching the background sequences for GC content in 5% bins, the odds ratio collapses to 1.00 and the p-value rises to 0.542. What created an astronomical statistical signal where no selective enrichment existed?

The answer starts with the biology of cis-regulatory DNA ([Mathelier et al. 2015, Trends in Genetics](https://doi.org/10.1016/j.tig.2014.12.003)). Genes are not switched on uniformly across tissues. Cells deploy two major classes of noncoding regulatory elements that differ sharply in genomic position, chromatin marks, and base composition (**Table 16-1**). A **promoter** sits immediately adjacent to the transcription start site (TSS) of a gene, recruits basal RNA polymerase II machinery through core elements such as TATA boxes and Initiator (Inr) motifs, and is marked on flanking nucleosomes by histone H3 lysine 4 trimethylation (H3K4me3). Roughly two-thirds of human promoters overlap high-GC CpG islands whose guanine-plus-cytosine fraction frequently reaches 55% to 68%, far above the 41% human genome average. Many CpG-island promoters remain constitutively accessible across diverse cell types.

An **enhancer** acts at a distance, spanning kilobases to hundreds of kilobases upstream, downstream, or inside introns, and contacts its target promoter through three-dimensional chromatin looping. Active enhancers carry flanking nucleosomes enriched for H3K4 monomethylation (H3K4me1) and H3K27 acetylation (H3K27ac), maintain moderate GC content closer to the genomic baseline (often 42% to 52%), and open selectively in specific cell types or developmental states. Assays for chromatin accessibility such as ATAC-seq, which uses hyperactive Tn5 transposase to cut nucleosome-free DNA, and DNase-seq detect both classes as accessibility peaks ([Yan et al. 2020, Genome Biology](https://doi.org/10.1186/s13059-020-1929-3)). Because promoters and enhancers coexist in one peak set, open-chromatin peaks are systematically more GC-rich than the bulk genome.

**Table 16-1. Biological, chromatin, and sequence contrasts between promoters and enhancers.**

| Property | TSS-proximal promoter | Distal enhancer |
|---|---|---|
| Typical position | Within 2 kb of a transcription start site | Distal intergenic or intronic (2 kb to >100 kb) |
| Characteristic histone marks | H3K4me3 flanking nucleosomes | H3K4me1 and H3K27ac (active state) |
| Core DNA sequence features | CpG islands, GC-boxes, TATA box, Initiator | Clusters of lineage-specific TF binding sites |
| Typical GC fraction | High (often 55–68% at CpG islands) | Moderate (often 42–52%, near genome mean) |
| Chromatin accessibility pattern | Frequently open across many cell types | Strongly cell-type and state specific |

To see how this compositional split drives motif statistics, this chapter follows a constructed ATAC-seq experiment of 200 open-chromatin peaks (110 TSS-proximal promoters and 90 distal enhancers) alongside 1,000 genomic background windows and six neural and astrocyte count libraries (**Figure 16-1**). Throughout the chapter, a GC-rich six-base GC-box motif (consensus GGGCGG) represents a promoter-biased sequence pattern, while a balanced AP-1 enhancer motif represents a genuinely cell-type-specific neuronal regulator.

![Promoter versus distal enhancer chromatin marks and GC content across distance to TSS](../assets/figures/ch16_fig01_promoter_enhancer_chromatin.png)

**Figure 16-1. Promoters and distal enhancers occupy distinct chromatin and sequence regimes.** (a) Distal enhancers lie in nucleosome-free regions flanked by H3K4me1 and H3K27ac nucleosomes and loop to target promoters, whereas TSS-proximal promoters carry H3K4me3, core TATA or Initiator signals, and high-GC CpG islands. (b) Across 200 simulated ATAC-seq peaks, TSS-proximal promoters cluster within 2 kb of the transcription start site at 50–68% GC, whereas distal enhancers span 3–160 kb at lower GC fractions closer to the 41% genomic mean.

---

## From Aligned Binding Sites to a Position Weight Matrix

A **transcription factor** reads short stretches of double-stranded DNA, typically 6 to 20 base pairs long, through hydrogen bonds and hydrophobic contacts between amino-acid side chains and base edges in the major or minor groove. Unlike a restriction enzyme that demands one rigid nucleotide string, a transcription factor tolerates substitutions at several positions while insisting on specific bases at critical contacts. A single consensus string such as GGGCGG cannot express that Position 2 must be G whereas Position 6 accepts any base with only a mild preference for G.

To summarize a degenerate **binding motif** quantitatively, collect experimentally mapped binding sites from ChIP-seq, HT-SELEX, or protein-binding microarrays, align them to a common length L, and count how often A, C, G, and T appear in each column j = 1, ..., L. The resulting 4 × L count array is a **position frequency matrix** (PFM). Consider ten aligned six-base binding sites for our GC-box factor: four copies of GGGCGG together with AGGCGA, CGGCGC, TGGCGT, GGGCGA, GGGGGC, and GGGCGT. Tallying each column produces the PFM in **Table 16-2**. Positions 2, 3, and 5 contain ten G bases and zero A, C, or T bases, Position 4 holds nine C bases and one G, Position 1 holds seven G bases and one each of A, C, and T, and Position 6 holds four G bases alongside two each of A, C, and T.

Dividing each column count c(b, j) by the column total N = 10 turns frequencies into empirical probabilities, yet raw zero counts create an immediate statistical hazard. Ten sites are only a finite sample; seeing zero A bases at Position 2 does not prove that an A makes binding strictly impossible with probability zero, and taking the logarithm of zero diverges to minus infinity. Adding a small positive **pseudocount** k_b before normalizing smooths the counts into a **position probability matrix** (PPM) whose entries p(b, j) = (c(b, j) + k_b) / (N + Σ k_b′) are strictly positive and sum to one in every column.

Standard motif software suites scale pseudocounts in proportion to background nucleotide probabilities q_b, differing mainly in total smoothing weight. The Bioconductor package TFBSTools uses a fixed total pseudocount of 0.8 (so k_b = 0.8 × q_b = 0.2 under uniform background q_b = 0.25), yielding denominator N + 0.8 = 10.8. The MEME Suite applies a configurable total pseudocount ψ (for example ψ = 1.0, k_b = 0.25, denominator 11.0). JASPAR and Biopython set the total pseudocount to √N, so k_b = √N × q_b. This rule shrinks the estimated probabilities toward the background more strongly when N is small (for N = 10, √10 ≈ 3.162 and k_b ≈ 0.791) and more gently when hundreds of sites are available. **Table 16-2** uses the TFBSTools 0.8 rule so every entry is straightforward to check by hand. At invariant Position 2 (c_G = 10, c_A = 0), p(G, 2) = 10.2 / 10.8 = 0.9444 and p(A, 2) = 0.2 / 10.8 = 0.0185. Under MEME (ψ = 1.0), those values are 0.9318 and 0.0227; under JASPAR (√10), heavier smoothing pulls them to 0.8198 and 0.0601.

Next, we need a score telling us whether seeing base b at position j supports the binding motif more strongly than random background DNA. Think of comparing two competing hypotheses for a single nucleotide: the motif hypothesis predicts base b with probability p(b, j), while the background hypothesis predicts base b with probability q_b. Their ratio p(b, j) / q_b exceeds one when the motif favors base b and falls below one when the motif avoids it. Taking the base-two logarithm converts products across independent columns into a simple sum of additive weights measured in bits, with zero meaning no preference over background. That log₂-odds table is the **position weight matrix** (PWM), defined at every base b and column j as W(b, j) = log₂(p(b, j) / q_b). Each entry is strictly a log-likelihood ratio between the motif and background hypotheses, which motif analysis conventionally calls a log-odds score. It differs from the odds ratio computed later from a 2 × 2 table of motif hits.

**Table 16-2. Worked six-position PFM, smoothed PPM (TFBSTools 0.8), uniform-background PWM, entropy, and information content for ten aligned GC-box sites.**

| Quantity | Pos 1 | Pos 2 | Pos 3 | Pos 4 | Pos 5 | Pos 6 |
|---|---|---|---|---|---|---|
| PFM counts (A, C, G, T) | 1, 1, 7, 1 | 0, 0, 10, 0 | 0, 0, 10, 0 | 0, 9, 1, 0 | 0, 0, 10, 0 | 2, 2, 4, 2 |
| PPM p(A, C, G, T) | 0.111, 0.111, 0.667, 0.111 | 0.019, 0.019, 0.944, 0.019 | 0.019, 0.019, 0.944, 0.019 | 0.019, 0.852, 0.111, 0.019 | 0.019, 0.019, 0.944, 0.019 | 0.204, 0.204, 0.389, 0.204 |
| PWM log₂-odds for G | +1.415 | +1.918 | +1.918 | −1.170 | +1.918 | +0.637 |
| PWM log₂-odds for C | −1.170 | −3.755 | −3.755 | +1.769 | −3.755 | −0.295 |
| PWM log₂-odds for A or T | −1.170 | −3.755 | −3.755 | −3.755 | −3.755 | −0.295 |
| Smoothed entropy H_j (bits) | 1.447 | 0.398 | 0.398 | 0.762 | 0.398 | 1.933 |
| Smoothed IC_j = 2 − H_j (bits) | 0.553 | 1.602 | 1.602 | 1.238 | 1.602 | 0.067 |

At Position 2 under TFBSTools smoothing and uniform q = 0.25, a conserved G scores log₂(0.9444 / 0.25) = +1.918 bits, while any absent base scores log₂(0.0185 / 0.25) = −3.755 bits. Under MEME (ψ = 1.0) those weights are +1.898 and −3.459 bits, and under JASPAR (√10) they soften to +1.713 and −2.057 bits. Pseudocount choice therefore acts directly as a penalty dial on rare mismatches when the training site count N is modest.

<iframe src="../assets/animations/ch16-pfm-to-pwm.html" title="From aligned binding sites to a position weight matrix" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Stepwise conversion of ten aligned six-base binding sites from a position frequency matrix through pseudocount smoothing into log-two-odds position weight matrix scores](../assets/animations/ch16-pfm-to-pwm.png)

</iframe>

Ten aligned six-base sites accumulate into column base counts, then pseudocount smoothing eliminates zero probabilities before dividing by the uniform background to yield additive log₂-odds weights.

### Shannon Entropy, Information Content, and Sequence Logos

Looking across the six columns of **Table 16-2**, Positions 2, 3, and 5 dictate sequence recognition tightly, Position 4 strongly prefers C, Position 1 shows a moderate preference for G, and Position 6 barely departs from chance. How do we summarize the specificity of each column in a single number measured in bits?

Imagine playing a yes-or-no guessing game to identify which nucleotide sits at column j. When all four bases are equally likely (p = 0.25 each), two optimal yes-or-no questions are always needed: first asking whether the base is a purine (A or G) and second identifying the exact base. That complete uncertainty equals 2 bits. When one base occurs with probability 1, you already know the answer before asking a single question, so uncertainty equals 0 bits. **Shannon entropy** formalizes this average number of yes-or-no questions (bits of uncertainty) required to specify a base drawn from column j:

H_j = −Σ p(b, j) log₂ p(b, j),

where the sum runs over b ∈ {A, C, G, T} with the convention 0 log₂ 0 = 0. For a four-letter DNA alphabet, H_j ranges from 0 bits (complete conservation) to log₂(4) = 2 bits (uniform randomness).

Subtracting the column's remaining uncertainty from the maximum possible uncertainty of 2 bits defines its **information content**:

IC_j = 2 − H_j.

Information content measures how many bits of certainty the transcription factor imposes at position j relative to a uniform random nucleotide background. On the raw unsmoothed counts of **Table 16-2**, invariant Positions 2, 3, and 5 have H_j = 0.000 bits and IC_j = 2.000 bits, Position 4 (9 C, 1 G) has H_4 = 0.469 bits and IC_4 = 1.531 bits, Position 1 has H_1 = 1.357 bits and IC_1 = 0.643 bits, and degenerate Position 6 has H_6 = 1.922 bits and IC_6 = 0.078 bits, summing to 8.252 bits across the six columns. Applying TFBSTools 0.8 pseudocount smoothing slightly raises entropy at invariant columns (H_2 = 0.398, IC_2 = 1.602 bits) and gives a smoothed total information content of 6.666 bits (**Table 16-2**).

A **sequence logo** turns these two numbers directly into geometry. At each position j, the total vertical stack height equals IC_j bits, and each base b receives a share of that height equal to p(b, j) × IC_j (**Figure 16-2**). Strongly conserved columns tower near 2 bits and are dominated by a single letter, whereas weakly constrained flanks shrink close to the baseline.

![Smoothed base probabilities, PWM log2-odds heatmap, and information content logo across positions 1 to 6](../assets/figures/ch16_fig02_pfm_pwm_logo.png)

**Figure 16-2. Pseudocount smoothing, PWM log₂-odds weights, and information content separate conserved core bases from weak flanks.** (a) Smoothed PPM probabilities under the TFBSTools 0.8 pseudocount rule eliminate zero entries while preserving strong G preference at Positions 2, 3, and 5 and C preference at Position 4. (b) Diverging PWM log₂-odds scores under a uniform 0.25 background assign positive blue weights to preferred bases and strong negative amber penalties to mismatches at invariant positions. (c) Information content stacks partition IC_j = 2 − H_j proportionally across bases; Position 6 carries only 0.067 bits, falling below the 0.25-bit profile trimming threshold.

Low-information edges matter in practice because uninformative flanking columns dilute motif-alignment statistics and inflate false matches. Curated motif repositories such as JASPAR 2024 and JASPAR 2026 quantify per-position information content and concentration indices (including Gini-based centrality measures) to trim noisy flanking columns whose IC falls below curated cutoffs while preserving genuine core specificity ([Rauluseviciute et al. 2024, Nucleic Acids Research](https://doi.org/10.1093/nar/gkad1059); [Övek Baydar et al. 2025, Nucleic Acids Research](https://doi.org/10.1093/nar/gkaf1209)). In **Figure 16-2c**, Position 6 sits at 0.067 bits, well below a 0.25-bit trimming boundary, flagging it as a classic low-information edge that contributes little beyond background noise.

### Scanning Candidate Sequences and Score Thresholds

Once a PWM is built, how does a motif scanner decide whether a candidate enhancer or promoter contains a binding site? Because each PWM entry is a base-two log-likelihood ratio between the motif and background models, under an assumption of positional independence the log-odds score S of any candidate L-base word x₁x₂...x_L is the sum of its column weights:

S(x₁...x_L) = Σ W(x_j, j).

To scan a longer regulatory peak of width W base pairs, the algorithm slides an L-base window across all W − L + 1 positions on the forward strand and again on the reverse-complement strand, because most transcription factors bind double-stranded DNA in either orientation.

Evaluate five candidate six-base words against the uniform-background PWM in **Table 16-2**. The exact consensus GGGCGG sums +1.415 + 1.918 + 1.918 + 1.769 + 1.918 + 0.637 = +9.574 bits. Changing the weakly constrained final base to GGGCGA reduces the score slightly to +8.641 bits. Changing Position 1 to AGGCGG drops the score to +6.989 bits, whereas substituting T at strongly conserved Position 4 (GGGTGG) plunges the score to +4.050 bits. An unrelated sequence such as ATTCCA sums five mismatch penalties, offset only by the matching C at Position 4, and lands at −10.961 bits.

A raw bit score alone does not tell us how rarely such a score occurs by chance, because a 15-base motif reaches far higher scores than a 6-base motif. Motif scanners therefore convert each observed score S into an exact null p-value: the probability that a random L-base word drawn from the background base frequencies q_b achieves a score at least as large as S. For our six-base motif, there are only 4⁶ = 4,096 possible words, so we can enumerate every single word exactly. Under uniform background frequencies (each word having probability 1/4,096), GGGCGG is the single highest-scoring word, giving exact p = 1 / 4,096 = 2.44 × 10⁻⁴. Four words (GGGCGG, GGGCGA, GGGCGC, and GGGCGT) score at least +8.641 bits (p = 4 / 4,096 = 9.77 × 10⁻⁴), seven words reach +6.989 bits (p = 1.71 × 10⁻³), and 25 words reach +4.050 bits (p = 6.10 × 10⁻³).

For a realistic 18-base motif, brute-force enumeration over 4¹⁸ ≈ 6.9 × 10¹⁰ words is impossible. The FIMO algorithm solves this cleanly using **dynamic programming** ([Grant et al. 2011, Bioinformatics](https://doi.org/10.1093/bioinformatics/btr064)). Instead of listing all words, FIMO discretizes the PWM weights onto a fine integer lattice and builds the probability distribution of partial sums column by column: after column j, the probability mass at integer score s equals the sum over the four bases b of q_b times the probability mass at score s − W_int(b, j) from column j − 1. Summing the resulting tail at column L yields exact null p-values for motifs of arbitrary length in milliseconds, after which FIMO adjusts across all scanned windows for multiple testing (Chapter 3).

<iframe src="../assets/animations/ch16-pwm-scan.html" title="Scanning a candidate sequence with a position weight matrix" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Sliding a six-base position weight matrix across a sixteen-base enhancer window and comparing summed log-two-odds scores against the FIMO significance threshold](../assets/animations/ch16-pwm-scan.png)

</iframe>

The six-base PWM window slides one nucleotide at a time across a sixteen-base candidate sequence, summing per-position log₂-odds weights until the consensus hit at start 7 crosses the score threshold.

Crucially, both the PWM score and the chance hit rate depend on the assumed background base composition q_b. Keeping the smoothed probabilities of **Table 16-2** fixed and re-evaluating GGGCGG against a 40% GC genome background (q_G = q_C = 0.20, q_A = q_T = 0.30) boosts its log₂-odds score to +11.505 bits because six G/C letters are rare in AT-rich DNA. Re-evaluating the exact same word inside a 65% GC CpG-island promoter (q_G = q_C = 0.325, q_A = q_T = 0.175) lowers its score to +7.303 bits because G and C are abundant there. Worse, when a scanner holds a fixed threshold (such as S ≥ +7.50 bits under uniform weights, matching the top four GGGCGN words, where N is any base), the per-window background probability of a chance hit jumps elevenfold, from 0.00032 at 40% GC to 0.00363 at 65% GC. That elevenfold rise in chance hits, driven by base composition alone, sets the stage for severe confounding in genome-wide enrichment tests.

---

## Why Naive Genome Backgrounds Produce False Motif Enrichment

Having scanned a set of foreground open-chromatin peaks and a set of background regions for motif hits, the analyst asks whether the motif appears more often in the foreground than expected by chance. The standard binary test constructs a 2 × 2 contingency table counting foreground peaks with or without a match alongside background regions with or without a match. Under the null hypothesis that foreground and background sequences are equally likely to carry a match, the number of foreground hits follows a **hypergeometric distribution** (the same finite-population sampling without replacement derived in Chapter 10 and Chapter 12), evaluated with a one-sided **Fisher exact test**, a binomial approximation when the background is vast, or logistic regression predicting peak membership from motif presence while optionally adjusting for sequence covariates.

Apply this naive test to our constructed ATAC-seq experiment of 200 open-chromatin foreground peaks (mean 54.5% GC because 110 peaks sit at CpG-island promoters) compared against 1,000 random 500-bp whole-genome background windows (mean 43% GC). Scanning with the GC-box PWM finds hits in 108 of 200 foreground peaks (54.0%) and 249 of 1,000 naive background windows (24.9%). The unadjusted **odds ratio** is (108 × 751) / (92 × 249) = 3.54, and the one-sided hypergeometric p-value is 2.4 × 10⁻¹⁵. A pipeline that stops here reports GC-box transcription factors as the dominant regulators of the open chromatin set.

Stratifying the exact same 1,200 sequences into six 5% GC-content bins exposes the illusion immediately (**Figure 16-3a**). Within every single GC bin, the GC-box hit rate is virtually identical between foreground peaks and background windows: 10.0% vs 10.0% in 35–40% GC, 13.3% vs 15.0% in 40–45% GC, 28.0% vs 28.2% in 45–50% GC, 45.0% vs 45.5% in 50–55% GC, 65.5% vs 65.0% in 55–60% GC, and 80.0% vs 80.0% in 60–65% GC. There is zero selective enrichment of the GC-box inside any GC stratum. The pooled 54.0% vs 24.9% gap is a textbook Simpson-like confounding effect created solely because 55.0% of foreground peaks reside in the two highest GC bins (55–65% GC) compared with only 9.0% of naive genome windows.

![GC-bin confounding across foreground versus naive genome regions and peak-width confounding curves](../assets/figures/ch16_fig03_gc_width_confounding.png)

**Figure 16-3. Unequal GC composition and variable peak widths inflate chance motif hit rates without biological selection.** (a) Across six 5% GC bins, the GC-box hit rate rises identically from 10% to 80% in both ATAC-seq foreground peaks and naive genomic background windows (top), while the foreground distribution concentrates heavily in the 55–65% GC bins (bottom). (b) Even under pure random sequence, the probability of finding at least one chance GC-box match rises steeply with both peak width W and GC fraction, reaching 83.1% at 250 bp and 97.3% at 500 bp in a 65% GC promoter compared with 14.5% and 27.2% in 40% GC genomic DNA.

A second structural confounder acts alongside GC content: peak width. Scanning both strands of a region of length W tests 2(W − L + 1) overlapping windows. Treating distant windows as roughly independent with per-window chance match rate p_site, the probability that a random sequence contains at least one chance motif hit grows as 1 minus (1 − p_site) raised to the power 2(W − L + 1). Using our exact 50% GC per-window hit rate of p_site = 0.000977, doubling peak width from 250 bp to 500 bp lifts the chance hit probability from 38.0% to 62.0%, and widening to 1,000 bp lifts it to 85.7% (**Figure 16-3b**). In a 65% GC CpG-island promoter (p_site = 0.00363), even a 250-bp window hits a chance match 83.1% of the time, climbing to 97.3% at 500 bp. Whenever foreground peaks are broader than background regions—a common artifact when comparing merged enhancer super-regions or wide ATAC-seq peaks against fixed 200-bp background windows—every motif looks spuriously enriched simply because wider sequences offer more opportunities for a chance match. Fixing a uniform window around every peak summit (for example ±100 bp or ±250 bp) eliminates length confounding before enrichment testing begins.

### Matched Backgrounds and Oligonucleotide Autonormalization

Removing GC and length confounding requires a null model whose sequences look chemically like the foreground peaks in every aspect except for selective enrichment of the specific transcription factor binding motif under test. A set of regions chosen or weighted so that confounders such as GC content and length are distributed as they are in the foreground is called a **matched background**. The HOMER motif-discovery framework (`findMotifsGenome.pl`) formalized two safeguards that became standard across regulatory genomics ([Heinz et al. 2010, Molecular Cell](https://doi.org/10.1016/j.molcel.2010.05.004)). First, it extracts foreground and background regions of identical fixed width (for example, centered on peak summits) drawn from comparable promoter-proximal or genomic neighborhoods within ±50 kb of transcription start sites, eliminating peak-width confounding outright.

Second, HOMER partitions all foreground and background regions into 5% GC-content bins (or CpG-content bins when CpG islands dominate) and assigns each background bin an importance weight equal to the ratio of its foreground share to its background share:

w_bin = (foreground share in bin) / (background share in bin).

Background regions in overrepresented AT-rich bins receive weights below one, while scarce GC-rich background regions receive weights above one so the reweighted background matches the exact GC histogram of the foreground peaks. On our 200-peak dataset, the 35–40% GC bin makes up 5.0% of foreground peaks (10 / 200) but 26.0% of naive background windows (260 / 1,000), receiving weight 0.050 / 0.260 = 0.192 (**Figure 16-4a**). At the opposite extreme, the 60–65% GC bin makes up 27.5% of foreground peaks (55 / 200) but only 3.0% of background windows (30 / 1,000), receiving weight 0.275 / 0.030 = 9.167.

Multiplying each bin's background hit rate by the foreground bin proportion yields the GC-matched expected background hit rate:

0.050 × 0.100 + 0.075 × 0.150 + 0.125 × 0.282 + 0.200 × 0.455 + 0.275 × 0.650 + 0.275 × 0.800 = 0.541.

Under this matched background (54.1%, or 541 effective hits per 1,000 regions), the observed 54.0% GC-box foreground rate yields an odds ratio of 1.00 and a hypergeometric p-value of 0.542 (**Figure 16-4b**). The apparent 10⁻¹⁵ discovery disappears completely.

![HOMER 5-percent GC-bin reweighting and odds-ratio comparison before and after background matching](../assets/figures/ch16_fig04_homer_matching.png)

**Figure 16-4. Five-percent GC-bin background weighting erases compositional false positives while preserving true enhancer enrichment.** (a) HOMER down-weights abundant low-GC background bins (0.19× to 0.57×) and up-weights scarce high-GC bins (1.82× to 9.17×) so the weighted background matches the foreground GC distribution. (b) Matching collapses the confounded GC-box motif from OR = 3.54 (p = 2.4 × 10⁻¹⁵) to OR = 1.00 (p = 0.542), whereas the genuinely active AP-1 enhancer motif maintains OR = 3.27 (p = 6.2 × 10⁻¹¹).

Does aggressive background matching accidentally erase real transcription factor signals? Repeat the exact same calculation for our balanced AP-1 enhancer motif. In the 200 foreground peaks, AP-1 hits 68 peaks (34.0%), compared with 139 of 1,000 naive background windows (13.9%, flat across GC bins), yielding a naive odds ratio of 3.19 (p = 1.4 × 10⁻¹⁰). After applying the identical 5% GC-bin weights, the matched background hit rate shifts barely at all, from 13.9% to 13.6% (136 per 1,000), leaving the odds ratio at 3.27 and the p-value at 6.2 × 10⁻¹¹ (**Figure 16-4b**). Matching removes only variation attributable to GC composition; real sequence-specific enrichment within GC strata stands out even more sharply.

Matching single-base GC percentage still leaves subtle higher-order compositional differences, such as CpG dinucleotide depletion outside CpG islands or repetitive trinucleotide tracts. HOMER therefore follows 5% GC-bin matching with iterative hill-climbing **autonormalization**, adjusting per-sequence background weights over short oligonucleotides of lengths 1, 2, and 3 (1–3-mers, default `-nlen 3`) until mononucleotide, dinucleotide, and trinucleotide frequencies agree between foreground and weighted background prior to final enrichment scoring. Alternatively, logistic regression can model binary foreground status directly against motif presence while adjusting explicitly for peak GC content, CpG density, and log peak width as continuous covariates.

---

## Bias-Corrected Accessibility Deviations in Single-Cell and Bulk ATAC-seq

Discrete foreground-versus-background enrichment tests work cleanly when an experiment produces one list of differentially accessible peaks. In multi-sample bulk ATAC-seq and single-cell ATAC-seq (scATAC-seq), however, chromatin accessibility varies continuously across dozens of samples or thousands of individual cells, and every library can carry its own technical PCR GC bias or sequencing depth. Thresholding every cell into binary peak lists discards quantitative fragment counts and breaks down under sparse single-cell coverage.

The chromVAR framework solves this by computing a continuous, bias-corrected accessibility deviation score for every motif M in every sample or cell j ([Schep et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4401)). Two matrices enter the calculation: a peak-by-sample fragment count matrix X (with entry X_ij giving fragments in peak i and sample j) and a binary peak-by-motif indicator matrix M recording which peaks contain a match to each PWM. First, chromVAR computes each peak's global expected fraction of all fragments across the dataset, e_i = (Σ_j X_ij) / (Σ_i′ Σ_j X_i′j), and each sample's total fragment count N_j = Σ_i X_ij. Summing over all peaks carrying motif M gives the observed motif fragments O_(M,j) = Σ_(i ∈ M) X_ij and the expected fragments E_(M,j) = N_j Σ_(i ∈ M) e_i. Their relative deviation from expectation defines the raw accessibility deviation:

d_obs(M, j) = (O_(M,j) − E_(M,j)) / E_(M,j).

Entries with expected count E_(M,j) below 1 are masked as missing because tiny denominators inflate variance in cells with few fragments.

A raw deviation d_obs(M, j) still inherits technical bias. If sample j experienced stronger PCR amplification of GC-rich fragments, every high-GC peak—including every peak carrying a GC-box motif—gains extra fragments, producing a positive d_obs even when no GC-box transcription factor changed activity. Moreover, GC content and mean chromatin accessibility are strongly correlated across peaks because CpG-island promoters are simultaneously high-GC and heavily accessible (**Figure 16-5a**). Matching peaks on GC alone would pair a moderately open high-GC enhancer with a hyper-accessible CpG promoter, leaving mean-depth bias uncorrected.

To match peaks simultaneously on two correlated features—GC fraction and log₁₀ total fragments per peak—we need a distance measure that respects both their different scales and their correlation. Ordinary Euclidean distance treats a 0.1 shift in GC fraction and a 0.1 shift in log₁₀ counts equally and ignores the diagonal tilt of the cloud. **Mahalanobis distance** solves both problems intuitively by stretching and rotating the coordinate axes until the two-dimensional cloud becomes circular with unit variance along each axis; Euclidean distance in those transformed coordinates measures how many joint standard deviations apart two peaks sit. In `chromVAR::getBackgroundPeaks`, that coordinate transformation is computed via Cholesky whitening of the 2 × 2 sample covariance matrix of [log₁₀(fragments per peak), GC content]. The algorithm discretizes the whitened plane onto a 50 × 50 grid, evaluates a Gaussian sampling kernel of width w = 0.1 around each peak's grid cell, and draws B = 50 (`niterations = 50`) matched background peak sets that mirror the foreground motif peaks in both GC content and baseline accessibility (**Figure 16-5a**).

![chromVAR Mahalanobis background peak matching and raw versus bias-corrected deviation z-scores](../assets/figures/ch16_fig05_chromvar_mahalanobis.png)

**Figure 16-5. Cholesky-whitened Mahalanobis background matching removes correlated GC and accessibility drift in chromVAR.** (a) Across 2,000 ATAC-seq peaks, peak GC fraction rises sharply with log₁₀ fragment count (dashed covariance ellipse); background peaks drawn from the Cholesky-whitened Gaussian kernel (light blue) match the GC-box foreground peaks (amber) along both axes simultaneously. (b) Technical GC bias in libraries N2* and A2* elevates raw GC-box deviations to +0.135 and +0.130 (top), but chromVAR bias correction pulls all GC-box z-scores near zero while preserving strong AP-1 separation between neurons and astrocytes (bottom).

For each background iteration b = 1, ..., 50, chromVAR computes the background deviation d_b(M, j) = (O_b − E_b) / E_b using the matched peaks. Subtracting the mean of the 50 background deviations removes technical GC and accessibility drift to yield the bias-corrected deviation:

dev(M, j) = d_obs(M, j) − mean(d_1, ..., d_50).

Dividing by the empirical standard deviation s_bg of those 50 background deviations converts the bias-corrected deviation into a standardized **z score**:

z(M, j) = dev(M, j) / s_bg(M, j).

In **Figure 16-5b**, our six-library example comprises three neuronal samples (N1, N2*, N3) and three astrocyte samples (A1, A2*, A3), where libraries N2* and A2* suffer technical GC amplification bias. For the GC-box motif (212 peaks, mean 59.3% GC), raw deviations jump to +0.135 in N2* and +0.130 in A2*. Yet the 50 Mahalanobis-matched background sets reproduce almost the exact same technical shift (+0.138 in N2*, +0.126 in A2*, standard deviation 0.007–0.008), reducing the bias-corrected z-scores to −0.35 in N2* and +0.46 in A2*. Over the same six libraries, the balanced AP-1 enhancer motif (224 peaks, mean 49.2% GC) has near-zero background drift and retains strong positive z-scores across all neurons (+20.5 to +21.4) and strong negative z-scores across all astrocytes (−17.2 to −22.0).

### Separating Technical GC Drift From Cell-Type Motif Activity

Inspecting both raw and bias-corrected chromVAR diagnostics side by side teaches a practical lesson for single-cell epigenomics. A large raw deviation d_obs never distinguishes technical library amplification from biological chromatin opening on its own. Only when d_obs stands well outside the spread of its 50 GC- and accessibility-matched background draws does the z-score move away from zero.

<iframe src="../assets/animations/ch16-chromvar-matching.html" title="Subtracting matched background deviations in chromVAR" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Transition from raw fragment-count deviations to bias-corrected chromVAR z-scores across six neural and astrocyte samples with technical GC drift](../assets/animations/ch16-chromvar-matching.png)

</iframe>

Raw deviations spike in the two GC-biased libraries for the GC-box motif. Subtracting the mean deviation of fifty GC- and accessibility-matched background peak sets cancels that technical spike while leaving the true neuronal AP-1 contrast intact.

Across a large single-cell cohort, chromVAR also computes a motif variability score—the standard deviation of z(M, j) across all cells, scaled so a random null motif sits near 1.0 ([Schep et al. 2017, Nature Methods](https://doi.org/10.1038/nmeth.4401)). Ranking motifs by variability surfaces lineage-defining transcription factors even before cells are assigned to discrete clusters.

Even well-matched chromVAR z-scores carry calibration caveats that mirror earlier chapters. First, cells from one donor share that donor's genetic background and sample processing, so their z-scores are correlated observations rather than independent biological replicates (Chapter 2). Differential motif testing between disease and control groups must therefore aggregate or model at the donor level rather than treating thousands of single cells as independent samples. Second, when two samples inside a small cohort carry strong GC bias—as N2* and A2* did here—they shift the global expected peak fractions e_i slightly upward for high-GC peaks, pulling unbiased libraries slightly negative on raw d_obs (−0.079 in N1) before matched background subtraction (−0.070) brings them back near zero (z = −1.37). Third, because background sampling draws only B = 50 iterations by default, individual z-scores carry Monte Carlo sampling noise and should be stabilized with fixed seeds or larger B when exact rankings near significance boundaries matter.

---

## Redundant Motif Families and Cooperative Binding Grammar

Suppose a motif enrichment analysis survives 5% GC-bin weighting, 1–3-mer autonormalization, and chromVAR Mahalanobis background matching with an unmistakable z-score of +21. Even at that point, two fundamental sequence-biology limits constrain what the PWM score can claim.

The first limit is transcription factor family redundancy. Evolution expanded human transcription factors by duplicating DNA-binding domains—such as C2H2 zinc fingers, bHLH factors, ETS domains, homeodomains, and bZIP AP-1 dimers—while diverging their expression domains and protein-interaction partners. Consequently, dozens of paralogous factors recognize nearly indistinguishable core DNA sequences. A single enriched GGGCGG motif could be bound by SP1, SP2, SP3, SP4, KLF4, KLF5, or EGR1; a single enriched AP-1 site (TGACTCA) could be occupied by FOS–JUN, FOSB–JUND, ATF3, or BATF dimers. Ranking 800 JASPAR PWMs against one peak set therefore returns tightly correlated clusters of family members rather than a unique molecular identity. Modern JASPAR releases address this directly by grouping redundant matrices into familial binding clusters and archetypal motifs ([Övek Baydar et al. 2025, Nucleic Acids Research](https://doi.org/10.1093/nar/gkaf1209)). Narrowing an enriched motif cluster to a candidate factor requires orthogonal evidence—at minimum verifying that the proposed transcription factor is actually expressed in the active cell type (using matched RNA-seq or multiome expression) and ideally showing positive correlation between factor expression and motif accessibility across cell states.

The second limit is the positional independence assumption embedded inside every standard PWM. Summing column log₂-odds weights treats each nucleotide independently and scores each motif in isolation, ignoring interactions between adjacent nucleotides and, far more importantly, cooperative interactions between neighboring transcription factors. In mammalian enhancers, two transcription factors frequently co-bind a **composite element**—a paired DNA arrangement whose affinity and regulatory activity depend critically on the exact spacing (number of base pairs between cores) and relative orientation of the two half-sites ([Fan et al. 2026, Nature](https://doi.org/10.1038/s41586-026-11356-z)). Two weak half-sites that each fall below a single-motif FIMO threshold can recruit a cooperative heterodimer avidly when separated by the exact helical-turn spacing required for protein–protein contact, whereas shifting the same two motifs by three base pairs abolishes cooperative binding even though both individual PWM scores remain unchanged. Single-motif enrichment tables are blind to this spacing grammar; detecting it requires composite-motif models, k-mer spacing enrichment, or sequence-to-accessibility neural architectures validated through motif-perturbation ablations (Chapter 25).

### Sequence Presence Does Not Prove Active Binding

A high PWM score inside an accessible chromatin peak establishes chemical compatibility between a short DNA word and a transcription factor's binding pocket. It does not prove that the protein physically occupies that genomic coordinate in living cells.

Across the human genome, a six-to-eight-base motif occurs hundreds of thousands of times by chance, yet direct chromatin immunoprecipitation sequencing (ChIP-seq) typically detects physical occupancy at only a small fraction of those matches. Even when attention is restricted to open ATAC-seq peaks, most motif instances remain unbound at any given moment because binding depends on nuclear transcription factor concentration, post-translational modifications, nucleosome positioning, DNA methylation (which blocks methylation-sensitive factors such as NRF1 or CTCF while attracting others), and competition with neighboring complexes ([Mathelier et al. 2015, Trends in Genetics](https://doi.org/10.1016/j.tig.2014.12.003)).

Validating physical occupancy therefore calls for assays that measure the protein–DNA interface directly rather than inferring it from sequence potential alone. Targeted profiling methods such as ChIP-seq, CUT&RUN, and CUT&Tag pull down DNA physically cross-linked or tethered to a specific antibody-recognized factor, resolving both occupancy and paralog identity simultaneously. Within deep ATAC-seq and DNase-seq libraries themselves, **digital genomic footprinting** exploits the physical shielding of bound DNA: a tightly bound transcription factor protects its 8-to-20-bp binding site from Tn5 transposase or DNase I cleavage, carving a local dip in cut density flanked by sharp cleavage shoulders ([Yan et al. 2020, Genome Biology](https://doi.org/10.1186/s13059-020-1929-3)). Because Tn5 carries its own intrinsic sequence-insertion bias, rigorous footprinting corrects raw cut counts against naked-DNA insertion profiles before calling occupancy.

Genetic variation provides a powerful complementary bridge between motif scores and physical occupancy. When a noncoding single-nucleotide variant alters a high-information position inside a motif and measurably shifts local ATAC-seq cleavage protection across heterozygous individuals—producing a **footprint quantitative trait locus** (footprint QTL)—the variant demonstrates that sequence disruption perturbs physical factor binding in native chromatin ([Dudek et al. 2025, The American Journal of Human Genetics](https://doi.org/10.1016/j.ajhg.2025.03.019)). Conversely, many motifs inside accessible peaks show neither footprint protection nor variant sensitivity, reminding us that motif enrichment is a statistical screen for candidate regulatory mechanisms rather than proof of physical occupancy. Reading any motif result responsibly requires checking all four layers in order: whether pseudocounts and background composition shaped the PWM, whether GC and peak-width matching eliminated compositional artifacts, whether family redundancy and composite grammar confound factor identity, and whether physical binding or perturbation evidence confirms that the sequence is truly engaged in the cell type of interest.
