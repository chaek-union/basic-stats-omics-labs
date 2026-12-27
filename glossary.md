# Glossary

**Ablation study**. A controlled computational perturbation that removes, shuffles, or replaces one component along a pipeline or model while holding the data split, training protocol, and evaluation metric fixed. (Chapter 28)

**Absolute path**. A file or folder address that begins at the root directory (`/`) and leads to the same place from any working directory. (Chapter 1)

**Absorbing Markov chain**. A Markov random walk containing terminal absorbing states that cannot be exited once reached, allowing exact calculation of fate absorption probabilities from every transient state. (Chapter 21)

**Adaptive multilevel splitting**. A sequential Monte Carlo tail-estimation algorithm that advances candidate samples across staged median thresholds using conditional swaps so tiny tail probabilities can be estimated accurately without brute-force sampling. (Chapter 15)

**Additive log-ratio**. The logarithm of the ratio of each component count in a compositional sample to a chosen reference component (`log(x_k / x_ref)`), breaking simplex closure distortion. (Chapter 30)

**Adjacency matrix**. A square array with one row and column per node. In a binary graph, an entry of one indicates an edge. (Chapters 16, 17)

**Adjustment**. A comparison of fitted outcomes at common values or a common distribution of other predictors. (Chapters 3, 12, 13)

**Adjustment factor**. A sample-specific positive weight multiplied into each individual's category variant counts before burden testing so differences in parental age, sequencing coverage, or cohort baseline rates do not create spurious case–control enrichment. (Chapter 13)

**Allele**. One sequence alternative at a locus. An allele index refers to the ordered alleles of one record. (Chapters 5, 6, 7, 8)

**Allele balance**. The fraction of informative reads assigned to a specified allele within a sample, often evaluated for heterozygotes. (Chapter 6)

**Allele count**. The number of called chromosome copies carrying a specified allele. (Chapters 5, 7)

**Allele depth**. The number of reads assigned to each allele in one sample. The VCF field AD lists the reference allele first and then each alternate allele. (Chapter 6)

**Allele frequency**. The fraction of called chromosome copies carrying an allele, or its underlying population probability. (Chapters 5, 7, 8)

**Allele number**. The total number of called copies contributing to an allele-frequency denominator. (Chapters 5, 7)

**Ambient RNA**. Cell-free mRNA released from lysed cells into suspension and co-encapsulated inside droplets alongside intact cells and empty beads. (Chapter 30)

**Analytic Pearson residual**. A closed-form standardized count residual under a shared-overdispersion negative-binomial null model (`θ = 100`) that stabilizes variance across genes and sequencing depths without iterative fitting. (Chapter 30)

**Aneuploidy**. An imbalance in the copy numbers of chromosomes relative to complete sets. (Chapter 26)

**APPRIS principal isoform**. A functionally prioritized transcript per gene selected from conserved protein domains, three-dimensional structural integrity, and cross-species residue conservation. (Chapter 29)

**Area under the curve**. The accumulated height of a curve over an interval. AUCell uses the early area of a gene recovery curve. (Chapters 20, 28)

**Attenuation bias**. Systematic shrinkage of an estimated regression coefficient toward zero, such as the slope falling to exactly (1 − r²) times its joint value when an outcome is residualized on a correlated covariate without residualizing the primary predictor. (Chapter 12)

**Attenuation ratio**. In LD score regression, the fraction (intercept − 1) / (mean χ² − 1) measuring how much of a GWAS scan's excess chi-squared inflation arises from confounding rather than polygenic signal. (Chapter 10)

**Automatic relevance determination**. A Bayesian approach that learns differential shrinkage for candidate components from the data. (Chapter 25)

**Autonormalization**. Iterative adjustment of background sequence weights so lower-order oligonucleotide frequencies (such as 1-mers, 2-mers, and 3-mers) match those of the foreground region set before motif enrichment testing. (Chapter 18)

**Average linkage**. A rule that measures dissimilarity between two groups by averaging the distances of all pairs with one member in each group. (Chapters 17, 27)

**B-allele frequency**. The fraction of observed allele signal assigned to the designated B allele at a locus. (Chapter 26)

**Background network**. The map of eligible nodes and relationships on which a set of candidates is evaluated. (Chapter 16)

**Background ratio**. In over-representation analysis, the proportion M / N of genes in the background universe that belong to a tested gene set. (Chapter 14)

**Background universe**. The complete pool of eligible genes that could realistically have been detected and selected into the query list under a given assay and tissue. (Chapter 14)

**Base quality score recalibration**. An empirical post-alignment procedure that tabulates mismatches at non-polymorphic sites stratified by read group, sequencing cycle, and dinucleotide context to correct systematic drift in nominal Phred base quality scores. (Chapter 2)

**Baseline risk**. The probability of an outcome in a stated population and time period at a specified reference level of the predictors. (Chapter 9)

**Batch effect**. Systematic variation associated with processing or measurement in different groups of samples. (Chapters 3, 28)

**Bayes factor**. Ratio of marginal probabilities or densities of the observed data under two models, after averaging over each model's unknown parameters. (Chapter 11)

**Bayesian information criterion**. A model comparison score that combines maximized log likelihood with a penalty for the number of estimated parameters and the sample size. (Chapter 23)

**Benjamini–Hochberg procedure**. A step-up multiple-testing rule that finds the largest ranked p-value satisfying p₍ₖ₎ ≤ (k/m)q* and calls ranks 1 through k significant, controlling the false discovery rate under independence and positive regression dependence. (Chapters 4, 13)

**Benjamini–Yekutieli procedure**. A conservative step-up modification of Benjamini–Hochberg that divides every threshold by the harmonic number c(m) = 1 + 1/2 + … + 1/m to guarantee false discovery rate control under arbitrary dependence. (Chapter 4)

**Bernoulli trial**. A single observation with two possible outcomes, often represented by zero and one. (Chapter 25)

**Betweenness centrality**. The sum, over pairs of other nodes, of the fraction of their shortest paths that pass through the focal node. (Chapter 16)

**Binding motif**. A pattern of sequence preferences associated with a DNA-binding protein or protein family. (Chapters 18, 20)

**Binomial distribution**. The distribution of the number of successes in a fixed number of independent Bernoulli trials with common success probability. (Chapters 6, 11, 13, 25)

**Biparental oligogenic assembly**. The Mendelian formation in an offspring of a two-hit or multi-hit rare-variant combination in which one qualifying allele is inherited from the mother and a second qualifying allele in another gene is inherited from the father, producing combinations absent in either unaffected parent. (Chapter 31)

**Biweight midcorrelation**. A median-based correlation estimator that downweights extreme outlier observations using Tukey's biweight function scaled by the median absolute deviation. (Chapter 17)

**Bonferroni correction**. A family-wise error control rule that compares each of m hypothesis tests against α/m, guaranteeing P(V ≥ 1) ≤ α without assuming independence among tests. (Chapters 4, 13)

**Boosting**. A method that adds models in sequence, fitting each new model to the errors left by the current ensemble. (Chapter 20)

**Bootstrap**. A resampling method that approximates the variability of a statistic by repeating the analysis on new draws from an estimated distribution. (Chapters 16, 22, 25, 28)

**Bottom-up proteomics**. Identification and measurement of proteins through peptides obtained by digesting them. (Chapter 23)

**Brunet algorithm**. An approach to nonnegative matrix factorization that alternates multiplicative updates of the two factors to reduce generalized Kullback–Leibler divergence. (Chapter 27)

**Burden shift test**. A domain-level aggregate test comparing the observed number of nominally significant categories enriched in cases or controls against a correlation-preserving label-swapping permutation distribution. (Chapter 13)

**Burden test**. A gene-based rare-variant association test that sums weighted signed variant scores across a genomic region before squaring, maximizing power when qualifying alleles act in the same direction. (Chapters 10, 31)

**Calibration**. Agreement between predicted probabilities and observed event frequencies in a specified population and time period. (Chapters 2, 9, 10)

**Call rate**. The proportion of eligible observations with a genotype call under stated filtering rules. (Chapters 5, 8)

**Callable sequence**. The part of a genome or target region where read depth and quality allow variants to be called reliably. (Chapter 12)

**Camouflaged gene**. A coding region that receives deep short-read coverage yet remains inaccessible to standard variant calling because reads align equally well to a near-identical paralog and receive MAPQ below 10. (Chapter 2)

**Candidate cis-regulatory element**. A noncoding genomic interval marked by chromatin accessibility, histone modifications, or transcription-factor binding that is inferred to regulate gene expression in a specific tissue, cell type, or developmental stage. (Chapter 13)

**Category-wide association study**. A whole-genome statistical framework (CWAS and CWAS-Plus) that groups rare or de novo noncoding variants into combinatorial annotation categories, estimates an effective number of tests from category correlations, and aggregates distributed signal via burden shifts, sparse risk scores, and network models. (Chapter 13)

**Cauchy combination test**. A p-value aggregation method (ACAT or CCT) that transforms correlated p-values through a heavy-tailed Cauchy tangent map so their weighted sum remains calibrated in the extreme tail under arbitrary dependence. (Chapter 10)

