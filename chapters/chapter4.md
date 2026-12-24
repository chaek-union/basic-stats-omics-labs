# Chapter 4. Inferring Kinase Activity From Phosphoproteomics

An inhibitor reduces the abundance of a phosphorylated peptide by half. Its parent protein also falls by half. A second phosphopeptide falls by only a third, yet its parent protein stays constant. Which observation gives stronger evidence that regulation of phosphorylation has changed (Figure 4-1)?

![Site S1 → Site S2](../assets/figures/ch04_fig01_passage_010.png)

**Figure 4-1. Two phosphopeptide responses to an inhibitor.** The treated-to-control ratios show S1 losing half its signal along with its parent protein. S2 retains about two thirds of its signal while its parent stays constant.

<iframe src="../assets/animations/ch04-010.html" title="Parent protein → Modified peptide → Two possible changes" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Parent protein → Modified peptide → Two possible changes](../assets/animations/ch04-010.png)

</iframe>

A **phosphosite** is an amino acid residue to which a phosphate group can attach. The mass spectrometer measures ions from peptides. Inferring the activity of a kinase from those ions requires two kinds of evidence. Several sites may change together because they share an enzyme. A set of changes may also reveal how a perturbation traveled through a signaling network.

---

## What a Phosphoproteomics Experiment Measures

Two molecules of the same protein can carry different chemical modifications. A cell can change the activity, binding partners or location of a protein by modifying a small fraction of its molecules. In a global protein survey, peptides common to those molecules may give almost identical signals before and after stimulation (Figure 4-2).

![Unmodified serine → Phosphorylated serine](../assets/figures/ch04_fig02_passage_012.png)

**Figure 4-2. Modified and unmodified forms of a protein.** Both peptides have the sequence A–S–G–T–K. The phosphate on serine in the second peptide distinguishes two forms that a protein-level measurement can combine.

<iframe src="../assets/animations/ch04-012.html" title="Before stimulation → Modification at S → Possible consequences" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Before stimulation → Modification at S → Possible consequences](../assets/animations/ch04-012.png)

</iframe>

A global survey can report nearly unchanged amounts of a substrate. A kinase can modify a fraction of that protein at a particular residue. Changing the modified fraction may alter what the protein does, which partners it binds or where it acts.

### The Protein, the Peptide, and the Site

**Phosphorylation** attaches a phosphate group to a molecule. In many human signaling studies the focus is on the hydroxyl groups of serine, threonine and tyrosine residues. A kinase can transfer the terminal phosphate of adenosine triphosphate (ATP) to such a group. The extra negative charge can alter local interactions or create a binding site recognized by a second protein. A phosphatase can remove the modification. These reversible changes can occur before the cell has synthesized appreciable amounts of new protein.

The **phosphoproteome** consists of phosphorylated protein forms present under specified conditions. Phosphoproteomics examines many such modifications together. A single protein can contribute several rows to a site-level dataset. A row may identify the protein, the amino acid, its position in a particular sequence and the evidence for phosphorylation at that position. Columns can represent specimens, treatments or sampling times.

Suppose protein P contains two sites. After stimulation the signal for one increases fourfold while the other falls fourfold. Their log₂ changes are +2 and −2. Averaging them produces zero. An unchanged average has concealed two strong responses on the same protein. The position and direction of each change matter if we want to know which enzyme acted (Figure 4-3).

![One protein → Site changes → Mean log₂ change](../assets/figures/ch04_fig03_passage_013.png)

**Figure 4-3. Two opposing site responses on one protein.** The bars show log₂ changes for two sites on protein P. A fourfold rise and a fourfold fall cancel in the mean even though each residue responds strongly.

<iframe src="../assets/animations/ch04-013.html" title="Available hydroxyl → Phosphate transfer → Modified residue" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Available hydroxyl → Phosphate transfer → Modified residue](../assets/animations/ch04-013.png)

</iframe>

The hydroxyl group on serine can accept a phosphate. A kinase transfers the terminal phosphate of ATP to the substrate. The phosphate on S changes local charge while the peptide sequence stays the same.

### Why a Separate Enrichment Experiment Is Necessary

Imagine 10,000 copies of a protein. At a particular position only 100 carry phosphate. Digestion can yield one modified peptide for every 99 unmodified copies of the same sequence. The digest also contains peptides from other parts of the protein and from thousands of other proteins. A survey that identifies the parent protein easily may scarcely sample the modified form.

