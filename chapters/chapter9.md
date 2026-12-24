# Chapter 9. Genotype Likelihoods and Quality Metrics in the Variant Call Format

At a T-to-C variant, one sample has six reads supporting T and four supporting C. Another has thirty-five reads supporting T and one supporting C. Both samples contain evidence of C. Why might the first receive a heterozygous call and the second a homozygous reference call? How can the variant itself receive a high quality score even when a third person's genotype remains unknown (Figure 9-1)?

![First sample → Second sample](../assets/figures/ch09_fig01_passage_010.png)

**Figure 9-1. C reads in two samples at the same site.** The bars count reads supporting each allele. The relative support for C differs sharply between the two samples.

<iframe src="../assets/animations/ch09-010.html" title="C reads in sample one → C reads in sample two → Calls at the T-to-C site" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![C reads in sample one → C reads in sample two → Calls at the T-to-C site](../assets/animations/ch09-010.png)

</iframe>

The answers depend on what the numbers describe. A base call concerns one sequenced molecule. A genotype call combines evidence from a sample. A site-level decision can combine information from many samples. Each level has its own alternatives and its own sources of error.

---

## The Anatomy of a Variant Record

Read across one variant record from left to right. The first fields describe a genomic site, while the later fields describe the evidence contributed by individual samples (Figure 9-2).

![Shared fields → Sample fields](../assets/figures/ch09_fig02_passage_020.png)

**Figure 9-2. The scope of a VCF field.** Site annotations describe a record across people. FORMAT gives the order in which to read each sample column.

<iframe src="../assets/animations/ch09-020.html" title="Reference and alternate → Order in a sample → GT in two samples" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Reference and alternate → Order in a sample → GT in two samples](../assets/animations/ch09-020.png)

</iframe>

The reference and alternate bases establish the allele order. FORMAT specifies a common order for reading the sample fields. At this same site the two sample columns can report different genotypes.

### The Site and the Samples

