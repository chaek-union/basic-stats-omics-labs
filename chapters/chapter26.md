# Chapter 26. Copy Number Signatures and Whole-Genome Doubling in Cancer

A chromosome segment has two copies in a tumor. In one possible history, the cell has retained one copy of each parental chromosome. In another, the cell lost one parental copy and then duplicated its entire genome. Both histories end with two copies of the segment. Only the first retains both parental alleles (**Figure 26-1**).

![A common AB ancestor gives rise to AB or AA.](../assets/figures/ch26_fig01_origins_v2.png)

**Figure 26-1. Two histories end with two copies.** The upper lineage retains both parental intervals. In the lower lineage, loss of B leaves only A available for duplication.

A record of DNA dosage can therefore conceal an important part of a tumor's history. Recovering that history requires measurements of allele balance, a model of the cells mixed into the specimen and a comparison with the rest of the genome. A change that appears ordinary on one chromosome can provide strong evidence of an earlier loss when viewed across all chromosomes.

---

## What Changes When We Count Intervals?

In mutational signature analysis, a mutation is a change in a sequence. One entry of a catalog might count the number of cytosines replaced by thymine in a particular context. A copy number measurement asks how much DNA from an interval is represented in a specimen. Neither a gain nor a loss needs to alter the letters in the copies that remain.

Begin with one interval from each parent. Call these parental intervals A and B. Copy the A interval without changing its sequence. B is still present once but now accounts for only one third of the DNA at this interval.

### Two Chromosome Copies and Many Sequencing Reads

Here A and G denote DNA bases. Imagine an inherited site where one chromosome carries A and the other carries G. A normal cell of this individual has two copies of the interval but only one copy of the G allele. A tissue specimen contains DNA from many cells. The sequencing instrument examines fragments drawn from this pool. Thirty fragments overlapping the site provide thirty observations of the pool. They do not imply thirty chromosome copies in any one cell.

If every tumor cell gains a second copy of the A-bearing chromosome, the interval now contains three copies per tumor cell. Under unbiased sampling of pure tumor material about one third of informative reads will carry G. Doubling both original chromosomes instead gives four copies with two G copies. The fraction returns to one half. Increasing the quantity of DNA and changing the ratio of parental copies are distinct events (**Figure 26-2**).

![AG, AAG and AAGG give 15, 10 and 15 expected G reads out of 30.](../assets/figures/ch26_fig02_reads_v3.png)

**Figure 26-2. Thirty fragments can come from different numbers of copies.** (a) Each colored track represents one chromosome copy in a cell (AG, AAG and AAGG). (b) Stacked horizontal bars show the expected composition out of 30 sampled reads on a shared axis (15 A, 15 G for both AG and AAGG, versus 20 A, 10 G for AAG). Random samples vary around these expected counts.

### Measuring Depth Against a Reference

Consider equal-sized windows along a chromosome. For each window count the fragments assigned to the tumor and matched normal libraries. Suppose the tumor has 30 million usable fragments and the normal has 20 million. A window with 150 tumor fragments and 100 normal fragments has the same relative representation in each. The raw count ratio is 150/100 = 1.5. Each library contributes five fragments per million, since 150/30 = 100/20 = 5. The normalized ratio is 5/5 = 1.

If another window has 225 tumor fragments and 100 normal fragments, its normalized ratio is (225/30)/(100/20) = 7.5/5 = 1.5. Analysts usually convert a depth ratio to its base-two logarithm (the log₂ ratio) so that gains and losses sit symmetrically around zero: equal dosage gives log₂(1) = 0, doubling gives log₂(2) = +1, and halving gives log₂(0.5) = −1, rather than compressing every loss into the narrow interval between 0 and 1 while stretching gains from 1 to infinity. Here the normalized ratio 1.5 gives a log₂ ratio of about 0.585. The normal reference can help control for local properties such as the fraction of fragments that map uniquely. When very few normal fragments map to a region, the denominator itself becomes noisy. Combining neighboring measurements reduces random fluctuations at the cost of resolving short events less precisely (**Figure 26-3**).

![Two paired count comparisons become one tie and one difference after normalization.](../assets/figures/ch26_fig03_libraries_v2.png)

**Figure 26-3. Library size explains part of the difference in depth.** (a) The tumor library contributes more fragments to both windows. (b) After division by library size, the two marks coincide in the first window. The second window retains an excess.

A log₂ ratio of zero means equal relative representation under the chosen normalization. To translate that value into an absolute copy count we must also know the tumor's genome-wide dosage and the contribution of normal cells.

---

## From Chromosome Counts to Allele-Specific Segments

