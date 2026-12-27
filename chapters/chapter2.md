# Chapter 2. Sequencing Chemistry, Phred Base Quality, and Alignment Mapping Quality

Inspect an alignment pileup over a medically important coding exon and an unexpected puzzle appears. Dozens of 150-base short reads cover the exon cleanly, and every single nucleotide in those reads carries a base quality score of Q40, corresponding to a per-base error probability of just 0.0001. Across 150 independent bases, the probability that such a read contains zero sequencing errors is (1 − 0.0001)¹⁵⁰ = 0.9851, or 98.51%. Yet the aligner stamps every read inside the exon with a mapping quality of zero, and the variant caller refuses to inspect the locus at all. How can nearly error-free sequence produce zero alignment confidence?

Two distinct statistical questions govern every aligned sequencing read, and mixing them up causes persistent errors in variant calling and clinical genomics. The first question asks whether the sequencing instrument read the physical DNA molecule accurately: that uncertainty is measured per nucleotide by base quality, driven by the chemistry and optics of the sequencing platform. The second question asks whether the alignment algorithm placed the read at its true genomic origin rather than a duplicate copy elsewhere in the genome: that uncertainty is measured per read by **mapping quality** (MAPQ), driven by read length, sequence divergence between homologous loci, and completeness of the reference genome.

To connect sequencing physics directly to alignment statistics, the worked calculations below follow a single clinically motivated genomic architecture: a 5-kb **segmental duplication** present in two nearly identical copies, Copy A and Copy B, that share a 900-base identical core exon from −450 bp to +450 bp around its midpoint and diverge only at flanking **paralog-specific variant** (PSV) sites beginning at −490 bp and +490 bp. A 150-base short read originating near the middle of that exon can be sequenced to Q40 chemical precision and still match Copy A and Copy B with identical alignment scores, whereas a 15-kb long read spanning the entire duplicated block anchors across flanking variants and achieves maximum mapping confidence. Understanding both error regimes starts inside the sequencing flow cell and nanowell where raw bases are born.

---

## Reversible Terminators and Signal Decay in Short-Read Sequencing

Most short-read genomic data come from Illumina **sequencing by synthesis** (SBS), an optical ensemble method that reads millions of immobilized DNA clusters in parallel. Library fragments are ligated to flow-cell adapters and amplified locally through bridge amplification or exclusion amplification into dense clonal clusters, each containing roughly one thousand identical copies of a single starting molecule. Amplification is essential because a single fluorescent dye molecule is too dim for rapid wide-field camera imaging; pooling a thousand synchronized strands multiplies the fluorescence signal into a bright optical spot.

Each sequencing cycle executes three chemical steps across the entire flow cell at once (**Figure 2-1a**). First, DNA polymerase incorporates a single nucleotide bearing both a base-specific fluorescent dye and a reversible 3′ chemical blocking group that halts extension after exactly one base. Second, lasers excite the flow cell and a camera records the color emitted by each cluster to call that cycle's base. Third, a cleavage reagent removes both the fluorophore and the 3′ blocker, restoring an extendable 3′-hydroxyl group so the next cycle can proceed.

![Illumina SBS clonal cluster phasing drift and PacBio SMRTbell circular consensus inside a zero-mode waveguide](../assets/figures/ch02_fig01_sbs_vs_ccs_chemistry_v2.png)

**Figure 2-1. Clonal ensemble phasing in Illumina SBS contrasts with single-molecule circular consensus in PacBio SMRT sequencing.** (a) In Illumina SBS, all strands in a clonal cluster begin Cycle 1 synchronized behind reversible 3′ terminators to yield a clean optical peak, but cumulative incomplete deblocking (phasing lag) and missed blocking (pre-phasing lead) leave only 68.9% of strands synchronized by Cycle 150, creating multi-channel optical crosstalk. (b) In PacBio SMRT sequencing, a single polymerase immobilized at the illuminated floor of a zero-mode waveguide traverses a circularized SMRTbell template across k full passes, generating independent subreads whose random single-pass indels cancel out during Arrow HMM consensus polishing.

Because every chemical reaction falls slightly short of 100% completion, ensemble synchronization decays steadily from the 5′ start toward the 3′ end of every read. In any cycle, a small fraction of strands inside a cluster fails to lose its 3′ blocker or fails to incorporate a base and falls one nucleotide behind the rest of the cluster, a defect called **phasing** (for example, 0.15% per cycle). Simultaneously, another small fraction incorporates a nucleotide whose 3′ blocker was already missing and jumps one nucleotide ahead, called pre-phasing (for example, 0.10% per cycle). Under independent per-cycle loss of 0.25% combined, the fraction of strands remaining in exact phase at cycle c decays exponentially as (1 − 0.0025) raised to the power c − 1. Starting from 100.0% at Cycle 1, the in-phase core drops to 94.2% at Cycle 25, 88.5% at Cycle 50, 78.1% at Cycle 100, and 68.9% at Cycle 150 (**Figure 2-2a**).

