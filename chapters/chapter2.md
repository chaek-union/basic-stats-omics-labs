# Chapter 2. Copy Number Signatures and Whole-Genome Doubling in Cancer

A chromosome segment has two copies in a tumor. In one possible history, the cell has retained one copy of each parental chromosome. In another, the cell lost one parental copy and then duplicated its entire genome. Both histories end with two copies of the segment. Only the first retains both parental alleles (Figure 2-1).

![Both parents → Only A retained](../assets/figures/ch02_fig01_passage_010.png)

**Figure 2-1. Two copies with different parental origins.** Each rod represents one copy of the same interval. Both states have total dosage two, but only the first retains B.

<iframe src="../assets/animations/ch02-010.html" title="Start with A and B → Loss of B → Genome doubling" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Start with A and B → Loss of B → Genome doubling](../assets/animations/ch02-010.png)

</iframe>

A record of DNA dosage can therefore conceal an important part of a tumor's history. Recovering that history requires measurements of allele balance, a model of the cells mixed into the specimen and a comparison with the rest of the genome. A change that appears ordinary on one chromosome can provide strong evidence of an earlier loss when viewed across all chromosomes.

---

## What Changes When We Count Intervals?

In Chapter 1 a mutation was a change in a sequence. One entry of a catalog might count the number of cytosines replaced by thymine in a particular context. A copy number measurement asks how much DNA from an interval is represented in a specimen. Neither a gain nor a loss needs to alter the letters in the copies that remain (Figure 2-2).

![Original sequence → One substitution → Gain of one interval](../assets/figures/ch02_fig02_passage_015.png)

**Figure 2-2. A change in sequence and a change in dosage.** A substitution changes a letter in one molecule. A gain can copy the entire interval without changing any of its letters.

<iframe src="../assets/animations/ch02-015.html" title="Two inherited copies → One more A → Share carried by B" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two inherited copies → One more A → Share carried by B](../assets/animations/ch02-015.png)

</iframe>

Begin with one interval from each parent. Copy the A interval without changing its sequence. B is still present once but now accounts for only one third of the DNA at this interval.

### Two Chromosome Copies and Many Sequencing Reads

Imagine an inherited site where one chromosome carries A and the other carries G. A normal cell of this individual has two copies of the interval but only one copy of the G allele. A tissue specimen contains DNA from many cells. The sequencing instrument examines fragments drawn from this pool. Thirty fragments overlapping the site provide thirty observations of the pool. They do not imply thirty chromosome copies in any one cell.

If every tumor cell gains a second copy of the A-bearing chromosome, the interval now contains three copies per tumor cell. Under unbiased sampling of pure tumor material about one third of informative reads will carry G. Doubling both original chromosomes instead gives four copies with two G copies. The fraction returns to one half. Increasing the quantity of DNA and changing the ratio of parental copies are distinct events (Figure 2-3).

![Diploid → Extra A → Balanced doubling](../assets/figures/ch02_fig03_passage_016.png)

**Figure 2-3. One inherited G at three different dosages.** The A rods carry the A base and the B rods carry G. The expected G shares are one half, one third and one half for the three copy states.

<iframe src="../assets/animations/ch02-016.html" title="Diploid G reads → After A gain → After doubling" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Diploid G reads → After A gain → After doubling](../assets/animations/ch02-016.png)

</iframe>

In thirty unbiased draws from diploid DNA, expect fifteen fragments carrying G. An extra A copy reduces the expectation to ten. Balanced doubling restores the expected fraction even though there are now four chromosome copies.

### Measuring Depth Against a Reference

Consider equal-sized windows along a chromosome. For each window count the fragments assigned to the tumor and matched normal libraries. Suppose the tumor has 30 million usable fragments and the normal has 20 million. A window with 150 tumor fragments and 100 normal fragments has the same relative representation in each. The raw count ratio is 1.5, while the ratio of the two library fractions is one (Figure 2-4).

![First window fragments → Second window fragments](../assets/figures/ch02_fig04_passage_017.png)

**Figure 2-4. Two windows from libraries of unequal size.** The tumor and normal libraries contain 30 million and 20 million fragments. Equal representation in the first window produces unequal raw counts.

If another window has 225 tumor fragments and 100 normal fragments, its normalized ratio is 1.5 and its log₂ ratio is about 0.585. The normal reference can help control for local properties such as the fraction of fragments that map uniquely. When very few normal fragments map to a region, the denominator itself becomes noisy. Combining neighboring measurements reduces random fluctuations at the cost of resolving short events less precisely.

<iframe src="../assets/animations/ch02-017.html" title="Fragments per million → Normalized depth → Log depth ratio" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Fragments per million → Normalized depth → Log depth ratio](../assets/animations/ch02-017.png)

</iframe>

A log₂ ratio of zero means equal relative representation under the chosen normalization. To translate that value into an absolute copy count we must also know the tumor's genome-wide dosage and the contribution of normal cells.

