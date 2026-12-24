# Chapter 8. From Individual Genotypes to Population Allele Frequencies

Thirty-six sequencing reads cover one position in a person's genome. Thirty-five support T and one supports C. The genotype call is T/T. How much does this person contribute to the denominator of a population allele frequency (Figure 8-1)?

![Reads at one locus → Diploid call for T → Two copies with T](../assets/figures/ch08_fig01_passage_010.png)

**Figure 8-1. Read depth and inherited copies.** Thirty-six reads cover one site in a single person. The diploid T/T call contributes two T copies to a population count.

<iframe src="../assets/animations/ch08-010.html" title="T and C reads → C among reads → C among called copies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![T and C reads → C among reads → C among called copies](../assets/animations/ch08-010.png)

</iframe>

For an ordinary diploid autosomal locus with a complete call, the answer is two. The reads repeatedly sample DNA fragments from copies of the chromosome. The population frequency counts the chromosome copies inferred to be present. The distinction between repeated observations and inherited copies gives a biological interpretation to the structure of a Hail MatrixTable.

---

## What a Sequencing Study Samples

Consider a blood sample taken to study inherited variation. Most nucleated cells in the sample carry the same two inherited copies of an ordinary autosomal locus. Fragmenting DNA from many such cells produces many fragments overlapping that locus. Sequencing observes the fragments. The population study aims to learn about inherited copies across people. An observation can be plentiful at one level and scarce at the other (Figure 8-2).

![Nucleated blood cells → Homologs in one cell](../assets/figures/ch08_fig02_passage_012.png)

**Figure 8-2. The sampling unit in blood DNA.** Nucleated blood cells from one person carry the same inherited pair at an ordinary autosomal locus. Each rod represents one homolog.

<iframe src="../assets/animations/ch08-012.html" title="Cells from one person → One pair per cell → One inherited pair" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cells from one person → One pair per cell → One inherited pair](../assets/animations/ch08-012.png)

</iframe>

Several cells contribute DNA to a specimen. Each cell supplies physical copies of both homologs at the locus. The repeated copies still represent a single inherited pair in this person.

### From a Read to a Genotype

A sequencing read is a string of base calls from a fragment. An alignment proposes where that string belongs on a reference genome. At a site where some reads show T and others show C, the analyst must decide whether the difference is inherited variation, a technical error or another biological phenomenon. The matched molecules supporting an allele and the confidence of their alignments both matter.

For an ordinary diploid person with two possible alleles, the inherited genotype has three possibilities, T/T, T/C and C/C. A simple model expects almost all T reads for T/T, roughly equal numbers for T/C and almost all C for C/C. These are predictions with variation. With just two independent reads, even a true heterozygote gives two T observations with probability one quarter under equal sampling. A genotype caller compares the observed evidence across the competing predictions (Figure 8-3).

![T/T, T/C or C/C → Equally likely sources](../assets/figures/ch08_fig03_passage_014.png)

**Figure 8-3. Competing explanations for a base call.** With two possible alleles, a diploid genotype predicts one of three patterns of read support. A short sample can miss an allele.

<iframe src="../assets/animations/ch08-014.html" title="T and C homologs → Two T observations → Chance under T/C" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![T and C homologs → Two T observations → Chance under T/C](../assets/animations/ch08-014.png)

</iframe>

A true heterozygote carries one T and one C. Two independent reads can both come from the T copy. With equal sampling, the chance of this outcome is one half times one half.

### Why Depth Cannot Substitute for Cohort Size

Picture two studies with a total of 1,000 reads at a locus. One sequences a single person deeply. The other obtains ten reads for each of 100 unrelated people. In the first study the genotype might be almost certain, yet it still describes only two inherited chromosome copies. In the second, the evidence per person is weaker but up to 200 inherited copies contribute to a frequency estimate. Treating 1,000 reads as 1,000 independent population observations would assign the same precision to both designs (Figure 8-4).

![Reads per person → Maximum copies](../assets/figures/ch08_fig04_passage_016.png)

**Figure 8-4. Two ways to allocate 1,000 reads.** The same sequencing budget can cover one diploid person or 100 unrelated people. The chromosome count assumes every genotype is called.

<iframe src="../assets/animations/ch08-016.html" title="One person → One hundred people → Maximum called copies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One person → One hundred people → Maximum called copies](../assets/animations/ch08-016.png)

</iframe>