**Cell barcode**. A sequence tag used to group reads believed to originate from the same captured cell or partition. (Chapter 20)

**Centered log-ratio**. The logarithm of the ratio of each component count in a compositional sample to the sample's geometric mean (`log(x_k / g(x))`), mapping simplex proportions into unconstrained space. (Chapter 30)

**Centrality**. A score describing a node’s position in a graph according to a specified rule. (Chapter 16)

**Centroid**. A vector whose coordinates are the means of the corresponding coordinates of the points in a group. (Chapters 21, 23, 27)

**Centroid imputation**. Estimating a missing coordinate using the corresponding coordinate of an assigned group center. (Chapter 23)

**Change-point**. A position separating intervals with different modeled properties, such as different average read depths. (Chapter 26)

**Circular consensus sequencing**. Single-molecule sequencing of a circularized double-stranded SMRTbell template across multiple polymerase passes, combining independent subreads to suppress random single-pass errors into high-accuracy HiFi reads. (Chapter 2)

**Closeness centrality**. The reciprocal of the average shortest distance to all other nodes in a connected graph. (Chapter 16)

**Cluster core**. The specimens assigned to a cluster whose largest fractional weight exceeds a chosen cutoff. (Chapter 27)

**Clustering coefficient**. For a node with at least two neighbors in a simple undirected graph, the fraction of possible pairs among those neighbors that share an edge. (Chapter 16)

**Co-occurrence**. Joint presence of two features in the same observational unit, such as a sample or a genome. (Chapter 16)

**Coding sequence**. The contiguous spliced nucleotide span translated by the ribosome from the initiation codon through the termination codon, abbreviated CDS, tracked across exons with reading-frame phase. (Chapter 29)

**Coexpression**. Association between the expression measurements of two genes across a defined set of samples. (Chapters 16, 17)

**Coisolated precursor**. An ion from another peptide that is selected together with the intended precursor because their m/z values fall in the same isolation window. Its fragments contribute to the same spectrum. (Chapter 23)

**Collider bias**. Spurious association or distortion introduced by adjusting for a variable that is a common downstream consequence of both the exposure and the outcome. (Chapter 12)

**Collinear redundancy**. A setting in which two correlated modalities or feature blocks share predictive signal so that dropping either alone produces a near-zero change while dropping both causes a large collapse. (Chapter 28)

**Community**. A group of nodes whose internal connections meet a specified criterion for grouping them together. (Chapter 16)

**Complete confounding**. An allocation in which separate effects cannot be distinguished from the observed comparisons. (Chapter 3)

**Complete separation**. A sparse-data configuration in logistic regression where every carrier of a qualifying variant falls in one outcome arm (for example, cases only and zero controls), driving ordinary maximum-likelihood log-odds estimates toward infinity and collapsing Wald tests toward `P = 1`. (Chapter 31)

**Composite element**. A paired cis-regulatory DNA site bound cooperatively by two transcription factors whose binding affinity depends on specific inter-motif spacing and relative orientation. (Chapter 18)

**Compositional closure constraint**. The mathematical dependence requiring relative proportions across all cell types within a sample to sum to 1 (100%), causing apparent declines in unchanged lineages when one population expands. (Chapter 30)

**Compound heterozygosity**. The presence of two distinct deleterious alleles within the same gene located in `trans` on opposite homologous chromosomes, disrupting both parental gene copies under autosomal recessive inheritance. (Chapter 31)

**Conditional effect**. A coefficient describing an association at fixed values of other predictors in a specified model. (Chapter 9)

**Confounding**. Distortion of an estimated exposure–outcome association caused by an unadjusted variable—such as paternal age or sequencing batch—that correlates with both group membership and baseline mutation rate. (Chapter 13)

**Connectivity matrix**. A matrix with entry one when two samples share an assigned cluster in a run and zero otherwise. (Chapter 27)

**Consensus dispersion**. The mean of 4(c − 0.5)² over the entries c of a consensus matrix. It equals one when every pair always joins or always separates and zero when every pair is split evenly. (Chapter 27)

**Consensus matrix**. A matrix whose entries give the fraction of eligible runs in which pairs of samples cluster together. (Chapter 27)

**Containment**. The overlap fraction |A ∩ B| / |A| measuring how much of a baseline cell mask A is retained inside a new segmentation mask B, distinguishing cytoplasmic expansion from boundary displacement. (Chapter 22)

**Cophenetic correlation coefficient**. The Pearson correlation of the original pairwise dissimilarities with the heights at which the corresponding pairs first join in a dendrogram. (Chapter 27)

**Cophenetic distance**. The height at which two observations first join the same group in a hierarchical clustering tree. (Chapter 27)

**Copy number signature**. A recurring distribution of genomic segments over categories of length, allelic state and total dosage. (Chapter 26)

**Copy number variant**. A DNA region whose copy number differs from the chosen reference. (Chapter 26)

**Correlation coefficient**. A measure of association scaled by variation. Pearson correlation measures linear association. (Chapters 17, 20, 27)

**Cosine similarity**. The dot product of two nonzero vectors divided by the product of their lengths. (Chapter 25)

**Covariance**. The expected product of two variables’ deviations from their respective means. Positive values indicate a tendency to vary in the same direction. (Chapters 8, 17, 19, 21, 23, 24)

**Covariate**. A measured or recorded characteristic used as a predictor in a statistical model. (Chapters 3, 4, 12)

**Coverage**. In a feature filter, the fraction of specimens in which a feature has a measured value. Sequencing coverage is a different quantity. (Chapter 23)

**Coverage probability**. The proportion of intervals that contain the true value when sampling and interval construction are repeated under a specified model. (Chapter 11)

**Cumulant generating function**. The natural logarithm of a random variable's moment generating function, encoding its mean, variance, skewness, and higher-order tail behavior in one function. (Chapter 10)

**Data leakage**. Transfer of biological identity, distributional statistics, or outcome label information from held-out evaluation observations into preprocessing, feature selection, or model training. (Chapters 13, 28)

**Data lineage**. The complete directed record of biological specimens, reference genome builds, dated annotation snapshots, transformations, splits, and parameter hashes that produce a reported result. (Chapter 28)

**Database-snapshot leakage**. Evaluation inflation arising when pretrained model representations or input interaction graphs share curated literature provenance with the benchmark labels. (Chapter 28)

**De novo variant**. A sequence change that arises anew in a lineage. Absence from parental blood samples by itself cannot determine the time or tissue of origin. (Chapters 11, 12, 13)

**Decoy sequences**. Deliberately altered sequences, such as reversed peptides, added to a database search to estimate how often incorrect matches exceed a score threshold. (Chapter 23)

**Dedifferentiation**. Return of a differentiated cell to a less differentiated state. (Chapter 21)

**Degree**. The number of neighbors of a node in a simple undirected graph. (Chapter 16)

**Degree matching**. A restriction on a comparison set that gives its nodes the same degrees as the candidates, so that any remaining difference cannot be attributed to degree. (Chapter 16)

**Degree of freedom**. One independently varying coordinate left after accounting for constraints. A fitted intercept and one independent slope leave n − 2 residual degrees of freedom. (Chapter 19)

**Dendrogram**. A tree that represents successive merges of groups. In agglomerative clustering the merge height records the dissimilarity at which the groups join. (Chapters 14, 17, 27)

**Dense matrix**. A representation with an explicit position for each row and column combination. Values at those positions can be missing. (Chapter 7)

**Design matrix**. An array with one row per observation and one column for each coefficient in a linear predictor. (Chapter 3)

**Developmental manifold**. The lower-dimensional curved surface inside high-dimensional expression space along which observed cells progress during differentiation. (Chapter 21)

**Deviance residual**. The signed square root of an observation’s contribution to a generalized linear model’s log-likelihood deviance, providing better low-count symmetry than Pearson residuals. (Chapter 12)

**Differentiation potential**. The remaining multipotency of a cell along a branching trajectory, quantified in Palantir as the Shannon entropy of its branch fate probability distribution. (Chapter 21)

**Diffusion pseudotime**. A trajectory ordering metric defined as the L2 distance between cells' accumulated Markov random-walk transition probability profiles summed across all walk lengths. (Chapter 21)

**Digital genomic footprinting**. Inference of physical transcription factor occupancy from localized protection against Tn5 transposase or DNase I cleavage inside accessible chromatin peaks. (Chapter 18)

**Directed acyclic graph**. A collection of nodes joined by one-way arrows with no feedback loops, used to trace upstream dependencies across an omics workflow. (Chapter 28)

**Discordant**. Differing in the measured outcome within a matched pair, such as carrier status in a proband and a sibling. (Chapter 11)

**Dispersion**. A parameter governing variation beyond Poisson sampling in a negative binomial count model. (Chapters 3, 12)

**Domain-level collapsing**. Restricting rare-variant aggregation to a functionally annotated protein domain, catalytic motif, or three-dimensional structural patch instead of an entire gene so localized gain-of-function or dominant-negative missense signals are not diluted by benign outer-region variation. (Chapter 31)