The **Variant Call Format** (VCF) provided a common representation for sequence variation and sample genotypes across studies ([Danecek et al. 2011, Bioinformatics](https://doi.org/10.1093/bioinformatics/btr330)). The first fields locate a record and identify its reference and alternate sequences. QUAL summarizes confidence in the assertion about variation at the site. FILTER records the outcome of site filters. INFO holds annotations about the record (Figure 9-3).

![Shared annotations → Separate sample calls](../assets/figures/ch09_fig03_passage_030.png)

**Figure 9-3. Site confidence and sample evidence.** Two genotypes share one record. The evidence for each person remains attached to that person's entry.

<iframe src="../assets/animations/ch09-030.html" title="Site alleles → First sample has T and C → Second sample has two T" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Site alleles → First sample has T and C → Second sample has two T](../assets/animations/ch09-030.png)

</iframe>

FORMAT defines the order and identities of the fields in the sample columns that follow. A sample with a genotype of 0/1 carries one copy of the reference and one copy of the first alternate allele. Another person can have a genotype of 0/0 in the same record. Their evidence differs even though the site-level QUAL and FILTER are shared.

### Why the Header Matters

The [VCF specification](https://samtools.github.io/hts-specs/VCFv4.5.pdf) uses the Number declaration to describe how many values a field stores. Number=A means one per alternate allele, Number=R includes the reference, and Number=G means one per possible genotype. Table 9-1 shows the consequences for a diploid site with reference T and two alternate alleles C and G (Figure 9-4).

![AC by alternate → AD by allele → PL by genotype](../assets/figures/ch09_fig04_passage_040.png)

**Figure 9-4. The sizes of three VCF arrays.** A diploid record with T, C and G requires two alternate counts, three allele depths and six genotype likelihoods.

**Table 9-1. The number of values depends on the object described by the field.**

| Example | Scope | Number | Order or meaning |
|---|---|---|---|
| AC | INFO | A | C count, G count |
| AN | INFO | 1 | Total called allele copies |
| AD | FORMAT | R | Read depths assigned to T, C and G |
| PL | FORMAT | G | TT, TC, CC, TG, CG, GG |
| DP | FORMAT | 1 | Depth for this sample under the caller's rules |
| DP | INFO | 1 | Site depth under the caller's aggregation rules |

<iframe src="../assets/animations/ch09-040.html" title="Three possible alleles → Three homozygotes → Three heterozygotes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Three possible alleles → Three homozygotes → Three heterozygotes](../assets/animations/ch09-040.png)

</iframe>

With three alleles there are three homozygotes and three unordered heterozygotes. More generally, a diploid locus with k alleles admits k(k + 1)/2 unordered genotypes. The ordering of PL follows the genotype-index convention in the specification. Treating its second position as the evidence for every heterozygote would misread a multiallelic record.

### Tracking One Sample Across Fields

Imagine a record in which the reference is T and the alternate is C. For the first sample the reported genotype (GT) is 0/1, the allele depths (AD) are 6 and 4, the depth (DP) is 10 and the normalized Phred-scaled likelihoods (PL) are 50, 0 and 90. These numbers describe four different objects. GT is a selected genotype. AD counts observations assigned to individual alleles. DP summarizes eligible reads. PL compares possible genotypes.

For a second sample at the same site, suppose the two allele depths are 35 and 1 and GT is 0/0. The row can now carry an alternate allele count (AC) of one and an allele number (AN) of four if these are the only calls. The alternate fraction among called copies is 1/4. The two alternate depths sum to five. Dividing five by the 46 reads gives a different quantity. A site annotation summarizing genotypes cannot be reconstructed by simply adding the sample depths (Figure 9-5).

![C among reads → C among called copies](../assets/figures/ch09_fig05_passage_045.png)

**Figure 9-5. Alternate reads and alternate chromosomes.** These are two different fractions from the same two samples. The higher-depth sample contributes more to the read count.

<iframe src="../assets/animations/ch09-045.html" title="Reads for the first call → Reads for the other call → One C in four copies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Reads for the first call → Reads for the other call → One C in four copies](../assets/animations/ch09-045.png)

</iframe>

In this small example the allele depths sum to DP. Some callers count reads in DP that they cannot assign confidently to one allele in AD. Definitions in the file header and the caller documentation determine whether equality is expected. An apparent discrepancy can reflect a difference in eligibility rules.

### Ordering the Genotypes at a Multiallelic Site

For diploid allele indices i ≤ j, first list pairs whose larger index is zero, then pairs whose larger index is one, and so on. The block for j contains j + 1 possibilities. There are 1 + 2 + … + j = j(j + 1)/2 earlier positions. The zero-based index of i/j is therefore j(j + 1)/2 + i (Figure 9-6).

![Larger index zero → Larger index one → Larger index two](../assets/figures/ch09_fig06_passage_047.png)

**Figure 9-6. The PL position of C/G.** Each block groups diploid genotypes by their larger allele index. The three blocks contain one, two and three entries respectively.

<iframe src="../assets/animations/ch09-047.html" title="Three earlier entries → C/G follows T/G → Zero-based index of C/G" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Three earlier entries → C/G follows T/G → Zero-based index of C/G](../assets/animations/ch09-047.png)

</iframe>

With T, C and G indexed 0, 1 and 2, the genotype C/G has i = 1 and j = 2. It occupies index 4, the fifth position in Table 9-1. Its evidence competes with T/G and G/G as well as the genotypes that contain no G. Dropping the G allele changes the set of competing explanations. It also changes what information must be preserved or combined when a record is split.

---

## Probability and Likelihood Use the Same Model

A proposed genotype predicts the reads we might observe. Once we have observed the reads, we can hold them fixed and compare the predictions of several genotypes (Figure 9-7).

![Predict observations → Compare genotypes](../assets/figures/ch09_fig07_passage_050.png)

**Figure 9-7. Two ways to read a probability model.** Fixing the genotype gives a distribution of possible read counts. Once the count is observed, the genotype becomes the quantity to compare.

<iframe src="../assets/animations/ch09-050.html" title="Candidate genotype → One observed outcome → Models for these counts" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Candidate genotype → One observed outcome → Models for these counts](../assets/animations/ch09-050.png)

</iframe>

A heterozygote predicts a mixture of T and C observations. Suppose the result is six T and four C reads. Keeping these counts fixed lets us compare the three possible genotypes.

### A Read as a Random Observation

Consider a deliberately simplified two-allele model. Every informative read comes from one independent DNA molecule and reports either T or C. With probability 0.01 the reported allele is switched to the other one. Both chromosome copies are equally likely to be sampled and neither maps more readily than the other. These assumptions make the probability of observing C equal to 0.01 under T/T, 0.5 under T/C and 0.99 under C/C (Figure 9-8).

![Proposed genotypes → Probability of C](../assets/figures/ch09_fig08_passage_060.png)

**Figure 9-8. Expected C reads under a switching model.** Each observation switches to the other base with probability 0.01. The three bars give the chance of C per read for each proposed genotype.

<iframe src="../assets/animations/ch09-060.html" title="One T and one C → Expected C count → Count standard deviation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One T and one C → Expected C count → Count standard deviation](../assets/animations/ch09-060.png)

</iframe>

A heterozygote can produce four C reads among ten because the chromosome sampled by each read varies. The expected count is five. The standard deviation of a binomial count is √[np(1 − p)], about 1.58 at n = 10 and p = 0.5. Four and six both lie close to the expectation. Requiring exactly half the reads to support each allele would discard many ordinary heterozygotes.

### One Read With Unequal Quality

