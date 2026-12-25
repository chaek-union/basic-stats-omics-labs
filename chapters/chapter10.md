# Chapter 10. Bayesian Inference and Enrichment Tests

Two families each have a child with a new variant in the same gene. A laboratory studying autism finds a second new variant in the first child, this time in a different gene. Which observation matters more, two events in one child or two families with changes in one gene?

An enrichment test asks whether a class of variants occurs more often than expected. A laboratory can run the test even after removing every gene name from its records. The result depends on what the laboratory counts as an opportunity for a variant to occur. The background might consist of all detected mutations or of all children examined.

Now put the names back. Two events may be surprising in a gene that rarely mutates and quite ordinary in a gene with a large mutation target. Bayesian inference compares how well competing models predict those observations. Combining that evidence with a prior probability gives a probability of association for the gene.

<iframe src="../assets/animations/ch10-regroup.html" title="Following the same three variants from families to genes" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Following the same three variants from families to genes](../assets/animations/ch10-regroup.png)

</iframe>

Holding the three events fixed and sorting them by gene separates the two events in the first child while bringing the two families together at gene A.

---

## What Enters the Count?

A **de novo variant** (DNV) is a sequence change that arose anew in a lineage. In a study of parents and children, investigators usually start with a candidate allele observed in the child and undetected in both parents. The observations come from the tissues sampled. A parent can carry the allele in a small fraction of cells or in germ cells alone. A change that arose after fertilization may occur in only some of the child's cells.

### Reading Three Genotypes Together

At an autosomal site, suppose the child has 15 reads carrying the reference allele and 14 carrying the alternate allele. The mother has 32 reference reads and the father has 31. Now replace the father's 31 reads with a single reference read. The child's evidence for two alleles stays the same. How much evidence remains against transmission from the father?

Suppose the father is heterozygous and each read independently samples either copy with equal probability. The chance that all n reads show the reference allele is (1/2)ⁿ. It is about 4.7 × 10⁻¹⁰ for the father in **Figure 10-1a** and 1/2 for the same father in **Figure 10-1b**. These probabilities describe the reads under an assumed genotype. They do not give the probability that the father is heterozygous.

![Parental coverage changes the evidence for a de novo call](../assets/figures/ch10_fig01_trio_reads_v2.png)

**Figure 10-1. Parental coverage changes the evidence for a de novo call.** (a) Each line represents one read. The colored block marks the allele at the same site in each person. (b) With one paternal read, ordinary transmission remains plausible. (c) A father with germline mosaicism can transmit the allele even when his blood cells lack it. The two sperm illustrate possible genotypes. Their relative frequencies are unknown.

**Figure 10-1c** illustrates a limit of sequencing blood more deeply. An early mutation in a precursor of sperm cells can leave the alternate allele in some sperm and absent from blood. This is one form of **germline mosaicism**. The child could inherit the allele from that parent and still meet the study's criteria for a candidate DNV. The trio reads alone cannot establish when the mutation arose or which parent contributed the altered copy.

Sample identity, relationships and coverage from Chapter 7 enter the analysis before any counting begins. A site must offer a reasonable chance of detecting the allele in the child and excluding ordinary transmission from either parent. A missing parental call cannot establish absence.

### A Child Can Contribute More Than One Event

Imagine four families, each with one affected child, the proband, and one unaffected sibling. In a selected variant class the probands carry 2, 0, 1 and 2 events. Their siblings carry 0, 1, 0 and 0. The probands contribute five events spread over three carriers. The siblings contribute one event in one carrier.

Dividing five by four gives 1.25 events per proband. Dividing three by four gives a carrier proportion of 0.75. A rate can exceed one. A proportion cannot. The **variant burden** depends on the rule used to count variants and on the population or exposure used as the denominator.

Counting each carrier once changes the proband-to-sibling ratio from 5/1 to 3/1. The two extra events occur in families 1 and 4.

### Which Children Serve as Controls?

Siblings share parents and much of their genetic background. A comparison within families can account for some differences in ancestry and recruitment. Birth order, parental age at each birth and DNA quality can still differ. Several changes in one child can share a technical cause.

To compare carrier status, start with the children in Family 1 of **Figure 10-2**. The proband carries two qualifying variants and the sibling carries none. Family 3 has just one event, yet both families give the same answer to the paired question. Only the proband is a carrier.

![Each discordant pair contributes one observation](../assets/figures/ch10_fig02_discordant_pairs_v2.png)

**Figure 10-2. Each discordant pair contributes one observation.** A filled diamond marks the affected proband and an open diamond the unaffected sibling. Each amber tick denotes a qualifying event. Five proband events occur in three carriers. The single sibling event occurs in the remaining family. The diamonds show phenotype independently of carrier status.

A pair is **discordant** when exactly one child is a carrier. Pairs with two carriers or no carriers give no direction to the comparison. Here all four pairs are discordant. Under the null hypothesis that the labels are exchangeable within each pair, either child is equally likely to be the carrier. For independent families, the number X of proband carriers among the four discordant pairs follows a binomial distribution with four trials and probability 1/2 per trial.

There are four ways for exactly three probands to be carriers and one way for all four to be carriers. The 16 possible assignments are equally likely, so the one-sided tail probability is

P(X ≥ 3) = (4 + 1)/16 = 0.3125.

This is the exact form of McNemar's test for a directional alternative. A pooled table of carriers would discard the pairing.

Sequencing unrelated cases and controls without their parents provides a different comparison. It reveals rare alleles in each group. A rare allele in one adult could have been inherited through many generations. Establishing de novo status requires additional family evidence.

---

## Testing for Enrichment in a Fixed Mutation Pool