---

## From Chromosome Counts to Allele-Specific Segments

A chromosome count can reveal an extra chromosome. A sequence measurement can sometimes reveal which parental copy was gained and how far the gain extends (Figure 2-5).

![A gained → B gained → B copies out of three](../assets/figures/ch02_fig05_passage_020.png)

**Figure 2-5. Counting a gain and identifying the gained copy.** A total of three copies leaves two possible parental assignments. Heterozygous sites can distinguish these states by their expected allele fractions.

<iframe src="../assets/animations/ch02-020.html" title="Matched normal → Tumor interval → Expected B share" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Matched normal → Tumor interval → Expected B share](../assets/animations/ch02-020.png)

</iframe>

Use the normal specimen to locate sites with two alleles. An extra copy changes the tumor dosage to three. A B fraction near one third supports gain of A under pure, unbiased sampling.

### What Is Being Counted?

A **copy number variant** (CNV) is a region whose copy number differs relative to a reference. In cancer, the term **somatic copy number alteration** (CNA) emphasizes that a change arose in a cell lineage during life. A matched normal sample helps separate inherited differences from tumor-associated alterations. A focal amplification can affect a small region containing a growth-promoting gene. A chromosome segregation error can alter the dosage of hundreds of genes together (Figure 2-6).

![Focal gain → Chromosome-wide gain](../assets/figures/ch02_fig06_passage_030.png)

**Figure 2-6. Focal gains and chromosome-wide gains.** A focal gain changes a limited interval. An extra chromosome increases dosage across the chromosome, potentially affecting many genes together.

<iframe src="../assets/animations/ch02-030.html" title="Normal interval → Tumor interval → Change in dosage" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Normal interval → Tumor interval → Change in dosage](../assets/animations/ch02-030.png)

</iframe>

Microscopy made it possible to recognize abnormal chromosome numbers and large rearrangements. Arrays of probes distributed across the genome brought smaller dosage changes into view. At inherited heterozygous sites, arrays and sequencing also distinguish the two alleles. The combination reveals events that leave total DNA abundance unchanged.

### The Two Numbers Behind a Segment

Call the parental copies A and B. If the corresponding counts are 2 and 1, the total is three. The **major copy number** is the larger count and the **minor copy number** is the smaller. These labels describe abundance. The major copy in a neighboring segment can come from the other parent (Figure 2-7).

![Balanced doubling → Unequal gain → B fractions](../assets/figures/ch02_fig07_passage_040.png)

**Figure 2-7. Allele balance at total copy number four.** The balanced state has major and minor counts of two each. The unequal gain has major count three and minor count one.

**Loss of heterozygosity** (LOH) occurs when a tumor lineage loses one of the two distinguishable alleles at positions that were heterozygous in the normal tissue. At total copy number two, a state of (2, 0) represents copy-neutral LOH relative to a diploid baseline. The remaining allele is present twice. If that allele contains an inactivating mutation in a tumor suppressor, both remaining copies may carry the mutation.

<iframe src="../assets/animations/ch02-040.html" title="Normal heterozygosity → Loss of heterozygosity → Copy-neutral loss" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Normal heterozygosity → Loss of heterozygosity → Copy-neutral loss](../assets/animations/ch02-040.png)

</iframe>

Table 2-1 shows how the distinction survives even when the total doubles. In this table A and B denote parental identities, so their order stays fixed through each history.

**Table 2-1. Parental copy counts distinguish states with identical total dosage.**

| State | A copies | B copies | Total | B fraction in pure tumor |
|---|---:|---:|---:|---:|
| Balanced diploid | 1 | 1 | 2 | 1/2 |
| Loss of B | 1 | 0 | 1 | 0 |
| Loss of B followed by duplication | 2 | 0 | 2 | 0 |
| Gain of A | 2 | 1 | 3 | 1/3 |
| Balanced doubling | 2 | 2 | 4 | 1/2 |
| Unequal gain | 3 | 1 | 4 | 1/4 |

### Where a Segment Begins and Ends

A **segment** is a contiguous interval modeled as having a common copy state. Read depth fluctuates even when the state is constant. Sequence composition, alignment ambiguity and random sampling all contribute variation. A segmentation algorithm weighs the improvement from allowing a new mean against the cost of another boundary.

Suppose four consecutive windows have normalized measurements 1.0, 1.2, 2.0 and 2.2. A single mean of 1.6 gives a sum of squared errors of 1.04. Splitting after the second window gives means of 1.1 and 2.1 with a total error of 0.04. The gain is 1.00. A criterion that adds 0.2 for this boundary favors the split. A cost of 1.2 favors one segment. This simple **change-point** model illustrates how a statistical choice can change the number and lengths of the segments later counted as evidence (Figure 2-8).

![Observed windows → One fitted mean → Two fitted means](../assets/figures/ch02_fig08_passage_050.png)