**Phosphopeptide enrichment** selectively retains peptides carrying phosphate from a complex digest. One approach uses immobilized metal ion affinity chromatography (IMAC). Positively charged metal ions held on a support can interact with phosphate groups. A second approach exploits binding to a metal oxide such as titanium dioxide. Peptides differ in their affinities. Some unmodified acidic peptides can also bind, and different modified sequences can be recovered with different efficiencies ([Baker 2013, Methods in Molecular Biology](https://doi.org/10.1007/978-1-62703-613-9_18), [Montoya et al. 2011, Methods](https://doi.org/10.1016/j.ymeth.2011.02.004)).

In a simplified example suppose 80 of the 100 modified peptides and 99 of the 9,900 unmodified peptides are recovered. The fraction modified in the selected material rises from 1% to 80/179 ≈ 45%. The sample has lost 20 modified molecules even as their representation has risen sharply. Recovery counts the fraction of desired molecules retained. Selectivity describes preferential retention. The composition measured after selection cannot be read directly as the composition of the cell (Figure 4-4).

![Modified molecules → Original fraction, 1% → Selected fraction, ≈45%](../assets/figures/ch04_fig04_passage_014.png)

**Figure 4-4. Recovery and composition after enrichment.** The bars count phosphorylated peptides of the same sequence before and after selection. Among the selected molecules, 80 modified and 99 unmodified peptides give a higher modified fraction despite a loss of 20 modified molecules.

<iframe src="../assets/animations/ch04-014.html" title="Phosphate on a peptide → Affinity in IMAC → Modified form recovered" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Phosphate on a peptide → Affinity in IMAC → Modified form recovered](../assets/animations/ch04-014.png)

</iframe>

The phosphate gives the peptide a way to bind a metal ion. The support holds the metal while many peptides without phosphate pass through. The example recovers 80 of the 100 modified molecules, so enrichment also incurs loss.

### Two Measurements From the Same Tissue

One portion of a digest can support a global survey, while another supplies material for phosphopeptide enrichment. In the Clinical Proteomic Tumor Analysis Consortium (CPTAC) breast cancer study, investigators used iron-based IMAC for the phosphopeptide measurements and collected separate measurements of protein abundance ([Krug et al. 2020, Cell](https://doi.org/10.1016/j.cell.2020.10.036)). Matching the observations requires both a specimen identifier and a mapping from a modified peptide to its parent protein (Figure 4-5).

![Match the specimen → Global protein P → Site mapped to P](../assets/figures/ch04_fig05_passage_015.png)

**Figure 4-5. Matching a phosphosite to a protein measurement.** The same specimen identifier connects the two portions of the digest. Mapping the modified peptide back to protein P links a site from the enriched portion to the corresponding global protein measurement.

Imagine a heat map of proteins and a second heat map with the same columns and many more rows of phosphosites. A tumor rich in immune cells might show strong signals for both an immune protein and several phosphorylated peptides from that protein. A kinase active in immune cells is one possible explanation. Having more of that protein in the specimen is another. The two heat maps allow the second explanation to be examined.

<iframe src="../assets/animations/ch04-015.html" title="Mixed specimen → Immune protein → Competing explanations" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Mixed specimen → Immune protein → Competing explanations](../assets/animations/ch04-015.png)

</iframe>

A blank after enrichment can occur when the protein is rare, the modified fraction is small, recovery is poor, or fragment evidence is inconclusive. Each mechanism can remove a site from a substrate set. Comparing kinase scores across specimens without considering which sites contributed can compare different pieces of the signaling system.

### Locating a Phosphate Within a Peptide

A single phosphorylation adds about 79.966 daltons to the neutral mass of a peptide. At charge two the expected shift in m/z is about 39.983. Two peptides with the same sequence and one phosphate each can therefore have identical precursor masses even if the phosphate occupies a different residue in each (Figure 4-6).

![Phosphate at S → Phosphate at T → Shift at charge two](../assets/figures/ch04_fig06_passage_016.png)

**Figure 4-6. Precursor mass and site localization.** Either position adds the same neutral mass of about 79.966 Da. At charge two the precursor shift in m/z is about 39.983 for both assignments.

Consider the hypothetical sequence A–S–G–T–K, with candidate sites at S and T. A fragment containing A–S–G includes S but excludes T. A retained phosphate on that fragment supports S. A fragment containing both S and T is much less useful for distinguishing their positions. Comparing observed fragments with the alternatives is the basis of **site localization**. A peptide can have convincing sequence evidence and weak localization evidence.

An influential study followed phosphorylation after epidermal growth factor stimulation in HeLa cells and detected 6,600 sites on 2,244 proteins ([Olsen et al. 2006, Cell](https://doi.org/10.1016/j.cell.2006.09.026)). Distinguishing sites made it possible to ask whether residues on one protein changed at different times. A protein-level summary could not preserve that sequence of events.

<iframe src="../assets/animations/ch04-phosphate-position.html" title="Localizing a phosphate with a peptide fragment" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Localizing a phosphate with a peptide fragment](../assets/animations/ch04-phosphate-position.png)

</iframe>

A cut between G and T separates the two candidate sites. If the A–S–G fragment retains a phosphate, its extra mass supports modification at S. The intact precursor has the same mass under both assignments.

---

## What the Mass Spectrometer Measures

For a well-localized site in a consistently measured peptide, a simple model of intensity is I = c × P × f. Here P is total protein abundance, f is the fraction of molecules carrying the modification, and c collects factors such as ionization efficiency. If c stays constant, the log₂ ratio of phosphopeptide intensities equals the log₂ protein ratio plus the log₂ ratio of modified fractions. Subtraction on a log scale removes a multiplicative abundance effect.

In Table 4-1 the first site's adjusted change is zero. The second site's adjusted change is log₂(2/3), approximately −0.585. This estimates a relative change in modification under the model. Absolute occupancy still requires a measurement that relates modified and unmodified molecules (Figure 4-7).

![Phosphopeptide → Parent protein → Adjusted change](../assets/figures/ch04_fig07_passage_020.png)

**Figure 4-7. Protein adjustment on the log scale.** The first two panels show log₂ changes in phosphopeptide and parent protein abundance. Subtracting the second from the first estimates a relative change in occupancy if measurement response stays constant.

**Table 4-1. Parent protein abundance changes the interpretation of two simulated phosphopeptides.**

| Site | Peptide ratio | Protein ratio | Adjusted log₂ change |
|---|---:|---:|---:|
| S1 | 0.50 | 0.50 | 0.000 |
| S2 | 0.67 (rounded) | 1.00 | −0.585 |

<iframe src="../assets/animations/ch04-020.html" title="Protein abundance P → Modified fraction f → Measured intensity" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Protein abundance P → Modified fraction f → Measured intensity](../assets/animations/ch04-020.png)

</iframe>

A peptide with two candidate serines can carry an accurately measured phosphate whose position remains uncertain. Mapping that peptide to both serines as independent observations doubles the apparent evidence. Check the site localization, protein isoform and residue numbering before matching sites to a kinase database. Missing protein measurements also need a separate flag. Subtracting zero silently assumes a constant protein.

### What Can Be Learned About Occupancy?

**Site occupancy** is the fraction of copies of a protein bearing a specified modification at a particular site. Under the multiplicative intensity model, if the total protein amount is unchanged, a doubling of signal could mean a change from 5% to 10% or from 40% to 80%. The ratio identifies the same relative change in both cases. It does not identify the starting fraction.

Let r be the treated-to-control phosphopeptide ratio and g the corresponding protein ratio. Dividing r by g leaves the ratio of occupancies if the relative recovery and instrument response remain constant across conditions. The second row of Table 4-1 gives r/g ≈ 2/3. If initial occupancy was 60%, the inferred final occupancy is 40%, a fall of 20 percentage points. An initial occupancy of 15% instead implies a final value of 10%, a fall of five percentage points (Figure 4-8).

![Higher starting fraction → Lower starting fraction → Relative occupancy](../assets/figures/ch04_fig08_passage_025.png)

**Figure 4-8. Different starting occupancies for the same ratio.** Each pair shows occupancy as a percentage before and after treatment. Both retain two thirds of the initial fraction, yet the absolute decreases are 20 and 5 percentage points.

In principle the modified and unmodified forms contain complementary information. If their response factors are q₁ and q₀, estimated molecule counts are proportional to I₁/q₁ and I₀/q₀. Dividing the first corrected count by the sum of both gives a fraction if these are the only forms present. The raw ratio I₁/(I₁ + I₀) silently assumes equal response and comparable recovery. Enrichment is deliberately designed to violate the latter assumption.

<iframe src="../assets/animations/ch04-site-occupancy.html" title="Separating protein abundance from phosphorylation occupancy" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Separating protein abundance from phosphorylation occupancy](../assets/animations/ch04-site-occupancy.png)

</iframe>

Imagine that both sites start at 60% occupancy. At S1 the number of phosphorylated molecules falls in proportion to the protein count. At S2 the same protein count now carries fewer phosphates. The measured ratios alone cannot tell us whether either site began at 60%.

### Estimating the Contrast

In a paired experiment, calculate a treated-minus-control log intensity difference within each biological replicate. A mean difference of −1 on the log₂ scale corresponds to a twofold decrease. The standard error of that mean depends on variation between independent pairs. Technical injections help characterize instrument variation but cannot supply extra biological pairs (Figure 4-9).

![One biological pair → Technical replication](../assets/figures/ch04_fig09_passage_030.png)

**Figure 4-9. The biological pair in a treatment contrast.** The comparison begins with measurements matched within each biological pair. Repeated injections characterize measurement noise, while variation across independent pairs determines the uncertainty of the mean.

<iframe src="../assets/animations/ch04-030.html" title="Within each pair → Average log₂ difference → Geometric mean ratio" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Within each pair → Average log₂ difference → Geometric mean ratio](../assets/animations/ch04-030.png)

