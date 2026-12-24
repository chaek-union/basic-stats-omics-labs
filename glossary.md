# Glossary

**Adjacency matrix**. A square array with one row and column per node. In a binary graph, an entry of one indicates an edge. (Chapter 13)

**Adjustment**. A comparison of fitted outcomes at common values or a common distribution of other predictors. (Chapter 15)

**Allele**. One sequence alternative at a locus. An allele index refers to the ordered alleles of one record. (Chapters 8, 9, 10, 11)

**Allele balance**. The fraction of informative reads assigned to a specified allele within a sample, often evaluated for heterozygotes. (Chapter 9)

**Allele count**. The number of called chromosome copies carrying a specified allele. (Chapters 8, 10)

**Allele frequency**. The fraction of called chromosome copies carrying an allele, or its underlying population probability. (Chapters 8, 10, 11)

**Allele number**. The total number of called copies contributing to an allele-frequency denominator. (Chapters 8, 10)

**Aneuploidy**. An imbalance in the copy numbers of chromosomes relative to complete sets. (Chapter 2)

**Area under the curve**. The accumulated height of a curve over an interval. AUCell uses the early area of a gene recovery curve. (Chapter 6)

**Automatic relevance determination**. A Bayesian approach that learns differential shrinkage for candidate components from the data. (Chapter 1)

**Average linkage**. A rule that measures dissimilarity between two groups by averaging the distances of all pairs with one member in each group. (Chapter 7)

**B-allele frequency**. The fraction of observed allele signal assigned to the designated B allele at a locus. (Chapter 2)

**Background network**. The map of eligible nodes and relationships on which a set of candidates is evaluated. (Chapter 13)

**Batch effect**. Systematic variation associated with processing or measurement in different groups of samples. (Chapter 15)

**Bayes factor**. Ratio of marginal probabilities or densities of the observed data under two models, after averaging over each model's unknown parameters. (Chapter 12)

**Bayesian information criterion**. A model comparison score that combines maximized log likelihood with a penalty for the number of estimated parameters and the sample size. (Chapter 3)

**Bernoulli trial**. A single observation with two possible outcomes, often represented by zero and one. (Chapter 1)

**Betweenness centrality**. The sum, over pairs of other nodes, of the fraction of their shortest paths that pass through the focal node. (Chapter 13)

**Binding motif**. A pattern of sequence preferences associated with a DNA-binding protein or protein family. (Chapter 6)

**Binomial distribution**. The distribution of the number of successes in a fixed number of independent Bernoulli trials with common success probability. (Chapters 1, 9, 12)

**Bootstrap**. A resampling method that approximates the variability of a statistic by repeating the analysis on new draws from an estimated distribution. (Chapters 1, 13)

**Bottom-up proteomics**. Identification and measurement of proteins through peptides obtained by digesting them. (Chapter 3)

**Brunet algorithm**. An approach to nonnegative matrix factorization that alternates multiplicative updates of the two factors to reduce generalized Kullback–Leibler divergence. (Chapter 7)

**Calibration**. Agreement between predicted probabilities and observed event frequencies in a specified population and time period. (Chapter 14)

**Call rate**. The proportion of eligible observations with a genotype call under stated filtering rules. (Chapters 8, 11)

**Cell barcode**. A sequence tag used to group reads believed to originate from the same captured cell or partition. (Chapter 6)

**Centrality**. A score describing a node’s position in a graph according to a specified rule. (Chapter 13)

**Centroid**. A vector whose coordinates are the means of the corresponding coordinates of the points in a group. (Chapters 3, 7)

**Centroid imputation**. Estimating a missing coordinate using the corresponding coordinate of an assigned group center. (Chapter 3)

**Change-point**. A position separating intervals with different modeled properties, such as different average read depths. (Chapter 2)

**Closeness centrality**. The reciprocal of the average shortest distance to all other nodes in a connected graph. (Chapter 13)

**Clustering coefficient**. For a node with at least two neighbors in a simple undirected graph, the fraction of possible pairs among those neighbors that share an edge. (Chapter 13)

**Co-occurrence**. Joint presence of two features in the same observational unit, such as a sample or a genome. (Chapter 13)

**Coexpression**. Association between the expression measurements of two genes across a defined set of samples. (Chapter 13)

**Community**. A group of nodes whose internal connections meet a specified criterion for grouping them together. (Chapter 13)

**Complete confounding**. An allocation in which separate effects cannot be distinguished from the observed comparisons. (Chapter 15)

