# Chapter 2. Inferring Kinase Activity From Phosphoproteomics

An inhibitor reduces the abundance of a phosphorylated peptide by half. Its parent protein also falls by half. A second phosphopeptide falls by only a third, yet its parent protein stays constant. Which observation gives stronger evidence that regulation of phosphorylation has changed?

A **phosphosite** is an amino acid residue to which a phosphate group can attach. The mass spectrometer measures ions from peptides. Inferring the activity of a kinase from those ions requires two kinds of evidence. Several sites may change together because they share an enzyme. A set of changes may also reveal how a perturbation traveled through a signaling network.

---

## What the Mass Spectrometer Measures

For a well-localized site in a consistently measured peptide, a simple model of intensity is I = c × P × f. Here P is total protein abundance, f is the fraction of molecules carrying the modification, and c collects factors such as ionization efficiency. If c stays constant, the log₂ ratio of phosphopeptide intensities equals the log₂ protein ratio plus the log₂ ratio of modified fractions. Subtraction on a log scale removes a multiplicative abundance effect.

In Table 2-1 the first site's adjusted change is zero. The second site's adjusted change is log₂(2/3), approximately −0.585. This estimates a relative change in modification under the model. Absolute occupancy still requires a measurement that relates modified and unmodified molecules.

**Table 2-1. Parent protein abundance changes the interpretation of two simulated phosphopeptides.**

| Site | Peptide ratio | Protein ratio | Adjusted log₂ change |
|---|---:|---:|---:|
| S1 | 0.50 | 0.50 | 0.000 |
| S2 | 0.67 (rounded) | 1.00 | −0.585 |

A peptide with two candidate serines can carry an accurately measured phosphate whose position remains uncertain. Mapping that peptide to both serines as independent observations doubles the apparent evidence. Check the site localization, protein isoform and residue numbering before matching sites to a kinase database. Missing protein measurements also need a separate flag. Subtracting zero silently assumes a constant protein.

### Estimating the Contrast

In a paired experiment, calculate a treated-minus-control log intensity difference within each biological replicate. A mean difference of −1 on the log₂ scale corresponds to a twofold decrease. The standard error of that mean depends on variation between independent pairs. Technical injections help characterize instrument variation but cannot supply extra biological pairs.

### Two Enzymes Determine One Occupancy

A kinase transfers a phosphate group to a substrate. A phosphatase removes it. Let f be the fraction of substrate molecules carrying the phosphate. Only the remaining fraction 1 − f can accept it at this site. In a simple model the rate of addition is a(1 − f) and the rate of removal is bf. The positive constants a and b describe effective rates under the conditions of the experiment.

At steady state these rates are equal. Rearranging a(1 − f) = bf gives f = a/(a + b). With a = b = 1, half of the molecules carry phosphate. Doubling a raises occupancy to 2/3. Halving b instead gives exactly the same result. Even a perfectly measured occupancy cannot distinguish these explanations. If many substrates of one kinase move together, an explanation involving their common regulator becomes more plausible.

A substrate set often depends on evidence from other cell types. Proteins absent from the specimen cannot supply observations, and shared substrates can link the same measured change to several enzymes. The time after treatment also matters. An early loss and a later rebound can give a small average even when both changes are reproducible.

---

## A Substrate Set as a Readout of Activity

