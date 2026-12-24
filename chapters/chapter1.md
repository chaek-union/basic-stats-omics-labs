# Chapter 1. Mutational Signatures in Cancer

Two tumors each carry 10,000 single-base substitutions. In one, a large fraction of the changes replace C with T at sites where the next base is G. In the other, many of the altered cytosines sit between T and either A or T. Counting mutations gives the two tumors the same burden. Reading the neighboring bases gives us two different histories to investigate.

A **mutational signature** is a characteristic distribution of mutation types associated with a process that generates or repairs DNA damage. A tumor can carry several signatures. The difficult question is how much of the pattern we can attribute to each process when they act on the same genome.

---

## The Origins of Mutational Signature Research

### How Damage Becomes a Mutation

Ultraviolet light can bond adjacent pyrimidines on one strand of DNA. A reactive product of tobacco smoke can attach to guanine. Both events change the chemistry of DNA. A lesion can disappear through accurate repair, stall a polymerase, or lead to incorporation of an incorrect base. Only some of these encounters leave a stable change in the sequence passed to daughter cells.

Even in the absence of an external exposure, a methylated cytosine can lose an amino group and become thymine. At a CpG site this leaves a T paired with G. If repair fails to restore the original pair, replication can produce a T–A pair in one daughter molecule. The resulting C-to-T substitution has a recognizable neighbor, the G that was already present. This mechanism explains why the letters beside a mutation carry information about its origin.

### What Early Studies of *TP53* Could See