A chromosome count can reveal an extra chromosome. A sequence measurement can sometimes reveal which parental copy was gained and how far the gain extends.

At a heterozygous site in the matched normal specimen, call the parental alleles A and B. An extra copy changes the tumor dosage to three. A B fraction near one third supports gain of A under pure, unbiased sampling.

### What Is Being Counted?

A **copy number variant** (CNV) is a region whose copy number differs relative to a reference. In cancer, the term **somatic copy number alteration** (CNA) emphasizes that a change arose in a cell lineage during life. A matched normal sample helps separate inherited differences from tumor-associated alterations. A focal amplification can affect a small region containing a growth-promoting gene. A chromosome segregation error can alter the dosage of hundreds of genes together (**Figure 26-4**).

![Two copy profiles rise from two to three over different spans.](../assets/figures/ch26_fig04_extent_v3.png)

**Figure 26-4. A gain can cover part or all of a chromosome.** Both panels share a chromosome-position axis and a diploid baseline at two copies. (a) A focal gain creates two internal boundaries where copy number jumps from two to three and back. (b) A whole-chromosome gain elevates the entire chromosome to three copies with no internal boundaries.

Microscopy made it possible to recognize abnormal chromosome numbers and large rearrangements. Arrays of probes distributed across the genome brought smaller dosage changes into view. At inherited heterozygous sites, arrays and sequencing also distinguish the two alleles. The combination reveals events that leave total DNA abundance unchanged.

### The Two Numbers Behind a Segment

A segment with two copies of one parental allele and one copy of the other has three copies in total. The **major copy number** is the larger count and the **minor copy number** is the smaller. These labels describe abundance. The major copy in a neighboring segment can come from the other parent. For example, AAB and ABB both have major count two and minor count one. The expected B fractions in pure tumor DNA are 1/3 and 2/3, respectively (**Figure 26-5**).

![AAB and ABB have opposite major alleles and B fractions of one third and two thirds.](../assets/figures/ch26_fig05_alleles_v2.png)

**Figure 26-5. The identity of the major allele can switch.** (a) A and B keep their parental labels. Both gains produce the same major and minor counts. (b) In a pure sample the B fraction falls below one half after a gain of A and rises above it after a gain of B.

**Loss of heterozygosity** (LOH) occurs when a tumor lineage loses one of the two distinguishable alleles at positions that were heterozygous in the normal tissue. At total copy number two, a state of (2, 0) represents copy-neutral LOH relative to a diploid baseline. The remaining allele is present twice. If that allele contains an inactivating mutation in a tumor suppressor, both remaining copies may carry the mutation.

**Table 26-1** shows how the distinction survives even when the total doubles. In this table A and B denote parental identities, so their order stays fixed through each history.

**Table 26-1. Parental copy counts distinguish states with identical total dosage.**

| State | A copies | B copies | Total | B fraction in pure tumor |
|---|---:|---:|---:|---:|
| Balanced diploid | 1 | 1 | 2 | 1/2 |
| Loss of B | 1 | 0 | 1 | 0 |
| Loss of B followed by duplication | 2 | 0 | 2 | 0 |
| Gain of A | 2 | 1 | 3 | 1/3 |
| Balanced doubling | 2 | 2 | 4 | 1/2 |
| Unequal gain | 3 | 1 | 4 | 1/4 |

### Where a Segment Begins and Ends

A **segment** is a contiguous interval modeled as having a common copy state. Read depth fluctuates even when the underlying copy number is constant, because sequence composition, alignment ambiguity and random sampling all add measurement noise. If an algorithm scored segmentations solely by how closely the fitted flat lines match the individual windows, placing a boundary between every pair of windows would give zero error while mistaking random noise for biology. A **change-point** model therefore adds a penalty, an entry fee charged for each new boundary, so a split is accepted only when the reduction in squared error exceeds that fee.

Suppose four consecutive windows have normalized measurements 1.0, 1.2, 2.0 and 2.2. A single mean of 1.6 leaves residuals of −0.6, −0.4, +0.4 and +0.6, giving a sum of squared errors of 1.04. Splitting after the second window gives fitted means of 1.1 and 2.1, shrinking every residual to ±0.1 and lowering the total squared error to 0.04, an improvement of 1.00. With a penalty of 0.2 per boundary, the split costs 0.04 + 0.2 = 0.24, well below 1.04, so the algorithm keeps the boundary. At a penalty of 1.2 the split cost rises to 1.24, exceeding 1.04, so the single unbroken segment wins. This simple model shows how a statistical choice can change the number and lengths of the segments later counted as biological evidence.

<iframe src="../assets/animations/ch26-moving-cut.html" title="Moving a boundary through four genomic windows" loading="lazy" style="display:block;width:100%;height:450px;margin:1.5em 0 1em;border:0">

