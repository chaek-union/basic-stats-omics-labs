# Chapter 14. From GWAS Estimates to Polygenic Scores

An allele at one marker is associated with two extra centimeters of adult height per copy. An allele at a neighboring marker is associated with one extra centimeter. A person carries one copy of each. Should we add three centimeters to a prediction of that person’s height?

The second marker might lie near another gene involved in bone growth. It might also travel through families on the same stretch of chromosome as the first marker. If so, some of what we learn from the second marker may already be in the first. A third possibility is that recruitment brought taller people with similar ancestry into the study.

In Figure 14-1, a child inherits both markers and a third allele that the study did not measure.

![Two markers can travel together through a family](../assets/figures/ch14_fig01_shared_segment.png)

**Figure 14-1. Two markers can travel together through a family.** The circle and square mark the two measured sites on a chromosome segment. The blue diamond marks an unmeasured allele that could influence height. The child inherits the segment intact from one parent. Only the copy from that parent is shown.

Chapter 11 used six people and two markers to find a direction of genetic variation. Giving those same people heights changes the question. We can now ask how much each marker tells us about a measured trait, both on its own and after we know the other genotype.

<iframe src="../assets/animations/ch14-neighbors.html" title="When two marker alleles travel together" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![When two marker alleles travel together](../assets/animations/ch14-neighbors.png)

</iframe>

In one possible inheritance pattern, a parent passes both counted alleles to a child on a single chromosome. A second parent supplies neither. If the two alleles often travel together in the study population, their separate associations may describe some of the same variation in height.

---

## What Does a GWAS Estimate?

A **genome-wide association study** (GWAS) examines associations between genetic variants and a trait across the genome. In a common design, investigators fit a separate regression for each variant, keeping the phenotype and a set of adjustment variables fixed. The resulting summary statistics give one row per variant. A row usually names two alleles and reports an estimated coefficient, its standard error and a P value.

Consider two such rows for the same trait. The participants in the two fits may be almost identical. Every height contributes to both regressions. What differs is the way the genotypes group those heights.

Which grouping puts the taller people together? Compare the group means in Figure 14-2.

![Each marker sorts the same six simulated heights into different groups](../assets/figures/ch14_fig02_scan.png)

**Figure 14-2. Each marker sorts the same six simulated heights into different groups.** (a) Mean height relative to 162 cm rises from −2 to +2 cm across the three G counts. (b) When we sort by T instead, the end groups move closer to the mean.

<iframe src="../assets/animations/ch14-scan.html" title="How a GWAS produces one row per variant" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How a GWAS produces one row per variant](../assets/animations/ch14-scan.png)

</iframe>

Both regressions use the same six heights. Moving to the next genotype column changes the estimated slope and its uncertainty. For these simulated data, each two-sided P value comes from a t distribution with four degrees of freedom.

### Which Allele Does the Column Count?

The **effect allele** is the allele whose copies the coefficient counts. At a biallelic autosomal site with alleles A and G, choosing G assigns counts 0, 1 and 2 to `A/A`, `A/G` and `G/G`. The name says nothing about whether G is rare, harmful or functional. With imputed genotypes the predictor can be the expected count. Probabilities of 0.1, 0.6 and 0.3 for those genotypes give a dosage of 0 × 0.1 + 1 × 0.6 + 2 × 0.3 = 1.2.

Follow the marked site across each chromosome pair in Figure 14-3.

![Each chromosome copy contributes one allele at the site](../assets/figures/ch14_fig03_allele_copies.png)

**Figure 14-3. Each chromosome copy contributes one allele at the site.** Counting G gives zero, one or two copies across the three genotypes. A count of one identifies the heterozygote.

In Table 14-1, G at marker 1 and T at marker 2 are the counted alleles. We use the six genotypes used for principal component analysis in Chapter 11 and assign heights for this example. The large differences make the arithmetic visible. Six observations would offer little evidence for a genome-wide discovery.

**Table 14-1. The same six simulated heights can be grouped by either marker.**

| Person | G copies at marker 1 | T copies at marker 2 | Height (cm) |
|---|---:|---:|---:|
| A | 0 | 0 | 159 |
| B | 0 | 1 | 161 |
| C | 1 | 0 | 163 |
| D | 1 | 2 | 161 |
| E | 2 | 1 | 163 |
| F | 2 | 2 | 165 |

People C and D both have one G. Their heights differ by two centimeters. Even if we knew the average height for every genotype, we would still have variation among people to explain.

<iframe src="../assets/animations/ch14-dosage.html" title="Computing an expected allele count" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Computing an expected allele count](../assets/animations/ch14-dosage.png)

</iframe>

Each possible genotype contributes its G count multiplied by its probability. The most probable genotype carries one G, while the average across the three possibilities is 1.2 copies.

### A Parameter, an Estimator, and an Estimate

Let X denote the G count and Y the height in centimeters. The additive **linear regression** model specifies a mean height at each count, E(Y | X) = α + βX. The intercept α is the mean at zero copies. The slope β is the difference in means for one more copy. The model treats the steps from zero to one and from one to two as equal. An individual measurement can fall above or below that mean.

The population slope β is a parameter. A rule for calculating a slope from a sample is an estimator. The number that rule gives for the six people in the table is an **estimate**, written β̂. A column named BETA or Estimate generally contains that last quantity. Drawing another sample can change it even if the population slope stays the same.

Figure 14-4 uses three possible samples from one population to separate the parameter from its estimates.

![The population slope stays fixed across samples](../assets/figures/ch14_fig04_sampling.png)