</iframe>

Subtract each control log intensity from its matched treated log intensity. Average the differences over independent pairs to obtain −1 on the log₂ scale. Returning to the ratio scale gives a geometric mean treated-to-control ratio of one half.

### How Subtraction Changes Uncertainty

Write L for a measured log phosphopeptide change and G for the log change of its parent protein. The adjusted change is L − G. Subtracting an estimated protein change removes a source of biological variation but can add measurement noise. Squaring the centered difference gives two variance terms and a cross term.

Var(L − G) = Var(L) + Var(G) − 2 Cov(L, G).

The **covariance** is the average product of two variables' deviations from their respective means. It is positive if large deviations in one tend to accompany large deviations in the same direction in the other. Suppose L and G have standard deviations 0.3 and 0.2 and covariance 0.03. The adjusted variance is 0.09 + 0.04 − 0.06 = 0.07. Ignoring the pairing would give 0.13. If the measures were independent, adjustment would raise the variance above 0.09. Whether adjustment improves precision depends on which sources of noise the measurements share (Figure 4-10).

![Component variances → Variance of L − G](../assets/figures/ch04_fig10_passage_035.png)

**Figure 4-10. Shared measurement error in a paired difference.** The first panel shows the variances of the log changes L and G. Accounting for their positive covariance reduces the variance of L − G from the independence calculation of 0.13 to 0.07.

