# Chapter 32. Inferring Kinase Activity From Phosphoproteomics

After treatment with an inhibitor, the phosphopeptide signal at site S1 falls by half. Its **parent protein** also falls by half. The signal at site S2 falls by only a third, yet its parent protein stays constant. Which observation gives stronger evidence that regulation of phosphorylation has changed?

A **phosphosite** is an amino acid residue to which a phosphate group can attach. The mass spectrometer measures ions from peptides. Inferring the activity of a kinase from those ions requires two kinds of evidence. Several sites may change together because they share an enzyme. A set of changes may also reveal how a perturbation traveled through a signaling network.

---

## What a Phosphoproteomics Experiment Measures

Two molecules of the same protein can carry different chemical modifications. A cell can change the activity, binding partners or location of a protein by modifying a small fraction of its molecules. In a global protein survey, peptides common to those molecules may give almost identical signals before and after stimulation.

### The Protein, the Peptide, and the Site

**Phosphorylation** attaches a phosphate group to a molecule. In many human signaling studies the focus is on the hydroxyl groups of serine, threonine and tyrosine residues. A kinase can transfer the terminal phosphate of adenosine triphosphate (ATP) to such a group. The extra negative charge can alter local interactions or create a binding site recognized by a second protein. A phosphatase can remove the modification. These reversible changes can occur before the cell has synthesized appreciable amounts of new protein.

The **phosphoproteome** consists of phosphorylated protein forms present under specified conditions. **Phosphoproteomics** examines many such modifications together. A single protein can contribute several rows to a site-level dataset. A row may identify the protein, the amino acid, its position in a particular sequence and the evidence for phosphorylation at that position. Columns can represent specimens, treatments or sampling times.

Suppose protein P contains two sites. After stimulation the signal for one increases fourfold while the other falls fourfold. Their log₂ changes are +2 and −2. Averaging them produces zero. An unchanged average has concealed two strong responses on the same protein. The position and direction of each change matter if we want to know which enzyme acted (**Figure 32-1**).

![Two sites on protein P move in opposite directions](../assets/figures/ch32_fig01_site_pairs_v2.png)

**Figure 32-1. A mean of zero can hide two responses.** Both sites start at their own control level. After stimulation one signal quadruples and the other falls to a quarter. The dashed line follows the mean on the log scale.

### Why a Separate Enrichment Experiment Is Necessary

Imagine 10,000 copies of a protein. At a particular position only 100 carry phosphate. Digestion can yield one modified peptide for every 99 unmodified copies of the same sequence. The digest also contains peptides from other parts of the protein and from thousands of other proteins. A survey that identifies the parent protein easily may scarcely sample the modified form.

