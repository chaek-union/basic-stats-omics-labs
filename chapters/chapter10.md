# Chapter 10. From GWAS Estimates to Polygenic Scores

An allele at one marker is associated with two extra centimeters of adult height per copy. An allele at a neighboring marker is associated with one extra centimeter per copy. A person carries one copy of each. Should we add three centimeters to a prediction of that person’s height?

The second marker might lie near another gene involved in bone growth. It might also travel through families on the same stretch of chromosome as the first marker. If so, some of what we learn from the second marker may already be in the first. A third possibility is that recruitment brought taller people with similar ancestry into the study.

In **Figure 10-1**, a child inherits both markers and a third allele that the study did not measure.

![Two markers can travel together through a family](../assets/figures/ch10_fig01_shared_segment_v2.png)

**Figure 10-1. Two markers can travel together through a family.** (a) The circle and square mark the two measured sites on a chromosome segment. The blue diamond marks an unmeasured allele that could influence height. The child inherits the segment intact from one parent. Only the copy from that parent is shown. (b) At marker 1, the two chromosomes together carry zero, one or two copies of G.

Principal component analysis on six people and two markers finds a direction of genetic variation. Giving those same people heights changes the question. We can now ask how much each marker tells us about a measured trait, both on its own and after we know the other genotype.

---

## What Does a GWAS Estimate?

A **genome-wide association study** (GWAS) examines associations between genetic variants and a trait across the genome. In a common design, investigators fit a separate regression for each variant, keeping the phenotype and a set of adjustment variables fixed. The resulting summary statistics give one row per variant. A row usually names two alleles and reports an estimated coefficient, its standard error and a P value.

If both analyses use exactly the same participants, a person’s height stays fixed as we move from one row of the results file to the next. What changes is the set of people who share a genotype with that person.

### Which Allele Does the Column Count?

The **effect allele** is the allele whose copies the coefficient counts. At a biallelic autosomal site with alleles A and G, choosing G assigns counts 0, 1 and 2 to `A/A`, `A/G` and `G/G`. The chromosome pairs in **Figure 10-1b** show how to count the copies. The name says nothing about whether G is rare, harmful or functional. With imputed genotypes the predictor can be the expected count. The observed or expected count is called the **dosage**. Probabilities of 0.1, 0.6 and 0.3 for those genotypes give a dosage of 0 × 0.1 + 1 × 0.6 + 2 × 0.3 = 1.2.

In **Table 10-1**, G at marker 1 and T at marker 2 are the counted alleles. We assign simulated heights to the same six-person, two-marker genotype panel. The large differences make the arithmetic visible. Six observations would offer little evidence for a genome-wide discovery.

**Table 10-1. The same six simulated heights can be grouped by either marker.**

| Person | G copies at marker 1 | T copies at marker 2 | Height (cm) |
|---|---:|---:|---:|
| A | 0 | 0 | 159 |
| B | 0 | 1 | 161 |
| C | 1 | 0 | 163 |
| D | 1 | 2 | 161 |
| E | 2 | 1 | 163 |
| F | 2 | 2 | 165 |

People C and D both have one G. Their heights differ by two centimeters. Even if we knew the average height for every genotype, we would still have variation among people to explain.

### A Parameter, an Estimator, and an Estimate

Let X denote the G count and Y the height in centimeters. The additive **linear regression** model specifies a mean height at each count, E(Y | X) = α + βX. The intercept α is the mean at zero copies. The slope β is the difference in means for one more copy. The model treats the steps from zero to one and from one to two as equal. An individual measurement can fall above or below that mean.

The population slope β is a **parameter**. A rule for calculating a slope from a sample is an **estimator**. The number that rule gives for the six people in the table is an **estimate**, written β̂. A column named BETA or Estimate generally contains that last quantity. Drawing another sample can change it even if the population slope stays the same.

Suppose each of six independent measurements falls 1 cm above or below its population mean of 160 + 2X cm, with equal probability. With two people at each G count there are 64 equally likely patterns of deviations. **Figure 10-2** shows why the middle slope occurs more often than either extreme.

![A single population slope gives a distribution of estimates](../assets/figures/ch10_fig02_sampling_v2.png)

**Figure 10-2. A single population slope gives a distribution of estimates.** Each dot represents one of the 64 possible samples. The true slope is 2 cm per copy. The 24 samples in the middle have equal average deviations at zero and two copies. Changing either height at one copy leaves the slope unchanged.

A comparison across people cannot tell us how tall person C would have grown with one more G. Relatives may share environments, and a measured marker can accompany a different variant that affects growth.

### How the Line Is Fitted

