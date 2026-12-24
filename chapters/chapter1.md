# Chapter 1. Mutational Signatures in Cancer

Two tumors each carry 10,000 single-base substitutions. In one, a large fraction of the changes replace C with T at sites where the next base is G. In the other, many of the altered cytosines sit between T and either A or T. Counting mutations gives the two tumors the same burden. Reading the neighboring bases gives us two different histories to investigate (Figure 1-1).

![Substitutions → First tumor context → Second tumor contexts](../assets/figures/ch01_fig01_passage_010.png)

**Figure 1-1. Two histories at the same mutation burden.** Each tumor carries 10,000 substitutions. The flanking bases distinguish a cytosine followed by G from one between T and A or T.

<iframe src="../assets/animations/ch01-010.html" title="Central cytosine → Different right flank → C followed by G" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Central cytosine → Different right flank → C followed by G](../assets/animations/ch01-010.png)

</iframe>

A **mutational signature** is a characteristic distribution of mutation types associated with a process that generates or repairs DNA damage. A tumor can carry several signatures. The difficult question is how much of the pattern we can attribute to each process when they act on the same genome.

---

## The Origins of Mutational Signature Research

A chemical lesion lasts until the cell repairs it or copies the damaged strand. How could a researcher working years later recognize the original insult in a tumor (Figure 1-2)?

![Adjacent pyrimidines → Two possible fates](../assets/figures/ch01_fig02_passage_020.png)

**Figure 1-2. The lifetime of a DNA lesion.** Repair can remove a chemical lesion before the cell copies the damaged strand. Replication across a lesion can leave a change that descendants inherit.

<iframe src="../assets/animations/ch01-020.html" title="Damaged template → Changed daughter DNA → Cells carrying T–A" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Damaged template → Changed daughter DNA → Cells carrying T–A](../assets/animations/ch01-020.png)

</iframe>

Follow a damaged G as the cell copies the DNA. After damage and replication, one daughter molecule can carry a stable T–A pair. Further divisions can preserve this change after the original lesion has disappeared.

### How Damage Becomes a Mutation

Ultraviolet light can bond adjacent pyrimidines on one strand of DNA. A reactive product of tobacco smoke can attach to guanine. Both events change the chemistry of DNA. A lesion can disappear through accurate repair, stall a polymerase, or lead to incorporation of an incorrect base. Only some of these encounters leave a stable change in the sequence passed to daughter cells (Figure 1-3).

![UV crosslink → Tobacco adduct → Possible outcomes](../assets/figures/ch01_fig03_passage_030.png)

**Figure 1-3. Two chemical routes to DNA damage.** Ultraviolet light can link adjacent pyrimidines. A reactive product of tobacco smoke can attach to guanine.

<iframe src="../assets/animations/ch01-030.html" title="Methylated C at CpG → T paired with G → One daughter molecule" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Methylated C at CpG → T paired with G → One daughter molecule](../assets/animations/ch01-030.png)

</iframe>

Even in the absence of an external exposure, a methylated cytosine can lose an amino group and become thymine. At a CpG site this leaves a T paired with G. If repair fails to restore the original pair, replication can produce a T–A pair in one daughter molecule. The resulting C-to-T substitution has a recognizable neighbor, the G that was already present. This mechanism explains why the letters beside a mutation carry information about its origin.

### What Early Studies of *TP53* Could See

In 1991, researchers comparing mutations in *TP53* found that substitutions of a G–C pair by a T–A pair were especially common in lung and liver cancers. Colon cancers more often carried transitions, changes between two purines or between two pyrimidines ([Hollstein et al. 1991, Science](https://doi.org/10.1126/science.1905840)). Studying the same gene in several tissues held the available sequence nearly constant. Why, then, did different changes recur in different tissues (Figure 1-4)?

![Initial base pair → After transversion → Within one base class](../assets/figures/ch01_fig04_passage_040.png)

**Figure 1-4. Tissue differences at one gene.** A G–C to T–A substitution was common in lung and liver tumors. Colon tumors more often carried transitions, including exchanges within the pyrimidines.

<iframe src="../assets/animations/ch01-040.html" title="Same gene in tissues → Selection of clones → Patient identity lost" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Same gene in tissues → Selection of clones → Patient identity lost](../assets/animations/ch01-040.png)

</iframe>

The choice of *TP53* also limited what researchers could infer. A mutation in a tumor suppressor must arise and the cell that carries it must survive and expand to be sampled. The spectrum in a driver gene therefore reflects selection as well as mutagenesis. Pooling tumors also conceals whether two kinds of damage occurred together in each patient or separately in different patients.

### Thousands of Observations From One Tumor

Whole-genome sequencing (WGS) changed the unit of observation. Thousands of somatic changes outside known drivers could contribute to one patient's spectrum. An analysis of 7,042 cancers identified 21 validated signatures across 30 cancer classes ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The study combined 507 whole genomes and 6,535 exomes. Its important source of information was the variation among tumors. Some patterns occurred together in one patient but separated in others. Such differences made it possible to infer more than one process in the same tumor (Figure 1-5).

![Genomes then exomes → Cancers](../assets/figures/ch01_fig05_passage_050.png)

**Figure 1-5. The samples behind the first pan-cancer profiles.** The 2013 analysis combined 507 whole genomes and 6,535 exomes. The investigators identified 21 validated signatures across 30 cancer classes.

<iframe src="../assets/animations/ch01-050.html" title="Sequencing territory → Genome-wide calls → Across patients" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Sequencing territory → Genome-wide calls → Across patients](../assets/animations/ch01-050.png)

</iframe>

A later analysis separated single-base substitutions, adjacent doublet substitutions, and small insertions and deletions. The authors also analyzed exomes separately from whole genomes ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). The distinction matters even for one tumor. An exome capture experiment samples a different distribution of sequence contexts from the genome as a whole.

---

## What COSMIC Counts

The [Catalogue of Somatic Mutations in Cancer (COSMIC)](https://cancer.sanger.ac.uk/signatures/) distinguishes a mutation, a category into which it falls, and a signature comprising probabilities across categories. A **mutational catalog** records observed counts for a sample. For instance, single-base substitution signature 1 (SBS1) is a distribution across many categories. A single C-to-T change at a CpG site can be consistent with several distributions (Figure 1-6).

![CpG before change → CpG after change → Catalog entry](../assets/figures/ch01_fig06_passage_060.png)

**Figure 1-6. An event, a channel and a signature.** A single substitution adds one count to a catalog. SBS1 assigns probabilities across channels, so a C-to-T change at a CpG site cannot identify its origin by itself.

<iframe src="../assets/animations/ch01-060.html" title="Context in DNA → Observed change → Compatible profiles" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Context in DNA → Observed change → Compatible profiles](../assets/animations/ch01-060.png)

</iframe>

Locate a cytosine immediately before G. A substitution replaces that cytosine with thymine. Several profiles can put probability on the same observed event.

### Single-Base Substitutions and SBS96

A **single-base substitution** (SBS) replaces one nucleotide with another. Four original bases each have three alternatives, giving 12 oriented substitutions. The two strands of a DNA duplex describe the same event in complementary ways. A G-to-A change on one strand is a C-to-T change on the opposite strand. Representing the original base as a pyrimidine leaves six possibilities, C>A, C>G, C>T, T>A, T>C and T>G (Figure 1-7).

![C substitutions → T substitutions → Flanks and change](../assets/figures/ch01_fig07_passage_070.png)

**Figure 1-7. The dimensions of SBS96.** Each pyrimidine has three possible replacements. For each of the six changes, either flanking base can be A, C, G or T.

A **mutation channel** groups events sharing specified features. For a G-to-A change in 5′-AGC-3′, reverse complement the entire triplet to obtain 5′-GCT-3′. Complement the alternate A to T as well. The [SBS](https://cancer.sanger.ac.uk/signatures/sbs/) channel is `G[C>T]T`. Changing the central letter alone would put the event in the wrong bin. Four possible left neighbors, six substitutions and four right neighbors yield 96 channels. The height of a bar in an SBS96 catalog counts events in one channel.

<iframe src="../assets/animations/ch01-sbs-orientation.html" title="Reading a substitution on the opposite strand" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Reading a substitution on the opposite strand](../assets/animations/ch01-sbs-orientation.png)

</iframe>

The middle base is a G on the original strand. Reading the other strand in its own 5′ to 3′ direction changes both neighbors as well as the substituted base. Each strand records the same event once.