The equal-error model is useful for learning how counts translate into likelihoods. Now suppose two reads report C. One has switching probability 0.01 and the other 0.001. Under T/T the probability of these two observations is 0.01 × 0.001 = 0.00001, assuming independence. Under T/C either chromosome can be sampled. For an individual read with error probability e, the chance of reporting C is 0.5e + 0.5(1 − e) = 0.5. For the pair it is 0.25.

The likelihood ratio favoring T/C over T/T is therefore 25,000. Had both reads been of the lower quality, the ratio would have been 2,500. The alternate depth is two in either case. These likelihood ratios compare just two hypotheses. C/C is a further possibility that would explain both reads well (Figure 9-9).

![Same observed bases → Likelihood ratio](../assets/figures/ch09_fig09_passage_065.png)

**Figure 9-9. Quality changes the weight of two C reads.** The bars show likelihood ratios favoring T/C over T/T. Both cases have two C reads, and the switching probability differs for one of them.

<iframe src="../assets/animations/ch09-065.html" title="Pair likelihood for T/T → Pair likelihood for T/C → Ratio for T/C over T/T" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Pair likelihood for T/T → Pair likelihood for T/C → Ratio for T/C over T/T](../assets/animations/ch09-065.png)

</iframe>

The model assigns every base error to the other allele. In a four-base model with errors equally distributed among the three wrong bases, a particular wrong base has probability e/3. Mapping uncertainty, molecular damage and alignment around an indel can alter these probabilities further. The meaning assigned to e has to match the observation being modeled.

### The Probability of Four Observations in Ten

One particular ordering of four C reads and six T reads has probability p⁴(1 − p)⁶. There are 210 ways to choose the four C positions among ten. Thus the probability of the count is 210p⁴(1 − p)⁶. With p = 0.5 this gives 210/1,024 ≈ 0.205. If the sample really is T/C, this is the probability of observing precisely four C reads under the model (Figure 9-10).

![Observed read counts → Count probability](../assets/figures/ch09_fig10_passage_070.png)

**Figure 9-10. Four C observations among ten reads.** Under T/C and equal sampling, 210 orderings out of 1,024 have four C observations. Every particular ordering has the same probability.

Now hold the observations fixed and compare all three genotypes. This use of the same expression gives a **genotype likelihood**. In Table 9-2 each row substitutes the C probability implied by one genotype. Only the proposed genotype varies.

**Table 9-2. Six T reads and four C reads favor a heterozygote under a symmetric two-allele error model.**

| Proposed genotype | Probability of C | Likelihood of the count | Relative PL |
|---|---:|---:|---:|
| T/T | 0.01 | 1.98 × 10⁻⁶ | 50 |
| T/C | 0.50 | 0.205 | 0 |
| C/C | 0.99 | 2.02 × 10⁻¹⁰ | 90 |

<iframe src="../assets/animations/ch09-070.html" title="Possible placements → One ordering → Any matching ordering" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Possible placements → One ordering → Any matching ordering](../assets/animations/ch09-070.png)

</iframe>

The ratio of the first two likelihoods is about 1 to 104,000. The factor 210 cancels because the same observations are being compared. The number 0.205 is not a 20.5% probability that the person is heterozygous. The three likelihoods do not have to sum to one.

### When the Order of the Reads Matters

Why did we multiply by 210 in Table 9-2? If the observation is an unordered count, any four of the ten reads could be the C observations. With equal switching probabilities all these assignments have the same probability. If the observation instead records which read carried which base, only one ordering is being evaluated. The two likelihoods differ by a factor of 210 that is the same for all three genotypes. Normalizing them therefore gives identical PL values (Figure 9-11).

![First six reads → Last four reads](../assets/figures/ch09_fig11_passage_075.png)

**Figure 9-11. When swapping two reads matters.** The same ten calls can put the four C observations in different positions. Under identical read error rates, exchanging positions leaves the likelihood unchanged.

<iframe src="../assets/animations/ch09-075.html" title="One C and one T → Exchange observations → Quality assumptions" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One C and one T → Exchange observations → Quality assumptions](../assets/animations/ch09-075.png)

</iframe>

When qualities differ, exchanging the bases of a high-quality and a low-quality read changes the probability of the data. A list of ten observations with their individual error probabilities then carries information beyond the count. Collapsing it to AD can discard precisely the distinction needed to evaluate a proposed genotype.

### Why a Single Discordant Read Can Fit T/T

For 35 T reads and one C read the likelihood under T/T is 36 × 0.01 × 0.99³⁵, about 0.253. Under T/C it is 36 × 0.5³⁶, about 5.24 × 10⁻¹⁰. Observing one C read is quite plausible at this depth even for T/T under the assumed error rate. The same C read would carry different weight if its base quality were unusually high or if nearby sequence made its alignment uncertain (Figure 9-12).