The distinction extends to repeated specimens. Two samples from one person may help resolve a questionable genotype. Counting both as independent members of a population gives that person twice the weight. A sample table and a pedigree can be as important for interpreting a frequency as the variant table itself.

---

## A Genetic Observation Has Two Coordinates

One coordinate identifies a variant and the other identifies a sample. The distinction determines whether a question concerns a site, a person or a particular genotype call (Figure 8-5).

![Two coordinates → One entry](../assets/figures/ch08_fig05_passage_020.png)

**Figure 8-5. Two coordinates of a genotype.** A variant spans samples and a sample spans variants. Their intersection identifies a single genotype measurement.

<iframe src="../assets/animations/ch08-020.html" title="One variant across A–E → Sample B at this site → One copy of each allele" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One variant across A–E → Sample B at this site → One copy of each allele](../assets/animations/ch08-020.png)

</iframe>

Fix the T-to-C variant and read the five sample entries. Selecting sample B within that row isolates one call. The two allele indices in that call represent one T and one C.

### The Row Identifies a Variant

A **locus** identifies a genomic position on a specified reference assembly. An **allele** is one of the sequence alternatives at that locus. For a single-nucleotide variant at which the reference is T and the alternate is C, the ordered list of alleles is [T, C]. Index 0 refers to T and index 1 to C. A different row with the list [A, T] assigns T index 1. The indices belong to the row (Figure 8-6).

![Index 0 is T → Index 1 is T](../assets/figures/ch08_fig06_passage_030.png)

**Figure 8-6. A base with two allele indices.** T is the reference in [T, C] and the alternate in [A, T]. Both the locus and its ordered alleles belong to the row key.

<iframe src="../assets/animations/ch08-030.html" title="First allele list → Second allele list → Index 1 in each list" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First allele list → Second allele list → Index 1 in each list](../assets/animations/ch08-030.png)

</iframe>

A coordinate alone can identify several records, for instance when two different alternate bases have been reported separately. Hail commonly keys variant rows by locus and alleles together. A genome assembly is part of that identification. Matching records across studies also requires a consistent representation of the alleles, especially for insertions and deletions that can be aligned at several equivalent positions.

### The Column Identifies a Sample

A sample identifier tells us which biological specimen provided the sequence. A column can carry annotations such as population label, family relationship or sequencing batch. In a cohort with one germline sample per person, a column often corresponds to one individual. Paired tumor and normal specimens illustrate why this correspondence must be established before counting people.

The choice of columns can change before anyone looks at a particular locus. In the study describing an early release of the Genome Aggregation Database (gnomAD), researchers assembled exome data from 199,558 people. Their released exome set represented 125,748 people after checks that included sequence quality, close relationships and eligibility for data release ([Karczewski et al. 2020, Nature](https://doi.org/10.1038/s41586-020-2308-7)). Even if every retained sample yielded a genotype at a diploid autosomal site, the largest possible denominator in that exome set would be 2 × 125,748 = 251,496. Each missing diploid call would reduce it by two (Figure 8-7).

![People with exomes → Maximum allele number](../assets/figures/ch08_fig07_passage_040.png)

**Figure 8-7. The cohort behind an allele number.** The early gnomAD study assembled 199,558 exomes and retained 125,748 for release. The ceiling assumes complete calls at a diploid autosomal site.

<iframe src="../assets/animations/ch08-040.html" title="Paired specimens → Two sample columns → One participant" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Paired specimens → Two sample columns → One participant](../assets/animations/ch08-040.png)

</iframe>

Tumor and normal specimens can originate from the same person. Each specimen may occupy its own column. Treating these columns as independent people would count that participant twice.

### The Entry Connects the Two

A **genotype** describes the alleles assigned to one sample at one locus. Hail's [MatrixTable](https://hail.is/docs/0.2/hail.MatrixTable.html) can store several fields in the entry at that intersection. The genotype field GT, read depth DP allelic depths AD, Phred-scaled genotype likelihoods PL and genotype quality GQ all refer to this particular sample and variant. Table 8-1 places each measurement at its natural level (Figure 8-8).

![Sample by variant → GT for sample A → Depth at this entry](../assets/figures/ch08_fig08_passage_050.png)

**Figure 8-8. Fields at a matrix intersection.** The row identifies a variant and the column identifies a specimen. Sample A has a depth of 36 and a single C read at this site.

**Table 8-1. The scope of a field determines which observations share its value.**

| Scope | Example | Biological or analytical meaning |
|---|---|---|
| Global | Cohort release | Provenance shared by the data set |
| Row | Locus, alleles, site filters, imported INFO | One variant record across samples |
| Column | Sample identifier, family, batch | One specimen across loci |
| Entry | GT, AD, DP, GQ, PL | Evidence and call for one specimen at one site |

<iframe src="../assets/animations/ch08-050.html" title="T-to-C variant → Sample A → Allelic depth for A" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![T-to-C variant → Sample A → Allelic depth for A](../assets/animations/ch08-050.png)

</iframe>

A single low-quality genotype is an entry-level problem. A region that maps ambiguously across all samples may produce a row-level problem. A specimen with poor coverage across the genome raises a column-level concern. Removing a row because one entry is uncertain discards every other person's information at the same locus.

### Following a Single Measurement Through the Matrix

Imagine a rectangle with three variant rows and five sample columns. There are fifteen possible entries. To estimate how common one allele is, hold its row fixed and move across columns. To measure the fraction of loci with a call for one specimen, hold its column fixed and move down rows. Both operations can count defined genotypes, yet their denominators are different (Figure 8-9).

![One depth measurement → Possible entries → Positions per summary](../assets/figures/ch08_fig09_passage_055.png)

**Figure 8-9. Two directions through a genotype matrix.** Three variants and five samples define fifteen possible entries. One row offers five sample positions and one column offers three variant positions.

A row can keep its original annotations after some columns have been excluded. Suppose the original row stores an allele count calculated for all five samples. Removing one sample changes the entries available to a fresh calculation. An imported number is still the historical value unless it has been recomputed. A reliable report specifies the input cohort, the subset and the counting rule for each summary.

<iframe src="../assets/animations/ch08-055.html" title="Across five samples → Four complete calls → Row call rate" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Across five samples → Four complete calls → Row call rate](../assets/animations/ch08-055.png)