**Figure 14-4. The population slope stays fixed across samples.** (a) At each G count the population mean is 160 + 2X cm. Heights differ from that mean by 1 cm in either direction with equal probability. (b) Three samples of two people per genotype give slopes of 2, 1 and 3 cm per copy. The dashed line marks the population slope of 2. Sample 1 contains the six people in Table 14-1.

A comparison across people cannot tell us how tall person C would have grown with one more G. Relatives may share environments, and a measured marker can accompany a different variant that affects growth.

<iframe src="../assets/animations/ch14-samples.html" title="How the same estimator gives different sample slopes" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How the same estimator gives different sample slopes](../assets/animations/ch14-samples.png)

</iframe>

Suppose each measurement falls a centimeter above or below a population mean of 160 + 2X with equal probability. The genotype counts stay fixed across these possible samples. A new set of deviations changes the estimated slope while the population slope stays at 2 cm per copy.

### How the Line Is Fitted

For any proposed line, subtract its prediction from each observed height. Least squares chooses the line that minimizes the sum of those squared residuals. At a fixed slope, moving the line up or down until the residuals sum to zero gives the best intercept. The line then goes through the two sample means, one copy and 162 cm.

Write x = X − 1 and y = Y − 162. The residual at slope b is y − bx. Expanding the sum of squares gives Σy² − 2bΣxy + b²Σx². In Table 14-1 the centered heights are −3, −1, 1, −1, 1 and 3. The products with the centered G counts are 3, 1, 0, 0, 1 and 3. They sum to 8, and Σx² = 4.

The expression becomes 22 − 16b + 4b² = 6 + 4(b − 2)². Its smallest value is 6 at b = 2. More generally the minimizing slope is β̂ = Σxy / Σx², provided the allele count varies. The fitted intercept is 162 − 2 × 1 = 160 cm. The three fitted heights are 160, 162 and 164 cm.

Follow the vertical distances in Figure 14-5 as the slope changes.

![The best slope minimizes the sum of squared residuals](../assets/figures/ch14_fig05_least_squares.png)

**Figure 14-5. The best slope minimizes the sum of squared residuals.** (a) Each person lies 1 cm from the fitted line. The vertical segments measure residuals from the line through the mean. (b) The sum of squared residuals reaches 6 cm² at 2 cm per copy and climbs to 22 cm² at zero.

<iframe src="../assets/animations/ch14-squares.html" title="Finding the slope that minimizes squared residuals" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Finding the slope that minimizes squared residuals](../assets/animations/ch14-squares.png)

</iframe>

Each candidate line pivots through the two sample means. Its six vertical residuals determine one point on the curve. Slopes of 1 and 3 give the same sum of squares, while a slope of 2 minimizes it.

### Two Slopes From the Same Heights

Now sort the same observations by T count, Z. People A and C form the zero group, B and E the one group, and D and F the two group. Their mean heights are 161, 162 and 163 cm. With z = Z − 1, the products zy sum to 4 and Σz² = 4. The slope is 1 cm per T. Figure 14-6 follows each person across the two fits.

![The same six heights plotted against G count and T count with separate fitted lines](../assets/figures/ch14_fig06_marker_slopes.png)

**Figure 14-6. Regrouping six heights changes the fitted slope.** (a) Letters A through F identify the six people beside their circles. The fitted height rises by 2 cm per G at marker 1. (b) The same people are arranged by T count at marker 2. The line rises by 1 cm per T. Heights are plotted as deviations from the shared mean of 162 cm, marked by the dashed line at zero.

Each slope is a **marginal effect** with respect to the other marker. Each fit leaves the neighboring genotype out. Both lines pass through the same center. Summing their slopes treats the two estimates as if each measured a separate contribution.

<iframe src="../assets/animations/ch14-regroup.html" title="Following individual heights as genotype groups change" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Following individual heights as genotype groups change](../assets/animations/ch14-regroup.png)

</iframe>

People A and F stay in their original groups. The other four change groups without changing height. The mean at one copy stays at 162 cm while the outer means move closer together.

### How Much Could the Estimate Vary?

At marker 1 the six residuals are −1, 1, 1, −1, −1 and 1 cm. We fitted an intercept and a slope. Dividing the residual sum of squares by the four remaining degrees of freedom gives 6/4 = 1.5 cm². With independent errors of constant variance and a correctly specified mean, the estimated **standard error** of the slope is √(1.5/4) ≈ 0.61 cm per copy. The second 4 is the spread Σx² of the genotypes. With less spread, the same noise would leave the slope less certain.

For a test of β = 0, the t statistic is 2/0.612 ≈ 3.27. Under normally distributed errors the two-sided P value from a t distribution with four degrees of freedom is about 0.031. The corresponding 95% interval is 2 ± 2.776 × 0.612, or about 0.30 to 3.70 cm per copy. This interval describes uncertainty in the slope. Predicting one person’s height also requires accounting for variation around the line.

Figure 14-7 holds the residual variance and the degrees of freedom fixed.

![A wider spread of genotypes improves precision](../assets/figures/ch14_fig07_precision.png)

**Figure 14-7. A wider spread of genotypes improves precision.** (a) The standard error falls as the centered sum of squares increases. The dot marks the observed spread of 4. (b) The half-width of the 95% interval follows the same pattern. At 4 the interval extends 1.70 cm per copy on either side of the estimate.

At a nominal cutoff of 0.05, one million valid continuous null tests would yield about 50,000 positives on average. A conventional threshold for common variants is 5 × 10⁻⁸. The first marker falls far short of that standard. The sign and units of an estimate, its precision and the evidence needed to select it in a genome scan answer different questions.

