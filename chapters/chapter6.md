# Chapter 6. Genotype Likelihoods and Quality Metrics in the Variant Call Format

At a T-to-C variant, one sample has six reads supporting T and four supporting C. Another has thirty-five reads supporting T and one supporting C. Both samples contain evidence of C. Why might the first receive a heterozygous call and the second a homozygous reference call (**Figure 6-1**)? If a caller also reports a quality score for the site, how could that score be high even when a third person's genotype remains unknown?

![C reads at the same site in two samples](../assets/figures/ch06_fig01_read_stacks_v2.png)

**Figure 6-1. C reads at the same site in two samples.** Each line represents one read. The first sample has six T and four C observations. The second has one C among 36 reads, shown in three stacks of twelve. The order of reads within a sample is arbitrary.

The answers depend on what the numbers describe. A base call concerns one sequenced molecule. A genotype call combines evidence from a sample. A site-level decision can combine information from many samples. Each level has its own alternatives and its own sources of error.

---

## The Anatomy of a Variant Record

Read across one variant record from left to right. The first fields describe a genomic site, while the later fields describe the evidence contributed by individual samples.

The reference and alternate bases establish the allele order. FORMAT specifies a common order for reading the sample fields. At this same site the two sample columns can report different genotypes.

### The Site and the Samples