</iframe>

The distinction also explains why the same field name can be misleading. A depth associated with a sample and variant is a property of one entry. A depth attached to the row may pool observations from many people using different read filters. Neither number counts inherited allele copies.

---

## Counting Copies Across One Row

At one locus each called genotype contributes a number of allele copies. How many of those copies belong in the numerator, and how many in the denominator (Figure 8-10)?

![Three complete genotypes → C copies → Called copies](../assets/figures/ch08_fig10_passage_060.png)

**Figure 8-10. Counting an allele one genotype at a time.** At a T-to-C site, the numerator counts copies of C. The denominator counts both alleles in every complete diploid call.

<iframe src="../assets/animations/ch08-060.html" title="A heterozygous call → One T and one C → C among called copies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![A heterozygous call → One T and one C → C among called copies](../assets/animations/ch08-060.png)

</iframe>

The two indices differ in a heterozygote. One homolog carries T and the other carries C. This entry contributes one to the alternate count and two to the allele number.

### Reading the Allele Indices

Table 8-2 describes five hypothetical samples at a T-to-C variant. The first number in the allelic depth field AD counts reads assigned to T and the second counts reads assigned to C. In this small example their sum equals DP. Real callers can use different rules for assigning and counting reads (Figure 8-11).

![Samples A through E → Called copies](../assets/figures/ch08_fig11_passage_070.png)

**Figure 8-11. How an unresolved genotype enters a count.** The five specimens in Table 8-2 yield four complete calls. For E the number of C copies is unknown and neither chromosome enters AN.

**Table 8-2. Five samples supply four complete diploid genotypes.**

| Sample | GT | AD for T, C | DP | C copies | Called copies |
|---|---|---|---:|---:|---:|
| A | 0/0 | 35, 1 | 36 | 0 | 2 |
| B | 0/1 | 9, 11 | 20 | 1 | 2 |
| C | 0/1 | 6, 4 | 10 | 1 | 2 |
| D | 1/1 | 0, 12 | 12 | 2 | 2 |
| E | ./. | 1, 0 | 1 | Unknown | 0 |

<iframe src="../assets/animations/ch08-070.html" title="Reads for E → Unresolved genotype → Called chromosomes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Reads for E → Unresolved genotype → Called chromosomes](../assets/animations/ch08-070.png)

</iframe>

A genotype of 0/1 contributes one reference and one alternate copy. The slash indicates that the order of the two chromosomes is unspecified. The missing value for E leaves both copies unassigned. Replacing it with 0/0 would assert that E had two reference copies despite insufficient evidence.