<iframe src="../assets/animations/ch14-precision.html" title="From six residuals to a confidence interval" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![From six residuals to a confidence interval](../assets/animations/ch14-precision.png)

</iframe>

The residuals estimate the noise around the fitted line. The spread in genotype counts then determines how that noise affects the slope. With four residual degrees of freedom, a 95% interval extends about 1.70 cm per copy on either side of the estimate.

---

## What Changes When the Model Includes Other Variables?

Suppose one study center recruits older participants and the other recruits younger adults. Age at measurement can matter for standing height. If allele frequencies also differ between centers, the unadjusted slope can reflect the recruitment pattern. A comparison at similar ages and within centers addresses a different question.

Consider a second sample of twelve people in Figure 14-8. Within each center, heights rise by 1 cm per G. The center with taller participants also has more people with two copies.

![Recruitment changes the slope in the pooled sample](../assets/figures/ch14_fig08_recruitment.png)

**Figure 14-8. Recruitment changes the slope in the pooled sample.** (a) At G counts of 0, 1 and 2, center 0 recruits 3, 2 and 1 people and center 1 recruits 1, 2 and 3. (b) Every height equals (160 + X + 4C) cm for G count X and center C. The axis shows deviations from 162 cm. Pooling by genotype gives means of 161, 163 and 165 cm.

<iframe src="../assets/animations/ch14-centers.html" title="How recruitment changes the pooled slope" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How recruitment changes the pooled slope](../assets/animations/ch14-centers.png)

</iframe>

Each dot represents one of twelve simulated participants. In the pooled sample, the share from center 1 rises from one quarter at zero copies to three quarters at two copies. Compare the resulting slope with the slope within either center.

### Several Predictors or Several Outcomes?

A **multivariable regression** has several predictors. For example, a model for one outcome can use E(Y | X, age, center) = α + βX + γ age + δ center, with center coded 0 or 1. The fitted β compares expected heights at the same age and center. The model assumes a common slope across both centers. It is still a linear regression.