### Doublet Base Substitutions and DBS78

A **doublet base substitution** (DBS) replaces both bases of an adjacent pair in a single event. The change CC>TT preserves length. Treating it as two independent SBS events loses evidence about adjacency and inflates the SBS count. Nearby calls on opposite chromosome copies cannot represent a single doublet on one molecule. When calls arrive separately, evidence that they occur on the same DNA molecules helps assess a proposed merger. Proximity alone cannot establish a shared cause (Figure 1-8).

![Both changes together → Changes on separate DNA](../assets/figures/ch01_fig08_passage_080.png)

**Figure 1-8. Molecular support for a doublet.** The upper and lower rows represent different molecules spanning the same two sites. Only the first pair of rows contains a molecule with both changes.

<iframe src="../assets/animations/ch01-080.html" title="Directed descriptions → Self-complementary → Distinct DBS channels" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Directed descriptions → Self-complementary → Distinct DBS channels](../assets/animations/ch01-080.png)

</iframe>

Why does [DBS78](https://cancer.sanger.ac.uk/signatures/dbs/) have 78 channels? There are 16 possible original pairs and 3 × 3 possible replacements that change both positions, giving 144 directed descriptions. Reverse complementation usually pairs two descriptions. Some describe themselves. The four self-complementary pairs are AT, TA, CG and GC. Each can become any of the other three while changing both bases. Thus 12 descriptions stand alone, and the other 132 form 66 pairs. Together they give 78.

### How ID83 Classifies Small Insertions and Deletions

An **indel** (ID) adds or removes a short stretch of DNA. If a run of six thymidines becomes five, several alignments place the deletion at different positions and produce the same sequence. The length of the run carries more mechanistic information than a choice among equivalent coordinates. During replication the two strands can slip out of register, generating an extra or a missing repeat unit (Figure 1-9).

![Original run → Two alignments → Shared product](../assets/figures/ch01_fig09_passage_090.png)

**Figure 1-9. Equivalent deletion coordinates in a repeat.** Deleting any one T from a run of six gives the same five-base sequence. The gaps show two equivalent alignments.

The [ID83 classification](https://cancer.sanger.ac.uk/signatures/id/) groups one-base events by insertion or deletion, base class and repeat context. Longer events are grouped by length and repeated sequence. Some deletions leave **microhomology**, a short matching sequence at the two ends brought together during repair. In a segment reading AC–GTT–AC, annealing the two AC copies can leave one AC and delete five bases. Such junctions can support a hypothesis about repair, although more than one mechanism can form them.

The [ID83 counting scheme](https://sigprofilersuite.org/SigProfilerMatrixGenerator/Output-ID.html) allocates 24 channels to one-base events. There are two directions, two base classes after accounting for strand and six run-length categories. For longer events the repeat classification has two directions, four length groups (2, 3, 4 and at least 5 bases) and six repeat categories, giving 48 channels. The remaining 11 describe deletions with microhomology. For lengths 2, 3 and 4, the matching tract can be shorter than the deletion in 1, 2 and 3 ways, respectively. The longest group has five tract-length categories. This gives 24 + 48 + (1 + 2 + 3 + 5) = 83. The boundaries reflect a choice about how much sequence detail to keep.

<iframe src="../assets/animations/ch01-090.html" title="Two matching ends → Five bases lost → One matching copy" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two matching ends → Five bases lost → One matching copy](../assets/animations/ch01-090.png)

</iframe>

Table 1-1 compares the information retained by the three classifications. The numbers 96, 78 and 83 are dimensions of the respective measurements. A new signature can be discovered without changing any of them.

**Table 1-1. Each catalog preserves a different feature of the altered sequence.**

| Catalog | One recorded event | Information retained |
|---|---|---|
| SBS96 | G[C>T]T | Central change and two neighbors |
| DBS78 | CC>TT | Joint replacement of adjacent bases |
| ID83 | Loss of a T in a T run | Direction, length and local sequence structure |

### From Somatic Calls to a Matrix

A tumor–normal comparison distinguishes acquired variants from inherited differences. The reference assembly used to call variants also supplies their flanking bases. A region with no reliable coverage provides little information about mutation rates. For each class, every retained event contributes to one channel. With one patient per column, the SBS matrix has 96 rows and its column sums give the retained burdens. A catalog with no events has a total of zero and no defined relative spectrum (Figure 1-10).

![One count per call → SBS matrix dimensions → Empty column frequency](../assets/figures/ch01_fig10_passage_100.png)

**Figure 1-10. The contents of a patient column.** Each retained substitution contributes to one of 96 rows. A patient with zero retained events has a defined count and an undefined relative spectrum.

<iframe src="../assets/animations/ch01-100.html" title="Reference sequence → Normal and tumor → Oriented reference" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Reference sequence → Normal and tumor → Oriented reference](../assets/animations/ch01-100.png)

</iframe>

Use the assembly that supplied the reference sequence. Compare the tumor change from G to A with the matched normal. Reverse complement the reference and record G[C>T]T in this patient's column.

### Opportunity and Propensity

Suppose one context occurs at twice as many callable sites as another. Equal per-site mutation rates would give twice as many expected events in the first context. This is the **sequence opportunity** problem. To transfer a probability profile between territories under equal context-specific rates, multiply each original probability by the target-to-source opportunity ratio and renormalize the profile to sum to one. This calculation requires support in the source territory. Verify whether the reference has already been adjusted before making a correction.

Figure 1-11 asks what would happen if only the number of available sites changed. An excess of events can disappear when we compare rates per callable site.

![Relative event counts and per-site rates under unequal opportunities](../assets/figures/ch01_fig11_sequence_opportunity.png)

**Figure 1-11. Unequal opportunities can change a spectrum even at equal per-site rates.** (a) The first context has twice as many callable sites as the second. Equal rates therefore imply a two-to-one ratio of expected counts. (b) Dividing each count by the corresponding number of sites makes the rates equal. Both panels use the second context as a reference.

<iframe src="../assets/animations/ch01-110.html" title="Equal opportunities → First context doubled → Renormalized share" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Equal opportunities → First context doubled → Renormalized share](../assets/animations/ch01-110.png)

</iframe>

Start with equal shares for two contexts with equal per-site rates. Double the first opportunity while holding the second fixed. Divide its weight by the sum of both weights to recover a probability.

---

## A Cancer Genome as a Mixture of Processes

A mutation catalog tells us how many events fell in each category. It leaves a second set of counts hidden. How many events did each process contribute (Figure 1-12)?

![Observed channels → Proposed origins](../assets/figures/ch01_fig12_passage_120.png)

**Figure 1-12. Two descriptions of the same 100 substitutions.** The first strip orders observed events by channels I, II and III. The second shows one proposed split between processes A and B.

<iframe src="../assets/animations/ch01-120.html" title="Possible exposures → A and B by channel → Channel totals" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Possible exposures → A and B by channel → Channel totals](../assets/animations/ch01-120.png)

</iframe>

Suppose A supplies sixty mutations and B supplies forty. Each column distributes one contribution over three channels. Add across each row to recover the catalog that a researcher can observe.

### From Counts to Probabilities

Pick one event at random from 100 observed substitutions. If 46 belong to channel I, the relative frequency of I is 0.46. This is an exact description of the sample. The probability that a new mutation would fall in I under the same conditions is an unknown property of a model. A sample frequency estimates that probability if the sampled events represent the process of interest.

A **mixture distribution** arises when each event can come from one of several processes. Suppose 60% come from process A and 40% from B. If their respective probabilities of channel I are 0.70 and 0.10, the probability of arriving in I through A is 0.60 × 0.70. The alternative route through B contributes 0.40 × 0.10. The sum is 0.46. This is the law of total probability applied to two mutually exclusive origins (Figure 1-13).

![Shares of A then B → Probability of I → Observed frequency](../assets/figures/ch01_fig13_passage_130.png)

**Figure 1-13. Two routes to channel I.** Process A generates 70% of its events in channel I, compared with 10% for B. The split between processes weights these probabilities.

<iframe src="../assets/animations/ch01-130.html" title="Route through A → Route through B → Probability of I" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Route through A → Route through B → Probability of I](../assets/animations/ch01-130.png)

</iframe>

A contributes 42 percentage points to the probability of I. B contributes another four percentage points. The routes are mutually exclusive, so their probabilities add.

### Inferring an Unobserved Contribution

Suppose two known signatures, A and B, distribute mutations across three pooled channels as in Table 1-2. The smaller catalog is artificial so that each number can be checked by hand.