![Moving a boundary through four genomic windows](../assets/animations/ch26-moving-cut.png)

</iframe>

The vertical bars mark the residuals between the four observations and the fitted segment means. As the penalty rises, the lowest penalized split cost approaches and then surpasses the unsplit cost of 1.04. The fitted line returns to the four-window mean of 1.6 once splitting costs more than keeping one segment.

### Choosing a Boundary by Comparing All Possible Splits

For four windows there are three places to put a single boundary. A cut immediately after 1.0 leaves the other three values with mean 1.8. Their deviations are −0.6, 0.2 and 0.4, giving total squared error 0.56. A cut before 2.2 also costs 0.56. The middle cut costs 0.04. The best location has emerged by comparing alternative predictions for the same windows (**Figure 26-6**).

![A cut between windows 2 and 3 reduces total squared error from 1.04 to 0.04.](../assets/figures/ch26_fig06_splits_v3.png)

**Figure 26-6. The middle boundary gives the smallest error.** (a) The dashed line marks the single-segment mean (1.6), while the two fitted segment means (1.1 and 2.1) leave four residuals of magnitude 0.1 (sum of squared errors 0.04). (b) Unpenalized stems compare total squared error across the three candidate cuts (0.56, 0.04 and 0.56) against the unsplit dashed line (1.04); on the winning cut after window 2, adding a 0.2 penalty gives 0.24 (keeping the split) whereas adding a 1.2 penalty gives 1.24 (favoring one segment).

Why can one boundary explain so much variation? Writing each window's difference from the four-window mean as its residual from its own segment mean plus the shift between that segment mean and the four-window mean separates within-segment noise from between-segment jump. Squaring and summing makes the cross terms vanish because residuals around each segment mean sum to zero. The improvement equals the sum of segment sizes times squared displacements of their means. Here it is 2 × 0.5² + 2 × 0.5² = 1.

When a chromosome has thousands of windows rather than four, checking every possible set of boundaries one by one would require an astronomically large number of combinations. Instead, segmentation algorithms solve the chromosome from left to right and save the cheapest total cost already found for each shorter prefix, so earlier work is never repeated. Formally, let C(i, j) be the best constant-mean squared error for windows i through j, and let F(i) be the stored minimum penalized cost for the prefix ending at i. If the final segment starts just after i, the cost for the first j windows is F(i) + C(i + 1, j) + λ, where λ pays for the new boundary. Comparing all choices of i with the unbroken cost C(1, j) and saving the smallest value as F(j) guarantees the exact global optimum without testing every combination from scratch. This reuse of saved subproblem solutions is **dynamic programming**. The example assumes a common noise scale across windows, whereas real genomic windows can differ in reliability.

One way to test the choice of penalty is to measure the same tumors twice. A pan-cancer evaluation compared profiles from single nucleotide polymorphism arrays with exome data for 282 samples and with whole-genome data for 512 samples ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)). The investigators varied the penalty used to segment the sequencing data and compared both the profiles and the signatures across platforms. Because the patients stayed the same within each comparison, a shift in the inferred signature could arise directly from how the measurements were made and segmented. The preferred penalty depends on the scoring scale used by the algorithm.

---

## Inferring Absolute Copies From Relative Measurements

A sequencer samples DNA molecules from the entire specimen. To turn a relative measurement into a number of copies per cancer cell, we need a scale and a model of the mixture of cells.

A useful first question is whether a cell that contributes twice as much DNA should have twice the weight. The answer depends on whether we are counting cells or sampling molecules.

### A Mixture of Tumor and Normal Cells

**Tumor purity** ρ is the proportion of cells in the specimen that belong to the tumor in a simple two-population model. Suppose all tumor cells carry C copies of a segment, including b copies of the B allele. Each normal cell is diploid with one B copy. Across the mixture the expected total per cell is ρC + 2(1 − ρ). The expected B count is ρb + (1 − ρ).

The **B-allele frequency** (BAF) at an informative heterozygous site is the fraction of measured alleles assigned to B. With unbiased sampling, its expected value is the mixed B count divided by the mixed total. In symbols, E(BAF) = [ρb + (1 − ρ)] / [ρC + 2(1 − ρ)]. A tumor with complete loss of B can therefore show an appreciable B fraction in a tissue specimen.

Consider the (2, 0) state at 60% purity. The mixed total is 0.6 × 2 + 0.4 × 2 = 2. The B count is 0.4, so the expected BAF is 0.2. For a (1, 0) deletion at the same purity the mixed total is 1.4, giving a BAF of 0.4/1.4 ≈ 0.286. The deletion retains a larger fraction of B reads in the mixture even though both tumor states have lost every B copy. The denominator accounts for the difference (**Figure 26-7**).