**Figure 2-8. The cost of adding a segment boundary.** Windows 1 through 4 have measurements 1.0, 1.2, 2.0 and 2.2. A split after the second window changes the fitted means from 1.6 throughout to 1.1 and 2.1.

<iframe src="../assets/animations/ch02-050.html" title="Error saved → Low penalty → High penalty" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Error saved → Low penalty → High penalty](../assets/animations/ch02-050.png)

</iframe>

The best boundary saves one unit of squared error. Charging 0.2 leaves the split cheaper than the unsplit cost of 1.04. Charging 1.2 instead makes the unsplit model preferable.

### Choosing a Boundary by Comparing All Possible Splits

For four windows there are three places to put a single boundary. A cut immediately after 1.0 leaves the other three values with mean 1.8. Their deviations are −0.6, 0.2 and 0.4, giving total squared error 0.56. A cut before 2.2 also costs 0.56. The middle cut costs 0.04. The best location has emerged by comparing alternative predictions for the same windows.

Why can one boundary explain so much variation? Write the difference from the mean across all bins as a difference from the segment mean plus the difference between that mean and the mean across all bins. Squaring and summing makes the cross terms vanish because deviations from each segment mean sum to zero. The improvement equals the sum of segment sizes times squared displacements of their means. Here it is 2 × 0.5² + 2 × 0.5² = 1.

To choose several boundaries, let C(i, j) be the best constant-mean squared error for windows i through j. Suppose we already know the minimum penalized cost F(i) for each shorter prefix ending at i. If the last segment starts just after i, the cost for the first j windows is F(i) + C(i + 1, j) + λ, where λ pays for the new boundary. Compare all such choices with the unbroken cost C(1, j). Saving the smallest value as F(j) avoids repeatedly fitting the same prefixes. This is the principle of **dynamic programming**. The example assumes a common noise scale. Real genomic windows can differ in reliability.

One way to test the choice of penalty is to measure the same tumors twice. [Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6) compared profiles from single nucleotide polymorphism arrays with exome data for 282 samples and with whole-genome data for 512 samples. They varied the penalty used to segment the sequencing data and compared both the profiles and the signatures across platforms. The patients stayed the same within each comparison. A shift in the inferred signature could therefore arise from how the measurements were made and segmented. The preferred penalty depends on the scoring scale used by the algorithm.

Figure 2-9 shows why the location of a boundary matters even when the number of segments stays fixed.

![Four genomic window measurements with alternative fitted means and split errors](../assets/figures/ch02_fig09_segment_loss.png)

**Figure 2-9. The best split separates the two middle windows.** (a) The four observations share one fitted mean of 1.6 until a boundary after window 2 permits means of 1.1 and 2.1. (b) The squared error for each proposed split can be compared with the error of 1.04 for one segment. These costs exclude the boundary penalty.

<iframe src="../assets/animations/ch02-055.html" title="First two windows → Last two windows → Remaining error" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First two windows → Last two windows → Remaining error](../assets/animations/ch02-055.png)

</iframe>

Multiply the squared shift of the first mean by its segment size. The second mean shifts equally far in the opposite direction. Subtracting both gains from the original error leaves 0.04.

---

## Inferring Absolute Copies From Relative Measurements

A sequencer samples DNA molecules from the entire specimen. To turn a relative measurement into a number of copies per cancer cell, we need a scale and a model of the mixture of cells (Figure 2-10).

![Two-copy segment → Pure-tumor depth ratios → Mixed specimen](../assets/figures/ch02_fig10_passage_060.png)

**Figure 2-10. Two scales behind a relative measurement.** The same two-copy segment occupies a different share of a diploid and a tetraploid genome. The tissue example contains three tumor cells (T) and two normal cells (A).

<iframe src="../assets/animations/ch02-060.html" title="Tumor T and normal A → Local copies per cell → Genome-wide denominator" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Tumor T and normal A → Local copies per cell → Genome-wide denominator](../assets/animations/ch02-060.png)

</iframe>

First distinguish cells from the two populations. Average local copies using the cell fractions. Use the same mixture weights for genome-wide dosage when interpreting normalized depth.

### A Mixture of Tumor and Normal Cells

**Tumor purity** ρ is the proportion of cells in the specimen that belong to the tumor in a simple two-population model. Suppose all tumor cells carry C copies of a segment, including b copies of the B allele. Each normal cell is diploid with one B copy. Across the mixture the expected total per cell is ρC + 2(1 − ρ). The expected B count is ρb + (1 − ρ).

The **B-allele frequency** (BAF) at an informative heterozygous site is the fraction of measured alleles assigned to B. With unbiased sampling, its expected value is the mixed B count divided by the mixed total. A tumor with complete loss of B can therefore show an appreciable B fraction in a tissue specimen.