**Table 1-2. Two signature profiles generate a mixture of 100 substitutions.**

| Channel | A | B | Observed count |
|---|---:|---:|---:|
| I | 0.70 | 0.10 | 46 |
| II | 0.20 | 0.20 | 20 |
| III | 0.10 | 0.70 | 34 |

An **exposure** is the estimated contribution of a signature to a sample, expressed here in mutations. We know how many substitutions fell in each channel. We have no labels telling us which of the 46 events in channel I came from A. Let x denote the unknown expected contribution of A. For a fixed total of 100, B contributes 100 − x. Allowing x to vary between 0 and 100 describes every mixture of these two signatures (Figure 1-14).

![Signature A → Signature B](../assets/figures/ch01_fig14_passage_140.png)

**Figure 1-14. How much information each channel carries.** The bars give probabilities for channels I, II and III. Channel II has the same probability in both profiles and cannot separate the two contributions at fixed burden.

<iframe src="../assets/animations/ch01-140.html" title="A absent → Equal contributions → B absent" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![A absent → Equal contributions → B absent](../assets/animations/ch01-140.png)

</iframe>

At the lower bound all 100 expected mutations come from B. Raising A to 50 leaves 50 for B. At the upper bound A supplies all 100, exhausting the fixed total.

### What Does It Mean to Fit a Model?

A model gives a rule connecting quantities we cannot observe directly to quantities we can measure. Given a proposed value of x, the rule for channel I predicts 0.70x + 0.10(100 − x) = 10 + 0.60x mutations on average. This calculation goes from a hypothesis about processes to a prediction about data. **Model fitting** runs the reasoning in the other direction. We hold the observed data fixed and search for parameter values that make the predictions agree with those data according to a stated criterion.

Try an equal contribution from A and B. The model predicts 35 + 5 = 40 mutations in channel I, 10 + 10 = 20 in II and 5 + 35 = 40 in III. The numbers 40, 20 and 40 are expected counts. A **residual** is an observed value minus its prediction. Our three residuals are 6, 0 and −6. The model underpredicts the first category by exactly as much as it overpredicts the third (Figure 1-15).

![Observed counts → Predicted counts → Observed minus predicted](../assets/figures/ch01_fig15_passage_142.png)

**Figure 1-15. Predictions under an equal mixture.** The model misses the outer channels by six in opposite directions. The signs tell us where predictions fall below or above the observations.

<iframe src="../assets/animations/ch01-142.html" title="Signed sum → Squared residuals → Objective value" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Signed sum → Squared residuals → Objective value](../assets/animations/ch01-142.png)

</iframe>

Their sum is zero. In fact, the sum must be zero for every candidate x because the observed and predicted totals both equal 100. A criterion based on that sum could never choose between mixtures. Squaring the differences first gives 36 + 0 + 36 = 72. A numerical quantity that an estimation procedure seeks to minimize or maximize is its **objective function**. Here the objective is to minimize the sum of squared residuals.

### Following a Parameter Through the Calculation

Changing one contribution affects several channels at once. Moving ten expected events from B to A raises channel I by 10 × (0.70 − 0.10) = 6, leaves II unchanged, and lowers III by 6. The new predictions match all three observations. At x = 70 the discrepancy returns with its sign reversed.

The same calculation works without trying individual values. The prediction in III is 70 − 0.60x. The squared error is therefore

S(x) = [46 − (10 + 0.60x)]² + [20 − 20]² + [34 − (70 − 0.60x)]².

Collecting terms gives S(x) = 2(36 − 0.60x)² = 0.72(x − 60)². A square cannot fall below zero. At x = 60 it reaches zero, so our fitted exposure vector is (60, 40). The **fitted value** in channel I is 46. One number estimates how many mutations arose from a process. The other estimates how many appeared in a sequence category.

Suppose a second tumor has counts (46, 24, 30). The model still predicts 20 for II regardless of x. Matching I alone gives x = 60. Matching III alone gives x ≈ 66.67. Neither satisfies both equations. Least squares places 48 in I and 32 in III, giving x ≈ 63.33 and residuals (−2, 4, −2). The minimum loss is 24 (Figure 1-16).

![Observed counts → Fitted counts → Minimum squared error](../assets/figures/ch01_fig16_passage_144.png)

**Figure 1-16. Residuals in the second tumor.** Every mixture predicts 20 events in II. The fitted counts for I and III each exceed the observations by two.

An estimate may be fractional because it represents an expected contribution across possible catalogs.

<iframe src="../assets/animations/ch01-fitting-signatures.html" title="Changing two exposures and measuring the residuals" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Changing two exposures and measuring the residuals](../assets/animations/ch01-fitting-signatures.png)

</iframe>

The first tumor fixes the black marks at 46, 20 and 34. The colored lengths show expected counts from each signature. Moving ten expected mutations from B to A changes the outer channels by six each, so the squared errors vanish together at the bottom of the curve.

### Why an Exact Fit Can Still Be Uncertain

Imagine using the fitted mixture to generate another 100 mutations. A single draw can land in any of the three channels. The new counts will seldom be exactly 46, 20 and 34. An exact fit to the original catalog therefore leaves an important question open. How much would the estimate change across repetitions of this sampling process?

One way to see the scale of the problem is to change the signature profiles. If A and B differed by only 0.06 in their probabilities for channel I, moving ten expected mutations from B to A would change the expected count by just 0.6. Ordinary sampling variation could easily hide that change. A small residual and a precise estimate of exposure answer different questions (Figure 1-17).

![Probability gap → Expected count changes](../assets/figures/ch01_fig17_passage_146.png)

**Figure 1-17. Sensitivity to similar signatures.** Moving ten expected mutations to A changes the channel I prediction by six counts for the original profiles. A probability difference of 0.06 reduces this signal tenfold.

<iframe src="../assets/animations/ch01-146.html" title="Original catalog → Mean count in I → Sampling deviation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Original catalog → Mean count in I → Sampling deviation](../assets/animations/ch01-146.png)

</iframe>

Imagine sampling another 100 events from the fitted distribution. The average new count in channel I would still be 46. A shift of 0.6 is small beside a standard deviation close to five.

### From One Trial to Many Channels

For one event let X be 1 if the mutation falls in I and 0 otherwise. This **Bernoulli trial** has mean p, because 1 occurs with probability p and 0 with probability 1 − p. Its variance, the expected squared distance from the mean, is p(1 − p). For 100 independent events with the same p, the sum has a **binomial distribution**. Its mean is 100p and its variance is 100p(1 − p). At p = 0.46 the expected count is 46 and its standard deviation is about 5. A count of 50 would hardly be surprising (Figure 1-18).

![I versus all others → I, II and III](../assets/figures/ch01_fig18_passage_150.png)

**Figure 1-18. One event and a fixed total.** For a single trial the other two channels merge into one outcome. Keeping all three counts preserves the distinction between II and III.

<iframe src="../assets/animations/ch01-150.html" title="One event in I → Expected count → Count variance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One event in I → Expected count → Count variance](../assets/animations/ch01-150.png)

</iframe>

Keeping all three channel counts gives a **multinomial distribution**. For counts v₁, v₂ and v₃ totaling n, the probability of one ordered sequence is the product of the channel probabilities, each raised to its observed count. There are n!/(v₁!v₂!v₃!) ways to order those events. Multiplying by that number gives the probability of the unordered catalog. Since the total is fixed, an extra count in one channel has to come at the expense of another.

### A Rate Model for Counts

A different experiment could count mutations over a fixed interval without conditioning on their total. Imagine dividing the interval into m short pieces. In a simple constant-rate model each piece independently contains one event with probability λ/m and otherwise contains none. Here λ is the expected count for the entire interval. The probability of no events is (1 − λ/m) raised to the power m. As the pieces get shorter this approaches exp(−λ). The function exp is the inverse of the natural logarithm (Figure 1-19).

![One occupied piece → Finite partition → Poisson limit](../assets/figures/ch01_fig19_passage_155.png)

**Figure 1-19. Event counts in an interval.** A short piece holds at most one event in the binomial approximation. Making the pieces shorter at fixed expected count leads to Poisson variation.

For a fixed count v, the binomial coefficient counts ways to choose the occupied pieces. Its numerator has v factors close to m, which cancel the v factors of m in (λ/m) raised to the power v. The remaining denominator is v factorial, written v!. Taking the limit gives the **Poisson distribution**, with probability exp(−λ) times λ raised to the power v, divided by v!. The mean of the original binomial count is λ and its variance is λ(1 − λ/m). Both approach λ. This explains the equal mean and variance assumption behind a Poisson model.