**Kinase-substrate enrichment analysis** (KSEA) asks whether measured substrates of a kinase shift together relative to the measured background. In acute myeloid leukemia cells, substrate patterns implicated activation of DNA-dependent protein kinase after inhibition of PI3K–mTOR signaling. A response in a second pathway could therefore coexist with suppression of the intended pathway ([Casado et al. 2013, Science Signaling](https://doi.org/10.1126/scisignal.2003573)).

### Where the Square Root Comes From

Let s be the mean log₂ change among m measured substrates, p the mean across all eligible sites and d their standard deviation. A commonly used score is z = (s − p)√m / d ([Wiredja et al. 2017, Bioinformatics](https://doi.org/10.1093/bioinformatics/btx415)). Under a simple independent background model, the variance of a sum of m observations is m times the variance of one. Dividing the sum by m divides its variance by m². The standard deviation of a mean is therefore d/√m.

Suppose a kinase has four measured substrates with mean −0.8. If p = −0.2 and d = 0.6, the result is −2. If every phosphosite falls by the same additional amount, both means move together and the score stays fixed. A near-zero score can accompany a major global change.

Consider a smaller experiment with eight measured changes, −1.1, −0.9, −0.7, −0.5, −0.3, 0.1, 0.4 and 0.6. The first four sites belong to one kinase. Their mean is −0.8 and the background mean is −0.3. How often could an arbitrary set of four sites differ from the background by at least 0.5 in either direction?

### An Exact Comparison With the Background

Choose four sites from eight. There are 8 × 7 × 6 × 5 ordered selections. Each group appears 4 × 3 × 2 × 1 times when order matters, leaving 70 distinct groups. The four smallest values have mean −0.8 and the four largest have mean 0.2. These two groups lie exactly 0.5 from the background mean. Every other group lies closer.

Only the two extreme groups among 70 are as far from the background as the observed group. Exchangeability is the assumption that makes this comparison meaningful. Sites on the same protein can move together. With equal pairwise correlation ρ, the independent variance of a mean is multiplied by 1 + (m − 1)ρ. For four sites and ρ = 0.5, the factor is 2.5. To preserve dependence in a treatment test, permute treatment labels within valid experimental blocks and recompute the contrasts and scores. Report substrate coverage and adjust for testing multiple kinases.

---

## How PHONEMeS Connects a Perturbation to a Site

Two kinases can share every measured substrate. Their enrichment scores will then be identical. An inhibitor directed at an upstream protein adds information about which paths could transmit a change. [PHONEMeS](https://saezlab.github.io/PHONEMeS/) was introduced in 2015 to combine perturbation measurements with candidate kinase and phosphatase interactions. In a time-resolved analysis of endothelin signaling, candidate paths connected a receptor to phosphosites through intermediate kinases and G proteins ([Schäfer et al. 2019, Molecular Systems Biology](https://doi.org/10.15252/msb.20198828)).

A **prior knowledge network** lists interactions allowed by the model. A missing edge can prevent the correct route from being considered. An edge in the network may have been observed in a different cell type. The experiment helps select among these possibilities.

### An Integer Decision About a Path

The integer linear programming implementation encodes discrete decisions with variables and linear constraints ([Gjerga et al. 2021, Journal of Proteome Research](https://doi.org/10.1021/acs.jproteome.0c00958)). Consider a reduced example in which an inhibited receptor can transmit change through kinase A to sites 1 and 2 or through B to site 2 alone. Let a and b be binary route indicators. The first site's predicted response is a. For the second site's indicator u, impose u ≥ a, u ≥ b and u ≤ a + b. These inequalities encode the logical OR. The indicator records whether a site responds, without assigning direction in this example.

If only site 2 responds, route B alone matches both observations. If site 1 was never measured, either route alone fits. Assigning an unmeasured site a value of zero would introduce artificial evidence against A. A **penalty** charges a model for using additional routes. Suppose every disagreement costs one unit and every selected route costs 0.25. Table 2-2 shows how the optimum changes when we lose a measurement. A smaller score is better. The arithmetic isolates the trade-off between fit and simplicity in a reduced model.

**Table 2-2. Missing evidence creates two equally good explanations for a phosphosite response.**

| Selected route | Predicted sites | Cost if site 1 is unchanged | Cost if site 1 is missing |
|---|---|---:|---:|
| Neither | None | 1.00 | 1.00 |
| A | 1 and 2 | 1.25 | 0.25 |
| B | 2 | 0.25 | 0.25 |
| Both | 1 and 2 | 1.50 | 0.50 |

The size of the penalty is a scientific choice. If it exceeds the cost of leaving a single response unexplained, even the route to the only observed site may disappear. A sparsely connected network can reflect the criterion used to select it.

### From Continuous Measurements to Evidence for a Response

An observed log ratio of −0.4 may be remarkable for one peptide and ordinary for another. In the original PHONEMeS formulation, measurements were evaluated against distributions for unperturbed and perturbed states ([Terfve et al. 2015, Nature Communications](https://doi.org/10.1038/ncomms9033)). Imagine two overlapping curves for a site's intensity. The height of each curve at the observed value is its probability density under that state. For a continuous measurement, the area over an interval gives the probability of landing in the interval. The height alone has units of inverse intensity.

A **likelihood ratio** compares how well the same observation fits two models. If the perturbed density is 0.12 and the control density is 0.03, the ratio in favor of perturbation is four. Its natural logarithm is about 1.39. Equal densities give a log ratio of zero. The original PHONEMeS score puts control in the numerator, so evidence for perturbation has a negative sign under that convention. This sign describes evidence for a state. The direction of the underlying phosphorylation change is a separate quantity.

For independent observations the joint likelihood is a product. Taking logarithms turns that product into a sum. Two independent observations each favoring perturbation fourfold would give a ratio of 16. Two estimates derived from the same peptide can carry largely the same evidence. Adding them as independent terms would overstate the case.

### Tracing the Effects of mTOR Inhibition

In the original study two inhibitors of mTOR produced concordant changes at known substrates. The inferred network also linked responding sites whose upstream enzymes had yet to be established experimentally. The distinction matters. Recovering a known relationship checks whether the model can explain a familiar response. A predicted link to a new substrate generates a hypothesis, especially if an intermediate kinase can explain the same change.

An inhibitor may engage several targets. If a model requires a long chain of poorly supported interactions from the intended target but a short route from another plausible target, the data motivate a comparison of those explanations. The result depends on which interactions the prior permits and how richly each candidate has been studied.

---

## A Route That Survives Omitted Measurements

One optimum can hide equally good routes. In repeated fits, omit a fraction of measured sites and count how often each candidate edge returns. An edge selected in 80 of 100 fits has a selection frequency of 0.8 under that resampling scheme. Its frequency may be high simply because the prior admits only one route to a well-measured site.

For a kinase with a strong negative substrate score, inspect which substrates support it, which other kinases share them and which paths survive omission of the strongest site. A separate perturbation that distinguishes two competing routes has more power to resolve the ambiguity than another measurement of their shared endpoint.
