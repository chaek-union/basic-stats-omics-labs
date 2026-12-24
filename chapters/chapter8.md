# Chapter 8. Copy Number Signatures and Whole-Genome Doubling in Cancer

A chromosome segment has two copies in a tumor. In one possible history, the cell has retained one copy of each parental chromosome. In another, the cell lost one parental copy and then duplicated its entire genome. Both histories end with two copies of the segment. Only the first retains both parental alleles.

A record of DNA dosage can therefore conceal an important part of a tumor's history. Recovering that history requires measurements of allele balance, a model of the cells mixed into the specimen and a comparison with the rest of the genome. A change that appears ordinary on one chromosome can provide strong evidence of an earlier loss when viewed across all chromosomes.

---

## From Chromosome Counts to Allele-Specific Segments

### What Is Being Counted?

A **copy number variant** (CNV) is a region whose copy number differs relative to a reference. In cancer, the term **somatic copy number alteration** (CNA) emphasizes that a change arose in a cell lineage during life. A matched normal sample helps separate inherited differences from tumor-associated alterations. A focal amplification can affect a small region containing a growth-promoting gene. A chromosome segregation error can alter the dosage of hundreds of genes together.

Microscopy made it possible to recognize abnormal chromosome numbers and large rearrangements. Arrays of probes distributed across the genome brought smaller dosage changes into view. At inherited heterozygous sites, arrays and sequencing also distinguish the two alleles. The combination reveals events that leave total DNA abundance unchanged.

### The Two Numbers Behind a Segment

Call the parental copies A and B. If the corresponding counts are 2 and 1, the total is three. The **major copy number** is the larger count and the **minor copy number** is the smaller. These labels describe abundance. The major copy in a neighboring segment can come from the other parent.

**Loss of heterozygosity** (LOH) occurs when a tumor lineage loses one of the two distinguishable alleles at positions that were heterozygous in the normal tissue. At total copy number two, a state of (2, 0) represents copy-neutral LOH relative to a diploid baseline. The remaining allele is present twice. If that allele contains an inactivating mutation in a tumor suppressor, both remaining copies may carry the mutation.

Table 8-1 shows how the distinction survives even when the total doubles. In this table A and B denote parental identities, so their order stays fixed through each history.

**Table 8-1. Parental copy counts distinguish states with identical total dosage.**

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

Suppose four consecutive windows have normalized measurements 1.0, 1.2, 2.0 and 2.2. A single mean of 1.6 gives a sum of squared errors of 1.04. Splitting after the second window gives means of 1.1 and 2.1 with a total error of 0.04. The gain is 1.00. A criterion that adds 0.2 for this boundary favors the split. A cost of 1.2 favors one segment. This simple **change-point** model illustrates how a statistical choice can change the number and lengths of the segments later counted as evidence.

---

## Inferring Absolute Copies From Relative Measurements

### A Mixture of Tumor and Normal Cells

**Tumor purity** ρ is the proportion of cells in the specimen that belong to the tumor in a simple two-population model. Suppose all tumor cells carry C copies of a segment, including b copies of the B allele. Each normal cell is diploid with one B copy. Across the mixture the expected total per cell is ρC + 2(1 − ρ). The expected B count is ρb + (1 − ρ).

The **B-allele frequency** (BAF) at an informative heterozygous site is the fraction of measured alleles assigned to B. With unbiased sampling, its expected value is the mixed B count divided by the mixed total. A tumor with complete loss of B can therefore show an appreciable B fraction in a tissue specimen.

Consider the (2, 0) state at 60% purity. The mixed total is 0.6 × 2 + 0.4 × 2 = 2. The B count is 0.4, so the expected BAF is 0.2. For a (1, 0) deletion at the same purity the mixed total is 1.4, giving a BAF of 0.4/1.4 ≈ 0.286. The deletion retains a larger fraction of B reads in the mixture even though both tumor states have lost every B copy. The denominator accounts for the difference.

### Why Sequencing Depth Can Miss a Doubling