<iframe src="../assets/animations/ch01-155.html" title="One empty piece → All m pieces empty → No events in the limit" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One empty piece → All m pieces empty → No events in the limit](../assets/animations/ch01-155.png)

</iframe>

Real cells can experience bursts of damage and changes in repair. A group of mutations from one episode can violate independence. The calculation explains a useful starting model and specifies what a burst would disrupt.

### Conditioning on the Total

Let three independent Poisson counts have expected values μ₁, μ₂ and μ₃. Their sum has a Poisson distribution with mean M = μ₁ + μ₂ + μ₃. To see why, imagine a stream of events with total rate M. Each event independently enters channel i with probability μᵢ/M. Counting all events ignores their labels. Keeping the labels distributes them among the channels (Figure 1-20).

![Poisson means → Expected total → Channel probabilities](../assets/figures/ch01_fig20_passage_157.png)

**Figure 1-20. Conditioning independent counts on their sum.** The Poisson means sum to 100. Dividing each mean by that total gives the channel probabilities for the conditional experiment.

The algebra makes the connection explicit. For counts summing to n, divide the product of their three Poisson probabilities by the probability of a total of n. The factors exp(−μ₁) exp(−μ₂) exp(−μ₃) and exp(−M) cancel. The remaining factorials give n!/(v₁!v₂!v₃!). Dividing the three powers of the means by M raised to n replaces each μᵢ with μᵢ/M. The result is exactly the multinomial probability.

<iframe src="../assets/animations/ch01-157.html" title="Combined rate → Exponential factors → Probability in channel i" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Combined rate → Exponential factors → Probability in channel i](../assets/animations/ch01-157.png)

</iframe>

In our example M = 100 and the means are 46, 20 and 34. A conditional analysis estimates the composition given that 100 events occurred. A model for the total can also address why one tumor accumulated more events than another. That second question requires comparable opportunities for mutation and detection.

### Which Mixture Makes the Observations Most Probable?

A **likelihood** holds the data fixed and varies a model parameter. Write f = x/100 for the fraction from A. The three probabilities are 0.1 + 0.6f, 0.2 and 0.7 − 0.6f. Every proposed f specifies a different experiment that might have generated the observed counts. We can compare two proposals by dividing their probabilities for the same catalog. A ratio above one favors the proposal in the numerator under the assumed model.

Products of small probabilities are cumbersome. A logarithm changes multiplication into addition, and the logarithm of a power is its exponent times the logarithm of its base. Since the natural logarithm increases with its argument, the value of f with the largest probability also has the largest log probability. In Table 1-2 the multinomial coefficient and the contribution 20 log(0.2) are constant across mixtures. The remaining log likelihood is

ℓ(f) = 46 log(0.1 + 0.6f) + 34 log(0.7 − 0.6f).

For example, the difference ℓ(0.6) − ℓ(0.5) is 46 log(46/40) + 34 log(34/40), about 0.90. Exponentiating gives a likelihood ratio of about 2.47. The exact match at f = 0.6 gives only modest evidence over an equal mixture. An estimate of 60 mutations from A says nothing by itself about how strongly the data rule out 50 (Figure 1-21).

![Equal mixture → 60% from A → Observed catalog](../assets/figures/ch01_fig21_passage_160.png)

**Figure 1-21. Comparing proposed exposures.** Both predictions refer to the same 100 observations. Only the two outer counts change when the share of A rises from 0.5 to 0.6.

<iframe src="../assets/animations/ch01-160.html" title="Contribution from I → Contribution from III → Likelihood ratio" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Contribution from I → Contribution from III → Likelihood ratio](../assets/animations/ch01-160.png)

</iframe>

Channel I favors the larger contribution from A. The negative term for III offsets part of that gain, while II cancels. Exponentiating the sum gives the likelihood of the fitted mixture relative to the equal mixture.

### Slopes, Maxima, and Boundaries

Divide a small change in log likelihood by the corresponding change in f. As the increment approaches zero the ratio approaches the derivative, the local slope. The slope of log u with respect to u is 1/u. If u itself changes with f, multiplication by the rate at which u changes converts that slope to units of f. This is the chain rule. The probability of channel I rises at rate 0.6 while that of III falls at rate 0.6. Their contributions to the slope have opposite signs.

ℓ′(f) = 27.6/(0.1 + 0.6f) − 20.4/(0.7 − 0.6f).

At f = 0.5 the slope is 69 − 51 = 18. A small increase improves the fit. At f = 0.6 both terms have magnitude 60. As f grows, the positive term decreases and the negative term becomes more negative. The slope therefore passes from positive to negative exactly once. The **maximum likelihood estimate** is 0.6.

A search for zero slope alone can fail. Suppose the observed counts are (80, 20, 0). Only the first logarithm varies in the expression, and it increases throughout the allowed interval. The best admissible value is f = 1. Even then the expected count in I is only 70. An estimate on a boundary prompts us to examine sampling variation and whether a relevant profile might be missing (Figure 1-22).

![Slopes at f = 0.6 → Boundary case in I](../assets/figures/ch01_fig22_passage_161.png)

**Figure 1-22. An interior optimum and a boundary optimum.** For the first tumor the positive and negative slope contributions balance at 60% from A. With no counts in III, even the largest allowed contribution falls short in I.

<iframe src="../assets/animations/ch01-161.html" title="Slope at f = 0.5 → Slope at f = 0.6 → Slope at f = 0.7" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Slope at f = 0.5 → Slope at f = 0.6 → Slope at f = 0.7](../assets/animations/ch01-161.png)

</iframe>

A positive slope favors increasing the share of A. At 0.6 the two terms cancel. Beyond that point the loss of probability in III outweighs the gain in I.

### When Two Fitting Criteria Disagree

Return to the second tumor with counts (46, 24, 30). Conditional on a mutation falling outside II, the model probability of I is (0.1 + 0.6f)/0.8. The observed fraction is 46/76. Setting the two equal gives f ≈ 0.6404. Least squares gave 0.6333. The likelihood divides the expected 80 events outside II in the observed ratio 46 to 30. Least squares distributes the shortage of four observations equally between the two categories (Figure 1-23).

![I and III observed → Least squares → Likelihood fit](../assets/figures/ch01_fig23_passage_163.png)

**Figure 1-23. Dividing 80 predicted events between two channels.** The second tumor has 76 observations outside II. Least squares adds two to each outer count, while likelihood preserves their observed ratio.

<iframe src="../assets/animations/ch01-163.html" title="Events outside II → Observed share in I → Match at f ≈ 0.6404" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Events outside II → Observed share in I → Match at f ≈ 0.6404](../assets/animations/ch01-163.png)

</iframe>

In the first tumor the two criteria happened to agree. In the second, each gives a defensible answer to a different question about discrepancy. The choice matters most when some mutation categories are rare and others are common. A model for counts supplies a reason for weighting their errors differently.

---

## Discovering Signatures Through Matrix Factorization

The two profiles in Table 1-2 came with their probabilities specified. In the first surveys of cancer genomes, investigators had to learn the profiles from the very tumors whose histories they wanted to explain (Figure 1-24).

![Known profiles A and B → One tumor catalog](../assets/figures/ch01_fig24_passage_170.png)

**Figure 1-24. Unknowns in signature discovery.** The three rows encode channels I through III. Circle areas compare probabilities in panel a and counts in panel b on separate scales. The profile columns are known in the worked example, but discovery starts from the observed catalogs alone.

<iframe src="../assets/animations/ch01-170.html" title="Retain the counts → Profiles to estimate → Exposures to estimate" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Retain the counts → Profiles to estimate → Exposures to estimate](../assets/animations/ch01-170.png)

</iframe>

Keep the observed channel counts fixed. Remove the two supplied profile columns to pose a discovery problem. The contributions must also be learned, so evidence across tumors becomes important.

### How Matrix Multiplication Encodes a Biological Hypothesis

A scalar is one number, such as a burden of 100. A vector is an ordered set of numbers. The vector (46, 20, 34) describes one tumor. Put the two profiles in the columns of a matrix W. Multiplying its first column by 60 and its second by 40 and adding the results produces a **linear combination** of the profiles.