![Observed C fraction → Likelihood under T/T → Likelihood under T/C](../assets/figures/ch09_fig12_passage_080.png)

**Figure 9-12. A single C among 36 observations.** The same count is plausible under T/T with a one percent switching rate and highly unusual under equal sampling from T/C.

<iframe src="../assets/animations/ch09-080.html" title="One specified C read → Any one of 36 reads → Count probability" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One specified C read → Any one of 36 reads → Count probability](../assets/animations/ch09-080.png)

</iframe>

One specified read must switch and the other 35 must report T. Any of the 36 reads can be the one reporting C. Summing those mutually exclusive outcomes gives a probability near one quarter under T/T.

---

## From Evidence to a Confidence Score

A likelihood ratio expresses how much more readily one genotype could produce the data than another. To assign a probability that a call is wrong, we need to specify what else could have generated the data (Figure 9-13).

![Likelihood ratio → Genotype probability](../assets/figures/ch09_fig13_passage_090.png)

**Figure 9-13. Relative support and uncertainty.** A likelihood ratio compares two predictions for fixed data. An error probability also depends on the alternatives and the prior weights assigned to them.

<iframe src="../assets/animations/ch09-090.html" title="Competing genotypes → Relative PL → Gap to the next best" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Competing genotypes → Relative PL → Gap to the next best](../assets/animations/ch09-090.png)

</iframe>

At a biallelic diploid site three genotypes can explain the reads. The best likelihood has the smallest normalized PL. The gap expresses relative support on a transformed scale.

### Why Genomics Uses Logarithms

A **Phred score** Q represents a probability of error e on the scale Q = −10 log₁₀ e. An error probability of 0.01 gives Q20 and 0.001 gives Q30. An increase of ten points means a tenfold decrease in the corresponding error probability. Probabilities from many independent observations multiply, whereas their logarithms add. This makes very small numbers easier to handle (Figure 9-14).

![Phred error score → Tenfold smaller error → PL for four C in ten](../assets/figures/ch09_fig14_passage_100.png)

**Figure 9-14. Two logarithmic scales in a VCF.** Q20 and Q30 correspond to error probabilities of 0.01 and 0.001. PL applies a related transformation to relative likelihoods.

The **PL field** applies a related transformation to likelihood ratios. Divide each genotype likelihood by the largest likelihood, take −10 times the base-ten logarithm and round to an integer. The best likelihood becomes 1 before transformation and 0 afterward. The normalized values for Table 9-2 are approximately 50, 0 and 90. A PL of zero means that the genotype provides the best fit among the alternatives considered. It says nothing by itself about the gap to the runner-up.

<iframe src="../assets/animations/ch09-read-likelihoods.html" title="Reading a likelihood from three count distributions" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Reading a likelihood from three count distributions](../assets/animations/ch09-read-likelihoods.png)

</iframe>

Read each distribution across the possible counts of C to see what a genotype predicts. Reading down the highlighted column instead fixes the observed count and compares genotypes. The highest likelihood sets the zero point on the PL scale.

### Reading the Likelihood Scale Backward

For T/T in Table 9-2 the relative likelihood is about 1.98 × 10⁻⁶ divided by 0.205, or 9.65 × 10⁻⁶. Taking −10 log₁₀ gives about 50.2. For T/C the ratio is one, giving zero. An entry rounded to 50 therefore represents evidence roughly one hundred thousandth as large as that of the best genotype. Each increase of ten PL units divides the relative likelihood by ten.

One can approximately reverse the transformation by raising ten to the power −PL/10. The three values 50, 0 and 90 give relative weights 0.00001, 1 and 0.000000001. Their common absolute scale has been discarded. If all three genotypes were assigned equal prior probability and the caller used exactly this likelihood model, dividing each weight by their sum would give approximate posterior probabilities. Different genotype frequencies would change that calculation (Figure 9-15).

![T/T relative weight → T/C relative weight → C/C relative weight](../assets/figures/ch09_fig15_passage_105.png)

**Figure 9-15. Relative weights behind rounded PL.** Reversing the logarithm recovers approximate weights relative to T/C. The absolute probability of the original data cannot be read from the rounded values.

<iframe src="../assets/animations/ch09-105.html" title="T/T relative likelihood → Log score for ratio r → Rounded and inverted" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![T/T relative likelihood → Log score for ratio r → Rounded and inverted](../assets/animations/ch09-105.png)

</iframe>

Divide the T/T count likelihood by the best likelihood to obtain a ratio r. Its negative base-ten logarithm multiplied by ten is about 50.2. Rounding to 50 and reversing the transformation gives an approximate weight.

### Why GQ and QUAL Can Disagree

