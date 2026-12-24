# Chapter 6. From Individual Genotypes to Population Allele Frequencies

Thirty-six sequencing reads cover one position in a person's genome. Thirty-five support T and one supports C. The genotype call is T/T. How much does this person contribute to the denominator of a population allele frequency?

For an ordinary diploid autosomal locus with a complete call, the answer is two. The reads repeatedly sample DNA fragments from copies of the chromosome. The population frequency counts the chromosome copies inferred to be present. The distinction between repeated observations and inherited copies gives a biological interpretation to the structure of a Hail MatrixTable.

---

## A Genetic Observation Has Two Coordinates

### The Row Identifies a Variant

A **locus** identifies a genomic position on a specified reference assembly. An **allele** is one of the sequence alternatives at that locus. For a single-nucleotide variant at which the reference is T and the alternate is C, the ordered list of alleles is [T, C]. Index 0 refers to T and index 1 to C. A different row with the list [A, T] assigns T index 1. The indices belong to the row.

A coordinate alone can identify several records, for instance when two different alternate bases have been reported separately. Hail commonly keys variant rows by locus and alleles together. A genome assembly is part of that identification. Matching records across studies also requires a consistent representation of the alleles, especially for insertions and deletions that can be aligned at several equivalent positions.

### The Column Identifies a Sample

A sample identifier tells us which biological specimen provided the sequence. A column can carry annotations such as population label, family relationship or sequencing batch. In a cohort with one germline sample per person, a column often corresponds to one individual. Paired tumor and normal specimens illustrate why this correspondence must be established before counting people.

### The Entry Connects the Two

A **genotype** describes the alleles assigned to one sample at one locus. Hail's [MatrixTable](https://hail.is/docs/0.2/hail.MatrixTable.html) can store several fields in the entry at that intersection. The genotype field GT, read depth DP and genotype quality GQ all refer to this particular sample and variant. Table 6-1 places each measurement at its natural level.

**Table 6-1. The scope of a field determines which observations share its value.**

| Scope | Example | Biological or analytical meaning |
|---|---|---|
| Global | Cohort release | Provenance shared by the data set |
| Row | Locus, alleles, site filters, imported INFO | One variant record across samples |
| Column | Sample identifier, family, batch | One specimen across loci |
| Entry | GT, AD, DP, GQ, PL | Evidence and call for one specimen at one site |

A single low-quality genotype is an entry-level problem. A region that maps ambiguously across all samples may produce a row-level problem. A specimen with poor coverage across the genome raises a column-level concern. Removing a row because one entry is uncertain discards every other person's information at the same locus.

---

## Counting Copies Across One Row

### Reading the Allele Indices

Table 6-2 describes five hypothetical samples at a T-to-C variant. The first number in the allelic depth field AD counts reads assigned to T and the second counts reads assigned to C. In this small example their sum equals DP. Real callers can use different rules for assigning and counting reads.

**Table 6-2. Five samples supply four complete diploid genotypes.**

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

### Ploidy and the Denominator

**Ploidy** is the number of chromosome copies represented at a locus. A called haploid genotype contributes one copy. A missing diploid genotype contributes zero called copies. At a locus with two called diploid and three called haploid samples, AN is 2 × 2 + 3 = 7. Multiplying the total number of samples by two would give 10. The chromosome, region and the way ploidy was encoded therefore matter for sex chromosome analyses.

---

## Why the Same Allele Has Two Array Indices

### The VCF Convention

The Variant Call Format (VCF) can store row annotations about alternate alleles without a slot for the reference. For a row with alleles [T, C, G], an INFO field with Number=A has two entries. The first describes C and the second describes G. An entry field such as AD with Number=R has three entries, including T.

For the same row, a genotype 1/2 consists of C and G. It contributes one copy to each alternate count. Describing it merely as a nonreference genotype discards which alleles it contains. Splitting the row into two biallelic records can be convenient, but the transformed genotypes and allele-specific fields must retain the intended meaning.

### Imported and Recomputed Frequencies

Hail's [variant quality control summaries](https://hail.is/docs/0.2/methods/genetics.html#hail.methods.variant_qc) include the reference in their AC and AF arrays. With Table 6-2, the imported alternate-only AC array would be [4] if calculated from these calls. The newly calculated all-allele AC array is [4, 4]. The first alternate sits at index 0 in the imported alternate-only array and at index 1 in the all-allele array. Indexing starts at zero in both cases.