The first entry is the **dot product** of the first row (0.70, 0.10) and the exposure vector (60, 40). Multiply corresponding elements and add, giving 42 + 4 = 46. Repeating that operation for every row produces the expected catalog. Stacking the exposure vectors of all patients side by side gives H. Matrix multiplication performs the same calculation for every channel and every tumor (Figure 1-25).

![Profiles in W → One column of H → Contributions by channel](../assets/figures/ch01_fig25_passage_180.png)

**Figure 1-25. A column of the matrix product.** Each column of W describes a signature. Circle areas use one scale for probabilities in panel a and another for counts in panels b and c. Multiplying by the corresponding exposure gives the two columns of expected contributions in the last panel.

<iframe src="../assets/animations/ch01-180.html" title="Row I → Row II → Row III" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Row I → Row II → Row III](../assets/animations/ch01-180.png)

</iframe>

For n tumors and k signatures the model is V ≈ WH. V has 96 rows and n columns, W has 96 rows and k columns, and H has k rows and n columns. **Nonnegative matrix factorization** (NMF) learns W and H together, with entries at least zero. A process can contribute zero mutations, but it cannot subtract events contributed by a second process. When each column of W sums to one, an entry of H is in units of mutations.

### Measuring the Cost of a Poor Fit

For the first tumor, predictions of 42, 20 and 38 yield residuals of 4, 0 and −4. Squaring and adding gives 32. Its square root is the Euclidean distance between the observed and predicted vectors. Across an entire matrix the square root of the sum of squared residuals is the Frobenius norm. The same loss of 32 would result from errors of this size in channels with thousands of events.

To let the expected count matter, start with the Poisson probability of observing v when the mean is μ. Taking its negative logarithm gives

L(μ) = μ − v log μ + log(v!).

At v greater than zero the slope is 1 − v/μ, negative below v and positive above v. A model free to set a separate mean for every observation would therefore choose μ = v. Subtract the loss of that perfect prediction from L(μ). The factorial terms cancel, leaving

D(v, μ) = v log(v/μ) − v + μ.

This is the contribution of one entry to the generalized **Kullback–Leibler divergence**. The subtracted value depends only on the data, so minimizing the sum still maximizes the Poisson likelihood. When v = 0, observing zero has probability exp(−μ), giving a loss of μ relative to a perfect prediction. A positive observation assigned zero probability instead has infinite loss.

Compare an observation of 6 with a prediction of 2. Its contribution is 6 log 3 − 4 ≈ 2.59. For 104 observed against 100 predicted it is 104 log 1.04 − 4 ≈ 0.079. Both squared errors are 16. A discrepancy of four counts has much less weight against the larger expected count in the Poisson model (Figure 1-26).

![Squared errors → 6 observed, 2 expected → 104 seen, 100 expected](../assets/figures/ch01_fig26_passage_190.png)

**Figure 1-26. Equal residuals under two losses.** Both examples have four more events than predicted. The Poisson divergence gives that excess more weight when the expected count is only two.

<iframe src="../assets/animations/ch01-190.html" title="Observed → Predicted → Squared distance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Observed → Predicted → Squared distance](../assets/animations/ch01-190.png)

</iframe>

Place all three observations in channel order. The prediction moves four events from I to III. Square both discrepancies and add them before taking a square root for Euclidean distance.

### How a Step Downhill Changes the Estimate

An algorithm sometimes needs to find the minimum without an explicit solution. For S(x) = 0.72(x − 60)², the slope is 1.44(x − 60). At x = 50 it is −14.4. The negative sign means increasing the proposed exposure decreases the loss locally. **Gradient descent** subtracts a positive step size times the slope. A step size of 0.5 moves 50 to 57.2. The loss falls from 72 to about 5.64. The slope is smaller at the new value, so the next step is smaller too (Figure 1-27).

![Loss in steps of ten → Loss after each choice](../assets/figures/ch01_fig27_passage_194.png)

**Figure 1-27. Step size and overshoot.** The curve shows squared error at exposures 40, 50, 60, 70 and 80 in that order. Both updates start at 50, where the slope is negative.

<iframe src="../assets/animations/ch01-194.html" title="Initial slope → Step size 0.5 → Step size 2" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Initial slope → Step size 0.5 → Step size 2](../assets/animations/ch01-194.png)

</iframe>

A step size of 2 moves the same starting point to 78.8. The direction was initially favorable, yet the step carried the estimate past 60 and increased the loss. With many signatures there is also a boundary at zero for each weight. A rule that produces a negative exposure needs a way to return to the allowed region.

### Deriving a Multiplicative Rule

To see how a nonnegative update can arise, keep the profiles fixed. Focus on one sample, let h be its exposure vector and let v be its observed count vector. The predicted count in channel i is the sum over components j of Wᵢⱼhⱼ. Increasing one exposure by a small amount changes that prediction in proportion to Wᵢⱼ. Differentiating half the sum of squared errors therefore weights each prediction error by Wᵢⱼ and adds the results.

Write the weighted sum of predictions for component j as P and the weighted sum of observations as Q. The derivative with respect to hⱼ is P − Q. An ordinary downhill step of size η gives hⱼ − η(P − Q). When hⱼ and P are positive, choosing η = hⱼ/P changes this expression to hⱼQ/P. Every term is nonnegative. This particular choice explains the ratio and preserves the constraint. Nonnegativity alone would not prove that an arbitrary update decreases the loss (Figure 1-28).

![Weighted predictions → Weighted observations → Derivative for h](../assets/figures/ch01_fig28_passage_198.png)

**Figure 1-28. The two weighted sums in an exposure update.** P and Q weight predictions and observations by the same signature column w. Their difference gives the derivative of half the squared error with respect to the exposure h.

<iframe src="../assets/animations/ch01-198.html" title="Ordinary descent → Positive adaptive step → Multiplicative update" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Ordinary descent → Positive adaptive step → Multiplicative update](../assets/animations/ch01-198.png)

</iframe>

Begin with a step against the derivative. For positive exposure and positive P, use their ratio as the step size. The subtraction cancels the old exposure, leaving a nonnegative product.

### Why the Algorithm Alternates

The preceding calculation treats the profiles as known. When the profiles must also be learned, each exposure estimate changes the information available about the profiles. One way to manage this dependence is to update one matrix at a time (Figure 1-29).

![Update H at fixed W → Update W at fixed H](../assets/figures/ch01_fig29_passage_200.png)

**Figure 1-29. Alternating the two estimates.** A prime denotes a transpose and division applies entry by entry. The first update holds the profiles fixed, while the second uses the revised exposures.

One **multiplicative update** for squared error multiplies each entry of H by the corresponding entry of WᵀV divided by that of WᵀWH. Transposing W swaps rows and columns. The numerator measures agreement of the signature with the observations. The denominator measures agreement with the current prediction. If these are 12 and 10, an exposure of 50 rises to 60. Positive starting values and positive denominators keep the estimates nonnegative. A zero starting value would remain trapped at zero.

<iframe src="../assets/animations/ch01-200.html" title="One update ratio → Positive start → Zero start" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One update ratio → Positive start → Zero start](../assets/animations/ch01-200.png)

</iframe>

With H fixed, the analogous ratio for W is VHᵀ divided element by element by WHHᵀ. Alternating these updates can reduce the loss until improvement becomes negligible. A different loss requires its own update. Convergence says that the iteration has settled. It gives no guarantee that another initialization could not produce a better solution.

### A Local Solution and a Global Solution

A **local minimum** has no better point within a sufficiently small neighborhood. A global minimum has no better point anywhere in the allowed region. For fixed W the squared error is a convex function of H. Along a straight line between two exposure matrices the loss cannot rise above the line joining their losses. A local minimum in that subproblem is global, though several solutions can tie.

When both factors vary the geometry changes. For a single observation of 1, the pairs (W, H) = (1, 4) and (4, 1) both predict 4 and incur squared error 9. Their midpoint (2.5, 2.5) predicts 6.25 and incurs an error of 27.5625. This violates the convexity condition. The example demonstrates a loss of joint convexity. It does not prove that a particular cancer dataset has several distinct local minima. Repeated starts help assess that empirical question (Figure 1-30).

![W across and H up → Squared loss](../assets/figures/ch01_fig30_passage_205.png)

**Figure 1-30. A midpoint that costs more than either endpoint.** The two endpoints exchange W and H. Halfway between them both factors equal 2.5. The loss for an observation of one rises above the endpoint losses.

<iframe src="../assets/animations/ch01-205.html" title="First endpoint → Midpoint → Second endpoint" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First endpoint → Midpoint → Second endpoint](../assets/animations/ch01-205.png)