**Genotype quality** (GQ) summarizes uncertainty in a particular genotype. In the [GATK explanation of PL and GQ](https://gatk.broadinstitute.org/hc/en-us/articles/360035890451-Calculation-of-PL-and-GQ-by-HaplotypeCaller-and-GenotypeGVCFs), the gap between the two smallest PL values gives the reported confidence measure, subject to a reporting cap of 99. The gap in Table 9-2 is about 50. Another caller can incorporate priors or implement a different calculation. A normalized likelihood gap and an exact posterior error probability are distinct quantities.

For a variant record, QUAL addresses confidence that variation is present at the site. One strongly supported alternate genotype can provide compelling evidence that the site varies even when another sample contributes only one read. A sample with strong support for 0/0 can have high GQ at the same high-QUAL site. Site-level PASS means that the applied site filters passed. A dot in FILTER means filters were not applied. Neither value certifies every genotype in the record (Figure 9-16).

![Calls at a single site → Shared by all samples](../assets/figures/ch09_fig16_passage_110.png)

**Figure 9-16. A variable site and an unresolved sample.** The site can have strong evidence for an alternate allele even when one sample has no genotype. GQ refers to one particular call.

<iframe src="../assets/animations/ch09-110.html" title="PL for the heterozygote → Gap between best two → Other calls stay local" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![PL for the heterozygote → Gap between best two → Other calls stay local](../assets/animations/ch09-110.png)

</iframe>

For the sample with four C reads in ten, T/C has the smallest PL. In the illustrated GATK calculation, the gap gives a genotype quality of 50. The same row can still include a confident reference call and an unresolved genotype.

### The Role of Prior Allele Frequency

A **posterior probability** answers the reverse question, how probable a genotype is given the observations and the assumed model. Multiply each likelihood by its prior genotype probability and divide by the sum of all three products. Before observing reads, an alternate frequency of 0.001 under random pairing gives prior probabilities of 0.998001, 0.001998 and 0.000001 for T/T, T/C and C/C (Figure 9-17).

![T/C to T/T prior odds → Likelihood ratio → Posterior odds](../assets/figures/ch09_fig17_passage_120.png)

**Figure 9-17. Prior odds and posterior odds.** At an alternate frequency of 0.001, random pairing makes T/C much less frequent than T/T. The prior reduces the odds favoring T/C for these data.

<iframe src="../assets/animations/ch09-120.html" title="Prior for T/T → Prior for T/C → Updated odds" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Prior for T/T → Prior for T/C → Updated odds](../assets/animations/ch09-120.png)

</iframe>

Using the unrounded likelihoods in Table 9-2 gives posterior odds for T/C against T/T of approximately 104,000 × 0.001998/0.998001, or about 208 to one. The data still favor the heterozygote, but the odds differ substantially from the likelihood ratio. The prior must be appropriate for the population and the question. An inherited-variant prior applied uncritically to a search for new mutations can favor the wrong explanation.

### A Posterior Decision Can Change With the Population

Suppose two observations yield a likelihood ratio of 100 in favor of T/C over T/T. If both genotypes have equal prior probabilities, the posterior odds for that comparison are 100 to one. If T/C starts at prior odds of one to 1,000, the same evidence gives posterior odds of one to ten. The model now favors T/T. The reads did not change. The relative frequency assigned to the competing explanations changed (Figure 9-18).

![Equal prior odds → Prior odds of 1 to 1000](../assets/figures/ch09_fig18_passage_125.png)

**Figure 9-18. A change in prior odds can reverse the call.** The blue and amber segments show the posterior weights of T/C and T/T. The likelihood ratio favors T/C by a factor of 100 in both comparisons. The prior determines whether the posterior odds exceed one.

<iframe src="../assets/animations/ch09-125.html" title="Evidence for T/C → Prior odds for T/C → Posterior odds for T/C" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Evidence for T/C → Prior odds for T/C → Posterior odds for T/C](../assets/animations/ch09-125.png)

</iframe>

A prior estimated from a population poorly matched to the individual can bias the result. Using observations twice can also make the evidence appear stronger than it is. A prior taken from a data set that already includes the person's reads may depend on the evidence being evaluated. A joint population model must account for this dependence.

### What a Haplotype-Based Caller Adds

A fixed one-percent switching rate cannot capture the evidence in a real alignment. A base quality concerns whether a base was read correctly. A mapping quality concerns whether a read belongs at that location. A high-quality base on a misplaced read can support an incorrect variant. Neighboring insertions and deletions can change the alignment of several bases together.

A haplotype-based caller evaluates plausible local sequences. A pair hidden Markov model sums probabilities across possible paths of aligned bases, insertions and deletions. A path with a plausible gap may explain several apparent mismatches at once. For a diploid genotype the read likelihood can then average the two candidate haplotype likelihoods before evidence is combined across reads. Two samples with identical allele depths can consequently have different PL values. The arithmetic in Table 9-2 explains the scale and comparison without claiming to reconstruct a production caller from AD alone (Figure 9-19).

