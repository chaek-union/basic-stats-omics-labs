# Chapter 8. From Individual Genotypes to Population Allele Frequencies

Thirty-six sequencing reads cover one position in a person's genome. Thirty-five support T and one supports C. The genotype call is T/T. How much does this person contribute to the denominator of a population allele frequency?

For an ordinary diploid autosomal locus with a complete call, the answer is two. The reads repeatedly sample DNA fragments from copies of the chromosome. The population frequency counts the chromosome copies inferred to be present. The distinction between repeated observations and inherited copies gives a biological interpretation to the structure of a Hail MatrixTable.

---

## What a Sequencing Study Samples

Consider a blood sample taken to study inherited variation. Most nucleated cells in the sample carry the same two inherited copies of an ordinary autosomal locus. Fragmenting DNA from many such cells produces many fragments overlapping that locus. Sequencing observes the fragments. The population study aims to learn about inherited copies across people. An observation can be plentiful at one level and scarce at the other.

### From a Read to a Genotype

A sequencing read is a string of base calls from a fragment. An alignment proposes where that string belongs on a reference genome. At a site where some reads show T and others show C, the analyst must decide whether the difference is inherited variation, a technical error or another biological phenomenon. The matched molecules supporting an allele and the confidence of their alignments both matter.

For an ordinary diploid person with two possible alleles, the inherited genotype has three possibilities, T/T, T/C and C/C. A simple model expects almost all T reads for T/T, roughly equal numbers for T/C and almost all C for C/C. These are predictions with variation. With just two independent reads, even a true heterozygote gives two T observations with probability one quarter under equal sampling. A genotype caller compares the observed evidence across the competing predictions.

### Why Depth Cannot Substitute for Cohort Size

Picture two studies with a total of 1,000 reads at a locus. One sequences a single person deeply. The other obtains ten reads for each of 100 unrelated people. In the first study the genotype might be almost certain, yet it still describes only two inherited chromosome copies. In the second, the evidence per person is weaker but up to 200 inherited copies contribute to a frequency estimate. Treating 1,000 reads as 1,000 independent population observations would assign the same precision to both designs.

The distinction extends to repeated specimens. Two samples from one person may help resolve a questionable genotype. Counting both as independent members of a population gives that person twice the weight. A sample table and a pedigree can be as important for interpreting a frequency as the variant table itself.

---

## A Genetic Observation Has Two Coordinates

One coordinate identifies a variant and the other identifies a sample. The distinction determines whether a question concerns a site, a person or a particular genotype call.

### The Row Identifies a Variant

A **locus** identifies a genomic position on a specified reference assembly. An **allele** is one of the sequence alternatives at that locus. For a single-nucleotide variant at which the reference is T and the alternate is C, the ordered list of alleles is [T, C]. Index 0 refers to T and index 1 to C. A different row with the list [A, T] assigns T index 1. The indices belong to the row.

A coordinate alone can identify several records, for instance when two different alternate bases have been reported separately. Hail commonly keys variant rows by locus and alleles together. A genome assembly is part of that identification. Matching records across studies also requires a consistent representation of the alleles, especially for insertions and deletions that can be aligned at several equivalent positions.

### The Column Identifies a Sample

A sample identifier tells us which biological specimen provided the sequence. A column can carry annotations such as population label, family relationship or sequencing batch. In a cohort with one germline sample per person, a column often corresponds to one individual. Paired tumor and normal specimens illustrate why this correspondence must be established before counting people.