</iframe>

The first pair predicts four. Average the two factor pairs before multiplying them and the prediction rises to 6.25. The second endpoint restores the original loss, disproving joint convexity.

### When Two Answers Fit Equally Well

Multiplying one profile by two and halving its exposures leaves every prediction unchanged. Normalizing profiles removes this scale ambiguity. Exchanging their labels still changes nothing. A more serious ambiguity occurs if every patient carries the same mixture in the same proportions. The catalogs then vary only in magnitude. Their matrix has rank one, meaning that one independent direction spans all its columns. Many pairs of biological processes could explain that direction. The number of independent patterns in a sample can be smaller than the number of processes that generated it (Figure 1-31).

![Order A then B → Order B then A → Same expected counts](../assets/figures/ch01_fig31_passage_210.png)

**Figure 1-31. Exchanging the labels of two signatures.** Interchanging both profile columns and their matching exposures leaves the expected counts unchanged. The order of the components carries no biological identity.

<iframe src="../assets/animations/ch01-210.html" title="A in channel I → Rescale the factors → Same prediction" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![A in channel I → Rescale the factors → Same prediction](../assets/animations/ch01-210.png)

</iframe>

Focus on the contribution of A to the first channel. Double its unnormalized column while halving its exposure. The product is unchanged, which is why unit column sums matter for interpreting exposure.

---

## How Many Processes Can the Data Resolve?

Adding a third process gives a model more freedom to follow the data. Distinguishing a recurrent process from a few chance deviations requires a comparison across tumors and across fits (Figure 1-32).

![Probability of II → Events in channel II](../assets/figures/ch01_fig32_passage_220.png)

**Figure 1-32. Where a third profile could help.** Both supplied profiles assign the same probability to II. The second tumor's extra four observations in this channel could reflect sampling variation.

<iframe src="../assets/animations/ch01-220.html" title="Second tumor → Excess in II → Competing explanations" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Second tumor → Excess in II → Competing explanations](../assets/animations/ch01-220.png)

</iframe>

Inspect the three channels before adding a process. Changing the current mixture cannot remove the excess in II. Look across tumors for evidence that this discrepancy recurs.

### Reconstruction Error and Overfitting

Allow a separate profile for every tumor and the model can reproduce every catalog exactly. This limiting case explains nothing about shared damage. In **overfitting**, a model learns accidents of sampling that fail to recur in new observations. Adding a component cannot increase the best achievable fit error in an unpenalized model, because the extra exposure can always be set to zero. Error alone therefore favors complexity.

A more informative comparison learns profiles on one set of tumors and asks how well they describe other tumors. If the new tumors are used to fit exposures, some of their data have already entered the fit. A stricter prediction test estimates those exposures on a subset of events and evaluates the remaining events. A rare process confined to one tumor type can vanish from a small training set. Which patients enter each group matters as much as their number (Figure 1-33).

![Data reused → Events held out](../assets/figures/ch01_fig33_passage_230.png)

**Figure 1-33. Two ways to use a held-out tumor.** Estimating exposures uses some information about a new tumor. Reserving events from that tumor for scoring separates estimation from evaluation.

<iframe src="../assets/animations/ch01-230.html" title="Training tumors → Exact reconstruction → Unseen tumor" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Training tumors → Exact reconstruction → Unseen tumor](../assets/animations/ch01-230.png)

</iframe>

How could one check a profile that recurs in many samples because all were sequenced in the same way? [Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477) sought tumors in which one candidate signature dominated or the contributing signatures favored different mutation types. That choice made it easier to identify individual calls to check by resequencing or inspecting the original reads. Some candidates failed validation. For others, suitable material or reads were unavailable. Failure to reproduce an observation and lack of an opportunity to test it are different outcomes.

### Resampling and Stability

A **bootstrap** imitates repeated sampling by drawing with replacement from observed data. Drawing 100 events from the three-channel example using probabilities 0.46, 0.20 and 0.34 gives a new catalog. Repeating the fit on many such catalogs shows how much the estimated mixture varies at fixed burden. Sampling whole patients instead asks whether the cohort supports a profile without relying on a few influential tumors. Neither procedure repairs a biased variant caller (Figure 1-34).

![Event pool → Resample patients → Optimizer variation](../assets/figures/ch01_fig34_passage_240.png)

**Figure 1-34. Three ways to repeat an analysis.** Resampling events tests uncertainty at fixed burden. Resampling patients changes cohort composition. Random starts change the search while holding the observations fixed.

<iframe src="../assets/animations/ch01-240.html" title="Sampling probabilities → 100 draws → Repeated catalogs" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Sampling probabilities → 100 draws → Repeated catalogs](../assets/animations/ch01-240.png)

</iframe>

Random starts address a third question. With the data held fixed, does the optimizer repeatedly find the same profiles? Runs can return the same components in different orders. To compare them, first match profiles across runs and then examine how much each varies. Two profiles that combine into one on half the runs may have a stable sum and unstable individual contributions.

### What the Angle Between Profiles Measures

The length of a vector is the square root of its dot product with itself. Dividing by that length removes magnitude. The dot product of two such unit vectors is their **cosine similarity**. The profiles (3, 4) and (6, 8) have lengths 5 and 10. Their dot product is 50, so the cosine is 50/(5 × 10) = 1. Their Euclidean distance is 5. One comparison detects a shared shape and the other retains differences in scale (Figure 1-35).

![Two channel counts → Vector lengths](../assets/figures/ch01_fig35_passage_250.png)

**Figure 1-35. Shared direction at different burdens.** The points at (3, 4) and (6, 8) lie along the same ray from the origin. They differ by five units despite having cosine similarity one.

<iframe src="../assets/animations/ch01-250.html" title="Dot product → Product of lengths → Cosine similarity" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Dot product → Product of lengths → Cosine similarity](../assets/animations/ch01-250.png)

</iframe>

Pearson correlation takes the cosine after subtracting each vector's mean. Subtracting a constant from every channel leaves a correlation unchanged, yet it changes the relative contribution of rare channels. A perfectly flat profile has zero variance and hence no defined correlation. Its cosine with a nonzero catalog remains defined. Even a very high cosine can obscure a small systematic residual at a biologically distinctive channel.

### How a Prior Can Reduce the Number of Components

A **prior distribution** describes plausible parameter values before the current observations are considered. Bayes' rule assigns each candidate value a posterior weight proportional to its likelihood times its prior weight. For instance, if two explanations start with odds of 1 to 4 and the data favor the first by a factor of 8, the posterior odds are 2 to 1 (Figure 1-36).

![Prior odds → Posterior odds](../assets/figures/ch01_fig36_passage_260.png)

**Figure 1-36. Prior and posterior weight.** Each strip lists the first explanation before the second. Evidence favoring the first by a factor of eight reverses their ranking.

<iframe src="../assets/animations/ch01-260.html" title="Prior weights → Likelihood weighting → Posterior share" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Prior weights → Likelihood weighting → Posterior share](../assets/animations/ch01-260.png)

</iframe>

Bayesian NMF can assign a scale parameter to each component. A small scale favors very small contributions. Estimating the scales from the data allows a component with little independent support to shrink toward zero. This strategy is called **automatic relevance determination**. The inferred number depends on the prior and the assumed noise model. The 2020 comparison of SigProfiler and SignatureAnalyzer illustrates why the agreement between distinct extraction approaches is informative.

---

## Assigning Known Signatures to a Tumor

Once independent studies have characterized a set of signatures, a new tumor poses a narrower question. Which combinations of those profiles could account for its catalog (Figure 1-37)?

![Reference A and B → Unknown exposures → Observed catalog](../assets/figures/ch01_fig37_passage_270.png)

**Figure 1-37. A fixed reference and a new patient.** Each reference column assigns probabilities to three channels. The circles in panel a scale with probability, those in panel c with counts. Crosses mark the unknown exposures. A new patient's counts must be explained by choosing exposures for those fixed columns.

<iframe src="../assets/animations/ch01-270.html" title="B alone → Equal mixture → 60% A and 40% B" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![B alone → Equal mixture → 60% A and 40% B](../assets/animations/ch01-270.png)

</iframe>

Use B alone to predict the three counts. Give each profile half the total burden and watch the outer channels become equal. Raising the share of A to 60% recovers the first tumor's counts.

### A Reference Changes the Unknowns