A **multivariate regression** models several outcomes jointly. A study of standing height and sitting height might estimate a pair of slopes for G and allow the remaining variation in the two heights to be correlated. A joint test can ask whether both slopes are zero. Regressing standing height on both G and T still gives a single outcome. The distinction depends on which side of the equation contains several variables ([Hidalgo & Goodman 2013, American Journal of Public Health](https://doi.org/10.2105/AJPH.2012.300897)).

Figure 14-9 separates the two questions by tracing the means a model predicts.

![The number of outcomes distinguishes the two models](../assets/figures/ch14_fig09_outcomes.png)

**Figure 14-9. The number of outcomes distinguishes the two models.** (a) One model predicts standing height at a fixed age for two centers. Both lines describe the same outcome. (b) A joint model predicts standing and sitting heights. The example uses a 1 cm change in standing height and a 0.5 cm change in sitting height per G. Each change is relative to the mean for zero copies.

<iframe src="../assets/animations/ch14-outcomes.html" title="Counting predictors and outcomes" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Counting predictors and outcomes](../assets/animations/ch14-outcomes.png)

</iframe>

Follow one simulated participant through two model specifications. Adding age and center changes the predictors of standing height. Adding sitting height gives each participant a pair of outcomes and each predictor a pair of coefficients.

### What Remains After Adjustment?

To calculate the adjusted slope by least squares, first fit height to the adjustment variables alone, including an intercept. Keep each person’s residual height. Fit the allele count to the same variables and keep the residual count. The slope of residual height on residual count is the genotype coefficient in the full model. Removing the age and center averages from height alone would leave the original genotype spread in the denominator.

Return to the twelve people in Figure 14-8. Here we adjust only for center. Figure 14-10 shows what happens if we skip the second regression.

![Both axes must account for study center](../assets/figures/ch14_fig10_residuals.png)

**Figure 14-10. Both axes must account for study center.** (a) Subtracting center means from height alone leaves a genotype sum of squares of 8. The fitted slope is 5/6 cm per copy. (b) Centering genotype within centers too reduces the sum of squares to 20/3. The slope recovers the within-center value of 1. Overlapping observations share a point.

Chapter 11 showed how ancestry differences can create an association through recruitment. Principal component scores can enter as additional covariates ([Price et al. 2006, Nature Genetics](https://doi.org/10.1038/ng1847)). Their success depends on the structure they capture. If the genotype is completely determined by center, no residual genotype variation remains to estimate a separate slope. Related participants can also have correlated errors. A mixed model can account for a covariance pattern estimated from genome-wide relatedness.

A GWAS can therefore adjust for many covariates and still report marginal effects with respect to other variants. The word “adjusted” is only informative when we know what the model included.

<iframe src="../assets/animations/ch14-adjustment.html" title="Why both variables need adjustment" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Why both variables need adjustment](../assets/animations/ch14-adjustment.png)

</iframe>

The twelve simulated participants return. Subtract each center’s mean height first, then its mean G count. With only height adjusted, the denominator still includes differences in G count between centers. Adjusting both variables recovers the within-center slope of 1 cm per copy.

### Centimeters, Standard Deviations, and Log Odds

Rescaling the phenotype changes the coefficient. Dividing centered heights by a reference standard deviation of 8 cm turns 2 cm per copy into 0.25 standard deviations per copy. Reversing the counted allele changes X to 2 − X. The fitted line 160 + 2X becomes 164 − 2(2 − X). Both expressions predict exactly the same height.

For a binary outcome, **logistic regression** models the logarithm of the odds. If p is the probability of an event, the odds are p/(1 − p). A slope of 0.20 on the natural log scale gives an odds ratio of exp(0.20) ≈ 1.22 per copy at fixed covariates. Starting from p = 0.10, multiplying the odds 1/9 by 1.22 gives a probability near 0.119. Starting from 0.50 gives about 0.550. The same coefficient produces different probability changes.

Figure 14-11 traces the effect of one copy across starting probabilities.

![A fixed odds ratio gives different changes in probability](../assets/figures/ch14_fig11_odds.png)

**Figure 14-11. A fixed odds ratio gives different changes in probability.** (a) After one copy the probability lies above the line of equality for every starting probability between zero and one. (b) The vertical gap in panel a is largest near the middle. Dots mark starting probabilities of 0.10 and 0.50.

A binary trait alone does not establish the scale. A linear model fitted to a zero or one outcome has a different interpretation. The study methods and column definitions tell us whether a file reports a slope, a log odds ratio or an odds ratio.

<iframe src="../assets/animations/ch14-odds.html" title="How starting probability changes the effect of an odds ratio" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How starting probability changes the effect of an odds ratio](../assets/animations/ch14-odds.png)

</iframe>

The two groups start at probabilities of 0.10 and 0.50. As the log odds ratio increases from 0 to 0.20, both sets of odds grow by the same factor. Compare the changes in probability after converting the odds back.

---

## Why Does the Second Marker Predict Height?

Person F carries both G and T on each chromosome copy. Person A carries neither. Those two people alone account for the entire positive sum of products between the centered genotype columns. How much of the T slope could come from the tendency of G and T to occur together?

Figure 14-12 shows how each row of Table 14-1 can arise from two chromosome copies.

![The six people carry twelve copies of the chromosome segment](../assets/figures/ch14_fig12_six_pairs.png)

**Figure 14-12. The six people carry twelve copies of the chromosome segment.** The circles show marker 1 and the squares show marker 2. Counting G and T across each pair gives the two dosage columns. Only A and F differ from the mean of one copy at both sites.

<iframe src="../assets/animations/ch14-crossover.html" title="A crossover between two markers" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![A crossover between two markers](../assets/animations/ch14-crossover.png)

</iframe>

Consider a parent carrying GT on one chromosome and AC on the other. A crossover between the two sites can produce a chromosome with G but no T. Transmission of such chromosomes over generations can weaken the association between the alleles.

### Counting Pairs on Chromosomes

**Linkage disequilibrium** (LD) describes an association between alleles at different loci in a population. A calculation on haplotypes asks whether G and T occur on the same chromosome copy more often than their individual frequencies would predict. Suppose the other alleles are A at marker 1 and C at marker 2. The two letters in GT describe one chromosome across two sites.

Each person in our example is homozygous at one or both markers. That makes the pair of haplotypes unambiguous. Person B has zero G and one T, so the two chromosomes carry AC and AT. Person D has one G and two T, giving AT and GT. Across all six people the counts are four AC, two AT, two GC and four GT.

Each counted allele occurs on 6/12 chromosomes. Under independence the expected frequency of GT is 0.5 × 0.5 = 0.25. We observe 4/12 = 1/3. The excess frequency D = p(GT) − p(G)p(T) is 1/12. The correlation r divides D by √[p(G)(1 − p(G))p(T)(1 − p(T))]. Here the denominator is 1/4, so r = 1/3 and r² = 1/9.

A double heterozygote would present a different problem. Both AC paired with GT and AT paired with GC give one G and one T. Chapter 8 describes the additional information needed to infer phase in that situation.

Figure 14-13 shows both possible arrangements of the same four alleles.

![One G and one T can occur together or apart](../assets/figures/ch14_fig13_phase.png)

**Figure 14-13. One G and one T can occur together or apart.** This person is outside the six-person sample. The two arrangements give the same unphased genotypes. The upper pair contributes one GT chromosome to a haplotype count. The lower pair contributes none.

<iframe src="../assets/animations/ch14-phase.html" title="Two ways to pair the same four alleles" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Two ways to pair the same four alleles](../assets/animations/ch14-phase.png)

</iframe>

The two arrangements represent possible reconstructions of a double heterozygote. Each gives the same unphased calls. Only the first places G and T together, so the haplotype count depends on which reconstruction is correct.

### Counting Pairs of Dosages

With one row per person we can calculate a correlation without resolving phase. The centered columns in Table 14-1 are x = (−1, −1, 0, 0, 1, 1) and z = (−1, 0, −1, 1, 0, 1). Their correlation is Σxz / √(Σx² × Σz²) = 2/√(4 × 4) = 0.5. Squaring gives 0.25. A fitted line using one count explains a quarter of the sample variation in the other count.

How can the same genotypes give 1/9 and 1/4? A dosage adds the indicators on two chromosomes. Multiplying two dosages gives four products. Two pair alleles on the same chromosome and two reach across the pair. If chromosomes pair independently from one population, the cross-chromosome covariances vanish in expectation. Both the covariance and each variance double, leaving the population correlation unchanged. In six people, the pairing need not reflect that expectation.

Trace each dashed link in Figure 14-14 from the first marker to the second.

![The product of two dosages counts four possible pairings](../assets/figures/ch14_fig14_dosage_products.png)

**Figure 14-14. The product of two dosages counts four possible pairings.** Both diagrams show person F. Each numbered row represents one chromosome copy. The dashed links pair alleles on the same copy at left and on opposite copies at right. Each link contributes one to the product only when its endpoints are G and T. Across the six people, centering each allele indicator at 0.5 gives a sum of 1 for the same-copy products and 1 for the cross-copy products. Together they give the dosage sum of products of 2.