These arrays can have different origins as well as different layouts. Restrict Table 6-2 to A and B. The new C count is 1 and AN is 4, so its frequency is 0.25. The recomputed array of frequencies is [0.75, 0.25]. Choosing the first entry would report the frequency of T. That mistake was invisible in the full set of calls because the two alleles were equally frequent. The original INFO annotation can still describe the full cohort. If the original frequency was estimated using genotype likelihoods, it may also differ from a simple count ratio even before subsetting. The VCF header and calling method establish how the author calculated that field.

### Missing Calls Can Change the Estimand

The **call rate** is the proportion of eligible samples with a genotype under the stated missingness rules. It is 4/5 in Table 6-2. If low depth affects all genotypes equally, fewer calls reduce precision. If reads carrying an alternate insertion are harder to align, missingness can depend on genotype. The observed frequency then describes the subset that could be called, and increasing the cohort size can leave the bias in place.

An entry removed by a filter and an entry retained with a missing genotype can also behave differently in aggregations. A denominator defined over surviving entries may omit the filtered observations altogether. A denominator defined over all eligible samples retains them. Two reported call rates can therefore differ even when they count exactly the same successful genotypes.

---

## From a Sample Estimate to a Population Claim

### Sampling Variation

Under independent draws from a population with alternate frequency p, each chromosome contributes a zero or a one. The count has expectation AN × p and variance AN × p(1 − p). Dividing the count by AN gives a frequency whose standard error is √[p(1 − p)/AN]. With eight independent copies and a frequency near one half, this is about 0.177. Four alternate copies out of eight give only a rough estimate of a population frequency.

Observing zero copies makes a direct plug-in standard error vanish. Yet the population allele could be rare. If p = 0.01, the chance of zero occurrences in 100 independent chromosomes is 0.99 raised to 100, about 0.366. Closely related individuals share chromosome segments, so even a large nominal denominator may carry less independent information than that model assumes.

### Expected Genotype Frequencies

Under random pairing of two independently sampled alleles with frequencies p and 1 − p, a C/C genotype occurs with probability p². A heterozygote can arise in either order, giving 2p(1 − p). The remaining probability is (1 − p)². These are the **Hardy–Weinberg proportions** for a biallelic locus.

At p = 0.125 the expected proportion carrying C is 1 − 0.875², about 23.4%. The observed 20% in the twenty-person example need not match that expectation exactly. A difference between observed and expected counts can reflect sampling, population structure, relatedness or genotype error. The comparison becomes useful only in relation to a specified population and sampling design.

---

## What Disappears When a Matrix Becomes a Frequency Table?

### Two Variants in One Gene

Suppose two sites each have one alternate copy among four people. Both copies could belong to one person or to two different people. Separate row totals cannot decide. Retaining the sample identifiers lets us identify a double heterozygote. Even then, unphased 0/1 calls at both sites leave two possible configurations.

**Phase** specifies which alleles occur on the same chromosome copy. Variants in *cis* lie on the same copy, whereas variants in *trans* lie on opposite copies. A vertical bar between genotype indices records a phased call. Comparing allele order between two sites also requires compatible phase information, such as a shared phase set.

### Recovering Phase From a Reference Population

A study of 125,748 exomes from the Genome Aggregation Database (gnomAD) used the joint distribution of genotypes to infer how often pairs of alleles travel together ([Guo et al. 2024, Nature Genetics](https://doi.org/10.1038/s41588-023-01608-3)). A **haplotype** is a set of alleles carried together on one chromosome. Individuals with unambiguous configurations inform haplotype frequencies. For ambiguous pairs, expectation maximization alternates between weighting the compatible configurations under the current frequencies and updating the frequencies using those weighted counts.

Parental transmission provided an independent check in families. The reported 95.8% accuracy applied to the evaluated unique pairs that could be assigned under the study's criteria. Intermediate scores were left unresolved. Including unassignable pairs in the denominator would answer a different question about the fraction of all pairs that could be resolved correctly.

The distinction reaches back to the first sample with 36 reads. A row summary answers how common an allele is among called chromosomes. The entries preserve who carries it. The reads and their likelihoods tell us how much confidence to place in each genotype before those copies are counted.