**Conditional effect**. A coefficient describing an association at fixed values of other predictors in a specified model. (Chapter 14)

**Connectivity matrix**. A matrix with entry one when two samples share an assigned cluster in a run and zero otherwise. (Chapter 7)

**Consensus matrix**. A matrix whose entries give the fraction of eligible runs in which pairs of samples cluster together. (Chapter 7)

**Cophenetic correlation coefficient**. The Pearson correlation of the original pairwise dissimilarities with the heights at which the corresponding pairs first join in a dendrogram. (Chapter 7)

**Cophenetic distance**. The height at which two observations first join the same group in a hierarchical clustering tree. (Chapter 7)

**Copy number signature**. A recurring distribution of genomic segments over categories of length, allelic state and total dosage. (Chapter 2)

**Copy number variant**. A DNA region whose copy number differs from the chosen reference. (Chapter 2)

**Correlation coefficient**. A measure of association scaled by variation. Pearson correlation measures linear association. (Chapters 6, 7)

**Cosine similarity**. The dot product of two nonzero vectors divided by the product of their lengths. (Chapter 1)

**Covariance**. The expected product of two variables’ deviations from their respective means. Positive values indicate a tendency to vary in the same direction. (Chapters 3, 4, 5, 11)

**Covariate**. A measured or recorded characteristic used as a predictor in a statistical model. (Chapter 15)

**De novo variant**. A sequence change that arises anew in a lineage. Absence from parental blood samples by itself cannot determine the time or tissue of origin. (Chapter 12)

**Degree**. The number of neighbors of a node in a simple undirected graph. (Chapter 13)

**Degree of freedom**. One independently varying coordinate left after accounting for constraints. A fitted intercept and one independent slope leave n − 2 residual degrees of freedom. (Chapter 5)

**Dendrogram**. A tree that represents successive merges of groups. In agglomerative clustering the merge height records the dissimilarity at which the groups join. (Chapter 7)

**Dense matrix**. A representation with an explicit position for each row and column combination. Values at those positions can be missing. (Chapter 10)

**Design matrix**. An array with one row per observation and one column for each coefficient in a linear predictor. (Chapter 15)

**Discordant**. Differing in the measured outcome within a matched pair, such as carrier status in a proband and a sibling. (Chapter 12)

**Dispersion**. A parameter governing variation beyond Poisson sampling in a negative binomial count model. (Chapter 15)

**Dot product**. The sum of products of corresponding entries of two vectors of equal dimension. (Chapter 1)

**Doublet base substitution**. A mutation replacing both bases of an adjacent pair without changing sequence length. (Chapter 1)

**Dynamic programming**. Solving a problem by storing solutions to smaller overlapping problems and combining them. In segmentation, a candidate last boundary determines which earlier solution to reuse. (Chapter 2)

**Early integration**. Combining features across assays before fitting a joint model. (Chapter 7)

**Edge**. A relationship between two nodes defined by a measurement or an inference rule. (Chapter 13)

**Edge density**. The fraction of possible edges present in a graph. (Chapter 13)

**Effect allele**. The allele whose dosage is counted for a reported coefficient. (Chapter 14)

**Effect size**. The magnitude and, where applicable, direction of a difference on a specified outcome scale. (Chapter 10)

**Eigenvalue**. The scalar by which a transformation multiplies its corresponding eigenvector. (Chapter 11)

**Eigenvector**. A nonzero vector that a linear transformation maps to a scalar multiple of itself. (Chapter 11)

**Estimate**. The value obtained when an estimation rule is applied to a sample. (Chapter 14)

**Euclidean distance**. The square root of the sum of squared coordinate differences between two points. (Chapters 1, 3)

**Exact binomial test**. A test based on binomial probabilities for the possible numbers of successes under a specified null probability. (Chapter 12)

**Exploratory data analysis**. The study of patterns in observations and their context using graphical and numerical summaries. (Chapter 15)

**Exposure**. The estimated contribution of a mutational signature to a sample, in events or as a fraction. (Chapter 1)

**False discovery rate**. The expected fraction of false rejections among all rejections, with that fraction defined as zero when there are no rejections. (Chapters 4, 12)

**Fisher exact test**. A test of association in a contingency table using the distribution of possible tables conditional on the margins. (Chapters 9, 12)

**Fitted value**. The predicted outcome calculated from a model after its unknown parameters have been chosen (fitted) to match the observed data as closely as possible under a stated criterion. (Chapters 1, 5)