**Donor-blocked split**. A train, validation, and test partition that assigns all cells, biopsies, or replicates from any individual donor strictly to one fold so no donor crosses the evaluation barrier. (Chapter 28)

**Dosage**. The number of copies of a specified allele carried by one person, or its expected value when the genotype is uncertain. (Chapter 9)

**Dot product**. The sum of products of corresponding entries of two vectors of equal dimension. (Chapter 25)

**Double dipping**. Using the same data both to define a hypothesis, grouping, or ordering and to test it, which invalidates the usual p-values and inflates false discoveries. (Chapter 21)

**Double-edge swap**. A rewiring step that removes two edges and reconnects their four endpoints as two new edges. Every node keeps its degree. (Chapter 16)

**Doublet base substitution**. A mutation replacing both bases of an adjacent pair without changing sequence length. (Chapter 25)

**Dynamic programming**. Solving a problem by storing solutions to smaller overlapping problems and combining them. In segmentation, a candidate last boundary determines which earlier solution to reuse. (Chapters 6, 18, 26)

**Dynamic tree cut**. An adaptive hierarchical clustering algorithm that identifies modules from local dendrogram branch shape and merge gaps rather than a single global cut height. (Chapter 17)

**Early integration**. Combining features across assays before fitting a joint model. (Chapter 27)

**Edge**. A relationship between two nodes defined by a measurement or an inference rule. (Chapters 16, 17)

**Edge density**. The fraction of possible edges present in a graph. (Chapter 16)

**Effect allele**. The allele whose dosage is counted for a reported coefficient. (Chapter 9)

**Effect size**. The magnitude and, where applicable, direction of a difference on a specified outcome scale. (Chapter 7)

**Effective number of independent measurements**. The number of independent measurements that would give the same precision as a set of correlated ones. (Chapter 24)

**Effective number of tests**. The reduced count of statistically independent hypothesis tests remaining after accounting for correlation among overlapping genomic categories, estimated in CWAS-Plus from the normalized negative Laplacian eigenvalues explaining 99% of total variance. (Chapter 13)

**Effective sample size**. The reduced number of statistically independent observations remaining after accounting for positive correlation across spatially smoothed voxels or nested biological replicates. (Chapters 22, 30)

**Eigengene network**. A higher-order network whose nodes are module eigengenes and whose edges capture pairwise correlations among modules across samples. (Chapter 17)

**Eigenvalue**. The scalar by which a transformation multiplies its corresponding eigenvector. (Chapters 8, 17)

**Eigenvector**. A nonzero vector that a linear transformation maps to a scalar multiple of itself. (Chapters 8, 17)

**Empirical Bayes**. An approach that estimates the parameters of a prior distribution from the data, often by combining many related units such as genes. (Chapters 11, 15)

**Empirical discrete null inflation factor**. A rare-variant QQ-plot calibration slope (`λ_emp` or upper-95% `λ_Δ95`) computed against the exact discrete null distribution determined by each gene's marginal carrier count rather than a continuous `Uniform(0, 1)` diagonal, avoiding fake deflation caused by point masses at `P = 1`. (Chapter 31)

**Enhancer**. A distal cis-regulatory DNA element, typically marked by H3K4me1 and H3K27ac when active, that modulates target gene transcription through three-dimensional chromatin looping in a cell-type-specific manner. (Chapter 18)

**Enrichment score**. The maximum positive or negative excursion of a running-sum walk across a ranked gene list, measuring how strongly members of a gene set concentrate toward either extreme. (Chapter 15)

**Ensembl canonical transcript**. A single default transcript designated per gene in Ensembl, adopting MANE Select on GRCh38 when available and falling back to coding length, conservation, and experimental evidence otherwise. (Chapter 29)

**Estimate**. The value obtained when an estimation rule is applied to a sample. (Chapter 9)

**Estimator**. A rule for calculating a value from a sample to learn about a population parameter. (Chapter 9)

**Euclidean distance**. The square root of the sum of squared coordinate differences between two points. (Chapters 21, 23, 25)

**Exact binomial test**. A test based on binomial probabilities for the possible numbers of successes under a specified null probability. (Chapters 11, 13)

**Exact enumeration**. Calculation of a probability by listing every possible outcome, without a normal or other approximation. (Chapter 24)

**Exchangeability**. The assumption that rearranging the labels on a set of observations leaves their joint distribution unchanged. It justifies comparing an observed statistic with its values under label reassignment. (Chapters 3, 6, 11, 16)

**Exploratory data analysis**. The study of patterns in observations and their context using graphical and numerical summaries. (Chapter 3)

**Exposure**. The estimated contribution of a mutational signature to a sample, in events or as a fraction. (Chapter 25)

**Factorization rank**. The number of latent components chosen for a matrix factorization. It equals the number of columns in the first factor and the number of rows in the second. (Chapter 27)

**FAIR principles**. Guidelines stating that scientific data should be findable, accessible, interoperable, and reusable. (Chapter 1)

**False discovery proportion**. The realized fraction of false positives among all rejected hypotheses in a single experiment, V/R when R > 0 and zero when R = 0. (Chapter 4)

**False discovery rate**. The expected fraction of false rejections among all rejections, with that fraction defined as zero when there are no rejections. (Chapters 4, 11, 14, 15, 24)

**Family-wise error rate**. The probability of committing at least one false positive across an entire family of m simultaneous hypothesis tests, P(V ≥ 1). (Chapter 4)

**File permission bits**. Nine marks that state whether the owner, the group, and everyone else may read (`r`), write (`w`), or execute (`x`) a file. For a folder, `x` allows entry. (Chapter 1)

**Firth penalized logistic regression**. Logistic regression augmented by the Jeffreys invariant prior penalty `(1/2) ln det I(β)`, which removes first-order small-sample bias, guarantees strictly concave finite odds-ratio estimates under complete separation, and pairs with penalized likelihood-ratio tests and profile confidence intervals. (Chapter 31)

**Fisher exact test**. A test of association in a contingency table using the distribution of possible tables conditional on the margins. (Chapters 6, 11, 14, 18)

**Fitted value**. The predicted outcome calculated from a model after its unknown parameters have been chosen (fitted) to match the observed data as closely as possible under a stated criterion. (Chapters 19, 25)

**Fold enrichment**. The ratio of GeneRatio (k / K) to BgRatio (M / N), equivalent to observed pathway overlap divided by the overlap expected under random draws without replacement. (Chapter 14)

**Footprint quantitative trait locus**. A genetic variant associated with changes in local chromatin cleavage protection across alleles or individuals, linking sequence variation directly to perturbed transcription factor occupancy. (Chapter 18)

**Frisch–Waugh–Lovell theorem**. A linear-algebra theorem proving that a partial regression coefficient in a multivariable model equals the simple regression slope of the outcome residuals on the predictor residuals after projecting out shared covariates from both. (Chapter 12)

**Gaussian mixture model**. A probability model in which each observation comes from one of several normal distributions with specified mixing probabilities. (Chapters 23, 24)

**GENCODE annotation**. The consortium-curated reference catalog of human and mouse genes, transcripts, exons, coding sequences, and untranslated regions integrating manual curation with automated transcript models. (Chapter 29)

**Gene expression vector field**. A continuous spatial representation that assigns every physical grid coordinate inside a tissue a locally smoothed vector of gene abundances paired with its total local molecular density. (Chapter 22)

**Gene ratio**. In over-representation analysis, the proportion k / K of query candidate genes that belong to a tested gene set. (Chapter 14)

**Gene regulatory network**. A representation of proposed or supported regulatory relationships among factors and genes. (Chapter 20)

**Gene set enrichment analysis**. A cutoff-free statistical framework that tests whether members of a predefined gene set cluster near the top or bottom of a complete ranked gene list. (Chapter 15)

**Gene significance**. A measure of association between an individual gene's expression profile and an external clinical, physiological, or experimental sample trait. (Chapter 17)

**Gene-label permutation**. A preranked null-generation scheme that shuffles gene positions along a fixed ranked list, preserving the distribution of test statistics while treating genes within a pathway as independent. (Chapter 15)

**Generalized additive model**. A regression model that relates a response variable to predictors through smooth nonlinear spline functions rather than fixed straight-line slopes. (Chapter 21)

**Generalized linear model**. A regression framework linking a linear predictor to the expected value of a non-normal outcome (such as Poisson or negative binomial counts) through a specified link function and variance law. (Chapter 12)

**Genome-wide association study**. A study testing associations between a phenotype and genetic variants across the genome. (Chapters 9, 10)

**Genomic inflation factor**. The ratio of the observed median one-degree-of-freedom chi-squared test statistic across a genome-wide scan to its theoretical null median of 0.4549, denoted λ_GC. (Chapter 10)

**Genomic workspace**. The mappable, assay-accessible subset of reference chromosome coordinates within which null interval permutations must be restricted to avoid artifactual overlap inflation. (Chapter 29)

