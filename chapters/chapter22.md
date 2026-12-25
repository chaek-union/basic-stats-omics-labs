# Chapter 22. Mutational Signatures in Cancer

Two tumors each carry 10,000 single-base substitutions. In one, a large fraction of the changes replace C with T at sites where the next base is G. In the other, many of the altered cytosines sit between T and either A or T. Counting mutations gives the two tumors the same burden. Reading the neighboring bases gives us two different histories to investigate (**Figure 22-1**).

![Two tumors with the same burden](../assets/figures/ch22_fig01_contexts_v3.png)

**Figure 22-1. Two tumors with the same burden.** Both tumors carry 10,000 substitutions. The first pattern involves a C followed by G. In the second, T precedes the altered C and either A or T follows it.

A **mutational signature** is a characteristic distribution of mutation types associated with a process that generates or repairs DNA damage. A tumor can carry several signatures. The difficult question is how much of the pattern we can attribute to each process when they act on the same genome.

---

## The Origins of Mutational Signature Research

A chemical lesion lasts until the cell repairs it or copies the damaged strand. How could a researcher working years later recognize the original insult in a tumor?

A lesion can vanish while a substitution persists. The distinction depends on what the cell copies before it repairs the damage.

### How Damage Becomes a Mutation

Ultraviolet light can bond adjacent pyrimidines on one strand of DNA. A reactive product of tobacco smoke can attach to guanine. Both events change the chemistry of DNA. A lesion can disappear through accurate repair, stall a polymerase, or lead to incorporation of an incorrect base. Only some of these encounters leave a stable change in the sequence passed to daughter cells.

Even in the absence of an external exposure, a methylated cytosine can lose an amino group and become thymine. At a CpG site this leaves a T paired with G. If repair fails to restore the original pair, replication can produce a T–A pair in one daughter molecule. The resulting C-to-T substitution has a recognizable neighbor, the G that was already present. This mechanism explains why the letters beside a mutation carry information about its origin (**Figure 22-2**).

![Two possible descendants of a mismatch](../assets/figures/ch22_fig02_lesion_v2.png)

**Figure 22-2. Two possible descendants of a mismatch.** Deamination at a methylated CpG leaves T opposite G. Copying the two strands before repair can produce one T–A pair and one C–G pair.

<iframe src="../assets/animations/ch22-mismatch-copy.html" title="Copying the two strands of an unrepaired mismatch" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Copying the two strands of an unrepaired mismatch](../assets/animations/ch22-mismatch-copy.png)

</iframe>

The thick lines mark the parental strands. Only the daughter molecule that inherits the T acquires the C>T substitution.

### What Early Studies of *TP53* Could See