The **Variant Call Format** (VCF) provided a common representation for sequence variation and sample genotypes across studies ([Danecek et al. 2011, Bioinformatics](https://doi.org/10.1093/bioinformatics/btr330)). The first fields locate a record and identify its reference and alternate sequences. QUAL summarizes confidence in the assertion about variation at the site. FILTER records the outcome of site filters. INFO holds annotations about the record (**Figure 6-2**).

![One record contains two calls](../assets/figures/ch06_fig02_record_scope_v2.png)

**Figure 6-2. One record contains two calls.** The site annotations apply to both samples. A dot in QUAL means the score is unavailable for this record. FORMAT supplies a key for reading each sample in the same order. In this excerpt the first sample carries C and the second has a reference call.

FORMAT defines the order and identities of the fields in the sample columns that follow. A sample with a genotype of 0/1 carries one copy of the reference and one copy of the first alternate allele. Another person can have a genotype of 0/0 in the same record. Their evidence differs even though the site-level QUAL and FILTER are shared.

### Why the Header Matters

The [VCF specification](https://samtools.github.io/hts-specs/VCFv4.5.pdf) uses the Number declaration to describe how many values a field stores. Number=A means one per alternate allele, Number=R includes the reference, and Number=G means one per possible genotype. **Table 6-1** shows the consequences for a diploid site with reference T and two alternate alleles C and G.

**Table 6-1. The number of values depends on the object described by the field.**

| Example | Scope | Number | Order or meaning |
|---|---|---|---|
| AC | INFO | A | C count, G count |
| AN | INFO | 1 | Total called allele copies |
| AD | FORMAT | R | Read depths assigned to T, C and G |
| PL | FORMAT | G | TT, TC, CC, TG, CG, GG |
| DP | FORMAT | 1 | Depth for this sample under the caller's rules |
| DP | INFO | 1 | Site depth under the caller's aggregation rules |

With three alleles there are three homozygotes and three unordered heterozygotes. More generally, a diploid locus with k alleles admits k(k + 1)/2 unordered genotypes. The ordering of PL follows the genotype-index convention in the specification. Treating its second position as the evidence for every heterozygote would misread a multiallelic record.

### Tracking One Sample Across Fields

Imagine a record in which the reference is T and the alternate is C. For the first sample the reported genotype (GT) is 0/1, the **allele depth** (AD) values are 6 and 4, the depth (DP) is 10 and the normalized Phred-scaled likelihoods (PL) are 50, 0 and 90. These numbers describe four different objects. GT is a selected genotype. AD counts observations assigned to individual alleles. DP summarizes eligible reads. PL compares possible genotypes.

For a second sample at the same site, suppose the two allele depths are 35 and 1 and GT is 0/0. The row can now carry an alternate allele count (AC) of one and an allele number (AN) of four if these are the only calls. Among called chromosome copies, the C frequency is 1/4 = 0.25. Among reads, the C fraction is (4 + 1)/(10 + 36) = 5/46 ≈ 0.109. The deeper sample contributes 36 reads but only two chromosomes. A site annotation summarizing genotypes cannot be reconstructed by simply adding the sample depths (**Figure 6-3**).

![The two samples contribute different numbers of reads but equal numbers of copies](../assets/figures/ch06_fig03_copy_counts_v2.png)

**Figure 6-3. The two samples contribute different numbers of reads but equal numbers of copies.** The caller assigns one diploid genotype to each sample. Four C observations in the first sample support one called C copy. The single C observation in the second sample contributes no called C copy.

In this small example the allele depths sum to DP. Some callers count reads in DP that they cannot assign confidently to one allele in AD. Definitions in the file header and the caller documentation determine whether equality is expected. An apparent discrepancy can reflect a difference in eligibility rules.

### Ordering the Genotypes at a Multiallelic Site

For diploid allele indices i ≤ j, first list pairs whose larger index is zero, then pairs whose larger index is one, and so on. The block for j contains j + 1 possibilities. There are 1 + 2 + … + j = j(j + 1)/2 earlier positions. The zero-based index of i/j is therefore j(j + 1)/2 + i (**Figure 6-4**).

![The six entries of a diploid PL vector](../assets/figures/ch06_fig04_genotype_order_v2.png)

**Figure 6-4. The six entries of a diploid PL vector.** Reading each column from top to bottom pairs the larger allele index with each permissible smaller one. C/G occupies the fifth slot, at index 4. Here j is the larger allele index. Each slot refers to one genotype.

<iframe src="../assets/animations/ch06-pl-order.html" title="Adding G to the diploid genotype list" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Adding G to the diploid genotype list](../assets/animations/ch06-pl-order.png)

</iframe>

When G enters the record, the existing T and C pairs stay in place while the three new pairs occupy consecutive positions at the end of the list.

With T, C and G indexed 0, 1 and 2, the genotype C/G has i = 1 and j = 2. It occupies index 4, the fifth position in **Table 6-1**. Its evidence competes with T/G and G/G as well as the genotypes that contain no G. Dropping the G allele changes the set of competing explanations. It also changes what information must be preserved or combined when a record is split.

---

## Probability and Likelihood Use the Same Model

A proposed genotype predicts the reads we might observe. Once we have observed the reads, we can hold them fixed and compare the predictions of several genotypes.

A heterozygote predicts a mixture of T and C observations. Suppose the result is six T and four C reads. Keeping these counts fixed lets us compare the three possible genotypes.

### A Read as a Random Observation

Consider a deliberately simplified two-allele model. Every informative read comes from one independent DNA molecule and reports either T or C. With probability 0.01 the reported allele is switched to the other one. Both chromosome copies are equally likely to be sampled and neither maps more readily than the other. These assumptions make the probability of observing C equal to 0.01 under T/T, 0.5 under T/C and 0.99 under C/C. Each genotype therefore predicts a different distribution of C counts in ten reads (**Figure 6-5**).

![Three predictions for ten reads](../assets/figures/ch06_fig05_count_profiles_v2.png)

**Figure 6-5. Three predictions for ten reads.** Each point gives the probability of a count under one proposed genotype. On the logarithmic scale, 1e-4 denotes 0.0001. The vertical guide fixes the observation at four C reads. The two homozygotes place almost all their mass near opposite ends of the count axis.

A heterozygote can produce four C reads among ten because the chromosome sampled by each read varies. The expected count is five. The standard deviation of a binomial count is √[np(1 − p)], about 1.58 at n = 10 and p = 0.5. Four and six both lie close to the expectation. Requiring exactly half the reads to support each allele would discard many ordinary heterozygotes.

### One Read With Unequal Quality

The equal-error model is useful for learning how counts translate into likelihoods. A likelihood ratio compares how many times more probable the same reads are under one candidate genotype than under another. Now suppose two reads report C. One has switching probability 0.01 and the other 0.001. Under T/T the probability of these two observations is 0.01 × 0.001 = 0.00001, assuming independence. Under T/C either chromosome can be sampled. For an individual read with error probability e, the chance of reporting C is 0.5e + 0.5(1 − e) = 0.5. For the pair it is 0.25.

The likelihood ratio favoring T/C over T/T is therefore 25,000. Had both reads been of the lower quality, the ratio would have been 2,500. The alternate depth is two in either case. These likelihood ratios compare just two hypotheses. C/C is a further possibility that would explain both reads well (**Figure 6-6**).

![Two C observations with different error probabilities](../assets/figures/ch06_fig06_error_weight_v3.png)

**Figure 6-6. Two C observations with different error probabilities.** (a) With two C reads (an alternate AD of 2) and the first read fixed at e₁ = 0.01, improving the second read from e₂ = 0.01 (Q20) to e₂ = 0.001 (Q30) multiplies the T/C-versus-T/T likelihood ratio tenfold, from 2,500× to 25,000×. (b) Across intermediate switching probabilities on a logarithmic scale, the ratio decreases smoothly as 0.25 / (0.01 × e₂) for this two-genotype comparison.

The model assigns every base error to the other allele. In a four-base model with errors equally distributed among the three wrong bases, a particular wrong base has probability e/3. Mapping uncertainty, molecular damage and alignment around an indel can alter these probabilities further. The meaning assigned to e has to match the observation being modeled.

### The Probability of Four Observations in Ten

One particular ordering of four C reads and six T reads has probability p⁴(1 − p)⁶. There are 10!/(4! × 6!) = 210 ways to choose the four C positions among ten. Thus the probability of the count is 210p⁴(1 − p)⁶. With p = 0.5 this gives 210/1,024 ≈ 0.205. If the sample really is T/C, this is the probability of observing precisely four C reads under the model (**Figure 6-7**).

![All 210 ways to place four C reads among ten](../assets/figures/ch06_fig07_orders_v2.png)

**Figure 6-7. All 210 ways to place four C reads among ten.** Each narrow column represents one ordering, read from top to bottom. Amber marks the four C positions and pale blue marks the six T positions. The groups separate orderings by the position of the first C.

Now hold the observations fixed and compare all three genotypes. This use of the same expression gives a **genotype likelihood**. In **Table 6-2** each row substitutes the C probability implied by one genotype. Only the proposed genotype varies.

**Table 6-2. Six T reads and four C reads favor a heterozygote under a symmetric two-allele error model.**

| Proposed genotype | Probability of C | Likelihood of the count | Relative PL |
|---|---:|---:|---:|
| T/T | 0.01 | 1.98 × 10⁻⁶ | 50 |
| T/C | 0.50 | 0.205 | 0 |
| C/C | 0.99 | 2.02 × 10⁻¹⁰ | 90 |

The ratio of the first two likelihoods is about 1 to 104,000. The factor 210 cancels because the same observations are being compared. The number 0.205 is not a 20.5% probability that the person is heterozygous. The three likelihoods do not have to sum to one.

### When the Order of the Reads Matters

Why did we multiply by 210 in **Table 6-2**? If the observation is an unordered count, any four of the ten reads could be the C observations. With equal switching probabilities all these assignments have the same probability. If the observation instead records which read carried which base, only one ordering is being evaluated. The two likelihoods differ by a factor of 210 that is the same for all three genotypes. Normalizing them therefore gives identical PL values.

<iframe src="../assets/animations/ch06-read-swap.html" title="Exchanging two bases while keeping the read qualities fixed" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Exchanging two bases while keeping the read qualities fixed](../assets/animations/ch06-read-swap.png)

</iframe>

Moving the C observation from the less reliable read to the more reliable one keeps allele depths fixed while changing the assignment probability under T/T.

Take a pair of reads with switching probabilities 0.01 and 0.001. Under T/T, observing C on the first and T on the second has probability 0.01 × 0.999 = 0.00999. Exchanging the bases gives 0.99 × 0.001 = 0.00099.

A list of ten observations with their individual error probabilities then carries information beyond the count. Collapsing it to AD can discard precisely the distinction needed to evaluate a proposed genotype.

### Why a Single Discordant Read Can Fit T/T

For 35 T reads and one C read the likelihood under T/T is 36 × 0.01 × 0.99³⁵, about 0.253. Under T/C it is 36 × 0.5³⁶, about 5.24 × 10⁻¹⁰. Observing one C read is quite plausible at this depth even for T/T under the assumed error rate. The same C read would carry different weight if its base quality were unusually high or if nearby sequence made its alignment uncertain (**Figure 6-8**).

![One discordant read at depth 36](../assets/figures/ch06_fig08_discordant_read_v2.png)

**Figure 6-8. One discordant read at depth 36.** Under T/T the observed count falls close to the peak. Under T/C the peak is at 18. The guide marks the same observation in both distributions.

One specified read must switch and the other 35 must report T. Any of the 36 reads can be the one reporting C. Summing those mutually exclusive outcomes gives a probability near one quarter under T/T.

---

## From Evidence to a Confidence Score

A likelihood ratio expresses how much more readily one genotype could produce the data than another. To assign a probability that a call is wrong, we need to specify what else could have generated the data.

At a biallelic diploid site three genotypes can explain the reads. The best likelihood has the smallest normalized PL. The gap expresses relative support on a transformed scale.

### Why Genomics Uses Logarithms

A **Phred score** Q represents a probability of error e on the scale Q = −10 log₁₀ e. An error probability of 0.01 gives Q20 and 0.001 gives Q30. An increase of ten points means a tenfold decrease in the corresponding error probability. Probabilities from many independent observations multiply, whereas their logarithms add, turning products of tiny per-read probabilities into manageable sums and compressing orders of magnitude onto one scale.

The **PL field** applies a related transformation to likelihood ratios. Divide each genotype likelihood by the largest likelihood, take −10 times the base-ten logarithm and round to an integer. The best likelihood becomes 1 before transformation and 0 afterward. The normalized values for **Table 6-2** are approximately 50, 0 and 90. A PL of zero means that the genotype provides the best fit among the alternatives considered. It says nothing by itself about the gap to the runner-up.

<iframe src="../assets/animations/ch06-pl-scan.html" title="Comparing genotype support as the C count changes" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Comparing genotype support as the C count changes](../assets/animations/ch06-pl-scan.png)