**Genotype**. The alleles assigned to an individual or sample at one locus. (Chapters 5, 6, 7, 8)

**Genotype likelihood**. The probability of the observed sequencing data under a candidate genotype and an observation model. (Chapter 6)

**Genotype quality**. A sample-level measure of confidence in a genotype call under the caller's assumptions. (Chapters 6, 8)

**Germline mosaicism**. Presence of a genetic change in some germ cells of a person, potentially undetectable in blood. (Chapters 11, 12)

**Global minimum**. A point where the objective reaches its lowest value over the entire allowed parameter region. (Chapter 25)

**Global proteomics**. A broad survey of proteins in a specimen. Detection depends on the assay and the abundance of each protein. (Chapters 23, 24)

**GMT format**. Gene Matrix Transposed, a tab-delimited text format in which each row defines one gene set by name, description, and a ragged list of member gene identifiers. (Chapter 14)

**Goodness of fit**. The agreement of model predictions with observations, often assessed relative to the variation expected under the model. (Chapter 25)

**Gradient descent**. An iterative method that moves parameters in the direction opposite to the gradient of a loss function. (Chapter 25)

**Half-sample mode**. A robust nonparametric estimator of the peak of a skewed distribution computed by recursively selecting the shortest interval containing half of the remaining sorted values. (Chapter 22)

**Hallmark gene set**. One of fifty compact, non-redundant MSigDB gene sets (15 to 200 genes each) distilled from thousands of overlapping founder signatures via Jaccard consensus clustering and GEO expression validation. (Chapter 14)

**Haplotype**. A combination of alleles carried together on one chromosome copy. (Chapters 5, 6, 9)

**Hardy–Weinberg proportions**. Genotype proportions expected from random pairing of alleles at specified frequencies. (Chapters 5, 8)

**Heterotypic doublet**. A multiplet droplet containing two cells from transcriptionally distinct cell types, generating a hybrid profile detectable by artificial-doublet classifiers. (Chapter 30)

**Heterozygosity**. The proportion or probability of genotypes with different alleles, defined for a specified set of individuals or sites. (Chapter 8)

**Heterozygous selection coefficient**. The fractional fitness reduction `s_het` experienced by heterozygous carriers of a protein-truncating variant in a gene, estimated with empirical-Bayes priors (`GeneBayes`) to resolve selective constraint even in short genes with low expected mutation counts. (Chapter 31)

**Hidden Markov random field**. A probabilistic graphical model over a network of nodes whose binary latent association states depend on neighboring nodes through an Ising-like interaction prior while observed test statistics follow state-specific emission distributions. (Chapter 13)

**Hierarchical clustering**. An agglomerative grouping procedure that iteratively merges the closest observations or features by pairwise dissimilarity to produce a nested dendrogram. (Chapter 14)

**Hierarchical model**. A model in which unit-specific parameters are drawn from distributions whose own parameters are shared across units. (Chapter 11)

**Holm step-down procedure**. A sequential family-wise error control rule that compares sorted p-values against α/(m − i + 1) from rank 1 upward and stops at the first failure, dominating Bonferroni under arbitrary dependence. (Chapter 4)

**Home directory**. The folder that belongs to one account, abbreviated `~`. (Chapter 1)

**Homopolymer**. A consecutive run of identical nucleotides in DNA whose exact length is difficult to count accurately during single-molecule sequencing. (Chapter 2)

**Homotypic doublet**. A multiplet droplet containing two cells of the same cell type, largely undetectable by transcriptome-mixing doublet classifiers. (Chapter 30)

**Hypergeometric distribution**. The distribution of the number of marked items in a fixed number of random draws without replacement from a finite population. (Chapters 11, 14, 18, 20)

**Hyperparameters**. Parameters governing a distribution of other parameters, such as the shape and rate of a distribution of relative risks across genes. (Chapter 11)

**Identical by descent**. Inherited from the same ancestral allele copy relative to a specified reference population or pedigree. (Chapter 8)

**Identical by state**. Matching in observed allele identity regardless of the route of inheritance. (Chapter 8)

**Identifiability**. The property that distinct parameter values imply distinguishable distributions of the observations. (Chapter 25)

**Identifier-only floor**. Baseline benchmark performance achieved using only non-learned identifier properties such as gene symbols or naming families without experimental measurements. (Chapter 28)

**Imputation**. Estimating an unobserved value from available information. The estimate inherits the assumptions of the method. (Chapters 23, 27, 28)

**Incidence matrix**. A binary rows-by-columns table recording membership, such as whether each candidate gene belongs to each enriched pathway. (Chapter 14)

**Indel**. An insertion or deletion of a sequence of nucleotides. (Chapters 2, 25)

**Independent Hypothesis Weighting**. A cross-fitted weighted Benjamini–Hochberg method that learns covariate-dependent hypothesis weights under a unit mean-weight budget to increase power while preserving false discovery rate control. (Chapter 4)

**Indicator-primary threshold**. An empirical tuning parameter without a universal biological constant whose setting must be chosen and audited against tissue-specific diagnostic metrics and sensitivity sweeps. (Chapter 22)

**Information content**. The reduction in Shannon entropy at a motif position relative to a uniform background (IC = 2 − H bits for four DNA bases), quantifying positional sequence specificity. (Chapter 18)

**Inner join**. A combination of records retaining only keys present in both inputs. (Chapter 7)

**Intermediate integration**. Learning separate representations for individual assays while coupling them through a shared latent structure or penalty. (Chapter 27)

**Intraclass correlation coefficient**. The proportion of total variance attributable to differences among biological replicates (such as donors) rather than variation among nested sub-observations (such as cells within a donor). (Chapter 30)

**Jaccard index**. The similarity of two finite sets computed as the size of their intersection divided by the size of their union, |A ∩ B| / |A ∪ B|. (Chapters 14, 22)

**Joint allele frequency**. The combined minor allele frequency computed across pooled cases and controls (`(AC_case + AC_ctrl) / (AN_case + AN_ctrl)`) before variant filtering so frequency thresholds never leak disease status labels into rare-variant masks. (Chapter 31)

**k-means clustering**. A partition of observations into k groups chosen to reduce the sum of squared distances to their group means. (Chapter 23)

**k-nearest neighbors**. A method that uses the k closest observations under a specified distance to predict an unknown value or label. (Chapters 21, 22, 23)

**Kataegis**. A localized cluster of somatic mutations, often with characteristic strand and sequence preferences. (Chapter 25)

**Kernel density estimation**. A nonparametric smoothing method that estimates a continuous spatial density or expression vector at every coordinate by summing nearby observations weighted by a distance-decaying kernel. (Chapter 22)

**Kinase-substrate enrichment analysis**. Inference of relative kinase activity from coordinated changes among its measured substrates. (Chapter 24)

**Kinship coefficient**. The probability that two allele copies, one drawn at random from each of two people at a locus, are identical by descent. (Chapter 8)

**Kruskal–Wallis test**. A comparison of pooled ranks across independent groups under the null of a common distribution. (Chapter 3)

**Kullback–Leibler divergence**. An asymmetric measure of discrepancy between distributions, with a generalized form for nonnegative intensities. (Chapters 25, 27)

**Lasso**. Regression with a penalty proportional to the sum of absolute coefficients. Some fitted coefficients can be exactly zero. (Chapters 9, 13)

**Late integration**. Combining results produced separately from individual assays. (Chapter 27)

**Latent component**. An unobserved pattern inferred from variation shared among measured features. (Chapters 27, 28)

**Latent time**. A cell-internal time shared across genes that scVelo's dynamical model infers from splicing kinetics. (Chapter 21)

**LD score**. For a genetic variant, the sum of squared allele-dosage correlations (r²) between that variant and all surrounding variants within a defined genomic window. (Chapter 10)

**LD score regression**. A linear regression of GWAS chi-squared statistics on reference-panel LD scores whose slope estimates polygenic heritability and whose intercept separates confounding bias from polygenicity. (Chapter 10)

**Leading-edge subset**. The subset of pathway genes occurring at or before the running-sum peak for a positive enrichment score, or at or after the trough for a negative enrichment score, that directly drive the enrichment signal. (Chapter 15)

**Leiden clustering**. A community-detection algorithm for nearest-neighbor graphs that optimizes modularity with an explicit refinement step guaranteeing that every detected cluster forms a single connected subgraph. (Chapter 22)

**Likelihood**. The probability or density of fixed observations viewed as a function of a proposed parameter or model. (Chapters 5, 6, 22, 23, 25, 26)

**Likelihood ratio**. The likelihood of the same observations under one hypothesis divided by that under another. (Chapters 2, 6, 11, 24, 26)

**Linear combination**. A sum of vectors after multiplication of each vector by a scalar. (Chapter 25)

**Linear regression**. A model describing the expected response as an intercept plus weighted predictor values. (Chapters 3, 9, 19)

**Linkage disequilibrium**. An association between alleles at different loci within a population. (Chapters 4, 8, 9, 10)