If an entire genome doubles, a segment doubles along with it. In a sequencing library with a fixed number of reads, the segment can occupy exactly the same fraction of the library as before. At balanced sites the allele fraction also remains one half. Thus a fully balanced diploid genome and a fully balanced tetraploid genome can be indistinguishable from normalized depth and allele ratios alone.

Let ψ denote the average tumor copy number across the genome. If library depth is normalized to the genome-wide average, an idealized relative depth for the segment is

R = [ρC + 2(1 − ρ)] / [ρψ + 2(1 − ρ)].

For a pure tumor with ψ = 4, a segment with two copies gives R = 0.5. Relative to that genome it is depleted, even though its absolute dosage equals the diploid baseline. Fitting purity, ploidy and integer copy numbers jointly can reveal competing solutions. A DNA-content measurement supplies independent information when the sequence data cannot distinguish them.

### What a Likelihood Contributes

If n informative reads cover a heterozygous site and the predicted B fraction is q, a binomial model assigns an expected B count nq and variance nq(1 − q). With 100 reads and q = 0.2 the expected count is 20 and its standard deviation is 4. Twenty B reads strongly favor a fraction near 0.2 over 0.5. With five reads and one B observation, the observed fraction is also 0.2 but the evidence is much weaker.

A segment combines information from many sites and windows. Systematic mapping bias or a mixture of tumor subclones can generate more variation than the binomial model predicts. A model that allows this extra variability gives less weight to isolated deviations. A fractional estimated copy number can reflect a mixture of integer states in different cells.

---

## Whole-Genome Doubling as an Evolutionary Event

### From a Diploid Cell to a Tetraploid Lineage

**Whole-genome doubling** (WGD) duplicates the chromosome complement of a cell. A failure to complete cell division after DNA replication is one route to a lineage with twice the original complement. Ordinary DNA replication followed by successful division returns daughter cells to their original ploidy. A doubling event becomes visible in tumor evolution when the extra copies persist in descendants.

A diploid region (1, 1) becomes (2, 2). A deletion that preceded doubling turns (1, 0) into (2, 0). A cell that subsequently loses one of four copies can end at (2, 1). Successive chromosome gains and losses produce **aneuploidy**, an imbalance in chromosome number. A descendant of a genome-doubled cell may have an average ploidy far below four.

### A Genome-Wide Criterion