Consider the (2, 0) state at 60% purity. The mixed total is 0.6 × 2 + 0.4 × 2 = 2. The B count is 0.4, so the expected BAF is 0.2. For a (1, 0) deletion at the same purity the mixed total is 1.4, giving a BAF of 0.4/1.4 ≈ 0.286. The deletion retains a larger fraction of B reads in the mixture even though both tumor states have lost every B copy. The denominator accounts for the difference (Figure 2-11).

![Two tumor copies → One tumor copy → Normal contribution](../assets/figures/ch02_fig11_passage_070.png)

**Figure 2-11. Normal DNA in two states with loss of B.** At 60% purity both mixtures contain 0.4 copies of B per cell on average. Deletion reduces the total number of copies without changing that numerator.

<iframe src="../assets/animations/ch02-070.html" title="Mixed B copies → Two-copy tumor → One-copy tumor" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mixed B copies → Two-copy tumor → One-copy tumor](../assets/animations/ch02-070.png)

</iframe>

Only normal cells supply B in either specimen. With two copies per tumor cell, B accounts for one fifth of all copies. With one copy per tumor cell, the same normal contribution occupies a larger share.

### Evaluating the Mixture With Actual Cell Counts

One hundred cells at 60% purity contain 60 tumor cells and 40 normal cells. If the tumor state is (2, 0), the tumor contributes 120 copies of A and none of B. Normal cells contribute 40 copies of each. The B fraction is 40/(120 + 80) = 0.2. If the tumor state is (1, 0), the same 40 B copies sit among 140 total copies. That is why a deletion can yield a higher measured B fraction than copy-neutral loss of heterozygosity (Figure 2-12).

![Tumor and normal cells → Tumor and normal DNA → B copies among all DNA](../assets/figures/ch02_fig12_passage_075.png)

**Figure 2-12. Why weighting cells can give the wrong fraction.** For a tumor deletion at 60% purity, a normal cell supplies twice as many copies as a tumor cell. The DNA contribution of the 40 normal cells is therefore 80 of 140 copies.

A tempting shortcut is to average the two cell populations' allele fractions with weights 0.6 and 0.4. For the deletion this gives 0.6 × 0 + 0.4 × 0.5 = 0.2. It fails because a normal cell contributes twice as many copies of the interval as a tumor cell. Sequencing samples DNA molecules. To calculate their proportions we must first count the molecules supplied by each population.

<iframe src="../assets/animations/ch02-purity-copies.html" title="Counting B copies in a mixture of tumor and normal cells" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Counting B copies in a mixture of tumor and normal cells](../assets/animations/ch02-purity-copies.png)

</iframe>

In both specimens the forty normal cells provide the same forty B copies. The tumor contribution to the denominator changes. Deleting one copy per tumor cell raises the measured B fraction even though no tumor cell carries B.

### Why Sequencing Depth Can Miss a Doubling

If an entire genome doubles, a segment doubles along with it. In a sequencing library with a fixed number of reads, the segment can occupy exactly the same fraction of the library as before. At balanced sites the allele fraction also remains one half. Thus a fully balanced diploid genome and a fully balanced tetraploid genome can be indistinguishable from normalized depth and allele ratios alone.

Let ψ denote the average tumor copy number across the genome. If library depth is normalized to the genome-wide average, an idealized relative depth for the segment is

R = [ρC + 2(1 − ρ)] / [ρψ + 2(1 − ρ)].

For a pure tumor with ψ = 4, a segment with two copies gives R = 0.5. Relative to that genome it is depleted, even though its absolute dosage equals the diploid baseline. Fitting purity, ploidy and integer copy numbers jointly can reveal competing solutions. A DNA-content measurement supplies independent information when the sequence data cannot distinguish them (Figure 2-13).

![Diploid segment → Doubled segment → Relative depth](../assets/figures/ch02_fig13_passage_080.png)

**Figure 2-13. Invariant depth after balanced doubling.** For pure tumor DNA, relative depth is the local copy count divided by genome-wide ploidy. Balanced doubling preserves that ratio and the B fraction.

<iframe src="../assets/animations/ch02-080.html" title="Four-copy baseline → Two copies locally → Local relative depth" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Four-copy baseline → Two copies locally → Local relative depth](../assets/animations/ch02-080.png)

</iframe>

Use a pure tetraploid genome as the reference scale. Consider a segment that has only one copy from each parent. Its depth falls to half the genome-wide average despite a balanced allele fraction.

### What a Likelihood Contributes

If n informative reads cover a heterozygous site and the predicted B fraction is q, a binomial model assigns an expected B count nq and variance nq(1 − q). With 100 reads and q = 0.2 the expected count is 20 and its standard deviation is 4. Twenty B reads strongly favor a fraction near 0.2 over 0.5. With five reads and one B observation, the observed fraction is also 0.2 but the evidence is much weaker (Figure 2-14).

![Five informative reads → One hundred reads](../assets/figures/ch02_fig14_passage_090.png)