**Liquid chromatography**. Separation of molecules as a liquid carries them through a column in which they interact differently with a stationary material. (Chapter 23)

**Loading**. A weight assigned to an input variable in a component. In PCA the loadings here specify a unit direction. In nonnegative matrix factorization for molecular subtyping, a loading is the weight of a component in one specimen. (Chapters 3, 8, 27)

**Local allele map**. An array translating each allele index used by one sample into the corresponding index in a shared list. (Chapter 7)

**Local false discovery rate**. The posterior probability under a two-groups mixture model that a single feature with observed test statistic z belongs to the null component, π₀f₀(z)/f(z). (Chapters 4, 13)

**Local false sign rate**. The posterior probability in an empirical-Bayes shrinkage model that a feature's estimated effect has the opposite sign from its true effect. (Chapter 4)

**Local inverse Simpson index**. The effective number of distinct batch labels (`iLISI`) or biological cell-type labels (`cLISI`) represented within a cell's local k-nearest-neighbor neighborhood. (Chapter 30)

**Local minimum**. A solution at the bottom of a surrounding valley where no small move reduces the objective, even though a deeper global minimum may exist farther away across a higher-error ridge. (Chapters 23, 25, 27)

**Locus**. A genomic position or region, defined relative to a reference assembly. (Chapter 5)

**Log-likelihood ratio**. The logarithm of a likelihood ratio. Its sign shows which of the two models the observation favors, given the order of numerator and denominator. (Chapter 24)

**Logistic regression**. A regression in which the linear predictor describes the natural logarithm of the odds of an event. (Chapter 9)

**Loss of heterozygosity**. Loss of one distinguishable inherited allele in a cell lineage at previously heterozygous positions. (Chapter 26)

**Loss-of-function observed/expected upper bound**. The upper confidence limit for the ratio of observed to expected loss-of-function variants in a gene, abbreviated LOEUF. Lower values indicate stronger constraint. (Chapters 11, 31)

**Loss-of-function transcript effect estimator**. A transcript-aware filtering algorithm (`LOFTEE`) that classifies putative protein-truncating variants into high-confidence (`HC`) versus low-confidence (`LC`) alleles by flagging end-truncations escaping nonsense-mediated decay, ancestral states, and splice-rescue artifacts. (Chapter 31)

**Mahalanobis distance**. A covariance-scaled distance between two points or cluster centers that accounts for differing feature variances and correlations between axes, reducing to Euclidean distance after whitening. (Chapters 18, 21)

**Major copy number**. The greater of the two homolog-specific copy counts in a segment. (Chapter 26)

**MANE Select**. The single representative transcript per human protein-coding gene jointly standardized by NCBI RefSeq and EMBL-EBI Ensembl/GENCODE to share identical exon, coding sequence, and UTR boundaries on GRCh38. (Chapter 29)

**Mapping quality**. A Phred-scaled measure of alignment uniqueness equal to minus ten times the base-ten logarithm of the estimated posterior probability that a read was aligned to the wrong genomic locus. (Chapters 2, 6)

**Marginal effect**. Here, a coefficient estimated without including the other markers of interest. The model can include adjustment covariates. (Chapter 9)

**Marginal likelihood**. Probability or density of the observations under a model averaged over its prior distribution of unknown parameters. (Chapter 11)

**Mass-to-charge ratio**. The mass of an ion divided by the magnitude of its charge number, conventionally written m/z. (Chapters 23, 24)

**Matched background**. A set of comparison regions chosen or weighted so that confounders such as GC content, length, and accessibility follow the same distribution as in the foreground set. (Chapter 18)

**Maximum likelihood estimate**. A parameter value that maximizes the likelihood of the observations. (Chapter 25)

**Mean squared error**. The expected squared difference between an estimate or prediction and its target. For an estimator it equals the variance plus the squared bias. (Chapter 9)

**Median absolute deviation**. The median of the absolute differences between observations and their median. (Chapters 8, 17, 30)

**Membership score**. A measure of how strongly a specimen is associated with a component under a specified normalization. (Chapter 27)

**Metacell**. A denoised expression profile formed by aggregating a local k-nearest-neighbor group of transcriptionally similar single cells within the same cell type and sample. (Chapter 17)

**Metagene**. A recurring expression pattern across genes that a matrix factorization learns as one component. (Chapter 27)

**Microhomology**. A short matching sequence at two DNA ends that can facilitate their joining. (Chapter 25)

**Minimum spanning tree**. A loop-free set of edges connecting all nodes of a weighted graph with the smallest possible total edge weight. (Chapter 21)

**Minor allele frequency**. The frequency of the less frequent allele at a biallelic site in a named population or set of calls. (Chapters 7, 10)

**Minor copy number**. The smaller of the two homolog-specific copy counts in a segment. (Chapter 26)

**Missed cleavage**. A site at which a protease could have cleaved a substrate but the peptide bond remains intact. (Chapter 3)

**Missing at random**. A missingness mechanism in which, given the observed information, the probability of a missing value does not depend on the unobserved value itself. Often abbreviated MAR. (Chapter 23)

**Missing completely at random**. A missingness mechanism in which the probability of a missing value is the same for every observed and unobserved value. Often abbreviated MCAR. (Chapter 23)

**Missing not at random**. A missingness mechanism in which the probability of a missing value still depends on the unobserved value after accounting for the observed information. Often abbreviated MNAR. (Chapter 23)

**Mixture distribution**. A distribution formed by weighting component distributions by their probabilities of origin. (Chapter 25)

**Modality ablation**. A view-drop perturbation that excludes one or more omics assays before retraining a multi-omics model on the same donor split to measure unique and shared assay contributions. (Chapter 28)

**Model fitting**. Adjusting a model's unknown parameters so that its predicted values agree as closely as possible with observed data according to a stated mismatch criterion. (Chapters 19, 23, 25, 27)

**Moderated t-statistic**. A gene-wise t-statistic whose variance estimate borrows strength across all measured genes through empirical Bayes shrinkage to stabilize inference at modest sample sizes. (Chapter 15)

**Modularity**. A score for a partition that compares the fraction of internal edges with a baseline derived from the degrees. (Chapters 16, 22)

**Module eigengene**. The first principal component (first right singular vector) of a module's standardized expression matrix, sign-aligned to correlate positively with average standardized module expression. (Chapter 17)

**Module membership**. The correlation kME between an individual gene's expression profile and a module eigengene, measuring how closely the gene tracks the module consensus. (Chapter 17)

**Module preservation**. Statistical evaluation of whether a reference co-expression module retains its internal density and hub connectivity structure in an independent test dataset. (Chapter 17)

**Molecular subtype**. A group of specimens defined by recurring patterns in molecular measurements. (Chapter 27)

**Molecular time**. Relative timing of an event inferred from accumulated molecular changes. (Chapter 26)

**Moran's I**. A spatial autocorrelation statistic comparing the covariance of neighboring observations to overall variance, approaching zero under spatial independence and +1 under strong local smoothing. (Chapter 22)

**Multicollinearity**. Dependence among predictors that limits the precision of their separate regression coefficients. (Chapters 19, 28)

**Multinomial distribution**. The distribution of category counts from a fixed number of independent draws with common category probabilities. (Chapters 22, 25)

**Multiplicative update**. An iterative change that multiplies the current estimate by a factor computed from the fit. (Chapter 25)

**Multivariable regression**. A regression with multiple predictors for an outcome. (Chapters 9, 12)

**Multivariate regression**. A regression that models several outcomes jointly. (Chapter 9)

**Mutation channel**. A category defined by a mutation's type and selected sequence features. (Chapter 25)

**Mutation multiplicity**. The number of copies carrying a particular somatic mutation in a cancer cell that harbors it. (Chapter 26)

**Mutational catalog**. Observed counts of mutations by category for a sample. (Chapter 25)

**Mutational signature**. A characteristic distribution of mutation types associated with a mutational process. (Chapter 25)

**Mutual information**. The expected log ratio of the joint probability to the product of the marginal probabilities. (Chapter 20)

**Negative marker purity**. A cell-segmentation quality metric measuring how consistently segmented cells exclude transcripts belonging to mutually exclusive non-target lineages. (Chapter 22)

**Nested cross-validation**. A two-level resampling design in which an outer donor-blocked loop reserves untouched evaluation folds while an inner loop performs feature selection, preprocessing tuning, and design ablations. (Chapter 28)

**Node**. An entity represented in a graph. A node can represent a gene, a protein or a protein isoform. (Chapter 16)

**Nonnegative least squares**. Minimization of squared residuals with all fitted coefficients constrained to zero or above. (Chapter 25)

**Nonnegative matrix factorization**. Approximation of a nonnegative matrix by a product of two nonnegative matrices. (Chapters 23, 25, 26, 27)

**Normalized enrichment score**. An enrichment score divided by the mean magnitude of same-sign null permutation scores so pathways of different sizes can be compared on one shared scale. In RcisTarget the same name denotes the recovery area of one motif minus the mean area across all motifs, divided by their standard deviation. (Chapters 15, 20)