The next regression uses the six rows of people. Its input is the signed dosage correlation 0.5. Changing the counted allele at one marker reverses the sign of r and leaves r² unchanged. The squared value alone cannot tell us which direction to adjust a coefficient.

<iframe src="../assets/animations/ch14-ld.html" title="Counting the same alleles on twelve chromosomes and in six people" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Counting the same alleles on twelve chromosomes and in six people](../assets/animations/ch14-ld.png)

</iframe>

Four of the twelve chromosome copies carry GT. Pairing the copies moves the unit of observation to a person. Only A and F have counts away from the mean at both markers. Their two positive products give the dosage correlation used in the regression.

### What Does T Add Once We Know G?

Fit both counts in one model. For centered heights write the prediction as u x + v z. The least squares residual must have zero product sum with each predictor. Multiplying by x and summing gives 8 = 4u + 2v. Multiplying by z gives 4 = 2u + 4v. After dividing each equation by four, the two marginal slopes appear on the left.

2 = u + 0.5v

1 = 0.5u + v

Subtracting half the first equation from the second leaves 0 = 0.75v. The **conditional effect** of T is therefore 0 cm per copy in this fit, and that of G is 2. Equivalently, the part of z left after accounting for x is z − 0.5x. Its product sum with height is 4 − 0.5 × 8 = 0.

For the person in the opening question, the joint prediction relative to zero copies at both sites is 2 × 1 + 0 × 1 = 2 cm. Adding the marginal slopes would give 3 cm. The difference arises because T partly predicts G. Even the joint fit leaves open whether G itself affects growth or tags an unmeasured variant.

Compare the two ways of adding the weights in Figure 14-15.

![The T coefficient falls to zero in the joint fit](../assets/figures/ch14_fig15_conditional.png)

**Figure 14-15. The T coefficient falls to zero in the joint fit.** (a) The separate fits give slopes of 2 and 1 cm per copy. The joint fit gives 2 and 0. (b) For one copy of each allele, adding the separate slopes gives a prediction 1 cm higher than the joint fit. Both use zero copies as the reference.

<iframe src="../assets/animations/ch14-residual.html" title="Removing the part of T dosage predicted by G" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Removing the part of T dosage predicted by G](../assets/animations/ch14-residual.png)

</iframe>

Each bar shows a centered T count as we remove the part predicted by G. Open circles mark the original counts. Variation in T remains, but the products with centered height now cancel. The joint slope for T is zero.

### When Two Markers Give Nearly the Same Information

For predictors with equal sums of squares and correlation r, the same elimination divides by 1 − r². At r = 0.99, that denominator is only 0.0199. A small change in one marginal estimate can then move the joint coefficients in opposite directions. At r = 1, identical centered columns tell us only their combined coefficient. Many pairs of weights predict the same heights.

In Figure 14-16 we increase the second marginal estimate by 0.02 cm per copy while keeping the first fixed.

![Small changes can move a joint coefficient sharply](../assets/figures/ch14_fig16_instability.png)

**Figure 14-16. Small changes can move a joint coefficient sharply.** (a) Only a fraction 1 − r² of the second predictor’s variation remains after accounting for the first. (b) The change in its fitted coefficient is 0.02/(1 − r²). At r = 0.99 it exceeds 1.00 cm per copy.

Real GWAS data can also contain several distinguishable signals in one region. In a study of about 5.4 million people, [Yengo et al. 2022, Nature](https://doi.org/10.1038/s41586-022-05275-y) identified 12,111 height-associated variants in 7,209 genomic segments. The number of regions and the number of signals differ. Automatically keeping just one variant in each region can discard information.

<iframe src="../assets/animations/ch14-instability.html" title="How correlated predictors amplify a small change" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How correlated predictors amplify a small change](../assets/animations/ch14-instability.png)

</iframe>

Holding the first marginal slope fixed while increasing the second by 0.02 cm per copy moves one joint coefficient up and the other down. As r approaches one, the individual changes grow while their sum stays small.

---

## How Should a Prediction Use Uncertain Slopes?

A weight that fits a discovery sample closely may fit the next sample poorly. This can happen even at markers with little LD. In a scan of noisy estimates, the ones selected for their large magnitudes tend to include unusually large sampling errors. With correlated markers there is a second difficulty. A small change in the data can shift weight from one neighbor to another.

**Shrinkage** pulls estimates toward a reference value, often zero. Accepting some bias can reduce variation across training samples enough to improve predictions. The target is the error in new people. The smallest residual sum of squares in the discovery sample favors the unpenalized fit by construction.

Figure 14-17 uses five equally likely slope estimates of 0, 1, 2, 3 and 4 cm per copy. The population slope is 2.

![Some bias can reduce mean squared error](../assets/figures/ch14_fig17_bias_variance.png)

**Figure 14-17. Some bias can reduce mean squared error.** (a) The five equally likely estimates (0 through 4) have mean 2 and variance 2. Multiplying by a factor between zero and one reduces variance and increases squared bias. (b) Their sum measures mean squared error for a one-copy contrast. It reaches a minimum of 4/3 cm² at a multiplier of two thirds.

<iframe src="../assets/animations/ch14-bias-variance.html" title="When a little bias lowers prediction error" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![When a little bias lowers prediction error](../assets/animations/ch14-bias-variance.png)

</iframe>

Suppose five equally likely training samples give slopes of 0, 1, 2, 3 and 4 when the population slope is 2. Multiplying each estimate by two thirds shifts their mean, yet lowers their average squared distance from 2. For a one-copy contrast, that distance measures the error in predicting the mean difference.

### What Is Being Penalized?