![At every purity between zero and one, the B fraction is lower for AA than for a deletion retaining one A. The curves meet at both ends.](../assets/figures/ch26_fig07_mixture_v3.png)

**Figure 26-7. Normal cells supply every B copy in both mixtures.** The solid curve and sky circle track a single-copy deletion A (1, 0), while the dashed curve and amber diamond track two-copy LOH AA (2, 0). At 60% purity the vertical dotted guide separates their expected B fractions into 0.286 (2/7) and 0.20 because the two tumor states contribute different numbers of A copies to the denominator.

### Evaluating the Mixture With Actual Cell Counts

One hundred cells at 60% purity contain 60 tumor cells and 40 normal cells. If the tumor state is (2, 0), the tumor contributes 120 copies of A and none of B. Normal cells contribute 40 copies of each. The B fraction is 40/(120 + 80) = 0.2. If the tumor state is (1, 0), the same 40 B copies sit among 140 total copies. That is why a deletion can yield a higher measured B fraction than copy-neutral loss of heterozygosity.

A tempting shortcut is to average the two cell populations' allele fractions with weights 0.6 and 0.4. For the deletion this gives 0.6 × 0 + 0.4 × 0.5 = 0.2. It fails because a normal cell contributes twice as many copies of the interval as a tumor cell. Sequencing samples DNA molecules. To calculate their proportions we must first count the molecules supplied by each population.

<iframe src="../assets/animations/ch26-purity-copies.html" title="Counting B copies in a mixture of tumor and normal cells" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Counting B copies in a mixture of tumor and normal cells](../assets/animations/ch26-purity-copies.png)

</iframe>

In both specimens the forty normal cells provide the same forty B copies. The tumor contribution to the denominator changes. Deleting one copy per tumor cell raises the measured B fraction even though no tumor cell carries B.

### Why Sequencing Depth Can Miss a Doubling

If an entire genome doubles, a segment doubles along with it. In a sequencing library with a fixed number of reads, the segment can occupy exactly the same fraction of the library as before. At balanced sites the allele fraction also remains one half. Thus a fully balanced diploid genome and a fully balanced tetraploid genome can be indistinguishable from normalized depth and allele ratios alone.

In cancer genomics, a tumor's average ploidy ψ is the mean number of chromosome copies per tumor cell across the whole genome (2 for a diploid genome and 4 for an intact tetraploid genome). If library depth is normalized to the genome-wide average, an idealized relative depth for the segment is

R = [ρC + 2(1 − ρ)] / [ρψ + 2(1 − ρ)].

For a pure tumor with ψ = 4, a segment with two copies gives R = 0.5. Relative to that genome it is depleted, even though its absolute dosage equals the diploid baseline. Fitting purity, ploidy and integer copy numbers jointly can reveal competing solutions. A DNA-content measurement supplies independent information when the sequence data cannot distinguish them (**Figure 26-8**).

![Doubling the segment together with the genome moves a point along the diagonal. Local loss moves it below the diagonal.](../assets/figures/ch26_fig08_depth_v2.png)

**Figure 26-8. Balanced doubling leaves normalized depth unchanged.** Each point represents a pure tumor. The diagonal connects states whose local copy number equals the genome average. A segment with two copies falls below that line in a tetraploid genome.

### What a Likelihood Contributes

If n informative reads cover a heterozygous site and the predicted B fraction is q, a binomial model assigns an expected B count nq and variance nq(1 − q). With 100 reads and q = 0.2 the expected count is 20 and its standard deviation is 4. Twenty B reads strongly favor a fraction near 0.2 over 0.5. With five reads and one B observation, the observed fraction is also 0.2 but the evidence is much weaker.

A segment combines information from many sites and windows. Systematic mapping bias or a mixture of tumor subclones can generate more variation than the binomial model predicts. A model that allows this extra variability gives less weight to isolated deviations. A fractional estimated copy number can reflect a mixture of integer states in different cells.

### Quantifying Evidence for Two Copy States

To quantify how much better one biological hypothesis explains the same sequencing reads than a rival hypothesis, analysts take the natural logarithm of the ratio of their two likelihoods, called the log likelihood ratio. A value of zero means the reads support both models equally, positive values favor the numerator model, and each additional independent read simply adds its own log contribution rather than multiplying tiny probabilities together. For 20 B reads among 100, comparing a balanced model with q = 0.5 against a loss model with q = 0.2 cancels the shared number of read orderings and gives

20 log(0.2/0.5) + 80 log(0.8/0.5) ≈ 19.27.

