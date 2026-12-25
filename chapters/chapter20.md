# Chapter 20. Global Proteomics, Mass Spectrometry, and Unsupervised Clustering

A pathologist divides each of several tumors between two laboratories. One measures RNA and the other measures proteins. Both report that a gene involved in cell division is more active in one group of tumors. For a second gene the RNA measurements are nearly identical between groups, yet its protein appears more abundant in one group. For a third gene the protein laboratory returns a blank. Which discrepancies might tell us something about the tumor?

The word “abundance” hides a measurement problem. A sequencer can count reads assigned to a transcript. A mass spectrometer records signals from charged molecules, often several different fragments of the same protein. By the time tumors appear as neighboring columns of a heat map, someone has decided which fragments identify a protein, which signals can be compared, what a blank means and how to measure similarity. Each decision can change which tumors appear to belong together.

---

## What a Protein Measurement Represents

Mass spectrometry (MS) separates ions according to their mass relative to their charge. How does a collection of ion signals become an inventory of proteins?

A genome describes sequences a cell could use. The set of proteins present in the cell at a particular time is its **proteome**. It changes as the cell grows, responds to signals and degrades molecules. A tumor specimen also contains several kinds of cells. An increase in an immune protein could reflect an influx of lymphocytes or a change within the cells already present.

For a marker confined to lymphocytes, let f be their fraction among all cells and p the mean amount per lymphocyte. At a fixed total cell count, the signal per cell in the mixture is proportional to fp. One measurement leaves many possible combinations of f and p (**Figure 20-1**).

![Lymphocyte fraction against protein per lymphocyte](../assets/figures/ch20_fig01_bulk_signal_v3.png)

**Figure 20-1. Different cell mixtures can give the same bulk signal.** (a) Three eight-cell biopsy grids show how doubling the marker per lymphocyte (2 × 2 = 4) and doubling the lymphocyte fraction (4 × 1 = 4) yield the same bulk total from a baseline of 2 × 1 = 2. (b) Equal-signal contours connect mixtures with the same product fp; vertical and horizontal arrows from baseline (1, 1) reach the same doubled-signal contour.

### Why RNA and Protein Can Disagree

Suppose a cell contains R copies of a transcript. Each copy produces protein at an average rate a. Each existing protein molecule is lost at a per-molecule rate constant b through degradation or dilution. When there are P molecules, the total production rate is aR and the total loss rate is bP. Thus the net rate of change is aR − bP. At a steady state production equals loss and P = aR/b.

With R fixed, doubling the translation rate doubles the steady-state amount. Halving the loss rate constant b has the same effect, yet it approaches that new steady state more slowly: raising synthesis pours new protein into the pool quickly while **turnover** stays fast, whereas halving loss lengthens each molecule's lifetime so the pool accumulates more gradually. Immediately after an abrupt rise in R, protein abundance may still reflect the earlier state. Agreement between transcript and protein measurements depends on both the rates and the time of sampling. Two cells can therefore reach the same final amount at different speeds (**Figure 20-2**).

![Protein trajectories after a change in translation or loss](../assets/figures/ch20_fig02_turnover_v3.png)

**Figure 20-2. Two routes to the same protein abundance.** (a) Biochemical production and loss pathways compare doubling translation (2aR, reaching 50% of the gain by t = 0.69 original mean lifetimes) against halving loss (0.5bP, reaching 50% by t = 1.39), both converging on steady state 2aR/b. (b) Shaded trajectories show the kinetic lag between the two routes at fixed RNA abundance, separating to 1.63 versus 1.39 at t = 1 original mean lifetime.

**Global proteomics** surveys many proteins in a specimen without selecting a single target or a particular chemical modification in advance. The word global describes the aim of the survey. Proteins outside its detection range, proteins that yield poorly measured fragments and peptides shared by closely related proteins complicate the inventory.

### From Proteins to Peptides

A protein consists of amino acids joined by peptide bonds. In **bottom-up proteomics**, a protein mixture is digested into shorter chains called peptides. A protease such as trypsin tends to cut on the carboxyl side of lysine or arginine. As a result, knowing the amino acid sequence lets us predict many of the peptides that a given protein could produce. Cleavage can be incomplete. The chemical state of a residue can change the mass of a peptide.

