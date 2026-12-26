# Chapter 7. Sample Quality Control, Relatedness, and Ancestry in Hail

One sample has a genotype at only 60% of the sites in a study. A second sample shares far more alleles with a stranger than expected. A third appears far from its neighbors on a plot of genetic variation. Which samples belong in the analysis?

Each observation could signal a technical error. Each also has a biological or experimental explanation worth preserving. The first person may have been sequenced on a smaller panel. The second pair may be close relatives. The third person may represent a population poorly sampled by the study. A quality control decision can change both the reliability of an analysis and the people it describes.

Variant-level aggregation follows a variant across people. We now turn that matrix in three ways. We read down one column to describe a specimen, compare two columns to investigate a relationship and study many columns together to identify directions of variation.

---

## What Makes a Sample Unusual?

Suppose one laboratory sequenced a selected set of genes and another sequenced a larger set. Their samples share a file after a cohort merge. A uniform rule that flags every column with many blank entries could flag an entire laboratory, even if its measurements were excellent. What should a sample have been able to report (**Figure 7-1**)?

![Capture panel target overlap and call rates under three denominator rules](../assets/figures/ch07_fig01_capture_panels_v2.png)

**Figure 7-1. A comparison across capture panels.** (a) Panel A targets 60 sites nested inside Panel B's 100 targets, leaving 40 B-only sites. (b) Across Table 7-1's three denominator rules, Sample A jumps from 60% across all 100 rows to 100% on its own or shared targets, reversing the ranking against Sample B (98% to 98.3%).

The larger panel adds forty sites beyond the smaller design. Including those positions makes sample A look incomplete. Restricting the denominator to intended targets removes this design difference.

### From VCF Fields to a Sample Summary

In a multisample Variant Call Format (VCF) file, a sample column holds repeated measurements at different loci. The genotype field GT records a call, DP measures read depth and GQ summarizes confidence in the genotype. Genotype-likelihood calling assigns these values to each individual call. Sample quality control (QC) asks how their distributions compare across people.