For the two centered predictors, use half the sum of squared errors divided by four, the common predictor sum of squares. Call this loss L. Expanding the square and collecting terms gives

L(u, v) = 22/8 − 2u − v + (u² + uv + v²)/2.

The middle terms come from the two marginal slopes. The product uv comes from LD between the predictors. With independent columns that product would disappear. We keep it in both fits that follow.

The divisor fixes the scale of the penalty parameter λ. We use the same centered counts throughout and leave the intercept unpenalized. In a genome-wide fit, differences in allele frequency give markers very different spreads. Standardizing each column before a fit penalizes effects per standard deviation of genotype. A score using raw allele counts then requires conversion of those weights back to the per-copy scale and a corresponding adjustment to the intercept.

Hold one coefficient fixed in Figure 14-18 and look for the best value of the other.

![The cross product couples the two fits](../assets/figures/ch14_fig18_loss.png)

**Figure 14-18. The cross product couples the two fits.** (a) When v is zero, the loss reaches its minimum at u = 2. (b) When u is zero, v = 1 works best. Setting u to 2 moves the best v to zero.

<iframe src="../assets/animations/ch14-loss.html" title="How six residuals determine the loss" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![How six residuals determine the loss](../assets/animations/ch14-loss.png)

</iframe>

With the T weight at zero, a weight of two for G leaves one centimeter of residual error in magnitude for every person. Moving the T weight away from zero makes some predictions better and others worse. The signed residuals still sum to zero, but the squared residuals change.

### Why Ridge Gives Weight to Both Markers

**Ridge regression** adds λ(u² + v²)/2 to L. Each coefficient now contributes an extra λ times its own value to the derivative. The two equations become (1 + λ)u + 0.5v = 2 and 0.5u + (1 + λ)v = 1. At λ = 0.5 the solution is u = 1.25 and v = 0.25. Substitution gives 1.875 + 0.125 = 2 and 0.625 + 0.375 = 1.

One weight has grown from zero. The squared penalty makes a large coefficient costly. A correlated neighbor can take some weight while preserving much of the fit. The total squared length falls from 4 to 1.25² + 0.25² = 1.625. Shrinkage of the vector can therefore coexist with an increase in one coordinate.

Both coefficients in Figure 14-19 start at their joint estimates.

![The total squared length falls even as T gains weight](../assets/figures/ch14_fig19_ridge.png)

**Figure 14-19. The total squared length falls even as T gains weight.** (a) As the penalty rises, the G coefficient falls and the T coefficient first rises and then falls. (b) The sum of their squares decreases throughout. At a penalty of 0.5 the sum is 1.625.

<iframe src="../assets/animations/ch14-ridge.html" title="Where the ridge solution moves" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Where the ridge solution moves](../assets/animations/ch14-ridge.png)

</iframe>

The tip of the vector follows the ridge solution as the penalty increases. Its vertical component initially grows while its distance from the origin falls. Squaring that distance gives the quantity used in the penalty.

### How a Lasso Weight Reaches Zero

The least absolute shrinkage and selection operator, or **lasso**, adds λ(|u| + |v|) to L. At zero the absolute value has a corner. Moving either way costs λ per unit at the start. A small improvement in fit can be too weak to justify moving at all.

Set v = 0 and suppose u is positive. Balancing the slope of the loss against the penalty gives u = 2 − λ. At λ = 0.5 this gives u = 1.5. The initial gain per unit from increasing v is 1 − 0.5 × 1.5 = 0.25. It falls below the penalty of 0.5. Moving v in the negative direction also increases the objective. The solution is (1.5, 0).

For 0 ≤ λ ≤ 2, the initial gain for v is λ/2, so v stays at zero. At λ = 2 the first weight reaches zero too. Figure 14-20 compares the solutions at λ = 0, 0.5, 1 and 2. The numerical values of λ refer to different penalties. Matching their numbers does not match the amount of shrinkage.

![Paired per-copy coefficients for G and T at four penalty settings under ridge and lasso](../assets/figures/ch14_fig20_penalized_weights.png)

**Figure 14-20. Ridge shares weight with a correlated marker while the lasso keeps its weight at zero.** (a) Ridge gives T a positive coefficient at each positive penalty shown. (b) The lasso retains only G until both coefficients reach zero. Each pair shows G on the left and T on the right. Labels show coefficients in centimeters per copy fitted from the six simulated records.

With nearly interchangeable predictors, a small change in the sample can change which marker the lasso retains. A zero weight says how the prediction rule uses the available information. It provides no test of biological function.

<iframe src="../assets/animations/ch14-lasso.html" title="Why the corner of the lasso penalty matters" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Why the corner of the lasso penalty matters](../assets/animations/ch14-lasso.png)

</iframe>

Fix u at 1.5 and vary v around zero. The loss alone reaches its minimum at v = 0.25. Adding half the absolute value of v shifts that minimum to the corner at zero.

### Working With Published Summary Statistics

The two equations suggest a way to work without each participant’s height. For standardized predictors measured in the same sample, the marginal slopes give the predictor–outcome products after scaling. A matrix of signed correlations supplies the products between predictors. Diagonal entries are one. Off-diagonal entries describe LD. If covariates were removed, these quantities must refer to compatible residualized variables.

An external reference panel can approximate the missing LD matrix. Its allele coding must agree with the discovery file, and its correlations must represent the discovery population reasonably well. Different sample sizes across markers, imputation errors and ancestry differences can all weaken this approximation.

Suppose we count C in the reference panel while the association file still counts T. Figure 14-21 shows how a sign error propagates.

![A squared correlation hides an allele mismatch](../assets/figures/ch14_fig21_signed_ld.png)