**Figure 2-14. One fraction at two sequencing depths.** The two samples have the same observed B fraction. The larger number of informative reads makes a balanced model much less plausible.

<iframe src="../assets/animations/ch02-090.html" title="Mean B count → Count variance → Standard deviation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mean B count → Count variance → Standard deviation](../assets/animations/ch02-090.png)

</iframe>

A segment combines information from many sites and windows. Systematic mapping bias or a mixture of tumor subclones can generate more variation than the binomial model predicts. A model that allows this extra variability gives less weight to isolated deviations. A fractional estimated copy number can reflect a mixture of integer states in different cells.

### Quantifying Evidence for Two Copy States

For 20 B reads among 100, compare a balanced model with q = 0.5 and a loss model with q = 0.2. The number of orderings of the reads is the same under either model and cancels in their likelihood ratio. With natural logarithms the evidence in favor of the second model is

20 log(0.2/0.5) + 80 log(0.8/0.5) ≈ 19.27 (Figure 2-15).

![Balanced alternative → Deletion alternative → Log likelihood ratios](../assets/figures/ch02_fig15_passage_092.png)

**Figure 2-15. What the alternative model changes.** The observations stay at 20 B reads in 100. The log likelihood ratio favoring a B fraction of 0.2 is much larger against balance than against a deletion.

With one B read among five the log ratio is about 0.96. The observed fraction stayed the same but the evidence fell twentyfold on the log scale. Comparing q = 0.2 with q = 2/7, the alternative deletion model, gives a log ratio of only about 1.93 even with 100 reads. Strong evidence against balance can coexist with substantial uncertainty about which loss occurred.

<iframe src="../assets/animations/ch02-092.html" title="Evidence from B → Evidence from A → Combined log ratio" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Evidence from B → Evidence from A → Combined log ratio](../assets/animations/ch02-092.png)

</iframe>

The example assumes the B allele is consistently identified. Across sites the reference allele can lie on either parental chromosome. Taking the smaller observed fraction at each site avoids requiring parental labels but introduces a bias. Even at true balance, sampling fluctuations on either side of one half are all folded downward. A fit to such data should account for how the observations were transformed.

### Fitting Purity and Ploidy Together

Suppose the observed B fraction is exactly 0.2. In a (2, 0) segment its expectation is (1 − ρ)/2, giving ρ = 0.6. In a (1, 0) segment the expectation is (1 − ρ)/(2 − ρ). Equating this expression to 0.2 gives ρ = 0.75. Two different combinations of copy state and purity explain the same allele measurement exactly.

In an idealized clonal analysis one can compare candidate values of purity and average ploidy across the whole specimen. At each candidate pair, predict relative depth and allele fractions for possible integer copy states. For each segment, assess the agreement between observations and those predictions. A candidate that explains one interval beautifully can fit the other chromosomes poorly because a common purity and a coherent genome-wide average must explain them together (Figure 2-16).

![Two copies at 60% → One copy at 75% → Predicted B fractions](../assets/figures/ch02_fig16_passage_094.png)

**Figure 2-16. Different purity estimates for the same B fraction.** A copy-neutral loss at 60% purity and a deletion at 75% purity both predict a B fraction of 0.2. The other segments can help discriminate between them.

<iframe src="../assets/animations/ch02-094.html" title="Copy-neutral loss → Deletion → Check the scale" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Copy-neutral loss → Deletion → Check the scale](../assets/animations/ch02-094.png)

</iframe>

If two solutions continue to fit, a sharper numerical optimizer will not create missing information. An independent measurement of DNA content or a credible external estimate of tumor fraction can help distinguish the solutions. Retaining both possibilities reveals which signature assignments depend on this choice.

---

## Whole-Genome Doubling as an Evolutionary Event

A single division error can change the baseline against which every later gain and loss must be read. Subsequent losses can obscure the original doubling (Figure 2-17).

![Diploid reference → Three copies → Doubled reference](../assets/figures/ch02_fig17_passage_100.png)

**Figure 2-17. The baseline after a doubling event.** The loss of one chromosome copy from a doubled segment leaves three copies. That state can look like a gain when compared only with a diploid reference.

<iframe src="../assets/animations/ch02-100.html" title="Before doubling → New baseline → One copy lost" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Before doubling → New baseline → One copy lost](../assets/animations/ch02-100.png)

</iframe>

Follow the two parental copies in a diploid lineage. A division error can leave both sets of copies in one lineage. Losing one B after doubling leaves a three-copy segment.

### From a Diploid Cell to a Tetraploid Lineage

**Whole-genome doubling** (WGD) duplicates the chromosome complement of a cell. A failure to complete cell division after DNA replication is one route to a lineage with twice the original complement. Ordinary DNA replication followed by successful division returns daughter cells to their original ploidy. A doubling event becomes visible in tumor evolution when the extra copies persist in descendants (Figure 2-18).

![Successful cell division → Copies in each daughter → Persistent doubling](../assets/figures/ch02_fig18_passage_110.png)

