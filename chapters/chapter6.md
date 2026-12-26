# Chapter 6. Combining VCFs in Hail and Interpreting Allele Frequencies

Two teams sequenced three people each. At an autosomal site called L1, the North team reported one copy of a C allele among four called chromosomes. The South team sent a file with no record at L1. A student pooled the six people and reported a frequency of 1/12. A second student kept the original estimate of 1/4. What evidence would settle the disagreement?

Population allele-frequency calculations begin once a genotype matrix already exists. Here we have to build that matrix. The files come from different studies, the samples occupy different columns and the laboratories may have made different decisions about which sites to report. The arithmetic of an allele frequency takes one division. Most of the scientific work lies in deciding which copies enter that division.

North and South are fictitious study names. The letters A through F identify new samples in a teaching example. Neither study label specifies genetic ancestry.

---

## What Was Missing From the Second Study?

The North team can show us a line of text, complete with a field for each sample. South has no such line. Before interpreting that difference, consider how much information a laboratory can discard when it prepares a file of variant sites.

Suppose all three people in South had complete reference calls. They would contribute six chromosomes and no alternate copies. A laboratory reporting only sites with a nonreference call could omit this row.

Suppose instead that none of the three samples had enough coverage for a call. How would the two reports differ if the laboratory listed only sites with a nonreference call?

### The Three Possible Meanings of an Empty Cell

The Variant Call Format (VCF) uses integer indices for the genotype field GT. At a T-to-C site the index 0 refers to T and 1 refers to C. A diploid 0/0 call reports two reference copies. It is a positive assertion about the genotype, with whatever uncertainty accompanied the call. A diploid ./. records a missing genotype. Two allele slots exist in the notation and neither has an assigned allele.

A third situation arises when the entire site is absent from a file. Imagine a laboratory that reports a site only if at least one of its samples carries a nonreference allele. South might have obtained three excellent reference calls. Alternatively, coverage might have failed in every sample. Both histories can produce the same file (**Figure 6-1**).

![All reference calls and all missing calls both lead to omission of L1.](../assets/figures/ch06_fig01_lost_row_v3.png)

**Figure 6-1. Two histories lead to the same missing row.** Two rectangular diploid genotype-card tracks compare all-reference calls (`T|T`) with all-missing calls (`?|?`) across D, E and F; a report limited to sites with a nonreference call omits L1 in both cases. Only the upper six solid tiles carry known bases.

These three observations have different consequences. An accepted 0/0 adds two to the allele number. An unresolved ./. adds zero. An absent row prompts a question about the reporting policy. The answer may require information that the file no longer contains.

### The Dimensions of a Hail MatrixTable