The experiment now has an inverse problem. Given evidence for a peptide, which proteins could have produced it? Suppose proteins P and Q both contain peptide u. Only P contains v, and only Q contains w. Observing u and v provides evidence for P (**Figure 20-3**). If w is absent from the measurements, Q may still be present. Counting the full signal from u once for P and again for Q would use the same evidence twice. Closely related proteins can consequently be reported as a **protein group** ([Jiang et al. 2024, ACS Measurement Science Au](https://doi.org/10.1021/acsmeasuresciau.3c00068)).

![Candidate proteins P and Q share u, but only P contains the observed peptide v](../assets/figures/ch20_fig03_shared_peptides_v3.png)

**Figure 20-3. One peptide links two possible parent proteins.** (a) Protein sequences P and Q share peptide u while carrying unique peptides v and w, respectively, between trypsin cleavage sites. (b) Detecting v and u supports Protein P, whereas the lack of signal for w leaves Protein Q unresolved because u alone cannot separate the two candidates.

In the next chapter, a second question arises even after the peptide has been identified. Two copies of v can have the same amino acid sequence while only one carries a phosphate group. The abundance of v and the fraction modified are different biological quantities.

---

## How a Mass Spectrometer Sees a Peptide

Imagine all the peptides from a tumor arriving at a detector at once. A weak signal could coincide with several much stronger signals. To reduce the number presented together, one can separate peptides over time and then separate their ions by a physical property.

### Two Coordinates for a Signal

In **liquid chromatography** a solvent carries the peptide mixture through a column. Different peptides interact with the material in the column to different degrees and emerge at different times. The time at which a particular signal emerges is its retention time. A peptide emerges over an interval, so its signal can rise and fall over several measurements.

A mass spectrometer needs electrically charged particles, or ions. Electrospray produces charged droplets, from which peptide ions emerge as solvent evaporates. An electric field acts on charge, while a particle's inertia depends on mass. Consequently the measurable motion depends on a ratio. The instrument reports the **mass-to-charge ratio**, written m/z, where z denotes the charge number. An ion with twice the mass and twice the charge can have the same m/z.

For a hypothetical neutral peptide of mass 1,000 daltons, adding two protons gives an ion with charge number 2. Using a proton mass of about 1.0073 daltons gives (1,000 + 2 × 1.0073)/2 ≈ 501.0073. With three protons, (1,000 + 3 × 1.0073)/3 ≈ 334.3406. Two peaks need not represent two proteins. Isotopes provide a clue. A mass difference near one dalton produces spacing near 0.5 for charge two and near 0.33 for charge three (**Figure 20-4**).

![Two isotope series with identical isotope mass increments but different charge numbers](../assets/figures/ch20_fig04_isotope_spacing_v2.png)

**Figure 20-4. The spacing between isotope peaks reveals charge.** Each trace starts at the lightest ion shown for that charge state. The same isotope mass increment produces a smaller horizontal gap at charge three. Peak heights illustrate a possible envelope.

### Reading a Spectrum and a Chromatogram

A mass spectrum displays signal intensity against m/z at a particular time. A chromatogram follows signal against time. An extracted ion chromatogram takes a narrow interval of m/z and follows it across successive scans. Together, the two coordinates help separate ions with similar masses that emerge from the column at different times.

Consider signal heights of 0, 4, 10, 6 and 0 at one-second intervals. A simple area estimate joins adjacent observations by straight lines. The area of each one-second strip is the mean of its two heights times one second. Adding 2 + 7 + 8 + 3 gives 20 intensity-seconds. The peak height was 10. A broader peak of the same height could have twice the area. For comparable measurements of the same peptide, integrated area can serve as a measure of relative abundance (**Figure 20-5**).

![Two traces of height ten, with durations of four and eight seconds](../assets/figures/ch20_fig05_peak_width_v3.png)

**Figure 20-5. Two peaks of equal height can have different areas.** Shaded trapezoid strips show integrated area on aligned time and intensity axes. (a) Five scans at one-second intervals give strip areas 2, 7, 8 and 3, summing to 20 intensity-seconds. (b) The same peak height spread over twice the duration doubles each strip area to 4, 14, 16 and 6, summing to 40 intensity-seconds.

The scale is instrument dependent. Peptide u may produce far more detectable ions per molecule than peptide v. A twofold difference between their areas within one specimen need not mean a twofold difference in their molecule counts.

<iframe src="../assets/animations/ch20-chromatogram-area.html" title="Recovering peak area from five successive ion measurements" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Recovering peak area from five successive ion measurements](../assets/animations/ch20-chromatogram-area.png)

</iframe>

Each pair of adjacent scans bounds one trapezoid. Its area is the mean of the two intensities times the elapsed time. Adding the four areas gives 20 intensity-seconds even though the highest single measurement is 10 intensity units.

### Why a Second Spectrum Helps Identify the Sequence

A survey scan, often called MS1, locates possible **precursor ions**. In **tandem mass spectrometry** (MS/MS), selected ions undergo fragmentation and a further spectrum records the products. Fragments retaining one end of the peptide can form a series. For singly charged members of the same series, the mass difference between consecutive fragments can indicate which residue was added. A series of compatible differences provides more sequence information than an intact mass alone (**Figure 20-6**).

![Three aligned fragments and their corresponding mass differences](../assets/figures/ch20_fig06_fragment_ladder_v3.png)

**Figure 20-6. A series of fragments retains one end of the peptide.** (a) Rectangular residue blocks show N-terminal fragments extending by one C-terminal amino acid at each step (amber highlights the newly added residue). (b) For singly charged ions of the same series, horizontal gaps between consecutive MS/MS peaks reveal the added residue masses mass(R3) and mass(R4). Positions and intensities are illustrative.

A search algorithm compares the fragment evidence with predictions for candidate sequences. The pairing of one spectrum with a candidate is a **peptide-spectrum match**. Several candidates can explain some peaks by chance, particularly in a large database. A high top score is useful only in relation to what incorrect candidates can achieve.

One common calibration compares candidate matches from a target database with matches to deliberately altered **decoy sequences**, such as reversed peptides that do not exist in the organism. Because every accepted decoy match is known to be a chance coincidence, the count of decoys crossing a score threshold acts as a direct estimate of how many false target matches also crossed by chance. In a simplified competition with equal target and decoy search spaces, suppose 1,000 target matches and 10 decoy matches exceed a threshold. Under the assumption that incorrect matches are equally likely to favor either side, about 10 incorrect target matches would be expected. The estimated fraction is 10/1,000 = 1%. Specific estimators may include a small correction. This is an estimate for a collection of accepted matches. A weak match at the threshold and a very strong one need not have the same error probability. Controlling this fraction among spectra does not automatically control it among proteins.

### Which Peptides Receive a Second Measurement?

In data-dependent acquisition an instrument selects precursors for fragmentation using information in a survey scan. Limited time can leave a detectable peptide without an identifying spectrum. Small differences in which other ions emerge at the same time can change the selected set. In data-independent acquisition the instrument samples predefined ranges of precursor m/z. Several precursors can contribute fragments together. Their changing intensities over retention time provide information for assigning the fragments.

<iframe src="../assets/animations/ch20-precursor-windows.html" title="Following a peptide through two acquisition rules" loading="lazy" style="display:block;width:100%;height:436px;margin:1.5em 0 1em;border:0">

![Following a peptide through two acquisition rules](../assets/animations/ch20-precursor-windows.png)

</iframe>

Precursor P remains constant while peptide Q, which lies close to P in m/z, elutes. In this example the instrument selects only two individual precursors per survey. A fixed window still includes P when it loses its place among the top two, while the fragments of P and Q then share a spectrum.

A blank in a protein matrix may therefore originate in peptide production, ion detection, selection for fragmentation, identification, or the rule that combines peptides into a protein. It is worth distinguishing these mechanisms before assigning a number to that blank.

---

## From Ion Signals to a Protein Matrix

The experimental unit eventually compared across patients is usually a specimen. Suppose one patient contributes tumor A and another contributes tumor B. A dozen peptides measured in both tumors still give us only one pair of patients. Which signals can we compare across that pair?

### Comparing the Same Peptide Across Specimens

For peptide j in sample i, consider the model Iᵢⱼ = sᵢ qⱼ Pᵢ. The factor sᵢ captures how much material reached the instrument, qⱼ captures the response of the peptide and Pᵢ is the amount of its parent protein. If sᵢ has been accounted for and qⱼ is stable, dividing two measurements of the same peptide cancels qⱼ. Comparing two different peptides generally does not.

Suppose a peptide gives areas 100 and 200 in tumors A and B. A second peptide from the same protein gives 20 and 40. Their raw signals differ fivefold within a tumor, but both estimate a B-to-A ratio of two. A third peptide with ratio one may be shared with another protein, affected by a modification or simply measured imprecisely. The median of the three log₂ ratios (1, 1, 0) is 1. This summary is resistant to one outlying value, while the disagreement itself deserves investigation.

Different peptides from one tumor help estimate its protein abundance. They do not increase the number of patients. Treating those three ratios as three independent pairs of patients would underestimate the uncertainty of a population comparison.

The peptide with the largest peak area need not show the largest fold change. In **Figure 20-7** the first peptide gains 100 units and the second gains only 20. What happens to that difference when each gain is compared with its starting value?

![Paired areas for two peptides and log ratios for all three](../assets/figures/ch20_fig07_peptide_pairs_v2.png)

**Figure 20-7. Peptide response and protein fold change.** In (a), each line connects measurements of one peptide in tumors A and B. The larger absolute change also starts from a larger area. In (b), the first two peptides agree on a doubling. Only the ratio is known for peptide 3.

### Comparing Samples in a Multiplexed Experiment

In a label-free experiment separate runs can be compared by matching peptide signals across retention time and m/z. Another approach labels peptides from different samples using **tandem mass tags** (TMT). Tags in a set have the same total mass but release distinguishable **reporter ions** upon fragmentation. A labeled peptide from several specimens can therefore contribute to one precursor peak while reporter intensities distinguish the samples.

If the reporters from two tumors have intensities 80 and 320 against a pooled reference of 160, their ratios are 0.5 and 2. On a log₂ scale these become −1 and 1. Subtracting the two log ratios gives 2, corresponding to a fourfold difference. A common reference included in multiple groups of labeled samples helps put measurements from different runs on a comparable scale.

Suppose another peptide contributes an equal intensity of 80 to each of the reporter channels for tumors A and B. The observed ratio becomes 400/160 = 2.5 rather than 320/80 = 4. For a common contribution c, the ratio becomes (320 + c)/(80 + c). Its approach toward one is called **ratio compression** (**Figure 20-8**). Repeating the arithmetic with more decimal places cannot correct contamination by a **coisolated precursor**.

![Observed B-to-A ratio as both channels receive more background signal](../assets/figures/ch20_fig08_interference_v3.png)

**Figure 20-8. Interference draws a reporter ratio toward one.** (a) Stacked reporter intensities compare pure signal (80 versus 320, ratio 4.0) against adding 80 units of co-isolated background to both channels (160 versus 400, compressing the ratio to 2.5). (b) Tracing (320 + c)/(80 + c) across added background c shows the observed ratio shrinking steadily toward the dashed equal-signal line at 1.0.

A common reference also determines which peptide ratios can be calculated. In a lung adenocarcinoma study, each set of ten labels included a channel for the same physical mixture, prepared from nearly all the specimens ([Gillette et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.06.013)). Suppose a peptide produces a signal in a tumor but no usable signal in that reference channel. The tumor signal can be real while its ratio to the reference is undefined. A reference pool that omits an entire tumor class could make peptides specific to that class especially hard to compare across runs.

### What a Heat Map Contains

In a typical protein matrix, rows are proteins or protein groups and columns are specimens. A heat map assigns a color to each numerical value. Centering subtracts each protein's mean across tumors so positive values appear above average and negative values below average while preserving each protein's original spread. Standardizing further divides each centered row by its standard deviation, converting colors into units of standard deviations. As a result, a noisy protein with modest biological variation acquires the same color range as a protein varying over orders of magnitude.

The number of rows often exceeds the number of tumors. Even if two proteins carry almost the same information, both can influence a distance. A metabolic pathway with many correlated proteins can dominate a partition. Choosing features and scaling them are part of the biological definition of similarity.

---

## What a Blank Can Tell Us

Six tumors have measured values for two proteins. A seventh has only one value. **Table 20-1** contains simulated abundances on a common transformed scale. Zero is a valid measurement on this scale. The question mark identifies an unmeasured value (**Figure 20-9**).

**Table 20-1. Two protein measurements locate each complete tumor in a plane.**

| Tumor | Protein X | Protein Y |
|---|---:|---:|
| A | 0 | 0 |
| B | 0 | 2 |
| C | 2 | 2 |
| D | 8 | 8 |
| E | 10 | 8 |
| F | 10 | 10 |
| U | 0.4 | ? |

![Heat map of X and Y with a missing cell for U, beside the corresponding scatterplot](../assets/figures/ch20_fig09_blank_coordinate_v3.png)

**Figure 20-9. A missing value leaves one coordinate free.** (a) Color intensity encodes the abundances in Table 20-1 on a 0 to 10 scale; low measured entries (0 and 0.4) are labeled directly while a hatched dashed cell with a question mark distinguishes the unmeasured Y of U from zero. (b) In the two-protein plane, every point along the dashed line X = 0.4 agrees with the measured coordinate of U.

Suppose the blank arose because the instrument failed during an unrelated interruption. Now suppose that Y usually goes undetected when its abundance is low. The observed table could be identical. Our beliefs about the missing value would differ.

### Three Assumptions About Missing Measurements

Before choosing how to fill a blank, an analyst has to ask why the measurement disappeared: did the instrument pause at random, did a recorded experimental batch affect detection, or did the protein fall below the instrument's sensitivity limit? To formalize these three cases, let M equal 1 when Y is missing and 0 when it is measured. Writing the probability of M = 1 conditional on X and Y forces us to specify what determines observability.

If Pr(M = 1 | X, Y) = p is constant across all values of X and Y, the measurement is **missing completely at random**. An interruption unrelated to specimen order could approximate this situation. Within a recorded batch, if Pr(M = 1 | X, Y) = Pr(M = 1 | X), it is **missing at random** given those observations. Comparing tumors with similar X in the same batch can then provide relevant evidence.

If Pr(M = 1 | X, Y) still depends on Y itself after those adjustments, the value is **missing not at random**. An instrument that often misses low signals provides a plausible example. Among tumors with X close to 0.4, those with measured Y could have unusually high Y. Their average would overestimate a typical missing value. Observations alone rarely settle this distinction. Different mechanisms can occur in the same mass spectrometry dataset ([Lazar et al. 2016, Journal of Proteome Research](https://doi.org/10.1021/acs.jproteome.5b00981)).

### Estimating a Missing Value From Neighbors

**Imputation** replaces an unobserved entry with an estimate. Filling U with the mean of all observed Y values gives 30/6 = 5. That uses no information about X. It places U midway between two regions where most of the measurements occur.

The **k-nearest neighbors** (kNN) method instead identifies a small set of comparable observations. For U, only X is available to measure similarity. The absolute differences from A through F are 0.4, 0.4, 1.6, 7.6, 9.6 and 9.6. With two neighbors and equal weights the estimate is (0 + 2)/2 = 1. With three it is (0 + 2 + 2)/3 = 4/3. The letter k counts donors. It says nothing about how many subtypes exist (**Figure 20-10**).

![Distance from U along X and observed Y for six candidate donors](../assets/figures/ch20_fig10_donors_v2.png)

**Figure 20-10. The closest donors can disagree on Y.** Read each row across from the distance to U in (a) to the measured Y in (b). The two nearest donors (blue) tie on X but differ by two units on Y. C (gold) joins them in the three-neighbor estimate. Neither estimate uses D, E or F (light blue).

With more proteins we might average squared differences over the coordinates measured in both samples and then take a square root. Dividing by the number of overlapping measurements makes distances less sensitive to the number available. A small distance based on a single shared protein remains less persuasive than a similarly small distance based on hundreds. Requiring sufficient overlap protects against accidental matches.

<iframe src="../assets/animations/ch20-donor-radius.html" title="Expanding the search for donors around tumor U" loading="lazy" style="display:block;width:100%;height:436px;margin:1.5em 0 1em;border:0">

![Expanding the search for donors around tumor U](../assets/animations/ch20-donor-radius.png)

</iframe>

A and B enter the search together because they have the same X. The estimated Y jumps from 1 to 4/3 when C enters, and the mean stays fixed between arrivals even as the search widens.

In **Table 20-1** the neighbors are tumors. One can instead compare proteins across the tumors in which both were measured, then use neighboring proteins within a specimen to estimate its missing entry. The orientation of the input matrix matters. Earlier work on gene expression used similarity among genes for this purpose ([Troyanskaya et al. 2001, Bioinformatics](https://doi.org/10.1093/bioinformatics/17.6.520)).

---

## How k-Means Finds Groups Without Labels

Set U aside for a moment. Imagine drawing each of the six complete tumors in a plane with coordinates X and Y. The distance from A to B is 2. The distance from A to D is √(8² + 8²) ≈ 11.31. How can these local comparisons define a partition of all six tumors?

### A Distance Is a Choice of Units

The **Euclidean distance** between two tumors is the square root of the sum of squared differences across proteins. In two dimensions this is the hypotenuse of a right triangle. The horizontal leg measures the difference in X and the vertical leg measures the difference in Y. Additional proteins add additional squared terms.

Multiplying all X measurements by ten increases the contribution of X to squared distance by a factor of 100. For A and D, the squared distance changes from 8² + 8² = 128 to 80² + 8² = 6,464. This could happen through a change in units alone. Standardizing each protein can remove such arbitrary unit effects, but it also gives a noisy protein with little variation a chance to contribute as much as a precise one. The scientific question determines whether magnitude, relative variation or similarity of shape should dominate (**Figure 20-11**).

![A right triangle for tumors A and D beside the contribution of X to squared distance](../assets/figures/ch20_fig11_units_v2.png)

**Figure 20-11. Changing units changes the weight of a protein.** In (a), the legs have equal length. In (b), multiplying X by ten leaves Y unchanged and raises the share of squared distance due to X from one half to nearly all of it.

**Unsupervised clustering** seeks groups using a chosen definition of similarity without supplying the desired labels. A tumor's eventual response to a drug can remain hidden during clustering. The resulting groups may reflect treatment biology, tissue composition or the instrument used to measure them. No external outcome has told the algorithm which difference matters.

### Why the Center Is a Mean

**k-means clustering** partitions observations into k groups and represents each group by a center called a **centroid**. Its objective is the **within-cluster sum of squares**, often written WCSS. For each tumor, square its distance to its assigned center. Add those squared distances over all tumors. A good solution for a specified k makes this sum small.

Why does the arithmetic mean minimize this sum of squared distances? Because squaring penalizes large misses much more heavily than small ones, shifting a center away from the group's balance point lengthens the farthest distances faster than it shortens the nearest ones; the arithmetic mean sits at the lowest bottom of the resulting quadratic bowl. To see this algebraically for one coordinate of n tumors, let m denote the mean and c a proposed center. Write each difference xᵢ − c as (xᵢ − m) + (m − c). Squaring gives two squared terms and a cross term. Summing the cross terms gives zero because the deviations xᵢ − m sum to zero. Consequently

Σᵢ(xᵢ − c)² = Σᵢ(xᵢ − m)² + n(m − c)².

The first term stays fixed as c moves. The second is smallest at c = m. Repeating the reasoning for every coordinate yields the vector of means. For A, B and C, the minimum along X occurs at 2/3 and the minimum along Y at 4/3 (**Figure 20-12**).

![Squared deviations from a candidate center along X and Y](../assets/figures/ch20_fig12_loss_surface_v3.png)

**Figure 20-12. Each coordinate has its own minimum.** (a) Concentric contours show the two-dimensional within-cluster sum of squares for tumors A, B and C, reaching its unique minimum of 5.33 at the mean center (2/3, 4/3). (b) One-dimensional slices along X (solid, minimum at 2/3) and Y (dashed, minimum at 4/3) separate the total loss into independent quadratic bowls whose minima locate the centroid.

A different loss would imply a different center. For example, in one dimension a median minimizes the sum of absolute deviations.

### Following Two Iterations

Start with k = 2 and choose A and B as centers. Both have X = 0. A remains alone because all five other tumors lie closer to B. The new centers are (0, 0) and (6, 6), since the five tumors in the second group sum to 30 on each coordinate.

Now B is 2 units from the first center and √52 from the second. C is √8 from the first and √32 from the second. Both move to the first group. D, E and F remain together. Recomputing the centers gives (2/3, 4/3) and (28/3, 26/3). A further assignment step leaves all memberships unchanged.

For the first group the squared distances are 20/9, 8/9 and 20/9. Their sum is 16/3. The second group contributes the same amount, giving WCSS = 32/3. One center at (5, 5) would give WCSS = 204. The separation is large in these simulated data.

With centers fixed, assigning each tumor to its closest center cannot increase the objective. With assignments fixed, replacing each center with its mean cannot increase it either. These two facts explain why alternating the operations produces a sequence of nonincreasing losses. Different initial centers can lead to different final partitions. Repeated starts address this dependence on initialization.

<iframe src="../assets/animations/ch20-moving-centroids.html" title="Two iterations of k-means on six tumor specimens" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Two iterations of k-means on six tumor specimens](../assets/animations/ch20-moving-centroids.png)

</iframe>

The six tumor measurements stay fixed. During reassignment the connecting lines change partners. During the update the centers move to the means of their assigned tumors. Either step can lower the within-cluster sum of squares.

### Estimating a Missing Value From a Cluster

Return to U. Compare its X value of 0.4 with the fitted centers using the observed coordinate alone. The first center is about 0.27 away and the second about 8.93 away. The midpoint between the two X coordinates is 5. Values below 5 select the first group and values above 5 select the second. Assign U to the first group and use that group's mean Y of 4/3 as its estimate. This is a simple **centroid imputation** rule with the centers estimated on complete cases (**Figure 20-13**).

![Two constant predicted Y levels separated by a boundary at X of five](../assets/figures/ch20_fig13_centroid_choice_v3.png)

**Figure 20-13. A cluster supplies a prediction for an incomplete tumor.** (a) Shaded half-planes separate the six complete tumors (A, B, C versus D, E, F) at the X midpoint of 5, assigning each side its centroid Y level (1.33 or 8.67) and placing U at X = 0.4 inside Cluster 1. (b) Direct bar comparison contrasts three imputation rules for U: the all-tumor mean (5.00), the centroid or three-neighbor rule (1.33) and the two-neighbor rule (1.00). None of these values is an observed measurement of Y.

The estimate equals the three-neighbor result here because the three donors happen to be exactly the members of one cluster. The rules can disagree. The two-neighbor estimate was 1, even though we used two clusters. A nearest-neighbor procedure chooses donors separately for each incomplete observation. A centroid procedure shares a group estimate among all observations assigned to that group.

A more ambitious model estimates the groups and the missing entries together. Define loss by summing squared errors only over observed coordinates. With assignments fixed, each coordinate of a center is the mean of its observed entries in that cluster. With centers fixed, compare a tumor to all centers on the coordinates it actually has. If no member of a cluster has a measured Y, the data cannot locate its Y center.

An alternative iterative strategy fills the missing entries with current fitted values, optimizes a complete-data k-means problem and updates the replacements. At the previous fit the added errors on the filled entries are zero. Elsewhere they are nonnegative. Decreasing this augmented loss therefore cannot increase the observed-entry loss from its previous value. This is the reasoning behind k-POD ([Chi et al. 2016, The American Statistician](https://doi.org/10.1080/00031305.2015.1086685)). The intermediate replacements are predictions. Treating them as new independent measurements would exaggerate precision.

---

## How Many Clusters Can the Measurements Support?

Increasing k lets more centers follow the observed points. With one center per tumor the within-cluster sum of squares is zero. With only six tumors we can enumerate every partition and find the minimum for each k. Even a featureless cloud would show improvement. Selecting k therefore requires an additional criterion (**Figure 20-14**).

![Minimum within-cluster sum of squares for every partition size from one to six](../assets/figures/ch20_fig14_within_cluster_v2.png)

**Figure 20-14. More centers reduce the minimum achievable error.** Panel (a) shows the full decrease. Panel (b) expands the vertical scale for two through six centers. Each point is the lowest cost among all ways to partition the six tumors into that many nonempty groups.

### The Silhouette of One Tumor

Intuitively, a tumor is well clustered when it sits tightly next to its own group members and far away from every competing group. For a tumor i, let aᵢ be its mean distance to the other members of its group, and let bᵢ be the smallest of its mean distances to each competing group. The **silhouette coefficient** turns that gap bᵢ − aᵢ into a dimensionless score between −1 and +1 by dividing by the larger of the two distances.

sᵢ = (bᵢ − aᵢ) / max(aᵢ, bᵢ).

B lies two units from both A and C, so a = 2. Its distances to D, E and F are 10, √136 and √164. Their mean is about 11.49. The silhouette is (11.49 − 2)/11.49 ≈ 0.83. This calculation uses distances between observations, even though k-means was fitted by minimizing squared distances to centers.

When a is small relative to b, the coefficient approaches 1. When a and b are alike, it approaches zero. A negative value indicates that a competing group is closer on average. A singleton has no other member, so the conventional score is zero. If both distances are zero the score is also defined as zero. A mean across tumors can conceal a small poorly separated group. Viewing scores by group preserves that information ([Rousseeuw 1987, Journal of Computational and Applied Mathematics](https://doi.org/10.1016/0377-0427%2887%2990125-7)).

**Figure 20-15** shows why the choice of distance matters. The distance from B to the center of D, E and F is about 11.47. The silhouette uses the mean of the three individual distances, 11.49. The two numbers are close here, but they can differ substantially when the other group is more dispersed.

![Five segments from B and the distances grouped by cluster](../assets/figures/ch20_fig15_silhouette_v2.png)

**Figure 20-15. Five distances determine the silhouette of B.** In (a), each segment starts at B. In (b), dashed marks locate the two group means. A and C are equally far from B, whereas the three distances to the other group vary.

### A Probability Model for Clusters

A hard assignment gives each tumor one label, hiding whether a specimen sits safely inside a cluster or straddles the boundary between two. A **Gaussian mixture model** instead preserves that uncertainty by giving each group a center, a spread and a population fraction, so each tumor receives soft membership probabilities derived from the relative heights of the overlapping group densities. For one protein a normal density is highest near its mean and decreases as the squared distance from the mean grows. A larger standard deviation spreads probability over a wider interval, lowering the peak. In several dimensions a covariance matrix also describes which proteins tend to vary together.

For a measurement vector x, write gⱼ(x) for its density under group j and πⱼ for the fraction of tumors in that group. All πⱼ are nonnegative and sum to one. The mixture density is the sum of πⱼgⱼ(x) over groups. The conditional probability of membership in group j is πⱼgⱼ(x) divided by that sum. For example, take a single standardized coordinate with group means of −1 and 1, equal fractions and a common standard deviation of 1. At zero the two weighted densities are equal, so each group has probability 1/2 (**Figure 20-16**).

![Weighted normal densities aligned with the probability of membership in the first group](../assets/figures/ch20_fig16_membership_v2.png)

**Figure 20-16. Density and membership answer different questions.** In (a), two equally frequent groups have the same variance. Their weighted densities add to the black curve. In (b), the first group’s share of that total falls as abundance increases. Both groups are equally probable at the midpoint.

If all groups have equal fractions and the same spherical variance σ², the log density for a given group is a constant minus the squared distance to its center divided by 2σ². The closest center gives the most probable group under those assumptions. A mixture fit still sums over possible groups when evaluating the observed data. Ordinary k-means commits to a single group in its loss. A k-means sum of squares alone is insufficient to specify a mixture likelihood.

### Deriving the Penalty in BIC

Adding another Gaussian component gives the model extra flexibility to track the sample, so the maximized log likelihood never decreases and can rise even when the data contain only noise. Model selection therefore treats cluster choice as a tug-of-war between better fit and an explicit complexity fee for every extra parameter. For n independent tumors, multiplying their mixture densities and taking the logarithm gives a sum of log densities. Denote the maximized sum by ℓ and the number of independently estimated parameters by d. One common convention defines the **Bayesian information criterion** (BIC) as

BIC = −2ℓ + d log n.

Here log denotes the natural logarithm. Smaller values are preferred under this convention. A more flexible model can raise ℓ, but each additional parameter costs log n. Some software reports the negative of this expression and prefers larger values. Reading the definition prevents a reversal of the ranking.

Where does the logarithm of sample size come from? For a regular model, more independent observations usually narrow the range of plausible values for one well-estimated parameter in proportion to 1/√n. Averaging likelihood over parameter values therefore discounts a narrow peak compared with a broad one of the same height. In d dimensions the volume near the peak scales approximately as n raised to −d/2. Taking logs and multiplying by −2 gives the penalty d log n, up to terms that do not grow with n ([Schwarz 1978, The Annals of Statistics](https://doi.org/10.1214/aos/1176344136)).

Consider two proteins and k spherical Gaussian components with one common unknown variance. There are 2k mean coordinates, k − 1 free fractions and one variance. Thus d = 3k. For a separate simulated cohort of 100 tumors, suppose the two-group fit has ℓ = −310 and the three-group fit has ℓ = −300. Their BIC values are 620 + 6 log 100 ≈ 647.63 and 600 + 9 log 100 ≈ 641.45. The extra penalty is 3 log 100 ≈ 13.82. The third component wins when the gain in ℓ exceeds half that amount, about 6.91. If the new fit had reached only −305, its BIC would be about 651.45 and the conclusion would reverse (**Figure 20-17**).

![Difference in BIC between three and two components against log likelihood gain](../assets/figures/ch20_fig17_bic_threshold_v3.png)

**Figure 20-17. A third component must improve the fit enough to offset its cost.** (a) Diverging component bars at n = 100 contrast the fit improvement (−2Δℓ) against the fixed three-parameter complexity penalty (+13.82): a gain of 5 yields a net BIC increase of +3.82 (favoring two groups), whereas a gain of 10 yields −6.18 (favoring three groups). (b) Shaded decision regions along the crossover line show two groups preferred above zero and three preferred below zero beyond the tie at Δℓ = 6.91.

A component with zero weight or two coincident components can violate the regularity assumptions behind this derivation. Very flexible mixtures can also concentrate around individual observations. Covariance restrictions, sensitivity to starting values and agreement in independent specimens matter when using BIC for mixture selection. Comparing values across different sets of observed proteins or different imputed datasets can confound a change of data with a change of model.

---

## What Proteogenomic Studies Actually Compared

A molecular subtype claim involves at least two decisions. One determines which numbers enter the data matrix. A second determines how the tumors are grouped. The two decisions can involve similar names and different mathematical operations.

### From Missing Features to Molecular Subtypes

In the Clinical Proteomic Tumor Analysis Consortium (CPTAC) lung adenocarcinoma study, investigators limited missingness for integrated clustering and estimated the remaining missing values using five nearest neighbors before matrix factorization ([Gillette et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.06.013)). Five referred to the neighbors in the imputation procedure. It did not specify a number of tumor subtypes.

A study of pediatric brain tumors selected 3,000 variable features across 218 specimens for proteomic clustering. The investigators used repeated k-means partitions with candidate cluster counts from 2 to 10 and 500 repetitions in a consensus analysis ([Petralia et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.044)). Here k governed the partition. The breast cancer analysis taken up in Chapter 24 took yet another approach, retaining features measured across all tumors for the integrated factorization ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)).

The lung study used different inclusion rules for different questions. In its general dataset filter, a feature had to be present in at least 30% of samples, along with other assay-specific requirements. For integrated clustering, at most 30% of the values for a feature could be missing across tumors. Imagine a feature measured in 40 of 100 tumors. It passes the first **coverage** requirement and fails the second. The clustering analysis would discard the feature before the five-neighbor imputation step (**Figure 20-18**).

![Acceptable ranges for measured coverage in two analyses](../assets/figures/ch20_fig18_coverage_v3.png)

**Figure 20-18. The same percentage applies to different events.** (a) An example feature measured in 40 of 100 tumors is 40% measured and 60% missing. (b) On the aligned measured-percentage scale, the same 40% feature falls inside the shaded passing band of the general coverage rule (at least 30% measured) yet inside the excluded band of the integrated clustering rule (at most 30% missing, or at least 70% measured).

### Testing Whether the Groups Depend on Imputation

Because the true value behind a real blank is unknown, a practical test temporarily hides known measurements, asks the imputation rule to predict them from the rest of the matrix and measures how close the predictions land to the held-out truth. For observed values y and predictions ŷ, the **root mean squared error** is the square root of the mean of (y − ŷ)² over hidden entries. Squaring makes large misses costly. The square root returns the result to the original protein measurement scale.

Hide Y for one tumor at a time in the six complete columns of the simulated matrix. For A, the two closest remaining X values belong to B and C. Both predict Y = 2, whereas the five remaining tumors average 6. The measured value is zero. Across all six trials, the root mean squared errors are 1.41 for two neighbors and 4.54 for the five-tumor mean (**Figure 20-19**).

![Held-out Y values and predictions from two neighbors or all five remaining tumors](../assets/figures/ch20_fig19_holdout_v2.png)

**Figure 20-19. Predictions can be tested where Y is known.** Each pair of lines holds out one measured Y from Table 20-1. The two lines begin at the same observed value and end at the two-neighbor prediction (upper) and the five-tumor mean (lower). Shorter lines indicate smaller errors. This test covers measured entries only.

Randomly hiding abundant proteins primarily tests prediction for proteins that were detectable. If the actual blanks occur at low abundance, this experiment can be optimistic. Hiding values preferentially near the detection boundary tests a different assumption. Evaluating a new cohort also requires estimating centers and preprocessing parameters from the discovery cohort alone.

A different check asks whether changing the imputation method moves tumors between clusters. Fit the partition again under each rule and compare which pairs of tumors stay together.

Suppose U is assigned to a group from X and receives the group's mean Y. A later analysis declares the group homogeneous in Y. Part of that homogeneity was imposed when the blank was filled. A stronger argument would show the separation in measured Y values among independent tumors. The same concern returns when a phosphorylated peptide disappears after treatment. Before calling that loss a regulatory response, we need to know which molecules the experiment selected and how much of the parent protein was present.