![Path states → Distinct uncertainties](../assets/figures/ch09_fig19_passage_130.png)

**Figure 9-19. Three states in a read alignment.** A read can follow several possible paths along a candidate haplotype. A gap can account for several apparent mismatches together.

<iframe src="../assets/animations/ch09-130.html" title="Alternative alignments → One haplotype → Diploid read model" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Alternative alignments → One haplotype → Diploid read model](../assets/animations/ch09-130.png)

</iframe>

A single read may have more than one plausible alignment. Summing the joint weights of two exclusive paths gives the likelihood on one haplotype. A diploid model then averages the two chromosome-specific read likelihoods under equal sampling.

### Adding Across Alignments and Multiplying Across Molecules

Suppose one candidate haplotype allows two mutually exclusive alignment paths for a read with joint probabilities of path and observed read equal to 0.006 and 0.004. If those are the only paths, their sum gives a read likelihood of 0.010. Taking only the better path would give 0.006. A competing haplotype with one plausible path of probability 0.008 would win by the best-path rule but lose by the sum (Figure 9-20).

![Best path → Sum over paths](../assets/figures/ch09_fig20_passage_135.png)

**Figure 9-20. The best path and the sum of paths.** Haplotype A allows two paths for one read. The competing haplotype B has one path with weight 0.008. The ranking depends on the calculation.

The number of possible paths grows rapidly with sequence length. Dynamic programming groups paths that reach the same positions in the read and candidate sequence in the same alignment state. A partial probability at that position sums predecessor probabilities weighted by the probabilities of transitions and observed bases. Each partial sum can be used again as the calculation extends. This is the logic of the forward algorithm for a pair hidden Markov model.

<iframe src="../assets/animations/ch09-135.html" title="Two paths for A → Combined likelihood → Compare haplotypes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two paths for A → Combined likelihood → Compare haplotypes](../assets/animations/ch09-135.png)

</iframe>

There are three distinct operations. Alternative alignment paths for the same read contribute by addition. Alternative parental copies for the same read contribute a weighted average. Conditionally independent molecules contribute by multiplication. Two reads copied from the same starting molecule can violate that last assumption, creating an impression of stronger evidence than the original DNA supports.

---

## Quality Metrics Describe Different Failure Modes

Two sites can have the same depth and differ sharply in reliability. Evidence confined to one strand or one end of a read raises a question that the total count cannot answer (Figure 9-21).

![Reference and alternate → Reference reads → Alternate reads](../assets/figures/ch09_fig21_passage_140.png)

**Figure 9-21. Evidence hidden in a depth total.** Twelve reference and eight alternate reads can be examined by orientation. The reference reads split evenly but every alternate read aligns forward.

<iframe src="../assets/animations/ch09-140.html" title="Total read depth → Forward and reverse → Forward among alternates" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Total read depth → Forward and reverse → Forward among alternates](../assets/animations/ch09-140.png)

</iframe>

The site has twenty observations. Grouping them by orientation gives fourteen forward and six reverse reads. Restricting the tally to alternate observations reveals their concentration on one strand.

### Depth and Allele Balance

**Allele balance** (AB) for a biallelic heterozygote is often the alternate depth divided by the sum of the reference and alternate depths. The six and four reads give 0.4. Under the simple binomial model the standard deviation of the fraction is √[0.25/n]. It is about 0.158 at depth 10 and 0.05 at depth 100. The same observed fraction has different implications at those depths (Figure 9-22).

![Observed balance → Standard deviation by n](../assets/figures/ch09_fig22_passage_150.png)

**Figure 9-22. Precision of an allele balance.** Equal sampling in a heterozygote predicts a fraction near one half. The standard deviation of that fraction shrinks with depth.

AD can exclude reads that cannot distinguish the alleles. DP can apply a different set of filters. A derived AB field can be restricted to heterozygotes, leaving a missing value for a homozygote even when AD is present. In a multiallelic genotype the denominator and the allele of interest must be stated explicitly.

<iframe src="../assets/animations/ch09-150.html" title="Assigned reads → C fraction → Model spread" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Assigned reads → C fraction → Model spread](../assets/animations/ch09-150.png)

</iframe>