**Figure 14-21. A squared correlation hides an allele mismatch.** (a) Counting C reverses the signed correlation with G but preserves its square. (b) Combining the original marginal slopes with the wrong sign in the two equations gives weights of 10/3 and 8/3 instead of 2 and 0.

[Mak et al. 2017, Genetic Epidemiology](https://doi.org/10.1002/gepi.22050) developed lassosum, which uses penalized regression with summary statistics and a reference panel. The two-marker calculation illustrates the L1 penalty in that family of methods. Implementations also specify how to regularize the estimated LD matrix. A different approach, PRS-CS, uses a Bayesian model with continuous shrinkage priors and estimates posterior weights using local LD ([Ge et al. 2019, Nature Communications](https://doi.org/10.1038/s41467-019-09718-5)). The choice of method determines whether weights commonly reach exactly zero.

<iframe src="../assets/animations/ch14-ld-reference.html" title="Why signed LD must match the GWAS alleles" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Why signed LD must match the GWAS alleles](../assets/animations/ch14-ld-reference.png)

</iframe>

The marginal estimates refer to G and T. A reference panel counting G and C supplies the wrong sign for the off-diagonal entries. Recoding C as T in the panel restores the joint solution. Squaring the correlation would conceal this error.

---

## From a Weight File to One Person’s Score

A **polygenic score** is a weighted sum of allele dosages across variants. For disease susceptibility the term **polygenic risk score** (PRS) is common. Each scoring row must specify the variant, the allele to count and a signed weight. A discovery GWAS estimates associations. A scoring method selects or modifies weights. A target genotype file supplies the counts for each new person.

For a height example, apply the ridge weights from Figure 14-19 to the six people in Table 14-1. Compare people C and D in Figure 14-22.

![The weights turn genotype counts into predicted differences](../assets/figures/ch14_fig22_weighted_counts.png)

**Figure 14-22. The weights turn genotype counts into predicted differences.** (a) At λ = 0.5, ridge gives 1.25 cm per G and 0.25 cm per T. (b) People C and D have one G each. Their T counts of zero and two give scores of 1.25 and 1.75 cm, a difference of 0.50 cm.

Now switch to the three-site disease score in Table 14-2. The three people in the animation form a new sample.

<iframe src="../assets/animations/ch14-score-cohort.html" title="Applying one set of weights to three people" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Applying one set of weights to three people](../assets/animations/ch14-score-cohort.png)

</iframe>

Each highlighted column contributes a different amount to each person. The same negative weight lowers the score twice as much for someone with two counted copies as for someone with one. The last column changes who ranks first.

### Which Copies Enter the Sum?

We can check the arithmetic for the first person in the animation. The three weights in Table 14-2 are on the natural log odds scale. The variant names stand for distinct, already matched sites. In a real file, matching requires consistent genomic coordinates, reference assembly and strand. At an A/T or C/G site, a strand reversal can leave the same pair of letters. Frequency information can sometimes resolve the direction. A site with unresolved orientation should be excluded.

Reading both strands in Figure 14-23 shows why allele letters alone can leave the orientation unresolved.

![A strand change can preserve the same allele pair](../assets/figures/ch14_fig23_strand.png)

**Figure 14-23. A strand change can preserve the same allele pair.** At left, each DNA duplex shows one possible allele at an A/T site. The opposite strand exchanges the two alleles while preserving the set of letters. At right, each chromosome carries G at a separate A/G site. The score counts A, so this genotype contributes zero copies.

**Table 14-2. Each contribution uses the allele named by the scoring file.**

| Site | Counted allele | Target genotype | Copies | Weight | Contribution |
|---|---|---|---:|---:|---:|
| 1 | G | `G/G` | 2 | 0.20 | 0.40 |
| 2 | C | `C/T` | 1 | −0.10 | −0.10 |
| 3 | A | `G/G` | 0 | 0.30 | 0.00 |

Let Gⱼ count copies of the specified allele at site j and wⱼ be its weight. The score is ΣwⱼGⱼ = 0.20 × 2 − 0.10 × 1 + 0.30 × 0 = 0.30. At site 3 the file might report two copies of G. The count for A is then 2 − 2 = 0. Using the G count directly would raise the score to 0.90. A missing genotype would leave the count unknown. Replacing a missing call with zero would silently assign a particular genotype.

<iframe src="../assets/animations/ch14-score.html" title="Adding signed contributions to a polygenic risk score" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Adding signed contributions to a polygenic risk score](../assets/animations/ch14-score.png)

</iframe>

The first site contributes two positive steps. The second moves the sum back by 0.10. At the third site the genotype is known, but neither copy matches the counted allele. Its positive weight makes no contribution for this person.

### What Would a Change of Reference Do?

At site 2, counting T instead of C and reversing the sign gives +0.10 × (2 − G₂) in place of −0.10 × G₂. The new contribution exceeds the old one by 0.20 for every diploid person with a complete call. Rankings stay fixed, but an intercept fitted to the old scores would need to decrease by 0.20. Allele conventions matter even for a heterozygote whose count is one either way.

A score S of 0.30 has no percent sign. If a fitted model specifies log odds = α + S, two people whose scores differ by 0.30 have an odds ratio of exp(0.30) ≈ 1.35 at equal values of other predictors. In a new cohort we may need a different slope for S as well as a different intercept. A case–control sampling fraction by itself cannot supply the population baseline risk.

Standardizing a score also changes the scale. With reference mean 0.10 and standard deviation 0.20, this person’s standardized score is (0.30 − 0.10)/0.20 = 1. That places the person one standard deviation above the reference mean. It gives no absolute probability of disease.

