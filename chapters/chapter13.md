# Chapter 13. De Novo Variant Burden Tests, Covariate Adjustment, and Residuals

Whole-genome sequencing of twelve parent–offspring trios—six children diagnosed with a neurodevelopmental condition and six unaffected siblings—produces an eye-catching raw comparison. The six affected probands carry an average of 80.0 **de novo variant** (DNV) calls across the autosomes, whereas the six unaffected siblings carry an average of 63.0 calls. A two-sample comparison reports a surplus of +17.0 mutations per proband (p = 0.0221), seemingly pointing to a genome-wide elevation in germline **variant burden**.

Before concluding that affected children experience higher mutation rates across the entire genome, examine the family records accompanying those sequencing libraries in **Table 13-1**. The fathers of the six affected probands averaged 35.0 years of age at conception (ranging from 28 to 40 years), whereas the fathers of the six unaffected siblings averaged 29.0 years (ranging from 23 to 35 years). Moreover, the proband libraries contain more **callable sequence**, the part of the genome with enough high-quality reads to call variants reliably, averaging 2.75 autosomal gigabases compared with 2.55 gigabases in the sibling libraries. Because human germline mutation counts rise steadily with father’s age at conception and scale directly with how much of the genome is callable, a raw difference between cases and siblings blends true disease risk with parental age and sequencing exposure.

**Table 13-1. Twelve parent–offspring trios with parental ages, callable autosomal sequence, observed WGS de novo variants, joint OLS fitted values, and raw residuals.**

| Trio | Group | Paternal age (yr) | Maternal age (yr) | Callable sequence (Gb) | Observed DNVs | Joint fitted DNVs | Raw OLS residual |
|---|---|---:|---:|---:|---:|---:|---:|
| S1 | Sibling | 23 | 24 | 2.50 | 55 | 51 | +4 |
| S2 | Sibling | 26 | 23 | 2.50 | 51 | 57 | −6 |
| S3 | Sibling | 28 | 30 | 2.55 | 55 | 61 | −6 |
| S4 | Sibling | 30 | 26 | 2.55 | 71 | 65 | +6 |
| S5 | Sibling | 32 | 33 | 2.60 | 75 | 69 | +6 |
| S6 | Sibling | 35 | 30 | 2.60 | 71 | 75 | −4 |
| C1 | Case | 28 | 26 | 2.70 | 70 | 66 | +4 |
| C2 | Case | 32 | 34 | 2.70 | 64 | 74 | −10 |
| C3 | Case | 35 | 31 | 2.75 | 78 | 80 | −2 |
| C4 | Case | 36 | 33 | 2.75 | 92 | 82 | +10 |
| C5 | Case | 39 | 39 | 2.80 | 90 | 88 | +2 |
| C6 | Case | 40 | 34 | 2.80 | 86 | 90 | −4 |

Every regression, count model, residual calculation, and partial-regression comparison below reuses the exact twelve trios of **Table 13-1**. Watching the apparent +17.0 DNV gap shrink to +5.0 after paternal-age adjustment, flatten further once callable gigabases enter as a log exposure offset, and distort downward to +3.2 under naive two-step residualization turns abstract regression algebra into concrete genetic intuition.

---

## Germline Biology and the Paternal Age Effect

De novo single-nucleotide variants arise anew in the parental germ cells (or very early in embryonic development) and are therefore absent from parental blood DNA while present constitutively in the child. Unlike inherited variants shared across generations, the total number of germline DNVs carried by a child depends strongly on each parent’s age at conception and differs between the paternal and maternal germlines. The steady rise with father’s age is known as the **paternal age effect**.

The biological root of this asymmetry lies in gametogenesis (**Figure 13-1a**). In females, oogonia complete roughly 24 to 30 pre-meiotic DNA replications during fetal development and enter prolonged meiotic arrest before birth; regardless of whether a woman conceives at age 20 or age 40, her oocytes have undergone essentially the same fixed number of mitotic divisions. In males, by contrast, spermatogonial stem cells begin dividing continuously at puberty roughly every 16 days—about 23 mitotic replications per year—reaching roughly 375 cumulative divisions by age 30 and over 600 divisions by age 40. Every round of DNA synthesis and ongoing repair carries a small probability of copying error, so older fathers transmit steadily more point mutations to their offspring.