A family can help evaluate where a filter begins to discard plausible calls. In 149 exome trios, [Pedersen et al. 2021, npj Genomic Medicine](https://doi.org/10.1038/s41525-021-00227-3) tracked two groups as they tightened filters. A heterozygous child with one heterozygous parent provided evidence of transmission. A heterozygous child with two parents called homozygous reference gave an apparent violation of ordinary inheritance. Some violations could be genuine new mutations. The useful part of the comparison was a range of settings where many apparent violations disappeared while most apparent transmissions survived.

### Strand Bias as a Contingency Table

Suppose twelve reference reads split evenly between forward and reverse alignments while all eight alternate reads align forward. The biological question is whether the alternate signal depends on read orientation. Under independence, and conditioning on the observed margins, the eight alternate reads could occupy any eight of the twenty read positions with equal probability.

Fourteen reads align forward. The chance that all eight alternate labels fall among those fourteen is the number of ways to choose eight from fourteen divided by the number of ways to choose eight from twenty, or 3,003/125,970 ≈ 0.0238. This is the probability of one table. A two-sided **Fisher exact test** also sums probabilities of other tables at least as unlikely under the null. Here two additional tables meet that criterion. With two alternate reads on the forward strand and six on the reverse, there are 91 assignments. With three on the forward strand and five on the reverse, there are 2,184. The two-sided probability is therefore (91 + 2,184 + 3,003)/125,970 ≈ 0.0419.

A Phred-scaled Fisher strand statistic, FS, transforms that tail probability. Applying −10 log₁₀ to 0.0419 gives about 13.8 for this simplified example. A high value raises concern about strand dependence. Strand odds ratio (SOR) describes asymmetry through a different calculation and has a different scale.

Figure 9-23 separates the observed read counts from the distribution obtained by redistributing the allele labels. The two-sided test includes two possible outcomes on the other side of the distribution.

![Read counts by strand and the exact conditional distribution of forward alternate reads](../assets/figures/ch09_fig23_strand_test.png)

**Figure 9-23. The exact test sums the probabilities of three possible tables.** (a) Six reference reads align in each direction. All eight alternate reads align forward. (b) With fixed margins the number of forward alternate reads can range from two to eight. The bars at two, three and eight together have probability about 0.0419.

<iframe src="../assets/animations/ch09-160.html" title="REF and ALT by strand → Ways by forward ALT → Two-sided probability" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![REF and ALT by strand → Ways by forward ALT → Two-sided probability](../assets/animations/ch09-160.png)

</iframe>

Rows separate reference from alternate reads and columns give forward then reverse counts. With margins fixed, three tables have probabilities no greater than the observed table. Adding their assignment counts and dividing by all assignments gives the two-sided probability.

### Mapping and Read Position

A site-level root-mean-square mapping quality (MQ) squares individual values, averages them and takes the square root. It summarizes the mapping evidence across reads. MQRankSum asks a different question, whether alternate-supporting reads tend to map less confidently than reference-supporting reads. ReadPosRankSum compares where the alleles fall within reads. Alternate observations concentrated near read ends can indicate a technical problem (Figure 9-24).

![Alternate reads → Reference reads](../assets/figures/ch09_fig24_passage_170.png)

**Figure 9-24. Mapping quality by allele.** The five bars show individual mapping qualities. A site summary combines all five, whereas a rank comparison preserves the supporting allele.

<iframe src="../assets/animations/ch09-170.html" title="Ordered qualities → Corresponding ranks → Alternate rank sum" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Ordered qualities → Corresponding ranks → Alternate rank sum](../assets/animations/ch09-170.png)

</iframe>

A rank-sum comparison pools two sets of observations, orders them, and adds the ranks assigned to one group. With exchangeable labels, each group should receive its share of low and high ranks. A standardized negative value under the alternate-minus-reference convention indicates lower alternate ranks. If one group has no informative reads, the comparison can be undefined. A missing rank statistic supplies no evidence of equal distributions.

### A Small Rank-Sum Calculation

Suppose two alternate-supporting reads have mapping qualities 10 and 20, while three reference-supporting reads have values 30, 40 and 50. The alternate values occupy ranks 1 and 2 among the five observations, so their rank sum is 3. Under random assignment of the two labels, each rank has probability 2/5 of receiving an alternate label. The expected sum is (2/5)(1 + 2 + 3 + 4 + 5) = 6.

There are ten equally likely ways to choose two ranks. Only one pair has sum 3 and one pair has the symmetric extreme of 9. An exact two-sided comparison based on distance from 6 gives 2/10 = 0.2. Both alternate reads have lower mapping quality than every reference read, yet only five observations are available. A standardized statistic reported by a caller can differ from this exact calculation, particularly with tied ranks or a small sample (Figure 9-25).

![Lowest rank pair → Highest rank pair → Two-sided probability](../assets/figures/ch09_fig25_passage_175.png)

**Figure 9-25. The extremes of a five-read rank sum.** Two of the ten possible rank pairs lie three units from the expected sum of six. Both extremes enter the exact two-sided calculation.

<iframe src="../assets/animations/ch09-175.html" title="Available ranks → Chance per rank → Expected alternate sum" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Available ranks → Chance per rank → Expected alternate sum](../assets/animations/ch09-175.png)

</iframe>

Depth asks how much evidence accumulated. The rank comparison asks whether evidence for different alleles came from systematically different kinds of reads. Increasing depth can make a persistent technical difference more evident.