With one B read among five the log ratio is about 0.96. The observed fraction stayed the same but the evidence fell twentyfold on the log scale. Comparing q = 0.2 with q = 2/7, the alternative deletion model, gives a log ratio of only about 1.93 even with 100 reads. Strong evidence against balance can coexist with substantial uncertainty about which loss occurred (**Figure 26-9**).

![The peak narrows at 100 reads, but two loss models remain much closer than loss and balance.](../assets/figures/ch26_fig09_likelihood_v2.png)

**Figure 26-9. Read depth changes the strength of the evidence.** (a) Each likelihood is divided by its own maximum. Both peak at 0.2. (b) Holding the observed fraction at 0.2, each additional group of five reads adds more evidence against balance than against the deletion model.

The example assumes the B allele is consistently identified. Across sites the reference allele can lie on either parental chromosome. Taking the smaller observed fraction at each site, known as folding the allele frequency via min(f, 1 − f), avoids requiring parental labels but introduces a systematic downward bias. Even when a site is genuinely balanced at 0.5, random sampling fluctuations above 0.5 are reflected below 0.5 instead of averaging out with downward fluctuations, pulling the mean below one half. A fit to folded data should account for this transformation.

<iframe src="../assets/animations/ch26-folded-reads.html" title="Folding five balanced reads at one half" loading="lazy" style="display:block;width:100%;height:450px;margin:1.5em 0 1em;border:0">

![Folding five balanced reads at one half](../assets/animations/ch26-folded-reads.png)

</iframe>

With q = 0.5, the 32 ordered sequences of five independent reads are equally likely. Letting f denote the observed B fraction, replacing f with min(f, 1 − f) combines opposite counts. Of the 32 sequences, 2 give a smaller fraction of 0, 10 give 0.2 and 20 give 0.4. Their mean is (10 × 0.2 + 20 × 0.4)/32 = 0.3125. A sequence with four B reads contributes 0.8 to the unfolded B fraction but only 0.2 to the folded fraction.

### Fitting Purity and Ploidy Together

Suppose the observed B fraction is exactly 0.2. In a (2, 0) segment its expectation is (1 − ρ)/2, giving ρ = 0.6. In a (1, 0) segment the expectation is (1 − ρ)/(2 − ρ). Equating this expression to 0.2 gives ρ = 0.75. Two different combinations of copy state and purity explain the same allele measurement exactly.

Suppose independent evidence puts ψ at two. The first solution predicts R = 2/2 = 1. The deletion predicts R = [0.75 × 1 + 0.25 × 2]/2 = 0.625. A measured depth close to one would favor the first solution (**Figure 26-10**).

![Two candidate mixtures agree on B fraction and differ in relative depth.](../assets/figures/ch26_fig10_joint_v3.png)

**Figure 26-10. Depth can separate two solutions with the same B fraction.** (a) The horizontal dotted line at observed BAF = 0.20 intersects the AA (2, 0) curve at purity 0.60 (amber diamond) and the A (1, 0) deletion curve at purity 0.75 (sky circle), showing that BAF alone cannot separate them. (b) Assuming a mean tumor ploidy of ψ = 2, the two solutions predict distinct relative depths (R = 1.00 versus R = 0.625), allowing read depth to distinguish them under that assumption.

In an idealized clonal analysis one can compare candidate values of purity and average ploidy across the whole specimen. At each candidate pair, predict relative depth and allele fractions for possible integer copy states. For each segment, assess the agreement between observations and those predictions. A candidate that explains one interval beautifully can fit the other chromosomes poorly because a common purity and a coherent genome-wide average must explain them together.

If two solutions continue to fit, a sharper numerical optimizer will not create missing information. An independent measurement of DNA content or a credible external estimate of tumor fraction can help distinguish the solutions. Retaining both possibilities reveals which signature assignments depend on this choice.

---

## Whole-Genome Doubling as an Evolutionary Event

A single division error can change the baseline against which every later gain and loss must be read. Subsequent losses can obscure the original doubling.

Consider three copies of a segment, two from A and one from B. A diploid ancestor could have gained A. A tetraploid ancestor could have lost B. The rest of the genome helps distinguish these histories (**Figure 26-11**).

![AAB is reachable from AB and from AABB.](../assets/figures/ch26_fig11_baseline_v2.png)

**Figure 26-11. Three copies can follow a gain or a loss.** The upper path gains an A copy from a diploid state. The lower path loses one B after doubling. Both end with two copies of A and one of B.

### From a Diploid Cell to a Tetraploid Lineage