The choice of columns can change before anyone looks at a particular locus. In the study describing an early release of the Genome Aggregation Database (gnomAD), researchers assembled exome data from 199,558 people. Their released exome set represented 125,748 people after checks that included sequence quality, close relationships and eligibility for data release ([Karczewski et al. 2020, Nature](https://doi.org/10.1038/s41586-020-2308-7)). Even if every retained sample yielded a genotype at a diploid autosomal site, the largest possible denominator in that exome set would be 2 × 125,748 = 251,496. Each missing diploid call would reduce it by two.

### The Entry Connects the Two

A **genotype** describes the alleles assigned to one sample at one locus. Hail's [MatrixTable](https://hail.is/docs/0.2/hail.MatrixTable.html) can store several fields in the entry at that intersection. The genotype field GT, read depth DP allelic depths AD, Phred-scaled genotype likelihoods PL and genotype quality GQ all refer to this particular sample and variant. Table 8-1 places each measurement at its natural level.

**Table 8-1. The scope of a field determines which observations share its value.**

| Scope | Example | Biological or analytical meaning |
|---|---|---|
| Global | Cohort release | Provenance shared by the data set |
| Row | Locus, alleles, site filters, imported INFO | One variant record across samples |
| Column | Sample identifier, family, batch | One specimen across loci |
| Entry | GT, AD, DP, GQ, PL | Evidence and call for one specimen at one site |

A single low-quality genotype is an entry-level problem. A region that maps ambiguously across all samples may produce a row-level problem. A specimen with poor coverage across the genome raises a column-level concern. Removing a row because one entry is uncertain discards every other person's information at the same locus.

### Following a Single Measurement Through the Matrix

Imagine a rectangle with three variant rows and five sample columns. There are fifteen possible entries. To estimate how common one allele is, hold its row fixed and move across columns. To measure the fraction of loci with a call for one specimen, hold its column fixed and move down rows. Both operations can count defined genotypes, yet their denominators are different.

A row can keep its original annotations after some columns have been excluded. Suppose the original row stores an allele count calculated for all five samples. Removing one sample changes the entries available to a fresh calculation. An imported number is still the historical value unless it has been recomputed. A reliable report specifies the input cohort, the subset and the counting rule for each summary.

The distinction also explains why the same field name can be misleading. A depth associated with a sample and variant is a property of one entry. A depth attached to the row may pool observations from many people using different read filters. Neither number counts inherited allele copies.

---

## Counting Copies Across One Row

At one locus each called genotype contributes a number of allele copies. How many of those copies belong in the numerator, and how many in the denominator?

### Reading the Allele Indices

Table 8-2 describes five hypothetical samples at a T-to-C variant. The first number in the allelic depth field AD counts reads assigned to T and the second counts reads assigned to C. In this small example their sum equals DP. Real callers can use different rules for assigning and counting reads.

**Table 8-2. Five samples supply four complete diploid genotypes.**

| Sample | GT | AD for T, C | DP | C copies | Called copies |
|---|---|---|---:|---:|---:|
| A | 0/0 | 35, 1 | 36 | 0 | 2 |
| B | 0/1 | 9, 11 | 20 | 1 | 2 |
| C | 0/1 | 6, 4 | 10 | 1 | 2 |
| D | 1/1 | 0, 12 | 12 | 2 | 2 |
| E | ./. | 1, 0 | 1 | Unknown | 0 |

A genotype of 0/1 contributes one reference and one alternate copy. The slash indicates that the order of the two chromosomes is unspecified. The missing value for E leaves both copies unassigned. Replacing it with 0/0 would assert that E had two reference copies despite insufficient evidence.

### Three Fractions From the Same Data

The **allele count** (AC) for C is 0 + 1 + 1 + 2 = 4. The **allele number** (AN) is the sum of called chromosome copies, 2 + 2 + 2 + 2 = 8. The **allele frequency** (AF) is AC/AN = 4/8 = 0.5. Both the reference and alternate allele have frequency one half in these called samples.

Three of the four people with genotypes carry at least one C, giving a carrier proportion of 75% when both heterozygotes and alternate homozygotes are counted. Among reads in the four called samples, 28 of 78 support C, about 36%. The high depth of sample A gives it more influence on this pooled read fraction. Pooling reads has effectively changed how people are weighted.

A second cohort makes the difference more apparent. Among 20 people, 16 have T/T, three have T/C and one has C/C. Four people carry C. They contribute five copies among 40, so the carrier proportion is 20% and the allele frequency is 12.5%. Either quantity can be scientifically useful, provided its denominator is explicit.

<iframe src="../assets/animations/ch08-three-denominators.html" title="Counting reads, chromosome copies and carriers" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Counting reads, chromosome copies and carriers](../assets/animations/ch08-three-denominators.png)

</iframe>

The same four called samples yield three fractions. Counting reads gives sample A more weight because it has greater depth. Counting chromosomes gives D two alternate copies, whereas counting carriers gives D one person.

### Ploidy and the Denominator

**Ploidy** is the number of chromosome copies represented at a locus. A called haploid genotype contributes one copy. A missing diploid genotype contributes zero called copies. At a locus with two called diploid and three called haploid samples, AN is 2 × 2 + 3 = 7. Multiplying the total number of samples by two would give 10. The chromosome, region and the way ploidy was encoded therefore matter for sex chromosome analyses.

---

## Why the Same Allele Has Two Array Indices

Consider a site with a reference allele and two alternatives. The second alternative occupies the third position in a list that includes the reference and the second position in a list that omits it.

### The VCF Convention

The Variant Call Format (VCF) can store row annotations about alternate alleles without a slot for the reference. For a row with alleles [T, C, G], an INFO field with Number=A has two entries. The first describes C and the second describes G. An entry field such as AD with Number=R has three entries, including T.

For the same row, a genotype 1/2 consists of C and G. It contributes one copy to each alternate count. Describing it merely as a nonreference genotype discards which alleles it contains. Splitting the row into two biallelic records can be convenient, but the transformed genotypes and allele-specific fields must retain the intended meaning.

### Imported and Recomputed Frequencies

Hail's [variant quality control summaries](https://hail.is/docs/0.2/methods/genetics.html#hail.methods.variant_qc) include the reference in their AC and AF arrays. With Table 8-2, the imported alternate-only AC array would be [4] if calculated from these calls. The newly calculated all-allele AC array is [4, 4]. The first alternate sits at index 0 in the imported alternate-only array and at index 1 in the all-allele array. Indexing starts at zero in both cases.

These arrays can have different origins as well as different layouts. Restrict Table 8-2 to A and B. The new C count is 1 and AN is 4, so its frequency is 0.25. The recomputed array of frequencies is [0.75, 0.25]. Choosing the first entry would report the frequency of T. That mistake was invisible in the full set of calls because the two alleles were equally frequent. The original INFO annotation can still describe the full cohort. If the original frequency was estimated using genotype likelihoods, it may also differ from a simple count ratio even before subsetting. The VCF header and calling method establish how the author calculated that field.

### Missing Calls Can Change the Estimand

The **call rate** is the proportion of eligible samples with a genotype under the stated missingness rules. It is 4/5 in Table 8-2. If low depth affects all genotypes equally, fewer calls reduce precision. If reads carrying an alternate insertion are harder to align, missingness can depend on genotype. The observed frequency then describes the subset that could be called, and increasing the cohort size can leave the bias in place.

An entry removed by a filter and an entry retained with a missing genotype can also behave differently in aggregations. A denominator defined over surviving entries may omit the filtered observations altogether. A denominator defined over all eligible samples retains them. Two reported call rates can therefore differ even when they count exactly the same successful genotypes.

### When Missing Genotypes Distort a Frequency

Suppose a simulated cohort contains 81 T/T, 18 T/C and one C/C individual. The true count of C is 20 among 200 chromosome copies. If nine T/C calls fail and all other genotypes remain, the called samples contain eleven copies of C among 182, giving about 6.0%. The call rate is still 91%. The error is directional because failures disproportionately removed chromosomes carrying C.

If nine T/T genotypes had failed instead, the call rate and denominator would be identical, but the frequency would be 20/182 ≈ 11.0%. A call-rate threshold alone cannot distinguish these mechanisms. Comparing read support, mapping quality and missingness across batches or allele classes can reveal where the assumption of representative calls is doubtful.

---

## From a Sample Estimate to a Population Claim

A count describes the sampled chromosomes exactly if all calls are correct. Applying it to an unsampled person introduces a new source of uncertainty.

### Why the Observed Frequency Maximizes a Likelihood

Write n for the number of called chromosomes and x for the count of C. Under independent sampling from a common frequency p, each particular arrangement of the x copies has probability given by x factors of p and n − x factors of 1 − p. The number of arrangements depends on n and x but stays fixed when we compare candidate frequencies.

Ignoring this constant, the log likelihood is x log p + (n − x) log(1 − p). Its slope is x/p − (n − x)/(1 − p). Setting the slope to zero gives x(1 − p) = p(n − x), which reduces to x = np. Thus the estimate is x/n. When x is zero or n, the maximum lies at the corresponding endpoint.

The same ratio has two interpretations. It exactly describes the called chromosomes. As a claim about a larger population it estimates an unknown parameter under a sampling model. Deep sequencing can improve the first description while leaving the representativeness of the people unchanged.

### Sampling Variation

Under independent draws from a population with alternate frequency p, each chromosome contributes a zero or a one. The count has expectation AN × p and variance AN × p(1 − p). Dividing the count by AN gives a frequency whose standard error is √[p(1 − p)/AN]. With eight independent copies and a frequency near one half, this is about 0.177. Four alternate copies out of eight give only a rough estimate of a population frequency.

Observing zero copies makes a direct plug-in standard error vanish. Yet the population allele could be rare. If p = 0.01, the chance of zero occurrences in 100 independent chromosomes is 0.99 raised to 100, about 0.366. Closely related individuals share chromosome segments, so even a large nominal denominator may carry less independent information than that model assumes.

### An Upper Bound When the Count Is Zero

How large could the frequency plausibly be if no copies occurred in 100 independent observations? At frequency p the probability of zero is (1 − p) raised to 100. Find the value for which this chance is 0.05. Taking logarithms gives 100 log(1 − p) = log 0.05, so the one-sided 95% upper confidence limit is 1 − exp[(log 0.05)/100] ≈ 0.0295.

For small p, log(1 − p) is close to −p. Replacing the logarithm with this approximation gives −log(0.05)/n, about 3/n. This explains the **rule of three** for zero observed events. A frequency of 3% is near the limit in 100 chromosomes. For 10,000 independent chromosomes the analogous limit is about 0.03%. Both tables could display an AF of zero.

A confidence limit describes the performance of a repeated sampling procedure. The calculation assumes the allele would have been detected in a called chromosome. If detection is poor, nonobservation is less informative than this model implies.

To see the effect of imperfect detection, suppose each true alternate copy is recognized with probability 0.8, independently, and there are no false positives. Missed copies are counted as reference in this example. A random chromosome now yields a detected alternate with probability 0.8p. The same zero-count calculation limits 0.8p to about 0.0295, so the upper limit for p is about 0.0295/0.8 = 0.0369. The limit is wider because some copies could escape detection. This calculation requires a known sensitivity. The zero count alone cannot estimate both p and sensitivity.

### Expected Genotype Frequencies

Under random pairing of two independently sampled alleles with frequencies p and 1 − p, a C/C genotype occurs with probability p². A heterozygote can arise in either order, giving 2p(1 − p). The remaining probability is (1 − p)². These are the **Hardy–Weinberg proportions** for a biallelic locus.

At p = 0.125 the expected proportion carrying C is 1 − 0.875², about 23.4%. The observed 20% in the twenty-person example need not match that expectation exactly. A difference between observed and expected counts can reflect sampling, population structure, relatedness or genotype error. The comparison becomes useful only in relation to a specified population and sampling design.

### Why Pooling Populations Can Change Heterozygosity

Consider two equally represented populations with C frequencies of 0.1 and 0.9. Under random pairing within each population the expected heterozygote proportion is 2 × 0.1 × 0.9 = 0.18 in both. Pooling their observed genotypes therefore still gives an expected proportion of 0.18. The pooled allele frequency is 0.5. Randomly pairing alleles across the entire pool would instead predict a heterozygote proportion of 0.5.

The gap comes from changing the pairing model. Averaging frequencies before applying the nonlinear expression 2p(1 − p) gives a different answer from averaging the two expected genotype proportions. A deficit of heterozygotes in pooled samples can arise without any individual genotype being incorrect.

---

## What Disappears When a Matrix Becomes a Frequency Table?

A frequency table retains the sum of the allele counts. The assignment of those copies to people and chromosomes can matter even when the sum stays fixed.

### Two Variants in One Gene

Suppose two sites each have one alternate copy among four people. Both copies could belong to one person or to two different people. Separate row totals cannot decide. Retaining the sample identifiers lets us identify a double heterozygote. Even then, unphased 0/1 calls at both sites leave two possible configurations.

**Phase** specifies which alleles occur on the same chromosome copy. Variants in *cis* lie on the same copy, whereas variants in *trans* lie on opposite copies. A vertical bar between genotype indices records a phased call. Comparing allele order between two sites also requires compatible phase information, such as a shared phase set.

### Inferring Phase With Conditional Probabilities

Label the reference alleles at two positions A and B and the alternate alleles a and b. A double heterozygote can carry AB with ab or Ab with aB. Suppose the four haplotype frequencies in a simulated reference population are 0.70, 0.10, 0.10 and 0.10 for AB, ab, Ab and aB respectively. Random pairing gives probability 2 × 0.70 × 0.10 = 0.14 for the first configuration and 2 × 0.10 × 0.10 = 0.02 for the second.

After conditioning on a double heterozygote, only those two possibilities remain. The probability of the first is 0.14/(0.14 + 0.02) = 0.875. Both alternate alleles would then travel on the same chromosome. That number comes from a reference distribution and a pairing assumption. A read spanning both positions or observations from parents would supply different kinds of evidence. Rare haplotypes poorly represented in the reference make the conditional estimate especially uncertain.

The conditional probabilities in Figure 8-1 depend on the population used for pairing. The allele counts at each site are identical under the two arrangements.

![Two possible haplotype pairs and their conditional probabilities](../assets/figures/ch08_fig01_phase_pairs.png)

**Figure 8-1. Two unphased heterozygous calls permit two chromosome arrangements.** (a) The alternate alleles a and b occur on the same copy in cis and on different copies in trans. Each arrangement gives one alternate copy at each site. (b) Under random pairing in the example population, conditioning on both heterozygous calls gives probabilities of 0.875 for cis and 0.125 for trans.

### Recovering Phase From a Reference Population

A study of 125,748 exomes from the Genome Aggregation Database (gnomAD) used the joint distribution of genotypes to infer how often pairs of alleles travel together ([Guo et al. 2024, Nature Genetics](https://doi.org/10.1038/s41588-023-01608-3)). A **haplotype** is a set of alleles carried together on one chromosome. Individuals with unambiguous configurations inform haplotype frequencies. For ambiguous pairs, expectation maximization alternates between weighting the compatible configurations under the current frequencies and updating the frequencies using those weighted counts.

Parental transmission provided an independent check in families. The reported 95.8% accuracy applied to the evaluated unique pairs that could be assigned under the study's criteria. Intermediate scores were left unresolved. Including unassignable pairs in the denominator would answer a different question about the fraction of all pairs that could be resolved correctly.

The distinction reaches back to the first sample with 36 reads. A row summary answers how common an allele is among called chromosomes. The entries preserve who carries it. The reads and their likelihoods tell us how much confidence to place in each genotype before those copies are counted.