### Quality Relative to Depth

A site with unusually many reads can accumulate substantial nominal evidence from a systematic error. Quality by depth (QD) scales variant confidence by a caller-defined measure of contributing depth. In a multisample [GATK record](https://gatk.broadinstitute.org/hc/en-us/articles/360035531692-VCF-Variant-Call-Format), the relevant denominator can be restricted to nonreference samples. Dividing QUAL by the total INFO depth across all reference and alternate samples need not reproduce QD (Figure 9-26).

![Two samples at one site → Depth per sample](../assets/figures/ch09_fig26_passage_180.png)

**Figure 9-26. Which depth enters quality by depth.** The site total and the depth contributed by nonreference samples can differ. QD uses the depth definition specified by the caller.

<iframe src="../assets/animations/ch09-180.html" title="Combined depth → Nonreference sample → Restricted depth example" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Combined depth → Nonreference sample → Restricted depth example](../assets/animations/ch09-180.png)

</iframe>

The two sample depths sum to 46 in this example. A denominator restricted to nonreference samples retains the heterozygote alone. Using that rule divides site quality by ten.

---

## How a Family Changes the Interpretation of a Call

The same ambiguous reads in a child can lead to different conclusions depending on the genotypes of the parents. Inheritance supplies information beyond the sequence of the child (Figure 9-27).

![Compatible transmission → Apparent conflict](../assets/figures/ch09_fig27_passage_190.png)

**Figure 9-27. One child and two possible parental patterns.** A heterozygous child may show ordinary transmission or an apparent conflict. Read evidence in the parents can distinguish these interpretations.

<iframe src="../assets/animations/ch09-190.html" title="Child genotype → Reported trio → Parental reference reads" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Child genotype → Reported trio → Parental reference reads](../assets/animations/ch09-190.png)

</iframe>

The child carries one alternate allele. Two reported reference parents make this a candidate new event. Unequal parental depth leaves the second parent's genotype much less certain.

### A Candidate New Mutation

A child has a high-quality heterozygous call. One parent has 30 reference reads and the other has one. A genotype table might list both parents as 0/0. Under equal sampling a true heterozygote produces only reference reads with probability 0.5 at depth one and approximately one in a billion at depth thirty. The two parental calls therefore supply very different evidence for an apparent *de novo* event (Figure 9-28).

![Reference reads → Miss at depth one → Miss at depth thirty](../assets/figures/ch09_fig28_passage_200.png)

**Figure 9-28. Missing one allele in a parent.** If a parent is heterozygous, repeated independent draws can all select the reference copy. The two parents have very different opportunities to reveal an alternate allele.

A family-based study evaluated depth, genotype quality, allele balance and population frequency against the number of candidate variants retained. Additional restrictions on rarity and predicted impact reduced the most common candidate count from three to one per exome trio in that analysis ([Pedersen et al. 2021, npj Genomic Medicine](https://doi.org/10.1038/s41525-021-00227-3)). The number of surviving candidates measures the burden of follow-up. It does not measure how many true events were lost.

<iframe src="../assets/animations/ch09-200.html" title="Hypothetical T/C parent → Only read observed → One unresolved parent" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Hypothetical T/C parent → Only read observed → One unresolved parent](../assets/animations/ch09-200.png)

</iframe>

In the exome comparison, a genotype quality of at least 20 and a heterozygote allele balance between 0.2 and 0.8 retained 98.6% of the presumed transmissions. The investigators observed a similar trade-off in 36 additional exome trios. That 98.6% measures how often the filters preserved apparent transmissions, a proxy for inherited variants. A correctly called new mutation in a child of two homozygous reference parents would enter the other group. Estimating how many new mutations a filter misses would require a separate set of independently established events.

### A Missing Call Is an Unresolved Question

A stringent filter can remove an unreliable genotype while leaving other samples intact. It can also reduce the denominator of a frequency estimate and change which families are informative. If uncertainty is concentrated in one sequencing batch or one allele, those losses can bias a comparison. The most useful reading of a quality metric starts with the competing biological and technical explanations for that specific observation. In the family example, the most consequential number can be the single read in the parent whose genotype is least certain (Figure 9-29).

![Reported reference calls → After filtering](../assets/figures/ch09_fig29_passage_210.png)

**Figure 9-29. The consequence of withholding a call.** The child retains a heterozygous call in both records. An unresolved parent changes whether the trio can establish an apparent conflict.

<iframe src="../assets/animations/ch09-210.html" title="Parental depth → Accepted parental calls → Parental copies counted" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Parental depth → Accepted parental calls → Parental copies counted](../assets/animations/ch09-210.png)

</iframe>

The parents contribute very different amounts of read evidence. Withholding the second parent's call leaves the first intact. Only the first parent's two copies enter a count restricted to the accepted parental genotypes.