As lagging and leading strands accumulate, fluorescence from the previous base and the next base bleeds into the current cycle's optical readout. Software matrix deconvolution corrects much of this crosstalk, yet the residual signal-to-noise ratio still declines monotonically toward the 3′ end, pushing empirical base error rates from roughly 0.035% (effective Q34.6) at Cycle 1 to 0.089% (Q30.5) at Cycle 50, 0.230% (Q26.4) at Cycle 100, and 0.594% (Q22.3) at Cycle 150. Crucially, because reversible terminators advance strictly one cycle per camera frame and dephasing blurs color intensities rather than skipping cycles, Illumina SBS errors are overwhelmingly single-base substitutions rather than insertions or deletions.

### Single-Molecule Circular Consensus and Homopolymer Regimes

Long-read single-molecule real-time (SMRT) sequencing eliminates clonal cluster amplification—and therefore eliminates ensemble phasing altogether—by observing one individual DNA polymerase continuously in real time. Each polymerase is anchored to the transparent glass floor of a **zero-mode waveguide** (ZMW), a metallic nanowell roughly 70 nanometers wide whose sub-wavelength geometry restricts laser excitation to a zeptoliter illumination volume right around the enzyme's active site (**Figure 2-1b**). Nucleotides carry fluorescent labels attached to their terminal phosphate chain rather than the base itself; when the polymerase holds a matching nucleotide in the active site during bond formation, a brief light pulse flashes in real time, after which the cleaved fluorophore diffuses rapidly out of the illuminated floor without requiring reversible terminators or wash cycles.

Observing a single enzyme molecule without cluster averaging trades phasing drift for a different noise regime. A single uninterrupted pass along a DNA strand exhibits a relatively high stochastic error rate—historically around 10% (Q10)—dominated by random single-base insertions and deletions (**indel** errors) caused by brief polymerase pauses, missed fluorescence pulses, or fleeting non-productive nucleotide binding. Because no clonal cluster exists, there is no progressive 3′ decay across 10 to 25 kilobases of synthesis.

PacBio turns noisy single passes into high-accuracy HiFi reads through **circular consensus sequencing** (CCS). Ligating hairpin adapters to both ends of a double-stranded 10–25 kb DNA insert creates a topologically closed circular molecule called a SMRTbell template (**Figure 2-1b**). Once the immobilized polymerase begins strand-displacing synthesis around the loop, it traverses the forward and reverse strands repeatedly, generating k independent subreads of the exact same physical molecule. Because single-pass indel glitches occur stochastically at independent positions on different passes, combining subreads suppresses random errors exponentially with pass count k.

![Illumina SBS cycle-by-cycle quality decay versus PacBio CCS multi-pass accuracy convergence](../assets/figures/ch02_fig02_cycle_pass_error_profiles_v2.png)

**Figure 2-2. Ensemble phasing degrades Illumina 3′ quality while multi-pass consensus drives PacBio HiFi accuracy past Q30.** (a) Across 150 Illumina cycles under 0.15% phasing and 0.10% pre-phasing per cycle, the in-phase cluster fraction falls from 100.0% to 68.9% and effective Phred quality drops from Q34.6 to Q22.3. (b) Across 1 to 15 circular PacBio passes with 10% random single-pass errors, simple majority voting climbs from Q10.0 to Q44.7 and Arrow HMM polishing reaches Q30+ by roughly 7–9 passes on non-homopolymer sequence, whereas an 8-bp homopolymer plateaus near Q26.

Even a simple binary majority-vote model—treating each pass as either correct or erroneous for simplicity rather than distinguishing among all four DNA bases—illustrates this exponential suppression clearly (**Figure 2-2b**). Suppose each independent pass has error probability p₁ = 0.10 at a given site; under this binomial model, a majority vote across an odd number of passes k errs when at least (k + 1) / 2 passes make an error at that exact base. That binomial tail drops from 10.0% at 1 pass (Q10.0) to 2.80% at 3 passes (Q15.5), 0.856% at 5 passes (Q20.7), 0.273% at 7 passes (Q25.6), 0.089% at 9 passes (Q30.5), 0.030% at 11 passes (Q35.3), and 0.010% at 13 passes (Q40.0). In production `ccs` software, iterative polishing replaces naive majority voting with the Arrow hidden Markov model, which integrates dinucleotide sequence context, fluorescence pulse width, and ZMW signal-to-noise ratio across subreads. PacBio formally defines HiFi reads as CCS reads reaching predicted read accuracy of at least Q20 (`rq ≥ 0.99`, error rate ≤ 1%), with typical multi-pass HiFi reads exceeding 99.9% accuracy (Q30+).

<iframe src="../assets/animations/ch02-ccs-consensus.html" title="Averaging out random single-pass errors in HiFi circular consensus" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Accumulation of one to eleven circular subread passes on a single SMRTbell molecule suppressing random ten-percent single-pass indels into a high-accuracy Q35 consensus read](../assets/animations/ch02-ccs-consensus.png)

</iframe>