**Figure 2-18. DNA replication and the fate of a cell.** Ordinary division distributes the replicated DNA between daughters. If division fails and the extra copies persist, each parental contribution can be present twice.

A diploid region (1, 1) becomes (2, 2). A deletion that preceded doubling turns (1, 0) into (2, 0). A cell that subsequently loses one of four copies can end at (2, 1). Successive chromosome gains and losses produce **aneuploidy**, an imbalance in chromosome number. A descendant of a genome-doubled cell may have an average ploidy far below four.

<iframe src="../assets/animations/ch02-copy-history.html" title="Allelic copies after loss and whole-genome doubling" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Allelic copies after loss and whole-genome doubling](../assets/animations/ch02-copy-history.png)

</iframe>

Both histories begin with one copy of each parental allele. Doubling a chromosome that has already lost its partner produces two copies of the surviving allele. A single loss after doubling leaves both parental alleles represented.

### A Genome-Wide Criterion

In an advanced cancer cohort, investigators measured the fraction of the autosomal genome with major copy number at least two. The distribution had two broad modes. They used a cutoff of one half and found evidence of WGD in 28.2% of the cohort ([Bielski et al. 2018, Nature Genetics](https://doi.org/10.1038/s41588-018-0165-1)). The criterion counts genomic length. A long segment contributes more than a tiny amplification.

A tumor exactly at the cutoff illustrates why a precise decision rule matters. The Results include one half, while the Methods specify more than one half. The two descriptions agree for every fraction except 0.50. A reproducible analysis should state which comparison it uses and apply it before rounding.

For example, suppose the major count is at least two in one segment of length 60 Mb and below two in four segments of 10 Mb each. The qualifying fraction is 60/100 = 0.60 despite just one of five segments qualifying. Replacing length with the number of segments would reverse the classification (Figure 2-19).

![Qualifying and other Mb → Fraction by length → Fraction by count](../assets/figures/ch02_fig19_passage_120.png)

**Figure 2-19. Weighting a doubling criterion by length.** The first interval qualifies and the four short intervals do not. The genome fraction is 60%, even though only one of five intervals qualifies.

<iframe src="../assets/animations/ch02-120.html" title="Short intervals → Qualifying fraction → Boundary conventions" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Short intervals → Qualifying fraction → Boundary conventions](../assets/animations/ch02-120.png)

</iframe>

Independent gains can mimic the pattern. The investigators evaluated this alternative by constructing simulated genomes from sampled chromosomes. They also compared targeted sequencing with matched exome data and obtained concordant classifications in 147 of 149 cases. Concordance tests the reproducibility of inference across assays. It cannot directly observe the division in which doubling occurred.

### The Order of Loss and Gain

Regions with only one surviving allele expose the remaining copy to the consequences of an additional damaging alteration. Doubling can supply a second copy of that surviving allele. In lung cancers, simulations and genomic comparisons supported the hypothesis that doubling can buffer some of the costs of subsequent deleterious changes in regions of LOH ([López et al. 2020, Nature Genetics](https://doi.org/10.1038/s41588-020-0584-7)). This possible advantage depends on which alterations occurred first. Duplicating an already inactivated copy cannot restore the missing function (Figure 2-20).

![One surviving allele → Damage first → Doubling first](../assets/figures/ch02_fig20_passage_130.png)

**Figure 2-20. When duplication can preserve gene function.** After loss of B, the timing of damage to A matters. Duplicating an already inactive copy transmits its defect to both copies.

<iframe src="../assets/animations/ch02-130.html" title="Original alleles → B lost → Two copies of A" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Original alleles → B lost → Two copies of A](../assets/animations/ch02-130.png)

</iframe>

Start with two distinguishable parental alleles. After B is lost, one damaging change can affect the only remaining copy. If A is still functional when doubled, a later change to just one copy can leave an intact partner.

---

## Building a Copy Number Signature

How can two tumors share a history of chromosomal instability when the affected chromosomes differ? One comparison describes each segment by its state and length, then counts segments of each kind (Figure 2-21).

![Two copies with LOH → Two alleles retained → Channel features](../assets/figures/ch02_fig21_passage_140.png)

**Figure 2-21. Segment features that define a catalog entry.** A comparison can group segments even when they arise on different chromosomes. Copy count, allele retention and length determine the channel.

<iframe src="../assets/animations/ch02-140.html" title="One segment → Length in megabases → Catalog entry" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One segment → Length in megabases → Catalog entry](../assets/animations/ch02-140.png)

</iframe>

Two copies of the same parental allele indicate loss of heterozygosity. A length of twelve megabases lies between ten and forty. These measurements add one count to the corresponding segment category.

### How Three Measurements Produce 48 Channels

A **copy number signature** describes the relative occurrence of different kinds of segments across a genome. A pan-cancer study summarized 9,873 tumors across 33 cancer types using total copy number, allelic state and segment length ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)). Table 2-2 shows how the possible combinations yield 48 channels (Figure 2-22).