**Whole-genome doubling** (WGD) duplicates the chromosome complement of a cell. A failure to complete cell division after DNA replication is one route to a lineage with twice the original complement. Ordinary DNA replication followed by successful division returns daughter cells to their original ploidy. A doubling event becomes visible in tumor evolution when the extra copies persist in descendants.

A diploid region (1, 1) becomes (2, 2). A deletion that preceded doubling turns (1, 0) into (2, 0). A cell that subsequently loses one of four copies can end at (2, 1). Successive chromosome gains and losses produce **aneuploidy**, an imbalance in chromosome number. A descendant of a genome-doubled cell may have an average ploidy far below four.

<iframe src="../assets/animations/ch26-copy-history.html" title="Allelic copies after loss and whole-genome doubling" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Allelic copies after loss and whole-genome doubling](../assets/animations/ch26-copy-history.png)

</iframe>

Both histories begin with one copy of each parental allele. Doubling a chromosome that has already lost its partner produces two copies of the surviving allele. A single loss after doubling leaves both parental alleles represented.

### A Genome-Wide Criterion

In an advanced cancer cohort, investigators measured the fraction of the autosomal genome with major copy number at least two. The distribution had two broad modes. They used a cutoff of one half and found evidence of WGD in 28.2% of the cohort ([Bielski et al. 2018, Nature Genetics](https://doi.org/10.1038/s41588-018-0165-1)). The criterion counts genomic length. A long segment contributes more than a tiny amplification.

A tumor exactly at the cutoff illustrates why a precise decision rule matters. The Results include one half, while the Methods specify more than one half. The two descriptions agree for every fraction except 0.50. A reproducible analysis should state which comparison it uses and apply it before rounding.

For example, suppose the major count is at least two in one segment of length 60 Mb and below two in four segments of 10 Mb each. The qualifying fraction is 60/100 = 0.60 whereas the fraction by count is 1/5 = 0.20. Replacing length with the number of segments would reverse the classification (**Figure 26-12**).

![The qualifying segment spans 60 percent of the genome but represents 20 percent of the segments.](../assets/figures/ch26_fig12_length_v2.png)

**Figure 26-12. The longest segment changes the majority.** The upper scale weights the five intervals by length. The lower scale gives each one equal weight. Only the amber segment has a major copy number of at least two. The dashed midpoint separates the two decisions.

Independent gains can mimic the pattern. The investigators evaluated this alternative by constructing simulated genomes from sampled chromosomes. They also compared targeted sequencing with matched exome data and obtained concordant classifications in 147 of 149 cases. Concordance tests the reproducibility of inference across assays. It cannot directly observe the division in which doubling occurred.

### The Order of Loss and Gain

Regions with only one surviving allele expose the remaining copy to the consequences of an additional damaging alteration. Doubling can supply a second copy of that surviving allele. In lung cancers, simulations and genomic comparisons supported the hypothesis that doubling can buffer some of the costs of subsequent deleterious changes in regions of LOH ([López et al. 2020, Nature Genetics](https://doi.org/10.1038/s41588-020-0584-7)). This possible advantage depends on which alterations occurred first. Duplicating an already inactivated copy cannot restore the missing function (**Figure 26-13**).

![The same lesion appears on both copies or just one depending on when it arose.](../assets/figures/ch26_fig13_damage_v3.png)

**Figure 26-13. Timing determines whether a functional copy survives.** Each cross marks an inactive copy of A. (a) When the lesion arises before doubling, both descendant copies inherit the inactivation. (b) When doubling occurs first and the lesion arises later on one copy, the second copy retains intact function.

---

## Building a Copy Number Signature

How can two tumors share a history of chromosomal instability when the affected chromosomes differ? One comparison describes each segment by its state and length, then counts segments of each kind.

A single 60 Mb segment can dominate the length calculation above. In a catalog it contributes one entry, just as a 10 Mb segment does.

### How Three Measurements Produce 48 Channels

A **copy number signature** describes the relative occurrence of different kinds of segments across a genome. A pan-cancer study summarized 9,873 tumors across 33 cancer types using total copy number, allelic state and segment length ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)). **Table 26-2** shows how the possible combinations yield 48 channels.

**Table 26-2. Allelic state restricts which total copy numbers are possible.**

| Segment state | Allowed total copy groups | Length groups | Channels |
|---|---|---:|---:|
| Homozygous deletion | 0 | 3 | 3 |
| LOH with copies remaining | 1, 2, 3–4, 5–8, 9 or more | 5 | 25 |
| Both alleles present | 2, 3–4, 5–8, 9 or more | 5 | 20 |

The three rows contribute 3 + 5 × 5 + 4 × 5 = 48 channels. The five length groups are separated at 100 kb, 1 Mb, 10 Mb and 40 Mb. Homozygous deletions use only the first two boundaries. A 12 Mb segment with counts (2, 0) contributes once to the LOH group with total two and length between 10 and 40 Mb. A 12 Mb segment with counts (1, 1) enters the corresponding heterozygous group. A 12 Mb segment and a 35 Mb segment in the same group each contribute one event. The statistic has changed from the length-weighted WGD criterion to a count of segments (**Figure 26-14**).

![Three deletion channels, 25 LOH channels and 20 channels retaining both alleles.](../assets/figures/ch26_fig14_channels_v3.png)

**Figure 26-14. Allele retention determines the available channels.** Each rectangular tile represents one channel across the three allelic-state blocks (3 homozygous deletion channels, 25 amber LOH channels and 20 sky both-retained channels, totaling 48). Dark outer frames highlight the two destinations of a 12 Mb segment with total copy number two: LOH (2, 0) and both retained (1, 1). For homozygous deletions the third length tile covers all lengths beyond 1 Mb.

### From Repeated Patterns to a Reference

Each tumor supplies 48 nonnegative counts. A matrix of many such profiles can be approximated by multiplying a matrix of shared segment distributions by a matrix of tumor-specific weights. In nonnegative matrix factorization, each weight adds a component's expected counts. A component rich in short high-copy segments can help reconstruct focal amplifications. A component rich in chromosome-scale allelic loss describes a different pattern of instability.

The study used repeated factorizations with Poisson resampling. Under this scheme an observed channel count serves as the mean for a new random count whose variance equals that mean, so its standard deviation equals the square root of the count. Because the square root grows much more slowly than the count itself, rare channels swing much more sharply in relative terms than abundant ones. A channel with count four has a resampling standard deviation of two, whereas one with count 100 has a standard deviation of ten; their relative standard deviations are 2/4 = 50% and 10/100 = 10%, respectively. This checks sensitivity to count variation but does not reproduce errors in the original placement of boundaries (**Figure 26-15**).

![Probability masses for counts with means four and 100 and their relative spread.](../assets/figures/ch26_fig15_poisson_v2.png)

**Figure 26-15. Poisson variation depends on the scale of the count.** (a, b) Each point gives the probability of one resampled count. The horizontal scale changes between the two distributions. (c) The standard deviation as a fraction of the mean falls from 50% at four to 10% at 100.

The final reference contained 21 pan-cancer signatures. During curation the investigators found components attributable to excessive segmentation and others that could be approximated by combinations of existing components. A recurrent artifact can survive repeated optimization because the same processing error recurs in many specimens.

### Why Doubling Can Replace a Signature

CN1 is enriched in long heterozygous segments with two copies. CN2 is enriched in long heterozygous segments with three or four copies. If a genome consisting mainly of (1, 1) segments doubles, the same intervals become (2, 2). Consider a 12 Mb interval that retains both alleles. Its length group stays fixed as its total changes from two to four. The original intervals leave their old channels and enter new ones. The CN1 pattern can disappear as CN2 emerges (**Figure 26-16**).

![The same interval moves from a channel enriched in CN1 to one enriched in CN2.](../assets/figures/ch26_fig16_rebin_v3.png)

**Figure 26-16. Doubling moves a segment between channels.** (a) The endpoints of the 12 Mb interval stay fixed as both parental copies double from AB to AABB. (b) In the matching both-retained channel tile grid, the highlighted 10–40 Mb tile shifts vertically from 2 copies (CN1-enriched) to 3–4 copies (CN2-enriched). Each genome contributes one segment.

An additive factorization describes the present distribution of segments. The biological events that made those segments need not be additive. The study investigated such transitions with simulated doubling and experimental comparisons of cells separated by DNA content. CN2 can support a doubling hypothesis, but its fitted weight is not the number of doublings a cell has experienced.

These comparisons address different questions. Doubling every allele count in a computer model holds the segment boundaries fixed. It asks how much of a change in the signature can follow from doubling alone. Separating cells from a sarcoma by DNA content gives a second test in cells that may also have acquired gains and losses. Agreement between the tests supports a proposed transition. A difference would prompt a search for changes beyond simple doubling ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)).