### Three Fractions From the Same Data

The **allele count** (AC) for C is 0 + 1 + 1 + 2 = 4. The **allele number** (AN) is the sum of called chromosome copies, 2 + 2 + 2 + 2 = 8. The **allele frequency** (AF) is AC/AN = 4/8 = 0.5. Both the reference and alternate allele have frequency one half in these called samples.

Three of the four people with genotypes carry at least one C, giving a carrier proportion of 75% when both heterozygotes and alternate homozygotes are counted. Among reads in the four called samples, 28 of 78 support C, about 36%. The high depth of sample A gives it more influence on this pooled read fraction. Pooling reads has effectively changed how people are weighted.

A second cohort makes the difference more apparent. Among 20 people, 16 have T/T, three have T/C and one has C/C. Four people carry C. They contribute five copies among 40, so the carrier proportion is 20% and the allele frequency is 12.5%. Either quantity can be scientifically useful, provided its denominator is explicit (Figure 8-12).

![People by genotype → Proportion carrying C → C allele frequency](../assets/figures/ch08_fig12_passage_080.png)

**Figure 8-12. Copies and carriers in twenty people.** Three heterozygotes and one C/C homozygote carry the alternate allele. The homozygote adds two C copies to the frequency numerator.

<iframe src="../assets/animations/ch08-three-denominators.html" title="Counting reads, chromosome copies and carriers" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Counting reads, chromosome copies and carriers](../assets/animations/ch08-three-denominators.png)

</iframe>

The same four called samples yield three fractions. Counting reads gives sample A more weight because it has greater depth. Counting chromosomes gives D two alternate copies, whereas counting carriers gives D one person.

### Ploidy and the Denominator

**Ploidy** is the number of chromosome copies represented at a locus. A called haploid genotype contributes one copy. A missing diploid genotype contributes zero called copies. At a locus with two called diploid and three called haploid samples, AN is 2 × 2 + 3 = 7. Multiplying the total number of samples by two would give 10. The chromosome, region and the way ploidy was encoded therefore matter for sex chromosome analyses (Figure 8-13).

![Two diploid calls → Three haploid calls → Allele number](../assets/figures/ch08_fig13_passage_090.png)

**Figure 8-13. A locus with two ploidies.** Two diploid calls contribute four copies and three haploid calls contribute three. The five samples therefore supply seven observations.

<iframe src="../assets/animations/ch08-090.html" title="All diploid assumption → Contributions by ploidy → Actual denominator" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![All diploid assumption → Contributions by ploidy → Actual denominator](../assets/animations/ch08-090.png)

</iframe>

Assigning two copies to everyone predicts ten chromosomes. Each of the three haploid samples contributes only one copy. Summing the actual ploidies reduces the denominator to seven.

---

## Why the Same Allele Has Two Array Indices

Consider a site with a reference allele and two alternatives. The second alternative occupies the third position in a list that includes the reference and the second position in a list that omits it (Figure 8-14).

![All alleles → Alternate alleles](../assets/figures/ch08_fig14_passage_100.png)

**Figure 8-14. One alternate allele in two array layouts.** The list of alleles starts with the reference T. A list restricted to alternate alleles begins with C, moving G one position earlier.

<iframe src="../assets/animations/ch08-100.html" title="G in position three → G in position two → Index of G after shift" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![G in position three → G in position two → Index of G after shift](../assets/animations/ch08-100.png)

</iframe>

The shared allele list includes T at zero-based index zero. Omitting the reference leaves C and G. The zero-based index of G changes from two to one.

### The VCF Convention

The Variant Call Format (VCF) can store row annotations about alternate alleles without a slot for the reference. For a row with alleles [T, C, G], an INFO field with Number=A has two entries. The first describes C and the second describes G. An entry field such as AD with Number=R has three entries, including T (Figure 8-15).

![AD with Number=R → AC with Number=A → Genotype of C and G](../assets/figures/ch08_fig15_passage_110.png)

**Figure 8-15. Allele fields in a three-allele record.** AD includes a slot for every allele, whereas an alternate-only AC lists C and G. The genotype 1/2 contributes to both alternate slots.

<iframe src="../assets/animations/ch08-110.html" title="Allele indices → Two alternate alleles → Added to AC" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Allele indices → Two alternate alleles → Added to AC](../assets/animations/ch08-110.png)

</iframe>