In an advanced cancer cohort, investigators measured the fraction of the autosomal genome with major copy number at least two. The distribution had two broad modes. They classified tumors at or above a fraction of one half as genome doubled and found evidence of WGD in 28.2% of the cohort ([Bielski et al. 2018, Nature Genetics](https://doi.org/10.1038/s41588-018-0165-1)). The criterion counts genomic length. A long segment contributes more than a tiny amplification.

For example, suppose the major count is at least two in one segment of length 60 Mb and below two in four segments of 10 Mb each. The qualifying fraction is 60/100 = 0.60 despite just one of five segments qualifying. Replacing length with the number of segments would reverse the classification.

Independent gains can mimic the pattern. The investigators evaluated this alternative by constructing simulated genomes from sampled chromosomes. They also compared targeted sequencing with matched exome data and obtained concordant classifications in 147 of 149 cases. Concordance tests the reproducibility of inference across assays. It cannot directly observe the division in which doubling occurred.

### The Order of Loss and Gain

Regions with only one surviving allele expose the remaining copy to the consequences of an additional damaging alteration. Doubling can supply a second copy of that surviving allele. In lung cancers, simulations and genomic comparisons supported the hypothesis that doubling can buffer some of the costs of subsequent deleterious changes in regions of LOH ([López et al. 2020, Nature Genetics](https://doi.org/10.1038/s41588-020-0584-7)). This possible advantage depends on which alterations occurred first. Duplicating an already inactivated copy cannot restore the missing function.

---

## Building a Copy Number Signature

### How Three Measurements Produce 48 Channels

A **copy number signature** describes the relative occurrence of different kinds of segments across a genome. A pan-cancer study summarized 9,873 tumors across 33 cancer types using total copy number, allelic state and segment length ([Steele et al. 2022, Nature](https://doi.org/10.1038/s41586-022-04738-6)). Table 8-2 shows how the possible combinations yield 48 channels.

**Table 8-2. Allelic state restricts which total copy numbers are possible.**

| Segment state | Allowed total copy groups | Length groups | Channels |
|---|---|---:|---:|
| Homozygous deletion | 0 | 3 | 3 |
| LOH with copies remaining | 1, 2, 3–4, 5–8, 9 or more | 5 | 25 |
| Both alleles present | 2, 3–4, 5–8, 9 or more | 5 | 20 |

The five length groups are separated at 100 kb, 1 Mb, 10 Mb and 40 Mb. Homozygous deletions use only the first two boundaries. A 12 Mb segment with counts (2, 0) contributes once to the LOH group with total two and length between 10 and 40 Mb. A 12 Mb segment with counts (1, 1) enters the corresponding heterozygous group. A 12 Mb segment and a 35 Mb segment in the same group each contribute one event. The statistic has changed from the length-weighted WGD criterion to a count of segments.

### From Repeated Patterns to a Reference

Each tumor supplies 48 nonnegative counts. A matrix of many such profiles can be approximated by multiplying a matrix of shared segment distributions by a matrix of tumor-specific weights. In nonnegative matrix factorization, each weight adds a component's expected counts. A component rich in short high-copy segments can help reconstruct focal amplifications. A component rich in chromosome-scale allelic loss describes a different pattern of instability.

The study used repeated factorizations with Poisson resampling. Under this scheme an observed channel count serves as the mean for a new count whose variance equals that mean. A channel with count four has a resampling standard deviation of two. One with count 100 has a standard deviation of ten. Relative uncertainty is therefore larger for small counts. This checks sensitivity to count variation but does not reproduce errors in the original placement of boundaries.

The final reference contained 21 pan-cancer signatures. During curation the investigators found components attributable to excessive segmentation and others that could be approximated by combinations of existing components. A recurrent artifact can survive repeated optimization because the same processing error recurs in many specimens.

### Why Doubling Can Replace a Signature

CN1 is enriched in long heterozygous segments with two copies. CN2 is enriched in long heterozygous segments with three or four copies. If a genome consisting mainly of (1, 1) segments doubles, the same intervals become (2, 2). The original intervals leave their old channels and enter new ones. The CN1 pattern can disappear as CN2 emerges.

An additive factorization describes the present distribution of segments. The biological events that made those segments need not be additive. The study investigated such transitions with simulated doubling and experimental comparisons of cells separated by DNA content. CN2 can support a doubling hypothesis, but its fitted weight is not the number of doublings a cell has experienced.

---

## Dating a Gain With Mutations on the Duplicated Copy

### Multiplicity and the Fraction of Variant Reads

A somatic mutation initially occurs on one copy. If that copy doubles, two copies can carry the mutation. The **mutation multiplicity** is the number of mutated copies per cancer cell carrying the event. For a clonal mutation absent from normal cells and present in m copies in every tumor cell, the expected variant allele fraction is ρm divided by [ρC + 2(1 − ρ)].

In a pure, balanced four-copy segment, a mutation carried on two copies has expected fraction 0.5. A mutation on one has expected fraction 0.25. At 60% purity the mixed total is 3.2 and the corresponding fractions become 0.375 and 0.1875. An observed fraction near one quarter can therefore reflect more than one history if purity, local copy number or the fraction of cells carrying the event is uncertain.

### Molecular Time and Calendar Time

A study reconstructing cancer histories across 2,658 donors compared duplicated and unduplicated mutations to place gains in **molecular time**, a timescale indexed by accumulated mutations ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A gain with few co-duplicated mutations may have occurred early. A mutation on the homolog that escaped a local gain can remain single-copy even if it arose earlier. The model must account for which homologs could have been duplicated and for the different numbers of copies able to acquire mutations before and after a gain.

Changing mutation rates make a fraction of mutations different from a fraction of elapsed years. The two-copy region at the start of this chapter illustrates the value of combining evidence. Depth estimates dosage, allelic imbalance reveals a missing parental contribution, the rest of the genome supplies the ploidy context, and mutation multiplicity helps order the events. Together they can distinguish histories that a total copy number of two leaves unresolved.