For a dense Hail MatrixTable, [sample QC](https://hail.is/docs/0.2/methods/genetics.html#hail.methods.sample_qc) aggregates entries down each column. A count of heterozygotes uses the genotype. A mean depth uses the available depth values. If a low-quality genotype is set to missing while its depth remains present, the two summaries can refer to different sets of observations. Removing an entire entry from aggregation changes which fields remain available (**Figure 7-2**).

![One MatrixTable sample column showing separate GT call count and DP mean depth summaries](../assets/figures/ch07_fig02_column_summary_v2.png)

**Figure 7-2. What a sample summary aggregates.** Across three loci in one sample column, masking low-quality GT at L2 (`./.`) excludes L2 from the genotype call summary (2 called loci) while retaining its read depth (`18x`) in the three-locus depth average (`26.0x`).

A sparse VariantDataset has a separate [sample QC method](https://hail.is/docs/0.2/vds/hail.vds.sample_qc.html). A short list of nonreference records has no row for many confidently covered positions. Estimating coverage there requires reference information and a definition of the target region. Counting stored variant entries alone would confuse the number of variants carried with the number of sites assessed.

### The Denominator of a Call Rate

A call rate divides the number of called genotypes by the number of opportunities for a call. For a dense matrix Hail divides the number of defined, unfiltered genotypes by the number of rows. The distinction between filtering an entry and excluding a row matters. Filtering the entry removes its call from the numerator while the row still counts in the denominator.

Consider two panels in a simulated study. Panel A targets 60 sites, all within the 100 sites targeted by panel B. The combined matrix contains 100 rows. Sample A has a call at all 60 of its targets. Sample B has 98 calls, including 59 of the 60 shared targets. **Table 7-1** compares three defensible questions.

**Table 7-1. The ranking of two samples depends on which sites were eligible.**

| Sites used for assessment | Sample A | Sample B |
|---|---:|---:|
| All rows of the merged matrix | 60/100 = 60% | 98/100 = 98% |
| Each sample's own targets | 60/60 = 100% | 98/100 = 98% |
| The shared targets | 60/60 = 100% | 59/60 ≈ 98.3% |

The first row asks about completeness in the merged dataset. The second measures success on each design. The third compares performance at the same intended sites. A restriction to shared targets sacrifices information, including one missing call unique to the larger panel. It can still be the right comparison when evaluating differences between laboratories.

If a third sample has 94 calls, four missing genotypes and two filtered entries among the 100 rows, its dense call rate is 94%. Dividing by 98 would silently remove the filtered positions from the question. A site with no row in this matrix cannot affect this metric at all (**Figure 7-3**).

![Dense matrix entry status counts and resulting call rates under two denominators](../assets/figures/ch07_fig03_call_rate_states_v2.png)

**Figure 7-3. Three states in the dense call-rate denominator.** (a) Among 100 dense matrix rows, 94 entries are called, 4 are missing and 2 are filtered. (b) Including all 100 rows gives Hail's dense call rate of 94.0%, whereas leaving the 2 rows with filtered entries out of the denominator would raise the figure to 94/98 = 95.9%.

<iframe src="../assets/animations/ch07-call-rate.html" title="Changing the set of sites eligible for sample quality control" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Changing the set of sites eligible for sample quality control](../assets/animations/ch07-call-rate.png)

</iframe>

Every square represents a site. A missing genotype at a targeted site and a site outside the capture design both reduce completeness in the merged dataset. Restricting the comparison to shared targets removes the second source of difference.

### What Heterozygosity Measures

A heterozygote carries two different alleles. In a group of 100 called diploid genotypes at biallelic sites, suppose a sample has 62 reference homozygotes, 30 heterozygotes and eight alternate homozygotes. Its observed **heterozygosity** on these sites is 30/100 = 0.30. The ratio of heterozygotes to alternate homozygotes, another quantity in Hail's summary, is 30/8 = 3.75. The two numbers describe different features of the same sample (**Figure 7-4**).

![Genotype class counts and expected heterozygosity curve 2p(1 - p)](../assets/figures/ch07_fig04_heterozygosity_v2.png)

**Figure 7-4. Two summaries of the same heterozygotes.** (a) Among 100 called sites (62 reference homozygotes, 30 heterozygotes and 8 alternate homozygotes), heterozygosity is 30/100 = 0.30 and the Het/Alt-hom ratio is 30/8 = 3.75. (b) Under random pairing, expected heterozygosity 2p(1 − p) equals 0.50 at p = 0.5 and 0.18 at p = 0.1, predicting 34 heterozygotes versus 30 observed (relative deficit 0.118).

What would count as unusually high heterozygosity? At a site where the alternate frequency is p, random pairing gives two ways to obtain one copy of each allele (maternal alternate with paternal reference, or the reverse). Their probabilities add to 2p(1 − p). That is 0.50 for p = 0.50 and only 0.0198 for p = 0.01. A panel rich in common markers will naturally yield many more heterozygotes. The comparison must use comparable sites and an appropriate reference for p.

For a simple numerical example, suppose half the 100 sites have frequency 0.5 and half have frequency 0.1. The expected number of heterozygotes is 50 × 0.5 + 50 × 0.18 = 34. The observed count of 30 is four below expectation. A statistic of the form 1 − observed/expected is about 0.118. A positive value measures a deficit relative to that model. Loss of one allele at low depth, a poor choice of reference frequencies and parental relatedness can all produce a deficit.

### Counting Transitions, Transversions, and Singletons

At a single nucleotide, a change from A to G or C to T, or its reverse, is a transition. A change between a purine and a pyrimidine is a transversion. If a sample carries 60 transition alleles and 30 transversion alleles, its transition-to-transversion ratio is 2. This ratio depends on sequence context and on the regions surveyed. A zero denominator makes the ratio undefined (**Figure 7-5**).

![Purine-pyrimidine transition versus transversion paths and cohort singleton count shift](../assets/figures/ch07_fig05_titv_singleton_v2.png)

**Figure 7-5. Base substitutions and singleton counts.** (a) Transitions exchange purines (A, G) or pyrimidines (C, T) along vertical paths (Ti = 60), whereas transversions cross between classes along dashed paths (Tv = 30), giving Ti/Tv = 2.0. (b) Adding a second heterozygous carrier raises cohort AC from 1 to 2 and removes the allele from the first sample's singleton count without altering its reads.

Counts of distinct variant sites and counts of alternate copies also differ. A 1/1 call at one biallelic site contributes one nonreference genotype and two alternate copies. It cannot be an allele observed only once. A 0/1 call can contain a singleton if no other accepted genotype in the cohort contains that allele.

This last measurement depends on other samples. Suppose a second carrier joins the study. The original person's reads have not changed, yet one allele disappears from that person's singleton tally. An unusual count may reflect poor variant calls or a genuine lack of close comparisons in the reference set. Recomputing the summary after changing the cohort can therefore change the list of outliers.

### Is an Outlier Technical or Biological?

When comparing a sample metric across a batch, a single extreme specimen can distort the ordinary average and standard deviation, hiding the very anomaly we want to detect. Let five samples from one sequencing batch have mean depths 28, 29, 30, 31 and 80. The mean is 39.6, whereas the median is 30. The absolute distances from the median are 2, 1, 0, 1 and 50. Their median is 1. This **median absolute deviation** measures a typical distance from the middle with little influence from the extreme observation (**Figure 7-6**).

![Sample mean depths comparing mean versus median and absolute deviations from the median](../assets/figures/ch07_fig06_mad_outlier_v2.png)

**Figure 7-6. The influence of an unusually deep sample.** (a) One depth of 80 pulls the five-sample mean up to 39.6 (dashed line) while the median remains at 30 (solid line). (b) Absolute distances from the median (2, 1, 0, 1 and 50) have median 1 (MAD), isolating sample E without distortion.

Why use this measure? The unusually deep sample has already moved the ordinary mean toward itself. The same sample also inflates the standard deviation used to judge its distance from that mean. A median and a median distance let us see the departure before deciding how much it matters. With few observations or many ties the median distance may be zero. Dividing by it would fail. Five observations illustrate arithmetic and cannot establish a reliable exclusion threshold.

Investigating the unusual depth might reveal a second sequencing run for one participant. High heterozygosity accompanied by many reads supporting a small second allele fraction across the genome would prompt a different investigation, including possible sample mixture. Agreement between independent measurements matters. Compare coverage, allele balance, collection batch and assay design before attaching a cause to one unusual number.

---

## What a Pedigree Predicts

A **pedigree** records proposed relationships among people. Sequencing supplies a way to test the inheritance patterns that those relationships predict. Start with a child and two parents at one autosomal locus. Label the parents' four chromosome copies by their origins, even if some carry the same base.

A reference homozygote and an alternate homozygote transmit different alleles. The child receives one of each allele at this site. The child's two copies retain separate parental origins.

### Alleles Identical in State and by Descent

A father carries two copies of A. Call them paternal copies 1 and 2. One child receives copy 1 and another receives copy 2. At this site both children received an A. Their paternal alleles are **identical by state** (IBS) because they have the same observed sequence. They came from different copies in this father (**Figure 7-7**).

![Comparison of inheriting distinct paternal copies (IBS only) versus the same paternal copy (IBD1)](../assets/figures/ch07_fig07_ibs_vs_ibd_v2.png)

**Figure 7-7. A shared base and a shared ancestral copy.** The panels follow the paternal copies only and assume that the maternal copies differ by descent. (a) When two children inherit distinct copies (1 and 2) from a homozygous A/A father, their paternal alleles are both A (identical by state, IBS) yet come from different copies, so the pair is IBD0 at this locus. (b) When both inherit paternal copy 1, their paternal A alleles are identical by descent and the pair is IBD1.

Now let both children receive copy 1. Their paternal copies are **identical by descent** (IBD) through that parent. The nucleotide letters alone cannot distinguish the two histories. In a study of recent relatives we specify a reference generation or founder population. Tracing ancestry indefinitely would change the meaning of the question.

For two outbred diploid individuals there can be zero, one or two pairs of copies shared by descent at an autosomal locus. We call these states IBD0, IBD1 and IBD2. Write k₀, k₁ and k₂ for their probabilities at a randomly chosen locus. The states are mutually exclusive and exhaustive in this model, so k₀ + k₁ + k₂ = 1.

### Two Random Copies and the Kinship Coefficient

The **kinship coefficient** φ is the probability that a copy chosen at random from one individual and a copy chosen independently from the other are identical by descent. Draw one copy from each. Two choices on each side produce four equally likely pairs.

Under IBD0 none of those four pairs match by descent. Under IBD1 one pair matches. Under IBD2 two pairs match. Weighting the conditional probabilities 0, 1/4 and 2/4 by the three state probabilities gives

φ = k₁/4 + k₂/2.

The expected proportion of copies shared by descent, often reported as PI_HAT, is k₁/2 + k₂. Under these assumptions it equals 2φ. Two reports of 0.25 and 0.50 for one relationship may agree perfectly once we read the column names. The first may be a probability for two randomly drawn copies and the second a proportion of shared genetic material.

### Why Siblings Differ From a Parent and Child

Assume unrelated, noninbred parents and ordinary autosomal inheritance. A child receives one of a parent's two copies at every locus. Parent and child therefore share exactly one copy by descent. For two full siblings, condition on the first child's paternal copy. The second child has probability one half of receiving the same paternal copy. An independent maternal transmission gives another chance of one half.

There are four equally probable combinations. Matching neither parent contributes a probability of 1/4 to IBD0. Matching the father alone or the mother alone contributes 1/2 to IBD1. Matching both contributes 1/4 to IBD2. Thus the kinship coefficient is (1/2)/4 + (1/4)/2 = 1/4. Parent and child have the same coefficient, entirely from IBD1.

Half siblings share one parent. They can match through that parent with probability one half. Their probabilities for IBD0, IBD1 and IBD2 are (1/2, 1/2, 0), yielding kinship 1/8. For identical twins the probabilities are (0, 0, 1), yielding 1/2. For two individuals unrelated in the reference pedigree they are (1, 0, 0), yielding zero.

Each probability refers to a random locus. Nearby loci can travel together through a meiosis. One pair of siblings may inherit more shared segments than another, so fractions measured over one genome fluctuate around pedigree expectations.

Read across the same relationship in **Figure 7-8**. Compressing three probabilities into one coefficient loses the distinction between two ways of sharing DNA.

![Autosomal IBD probabilities and corresponding pedigree kinship coefficients](../assets/figures/ch07_fig08_ibd_kinship_v2.png)

**Figure 7-8. Distinct inheritance patterns can give the same kinship coefficient.** (a) The five equal-width bars show the probabilities of sharing zero, one or two copies by descent for unrelated pairs, half siblings, full siblings, a parent and child, and identical twins at a random autosomal locus. (b) The kinship coefficients for the same five relationships are 0, 0.125, 0.25, 0.25 and 0.50. Full siblings and a parent and child have the same expected kinship despite different sharing probabilities.

### Mendelian Errors and a Misleading Match

At a biallelic site, a parent called 0/0 and a child called 1/1 have no allele in common. The two calls conflict with ordinary transmission in the absence of mutation. If this happens once, inspect the reads and genotype likelihoods. If it happens repeatedly across independent, well-measured regions, the proposed relationship itself deserves scrutiny.

The converse is weaker. A child called 0/1 could inherit 0 from a 0/0 parent and 1 from a 1/1 parent. The same child could also have two heterozygous parents. Compatible genotypes at a common site provide little evidence for one particular family. Comparing thousands of sites asks a more discriminating question (**Figure 7-9**).

![Three aligned trio pedigrees showing two compatible trios and one Mendelian conflict](../assets/figures/ch07_fig09_mendelian_trio_v2.png)

**Figure 7-9. Testing a reported parental relationship.** Standard trio pedigrees (squares for Parent 1, circles for Parent 2, diamonds for Child) show that both 0/0 × 1/1 and 0/1 × 0/1 parents are compatible with a 0/1 child, whereas a 1/1 child with a 0/0 parent shares zero alleles and creates a Mendelian conflict.

A pedigree can also reverse the recorded parent and child. A pairwise kinship estimate is symmetric. It cannot tell who is older. A third family member, generation information or a verified record can resolve relationships that genotype sharing alone cannot orient.

One wrong record can also create many apparent conflicts. [Manichaikul et al. 2010, Bioinformatics](https://doi.org/10.1093/bioinformatics/btq559) examined 602 people from 143 families in a genetic study of otitis media, a middle ear condition. They traced 14 relationship errors within one family to a problem with one person's pedigree record. If many discrepant pairs share one person, checking that person's record can be more informative than treating each discrepancy as a separate event.

---

## Estimating Relatedness From Genotypes

We observe matches in state. We would like to estimate sharing by descent. Common alleles often match by chance, so counting every match as evidence of a recent common ancestor would overstate relatedness. Different estimators handle this background matching in different ways.

Two opposite homozygotes share no allele in state. This pattern rules out an observed matching copy. Under ordinary transmission without error or mutation, such a pair must be in IBD0 here.

### What Opposite Homozygotes Reveal

Consider opposite homozygotes, 0/0 and 1/1. They share no allele in state, a pattern called IBS0. Barring mutation and error, this is possible only under IBD0. Two unrelated people can nevertheless match by state. We need the probability of an opposite pair given IBD0.

In a randomly mating population with alternate frequency p, the probabilities of the two homozygotes are (1 − p)² and p². Assuming independent draws under IBD0, either person can have the alternate homozygote. The probability of opposite homozygotes under IBD0 is therefore 2p²(1 − p)². It is 1/8 at p = 0.5 and 0.0162 at p = 0.1.

Imagine 800 independent loci with p = 0.5. Unrelated pairs would have about 100 opposite calls. Siblings, with k₀ = 1/4, would have about 25. Dividing the observed number by the expected number under no sharing gives a simple estimate of k₀ in this idealization. Real loci have different frequencies, and genotyping errors can create spurious opposites. Hail's [identity by descent method](https://hail.is/docs/0.2/methods/relatedness.html#hail.methods.identity_by_descent) uses allele frequencies and several sharing categories to estimate the three proportions (**Figure 7-10**).

![Probability curve 2p²(1 − p)² and expected opposite homozygotes across 800 loci](../assets/figures/ch07_fig10_ibs0_opposites_v2.png)

**Figure 7-10. Opposite homozygotes across 800 loci.** (a) Under IBD0, the probability of opposite homozygotes 2p²(1 − p)² equals 0.0162 at p = 0.1 and peaks at 0.125 when p = 0.5. (b) Across 800 independent loci with p = 0.5, unrelated pairs expect 100 opposite homozygotes, full siblings (k₀ = 1/4) expect 25 and parent–child pairs (k₀ = 0) expect 0.

Either person can carry the alternate homozygote, giving two possible orders. Across 800 such loci an unrelated pair expects a hundred opposites. Full siblings enter IBD0 only one quarter of the time, reducing the expectation to 25.

### How the KING Estimator Uses Heterozygotes

A different family of estimators compares genotype distances with the observed amount of heterozygosity. At each jointly called biallelic site, encode a genotype as its number of alternate copies. The squared difference between two dosages is zero for a match, one for a heterozygote paired with a homozygote and four for opposite homozygotes.

Let H₁ and H₂ count heterozygotes for the two people on these sites. Let B count sites at which both are heterozygous and O count opposite homozygotes. The number of sites at which exactly one person is heterozygous is H₁ + H₂ − 2B. Each contributes one unit to the sum D of squared dosage differences. Hence D = H₁ + H₂ − 2B + 4O.

For two unrelated draws at a locus of frequency p, the expected squared difference is the sum of two genotype variances, 4p(1 − p). The expected heterozygosity of one person is 2p(1 − p). This factor of two explains the scale in the [between-family KING estimator used by Hail](https://hail.is/docs/0.2/methods/relatedness.html#hail.methods.king). It uses the smaller of the two heterozygote counts as its reference.

Estimated φ = 1/2 − D / [4 × min(H₁, H₂)].

Suppose H₁ = H₂ = 200, B = 120 and O = 10. Then D = 400 − 240 + 40 = 200, giving φ = 0.25. If all genotypes match and the denominator is positive, D is zero and the estimate reaches 0.5. When one sample has no heterozygotes the formula has no denominator. Excess genotype differences can also produce a negative estimate. A negative estimate describes the behavior of a statistic under its reference model. An IBD probability itself cannot be negative.

Why use the smaller count? In the original KING method, the within-family formula used the mean of the two counts. [Manichaikul et al. 2010, Bioinformatics](https://doi.org/10.1093/bioinformatics/btq559) proposed using the smaller count for between-family comparisons because an excess of heterozygotes in one sample can inflate the estimate. In a second example let H₁ = 100, H₂ = 200, B = 80 and O = 5. Then D = 300 − 160 + 20 = 160. Using the mean gives 1/2 − 160/(4 × 150) ≈ 0.233. Using the smaller count gives 1/2 − 160/(4 × 100) = 0.100. The smaller denominator makes the subtraction larger. The difference between the results is a reason to examine why the two heterozygote counts differ (**Figure 7-11**).

![KING squared dosage distance decomposition and within-family versus between-family kinship estimates](../assets/figures/ch07_fig11_king_baseline_v2.png)

**Figure 7-11. The heterozygote baseline in KING.** (a) With H₁ = 100, H₂ = 200, B = 80 shared heterozygotes and O = 5 opposite homozygotes, squared dosage distance D = 160 decomposes into 140 one-heterozygote sites plus 20 from opposite homozygotes. (b) Dividing D by 4 times mean H (150) yields φ = 0.233, whereas dividing by 4 times min H (100) gives the between-family estimate φ = 0.100.

Subtracting both contributions at each of the eighty shared heterozygous sites leaves 140 one-heterozygote sites, and five opposite homozygotes add four units apiece to give D = 160. The between-family calculation then divides that distance by four times the smaller heterozygote count before subtracting from one half.

### Why Recent Kinship Can Resemble Shared Ancestry

Before computing genetic similarity across a cohort, many estimators subtract the sample average dosage from every person's genotype, a step called centering. When all participants share one allele frequency, centering leaves unrelated individuals scattered around zero so the products of their deviations average to zero. When two populations with different allele frequencies are combined, however, subtracting one shared average leaves the first group with a mean below zero and the second group with a mean above zero, although individuals in either group can still fall on both sides of zero. Imagine two equal-sized populations with allele frequencies 0.2 and 0.8 at a marker. The pooled frequency is 0.5, so the pooled expected dosage is one. In the first population the expected dosage is 0.4 and in the second it is 1.6. Subtracting one leaves mean deviations of −0.6 and +0.6 (**Figure 7-12**).

![Expected dosages under pooled centering and resulting spurious residual cross-products](../assets/figures/ch07_fig12_pooled_covariance_v2.png)

**Figure 7-12. A covariance induced by pooled centering.** (a) Two unrelated populations with allele frequencies 0.2 and 0.8 have expected dosages 0.4 and 1.6; subtracting the pooled mean of 1.0 leaves systematic deviations of −0.6 and +0.6. (b) Those shifts induce an expected residual product of +0.36 for two unrelated people from Population 1 and −0.36 for a cross-population pair.

For two unrelated people sampled independently within the first population, the expected product of those deviations is (−0.6) × (−0.6) = 0.36. For a pair drawn one from each population it is −0.36. A calculation centered on the pooled mean has produced a positive signal of similarity among unrelated people.

Across many markers, repeated shifts of this kind create structure in a genotype matrix. The next problem is to find directions that describe the shifts without being told which samples belong to which groups.

---

## Principal Components From First Principles

**Principal component analysis** (PCA) finds weighted combinations of measurements that vary as much as possible across observations, subject to a choice of scale and direction. Intuitively, if each person is plotted as a point in a cloud of marker dosages, the first principal axis points along the direction in which that cloud stretches widest, and the second axis points along the widest remaining spread perpendicular to the first. We can derive both axes for a small dataset without any software.

### Centering Six Samples at Two Variants

For this calculation give each person a row and each variant a column. This is the transpose of the usual Hail MatrixTable layout. **Table 7-2** gives six simulated diploid samples and two biallelic markers. Each entry counts alternate copies.

**Table 7-2. Six people occupy six different positions in a plane of genotype counts.**

| Sample | Marker 1 | Marker 2 | Centered x | Centered y |
|---|---:|---:|---:|---:|
| A | 0 | 0 | −1 | −1 |
| B | 0 | 1 | −1 | 0 |
| C | 1 | 0 | 0 | −1 |
| D | 1 | 2 | 0 | 1 |
| E | 2 | 1 | 1 | 0 |
| F | 2 | 2 | 1 | 1 |

Each column of counts sums to six and has mean one. Subtracting its mean places the center of the cloud at the origin. A sample at the origin would carry one alternate copy at each marker. A zero in a centered column can therefore represent a heterozygote (**Figure 7-13**).

![Raw and centered two-marker genotype scatter plots for six samples A through F](../assets/figures/ch07_fig13_centering_plane_v2.png)

**Figure 7-13. Centering two genotype columns.** (a) Raw dosages for six people A through F from Table 7-2 center around mean (1, 1) (amber diamond). (b) Subtracting 1 from both coordinates shifts the center to the origin (0, 0) while preserving every pairwise distance.

The squared horizontal coordinates sum to four and the squared vertical coordinates also sum to four. The products xy sum to two. Only A and F contribute nonzero products and both products are positive. The two markers tend to vary together in this small sample.

### A Direction That Retains the Most Variation

Imagine laying a ruler through the origin and reading each person's position along it. A ruler placed horizontally records x and discards y. A ruler at a 45-degree angle gives equal weight to the two coordinates. We want the ruler on which the projected points have the largest variance.

A direction with horizontal and vertical components a and b gives each sample a score ax + by. We require a² + b² = 1 to keep the ruler at unit length. Otherwise doubling both coefficients would quadruple the variance without changing direction. The projected mean is zero because both input means are zero.

Expanding the square and adding across the six people gives 4a² + 4ab + 4b² = 4 + 4ab. The square (a − b)² cannot be negative. It equals 1 − 2ab, so ab cannot exceed 1/2. Equal positive weights a = b = 1/√2 attain this bound. The first principal component has scores (x + y)/√2 and a sum of squares of six. It captures 6/8 = 75% of the variation in these two centered columns. A horizontal ruler would have captured only half (**Figure 7-14**).

![Centered genotype projection onto 0 degree and 45 degree axes and projected sum-of-squares curve](../assets/figures/ch07_fig14_projection_variance_v2.png)

**Figure 7-14. Two projections of six genotypes.** (a) Centered genotypes A through F project onto the horizontal axis (0°, SS = 4) and the 45° diagonal PC1 axis (SS = 6, dotted perpendiculars). (b) Across all candidate angles from 0° to 180°, projected sum of squares 4 + 2 sin(2θ) peaks at 6 (75% of total variation) at 45° and reaches its minimum of 2 (25%) at 135°.

<iframe src="../assets/animations/ch07-principal-axis.html" title="Rotating a projection through six centered genotypes" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Rotating a projection through six centered genotypes](../assets/animations/ch07-principal-axis.png)

</iframe>

The points stay fixed as a candidate direction rotates through the origin. The six projections spread farthest along the diagonal. Their squared scores then sum to six, leaving two of the original eight units of squared variation in the perpendicular direction.

### Why an Eigenvector Solves the Problem

With thousands of markers, expanding every square by hand becomes impractical. The products we just computed can be organized into a matrix. Let X be the centered table with samples in rows and markers in columns. The transpose Xᵀ exchanges rows and columns. Multiplying Xᵀ by X takes each pair of marker columns, multiplies their values sample by sample and adds the products. For **Table 7-2** the two rows of XᵀX are (4, 2) and (2, 4).

Let v be a column containing a and b. The six projected scores are Xv. Their sum of squares is (Xv)ᵀ(Xv) = vᵀXᵀXv. Dividing the cross-product matrix by the number of samples minus one gives the sample covariance matrix. The division changes the numerical variance while leaving the best direction unchanged.

Why should the best direction have any special relationship to this matrix? Write S = XᵀX. Multiplying an arbitrary direction v by S generally rotates the arrow as well as stretching it, but along a principal axis the arrow keeps its exact direction and only its length is rescaled, by a factor that may be larger or smaller than one. To see why this happens at a maximum, note that a tiny change from v toward a perpendicular unit vector u rotates the axis. To first order in the angle t, the new vector is v + tu. Expanding its quadratic expression gives vᵀSv + 2t uᵀSv + t² uᵀSu. The length correction needed to keep the vector at unit length affects only terms of order t² or smaller in magnitude. If uᵀSv were nonzero, rotating slightly in one direction would increase the sum of squares.

At a maximum, Sv therefore has no component perpendicular to v. It must point along v, so Sv = λv. A nonzero vector with that property is an **eigenvector** and the multiplier λ is its **eigenvalue**. Multiplying both sides on the left by vᵀ gives vᵀSv = λ because the vector has unit length. The largest eigenvalue identifies the direction of greatest spread.

### Scores, Loadings, and the Second Component

Multiply the two rows (4, 2) and (2, 4) by the direction (1, 1)/√2. The result is (6, 6)/√2, six times the original direction. For the perpendicular direction (−1, 1)/√2 the result is (−2, 2)/√2. The second eigenvalue is two. The two sample variances are 6/5 and 2/5 because we have six people.

Each weight defining an axis is a **loading**. Each person's coordinate on that axis is a **principal component score**. For B, whose centered coordinates are (−1, 0), the scores are −1/√2 and +1/√2. For C they are −1/√2 and −1/√2. B and C coincide on the first axis and separate on the second. Keeping only the leading component deliberately discards their difference (**Figure 7-15**).

![Rotated PC1 and PC2 scores for samples A through F paired with eigenvalue bars](../assets/figures/ch07_fig15_pc_scores_v2.png)

**Figure 7-15. Two samples tied on the first component.** (a) In rotated (PC1, PC2) coordinates, samples B and C coincide at PC1 = −1/√2 ≈ −0.71 (vertical guide) and separate along PC2 = ±0.71. (b) The two eigenvalues partition the total sum of squares of 8 into 6 (75%, sample variance 1.2) on PC1 and 2 (25%, sample variance 0.4) on PC2.

Changing both signs in an eigenvector flips its axis. Two programs can produce mirror images while agreeing on every intersample distance. Equal eigenvalues admit an even larger ambiguity. Any orthogonal rotation within the tied subspace describes the same total variation.

### From Two Columns to a Genome

One way to compute the axes is the **singular value decomposition**. It writes a centered matrix as X = UΣVᵀ. The columns of V are perpendicular unit directions in marker space. The diagonal entries of Σ are nonnegative singular values. Multiplying X by V gives UΣ, the matrix of sample scores. Because UᵀU is the identity matrix, XᵀX = VΣ²Vᵀ. The squared singular values are precisely the eigenvalues we found above.

For genotype counts, marker frequencies also affect the spread of each column. Hail's [Hardy–Weinberg normalized PCA](https://hail.is/docs/0.2/methods/genetics.html#hail.methods.hwe_normalized_pca) uses a particular scaling. For m retained polymorphic biallelic markers let pⱼ be the frequency of the alternate allele among called diploid genotypes at marker j. For a dosage Gᵢⱼ the normalized entry is

Mᵢⱼ = (Gᵢⱼ − 2pⱼ) / √[2pⱼ(1 − pⱼ)m].

The first subtraction centers the column. The factor 2pⱼ(1 − pⱼ) is its expected variance under random pairing. Dividing by √m scales the contribution of all markers together. In the six-person example, m = 2 and both frequencies are one half. The denominator is exactly one. The normalized values coincide with the centered values in **Table 7-2**. At a monomorphic site the denominator would vanish.

Hail assigns a missing entry zero on this centered scale. This is equivalent to substituting the marker mean before centering. It gives the entry no directional contribution. If many entries are missing, a sample can move toward the center of a plot. This imputation for a projection supplies no new called chromosomes for an allele frequency.

---

## When a Component Reflects Ancestry

A principal component describes variation in the matrix supplied to the analysis. It has no built-in knowledge of migrations, pedigrees or laboratory batches. To interpret it as evidence of shared ancestry, we need to examine why particular variants and individuals contributed to it.

At a marker with different group frequencies, individual genotypes can still overlap. The difference in mean dosage can recur across markers. Pedigree and assay information help explain a direction that separates people.

### The Role of Allele Frequency and Linkage

The two populations in our earlier example had different mean dosages. When many loci have such frequency differences, a linear combination can separate the samples even if the allele carried at any one locus is a poor guide to population history. A loading can be positive at one locus and negative at another. The axis can combine evidence in both directions.

Nearby markers may carry much the same information. **Linkage disequilibrium** (LD) is an association between alleles at different loci. If a long chromosome segment is represented by a hundred nearly redundant markers, variation along that segment can receive roughly a hundred votes in a sum of squares. A large loading concentrated in one region deserves investigation before the axis is interpreted as genome-wide ancestry.

LD pruning selects a subset of markers with limited pairwise correlation within specified windows. The squared correlation r² measures how much variation in one standardized dosage is accounted for by a linear prediction from the other. With r = 0.9, r² = 0.81. Removing a redundant marker changes the weighting of genomic regions. Marker frequency, genotyping reliability and long-range LD can still matter after pruning (**Figure 7-16**).

![Squared dosage correlation curve and relative regional votes with and without LD pruning](../assets/figures/ch07_fig16_ld_pruning_v2.png)

**Figure 7-16. Linked markers and repeated weighting.** (a) Shared linear variance r² increases quadratically with dosage correlation r, reaching 0.81 at r = 0.9. (b) Without LD pruning, 100 tightly correlated markers in one chromosomal segment cast roughly 100 votes in a sum of squares compared with 1 vote after pruning or at an independent locus.

Pruning limits repeated contributions from strongly correlated markers within a genomic window, although the remaining loadings can still concentrate in a particular region.

### Fitting Axes and Projecting Relatives

Imagine a cohort with 100 unrelated individuals and 40 members of one extended family. A direction that separates that family from everyone else may account for substantial variation. A close relative can resemble the family cluster because of recent inheritance even when the research question concerns population history over many generations.

A practical strategy is to learn the axes in a set of people who are mutually unrelated at the chosen resolution and who cover the diversity of interest. Save the allele definitions, frequencies, scaling and loadings from that set. For another individual, center and scale the same markers using the fitted values, then multiply by the same loadings. This operation is a **projection**. The new person receives coordinates without moving the axes.

For the first direction in **Table 7-2**, a new genotype vector (2, 0) becomes (1, −1) after subtracting the original means. Its first score is zero and its second score is −√2. The first score alone would place the person at the center despite an unusual combination of genotypes, whereas the second direction exposes that opposing deviation. Recalculating means or reversing an allele for the new sample would change the coordinate system.

### How PC-Relate Uses Individual Allele Frequencies

Return to the pair of unrelated people whose expected product of deviations was 0.36. If we could center each person's dosage at its own population expectation of 0.4, that expected product would fall to zero. Real populations do not divide neatly into two known groups. [Conomos et al. 2016, The American Journal of Human Genetics](https://doi.org/10.1016/j.ajhg.2015.11.022) developed PC-Relate to estimate recent relatedness while accounting for population structure (**Figure 7-17**).

![Pooled versus PC-Relate individual centering bars and expected residual covariance curves across allele frequency](../assets/figures/ch07_fig17_pcrelate_centering_v2.png)

**Figure 7-17. Changing the center in PC-Relate.** (a) Replacing the pooled mean (1.0) with each individual's PC-predicted expected dosage (2μ = 0.4) removes the spurious +0.36 residual cross-product between unrelated Population 1 individuals. (b) After adjustment for ancestry structure, expected residual covariance 4φp(1 − p) scales linearly with kinship φ across allele frequency p.

At each marker, the method models the expected allele frequency for each person using that person's principal component coordinates. Let μᵢ be this estimated frequency for person i at the current marker. The dosage residual is rᵢ = Gᵢ − 2μᵢ. Set sᵢ = √[μᵢ(1 − μᵢ)]. For two people i and j, the [Hail PC-Relate estimator](https://hail.is/docs/0.2/methods/relatedness.html#hail.methods.pc_relate) sums the products rᵢrⱼ over eligible markers and divides by four times the sum of sᵢsⱼ over those markers.

Where does four come from? In the simple case of a shared frequency p, write each dosage as two allele indicators. A cross-product of the two centered dosages contains four pairs of indicators. If a pair shares its allele by descent its covariance is p(1 − p). Independent copies contribute zero in this model. The average probability of sharing across the four pairs is φ. The expected dosage cross-product is therefore 4φp(1 − p). The denominator converts excess covariance back to the kinship scale.

The choice of components matters. An axis dominated by one family could absorb some of the signal we wish to estimate. Too few axes can leave ancestry differences in the residuals. The marker set and the people who defined the axes are part of the relatedness analysis.

How well can this procedure recognize a relative? Conomos and colleagues evaluated 955 people from 20 multigenerational Mexican American pedigrees in the T2D-GENES study. They used 40,297 markers from odd-numbered autosomes and four principal components. At a kinship threshold of about 0.022, the method flagged 99.63% of pairs reported as third-degree relatives or closer. First cousins are third-degree relatives. Calling them second-degree relatives would count as a success in this test. It would count as an error in a test of the exact degree. The investigators observed increasing overlap in estimated kinship for more distant relatives. Both comparisons also depend on the accuracy of the reported pedigrees.

### A Study With Related Participants

Large-scale multi-study harmonization provides a concrete example of how the two calculations can inform each other. [Koenig et al. 2024, Genome Research](https://doi.org/10.1101/gr.278378.123) evaluated relatedness among 4,117 samples using the KING estimator in Hail. After quality filtering and LD pruning, the study used 200,403 single-nucleotide variants. The authors used a kinship threshold of 0.05 in constructing an unrelated subset for PCA.

Imagine a graph in which each sample is a vertex and two vertices share an edge when their estimated kinship exceeds this threshold. An independent set contains no such pair. It is maximal when no additional vertex can be included without introducing an edge. Several maximal sets can exist. For a chain A to B to C, taking B alone or taking A and C both satisfy maximality. One choice retains more people.

The investigators distinguished 3,419 individuals for fitting the components and 698 relatives for projection. They estimated axes across the combined sample of unrelated people and separately within regional groupings. The variants driving differences within one region need not dominate a comparison across the entire study. The counts refer to this stage of the analysis. The threshold reflects the purpose of that study and the estimator used there.

---

## Which Samples Belong in the Analysis?

The first question in sample QC is often phrased as a request for a list of people to remove. Our examples suggest a more precise question. Which observations can contribute to a specified analysis, and how should the analysis account for dependence among them?

In a complete family trio, both parents provide direct genotype information for transmission tests, whereas omitting a parent preserves the child's call but removes one parental observation because one parent's genotype cannot supply the other's. The same trio can support a transmission study while creating correlated observations in a population frequency study.

### What an Ancestry Covariate Can Correct

Suppose an allele has frequency 0.2 in population A and 0.8 in population B. Within each population its frequency is identical in cases and controls. Now recruit cases in proportions 25% A and 75% B, and controls in proportions 75% A and 25% B. The case allele frequency becomes 0.25 × 0.2 + 0.75 × 0.8 = 0.65. The control frequency is 0.35. Recruitment alone has created a difference of 0.30 (**Figure 7-18**).

![Ancestry composition of cases versus controls and stratified versus pooled allele frequencies](../assets/figures/ch07_fig18_stratification_v2.png)

**Figure 7-18. An association created by recruitment.** (a) Cases draw 25% from Population A and 75% from Population B, whereas controls draw 75% from A and 25% from B. (b) Although allele frequencies are identical in cases and controls within Population A (0.20) and within Population B (0.80), pooling creates a spurious frequency gap of 0.30 (0.65 versus 0.35).

This is **population stratification** in an association analysis. [Price et al. 2006, Nature Genetics](https://doi.org/10.1038/ng1847) showed how principal components could account for systematic differences in ancestry between comparison groups. In a regression, adding relevant components as covariates asks how the phenotype varies with genotype among individuals with comparable component values. The adjustment depends on how well the axes capture the confounding variation.

If every case was processed on one instrument and every control on another, a component might also track the instrument. Without overlap in the design it can be impossible to separate a biological effect from the technical difference. A component plot gains meaning when compared with collection site, assay, family and coverage information. The axes reflect the particular people and markers included. They cannot determine an individual's social identity.

### Keeping a Family Together

A study of transmission needs relatives. Removing a parent to obtain an unrelated sample could eliminate the observation that makes the study informative. A population association study may instead select a subset or use a model that allows correlated outcomes among relatives. Principal components that adjust for broad ancestry differences do not in general eliminate dependence due to recent kinship.

Suppose two samples have an estimated kinship near 0.5 and almost every genotype matches. The pair might represent two aliquots from one person or identical twins. Genotypes alone may be unable to resolve the difference. Accession records, collection dates and independent identity checks can distinguish explanations with very different consequences for consent and analysis.

For each decision, separate the observed signal, a plausible explanation and the corroborating evidence. The decision may apply to one genotype, one assay, one pair of samples or one analysis. Excluding a person from every use of a resource is a much broader conclusion.

### Revisiting the Original Sample

The sample with a 60% call rate had a genotype at every target on its own panel (**Figure 7-1**). It can contribute to a comparison restricted to the shared targets. Treating the remaining positions as reference calls would invent forty observations. Excluding the sample would discard sixty valid ones.

The unexpected pair calls for a comparison of IBD patterns and pedigree information. The point far from its neighbors calls for a study of the markers, relatives and technical variables that shaped the axes. In all three cases, the most useful result of quality control is an account of which measurements support which inferences.