In 1991, researchers comparing mutations in *TP53* found that substitutions of a G–C pair by a T–A pair were especially common in lung and liver cancers. Colon cancers more often carried transitions, changes between two purines or between two pyrimidines ([Hollstein et al. 1991, Science](https://doi.org/10.1126/science.1905840)). Studying the same gene in several tissues held the available sequence nearly constant. Why, then, did different changes recur in different tissues (**Figure 22-3**)?

![Transitions and transversions in the same gene](../assets/figures/ch22_fig03_base_classes_v2.png)

**Figure 22-3. Transitions and transversions in the same gene.** The lung and liver example crosses from a purine to a pyrimidine. The two transitions on the sides stay within a base class. A change detected in a tumor has also survived selection.

The choice of *TP53* also limited what researchers could infer. A mutation in a tumor suppressor must arise and the cell that carries it must survive and expand to be sampled. The spectrum in a driver gene therefore reflects selection as well as mutagenesis. Pooling tumors also conceals whether two kinds of damage occurred together in each patient or separately in different patients.

### Thousands of Observations From One Tumor

Whole-genome sequencing (WGS) changed the unit of observation. Thousands of somatic changes outside known drivers could contribute to one patient's spectrum. An analysis of 7,042 cancers identified 21 validated signatures across 30 cancer classes ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The study combined 507 whole genomes and 6,535 exomes. Its important source of information was the variation among tumors. Some patterns occurred together in one patient but separated in others. Such differences made it possible to infer more than one process in the same tumor.

A later analysis separated single-base substitutions, adjacent doublet substitutions, and small insertions and deletions. The authors also analyzed exomes separately from whole genomes ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). The distinction matters even for one tumor. An exome capture experiment samples a different distribution of sequence contexts from the genome as a whole.

---

## What COSMIC Counts

The [Catalogue of Somatic Mutations in Cancer (COSMIC)](https://cancer.sanger.ac.uk/signatures/) distinguishes a mutation, a category into which it falls, and a signature comprising probabilities across categories. A **mutational catalog** records observed counts for a sample. For instance, single-base substitution signature 1 (SBS1) is a distribution across many categories. A single C-to-T change at a CpG site can be consistent with several distributions.

### Single-Base Substitutions and SBS96

A **single-base substitution** (SBS) replaces one nucleotide with another. Four original bases each have three alternatives, giving 12 oriented substitutions. The two strands of a DNA duplex describe the same event in complementary ways. A G-to-A change on one strand is a C-to-T change on the opposite strand. Representing the original base as a pyrimidine leaves six possibilities, C>A, C>G, C>T, T>A, T>C and T>G.

A **mutation channel** groups events sharing specified features. For a G-to-A change in 5′-AGC-3′, reverse complement the entire triplet to obtain 5′-GCT-3′. Complement the alternate A to T as well. The [SBS](https://cancer.sanger.ac.uk/signatures/sbs/) channel is `G[C>T]T`. Changing the central letter alone would put the event in the wrong bin. Four possible left neighbors, six substitutions and four right neighbors yield 96 channels (**Figure 22-4**). Each event adds one count to a single channel.

![The address of one substitution in SBS96](../assets/figures/ch22_fig04_sbs96_v3.png)

**Figure 22-4. The address of one substitution in SBS96.** Each square represents a pair of flanking bases, with the 5′ neighbor along the rows and the 3′ neighbor across the columns. The row for a left G and the column for a right T intersect in the C>T group at G[C>T]T. The highlight identifies a channel, irrespective of its count.

<iframe src="../assets/animations/ch22-sbs-orientation.html" title="Reading a substitution on the opposite strand" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Reading a substitution on the opposite strand](../assets/animations/ch22-sbs-orientation.png)

</iframe>

The middle base is a G on the original strand. Reading the other strand in its own 5′ to 3′ direction changes both neighbors as well as the substituted base. Each strand records the same event once.

### Doublet Base Substitutions and DBS78

A **doublet base substitution** (DBS) replaces both bases of an adjacent pair in a single event. The change CC>TT preserves length. Treating it as two independent SBS events loses evidence about adjacency and inflates the SBS count. Nearby calls on opposite chromosome copies cannot represent a single doublet on one molecule. When calls arrive separately, evidence that they occur on the same DNA molecules helps assess a proposed merger. Proximity alone cannot establish a shared cause (**Figure 22-5**).

![Evidence for a doublet depends on the molecule](../assets/figures/ch22_fig05_phase_v3.png)

**Figure 22-5. Evidence for a doublet depends on the molecule.** (a) Cis arrangement: two adjacent C-to-T changes occur on the same DNA copy, supporting a CC>TT doublet. (b) Trans arrangement: one change sits on each chromosome copy, representing two separate single-base substitutions rather than one doublet.

Why does [DBS78](https://cancer.sanger.ac.uk/signatures/dbs/) have 78 channels? There are 16 possible original pairs and 3 × 3 possible replacements that change both positions, giving 144 directed descriptions. Reverse complementation usually pairs two descriptions. A description stands alone when both the original pair and its replacement are their own reverse complements. The four self-complementary pairs are AT, TA, CG and GC. Each can become any of the other three while changing both bases. That accounts for 4 × 3 = 12 descriptions. The remaining 132 form 66 pairs, giving 12 + 66 = 78 channels.

<iframe src="../assets/animations/ch22-doublet-strands.html" title="Reading two doublets from the opposite strand" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Reading two doublets from the opposite strand](../assets/animations/ch22-doublet-strands.png)

</iframe>

Reading both the reference and replacement pairs in the 5′ to 3′ direction shows that CC>TT becomes GG>AA on the opposite strand, whereas the self-complementary change AT>GC reads identically on both strands.

### How ID83 Classifies Small Insertions and Deletions

An **indel** (ID) adds or removes a short stretch of DNA. If a run of six thymidines becomes five, several alignments place the deletion at different positions and produce the same sequence. The length of the run carries more mechanistic information than a choice among equivalent coordinates. During replication the two strands can slip out of register, generating an extra or a missing repeat unit (**Figure 22-6**).

![One deletion with several possible coordinates](../assets/figures/ch22_fig06_repeats_v2.png)

**Figure 22-6. One deletion with several possible coordinates.** Moving the gap along the six thymidines in the reference changes the alignment. Removing the gap leaves the same five thymidines each time.

The [ID83 classification](https://cancer.sanger.ac.uk/signatures/id/) groups single-base insertions and deletions by direction, base class and repeat context. Longer events are grouped by length and repeated sequence. Some deletions leave **microhomology**, a short matching sequence at the two ends brought together during repair. In a segment reading AC–GTT–AC, annealing one AC to the complement of the other copy can leave one AC and delete five bases. Such junctions can support a hypothesis about repair, although more than one mechanism can form them.

<iframe src="../assets/animations/ch22-junction.html" title="Tracing the two AC copies at a deletion junction" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Tracing the two AC copies at a deletion junction](../assets/animations/ch22-junction.png)

</iframe>

The two AC microhomology copies flank GTT in the reference sequence ACGTTAC. Annealing one AC to the complement of the other copy deletes five bases (GTTAC) and leaves one AC at the junction, so the final sequence alone cannot distinguish which AC copy survived.

The [ID83 counting scheme](https://sigprofilersuite.org/SigProfilerMatrixGenerator/Output-ID.html) allocates 24 channels to single-base insertions and deletions. There are two directions, two base classes after accounting for strand and six run-length categories. For longer events the repeat classification has two directions, four length groups (2, 3, 4 and at least 5 bases) and six repeat categories, giving 48 channels. The remaining 11 describe deletions with microhomology. For lengths 2, 3 and 4, the matching tract can be shorter than the deletion in 1, 2 and 3 ways, respectively. The longest group has five tract-length categories. This gives 24 + 48 + (1 + 2 + 3 + 5) = 83. The boundaries reflect a choice about how much sequence detail to keep.

**Table 22-1** compares the information retained by the three classifications. The numbers 96, 78 and 83 are dimensions of the respective measurements. A new signature can be discovered without changing any of them.

**Table 22-1. Each catalog preserves a different feature of the altered sequence.**

| Catalog | One recorded event | Information retained |
|---|---|---|
| SBS96 | G[C>T]T | Central change and two neighbors |
| DBS78 | CC>TT | Joint replacement of adjacent bases |
| ID83 | Loss of a T in a T run | Direction, length and local sequence structure |

### From Somatic Calls to a Matrix

A tumor–normal comparison distinguishes acquired variants from inherited differences. The reference assembly used to call variants also supplies their flanking bases. A region with no reliable coverage provides little information about mutation rates. For each class, every retained event contributes to one channel. With one patient per column, the SBS matrix has 96 rows and its column sums give the retained burdens. For an empty column the denominator would be zero, so the relative spectrum is undefined (**Figure 22-7**).

![A substitution enters one catalog row](../assets/figures/ch22_fig07_calls_v2.png)

**Figure 22-7. A substitution enters one catalog row.** The normal and tumor sequences differ at the central base. Reading both alleles on the opposite strand puts the call in the same channel as the example in Figure 22-4.

### Opportunity and Propensity

Suppose one context occurs at twice as many callable sites as another. Equal per-site mutation rates would give twice as many expected events in the first context. The number of sites at which a mutation could occur and be detected is the **sequence opportunity**, and unequal opportunities create this problem. To transfer a probability profile between territories under equal context-specific rates, multiply each original probability by the target-to-source opportunity ratio and renormalize the profile to sum to one. This calculation requires support in the source territory. Verify whether the reference has already been adjusted before making a correction.

**Figure 22-8** illustrates this with two biological contexts from the opening example, NCG (CpG) and TCA or TCT, using hypothetical site counts. At an equal 1% per-site mutation rate, 1,000 sites in each context yield 10 expected mutations each, or a 50% share for NCG (panel a). Doubling the sequenced NCG territory to 2,000 sites while keeping the same 1% per-site rate doubles its expected mutations to 20 and raises its expected share from 1/2 to 20/(20 + 10) = 2/3 (panel b). Dividing each count by its available sites recovers the same 1% per-site propensity in both panels.

![Opportunity changes the expected share of mutations](../assets/figures/ch22_fig08_opportunity_v3.png)

**Figure 22-8. Opportunity changes the expected share of mutations.** Hypothetical site counts compare two contexts at an equal 1% per-site mutation rate. (a) When NCG (CpG) and TCA or TCT each span 1,000 sequenced sites, both yield 10 expected mutations and a 50% share. (b) Doubling the NCG territory to 2,000 sites yields 20 expected mutations and raises its expected share to 67% (2/3) even though the per-site rate has not changed.

---

## A Cancer Genome as a Mixture of Processes

A mutation catalog tells us how many events fell in each category. It leaves a second set of counts hidden. How many events did each process contribute?

For example, 46 of 100 mutations may fall in channel I. Could process A have produced 60 mutations in this tumor even though no channel contains that many?

### From Counts to Probabilities

Pick one event at random from 100 observed substitutions. If 46 belong to channel I, the relative frequency of I is 0.46. This is an exact description of the sample. The probability that a new mutation would fall in I under the same conditions is an unknown property of a model. A sample frequency estimates that probability if the sampled events represent the process of interest.

A **mixture distribution** arises when each event can come from one of several processes. Suppose 60% come from process A and 40% from B. If their respective probabilities of channel I are 0.70 and 0.10, the probability of arriving in I through A is 0.60 × 0.70. The alternative route through B contributes 0.40 × 0.10. The sum is 0.42 + 0.04 = 0.46. Of the 60 events expected from A, 42 enter I and 18 enter the other two channels. This is the law of total probability applied to two mutually exclusive origins (**Figure 22-9**).

![Two routes to each mutation channel](../assets/figures/ch22_fig09_routes_v2.png)

**Figure 22-9. Two routes to each mutation channel.** Ribbon width represents expected events. Of the 60 from A, 42 enter channel I. Of the 40 from B, four enter I. Summing at each destination gives 46, 20 and 34.

### Inferring an Unobserved Contribution

Suppose two known signatures, A and B, distribute mutations across three pooled channels as in **Table 22-2**. The smaller catalog is artificial so that each number can be checked by hand.

**Table 22-2. Two signature profiles generate a mixture of 100 substitutions.**

| Channel | A | B | Observed count |
|---|---:|---:|---:|
| I | 0.70 | 0.10 | 46 |
| II | 0.20 | 0.20 | 20 |
| III | 0.10 | 0.70 | 34 |

An **exposure** is the estimated contribution of a signature to a sample, expressed here in mutations. The word does not mean contact with an external agent in this setting. We know how many substitutions fell in each channel. We have no labels telling us which of the 46 events in channel I came from A. Let x denote the unknown expected contribution of A. For a fixed total of 100, B contributes 100 − x. Trying two candidate mixtures first shows how changing the recipe shifts all three channels at once: an equal 50:50 mix predicts (40, 20, 40), which falls short by 6 mutations in channel I and runs over by 6 in channel III, whereas a 60:40 mix predicts (46, 20, 34) and hits all three observed counts (**Figure 22-10a**). Allowing x to vary continuously between 0 and 100 traces every mixture these two signatures can generate, with all three channel predictions meeting the observed catalog simultaneously at x = 60 (**Figure 22-10b**).

![The predictions available to two signatures](../assets/figures/ch22_fig10_mixture_v3.png)

**Figure 22-10. The predictions available to two signatures.** (a) Stacked expected counts from Signature A and Signature B for a 50:50 trial mixture and a 60:40 mixture compared against the mutation counts observed in the tumor (diamonds). The 50:50 mix falls short by 6 in channel I and runs over by 6 in channel III, whereas 60:40 matches all three channels. (b) Expected counts as A's contribution x sweeps from 0 to 100. Channel I rises and channel III falls while channel II stays fixed at 20, meeting the observed counts together at A = 60, B = 40.

### What Does It Mean to Fit a Model?

In everyday laboratory work, biologists adjust an unknown quantity until a calculated curve lines up with actual measurements, such as matching a standard curve to spectrophotometric readings or adjusting ingredient proportions until a blended mixture matches a target composition. In statistics, that process is called fitting a model. A model is a mathematical rule that turns hidden biological quantities we cannot see directly, such as how many mutations each process generated inside a tumor, into numbers we can count from sequencing data. Given a proposed value of x, the rule for channel I predicts 0.70x + 0.10(100 − x) = 10 + 0.60x mutations on average. That forward calculation starts from a biological hypothesis and computes a prediction. **Model fitting** works backward from the sequenced tumor: we hold the observed counts fixed and search for the parameter value x whose predictions come closest to those counts under an explicit mismatch rule. Once that best parameter value is chosen, the prediction it produces for each channel is called its fitted value, distinguishing the model's chosen best match from the prediction of an arbitrary trial value.

Try an equal 50:50 contribution from A and B as an initial guess. The model predicts 35 + 5 = 40 mutations in channel I, 10 + 10 = 20 in II and 5 + 35 = 40 in III. The numbers 40, 20 and 40 are trial expected counts. A **residual** measures how far an observation lies from its model prediction, defined as observed minus predicted. Our three residuals are 46 − 40 = +6, 20 − 20 = 0 and 34 − 40 = −6. The model underpredicts the first category by exactly as much as it overpredicts the third.

Their sum is zero. In fact, the sum must be zero for every candidate x because the observed and predicted totals both equal 100. A criterion based on that sum could never tell a poor guess apart from a close fit. Squaring each residual removes the canceling signs and gives 6² + 0² + (−6)² = 36 + 0 + 36 = 72. A numerical score that an estimation procedure seeks to minimize or maximize is its **objective function**. Here the objective is to minimize the sum of squared residuals so that the fitted predictions stay as close as possible to the tumor's observed catalog.

### Following a Parameter Through the Calculation

Changing one contribution affects several channels at once. Moving ten expected events from B to A raises channel I by 10 × (0.70 − 0.10) = 6, leaves II unchanged, and lowers III by 6. The new predictions match all three observations. At x = 70 the discrepancy returns with its sign reversed.

The same calculation works without trying individual values. The prediction in III is 70 − 0.60x. The squared error is therefore

S(x) = [46 − (10 + 0.60x)]² + [20 − 20]² + [34 − (70 − 0.60x)]².

Collecting terms gives S(x) = 2(36 − 0.60x)² = 0.72(x − 60)². A square cannot fall below zero. At x = 60 it reaches zero, so our fitted exposure vector is (60, 40). Plugging that chosen solution back into the channel rules gives the **fitted value** in each channel: 46 in channel I, 20 in channel II and 34 in channel III. Notice the distinction between two numbers students often conflate: the exposure (60 mutations) estimates how many mutations arose from biological process A, whereas the fitted value (46 mutations) estimates the expected number of mutations in sequence channel I once the model has been fitted.

Suppose a second tumor has counts (46, 24, 30). The model still predicts 20 for II regardless of x. Matching I alone gives x = 60. Matching III alone gives x ≈ 66.67. Neither satisfies both equations, so no single exposure can make every residual zero. Least squares chooses x ≈ 63.33, yielding fitted values of 48 in I, 20 in II and 32 in III, with residuals (−2, +4, −2) and a minimum squared error of 24 (**Figure 22-11**).

![Two fits to two catalogs](../assets/figures/ch22_fig11_residuals_v3.png)

**Figure 22-11. Two fits to two catalogs.** (a) Predicted counts under an equal 50:50 trial guess for the first tumor leave residuals of +6, 0 and −6 (squared error 72). (b) For the second tumor, least squares estimates x = 63.3, and the resulting fitted values minimize the squared error at 24, leaving residuals of −2, +4 and −2. In both panels, the direction from the open prediction or fitted value to the filled observation gives the sign of the residual.

An estimate may be fractional because it represents an expected contribution across possible catalogs.

<iframe src="../assets/animations/ch22-fitting-signatures.html" title="Changing two exposures and measuring the residuals" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Changing two exposures and measuring the residuals](../assets/animations/ch22-fitting-signatures.png)

</iframe>

The first tumor fixes the black marks at 46, 20 and 34. The colored lengths show expected counts from each signature. Moving ten expected mutations from B to A changes the outer channels by six each, so the squared errors vanish together at the bottom of the curve.

### Why an Exact Fit Can Still Be Uncertain

Imagine using the fitted mixture to generate another 100 mutations. A single draw can land in any of the three channels. The new counts will seldom be exactly 46, 20 and 34. An exact fit to the original catalog therefore leaves an important question open. How much would the estimate change across repetitions of this sampling process?

One way to see the scale of the problem is to change the signature profiles. If A and B differed by only 0.06 in their probabilities for channel I, moving ten expected mutations from B to A would change the expected count by just 0.6. Ordinary sampling variation could easily hide that change. A small residual and a precise estimate of exposure answer different questions.

### From One Trial to Many Channels

For one event let X be 1 if the mutation falls in I and 0 otherwise. This **Bernoulli trial** has mean p, because 1 occurs with probability p and 0 with probability 1 − p. Its variance, the expected squared distance from the mean, is p(1 − p). For 100 independent events with the same p, the sum has a **binomial distribution**. Its mean is 100p and its variance is 100p(1 − p). At p = 0.46 the expected count is 46 and its standard deviation is about 5. The variance is 100 × 0.46 × 0.54 = 24.84. A shift of 0.6 would be hard to distinguish from this variation. Even a count of 50 would hardly be surprising (**Figure 22-12**).

![Sampling noise and the separation of two profiles](../assets/figures/ch22_fig12_sampling_v2.png)

**Figure 22-12. Sampling noise and the separation of two profiles.** The dots show the binomial probabilities for channel I in 100 draws. Changing ten assignments shifts the expected count by six for the original profiles and only 0.6 for the similar pair.

Keeping all three channel counts gives a **multinomial distribution**. For counts v₁, v₂ and v₃ totaling n, the probability of one ordered sequence is the product of the channel probabilities, each raised to its observed count. There are n!/(v₁!v₂!v₃!) ways to order those events. Multiplying by that number gives the probability of the unordered catalog. Since the total is fixed, an extra count in one channel has to come at the expense of another.

### A Rate Model for Counts

A different experiment could count mutations over a fixed interval without conditioning on their total. Imagine dividing the interval into m short pieces. In a simple constant-rate model each piece independently contains one event with probability λ/m and otherwise contains none. Here λ is the expected count for the entire interval. The probability of no events is (1 − λ/m) raised to the power m. As the pieces get shorter this approaches exp(−λ). The function exp is the inverse of the natural logarithm.

For a fixed count v, the binomial coefficient counts ways to choose the occupied pieces. Its numerator has v factors close to m, and (λ/m) raised to the power v has v factors of m in its denominator. As m grows without bound, the ratio of these two products approaches 1, leaving v factorial, written v!, in the denominator. Taking the limit gives the **Poisson distribution**, with probability exp(−λ) times λ raised to the power v, divided by v!. The mean of the original binomial count is λ and its variance is λ(1 − λ/m). Both approach λ. This explains the equal mean and variance assumption behind a Poisson model.

Real cells can experience bursts of damage and changes in repair. A group of mutations from one episode can violate independence. The calculation explains a useful starting model and specifies what a burst would disrupt.

### Conditioning on the Total

Let three independent Poisson counts have expected values μ₁, μ₂ and μ₃. Their sum has a Poisson distribution with mean M = μ₁ + μ₂ + μ₃. To see why, imagine a stream of events with total rate M. Each event independently enters channel i with probability μᵢ/M. Counting all events ignores their labels. Keeping the labels distributes them among the channels.

The algebra makes the connection explicit. For counts summing to n, divide the product of their three Poisson probabilities by the probability of a total of n. The factors exp(−μ₁) exp(−μ₂) exp(−μ₃) and exp(−M) cancel. The remaining factorials give n!/(v₁!v₂!v₃!). Dividing the three powers of the means by M raised to n replaces each μᵢ with μᵢ/M. The result is exactly the multinomial probability.

In our example M = 100 and the means are 46, 20 and 34. For example, if I contains 46 events and II contains 20, then III must contain 100 − 46 − 20 = 34. A conditional analysis estimates the composition given that 100 events occurred. A model for the total can also address why one tumor accumulated more events than another. That second question requires comparable opportunities for mutation and detection (**Figure 22-13**).

![Conditioning fixes the total](../assets/figures/ch22_fig13_conditioning_v3.png)

**Figure 22-13. Conditioning fixes the total.** For 100 draws with probabilities 0.46, 0.20 and 0.34, each dot represents a possible pair of counts in I and II near the center of the distribution, and its area reflects the probability of that pair. Diagonal constraint lines trace fixed counts in channel III (III = 20, 30, 34, 40 and 50), showing that once the total is fixed at 100, observing (46, 20) forces channel III to equal 34.

### Which Mixture Makes the Observations Most Probable?

Squared error asks how close predicted counts are to observed counts, but it does not ask how probable the sequenced tumor catalog would be under each biological hypothesis. Imagine holding the observed tumor mutations fixed in front of you and testing different candidate proportions of Signature A versus Signature B, asking for each candidate: if this mixture had truly acted in the tumor, how likely would it be to generate the exact counts (46, 20, 34)? A **likelihood** turns that question into a score by holding the observed data fixed and varying a model parameter. Write f = x/100 for the fraction from A. The three probabilities are 0.1 + 0.6f, 0.2 and 0.7 − 0.6f. Every proposed f specifies a different experiment that might have generated the observed counts. We can compare two proposals by dividing their probabilities for the same catalog. A ratio above one favors the proposal in the numerator under the assumed model.

Products of small probabilities are cumbersome. A logarithm changes multiplication into addition, and the logarithm of a power is its exponent times the logarithm of its base. Since the natural logarithm increases with its argument, the value of f with the largest probability also has the largest log probability. In **Table 22-2** the multinomial coefficient and the contribution 20 log(0.2) are constant across mixtures. The remaining log likelihood is

ℓ(f) = 46 log(0.1 + 0.6f) + 34 log(0.7 − 0.6f).

For example, the difference ℓ(0.6) − ℓ(0.5) is 46 log(46/40) + 34 log(34/40), about 0.90. Exponentiating gives a likelihood ratio of about 2.47. The exact match at f = 0.6 gives only modest evidence over an equal mixture. An estimate of 60 mutations from A says nothing by itself about how strongly the data rule out 50.

### Slopes, Maxima, and Boundaries

Divide a small change in log likelihood by the corresponding change in f. As the increment approaches zero the ratio approaches the derivative, the local slope. The slope of log u with respect to u is 1/u. If u itself changes with f, multiplication by the rate at which u changes converts that slope to units of f. This is the chain rule. The probability of channel I rises at rate 0.6 while that of III falls at rate 0.6. Their contributions to the slope have opposite signs.

ℓ′(f) = 27.6/(0.1 + 0.6f) − 20.4/(0.7 − 0.6f).

At f = 0.5 the slope is 69 − 51 = 18. A small increase improves the fit. At f = 0.6 both terms have magnitude 60. As f grows, the positive term decreases and the negative term grows in magnitude and moves farther below zero. The slope therefore passes from positive to negative exactly once. The **maximum likelihood estimate** is 0.6. To compare the shape of the likelihood across catalogs, divide each likelihood by its own maximum. The resulting curve reaches 1 at the best fit.

A search for zero slope alone can fail. Suppose the observed counts are (80, 20, 0). Only the first logarithm varies in the expression, and it increases throughout the allowed interval. The best admissible value is f = 1. Even then the expected count in I is only 70. An estimate on a boundary prompts us to examine sampling variation and whether a relevant profile might be missing (**Figure 22-14**).

![An interior maximum and a boundary maximum](../assets/figures/ch22_fig14_likelihood_v2.png)

**Figure 22-14. An interior maximum and a boundary maximum.** Relative likelihood peaks at a fraction of 0.60 for the first catalog. For the catalog (80, 20, 0), it rises to the end of the allowed range. Each curve uses its own maximum as the reference.

### When Two Fitting Criteria Disagree

Return to the second tumor with counts (46, 24, 30). Conditional on a mutation falling outside II, the model probability of I is (0.1 + 0.6f)/0.8. The observed fraction is 46/76. Setting the two equal gives f ≈ 0.6404. Least squares gave 0.6333. The likelihood divides the expected 80 events outside II in the observed ratio 46 to 30. The model predicts 20 events in II, four fewer than the 24 observed, so it predicts four too many in I and III combined. Least squares splits that excess equally, two events in each (**Figure 22-15**).

![Two ways to allocate a discrepancy](../assets/figures/ch22_fig15_criteria_v3.png)

**Figure 22-15. Two ways to allocate a discrepancy.** The curves show the increase in loss above each criterion's minimum in the second tumor, using separate loss units: (a) squared error reaches its minimum at f = 0.633, predicting (48, 20, 32) by splitting the four extra predicted events equally between channels I and III; (b) negative log likelihood reaches its minimum at f = 0.640, predicting (48.4, 20, 31.6) to preserve the observed 46:30 ratio.

In the first tumor the two criteria happened to agree. In the second, each gives a defensible answer to a different question about discrepancy. The choice matters most when some mutation categories are rare and others are common. A model for counts supplies a reason for weighting their errors differently.

---

## Discovering Signatures Through Matrix Factorization

The two profiles in **Table 22-2** came with their probabilities specified. In the first surveys of cancer genomes, investigators had to learn the profiles from the very tumors whose histories they wanted to explain.

### How Matrix Multiplication Encodes a Biological Hypothesis

A scalar is one number, such as a burden of 100. A vector is an ordered set of numbers. The vector (46, 20, 34) describes one tumor. Put the two profiles in the columns of a matrix W. Multiplying its first column by 60 and its second by 40 and adding the results produces a **linear combination** of the profiles.

The first entry is the **dot product** of the first row (0.70, 0.10) and the exposure vector (60, 40). Multiply corresponding elements and add, giving 0.70 × 60 + 0.10 × 40 = 42 + 4 = 46 predicted mutations in channel I. Repeating that row-by-row weighted sum for channels II (12 + 8 = 20) and III (6 + 28 = 34) builds the entire expected catalog. Stacking the exposure vectors of all patients side by side gives H. Matrix multiplication performs this same biological mixture calculation for every channel and every tumor at once (**Figure 22-16**).

![From profiles to a predicted catalog](../assets/figures/ch22_fig16_product_v3.png)

**Figure 22-16. From profiles to a predicted catalog.** Bar length encodes each signature's channel probabilities in profile matrix W (each column summing to 1.0) and each signature's total mutation contribution in exposure vector H (60 for A, 40 for B). Multiplying W by H takes the dot product of each row with H (42 + 4, 12 + 8 and 6 + 28) to build the stacked predicted catalog WH (46, 20 and 34 mutations).

For n tumors and k signatures the model is V ≈ WH. V has 96 rows and n columns, W has 96 rows and k columns, and H has k rows and n columns. **Nonnegative matrix factorization** (NMF) learns W and H together, with entries at least zero. A process can contribute zero mutations, but it cannot subtract events contributed by a second process. When each column of W sums to one, an entry of H is in units of mutations.

### Measuring the Cost of a Poor Fit

To choose among candidate signature mixtures, an algorithm needs a scoring rule (often called a loss function or divergence) that converts disagreements between predicted and observed mutation counts into a single penalty number: zero for an exact match, and larger whenever predictions drift further from the tumor catalog. For the first tumor, predictions of 42, 20 and 38 yield residuals of 4, 0 and −4. Squaring and adding gives 32. Its square root is the Euclidean distance between the observed and predicted vectors. Across an entire matrix the square root of the sum of squared residuals is the Frobenius norm. The same squared-error penalty of 32 would result from a four-mutation discrepancy in channels with thousands of events, because squared error treats every count difference identically regardless of baseline size.

To let the expected count matter, start with the Poisson probability of observing v when the mean is μ. Taking its negative logarithm gives

L(μ) = μ − v log μ + log(v!).

At v greater than zero the slope is 1 − v/μ, negative below v and positive above v. A model free to set a separate mean for every observation would therefore choose μ = v. Subtract the loss of that perfect prediction from L(μ). The factorial terms cancel, leaving

D(v, μ) = v log(v/μ) − v + μ.

This is the contribution of one entry to the generalized **Kullback–Leibler divergence**. The subtracted value depends only on the data, so minimizing the sum still maximizes the Poisson likelihood. When v = 0, observing zero has probability exp(−μ), giving a loss of μ relative to a perfect prediction. A positive observation assigned zero probability instead has infinite loss.

Compare an observation of 6 with a prediction of 2. Its contribution is 6 log 3 − 4 ≈ 2.59. For 104 observed against 100 predicted it is 104 log 1.04 − 4 ≈ 0.079. Both squared errors are 16. A discrepancy of four counts has much less weight against the larger expected count in the Poisson model (**Figure 22-17**).

![The cost of four extra events](../assets/figures/ch22_fig17_divergence_v3.png)

**Figure 22-17. The cost of four extra events.** Both panels hold the excess fixed at four mutations across increasing expected counts. (a) Squared error ignores baseline scale and assigns the same penalty of 16 whether 6 mutations are observed against 2 expected or 104 against 100. (b) Generalized Poisson Kullback–Leibler divergence judges the same excess of four against the expected count, dropping from 2.59 at 2 expected (6 observed) to 0.079 at 100 expected (104 observed).

### How a Step Downhill Changes the Estimate

When a model contains dozens of signatures across hundreds of tumors, we cannot solve for the best exposures in a single algebraic step. Instead, iterative algorithms search for the lowest loss much like walking downhill on a foggy slope: from a current guess, measure which way the error slopes downward and take a controlled step in that direction. For S(x) = 0.72(x − 60)², the slope is 1.44(x − 60). At x = 50 it is −14.4. The negative sign means increasing the proposed exposure moves downhill and decreases the loss locally. **Gradient descent** formalizes that downhill walk by subtracting a positive **step size** times the local slope. A step size of 0.5 moves 50 to 57.2. The loss falls from 72 to about 5.64. The slope is gentler near the bottom of the valley, so the next step is smaller too.

A step size of 2 moves the same starting point to 78.8. The direction was initially favorable, yet the step carried the estimate past 60 and increased the loss. With many signatures there is also a boundary at zero for each weight. A rule that produces a negative exposure needs a way to return to the allowed region (**Figure 22-18**).

![A downhill direction can lead past the minimum](../assets/figures/ch22_fig18_descent_v2.png)

**Figure 22-18. A downhill direction can lead past the minimum.** Both steps start at 50. A step size of 0.5 puts the estimate at 57.2. A step size of 2 puts it at 78.8. The longer step crosses the minimum and ends above the starting loss.

### Deriving a Multiplicative Rule

To see how a nonnegative update can arise, keep the profiles fixed. Focus on one sample, let h be its exposure vector and let v be its observed count vector. The predicted count in channel i is the sum over components j of Wᵢⱼhⱼ. Increasing one exposure by a small amount changes that prediction in proportion to Wᵢⱼ. Differentiating half the sum of squared errors therefore weights each prediction error by Wᵢⱼ and adds the results.

Write the weighted sum of predictions for component j as P and the weighted sum of observations as Q. In symbols, P = Σᵢ Wᵢⱼ(Wh)ᵢ and Q = Σᵢ Wᵢⱼvᵢ. The derivative with respect to hⱼ is P − Q. An ordinary downhill step of size η gives hⱼ − η(P − Q). When hⱼ and P are positive, choosing η = hⱼ/P changes this expression to hⱼQ/P. Every term is nonnegative. This particular choice explains the ratio and preserves the constraint. Nonnegativity alone would not prove that an arbitrary update decreases the loss.

### Why the Algorithm Alternates

The preceding calculation treats the profiles as known. When the profiles must also be learned, each exposure estimate changes the information available about the profiles. One way to manage this dependence is to update one matrix at a time.

One **multiplicative update** for squared error multiplies each entry of H by the corresponding entry of WᵀV divided by that of WᵀWH. Transposing W swaps rows and columns. In compact form, H ← H ⊙ [(WᵀV)/(WᵀWH)], where ⊙ and division act entry by entry. The numerator measures agreement of the signature with the observations. The denominator measures agreement with the current prediction. If these are 12 and 10, an exposure of 50 rises to 60. Positive starting values and positive denominators keep the estimates nonnegative. A zero starting value would remain trapped at zero.

With H fixed, the analogous ratio for W is VHᵀ divided element by element by WHHᵀ. Thus W ← W ⊙ [(VHᵀ)/(WHHᵀ)]. Alternating these updates can reduce the loss until improvement becomes negligible. A different loss requires its own update. Convergence says that the iteration has settled. It gives no guarantee that another initialization could not produce a better solution.

For the first tumor, start with exposures x and 100 − x. The weighted observation for A is 0.70 × 46 + 0.20 × 20 + 0.10 × 34 = 39.6. The weighted prediction is 18 + 0.36x. One update therefore gives 39.6x/(18 + 0.36x) for A. This calculation uses the starting values for both signatures. The updated exposures need not add to 100 (**Figure 22-19**).

![How the starting exposure constrains the update](../assets/figures/ch22_fig19_update_v2.png)

**Figure 22-19. How the starting exposure constrains the update.** Each starting mixture divides 100 events between A and B. The curve gives the new exposure to A after one multiplicative update. A positive start moves toward 60. A zero start stays at zero.

### A Local Solution and a Global Solution

Picture walking downhill on a terrain whose height represents model mismatch error. If the terrain is shaped like a single smooth bowl (a convex landscape), every local minimum is a global minimum, so any well-behaved downhill walk that reaches a minimum arrives at the same lowest floor regardless of where it begins. If the terrain instead contains several valleys separated by hills, a downhill algorithm can settle at the bottom of a shallow nearby pocket because every immediate step away goes uphill, even though a deeper valley lies beyond the ridge (**Figure 22-20a**). Formally, a **local minimum** is a point with no lower-error point in a small neighborhood around it, whereas a **global minimum** is a point that achieves the lowest error across the entire allowed parameter region.

In cancer mutational signature analysis, this landscape geometry explains a sharp difference between fitting exposures to known signatures and discovering signatures from scratch. When the profile matrix W is held fixed, the squared error is a single-valley convex function of the exposure matrix H: along a straight line between any two exposure matrices, the error never rises above the chord joining their endpoint errors, so every local minimum in that subproblem is global (though tied solutions can exist).

When NMF estimates both W and H simultaneously, the landscape loses that single-valley guarantee. Consider a one-number toy catalog with observed count v = 1 and predicted product WH. The factor pairs (W, H) = (1, 4) and (4, 1) both predict 4 and incur squared error (4 − 1)² = 9. Their midpoint (2.5, 2.5) predicts 6.25 and incurs squared error (6.25 − 1)² = 27.5625, rising well above the endpoint error of 9 (**Figure 22-20b**). That hump violates convexity. The example proves why joint NMF does not guarantee a single valley, though it does not prove that every cancer dataset has multiple distinct local minima. Running signature discovery from many random starting values tests whether different starts converge to the same biological solution or get trapped in shallower local minima.

![Local versus global minima and non-convexity in joint NMF](../assets/figures/ch22_fig20_joint_loss_v3.png)

**Figure 22-20. Local versus global minima and non-convexity in joint NMF.** (a) Illustrative loss curves contrasting a single-valley convex objective (dashed, as when W is fixed) with a multi-valley non-convex objective (solid, as when W and H vary together). Descending from Start 1 traps an algorithm in a shallower local minimum, whereas Start 2 descends to the deeper global minimum. (b) Exact squared error along the line connecting (W, H) = (1, 4) and (4, 1) for a single count v = 1. Both endpoints have error 9, while their midpoint (2.5, 2.5) rises to 27.56 above the dashed endpoint chord, demonstrating loss of joint convexity.

### When Two Answers Fit Equally Well

Multiplying one profile by two and halving its exposures leaves every prediction unchanged. For example, 0.70 × 60 and 1.40 × 30 both predict 42 events from A in channel I. The rescaled weight of 1.40 is no longer a probability. Normalizing profiles removes this **scale ambiguity**. Exchanging their labels still changes nothing. A more serious ambiguity occurs if every patient carries the same mixture in the same proportions. The catalogs then vary only in magnitude. Their matrix has rank one, meaning that one independent direction spans all its columns. Many pairs of biological processes could explain that direction. The number of independent patterns in a sample can be smaller than the number of processes that generated it (**Figure 22-21**).

![Many factor pairs give the same prediction](../assets/figures/ch22_fig21_scale_v3.png)

**Figure 22-21. Many factor pairs give the same prediction.** (a) Doubling every weight in Signature A from (0.70, 0.20, 0.10) to (1.40, 0.40, 0.20) while halving its exposure from 60 to 30 changes the parameter scale. (b) Both parameterizations produce identical predicted counts (42, 12 and 6) across all three channels, so constraining each column of W to sum to 1 fixes the scale.

---

## How Many Processes Can the Data Resolve?

Adding a third process gives a model more freedom to follow the data. Distinguishing a recurrent process from a few chance deviations requires a comparison across tumors and across fits.

The second tumor has four more events in II than either signature predicts. If that excess disappears in the next tumor, what has a third profile learned?

### Reconstruction Error and Overfitting

A flexible model can look deceptively accurate simply by memorizing random fluctuations in the particular tumors used to fit it, just as a calibration curve forced through every noisy replicate point fails when applied to a fresh sample. Allow a separate profile for every tumor and the model can reproduce every catalog exactly, yet that limiting case explains nothing about shared mutational processes across patients. In **overfitting**, a model learns accidents of sampling that fail to recur in new observations. Adding a component cannot increase the best achievable fit error in an unpenalized model, because the extra exposure can always be set to zero. In-sample reconstruction error alone therefore always favors more complexity.

A more informative comparison separates profile discovery from prediction testing. Reusing the same tumor catalogs to learn profiles W, fit exposures H and score reconstruction error rewards overfitting (**Figure 22-22a**). A stricter held-out test learns fixed profiles W on training tumors, then splits a new tumor's mutations into one subset to fit exposures H and a second held-out subset used solely to score prediction error (**Figure 22-22b**). A rare process confined to one tumor type can vanish from a small training set, so which patients enter each group matters as much as their number.

![Which events test the fitted model](../assets/figures/ch22_fig22_holdout_v3.png)

**Figure 22-22. Which events test the fitted model.** (a) In-sample reuse feeds the same tumor catalogs into learning profiles W, fitting exposures H and scoring error, producing overly optimistic fit scores. (b) Held-out evaluation learns fixed profiles W on separate training tumors and splits a new tumor's mutations into Split 1 for fitting H and Split 2, withheld from fitting, solely for scoring predictions.

How could one check a profile that recurs in many samples because all were sequenced in the same way? An early pan-cancer study sought tumors in which one candidate signature dominated or the contributing signatures favored different mutation types ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). That choice made it easier to identify individual calls to check by resequencing or inspecting the original reads. Some candidates failed validation. For others, suitable material or reads were unavailable. Failure to reproduce an observation and lack of an opportunity to test it are different outcomes.

### Resampling and Stability

A **bootstrap** imitates repeated sampling by drawing with replacement from observed data. Drawing 100 events from the three-channel example using probabilities 0.46, 0.20 and 0.34 gives a new catalog. Repeating the fit on many such catalogs answers a first question. How much does the estimated mixture vary at fixed burden? For each resampled catalog, compute the least-squares estimate of the exposure to A. For example, if I gains one event at the expense of III, the estimate rises by 1/0.60, or about 1.67 events. Sampling whole patients addresses a second question. Does the cohort support a profile without relying on a few influential tumors? Neither procedure repairs a biased variant caller (**Figure 22-23**).

![How much the fitted exposure can vary](../assets/figures/ch22_fig23_bootstrap_v2.png)

**Figure 22-23. How much the fitted exposure can vary.** The histogram shows 10,000 least-squares fits to catalogs of 100 events drawn with replacement from the first tumor. It measures sampling variation with the two profiles held fixed.

Random starts address a third question. With the data held fixed, does the optimizer repeatedly find the same profiles? Runs can return the same components in different orders. To compare them, first match profiles across runs and then examine how much each varies. Two profiles that combine into one on half the runs may have a stable sum and unstable individual contributions.

### What the Angle Between Profiles Measures

The length of a vector is the square root of its dot product with itself. Dividing by that length removes magnitude. The dot product of two such unit vectors is their **cosine similarity**. The profiles (3, 4) and (6, 8) have lengths 5 and 10. Their dot product is 50, so the cosine is 50/(5 × 10) = 1. Their Euclidean distance is 5. Both normalize to (0.6, 0.8). One comparison detects a shared shape and the other retains differences in scale (**Figure 22-24**).

![Two catalogs on one ray](../assets/figures/ch22_fig24_geometry_v3.png)

**Figure 22-24. Two catalogs on one ray.** (a) Original count vectors (3, 4) and (6, 8) lie along the same direction with lengths 5 and 10. (b) Dividing each vector by its length maps both onto the same unit vector (0.6, 0.8) on the unit circle, giving a cosine similarity of 1.0.

Pearson correlation takes the cosine after subtracting each vector's mean. Subtracting a constant from every channel leaves a correlation unchanged, yet it changes the relative contribution of rare channels. A perfectly flat profile has zero variance and hence no defined correlation. Its cosine with a nonzero catalog remains defined. Even a very high cosine can obscure a small systematic residual at a biologically distinctive channel.

### How a Prior Can Reduce the Number of Components

A **prior distribution** describes plausible parameter values before the current observations are considered. Bayes' rule assigns each candidate value a posterior weight proportional to its likelihood times its prior weight. For instance, if two explanations start with odds of 1 to 4 and the data favor the first by a factor of 8, the posterior odds are (1/4) × 8 = 2, or 2 to 1.

Bayesian NMF can assign a scale parameter to each component. A small scale gives higher prior density to contributions near zero. Estimating the scales from the data allows a component with little independent support to shrink toward zero. This strategy is called **automatic relevance determination**. The inferred number depends on the prior and the assumed noise model. The 2020 comparison of SigProfiler and SignatureAnalyzer illustrates why the agreement between distinct extraction approaches is informative.

---

## Assigning Known Signatures to a Tumor

Once independent studies have characterized a set of signatures, a new tumor poses a narrower question. Which combinations of those profiles could account for its catalog?

### A Reference Changes the Unknowns

In *de novo* extraction, both the profiles W and the exposures H are unknown. In **reference fitting**, W is supplied by a catalog such as COSMIC. One tumor can now inform its own exposure vector. The answer depends on which columns the investigator allowed. If the true process is missing, a combination of other columns can mimic it.

Ordinary least squares chooses coefficients that minimize the sum of squared residuals. A negative coefficient may improve the fit by canceling part of another profile. **Nonnegative least squares** restricts the solution to coefficients at least zero. In **Table 22-2** a fraction f predicts a channel I proportion of 0.1 + 0.6f. An observed proportion of 0.04 would imply f = −0.1 from this channel alone. Under the constraint, the closest attainable value for this channel is 0.1. The remaining discrepancy deserves inspection. An estimated contribution of zero, at the boundary of the nonnegativity constraint, can arise from noise or an inadequate reference (**Figure 22-25**).

![A channel outside the reference range](../assets/figures/ch22_fig25_feasible_v2.png)

**Figure 22-25. A channel outside the reference range.** The dashed extension reaches the observed proportion of 0.04 only at a negative fraction. The solid segment joins the two reference profiles. Every mixture on it assigns at least 0.10 to channel I. Only channel I is specified for the observation.

### How Good Is the Fit?

The best available mixture can still predict a tumor poorly. **Goodness of fit** describes how closely the predictions reproduce the observations. To judge a discrepancy, compare it with the variation expected if the model were correct.

Return to the second tumor, with counts (46, 24, 30). Every mixture gives channel II probability 0.20. In 100 independent draws this count has mean 20 and standard deviation √(100 × 0.20 × 0.80) = 4. The excess of four is one standard deviation. Changing the mixture cannot eliminate the residual, yet sampling alone could readily produce a discrepancy this large.

Now imagine counts (4600, 2400, 3000). The observed proportions are identical. Channel II has an expected count of 2000 and a standard deviation of 40. Its excess of 400 is ten standard deviations. The cosine similarity between observed and fitted vectors is unchanged because both vectors grew by the same factor. The evidence against a shared probability of 0.20 has changed dramatically.

Here the channel probability was fixed in advance. For a general check, simulate catalogs from the fitted model, refit each simulated catalog under the same constraints and compare the resulting losses with the original loss. Refitting gives the simulated catalogs the same opportunity to reduce their errors as the observed catalog. A large unexplained discrepancy can motivate a search for a missing process, a biased measurement or dependence among events.

The standard deviation of the proportion is 4/100 = 0.04 in the smaller catalog and 40/10,000 = 0.004 in the larger one (**Figure 22-26**).

![The same excess at two sampling scales](../assets/figures/ch22_fig26_precision_v2.png)

**Figure 22-26. The same excess at two sampling scales.** Each horizontal interval spans one standard deviation on either side of the expected proportion. The observed 24% lies one standard deviation above 20% in the smaller catalog and ten above it in the larger one.

### Attributing One Event

For a mutation in channel I of **Table 22-2**, the expected contributions are 42 from A and 4 from B. Conditional on observing that channel, the probability of A under the model is 42/46, about 91%. For channel II the corresponding probability is 12/20, exactly the original 60%. In III the probability falls to 6/34, about 18%. Even a perfectly reconstructed catalog leaves the origin of an individual mutation uncertain (**Figure 22-27**).

![How the channel changes the probability of origin](../assets/figures/ch22_fig27_attribution_v2.png)

**Figure 22-27. How the channel changes the probability of origin.** The open marks give the share from A before the channel is known. A mutation in I raises that probability, II leaves it unchanged and III lowers it.

### Where Software Choices Enter the Inference

[SigProfilerExtractor](https://github.com/AlexandrovLab/SigProfilerExtractor) compares solutions across repeated decompositions. SignatureAnalyzer uses Bayesian factorization to learn how many components receive support. [sigminer](https://shixiangwang.r-universe.dev/sigminer/doc/manual.html) provides both extraction and fitting, including quadratic programming for fitting fixed profiles. Quadratic programming is applicable because expanding a squared residual gives a quadratic function of the exposures with linear nonnegativity constraints. MutationalPatterns includes strict refitting and bootstrap comparisons that help assess small contributions ([Manders et al. 2022, BMC Genomics](https://doi.org/10.1186/s12864-022-08357-3)).

Two reports can use exactly the same software and make different claims. One discovers a profile shared by several tumors. Another attributes events to a fixed set of profiles. The method description should identify the unknowns, the reference version, the loss function and the evidence that the answer is stable.

---

## What the Signatures Revealed About Cancer

A signature gains a biological interpretation when its distribution across tumors agrees with independent evidence about exposure, enzyme activity or DNA repair. Each type of evidence rules out different explanations.

### Age, Cell Lineage, and Normal Tissues

The early pan-cancer study found a strong association between age at diagnosis and the burden of its signature 1A/B in many tissues. A plausible mechanism is the progressive accumulation of substitutions at methylated cytosines. A regression of counts on age estimates an average change per year in the sampled population. The intercept need not be a literal mutation burden at birth. Patients of different ages also differ in cell history and exposures.

Whole genomes of normal lymphocytes provide an independent perspective. Naive B and T cells carried SBS1 and a prominent blood-associated background. Memory cells also carried contributions from additional processes ([Machado et al. 2022, Nature](https://doi.org/10.1038/s41586-022-05072-7)). A process observed in cancer can operate long before transformation. A tumor's catalog includes the history of the cell from which it arose (**Figure 22-28**).

![Shared and additional processes in normal lymphocytes](../assets/figures/ch22_fig28_lymphocytes_v2.png)

**Figure 22-28. Shared and additional processes in normal lymphocytes.** Naive B and T cells share SBS1 and a blood-associated background. Memory cells carry additional contributions. The overlapping sets describe processes shared by cell groups. They do not show a cell lineage.

### APOBEC Activity and Local Clusters

APOBEC cytidine deaminases act on single-stranded DNA. Deamination creates uracil. Copying across uracil can produce a C-to-T substitution, whereas removal of uracil and subsequent processing of the site can produce other outcomes. SBS2 and SBS13 capture related patterns enriched for changes at cytosines with a preceding T and a following A or T.

The original pan-cancer analysis found localized clusters in several cancer types ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The distribution along a chromosome adds evidence that the 96 counts discard (**Figure 22-29**). **Kataegis** describes a local cluster of mutations. If successive mutations lie unusually close together, share the same strand orientation and occur in compatible contexts, a localized episode of damage becomes plausible. Shuffling mutations uniformly across a chromosome is a poor comparison when coverage and susceptible contexts vary. A useful null model preserves the parts of the genome in which such events could have been detected.

![What a catalog loses about position](../assets/figures/ch22_fig29_clusters_v3.png)

**Figure 22-29. What a catalog loses about position.** (a) Clustered (kataegis) and dispersed arrangements along DNA contain the exact same TCA and TCT mutations but differ in the distances between them. (b) Both arrangements collapse to the identical catalog bar counts (2 TCA and 2 TCT), discarding positional clustering.

### Environmental Damage and DNA Repair

**Table 22-3** gives examples of how a proposed mechanism draws support from several kinds of evidence. A signature name indexes a statistical pattern. The interpretation of that pattern can change when the reference is revised.

**Table 22-3. Distinct observations support different mechanistic interpretations of cancer signatures.**

| Pattern | Proposed process | Supporting observation |
|---|---|---|
| SBS1 | Deamination of methylated cytosine | C>T at CpG sites and accumulation with age |
| SBS2 and SBS13 | APOBEC activity | Shared sequence preferences and distinct repair outcomes |
| SBS4 | Tobacco-associated damage | C>A enrichment and transcriptional strand asymmetry |
| SBS7a and SBS7b, DBS1 | Ultraviolet damage | Changes at adjacent pyrimidines, including CC>TT |
| SBS3 | Defective homologous recombination | Co-occurrence with characteristic deletion and rearrangement patterns |
| SBS6 and related profiles | Defective mismatch repair | Substitutions accompanied by instability in repeat tracts |
| SBS10a and SBS10b | Defective polymerase epsilon proofreading | Characteristic substitution contexts in tumors with proofreading defects |

In melanoma, the coincidence of CC>TT doublets and SBS7a or SBS7b provided a way to connect two independently tabulated classes of mutation. Analyses of tobacco-associated cancers likewise identified a doublet pattern, DBS2, associated with SBS4 ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). Among indels, ID1 and ID2 emphasize additions and losses, respectively, of a T in a long T run. **Replication slippage** explains why the run length matters. Mismatch repair usually corrects many such errors. A defect in the exonuclease activity of polymerase epsilon affects an earlier safeguard, the proofreading of newly incorporated bases during replication.

Damage on the transcribed strand can stall RNA polymerase and recruit repair. An excess of mutations on the opposite strand after accounting for opportunities can therefore implicate a repair mechanism. The record also depends on which base was damaged. A C>A event written in pyrimidine orientation can reflect damage to the complementary G.

The orientation convention explains a seemingly contradictory observation. In the 2013 analysis, signature 4 showed more C>A changes with the C on the transcribed strand. If damage occurred on the G opposite that C, the damaged G was on the untranscribed strand. Preferential repair of lesions on the transcribed strand would leave just such an excess. In the same study the authors split each of the 96 channels by transcriptional strand for mutations in transcribed regions, giving 192 categories ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)) (**Figure 22-30**).

![A lesion and its recorded substitution can lie on opposite strands](../assets/figures/ch22_fig30_strands_v2.png)

**Figure 22-30. A lesion and its recorded substitution can lie on opposite strands.** Damage to G on the untranscribed strand can produce a G>T change. Reading the opposite strand records C>A on the transcribed strand. Preferential repair of the template strand can leave more lesions on the other strand.

### Repair Deficiency and the Limits of a Genomic Record

Homologous recombination can use an intact DNA copy to repair a double-strand break. Loss of this capacity can favor alternative repair routes. HRDetect combined several mutation features to estimate the probability of deficient BRCA1 or BRCA2 protein function in breast tumors ([Davies et al. 2017, Nature Medicine](https://doi.org/10.1038/nm.4292)). Combining evidence across mutation classes helped identify tumors whose history suggested deficient repair even when a germline variant alone would have missed the pattern.

A genomic record accumulates over time. If a later alteration restores repair, mutations acquired during the deficient period remain. A historical signature by itself cannot establish current drug sensitivity (**Figure 22-31**).

![A past repair defect can leave a lasting record](../assets/figures/ch22_fig31_history_v3.png)

**Figure 22-31. A past repair defect can leave a lasting record.** (a) Three sequential eras of DNA repair status across a tumor lineage: repair intact, repair deficient and repair restored. (b) Illustrative cumulative mutation counts split into background substitutions and deficiency-era scars (1 + 0 = 1, 2 + 6 = 8 and 3 + 6 = 9). Restoring repair stops new mutations caused by the deficiency from accumulating in era 3 without erasing the 6-mutation scar acquired during era 2, so the accumulated catalog alone cannot establish present repair capacity.

---

## What a Tumor Genome Can Resolve

Two tumors can share a mutation spectrum and differ in the timing of the processes that produced it. A final interpretation must respect the information that survives in the specimen.

Suppose a cell carries homologs A and B and later gains a second copy of A. A mutation already present on B will still occur on just one copy.

<iframe src="../assets/animations/ch22-homolog-gain.html" title="Following a mutation through a gain of homolog A" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Following a mutation through a gain of homolog A](../assets/animations/ch22-homolog-gain.png)

</iframe>

The two histories give the same mutant copy count. Identifying the homolog that carries the mutation supplies information that the count alone discards.

### Power, Purity, and the Territory Sequenced

When p is small, the chance of observing zero events of a distinctive type in n independent draws is (1 − p) raised to n. At p = 0.01 that probability is about 37% for 100 draws and about 0.0043% for 1,000 (**Figure 22-32**). An exome with few events can miss a real process even after correcting for sequence opportunity. Low tumor purity can preferentially hide variants carried by only a fraction of tumor cells. Preparation artifacts can instead add a reproducible pattern unrelated to mutations in the tumor.

![The chance of missing a rare event](../assets/figures/ch22_fig32_power_v2.png)

**Figure 22-32. The chance of missing a rare event.** If each independent draw has a 1% chance of the event, 100 draws still miss it about 37% of the time. At 1,000 draws the chance falls below 0.01%. The other curves show how a lower event probability changes the sample size needed to reach the same risk.

### Relative Time and Identifiability

A mutation copied during a later chromosomal gain can be present on two copies, whereas a mutation acquired after the gain may be present on just one. Comparing the catalogs of earlier and later events revealed changes in the processes active during cancer evolution ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A single-copy mutation on a chromosome that escaped duplication can also be old. Timing therefore requires an explicit model of which copies were gained (**Figure 22-33**).

![The same mutation multiplicity can arise at different times](../assets/figures/ch22_fig33_timing_v2.png)

**Figure 22-33. The same mutation multiplicity can arise at different times.** A gain duplicates homolog A. An earlier mutation on A appears twice. An earlier mutation on B and a later mutation on one copy can each appear once.

**Identifiability** asks whether the probability distribution of the observations determines the parameter values uniquely. Parameters are not identifiable when different values give the same distribution. If two profiles coincide over the territory sequenced, only their combined exposure is identifiable. More coverage of the same sites cannot separate them. A second class of mutation, a strand-specific pattern or an independently measured repair defect can distinguish histories that remain equally plausible in an SBS catalog.