**Normalized negative Laplacian**. The symmetric degree-normalized matrix D⁻¹/²|R|D⁻¹/² formed from the absolute category correlation matrix |R| and its row-sum degree matrix D, whose spectral decomposition defines effective test counts and supernode embeddings in CWAS-Plus. (Chapter 13)

**Null hypothesis**. A specified claim used to derive a reference distribution for a test statistic. (Chapters 4, 6, 10, 14, 19, 24)

**Null model**. A probability model specifying what can vary by chance and what remains fixed when testing a hypothesis. (Chapters 16, 24)

**Objective function**. A number calculated for each candidate solution that an algorithm seeks to minimize or maximize. (Chapters 23, 24, 25, 26, 27)

**Odds ratio**. The odds of an outcome in one group divided by the odds in another group. At probability p the odds are p/(1 − p). (Chapters 11, 14, 18)

**Off-by-one error**. A single-base-pair shift introduced by omitting a minus-one or plus-one adjustment during coordinate format conversion, capable of displacing a variant across a splice boundary or distorting feature length. (Chapter 29)

**Offset**. A known term in a regression predictor with coefficient fixed at one. A log exposure offset lets a model for counts estimate rates. (Chapters 3, 11, 12)

**Omitted-variable bias**. The discrepancy between an unadjusted regression slope and a covariate-adjusted slope caused by leaving out a predictor that affects the outcome and differs in distribution across groups. (Chapter 12)

**One-based closed interval**. A genomic coordinate convention used by GTF, GFF3, VCF, SAM, and Bioconductor GRanges that numbers nucleotides from 1 and includes both endpoints so length equals end minus start plus one. (Chapter 29)

**One-sided residualization**. Removing covariates from the outcome but not from the predictor before a second-step regression, which attenuates the slope when the predictor and covariates are correlated. (Chapter 12)

**Order statistic**. The ith smallest value obtained after sorting a random sample of fixed size in ascending order. (Chapter 10)

**Otsu thresholding**. An automated intensity cutoff method that separates background from foreground tissue by choosing the threshold that maximizes between-class variance across the pixel histogram. (Chapter 22)

**Out-of-reference state**. A biological cell state absent from or unrepresented in a reference atlas that closed-set classifiers silently force into the nearest known label. (Chapter 30)

**Outer join**. A combination retaining keys from both inputs. An unmatched key leaves missing fields on the other side in a full outer join. (Chapter 7)

**Over-integration**. Excessive batch correction that collapses genuine biological condition, disease, or activation-state variation alongside technical batch effects. (Chapter 30)

**Over-representation analysis**. A statistical test (ORA) evaluating whether a predefined gene set appears more often in a thresholded candidate gene list than expected by random draws from a specified background universe. (Chapter 14)

**Overdispersion**. Observed count variance that exceeds the mean variance assumed by a Poisson distribution, often arising from unmeasured biological or technical heterogeneity. (Chapters 12, 13)

**Overfitting**. Learning sample-specific variation that fails to generalize to new observations. (Chapters 25, 28)

**Overlap dissection**. A sensitivity analysis that subtracts variants shared between two enriched categories or clusters to determine whether a broader category retains independent disease enrichment or merely echoes a narrower nested signal. (Chapter 13)

**p-value**. The probability under the null model of a test statistic at least as extreme as the observed one, using the chosen definition of extremeness. (Chapters 4, 6, 7, 10, 11, 14, 24)

**Paralog-specific variant**. A sequence difference separating duplicated paralogous copies of a genomic region that allows sufficiently long reads to anchor uniquely to one copy. (Chapter 2)

**Parameter**. A quantity that describes a population or a statistical model. Its value is usually unknown and is estimated from a sample. (Chapter 9)

**Parent protein**. The protein from which a measured peptide was derived. (Chapter 24)

**Paternal age effect**. The steady linear rise in offspring germline de novo mutation counts with father’s age at conception, driven by continuous spermatogonial stem-cell divisions after puberty. (Chapter 12)

**Pearson residual**. An observation’s raw response residual divided by the square root of its modeled variance, placing count deviations onto an approximate standard-deviation scale. (Chapter 12)

**Pedigree**. A record of proposed family relationships that gives predictions about inheritance. (Chapter 8)

**Penalized regression**. Regression that adds a penalty on the size of the coefficients to the loss being minimized. Ridge regression and the lasso are examples. (Chapter 9)

**Penalty**. A cost added to an objective to discourage particular model properties, such as excessive complexity. (Chapters 24, 26, 27)

**Peptide-spectrum match**. An assignment of a candidate peptide sequence, including any proposed modifications, to a measured fragmentation spectrum. (Chapter 23)

**Per-comparison error rate**. The expected fraction of all m tested hypotheses that are falsely rejected, E[V/m]. (Chapter 4)

**Permutation test**. A test that compares an observed statistic with its values after rearrangements allowed under the null hypothesis. (Chapters 13, 15, 16)

**Phase**. The assignment of alleles at different positions to particular chromosome copies. (Chapter 5)

**Phase portrait**. A plot of one gene across cells with spliced mRNA abundance on the horizontal axis and unspliced pre-mRNA abundance on the vertical axis, separating induction above the steady-state line from repression below it. (Chapter 21)

**Phasing**. Cumulative loss of synchronization inside a clonal Illumina cluster when individual strands lag behind or jump ahead of the current sequencing cycle, degrading optical signal toward the 3′ read end. (Chapter 2)

**Phenotype permutation**. A null-generation scheme that shuffles sample group labels across biological replicates and recomputes gene statistics, preserving inter-gene co-expression correlations within pathways. (Chapter 15)

**Phosphopeptide enrichment**. Selective recovery of phosphorylated peptides from a mixture to increase their representation in a measurement. (Chapter 24)

**Phosphoproteome**. The phosphorylated protein forms present in a biological sample at a given time. (Chapter 24)

**Phosphoproteomics**. Large-scale measurement of phosphorylated proteins, usually through their phosphopeptides. (Chapter 24)

**Phosphorylation**. Covalent addition of a phosphate group to a molecule, such as a residue in a protein. (Chapter 24)

**Phosphorylation turnover**. The common rate of phosphate addition and removal at a site in steady state. Two steady states can share an occupancy and differ in turnover. (Chapter 24)

**Phosphosite**. An amino acid residue on a protein that can carry a phosphate group. (Chapter 24)

**Phred score**. A logarithmic score equal to minus ten times the base-ten logarithm of an error probability. (Chapters 2, 6)

**PL field**. An array of rounded, Phred-scaled genotype likelihoods normalized to the best-supported genotype. (Chapter 6)

**Ploidy**. The number of chromosome sets in a cell, or the number of copies represented at a particular locus. (Chapters 5, 7, 26)

**Poisson distribution**. A distribution for nonnegative integer counts with mean and variance equal to the same rate parameter for a specified interval. (Chapters 11, 25, 26)

**Polygenic risk score**. A polygenic score used to assess genetic susceptibility to a disease. (Chapter 9)

**Polygenic score**. A sum of allele dosages weighted across multiple variants for a specified trait. (Chapter 9)

**Polygenic transmission disequilibrium test**. A within-family test (`pTDT`) measuring whether affected offspring inherit a higher common-variant polygenic score than the average of their two parents, eliminating population-stratification bias without requiring external controls. (Chapter 31)

**Pooled analysis**. An analysis that merges data of the same kind from two or more cohorts and fits one model. (Chapter 27)

**Population stratification**. Systematic differences in allele frequencies among population groups that can confound comparisons of phenotypes across those groups. (Chapters 8, 9, 10)

**Position frequency matrix**. A four-by-L count table recording how many aligned binding sites contain A, C, G, or T at each motif position. (Chapter 18)

**Position probability matrix**. A four-by-L table of nucleotide probabilities per motif position obtained by normalizing a position frequency matrix, typically after adding pseudocounts. (Chapter 18)

**Position weight matrix**. A four-by-L matrix of log₂-odds scores comparing motif base probabilities against background nucleotide frequencies to score candidate DNA sites additively. (Chapter 18)

**Posterior error probability**. The probability that a particular decision is wrong, given the observed data, the model and the prior. (Chapters 2, 6)

**Posterior probability**. Probability assigned to a hypothesis after combining prior information with observed evidence. (Chapters 2, 4, 6, 11, 22, 24)

**Power law**. A relation in which one quantity varies in proportion to another raised to a fixed exponent. (Chapters 16, 17)

**Precursor ions**. Intact ions selected for fragmentation in tandem mass spectrometry. (Chapter 23)

**Preferential attachment**. A growth process in which new links favor nodes that already have many connections. (Chapter 16)

**Principal component analysis**. A transformation that finds perpendicular directions of successively greatest variance in a dataset. (Chapters 3, 8, 21, 22)

**Principal component score**. The signed coordinate of an observation along a fitted principal axis. (Chapters 3, 8)

**Principal curve**. A smooth one-dimensional curve passing through the middle of a multidimensional point cloud, in which each point on the curve is the average of the observations that project orthogonally to it. (Chapter 21)

