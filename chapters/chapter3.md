# Chapter 3. Exploratory Data Analysis and Batch Effects in RNA Sequencing and Proteomics

A protein appears to double in abundance after treatment. Yet within each processing batch, the treated cultures have a lower mean log₂ signal than the controls. Both observations come from the same twelve cultures. Which comparison tells us how the cultures responded?

In this constructed experiment, each donor contributes one primary cell culture. Six cultures receive a drug and six receive vehicle. The laboratory splits each harvest for bulk RNA sequencing (RNA-seq) and mass spectrometry. It processes the harvests in batches A and B. Four of the six treated cultures enter the second batch (**Table 3-1**). An instrument that gives stronger signals in B would favor the treated group even if the drug had no effect.

**Table 3-1. The two conditions contribute different numbers of cultures to each batch.**

| Batch | Vehicle | Drug |
|---|---|---|
| A | A1, A3, A4, A6 | A2, A5 |
| B | B2, B5 | B1, B3, B4, B6 |

A **batch effect** is a systematic difference associated with how samples were processed or measured. The allocation in **Table 3-1** makes a batch effect a possible explanation. It supplies no evidence yet that the instrument changed. What would happen if the laboratory exchanged one vehicle sample in A for one drug sample in B before processing? The numbers of donors and measurements would stay the same, but both conditions would experience the same mix of batches.

<iframe src="../assets/animations/ch03-sample-units.html" title="Counting donors across two assays" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Counting donors across two assays](../assets/animations/ch03-sample-units.png)

</iframe>

The first control specimen enters both assays. Two reads come from one library fragment, and two injections draw on one digest. The study still has six independent donors per group.

**Exploratory data analysis** (EDA) uses plots, numerical summaries and the experimental record to find patterns and alternative explanations for them. A useful starting point is a sample sheet with a unique harvest ID linking the assays. Before examining a single gene, match those IDs to the columns of the count matrix and to the protein measurements. A join by file order can silently attach a drug label to the wrong culture.

---

## What a Sequencing Report Measures

A1 has a high fraction of uniquely mapped reads. B6 has a lower fraction. Could a change in RNA quality account for the difference? The answer depends on where reads disappear between sequencing and counting.