**Gaussian mixture model**. A probability model in which each observation comes from one of several normal distributions with specified mixing probabilities. (Chapter 3)

**Gene regulatory network**. A representation of proposed or supported regulatory relationships among factors and genes. (Chapter 6)

**Genome-wide association study**. A study testing associations between a phenotype and genetic variants across the genome. (Chapter 14)

**Genotype**. The alleles assigned to an individual or sample at one locus. (Chapters 8, 9, 10, 11)

**Genotype likelihood**. The probability of the observed sequencing data under a candidate genotype and an observation model. (Chapter 9)

**Genotype quality**. A sample-level measure of confidence in a genotype call under the caller's assumptions. (Chapters 9, 11)

**Germline mosaicism**. Presence of a genetic change in some germ cells of a person, potentially undetectable in blood. (Chapter 12)

**Global proteomics**. A broad survey of proteins in a specimen. Detection depends on the assay and the abundance of each protein. (Chapters 3, 4)

**Goodness of fit**. The agreement of model predictions with observations, often assessed relative to the variation expected under the model. (Chapter 1)

**Gradient descent**. An iterative method that moves parameters in the direction opposite to the gradient of a loss function. (Chapter 1)

**Haplotype**. A combination of alleles carried together on one chromosome copy. (Chapters 8, 9, 14)

**Hardy–Weinberg proportions**. Genotype proportions expected from random pairing of alleles at specified frequencies. (Chapters 8, 11)

**Heterozygosity**. The proportion or probability of genotypes with different alleles, defined for a specified set of individuals or sites. (Chapter 11)

**Hypergeometric distribution**. The distribution of the number of marked items in a fixed number of random draws without replacement from a finite population. (Chapters 6, 12)

**Hyperparameters**. Parameters governing a distribution of other parameters, such as the shape and rate of a distribution of relative risks across genes. (Chapter 12)

**Identical by descent**. Inherited from the same ancestral allele copy relative to a specified reference population or pedigree. (Chapter 11)

**Identical by state**. Matching in observed allele identity regardless of the route of inheritance. (Chapter 11)

**Identifiability**. The property that distinct parameter values imply distinguishable distributions of the observations. (Chapter 1)

**Imputation**. Estimating an unobserved value from available information. The estimate inherits the assumptions of the method. (Chapters 3, 7)

**Indel**. An insertion or deletion of a sequence of nucleotides. (Chapter 1)

**Inner join**. A combination of records retaining only keys present in both inputs. (Chapter 10)

**Intermediate integration**. Learning separate representations for individual assays while coupling them through a shared latent structure or penalty. (Chapter 7)

**k-means clustering**. A partition of observations into k groups chosen to reduce the sum of squared distances to their group means. (Chapter 3)

**k-nearest neighbors**. A method that uses the k closest observations under a specified distance to predict an unknown value or label. (Chapter 3)

**Kataegis**. A localized cluster of somatic mutations, often with characteristic strand and sequence preferences. (Chapter 1)

**Kinase-substrate enrichment analysis**. Inference of relative kinase activity from coordinated changes among its measured substrates. (Chapter 4)

**Kinship coefficient**. The probability that two allele copies, one drawn at random from each of two people at a locus, are identical by descent. (Chapter 11)

**Kruskal–Wallis test**. A comparison of pooled ranks across independent groups under the null of a common distribution. (Chapter 15)

**Kullback–Leibler divergence**. An asymmetric measure of discrepancy between distributions, with a generalized form for nonnegative intensities. (Chapters 1, 7)

**Lasso**. Regression with a penalty proportional to the sum of absolute coefficients. Some fitted coefficients can be exactly zero. (Chapter 14)

**Late integration**. Combining results produced separately from individual assays. (Chapter 7)

**Latent component**. An unobserved pattern inferred from variation shared among measured features. (Chapter 7)

**Likelihood**. The probability or density of fixed observations viewed as a function of a proposed parameter or model. (Chapters 1, 2, 3, 8, 9)

**Likelihood ratio**. The likelihood of the same observations under one hypothesis divided by that under another. (Chapters 2, 4, 9, 12)

**Linear combination**. A sum of vectors after multiplication of each vector by a scalar. (Chapter 1)

**Linear regression**. A model describing the expected response as an intercept plus weighted predictor values. (Chapters 5, 14, 15)

**Linkage disequilibrium**. An association between alleles at different loci within a population. (Chapters 8, 11, 14)