For the same row, a genotype 1/2 consists of C and G. It contributes one copy to each alternate count. Describing it merely as a nonreference genotype discards which alleles it contains. Splitting the row into two biallelic records can be convenient, but the transformed genotypes and allele-specific fields must retain the intended meaning.

### Imported and Recomputed Frequencies

Hail's [variant quality control summaries](https://hail.is/docs/0.2/methods/genetics.html#hail.methods.variant_qc) include the reference in their AC and AF arrays. With Table 8-2, the imported alternate-only AC array would be [4] if calculated from these calls. The newly calculated all-allele AC array is [4, 4]. The first alternate sits at index 0 in the imported alternate-only array and at index 1 in the all-allele array. Indexing starts at zero in both cases.

These arrays can have different origins as well as different layouts. Restrict Table 8-2 to A and B. The new C count is 1 and AN is 4, so its frequency is 0.25. The recomputed array of frequencies is [0.75, 0.25]. Choosing the first entry would report the frequency of T. That mistake was invisible in the full set of calls because the two alleles were equally frequent. The original INFO annotation can still describe the full cohort. If the original frequency was estimated using genotype likelihoods, it may also differ from a simple count ratio even before subsetting. The VCF header and calling method establish how the author calculated that field (Figure 8-16).

![Full set of calls → Samples A and B → C in the subset](../assets/figures/ch08_fig16_passage_120.png)

**Figure 8-16. Allele frequencies after sample selection.** The full set has four copies of each allele. Restricting the calculation to A and B makes the identity of the first slot consequential.

<iframe src="../assets/animations/ch08-120.html" title="Selected genotypes → Three T and one C → T and C frequencies" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Selected genotypes → Three T and one C → T and C frequencies](../assets/animations/ch08-120.png)

</iframe>

A and B remain in the selected sample set. Decoding their genotypes gives three T copies and one C. The recalculated array begins with the frequency of T.

### Missing Calls Can Change the Estimand

The **call rate** is the proportion of eligible samples with a genotype under the stated missingness rules. It is 4/5 in Table 8-2. If low depth affects all genotypes equally, fewer calls reduce precision. If reads carrying an alternate insertion are harder to align, missingness can depend on genotype. The observed frequency then describes the subset that could be called, and increasing the cohort size can leave the bias in place (Figure 8-17).

![All eligible samples → Call rate in Table 8-2](../assets/figures/ch08_fig17_passage_130.png)

**Figure 8-17. Eligibility and successful calls.** Four of five eligible samples have a genotype. A rule that drops unsuccessful observations from its denominator changes the question.

<iframe src="../assets/animations/ch08-130.html" title="One unresolved entry → After removing E → Among remaining entries" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One unresolved entry → After removing E → Among remaining entries](../assets/animations/ch08-130.png)

</iframe>

An entry removed by a filter and an entry retained with a missing genotype can also behave differently in aggregations. A denominator defined over surviving entries may omit the filtered observations altogether. A denominator defined over all eligible samples retains them. Two reported call rates can therefore differ even when they count exactly the same successful genotypes.

### When Missing Genotypes Distort a Frequency

Suppose a simulated cohort contains 81 T/T, 18 T/C and one C/C individual. The true count of C is 20 among 200 chromosome copies. If nine T/C calls fail and all other genotypes remain, the called samples contain eleven copies of C among 182, giving about 6.0%. The call rate is still 91%. The error is directional because failures disproportionately removed chromosomes carrying C (Figure 8-18).

![Before failures → Nine T/C calls lost → Nine T/T calls lost](../assets/figures/ch08_fig18_passage_135.png)

**Figure 8-18. Two routes to a 91 percent call rate.** Nine failed calls leave 182 called chromosomes in either scenario. Which genotype failed determines the direction of the frequency error.

<iframe src="../assets/animations/ch08-135.html" title="Simulated cohort → After losing nine T/C → Observed C frequency" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Simulated cohort → After losing nine T/C → Observed C frequency](../assets/animations/ch08-135.png)

</iframe>

If nine T/T genotypes had failed instead, the call rate and denominator would be identical, but the frequency would be 20/182 ≈ 11.0%. A call-rate threshold alone cannot distinguish these mechanisms. Comparing read support, mapping quality and missingness across batches or allele classes can reveal where the assumption of representative calls is doubtful.

---

## From a Sample Estimate to a Population Claim