**Phosphopeptide enrichment** selectively retains peptides carrying phosphate from a complex digest. One approach uses immobilized metal ion affinity chromatography (IMAC). Positively charged metal ions held on a support can interact with phosphate groups. A second approach exploits binding to a metal oxide such as titanium dioxide. Peptides differ in their affinities. Some unmodified acidic peptides can also bind, and different modified sequences can be recovered with different efficiencies ([Baker 2013, Methods in Molecular Biology](https://doi.org/10.1007/978-1-62703-613-9_18), [Montoya et al. 2011, Methods](https://doi.org/10.1016/j.ymeth.2011.02.004)).

In a simplified example suppose 80 of the 100 modified peptides and 99 of the 9,900 unmodified peptides are recovered. The fraction modified in the selected material rises from 1% to 80/179 ≈ 45%. The sample has lost 20 modified molecules even as their representation has risen sharply. Recovery counts the fraction of desired molecules retained. Selectivity describes preferential retention. The composition measured after selection cannot be read directly as the composition of the cell (**Figure 32-2**).

![Composition of the enriched fraction as more unmodified peptides coelute](../assets/figures/ch32_fig02_capture_v2.png)

**Figure 32-2. Carryover of unmodified peptides changes the composition of an enriched sample.** The calculation holds the recovery of modified peptides at 80 out of 100. (a) Even a small fraction of the 9,900 unmodified copies can dominate the eluate. The horizontal axis uses the logarithm of one plus the count. (b) A linear scale near the origin shows how 99 unmodified copies bring the modified fraction below half.

### Two Measurements From the Same Tissue

One portion of a digest can support a global survey, while another supplies material for phosphopeptide enrichment. In the Clinical Proteomic Tumor Analysis Consortium (CPTAC) breast cancer study, investigators used iron-based IMAC for the phosphopeptide measurements and collected separate measurements of protein abundance ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). Matching the observations requires both a specimen identifier and a mapping from a modified peptide to its parent protein.

Imagine a heat map of proteins and a second heat map with the same columns and many more rows of phosphosites. A tumor rich in immune cells might show strong signals for both an immune protein and several phosphorylated peptides from that protein. A kinase active in immune cells is one possible explanation. Having more of that protein in the specimen is another. The two heat maps allow the second explanation to be examined.

A blank after enrichment can occur when the protein is rare, the modified fraction is small, recovery is poor, or fragment evidence is inconclusive. Each mechanism can remove a site from a substrate set. Comparing kinase scores across specimens without considering which sites contributed can compare different pieces of the signaling system.

### Locating a Phosphate Within a Peptide

A single phosphorylation adds about 79.966 daltons to the neutral mass of a peptide. At charge two the expected shift in m/z is about 39.983. Two peptides with the same sequence and one phosphate each can therefore have identical precursor masses even if the phosphate occupies a different residue in each.

Consider the hypothetical sequence A–S–G–T–K, with candidate sites at S and T. A fragment containing A–S–G includes S but excludes T. A retained phosphate on that fragment supports S. A fragment containing both S and T is much less useful for distinguishing their positions. Comparing observed fragments with the alternatives is the basis of **site localization**. A peptide can have convincing sequence evidence and weak localization evidence (**Figure 32-3**).

![Phosphate retention by fragments beginning at the first residue](../assets/figures/ch32_fig03_prefix_mass_v2.png)

**Figure 32-3. Only two N-terminal fragments distinguish the assignments.** Each point represents a fragment starting at A, or the full sequence at K. The mass increment assumes that the phosphate stays on its residue. Only A–S and A–S–G distinguish modification at S from modification at T.

An influential study followed phosphorylation after epidermal growth factor stimulation in HeLa cells and detected 6,600 sites on 2,244 proteins ([Olsen et al. 2006, Cell](https://doi.org/10.1016/j.cell.2006.09.026)). Distinguishing sites made it possible to ask whether residues on one protein changed at different times. A protein-level summary could not preserve that sequence of events.

<iframe src="../assets/animations/ch32-phosphate-position.html" title="Localizing a phosphate with a peptide fragment" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Localizing a phosphate with a peptide fragment](../assets/animations/ch32-phosphate-position.png)

</iframe>

A cut between G and T separates the two candidate sites. If the A–S–G fragment retains a phosphate, its extra mass supports modification at S. The intact precursor has the same mass under both assignments.

---

## What the Mass Spectrometer Measures

For a well-localized site in a consistently measured peptide, a simple model of intensity is I = c × P × f. Here P is total protein abundance, f is the fraction of molecules carrying the modification, and c collects factors such as ionization efficiency. If c stays constant, the log₂ ratio of phosphopeptide intensities equals the log₂ protein ratio plus the log₂ ratio of modified fractions. Subtraction on a log scale removes a multiplicative abundance effect.

In **Table 32-1** the first site's adjusted change is zero. The second site's adjusted change is log₂(2/3), approximately −0.585. This estimates a relative change in modification under the model. Absolute occupancy still requires a measurement that relates modified and unmodified molecules (**Figure 32-4**).

![Paired log changes for two sites relative to the line of equal change](../assets/figures/ch32_fig04_adjustment_v2.png)

**Figure 32-4. The distance below the diagonal measures the additional loss at S2.** The diagonal marks equal fold changes in protein and peptide. S1 lies on it. The vertical gap at S2 measures the log₂ change in occupancy under constant recovery and response.

**Table 32-1. Parent protein abundance changes the interpretation of two simulated phosphopeptides.**

| Site | Phosphopeptide signal ratio | Protein ratio | Adjusted log₂ change |
|---|---:|---:|---:|
| S1 | 0.50 | 0.50 | 0.000 |
| S2 | 0.67 (rounded) | 1.00 | −0.585 |

A peptide with two candidate serines can carry an accurately measured phosphate whose position remains uncertain. Mapping that peptide to both serines as independent observations doubles the apparent evidence. Check the site localization, protein isoform and residue numbering before matching sites to a kinase database. Missing protein measurements also need a separate flag. Subtracting zero silently assumes a constant protein.

### What Can Be Learned About Occupancy?

**Site occupancy** is the fraction of copies of a protein bearing a specified modification at a particular site. Under the multiplicative intensity model, if the total protein amount is unchanged, a doubling of signal could mean a change from 5% to 10% or from 40% to 80%. The ratio identifies the same relative change in both cases. It does not identify the starting fraction.

Let r be the treated-to-control ratio of measured phosphopeptide intensities and g the corresponding ratio of measured protein abundance. Dividing r by g leaves the ratio of occupancies if the relative recovery and instrument response remain constant across conditions. The second row of **Table 32-1** gives r/g ≈ 2/3. If initial occupancy was 60%, the inferred final occupancy is 40%, a fall of 20 percentage points. An initial occupancy of 15% instead implies a final value of 10%, a fall of five percentage points (**Figure 32-5**).

![Two possible starting occupancies for site S2](../assets/figures/ch32_fig05_occupancy_v2.png)

**Figure 32-5. One relative change allows many absolute losses.** Each point on the solid line represents a possible starting and ending occupancy for S2. The two marked gaps below the diagonal show losses of five and twenty percentage points.

In principle the modified and unmodified forms contain complementary information. If their measured intensities are I₁ and I₀ and the **response factor** of each form is q₁ or q₀, estimated molecule counts are proportional to I₁/q₁ and I₀/q₀. Dividing the first corrected count by the sum of both gives a fraction if these are the only forms present. The raw ratio I₁/(I₁ + I₀) silently assumes equal response and comparable recovery. Enrichment is deliberately designed to violate the latter assumption.

<iframe src="../assets/animations/ch32-site-occupancy.html" title="Separating protein abundance from phosphorylation occupancy" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Separating protein abundance from phosphorylation occupancy](../assets/animations/ch32-site-occupancy.png)

</iframe>

Both sites start at 60% occupancy in this illustration. At S1 the number of phosphorylated molecules falls in proportion to the protein count. At S2 the same protein count now carries fewer phosphates. The measured ratios alone cannot tell us whether either site began at 60%.

Subtracting the parent protein log ratio also relies on a causal assumption: that total protein abundance acts as an upstream confounder of the phosphopeptide signal rather than a downstream consequence of the modification. If loss of phosphorylation at S1 instead destabilizes the protein and triggers degradation, total protein abundance becomes a mediator along the causal path. Both phosphopeptide signal and parent protein abundance drop to 0.50, making the adjusted log₂ change 0.000 and erasing a genuine phosphorylation event.

Site-resolved protein turnover profiling across 29,237 human post-translational modification sites showed that 20.6% (4,036 sites) are associated with differential protein half-life, capturing stability-linked sites such as *LATS1* S464 and *GRB10* S428 alongside the *UNG* FBXW7 **phosphodegron**—a phosphorylation-activated sequence motif that recruits an E3 ubiquitin ligase to mark a protein for degradation ([Zecha et al. 2022, Nature Communications](https://doi.org/10.1038/s41467-021-27639-0); [Zhang et al. 2025, Nature Reviews Molecular Cell Biology](https://doi.org/10.1038/s41580-025-00870-z)). Whether to adjust for parent protein abundance is therefore a mechanism-specific decision rather than a blanket default; in a CPTAC tumor benchmark, applying global protein-abundance adjustment lowered kinase activity inference AUROC from 0.662 to 0.645 ([Müller-Dott et al. 2025, Nature Communications](https://doi.org/10.1038/s41467-025-59779-y)).

### Estimating the Contrast

In a paired experiment, calculate a treated-minus-control log intensity difference within each biological replicate. A mean difference of −1 on the log₂ scale corresponds to a geometric mean treated-to-control ratio of 2⁻¹ = 0.5. The standard error of that mean depends on variation between independent pairs. Technical injections help characterize instrument variation but cannot supply extra biological pairs.

### How Subtraction Changes Uncertainty

Write L for a measured log phosphopeptide change and G for the log change of its parent protein. The adjusted change is L − G. Subtracting an estimated protein change removes a source of biological variation but can add measurement noise. Squaring the centered difference gives two variance terms and a cross term.

Var(L − G) = Var(L) + Var(G) − 2 Cov(L, G).

The **covariance** is the average product of two variables' deviations from their respective means. It is positive if large deviations in one tend to accompany large deviations in the same direction in the other. Suppose L and G have standard deviations 0.3 and 0.2 and covariance 0.03. The adjusted variance is 0.09 + 0.04 − 0.06 = 0.07. Ignoring the pairing would give 0.13. The two estimates have equal variance when 2 Cov(L, G) = Var(G), here at a covariance of 0.02. If the measures were independent, adjustment would raise the variance above 0.09. Whether adjustment improves precision depends on which sources of noise the measurements share (**Figure 32-6**).

![Variance of the adjusted log change across the possible covariances](../assets/figures/ch32_fig06_covariance_v2.png)

**Figure 32-6. Shared measurement error can improve precision after subtraction.** The dashed line marks the variance of the unadjusted measurement. Above a covariance of 0.02, the adjusted estimate has smaller variance. The two marked comparisons use the same standard deviations.

Subtraction also makes a choice about the size of the adjustment. Suppose a plot across specimens puts log protein abundance on the horizontal axis and log phosphopeptide intensity on the vertical axis. Subtracting the first measurement from the second assumes a slope of one. Fitting a line instead lets the data determine the slope. With a fitted slope of 0.6, a one-unit increase in protein predicts a 0.6-unit increase in site intensity. A residual measures the departure from that prediction. It need not equal a change in log occupancy. A comparison of these approaches must also use the same sites, since a missing protein measurement can remove a site from the adjusted analysis ([Müller-Dott et al. 2025, Nature Communications](https://doi.org/10.1038/s41467-025-59779-y)).

### Two Enzymes Determine One Occupancy

A kinase transfers a phosphate group to a substrate. A phosphatase removes it. Let f be the fraction of substrate molecules carrying the phosphate. Only the remaining fraction 1 − f can accept it at this site. In a simple model the rate of addition is a(1 − f) and the rate of removal is bf. The positive constants a and b describe effective rates under the conditions of the experiment.

At steady state these rates are equal, and their common value is the **phosphorylation turnover**. Rearranging a(1 − f) = bf gives f = a/(a + b). With a = b = 1, half of the molecules carry phosphate. Doubling a raises occupancy to 2/3. Halving b instead gives exactly the same result (**Figure 32-7**). Even a perfectly measured occupancy cannot distinguish these explanations. If many substrates of one kinase move together, an explanation involving their common regulator becomes more plausible.

![Balance of phosphate addition and removal under two rate changes](../assets/figures/ch32_fig07_equilibrium_v2.png)

**Figure 32-7. Two steady states have the same occupancy but different turnover.** At each intersection, phosphate addition balances removal. (a) Doubling the addition constant gives twice the turnover of (b) halving the removal constant. The horizontal position of the intersection stays fixed.

In this model the deviation from steady state shrinks by a factor of exp[−(a + b)t] over time t. The two sums of rate constants are 3 and 1.5 per unit time.

<iframe src="../assets/animations/ch32-turnover.html" title="Two rates of approach to the same occupancy" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Two rates of approach to the same occupancy](../assets/animations/ch32-turnover.png)

</iframe>

An early sample could separate these mechanisms. Starting from the same occupancy, the system with faster addition approaches steady state twice as quickly as the system with slower removal. A single sample at steady state loses that information.

Rate differences also explain why only a few serine or threonine residues on a protein become phosphorylated even when many residues carry similar flanking sequences. In vitro, a kinase given enough reaction time can phosphorylate residues lacking a canonical motif, whereas two sites with similar motifs on the same substrate can differ sharply in catalytic efficiency (k_cat/K_M) and local effective rate constant a. In cells, kinase specificity operates less as a binary motif rule than as a kinetic competition: a residue reaches functional occupancy only when its phosphorylation rate outpaces phosphatase removal b within a biologically relevant time window.

A substrate set often depends on evidence from other cell types. Proteins absent from the specimen cannot supply observations, and shared substrates can link the same measured change to several enzymes. The time after treatment also matters. An early loss and a later rebound can give a small average even when both changes are reproducible.

---

## A Substrate Set as a Readout of Activity

**Kinase-substrate enrichment analysis** (KSEA) asks whether measured substrates of a kinase shift together relative to the measured background. In acute myeloid leukemia cells, substrate patterns implicated activation of DNA-dependent protein kinase after inhibition of PI3K–mTOR signaling. A response in a second pathway could therefore coexist with suppression of the intended pathway ([Casado et al. 2013, Science Signaling](https://doi.org/10.1126/scisignal.2003573)).

What would count as a correct answer? In a perturbation experiment we can ask whether the score identifies a kinase that investigators deliberately inhibited. In an untreated tumor, an independent activity measurement is often unavailable. [Müller-Dott et al. 2025, Nature Communications](https://doi.org/10.1038/s41467-025-59779-y) also compared tumors with high and low levels of a kinase protein or of a site associated with its activation. The distinction matters for a kinase whose amount stays constant while its activating site changes. A score can track that change and still perform poorly against a reference defined by protein amount.

Because substrate sets are frequently curated or expanded from sequence motifs, motif overlap further complicates attribution. Across an atlas of 303 human serine/threonine kinases, roughly 99% of 89,752 annotated human phosphosites fell in the top 10% motif percentile for at least one kinase, leaving wide ambiguity when flanking sequence is read alone ([Johnson et al. 2023, Nature](https://doi.org/10.1038/s41586-022-05575-3)). Structural profiling of 1,800,000 human serine, threonine, and tyrosine residues from AlphaFold models found that only about 31% are structurally competent for phosphorylation—and 50% of residues scoring in the top 99th motif percentile for a kinase remain structurally inaccessible—so adding structural competency to motif scores raised kinase–substrate ranking AUC from 0.837 to 0.951 ([Vanderwall et al. 2026, Nature Biotechnology](https://doi.org/10.1038/s41587-026-03239-5)). Motif matching therefore narrows candidate kinases without settling which enzyme actually wrote a site inside the cell.

### Where the Square Root Comes From

Let s be the mean log₂ change among m measured substrates, p the mean across all eligible sites and d their standard deviation. A commonly used score is z = (s − p)√m / d ([Wiredja et al. 2017, Bioinformatics](https://doi.org/10.1093/bioinformatics/btx415)). Under a simple independent background model, the variance of a sum of m observations is m times the variance of one. Dividing the sum by m divides its variance by m². The standard deviation of a mean is therefore d/√m.

Suppose a kinase has four measured substrates with mean −0.8. If p = −0.2 and d = 0.6, the standard error is 0.6/√4 = 0.3 and z = (−0.8 + 0.2)/0.3 = −2 (**Figure 32-8**). If every phosphosite falls by the same additional amount on the log scale, both means move together and the score stays fixed. A near-zero score can accompany a major global change.

![Sampling uncertainty and kinase score as the set grows](../assets/figures/ch32_fig08_precision_v2.png)

**Figure 32-8. A fixed shift gives stronger evidence when independent sites accumulate.** (a) With a background standard deviation of 0.6, four independent sites give a standard error of 0.3. (b) For a fixed difference of −0.6, the standardized score reaches −2 at four sites.

Consider a smaller experiment with eight measured changes, −1.1, −0.9, −0.7, −0.5, −0.3, 0.1, 0.4 and 0.6. The first four sites belong to one kinase. Their mean is −0.8 and the background mean is −0.3. How often could an arbitrary set of four sites differ from the background by at least 0.5 in either direction?

### An Exact Comparison With the Background

An **exact enumeration** lists every way to choose four sites from eight. There are 8 × 7 × 6 × 5 = 1,680 ordered selections. Each group appears 4 × 3 × 2 × 1 = 24 times, so there are 1,680/24 = 70 distinct groups. The four smallest values have mean −0.8 and the four largest have mean 0.2. These two groups lie exactly 0.5 from the background mean. Every other group lies closer.

<iframe src="../assets/animations/ch32-substrate-draw.html" title="Following each of the 70 possible substrate sets" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Following each of the 70 possible substrate sets](../assets/animations/ch32-substrate-draw.png)

</iframe>

When site 5 replaces site 4, the mean moves from −0.80 to −0.75. The measured values stay fixed throughout the comparison.

### Deciding What Is Random

The **null hypothesis** in the eight-site calculation says that, conditional on the measured values and the set size, the kinase label could equally well have marked any four sites. A **p-value** is the probability under a specified null model of an outcome at least as extreme as the observation according to a chosen statistic. The two-sided statistic here is the absolute difference between the substrate mean and the background mean. Two of the 70 allocations qualify, giving 2/70 ≈ 0.029. A prespecified question about decreases alone would keep one tail and give 1/70.

The comparison uses a fixed set of eight measured sites sampled without replacement. Choosing a very small value for the first member removes that option from later draws. The variance of the mean under this null is smaller than for independent draws with replacement. If S² is the variance across N sites computed with denominator N − 1, the variance of a mean of m distinct sites is (1 − m/N)S²/m, compared with [(N − 1)/N]S²/m for independent draws with replacement from the same N sites. For four of eight sites, the factor 1 − 4/8 halves the variance relative to the infinite-population expression S²/4 (and equals 4/7 of the with-replacement variance). When all sites are selected the variance is zero, exactly as it must be. This is one reason a normal approximation and an exact enumeration can give different answers.

In **Figure 32-9** each site appears once on the left and contributes to many possible sets on the right. The two extremes determine the two-sided probability.

![Measured changes at eight sites and the exact distribution of four-site means](../assets/figures/ch32_fig09_substrate_null_v2.png)

**Figure 32-9. Two of 70 substrate sets reach the extremes.** (a) The four selected sites have the smallest measured changes. The horizontal reference marks the mean of all eight sites. (b) Each point represents one four-site set. The highlighted sets have means of −0.8 and 0.2, both 0.5 from the background mean of −0.3.

### Shared Proteins and Independent Replicates

Under a different model the four substrate measurements vary together from experiment to experiment. For m measurements of equal variance σ² and common pairwise correlation ρ, the variance of their sum contains m variance terms and m(m − 1) ordered covariance terms. Each covariance contributes ρσ². Dividing the total by m² gives σ²[1 + (m − 1)ρ]/m. At ρ = 0.5, four sites supply the precision of only 4/2.5 = 1.6 independent measurements under this model.

To test a randomized treatment effect in a paired design, imagine exchanging treated and control labels within each independent pair, keeping all sites of a specimen together. Under the **sharp null hypothesis** of no treatment effect on any experimental unit, either allocation was possible in each pair. With five independent randomized pairs there are 2⁵ = 32 assignments. Recomputing the score for each assignment preserves correlations between sites. A test of substrate labels instead asks whether a set is unusual among measured sites. The two tests answer different questions.

The two curves in **Figure 32-10** describe the same four sites. As the sites fluctuate together, the uncertainty of their mean grows and the **effective number of independent measurements** falls.

![Variance and equivalent independent measurements for four correlated sites](../assets/figures/ch32_fig10_shared_precision_v2.png)

**Figure 32-10. Correlated sites supply less information about the mean.** (a) With four sites, a correlation of 0.5 raises the variance of the mean from 0.25 to 0.625 times the variance of one site. (b) The precision then equals that of 1.6 independent measurements. With perfect positive correlation, all four sites together supply the precision of just one.

### Testing Many Kinases

Suppose a study reports results for 100 kinases and every null hypothesis is true. With individually calibrated continuous p-values, the expected number below 0.05 is 100 × 0.05 = 5. This expectation follows by adding probabilities and does not require independence. It is easy to find one apparently impressive score by inspecting a long list.

The **false discovery rate** is the expected proportion of false rejections among all rejections, counting that proportion as zero when nothing is rejected. In the Benjamini–Hochberg procedure, sort m p-values from smallest to largest and find the largest rank i for which the value is at most iq/m, where q is the target rate. Reject through that rank. If no rank qualifies there are no rejections. For five values 0.006, 0.018, 0.031, 0.20 and 0.71 at q = 0.05, the cutoffs are 0.01, 0.02, 0.03, 0.04 and 0.05. The first two pass. A guarantee about the expected proportion over repetitions does not tell us which individual kinase is a false discovery. The usual guarantee assumes valid p-values and independence or specified forms of positive dependence. Shared substrates call for attention to both assumptions (**Figure 32-11**).

![Five ordered p-values and the first three ranks at higher resolution](../assets/figures/ch32_fig11_rank_cutoff_v2.png)

**Figure 32-11. The third kinase narrowly misses its cutoff.** (a) The last two p-values exceed even the largest cutoff. Gold circles mark rejected hypotheses and blue circles mark those retained. (b) White squares mark the rank cutoffs. Circles sit slightly to the right of their ranks so that the third p-value of 0.031 and its cutoff of 0.030 are both visible. The largest qualifying rank is two.

---

## How PHONEMeS Connects a Perturbation to a Site

Two kinases can share every measured substrate. Their enrichment scores will then be identical. An inhibitor directed at an upstream protein adds information about which paths could transmit a change. [PHONEMeS](https://saezlab.github.io/PHONEMeS/) was introduced in 2015 to combine perturbation measurements with candidate kinase and phosphatase interactions. In a time-resolved analysis of endothelin signaling, candidate paths connected a receptor to phosphosites through intermediate kinases and G proteins ([Schäfer et al. 2019, Molecular Systems Biology](https://doi.org/10.15252/msb.20198828)).

A **prior knowledge network** (PKN) lists interactions allowed by the model. A missing edge can prevent the correct route from being considered. An edge in the network may have been observed in a different cell type. The experiment helps select among these possibilities.

Two questions arise when we use those interactions. How strongly does a measurement favor a change at one site? Which allowed paths explain the pattern across sites? The original study used a Gaussian mixture model to address the first question and a stochastic search with a genetic algorithm for the second. The later PHONEMeS-ILP implementation uses integer linear programming for the search. It can take scores derived from fold changes and statistical significance directly ([Gjerga et al. 2021, Journal of Proteome Research](https://doi.org/10.1021/acs.jproteome.0c00958)). The two implementations differ in how they use the measurements as well as in how they search.

### What a Gaussian Mixture Estimates

Suppose measurements from two groups overlap and we have lost the group labels. A Gaussian mixture model (GMM) describes the observations with a weighted sum of normal densities. Each component has its own mean and standard deviation. Its weight is the fraction of observations we expect from that component before seeing a measurement. The weights sum to one.

Let L(x) and R(x) be normal densities with means −1 and +1 and standard deviation 1. Suppose the left group contributes three quarters of the observations. The density at x is then 0.75 L(x) + 0.25 R(x). The area under the sum is one. Even two groups can produce a single peak (**Figure 32-12**).

![Weighted normal components, their sum and the chance of membership in the right component](../assets/figures/ch32_fig12_mixture_v2.png)

**Figure 32-12. Component membership changes across a single peak.** (a) The solid dark curve adds the two weighted densities. (b) Each horizontal position gives the probability that an observation there came from the right component. The vertical guides mark the same measurement in both panels.

After observing x, divide the right component’s contribution by the total density. This gives the posterior probability of membership in that component, 0.25 R(x) / [0.75 L(x) + 0.25 R(x)]. At x = 0 the densities are equal, so the result is 0.25. At x = 1 the right density is about 7.39 times the left density and the probability rises to about 0.71.

<iframe src="../assets/animations/ch32-model-mixture.html" title="Changing the weights of two Gaussian components" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Changing the weights of two Gaussian components](../assets/animations/ch32-model-mixture.png)

</iframe>

At zero the two unweighted curves have equal height. A measurement there leaves the membership probabilities at their starting weights. A measurement near either peak can change them.

In real data the means, spreads and weights are usually unknown. One way to fit the model is to alternate two calculations. First assign each observation a fractional membership in each component using the current curves. Then update the means and variances with those fractions as weights and update the component proportions. Repeating these steps is the expectation–maximization algorithm. Different starting curves can lead to different fits. A fitted component still needs a biological interpretation.

### How PHONEMeS Scores a Peptide

An observed log ratio of −0.4 may be remarkable for one peptide and ordinary for another. [Terfve et al. 2015, Nature Communications](https://doi.org/10.1038/ncomms9033) estimated treatment effects for each phosphopeptide and tested changes against control. They fitted Gaussian mixtures across conditions for each peptide and focused on peptides whose measurements supported two components. The control samples helped identify the component corresponding to an unperturbed state. Depending on the peptide, the perturbed component could lie above or below it.

A p-value from a comparison with control and a probability of component membership answer different questions. The first concerns how unusual a test statistic would be under the null hypothesis. The second asks which fitted component could have produced a measurement. If the two components overlap strongly, assigning a state can remain uncertain.

Consider two fitted states with equal weights. At a measured log ratio, the height of each normal curve is the probability density under that state, in units of inverse log ratio. The area over an interval gives the probability of a measurement in that interval.

A **likelihood ratio** compares how well the same observation fits two models. If the perturbed density is 0.12 and the control density is 0.03, the ratio in favor of perturbation is four. Its natural logarithm is ln(0.12/0.03) ≈ 1.39. Equal densities give a **log-likelihood ratio** of zero. With equal weights and control in the numerator as in the original PHONEMeS convention, evidence for perturbation has a log-likelihood ratio of ln(0.03/0.12) ≈ −1.39 in this example. This sign describes evidence for a state. The direction of the underlying phosphorylation change is a separate quantity (**Figure 32-13**).

![Control and perturbed density at the same observed value](../assets/figures/ch32_fig13_evidence_v2.png)

**Figure 32-13. The slope from the origin gives the likelihood ratio.** (a) The two illustrative normal curves have unit standard deviation and give densities of 0.03 and 0.12 at −0.4. (b) Each point on the curve pairs the densities at one log ratio. The marked point lies on the fourfold ray. Swapping the densities reflects it across the diagonal.

<iframe src="../assets/animations/ch32-model-peptide.html" title="Reading PHONEMeS evidence across conditions" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Reading PHONEMeS evidence across conditions](../assets/animations/ch32-model-peptide.png)

</iframe>

Each point corresponds to a different condition for the same peptide. The score crosses zero where the two densities agree. It need not cross there when the measured log ratio itself is zero.

For independent observations the joint likelihood is a product. Taking logarithms turns that product into a sum. Two independent observations each favoring perturbation fourfold would give a ratio of 16. Two estimates derived from the same peptide can carry largely the same evidence. Adding them as independent terms would overstate the case.

### Which Whole-Number Plans Fit?

A machine has seven hours available. A job of type X takes two hours and earns three points. A job of type Y takes three hours and earns four points. How many jobs of each type should we finish to earn the most points?

Let x and y count completed jobs. The time constraint is 2x + 3y ≤ 7. The objective is to maximize 3x + 4y. Both expressions are linear and the choices are nonnegative integers. These features define an integer linear program (ILP). **Figure 32-14** separates the time constraint from the requirement to finish whole jobs.

![Feasible integer plans below a time boundary with a line through the best whole-number plan](../assets/figures/ch32_fig14_integer_v2.png)

**Figure 32-14. The time budget admits fractional plans that cannot be completed.** The shaded triangle contains every plan within budget. Filled circles mark feasible integer plans. The dashed line joins plans worth ten points. The diamond at the right corner gives the best score if fractional jobs are allowed. Sliding the dashed line parallel to itself until it reaches the diamond raises the score from 10 to 10.5.

Allowing fractions gives 3.5 jobs of type X and 10.5 points. This is the optimum because X earns more per hour. Every whole-job plan has an integer score, so ten is an upper bound. Two X jobs and one Y job earn exactly ten points in seven hours. This feasible plan attains the bound, which proves it is optimal. Simply rounding 3.5 down to three gives only nine points.

<iframe src="../assets/animations/ch32-model-lattice.html" title="Searching a feasible region for a whole-number solution" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Searching a feasible region for a whole-number solution](../assets/animations/ch32-model-lattice.png)

</iframe>

The moving line joins plans with equal scores. Beyond a score of ten it can still cross the shaded region, but it misses every feasible integer point.

A variable restricted to zero or one represents a yes-or-no decision. A network model can use one such variable for each candidate interaction. The objective can now minimize disagreement with the data, and constraints can require a connected path from the perturbation to a predicted response.

### An Integer Decision About a Path

PHONEMeS-ILP selects a subnetwork from the PKN. A measured site contributes evidence about whether the proposed subnetwork predicts its state correctly. A confident observation can carry more weight than an ambiguous one. To see how the search works, consider a reduced example in which an inhibited receptor can transmit change through kinase A to sites 1 and 2 or through B to site 2 alone. Let a and b be binary route indicators. The first site's predicted response is a. For the second site's indicator u, impose u ≥ a, u ≥ b and u ≤ a + b. These inequalities encode the logical OR. The indicator records whether a site responds, without assigning direction in this example (**Figure 32-15**).

![Paths from the receptor to two phosphosites through A and B](../assets/figures/ch32_fig15_routes_v2.png)

**Figure 32-15. Only one site distinguishes the routes.** Read each network from left to right. (a) Route A predicts responses at both sites. (b) Route B reaches only site 2. The faded branch in each panel belongs to the alternative route. Only B agrees with the observed lack of response at S1.

If only site 2 responds, route B alone matches both observations. If site 1 was never measured, either route alone fits. Assigning an unmeasured site a value of zero would introduce artificial evidence against A. A **penalty** charges a model for using additional routes. Suppose every disagreement costs one unit and every selected route costs 0.25. **Table 32-2** shows how the optimum changes when we lose a measurement. A smaller score is better. The arithmetic isolates the trade-off between fit and simplicity in a reduced model.

**Table 32-2. Missing evidence creates two equally good explanations for a phosphosite response.**

| Selected route | Predicted sites | Cost if site 1 is unchanged | Cost if site 1 is missing |
|---|---|---:|---:|
| Neither | None | 1.00 | 1.00 |
| A | 1 and 2 | 1.25 | 0.25 |
| B | 2 | 0.25 | 0.25 |
| Both | 1 and 2 | 1.50 | 0.50 |

<iframe src="../assets/animations/ch32-model-network.html" title="Selecting a subnetwork in a reduced PHONEMeS model" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Selecting a subnetwork in a reduced PHONEMeS model](../assets/animations/ch32-model-network.png)

</iframe>

The receptor and the two measurements stay fixed. Only the selected edges change. Route B alone accounts for the response at S2 and the lack of response at S1.

This example gives every mismatch the same cost and charges for entire routes. The [published implementation](https://github.com/saezlab/PHONEMeS-ILP) uses site scores and network constraints. The size of the penalty is a scientific choice. If it exceeds the cost of leaving a single response unexplained, even the route to the only observed site may disappear. A sparsely connected network can reflect the criterion used to select it.

### Turning a Biological Rule Into an Optimization Problem

Why do the three inequalities in the example work? When a = b = 0 the upper bound forces u to zero. If either route is selected, one of the lower bounds forces u to one. When both are selected the upper bound becomes u ≤ 2, but the lower bounds require u ≥ 1 and the binary restriction leaves only u = 1. A shared site can be predicted once even when several paths reach it.

When site 1 is known to be unchanged and site 2 responds, the number of errors is a + (1 − u). Adding a cost λ per route gives the objective a + 1 − u + λ(a + b). At λ = 0.25 the B-only solution has cost 0.25. At λ = 1, selecting B and selecting neither route tie. If site 1 is unmeasured, dropping its error term makes A alone and B alone equally good whenever either is preferred to selecting no route. A small mathematical change represents a substantial difference in the evidence (**Figure 32-16**).

![Costs of selecting neither, one or both routes as the penalty rises](../assets/figures/ch32_fig16_route_penalty_v2.png)

**Figure 32-16. The preferred route depends on the evidence and the penalty.** (a) When site 1 is unchanged, B alone wins for penalties strictly between zero and one. (b) When site 1 is missing, either single route achieves the same minimum over that range. At zero, selecting both routes also fits in panel b. At one, choosing neither route also attains the minimum.

With r binary route choices, the number of possible subsets before constraints are imposed is 2 raised to the power r. An integer optimization algorithm can exclude whole families of choices when their best attainable objective is already worse than that of a feasible solution. Finding the best permitted network establishes a property of the objective and constraints. An omitted route or a mistaken interaction can still change the biological conclusion.

### Tracing the Effects of mTOR Inhibition

In the original study two inhibitors of mTOR produced concordant changes at known substrates. The inferred network also linked responding sites whose upstream enzymes had yet to be established experimentally. The distinction matters. Recovering a known relationship checks whether the model can explain a familiar response. A predicted link to a new substrate generates a hypothesis, especially if an intermediate kinase can explain the same change (**Figure 32-17**).

![Established and hypothetical paths to sites responding to mTOR inhibition](../assets/figures/ch32_fig17_candidate_links_v2.png)

**Figure 32-17. Concordant responses can have more than one explanation.** A solid link marks a known substrate. Dashed links show hypotheses for another responding site. An intermediate kinase or an additional inhibitor target could account for the response without direct phosphorylation by mTOR.

An inhibitor may engage several targets. If a model requires a long chain of poorly supported interactions from the intended target but a short route from another plausible target, the data motivate a comparison of those explanations. The result depends on which interactions the prior permits and how richly each candidate has been studied.

---

## A Route That Survives Omitted Measurements

One optimum can hide equally good routes. In repeated fits, omit a fraction of measured sites and count how often each candidate edge returns. An edge selected in 80 of 100 fits has a **selection frequency** of 80/100 = 0.8 under that resampling scheme. Its frequency may be high simply because the prior admits only one route to a well-measured site.

<iframe src="../assets/animations/ch32-hidden-site.html" title="Withholding the measurement that separates two routes" loading="lazy" style="display:block;width:100%;height:428px;margin:1.5em 0 1em;border:0">

![Withholding the measurement that separates two routes](../assets/animations/ch32-hidden-site.png)

</iframe>

If site 1 is missing, A and B make the same prediction about the only observed site. Measuring a lack of response at site 1 rules out A in this error-free example. A blank entry cannot do that.

For a kinase with a strong negative substrate score, inspect which substrates support it, which other kinases share them and which paths survive omission of the site that supplies the strongest evidence. A separate perturbation that distinguishes two competing routes has more power to resolve the ambiguity than another measurement of their shared endpoint.
