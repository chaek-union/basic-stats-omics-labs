# Chapter 3. Global Proteomics, Mass Spectrometry, and Unsupervised Clustering

A pathologist divides each of several tumors between two laboratories. One measures RNA and the other measures proteins. Both report that a gene involved in cell division is more active in one group of tumors. For a second gene the RNA measurements are nearly identical between groups, yet its protein appears more abundant in one group. For a third gene the protein laboratory returns a blank. Which discrepancies might tell us something about the tumor?

The word “abundance” hides a measurement problem. A sequencer can count reads assigned to a transcript. A mass spectrometer records signals from charged molecules, often several different fragments of the same protein. By the time tumors appear as neighboring columns of a heat map, someone has decided which fragments identify a protein, which signals can be compared, what a blank means and how to measure similarity. Each decision can change which tumors appear to belong together.

---

## What a Protein Measurement Represents

Mass spectrometry (MS) separates ions according to their mass relative to their charge. How does a collection of ion signals become an inventory of proteins?

A genome describes sequences a cell could use. The set of proteins present in the cell at a particular time is its **proteome**. It changes as the cell grows, responds to signals and degrades molecules. A tumor specimen also contains several kinds of cells. An increase in an immune protein could reflect an influx of lymphocytes or a change within the cells already present.

### Why RNA and Protein Can Disagree

Suppose a cell contains R copies of a transcript. Each copy produces protein at an average rate a. Each existing protein molecule is lost at rate b through degradation or dilution. When there are P molecules, the production rate is aR and the loss rate is bP. Thus the net rate of change is aR − bP. At a steady state production equals loss and P = aR/b.

With R fixed, doubling the translation rate doubles the steady-state amount. Halving the loss rate has the same effect. Immediately after an abrupt rise in R, protein abundance may still reflect the earlier state. Agreement between transcript and protein measurements depends on both the rates and the time of sampling. Measurements in bulk tissue add variation in cell composition to this problem.

**Global proteomics** surveys many proteins in a specimen without selecting a single target or a particular chemical modification in advance. The word global describes the aim of the survey. Proteins outside its detection range, proteins that yield poorly measured fragments and proteins shared among several closely related sequences complicate the inventory.

### From Proteins to Peptides

A protein consists of amino acids joined by peptide bonds. In **bottom-up proteomics**, a protein mixture is digested into shorter chains called peptides. A protease such as trypsin tends to cut on the carboxyl side of lysine or arginine. As a result, knowing the amino acid sequence lets us predict many of the peptides that a given protein could produce. Cleavage can be incomplete. The chemical state of a residue can change the mass of a peptide.