</iframe>

At every count, the best-supported genotype sits at the top of the plot with PL equal to zero. At four C reads, the two homozygotes lie 50 and 90 units below T/C.

### Reading the Likelihood Scale Backward

For T/T in **Table 6-2** the relative likelihood is about 1.98 × 10⁻⁶ divided by 0.205, or 9.65 × 10⁻⁶. Taking −10 log₁₀ gives about 50.2. For T/C the ratio is one, giving zero. An entry rounded to 50 therefore represents evidence roughly one hundred thousandth as large as that of the best genotype. Each increase of ten PL units divides the relative likelihood by ten.

To recover an approximate relative likelihood, raise ten to the power −PL/10. The three values 50, 0 and 90 give relative weights 0.00001, 1 and 0.000000001. Their common absolute scale has been discarded. If all three genotypes were assigned equal prior probability and the caller used exactly this likelihood model, dividing each weight by their sum would give approximate posterior probabilities. Different genotype frequencies would change that calculation (**Figure 6-9**).

![The distance between genotypes on the PL scale](../assets/figures/ch06_fig09_phred_ruler_v2.png)

**Figure 6-9. The distance between genotypes on the PL scale.** Each interval of ten PL units corresponds to a tenfold loss of relative support. The first gap spans five such intervals. Rounding makes the weights on the lower scale approximate.