Compare all three genotypes in Figure 14-24 to see why the shift is constant.

![Changing the counted allele translates every score equally](../assets/figures/ch14_fig24_recoding.png)

**Figure 14-24. Changing the counted allele translates every score equally.** (a) At every C count the new T contribution lies 0.20 above the original C contribution. (b) Subtracting 0.20 from the intercept restores the original linear predictor. The two lines coincide. Other terms are set to zero.

<iframe src="../assets/animations/ch14-score-shift.html" title="Preserving log odds after changing the counted allele" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Preserving log odds after changing the counted allele](../assets/animations/ch14-score-shift.png)

</iframe>

All three genotypes move by the same amount when the counted allele changes and its weight reverses sign. An equal shift in the opposite direction in the intercept restores every fitted log odds. The open circles mark the original values.

---

## How Well Does the Score Travel?

The discovery sample supplies the association estimates. A validation sample can guide the choice of penalty or variant threshold. Once that choice is fixed, a separate test sample estimates performance. If the same outcomes guide tuning and evaluation, a lucky setting can look better than it will in new people. Close relatives split across samples can inflate apparent performance as well.

In Figure 14-25 we use three candidate penalties. The validation outcomes determine the choice. Only then do we use the test outcomes.

![Different samples have different jobs in tuning](../assets/figures/ch14_fig25_validation.png)

**Figure 14-25. Different samples have different jobs in tuning.** (a) For penalties of 0, 0.5 and 1, the training errors are 4, 5 and 7 cm². (b) Amber bars show validation errors of 12, 8 and 10 cm². The smallest error selects the middle setting. The dot marks its test error of 11 cm². All values are simulated mean squared errors for height.

<iframe src="../assets/animations/ch14-validation.html" title="Choosing a penalty before opening the test set" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Choosing a penalty before opening the test set](../assets/animations/ch14-validation.png)

</iframe>

Three candidate fits predict the same simulated validation observations. The smallest validation error determines which fit goes on to the independent test. Its error can change on new data. Looking at test errors to choose among the other fits would reuse the test outcomes.

### What Does the Score Add?

For height, compare predictions from a baseline model with predictions after adding the score. Suppose both models were fixed before testing. In the same test set, their sums of squared errors are 900 and 810 cm². If the total squared deviation from the test mean is 1,500 cm², the two values of R² = 1 − error sum/total sum are 0.40 and 0.46. The gain is six percentage points. Relative to the error left by the baseline, the reduction is 90/900 = 10%.

For disease, ranking and probability require separate checks. The area under the receiver operating characteristic curve measures how often a case ranks above a control, counting a tie as half. **Calibration** asks whether observed event frequencies agree with predicted probabilities over a specified period. Increasing the intercept of every prediction can preserve all rankings while overstating every probability.

Figure 14-26 uses the same prediction errors with two different denominators.

![The size of the gain depends on the comparison](../assets/figures/ch14_fig26_gain.png)

**Figure 14-26. The size of the gain depends on the comparison.** (a) Adding the score reduces the squared error sum by 90 cm². (b) Dividing 90 by 1,500 gives a gain of 6 percentage points in explained variation. Dividing by 900 gives a 10% reduction in baseline error.

<iframe src="../assets/animations/ch14-error-gain.html" title="Two denominators for the same gain" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Two denominators for the same gain](../assets/animations/ch14-error-gain.png)

</iframe>

The score removes 90 cm² of squared error. That segment occupies 6% of the total variation and 10% of the baseline error. The second comparison magnifies the part the baseline model left unexplained.

### A Marker That Loses Its Neighbor

In the height study by Yengo and colleagues, the 12,111 variants accounted for about 40% of height variation in out-of-sample analyses of European ancestry populations and roughly 10–20% in the other ancestry groups studied. Those figures describe particular samples, predictors and study designs. Allele frequencies, LD, discovery sample composition and the environments in which people grow can all affect prediction.

Return to the two markers. Suppose the conditional height difference stays at 2 cm per G and zero per T, with equal genotype variances. If the dosage correlation falls from 0.5 to 0.1 in another population, the expected marginal T slope falls from 1 to 0.2 cm per copy. A score built around T would lose information even though the relationship between G and height had stayed exactly the same. The centimeter we first attributed to T depended on which chromosomes carried it.

In Figure 14-27, both populations have 20 copies of T among 40 chromosomes, but fewer of those copies accompany G in the second population.

![The same allele frequencies can conceal different amounts of LD](../assets/figures/ch14_fig27_tagging.png)

**Figure 14-27. The same allele frequencies can conceal different amounts of LD.** Each number counts chromosome copies carrying the indicated haplotype. Of the 20 copies with T, 15 carry G in the first population and 11 in the second. Under random pairing the expected population dosage correlations are 0.5 and 0.1, respectively.

<iframe src="../assets/animations/ch14-portability.html" title="When a tag becomes less informative" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![When a tag becomes less informative](../assets/animations/ch14-portability.png)

</iframe>

The simulation holds the frequencies of G and T at one half and varies how often they occur together on a chromosome. With random pairing of chromosomes the dosage correlation follows the haplotype correlation. The expected marginal slope at T changes even with the same conditional effects.

What, then, should we predict for a person with one G and one T? In the original six people, the joint fit gives a difference of 2 cm from a person with neither allele. Ridge at λ = 0.5 gives 1.50 cm, as does the lasso at that setting. The two penalties agree for this genotype but assign different weights to T. For a person with two T copies and no G, they predict 0.50 cm and zero, respectively. To decide which prediction to use, we need observations from people like those we hope to predict.