In *de novo* extraction, both the profiles W and the exposures H are unknown. In **reference fitting**, W is supplied by a catalog such as COSMIC. One tumor can now inform its own exposure vector. The answer depends on which columns the investigator allowed. If the true process is missing, a combination of other columns can mimic it.

Ordinary least squares chooses coefficients that minimize the sum of squared residuals. A negative coefficient may improve the fit by canceling part of another profile. **Nonnegative least squares** restricts the solution to coefficients at least zero. In Table 1-2 a fraction f predicts a channel I proportion of 0.1 + 0.6f. An observed proportion of 0.04 would imply f = −0.1 from this channel alone. Under the constraint, the closest attainable value for this channel is 0.1. The remaining discrepancy deserves inspection. A fitted zero at a boundary can arise from noise or an inadequate reference (Figure 1-38).

![Channel I proportions → Smallest possible gap](../assets/figures/ch01_fig38_passage_280.png)

**Figure 1-38. A boundary imposed by nonnegative exposures.** Channel I must occupy between 10% and 70% of every allowed mixture. A frequency of 4% falls below the entire interval.

<iframe src="../assets/animations/ch01-280.html" title="Match channel I → Unconstrained solution → Closest feasible fit" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Match channel I → Unconstrained solution → Closest feasible fit](../assets/animations/ch01-280.png)

</iframe>

Ask which fraction of A would match channel I alone. An exact match would require a negative contribution. Stopping at zero leaves a discrepancy worth investigating.

### How Good Is the Fit?

The best available mixture can still predict a tumor poorly. **Goodness of fit** describes how closely the predictions reproduce the observations. To judge a discrepancy, compare it with the variation expected if the model were correct.

Return to the second tumor, with counts (46, 24, 30). Every mixture gives channel II probability 0.20. In 100 independent draws this count has mean 20 and standard deviation √(100 × 0.20 × 0.80) = 4. The excess of four is one standard deviation. Changing the mixture cannot eliminate the residual, yet sampling alone could readily produce a discrepancy this large.

Now imagine counts (4600, 2400, 3000). The observed proportions are identical. Channel II has an expected count of 2000 and a standard deviation of 40. Its excess of 400 is ten standard deviations. The cosine similarity between observed and fitted vectors is unchanged because both vectors grew by the same factor. The evidence against a shared probability of 0.20 has changed dramatically.

Here the channel probability was fixed in advance. For a general check, simulate catalogs from the fitted model, refit each simulated catalog under the same constraints and compare the resulting losses with the original loss. Refitting gives the simulated catalogs the same opportunity to reduce their errors as the observed catalog. A large unexplained discrepancy can motivate a search for a missing process, a biased measurement or dependence among events.

In Figure 1-39 the two catalogs have the same proportions. Which feature of the comparison changes when more mutations become available?

![Channel II proportions and standardized deviations for two catalog sizes](../assets/figures/ch01_fig39_sampling_scale.png)

**Figure 1-39. The same proportion can give very different evidence against a model.** (a) For both catalogs, compare the 24% observed in channel II with the 20% expected under either signature. The gap is four percentage points in both cases. (b) The excess rises from one to ten standard deviations as the catalog grows from 100 to 10,000 mutations.

<iframe src="../assets/animations/ch01-285.html" title="100 observations → 10,000 observations → Standardized excess" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![100 observations → 10,000 observations → Standardized excess](../assets/animations/ch01-285.png)

</iframe>

In the smaller catalog four extra events equal one standard deviation. Multiplying the burden by 100 multiplies the standard deviation by only ten. The same four percentage points now correspond to ten standard deviations.

### Attributing One Event

For a mutation in channel I of Table 1-2, the expected contributions are 42 from A and 4 from B. Conditional on observing that channel, the probability of A under the model is 42/46, about 91%. For channel II the corresponding probability is 12/20, exactly the original 60%. Even a perfectly reconstructed catalog leaves the origin of an individual mutation uncertain (Figure 1-40).

![All events → Channel I → Channel II](../assets/figures/ch01_fig40_passage_290.png)

**Figure 1-40. What the channel tells us about origin.** Each strip gives expected contributions from A then B. Seeing channel I favors A, while seeing II leaves the original 60% probability unchanged.

<iframe src="../assets/animations/ch01-290.html" title="Route through A → Route through B → A given channel I" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Route through A → Route through B → A given channel I](../assets/animations/ch01-290.png)

</iframe>

Of sixty expected events from A, forty-two enter channel I. Four more arrive through B. Restrict the denominator to this channel to get a probability near 91% for A.

### Where Software Choices Enter the Inference

[SigProfilerExtractor](https://github.com/AlexandrovLab/SigProfilerExtractor) compares solutions across repeated decompositions. SignatureAnalyzer uses Bayesian factorization to learn how many components receive support. [sigminer](https://shixiangwang.r-universe.dev/sigminer/doc/manual.html) provides both extraction and fitting, including quadratic programming for fitting fixed profiles. Quadratic programming is applicable because expanding a squared residual gives a quadratic function of the exposures with linear nonnegativity constraints. MutationalPatterns includes strict refitting and bootstrap comparisons that help assess small contributions ([Manders et al. 2022, BMC Genomics](https://doi.org/10.1186/s12864-022-08357-3)) (Figure 1-41).

![Two unknown matrices → Fixed profiles → Stability](../assets/figures/ch01_fig41_passage_300.png)

**Figure 1-41. Different targets of signature analysis.** Discovery estimates shared profiles and their contributions. Fitting fixes the profile columns. A bootstrap can then test how much a small fitted contribution varies.

<iframe src="../assets/animations/ch01-300.html" title="Fixed columns → Allowed contribution → Quadratic loss" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Fixed columns → Allowed contribution → Quadratic loss](../assets/animations/ch01-300.png)

</iframe>

Two reports can use exactly the same software and make different claims. One discovers a profile shared by several tumors. Another attributes events to a fixed set of profiles. The method description should identify the unknowns, the reference version, the loss function and the evidence that the answer is stable.

---

## What the Signatures Revealed About Cancer

A signature gains a biological interpretation when its distribution across tumors agrees with independent evidence about exposure, enzyme activity or DNA repair. Each type of evidence rules out different explanations (Figure 1-42).

![Adjacent pyrimidines → Both bases changed → Associated patterns](../assets/figures/ch01_fig42_passage_310.png)

**Figure 1-42. Independent clues to a mechanism.** An adjacent doublet and a substitution pattern can carry evidence about the same exposure. Their counts belong to separate catalogs.

<iframe src="../assets/animations/ch01-310.html" title="Possible UV lesion → Doublet evidence → Compare across tumors" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Possible UV lesion → Doublet evidence → Compare across tumors](../assets/animations/ch01-310.png)

</iframe>

Ultraviolet damage can link adjacent pyrimidines. A CC-to-TT event contributes once to the doublet catalog. Co-occurrence with SBS7 profiles provides another clue to the proposed exposure.

### Age, Cell Lineage, and Normal Tissues

The early pan-cancer study found a strong association between age at diagnosis and the burden of its signature 1A/B in many tissues. A plausible mechanism is the progressive accumulation of substitutions at methylated cytosines. A regression of counts on age estimates an average change per year in the sampled population. The intercept need not be a literal mutation burden at birth. Patients of different ages also differ in cell history and exposures.

Whole genomes of normal lymphocytes provide an independent perspective. Naive B and T cells carried SBS1 and a prominent blood-associated background. Memory cells also carried contributions from additional processes ([Machado et al. 2022, Nature](https://doi.org/10.1038/s41586-022-05072-7)). A process observed in cancer can operate long before transformation. A tumor's catalog includes the history of the cell from which it arose (Figure 1-43).

![B lymphocytes → T lymphocytes → Memory cells](../assets/figures/ch01_fig43_passage_320.png)

**Figure 1-43. Mutations in normal cell lineages.** Normal naive B and T cells carried SBS1 and a blood-associated background. Memory cells also showed contributions from additional processes.

<iframe src="../assets/animations/ch01-320.html" title="Methylated CpG → Stable substitution → Diverging histories" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Methylated CpG → Stable substitution → Diverging histories](../assets/animations/ch01-320.png)

</iframe>

A methylated cytosine can change in a normal cell. A stable substitution can persist after replication. A tumor lineage can inherit mutations that predate its transformation.

### APOBEC Activity and Local Clusters

APOBEC cytidine deaminases act on single-stranded DNA. Deamination creates uracil. Copying across uracil can produce a C-to-T substitution, whereas removal of uracil and subsequent processing of the site can produce other outcomes. SBS2 and SBS13 capture related patterns enriched for changes at cytosines with a preceding T and a following A or T (Figure 1-44).

![Following A → Following T → Related patterns](../assets/figures/ch01_fig44_passage_330.png)

**Figure 1-44. Sequence preference and spatial clustering.** APOBEC-associated patterns favor cytosines between T and A or T. A catalog retains these contexts but loses the distances between genomic positions.

<iframe src="../assets/animations/ch01-330.html" title="Single-stranded DNA → Uracil after deamination → One copying outcome" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Single-stranded DNA → Uracil after deamination → One copying outcome](../assets/animations/ch01-330.png)