A count describes the sampled chromosomes exactly if all calls are correct. Applying it to an unsampled person introduces a new source of uncertainty (Figure 8-19).

![Sample frequency → Estimate under sampling](../assets/figures/ch08_fig19_passage_140.png)

**Figure 8-19. A sample count and a population estimate.** Four C copies among eight called chromosomes fix the sample frequency. A model of sampling connects that fraction to an unknown population frequency p.

<iframe src="../assets/animations/ch08-140.html" title="Four complete genotypes → Observed copies → Sources of uncertainty" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Four complete genotypes → Observed copies → Sources of uncertainty](../assets/animations/ch08-140.png)

</iframe>

The genotype calls describe the people in the study. They supply the same number of T and C copies. Who entered the study and which copies were sampled both matter for generalization.

### Why the Observed Frequency Maximizes a Likelihood

Write n for the number of called chromosomes and x for the count of C. Under independent sampling from a common frequency p, each particular arrangement of the x copies has probability given by x factors of p and n − x factors of 1 − p. The number of arrangements depends on n and x but stays fixed when we compare candidate frequencies.

Ignoring this constant, the log likelihood is x log p + (n − x) log(1 − p). Its slope is x/p − (n − x)/(1 − p). Setting the slope to zero gives x(1 − p) = p(n − x), which reduces to x = np. Thus the estimate is x/n. When x is zero or n, the maximum lies at the corresponding endpoint (Figure 8-20).

![Observed copies → Zero slope](../assets/figures/ch08_fig20_passage_145.png)

**Figure 8-20. The likelihood maximum for four of eight.** With independent draws the two terms of the log likelihood balance at p = 0.5. All eight observations contribute to the estimate.

<iframe src="../assets/animations/ch08-145.html" title="Set the slope to zero → Expand both sides → Interior maximum" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Set the slope to zero → Expand both sides → Interior maximum](../assets/animations/ch08-145.png)

</iframe>

The same ratio has two interpretations. It exactly describes the called chromosomes. As a claim about a larger population it estimates an unknown parameter under a sampling model. Deep sequencing can improve the first description while leaving the representativeness of the people unchanged.

### Sampling Variation

Under independent draws from a population with alternate frequency p, each chromosome contributes a zero or a one. The count has expectation AN × p and variance AN × p(1 − p). Dividing the count by AN gives a frequency whose standard error is √[p(1 − p)/AN]. With eight independent copies and a frequency near one half, this is about 0.177. Four alternate copies out of eight give only a rough estimate of a population frequency (Figure 8-21).

![Observed C fraction → Standard error](../assets/figures/ch08_fig21_passage_150.png)

**Figure 8-21. Precision and the number of independent copies.** At p = 0.5 the frequency from eight independent chromosomes has standard error about 0.177. The estimate here uses chromosomes as independent observations.

<iframe src="../assets/animations/ch08-150.html" title="Rare allele → Miss on one draw → Miss on all 100 draws" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Rare allele → Miss on one draw → Miss on all 100 draws](../assets/animations/ch08-150.png)

</iframe>

Observing zero copies makes a direct plug-in standard error vanish. Yet the population allele could be rare. If p = 0.01, the chance of zero occurrences in 100 independent chromosomes is 0.99 raised to 100, about 0.366. Closely related individuals share chromosome segments, so even a large nominal denominator may carry less independent information than that model assumes.

### An Upper Bound When the Count Is Zero

How large could the frequency plausibly be if no copies occurred in 100 independent observations? At frequency p the probability of zero is (1 − p) raised to 100. Find the value for which this chance is 0.05. Taking logarithms gives 100 log(1 − p) = log 0.05, so the one-sided 95% upper confidence limit is 1 − exp[(log 0.05)/100] ≈ 0.0295 (Figure 8-22).

![Upper limit in percent → Small-frequency rule](../assets/figures/ch08_fig22_passage_155.png)

**Figure 8-22. An upper limit after observing no copies.** A one-sided 95 percent limit assumes independent chromosomes and complete detection. Both samples have zero observations of the allele.

For small p, log(1 − p) is close to −p. Replacing the logarithm with this approximation gives −log(0.05)/n, about 3/n. This explains the **rule of three** for zero observed events. A frequency of 3% is near the limit in 100 chromosomes. For 10,000 independent chromosomes the analogous limit is about 0.03%. Both tables could display an AF of zero.