Turner et al. ([2017, Cell](https://doi.org/10.1016/j.cell.2017.08.047)) studied 516 families with one child with autism and an unaffected sibling. They found 28 severe de novo missense events in probands and 13 in siblings. They used a Combined Annotation Dependent Depletion (CADD) score of at least 30 to select the severe class. This score prioritizes variants by predicted impact. It does not establish that a particular change altered a protein in the child.

The authors explicitly counted events in this comparison. A child born to older parents may have a larger number of new mutations. If one group has more mutations of every kind, we might see more severe mutations in that group even when the fraction classified as severe is unchanged.

### The Four Cells of a Fisher Exact Test

**Table 10-1** reconstructs an event comparison using the autosomal single-nucleotide variant and small insertion or deletion totals from Turner et al. (2017), Table 1, as the reference pool. The severe missense counts come from their Results. The remaining cells follow by subtraction. This reconstruction makes the choice of background explicit.

**Table 10-1. Severe missense events within an autosomal mutation pool.**

| Child | Severe missense | Other events | All events |
|---|---:|---:|---:|
| Proband | 28 | 64,032 | 64,060 |
| Unaffected sibling | 13 | 63,470 | 63,483 |
| Total | 41 | 127,502 | 127,543 |

The odds of a severe classification in the proband pool are 28/64,032. In the sibling pool they are 13/63,470. Dividing gives an **odds ratio** of about 2.13. Its unit is easy to lose. The odds describe the classification of a mutation. They say nothing directly about the probability that a child with a severe mutation has autism.

Per 100,000 mutations, the severe counts are 100,000 × 28/64,060 ≈ 43.7 in probands and 100,000 × 13/63,483 ≈ 20.5 in siblings. These fractions use all mutations in each group. The odds use only the other mutations in the denominator.

### Why Sampling Without Replacement Matters

The **Fisher exact test** (FET) conditions on the row and column totals. Under the null hypothesis of equal severe fractions and exchangeable events, any 41 positions in the pool are equally likely to carry the severe labels. Of the 127,543 positions, 64,060 belong to probands. Once a position has received a label it cannot receive a second one.

Write C(n, k) for the number of ways to choose k distinct objects from n without regard to order. There are C(127,543, 41) possible sets of severe positions. To put exactly x in probands, choose x of their positions and the remaining 41 − x from the sibling pool. The **hypergeometric distribution** gives the fraction of possible sets with that allocation.

P(X = x) = C(64,060, x) × C(63,483, 41 − x) / C(127,543, 41).

A smaller pool makes the dependence easier to see: unlike coin flips, each draw without replacement removes one slot from the pool and shifts the proportion left for the next draw. Start with ten positions in each group. **Figure 10-3** tracks the chance of a case position on the next draw after zero to five successive draws from one group.

![Conditional case-draw trajectories and remaining pool composition after five consecutive draws](../assets/figures/ch10_fig03_successive_draws_v3.png)

**Figure 10-3. The next draw depends on the positions left in the pool.** (a) Both paths begin at 0.50 with ten positions in each group; each draw without replacement tilts the next-draw probability downward along case draws or upward along sibling draws. (b) After five consecutive draws from one group, the remaining 15 positions contain either 5 case slots (5/15 = 33.3%) or 10 case slots (10/15 = 66.7%).

<iframe src="../assets/animations/ch10-urn-path.html" title="Drawing five positions without replacement" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Drawing five positions without replacement](../assets/animations/ch10-urn-path.png)

</iframe>

Starting from a balanced pool, this sequence tracks one path of draws without replacement. After two case draws, a sibling draw brings the chance of a case back toward one half.

### The Odds Ratio Behind the Null

Let u and v be the probabilities that a mutation is severe in probands and siblings. Before conditioning on the severe total, model the two counts as independent binomial variables with group totals a and b. For a particular split x and s − x of s severe events, multiply the two binomial probabilities. Their dependence on x reduces to three factors.

Weight(x) = C(a, x) × C(b, s − x) × θˣ, where θ = [u/(1 − u)] / [v/(1 − v)].

To see why, moving one severe event from the sibling group to the proband group replaces one factor of (1 − u)v with u(1 − v). Everything else involving u or v is constant across allocations. Divide each weight by the sum of all permitted weights to obtain a probability. The smallest possible x is the larger of 0 and s − b. The largest is the smaller of a and s.

Under H₀, θ = 1. The sum of the combinatorial factors is C(a + b, s) because every set of s events has exactly one split. This recovers the hypergeometric law. A value of θ above one puts progressively greater weight on tables with many severe events in probands. Inverting the two one-sided tests over candidate values of θ gives an exact conditional confidence interval. The sample cross-product ratio and a conditional maximum likelihood estimate can differ in small samples.

For a visible example of this reweighting, take ten positions in each group and six qualifying labels. **Figure 10-4** compares equal odds with twofold odds.

![Doubling the odds moves the most likely split](../assets/figures/ch10_fig04_odds_tilt_v2.png)

**Figure 10-4. Doubling the odds moves the most likely split.** Each pair of points compares the probability of one allocation under two odds ratios. The mode shifts from three to four case events as the odds ratio increases from one to two.

### From One Table to a Tail

For an enrichment alternative specified in advance, add the probabilities for x from 28 through 41. The resulting one-sided **p-value** is about 0.0148. Turner et al. (2017) reported a nominal p-value of 0.01 and an odds ratio of 2.1. These rounded results agree with the reconstruction. A two-sided question would also admit departures in the opposite direction.

The calculation is exact under its sampling model. Several events may come from one child or from a cluster of nearby mutations. If those events share a tendency to be classified as severe, exchanging labels one event at a time gives an unreliable reference distribution. A family-level analysis can instead exchange the two children's complete records within each family when the design justifies that exchange. Conditioning on total mutations alone does not remove every effect of age or sequencing quality.

**Figure 10-5** separates the observed table from the more extreme tables. The first table alone supplies over half of the one-sided probability.

![The enrichment tail starts at 28](../assets/figures/ch10_fig05_hyper_tail_v2.png)

**Figure 10-5. The enrichment tail starts at 28.** (a) Under the null, about 21 of the 41 severe events fall in probands on average. Amber marks counts of 28 or more. (b) The enlarged tail separates the probability at 28 from those at 29 and above.

---

## Testing for Enrichment per Child

Suppose a second laboratory reports only qualifying events and the number of children examined. No total for other mutations is available. It can still ask whether the two groups have the same expected number of qualifying events per child.

### An Unequal Number of Children

Satterstrom et al. ([2020, Cell](https://doi.org/10.1016/j.cell.2019.12.036)) examined de novo protein-truncating variants (PTVs) in 1,447 genes with a **probability of loss-of-function intolerance** (pLI) of at least 0.995. A **protein-truncating variant** is predicted to shorten the encoded protein or disrupt its production. These genes show a marked depletion of predicted loss-of-function variants in reference populations. The study found 366 events in 6,430 affected children and 35 in 2,179 unaffected siblings.

The count ratio is 366/35, or about 10.46. The two groups differ in size by nearly a factor of three. The rates are 366/6,430 = 0.0569 and 35/2,179 = 0.0161 variants per child. The **rate ratio** is about 3.54. The same observations yield a different number once each child contributes an opportunity for mutation.

The group sizes account for the difference between the two ratios. The count ratio equals the rate ratio multiplied by 6,430/2,179.

### Conditioning Two Poisson Counts

Let X count qualifying events in cases and Y count them in controls. Under equal rates, suppose each group contributes independent events at rate r per child. For group sizes A and B, X and Y are independent and each follows a **Poisson distribution**, with respective means Ar and Br. Their sum has mean (A + B)r and also follows a Poisson distribution.

Condition on the observed total m. The probability of x events in cases is the probability of X = x and Y = m − x divided by the probability of X + Y = m. In the numerator the two Poisson factors contain exp(−Ar) × exp(−Br). Their product cancels exp(−(A + B)r) in the denominator. Both numerator and denominator also contain m factors of r. The factorials leave m! / [x!(m − x)!], which is C(m, x).

The result is a **binomial distribution** with m trials and success probability p₀ = A/(A + B). Here a success means that a qualifying event belongs to the case group. If an event can occur at any of the equally observed children, a larger group receives more events under the null.

Take equal groups with a mean of three events each. **Figure 10-6** keeps only outcomes with six events in total. Dividing each joint probability by the probability of a total of six rescales all seven probabilities by the same factor.

![Conditioning selects one diagonal of the joint distribution](../assets/figures/ch10_fig06_poisson_slice_v2.png)

**Figure 10-6. Conditioning selects one diagonal of the joint distribution.** (a) Darker cells represent larger joint probabilities for two independent Poisson counts with means of three. Outlines mark pairs that sum to six. (b) The labels count equally likely assignments out of 64. A three–three split accounts for 20 of them.

<iframe src="../assets/animations/ch10-diagonal-lift.html" title="Extracting the outcomes that total six" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Extracting the outcomes that total six](../assets/animations/ch10-diagonal-lift.png)

</iframe>

The diagonal singles out pairs that total six, and moving those pairs onto a common baseline exposes their conditional distribution. Even when both group means increase from 3 to 5—lowering P(total = 6) to 0.0631—rescaling preserves the exact same conditional probabilities.

### A Rate Ratio and Its Confidence Interval

Allow the case rate to be ρ times the control rate r. The two Poisson means become Aρr and Br. Repeating the cancellation gives a conditional probability p = Aρ/(Aρ + B). The unknown common scale r disappears even when ρ differs from one. Solving for ρ gives (B/A) × p/(1 − p).

For the PTV data the estimated case share is 366/401. The odds of a case event are 366/35, so multiplying by 2,179/6,430 recovers the rate ratio of 3.54. An equal-tailed 95% exact binomial confidence interval for p runs from 0.8807 to 0.9385. Transforming each endpoint by the same increasing function gives a rate ratio interval of about 2.50 to 5.17.

The interval comes from asking which candidate shares avoid rejection in both one-sided tests at 0.025. Its **coverage probability** is the fraction of intervals that contain the true value when sampling is repeated under the model. Sequencing coverage is a separate concept. The equal-tailed interval and a two-sided p-value ordered by individual outcome probabilities use slightly different tail conventions. For discrete data they need not give identical decisions at every boundary.

**Figure 10-7** shows why equal distances on a probability scale would give unequal distances on a rate ratio scale. The transformation becomes steeper as the case share approaches one.

![A symmetric change in case share can produce an asymmetric change in the rate ratio](../assets/figures/ch10_fig07_rate_interval_v2.png)

**Figure 10-7. A symmetric change in case share can produce an asymmetric change in the rate ratio.** (a) The three points map the lower limit, estimate and upper limit through the same transformation. (b) The exact 95% interval for the rate ratio extends farther above the estimate than below it. The dashed line marks equal rates.

### One Test Written Two Ways

For the 401 observed events, p₀ = 6,430/8,609 ≈ 0.7469. The null expectation is 401 × 0.7469 ≈ 299.5 case events. Using one half would give 200.5 and would make a large imbalance appear even more surprising.

Satterstrom et al. (2020) describe this comparison as a two-sided Poisson exact test. An **exact binomial test** on the conditional allocation gives the same result. Sum the probabilities of all counts whose null probability is no greater than that of 366. With this two-sided convention, the result is about 3.66 × 10⁻¹⁷, which rounds to the published 4 × 10⁻¹⁷. Doubling one tail need not reproduce this answer in an asymmetric distribution.

The lower tail ends at 221 case events. The upper tail starts at 366. Adding P(X ≤ 221) and P(X ≥ 366) gives the two-sided result even though the tails have different probabilities.

### A Different Trial in the Same Study

For a parent heterozygous at a rare autosomal variant, ordinary Mendelian segregation gives each child a one-half chance of receiving that allele. The study also counted 695 transmitted and 557 untransmitted rare PTVs in the same high-pLI group. Each informative parental allele now supplies a transmission opportunity. In the de novo analysis each observed new event supplied a group assignment.

The study combined some sex-specific and population-specific binomial results using Fisher's method. That procedure adds the negative logarithms of p-values and multiplies the sum by two. For independent continuous uniform null p-values, the reference distribution is chi-squared with two degrees of freedom per test. Discrete p-values can change the calibration. Fisher's method combines results across strata. Fisher's exact test starts with counts in a contingency table.

Of 1,252 informative alleles, 626 transmissions are expected under Mendelian segregation. Using the case fraction of 6,430/8,609 here would answer a question about new events in two cohorts.

### Six Events Under Two Null Models

Consider equal numbers of cases and sibling controls. Each group has ten recorded mutations of all kinds. Five of the six qualifying events are in cases. If six labels occupy distinct positions among those twenty mutations, the probability of five or more case labels is [C(10, 5) × C(10, 1) + C(10, 6)] / C(20, 6) = 2,730/38,760.

If the opportunity instead comes from equally sized cohorts under the independent Poisson model, each of the six events has probability one half of arising in cases. Six allocations put exactly five events in cases and one puts all six there. The one-sided probability is 7/64. **Figure 10-8** shows how the finite pool narrows the distribution. After a case position is taken from that pool, fewer case positions remain available.

![A finite pool makes extreme splits less likely](../assets/figures/ch10_fig08_conditional_tails_v2.png)

**Figure 10-8. A finite pool makes extreme splits less likely.** (a) Five or six case events have combined probability 0.0704 under sampling without replacement and 0.1094 under independent assignment. (b) As the balanced pool grows, the variance of the count approaches 1.5.

### How Much Does Fixing the Pool Change?

Both six-event models have mean three. Their variances differ. For independent assignments with case probability p, each indicator has variance p(1 − p). Adding m independent indicators gives variance mp(1 − p). For six fair assignments the result is 1.5.

For draws without replacement from M positions, the chance of another case after a case draw is (Mp − 1)/(M − 1). The covariance of two indicators is therefore p × (Mp − 1)/(M − 1) − p² = −p(1 − p)/(M − 1). The variance of their sum includes m(m − 1) ordered covariance terms. The result is mp(1 − p) × (M − m)/(M − 1).

With M = 20 and m = 6 this gives 1.5 × 14/19 ≈ 1.105. With 41 labels in 127,543 positions the correction factor is about 0.9997. The numerical difference between the two distributions then becomes small if the probabilities also match. The choice of background can still matter greatly. In one design p comes from all mutation counts and in the other from exposure.

When all six positions in a balanced pool receive a label, the count in cases must be three. The variance is zero. With 100 positions it has already risen to 1.5 × 94/99 ≈ 1.424.

### When a Sample Size Is a Poor Measure of Exposure

Suppose cases and controls each number 1,000, but only half of the targeted sequence can be evaluated in control trios. With the same mutation rate throughout the target, the effective opportunities are in the ratio 2 to 1. The expected case share is then 2/3. With context-dependent mutation rates, each callable base contributes its own expected mutation probability. Summing those probabilities gives a more appropriate exposure than the number of bases alone.

At 75% coverage in controls the same reasoning gives 1,000/(1,000 + 750) = 4/7. A difference in detection alone can mimic enrichment.

The two frequentist tests quantify how unusual a discrepancy would be under a specified null model. A small p-value for a class can arise from modest effects spread across many genes or from large effects in a few. To distinguish those explanations we need the gene names again.

### A Regression Model for Unequal Opportunities

Let Yᵢ count qualifying events in child i and Eᵢ be that child's positive callable exposure. A Poisson regression can keep the individual records. Write Dᵢ = 1 for a case and 0 for a control. Let zᵢ be paternal age centered at a reference age. One model for the mean mᵢ is

log(mᵢ) = log(Eᵢ) + α + βDᵢ + δzᵢ.

The **offset** log(Eᵢ) has coefficient fixed at one. Doubling exposure doubles the expected count. The intercept α gives the log rate in controls at the reference age, and exp(β) is the case-to-control rate ratio at the same age. The slope δ is the change in the log rate for each additional year of paternal age. The null hypothesis is β = 0. Without the age term, fitting one rate to each group gives total events divided by total exposure in that group.

If siblings share an unobserved family rate, write a separate intercept for each family. Conditioning on the family's total events removes this intercept. For a pair with exposures E₁ and E₀ and no age difference in the model, the probability that a family event falls in the proband becomes E₁ exp(β)/[E₁ exp(β) + E₀]. A family with zero events contributes no allocation information. This conditioning uses the pairing that the pooled analysis lost.

An excess of variation between children can make Poisson standard errors too small. A negative binomial model allows the variance to exceed the mean, for example mᵢ + κmᵢ² with κ positive. Correlation between siblings is a separate issue. A family effect or uncertainty estimates clustered by family address dependence. These are extensions for study design, separate from the published exact comparisons.

Take pairs with proband-to-sibling exposure ratios of 1/2, 1 and 2. **Figure 10-9** compares equal rates with a twofold rate ratio at those same exposures.

![An exposure imbalance can offset a rate difference](../assets/figures/ch10_fig09_family_exposure_v2.png)

**Figure 10-9. An exposure imbalance can offset a rate difference.** The dashed line marks equal allocation. At twice the event rate, a proband with half the exposure has the same expected share as a sibling. The lower curve also describes the effect of incomplete coverage at equal rates.

---

## Two Events in One Gene

Suppose two unrelated probands each carry a de novo PTV in the same gene. What would we expect to see if variants in that gene had no effect on the chance of entering the case group?

### The Mutation Rate of a Gene

A long coding sequence offers many places for a mutation. Only some changes create stop codons, disrupt an essential splice site or shift the reading frame. Even among these changes the local DNA sequence affects the chance of mutation. Adding the probabilities of eligible changes gives a rate specific to the gene and variant class.

Take a short stretch of a coding strand, 5′-ATG GCT CAG GGT TAA-3′, and count only single-base changes that introduce a premature stop. Under the [standard genetic code](https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi#SG1), CAG encodes glutamine. Replacing its first C with T gives TAG, a stop codon. Replacing its final G with A gives CAA, which still encodes glutamine. **Figure 10-10** shows why two substitutions in the same codon contribute differently to the rate.

![Only one substitution in CAG creates a stop](../assets/figures/ch10_fig10_codon_targets_v2.png)

**Figure 10-10. Only one substitution in CAG creates a stop.** The aligned rows show a hypothetical coding strand read from left to right. The colored base marks each substitution. The circles show the amino acids encoded before the first stop. The synonymous change leaves the amino acid sequence intact.

There are nine possible single-base substitutions in CAG, three alternatives at each of three positions. Of those nine, only the C to T change at the first position contributes to the stop-gain rate. Its contribution is the probability of that particular change in its sequence context. Counting one opportunity out of nine gives no reason to assign it a probability of 1/9.

Let μ be the per-generation probability of a qualifying mutation in one transmitted copy of an autosomal gene. A cohort of N fully observed trios contributes two parental copies per child. Under the null the expected count is λ = 2Nμ. A rate supplied per child already includes both copies. Multiplying such a rate by two again would double the expected count.

For 10,000 trios, let gene A have μ = 0.000005 and gene B have μ = 0.00005. Their expected counts are 0.1 and 1. These two genes and all parameter values in the calculations that follow are hypothetical.

### How Surprising Are Two Events?

For a Poisson variable with mean λ, the probabilities of zero and one event are exp(−λ) and λ exp(−λ). Subtract both from one to find the probability of two or more events. It is about 0.00468 for gene A and 0.264 for gene B. Thus a frequentist gene test can account for gene-specific mutation rates too.

A different question asks how well two models predict exactly the count we saw. Suppose the risk model multiplies the expected count by γ. For the moment set γ to six. Gene A now has mean 0.6 and gene B has mean 6. Observing two events is quite plausible under the first alternative. In the second gene the same observation falls well below the alternative mean.

For any gene the upper tail at two is P(X ≥ 2) = 1 − (1 + λ) exp(−λ). A likelihood for exactly two events uses just P(X = 2).

<iframe src="../assets/animations/ch10-recurrence-window.html" title="Separating an exact count from a recurrence tail" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Separating an exact count from a recurrence tail](../assets/animations/ch10-recurrence-window.png)

</iframe>

As the expected count rises, some probability moves past two events. The chance of exactly two events eventually falls while the chance of at least two keeps rising.

### Power to Detect Recurrence

Consider a rule that flags a gene whenever it has at least two events. For gene A under a sixfold effect the mean rises from 0.1 to 0.6. The probability of crossing the threshold is 1 − exp(−0.6) × 1.6 ≈ 0.122. This is the power of that particular rule at that effect size. Most such genes would still have fewer than two events.

Double the cohort. The alternative mean becomes 1.2 and power rises to about 0.337. The null mean also doubles, from 0.1 to 0.2. The false positive probability for that gene rises from 0.00468 to about 0.0175. A fixed recurrence threshold becomes easier to reach under both hypotheses. A gene-specific significance test can adjust its critical count as exposure grows.

**Figure 10-11** keeps the decision rule fixed as the number of trios doubles. The null curve gives the cost of the gain in power.

![A fixed recurrence threshold responds to mutation opportunity](../assets/figures/ch10_fig11_recurrence_power_v2.png)

**Figure 10-11. A fixed recurrence threshold responds to mutation opportunity.** (a) Both panels use a logarithmic probability scale. The points locate genes A and B in 10,000 trios under the null. (b) For gene A the chance of at least two events increases with cohort size under both models. The null curve gives the false positive probability and the sixfold curve gives power.

### A Likelihood Ratio for a Specified Effect

The Poisson probability of exactly two events is exp(−λ) × λ² / 2. Replace λ by γλ in the numerator of a **likelihood ratio** and divide by the original probability in the denominator. The factors λ² and 2 cancel.

LR(γ) = exp[−λ(γ − 1)] × γ².

For gene A, LR(6) = exp(−0.5) × 36 ≈ 21.84. For gene B, LR(6) = exp(−5) × 36 ≈ 0.243. In gene B a sixfold effect predicts the observation less well than the null does. Even though two exceeds the null mean of one, a large proposed effect can overshoot the observation.

For x events, the corresponding log likelihood ratio is x log(γ) − λ(γ − 1), using natural logarithms. Each additional event adds log(γ). Every extra unit of expected background subtracts γ − 1. This second term is why a well-observed gene with zero events can supply evidence against a large effect.

The likelihood ratio reaches its maximum when the predicted count equals two. **Figure 10-12** shows why a sixfold effect can still be too small for the best fit in gene A and too large in gene B.

![A larger effect can predict the data less well](../assets/figures/ch10_fig12_effect_curve_v2.png)

**Figure 10-12. A larger effect can predict the data less well.** (a) With λ = 0.1 the maximum occurs at γ = 20. (b) With λ = 1 the maximum occurs at γ = 2. The horizontal dashed line marks one. The panels use different vertical scales.

---

## Bayesian Inference With TADA

A small enrichment p-value tells us how rarely a specified null model produces a result at least as extreme as the one observed. To ask how probable an association is after observing the data, we also need a model for associated genes and a prior probability of association.

He et al. ([2013, PLOS Genetics](https://doi.org/10.1371/journal.pgen.1003671)) developed **TADA** (Transmission And De novo Association) to evaluate evidence for a gene across families and unrelated samples. Under H₀ the gene has no effect in the model. Under H₁ the effect size of risk-gene variants can vary across genes and variant classes. Data on many genes help specify plausible effect sizes for a class of variants. A single gene with two observations need not supply a precise estimate of its own effect.

### Averaging Over Possible Effects

Suppose the **prior distribution** under H₁ assigns equal probability to γ = 2 and γ = 6. The probability of the observed data under H₁ is the average of the two probabilities. This weighted average is a **marginal likelihood**. Dividing it by the probability under H₀ gives the **Bayes factor** (BF) in favor of H₁.

BF = [P(data | γ = 2) + P(data | γ = 6)] / [2 × P(data | γ = 1)].

The denominator is common to the two possible effects, so we can average the two likelihood ratios. For gene A, BF = (3.619 + 21.835)/2 ≈ 12.73. For gene B, BF = (1.472 + 0.243)/2 ≈ 0.857. Choosing the best-fitting effect for each gene would discard the probability that the risk model had assigned to other outcomes.

The two possible effects make the averaging visible. The original TADA model uses continuous distributions, including gamma distributions for relative risks, and integrates over uncertain allele frequencies for inherited variation. Its parameters describe groups of genes. The worked example isolates the de novo term and uses no fitted autism risk estimates.

Let w be the probability of the sixfold effect under H₁. **Figure 10-13** varies w from zero to one while keeping the two observed events fixed. The slope changes sign between genes.

![The prior weight on large effects changes the evidence in opposite directions](../assets/figures/ch10_fig13_prior_weight_v2.png)

**Figure 10-13. The prior weight on large effects changes the evidence in opposite directions.** The points mark equal weights on the twofold and sixfold effects. As the weight on the sixfold effect grows, the Bayes factor rises for gene A (a) and falls below one for gene B (b). The dashed lines mark equal evidence.

### Replacing Two Effects With a Continuous Distribution

Let γ follow a gamma distribution with shape a and rate b under H₁. The rate convention matters. Its mean is a/b and its variance is a/b². Its density at a positive value γ is proportional to γ raised to the power a − 1, multiplied by exp(−bγ). The normalizing constant is b raised to the power a divided by Γ(a), where Γ(a) = (a − 1)! for positive integer a.

For x de novo events the Poisson likelihood contributes x more factors of γ and a factor exp(−λγ). Multiplying by the prior therefore produces another gamma density after normalization. Its shape is a + x and its rate is b + λ. Conditional on H₁ the posterior mean effect is (a + x)/(b + λ).

Take a = 2 and b = 0.5. The prior mean is four. Two events give a mean of 4/0.6 ≈ 6.67 for gene A and 4/1.5 ≈ 2.67 for gene B. Both started with the same distribution. The mutation opportunities determine how far the data move it.

The two observations add the same amount to the shape in both genes. The larger expected count in gene B increases the rate parameter more.

### Integrating the De Novo Likelihood

A continuous effect prior gives a de novo Bayes factor by averaging LR(γ) over that density. For x = 2, the integrand contains γ raised to the power a + 1 and exp[−(b + λ)γ]. Its integral over positive γ contributes Γ(a + 2) divided by (b + λ) raised to the power a + 2. The ratio Γ(a + 2)/Γ(a) reduces to a(a + 1).

For a = 2 the expression simplifies to BF = exp(λ) × 6b² / (b + λ)⁴. With b = 0.5 the values are 12.79 for gene A and 0.805 for gene B. Both the earlier two-point prior and this continuous prior have mean four. They assign different weights to effects near one and to very large effects, so their integrated likelihoods differ. The posterior odds calculation below returns to the two-point prior.

A gamma distribution has positive support, including values below one. Excluding those values or shifting the distribution would change the integral. This closed form describes an unshifted gamma prior and the de novo component alone.

In **Figure 10-14** the area under each curve gives the contribution of the displayed range to the Bayes factor. The curves extend beyond the right edge. For gene B the product peaks at a much smaller relative risk.

![The integral weighs each effect by its prior density](../assets/figures/ch10_fig14_integrand_v2.png)

**Figure 10-14. The integral weighs each effect by its prior density.** (a) The integrand for gene A peaks at γ = 5. (b) For gene B the peak moves to γ = 2. The vertical scales differ.

### From Evidence to Probability

How common are risk genes among the genes being tested? Let π denote that prior probability. Expressing a probability as odds, π/(1 − π), simply states how many associated genes are expected for every non-associated gene, so multiplying the prior odds by the Bayes factor updates the evidence directly into posterior odds. Converting odds back to probability gives

P(H₁ | data) = π × BF / [(1 − π) + π × BF].

Take π = 0.05, giving prior odds of 1 to 19. Gene A's posterior odds are 12.73 to 19, so its **posterior probability** is about 40.1%. Gene B's is about 4.3%. **Figure 10-15** shows how the posterior changes if the genes come from a set with a different prior probability of association.

![The same prior leads to different posterior probabilities](../assets/figures/ch10_fig15_gene_evidence_v2.png)

**Figure 10-15. The same prior leads to different posterior probabilities.** Each curve holds the two-point effect distribution fixed and varies the prior probability of association. The dashed line marks no update. At a prior of 5%, two events raise the probability for gene A to 40.1% and lower it for gene B to 4.3%.

Keeping gene A's BF fixed and reducing π to 0.01 gives 12.73/(99 + 12.73), or about 11.4%. The two prior choices answer separate questions. One assigns weights to effects among risk genes. The other describes how often a tested gene belongs to that group.

<iframe src="../assets/animations/ch10-odds-route.html" title="Updating the odds for gene A with a second sample" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Updating the odds for gene A with a second sample](../assets/animations/ch10-odds-route.png)

</iframe>

With the prior fixed at 5%, the first sample gives gene A a Bayes factor of 12.73. A second sample, independent under both models, contributes a further factor of three starting from the odds after the first sample.

### How an Inherited Allele Contributes

An allele observed in several affected children may simply be common in their population. For a rare inherited allele, let q denote the population frequency of the heterozygous genotype. In a simple rare-variant approximation, N unaffected controls supply an expected Nq observations. The same number of cases supplies about Nqγ. An excess in both groups can point to a larger q. A disproportionate increase in cases can support a larger γ.

Family data also provide a comparison. A heterozygous parent carries a copy that could be transmitted or withheld. Among families recruited through an affected child, transmission of a risk allele can exceed the Mendelian expectation. The original model uses both transmitted and untransmitted counts to learn about frequency and risk. In contrast, the de novo term draws its baseline from the mutation process.

Suppose each group contains 1,000 people. **Figure 10-16** compares three (q, γ) pairs, (0.001, 1), (0.002, 1) and (0.001, 2). The last two predict the same case count but different control counts.

![Two combinations of frequency and relative risk predict the same case count](../assets/figures/ch10_fig16_carrier_frequency_v2.png)

**Figure 10-16. Two combinations of frequency and relative risk predict the same case count.** The curves join combinations with the same expected number of carriers among 1,000 cases. Two points on the upper curve predict two case carriers. Their horizontal positions imply different numbers of carriers among 1,000 controls.

### Five Counts in the Original Model

Write D for the number of affected trios, A for the number of unrelated cases and B for the number of unrelated controls. For one gene and variant class, let Xd count de novo events, Xt transmitted copies, Xu untransmitted copies, Xc carriers among unrelated cases and Xr carriers among unrelated controls.

A child with genotype 0/1 carries one reference allele (0) and one alternate allele (1). Which count increases by one? In **Figure 10-17**, compare the first two children. Both carry the alternate allele, but only the second has a parent who carries it. In the third family the affected child has genotype 0/0. The father's alternate allele still contributes to the analysis through Xu.

![Family genotypes distinguish three sources of evidence](../assets/figures/ch10_fig17_variant_counts_v2.png)

**Figure 10-17. Family genotypes distinguish three sources of evidence.** (a) Read each trio from parents to affected child. The first pattern supports a de novo call after genotype checks. The next two show transmission and nontransmission. (b) The two unrelated carriers contribute to Xc and Xr according to case status. Blue diamonds mark affected individuals. Amber marks the alternate allele.

**Table 10-2** gives the rare-variant approximation of He et al. (2013). Here q is the population frequency of qualifying heterozygotes. For a very rare allele at frequency f under random mating, q = 2f(1 − f) ≈ 2f.

**Table 10-2. Expected counts under the original rare-variant model.**

| Observation | Null mean | Mean at relative risk γ |
|---|---:|---:|
| Xd, de novo | 2Dμ | 2Dμγ |
| Xt, transmitted | Dq | Dqγ |
| Xu, untransmitted | Dq | Dq |
| Xc, unrelated cases | Aq | Aqγ |
| Xr, unrelated controls | Bq | Bq |

Why does Dq appear in both transmission rows under the null? Two parents per family give approximately 2Dq heterozygous parents. Each has probability one half of transmitting the allele. Recruitment through an affected child changes the balance when the allele changes risk. Under the approximation, conditioning on Xt + Xu gives transmission probability γ/(1 + γ). A twofold effect predicts two transmissions for every nontransmission.

The approximation treats qualifying heterozygotes as rare, neglects double carriers and uses the population frequency as the control baseline. For example, the carrier probability among cases from a population with carrier fraction q and relative risk γ is qγ/(1 − q + qγ) by Bayes' rule. Replacing the denominator by one requires q(γ − 1), the product of q and the excess relative risk, to be small. For common variants or very large effects this simplification can fail.

### The Joint Likelihood and the Frequency Integral

Combine X₁ = Xt + Xc and X₀ = Xu + Xr. Define N₁ = D + A and N₀ = D + B. With comparable frequencies and effects across samples and conditionally independent Poisson counts, the joint likelihood is

L(q, γ) = Pois(Xd | 2Dμγ) × Pois(X₁ | N₁qγ) × Pois(X₀ | N₀q).

Here Pois(x | m) is the Poisson probability of x events with mean m. Counts add because independent Poisson variables have a Poisson sum. The simplification would lose information if, for example, the unrelated controls came from a population with a different baseline q. Separate frequency parameters can retain that distinction.

Under H₀ set γ = 1 and integrate L(q, 1) against the null density for q. Under H₁ first average L(q, γ) over the alternative frequency density and then average the result over the effect density. The original model allows frequency distributions to differ between risk and other genes. Purifying selection can make damaging variants scarce in risk genes.

For a gamma frequency prior of shape c and rate d, collect the factors involving q. With s = X₁ + X₀ the power of q is c + s − 1 and its exponential rate is d + N₁γ + N₀. Integration gives the factor Γ(c + s) divided by (d + N₁γ + N₀) raised to the power c + s, times the prior normalizer. The count term also retains γ raised to X₁. The gamma approximation places negligible mass above one only when it concentrates on very rare frequencies.

### Three Carriers Among Cases and One Among Controls

Take N₁ = N₀ = 1,000, X₁ = 3 and X₀ = 1. Compare a fixed γ = 2 with γ = 1. Conditional on four total observations (combining transmitted copies and case carriers in X₁ with untransmitted copies and control carriers in X₀), the probability of allocation to X₁ changes from 1/2 to 2/3. The ratio of the two binomial probabilities for X₁ = 3 is (2/3)³ × (1/3) divided by (1/2)⁴, or about 1.58. The common combinatorial term cancels.

Now retain the information in the total count. Give q the same gamma prior under both models with c = 1 and d = 1,000. Its mean is 0.001. The integrated likelihood ratio for this inherited component is 2³ × (3,000/4,000)⁵ ≈ 1.90. The numerator inside the parentheses is d + N₁ + N₀. The denominator is d + 2N₁ + N₀. The exponent is the prior shape plus four observations.

Conditioning removed the information that four observations occurred in total. Integrating used that information through an assumed frequency distribution. If the same γ also governs de novo events, the next step is to multiply the two likelihoods for each γ before averaging over γ.

For a prior rate d the ratio is 8 × [(d + 2,000)/(d + 3,000)]⁵. At d = 500, 1,000 and 2,000 it is about 1.49, 1.90 and 2.62, respectively. The conditional ratio stays at 1.58 because it does not use the total.

### Learning About Rare Effects Across Genes

A separate fitted frequency for a gene with no control carriers can land at zero. An estimated rate ratio can then diverge. The **hierarchical model** uses the collection of genes to estimate parameters of distributions, called **hyperparameters**. Genes retain their own mutation rates and counts.

For gene g, let m₀g and m₁g be the two marginal likelihoods. Before the gene's status is known, its probability of producing the data is (1 − π)m₀g + πm₁g. Under independence across genes, add the logarithms of these mixture probabilities to form the genome-wide log likelihood. In the original analysis, He et al. (2013) used an estimate of the proportion of risk genes and fitted prior parameters by maximizing the marginal likelihood.

This **empirical Bayes** step borrows information from many sparse observations. Treating fitted parameters as known can understate uncertainty. A useful sensitivity analysis changes the assumed risk-gene proportion and the spread of effects, then examines which genes move across the reporting threshold.

Consider ten independent genes with fixed Bayes factors, 12.73 for gene A and 0.2 for each of nine others. At a given π, dividing the mixture likelihood by its value at π = 0 gives 1 + π(BF − 1) for each gene. In **Figure 10-18**, the gain from gene A competes with nine small losses.

![An isolated signal and a group of weak negatives favor different risk-gene fractions](../assets/figures/ch10_fig18_shared_fraction_v2.png)

**Figure 10-18. An isolated signal and a group of weak negatives favor different risk-gene fractions.** (a) The log likelihood for gene A increases with π. (b) Adding the nine other contributions shifts the maximum of the sum to about 4.83%. Both curves show the change from π = 0. The vertical scales differ.

### When Bayes Factors Can Be Multiplied

Suppose independent evidence from a second sample gives gene A a BF of 3. Multiplying the two Bayes factors requires the datasets to be independent under each hypothesis once all unknown parameters have been averaged out. Under that assumption the joint BF is 12.727 × 3 ≈ 38.18. With prior odds of 1 to 19, the updated probability is about 66.8%. A second BF below one would pull the odds in the other direction.

There are two ways the product can go wrong. The same child can enter a family study and a case series. Counting the same variant twice would credit a single observation twice. Independence at each fixed effect size is insufficient. Even with distinct samples, a shared unknown relative risk can couple the two likelihoods. In that case multiply the likelihoods at each shared effect size and then integrate once. Multiplying separately averaged likelihoods would effectively draw a new effect for each sample.

Suppose instead that both independent cohorts observe two events in gene A, each with λ = 0.1. **Figure 10-19** compares drawing an effect once for the gene with drawing it twice. Averaging the two diagonal products gives 244.94. Averaging all four products gives 161.98. The difference is the variance of the single-sample likelihood ratio under the two-point prior.

![Two-by-two likelihood-ratio product heatmap and combined Bayes factor bars under independent versus shared effects](../assets/figures/ch10_fig19_shared_effect_v3.png)

**Figure 10-19. A shared effect restricts which pairs can contribute.** (a) Each tile gives the product of the two cohort likelihood ratios (13.10, 79.03 and 476.77), shaded on a logarithmic scale; heavy outlines mark the two shared-effect diagonal tiles (weight 1/2 each) rather than all four cells (weight 1/4 each). (b) Averaging only the diagonal gives a combined Bayes factor of 244.94 compared with 161.98 across all four cells.

<iframe src="../assets/animations/ch10-coupled-effects.html" title="Restricting two cohorts to one shared effect" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Restricting two cohorts to one shared effect](../assets/animations/ch10-coupled-effects.png)

</iframe>

Each allowed combination pairs the two cohort effects. Sharing one effect removes both mixed pairs and doubles the weight of each remaining pair while both cohorts still contribute distinct observations.

### Allowing for Uninformative Missense Changes

The original application also allowed a predicted severe missense class to include changes with little effect. He et al. (2013) used a class weight w = 0.55. In their combination rule the missense contribution is w × BFmissense + (1 − w) × 1. The neutral component contributes one because it predicts the same data as the null.

If the unadjusted missense factor is 3, the weighted contribution is 0.55 × 3 + 0.45 = 2.10. Multiplying by a loss-of-function factor of 12.727 gives about 26.73. The earlier calculation gave the second sample full weight. Using that product for this mixture would give the missense evidence too much weight.

With weight zero the gene retains its original factor of 12.73. With weight one it receives the full product, 38.18.

---

## What Changed Across Autism Studies?

A deletion can remove one copy of several genes at once. A missense variant may change a single amino acid. Neither the number of genes touched by a deletion nor a prediction score tells us how much weight that observation deserves. Different versions of TADA made different choices about this problem.

### Sanders and Small De Novo Deletions

Sanders et al. ([2015, Neuron](https://doi.org/10.1016/j.neuron.2015.09.016)) asked whether genes affected by small de novo deletions also showed an excess of disruptive sequence variants. They used a boundary of seven genes to distinguish small from large copy number changes. A small deletion localizes a candidate effect to relatively few genes. A large deletion may alter dosage at many genes together.

Consider three unrelated children in **Figure 10-20**. The first child's deletion removes one copy of each of eight genes. The second child's deletion spans just E and F. Both genes lose a copy together in each child, so even the shorter deletion leaves them tied. A protein-truncating variant (PTV) in F in a third child gives us a way to distinguish them. To assess the strength of that evidence we need the expected rate of PTVs in F.

![Independent sequence evidence can distinguish genes in a deletion](../assets/figures/ch10_fig20_deletion_overlap_v2.png)

**Figure 10-20. Independent sequence evidence can distinguish genes in a deletion.** Letters A through J represent hypothetical genes in genomic order. Each amber bar marks the interval lost from one chromosome in a different child. The blue marker locates a PTV in F. The overlap makes F a candidate and leaves open a contribution from E or other genes.

The authors combined exome evidence with small de novo deletions and identified 65 genes at a false discovery rate threshold of 0.10. Of 27 genes that had not met that threshold in the independent datasets, 21 crossed it through combined analysis and six through adding small deletions. The authors also identified eight copy number loci. Two overlapped the gene list at *NRXN1* and *SHANK3*, giving 65 + 8 − 2 = 71 distinct loci. A region can contain several genes, and its association need not identify which one accounts for the signal.

### Satterstrom and the Predicted Impact of a Variant

The 366 and 35 events came from a burden comparison across 1,447 genes. For gene discovery, Satterstrom et al. (2020) used pLI as a continuous predictor of effects for PTVs. They divided de novo missense variants into two severity classes using MPC, a score that combines missense badness, PolyPhen-2 and regional constraint. One class had scores from 1 up to but excluding 2. The other had scores of at least 2.

Consider two different premature stops in the same gene. The predicted polypeptides can end at different positions, yet the gene supplies the same pLI for both PTVs. Now consider two substitutions that each change one amino acid. Their MPC scores can differ even when they occur in the same gene. **Figure 10-21** locates each predictor on the biological object it describes.

![Gene constraint and substitution scores apply at different scales](../assets/figures/ch10_fig21_constraint_units_v3.png)

**Figure 10-21. Gene constraint and substitution scores apply at different scales.** (a) The bracket spans the gene, and the two PTV residue tracks predict different lengths of translated sequence if the transcripts escape degradation. (b) Each amber residue block replaces a different amino acid in the same protein, placing the two hypothetical substitutions in different MPC classes. Each row represents a separate allele.

The pLI cutoff of 0.995 selected genes for the earlier burden comparison. Treating pLI as continuous in the gene model lets the predicted PTV effect vary across genes. Neither score establishes that an individual variant causes autism.

The gene model used de novo PTVs and both missense classes, together with PTVs in unrelated cases and controls. The transmitted variants examined in the burden analysis were excluded from this gene model. The analysis identified 102 genes at a false discovery rate threshold of 0.10. The frequentist comparison and the Bayesian analysis appeared in the same study because they addressed different biological questions.

### Fu and the Evidence From Unaffected Children

Fu et al. ([2022, Nature Genetics](https://doi.org/10.1038/s41588-022-01104-0)) expanded the analysis to include deletions and duplications, inherited variation and data from unaffected offspring. They used the **loss-of-function observed/expected upper bound** (LOEUF) to describe constraint. A low upper bound indicates that even the upper estimate of the fraction of expected loss-of-function variants observed in a reference population is small.

The source of each observation matters in **Figure 10-22**. The autism spectrum disorder (ASD) family data included 15,036 probands, 5,492 unaffected siblings and 28,522 parents. The case-control data included 5,591 cases and 8,597 controls. The five role counts sum to 63,238 for 63,237 distinct people. One mother in a trio was also a proband in a different trio.

When parental sequences became available for 17 cases, the investigators removed those cases from the case-control counts and included them in the family data. Counting the same child in both comparisons would give a single observation extra weight.

![Family relationships determine which observations can be combined](../assets/figures/ch10_fig22_fu_cohorts_v2.png)

**Figure 10-22. Family relationships determine which observations can be combined.** (a) Siblings share parents. The parent count pools mothers and fathers. (b) The separate case and control symbols indicate individuals without a pedigree connection. (c) An independent cohort contributed 31,058 trios ascertained for developmental disorders (DD). The numbers describe cohorts in Fu et al. (2022). Each symbol represents a sampling role.

To compare the cohorts, Fu et al. calculated a separate Bayes factor for each gene using de novo single-nucleotide variants and short insertions or deletions in the DD trios. They combined this evidence with the ASD evidence for the same gene. A gene can contribute to both phenotypes even when the two cohorts share no participants.

An unaffected carrier is informative even if the allele increases risk. A model that predicts a very large risk may assign little probability to many unaffected carriers. A smaller effect can accommodate them more readily. The precise change in evidence depends on the variant class, the sampling scheme and the model for carrier frequency.

The autism analysis identified 72 genes at a false discovery rate threshold of 0.001 and 185 at 0.05. The joint analysis identified 373 genes at 0.001. A gene on this broader list could have strong evidence in the DD cohort and little in the ASD cohort.

### Calibrating a Genome-Wide Screen

He et al. (2013) sampled counts under the null to ask how frequently the resulting Bayes factor would reach the observed value. The test statistic can be Bayesian while the tail probability refers to repeated null samples. To make a fair comparison, null replicates need to preserve the relevant gene mutation rate, sample sizes and variant classes. A high-mutation gene and a low-mutation gene can have different null distributions for the same scoring rule.

For example, if 19 of 9,999 independently simulated null scores equal or exceed an observed score, a Monte Carlo p-value with the observed score included is (19 + 1)/(9,999 + 1) = 0.002. Even with zero exceedances the smallest value from this calculation is 0.0001. Such a simulation alone cannot resolve an exome-wide tail near one in a million.

A q-value assigned to a gene describes the smallest estimated FDR at which the selection procedure includes it. Its interpretation depends on that procedure. A posterior null probability concerns a particular gene under a model. A null tail probability concerns the behavior of a statistic. Keeping these quantities separate prevents a gene with a q-value of 0.05 from automatically receiving a 95% probability of association.

With B null replicates the smallest attainable value is 1/(B + 1). Resolving a value of one in a million therefore requires at least 999,999 replicates.

### The Error Rate Belongs to a List

A **false discovery rate** (FDR) describes the expected fraction of false discoveries among the selected findings, with the fraction set to zero when the list is empty. A gene's Bayes factor measures evidence. A procedure that selects genes must also account for how many genes were considered and how well the model describes their counts.

For a Bayesian illustration, suppose three selected genes have posterior probabilities of association of 0.99, 0.96 and 0.81. Their posterior probabilities of being null sum to 0.01 + 0.04 + 0.19 = 0.24. The expected false fraction for this list conditional on the data is 0.24/3 = 0.08. The third gene still has a posterior null probability of 0.19. An 8% average cannot be assigned to every member of the list.

**Figure 10-23** adds genes in order of decreasing posterior probability. The third gene has a much larger chance of being null than the average of the three.

![Individual ranked gene posterior null probabilities paired with cumulative list-average Bayesian FDR](../assets/figures/ch10_fig23_list_error_v3.png)

**Figure 10-23. The last gene can be less certain than the list as a whole.** (a) Individual posterior null probabilities rise from 1% for Gene 1 and 4% for Gene 2 to 19% for Gene 3. (b) Averaging across all genes selected so far yields cumulative list error rates of 1.0%, 2.5% and 8.0%, masking the much higher uncertainty of the marginal third gene.

This example uses posterior probabilities directly. Published TADA analyses can also calibrate gene scores against simulated null counts and derive q-values. Reproducing a specific list requires its calibration procedure. **Table 10-3** pairs each published count with its selection rule. A comparison of 72 with 102 alone would conceal the difference in thresholds.

**Table 10-3. Autism gene counts depend on the evidence and the selection threshold.**

| Study | Distinctive contribution to the gene analysis | FDR threshold | Genes |
|---|---|---:|---:|
| Sanders et al. (2015) | Small de novo deletions alongside exome variation | ≤ 0.10 | 65 |
| Satterstrom et al. (2020) | Continuous PTV constraint and two missense classes | ≤ 0.10 | 102 |
| Fu et al. (2022) | Expanded autism model with copy number and unaffected offspring | ≤ 0.001 | 72 |
| Fu et al. (2022) | Same autism model with a less stringent threshold | ≤ 0.05 | 185 |

### Returning to the Two Families

Imagine moving one of the two changes in the first child to a different gene while preserving its functional class. The number of carriers is unchanged. The mutation pool, the number of qualifying events and the number of children are unchanged. Both burden tests give exactly the same result. Yet if the moved change had been the one shared at the gene level with the second family, the evidence for recurrence has disappeared.

The distinction also works in reverse. Increasing the prior probability of association changes the posterior probability for a gene even if the counts, the enrichment p-value and the Bayes factor all stay fixed.

A gene association concerns the distribution of variants across people. To explain an individual child's phenotype, we still need to know what that particular allele does to the relevant transcript or protein, whether the effect fits the biology of the gene and how often carriers show the phenotype. Even compelling evidence for a gene leaves those questions open.