The experiment now has an inverse problem. Given evidence for a peptide, which proteins could have produced it? Suppose proteins P and Q both contain peptide u. Only P contains v, and only Q contains w. Observing u and v provides evidence for P. If w is absent from the measurements, Q may still be present. Counting the full signal from u once for P and again for Q would use the same evidence twice. Closely related proteins can consequently be reported as a protein group ([Jiang et al. 2024, ACS Measurement Science Au](https://doi.org/10.1021/acsmeasuresciau.3c00068)).

In the next chapter, a second question arises even after the peptide has been identified. Two copies of v can have the same amino acid sequence while only one carries a phosphate group. The abundance of v and the fraction modified are different biological quantities.

---

## How a Mass Spectrometer Sees a Peptide

Imagine all the peptides from a tumor arriving at a detector at once. A weak signal could coincide with several much stronger signals. To reduce the number presented together, one can separate peptides over time and then separate their ions by a physical property.

### Two Coordinates for a Signal

In **liquid chromatography** a solvent carries the peptide mixture through a column. Different peptides interact with the material in the column to different degrees and emerge at different times. The time at which a particular signal emerges is its retention time. A peptide emerges over an interval, so its signal can rise and fall over several measurements.

A mass spectrometer needs electrically charged particles, or ions. Electrospray produces charged droplets, from which peptide ions emerge as solvent evaporates. An electric field acts on charge, while a particle's inertia depends on mass. Consequently the measurable motion depends on a ratio. The instrument reports the **mass-to-charge ratio**, written m/z, where z denotes the charge number. An ion with twice the mass and twice the charge can have the same m/z.

For a hypothetical neutral peptide of mass 1,000 daltons, adding two protons gives an ion with charge number 2. Using a proton mass of about 1.0073 daltons gives (1,000 + 2 × 1.0073)/2 ≈ 501.0073. With three protons the same molecule appears near 334.3406. Two peaks need not represent two proteins. Isotopes provide a clue. A mass difference near one dalton produces spacing near 0.5 for charge two and near 0.33 for charge three.

### Reading a Spectrum and a Chromatogram

A mass spectrum displays signal intensity against m/z at a particular time. A chromatogram follows signal against time. An extracted ion chromatogram takes a narrow interval of m/z and follows it across successive scans. Together, the two coordinates help separate ions with similar masses that emerge from the column at different times.

Consider signal heights of 0, 4, 10, 6 and 0 at one-second intervals. A simple area estimate joins adjacent observations by straight lines. The area of each one-second strip is the mean of its two heights times one second. Adding 2 + 7 + 8 + 3 gives 20 intensity-seconds. The peak height was 10. A broader peak of the same height could have twice the area. For comparable measurements of the same peptide, integrated area can serve as a measure of relative abundance.

The scale is instrument dependent. Peptide u may produce far more detectable ions per molecule than peptide v. A twofold difference between their areas within one specimen need not mean a twofold difference in their molecule counts.

<iframe src="../assets/animations/ch03-chromatogram-area.html" title="Recovering peak area from five successive ion measurements" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Recovering peak area from five successive ion measurements](../assets/animations/ch03-chromatogram-area.png)

</iframe>

Each pair of adjacent scans bounds one trapezoid. Its area is the mean of the two intensities times the elapsed time. Adding the four areas gives 20 intensity-seconds even though the highest single measurement is 10 intensity units.

### Why a Second Spectrum Helps Identify the Sequence

A survey scan, often called MS1, locates possible precursor ions. In **tandem mass spectrometry** (MS/MS), selected ions undergo fragmentation and a further spectrum records the products. Fragments retaining one end of the peptide can form a series. For singly charged members of the same series, the mass difference between consecutive fragments can indicate which residue was added. A series of compatible differences provides more sequence information than an intact mass alone.

A search algorithm compares the fragment evidence with predictions for candidate sequences. The pairing of one spectrum with a candidate is a **peptide-spectrum match**. Several candidates can explain some peaks by chance, particularly in a large database. A high top score is useful only in relation to what incorrect candidates can achieve.

One common calibration compares candidate matches from a target database with matches to deliberately altered decoy sequences. In a simplified competition with equal target and decoy search spaces, suppose 1,000 target matches and 10 decoy matches exceed a threshold. Under the assumption that incorrect matches are equally likely to favor either side, about 10 incorrect target matches would be expected. The estimated fraction is about 1%. Specific estimators may include a small correction. This is an estimate for a collection of accepted matches. A weak match at the threshold and a very strong one need not have the same error probability. Controlling this fraction among spectra does not automatically control it among proteins.

### Which Peptides Receive a Second Measurement?

In data-dependent acquisition an instrument selects precursors for fragmentation using information in a survey scan. Limited time can leave a detectable peptide without an identifying spectrum. Small differences in which other ions emerge at the same time can change the selected set. In data-independent acquisition the instrument samples predefined ranges of precursor m/z. Several precursors can contribute fragments together. Their changing intensities over retention time provide information for assigning the fragments.

A blank in a protein matrix may therefore originate in peptide production, ion detection, selection for fragmentation, identification, or the rule that combines peptides into a protein. It is worth distinguishing these mechanisms before assigning a number to that blank.

---

## From Ion Signals to a Protein Matrix

The experimental unit eventually compared across patients is usually a specimen. Between a signal and a specimen-level estimate lie several layers of repeated measurement.

### Comparing the Same Peptide Across Specimens

For peptide j in sample i, consider the model Iᵢⱼ = sᵢ qⱼ Pᵢ. The factor sᵢ captures how much material reached the instrument, qⱼ captures the response of the peptide and Pᵢ is the amount of its parent protein. If sᵢ has been accounted for and qⱼ is stable, dividing two measurements of the same peptide cancels qⱼ. Comparing two different peptides generally does not.

Suppose a peptide gives areas 100 and 200 in tumors A and B. A second peptide from the same protein gives 20 and 40. Their raw signals differ fivefold within a tumor, but both estimate a B-to-A ratio of two. A third peptide with ratio one may be shared with another protein, affected by a modification or simply measured imprecisely. The median of the three log₂ ratios (1, 1, 0) is 1. This summary is resistant to one outlying value, while the disagreement itself deserves investigation.

Different peptides from one tumor help estimate its protein abundance. They do not increase the number of patients. Treating those three ratios as three independent pairs of patients would underestimate the uncertainty of a population comparison.

The peptide with the largest peak area need not show the largest fold change. Read across Figure 3-1 to see what cancels when the same peptide supplies both measurements in a ratio.

![Peptide areas in two tumors and ratios within each peptide](../assets/figures/ch03_fig01_peptide_ratios.png)

**Figure 3-1. Two peptides with different signals can report the same fold change.** (a) The areas of the first two peptides differ fivefold in either tumor. (b) Both B-to-A ratios equal two. The third peptide has a ratio of one. The median ratio of two corresponds to a log₂ change of one.

### Comparing Samples in a Multiplexed Experiment

In a label-free experiment separate runs can be compared by matching peptide signals across retention time and m/z. Another approach labels peptides from different samples using **tandem mass tags** (TMT). Tags in a set have the same total mass but release distinguishable reporter ions upon fragmentation. A labeled peptide from several specimens can therefore contribute to one precursor peak while reporter intensities distinguish the samples.

If the reporters from two tumors have intensities 80 and 320 against a pooled reference of 160, their ratios are 0.5 and 2. On a log₂ scale these become −1 and 1. Subtracting the two log ratios gives 2, corresponding to a fourfold difference. A common reference included in multiple groups of labeled samples helps put measurements from different runs on a comparable scale.

Suppose another peptide contributes an equal intensity of 80 to each of the first two reporter channels. The observed ratio becomes 400/160 = 2.5 rather than 320/80 = 4. This movement toward one is called ratio compression. Repeating the arithmetic with more decimal places cannot correct contamination by a coisolated precursor.

A common reference also determines which peptide ratios can be calculated. In a lung adenocarcinoma study, each set of ten labels included a channel for the same physical mixture, prepared from nearly all the specimens ([Gillette et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.06.013)). Suppose a peptide produces a signal in a tumor but no usable signal in that reference channel. The tumor signal can be real while its ratio to the reference is undefined. A reference pool that omits an entire tumor class could make peptides specific to that class especially hard to compare across runs.

### What a Heat Map Contains

In a typical protein matrix, rows are proteins or protein groups and columns are specimens. A heat map assigns a color to each numerical value. A row of centered log ratios tells us which specimens have relatively high values for that protein. A standardized row further divides by its standard deviation. The colors then have units of standard deviations. A protein with modest biological variation can acquire the same color range as a protein varying over orders of magnitude.

The number of rows often exceeds the number of tumors. Even if two proteins carry almost the same information, both can influence a distance. A metabolic pathway with many correlated proteins can dominate a partition. Choosing features and scaling them are part of the biological definition of similarity.

---

## What a Blank Can Tell Us

Six tumors have measured values for two proteins. A seventh has only one value. Table 3-1 contains simulated abundances on a common transformed scale. Zero is a valid measurement on this scale. The question mark marks a missing value.

**Table 3-1. Two protein measurements locate each complete tumor in a plane.**

| Tumor | Protein X | Protein Y |
|---|---:|---:|
| A | 0 | 0 |
| B | 0 | 2 |
| C | 2 | 2 |
| D | 8 | 8 |
| E | 10 | 8 |
| F | 10 | 10 |
| U | 0.4 | ? |

Suppose the blank arose because the instrument failed during an unrelated interruption. Now suppose that Y usually goes undetected when its abundance is low. The observed table could be identical. Our beliefs about the missing value would differ.

### Three Assumptions About Missing Measurements

Let M equal 1 when Y is missing and 0 when it is measured. Writing the probability of M = 1 conditional on X and Y forces us to specify what determines observability.

If that probability is constant across all values of X and Y, the measurement is missing completely at random. An interruption unrelated to specimen order could approximate this situation. If the probability depends on observed X or recorded batch but no longer depends on Y after conditioning on these, it is missing at random given those observations. Comparing tumors with similar X in the same batch can then provide relevant evidence.

If the probability still depends on Y itself after those adjustments, the value is missing not at random. An instrument that often misses low signals provides a plausible example. Among tumors with X close to 0.4, those with measured Y could have unusually high Y. Their average would overestimate a typical missing value. Observations alone rarely settle this distinction. Different mechanisms can occur in the same mass spectrometry dataset ([Lazar et al. 2016, Journal of Proteome Research](https://doi.org/10.1021/acs.jproteome.5b00981)).

### Estimating a Missing Value From Neighbors

**Imputation** replaces an unobserved entry with an estimate. Filling U with the mean of all observed Y values gives 30/6 = 5. That uses no information about X. It places U midway between two regions where most of the measurements occur.

The **k-nearest neighbors** (kNN) method instead identifies a small set of comparable observations. For U, only X is available to measure similarity. The absolute differences from A through F are 0.4, 0.4, 1.6, 7.6, 9.6 and 9.6. With two neighbors and equal weights the estimate is (0 + 2)/2 = 1. With three it is (0 + 2 + 2)/3 = 4/3. The letter k counts donors. It says nothing about how many subtypes exist.

With more proteins we might average squared differences over the coordinates measured in both samples and then take a square root. Dividing by the number of overlapping measurements makes distances less sensitive to the number available. A small distance based on a single shared protein remains less persuasive than a similarly small distance based on hundreds. Requiring sufficient overlap protects against accidental matches.

In Table 3-1 the neighbors are tumors. One can instead compare proteins across the tumors in which both were measured, then use neighboring proteins within a specimen to estimate its missing entry. The orientation of the input matrix matters. Earlier work on gene expression used similarity among genes for this purpose ([Troyanskaya et al. 2001, Bioinformatics](https://doi.org/10.1093/bioinformatics/17.6.520)).

---

## How k-Means Finds Groups Without Labels

Set U aside for a moment. Imagine drawing each of the six complete tumors in a plane with coordinates X and Y. The distance from A to B is 2. The distance from A to D is √(8² + 8²) ≈ 11.31. How can these local comparisons define a partition of all six tumors?

### A Distance Is a Choice of Units

The **Euclidean distance** between two tumors is the square root of the sum of squared differences across proteins. In two dimensions this is the hypotenuse of a right triangle. The horizontal leg measures the difference in X and the vertical leg measures the difference in Y. Additional proteins add additional squared terms.

Multiplying all X measurements by ten increases the contribution of X to squared distance by a factor of 100. This could happen through a change in units alone. Standardizing each protein can remove such arbitrary unit effects, but it also gives a noisy protein with little variation a chance to contribute as much as a precise one. The scientific question determines whether magnitude, relative variation or similarity of shape should dominate.

**Unsupervised clustering** seeks groups using a chosen definition of similarity without supplying the desired labels. A tumor's eventual response to a drug can remain hidden during clustering. The resulting groups may reflect treatment biology, tissue composition or the instrument used to measure them. No external outcome has told the algorithm which difference matters.

### Why the Center Is a Mean

**k-means clustering** partitions observations into k groups and represents each group by a center called a **centroid**. Its objective is the within-cluster sum of squares, often written WCSS. For each tumor, square its distance to its assigned center. Add those squared distances over all tumors. A good solution for a specified k makes this sum small.

Consider one coordinate of a group of n tumors. Let m denote the mean and c a proposed center. Write each difference xᵢ − c as (xᵢ − m) + (m − c). Squaring gives two squared terms and a cross term. Summing the cross terms gives zero because the deviations xᵢ − m sum to zero. Consequently

Σᵢ(xᵢ − c)² = Σᵢ(xᵢ − m)² + n(m − c)².

The first term stays fixed as c moves. The second is smallest at c = m. Repeating the reasoning for every coordinate yields the vector of means. A different loss would imply a different center. For example, in one dimension a median minimizes the sum of absolute deviations.

### Following Two Iterations

Start with k = 2 and choose A and B as centers. Both have X = 0. A remains alone because all five other tumors lie closer to B. The new centers are (0, 0) and (6, 6), since the five tumors in the second group sum to 30 on each coordinate.

Now B is 2 units from the first center and √52 from the second. C is √8 from the first and √32 from the second. Both move to the first group. D, E and F remain together. Recomputing the centers gives (2/3, 4/3) and (28/3, 26/3). A further assignment step leaves all memberships unchanged.

For the first group the squared distances are 20/9, 8/9 and 20/9. Their sum is 16/3. The second group contributes the same amount, giving WCSS = 32/3. One center at (5, 5) would give WCSS = 204. The separation is large in these simulated data.

With centers fixed, assigning each tumor to its closest center cannot increase the objective. With assignments fixed, replacing each center with its mean cannot increase it either. These two facts explain why alternating the operations produces a sequence of nonincreasing losses. Different initial centers can lead to different final partitions. Repeated starts address this dependence on initialization.

<iframe src="../assets/animations/ch03-moving-centroids.html" title="Two iterations of k-means on six tumor specimens" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Two iterations of k-means on six tumor specimens](../assets/animations/ch03-moving-centroids.png)

</iframe>

The six tumor measurements stay fixed. During reassignment the connecting lines change partners. During the update the centers move to the means of their assigned tumors. Either step can lower the within-cluster sum of squares.

### Estimating a Missing Value From a Cluster

Return to U. Compare its X value of 0.4 with the fitted centers using the observed coordinate alone. The first center is about 0.27 away and the second about 8.93 away. Assign U to the first group and use that group's mean Y of 4/3 as its estimate. This is a simple **centroid imputation** rule with the centers estimated on complete cases.

The estimate equals the three-neighbor result here because the three donors happen to be exactly the members of one cluster. The rules can disagree. The two-neighbor estimate was 1, even though we used two clusters. A nearest-neighbor procedure chooses donors separately for each incomplete observation. A centroid procedure shares a group estimate among all observations assigned to that group.

A more ambitious model estimates the groups and the missing entries together. Define loss by summing squared errors only over observed coordinates. With assignments fixed, each coordinate of a center is the mean of its observed entries in that cluster. With centers fixed, compare a tumor to all centers on the coordinates it actually has. If no member of a cluster has a measured Y, the data cannot locate its Y center.

An alternative iterative strategy fills the missing entries with current fitted values, optimizes a complete-data k-means problem and updates the replacements. At the previous fit the added errors on the filled entries are zero. Elsewhere they are nonnegative. Decreasing this augmented loss therefore cannot increase the observed-entry loss from its previous value. This is the reasoning behind k-POD ([Chi et al. 2016, The American Statistician](https://doi.org/10.1080/00031305.2015.1086685)). The intermediate replacements are predictions. Treating them as new independent measurements would exaggerate precision.

---

## How Many Clusters Can the Measurements Support?

Increasing k lets more centers follow the observed points. With one center per tumor the within-cluster sum of squares is zero. Even a featureless cloud would show improvement. Selecting k therefore requires an additional criterion.

### The Silhouette of One Tumor

For a tumor i, let aᵢ be its mean distance to the other members of its group. For each competing group calculate its mean distance from i. The smallest of those alternative means is bᵢ. The **silhouette coefficient** compares the gap bᵢ − aᵢ with the larger of the two distances.

sᵢ = (bᵢ − aᵢ) / max(aᵢ, bᵢ).

B lies two units from both A and C, so a = 2. Its distances to D, E and F are 10, √136 and √164. Their mean is about 11.49. The silhouette is (11.49 − 2)/11.49 ≈ 0.83. This calculation uses distances between observations, even though k-means was fitted by minimizing squared distances to centers.

When a is small relative to b, the coefficient approaches 1. When a and b are alike, it approaches zero. A negative value indicates that a competing group is closer on average. A singleton has no other member, so the conventional score is zero. If both distances are zero the score is also defined as zero. A mean across tumors can conceal a small poorly separated group. Viewing scores by group preserves that information ([Rousseeuw 1987, Journal of Computational and Applied Mathematics](https://doi.org/10.1016/0377-0427%2887%2990125-7)).

Follow the distances from B in Figure 3-2. Averaging across individual tumors preserves the spread of each group that would be lost by comparing only the two centers.

![Distances from tumor B to its own and the other cluster](../assets/figures/ch03_fig02_silhouette.png)

**Figure 3-2. The silhouette of tumor B depends on five distances.** (a) The two short segments connect B to the other members of its group. Three longer segments lead to members of the other group. (b) The means of the two sets of distances are 2 and approximately 11.49. Their difference divided by the larger mean gives B a silhouette of about 0.83.

### A Probability Model for Clusters

A hard assignment gives each tumor one label. A **Gaussian mixture model** gives each group a center, a spread and a population fraction. For one protein a normal density is highest near its mean and decreases as the squared distance from the mean grows. A larger standard deviation spreads probability over a wider interval, lowering the peak. In several dimensions a covariance matrix also describes which proteins tend to vary together.

For a measurement vector x, write gⱼ(x) for its density under group j and πⱼ for the fraction of tumors in that group. All πⱼ are nonnegative and sum to one. The mixture density is the sum of πⱼgⱼ(x) over groups. The conditional probability of membership in group j is πⱼgⱼ(x) divided by that sum. Two neighboring groups can therefore share substantial probability for a tumor near their boundary.

If all groups have equal fractions and the same spherical variance σ², the log density for a given group is a constant minus the squared distance to its center divided by 2σ². The closest center gives the most probable group under those assumptions. A mixture fit still sums over possible groups when evaluating the observed data. Ordinary k-means commits to a single group in its loss. A k-means sum of squares alone is insufficient to specify a mixture likelihood.

### Deriving the Penalty in BIC

For n independent tumors, multiplying their mixture densities and taking the logarithm gives a sum of log densities. Denote the maximized sum by ℓ and the number of independently estimated parameters by d. One common convention defines the **Bayesian information criterion** (BIC) as

BIC = −2ℓ + d log n.

Smaller values are preferred under this convention. A more flexible model can raise ℓ, but each additional parameter costs log n. Some software reports the negative of this expression and prefers larger values. Reading the definition prevents a reversal of the ranking.

Where does the logarithm of sample size come from? For a regular model, more independent observations usually narrow the range of plausible values for one well-estimated parameter in proportion to 1/√n. Averaging likelihood over parameter values therefore discounts a narrow peak compared with a broad one of the same height. In d dimensions the volume near the peak scales approximately as n raised to −d/2. Taking logs and multiplying by −2 gives the penalty d log n, up to terms that do not grow with n ([Schwarz 1978, The Annals of Statistics](https://doi.org/10.1214/aos/1176344136)).

Consider two proteins and k spherical Gaussian components with one common unknown variance. There are 2k mean coordinates, k − 1 free fractions and one variance. Thus d = 3k. For a separate simulated cohort of 100 tumors, suppose the two-group fit has ℓ = −310 and the three-group fit has ℓ = −300. Their BIC values are 620 + 6 log 100 ≈ 647.63 and 600 + 9 log 100 ≈ 641.45. The likelihood improvement pays for three extra parameters. If the new fit had reached only −305, its BIC would be about 651.45 and the conclusion would reverse.

A component with zero weight or two coincident components can violate the regularity assumptions behind this derivation. Very flexible mixtures can also concentrate around individual observations. Covariance restrictions, sensitivity to starting values and agreement in independent specimens matter when using BIC for mixture selection. Comparing values across different sets of observed proteins or different imputed datasets can confound a change of data with a change of model.

---

## What Proteogenomic Studies Actually Compared

A molecular subtype claim involves at least two decisions. One determines which numbers enter the data matrix. A second determines how the tumors are grouped. The two decisions can involve similar names and different mathematical operations.

### From Missing Features to Molecular Subtypes

In the Clinical Proteomic Tumor Analysis Consortium (CPTAC) lung adenocarcinoma study, investigators limited missingness for integrated clustering and estimated the remaining missing values using five nearest neighbors before matrix factorization ([Gillette et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.06.013)). Five referred to the neighbors in the imputation procedure. It did not specify a number of tumor subtypes.

A study of pediatric brain tumors selected 3,000 variable features across 218 specimens for proteomic clustering. The investigators used repeated k-means partitions with candidate cluster counts from 2 to 10 and 500 repetitions in a consensus analysis ([Petralia et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.044)). Here k governed the partition. The breast cancer analysis discussed in Chapter 7 took yet another approach, retaining features measured across all tumors for the integrated factorization ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)).

The lung study used different inclusion rules for different questions. In its general dataset filter, a feature had to be present in at least 30% of samples, along with other assay-specific requirements. For integrated clustering, at most 30% of the values for a feature could be missing across tumors. Imagine a feature measured in 40 of 100 tumors. It passes the first coverage requirement and fails the second. The clustering analysis would discard the feature before the five-neighbor imputation step.

### Testing Whether the Groups Depend on Imputation

A useful check hides selected measured entries, predicts them from the rest and compares predictions with their known values. For observed values y and predictions ŷ, the root mean squared error is the square root of the mean of (y − ŷ)² over hidden entries. Squaring makes large misses costly. The square root returns the result to the measurement scale. A second check compares partitions before and after changing the imputation method.

Randomly hiding abundant proteins primarily tests prediction for proteins that were detectable. If the actual blanks occur at low abundance, this experiment can be optimistic. Hiding values preferentially near the detection boundary tests a different assumption. Evaluating a new cohort also requires estimating centers and preprocessing parameters from the discovery cohort alone.

Suppose U is assigned to a group from X and receives the group's mean Y. A later analysis declares the group homogeneous in Y. Part of that homogeneity was imposed when the blank was filled. A stronger argument would show the separation in measured Y values among independent tumors. The same concern returns when a phosphorylated peptide disappears after treatment. Before calling that loss a regulatory response, we need to know which molecules the experiment selected and how much of the parent protein was present.