**Prior distribution**. A probability distribution describing uncertainty about a quantity before incorporating the current data. (Chapters 6, 11, 22, 25)

**Prior knowledge network**. The set of candidate molecular interactions available to a network model before fitting. (Chapters 24, 28)

**Private allele**. An allele observed only in a particular person, family or population in a defined comparison. (Chapter 7)

**Probability of loss-of-function intolerance**. A score, abbreviated pLI, for how likely a gene is to belong to the class with a strong depletion of loss-of-function variants in a reference population. (Chapter 11)

**Projection**. The calculation of coordinates along previously specified directions, using the same reference and scaling. (Chapter 8)

**Promoter**. A cis-regulatory DNA region immediately adjacent to a transcription start site, typically carrying H3K4me3 flanking nucleosomes and core elements such as TATA boxes, Initiators, or high-GC CpG islands. (Chapters 18, 29)

**Proportion expressed across transcripts**. The fraction of a gene's total tissue expression, abbreviated pext, carried by transcripts bearing a specified variant consequence. (Chapter 29)

**Protein group**. A set of proteins reported together because the observed peptides cannot distinguish among them. (Chapter 23)

**Protein-truncating variant**. A sequence change predicted to shorten a protein or prevent its production, such as a premature stop or a frameshift. (Chapters 11, 13)

**Proteome**. The proteins present in a specified cell, tissue or specimen under particular conditions. (Chapter 23)

**Provenance split**. A train and test partition organized by evidence source, gene family, or historical freeze date to prevent shared curation or literature provenance between inputs and benchmark labels. (Chapter 28)

**Pseudobulk aggregation**. Summing raw integer UMI counts across all cells of a given cell type within each independent biological replicate before count-based differential expression modeling. (Chapter 30)

**Pseudocount**. A small positive constant added to observed nucleotide counts before probability normalization to prevent zero probabilities and undefined logarithms. (Chapter 18)

**Pseudoreplication**. Treating correlated sub-observations harvested from the same biological replicate as statistically independent samples, severely inflating Type I error and false discovery rates. (Chapter 30)

**Pseudotime**. A continuous quantitative coordinate ordering single cells by inferred transcriptional progression along a trajectory rather than chronological clock time. (Chapter 21)

**Purifying selection**. A process that tends to reduce the frequency of alleles that impair reproductive success. (Chapters 7, 10)

**q-value**. The minimum false discovery rate at which a feature can be declared significant, computed in Storey's method by scaling reverse-cummin Benjamini–Hochberg adjusted p-values by the estimated true-null proportion. (Chapter 4)

**Qualifying variant mask**. An explicit, pre-specified set of transcript consequence, confidence (`LOFTEE`), missense pathogenicity, constraint, and joint allele-frequency criteria determining which rare variants enter a gene-level collapsing test. (Chapter 31)

**Quantile–quantile plot**. A diagnostic scatter plot comparing sorted observed test statistics or −log₁₀(p-values) against their expected quantiles under the null hypothesis. (Chapter 10)

**Random forest**. An ensemble of trees built using randomization of observations or predictors to reduce dependence among trees. (Chapter 20)

**Rank**. An observation’s position in an ordered set. Matrix rank counts independent columns. (Chapter 3)

**Ranked gene list**. An ordering of all expressed genes from most strongly up-regulated to most strongly down-regulated according to a chosen continuous test statistic or effect-size metric. (Chapter 15)

**Rare-variant transmission disequilibrium test**. A family-based collapsing test (`rvTDT`) comparing transmitted versus untransmitted rare qualifying alleles from heterozygous parents to affected offspring against the exact Mendelian `50%` expectation, immune to population stratification. (Chapter 31)

**Rate ratio**. The expected number of events per unit of exposure in one group divided by that in a reference group. (Chapters 11, 12)

**Ratio compression**. The shift of an observed reporter ratio toward one when another precursor adds a similar signal to every channel. (Chapter 23)

**Recovery curve**. The cumulative number of members of a specified set encountered along a ranking. (Chapter 20)

**Reference block**. An interval over which a genome VCF summarizes reference confidence for a sample. (Chapter 7)

**Reference fitting**. Estimation of sample contributions while the component profiles are held fixed. (Chapter 25)

**Regression tree**. A model that partitions observations by predictor values and assigns a numerical prediction to each terminal group. (Chapter 20)

**Regulon**. A set of target genes attributed to a common regulator. (Chapters 19, 20)

**Relative path**. A file or folder address read from the working directory, in which `..` means one level up. (Chapter 1)

**Relative risk**. The ratio of the per-sample variant rate or carrier proportion in cases to the corresponding rate or proportion in controls. (Chapter 13)

**Replicate unit**. The lowest level of an experimental hierarchy—such as the biological donor in multi-sample tissue comparisons—at which group conditions are independently assigned. (Chapter 22)

**Replication slippage**. Misalignment of the two DNA strands during replication that can add or remove a repeat unit. (Chapter 25)

**Reporter ions**. Fragments released from tags of equal total mass. The mass of each reporter identifies the sample that contributed a labeled peptide. (Chapter 23)

**Residual**. An observed value minus its fitted value. (Chapters 12, 19, 23, 24, 25, 26)

**Residualization**. Removing the linearly predicted component of a variable explained by one or more covariates so only the orthogonal unexplained variation remains. (Chapter 12)

**Response factor**. The factor relating the amount of an analyte to the signal an instrument records for it. (Chapter 24)

**Response residual**. The raw difference between an observed outcome and its fitted expected value in the original measurement units. (Chapter 12)

**Ridge regression**. Regression with a penalty proportional to the sum of squared coefficients. (Chapter 9)

**RNA velocity**. The estimated instantaneous rate of change of spliced mRNA abundance inferred from the kinetic balance between unspliced intronic pre-mRNA and mature spliced transcripts. (Chapter 21)

**Root mean squared error**. The square root of the mean squared difference between predictions and observed values. It has the units of the original measurement. Often abbreviated RMSE. (Chapter 23)

**Root user**. The administrator account of a Unix system, which owns the system folders and is not held back by ordinary file permissions. (Chapter 1)

**Rule of three**. An approximate upper one-sided 95% confidence limit of 3/n for a small event probability after zero events in n independent trials with a common probability. (Chapter 5)

**Saddlepoint approximation**. An analytical tail approximation using the cumulant generating function and its first two derivatives to compute accurate small p-values for skewed discrete statistics such as rare-variant binary scores. (Chapter 10)

**Scale ambiguity**. The freedom to multiply a component profile by a constant and divide its exposures by the same constant without changing any prediction. (Chapter 25)

**Scale-free network**. A graph whose degree distribution follows a power law over a specified range. (Chapters 16, 17)

**Segment**. A contiguous genomic interval modeled as sharing a copy number state. (Chapter 26)

**Segmental duplication**. A genomic block at least one kilobase long that appears in two or more copies across a genome with high sequence identity, often above 90%. (Chapter 2)

**Selection coefficient**. A parameter describing the relative fitness difference between specified types in a population model. (Chapter 7)

**Selection frequency**. The fraction of repeated fits to resampled data in which a feature, such as a network edge, is selected. (Chapter 24)

**Sequence kernel association test**. A variance-component rare-variant set test (SKAT) that sums squared weighted variant scores, preserving power when risk-increasing and protective alleles coexist in the same gene. (Chapter 10)

**Sequence logo**. A graphical representation of a binding motif in which each column's total height equals its information content in bits and each base's height is proportional to its probability. (Chapter 18)

**Sequence mutability**. The baseline probability that a genomic site, gene, or variant class acquires a de novo mutation per transmission based on its local nucleotide sequence context. (Chapter 12)

**Sequence Ontology consequence rank**. The standardized severity hierarchy used by variant annotation tools such as Ensembl VEP to order functional impacts from truncating and canonical splice mutations down to intronic and intergenic changes. (Chapter 29)

**Sequence opportunity**. The number of sites at which a specified change could have occurred and been detected. (Chapter 25)

**Sequencing by synthesis**. An optical short-read sequencing method that reads clonal DNA clusters cycle by cycle using fluorescently labeled reversible 3′ terminator nucleotides. (Chapter 2)

**Shannon entropy**. The expected uncertainty of a discrete probability distribution in bits, equal to minus the sum of p log₂ p across categories. (Chapter 18)

**Sharp null hypothesis**. A null hypothesis stating that treatment has no effect on any experimental unit. (Chapter 24)

**Shrinkage**. Estimation that pulls coefficients toward a reference, often zero, to reduce sampling variability. (Chapters 9, 21)

**Signed network**. A weighted co-expression network constructed from signed or signed-hybrid similarity so that positively correlated genes receive strong edges while negatively correlated genes receive near-zero weight. (Chapter 17)

**Silhouette coefficient**. The difference between the mean distance to the nearest alternative group and the mean distance to other members of the assigned group, divided by the larger distance. Singletons receive zero. (Chapter 23)

**Single-base substitution**. Replacement of one nucleotide by another at a genomic position. (Chapter 25)