Whole-genome sequencing of 78 Icelandic parent–offspring trios quantified this germline clock with remarkable precision ([Kong et al. 2012, Nature](https://doi.org/10.1038/nature11396)). Across 4,933 confirmed DNVs, each trio averaged 63.2 de novo mutations—corresponding to a germline mutation rate of 1.20 × 10⁻⁸ per base pair per generation—and phased variants showed a 3.9:1 paternal-to-maternal ratio (55.4 paternal versus 14.2 maternal DNVs). Each additional year of father’s age added +2.01 DNVs per genome (SE = 0.17, P = 3.6 × 10⁻¹⁹), doubling paternal mutation load roughly every 16.5 years.

Expanding the Icelandic dataset to 1,548 parent–offspring trios and 108,778 high-quality DNVs (averaging 70.3 per proband, with 80.4% phased to the paternal germline in 225 multigenerational families) refined both parental slopes simultaneously ([Jónsson et al. 2017, Nature](https://doi.org/10.1038/nature24018)). Father’s age added +1.51 DNVs per year (95% CI 1.45–1.57) and mother’s age added +0.37 DNVs per year (95% CI 0.32–0.43), while clustered mutations accumulated faster with maternal age than paternal age (0.032 versus 0.019 clusters per year, P = 0.0062) and concentrated maternal C>G substitutions within the first 20 Mb of chromosome 8p.

Just as instructive statistically was the fate of mother’s age in the same Icelandic cohort. Because couples tend to be close in age, maternal age and paternal age correlated strongly at r = 0.83. When tested alone in a simple regression, maternal age appeared overwhelmingly significant at P = 1.9 × 10⁻¹²—easily fooling a naive analysis into attributing a large linear age slope to mothers. Once both parental ages entered a joint **multivariable regression**, maternal age collapsed to null (P = 0.49) while paternal age remained decisive (P = 3.3 × 10⁻⁸) ([Kong et al. 2012, Nature](https://doi.org/10.1038/nature11396)).

Our twelve-trio teaching dataset in **Table 13-1** reproduces this exact collinearity dynamic (**Figure 13-1b**). Paternal and maternal ages correlate at r = 0.843 across the twelve couples. Tested alone, maternal age appears strongly associated with DNV count (+2.11 DNVs per year, p = 0.0066); entered jointly alongside paternal age, the maternal slope collapses to −0.08 DNVs per year (p = 0.93) while the paternal slope remains strong at +2.36 DNVs per year (p = 0.0135).

![Two-panel figure comparing continuous paternal versus fixed maternal germline cell divisions across age and contrasting marginal versus joint paternal and maternal age regression slopes](../assets/figures/ch13_fig01_germline_paternal_age.png)

**Figure 13-1. Continuous spermatogonial replication drives the paternal age effect and creates spurious marginal maternal-age slopes.** (a) Paternal spermatogonial stem cells accumulate roughly 23 mitotic divisions per year after puberty (driving a 3.9:1 paternal-to-maternal DNV ratio), whereas maternal oocytes remain fixed near 30 fetal divisions. (b) In the twelve-trio cohort of Table 13-1 (parental age correlation r = 0.843), maternal age alone displays a strong spurious slope (+2.11 DNVs/yr, p = 0.0066) that collapses to −0.08 DNVs/yr (p = 0.93) in joint regression with paternal age (+2.36 DNVs/yr, p = 0.0135).

Modern mega-cohorts have refined this biology to tens of thousands of families. Of 41,421 SSC and SPARK trios, 31,268 whole-exome and 9,848 whole-genome trios remained after excluding samples with outlying DNV counts and one member of each identical-twin pair. Their analysis confirmed the strong paternal dominance (~3:1 male-to-female phased ratio) while highlighting subtle maternal contributions and sex-aware burden modeling ([Turner et al. 2026, Human Genomics](https://doi.org/10.1186/s40246-026-00961-8)), extending large-scale neurodevelopmental and congenital-disease DNV studies by Satterstrom et al. ([2020, Cell](https://doi.org/10.1016/j.cell.2019.12.036)), Fu et al. ([2022, Nature Genetics](https://doi.org/10.1038/s41588-022-01104-0)), Richter et al. ([Richter et al. 2020, Nature Genetics](https://doi.org/10.1038/s41588-020-0652-z)), and Stankovic et al. ([Stankovic et al. 2024, Nature](https://doi.org/10.1038/s41586-024-07931-x)).

### Why Unadjusted Case–Sibling Burden Tests Fail

In neurodevelopmental genetics, comparing de novo mutation counts between affected probands and their unaffected siblings—or between independent case trios and control trios—is a standard test of whether a variant class (such as protein-truncating variants, damaging missense substitutions, or conserved noncoding mutations) contributes to disease risk. Yet a raw comparison of mean DNV counts between cases and siblings routinely produces false-positive burden signals whenever any nuisance **covariate** affecting DNV counts differs between the two groups.

An everyday epidemiological comparison makes the danger clear. Suppose Village B reports a much higher prevalence of dementia than Village A, and researchers begin searching for genetic differences between the two villages. If residents of Village B turn out to be 20 years older on average than residents of Village A, comparing disease rates without accounting for age mixes a strong known risk factor into the genetic test. The exact same distortion arises when two sequencing cohorts differ in parental age.

Two confounders dominate real sequencing cohorts. The first is parental age imbalance. Even within simplex families, birth order differs systematically between probands and siblings (for example, when families stop having additional children after a diagnosis, or when older-born siblings serve as controls), and across cohorts ascertained from different clinics, mean paternal age often shifts by one to five years. Parental age distributions also vary with cohort demographics and disease onset patterns—such as early-onset neurodevelopmental conditions versus late-onset neurodegenerative disorders—so adjusting for parental age corrects sample composition rather than assigning blame or stigma to any parent group. Because each year of paternal age adds roughly 1.5 to 2.0 whole-genome DNVs ([Jónsson et al. 2017, Nature](https://doi.org/10.1038/nature24018); [Kong et al. 2012, Nature](https://doi.org/10.1038/nature11396)), a seemingly minor 2-year difference in average father’s age injects roughly +3.0 to +4.0 extra neutral DNVs per case purely from spermatogonial replication; in **Table 13-1**, the 6.0-year gap (35.0 versus 29.0 years) injects +12.0 extra DNVs per case before any disease mechanism operates.

The second confounder is technical sequence exposure: differences in sequencing depth, target-capture kit in whole-exome studies, PCR-free versus PCR-amplified library chemistry, mappable callable base pairs, or parent-of-origin calling sensitivity ([Turner et al. 2026, Human Genomics](https://doi.org/10.1186/s40246-026-00961-8); [Richter et al. 2020, Nature Genetics](https://doi.org/10.1038/s41588-020-0652-z)). In **Table 13-1**, case libraries average 2.75 callable gigabases versus 2.55 gigabases for sibling libraries—a 7.8% expansion in searchable sequence that naturally produces roughly 7.8% more called mutations even at identical per-base mutation rates. Simply discarding trios outside a narrow matched age window throws away valuable statistical power and rarely removes coverage differences simultaneously. Modeling case status, parental age, and callable exposure jointly solves both problems while using every sequenced trio.

---

## Regression Covariate Adjustment on Identical Age

What does it actually mean to "adjust for father’s age" in a regression model? Rather than modifying anyone’s DNA or guessing what a child’s mutations would have been in another family, regression **adjustment** poses one direct comparison: if an affected proband and an unaffected sibling had fathers of the exact same age, how many extra de novo variants would the proband carry? Geometrically, instead of collapsing all six cases into one flat horizontal mean (80.0) and all six siblings into another flat horizontal mean (63.0), the model fits two parallel slanted lines sharing the same paternal-age slope and measures the constant vertical distance between them at any fixed age.

This framing separates an individual-level observation from a group-level statistical test. A single affected child truly can carry 17 more de novo mutations than a particular unaffected child, and one of those variants can reduce expression of a neurodevelopmental gene and alter neuronal maturation. A burden regression, however, evaluates a group-level contrast across cohorts rather than two individuals: holding parental age equal between groups isolates how many excess mutations—and which functional variant classes—track disease status beyond background demographic differences.

Formally, for trio i = 1, …, n, let yᵢ denote the observed DNV count, Cᵢ equal 1 for an affected case and 0 for an unaffected sibling, and Aᵢ denote father’s age in years. The additive linear regression model writes:

yᵢ = β₀ + β₁ Cᵢ + β₂ Aᵢ + εᵢ.

Here β₀ is the baseline intercept, β₂ represents the expected number of additional DNVs per year of paternal age among children of the same diagnostic group, β₁ represents the vertical separation between the case line (β₀ + β₁ + β₂ A) and the sibling line (β₀ + β₂ A) at identical paternal age A, and εᵢ captures each child’s unexplained individual random variation around the fitted line.

Fitting this joint model by ordinary least squares to the twelve trios of **Table 13-1** yields exact, transparent estimates (**Figure 13-2a**): intercept β̂₀ = 5.00 DNVs, adjusted case difference β̂₁ = +5.00 DNVs (SE = 4.91, 95% CI −6.10 to +16.10, p = 0.335), and paternal age slope β̂₂ = +2.00 DNVs per year (SE = 0.49, 95% CI +0.89 to +3.11, p = 0.0028). Holding father’s age constant eliminates the statistically significant raw burst: the apparent surplus falls by more than two thirds from +17.0 (p = 0.0221) down to +5.0 (p = 0.335), whose 95% confidence interval comfortably spans zero.

An exact algebraic identity explains why the raw estimate differed by precisely +12.0 DNVs. In ordinary least squares, the unadjusted two-group difference β̂₁,raw obeys the **omitted-variable bias** equation:

β̂₁,raw = β̂₁ + β̂₂ × (Ācase − Āsibling).

Here Ācase and Āsibling denote the mean paternal ages of cases and siblings, so substituting our exact twelve-trio numbers gives +5.00 + 2.00 × (35.0 − 29.0) = +5.00 + 12.00 = +17.00 DNVs (**Figure 13-2b**). Omitted-variable bias equals zero only when either the omitted variable has no effect on the outcome (β̂₂ = 0) or its mean is balanced across groups (Ācase = Āsibling). Because paternal age strongly predicts DNV counts in every human cohort, even small mean age shifts bias unadjusted burden tests immediately.

![Two-panel figure showing twelve-trio scatter with raw means versus parallel paternal-age regression lines and bar decomposition splitting the raw +17 difference into +12 age bias and +5 adjusted excess](../assets/figures/ch13_fig02_covariate_adjustment.png)

**Figure 13-2. Joint linear regression compares cases and siblings at identical paternal age.** (a) Across the twelve trios of Table 13-1, unadjusted horizontal means differ by +17.0 DNVs (dashed amber bracket, 80 versus 63), whereas parallel joint fits with slope +2.00 DNVs/year reduce the fixed-age vertical gap to +5.0 DNVs. (b) Exact omitted-variable decomposition separates the raw +17.0 gap (95% CI 3.0 to 31.0) into +12.0 DNVs from the six-year paternal-age shift (2.0 × 6.0) and an adjusted case contrast of +5.0 DNVs (95% CI −6.1 to 16.1).

<iframe src="../assets/animations/ch13-covariate-adjustment.html" title="Separating case mutation excess from father’s age" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Twelve parent-offspring trios transitioning from pooled raw de novo variant means to parallel paternal-age regression lines](../assets/animations/ch13-covariate-adjustment.png)

</iframe>

Pooled across all twelve trios, cases average 80 de novo variants and siblings average 63, a raw difference of +17. Spreading trios across paternal age reveals a six-year shift between case and sibling fathers; fitting parallel age slopes of +2.0 mutations per year reduces the fixed-age gap to +5.0.

---

## Count Models, Sequence Mutability, and Exposure Offsets

Ordinary linear regression approximates total whole-genome DNV counts (~50 to 100 mutations per child) reasonably well because counts are far from zero and nearly symmetric. When analysis zooms into coding exons, protein-truncating variants (PTVs), or a single candidate gene, however, most children carry 0, 1, or 2 mutations. Linear regression can predict impossible negative counts and ignores two defining biological properties of rare mutation counts: variance scales with the expected count, and a long gene with many highly mutable sequence contexts, such as CpG dinucleotides, acquires chance mutations far more often than a short gene with few of them.

A **generalized linear model** (GLM) with a logarithmic link connects covariates smoothly to strictly positive expected counts μᵢ while keeping raw integer mutation counts yᵢ as the modeled outcome:

log(μᵢ) = β₀ + β₁ Cᵢ + β₂ Aᵢ + log(Eᵢ).

Exponentiating both sides shows that μᵢ / Eᵢ = exp(β₀ + β₁ Cᵢ + β₂ Aᵢ). The quantity Eᵢ represents each observation’s known mutation opportunity or exposure—such as callable autosomal gigabases in a trio WGS burden test, or expected baseline mutability in a gene-set test. Because log(Eᵢ) enters the linear predictor with its slope fixed at exactly 1 (never estimated from the data), it is an **offset** (matching `stats::glm(..., offset = log(E))` and `MASS::glm.nb`). Dividing both sides by Eᵢ reveals that exp(β₁) is the multiplicative **rate ratio** comparing cases against siblings at identical paternal age and identical callable exposure. Keeping integer counts yᵢ with a log offset preserves the exact discrete count likelihood and variance structure, whereas dividing yᵢ / Eᵢ into a continuous rate and fitting linear regression discards the count variance law.

In gene-level and gene-set burden tests—as implemented in `denovolyzeR` and calibrated across large cohorts such as SSC/SPARK ([Turner et al. 2026, Human Genomics](https://doi.org/10.1186/s40246-026-00961-8))—exposure reflects trinucleotide **sequence mutability** in addition to gene length: methylated CpG dinucleotides undergo spontaneous deamination of 5-methylcytosine and mutate roughly tenfold faster than non-CpG sites, and stop-gain codons require specific triplet contexts. Given per-gene, per-consequence sequence-context mutation probabilities p(g, c) per haploid transmission (tabulated from trinucleotide models or site-specific mutation maps such as Roulette in `denovonear`), the expected diploid count across n sequenced probands is:

λ = 2 × n × Σ p(g, c).

The `denovolyzeR` burden test compares observed count O against this sequence-mutability expectation via the enrichment ratio O / λ and the exact upper-tail Poisson p-value P(X ≥ O | X ~ Poisson(λ)), computed in R as `ppois(O − 1, lambda, lower.tail = FALSE)`. **Figure 13-3a** shows why ignoring sequence mutability misleads gene discovery across n = 1,000 probands: observing O = 3 de novo PTVs in a compact gene (p = 2.0 × 10⁻⁶, λ = 0.004) represents a 750-fold enrichment at p = 1.06 × 10⁻⁸; the same 3 PTVs in a large chromatin gene (p = 2.0 × 10⁻⁵, λ = 0.04) yield 75-fold enrichment at p = 1.04 × 10⁻⁵; in a very large gene (λ = 0.40) they drop to p = 7.93 × 10⁻³; and in a giant multi-megabase target (λ = 2.00) 3 PTVs are completely unremarkable (1.5-fold, p = 0.323).

Under a Poisson GLM, the variance equals the mean, V(μ) = μ. Real sequencing cohorts frequently exhibit **overdispersion**—extra-Poisson count variance arising from unmeasured paternal exposures, batch differences across sequencing centers, or mosaic events—where observed spread exceeds μ. Replacing the Poisson family with a negative binomial GLM (`MASS::glm.nb`) introduces a **dispersion** parameter θ such that V(μ) = μ + μ² / θ (**Figure 13-3b**); as θ grows large, μ² / θ shrinks to zero and the model smoothly recovers Poisson variance, whereas moderate θ (such as θ = 20) widens standard errors realistically at higher expected counts, reducing false-positive burden calls driven by extra biological variance.

Applying the Poisson log-link model to our twelve trios in **Table 13-1** isolates every layer of confounding cleanly (**Figure 13-3c**). Without any covariates, cases exhibit a rate ratio of 80 / 63 = 1.270 (27.0% higher count, p = 0.0007). Adding paternal age drops the estimated rate ratio sharply to 1.071 (p = 0.427, paternal age slope +0.0283 log units per year, or +2.87% per year). Finally, adding `offset(log(callable_gb))` to account for the 7.8% wider callable sequence in case libraries (2.75 versus 2.55 Gb) lowers the per-gigabase rate ratio to 1.015 (p = 0.860)—virtually indistinguishable from 1.00.

![Three-panel count-model figure showing denovolyzeR Poisson probabilities across sequence mutabilities, Poisson versus Negative Binomial variance scaling, and twelve-trio case rate ratios across unadjusted, age-adjusted, and offset-adjusted Poisson models](../assets/figures/ch13_fig03_poisson_offset_glm.png)

**Figure 13-3. Exposure offsets and count variance laws govern de novo burden inference.** (a) Across n = 1,000 probands, three observed PTVs yield p = 1.0 × 10⁻⁵ under λ = 0.04 (marine) but p = 0.008 under λ = 0.40 (dashed sky) and p = 0.32 under λ = 2.00 (amber). (b) Negative binomial variance V(μ) = μ + μ²/θ (dashed amber, θ = 20) grows quadratically above Poisson variance V(μ) = μ (marine) when extra-Poisson heterogeneity is present. (c) In the twelve-trio cohort, the Poisson case rate ratio falls from 1.270 unadjusted to 1.071 with paternal age and to 1.015 once callable gigabases enter as a log offset.

---

## Residuals From Scratch and Their Biological Meaning

Once a regression or count model predicts an expected mutation count ŷᵢ (or μ̂ᵢ) for every trio based on father’s age, group, and callable sequence, the next question is simple: how far did each individual child fall above or below that expectation? That signed gap is the **residual**. A positive residual means a child carries *more* de novo variants than expected for their father’s age and callable genome—potentially flagging paternal chemotherapy exposure, a DNA repair deficiency, germline hypermutation, or elevated false-positive calling in that library. A negative residual means *fewer* mutations than expected, reflecting ordinary Poisson sampling luck or reduced variant-calling sensitivity.

In ordinary linear regression, one residual definition suffices, because every observation is modeled with the same error variance. In Poisson and negative binomial GLMs, however, count variance changes with the expected mean μ̂ᵢ, so software such as R’s `residuals.glm` provides three distinct residual scales, each answering a different diagnostic question:

- **Response residual** (raw residual): r(raw) = yᵢ − μ̂ᵢ. Measured directly in mutation counts, it is immediately intuitive biologically—for **Table 13-1**’s joint OLS fit, proband C4 sits at 92 − 82 = +10 DNVs above expectation while proband C2 sits at 64 − 74 = −10 DNVs below expectation (**Figure 13-4a**). Its limitation is unequal scale: under Poisson variation, a surplus of +8 DNVs around expected count μ̂ = 50 (Poisson SD √50 = 7.07) is substantially more unusual than +8 DNVs around μ̂ = 90 (Poisson SD √90 = 9.49).
- **Pearson residual**: r(P) = (yᵢ − μ̂ᵢ) / √V(μ̂ᵢ), which equals (yᵢ − μ̂ᵢ) / √μ̂ᵢ for Poisson and (yᵢ − μ̂ᵢ) / √(μ̂ᵢ + μ̂ᵢ²/θ) for negative binomial models. Dividing by the modeled standard deviation converts raw counts into approximate standard-deviation (z) units so children of young and old fathers share one variance scale, and the sum of squared Pearson residuals defines the Pearson χ² goodness-of-fit statistic.
- **Deviance residual**: r(D) = sign(yᵢ − μ̂ᵢ) × √dᵢ, where each trio’s Poisson deviance contribution is dᵢ = 2 [yᵢ log(yᵢ / μ̂ᵢ) − (yᵢ − μ̂ᵢ)] (with 0 log 0 = 0, and analogous log-likelihood terms for negative binomial). Each squared deviance residual equals that observation’s exact contribution to the model’s residual deviance (Σ r(D)² = residual deviance).

At large genome-wide counts (~50 to 90 DNVs), Pearson and deviance residuals agree closely: for proband C4 in the Poisson model (y = 92, μ̂ = 81.76), r(raw) = +10.24, r(P) = +1.133, and r(D) = +1.110 (**Table 13-2**). At small coding counts (such as μ̂ = 1.5 coding DNVs per child), however, Pearson residuals become strongly right-skewed while deviance residuals stay much closer to symmetric normal behavior (**Figure 13-4b**). Observing y = 0 against μ̂ = 1.5 gives r(P) = −1.225 versus r(D) = −1.732, whereas observing y = 4 gives r(P) = +2.041 versus r(D) = +1.687. Because deviance residuals curb this low-count skewness, R’s `residuals.glm` uses `type = "deviance"` by default.

**Table 13-2. Comparison of response, Pearson, and deviance residuals under Poisson count models.**

| Residual type | Poisson formula | Scale and units | Low-count y = 0, μ̂ = 1.5 | Low-count y = 4, μ̂ = 1.5 | Trio C4 (y = 92, μ̂ = 81.76) | Primary diagnostic use |
|---|---|---|---|---|---|---|
| Response (raw) | yᵢ − μ̂ᵢ | Mutation counts | −1.500 | +2.500 | +10.24 | Direct biological surplus or deficit per child |
| Pearson | (yᵢ − μ̂ᵢ) / √μ̂ᵢ | Approximate SD units | −1.225 | +2.041 | +1.133 | Variance standardization and Pearson χ² overdispersion check |
| Deviance | sign(yᵢ − μ̂ᵢ) × √dᵢ | Signed square root of the deviance contribution | −1.732 | +1.687 | +1.110 | Default GLM outlier detection and low-count symmetry |

![Two-panel residual figure showing signed vertical excess and deficit sticks around the fitted diagonal for all twelve trios and comparing response, Pearson, and deviance residuals at expected count 1.5](../assets/figures/ch13_fig04_residuals_diagnostics.png)

**Figure 13-4. Signed residuals measure mutation excess above expectation and behave differently across count regimes.** (a) Plotting observed WGS DNVs against joint fitted values places all twelve trios along one diagonal baseline y = ŷ; marine sticks mark mutation excess (led by C4 at +10) and amber sticks mark deficits (led by C2 at −10). (b) At small coding counts (μ̂ = 1.5), Pearson residuals (dashed amber) skew sharply rightward (+2.04 at y = 4 versus −1.22 at y = 0), whereas deviance residuals (solid marine) remain far more symmetric (+1.69 versus −1.73).

<iframe src="../assets/animations/ch13-residuals-scale.html" title="Detaching signed residuals and scaling by expected spread" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![De novo variant residuals detaching from the fitted paternal-age line onto a zero baseline and rescaling into Pearson standard-deviation units](../assets/animations/ch13-residuals-scale.png)

</iframe>

Subtracting each trio’s fitted value moves every observation onto a horizontal zero baseline where positive sticks show excess de novo mutations and negative sticks show deficits. Dividing by the square root of the expected count converts raw counts into Poisson Pearson residuals on a shared standard-deviation scale.

### Using Residuals to Detect Outliers and Overdispersion

Inspecting residuals turns a fitted burden model into an active quality-control instrument before any p-value is trusted. Three concrete residual checks catch the vast majority of technical artifacts and biological anomalies in family-sequencing cohorts.

First, test whether the count model suffers from overdispersion by comparing the residual deviance or Pearson χ² statistic against residual degrees of freedom (df = n − p, where p is the number of estimated coefficients). Under a well-specified Poisson model, both ratios hover near 1.0. For our twelve-trio Poisson fit without offset (p = 3 coefficients, df = 9), the residual deviance is 6.02 (ratio 0.67) and all twelve Pearson residuals stay within −1.05 to +1.13 SD (**Figure 13-4a**), giving no evidence of extra-Poisson variance, although twelve trios are too few to rule it out. In real multi-center cohorts of thousands of trios, however, combining lymphoblastoid cell-line DNA with whole-blood DNA or pooling sequencing centers commonly pushes deviance/df above 1.5 or 2.0—signaling that Poisson standard errors are anti-conservative and requiring negative binomial regression (`MASS::glm.nb`) plus explicit batch covariates.

Second, scan deviance residuals for extreme individual trio outliers (commonly |r(D)| > 3). A single trio carrying 220 WGS DNVs when father’s age predicts 70 yields a massive positive deviance residual (+14.3) that can distort regression slopes and burden p-values across an entire study. Such extreme positive outliers have revealed genuine biological hypermutation—for instance, fathers with inherited DNA-repair defects or prior mutagenic chemotherapy—as well as technical sample swaps, cell-line passage mutations, or contamination. Extreme negative residuals similarly flag low-depth libraries or overly stringent variant filters where genuine DNVs were missed.

Third, plot deviance residuals against candidate variables excluded from the model—such as maternal age, sequencing batch, mean insert size, GC bias, or sequencing center. If the fitted model has captured the systematic structure of the cohort, residuals form a featureless horizontal cloud centered at zero across every omitted variable. A lingering slope against an omitted technical metric immediately identifies missing covariates before downstream gene-level discovery begins.

---

## Frisch–Waugh–Lovell Geometry of Partial Regression

Students learning multiple regression frequently ask an intuitive question: if adjusting for father’s age removes the paternal-age trend from de novo mutation counts, can we achieve the exact same result in two separate steps—first regressing mutation counts on father’s age, taking the residuals, and then comparing those residuals between cases and siblings? The **Frisch–Waugh–Lovell theorem** supplies an exact geometric answer: in general, yes—provided you remove the linear effect of father’s age from *both* the mutation count y and the case indicator C (otherwise the slopes match only when C and father’s age are already uncorrelated).

The intuition follows directly from linear projection. Think of **residualization** as stripping away everything that father’s age can linearly predict from a variable, leaving only the perpendicular component that carries zero correlation with father’s age. If we fit a simple regression of y on paternal age alone across the twelve trios of **Table 13-1**, the resulting age-adjusted count residuals eY = y − ŷ(age) measure how many extra or fewer DNVs each child carries relative to the pooled cohort age line (ranging from −7.5 for C2 to +11.3 for C4). Crucially, however, because case fathers are 6 years older on average (cor(C, age) = 0.60), part of the true case effect was absorbed into that pooled age line—and the raw case indicator C still carries its correlation with father’s age.

To compare only the age-independent variation in both variables, we perform a second auxiliary regression: regress case status C on paternal age alone and take its residuals eC = C − Ĉ(age). Biologically, eC measures how surprising each trio’s case status is given father’s age: a case with a young 28-year-old father (C1) has a large positive eC = +0.74, whereas an unaffected sibling with an older 35-year-old father (S6) has a large negative eC = −0.68.

Finally, regress the count residuals eY on the case residuals eC through the origin. The Frisch–Waugh–Lovell theorem guarantees two exact identities:

1. The simple regression slope Σ(eC × eY) / Σ(eC²) equals the joint multivariable slope β̂₁ = +5.00 DNVs to machine precision (difference below 10⁻¹⁴ on **Table 13-1**).
2. Every single trio’s final residual eY − 5.00 × eC equals its exact joint regression residual from **Table 13-1** (+4, −6, −6, …, −4).

One subtle accounting detail remains for inference: running a standalone simple regression `lm(eY ~ eC)` ignores the degree of freedom already spent estimating the age slope in the auxiliary step (using df = n − 2 = 10 instead of df = n − 3 = 9), understating the standard error slightly (4.655 instead of 4.655 × √(10/9) = 4.907). Fitting the joint model `lm(dnv ~ case + age_pat)` directly always gets both the slope and the degrees of freedom right automatically.

### Why Naive Two-Step Residualization Attenuates Effects

Understanding the Frisch–Waugh–Lovell theorem exposes one of the most common silent bugs in bioinformatics pipelines. Across genomics, analysts frequently "regress out covariates" in a preprocessing script—fitting y on age, sex, or ancestry principal components, saving the residuals eY into a cleaned matrix, and then testing eY against raw case status C or genotype in a second script *without* residualizing C or keeping the covariates in the second model. Whenever the predictor of interest correlates with the regressed-out covariates, this naive **one-sided residualization** systematically shrinks the true biological effect toward zero—a distortion called **attenuation bias**.

The algebra makes the shrinkage exact and unmistakable. Because the count residual eY is already perpendicular to father’s age, the covariance numerator between raw case status C and eY equals the exact Frisch–Waugh–Lovell numerator: Σ(C − C̄) × eY = Σ(eC × eY). What breaks is the denominator. Exact FWL divides by the residual sum of squares of case status after removing age, Σ(eC²) = (1 − r²) × Σ(C − C̄)², where r = cor(C, age). Naive one-sided residualization instead divides by the larger, unadjusted sum of squares Σ(C − C̄)²! Taking the ratio yields the exact attenuation law:

β̂₁,naive = (1 − r²) × β̂₁,joint.

Our twelve-trio dataset in **Table 13-1** displays this shrinkage with exact arithmetic (**Figure 13-5a**). Across the twelve trios, cor(case, age) = 0.60, so r² = 0.36 and 1 − r² = 0.64. The raw case sum of squares is Σ(C − 0.5)² = 3.00, whereas the age-residualized case sum of squares contracts to Σ(eC²) = 1.92 = 0.64 × 3.00. Regressing eY directly on raw case status C therefore produces an attenuated slope of 0.64 × (+5.00) = +3.20 DNVs (p = 0.419), erasing 36% of the true fixed-age effect even though the data contain zero measurement error! When predictor and covariate correlate as strongly as parental ages in the Icelandic cohort (r = 0.83, r² = 0.69), naive one-sided residualization retains only 1 − 0.83² = 31% of a true slope, discarding 69% of the signal (**Figure 13-5b**).

![Two-panel partial-regression figure comparing naive one-sided slope +3.20 against exact Frisch-Waugh-Lovell slope +5.00 on twelve trios and plotting the continuous 1 minus r squared attenuation curve](../assets/figures/ch13_fig05_fwl_vs_naive.png)

**Figure 13-5. Leaving the primary predictor unresidualized shrinks its slope to exactly 1 − r² times the joint slope.** (a) Plotting age-adjusted count residuals eY over raw case status (open symbols at 0 and 1) yields an attenuated naive slope of +3.20 (dashed amber); sliding each trio horizontally to its age-residualized case coordinate eC (filled symbols) contracts the horizontal sum of squares to 1 − 0.60² = 0.64 of its original value and tilts the regression line back to the exact joint slope +5.00 (solid marine). (b) Retained slope fraction (1 − r²) drops sharply with predictor–covariate correlation |r|, leaving 64% in the twelve-trio cohort (r = 0.60) and only 31% at r = 0.83.

<iframe src="../assets/animations/ch13-fwl-residualization.html" title="Why residualizing only the outcome shrinks the slope" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Partial regression of age-adjusted de novo variant residuals against raw case status versus age-adjusted case residuals](../assets/animations/ch13-fwl-residualization.png)

</iframe>

Regressing age-adjusted count residuals directly on unadjusted case status preserves the numerator but leaves a wide denominator of 3.00, shrinking the estimated slope to +3.20. Removing paternal age from case status contracts the horizontal spread to 1.92 (1 − r² = 0.64) and tilts the line back to the exact joint slope +5.00.

For Poisson and negative binomial GLMs, two-step residualization fails even more severely: taking response or deviance residuals from an age-only model destroys the discrete nonnegative count distribution, breaks the mean–variance relationship V(μ), and invalidates log-link rate ratios and log exposure offsets. Always include the primary predictor (`case`), adjustment covariates (`age_pat`, `sex`, `center`), and exposure offset (`offset(log(E))`) together inside one joint model.

---

## Limits of Adjustment in De Novo Burden Studies

Joint covariate adjustment, sequence-mutability offsets, and residual diagnostics turn raw trio counts into disciplined biological inference, yet four structural limits bound what any burden regression can prove.

First, regression removes confounding only for covariates that are accurately measured and entered with an appropriate functional form. When parental age at conception is missing for a subset of families, dropping incomplete trios can introduce selection bias if older or clinic-ascertained families report ages differently. Even with complete records, subtle nonlinear curvature at advanced paternal ages or localized C>G mutation clusters enriched in older mothers requires checking nonlinear spline terms or stratified parental-origin analyses rather than assuming one rigid linear slope across every mutational class ([Turner et al. 2026, Human Genomics](https://doi.org/10.1186/s40246-026-00961-8); [Stankovic et al. 2024, Nature](https://doi.org/10.1038/s41586-024-07931-x)).

Even well-specified models remain vulnerable to unmeasured or still-unknown confounders. Multigenerational sequencing across 33 families (603 individuals) showed that the paternal age slope itself varies from 0.19 to 3.24 DNVs per year across families ([Sasani et al. 2019, eLife](https://doi.org/10.7554/elife.46922)), and whole-genome sequencing of 7,851 birth-cohort families linked clinical factors such as assisted reproductive technology to an average +2.48 DNV shift alongside cohort-specific parental slopes ([Qin et al. 2026, Nature Medicine](https://doi.org/10.1038/s41591-026-04585-2)). Auditing every recorded metadata variable before testing—and acknowledging covariates that were never collected—prevents building biological hypotheses on hidden group differences.

Second, standard Poisson and negative binomial trio models assume each de novo mutation arises independently in the parental germline. Both post-zygotic somatic mosaicism in the child (where an early embryonic mutation appears at intermediate allele balance rather than 50%) and parental **germline mosaicism** (where a single mutation in a parental germ-cell clone recurs across multiple siblings) violate strict independence and create excess dispersion or clustered recurrence within families.

Third, choosing covariates carelessly can create bias instead of removing it. A variable that occurs *downstream* of both genetic burden and diagnosis—such as cognitive test scores, seizure severity, or hospital admission count—acts as a collider; adjusting for a downstream consequence induces **collider bias**, manufacturing spurious associations between unrelated predictors or masking genuine genetic risk. Include only biological confounders fixed before phenotype onset (parental age, ancestry, sex) and technical measurement variables (callable base pairs, sequencing batch). Technical variables may be set after diagnosis, but they must describe how the sample was measured rather than a consequence of its genetic burden or diagnosis.

Fourth, pooling every genome-wide variant into a single total count buries sparse pathogenic signals beneath roughly sixty neutral noncoding mutations per child. Even when an autism proband carries a high-impact de novo protein-truncating variant in a dosage-sensitive brain gene, that single causal event raises their total genome-wide DNV count by only 1 out of 75 mutations—invisible against ±8 Poisson noise. Separating variants by functional consequence, evolutionary constraint, and gene-level sequence mutability (as in `denovolyzeR` and hierarchical Bayesian TADA models) restores signal-to-noise ratio, while testing all 20,000 genes simultaneously demands the rigorous multiple-testing and false-discovery-rate controls.