A confidence limit describes the performance of a repeated sampling procedure. The calculation assumes the allele would have been detected in a called chromosome. If detection is poor, nonobservation is less informative than this model implies.

<iframe src="../assets/animations/ch08-155.html" title="Zero in 100 draws → Complete detection → Detection of 80 percent" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Zero in 100 draws → Complete detection → Detection of 80 percent](../assets/animations/ch08-155.png)

</iframe>

To see the effect of imperfect detection, suppose each true alternate copy is recognized with probability 0.8, independently, and there are no false positives. Missed copies are counted as reference in this example. A random chromosome now yields a detected alternate with probability 0.8p. The same zero-count calculation limits 0.8p to about 0.0295, so the upper limit for p is about 0.0295/0.8 = 0.0369. The limit is wider because some copies could escape detection. This calculation requires a known sensitivity. The zero count alone cannot estimate both p and sensitivity.

### Expected Genotype Frequencies

Under random pairing of two independently sampled alleles with frequencies p and 1 − p, a C/C genotype occurs with probability p². A heterozygote can arise in either order, giving 2p(1 − p). The remaining probability is (1 − p)². These are the **Hardy–Weinberg proportions** for a biallelic locus.

At p = 0.125 the expected proportion carrying C is 1 − 0.875², about 23.4%. The observed 20% in the twenty-person example need not match that expectation exactly. A difference between observed and expected counts can reflect sampling, population structure, relatedness or genotype error. The comparison becomes useful only in relation to a specified population and sampling design (Figure 8-23).

![Ordered pairs → Percent carrying C](../assets/figures/ch08_fig23_passage_160.png)

**Figure 8-23. Carriers under random pairing.** Two ordered combinations give a heterozygote. The expected carrier proportion at p = 0.125 includes both heterozygotes and C homozygotes.

<iframe src="../assets/animations/ch08-160.html" title="Probability of T → T on both copies → At least one C" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Probability of T → T on both copies → At least one C](../assets/animations/ch08-160.png)

</iframe>

Each independent draw gives T with probability 0.875. Multiplying the two probabilities gives the chance of T/T. The complement counts every genotype carrying C exactly once.

### Why Pooling Populations Can Change Heterozygosity

Consider two equally represented populations with C frequencies of 0.1 and 0.9. Under random pairing within each population the expected heterozygote proportion is 2 × 0.1 × 0.9 = 0.18 in both. Pooling their observed genotypes therefore still gives an expected proportion of 0.18. The pooled allele frequency is 0.5. Randomly pairing alleles across the entire pool would instead predict a heterozygote proportion of 0.5 (Figure 8-24).

![C frequency → Heterozygote fraction](../assets/figures/ch08_fig24_passage_165.png)

**Figure 8-24. Pairing within and across populations.** Two equal groups differ in allele frequency but have the same expected heterozygosity. Pairing across groups changes the expectation.

<iframe src="../assets/animations/ch08-165.html" title="Pair within groups → Pool alleles equally → Pair across the pool" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Pair within groups → Pool alleles equally → Pair across the pool](../assets/animations/ch08-165.png)

</iframe>

The gap comes from changing the pairing model. Averaging frequencies before applying the nonlinear expression 2p(1 − p) gives a different answer from averaging the two expected genotype proportions. A deficit of heterozygotes in pooled samples can arise without any individual genotype being incorrect.

---

## What Disappears When a Matrix Becomes a Frequency Table?

A frequency table retains the sum of the allele counts. The assignment of those copies to people and chromosomes can matter even when the sum stays fixed (Figure 8-25).

![One person carries both → Two separate carriers](../assets/figures/ch08_fig25_passage_170.png)

**Figure 8-25. Information lost in two row totals.** Rows denote sites and columns denote four people. Each entry counts alternate copies, and each row sums to one in both examples.

<iframe src="../assets/animations/ch08-170.html" title="Dosages by person → Totals by site → Compatible allocations" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Dosages by person → Totals by site → Compatible allocations](../assets/animations/ch08-170.png)

</iframe>

The first person carries one alternate copy at each site. Summing across people leaves two identical row totals. Those totals also fit two different carriers.

### Two Variants in One Gene

Suppose two sites each have one alternate copy among four people. Both copies could belong to one person or to two different people. Separate row totals cannot decide. Retaining the sample identifiers lets us identify a double heterozygote. Even then, unphased 0/1 calls at both sites leave two possible configurations.