![Channel counts → Allowed combinations](../assets/figures/ch02_fig22_passage_150.png)

**Figure 2-22. How allele status restricts the 48 channels.** The three blocks count homozygous deletions, losses retaining one allele and segments retaining both. A locus with both alleles needs at least two copies.

**Table 2-2. Allelic state restricts which total copy numbers are possible.**

| Segment state | Allowed total copy groups | Length groups | Channels |
|---|---|---:|---:|
| Homozygous deletion | 0 | 3 | 3 |
| LOH with copies remaining | 1, 2, 3–4, 5–8, 9 or more | 5 | 25 |
| Both alleles present | 2, 3–4, 5–8, 9 or more | 5 | 20 |

<iframe src="../assets/animations/ch02-150.html" title="First length in Mb → Second length in Mb → Counts in the same bin" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First length in Mb → Second length in Mb → Counts in the same bin](../assets/animations/ch02-150.png)

</iframe>

The five length groups are separated at 100 kb, 1 Mb, 10 Mb and 40 Mb. Homozygous deletions use only the first two boundaries. A 12 Mb segment with counts (2, 0) contributes once to the LOH group with total two and length between 10 and 40 Mb. A 12 Mb segment with counts (1, 1) enters the corresponding heterozygous group. A 12 Mb segment and a 35 Mb segment in the same group each contribute one event. The statistic has changed from the length-weighted WGD criterion to a count of segments.

### From Repeated Patterns to a Reference

Each tumor supplies 48 nonnegative counts. A matrix of many such profiles can be approximated by multiplying a matrix of shared segment distributions by a matrix of tumor-specific weights. In nonnegative matrix factorization, each weight adds a component's expected counts. A component rich in short high-copy segments can help reconstruct focal amplifications. A component rich in chromosome-scale allelic loss describes a different pattern of instability.

The study used repeated factorizations with Poisson resampling. Under this scheme an observed channel count serves as the mean for a new count whose variance equals that mean. A channel with count four has a resampling standard deviation of two. One with count 100 has a standard deviation of ten. Relative uncertainty is therefore larger for small counts. This checks sensitivity to count variation but does not reproduce errors in the original placement of boundaries (Figure 2-23).

![Channel counts → Standard deviations → Relative uncertainty](../assets/figures/ch02_fig23_passage_160.png)

**Figure 2-23. Relative uncertainty in a segment catalog.** Under Poisson resampling, the count itself sets the variance. A count of four has a larger relative standard deviation than a count of one hundred.

<iframe src="../assets/animations/ch02-160.html" title="Resample each channel → Repeated extraction → Reference curation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Resample each channel → Repeated extraction → Reference curation](../assets/animations/ch02-160.png)

</iframe>

The final reference contained 21 pan-cancer signatures. During curation the investigators found components attributable to excessive segmentation and others that could be approximated by combinations of existing components. A recurrent artifact can survive repeated optimization because the same processing error recurs in many specimens.

### Why Doubling Can Replace a Signature

CN1 is enriched in long heterozygous segments with two copies. CN2 is enriched in long heterozygous segments with three or four copies. If a genome consisting mainly of (1, 1) segments doubles, the same intervals become (2, 2). The original intervals leave their old channels and enter new ones. The CN1 pattern can disappear as CN2 emerges (Figure 2-24).

![Long segment before → Same segment after → Total copy counts](../assets/figures/ch02_fig24_passage_170.png)

**Figure 2-24. A channel change with fixed boundaries.** Doubling a long heterozygous segment preserves its endpoints. Its two-copy state contributes to a CN1-like pattern, while four copies favor a CN2-like pattern.

An additive factorization describes the present distribution of segments. The biological events that made those segments need not be additive. The study investigated such transitions with simulated doubling and experimental comparisons of cells separated by DNA content. CN2 can support a doubling hypothesis, but its fitted weight is not the number of doublings a cell has experienced.

<iframe src="../assets/animations/ch02-170.html" title="Original segment count → Double both alleles → Reclassified segment" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Original segment count → Double both alleles → Reclassified segment](../assets/animations/ch02-170.png)

</iframe>

These comparisons address different questions. Doubling every allele count in a computer model holds the segment boundaries fixed. It asks how much of a change in the signature can follow from doubling alone. Separating cells from a sarcoma by DNA content gives a second test in cells that may also have acquired gains and losses. Agreement between the tests supports a proposed transition. A difference would prompt a search for changes beyond simple doubling ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)).

---

## Dating a Gain With Mutations on the Duplicated Copy

A gain can leave a second record in the point mutations carried by the gained chromosome. A mutation already present on the copied stretch can be copied with it (Figure 2-25).

![Before the gain → After gain of A → Mutant copies](../assets/figures/ch02_fig25_passage_180.png)