For any proposed line, subtract its prediction from each observed height. Least squares chooses the line that minimizes the sum of those squared residuals. At a fixed slope, moving the line up or down until the residuals sum to zero gives the best intercept. The line then goes through the two sample means, one copy and 162 cm.

Write x = X − 1 and y = Y − 162. The residual at slope b is y − bx. Expanding the sum of squares gives Σy² − 2bΣxy + b²Σx². In **Table 10-1** the centered heights are −3, −1, 1, −1, 1 and 3. The products with the centered G counts are 3, 1, 0, 0, 1 and 3. They sum to 8, and Σx² = 4.

The expression becomes 22 − 16b + 4b² = 6 + 4(b − 2)². Its smallest value is 6 at b = 2. More generally the minimizing slope is β̂ = Σxy / Σx², provided the allele count varies. The fitted intercept is 162 − 2 × 1 = 160 cm. The three fitted heights are 160, 162 and 164 cm.

The vertical gaps in **Figure 10-3a** contribute to a single point on the curve in **Figure 10-3b**.

![The residual sum of squares is smallest at 2 cm per G](../assets/figures/ch10_fig03_least_squares_v2.png)

**Figure 10-3. The residual sum of squares is smallest at 2 cm per G.** (a) Each participant lies 1 cm above or below the fitted line. (b) The six squared distances sum to 6 cm² at the fitted slope and 22 cm² at zero.

### Two Slopes From the Same Heights

Now sort the same observations by T count, Z. People A and C form the zero group, B and E the one group, and D and F the two group. Their mean heights are 161, 162 and 163 cm. With z = Z − 1, the products zy sum to 4 and Σz² = 4. The slope is 1 cm per T. In **Figure 10-4**, locate B and D. They have the same height but move into different groups when we count T.

![Regrouping the same six people changes the slope](../assets/figures/ch10_fig04_marker_slopes_v2.png)

**Figure 10-4. Regrouping the same six people changes the slope.** Letters identify participants in Table 10-1. Open diamonds mark the mean heights along each fitted line. (a) The two outer means differ by 4 cm for G. (b) They differ by 2 cm for T. Both lines pass through 162 cm at one copy.

Each slope is a **marginal effect** with respect to the other marker. Each fit leaves the neighboring genotype out. Both lines pass through the same center. Summing their slopes treats the two estimates as if each measured a separate contribution.

<iframe src="../assets/animations/ch10-person-paths.html" title="Six paths between genotype groups" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Six paths between genotype groups](../assets/animations/ch10-person-paths.png)

</iframe>

A and F stay in their original groups. B and D each move one group higher, while C and E each move one group lower. Every height stays fixed.

### How Much Could the Estimate Vary?

At marker 1 the six residuals are −1, 1, 1, −1, −1 and 1 cm. We fitted an intercept and a slope. Dividing the residual sum of squares by the four remaining degrees of freedom gives 6/4 = 1.5 cm². With independent errors of constant variance and a correctly specified mean, the estimated **standard error** of the slope is √(1.5/4) ≈ 0.61 cm per copy. The second 4 is the spread Σx² of the genotypes. With less spread, the same noise would leave the slope less certain.

For a test of β = 0, the t statistic is 2/0.612 ≈ 3.27. Under normally distributed errors the two-sided P value from a t distribution with four degrees of freedom is about 0.031. The corresponding 95% interval is 2 ± 2.776 × 0.612, or about 0.30 to 3.70 cm per copy. This interval describes uncertainty in the slope. Predicting one person’s height also requires accounting for variation around the line.

For T, the residual sum of squares is 18 cm². The genotype spread is still 4, so the standard error is √[(18/4)/4] ≈ 1.06 cm per copy. The corresponding 95% interval runs from −1.94 to 3.94 cm per copy. The estimates in **Figure 10-5** differ in precision even though the two fits use exactly the same people.

![The smaller slope also has a wider confidence interval](../assets/figures/ch10_fig05_intervals_v2.png)

**Figure 10-5. The smaller slope also has a wider confidence interval.** The symbols show the estimates for G and T. Horizontal lines give separate 95% confidence intervals under the normal error model. The interval for T spans zero.

For T the t statistic is 1/1.061 ≈ 0.94 and the two-sided P value is about 0.399.

At a nominal cutoff of 0.05, one million valid continuous null tests would yield about 50,000 positives on average. A conventional threshold for common variants is 5 × 10⁻⁸. The first marker falls far short of that standard. The sign and units of an estimate, its precision and the evidence needed to select it in a genome scan answer different questions.

---

## What Changes When the Model Includes Other Variables?