[MultiQC](https://docs.seqera.io/multiqc/reports) collects results from other programs. Its General Statistics table depends on the logs and settings available for that run. A blank cell can mean that a log was missing. A sample name can refer to a mate file, a library or a merged sample. For paired-end data, two files can describe the same set of fragments. Check the sample names and the reporting unit before adding counts.

**Table 3-2** follows one library through common reports. In FastQC, the number of sequences measures depth. FASTQ base qualities refer to the confidence in individual base calls. STAR evaluates how reads align to a reference genome. A counting program then asks whether an alignment supports a particular annotated feature. Each row suggests an observation that could distinguish explanations for an unusual value.

**Table 3-2. RNA-seq quality measures refer to different stages and denominators.**

| Report | Measurement | Comparison to make |
|---|---|---|
| FastQC | Total sequences and read length per file | Compare mates and check whether trimming shortened one run. |
| FastQC | Base quality by cycle and adapter content by position | Look for a late fall in quality or a rise in adapter sequence from short inserts. |
| FastQC | GC content and overrepresented sequences | Compare the distribution of guanine plus cytosine (GC) fractions with peer libraries and identify abundant sequences. |
| FastQC | Estimated duplication of read sequences | Check depth and expression of abundant transcripts before blaming amplification. |
| STAR | Unique, multiple and failed alignments relative to input | Distinguish repetitive sequence from reads that fail because too little sequence aligns. |
| featureCounts | Assigned fraction of units in the counting summary | Inspect losses to ambiguity, multiple alignments and lack of overlap with annotated features. |
| RSeQC | Coverage along scaled transcripts and inferred strand orientation | Compare coverage near the two ends and check the expected strand convention. |

The adapter profile gives the fraction of reads in which the program has detected an adapter by each position. A sharp rise late in a read can occur when the sequencer reads past a short insert. A second peak in the GC distribution warrants identifying the sequences that contribute to it. For example, residual ribosomal RNA can consume much of a library while providing little information about messenger RNA abundance.

A Phred quality of 30 corresponds to an estimated base error probability of 10⁻³. A median of 30 at a particular cycle can coexist with many poor calls in the lower tail. In a library dominated by a few abundant transcripts, independent fragments can also yield identical sequences. The [FastQC duplication estimate](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/Help/3%20Analysis%20Modules/8%20Duplicate%20Sequences.html) alone cannot identify which reads came from repeated amplification of the same molecule.

Suppose the [STAR log](https://docs.seqera.io/multiqc/modules/star) reports 20 million input pairs and 16 million uniquely mapped pairs. The unique fraction is 80%. If only those 16 million pairs reach [featureCounts](https://docs.seqera.io/multiqc/modules/featurecounts) and it assigns 12 million fragments, its assignment rate is 75%. The yield relative to the original input is 60%. The multiplication works here because the second denominator is exactly the first numerator. With a different input file or a change from pairs to individual reads, that identity fails.

In a stranded protocol the orientation of a fragment tells the counter which DNA strand produced the transcript. A library can align well but lose many assignments if the counting convention reverses that orientation. Compare the two orientation fractions in the RSeQC strand report with the library protocol before interpreting the assignment rate.

An RNA molecule can contribute fewer reads near its 5′ end even when its remaining sequence aligns perfectly. Suppose the molecule breaks before selection with oligo(dT). The fragment bearing the poly(A) tail can bind the capture reagent. Upstream fragments lack that tail (**Figure 3-1**).

![Intact and broken transcripts during poly(A) selection](../assets/figures/ch03_fig01_rna_coverage.png)

**Figure 3-1. A break before poly(A) selection changes which sequence reaches the library.** (a) An intact transcript carries its upstream sequence through capture. (b) The tail-bearing fragment survives selection after a break. The drawing places one break at a fixed position. In a sample, breaks at different positions across molecules can produce a gradual decline in coverage toward the 5′ end.

<iframe src="../assets/animations/ch03-rna-coverage.html" title="How RNA degradation can shift coverage toward the 3′ end" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![How RNA degradation can shift coverage toward the 3′ end](../assets/animations/ch03-rna-coverage.png)

</iframe>

Three copies of one transcript pass through poly(A) selection. Each break leaves a shorter piece attached to the tail. The aligned reads show how coverage can fall near the 5′ end even when the original molecules had the same length.

A [gene body coverage profile](https://docs.seqera.io/multiqc/modules/rseqc) places transcripts of different lengths on a common 5′ to 3′ scale. A loss of upstream coverage across many genes warrants a check of RNA integrity and handling time. A protocol designed to measure 3′ ends produces a similar pattern by design. Controlled degradation experiments have shown how RNA quality can distort expression estimates after poly(A) selection ([Sigurgeirsson et al. 2014, PLOS ONE](https://doi.org/10.1371/journal.pone.0091851)). Compare like protocols before identifying a failed library.

### When a Peptide Goes Missing

A missing protein intensity raises a different question. Did the digest contain the expected peptide, and could the instrument detect it? In the sequence R–AGLQVK–TFSER–G, trypsin can cleave after the initial arginine, the internal lysine and the next arginine. Cleavage after lysine releases AGLQVK. A **missed cleavage** at that position leaves AGLQVKTFSER. At the same charge, the longer peptide has a higher mass-to-charge ratio (**Figure 3-2**).

![Two digestion products of the same protein segment](../assets/figures/ch03_fig02_peptide_detection.png)

**Figure 3-2. Cleavage determines which peptide carries the signal.** (a) Cleavage after lysine yields the target peptide AGLQVK. (b) A missed cleavage joins it to TFSER. Only ions containing the target sequence are shown, at equal positive charge and with schematic peak heights. Both products can occur in a digest, and a search restricted to the shorter peptide can miss the longer one.

For each run, compare the fraction of identified peptides with missed cleavages, the number of peptides identified, the median log₂ intensity and the fraction missing from a common peptide list. A run with many missed cleavages calls for a check of digestion records. A decline in signal with injection order calls for a different control.

Repeated injections of one pooled digest by liquid chromatography coupled to mass spectrometry (LC–MS) hold the material constant. A fall in its signal over the run supports a change in measurement sensitivity. A pool made after digestion cannot diagnose a failure that occurred during digestion of an individual sample. Record the stage at which each control entered the experiment.

<iframe src="../assets/animations/ch03-peptide-signal.html" title="When a reference peak falls below the reporting threshold" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![When a reference peak falls below the reporting threshold](../assets/animations/ch03-peptide-signal.png)

</iframe>

Five injections of the same pooled digest measure one peptide repeatedly. In this simulation, two peaks fall below the reporting threshold. A missing value alone cannot establish that the protein was absent.

A missing intensity carries no measurement of zero abundance. Replacing every missing value with the same low number can make the samples with the most missing peptides cluster together. Compare the score plot for well-observed proteins with the pattern of missingness itself. In a peptide-level analysis, measurements from the same donor share biological variation. Models for mass spectrometry can account for the experimental design and repeated measurements ([Choi et al. 2014, Bioinformatics](https://doi.org/10.1093/bioinformatics/btu305)).

---

## Which Measurements Follow a Principal Component?

The laboratory extracted RNA on three days. It then distributed the libraries across two processing batches. Extraction day, processing batch and treatment each divide the same twelve cultures in a different way. Which division follows the largest differences in expression?

For **principal component analysis** (PCA), put samples in rows and measured features in columns. For RNA-seq, begin with genes that have adequate counts, account for library size and composition, and transform the counts to reduce the dependence of variance on the mean. For a separate protein analysis, one might use normalized log₂ intensities for proteins measured in every sample. This restriction favors readily detected proteins. A comparison with a less restrictive feature set can reveal how much the choice matters.

Subtract the mean of each feature across samples. A **loading** gives the weight of that feature along an axis. Multiply the centered measurements of one sample by the corresponding weights and add the products to obtain its **principal component score**. The first principal component (PC1) uses the unit direction with greatest sample variance. PC2 finds the greatest remaining variance perpendicular to PC1. Scaling every feature to unit variance first would give a noisy low-variance feature as much initial weight as a variable, well-measured one.

To see the calculation, take just two transformed RNA features with means of 10. In this constructed example the two features have equal variance and positive covariance. PC1 adds their centered values and divides by √2. PC2 subtracts the second centered value from the first and divides by √2. For A1 the centered values are about −7.12 and −4.19. Their sum gives a score of −8.00 after division. Reversing both loadings on an axis reverses its scores and preserves every distance.

**Table 3-3** joins the scores to the sample sheet. The last column comes from the other half of each harvest. The protein measurement played no part in constructing the RNA axes.

**Table 3-3. Twelve simulated harvests link RNA scores, alignment quality and protein intensity.**

| ID | Condition | Extraction day | Unique pairs (%) | PC1 | PC2 | Log₂ protein |
|---|---|---|---|---|---|---|
| A1 | Vehicle | 1 | 96 | −8 | −2.08 | 7.0 |
| A2 | Drug | 2 | 93 | −7 | 2.81 | 6.5 |
| A3 | Vehicle | 3 | 94 | −6 | −0.31 | 7.5 |
| A4 | Vehicle | 1 | 91 | −5 | −2.42 | 8.5 |
| A5 | Drug | 2 | 92 | −4 | 2.46 | 7.5 |
| A6 | Vehicle | 3 | 90 | −3 | −0.65 | 9.0 |
| B1 | Drug | 1 | 84 | 3 | 2.65 | 12.0 |
| B2 | Vehicle | 2 | 85 | 4 | −3.46 | 13.5 |
| B3 | Drug | 3 | 81 | 5 | 1.42 | 12.5 |
| B4 | Drug | 1 | 82 | 6 | 1.31 | 13.5 |
| B5 | Vehicle | 2 | 79 | 7 | −1.81 | 14.5 |
| B6 | Drug | 3 | 78 | 8 | 0.08 | 14.0 |

The first axis accounts for 88.7% of the combined variance of the two RNA features. The second accounts for 11.3%. Treatment separates the cultures more clearly on the smaller axis (**Figure 3-3**). In a larger dataset, inspect further components and the genes with large absolute loadings. A strong contribution from genes with long transcripts could motivate a comparison of gene body coverage across libraries.

![RNA score map aligned with mapping percentage, PC1 rank and extraction day](../assets/figures/ch03_fig03_score_tracks.png)

**Figure 3-3. Several sample characteristics follow the same RNA axis.** (a) Each point represents a culture. Fill and the first letter of each label identify batch. Triangles indicate drug exposure. (b) Read down from a culture to find its PC1 rank, the percentage of input pairs that mapped uniquely and its extraction day. The horizontal distances retain the original PC1 scale. A6 and B1 are neighbors in rank despite the wide gap between their scores.

<iframe src="../assets/animations/ch03-pc-overlays.html" title="Linking principal components to sample records" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Linking principal components to sample records](../assets/animations/ch03-pc-overlays.png)

</iframe>

A1 has 96% uniquely mapped pairs and B6 has 78%. Keeping each culture at its original PC1 coordinate while replacing PC2 with mapping percentage reveals a gradient across the two batches.

How much of the variation along PC1 lies between batches? A **linear regression** of PC1 on a batch indicator predicts the batch means, −5.5 and 5.5. Their difference is 11 score units. The fitted fraction of score variance, R², equals one minus the residual sum of squares divided by the total centered sum of squares. Here R² = 1 − 35/398 = 0.912. The denominator is the variation of PC1 alone. The 88.7% on the plot uses the total variation of both RNA features.

With unique mapping percentage as the sole predictor, each extra percentage point corresponds to a fitted decrease of 0.943 PC1 units and R² is 0.971. Adding batch to that model raises R² to 0.983. The two predictors carry much of the same information. The data give us no samples from different batches at the same mapping percentage. A comparison that holds mapping fixed relies on extrapolation.

The same comparison can start from the quality measure. Averaging the six library percentages in each batch gives 556/6 = 92.7% in A and 489/6 = 81.5% in B. A1 and B6 differ by 18 percentage points, yet neither sample looks exceptional among its batch mates. Check the reference version, read length and mismatch summaries for the two batches before excluding B6. If a reference version changed, realigning all libraries to a common reference addresses a known difference in measurement.

A separate regression of PC2 on condition gives R² = 0.757. This association could reflect a drug response. Check whether it persists within each batch and whether the genes carrying the pattern have a plausible biological connection. A similar separation in the protein assay may also have a shared technical origin if both aliquots experienced the same delay before freezing.

### What Does a Rank Test Detect?

A slope expresses a change in score units. Suppose instead that a laboratory asks whether higher mapping percentages generally accompany lower scores. A **rank** records position in the ordered sample. Spearman correlation is the ordinary Pearson correlation of the ranks of two variables. In **Table 3-3** the Pearson correlation between mapping percentage and PC1 is −0.985. The Spearman correlation is −0.972. The inverse ordering persists when the distances between observations disappear.

Extraction day calls for a different comparison. Treating day as a number would ask about a trend with time. Treating it as a factor allows the middle day to differ from both others. A one-way analysis of variance tests equality of the three means. The usual parametric F reference distribution assumes independent, normally distributed errors with the same variance in each group. For a mean comparison with unequal variances, Welch’s analysis of variance allows group-specific variances.

With two independent groups the analogous mean comparison is Welch’s t test. A Wilcoxon rank-sum test instead uses the relative ordering across groups. Paired observations require a comparison that preserves the pairs, such as a paired t test on within-donor differences. The choice depends first on the unit of observation and the quantity of interest.

The **Kruskal–Wallis test** uses ranks pooled across groups. Under the null of identical distributions, independent observations have exchangeable group labels. This nonparametric test requires no normal model for the scores. It can detect differences in mean rank arising from differences in distribution shape. A location interpretation is clearest when the groups have similarly shaped distributions with similar spread.

Order all twelve PC1 scores from smallest to largest. A6 and B1 differ by six score units but occupy adjacent ranks, 6 and 7 (**Figure 3-3b**). The four cultures from extraction day 1 occupy positions 1, 4, 7 and 10. Their sum is 22. The other days have sums of 26 and 30. On the original score scale, the day means are −1, 0 and 1. Each day includes two cultures from each batch.

<iframe src="../assets/animations/ch03-rank-sums.html" title="How PC1 scores become Kruskal–Wallis rank sums" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![How PC1 scores become Kruskal–Wallis rank sums](../assets/animations/ch03-rank-sums.png)

</iframe>

Sample B1 has a PC1 score of 3, which places it at rank 7 among all 12 samples. It keeps that rank when it joins the other three samples from extraction day 1.

The mean rank is (12 + 1)/2 = 6.5, so each day has an expected sum of 4 × 6.5 = 26. For each group, square the difference between the observed and expected sums and divide by its sample size. With no ties, multiplying the total by 12/[N(N + 1)] gives the Kruskal–Wallis statistic for N observations. Here H = 12/(12 × 13) × (16/4 + 0/4 + 16/4) = 0.615. Tied observations receive their average rank and require a correction to the variance of the ranks.

The [usual chi-square approximation](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/kruskal.test.html) with two degrees of freedom gives P = 0.735. With only four cultures per day, we can enumerate the 34,650 ways to assign the twelve ranks to three labeled groups of four. Of these, 26,670 give H at least this large, for an exact P of 0.770 under unrestricted exchangeability. This result leaves considerable uncertainty about day effects. If the experiment assigned days within blocks, permutations must respect those blocks. Repeated injections of a donor cannot be permuted as independent donors.

A screen of five components against ten sample characteristics produces 50 comparisons. Record effect sizes, sample counts and missing entries alongside the plots. For formal screening, specify the family of tests in advance and account for multiplicity, for example with the Benjamini–Hochberg procedure under independence or suitable positive dependence. A variable chosen after inspecting the strongest associations needs independent confirmation.

---

## Why the Protein Contrast Reverses

Return to the protein intensities in **Table 3-3**. The six vehicle values sum to 60 and the six drug values sum to 66. Their mean log₂ intensities differ by 11 − 10 = 1. On the original scale this corresponds to a ratio of geometric means of 2.

Within A, the two drug values average 7 and the four vehicle values average 8. Within B, the corresponding means are 13 and 14. Each difference is −1, a ratio of 0.5. How can the pooled difference have the opposite sign?

A **covariate** is a variable recorded for an observation and used as a predictor in a model. Let B equal 1 for batch B and 0 for batch A. Let D equal 1 for drug and 0 for vehicle. A regression with these two predictors estimates a common drug difference while allowing a shift between batches. For these data, the fitted mean log₂ intensity is 8 + 6B − D.

The drug group has a larger fraction of samples in B. The difference in fractions is 4/6 − 2/6 = 1/3. The six-unit batch shift therefore contributes 6 × 1/3 = 2 units to the pooled contrast. Adding this contribution to the within-batch difference gives −1 + 2 = 1 (**Figure 3-4**). This sign reversal between within-batch comparisons and the pooled comparison is an instance of Simpson's paradox driven by unequal batch allocation.

![The protein mean falls from vehicle to drug in both batches but rises after pooling](../assets/figures/ch03_fig04_protein_reversal.png)

**Figure 3-4. Unequal batch composition reverses the protein contrast.** The circles show individual log₂ intensities. Solid lines connect the vehicle and drug means within each batch. The dashed line connects pooled means. Four of the six drug observations come from the higher batch, compared with two of the six vehicle observations. Each line compares groups of independent donors.

<iframe src="../assets/animations/ch03-batch-contrast.html" title="Why the protein contrast changes sign within batches" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Why the protein contrast changes sign within batches](../assets/animations/ch03-batch-contrast.png)

</iframe>

The drug group contains four samples from batch B, where measured protein intensity is higher. The vehicle group contains only two. Subtracting the fitted batch shift moves all six cultures from B downward, and the solid line connects the adjusted means.

**Adjustment** compares fitted outcomes at common values of the other predictors. For instance, give A and B equal weight in both conditions. The average fitted log₂ intensity becomes (8 + 14)/2 = 11 for vehicle and (7 + 13)/2 = 10 for drug. Any common weighting gives the same contrast here because the two batch-specific differences agree.

How precisely have we estimated the change? Twelve independent cultures and three fitted coefficients leave nine residual degrees of freedom. Under a linear model with independent normal errors of equal variance, the 95% confidence interval for the drug coefficient runs from −2.13 to 0.13 log₂ units. The point estimate has reversed direction, yet the interval includes zero.

Choosing covariates requires a history of the experiment. Processing batch is a plausible source of technical variation. A pretreatment donor characteristic may predict the outcome or influence treatment assignment. A quality measure collected after treatment can lie on the biological path of interest. If treatment changes the abundance of a highly expressed transcript, the fraction of duplicate reads can change as a consequence. Holding duplication fixed could remove part of the response.

Write down the target comparison and the primary adjustment set before looking for significant genes. Use handling records and independent controls to justify additional terms. If RNA integrity is uncertain, compare estimates with and without that measure on the same complete cases, then report how many cultures the restriction removed. A principal component can carry the treatment response itself. Subtracting PC1 or adding every score associated with treatment can erase the variation that motivated the study.

### How a DESeq2 Formula Specifies the Comparison

A gene with twice as many reads in one library may simply have had twice the opportunity to be sampled. Consider a different gene in the same experiment. Let q denote its expected count at a standard library size and composition. A sample-specific **size factor** s scales this quantity to the expected count μ = s × q. DESeq2 commonly estimates relative size factors from the median of gene-wise ratios to a reference constructed from geometric means. If nearly all transcripts change together, relative counts alone cannot establish a global change in RNA per cell. External standards added in proportion to cell number can help address that question.

Suppose q is 80 for vehicle and 40 for drug in A, and 160 for vehicle and 80 for drug in B. For four representative libraries in that order, let s be 1, 2, 0.5 and 2. Their expected counts are 80, 80, 80 and 160. Equal expected counts in the first two libraries conceal a twofold expression difference.

<iframe src="../assets/animations/ch03-count-offset.html" title="How size factors change expected counts for one gene" loading="lazy" style="display:block;width:100%;height:425px;margin:1.5em 0 1em;border:0">

![How size factors change expected counts for one gene](../assets/animations/ch03-count-offset.png)

</iframe>

In batch A, both expected counts equal 80. The drug sample has twice the size factor of the vehicle sample. Dividing each model mean by its size factor reveals a drug-to-vehicle ratio of 0.5 in each batch.

Biological replicates from different donors vary more than pure sequencing-depth chance alone predicts. For a given gene, DESeq2 models a count with a negative binomial distribution. Its variance is μ + αμ². The **dispersion** α describes variation beyond Poisson sampling. Dividing by the Poisson variance μ gives 1 + αμ. At α = 0.05, means of 40, 80 and 160 therefore give three, five and nine times the Poisson variance. With μ = 80 and α = 0.05, the variance is 80 + 0.05 × 6,400 = 400. DESeq2 uses information across genes to stabilize dispersion estimation ([Love et al. 2014, Genome Biology](https://doi.org/10.1186/s13059-014-0550-8)). The four expectations above illustrate a model. Estimating its uncertainty requires the observed replicate counts.

For a gene count matrix, supply untransformed integer counts with sample columns in the same order as the metadata rows. Reserve variance-stabilizing or regularized log transformations for analyses such as PCA. Because the size factor s—estimated during normalization and held fixed when fitting each gene's count model—scales the expected count by a relative normalization multiplier reflecting library size and composition rather than an unknown biological effect, its logarithm log₂ s enters the model as an **offset** with its regression coefficient fixed at one. In the fitted count model, log₂ μ equals log₂ s plus the linear predictor on the log₂ scale. A batch coefficient, in contrast, must be estimated.

Suppose the fitted dataset is named `dds`. The formula `~ batch + condition` refers to two columns in the sample sheet. Code both as factors and choose A and vehicle as reference levels. An intercept enters by default. In the numerical example the predictor for log₂ q is log₂ 80 + B − D. The batch coefficient is +1 and the drug coefficient is −1. For this additive model, `results(dds, contrast = c("condition", "drug", "vehicle"))` requests drug relative to vehicle. Swapping the last two names reverses the sign. The [DESeq2 guide](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html) describes factor coding and contrasts.

Changing the order of the two additive terms leaves the fitted means unchanged for a full-rank design. The default reported coefficient can change with the last term, so name the comparison explicitly. The scientific question determines which other variables belong in the formula.

- For `~ batch + age + condition`, numeric age in years adds a constant log fold change per year. Entering numbers for unrelated batches would impose an analogous trend with no physical justification.
- For `~ donor + condition`, a paired experiment must provide within-donor contrasts. In **Table 3-3** each donor receives one condition. Giving each donor a separate intercept would absorb the condition difference.
- For `~ batch * condition`, the asterisk expands to `batch + condition + batch:condition`. With the stated references, the condition coefficient gives the drug effect in A. Add the interaction coefficient to obtain the effect in B. Estimating both effects requires the relevant combinations of batch and condition.

For a prespecified coefficient, a Wald test compares its estimate with zero relative to its standard error. A likelihood ratio test can compare the interaction model with the additive model to ask whether treatment effects differ across batches. Interpret adjusted P values across the genes tested for the stated question. A batch-corrected plot can illustrate structure, but fitting the model to the original counts retains the link between the mean, the variance and the measured libraries.

### When the Experiment Cannot Separate Two Effects

Imagine that all six vehicle cultures entered A and all six drug cultures entered B. The batch indicator and drug indicator would match in every row. This is **complete confounding**. A five-unit difference could come from a batch shift of six and a drug effect of −1. It could equally come from a batch shift of four and a drug effect of +1 (**Figure 3-5**).

![Allocations of twelve cultures with balanced, unequal and absent overlap between conditions](../assets/figures/ch03_fig05_design_overlap.png)

**Figure 3-5. Overlap determines whether a drug effect can be estimated.** Each symbol represents one donor in batch A or B. The middle design uses the twelve cultures in Table 3-1. The other designs reassign the same numbers of donors to batches. The relative standard error (SE) compares each additive model with the balanced design at the same residual variance. In the last design neither batch contains both conditions.

<iframe src="../assets/animations/ch03-design-rank.html" title="How confounding makes two design columns identical" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![How confounding makes two design columns identical](../assets/animations/ch03-design-rank.png)

</iframe>

In the alternative experiment, every sample in batch B receives treatment. Increasing the fitted batch coefficient by one unit and decreasing the drug coefficient by one unit leaves all twelve predictions unchanged.

How much precision did the original imbalance cost? For the additive protein model, a batch with v vehicle cultures and d drug cultures contributes v × d/(v + d) to the information about the drug effect in units of inverse residual variance. Add the contributions across batches. The balanced design gives 3, and the observed design gives 8/3. Standard errors vary inversely with the square root of that sum, so the observed standard error is √(9/8) ≈ 1.06 times the balanced one. This calculation assumes independent errors with common variance. With complete confounding both contributions are zero.

Each column in the experimental table acts like one independent dial the model can turn, so when two columns become identical the model loses a dial and cannot separate the two effects. The **design matrix** has a row for each sample and a column for each coefficient. Its rank counts linearly independent columns. This use of rank differs from ordering observations in a rank test. In **Table 3-1** the intercept, batch and drug columns have rank three. In the alternative design the rank falls to two. Dropping the batch column would give the entire difference to treatment. No new observation would justify that choice.

Inspect the cross-tabulation and the columns from `model.matrix(~ batch + condition, data = samples)` together. For a matrix named `X`, `qr(X)[["rank"]]` gives a numerical rank to compare with `ncol(X)`. A single culture in an otherwise empty combination can restore full rank for the additive model while leaving the separation of the two effects highly dependent on that culture. Check replication and the influence of individual samples as well.

A published experiment illustrates what a shared control can supply. In a reanalysis of growth factor receptor network data, Zhang and colleagues examined batches with separate perturbations of the HER2, EGFR and wild-type KRAS signaling proteins. Each batch also included cells carrying a green fluorescent protein vector. Before adjustment the control profiles separated by batch. After ComBat-seq adjustment the controls clustered together and the perturbations separated from the controls ([Zhang et al. 2020, NAR Genomics and Bioinformatics](https://doi.org/10.1093/nargab/lqaa078)). The shared vector gave each perturbation a local reference. The study could not directly measure how the same perturbation would behave in a batch where it was absent.

The twelve cultures in **Table 3-1** supply a stronger comparison for the drug. Both batches contain vehicle and drug cultures, and the estimated protein difference is negative in each. The experiment leaves room for a small increase as well as a substantial decrease. Processing more independent cultures from each condition in both batches would narrow that uncertainty. Reinjecting the same digest would tell us how repeatable the instrument was.