Hail represents many genetic datasets as a [MatrixTable](https://hail.is/docs/0.2/hail.MatrixTable.html). Imagine a ledger with one row per variant record and one column per sample. Each intersection, called an entry, can hold a genotype, the number of reads and the quality of the call. A row key identifies a variant, often by its genomic locus and ordered list of alleles. A column key identifies a sample. A key is the information by which two records can be matched.

A person's study membership belongs on the column. A genomic annotation shared by every sample belongs on the row. A summary of the entire release can be stored once as a global field. These distinctions determine which pieces of information must be reconciled when studies meet.

To find the frequency at one variant, keep its row fixed and visit the entries across columns. To find the call rate of one person, keep a column fixed and visit entries down the rows. Both operations reduce many values to one summary. Hail calls this reduction an aggregation. Sample quality control follows the second direction.

Consider the first three people at two sites, L1 and L2. Two calls across the first row supply four chromosomes. Down the last column, one call in two opportunities gives sample C a call rate of 1/2 (**Figure 6-2**).

![Dosage dots for A, B and C highlight two complete calls across L1 and one down C.](../assets/figures/ch06_fig02_aggregation_v2.png)

**Figure 6-2. A row and a column answer different questions.** For North, an open circle marks a reference homozygote. Filled circles encode alternate dosage. A cross marks an unresolved call. Reading across L1 gives two complete genotypes. Reading down sample C gives one complete genotype at two sites.

---

## Which Axis Does a New File Extend?

Three files can describe three chromosomes from one group of people, three groups of people sequenced over the same regions, or three individuals with separate records of confidence in the reference sequence. Each case calls for a different operation. Inspecting the sample names, genomic intervals and header definitions tells us which axis should grow.

North contributes three specimen columns. South supplies three different people. Matching variant rows lets each row describe all six sample positions.

### The Same People at Different Loci

Suppose one file describes chromosome 1 and another describes chromosome 2 for A, B and C in that order. With 80 rows in the first file and 120 in the second, the combined matrix has 200 rows and three columns. A locus on chromosome 1 gains no additional people when chromosome 2 arrives.

Hail's [VCF importer](https://hail.is/docs/0.2/methods/impex.html#hail.methods.import_vcf) supports a collection of files partitioned by variants. The sample identities and order must agree, as must the interpretation of the fields. If the second file orders its samples C, B, A, simply borrowing the first header would assign C's observations to A. A header can name a column. It cannot move its data (**Figure 6-3**).

![C and A exchange positions around B before rows from chromosomes 1 and 2 are stacked.](../assets/figures/ch06_fig03_sample_order_v2.png)

**Figure 6-3. Sample order determines which observations belong together.** On the left, each path follows one sample through the second file. On the right, the two colors distinguish chromosomes. Once the data columns match the first file, the two chromosome intervals can occupy consecutive rows.

Overlapping intervals create another hazard. If both files contain a boundary variant, stacking their rows can count it twice in a later burden analysis. Checking that a row key identifies one intended record is part of defining the matrix.

<iframe src="../assets/animations/ch06-sample-order.html" title="Following sample columns through a change of order" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![A and C trade places with their data intact, so both files now read A, B, C.](../assets/animations/ch06-sample-order.png)

</iframe>

In the second file, sample C moves with its data column so that both sets of rows align under one shared header.

### Different People at the Same Loci

Now suppose North has columns A, B, C and South has D, E, F. Each contains 100 distinct row keys, of which 80 occur in both. Joining the columns creates six columns. The number of rows depends on a choice about which variants are eligible.

An **inner join** keeps the intersection, giving 80 rows. An **outer join** keeps the union, giving 100 + 100 − 80 = 120. For the 20 North-only rows, the three South entries lack observations from that file. The reverse holds for the 20 South-only rows. Hail's [column union](https://hail.is/docs/0.2/hail.MatrixTable.html#hail.MatrixTable.union_cols) uses an inner row join by default. Its outer option leaves the new entry fields missing where a row was absent. The inputs need compatible field types and keys (**Figure 6-4**).

![Eighty shared rows lie between twenty North-only and twenty South-only rows.](../assets/figures/ch06_fig04_row_support_v2.png)

**Figure 6-4. The join determines which variants survive.** Each group of three columns belongs to one study. The middle band contains the shared keys. The hatched corners are entries with no matching row in the other file. The outer join keeps both flanks.

This choice can alter a discovery. In files that list only segregating variants, requiring a row in both studies can remove precisely the alleles seen in only one study. Keeping all rows preserves those candidates while leaving their frequencies in the second study unresolved.

Before adding columns, establish that the sample sets are disjoint. A participant enrolled twice can appear under two identifiers. Two aliases for one genome would give that genome twice the weight in a cohort frequency.

### What Makes Two Rows the Same Variant?

At the same reference position, a row with alleles [T, C] and a row with alleles [T, G] have different keys. Joining on position alone would equate two biologically distinct substitutions. Joining on the complete row key keeps them apart. To describe a single site with three alleles we would need to construct a common allele list and translate the genotypes into it.

The reverse problem occurs in a run of repeated bases. In a stretch of four consecutive As, deleting any one A can leave exactly the same sequence. Laboratories may record the deletion at different positions. Normalization chooses a consistent representation, usually trimming redundant sequence and moving an indel to the leftmost equivalent position on the same reference assembly (**Figure 6-5**).

![Replacing T with C and replacing T with G produce distinct alleles. Deleting the first or last A of AAAA leaves AAA.](../assets/figures/ch06_fig05_equivalence_v2.png)

**Figure 6-5. Variant identity depends on the sequence.** The two substitutions on the left produce different bases at one position. On the right, placing a gap at opposite ends of the repeat gives the same sequence after the gap is removed.

A useful test reconstructs the sequence obtained by applying each allele to the surrounding reference. If the reconstructed sequences differ, equal coordinates did not establish equivalence. If they agree, different raw keys may reflect the choice of representation. Reference genome builds, chromosome names and the handling of multiallelic records all matter before matching rows.

<iframe src="../assets/animations/ch06-repeat-gap.html" title="Moving a deletion within a run of four bases" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![All four gap placements leave the same three A bases.](../assets/animations/ch06-repeat-gap.png)

</iframe>

The gap moves along the alignment while the sequence read from the remaining bases stays the same. A sequence comparison can reveal a match that the recorded coordinates hide.

### One Local Index and Two Global Alleles

Consider a sample whose local list is [T, G]. Its local genotype 0/1 contains T and G. After adding another study, the shared list is [T, C, G]. The same person now has genotype 0/2. Copying the original integers directly would turn a G into a C.

A **local allele map** gives the shared index of each allele in the sample's own list. In this example the map is [0, 2]. Look up each local genotype index in the map. The first returns 0 and the second returns 2. In the Hail VariantDataset representation, LA holds that map and LGT is a local genotype. Hail's [local-to-global conversion](https://hail.is/docs/0.2/vds/hail.vds.lgt_to_gt.html) implements this lookup.

The distinction extends to arrays of read counts and likelihoods. A depth for the second local allele belongs to G. A likelihood for two copies of G must occupy the slot for the corresponding global genotype if the array is expanded. A row can be rectangular and still contain local fields.

Why keep a separate list for each sample? With m alleles there are m ways to choose two identical copies and m(m − 1)/2 ways to choose two different copies without regard to order. Together these give m(m + 1)/2 possible unphased diploid genotypes. The local list [T, G] needs three likelihoods. The shared list [T, C, G] needs six. At a site with 100 alleles, a full array would need 5,050 values per person. Keeping the local list also tells us which genotypes the original caller considered. A missing likelihood for C/C gives us no reason to assign that genotype probability zero ([Poterba et al. 2025, Bioinformatics](https://doi.org/10.1093/bioinformatics/btae746)) (**Figure 6-6**).

![TT, TG and GG occupy three solid cells in the 3×3 shared lower-triangular grid beside three unmeasured C-containing cells.](../assets/figures/ch06_fig06_likelihood_space_v3.png)

**Figure 6-6. Only three of six shared genotypes have local likelihoods.** Aligned lower-triangular grids compare the local `[T, G]` genotype space (left) with the shared `[T, C, G]` space (right), where G shifts from index 1 to 2. Solid tiles mark the three genotypes carried over from the local list, whereas dashed tiles mark genotypes involving C for which the local caller supplied no likelihood.

<iframe src="../assets/animations/ch06-local-alleles.html" title="Mapping local allele indices into a shared allele list" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![The local index 1 for G becomes 2 in the shared list.](../assets/animations/ch06-local-alleles.png)

</iframe>

The letters carried by this person remain T and G. Adding C to the shared allele list changes the index assigned to G. The local allele map preserves the sample’s genotype by replacing local index 1 with shared index 2.

---

## How a Sparse Record Becomes a Genotype

A matrix with a million sites and ten thousand samples has 1,000,000 × 10,000 = 10,000,000,000 possible entries. At a site with one alternate copy, thousands of entries may say 0/0. How could we avoid writing out these repeated values while retaining evidence about the people who contributed them?

### Dense Matrices and Sparse Evidence

A **dense matrix** allocates a place for every row and column combination. An explicit missing value can occupy that place. A **sparse matrix** stores selected entries and a rule for interpreting omitted positions. In an ordinary numerical matrix, an omitted value often means zero. Genetic data require a more precise rule. Zero alternate copies and zero information are distinct observations.

A multisample VCF usually has a field for every sample on each retained variant row. In that sense it is dense across samples. The same file may say nothing about most positions in the genome. In that second sense it is sparse across positions. An all-sites VCF can explicitly include nonvariant positions too (**Figure 6-7**).

![Two contiguous six-sample rectangular strips carry explicit no-calls while a dashed band marks positions omitted from a variant-only file.](../assets/figures/ch06_fig07_sparsity_v3.png)

**Figure 6-7. A file can be dense across people and sparse across sites.** Along the broken genomic coordinate axis, the two amber markers locate retained variant rows L1 and L2, each holding a contiguous strip of six sample cells (sky for called genotypes, crosses for explicit no-calls). The dashed band between them marks omitted positions that carry no sample fields in a variant-only file.

The expressions “dense VCF” and “sparse VCF” therefore need a definition. Ask which genomic positions receive rows, which samples receive entries and whether omitted calls are recoverable. Compressing a file changes its size in bytes. It need not change any of these answers.

### Reference Confidence in a gVCF

A genome VCF (gVCF) can retain evidence about positions where a sample showed no alternate allele. Many producers compress stretches of similar reference confidence into a **reference block**. The record marks a starting coordinate and an inclusive end, often in the INFO field END. The sample fields summarize evidence over the interval. A symbolic allele such as `<NON_REF>` can represent an unspecified alternative in this model. It does not identify a particular observed substitution.

A block is a summary, so its fields need interpretation. A minimum depth over a block and a read depth at one position answer different questions. A region can also contain no-call intervals or gaps. Only a block that supports a usable reference genotype under the analysis criteria can supply reference copies.

For a new variant discovered in another sample, the block lets us ask retrospectively what evidence existed here. This is information that a file of variant sites alone can lose.

### Combining Reference Blocks in Hail

Hail's [VariantDataset](https://hail.is/docs/0.2/vds/index.html), abbreviated VDS, separates reference blocks from variant entries. The reference matrix records where blocks begin for individual samples and how far they extend. The variant matrix records observations at variant loci with the allele information needed to interpret local indices. The two matrices describe the same samples.

A combiner can bring together compatible gVCFs and existing VariantDatasets. At a site with several alternative alleles across samples it constructs a shared allele representation while retaining sample-specific information. The reference blocks remain available separately. Keeping them as intervals avoids expanding long runs of reference calls each time more samples arrive.

Return to locus L1. The North file contains a T-to-C substitution and the calls A = 0/1, B = 0/0 and a missing call (./.) for C. In South, imagine a reference block for D covering positions 90 through 120 and one for E covering positions 100 through 109 on the same chromosome. L1 lies at position 100. Both blocks support a diploid reference call and pass the same quality criteria. F has a block ending at position 99 and no evidence at 100 (**Figure 6-8**).

![Variant entries and reference blocks resolve four calls at L1, leaving C and F unresolved.](../assets/figures/ch06_fig08_vds_v2.png)

**Figure 6-8. Two sources contribute to the same row.** Variant records supply the North entries. Reference evidence supplies D and E at L1. The missing call for C and the lack of a covering record for F both leave the genotype unresolved.

A joint analysis can now select a set of variant sites and recover the relevant evidence across people. A statistical caller may also use likelihoods and a population model to reconsider genotypes. Combining records, changing their storage and making a new genotype decision are three operations whose effects can be examined separately.

### When a Block Covers the Locus

To recover a genotype at L1, first look for a variant entry for the sample at position 100. In its absence, examine the sample's reference information. A block beginning at 90 and extending through 120 covers 100 even though it has no line beginning there. E's block includes its first position. F's block cannot be extended past its last position. The reconstructed South calls are 0/0, 0/0 and missing.

The original North genotypes supply one copy of C among four called copies. D and E add four reference copies. With all six people considered, AC = 1, AN = 8 and AF = 1/8. The maximum AN would be 12. Two of the six people still lack calls. Hail's [conversion to a dense MatrixTable](https://hail.is/docs/0.2/vds/hail.vds.to_dense_mt.html) makes the sample positions explicit at variant sites. The uncertainty for F survives the change in representation.

How far upstream must we search to recover D's call? Suppose we split each long block into pieces of at most 15 bases, retaining its original summary in each piece. D's first piece now spans 90 through 104. Any piece covering 100 must start at 100 − 15 + 1 = 86 or later because a piece starting at 85 ends by 99. A reader can therefore limit its search for starts to positions 86 through 100. Splitting blocks creates more records but shortens the search, an example of the tradeoff described by [Poterba et al. 2025, Bioinformatics](https://doi.org/10.1093/bioinformatics/btae746). The evidence for the genotype stays the same (**Figure 6-9**).

![D spans 90 through 120. Its first piece ends at 104. The earliest possible start for a 15-base block covering 100 is 86.](../assets/figures/ch06_fig09_search_limit_v2.png)

**Figure 6-9. A limit on block length narrows the search.** Splitting D’s block preserves coverage at position 100. The last two tracks show the boundary for a 15-base block. A start at 85 falls short, whereas a start at 86 can reach the query.

<iframe src="../assets/animations/ch06-reference-blocks.html" title="Recovering diploid calls from reference blocks at position 100" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![D and E have blocks covering position 100, while F does not.](../assets/animations/ch06-reference-blocks.png)

</iframe>

At position 100, D contributes two reference copies from a block that began earlier. E contributes two more from a block beginning at that position. F has no supporting entry there. Only the two supported reference calls enlarge the denominator.

### The Evidence That a Merge Cannot Recover

Suppose instead that South supplied only a variant-only VCF. An outer join keeps L1 but offers no basis for assigning D and E two reference copies each. From the files alone we can report the observed ratio 1/4 in North, with South unassessed. Substituting three reference calls for the missing South entries would give 1/10. Replacing C's explicit missing call as well gives the first student's 1/12. Neither replacement follows from the observed data (**Figure 6-10**).

![Four diploid genotype-tile rows paired with AF bars show dilution from 0.250 (1/4) to 0.125 (1/8) with blocks and unsupported 0.100 (1/10) or 0.083 (1/12) without them.](../assets/figures/ch06_fig10_evidence_v3.png)

**Figure 6-10. Every extra pair needs evidence.** Each row pairs rectangular diploid genotype tiles across samples A through F with the resulting allele number (AN) and horizontal allele frequency bar (AF = 1 / AN). Above the horizontal rule, North alone yields 1/4 (0.250) and South reference blocks for D and E bring supported calls to 1/8 (0.125). Below the rule, dashed tiles and bars mark unsupported assumptions that dilute the estimate to 1/10 (0.100) or 1/12 (0.083).

A real example of this distinction comes from the harmonization of the Human Genome Diversity Project and the 1000 Genomes Project. [Koenig et al. 2024, Genome Research](https://doi.org/10.1101/gr.278378.123) describe how sample gVCFs entered a larger joint analysis, how the Hail combiner produced a VDS and how investigators used a dense matrix for subsequent analysis. The original inputs retained information that would have been lost in lists of study-specific variant sites.

---

## Recounting Alleles After a Merge

We can reconstruct exactly which numbers in the combined dataset are observations and which are consequences of a counting rule. A useful audit starts from the genotypes and ignores all frequencies imported from the two files. We will return to the original annotations once we have an independent result.

At L1 we counted one C among eight called chromosomes. Can those same six people supply a different denominator at a second site?

### Counting Genotypes One Copy at a Time

At locus j, let cᵢ be one when sample i has an accepted complete genotype and zero otherwise. Let mᵢ be its expected ploidy at this locus. For each accepted genotype let dᵢ be the number of copies of the allele of interest. A missing call contributes zero to both sums. For convenience set its contribution dᵢ to zero without assigning a genotype. Then

AN = Σᵢ cᵢmᵢ,   AC = Σᵢ cᵢdᵢ,   AF = AC/AN when AN > 0.

For N diploid people and K accepted calls, AN = 2K and the maximum possible value is 2N. A 0/0 contributes (AC, AN) = (0, 2), a 0/1 contributes (1, 2) and a 1/1 contributes (2, 2). A missing diploid call contributes (0, 0). In particular, changing ./. to 0/0 changes AN alone at that row. Changing ./. to 0/1 changes both counts.

At a second locus, L2, suppose the calls for A through F are 0/0, 0/1, 1/1, 0/0, ./. and 0/1. Try counting from left to right. After D the totals are AC = 3 and AN = 8. E leaves both totals unchanged (**Figure 6-11**).

![A missing call adds neither count. At L2 the path pauses at three alternate copies among eight after D and E, then ends at four among ten.](../assets/figures/ch06_fig11_increments_v2.png)

**Figure 6-11. A missing call leaves both running counts unchanged.** (a) A complete genotype adds two to AN. A missing genotype adds nothing to either count. (b) At L2, D adds two reference copies. The ring marks the total after E, whose missing call leaves the point where D put it. F adds one alternate copy and two copies in all.

We use complete calls throughout. A partial call such as 0/. requires an explicit policy and knowledge of how the importer handles it. A study counting individual observed alleles could retain one copy. A study requiring a complete diploid genotype would omit both. Even an apparently simple check for an even AN assumes a particular policy and ploidy.

### One Cohort and Two Denominators

**Table 6-1** brings the calls at both autosomal loci together. The symbols 0 and 1 refer to the reference and first alternate allele at each respective site. Both loci are within the intended scope of both studies. The calls already reflect the available reference evidence and quality filters.

**Table 6-1. Six diploid people supply different numbers of observations at two loci.**

| Locus | A | B | C | D | E | F | AC | AN | AF |
|---|---|---|---|---|---|---|---:|---:|---:|
| L1 | 0/1 | 0/0 | ./. | 0/0 | 0/0 | ./. | 1 | 8 | 0.125 |
| L2 | 0/0 | 0/1 | 1/1 | 0/0 | ./. | 0/1 | 4 | 10 | 0.400 |

The maximum is 12 at both sites. At L1 two people lack calls, so AN = 12 − 4 = 8. At L2 one lacks a call, so AN = 12 − 2 = 10. The alternate count at L2 is 0 + 1 + 2 + 0 + 1 = 4. If the only missing call at L2 were later established as 0/0, the estimate would become 4/12. A 0/1 would give 5/12. If it were 1/1, it would become 6/12. Knowing the missing person's ploidy alone cannot distinguish those outcomes (**Figure 6-12**).

![Five observed L2 genotype tiles and three dashed hypothetical calls for E yield full-cohort AFs of 0.333, 0.417 and 0.500 around the observed 0.400.](../assets/figures/ch06_fig12_missing_e_v3.png)

**Figure 6-12. One unresolved person leaves three possible outcomes at L2.** (a) Five observed diploid tiles account for four alternate copies among ten chromosomes, while three dashed candidate tiles show the possible complete genotypes for unresolved sample E. (b) Across all twelve copies (AN = 12), the resulting alternate allele frequencies (4/12 = 0.333, 5/12 = 0.417 and 6/12 = 0.500) bracket the observed five-person estimate (4/10 = 0.400, dashed line).

At L1 the two unresolved people have four chromosome copies between them. If k of those four copies are C, the full six-person frequency is (1 + k)/12. As k runs from zero to four, the frequency ranges from 1/12 to 5/12. This interval enumerates possibilities for missing data. A confidence interval for random sampling from a larger population asks a different question.

<iframe src="../assets/animations/ch06-missing-copies.html" title="Bounding the frequency across all six people at L1" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Four unresolved copies allow a full-cohort frequency from 1/12 to 5/12.](../assets/animations/ch06-missing-copies.png)

</iframe>

Each step assigns one more C to the four unresolved copies. The assignments describe possible completions of the data. None changes the observed count.

Coverage can vary with local sequence, alignment difficulty and capture design. The same depth can also yield a different genotype quality because the reads disagree. These mechanisms change the number of usable calls while the enrollment list stays fixed. In a region with different expected ploidies or different eligibility by design, even the maximum AN can vary.

### Why an Average of Frequencies Can Fail

At L2 North contributed three alternate copies among six chromosomes. South contributed one among four. Intuitively, a weighted average lets the larger denominator pull the combined estimate closer to the study that supplied more chromosomes. The simple mean of their frequencies is (0.50 + 0.25)/2 = 0.375. The combined estimate is 0.400. A mean over studies gives each study one vote. A mean over chromosomes gives the study with six called copies more influence (**Figure 6-13**).

![Four summary bars and the linear weighting curve show how equal study weights (0.375) differ from equal chromosome weights (0.400) between South (0.250) and North (0.500).](../assets/figures/ch06_fig13_weight_v3.png)

**Figure 6-13. The weight assigned to North changes the estimate.** (a) Zero-based bars compare the South-only frequency (0.250), the equal-study average (0.375), the equal-copy pooled estimate (0.400) and the North-only frequency (0.500). (b) Across continuous North weights from 0 to 1, giving each called chromosome equal weight sets w = 6/10 = 0.6 and shifts the estimate from 0.375 to 0.400.

To derive the weights, replace each count by its frequency times its denominator. If the study frequencies are p₁ and p₂ and their allele numbers are n₁ and n₂, the pooled frequency is

(n₁p₁ + n₂p₂)/(n₁ + n₂).

This identity requires compatible alleles, disjoint samples and frequencies calculated from the same calls as the counts. It need not recover a frequency estimated from likelihoods. If a study supplied no calls, its frequency is undefined. Pool its zero counts directly. If both studies supplied no calls, the combined frequency is undefined too.

A target population could assign different weights to the two studies. Those weights require a sampling argument about the people we want to describe. The number of called chromosomes describes the data in hand.

<iframe src="../assets/animations/ch06-study-weight.html" title="Shifting weight from studies to chromosomes at L2" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![Giving every called copy equal weight raises the estimate from 0.375 to 0.400.](../assets/animations/ch06-study-weight.png)

</iframe>

Each called chromosome gets the same weight in the pooled estimate. The marker moves toward North because North supplies six of the ten observations.

### Which Allele Did the Number Describe?

At L1 seven of the eight called copies are T and one is C. Hail's [call statistics](https://hail.is/docs/0.2/aggregators.html#hail.expr.aggregators.call_stats) use the ordered allele list [T, C], yielding AC = [7, 1], AF = [0.875, 0.125] and AN = 8. Adding the counts gives eight. Adding the two frequencies gives one. These checks can detect a denominator error even when every entry looks plausible.

For [T, C, G], consider calls 0/2, 1/2 and 0/0. The resulting count vector is [3, 1, 2] and AN is six. An alternate-only AC field in a VCF contains [1, 2]. Taking the first component from each array would compare different alleles. Nor does adding the two alternate counts give the number of carriers. Here two people carry three nonreference copies between them (**Figure 6-14**).

![Three diploid genotype cards tally into ordered allele counts of 3 T, 1 C and 2 G, distinguishing Hail AC [3, 1, 2] from VCF AC [1, 2].](../assets/figures/ch06_fig14_allele_counts_v3.png)

**Figure 6-14. Allele counts preserve the order of the allele list.** Three rectangular diploid genotype cards on the left tally into ordered allele-count bars (0: T = 3, 1: C = 1, 2: G = 2) on the right. Scope brackets separate Hail AC (`[3, 1, 2]`, including the reference count) from VCF AC (`[1, 2]`, alternate alleles only); the middle heterozygote (`1/2`) contributes one copy to each alternate count.

The [VCF specification](https://samtools.github.io/hts-specs/VCFv4.5.pdf) gives a further reason to inspect the header. Its reserved INFO field AF describes an estimate from primary data. In practice a producer may report a frequency derived from calls or add an external reference frequency under a separate definition. Record the estimator, population and release that a field represents.

### What Filtering Does to a Reported Frequency

Suppose B's heterozygous call at L2 fails a revised quality criterion. Its removal takes away one alternate copy and two total copies. The new estimate is 3/8 = 0.375. If instead D's reference call alone had failed, the result would have been 4/8 = 0.5. The same reduction in AN can move AF either way (**Figure 6-15**).

![AF bars move from 0.400 to 0.375 without B or 0.500 without D, explained by stacked ALT and REF chromosome copy counts dropping from AN = 10 to AN = 8.](../assets/figures/ch06_fig15_filter_v3.png)

**Figure 6-15. A filter can move the frequency in either direction.** (a) Zero-based AF bars show the initial pooled frequency (0.400, dashed line) falling by 0.025 when heterozygous sample B (0/1) is excluded (0.375) and rising by 0.100 when reference homozygote D (0/0) is excluded (0.500). (b) Stacked ALT and REF copy bars show that both exclusions cut the denominator from AN = 10 to AN = 8, while only excluding B removes an alternate copy.

An inherited row annotation may still say 0.400 in both cases. A calculation across the retained entries is what connects a reported frequency to a specified sample set and genotype filter. If the probability of passing depends on which allele a person carries, that recalculation accurately describes accepted calls but can still misrepresent the underlying cohort.

---

## Private, Rare, and Common Alleles

Only North contributed an observed C at L1. Does that make the allele private to North? Would the answer change if South sequenced a thousand more people? These questions concern a comparison set as much as the allele itself.

North supplies the only observed copy of C. South supplies four reference copies and one unresolved genotype. The pooled observation is a singleton relative to these eight called chromosomes.

### A Singleton in One Study

A **singleton** is an allele observed exactly once in the specified collection of called chromosomes. A **private allele** is confined, in the observed data, to one named individual, family or group relative to specified comparison groups. The designation needs both a unit and a comparison. Ten copies in one family and none in the families compared can qualify as private to that family. Ten copies cannot qualify as a singleton.

At L1, C is a singleton in the pooled calls. It appears only in North among the genotypes we can assess, with four called chromosomes in South. If D and E had no evidence either, South would contribute zero assessed chromosomes. Describing C as private on the strength of that comparison would imply a test we never made.

Some software counts a nonreference allele observed once as a private allele in a sample summary. A study comparing populations may use the same word for alleles restricted to one population regardless of copy count. Expressing the definition in counts makes the two uses easy to distinguish.

### How Likely Is a Second Observation?

Imagine that an allele has frequency p = 0.001 in a comparison population. A randomly sampled chromosome misses it with probability 0.999. Under independent draws the probability that all n chromosomes miss it is (1 − p) raised to the power n. The probability of at least one observation is therefore 1 − (1 − p)ⁿ.

With 100 called chromosomes the chance of observing the allele at least once is about 9.5%. With 3,000 it is about 95.0%. The population frequency has stayed constant. The description “observed only in the discovery study” will often change as the reference panel grows (**Figure 6-16**).

![Detection rises from 9.5 percent at 100 chromosomes to 95.0 percent at 3,000.](../assets/figures/ch06_fig16_detection_v2.png)

**Figure 6-16. A larger comparison sample can reveal an apparently private allele.** The rising curve gives the chance of at least one observation at a population frequency of 0.001. The falling curve gives the chance of missing the allele on every independent draw.

Relatives can contribute correlated chromosomes. Poor detection of the alternate allele can also make these calculations optimistic. A more informative report names the comparison groups, gives AC and AN in each and specifies the genomic regions in which the allele could have been detected.

<iframe src="../assets/animations/ch06-first-hit.html" title="Following the first observation across growing samples" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![At a frequency of 0.001, about 95% of samples of 3,000 chromosomes include the allele.](../assets/animations/ch06-first-hit.png)

</iframe>

The curve gives the probability of detection across repeated samples. A study moves out of the group with no observations as soon as its first copy appears.

### Frequency Cutoffs and the Minor Allele

The **minor allele frequency** (MAF) at a biallelic site is the smaller of p and 1 − p. If the alternate allele has frequency 0.998, the reference allele is rare and the MAF is 0.002. The reference sequence supplies a coordinate system. It does not guarantee that its allele is more frequent or ancestral.

As a study convention, we might call a variant rare below 1% MAF, low frequency from 1% up to 5%, and common at 5% or above. Different analyses choose different boundaries. At multiallelic sites, name the particular allele and its frequency before applying a threshold. Pooling several rare alleles can obscure the distinction (**Figure 6-17**).

![Minor allele frequency peaks at one half and falls to 0.002 at an alternate frequency of 0.998.](../assets/figures/ch06_fig17_minor_v2.png)

**Figure 6-17. Either allele can be the minor allele.** (a) The less frequent allele switches at the midpoint. (b) The enlarged right end shows how the reference allele meets the example rarity criterion when the alternate allele is very common.

A group-private allele can be common within that group. Conversely, an allele present at low frequency in many populations can be rare in every one and private to none. At L1 a single observed copy gives an estimate of 12.5%. In eight chromosomes the smallest possible positive frequency is already 12.5%. This small example has little power to resolve a 1% boundary.

---

## What Allele Frequency Can Tell Us About Selection

Population frequencies are records of births, deaths, migration, inheritance and chance. A large molecular consequence may affect reproductive success. It may also occur late in life or affect a trait that has little bearing on reproduction. To connect an observed frequency to a biological explanation we need to specify what is being measured.

Begin with an allele occupying one tenth of the haploid population. Give its carriers a two percent reproductive disadvantage. After weighting contributions and normalizing, the predicted frequency falls slightly.

### Fitness and the Change in Frequency

In population genetics, fitness measures expected reproductive contribution relative to a reference. A **selection coefficient** describes a relative fitness difference under a specified model. Consider a simple haploid population with two alleles. Give the reference type relative fitness 1 and the alternative relative fitness 1 − s. For s > 0 the alternative contributes fewer descendants on average. This is an example of **purifying selection**.

If the alternative initially occupies fraction p, its expected contribution after selection is proportional to p(1 − s). The other type contributes 1 − p. The sum is 1 − ps. Dividing by that sum gives the new frequency p′ = p(1 − s)/(1 − ps). Subtract p and simplify to obtain

p′ − p = −sp(1 − p)/(1 − ps).

For p = 0.10 and s = 0.02, the predicted frequency is 0.098/0.998 ≈ 0.09820. The disadvantage is 2% in relative fitness, yet the frequency falls by about 0.18 percentage points in one generation. The normalization accounts for the change in total reproductive contribution.

Human autosomal alleles occur in pairs. A diploid model must assign fitness to both homozygotes and the heterozygote. A recessive fitness cost can be largely hidden in heterozygotes when an allele is rare. Random transmission in a finite population also produces genetic drift. A low count in today's cohort cannot identify s without assumptions about mutation, dominance and population history.

Repeated application of the same rule gives the trajectory over 50 generations. At a starting frequency of zero or one, no change is possible under selection alone because only one type is present (**Figure 6-18**).

![The deterministic trajectory declines. The one-generation loss is small near frequencies of zero and one and largest near the middle.](../assets/figures/ch06_fig18_fitness_v2.png)

**Figure 6-18. The same fitness cost produces different frequency changes.** (a) The curve follows a haploid population from an initial frequency of 0.10 over successive generations. (b) The curve gives the loss in percentage points over one generation for different starting frequencies. Both use a constant disadvantage of 2% and omit drift.

### A Trait Effect Has Its Own Units

An **effect size** measures how much a specified outcome differs with genotype under a model. Let Y be a quantitative trait and G the number of alternate copies. If the predicted trait value is α + βG, the slope β measures the expected difference per additional copy. A study measuring height in centimeters might report β = 0.5 cm. Reporting the same height in millimeters changes β to 5. It leaves reproductive fitness unchanged.

Suppose the predicted height with zero copies is 170 cm. With two copies the prediction is 171 cm. How much does that tell us about a particular person? The answer depends on the spread of heights within each genotype group (**Figure 6-19**).

![The means rise from 170 to 170.5 to 171 cm, but the three groups overlap.](../assets/figures/ch06_fig19_units_v2.png)

**Figure 6-19. Individual heights overlap even when group means differ.** Each group contains nine hypothetical heights. The open circles represent individuals. The diamonds mark the means, which rise by half a centimeter per copy. An individual with two copies can still be shorter than one with none.

For a binary outcome, an effect may instead be reported as a log odds ratio. An odds ratio of two for a disease does not imply a 50% reduction in reproductive success. The age at onset, penetrance, environment and effects on other traits all matter. An association can also arise because the measured allele tracks a nearby causal variant.

Selection acts through differences in reproductive contribution. A study may estimate an effect on a molecular measurement, a symptom or a laboratory trait. The direction and magnitude of one quantity cannot be substituted directly for the other.

### From an Effect per Copy to Variation Across People

A variant can change a carrier's phenotype substantially and explain little of the differences among people. Intuitively, a variant's contribution to population trait variance depends on both how strongly each copy shifts the trait (β²) and how much the number of copies varies among people (2p(1 − p), which is tiny when p is near 0 or 1 and peaks at p = 0.5). Let G count copies of an allele of frequency p. Under random pairing, G is the sum of two independent indicators, each with variance p(1 − p). Thus Var(G) = 2p(1 − p). In the additive model the predicted difference from the baseline is βG. Multiplying a random variable by β multiplies every deviation from its mean by β. Squaring those deviations gives

Var(βG) = 2p(1 − p)β².

Consider hypothetical effects of 0.5 and 0.1 trait units per copy at frequencies 0.001, 0.01, 0.10 and 0.50. For β = 0.5, the four variances in squared trait units are 0.0004995, 0.00495, 0.045 and 0.125. For β = 0.1, divide each result by 25. At frequency 0.10, the smaller effect contributes 0.0018. That is more than three times the variance contributed by the larger effect at frequency 0.001.

The distinction arises because so few people carry the rare allele. To express any of these contributions as a fraction of trait variance, we also need the total phenotypic variance. Correlation among loci can complicate the attribution of variance to individual variants.

The ratio is 0.0018/0.0004995 ≈ 3.60. Comparing the two values on a single scale makes the reversal visible (**Figure 6-20**).

![Variance curves across log allele frequency paired with zero-based bars show that effect 0.1 at p = 0.10 (0.0018) contributes 3.60× more variance than effect 0.5 at p = 0.001 (0.0004995).](../assets/figures/ch06_fig20_variance_v3.png)

**Figure 6-20. A smaller effect can contribute more variance.** (a) Both additive variance curves (`2p(1 − p)β²`) share one vertical scale across logarithmic allele frequency. (b) Zero-based comparison bars contrast the two marked cases directly: an effect of 0.1 at frequency 0.10 contributes 0.0018 squared trait units, 3.60× as much variance as an effect of 0.5 at frequency 0.001 (0.0004995).

### What a Pattern Across Variants Can Establish

Investigators can ask whether the distribution of trait effects changes systematically with allele frequency. [Zeng et al. 2018, Nature Genetics](https://doi.org/10.1038/s41588-018-0101-4) modeled that relationship across 28 traits in UK Biobank. For 23 traits the authors found evidence consistent with selection under their model. Simulations helped them evaluate whether negative selection could produce the observed pattern. That conclusion concerns the architecture of a trait across many variants.

Why did Zeng and colleagues use a significance threshold of 0.05/28, or about 0.00179 per test? If a null hypothesis is true, a valid test at this threshold has at most a 0.05/28 chance of a false positive. The probability of at least one false positive cannot exceed the sum of those probabilities across all true null hypotheses. Even if all 28 are true, that sum is at most 0.05. This Bonferroni correction works even when the traits are correlated. It addresses the risk of calling a pattern significant across many tests. It leaves open which evolutionary mechanism produced the pattern.

A different comparison asks whether a gene carries fewer disruptive variants than expected given its opportunities for mutation. [Karczewski et al. 2020, Nature](https://doi.org/10.1038/s41586-020-2308-7) used this logic to study constraint. A depletion of disruptive variants in a gene and a large estimated effect of a particular allele on one trait are different findings. Neither observation identifies the fitness cost of every allele in that gene.

### Returning to the Missing Row

At L1 the decisive observations came from the two South reference blocks. They changed the denominator without adding a single C. The block ending one position too early explained why the sixth person could contribute no copies there.

A precise account of the L1 example can fit in two sentences. One C allele was observed among eight called chromosomes from six eligible diploid people, with one of four called copies in North and zero of four in South. The genotype remained unresolved for one person in each study. The reader can reconstruct the estimate, see how much evidence supports the comparison between studies and recognize what another measurement could change.