**Liquid chromatography**. Separation of molecules as a liquid carries them through a column in which they interact differently with a stationary material. (Chapter 3)

**Loading**. A weight assigned to an input variable in a component. In PCA the loadings here specify a unit direction. (Chapters 7, 11, 15)

**Local allele map**. An array translating each allele index used by one sample into the corresponding index in a shared list. (Chapter 10)

**Local minimum**. A solution at the bottom of a surrounding valley where no small move reduces the objective, even though a deeper global minimum may exist farther away across a higher-error ridge. (Chapters 1, 3, 7)

**Locus**. A genomic position or region, defined relative to a reference assembly. (Chapter 8)

**Logistic regression**. A regression in which the linear predictor describes the natural logarithm of the odds of an event. (Chapter 14)

**Loss of heterozygosity**. Loss of one distinguishable inherited allele in a cell lineage at previously heterozygous positions. (Chapter 2)

**Major copy number**. The greater of the two homolog-specific copy counts in a segment. (Chapter 2)

**Marginal effect**. Here, a coefficient estimated without including the other markers of interest. The model can include adjustment covariates. (Chapter 14)

**Marginal likelihood**. Probability or density of the observations under a model averaged over its prior distribution of unknown parameters. (Chapter 12)

**Mass-to-charge ratio**. The mass of an ion divided by the magnitude of its charge number, conventionally written m/z. (Chapters 3, 4)

**Maximum likelihood estimate**. A parameter value that maximizes the likelihood of the observations. (Chapter 1)

**Median absolute deviation**. The median of the absolute differences between observations and their median. (Chapter 11)

**Membership score**. A measure of how strongly a specimen is associated with a component under a specified normalization. (Chapter 7)

**Microhomology**. A short matching sequence at two DNA ends that can facilitate their joining. (Chapter 1)

**Minor allele frequency**. The frequency of the less frequent allele at a biallelic site in a named population or set of calls. (Chapter 10)

**Minor copy number**. The smaller of the two homolog-specific copy counts in a segment. (Chapter 2)

**Missed cleavage**. A site at which a protease could have cleaved a substrate but the peptide bond remains intact. (Chapter 15)

**Mixture distribution**. A distribution formed by weighting component distributions by their probabilities of origin. (Chapter 1)

**Model fitting**. Adjusting a model's unknown parameters so that its predicted values agree as closely as possible with observed data according to a stated mismatch criterion. (Chapters 1, 3, 5, 7)

**Modularity**. A score for a partition that compares the fraction of internal edges with a baseline derived from the degrees. (Chapter 13)

**Molecular subtype**. A group of specimens defined by recurring patterns in molecular measurements. (Chapter 7)

**Molecular time**. Relative timing of an event inferred from accumulated molecular changes. (Chapter 2)

**Multicollinearity**. Dependence among predictors that limits the precision of their separate regression coefficients. (Chapter 5)

**Multinomial distribution**. The distribution of category counts from a fixed number of independent draws with common category probabilities. (Chapter 1)

**Multiplicative update**. An iterative change that multiplies the current estimate by a factor computed from the fit. (Chapter 1)

**Multivariable regression**. A regression with multiple predictors for an outcome. (Chapter 14)

**Multivariate regression**. A regression that models several outcomes jointly. (Chapter 14)

**Mutation channel**. A category defined by a mutation's type and selected sequence features. (Chapter 1)

**Mutation multiplicity**. The number of copies carrying a particular somatic mutation in a cancer cell that harbors it. (Chapter 2)

**Mutational catalog**. Observed counts of mutations by category for a sample. (Chapter 1)

**Mutational signature**. A characteristic distribution of mutation types associated with a mutational process. (Chapter 1)

**Mutual information**. The expected log ratio of the joint probability to the product of the marginal probabilities. (Chapter 6)

**Node**. An entity represented in a graph. A node can represent a gene, a protein or a protein isoform. (Chapter 13)

**Nonnegative least squares**. Minimization of squared residuals with all fitted coefficients constrained to zero or above. (Chapter 1)

**Nonnegative matrix factorization**. Approximation of a nonnegative matrix by a product of two nonnegative matrices. (Chapters 1, 2, 3, 7)

**Null hypothesis**. A specified claim used to derive a reference distribution for a test statistic. (Chapters 4, 5, 9)

**Null model**. A probability model specifying what can vary by chance and what remains fixed when testing a hypothesis. (Chapter 13)