---

## Dating a Gain With Mutations on the Duplicated Copy

A gain can leave a second record in the point mutations carried by the gained chromosome. A mutation already present on the copied stretch can be copied with it.

Suppose A and B each carry a mutation at a different site before a gain of A. Two of the three resulting copies carry the first mutation, but only B carries the second. A third mutation acquired on just one copy after the gain also appears once. The two single-copy counts give no indication of which mutation arose first (**Figure 26-17**).

![Three mutation sites on aligned copies show why a singleton need not be late.](../assets/figures/ch26_fig17_multiplicity_v3.png)

**Figure 26-17. An early mutation can remain on a single copy.** Each symbol marks a distinct mutated site labeled by its origin (Early on A, Early on B and Late on A). (a) Before the gain, Site 1 sits on A and Site 2 sits on B (copies 1, 1, 0). (b) After gaining a second A copy, Site 1 doubles to two copies while the older mutation on B (Site 2) and the newer mutation on one A copy (Site 3) both appear once (copies 2, 1, 1).

### Multiplicity and the Fraction of Variant Reads

A somatic mutation initially occurs on one copy. If that copy doubles, two copies can carry the mutation. The **mutation multiplicity** is the number of mutated copies per cancer cell carrying the event. For a clonal mutation absent from normal cells and present in m copies in every tumor cell, the expected variant allele fraction is ρm / [ρC + 2(1 − ρ)].