Suppose one study center recruits older participants and the other recruits younger adults. Age at measurement can matter for standing height. If allele frequencies also differ between centers, the unadjusted slope can reflect the recruitment pattern. A comparison at similar ages and within centers addresses a different question.

Consider twelve people with heights given by 160 + X + 4C cm, where C identifies the study center. At G counts of zero, one and two, center 0 recruits three, two and one people, respectively. Center 1 recruits one, two and three. As the G count rises, the share from the taller center grows from one quarter to three quarters. The pooled means are 161, 163 and 165 cm. Within either center the slope is only 1 cm per G.

### Several Predictors or Several Outcomes?

A **multivariable regression** has several predictors. For example, a model for one outcome can use E(Y | X, age, center) = α + βX + γ age + δ center, with center coded 0 or 1. The fitted β compares expected heights at the same age and center. The model assumes a common slope across both centers. It is still a linear regression.

A **multivariate regression** models several outcomes jointly. A study of standing height and sitting height might estimate a pair of slopes for G and allow the remaining variation in the two heights to be correlated. A joint test can ask whether both slopes are zero. Regressing standing height on both G and T still gives a single outcome. The distinction depends on which side of the equation contains several variables ([Hidalgo & Goodman 2013, American Journal of Public Health](https://doi.org/10.2105/AJPH.2012.300897)).

### What Remains After Adjustment?

To calculate the adjusted slope by least squares, first fit height to the adjustment variables alone, including an intercept. Keep each person’s residual height. Fit the allele count to the same variables and keep the residual count. The slope of residual height on residual count is the genotype coefficient in the full model. Removing the age and center averages from height alone would leave the original genotype spread in the denominator.

For the twelve people recruited at two centers, the mean G counts are 2/3 and 4/3. **Figure 10-6** shows what happens when we adjust height alone and when we center both variables within each study center.

![Centering both variables recovers the within-center slope](../assets/figures/ch10_fig06_adjustment_v2.png)

**Figure 10-6. Centering both variables recovers the within-center slope.** (a) The pooled mean rises twice as fast as either center mean. (b) Removing center means from height alone leaves a genotype sum of squares of 8 and a slope of 5/6. (c) Centering both variables reduces that sum to 20/3 and gives a slope of 1 cm per copy. In panels b and c, larger symbols represent more people at the same coordinates.

Ancestry differences can create a spurious association through recruitment. Principal component scores can enter as additional covariates ([Price et al. 2006, Nature Genetics](https://doi.org/10.1038/ng1847)). Their success depends on the structure they capture. If the genotype is completely determined by center, no residual genotype variation remains to estimate a separate slope. Related participants can also have correlated errors. A mixed model can account for a covariance pattern estimated from genome-wide relatedness.

A GWAS can therefore adjust for many covariates and still report marginal effects with respect to other variants. The word “adjusted” is only informative when we know what the model included.

### Centimeters, Standard Deviations, and Log Odds

Rescaling the phenotype changes the coefficient. Dividing centered heights by a reference standard deviation of 8 cm turns 2 cm per copy into 0.25 standard deviations per copy. Reversing the counted allele changes X to 2 − X. The fitted line 160 + 2X becomes 164 − 2(2 − X). Both expressions predict exactly the same height.

For a binary outcome, **logistic regression** models the logarithm of the odds. If p is the probability of an event, the odds are p/(1 − p). A slope of 0.20 on the natural log scale gives an odds ratio of exp(0.20) ≈ 1.22 per copy at fixed covariates. Starting from p = 0.10, multiplying the odds 1/9 by 1.22 gives a probability near 0.119. Starting from 0.50 gives about 0.550. The same coefficient produces different probability changes.

The probability change in **Figure 10-7** is the difference between the two probabilities, expressed in percentage points.

![A fixed odds ratio produces the largest probability changes near the middle](../assets/figures/ch10_fig07_odds_v2.png)

**Figure 10-7. A fixed odds ratio produces the largest probability changes near the middle.** The two marks show the gains from starting probabilities of 0.10 and 0.50 for a log odds increase of 0.20. The gains shrink toward zero at both ends.

A binary trait alone does not establish the scale. A linear model fitted to a zero or one outcome has a different interpretation. The study methods and column definitions tell us whether a file reports a slope, a log odds ratio or an odds ratio.

---

## Why Does the Second Marker Predict Height?

Person F carries both G and T on each chromosome copy. Person A carries neither. Those two people alone account for the entire positive sum of products between the centered genotype columns. How much of the T slope could come from the tendency of G and T to occur together?

**Figure 10-8** shows how each row of **Table 10-1** can arise from two chromosome copies.

![The six people carry twelve copies of the chromosome segment](../assets/figures/ch10_fig08_six_pairs_v2.png)

**Figure 10-8. The six people carry twelve copies of the chromosome segment.** The circles show marker 1 and the squares show marker 2. Counting G and T across each pair gives the two dosage columns. Only A and F differ from the mean of one copy at both sites.

A parent with GT on one chromosome and AC on the other can pass on G without T if a crossover occurs between the two sites.

<iframe src="../assets/animations/ch10-exchange.html" title="A crossover separates two marker alleles" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![A crossover separates two marker alleles](../assets/animations/ch10-exchange.png)

</iframe>

The two inner chromatids exchange segments to form recombinant GC and AT chromatids along the crossing paths, while the outer two retain the parental GT and AC combinations. Over generations, transmission of recombinant chromosomes can weaken the association between markers.

### Counting Pairs on Chromosomes

**Linkage disequilibrium** (LD) describes an association between alleles at different loci in a population. A calculation on haplotypes asks whether G and T occur on the same chromosome copy more often than their individual frequencies would predict. Suppose the other alleles are A at marker 1 and C at marker 2. The two letters in GT describe one chromosome across two sites.

Each person in our example is homozygous at one or both markers. That makes the pair of haplotypes unambiguous. Person B has zero G and one T, so the two chromosomes carry AC and AT. Person D has one G and two T, giving AT and GT. Across all six people the counts are four AC, two AT, two GC and four GT.

Each counted allele occurs on 6/12 chromosomes. Under independence the expected frequency of GT is 0.5 × 0.5 = 0.25. We observe 4/12 = 1/3. The difference between the observed and expected frequencies, D = p(GT) − p(G)p(T), is 1/12. D is negative when G and T occur together less often than expected. The correlation r divides D by √[p(G)(1 − p(G))p(T)(1 − p(T))]. Here the denominator is 1/4, so r = 1/3 and r² = 1/9.

A double heterozygote would present a different problem. Both AC paired with GT and AT paired with GC give one G and one T. Inferring phase in that situation requires additional information such as spanning sequencing reads, family transmission, or reference panels.

**Figure 10-9** shows both possible arrangements of the same four alleles.

![One G and one T can occur together or apart](../assets/figures/ch10_fig09_phase_v2.png)

**Figure 10-9. One G and one T can occur together or apart.** This person is outside the six-person sample. The two arrangements give the same unphased genotypes. The upper pair contributes one GT chromosome to a haplotype count. The lower pair contributes none.

### Counting Pairs of Dosages

With one row per person we can calculate a correlation without resolving phase. The centered columns in **Table 10-1** are x = (−1, −1, 0, 0, 1, 1) and z = (−1, 0, −1, 1, 0, 1). Their correlation is Σxz / √(Σx² × Σz²) = 2/√(4 × 4) = 0.5. Squaring gives 0.25. A fitted line using one count explains a quarter of the sample variation in the other count.

How can the same genotypes give 1/9 and 1/4? A dosage adds the indicators on two chromosomes. Multiplying two dosages gives four products. Two pair alleles on the same chromosome and two reach across the pair. If chromosomes pair independently from one population, the cross-chromosome covariances vanish in expectation. Both the covariance and each variance double, leaving the population correlation unchanged. In six people, the pairing need not reflect that expectation.

Trace each dashed link in **Figure 10-10** from the first marker to the second.

![A dosage product pairs alleles in four ways](../assets/figures/ch10_fig10_dosage_products_v2.png)

**Figure 10-10. A dosage product pairs alleles in four ways.** Both diagrams show person F. The dashed lines link sites on the same chromosome copy at left and on opposite copies at right. Each link contributes one to the uncentered product if its endpoints are G and T.

Centering each allele indicator at 0.5 and summing over all six people gives 1 from the same-copy pairs and 1 from the opposite-copy pairs. Together they account for the numerator of 2 in the dosage correlation.

The next regression uses the six rows of people. Its input is the signed dosage correlation 0.5. Changing the counted allele at one marker reverses the sign of r and leaves r² unchanged. The squared value alone cannot tell us which direction to adjust a coefficient.

### What Does T Add Once We Know G?

Fit both counts in one model. For centered heights write the prediction as u x + v z. The least squares residual must have zero product sum with each predictor. Multiplying by x and summing gives 8 = 4u + 2v. Multiplying by z gives 4 = 2u + 4v. After dividing each equation by four, the two marginal slopes appear on the left.

2 = u + 0.5v

1 = 0.5u + v

Subtracting half the first equation from the second leaves 0 = 0.75v. The **conditional effect** of T is therefore 0 cm per copy in this fit, and that of G is 2. Equivalently, the part of z left after accounting for x is z − 0.5x. Its product sum with height is 4 − 0.5 × 8 = 0.

For the person in the opening question, the joint prediction relative to zero copies at both sites is 2 × 1 + 0 × 1 = 2 cm. Adding the marginal slopes would give 3 cm. The difference arises because T partly predicts G. Even the joint fit leaves open whether G itself affects growth or tags an unmeasured variant.

If T carries information about height beyond G, people with more T copies than their G count predicts might also be taller. **Figure 10-11** puts this comparison on the horizontal axis.

![The part of T dosage unexplained by G has a flat association with height](../assets/figures/ch10_fig11_conditional_v2.png)

**Figure 10-11. The part of T dosage unexplained by G has a flat association with height.** Each point represents one person. The horizontal position measures the difference between the observed and predicted T counts. The fitted line stays at the sample mean of 162 cm even though the two extreme heights belong to people with different residual counts.

### When Two Markers Give Nearly the Same Information

For predictors with equal sums of squares and correlation r, the same elimination divides by 1 − r². At r = 0.99, that denominator is only 0.0199. A small change in one marginal estimate can then move the joint coefficients in opposite directions. At r = 1, identical centered columns tell us only their combined coefficient. Many pairs of weights predict the same heights.

In **Figure 10-12** we increase the second marginal estimate by 0.02 cm per copy while keeping the first fixed.

![A small change in one marginal estimate can move two joint weights in opposite directions](../assets/figures/ch10_fig12_instability_v2.png)

**Figure 10-12. A small change in one marginal estimate can move two joint weights in opposite directions.** The T weight changes by 0.02/(1 − r²) and the G weight by −r times that amount. At r = 0.99 the changes are about +1.005 and −0.995 cm per copy. Their sum is only about 0.010.

Real GWAS data can also contain several distinguishable signals in one region. In a study of about 5.4 million people, [Yengo et al. 2022, Nature](https://doi.org/10.1038/s41586-022-05275-y) identified 12,111 height-associated variants in 7,209 genomic segments. The number of regions and the number of signals differ. Automatically keeping just one variant in each region can discard information.

---

## How Should a Prediction Use Uncertain Slopes?

A weight that fits a discovery sample closely may fit the next sample poorly. This can happen even at markers with little LD. In a scan of noisy estimates, the ones selected for their large magnitudes tend to include unusually large sampling errors. With correlated markers there is a second difficulty. A small change in the data can shift weight from one neighbor to another.

**Shrinkage** pulls estimates toward a reference value, often zero. Accepting some bias can reduce variation across training samples enough to improve predictions. The target is the error in new people. The smallest residual sum of squares in the discovery sample favors the unpenalized fit by construction.

**Figure 10-13** uses five equally likely slope estimates of 0, 1, 2, 3 and 4 cm per copy. The population slope is 2. Multiplying each estimate by a factor a gives a mean of 2a and a variance of 2a². For a one-copy contrast the **mean squared error** is (2a − 2)² + 2a².

![A biased estimate can have a smaller mean squared error](../assets/figures/ch10_fig13_bias_variance_v2.png)

**Figure 10-13. A biased estimate can have a smaller mean squared error.** Multiplying all five estimates by the same factor reduces the variance as the factor falls from one. Squared bias increases. For a one-copy contrast, their sum reaches its minimum of 4/3 cm² at a multiplier of two thirds.

### What Is Being Penalized?

For the two centered predictors, use half the sum of squared errors divided by four, the common predictor sum of squares. Call this loss L. Expanding the square and collecting terms gives

L(u, v) = 22/8 − 2u − v + (u² + uv + v²)/2.

The middle terms come from the two marginal slopes. The product uv comes from LD between the predictors. With uncorrelated centered columns that product would disappear. We keep it in both fits that follow.

The divisor fixes the scale of the penalty parameter λ. We use the same centered counts throughout and leave the intercept unpenalized. In a genome-wide fit, differences in allele frequency give markers very different spreads. Standardizing each column before a fit penalizes effects per standard deviation of genotype. A score using raw allele counts then requires conversion of those weights back to the per-copy scale and a corresponding adjustment to the intercept.

For a fixed G weight u, the loss is smallest at v = 1 − 0.5u. Thus the best T weight is 1 when G is absent from the model and zero when u = 2. The same cross-product term uv explains both results.

### Why Ridge Gives Weight to Both Markers

Squaring each weight charges a disproportionately steep cost on a single large weight, so spreading the signal across two correlated markers becomes cheaper than loading it all onto one. **Ridge regression** adds λ(u² + v²)/2 to L. Each coefficient now contributes an extra λ times its own value to the derivative. The two equations become (1 + λ)u + 0.5v = 2 and 0.5u + (1 + λ)v = 1. At λ = 0.5 the solution is u = 1.25 and v = 0.25. Substitution gives 1.875 + 0.125 = 2 and 0.625 + 0.375 = 1.

One weight has grown from zero. The squared penalty makes a large coefficient costly. A correlated neighbor can take some weight while preserving much of the fit. The total squared length falls from 4 to 1.25² + 0.25² = 1.625. Shrinkage of the vector can therefore coexist with an increase in one coordinate.

### How a Lasso Weight Reaches Zero

Charging a flat fee per unit of weight instead of a squared fee leaves a sharp threshold at zero, so a marker whose extra predictive gain falls short of that entry fee receives an exact zero weight. The least absolute shrinkage and selection operator, or **lasso**, adds λ(|u| + |v|) to L. At zero the absolute value has a corner. Moving either way costs λ per unit at the start. A small improvement in fit can be too weak to justify moving at all.

Set v = 0 and suppose u is positive. Balancing the slope of the loss against the penalty gives u = 2 − λ. At λ = 0.5 this gives u = 1.5. The initial gain per unit from increasing v is 1 − 0.5 × 1.5 = 0.25. It falls below the penalty of 0.5. Moving v in the negative direction also increases the objective. The solution is (1.5, 0).

For 0 ≤ λ < 2, u = 2 − λ is positive and the initial gain for v is λ/2. That gain never exceeds λ, so v stays at zero. At λ = 2, u reaches zero too. **Figure 10-14** follows both solutions as λ increases from 0 to 2. The numerical values of λ refer to different penalties. Matching their numbers does not match the amount of shrinkage.

![Ridge and lasso take different paths from the same joint fit](../assets/figures/ch10_fig14_penalty_paths_v2.png)

**Figure 10-14. Ridge and lasso take different paths from the same joint fit.** (a) Each ellipse joins pairs of weights with equal unpenalized loss. Both paths start at the minimum, (2, 0). The symbols mark the solutions at λ = 0.5. (b) As the penalty grows, the ridge weight for T rises and then falls. The lasso weight for T stays at zero. Coefficients are in centimeters per copy.

With nearly interchangeable predictors, a small change in the sample can change which marker the lasso retains. A zero weight says how the prediction rule uses the available information. It provides no test of biological function.

<iframe src="../assets/animations/ch10-corner.html" title="A minimum at the corner of the lasso penalty" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![A minimum at the corner of the lasso penalty](../assets/animations/ch10-corner.png)

</iframe>

With u fixed at 1.5, the best value of v without a penalty is 0.25. Once λ reaches 0.25, the minimum stays at zero. This calculation holds u fixed to isolate the effect of the corner.

### Working With Published Summary Statistics

The two equations suggest a way to work without each participant’s height. For standardized predictors measured in the same sample, the marginal slopes give the predictor–outcome products after scaling. A matrix of signed correlations supplies the products between predictors. Diagonal entries are one. Off-diagonal entries describe LD. If covariates were removed, these quantities must refer to compatible residualized variables.

An external reference panel can approximate the missing LD matrix. Its allele coding must agree with the discovery file, and its correlations must represent the discovery population reasonably well. Different sample sizes across markers, imputation errors and ancestry differences can all weaken this approximation.

Suppose the reference panel counts C while the association file counts T. The correlation changes from 0.5 to −0.5, yet its square stays at 0.25. Keeping the original marginal slopes mixes two allele codings and gives the equations u − 0.5v = 2 and −0.5u + v = 1. Their solution is u = 10/3 and v = 8/3. Recoding C as T in the reference panel restores the joint estimates of 2 and 0.

<iframe src="../assets/animations/ch10-intersection.html" title="Signed linkage disequilibrium moves the joint solution" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Signed linkage disequilibrium moves the joint solution](../assets/animations/ch10-intersection.png)

</iframe>

Each line contains the weights that satisfy one equation. Their intersection satisfies both. The dashed path shows how the solution depends on the assumed correlation. Only the endpoints represent the two allele codings.

[Mak et al. 2017, Genetic Epidemiology](https://doi.org/10.1002/gepi.22050) developed lassosum, which uses **penalized regression** with summary statistics and a reference panel. The two-marker calculation illustrates the L1 penalty in that family of methods. Implementations also specify how to regularize the estimated LD matrix. A different approach, PRS-CS, uses a Bayesian model with continuous shrinkage priors and estimates posterior weights using local LD ([Ge et al. 2019, Nature Communications](https://doi.org/10.1038/s41467-019-09718-5)). The choice of method determines whether weights commonly reach exactly zero.

---

## From a Weight File to One Person’s Score

A **polygenic score** is a weighted sum of allele dosages across variants. For disease susceptibility the term **polygenic risk score** (PRS) is common. Each scoring row must specify the variant, the allele to count and a signed weight. A discovery GWAS estimates associations. A scoring method selects or modifies weights. A target genotype file supplies the counts for each new person.

Apply the two sets of weights from **Figure 10-14** to the genotypes in **Table 10-1**. People C and D each carry one G. Their T counts differ by two. Does that difference matter for the prediction in **Figure 10-15**?

![Two prediction rules can agree for one genotype and disagree for another](../assets/figures/ch10_fig15_predictions_v2.png)

**Figure 10-15. Two prediction rules can agree for one genotype and disagree for another.** The vertical axis measures predicted height relative to a person with neither allele. Letters locate the six people on the ridge predictions. The other combinations have no observations in Table 10-1. (a) At zero G copies, only ridge responds to T. (b) At one G, ridge gives C and D scores of 1.25 and 1.75 cm. Lasso gives both 1.50 cm. (c) With two copies of each allele, both scores reach 3 cm.

The agreement at one copy of each allele is especially easy to miss. Ridge gives 1.25 + 0.25 = 1.50 cm and lasso gives 1.50 + 0 = 1.50 cm. The two rules make different predictions for four of the six people in **Table 10-1**.

The disease score in **Table 10-2** uses a different set of sites and a different unit.

### Which Copies Enter the Sum?

The three weights in **Table 10-2** are on the natural log odds scale. The variant names stand for distinct, already matched sites. In a real file, matching requires consistent genomic coordinates, reference assembly and strand. At an A/T or C/G site, a strand reversal can leave the same pair of letters. Frequency information can sometimes resolve the direction. A site with unresolved orientation should be excluded.

Reading both strands in **Figure 10-16** shows why allele letters alone can leave the orientation unresolved.

![A strand change can preserve the same allele pair](../assets/figures/ch10_fig16_strand_v2.png)

**Figure 10-16. A strand change can preserve the same allele pair.** At left, each DNA duplex shows one possible allele at an A/T site. The opposite strand exchanges the two alleles while preserving the set of letters. At right, each chromosome carries G at a separate A/G site. The score counts A, so this genotype contributes zero copies.

**Table 10-2. Each contribution uses the allele named by the scoring file.**

| Site | Counted allele | Target genotype | Copies | Weight | Contribution |
|---|---|---|---:|---:|---:|
| 1 | G | `G/G` | 2 | 0.20 | 0.40 |
| 2 | C | `C/T` | 1 | −0.10 | −0.10 |
| 3 | A | `G/G` | 0 | 0.30 | 0.00 |

Let Gⱼ count copies of the specified allele at site j and wⱼ be its weight. The score is ΣwⱼGⱼ = 0.20 × 2 − 0.10 × 1 + 0.30 × 0 = 0.30. At site 3 the file might report two copies of G. The count for A is then 2 − 2 = 0. Using the G count directly would raise the score to 0.90. A missing genotype would leave the count unknown. Replacing a missing call with zero would silently assign a particular genotype.

### What Happens to the Score When We Count the Other Allele?

At site 2, counting T instead of C and reversing the sign gives +0.10 × (2 − G₂) in place of −0.10 × G₂. The new contribution exceeds the old one by 0.20 for every diploid person with a complete call. Rankings stay fixed, but an intercept fitted to the old scores would need to decrease by 0.20. Allele conventions matter even for a heterozygote whose count is one either way.

<iframe src="../assets/animations/ch10-recode.html" title="Changing the counted allele and the intercept" loading="lazy" style="display:block;width:100%;height:435px;margin:1.5em 0 1em;border:0">

![Changing the counted allele and the intercept](../assets/animations/ch10-recode.png)

</iframe>

The three paths remain parallel. Counting T adds 0.20 to every score. Decreasing the intercept by 0.20 restores each fitted log odds, including the value for the heterozygote.

A score S of 0.30 has no percent sign. If a fitted model specifies log odds = α + S, two people whose scores differ by 0.30 have an odds ratio of exp(0.30) ≈ 1.35 at equal values of other predictors. In a new cohort we may need a different slope for S as well as a different intercept. A case–control sampling fraction by itself cannot supply the population **baseline risk**.

Standardizing a score also changes the scale. With reference mean 0.10 and standard deviation 0.20, this person’s standardized score is (0.30 − 0.10)/0.20 = 1. That places the person one standard deviation above the reference mean. It gives no absolute probability of disease.

---

## How Well Does the Score Travel?

The discovery sample supplies the association estimates. A validation sample can guide the choice of penalty or variant threshold. Once that choice is fixed, a separate test sample estimates performance. If the same outcomes guide tuning and evaluation, a lucky setting can look better than it will in new people. Close relatives split across samples can inflate apparent performance as well.

Which penalty would we choose from the training errors alone? **Figure 10-17** shows how the decision changes when we use the validation sample instead.

![Validation selects a different penalty from training](../assets/figures/ch10_fig17_validation_v2.png)

**Figure 10-17. Validation selects a different penalty from training.** The training and validation lines connect the three candidate settings. The smallest training error occurs at zero. Validation selects 0.5, with a mean squared error of 8 cm². The single test result for this setting is 11 cm². All three samples are simulated.

### What Does the Score Add?

For height, compare predictions from a baseline model with predictions after adding the score. Suppose both models were fixed before testing. In the same test set, their sums of squared errors are 900 and 810 cm². If the total squared deviation from the test mean is 1,500 cm², the two values of R² = 1 − error sum/total sum are 0.40 and 0.46. The gain is 90/1,500 = 0.06, or six percentage points. Relative to the error left by the baseline, the reduction is 90/900 = 10%.

For disease, ranking and probability require separate checks. The area under the receiver operating characteristic curve measures how often a case ranks above a control, counting a tie as half. **Calibration** asks whether observed event frequencies agree with predicted probabilities over a specified period. Increasing the intercept of every prediction can preserve all rankings while overstating every probability.

### A Marker That Loses Its Neighbor

In the height study by Yengo and colleagues, the 12,111 variants accounted for about 40% of height variation in out-of-sample analyses of European ancestry populations and roughly 10–20% in the other ancestry groups studied. Those figures describe particular samples, predictors and study designs. Allele frequencies, LD, discovery sample composition and the environments in which people grow can all affect prediction.

Return to the two markers. Suppose the conditional height difference stays at 2 cm per G and zero per T, with equal genotype variances. If the dosage correlation falls from 0.5 to 0.1 in another population, the expected marginal T slope falls from 1 to 0.2 cm per copy. A score built around T would lose information even though the relationship between G and height had stayed exactly the same. The centimeter we first attributed to T depended on which chromosomes carried it.

In **Figure 10-18**, both populations have 20 copies of T among 40 chromosomes, but fewer of those copies accompany G in the second population.

![The same allele frequencies can conceal different amounts of LD](../assets/figures/ch10_fig18_tagging_v2.png)

**Figure 10-18. The same allele frequencies can conceal different amounts of LD.** Each number counts chromosome copies carrying the indicated haplotype. Of the 20 copies with T, 15 carry G in the first population and 11 in the second. Under random pairing the expected population dosage correlations are 0.5 and 0.1, respectively.

What, then, should we predict for a person with one G and one T? In the original six people, the joint fit gives a difference of 2 cm from a person with neither allele. Ridge at λ = 0.5 gives 1.50 cm, as does the lasso at that setting. The two penalties agree for this genotype but assign different weights to T. For a person with two T copies and no G, they predict 0.50 cm and zero, respectively. To decide which prediction to use, we need observations from people like those we hope to predict.

Large cross-ancestry evaluations confirm how steeply single-ancestry training degrades across populations. Scores trained on European GWAS summary statistics showed 1.6- to 4.9-fold lower predictive accuracy in non-European groups across seventeen quantitative traits in UK Biobank ([Martin et al. 2019, Nature Genetics](https://doi.org/10.1038/s41588-019-0379-x)). Rather than dropping only at continental boundaries, individual accuracy declines smoothly as genetic distance from the training cohort increases in principal-component space, with correlations between −0.71 and −0.97 across 84 traits ([Ding et al. 2023, Nature](https://doi.org/10.1038/s41586-023-06079-4)).

Multi-ancestry polygenic scoring methods address this loss by combining GWAS summary statistics from multiple populations while pairing each ancestry with its own LD reference panel ([Kachuri et al. 2023, Nature Reviews Genetics](https://doi.org/10.1038/s41576-023-00637-2)). Coupled continuous-shrinkage priors such as PRS-CSx share effect-size shrinkage across discovery populations while allowing population-specific tagging structures to differ, raising median out-of-sample R² over European LDpred2 by 52.3% in East Asian targets and 45.1% in African targets ([Ruan et al. 2022, Nature Genetics](https://doi.org/10.1038/s41588-022-01054-7)). Even with large diverse cohorts, however, the gain from multi-ancestry pooling depends on trait polygenicity and locus-specific ancestry differences such as the *DARC* region for neutrophil count ([Tsuo et al. 2024, bioRxiv](https://doi.org/10.1101/2024.08.06.606846)).