**Objective function**. A number calculated for each candidate solution that an algorithm seeks to minimize or maximize. (Chapters 1, 2, 3, 7)

**Odds ratio**. The odds of an outcome in one group divided by the odds in another group. At probability p the odds are p/(1 − p). (Chapter 12)

**Offset**. A known term in a regression predictor with coefficient fixed at one. A log exposure offset lets a model for counts estimate rates. (Chapters 12, 15)

**Outer join**. A combination retaining keys from both inputs. An unmatched key leaves missing fields on the other side in a full outer join. (Chapter 10)

**Overfitting**. Learning sample-specific variation that fails to generalize to new observations. (Chapter 1)

**p-value**. The probability under the null model of a test statistic at least as extreme as the observed one, using the chosen definition of extremeness. (Chapters 4, 9, 10, 12)

**Pedigree**. A record of proposed family relationships that gives predictions about inheritance. (Chapter 11)

**Penalty**. A cost added to an objective to discourage particular model properties, such as excessive complexity. (Chapters 2, 4, 7)

**Peptide-spectrum match**. An assignment of a candidate peptide sequence, including any proposed modifications, to a measured fragmentation spectrum. (Chapter 3)

**Permutation test**. A test that compares an observed statistic with its values after rearrangements allowed under the null hypothesis. (Chapter 13)

**Phase**. The assignment of alleles at different positions to particular chromosome copies. (Chapter 8)

**Phosphopeptide enrichment**. Selective recovery of phosphorylated peptides from a mixture to increase their representation in a measurement. (Chapter 4)

**Phosphoproteome**. The phosphorylated protein forms present in a biological sample at a given time. (Chapter 4)

**Phosphorylation**. Covalent addition of a phosphate group to a molecule, such as a residue in a protein. (Chapter 4)

**Phosphosite**. An amino acid residue on a protein that can carry a phosphate group. (Chapter 4)

**Phred score**. A logarithmic score equal to minus ten times the base-ten logarithm of an error probability. (Chapter 9)

**PL field**. An array of rounded, Phred-scaled genotype likelihoods normalized to the best-supported genotype. (Chapter 9)

**Ploidy**. The number of chromosome sets in a cell, or the number of copies represented at a particular locus. (Chapters 2, 8, 10)

**Poisson distribution**. A distribution for nonnegative integer counts with mean and variance equal to the same rate parameter for a specified interval. (Chapters 1, 2, 12)

**Polygenic risk score**. A polygenic score used to assess genetic susceptibility to a disease. (Chapter 14)

**Polygenic score**. A sum of allele dosages weighted across multiple variants for a specified trait. (Chapter 14)

**Population stratification**. Systematic differences in allele frequencies among population groups that can confound comparisons of phenotypes across those groups. (Chapters 11, 14)

**Posterior probability**. Probability assigned to a hypothesis after combining prior information with observed evidence. (Chapters 9, 12)

**Power law**. A relation in which one quantity varies in proportion to another raised to a fixed exponent. (Chapter 13)

**Preferential attachment**. A growth process in which new links favor nodes that already have many connections. (Chapter 13)

**Principal component analysis**. A transformation that finds perpendicular directions of successively greatest variance in a dataset. (Chapters 11, 15)

**Principal component score**. The signed coordinate of an observation along a fitted principal axis. (Chapters 11, 15)

**Prior distribution**. A probability distribution describing uncertainty about a quantity before incorporating the current data. (Chapters 1, 9, 12)

**Prior knowledge network**. The set of candidate molecular interactions available to a network model before fitting. (Chapter 4)

**Private allele**. An allele observed only in a particular person, family or population in a defined comparison. (Chapter 10)

**Projection**. The calculation of coordinates along previously specified directions, using the same reference and scaling. (Chapter 11)

**Protein-truncating variant**. A sequence change predicted to shorten a protein or prevent its production, such as a premature stop or a frameshift. (Chapter 12)

**Proteome**. The proteins present in a specified cell, tissue or specimen under particular conditions. (Chapter 3)

**Purifying selection**. A process that tends to reduce the frequency of alleles that impair reproductive success. (Chapter 10)

**Random forest**. An ensemble of trees built using randomization of observations or predictors to reduce dependence among trees. (Chapter 6)

**Rank**. An observation’s position in an ordered set. Matrix rank counts independent columns. (Chapter 15)

**Rate ratio**. The expected number of events per unit of exposure in one group divided by that in a reference group. (Chapter 12)