In a pure, balanced four-copy segment, a mutation carried on two copies has expected fraction 0.5. A mutation on one has expected fraction 0.25. At 60% purity the mixed total is 0.6 × 4 + 0.4 × 2 = 3.2. The corresponding fractions become 1.2/3.2 = 0.375 and 0.6/3.2 = 0.1875. An observed fraction near one quarter can therefore reflect more than one history if purity, local copy number or the fraction of cells carrying the event is uncertain (**Figure 26-18**).

![Variant fractions of 0.1875 and 0.375 rise to 0.25 and 0.5 as purity increases.](../assets/figures/ch26_fig18_dilution_v3.png)

**Figure 26-18. Normal DNA dilutes a clonal variant.** In the four-copy tumor segment, the dashed curve with amber diamonds (m = 2 of 4 copies) has twice the expected variant fraction of the solid curve with sky circles (m = 1 of 4 copies) at every positive purity. The marked points show the mixture at 60% purity (0.375 and 0.1875) and the pure tumor (0.50 and 0.25).

### A Clock With a Changing Number of Copies

Consider an idealized diploid lineage that doubles once and retains all four copies. Suppose mutations arise at the same rate per copy per unit time throughout the history. A clonal mutation acquired on either original copy before doubling appears twice in the final cell. A later mutation appears once. Count each distinct mutated position once when classifying the events by multiplicity.

Let t be the fraction of the history before doubling. The expected numbers of early and late mutations are proportional to 2t and 4(1 − t). If the observed fraction of duplicated events is f, then f estimates 2t/[2t + 4(1 − t)]. Solving gives t = 2f/(1 + f). Equal numbers of early and late events would suggest a doubling about two thirds of the way through this idealized history. Substituting f = 1/2 gives t = 1/1.5 = 2/3. The greater number of copies after doubling supplies more opportunities per unit time (**Figure 26-19**).

![Aligned lineages and cumulative mutation opportunities change slope at the same time.](../assets/figures/ch26_fig19_clock_v2.png)

**Figure 26-19. Equal mutation counts can span unequal times.** (a) Two parental copies give rise to four at the vertical guide. (b) With a constant rate per copy, expected cumulative mutations increase twice as fast after doubling. Half the expected events have accrued by two thirds of the elapsed time.

<iframe src="../assets/animations/ch26-copy-clock.html" title="Counting opportunities along chromosome lineages" loading="lazy" style="display:block;width:100%;height:450px;margin:1.5em 0 1em;border:0">

![Counting opportunities along chromosome lineages](../assets/animations/ch26-copy-clock.png)

</iframe>

Each tick spans one third of the history, and the number of copies crossing each span sets its contribution to copy time. Four copies in the final span contribute as much copy time as two copies across the first two spans together.

Subsequent losses can erase duplicated copies. Low tumor purity can make single-copy events difficult to detect. A late burst of mutation can produce many events in little calendar time. Each breaks a different step of the calculation. More elaborate timing models need to specify which copies could be observed in the final sample.

### Molecular Time and Calendar Time

A study reconstructing cancer histories across 2,658 donors compared duplicated and unduplicated mutations to place gains in **molecular time**, a timescale indexed by accumulated mutations ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A gain with few co-duplicated mutations may have occurred early. As **Figure 26-17** illustrates, a mutation on the homolog that escaped a local gain can remain single-copy even if it arose earlier. The model must account for which homologs could have been duplicated and for the different numbers of copies able to acquire mutations before and after a gain.

Changing mutation rates make a fraction of mutations different from a fraction of elapsed years. The two-copy region introduced at the outset illustrates the value of combining evidence. Depth estimates dosage, allelic imbalance reveals a missing parental contribution, the rest of the genome supplies the ploidy context, and mutation multiplicity helps order the events. Together they can distinguish histories that a total copy number of two leaves unresolved.