<iframe src="../assets/animations/ch04-035.html" title="Square each SD → Add both variances → Include covariance" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Square each SD → Add both variances → Include covariance](../assets/animations/ch04-035.png)

</iframe>

Subtraction also makes a choice about the size of the adjustment. Suppose a plot across specimens puts log protein abundance on the horizontal axis and log phosphopeptide intensity on the vertical axis. Subtracting the first measurement from the second assumes a slope of one. Fitting a line instead lets the data determine the slope. With a fitted slope of 0.6, a one-unit increase in protein predicts a 0.6-unit increase in site intensity. A residual measures the departure from that prediction. It need not equal a change in log occupancy. A comparison of these approaches must also use the same sites, since a missing protein measurement can remove a site from the adjusted analysis ([Müller-Dott et al. 2025, Nature Communications](https://doi.org/10.1038/s41467-025-59779-y)).

### Two Enzymes Determine One Occupancy

A kinase transfers a phosphate group to a substrate. A phosphatase removes it. Let f be the fraction of substrate molecules carrying the phosphate. Only the remaining fraction 1 − f can accept it at this site. In a simple model the rate of addition is a(1 − f) and the rate of removal is bf. The positive constants a and b describe effective rates under the conditions of the experiment (Figure 4-11).

![Baseline occupancy 1/2 → Faster addition, 2/3 → Slower removal, 2/3](../assets/figures/ch04_fig11_passage_040.png)

**Figure 4-11. Two enzyme changes with the same occupancy.** The fraction carrying phosphate is a divided by a + b at equilibrium. Doubling the addition rate a or halving the removal rate b gives the same final fraction.

At steady state these rates are equal. Rearranging a(1 − f) = bf gives f = a/(a + b). With a = b = 1, half of the molecules carry phosphate. Doubling a raises occupancy to 2/3. Halving b instead gives exactly the same result. Even a perfectly measured occupancy cannot distinguish these explanations. If many substrates of one kinase move together, an explanation involving their common regulator becomes more plausible.

<iframe src="../assets/animations/ch04-040.html" title="Addition → Removal → Steady state" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Addition → Removal → Steady state](../assets/animations/ch04-040.png)

</iframe>

A substrate set often depends on evidence from other cell types. Proteins absent from the specimen cannot supply observations, and shared substrates can link the same measured change to several enzymes. The time after treatment also matters. An early loss and a later rebound can give a small average even when both changes are reproducible.

---

## A Substrate Set as a Readout of Activity

**Kinase-substrate enrichment analysis** (KSEA) asks whether measured substrates of a kinase shift together relative to the measured background. In acute myeloid leukemia cells, substrate patterns implicated activation of DNA-dependent protein kinase after inhibition of PI3K–mTOR signaling. A response in a second pathway could therefore coexist with suppression of the intended pathway ([Casado et al. 2013, Science Signaling](https://doi.org/10.1126/scisignal.2003573)).

What would count as a correct answer? In a perturbation experiment we can ask whether the score identifies a kinase that investigators deliberately inhibited. In an untreated tumor, an independent activity measurement is often unavailable. [Müller-Dott et al. 2025, Nature Communications](https://doi.org/10.1038/s41467-025-59779-y) also compared tumors with high and low levels of a kinase protein or of a site associated with its activation. The distinction matters for a kinase whose amount stays constant while its activating site changes. A score can track that change and still perform poorly against a reference defined by protein amount (Figure 4-12).

![Substrate modification → Kinase abundance → Illustrative site](../assets/figures/ch04_fig12_passage_050.png)

**Figure 4-12. Evidence behind a kinase activity benchmark.** A perturbation supplies the identity of an inhibited kinase. In an untreated tumor, kinase abundance and modification at an activating site can give different reference classifications.

<iframe src="../assets/animations/ch04-050.html" title="Intended pathway → Coordinated response → Candidate response" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Intended pathway → Coordinated response → Candidate response](../assets/animations/ch04-050.png)

</iframe>

In the leukemia study the inhibitor targeted PI3K–mTOR signaling. Changes in a set of substrates suggested a response outside the intended pathway. The pattern implicated activation of DNA-dependent protein kinase, a hypothesis supported by several sites together.

### Where the Square Root Comes From

Let s be the mean log₂ change among m measured substrates, p the mean across all eligible sites and d their standard deviation. A commonly used score is z = (s − p)√m / d ([Wiredja et al. 2017, Bioinformatics](https://doi.org/10.1093/bioinformatics/btx415)). Under a simple independent background model, the variance of a sum of m observations is m times the variance of one. Dividing the sum by m divides its variance by m². The standard deviation of a mean is therefore d/√m.

Suppose a kinase has four measured substrates with mean −0.8. If p = −0.2 and d = 0.6, the result is −2. If every phosphosite falls by the same additional amount, both means move together and the score stays fixed. A near-zero score can accompany a major global change.

Consider a smaller experiment with eight measured changes, −1.1, −0.9, −0.7, −0.5, −0.3, 0.1, 0.4 and 0.6. The first four sites belong to one kinase. Their mean is −0.8 and the background mean is −0.3. How often could an arbitrary set of four sites differ from the background by at least 0.5 in either direction (Figure 4-13)?

![Standardized example → Eight measured sites](../assets/figures/ch04_fig13_passage_060.png)

**Figure 4-13. Background choice in a kinase score.** The four substrate changes average −0.8 in both examples. The reference mean is −0.2 in the standardized example and −0.3 in the eight-site experiment, so the gaps differ.

<iframe src="../assets/animations/ch04-060.html" title="Independent sites → Divide by set size → Standardized score" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Independent sites → Divide by set size → Standardized score](../assets/animations/ch04-060.png)

</iframe>

For independent changes with common variance d², the variances add across m sites. Averaging divides the variance by m squared, so four sites give a standard error of 0.3. The substrate mean falls two standard errors below the reference mean of −0.2.

### An Exact Comparison With the Background

Choose four sites from eight. There are 8 × 7 × 6 × 5 ordered selections. Each group appears 4 × 3 × 2 × 1 times when order matters, leaving 70 distinct groups. The four smallest values have mean −0.8 and the four largest have mean 0.2. These two groups lie exactly 0.5 from the background mean. Every other group lies closer (Figure 4-14).

![Lowest four → Highest four → Mean changes](../assets/figures/ch04_fig14_passage_070.png)

**Figure 4-14. The two limiting four-site sets.** The first four sites have the smallest log₂ changes and the remaining four have the largest. Their means lie at equal distances from the background mean of −0.3.

<iframe src="../assets/animations/ch04-070.html" title="Ordered selections → Orders per set → Distinct sets" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Ordered selections → Orders per set → Distinct sets](../assets/animations/ch04-070.png)

</iframe>

Only the two extreme groups among 70 are as far from the background as the observed group. Exchangeability is the assumption that makes this comparison meaningful. Sites on the same protein can move together.

### Deciding What Is Random

The **null hypothesis** in the eight-site calculation says that, conditional on the measured values and the set size, the kinase label could equally well have marked any four sites. A **p-value** is the probability under a specified null model of an outcome at least as extreme as the observation according to a chosen statistic. The two-sided statistic here is the absolute difference between the substrate mean and the background mean. Two of the 70 allocations qualify, giving 2/70 ≈ 0.029. A prespecified question about decreases alone would keep one tail and give 1/70.

The comparison uses a fixed set of eight measured sites sampled without replacement. Choosing a very small value for the first member removes that option from later draws. The variance of the mean under this null is smaller than for independent draws with replacement. If S² is the variance across N sites computed with denominator N − 1, the variance of a mean of m distinct sites is (1 − m/N)S²/m. When all sites are selected the variance is zero, exactly as it must be. This is one reason a normal approximation and an exact enumeration can give different answers.

In Figure 4-15 each site appears once on the left and contributes to many possible sets on the right. The two extremes determine the two-sided probability.

![Measured changes at eight sites and the exact distribution of four-site means](../assets/figures/ch04_fig15_substrate_null.png)

**Figure 4-15. Two of 70 substrate sets reach the extremes.** (a) The four selected sites have the smallest measured changes. The horizontal reference marks the mean of all eight sites. (b) Each point represents one four-site set. The highlighted sets have means of −0.8 and 0.2, both 0.5 from the background mean of −0.3.

<iframe src="../assets/animations/ch04-071.html" title="Sampling fraction → Finite population factor → Without replacement" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Sampling fraction → Finite population factor → Without replacement](../assets/animations/ch04-071.png)

</iframe>

Each set uses four of the eight measured values without replacement. Selecting half the population gives a variance correction of one half. Multiply S² divided by four by that correction, with S² calculated using seven degrees of freedom.

### Shared Proteins and Independent Replicates

Under a different model the four substrate measurements vary together from experiment to experiment. For m measurements of equal variance σ² and common pairwise correlation ρ, the variance of their sum contains m variance terms and m(m − 1) ordered covariance terms. Each covariance contributes ρσ². Dividing the total by m² gives σ²[1 + (m − 1)ρ]/m. At ρ = 0.5, four sites supply the precision of only 4/2.5 = 1.6 independent measurements under this model.

To test a randomized treatment effect in a paired design, imagine exchanging treated and control labels within each independent pair, keeping all sites of a specimen together. Under the sharp null of no treatment effect, either allocation was possible in each pair. With five independent randomized pairs there are 2⁵ = 32 assignments. Recomputing the score for each assignment preserves correlations between sites. A test of substrate labels instead asks whether a set is unusual among measured sites. The two experiments answer different questions.

The two curves in Figure 4-16 describe the same four sites. As the sites fluctuate together, the uncertainty of their mean grows and the effective number of independent measurements falls.

![Variance and equivalent independent measurements for four correlated sites](../assets/figures/ch04_fig16_shared_precision.png)

**Figure 4-16. Correlated sites supply less information about the mean.** (a) With four sites, a correlation of 0.5 raises the variance of the mean from 0.25 to 0.625 times the variance of one site. (b) The precision then equals that of 1.6 independent measurements. With perfect positive correlation, all four sites together supply the precision of just one.

<iframe src="../assets/animations/ch04-072.html" title="One randomized pair → Preserve each specimen → Five independent pairs" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![One randomized pair → Preserve each specimen → Five independent pairs](../assets/animations/ch04-072.png)

</iframe>

Within one randomized pair either treatment assignment could have occurred. Under the sharp null, swap labels while keeping all sites from each specimen together. The five independent binary choices generate 32 assignments that preserve within-specimen correlations.

### Testing Many Kinases

Suppose a study reports results for 100 kinases and every null hypothesis is true. With individually calibrated continuous p-values, the expected number below 0.05 is 100 × 0.05 = 5. This expectation follows by adding probabilities and does not require independence. It is easy to find one apparently impressive score by inspecting a long list.

The **false discovery rate** is the expected proportion of false rejections among all rejections, counting that proportion as zero when nothing is rejected. In the Benjamini–Hochberg procedure, sort m p-values from smallest to largest and find the largest rank i for which the value is at most iq/m, where q is the target rate. Reject through that rank. If no rank qualifies there are no rejections. For five values 0.006, 0.018, 0.031, 0.20 and 0.71 at q = 0.05, the cutoffs are 0.01, 0.02, 0.03, 0.04 and 0.05. The first two pass. A guarantee about the expected proportion over repetitions does not tell us which individual kinase is a false discovery. The usual guarantee assumes valid p-values and independence or specified forms of positive dependence. Shared substrates call for attention to both assumptions (Figure 4-17).

![Expected false positives → Cutoffs at ranks 1 to 5 → Rejected in the example](../assets/figures/ch04_fig17_passage_074.png)

**Figure 4-17. False positives and a ranked rejection rule.** With 100 true nulls and calibrated continuous p-values, the expected count below 0.05 is five. The separate five-kinase example uses rank-dependent cutoffs to select two discoveries.

<iframe src="../assets/animations/ch04-074.html" title="p-values then cutoffs → Rank three → Last passing rank" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![p-values then cutoffs → Rank three → Last passing rank](../assets/animations/ch04-074.png)

</iframe>

Compare each ordered p-value in the top row with its cutoff in the bottom row. The third value exceeds 0.03 and neither later rank qualifies. Rank two qualifies, so reject both hypotheses through rank two.

---

## How PHONEMeS Connects a Perturbation to a Site

Two kinases can share every measured substrate. Their enrichment scores will then be identical. An inhibitor directed at an upstream protein adds information about which paths could transmit a change. [PHONEMeS](https://saezlab.github.io/PHONEMeS/) was introduced in 2015 to combine perturbation measurements with candidate kinase and phosphatase interactions. In a time-resolved analysis of endothelin signaling, candidate paths connected a receptor to phosphosites through intermediate kinases and G proteins ([Schäfer et al. 2019, Molecular Systems Biology](https://doi.org/10.15252/msb.20198828)) (Figure 4-18).

![Candidate A → Same substrate set](../assets/figures/ch04_fig18_passage_080.png)

**Figure 4-18. A shared substrate pattern and an upstream intervention.** Two kinases with identical measured targets have identical substrate scores. The receptor and its candidate intermediates provide a separate source of evidence about how a perturbation might reach a site.

<iframe src="../assets/animations/ch04-080.html" title="Endothelin signaling → Candidate intermediates → Possible site response" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Endothelin signaling → Candidate intermediates → Possible site response](../assets/animations/ch04-080.png)

</iframe>

A **prior knowledge network** lists interactions allowed by the model. A missing edge can prevent the correct route from being considered. An edge in the network may have been observed in a different cell type. The experiment helps select among these possibilities.

### An Integer Decision About a Path

The integer linear programming implementation encodes discrete decisions with variables and linear constraints ([Gjerga et al. 2021, Journal of Proteome Research](https://doi.org/10.1021/acs.jproteome.0c00958)). Consider a reduced example in which an inhibited receptor can transmit change through kinase A to sites 1 and 2 or through B to site 2 alone. Let a and b be binary route indicators. The first site's predicted response is a. For the second site's indicator u, impose u ≥ a, u ≥ b and u ≤ a + b. These inequalities encode the logical OR. The indicator records whether a site responds, without assigning direction in this example (Figure 4-19).

![Route A → Route B](../assets/figures/ch04_fig19_passage_090.png)

**Figure 4-19. Two candidate routes to one responding site.** A can reach both sites, whereas B can reach only site 2. A measured lack of response at site 1 distinguishes the routes even when the model ignores the direction of the changes.

If only site 2 responds, route B alone matches both observations. If site 1 was never measured, either route alone fits. Assigning an unmeasured site a value of zero would introduce artificial evidence against A. A **penalty** charges a model for using additional routes. Suppose every disagreement costs one unit and every selected route costs 0.25. Table 4-2 shows how the optimum changes when we lose a measurement. A smaller score is better. The arithmetic isolates the trade-off between fit and simplicity in a reduced model.

**Table 4-2. Missing evidence creates two equally good explanations for a phosphosite response.**

| Selected route | Predicted sites | Cost if site 1 is unchanged | Cost if site 1 is missing |
|---|---|---:|---:|
| Neither | None | 1.00 | 1.00 |
| A | 1 and 2 | 1.25 | 0.25 |
| B | 2 | 0.25 | 0.25 |
| Both | 1 and 2 | 1.50 | 0.50 |

<iframe src="../assets/animations/ch04-090.html" title="Site 1 unchanged → Site 1 unmeasured" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Site 1 unchanged → Site 1 unmeasured](../assets/animations/ch04-090.png)

</iframe>

The size of the penalty is a scientific choice. If it exceeds the cost of leaving a single response unexplained, even the route to the only observed site may disappear. A sparsely connected network can reflect the criterion used to select it.

### Turning a Biological Rule Into an Optimization Problem

Why do the three inequalities in the example work? When a = b = 0 the upper bound forces u to zero. If either route is selected, one of the lower bounds forces u to one. When both are selected the upper bound allows two, but the binary restriction still permits only one. A shared site can be predicted once even when several paths reach it (Figure 4-20).

![Rows a, b and u → Bounds on binary u](../assets/figures/ch04_fig20_passage_095.png)

**Figure 4-20. A binary response shared by two routes.** The rows give the indicators a, b and u for four route choices. Either route can explain the response, and selecting both still produces one predicted response.

When site 1 is known to be unchanged and site 2 responds, the number of errors is a + (1 − u). Adding a cost λ per route gives the objective a + 1 − u + λ(a + b). At λ = 0.25 the B-only solution has cost 0.25. At λ = 1, selecting B and selecting neither route tie. If site 1 is unmeasured, dropping its error term makes A alone and B alone equally good whenever either is preferred to selecting no route. A small mathematical change represents a substantial difference in the evidence.

<iframe src="../assets/animations/ch04-095.html" title="Errors and route cost → Penalty λ = 0.25 → Penalty λ = 1" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Errors and route cost → Penalty λ = 0.25 → Penalty λ = 1](../assets/animations/ch04-095.png)

</iframe>

A network with r binary route choices has as many as 2 raised to r possible subsets before constraints are imposed. An integer optimization algorithm can exclude whole families of choices when their best attainable objective is already worse than that of a feasible solution. Finding the best permitted network establishes a property of the objective and constraints. An omitted route or a mistaken interaction can still change the biological conclusion.

### From Continuous Measurements to Evidence for a Response

An observed log ratio of −0.4 may be remarkable for one peptide and ordinary for another. In the original PHONEMeS formulation, measurements were evaluated against distributions for unperturbed and perturbed states ([Terfve et al. 2015, Nature Communications](https://doi.org/10.1038/ncomms9033)). Imagine two overlapping curves for a site's intensity. The height of each curve at the observed value is its probability density under that state. For a continuous measurement, the area over an interval gives the probability of landing in the interval. The height alone has units of inverse intensity.

A **likelihood ratio** compares how well the same observation fits two models. If the perturbed density is 0.12 and the control density is 0.03, the ratio in favor of perturbation is four. Its natural logarithm is about 1.39. Equal densities give a log ratio of zero. The original PHONEMeS score puts control in the numerator, so evidence for perturbation has a negative sign under that convention. This sign describes evidence for a state. The direction of the underlying phosphorylation change is a separate quantity (Figure 4-21).

![Density at −0.4 → Perturbed first → Control first](../assets/figures/ch04_fig21_passage_100.png)

**Figure 4-21. A density ratio and its sign convention.** At the same observed log ratio of −0.4, the perturbed density is four times the control density. Reversing the numerator reverses the sign of the log likelihood ratio.

<iframe src="../assets/animations/ch04-100.html" title="First density ratio → Independent evidence → Log evidence" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![First density ratio → Independent evidence → Log evidence](../assets/animations/ch04-100.png)

</iframe>

For independent observations the joint likelihood is a product. Taking logarithms turns that product into a sum. Two independent observations each favoring perturbation fourfold would give a ratio of 16. Two estimates derived from the same peptide can carry largely the same evidence. Adding them as independent terms would overstate the case.

### Tracing the Effects of mTOR Inhibition

In the original study two inhibitors of mTOR produced concordant changes at known substrates. The inferred network also linked responding sites whose upstream enzymes had yet to be established experimentally. The distinction matters. Recovering a known relationship checks whether the model can explain a familiar response. A predicted link to a new substrate generates a hypothesis, especially if an intermediate kinase can explain the same change (Figure 4-22).

![Previously supported → Candidate indirect route](../assets/figures/ch04_fig22_passage_110.png)

**Figure 4-22. Interpreting a response to mTOR inhibition.** A known substrate provides a check on the network. An unverified site may respond through a candidate intermediate, so concordance across two inhibitors alone cannot establish a direct target.

<iframe src="../assets/animations/ch04-110.html" title="Intended target → One possible route → Competing explanation" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Intended target → One possible route → Competing explanation](../assets/animations/ch04-110.png)

</iframe>

An inhibitor may engage several targets. If a model requires a long chain of poorly supported interactions from the intended target but a short route from another plausible target, the data motivate a comparison of those explanations. The result depends on which interactions the prior permits and how richly each candidate has been studied.

---

## A Route That Survives Omitted Measurements

One optimum can hide equally good routes. In repeated fits, omit a fraction of measured sites and count how often each candidate edge returns. An edge selected in 80 of 100 fits has a selection frequency of 0.8 under that resampling scheme. Its frequency may be high simply because the prior admits only one route to a well-measured site (Figure 4-23).

![Retained then omitted → Selection frequency](../assets/figures/ch04_fig23_passage_120.png)

**Figure 4-23. How often a candidate edge returns.** Of 100 fits with some site measurements omitted, 80 retain the edge and 20 omit it. The fraction describes the specified resampling scheme and the routes allowed by the prior.

<iframe src="../assets/animations/ch04-120.html" title="Distinctive and shared → Omit site 1 → Alternative still fits" loading="lazy" style="display:block;width:100%;height:290px;margin:1.5em 0 1em;border:0">

![Distinctive and shared → Omit site 1 → Alternative still fits](../assets/animations/ch04-120.png)

</iframe>

For a kinase with a strong negative substrate score, inspect which substrates support it, which other kinases share them and which paths survive omission of the strongest site. A separate perturbation that distinguishes two competing routes has more power to resolve the ambiguity than another measurement of their shared endpoint.