**Recovery curve**. The cumulative number of members of a specified set encountered along a ranking. (Chapter 6)

**Reference block**. An interval over which a genome VCF summarizes reference confidence for a sample. (Chapter 10)

**Reference fitting**. Estimation of sample contributions while the component profiles are held fixed. (Chapter 1)

**Regression tree**. A model that partitions observations by predictor values and assigns a numerical prediction to each terminal group. (Chapter 6)

**Regulon**. A set of target genes attributed to a common regulator. (Chapters 5, 6)

**Residual**. An observed value minus its fitted value. (Chapters 1, 2, 3, 5)

**Ridge regression**. Regression with a penalty proportional to the sum of squared coefficients. (Chapter 14)

**Rule of three**. An approximate upper one-sided 95% confidence limit of 3/n for a small event probability after zero events in n independent trials with a common probability. (Chapter 8)

**Scale-free network**. A graph whose degree distribution follows a power law over a specified range. (Chapter 13)

**Segment**. A contiguous genomic interval modeled as sharing a copy number state. (Chapter 2)

**Selection coefficient**. A parameter describing the relative fitness difference between specified types in a population model. (Chapter 10)

**Sequence opportunity**. The number of sites at which a specified change could have occurred and been detected. (Chapter 1)

**Shrinkage**. Estimation that pulls coefficients toward a reference, often zero, to reduce sampling variability. (Chapter 14)

**Silhouette coefficient**. The difference between the mean distance to the nearest alternative group and the mean distance to other members of the assigned group, divided by the larger distance. Singletons receive zero. (Chapter 3)

**Single-base substitution**. Replacement of one nucleotide by another at a genomic position. (Chapter 1)

**Singleton**. An allele observed on one called chromosome in a specified sample set. (Chapters 10, 11)

**Singular value decomposition**. A matrix factorization into two sets of orthonormal directions and a diagonal array of nonnegative singular values. (Chapter 11)

**Site localization**. Assignment of a modification to a particular residue using evidence that distinguishes candidate positions. (Chapter 4)

**Site occupancy**. The fraction of protein molecules carrying a specified modification among molecules that contain the site. (Chapter 4)

**Size factor**. A sample-specific multiplier that scales a model’s reference expression level to an expected count. (Chapter 15)

**Somatic copy number alteration**. An acquired gain or loss of copies of a genomic region in a cell lineage. (Chapter 2)

**Sparse matrix**. A representation that stores selected entries and specifies how omitted positions are to be interpreted. (Chapter 10)

**Standard error**. The standard deviation of an estimator over repeated samples under a specified model. (Chapters 5, 8, 14)

**Strength**. The sum of the weights of the edges incident on a node in a weighted graph without self-loops. (Chapter 13)

**Student’s t distribution**. The distribution of a standard normal variable divided by the square root of an independent chi-squared variable divided by its degrees of freedom. (Chapter 5)

**t statistic**. A difference between an estimate and a hypothesized value divided by its estimated standard error. (Chapter 5)

**TADA**. Transmission And De novo Association. A hierarchical Bayesian framework for comparing gene models using de novo events, transmitted and untransmitted alleles and unrelated samples. (Chapter 12)

**Tandem mass spectrometry**. Measurement of precursor ions followed by fragmentation and measurement of the resulting product ions. (Chapters 3, 4)

**Tandem mass tags**. Chemical labels that allow peptides from several samples to share a precursor mass while yielding distinct reporter ions upon fragmentation. (Chapter 3)

**Transcription factor**. A protein that regulates transcription through interactions with DNA and other proteins. (Chapters 5, 6)

**Tumor purity**. The proportion of cells in the sampled mixture that belong to the tumor under a cellular mixture model. (Chapter 2)

**Unique molecular identifier**. A sequence tag attached to a captured molecule before amplification to help distinguish molecules from copies. (Chapter 6)

**Unsupervised clustering**. Grouping observations by their measured features without using known group labels to train the partition. (Chapter 3)

**Variant burden**. A measure of the qualifying variants carried by an individual or group, defined with a counting rule and a denominator. (Chapter 12)

**Variant Call Format**. A text format for representing genomic variation, annotations and optional sample genotypes. (Chapters 8, 9, 10, 11)

**Whole-genome doubling**. Duplication of the chromosome complement retained by a cell lineage. (Chapter 2)

**z score**. A value expressed as a signed number of standard deviations from a reference mean. (Chapters 4, 7)