**Phase** specifies which alleles occur on the same chromosome copy. Variants in *cis* lie on the same copy, whereas variants in *trans* lie on opposite copies. A vertical bar between genotype indices records a phased call. Comparing allele order between two sites also requires compatible phase information, such as a shared phase set (Figure 8-26).

![Both alternates in cis → Alternates in trans](../assets/figures/ch08_fig26_passage_180.png)

**Figure 8-26. Chromosome phase in a double heterozygote.** Uppercase letters denote reference alleles and lowercase letters denote alternatives. The two rods represent the two copies of one chromosome.

<iframe src="../assets/animations/ch08-180.html" title="Two unphased calls → One possible phase → Another possible phase" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Two unphased calls → One possible phase → Another possible phase](../assets/animations/ch08-180.png)

</iframe>

At each position this person carries one alternate allele. Both alternatives can lie on the same chromosome copy. Moving the second alternative to the opposite copy preserves both unphased calls.

### Inferring Phase With Conditional Probabilities

Label the reference alleles at two positions A and B and the alternate alleles a and b. A double heterozygote can carry AB with ab or Ab with aB. Suppose the four haplotype frequencies in a simulated reference population are 0.70, 0.10, 0.10 and 0.10 for AB, ab, Ab and aB respectively. Random pairing gives probability 2 × 0.70 × 0.10 = 0.14 for the first configuration and 2 × 0.10 × 0.10 = 0.02 for the second.

After conditioning on a double heterozygote, only those two possibilities remain. The probability of the first is 0.14/(0.14 + 0.02) = 0.875. Both alternate alleles would then travel on the same chromosome. That number comes from a reference distribution and a pairing assumption. A read spanning both positions or observations from parents would supply different kinds of evidence. Rare haplotypes poorly represented in the reference make the conditional estimate especially uncertain.

The conditional probabilities in Figure 8-27 depend on the population used for pairing. The allele counts at each site are identical under the two arrangements.

![Two possible haplotype pairs and their conditional probabilities](../assets/figures/ch08_fig27_phase_pairs.png)

**Figure 8-27. Two unphased heterozygous calls permit two chromosome arrangements.** (a) The alternate alleles a and b occur on the same copy in cis and on different copies in trans. Each arrangement gives one alternate copy at each site. (b) Under random pairing in the example population, conditioning on both heterozygous calls gives probabilities of 0.875 for cis and 0.125 for trans.

<iframe src="../assets/animations/ch08-185.html" title="Cis weight of 0.14 → Trans weight of 0.02 → Conditional cis chance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cis weight of 0.14 → Trans weight of 0.02 → Conditional cis chance](../assets/animations/ch08-185.png)

</iframe>

Random pairing gives the cis arrangement twice the product of 0.70 and 0.10. The two less frequent haplotypes give a trans weight of 0.02. Conditioning on the two heterozygous calls divides the cis weight by the sum of both weights.

### Recovering Phase From a Reference Population

A study of 125,748 exomes from the Genome Aggregation Database (gnomAD) used the joint distribution of genotypes to infer how often pairs of alleles travel together ([Guo et al. 2024, Nature Genetics](https://doi.org/10.1038/s41588-023-01608-3)). A **haplotype** is a set of alleles carried together on one chromosome. Individuals with unambiguous configurations inform haplotype frequencies. For ambiguous pairs, expectation maximization alternates between weighting the compatible configurations under the current frequencies and updating the frequencies using those weighted counts.

Parental transmission provided an independent check in families. The reported 95.8% accuracy applied to the evaluated unique pairs that could be assigned under the study's criteria. Intermediate scores were left unresolved. Including unassignable pairs in the denominator would answer a different question about the fraction of all pairs that could be resolved correctly (Figure 8-28).

![Reference prediction → Correct among assigned](../assets/figures/ch08_fig28_passage_190.png)

**Figure 8-28. What the phase accuracy measures.** Guo and colleagues evaluated assigned pairs against parental transmission. Indeterminate pairs fell outside the denominator of the reported accuracy.

<iframe src="../assets/animations/ch08-190.html" title="Cis candidate → Trans candidate → One estimation cycle" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Cis candidate → Trans candidate → One estimation cycle](../assets/animations/ch08-190.png)

</iframe>

The distinction reaches back to the first sample with 36 reads. A row summary answers how common an allele is among called chromosomes. The entries preserve who carries it. The reads and their likelihoods tell us how much confidence to place in each genotype before those copies are counted.