**Figure 2-25. The allele copied during a gain.** A mutation on A and a mutation on B may be equally old. If only A is gained, their multiplicities differ in the final cell.

<iframe src="../assets/animations/ch02-180.html" title="Mutation first → Two mutant A copies → Pure clonal fraction" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mutation first → Two mutant A copies → Pure clonal fraction](../assets/animations/ch02-180.png)

</iframe>

Place a mutation on A before that homolog is copied. Both copies of A then carry the change. With one unaltered B copy, two of three copies carry the mutation in a pure clonal sample.

### Multiplicity and the Fraction of Variant Reads

A somatic mutation initially occurs on one copy. If that copy doubles, two copies can carry the mutation. The **mutation multiplicity** is the number of mutated copies per cancer cell carrying the event. For a clonal mutation absent from normal cells and present in m copies in every tumor cell, the expected variant allele fraction is ρm divided by [ρC + 2(1 − ρ)].

In a pure, balanced four-copy segment, a mutation carried on two copies has expected fraction 0.5. A mutation on one has expected fraction 0.25. At 60% purity the mixed total is 3.2 and the corresponding fractions become 0.375 and 0.1875. An observed fraction near one quarter can therefore reflect more than one history if purity, local copy number or the fraction of cells carrying the event is uncertain (Figure 2-26).

![Pure tumor fractions → Fractions at 60% purity](../assets/figures/ch02_fig26_passage_190.png)

**Figure 2-26. Variant fractions for one or two mutant copies.** The tumor segment has four copies. Normal DNA changes both the expected mutant copy count and the denominator, reducing both fractions at 60% purity.

<iframe src="../assets/animations/ch02-190.html" title="Mean copies per cell → Single mutant copy → Two mutant copies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mean copies per cell → Single mutant copy → Two mutant copies](../assets/animations/ch02-190.png)

</iframe>

Average total DNA copies across tumor and normal cells. A mutation on one tumor copy supplies 0.6 mutant copies per cell in the mixture. Doubling its multiplicity doubles the numerator with the same denominator.

### A Clock With a Changing Number of Copies

Consider an idealized diploid lineage that doubles once and retains all four copies. Suppose mutations arise at the same rate per copy per unit time throughout the history. A clonal mutation acquired on either original copy before doubling appears twice in the final cell. A later mutation appears once. Count each distinct mutated position once when classifying the events by multiplicity (Figure 2-27).

![Before doubling → After doubling → Relative durations](../assets/figures/ch02_fig27_passage_195.png)

**Figure 2-27. Mutation opportunities before and after doubling.** At a constant rate per copy, the four-copy period accumulates distinct mutations twice as fast. Equal early and late event counts therefore imply unequal durations.

Let t be the fraction of the history before doubling. The expected numbers of early and late mutations are proportional to 2t and 4(1 − t). If the observed fraction of duplicated events is f, then f estimates 2t/[2t + 4(1 − t)]. Solving gives t = 2f/(1 + f). Equal numbers of early and late events would suggest a doubling about two thirds of the way through this idealized history. The greater number of copies after doubling supplies more opportunities per unit time.

<iframe src="../assets/animations/ch02-195.html" title="Duplicated event share → Correct for copy count → Time before doubling" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Duplicated event share → Correct for copy count → Time before doubling](../assets/animations/ch02-195.png)

</iframe>

Subsequent losses can erase duplicated copies. Low tumor purity can make single-copy events difficult to detect. A late burst of mutation can produce many events in little calendar time. Each breaks a different step of the calculation. More elaborate timing models need to specify which copies could be observed in the final sample.

### Molecular Time and Calendar Time

A study reconstructing cancer histories across 2,658 donors compared duplicated and unduplicated mutations to place gains in **molecular time**, a timescale indexed by accumulated mutations ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A gain with few co-duplicated mutations may have occurred early. A mutation on the homolog that escaped a local gain can remain single-copy even if it arose earlier. The model must account for which homologs could have been duplicated and for the different numbers of copies able to acquire mutations before and after a gain (Figure 2-28).

![Two original homologs → Only A gained → Compatible histories](../assets/figures/ch02_fig28_passage_200.png)

**Figure 2-28. What molecular time measures.** A local gain can duplicate a mutation on A while leaving an older mutation on B single-copy. Interpreting the two counts requires a model of which homologs were gained.

<iframe src="../assets/animations/ch02-200.html" title="Chronological order → Mutation opportunities → Molecular clock" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Chronological order → Mutation opportunities → Molecular clock](../assets/animations/ch02-200.png)

</iframe>

Changing mutation rates make a fraction of mutations different from a fraction of elapsed years. The two-copy region at the start of this chapter illustrates the value of combining evidence. Depth estimates dosage, allelic imbalance reveals a missing parental contribution, the rest of the genome supplies the ploidy context, and mutation multiplicity helps order the events. Together they can distinguish histories that a total copy number of two leaves unresolved.