**Singleton**. An allele observed on one called chromosome in a specified sample set. (Chapters 7, 8)

**Singular value decomposition**. A matrix factorization into two sets of orthonormal directions and a diagonal array of nonnegative singular values. (Chapters 8, 17)

**Site localization**. Assignment of a modification to a particular residue using evidence that distinguishes candidate positions. (Chapter 24)

**Site occupancy**. The fraction of protein molecules carrying a specified modification among molecules that contain the site. (Chapter 24)

**Size factor**. A sample-specific multiplier that scales a model’s reference expression level to an expected count. (Chapter 3)

**SKAT-O**. An optimal unified rare-variant gene test that searches a weighted combination of SKAT (ρ = 0) and burden (ρ = 1) statistics across a grid of correlation weights. (Chapters 10, 31)

**Soft thresholding**. Transforming continuous co-expression similarities into weighted adjacencies by raising them to a positive exponent β, smoothly suppressing weak correlations while retaining strong links. (Chapter 17)

**Somatic copy number alteration**. An acquired gain or loss of copies of a genomic region in a cell lineage. (Chapter 26)

**Sparse matrix**. A representation that stores selected entries and specifies how omitted positions are to be interpreted. (Chapters 7, 13)

**Spatial autocorrelation**. Correlation between measurements at nearby physical coordinates induced by tissue architecture or kernel smoothing, reducing independent degrees of freedom relative to nominal pixel counts. (Chapter 22)

**Spatial false discovery rate**. A neighborhood-density-weighted Benjamini-Hochberg false discovery rate adjustment used across overlapping k-nearest-neighbor neighborhoods in differential abundance testing. (Chapter 30)

**Spatial translation null**. An empirical null distribution constructed by rigidly shifting a mapped tissue across large physical offsets so local spatial autocorrelation is preserved when testing anatomical alignment. (Chapter 22)

**STAAR-O**. Variant-Set Test for Association using Annotation Information Omnibus, an analytical framework that weights rare variants by multi-dimensional functional annotation rank probabilities across burden, SKAT, and ACAT-V kernels and combines all resulting p-values via the Cauchy combination test. (Chapter 31)

**Standard error**. The standard deviation of an estimator over repeated samples under a specified model. (Chapters 5, 9, 19, 24)

**Statistical power**. The probability that a hypothesis test rejects a false null hypothesis at a specified significance threshold given sample size, baseline event rate, and true effect size. (Chapter 13)

**Step size**. The positive multiplier of the slope that controls how far gradient descent moves a parameter in one update. (Chapter 25)

**Strand bias**. A difference between alleles in the proportions of supporting reads that align in the forward and reverse directions. It can indicate a technical error. (Chapter 6)

**Strand-aware flanking**. Constructing upstream or downstream genomic intervals relative to a gene's transcription direction on the plus or minus DNA strand rather than along raw ascending reference coordinates. (Chapter 29)

**Stream redirection**. Sending the output of a command to a file instead of the screen. The sign `>` starts the file afresh and `>>` adds to its end. (Chapter 1)

**Strength**. The sum of the weights of the edges incident on a node in a weighted graph without self-loops. (Chapters 16, 17)

**Student’s t distribution**. The distribution of a standard normal variable divided by the square root of an independent chi-squared variable divided by its degrees of freedom. (Chapter 19)

**Supernode**. A cluster of strongly correlated annotation categories grouped together in DAWN and summarized into a single cluster-level test statistic and relative risk via leading-eigenvector or sparse principal component weighting. (Chapter 13)

**SynGO**. Synaptic Gene Ontologies, an expert-curated synaptic knowledge base developed by fifteen synapse laboratories and the Gene Ontology Consortium with three-dimensional primary experimental evidence tracking. (Chapter 14)

**Synonymous negative-control calibration gate**. A pre-specified equivalence check requiring the entire 95% confidence interval of the case-control rare synonymous (and matched neutral indel) burden ratio to fall within a locked tolerance band such as `[0.95, 1.05]` before unblinding primary rare-variant results. (Chapter 31)

**t statistic**. A difference between an estimate and a hypothesized value divided by its estimated standard error. (Chapter 19)

**TADA**. Transmission And De novo Association. A hierarchical Bayesian framework for comparing gene models using de novo events, transmitted and untransmitted alleles and unrelated samples. (Chapters 11, 31)

**Tandem mass spectrometry**. Measurement of precursor ions followed by fragmentation and measurement of the resulting product ions. (Chapters 23, 24)

**Tandem mass tags**. Chemical labels that allow peptides from several samples to share a precursor mass while yielding distinct reporter ions upon fragmentation. (Chapter 23)

**Target-decoy competition**. An empirical false discovery control method that pairs each candidate target against a synthetic negative-control decoy so winning decoys above a score threshold estimate false target discoveries. (Chapter 4)

**Technical dropout**. Failure to detect the transcripts of an expressed gene in a cell because they were lost during capture or detection. (Chapter 21)

**Topological overlap measure**. A pairwise network similarity combining direct edge weight with shared-neighbor path weights, normalized by the smaller endpoint connectivity. (Chapter 17)

**Trajectory inference**. Computational reconstruction of continuous developmental progressions and branching paths from single-cell molecular snapshots. (Chapter 21)

**Transcript**. An RNA molecule produced by transcription. The transcriptome is the full collection of transcripts in a cell or tissue. (Chapters 3, 4, 20)

**Transcript Support Level**. An ordinal quality tier from TSL1 to TSL5 summarizing how thoroughly full-length mRNA and expressed sequence tag alignments confirm every splice junction of a GENCODE transcript model. (Chapter 29)

**Transcription factor**. A protein that regulates transcription through interactions with DNA and other proteins. (Chapters 18, 19, 20)

**Transdifferentiation**. Conversion of one differentiated cell type into another differentiated cell type. (Chapter 21)

**Transition probability**. The probability of moving from one state to the next in a Markov model, including the probability of remaining in the same state. (Chapters 6, 21)

**True-null proportion**. The fraction π₀ = m₀/m of all tested hypotheses for which the null hypothesis holds, estimated from the flat right tail of the p-value distribution. (Chapter 4)

**Tumor purity**. The proportion of cells in the sampled mixture that belong to the tumor under a cellular mixture model. (Chapter 26)

**Turnover**. The continual replacement of protein molecules through synthesis and loss. (Chapter 23)

**Unique molecular identifier**. A sequence tag attached to a captured molecule before amplification to help distinguish molecules from copies. (Chapter 20)

**Unix pipe**. The sign `|`, which passes the output of one command to the next as its input. (Chapter 1)

**Unix shell**. The program that takes typed commands and passes them to the operating system. (Chapter 1)

**Unsupervised clustering**. Grouping observations by their measured features without using known group labels to train the partition. (Chapters 21, 22, 23)

**Variable importance**. A score that credits each predictor with its contribution to prediction, such as the total reduction in error from its splits in a forest. (Chapter 20)

**Variance inflation factor**. The multiplicative factor 1 + (m − 1)r by which positive pairwise correlation r among m genes expands the variance of a pathway average relative to independent genes. (Chapter 15)

**Variance stabilization**. A transformation or residualization that removes the systematic dependence of count variance on mean expression and sequencing depth. (Chapter 30)

**Variant burden**. A measure of the qualifying variants carried by an individual or group, defined with a counting rule and a denominator. (Chapters 11, 12, 13, 31)

**Variant Call Format**. A text format for representing genomic variation, annotations and optional sample genotypes. (Chapters 5, 6, 7, 8)

**Watershed segmentation**. A region-growing algorithm that expands labeled masks outward from seed locations until fronts meet either a prescribed transcriptional domain boundary or a neighboring seed's territory. (Chapter 22)

**Weighted gene co-expression network analysis**. A network framework that converts pairwise gene correlations across samples into soft-thresholded weighted adjacencies, topological overlap modules, and module eigengenes. (Chapter 17)

**Whole-genome doubling**. Duplication of the chromosome complement retained by a cell lineage. (Chapter 26)

**Winner's curse**. Upward bias in estimated effect sizes among hypotheses selected for passing a stringent statistical significance threshold in an underpowered discovery cohort, causing effect estimates to shrink toward the true value upon independent replication. (Chapter 13)

**Within-cluster sum of squares**. The sum of squared distances from each observation to the center of its assigned cluster. Often abbreviated WCSS. (Chapter 23)

**Working directory**. The folder in which a shell or a program currently stands, printed by `pwd`. Relative paths start from it. (Chapter 1)

**z score**. A value expressed as a signed number of standard deviations from a reference mean. (Chapters 18, 24, 27)

**Zero-based half-open interval**. A genomic coordinate convention used by BED and internal BAM records that numbers inter-base boundaries from 0, includes the start boundary, and excludes the end boundary so length equals end minus start. (Chapter 29)

**Zero-mode waveguide**. A sub-wavelength metallic nanowell that restricts laser excitation to a zeptoliter volume around a single immobilized DNA polymerase for real-time single-molecule observation. (Chapter 2)