### Why GQ and QUAL Can Disagree

**Genotype quality** (GQ) summarizes uncertainty in a particular genotype. In the [GATK explanation of PL and GQ](https://gatk.broadinstitute.org/hc/en-us/articles/360035890451-Calculation-of-PL-and-GQ-by-HaplotypeCaller-and-GenotypeGVCFs), the gap between the two smallest PL values gives the reported confidence measure, subject to a reporting cap of 99. The gap in **Table 6-2** is about 50. Another caller can incorporate priors or implement a different calculation. A normalized likelihood gap and an exact **posterior error probability** are distinct quantities.

For a variant record, QUAL addresses confidence that variation is present at the site. One strongly supported alternate genotype can provide compelling evidence that the site varies even when another sample contributes only one read. Suppose a caller reports a high QUAL for such a site. A sample with strong support for 0/0 can also have high GQ there. In **Figure 6-2** the caller supplies no QUAL, so we cannot assess site confidence from that field. Site-level PASS means that the applied site filters passed. A dot in FILTER means filters were not applied. Neither value certifies every genotype in the record.

### The Role of Prior Allele Frequency

A **posterior probability** answers the reverse question, how probable a genotype is given the observations and the assumed model. Multiply each likelihood by its prior genotype probability and divide by the sum of all three products. Before observing reads, an alternate frequency of 0.001 under random pairing gives prior probabilities of 0.998001, 0.001998 and 0.000001 for T/T, T/C and C/C (**Figure 6-10**).

![Population frequency changes the odds supplied to the caller](../assets/figures/ch06_fig10_frequency_v2.png)

**Figure 6-10. Population frequency changes the odds supplied to the caller.** Under random pairing the prior odds for T/C against T/T rise with C frequency. Multiplication by the likelihood ratio for four C reads in ten shifts the curve upward. At a frequency of 0.001 the posterior odds are about 208 to one. Both axes are logarithmic.

For a C frequency f, the prior odds of T/C against T/T are 2f(1 − f)/(1 − f)² = 2f/(1 − f). Using the unrounded likelihoods in **Table 6-2** gives posterior odds for T/C against T/T of approximately 104,000 × 0.001998/0.998001, or about 208 to one. The data still favor the heterozygote, but the odds differ substantially from the likelihood ratio. The prior must be appropriate for the population and the question. An inherited-variant prior applied uncritically to a search for new mutations can favor the wrong explanation.

### A Posterior Decision Can Change With the Population

Odds express the ratio of one genotype's probability to another's. When T/T and T/C are the only candidates, posterior odds of 100 to one correspond to a 99.0% posterior probability for T/C (100/101), whereas one to ten corresponds to 9.1% (1/11). Suppose two observations yield a likelihood ratio of 100 in favor of T/C over T/T. If both genotypes have equal prior probabilities, the posterior odds for that comparison are 100 to one. If T/C starts at prior odds of one to 1,000, the same evidence gives posterior odds of one to ten. The model now favors T/T. The reads did not change. The relative frequency assigned to the competing explanations changed (**Figure 6-11**).

![Two priors place the same evidence on opposite sides of even odds](../assets/figures/ch06_fig11_odds_shift_v3.png)

**Figure 6-11. Two priors place the same evidence on opposite sides of even odds.** (a) Multiplying by the same likelihood ratio of 100 raises the odds by two orders of magnitude on the logarithmic scale in both cases, from 1:1 to 100:1 under an equal prior and from 1:1,000 to 1:10 under a rare prior. (b) Expressed as posterior probability P(T/C | data) with T/T and T/C as the only candidates, the same evidence yields 99.0% (favoring T/C) under the equal prior but only 9.1% (favoring T/T) under the rare prior.

A prior estimated from a population poorly matched to the individual can bias the result. Using observations twice can also make the evidence appear stronger than it is. A prior taken from a data set that already includes the person's reads may depend on the evidence being evaluated. A joint population model must account for this dependence.

### What a Haplotype-Based Caller Adds

A fixed one-percent switching rate cannot capture the evidence in a real alignment. A base quality concerns whether a base was read correctly. A mapping quality concerns whether a read belongs at that location. A high-quality base on a misplaced read can support an incorrect variant. Neighboring insertions and deletions can change the alignment of several bases together.

A haplotype-based caller evaluates plausible local sequences. A pair hidden Markov model sums probabilities across possible paths of aligned bases, insertions and deletions. A path with a plausible gap may explain several apparent mismatches at once. For a diploid genotype the read likelihood can then average the two candidate haplotype likelihoods before evidence is combined across reads. Two samples with identical allele depths can consequently have different PL values. The arithmetic in **Table 6-2** explains the scale and comparison without claiming to reconstruct a production caller from AD alone (**Figure 6-12**).

![Two routes through one alignment grid](../assets/figures/ch06_fig12_path_lattice_v2.png)

**Figure 6-12. Two routes through one alignment grid.** Read from the lower left to the upper right. A diagonal step uses one base from each sequence. A vertical step consumes only a read base and a horizontal step only a haplotype base. The detour and the diagonal route reach the same coordinates.

### Adding Across Alignments and Multiplying Across Molecules

Intuitively, if one read can align to a candidate haplotype in two mutually exclusive ways, both alignments contribute supporting evidence for that haplotype, so their probabilities add rather than compete. Suppose one candidate haplotype allows two mutually exclusive alignment paths for a read with joint probabilities of path and observed read equal to 0.006 and 0.004. If those are the only paths, their sum gives a read likelihood of 0.010. Taking only the better path would give 0.006. A competing haplotype with one plausible path of probability 0.008 would win by the best-path rule but lose by the sum (**Figure 6-13**).

![Summing over paths reverses the ranking of the haplotypes](../assets/figures/ch06_fig13_path_sums_v3.png)

**Figure 6-13. Summing over paths reverses the ranking of the haplotypes.** (a) Stacked contributions show how Haplotype A combines two mutually exclusive alignment paths (0.006 + 0.004 = 0.010), whereas Haplotype B has a single path (0.008). (b) Comparing scoring rules on the same scale shows that Haplotype B leads under the best-path rule (0.008 versus 0.006), whereas Haplotype A leads once all paths are summed (0.010 versus 0.008).

The number of possible paths grows rapidly with sequence length. Dynamic programming groups paths that reach the same positions in the read and candidate sequence in the same alignment state. A partial probability at that position sums predecessor probabilities, each weighted by a **transition probability** and the probability of the observed bases. Each partial sum can be used again as the calculation extends. This is the logic of the forward algorithm for a pair hidden Markov model.

There are three distinct operations. Alternative alignment paths for the same read contribute by addition. Alternative parental copies for the same read contribute a weighted average. Read likelihoods from conditionally independent molecules combine by multiplication. Two reads copied from the same starting molecule can violate that last assumption, creating an impression of stronger evidence than the original DNA supports.

---

## Quality Metrics Describe Different Failure Modes

Two sites can have the same depth and differ sharply in reliability. Evidence confined to one strand or one end of a read raises a question that the total count cannot answer.

### Depth and Allele Balance

**Allele balance** (AB) for a biallelic heterozygote is often the alternate depth divided by the sum of the reference and alternate depths. The six and four reads give 0.4. Under the simple binomial model the standard deviation of the fraction is √[0.25/n]. It is about 0.158 at depth 10 and 0.05 at depth 100. A balance of 0.4 is about 0.63 standard deviations below the mean at depth 10 and two standard deviations below it at depth 100 (**Figure 6-14**).

![The spread of allele balance narrows as depth increases](../assets/figures/ch06_fig14_balance_band_v2.png)

**Figure 6-14. The spread of allele balance narrows as depth increases.** Under a binomial model with equal sampling, the shaded region extends one standard deviation on either side of 0.5. An observed balance of 0.4 lies inside the band at depth 10 and outside it at depth 100.

AD can exclude reads that cannot distinguish the alleles. DP can apply a different set of filters. A derived AB field can be restricted to heterozygotes, leaving a missing value for a homozygote even when AD is present. In a multiallelic genotype the denominator and the allele of interest must be stated explicitly.

A family can help evaluate where a filter begins to discard plausible calls. In 149 exome trios, [Pedersen et al. 2021, npj Genomic Medicine](https://doi.org/10.1038/s41525-021-00227-3) tracked two groups as they tightened filters. A heterozygous child with one heterozygous parent provided evidence of transmission. A heterozygous child with two parents called homozygous reference gave an apparent violation of ordinary inheritance. Some violations could be genuine new mutations. The useful part of the comparison was a range of settings where many apparent violations disappeared while most apparent transmissions survived.

### Strand Bias as a Contingency Table

Suppose twelve reference reads split evenly between forward and reverse alignments while all eight alternate reads align forward. The analytical question is whether the alternate signal depends on read orientation, a pattern called **strand bias**. Conditioning on the observed margins fixes the exact totals of 14 forward reads, 6 reverse reads, 8 alternate reads and 12 reference reads, then asks how unusual the observed strand split is among all reassignments that preserve those totals. Under independence, the eight alternate reads could occupy any eight of the twenty read positions with equal probability.

Fourteen reads align forward. The chance that all eight alternate labels fall among those fourteen is the number of ways to choose eight from fourteen divided by the number of ways to choose eight from twenty, or 3,003/125,970 ≈ 0.0238. This is the probability of one table. A two-sided **Fisher exact test** also sums probabilities of other tables at least as unlikely under the null. Here two additional tables meet that criterion. With two alternate reads on the forward strand and six on the reverse, there are 91 assignments. With three on the forward strand and five on the reverse, there are 2,184. The two-sided p-value is therefore (91 + 2,184 + 3,003)/125,970 ≈ 0.0419.

A Phred-scaled Fisher strand statistic, FS, transforms that tail probability. Applying −10 log₁₀ to 0.0419 gives about 13.8 for this simplified example. A high value raises concern about strand dependence. Strand odds ratio (SOR) describes asymmetry through a different calculation and has a different scale.

For each possible count k of forward alternate reads, choose k positions from the fourteen forward reads and the other 8 − k from the six reverse reads. The observed count is the rightmost point in **Figure 6-15**.

![Three strand allocations enter the exact test](../assets/figures/ch06_fig15_strand_tail_v2.png)

**Figure 6-15. Three strand allocations enter the exact test.** Each arrow represents a read in its alignment orientation. All eight alternate reads point forward. The distribution on the right holds the strand and allele totals fixed. The highlighted outcomes have probabilities no greater than the observed one.

<iframe src="../assets/animations/ch06-strand-margins.html" title="Redistributing eight alternate labels across fixed strands" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Redistributing eight alternate labels across fixed strands](../assets/animations/ch06-strand-margins.png)

</iframe>

Each exchange of one alternate label with one reference label changes the strand counts within the two allele groups while preserving both margins.

### Mapping and Read Position

A site-level root-mean-square mapping quality (MQ) squares individual values, averages them and takes the square root. It summarizes the mapping evidence across reads. MQRankSum asks a different question, whether alternate-supporting reads tend to map less confidently than reference-supporting reads. ReadPosRankSum compares where the alleles fall within reads. Alternate observations concentrated near read ends can indicate a technical problem (**Figure 6-16**).

![Read position can distinguish two sets of observations with identical counts](../assets/figures/ch06_fig16_read_ends_v2.png)

**Figure 6-16. Read position can distinguish two sets of observations with identical counts.** Each stack contains four T and three C observations in this example. The vertical line marks the same genomic position in each stack. In the first stack the alternate observations lie near read ends. In the second they lie near the middle. Read lengths and offsets show possible placements.

A rank-sum comparison pools two sets of observations, orders them, and adds the ranks assigned to one group. If the group labels satisfy **exchangeability** under the null hypothesis, each group should receive its share of low and high ranks. A standardized negative value under the alternate-minus-reference convention indicates lower alternate ranks. If one group has no informative reads, the comparison can be undefined. A missing rank statistic supplies no evidence of equal distributions.

### A Small Rank-Sum Calculation

Replacing raw quality scores with their ordered ranks (1 through 5) tests whether one allele's reads systematically sit near the low end of the scale without assuming a bell-shaped distribution. Suppose two alternate-supporting reads have mapping qualities 10 and 20, while three reference-supporting reads have values 30, 40 and 50. The alternate values occupy ranks 1 and 2 among the five observations, so their rank sum is 3. Under random assignment of the two labels, each rank has probability 2/5 of receiving an alternate label. The expected sum is (2/5)(1 + 2 + 3 + 4 + 5) = 6.

There are ten equally likely ways to choose two ranks. Only one pair has sum 3 and one pair has the symmetric extreme of 9. An exact two-sided comparison based on distance from 6 gives 2/10 = 0.2. Both alternate reads have lower mapping quality than every reference read, yet only five observations are available. A standardized statistic reported by a caller can differ from this exact calculation, particularly with tied ranks or a small sample (**Figure 6-17**).

![The ten possible pairs of alternate ranks](../assets/figures/ch06_fig17_rank_pairs_v2.png)

**Figure 6-17. The ten possible pairs of alternate ranks.** The five mapping qualities give the ordered ranks on the left. Here C marks an alternate read and T a reference read. Each point on the right represents a pair of those ranks. Only the pairs (1, 2) and (4, 5) lie three units from the expected sum of six.

<iframe src="../assets/animations/ch06-rank-walk.html" title="Enumerating all ten pairs of alternate ranks" loading="lazy" style="display:block;width:100%;height:440px;margin:1.5em 0 1em;border:0">

![Enumerating all ten pairs of alternate ranks](../assets/animations/ch06-rank-walk.png)

</iframe>

Each pair maps to its rank sum on the horizontal axis. Different pairs can reach the same sum, so each assignment contributes a separate point.

Depth asks how much evidence accumulated. The rank comparison asks whether evidence for different alleles came from systematically different kinds of reads. Increasing depth can make a persistent technical difference more evident.

### Quality Relative to Depth

A site with unusually many reads can accumulate substantial nominal evidence from a systematic error. Quality by depth (QD) scales variant confidence by a caller-defined measure of contributing depth. In a multisample [GATK record](https://gatk.broadinstitute.org/hc/en-us/articles/360035531692-VCF-Variant-Call-Format), the relevant denominator can be restricted to samples with nonreference genotype calls. Dividing QUAL by the total INFO depth across all reference and alternate samples need not reproduce QD.

For the two samples with depths 10 and 36, only the first has a nonreference call. If the caller supplied QUAL and counted all ten reads from that sample, QD would equal QUAL/10. The missing QUAL in **Figure 6-2** prevents a numerical calculation. Using QUAL/46 would include 36 reads from the sample called 0/0.

---

## How a Family Changes the Interpretation of a Call

The same ambiguous reads in a child can lead to different conclusions depending on the genotypes of the parents. Inheritance supplies information beyond the sequence of the child (**Figure 6-18**).

![A missing parental call changes the interpretation of a trio](../assets/figures/ch06_fig18_trio_calls_v2.png)

**Figure 6-18. A missing parental call changes the interpretation of a trio.** The two upper circles represent the parents. The child has the same heterozygous call throughout. One carrier parent permits ordinary transmission. Two reference calls suggest a possible new mutation. Withholding a weak reference call leaves transmission unresolved.

Consider the middle trio. How much evidence supports each parental reference call?

### A Candidate New Mutation

A child has a high-quality heterozygous call. One parent has 30 reference reads and the other has one. A genotype table might list both parents as 0/0. Under equal sampling the probability that a heterozygous parent produces only reference reads in n independent draws is (1/2)ⁿ. It is 0.5 at depth one and 1/1,073,741,824 at depth thirty. The two parental calls therefore supply very different evidence for an apparent *de novo* event (**Figure 6-19**).

![A heterozygous parent can appear to carry only T](../assets/figures/ch06_fig19_parental_depth_v2.png)

**Figure 6-19. A heterozygous parent can appear to carry only T.** Each independent read halves the probability that every observation so far is T. On the left, the curve soon looks flat. The logarithmic scale on the right shows the continued decrease to less than one in a billion at depth thirty.

A family-based study evaluated depth, genotype quality, allele balance and population frequency against the number of candidate variants retained. Additional restrictions on rarity and predicted impact reduced the most common candidate count from three to one per exome trio in that analysis ([Pedersen et al. 2021, npj Genomic Medicine](https://doi.org/10.1038/s41525-021-00227-3)). The number of surviving candidates measures the burden of follow-up. It does not measure how many true events were lost.

In the exome comparison, a genotype quality of at least 20 and a heterozygote allele balance between 0.2 and 0.8 retained 98.6% of the presumed transmissions. The investigators observed a similar trade-off in 36 additional exome trios. That 98.6% measures how often the filters preserved apparent transmissions, a proxy for inherited variants. A correctly called new mutation in a child of two homozygous reference parents would enter the other group. Estimating how many new mutations a filter misses would require a separate set of independently established events.

### A Missing Call Is an Unresolved Question

A stringent filter can remove an unreliable genotype while leaving other samples intact. It can also reduce the denominator of a frequency estimate and change which families are informative. If uncertainty is concentrated in one sequencing batch or one allele, those losses can bias a comparison. In this family, withholding the second parent’s call reduces the number of called parental chromosome copies from four to two. The child still carries C. With only one read from the second parent, we cannot tell whether that parent also carries C.