</iframe>

The original pan-cancer analysis found localized clusters in several cancer types ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The distribution along a chromosome adds evidence that the 96 counts discard. **Kataegis** describes a local cluster of mutations. If successive mutations lie unusually close together, share the same strand orientation and occur in compatible contexts, a localized episode of damage becomes plausible. Shuffling mutations uniformly across a chromosome is a poor comparison when coverage and susceptible contexts vary. A useful null model preserves the parts of the genome in which such events could have been detected.

### Environmental Damage and DNA Repair

Table 1-3 gives examples of how a proposed mechanism draws support from several kinds of evidence. A signature name indexes a statistical pattern. The interpretation of that pattern can change when the reference is revised.

**Table 1-3. Distinct observations support different mechanistic interpretations of cancer signatures.**

| Pattern | Proposed process | Supporting observation |
|---|---|---|
| SBS1 | Deamination of methylated cytosine | C>T at CpG sites and accumulation with age |
| SBS2 and SBS13 | APOBEC activity | Shared sequence preferences and distinct repair outcomes |
| SBS4 | Tobacco-associated damage | C>A enrichment and transcriptional strand asymmetry |
| SBS7a and SBS7b, DBS1 | Ultraviolet damage | Changes at adjacent pyrimidines, including CC>TT |
| SBS3 | Defective homologous recombination | Co-occurrence with characteristic deletion and rearrangement patterns |
| SBS6 and related profiles | Defective mismatch repair | Substitutions accompanied by instability in repeat tracts |
| SBS10a and SBS10b | Defective polymerase epsilon proofreading | Characteristic substitution contexts in tumors with proofreading defects |

In melanoma, the coincidence of CC>TT doublets and SBS7a or SBS7b provided a way to connect two independently tabulated classes of mutation. Analyses of tobacco-associated cancers likewise identified a doublet pattern, DBS2, associated with SBS4 ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). Among indels, ID1 and ID2 emphasize additions and losses, respectively, of a T in a long T run. Replication slippage explains why the run length matters. Mismatch repair usually corrects many such errors. A defect in the exonuclease activity of polymerase epsilon affects an earlier safeguard, the proofreading of newly incorporated bases during replication.

Damage on the transcribed strand can stall RNA polymerase and recruit repair. An excess of mutations on the opposite strand after accounting for opportunities can therefore implicate a repair mechanism. The record also depends on which base was damaged. A C>A event written in pyrimidine orientation can reflect damage to the complementary G.

The orientation convention explains a seemingly contradictory observation. In the 2013 analysis, signature 4 showed more C>A changes with the C on the transcribed strand. If damage occurred on the G opposite that C, the damaged G was on the untranscribed strand. Preferential repair of lesions on the transcribed strand would leave just such an excess. In the same study the authors split each of the 96 channels by transcriptional strand for mutations in transcribed regions, giving 192 categories ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)) (Figure 1-45).

![Before substitution → After substitution → Strand-specific channels](../assets/figures/ch01_fig45_passage_340.png)

**Figure 1-45. Which strand carried the damage.** The same base pair can be described from either strand. A C-to-A call on the transcribed strand may reflect damage to G on the untranscribed strand.

<iframe src="../assets/animations/ch01-340.html" title="G on untranscribed DNA → Stable pair change → Pyrimidine convention" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![G on untranscribed DNA → Stable pair change → Pyrimidine convention](../assets/animations/ch01-340.png)

</iframe>

Locate a lesion on the G opposite a transcribed C. After replication the G–C pair can become a T–A pair. Reading from the C side records a C-to-A event on the strand opposite the original lesion.

### Repair Deficiency and the Limits of a Genomic Record

Homologous recombination can use an intact DNA copy to repair a double-strand break. Loss of this capacity can favor alternative repair routes. HRDetect combined several mutation features to estimate the probability of deficient BRCA1 or BRCA2 protein function in breast tumors ([Davies et al. 2017, Nature Medicine](https://doi.org/10.1038/nm.4292)). Combining evidence across mutation classes helped identify tumors whose history suggested deficient repair even when a germline variant alone would have missed the pattern (Figure 1-46).

![Intact DNA template → Repair choices → Genomic record](../assets/figures/ch01_fig46_passage_350.png)

**Figure 1-46. Repair capacity and the record of past damage.** Homologous recombination can use an intact copy as a template. Alternative repair can leave deletions or rearrangements that help interpret an SBS3 pattern.

<iframe src="../assets/animations/ch01-350.html" title="Deficient period → Repair restored in B → Persistent history" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Deficient period → Repair restored in B → Persistent history](../assets/animations/ch01-350.png)

</iframe>

A genomic record accumulates over time. If a later alteration restores repair, mutations acquired during the deficient period remain. A historical signature by itself cannot establish current drug sensitivity.

---

## What a Tumor Genome Can Resolve

Two tumors can share a mutation spectrum and differ in the timing of the processes that produced it. A final interpretation must respect the information that survives in the specimen (Figure 1-47).

![Earlier damage → Later damage](../assets/figures/ch01_fig47_passage_360.png)

**Figure 1-47. Information preserved by an endpoint catalog.** A final spectrum can combine mutations acquired before and after a gain. The spectrum alone does not retain that order.

<iframe src="../assets/animations/ch01-360.html" title="Two possible origins → Only A gained → Timing remains open" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two possible origins → Only A gained → Timing remains open](../assets/animations/ch01-360.png)

</iframe>

An old mutation may lie on either homolog. A gain duplicates only the A homolog in this example. A single mutant copy can therefore reflect an old event on B or a later mutation.

### Power, Purity, and the Territory Sequenced

When p is small, the chance of observing zero events of a distinctive type in n independent draws is (1 − p) raised to n. At p = 0.01 that probability is about 37% for 100 draws and less than 0.01% for 1,000. An exome with few events can miss a real process even after correcting for sequence opportunity. Low tumor purity can preferentially hide variants carried by only a fraction of tumor cells. Preparation artifacts can instead add a reproducible pattern (Figure 1-48).

![One draw misses → 100 draws → 1,000 draws](../assets/figures/ch01_fig48_passage_370.png)

**Figure 1-48. A real process can escape detection.** For a type with probability 0.01, the chance of seeing no events falls from about 37% in 100 draws to less than 0.01% in 1,000 draws.

<iframe src="../assets/animations/ch01-370.html" title="One miss → One block of 100 → Ten independent blocks" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One miss → One block of 100 → Ten independent blocks](../assets/animations/ch01-370.png)

</iframe>

Begin with the chance of missing the event once. Multiply the miss probability across 100 independent draws. Requiring ten such blocks to miss the event reduces the probability to about 0.0043%.

### Relative Time and Identifiability

A mutation copied during a later chromosomal gain can be present on two copies, whereas a mutation acquired after the gain may be present on just one. Comparing the catalogs of earlier and later events revealed changes in the processes active during cancer evolution ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A single-copy mutation on a chromosome that escaped duplication can also be old. Timing therefore requires an explicit model of which copies were gained (Figure 1-49).

![Original homologs → Three copies after gain → Ambiguous multiplicity](../assets/figures/ch01_fig49_passage_380.png)

**Figure 1-49. When a mutation can date a gain.** After a gain of A, a pre-existing mutation on A has two copies. A mutation on B has one, even if it arose before the gain.

<iframe src="../assets/animations/ch01-380.html" title="First possible process → Same observed spectrum → Additional evidence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First possible process → Same observed spectrum → Additional evidence](../assets/animations/ch01-380.png)

</iframe>

**Identifiability** asks whether different parameter values can produce the same observations. If two profiles coincide over the territory sequenced, only their combined exposure is identifiable. More coverage of the same sites cannot separate them. A second class of mutation, a strand-specific pattern or an independently measured repair defect can distinguish histories that remain equally plausible in an SBS catalog.