In 1991, researchers comparing mutations in *TP53* found that substitutions of a G–C pair by a T–A pair were especially common in lung and liver cancers. Colon cancers more often carried transitions, changes between two purines or between two pyrimidines ([Hollstein et al. 1991, Science](https://doi.org/10.1126/science.1905840)). Studying the same gene in several tissues held the available sequence nearly constant. Why, then, did different changes recur in different tissues?

The choice of *TP53* also limited what researchers could infer. A mutation in a tumor suppressor must arise and the cell that carries it must survive and expand to be sampled. The spectrum in a driver gene therefore reflects selection as well as mutagenesis. Pooling tumors also conceals whether two kinds of damage occurred together in each patient or separately in different patients.

### Thousands of Observations From One Tumor

Whole-genome sequencing (WGS) changed the unit of observation. Thousands of somatic changes outside known drivers could contribute to one patient's spectrum. An analysis of 7,042 cancers identified 21 validated signatures across 30 cancer classes ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The study combined 507 whole genomes and 6,535 exomes. Its important source of information was the variation among tumors. Some patterns occurred together in one patient but separated in others. Such differences made it possible to infer more than one process in the same tumor.

A later analysis separated single-base substitutions, adjacent doublet substitutions, and small insertions and deletions. The authors also analyzed exomes separately from whole genomes ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). The distinction matters even for one tumor. An exome capture experiment samples a different distribution of sequence contexts from the genome as a whole.

---

## What COSMIC Counts

The [Catalogue of Somatic Mutations in Cancer (COSMIC)](https://cancer.sanger.ac.uk/signatures/) distinguishes a mutation, a category into which it falls, and a signature comprising probabilities across categories. A **mutational catalog** records observed counts for a sample. For instance, single-base substitution signature 1 (SBS1) is a distribution across many categories. A single C-to-T change at a CpG site can be consistent with several distributions.

### Single-Base Substitutions and SBS96

A **single-base substitution** (SBS) replaces one nucleotide with another. Four original bases each have three alternatives, giving 12 oriented substitutions. The two strands of a DNA duplex describe the same event in complementary ways. A G-to-A change on one strand is a C-to-T change on the opposite strand. Representing the original base as a pyrimidine leaves six possibilities, C>A, C>G, C>T, T>A, T>C and T>G.

A **mutation channel** groups events sharing specified features. For a G-to-A change in 5′-AGC-3′, reverse complement the entire triplet to obtain 5′-GCT-3′. Complement the alternate A to T as well. The [SBS](https://cancer.sanger.ac.uk/signatures/sbs/) channel is `G[C>T]T`. Changing the central letter alone would put the event in the wrong bin. Four possible left neighbors, six substitutions and four right neighbors yield 96 channels. The height of a bar in an SBS96 catalog counts events in one channel.

### Doublet Base Substitutions and DBS78

A **doublet base substitution** (DBS) replaces both bases of an adjacent pair in a single event. The change CC>TT preserves length. Treating it as two independent SBS events loses evidence about adjacency and inflates the SBS count. Nearby calls on opposite chromosome copies cannot represent a single doublet on one molecule. When calls arrive separately, evidence that they occur on the same DNA molecules helps assess a proposed merger. Proximity alone cannot establish a shared cause.

Why does [DBS78](https://cancer.sanger.ac.uk/signatures/dbs/) have 78 channels? There are 16 possible original pairs and 3 × 3 possible replacements that change both positions, giving 144 directed descriptions. Reverse complementation usually pairs two descriptions. Some describe themselves. The four self-complementary pairs are AT, TA, CG and GC. Each can become any of the other three while changing both bases. Thus 12 descriptions stand alone, and the other 132 form 66 pairs. Together they give 78.

### How ID83 Classifies Small Insertions and Deletions

An **indel** (ID) adds or removes a short stretch of DNA. If a run of six thymidines becomes five, several alignments place the deletion at different positions and produce the same sequence. The length of the run carries more mechanistic information than a choice among equivalent coordinates. During replication the two strands can slip out of register, generating an extra or a missing repeat unit.

The [ID83 classification](https://cancer.sanger.ac.uk/signatures/id/) groups one-base events by insertion or deletion, base class and repeat context. Longer events are grouped by length and repeated sequence. Some deletions leave **microhomology**, a short matching sequence at the two ends brought together during repair. In a segment reading AC–GTT–AC, annealing the two AC copies can leave one AC and delete five bases. Such junctions can support a hypothesis about repair, although more than one mechanism can form them.

The [ID83 counting scheme](https://sigprofilersuite.org/SigProfilerMatrixGenerator/Output-ID.html) allocates 24 channels to one-base events. There are two directions, two base classes after accounting for strand and six run-length categories. For longer events the repeat classification has two directions, four length groups (2, 3, 4 and at least 5 bases) and six repeat categories, giving 48 channels. The remaining 11 describe deletions with microhomology. For lengths 2, 3 and 4, the matching tract can be shorter than the deletion in 1, 2 and 3 ways, respectively. The longest group has five tract-length categories. This gives 24 + 48 + (1 + 2 + 3 + 5) = 83. The boundaries reflect a choice about how much sequence detail to keep.

Table 1-1 compares the information retained by the three classifications. The numbers 96, 78 and 83 are dimensions of the respective measurements. A new signature can be discovered without changing any of them.

**Table 1-1. Each catalog preserves a different feature of the altered sequence.**

| Catalog | One recorded event | Information retained |
|---|---|---|
| SBS96 | G[C>T]T | Central change and two neighbors |
| DBS78 | CC>TT | Joint replacement of adjacent bases |
| ID83 | Loss of a T in a T run | Direction, length and local sequence structure |

### From Somatic Calls to a Matrix

A tumor–normal comparison distinguishes acquired variants from inherited differences. The reference assembly used to call variants also supplies their flanking bases. A region with no reliable coverage provides little information about mutation rates. For each class, every retained event contributes to one channel. With one patient per column, the SBS matrix has 96 rows and its column sums give the retained burdens. A catalog with no events has a total of zero and no defined relative spectrum.

### Opportunity and Propensity

Suppose one context occurs at twice as many callable sites as another. Equal per-site mutation rates would give twice as many expected events in the first context. This is the **sequence opportunity** problem. To transfer a probability profile between territories under equal context-specific rates, multiply each original probability by the target-to-source opportunity ratio and renormalize the profile to sum to one. This calculation requires support in the source territory. Verify whether the reference has already been adjusted before making a correction.

---

## A Cancer Genome as a Mixture of Processes

### From Counts to Probabilities

Pick one event at random from 100 observed substitutions. If 46 belong to channel I, the relative frequency of I is 0.46. This is an exact description of the sample. The probability that a new mutation would fall in I under the same conditions is an unknown property of a model. A sample frequency estimates that probability if the sampled events represent the process of interest.

A **mixture distribution** arises when each event can come from one of several processes. Suppose 60% come from process A and 40% from B. If their respective probabilities of channel I are 0.70 and 0.10, the probability of arriving in I through A is 0.60 × 0.70. The alternative route through B contributes 0.40 × 0.10. The sum is 0.46. This is the law of total probability applied to two mutually exclusive origins.

### Inferring an Unobserved Contribution

Suppose two known signatures, A and B, distribute mutations across three pooled channels as in Table 1-2. The smaller catalog is artificial so that each number can be checked by hand.

**Table 1-2. Two signature profiles generate a mixture of 100 substitutions.**

| Channel | A | B | Observed count |
|---|---:|---:|---:|
| I | 0.70 | 0.10 | 46 |
| II | 0.20 | 0.20 | 20 |
| III | 0.10 | 0.70 | 34 |

An **exposure** is the estimated contribution of a signature to a sample, expressed here in mutations. If A contributes x mutations, B contributes 100 − x. Channel I then has expectation 0.70x + 0.10(100 − x) = 46, so x = 60. The same mixture predicts 6 + 28 = 34 in channel III. Channel II has expectation 20 for every mixture. Measuring that channel more precisely cannot separate A from B.

### From One Trial to Many Channels

For one event let X be 1 if the mutation falls in I and 0 otherwise. This **Bernoulli trial** has mean p, because 1 occurs with probability p and 0 with probability 1 − p. Its variance, the expected squared distance from the mean, is p(1 − p). For 100 independent events with the same p, the sum has a **binomial distribution**. Its mean is 100p and its variance is 100p(1 − p). At p = 0.46 the expected count is 46 and its standard deviation is about 5. A count of 50 would hardly be surprising.

Keeping all three channel counts gives a **multinomial distribution**. For counts v₁, v₂ and v₃ totaling n, the probability of one ordered sequence is the product of the channel probabilities, each raised to its observed count. There are n!/(v₁!v₂!v₃!) ways to order those events. Multiplying by that number gives the probability of the unordered catalog. Since the total is fixed, an extra count in one channel has to come at the expense of another.

### Which Mixture Makes the Observations Most Probable?

A **likelihood** holds the data fixed and varies a model parameter. Write f for the fraction from A. The three probabilities are 0.1 + 0.6f, 0.2 and 0.7 − 0.6f. Taking logarithms turns products into sums and preserves the location of the maximum. Dropping terms that are constant in f gives

ℓ(f) = 46 log(0.1 + 0.6f) + 34 log(0.7 − 0.6f).

The slope is 27.6/(0.1 + 0.6f) − 20.4/(0.7 − 0.6f). At f = 0.6 the two terms cancel. Below 0.6 the slope is positive and above it the slope is negative. This makes 0.6 the **maximum likelihood estimate**. The 20 observations in channel II disappear from the expression because their probability is constant. A high count can be completely uninformative about the parameter of interest.

---

## Discovering Signatures Through Matrix Factorization

### How Matrix Multiplication Encodes a Biological Hypothesis

A scalar is one number, such as a burden of 100. A vector is an ordered set of numbers. The vector (46, 20, 34) describes one tumor. Put the two profiles in the columns of a matrix W. Multiplying its first column by 60 and its second by 40 and adding the results produces a **linear combination** of the profiles.

The first entry is the **dot product** of the first row (0.70, 0.10) and the exposure vector (60, 40). Multiply corresponding elements and add, giving 42 + 4 = 46. Repeating that operation for every row produces the expected catalog. Stacking the exposure vectors of all patients side by side gives H. Matrix multiplication performs the same calculation for every channel and every tumor.

For n tumors and k signatures the model is V ≈ WH. V has 96 rows and n columns, W has 96 rows and k columns, and H has k rows and n columns. **Nonnegative matrix factorization** (NMF) learns W and H together, with entries at least zero. A process can contribute zero mutations, but it cannot subtract events contributed by a second process. When each column of W sums to one, an entry of H is in units of mutations.

### Measuring the Cost of a Poor Fit

A **residual** is an observed count minus its predicted count. Predictions of 42, 20 and 38 yield residuals of 4, 0 and −4. Adding those residuals hides the error. Squaring before adding gives 32. Its square root is the Euclidean distance between the observed and predicted vectors. Across an entire matrix the square root of the sum of squared residuals is the Frobenius norm.

A discrepancy of four counts has a different meaning when the expected count is two than when it is two thousand. A Poisson model treats the variance of a count as equal to its mean. Its negative log likelihood, after dropping a data-only constant, can be expressed as a sum of terms v log(v/μ) − v + μ, where μ is a predicted count. A zero observation contributes μ by continuity. This is the generalized **Kullback–Leibler divergence** used in one family of NMF algorithms. If the fitted and observed totals agree, the linear terms cancel. Conditional on that total the comparison reduces to the multinomial criterion for proportions.

### Why the Algorithm Alternates

Imagine holding W fixed and changing one exposure by a small amount. A derivative measures the change in loss per unit change in that exposure. For half the squared error, each channel contributes its signature weight multiplied by (predicted count − observed count) to this derivative. Adding those contributions gives the total derivative. A negative derivative means a small increase in exposure lowers the loss. Collecting all derivatives gives the gradient.

One **multiplicative update** for squared error multiplies each entry of H by the corresponding entry of WᵀV divided by that of WᵀWH. Transposing W swaps rows and columns. The numerator measures agreement of the signature with the observations. The denominator measures agreement with the current prediction. If these are 12 and 10, an exposure of 50 rises to 60. Positive starting values and positive denominators keep the estimates nonnegative. A zero starting value would remain trapped at zero.

With H fixed, the analogous ratio for W is VHᵀ divided element by element by WHHᵀ. Alternating these updates can reduce the loss until improvement becomes negligible. A different loss requires its own update. Convergence says that the iteration has settled. It gives no guarantee that another initialization could not produce a better solution.

### When Two Answers Fit Equally Well

Multiplying one profile by two and halving its exposures leaves every prediction unchanged. Normalizing profiles removes this scale ambiguity. Exchanging their labels still changes nothing. A more serious ambiguity occurs if every patient carries the same mixture in the same proportions. The catalogs then vary only in magnitude. Their matrix has rank one, meaning that one independent direction spans all its columns. Many pairs of biological processes could explain that direction. The number of independent patterns in a sample can be smaller than the number of processes that generated it.

---

## How Many Processes Can the Data Resolve?

### Reconstruction Error and Overfitting

Allow a separate profile for every tumor and the model can reproduce every catalog exactly. This limiting case explains nothing about shared damage. In **overfitting**, a model learns accidents of sampling that fail to recur in new observations. Adding a component cannot increase the best achievable fit error in an unpenalized model, because the extra exposure can always be set to zero. Error alone therefore favors complexity.

A more informative comparison learns profiles on one set of tumors and asks how well they describe other tumors. If the new tumors are used to fit exposures, some of their data have already entered the fit. A stricter prediction test estimates those exposures on a subset of events and evaluates the remaining events. A rare process confined to one tumor type can vanish from a small training set. Which patients enter each group matters as much as their number.

### Resampling and Stability

A **bootstrap** imitates repeated sampling by drawing with replacement from observed data. Drawing 100 events from the three-channel example using probabilities 0.46, 0.20 and 0.34 gives a new catalog. Repeating the fit on many such catalogs shows how much the estimated mixture varies at fixed burden. Sampling whole patients instead asks whether the cohort supports a profile without relying on a few influential tumors. Neither procedure repairs a biased variant caller.

Random starts address a third question. With the data held fixed, does the optimizer repeatedly find the same profiles? Runs can return the same components in different orders. To compare them, first match profiles across runs and then examine how much each varies. Two profiles that combine into one on half the runs may have a stable sum and unstable individual contributions.

### What the Angle Between Profiles Measures

The length of a vector is the square root of its dot product with itself. Dividing by that length removes magnitude. The dot product of two such unit vectors is their **cosine similarity**. The profiles (3, 4) and (6, 8) have lengths 5 and 10. Their dot product is 50, so the cosine is 50/(5 × 10) = 1. Their Euclidean distance is 5. One comparison detects a shared shape and the other retains differences in scale.

Pearson correlation takes the cosine after subtracting each vector's mean. Subtracting a constant from every channel leaves a correlation unchanged, yet it changes the relative contribution of rare channels. A perfectly flat profile has zero variance and hence no defined correlation. Its cosine with a nonzero catalog remains defined. Even a very high cosine can obscure a small systematic residual at a biologically distinctive channel.

### How a Prior Can Reduce the Number of Components

A **prior distribution** describes plausible parameter values before the current observations are considered. Bayes' rule assigns each candidate value a posterior weight proportional to its likelihood times its prior weight. For instance, if two explanations start with odds of 1 to 4 and the data favor the first by a factor of 8, the posterior odds are 2 to 1.

Bayesian NMF can assign a scale parameter to each component. A small scale favors very small contributions. Estimating the scales from the data allows a component with little independent support to shrink toward zero. This strategy is called **automatic relevance determination**. The inferred number depends on the prior and the assumed noise model. The 2020 comparison of SigProfiler and SignatureAnalyzer illustrates why the agreement between distinct extraction approaches is informative.

---

## Assigning Known Signatures to a Tumor

### A Reference Changes the Unknowns

In *de novo* extraction, both the profiles W and the exposures H are unknown. In **reference fitting**, W is supplied by a catalog such as COSMIC. One tumor can now inform its own exposure vector. The answer depends on which columns the investigator allowed. If the true process is missing, a combination of other columns can mimic it.

Ordinary least squares chooses coefficients that minimize the sum of squared residuals. A negative coefficient may improve the fit by canceling part of another profile. **Nonnegative least squares** restricts the solution to coefficients at least zero. In Table 1-2 a fraction f predicts a channel I proportion of 0.1 + 0.6f. An observed proportion of 0.04 would imply f = −0.1 from this channel alone. Under the constraint, the closest attainable value for this channel is 0.1. The remaining discrepancy deserves inspection. A fitted zero at a boundary can arise from noise or an inadequate reference.

### Attributing One Event

For a mutation in channel I of Table 1-2, the expected contributions are 42 from A and 4 from B. Conditional on observing that channel, the probability of A under the model is 42/46, about 91%. For channel II the corresponding probability is 12/20, exactly the original 60%. Even a perfectly reconstructed catalog leaves the origin of an individual mutation uncertain.

### Where Software Choices Enter the Inference

[SigProfilerExtractor](https://github.com/AlexandrovLab/SigProfilerExtractor) compares solutions across repeated decompositions. SignatureAnalyzer uses Bayesian factorization to learn how many components receive support. [sigminer](https://shixiangwang.r-universe.dev/sigminer/doc/manual.html) provides both extraction and fitting, including quadratic programming for fitting fixed profiles. Quadratic programming is applicable because expanding a squared residual gives a quadratic function of the exposures with linear nonnegativity constraints. MutationalPatterns includes strict refitting and bootstrap comparisons that help assess small contributions ([Manders et al. 2022, BMC Genomics](https://doi.org/10.1186/s12864-022-08357-3)).

Two reports can use exactly the same software and make different claims. One discovers a profile shared by several tumors. Another attributes events to a fixed set of profiles. The method description should identify the unknowns, the reference version, the loss function and the evidence that the answer is stable.

---

## What the Signatures Revealed About Cancer

### Age, Cell Lineage, and Normal Tissues

The early pan-cancer study found a strong association between age at diagnosis and the burden of its signature 1A/B in many tissues. A plausible mechanism is the progressive accumulation of substitutions at methylated cytosines. A regression of counts on age estimates an average change per year in the sampled population. The intercept need not be a literal mutation burden at birth. Patients of different ages also differ in cell history and exposures.

Whole genomes of normal lymphocytes provide an independent perspective. Naive B and T cells carried SBS1 and a prominent blood-associated background. Memory cells also carried contributions from additional processes ([Machado et al. 2022, Nature](https://doi.org/10.1038/s41586-022-05072-7)). A process observed in cancer can operate long before transformation. A tumor's catalog includes the history of the cell from which it arose.

### APOBEC Activity and Local Clusters

APOBEC cytidine deaminases act on single-stranded DNA. Deamination creates uracil. Copying across uracil can produce a C-to-T substitution, whereas removal of uracil and subsequent processing of the site can produce other outcomes. SBS2 and SBS13 capture related patterns enriched for changes at cytosines with a preceding T and a following A or T.

The original pan-cancer analysis found localized clusters in several cancer types ([Alexandrov et al. 2013, Nature](https://doi.org/10.1038/nature12477)). The distribution along a chromosome adds evidence that the 96 counts discard. **Kataegis** describes a local cluster of mutations. If successive mutations lie unusually close together, share the same strand orientation and occur in compatible contexts, a localized episode of damage becomes plausible. Shuffling mutations uniformly across a chromosome is a poor comparison when coverage and susceptible contexts vary. A useful null model preserves the parts of the genome in which such events could have been detected.

### Environmental Damage and DNA Repair

Table 1-3 gives examples of how a proposed mechanism draws support from several kinds of evidence. A signature name indexes a statistical pattern. The interpretation of that pattern can change when the reference is revised.

**Table 1-3. Distinct observations support different mechanistic interpretations of cancer signatures.**

| Pattern | Proposed process | Supporting observation |
|---|---|---|
| SBS1 | Deamination of methylated cytosine | C>T at CpG sites and accumulation with age |
| SBS2 and SBS13 | APOBEC activity | Shared sequence preferences and distinct repair outcomes |
| SBS4 | Tobacco-associated damage | C>A enrichment and transcriptional strand asymmetry |
| SBS7a and SBS7b, DBS1 | Ultraviolet damage | Changes at adjacent pyrimidines, including CC>TT |
| SBS3 | Defective homologous recombination | Co-occurrence with characteristic deletion and rearrangement patterns |
| SBS6 and related profiles | Defective mismatch repair | Substitutions accompanied by instability in repeat tracts |
| SBS10a and SBS10b | Defective polymerase epsilon proofreading | Characteristic substitution contexts in tumors with proofreading defects |

In melanoma, the coincidence of CC>TT doublets and SBS7a or SBS7b provided a way to connect two independently tabulated classes of mutation. Analyses of tobacco-associated cancers likewise identified a doublet pattern, DBS2, associated with SBS4 ([Alexandrov et al. 2020, Nature](https://doi.org/10.1038/s41586-020-1943-3)). Among indels, ID1 and ID2 emphasize additions and losses, respectively, of a T in a long T run. Replication slippage explains why the run length matters. Mismatch repair usually corrects many such errors. A defect in the exonuclease activity of polymerase epsilon affects an earlier safeguard, the proofreading of newly incorporated bases during replication.

Damage on the transcribed strand can stall RNA polymerase and recruit repair. An excess of mutations on the opposite strand after accounting for opportunities can therefore implicate a repair mechanism. The record also depends on which base was damaged. A C>A event written in pyrimidine orientation can reflect damage to the complementary G.

### Repair Deficiency and the Limits of a Genomic Record

Homologous recombination can use an intact DNA copy to repair a double-strand break. Loss of this capacity can favor alternative repair routes. HRDetect combined several mutation features to estimate the probability of deficient BRCA1 or BRCA2 protein function in breast tumors ([Davies et al. 2017, Nature Medicine](https://doi.org/10.1038/nm.4292)). Combining evidence across mutation classes helped identify tumors whose history suggested deficient repair even when a germline variant alone would have missed the pattern.

A genomic record accumulates over time. If a later alteration restores repair, mutations acquired during the deficient period remain. A historical signature by itself cannot establish current drug sensitivity.

---

## What a Tumor Genome Can Resolve

### Power, Purity, and the Territory Sequenced

When p is small, the chance of observing zero events of a distinctive type in n independent draws is (1 − p) raised to n. At p = 0.01 that probability is about 37% for 100 draws and less than 0.01% for 1,000. An exome with few events can miss a real process even after correcting for sequence opportunity. Low tumor purity can preferentially hide variants carried by only a fraction of tumor cells. Preparation artifacts can instead add a reproducible pattern.

### Relative Time and Identifiability

A mutation copied during a later chromosomal gain can be present on two copies, whereas a mutation acquired after the gain may be present on just one. Comparing the catalogs of earlier and later events revealed changes in the processes active during cancer evolution ([Gerstung et al. 2020, Nature](https://doi.org/10.1038/s41586-019-1907-7)). A single-copy mutation on a chromosome that escaped duplication can also be old. Timing therefore requires an explicit model of which copies were gained.

**Identifiability** asks whether different parameter values can produce the same observations. If two profiles coincide over the territory sequenced, only their combined exposure is identifiable. More coverage of the same sites cannot separate them. A second class of mutation, a strand-specific pattern or an independently measured repair defect can distinguish histories that remain equally plausible in an SBS catalog.