Each circular pass around the SMRTbell template encounters independent random insertion and deletion errors at a ten percent per-pass rate. Combining successive subreads cancels stochastic glitches across passes, driving consensus accuracy past Q20 by five passes and past Q30 by nine passes.

Multi-pass averaging only eliminates errors that are independent across passes. When a template contains a long **homopolymer**—a run of identical consecutive bases such as AAAAAAAA—the polymerase generates overlapping fluorescence pulses whose exact count is systematically ambiguous in every pass. Consequently, homopolymer length accuracy hits a systematic error floor (illustrated near Q26 for an 8-bp run in **Figure 2-2b**), leaving homopolymer indels as the primary residual error mode of HiFi reads and assemblies even after deep polishing ([Mastoras et al. 2025, Genome Research](https://doi.org/10.1101/gr.280149.124)).

---

## The Phred Quality Scale and FASTQ Encoding

Base callers need a compact, universal way to communicate per-base error probabilities ranging over five orders of magnitude—from 10% errors in noisy reads down to 0.0001% errors in deep consensus sequences—inside plain-text sequencing files. Writing decimal strings like 0.000100 beside every nucleotide would bloat files tenfold and obscure multiplicative error changes.

The **Phred score**, originally introduced for Sanger capillary base calling, solves this with a base-ten logarithmic scale analogous to decibels in acoustics ([Ewing & Green 1998, Genome Research](https://doi.org/10.1101/gr.8.3.186)). Instead of reporting the raw error probability p_err directly, the Phred quality Q counts how many factors of ten separate p_err from certainty, multiplied by ten so routine scores are convenient two-digit integers:

Q = −10 log₁₀(p_err).

Every addition of 10 Phred points divides the base error probability by exactly 10 (adding one extra "nine" of base accuracy). Inverting the formula recovers the error probability by raising 10 to the power −Q/10: thus Q10 gives p_err = 10⁻¹ = 0.1 (10% error, 90% accuracy), Q20 gives p_err = 10⁻² = 0.01 (1% error, 99% accuracy), Q30 gives p_err = 10⁻³ = 0.001 (0.1% error, 99.9% accuracy), and Q40 gives p_err = 10⁻⁴ = 0.0001 (0.01% error, 99.99% accuracy) (**Table 2-1**).

To pack one Phred score per nucleotide into a single byte of a plain-text FASTQ or SAM record without colliding with non-printable control characters (ASCII codes 0 through 31) or whitespace (code 32), modern text sequencing formats use ASCII Phred+33 encoding: add 33 to the integer score Q and write the single printable ASCII character at code Q + 33, whereas binary BAM files store each integer Phred score Q directly as an unsigned byte without the +33 offset. Under Phred+33, Q0 encodes as `!` (code 33), Q10 as `+` (43), Q20 as `5` (53), Q30 as `?` (63), Q40 as `I` (73), Q50 as `S` (83), and Q60 as `]` (93).

**Table 2-1. Phred quality scale, error probabilities, FASTQ Phred+33 ASCII encoding, and PacBio seven-bin compression landmarks.**

| Phred score (Q) | Base error probability p_err | Expected errors per 10,000 bases | ASCII Phred+33 code and symbol | Representative interpretation |
|---|---|---|---|---|
| Q0 | 1.0 | 10,000 | 33 (`!`) | Uninformative / masked base |
| Q10 | 10⁻¹ (10%) | 1,000 | 43 (`+`) | Raw single-pass long read; PacBio bin `[7, 13]` |
| Q20 | 10⁻² (1%) | 100 | 53 (`5`) | Minimum HiFi read accuracy (`rq ≥ 0.99`) |
| Q30 | 10⁻³ (0.1%) | 10 | 63 (`?`) | Standard high-confidence short-read & HiFi benchmark |
| Q40 | 10⁻⁴ (0.01%) | 1 | 73 (`I`) | Top Illumina & PacBio binned ceiling `[40, 93]` |
| Q50 | 10⁻⁵ (0.001%) | 0.1 | 83 (`S`) | High-pass unbinned consensus base |
| Q60 | 10⁻⁶ (0.0001%) | 0.01 | 93 (`]`) | Ultra-high consensus / alignment MAPQ ceiling |

In PacBio circular consensus polishing (archived `unanimity` `Polish.cpp`), each per-base quality value QV is computed directly from the HMM log-likelihood ratio against candidate single-site mutations. Let S_i = Σ_m exp(LL(m) − LL₀) sum the relative likelihoods of all single-site alternative states m compared to the consensus call at template site i, where LL(m) is the log-likelihood of alternative state m and LL₀ is the log-likelihood of the consensus call. Then the posterior error probability is p_err = S_i / (1 + S_i), yielding QV_i = round(−10 log₁₀(S_i / (1 + S_i))), clamped to `[0, 93]` in Phred+33 ASCII. For instance, S_i = 0.001001 yields p_err = 0.001 and QV = 30, while S_i = 0.0001 yields QV = 40. To improve file compression without changing the per-read quality tag `rq`, PacBio optionally quantizes per-base scores after `rq` estimation into seven fixed bins: `[0, 6] → Q3` (ASCII code 36), `[7, 13] → Q10`, `[14, 19] → Q17`, `[20, 24] → Q22`, `[25, 29] → Q27`, `[30, 39] → Q35`, and `[40, 93] → Q40` (**Figure 2-3a**). Modern Illumina patterned flow cells similarly compress quality strings into three or four discrete bins (such as Q2, Q12, Q23, and Q37) to reduce file size with negligible impact on germline variant calls.

### Empirical Calibration and Base Quality Score Recalibration

A Phred score is only trustworthy if its nominal probability matches reality. **Calibration** means that among bases reported at nominal Q30, close to 1 in 1,000 actually disagrees with the true template sequence; among bases reported at Q40, close to 1 in 10,000 disagrees. In practice, raw base-caller lookup tables drift systematically across sequencing cycles, sequence contexts, and flow-cell lanes. Optical crosstalk rises late in the read, certain dinucleotides (especially preceding GG doublets on two-channel or four-channel SBS chemistries) experience elevated dye quenching or phasing lag, and specific tiles or lanes suffer reagent bubbles or focus drift.

We can measure empirical accuracy directly after alignment by counting mismatches against the reference genome at sites NOT listed in catalogs of known human polymorphisms (such as dbSNP), because any mismatch at a truly non-polymorphic site is almost certainly a sequencing error. Suppose an alignment contains 10,000 non-variant bases called at nominal Q35 (predicted p_nom = 10 raised to −3.5, or 0.000316, expecting about 3.2 errors). For early-cycle bases following an AT dinucleotide (Cycle 25), observing 3 mismatches out of 10,000 yields p_emp = 0.00030 and Q_emp = −10 log₁₀(0.00030) = 35.2—well calibrated within +0.2 Q points of nominal (**Figure 2-3b**). For late-cycle bases following a GG dinucleotide (Cycle 140), however, observing 24 mismatches out of 10,000 yields p_emp = 0.00240 and Q_emp = −10 log₁₀(0.00240) = 26.2. The raw base caller overstated confidence by 8.8 Phred points, understating the true error rate nearly eightfold!

![Phred logarithmic curve with PacBio 7-bin compression and empirical versus nominal BQSR calibration plot](../assets/figures/ch02_fig03_phred_calibration_bqsr_v2.png)

**Figure 2-3. Phred quality scores map error probabilities onto a log₁₀ scale that requires empirical recalibration against systematic context drift.** (a) Exact Phred mapping Q = −10 log₁₀(p_err) drops one order of magnitude per 10 Q points, overlaid with PacBio's optional seven-bin quantization step function clamping `[40, 93]` to Q40. (b) Early-cycle AT bases fall along the ideal calibration diagonal (nominal Q35 vs empirical Q35.2), whereas raw late-cycle GG bases show severe overconfidence (nominal Q35 vs empirical Q26.2, −8.8 Q drift); BQSR shifts nominal scores back onto the diagonal.

Why does an 8.8-point calibration error matter downstream? Variant callers compute genotype likelihoods directly from per-base error probabilities p_err. If two late-cycle GG sequencing errors happen to share the same erroneous base at a homozygous reference site, an uncalibrated caller using nominal Q35 assigns them a joint error probability near 10⁻⁷ and may call a spurious heterozygous variant; once recalibrated to Q26.2, each per-base error probability rises 7.59-fold and the joint probability of two simultaneous errors rises 57.5-fold (nearly 60-fold), weakening the erroneous support for a variant call by the same factor so the false call is cleanly rejected.

**Base quality score recalibration** (BQSR) corrects these systematic biases empirically before variant calling. Masking known polymorphic sites so real biological variants are not mistaken for sequencing errors, BQSR tabulates empirical mismatch rates stratified jointly by read group (lane and library), nominal reported Q, machine cycle, and preceding dinucleotide context. It then fits additive residual shifts:

Q_recal = Q_nom + ΔQ_readgroup + ΔQ_cycle + ΔQ_context,

shifting miscalibrated late-cycle GG calls from nominal Q35 down to Q26.2 so reported scores once again align along the identity diagonal in **Figure 2-3b**. Two practical safeguards apply: first, masking real polymorphisms is critical so high-frequency variants do not artificially depress calibrated Q scores; second, on modern binned quality data with few discrete Q levels, BQSR primarily catches unexpected lane failures or severe cycle-context drift rather than reshaping smooth continuous scales.

---

## Mapping Quality From the Posterior Probability of Misplacement

Even after base qualities are perfectly calibrated to Q40, a sequencing read enters alignment without any genomic address tag attached. The aligner must infer which chromosomal coordinate generated the read by comparing it against the entire 3.1-billion-base reference genome.

To formalize placement uncertainty intuitively, imagine trying to determine where a photograph was taken when two different street addresses have buildings with completely identical facades. Even if the photograph is crystal clear (high base quality), without any surrounding neighborhood context in the frame it matches both addresses equally well and the chance of picking the wrong address is 50%. In alignment statistics, each candidate genomic locus x_k (for k = 1, ..., K) produces a likelihood L_k = P(read | true origin = x_k) calculated from the observed matches and mismatches weighted by the read's base error probabilities. Assuming equal prior probability across all candidate loci, Bayes' theorem gives the **posterior probability** that the highest-scoring locus x_best is the true origin:

P(x_best | read) = L₁ / (L₁ + L₂ + ... + L_K),

where L₁ ≥ L₂ ≥ ... ≥ L_K rank candidate alignments from best to worst. Here x_best denotes the highest-scoring candidate genomic locus chosen by the aligner, read denotes not a count of reads but the observed base sequence and quality information of the single sequencing read currently being aligned, and P(x_best | read) is the posterior probability that this single read truly originated from x_best. The probability that the read has been placed at the wrong genomic locus is simply P(wrong) = 1 − P(x_best | read), meaning the complementary probability that this read actually came from another locus and was misaligned. Applying the exact same Phred logarithmic transform defines **mapping quality** ([Li et al. 2008, Genome Research](https://doi.org/10.1101/gr.078212.108)):

MAPQ = −10 log₁₀ P(wrong) = −10 log₁₀(1 − L₁ / Σ_k L_k).

Now test our worked 150-base read inside the duplicated 5-kb locus (Copy A versus Copy B) assuming uniform Q30 bases (error probability ε = 0.001, split equally across the three wrong nucleotides at ε/3 each). First, suppose the read lands entirely inside the 900-base identical core exon, differing from Copy B at d = 0 paralog-specific variants. Because Copy A and Copy B have identical nucleotide sequences across the read, L₁ = L₂ and their **likelihood ratio** is L₁ / L₂ = 1.0. Posterior probability splits evenly at P(Copy A | read) = 1 / (1 + 1) = 0.50, so P(wrong) = 0.50 and exact −10 log₁₀(0.50) = 3.01. Notice why Q40 per-base accuracy (giving a 98.51% probability that the entire 150-base read is error-free!) cannot rescue it: improving base quality raises L₁ and L₂ by the exact same factor, leaving L₁ / (L₁ + L₂) stuck at 0.50. By widespread aligner convention (used by BWA-MEM, minimap2, and most SAM/BAM workflows), whenever two or more alignments tie exactly for the top score, the aligner breaks the tie arbitrarily and assigns MAPQ = 0 to signal zero unique placement confidence.

Now watch what happens as soon as the read overlaps even a small number of paralog-specific variants distinguishing Copy A from Copy B. Matching Copy A while mismatching Copy B at d = 1 Q30 site multiplies the likelihood ratio by (1 − ε) / (ε / 3) = 0.999 / 0.0003333 = 2,997. The posterior probability on Copy A leaps from 0.5000 to 2,997 / 2,998 = 0.999666, cutting P(wrong) to 3.34 × 10⁻⁴ and lifting exact Bayesian MAPQ to 34.8. At d = 2 distinguishing variants, L₁ / L₂ = 2,997² ≈ 8.98 × 10⁶, P(wrong) = 1.11 × 10⁻⁷, and exact Bayesian MAPQ jumps to 69.5. At d = 3 variants, L₁ / L₂ ≈ 2.69 × 10¹⁰ and MAPQ exceeds 104 before practical aligners clamp scores at 60.

<iframe src="../assets/animations/ch02-bayesian-mapq.html" title="How paralog-specific variants shift Bayesian mapping quality" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Posterior probability and mapping quality of a Q40 short read aligned to duplicated paralog copies A and B as zero to four distinguishing variants separate the copies](../assets/animations/ch02-bayesian-mapq.png)

</iframe>

When a 150-base read whose bases all carry high-quality Q40 scores aligns identically to Copy A and Copy B, both origins share fifty percent posterior probability and MAPQ drops to zero. Introducing one, two, and four paralog-specific mismatches against Copy B concentrates posterior mass on Copy A and raises BWA-MEM MAPQ from 0 to 18, 37, and 60.

This contrast reveals the central distinction between base quality and mapping quality: base quality expresses the per-base calling error probability (shaped by signal-to-noise ratio in the chemistry of a single molecule or cluster), whereas mapping quality expresses the probability of misplacement (driven by the uniqueness of that read relative to the rest of the genome). High base quality never substitutes for sequence uniqueness.

### Score Gaps, Repeat Fractions, and Practical Aligner Heuristics

Evaluating exact Bayesian likelihoods across all 3.1 billion genomic positions for hundreds of millions of reads is computationally prohibitive, and real sequencing data combine sequencing errors in reads with true somatic or germline variants in the sample genome (which can differ from the reference by 1–2 bases!) and multi-copy repeat families whose members can exceed the aligner's seed limit. Modern aligners therefore approximate Bayesian MAPQ from the gap between the primary alignment score and the best secondary alignment score, discounted for alignment length, sequence identity, suboptimal hit multiplicity, and repetitive seed coverage.

In BWA-MEM (`bwamem.c`, `mem_approx_mapq_se`), single-end alignment uses default match reward a = 1, mismatch penalty b = 4, and minimum seed length 19. Let `score` be the primary Smith–Waterman alignment score, `sub` be the effective best secondary score (at least `min_seed_len × a = 19`), and l be the alignment span. BWA-MEM computes approximate identity = 1 − (l × a − score) / ((a + b) × l), scales down long alignments smoothly above 50 bp by len_fac = ln(50) / ln(l), sets tmp = len_fac × identity², and calculates:

MAPQ_raw = floor(6.02 × ((score − sub) / a) × tmp² + 0.499).

Notice the role of every factor. If `sub ≥ score` (a tie), MAPQ immediately returns 0. Each mismatch against the secondary locus lowers `sub` by a + b = 5 points, opening the gap `score − sub`. If additional suboptimal alignments exist (`sub_n > 0`), BWA-MEM subtracts `floor(4.343 ln(sub_n + 1) + 0.499)`—since 4.343 ≈ 10 / ln(10), this is literally the Phred penalty 10 log₁₀(sub_n + 1) for splitting posterior probability across `sub_n + 1` competing loci! Finally, the score is clamped to `[0, 60]` and multiplied by `(1 − frac_rep)`, where `frac_rep` is the fraction of the read covered by overly frequent repetitive seeds.

Check these exact numbers on our 150-base read (where `len_fac = ln(50) / ln(150) = 0.7807`, `tmp² = 0.6095`, and `score = 150`; **Table 2-2** and **Figure 2-4a**). At 0 PSVs (`sub = 150`), MAPQ = 0. At 1 PSV (`sub = 145`, gap 5, `sub_n = 0`), `6.02 × 5 × 0.6095 = 18.3`, yielding MAPQ = 18—deliberately more conservative than the idealized 34.8 Bayesian score because one true biological SNP in the sample could erase a single-base difference! Adding one extra suboptimal copy (`sub_n = 1`) subtracts 3 points to give MAPQ = 15, and if half the read falls in repetitive seeds (`frac_rep = 0.5`), BWA-MEM halves MAPQ to 9. At 2 PSVs (`sub = 140`, gap 10), MAPQ rises to 37; at 4 PSVs (`sub = 130`, gap 20), it reaches the ceiling MAPQ = 60.

**Table 2-2. Exact worked MAPQ values under BWA-MEM (`mem_approx_mapq_se`, a = 1, b = 4) and minimap2 (`mm_set_mapq2`, a = 2, b = 4) across our duplicated locus scenarios.**

| Alignment scenario | Read length | Primary / secondary score | Ratio or penalty detail | Aligner MAPQ |
|---|---|---|---|---|
| 0 PSVs (paralog core tie, BWA-MEM) | 150 bp | 150 / 150 | score − sub = 0 | 0 |
| 1 PSV (BWA-MEM, clean seeds) | 150 bp | 150 / 145 | score − sub = 5, sub_n = 0 | 18 |
| 1 PSV + 1 extra copy (BWA-MEM) | 150 bp | 150 / 145 | −4.343 ln(2) = −3 penalty | 15 |
| 1 PSV, 50% of read in repeat seeds (BWA-MEM) | 150 bp | 150 / 145 | scaled by 1 − frac_rep = 0.5 | 9 |
| 2 PSVs (BWA-MEM) | 150 bp | 150 / 140 | score − sub = 10 | 37 |
| 4 PSVs in unique DNA (BWA-MEM) | 150 bp | 150 / 130 | score − sub = 20 (clamped) | 60 |
| 15-kb HiFi core tie (minimap2) | 15,000 bp | 30,000 / 30,000 | x = 1.0000 | 0 |
| 15-kb HiFi with 12 PSVs breaking 10% chains | 15,000 bp | 30,000 / 29,928 | subsc/score0 = 0.90, x = 0.8978 | 60 |
| 15-kb HiFi spanning 5-kb dup + 10-kb flank | 15,000 bp | 30,000 / 10,000 | x = 0.1111 (clamped) | 60 |

For long reads, minimap2 (`hit.c`, `mm_set_mapq2`, default match a = 2, mismatch b = 4) combines both dynamic-programming alignment scores (`dp_max` and `dp_max2`) and minimizer chaining scores (`score0` and `subsc`) into a combined secondary-to-primary ratio x = (dp_max2 × subsc) / (dp_max × score0) ([Li 2018, Bioinformatics](https://doi.org/10.1093/bioinformatics/bty191)). With alignment identity and chain-uniqueness factor `pen_cm`, minimap2 computes:

MAPQ_raw = floor(identity × pen_cm × 40 × (1 − x²) × ln(dp_max / a)),

takes the minimum with an alternative score-gap cap `6.02 × identity² × (dp_max − dp_max2) / a` for long reads, subtracts the same Phred multiplicity penalty `floor(4.343 ln(n_sub + 1) + 0.499)`, and clamps to `[0, 60]` (**Figure 2-4b**).

![BWA-MEM score-gap MAPQ curves and minimap2 secondary-to-primary score ratio MAPQ curves](../assets/figures/ch02_fig04_mapq_bwa_minimap2_v2.png)

**Figure 2-4. Practical aligners approximate Bayesian MAPQ from primary-to-secondary score gaps, repeat fractions, and suboptimal hit counts.** (a) BWA-MEM `mem_approx_mapq_se` for 150-bp reads rises smoothly with `score − sub` from 0 at a tie through 18 (1 PSV) and 37 (2 PSVs) to the ceiling 60 (4 PSVs), while suboptimal hits (`sub_n = 1`) subtract 3 points and repetitive seeds (`frac_rep = 0.5`) cut MAPQ in half. (b) minimap2 `mm_set_mapq2` drops sharply as the combined secondary/primary ratio x approaches 1; a 15-kb HiFi read sustains MAPQ = 60 even at x = 0.898 before collapsing abruptly near x = 1.

Look at the two 15-kb HiFi scenarios in **Table 2-2**. When a 15-kb HiFi read spans our entire 5-kb segmental duplication plus 10 kb of unique flanking DNA, the read aligns to Copy B only across the 5-kb duplicated segment (`dp_max2 = 10,000`, `subsc = 10,000`) while aligning to Copy A across all 15 kb (`dp_max = 30,000`), driving x = (10,000 / 30,000)² = 0.1111 and pinning MAPQ firmly at 60. Even inside a massive duplication exceeding 15 kb, 12 scattered PSVs that disrupt 10% of Copy B's minimizer chains (`subsc / score0 = 0.90`, `dp_max2 = 29,928`) yield x = 0.8978 and (taking idealized identity = 1 and pen_cm = 1) 40 × (1 − 0.8978²) × ln(15,000) = 74.6, still saturating the ceiling at MAPQ = 60.

---

## Dark and Camouflaged Genes in Segmental Duplications

When MAPQ drops to zero inside a duplicated coding region, the consequence is not merely a lower statistical score—it is clinical blindness. Standard germline and somatic variant-calling pipelines filter out reads with MAPQ below 10 or 20 to avoid flooding callsets with paralogous false positives. Any exon whose reads consistently fail that MAPQ filter drops out of diagnostic testing.

Systematic mapping surveys of short-read whole-genome sequencing classified these blind spots into two categories ([Ebbert et al. 2019, Genome Biology](https://doi.org/10.1186/s13059-019-1707-2)). Dark regions suffer severely depleted read depth (fewer than 5 aligned reads) due to extreme GC content, structural complexity, or sequence dropouts. A **camouflaged gene**—representing a large share of inaccessible coding bases—receives abundant, high-quality Q30–Q40 short reads, yet ≥90% of those reads receive MAPQ < 10 (typically MAPQ = 0) because the exon resides inside a nearly identical segmental duplication. Medically vital disease genes including *PMS2* (Lynch syndrome), *SMN1* and *SMN2* (spinal muscular atrophy), *IKBKG* (incontinentia pigmenti), *STRC* (sensorineural hearing loss), and *ABCA7* (Alzheimer disease risk) contain camouflaged exons that remain invisible to routine 100-bp or 150-bp Illumina pipelines even at 30× or 50× whole-genome coverage.

**Figure 2-5a** visualizes this exact mechanism across our 900-base identical core exon flanked by PSVs at −490 bp and +490 bp. Illumina 150-bp reads landing outside the identical core overlap flanking PSVs and map uniquely at MAPQ = 60 (light blue bars). Every 150-bp read landing inside the −450 bp to +450 bp core sees zero distinguishing variants between Copy A and Copy B and turns hollow white at MAPQ = 0, leaving 0.0% uniquely mappable coverage across the core exon despite Q40 base accuracy. Even paired-end short reads with a 350-bp to 500-bp insert span leave the interior of a 900-bp identical block unanchored when both mates land inside the identical core.

![Short-read MAPQ 0 blind spot versus HiFi long-read paralog rescue and GIAB segmental duplication coverage gains](../assets/figures/ch02_fig05_paralog_rescue_coverage_v2.png)

**Figure 2-5. Long reads span flanking paralog-specific variants to rescue camouflaged exons and more than double benchmarked segmental-duplication coverage.** (a) Across Copy A and Copy B sharing a 900-bp identical core exon, 150-bp Q40 short reads map uniquely outside the core (light blue, MAPQ = 60) but collapse to MAPQ = 0 inside the core (white), whereas 15-kb PacBio HiFi reads span flanking PSVs (amber markers) on both sides to anchor uniquely across the entire core at MAPQ = 60 (dark blue). (b) In the Genome in a Bottle challenging medically relevant genes benchmark, adding PacBio HiFi long reads expands coverage of segmental duplications and low-mappability bases from 24.3% to 53.7%, mirroring the complete 0% to 100% rescue of the worked 900-bp core exon.

Replacing 150-bp short reads with 15-kb PacBio HiFi long reads transforms the alignment geometry completely. Every HiFi read traversing the core exon extends thousands of base pairs into flanking sequence on both sides, linking the identical core bases physically on one DNA molecule to multiple flanking PSVs (amber vertical markers in **Figure 2-5a**). That physical linkage breaks the Copy A versus Copy B tie decisively, lifting coverage of the core exon from 0% to 100% at MAPQ = 60. At genome scale, the Genome in a Bottle Consortium demonstrated that integrating PacBio HiFi long reads with short reads expands benchmarked high-confidence coverage of challenging medically relevant autosomal genes across segmental duplications and low-mappability regions from 24.3% to 53.7% ([Wagner et al. 2022, Nature Biotechnology](https://doi.org/10.1038/s41587-021-01158-1)) (**Figure 2-5b**).

### Spanning Flanking Paralog Variants With Long Reads

How long must a read be to rescue a camouflaged exon? The geometric rule is exact and unforgiving: a read centered inside an identical duplicated block of width D must extend past at least one boundary to reach a flanking paralog-specific variant. When the nearest flanking PSV sits at distance ±490 bp from the exon center, any read shorter than 980 bp centered on the midpoint—even one longer than 900 bp that extends slightly past the identical core exon boundary—still fails to reach either flanking PSV and gains zero mapping quality as it grows from 150 bp to 600 bp or even 950 bp.

<iframe src="../assets/animations/ch02-paralog-rescue.html" title="Rescuing a camouflaged exon by extending read length past flanking variants" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Extending a read centered on a 900-base identical paralogous exon from 150 bases to 2,000 bases until it spans flanking paralog-specific variants and flips MAPQ from 0 to 60](../assets/animations/ch02-paralog-rescue.png)

</iframe>

A 150-base read centered inside the 900-base identical core exon never reaches either flanking paralog-specific variant and remains stranded at MAPQ 0. Lengthening the read past 980 bases captures the two nearest flanking variants to lift MAPQ to 37, and spanning additional flanking variants raises it to the ceiling of 60.

The transition is therefore sharply thresholded rather than linear. Increasing short-read length from 100 bp to 150 bp or 250 bp recovers only the outer edges of a 900-bp identical block while leaving its center completely blind. Once read length crosses the physical width of the identical homology tract—thousands to tens of thousands of bases for multi-kilobase segmental duplications—in this idealized geometry MAPQ jumps abruptly from 0 to 60 across the entire exon, unlocking accurate variant calling and haplotype phasing simultaneously. For ultra-long segmental duplications exceeding 20 kb with >99.9% identity, even 15-kb HiFi reads can fall short unless paired with ultra-long nanopore reads or diploid de novo assembly.

### Complete References and the Limits of Quality Scores

It is tempting to assume that once base qualities are calibrated via BQSR and an aligner reports MAPQ = 60, placement is guaranteed to be right. One crucial assumption hides beneath every MAPQ formula above: the summation Σ_k L_k in Bayes' theorem runs ONLY over candidate loci that actually exist inside the reference genome!

Suppose a human individual carries a real segmental duplication copy (Copy B) that is missing, collapsed, or truncated in the GRCh38 reference assembly. When sequencing reads truly originating from Copy B are aligned to GRCh38, the aligner finds only Copy A in the reference index. Seeing zero competing secondary alignments (`sub = 0`, `dp_max2 = 0`), both BWA-MEM and minimap2 assign those misplaced Copy B reads an artificially confident MAPQ = 60. Worse still, every paralog-specific variant distinguishing Copy B from Copy A now piles up on Copy A as a high-depth, Q40, MAPQ-60 apparent heterozygous variant—a false positive indistinguishable from a genuine variant by base quality or mapping quality filters alone.

Two landmark benchmarking advances quantified and remedied this reference-induced artifact. First, synthetic-diploid benchmarks constructed by mixing two highly homozygous, effectively haploid diploid cell lines derived from complete hydatidiform moles (CHM1 and CHM13) separated genuine base-calling errors from alignment errors in difficult repetitive regions, revealing how heavily reference gaps inflate false calls ([Li et al. 2018, Nature Methods](https://doi.org/10.1038/s41592-018-0054-7)). Second, aligning both short and long reads against the gapless, telomere-to-telomere T2T-CHM13 reference genome restores missing paralog copies and pericentromeric duplications to the index, letting misplaced reads migrate to their true genomic homes and cutting false-positive paralogous variant calls substantially ([Chen et al. 2024, Nature Methods](https://doi.org/10.1038/s41592-023-02069-6)).

Reading a sequencing alignment rigorously therefore demands checking all three statistical layers together: whether the sequencing chemistry and BQSR calibration support the claimed per-base error probability p_err, whether read length spans enough flanking sequence divergence to justify MAPQ against competing paralogs, and whether the reference assembly itself represents the full copy-number landscape of the locus. A Q40 base is only as informative as its calibration, and a MAPQ 60 alignment is only as honest as the reference genome against which it was scored.
