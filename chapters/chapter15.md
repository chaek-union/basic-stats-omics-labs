# Chapter 15. Communities and Statistical Evidence in Gene Networks

Three families each carry a different rare deletion. Before opening the database, a geneticist nominates one gene from each interval. When she looks up their protein products, she finds that every pair has a recorded interaction. The proteins form a triangle. Could the deletions disturb the same molecular process?

Another geneticist opens the interaction database first. He tries combinations of genes from the three intervals until he finds a triangle. He shows the same drawing at the lab meeting. The drawing omits the most important difference between the two results. How many chances did each investigator have to find those three edges? The triangle in **Figure 15-1** comes from just one of the possible combinations.

![Three dashed deletion spans contain two, three and two genes. The products of A, B and C form a triangle.](../assets/figures/ch15_fig01_deletion_choices.png)

**Figure 15-1. One choice from each deletion.** (a) Each dashed outline marks the genes lost in one family. The geneticist nominates the amber genes. (b) Three recorded interactions connect their products. Choosing one gene from each interval would allow 12 different triples.

<iframe src="../assets/animations/ch15-bio-candidate-search.html" title="Choosing candidates before and after looking at a network" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Choosing candidates before and after looking at a network](../assets/animations/ch15-bio-candidate-search.png)

</iframe>

The three deletions contain two, three and two genes, giving 2 × 3 × 2 = 12 possible triples. Fixing one gene per interval gives a single test. Trying different genes lets a search discard incomplete triangles, so a fair comparison gives the control sets the same freedom.

Both stories are hypothetical. Real deletions can span many genes, and a database offers uneven coverage of their products. Even before the search begins, some genes have many more ways to complete a triangle than others.

---

## What Connects Two Genes?

A mass spectrometer can identify two proteins in the same purified complex. A sequencing experiment can detect their transcripts in the same tissue. Both observations can lead to a line between the same two names on a page. The experiment determines what that line means. Read the line between A and B in **Figure 15-2** first as a protein measurement and then as an RNA measurement.

![A and B appear as linked nodes after either co-purification of their proteins or detection of both RNAs in the same sample.](../assets/figures/ch15_fig02_molecular_evidence.png)

**Figure 15-2. Two observations can give the same drawing.** (a) Proteins A and B occur in the same purified complex. (b) Both transcripts occur in one tissue sample. A single sample gives no information about whether their abundances rise and fall together across donors.

<iframe src="../assets/animations/ch15-bio-two-assays.html" title="Tracing a protein pair and a transcript pair back to their assays" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Tracing a protein pair and a transcript pair back to their assays](../assets/animations/ch15-bio-two-assays.png)

</iframe>

A protein identification comes from peptide evidence in a preparation. A transcript detection comes from sequence reads in a sample. Evidence for both transcripts in one tissue still leaves open whether the proteins occur in one complex.

### From an Assay to an Edge

A **node** represents one entity. An **edge** records a specified relationship between two entities. In a protein–protein interaction (PPI) network the nodes represent proteins. Mapping each protein back to its gene makes it possible to compare experimental interactions with a list from a sequencing study. Two protein isoforms may then collapse to one node. A link between them becomes a self-loop, and links from both to a third protein can become duplicates.

Consider a tagged protein used as bait. Affinity purification collects the bait and associated molecules. Mass spectrometry identifies peptides from proteins in the preparation. A protein recovered with many unrelated baits may stick to the purification matrix. BioPlex used patterns across purifications to help distinguish likely partners from background proteins ([Huttlin et al. 2015, Cell](https://doi.org/10.1016/j.cell.2015.06.043)). Even a reproducible partner may reach the bait through another subunit. **Figure 15-3** shows how a prey protein and a background protein can enter the same preparation by different routes.

![The bead captures tagged A, which contacts L, which contacts B. Protein X binds to the bead with or without bait.](../assets/figures/ch15_fig03_bait_partners.png)

**Figure 15-3. A prey protein can reach the bait through a linker.** (a) In this possible arrangement, L separates bait A from prey B. Protein X sticks to the purification matrix. (b) Mass spectrometry detects A, L, B and X in the bait preparation. The bead control also yields X. The two protein lists alone cannot establish the order of the subunits.

<iframe src="../assets/animations/ch15-bio-bait-capture.html" title="Recovering an indirect partner with a tagged bait" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Recovering an indirect partner with a tagged bait](../assets/animations/ch15-bio-bait-capture.png)

</iframe>

A protein that contacts an intermediate subunit can travel with the tagged bait throughout purification. Recovery of that protein supports an association even when the two proteins never touch.

The experiment has a direction, from bait to recovered protein. A graph of complex membership can treat the pair as unordered. In contrast, a graph of transcriptional regulation needs to preserve which gene encodes the regulator and which gene is the target.

### Correlation Across Donors

For **coexpression**, the observations are paired measurements of RNA abundance across samples. Suppose the normalized values for two genes in four donors are (1, 2, 3, 4) and (2, 4, 3, 5). Subtracting their respective means gives (−1.5, −0.5, 0.5, 1.5) and (−1.5, 0.5, −0.5, 1.5). The sum of the four products is 4. Each vector has a sum of squares of 5. Pearson’s correlation is therefore 4/√(5 × 5) = 0.8.

A rule that retains correlations of at least 0.75 includes this pair. A cutoff of 0.85 excludes it. A rule based on absolute correlation would also admit a pair with r = −0.8 at the lower cutoff. The choice determines whether genes that vary in opposite directions can be neighbors. **Figure 15-4** pairs the four donor measurements with a possible explanation for correlated RNA levels in bulk tissue.

![Four RNA pairs give a correlation of 0.8. In a separate example, increasing the number of neurons from one to three triples both RNA totals.](../assets/figures/ch15_fig04_donor_expression.png)

**Figure 15-4. Cell composition can change both RNA measurements.** (a) Each point pairs the two measurements from one donor. (b) In a separate example, each neuron contributes one copy of each RNA and the other cells contribute none. The sample with three neurons contains three times as much of each RNA as the sample with one neuron.

<iframe src="../assets/animations/ch15-bio-expression-cutoff.html" title="Converting a correlation into an edge" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Converting a correlation into an edge](../assets/animations/ch15-bio-expression-cutoff.png)

</iframe>

The two centered expression values for a donor can have opposite signs. Such a donor reduces the sum of products. Moving the threshold across the final correlation changes the graph while every donor measurement stays fixed.

Four donors give a fragile estimate. In bulk cortex, both transcripts might rise with the proportion of neurons in the sample. A strong correlation across donors can coexist with little association within neurons. Measurements within a cell type address a different question.

### Counting Joint Occurrences

With binary observations, **co-occurrence** counts the units in which both features appear. Suppose a study detects A in six specimens and B in five out of ten. Four contain both. The intersection has size four and the union has size 6 + 5 − 4 = 7. The Jaccard similarity is 4/7. Specimens 8 through 10 in **Figure 15-5** contain neither gene. They contribute to the total of ten but drop out of the Jaccard calculation.

![Four specimens contain both A and B, two contain A alone, one contains B alone and three contain neither.](../assets/figures/ch15_fig05_joint_detections.png)

**Figure 15-5. Seven specimens enter the Jaccard denominator.** (a) Each column represents one specimen. A plus sign marks a detection. (b) The dark overlap contains four specimens. Adding the two outer regions gives seven specimens with at least one detection.

<iframe src="../assets/animations/ch15-bio-joint-detections.html" title="Counting each specimen once in a Jaccard similarity" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Counting each specimen once in a Jaccard similarity](../assets/animations/ch15-bio-joint-detections.png)

</iframe>

Specimen 1 contains both genes and enters the numerator and denominator once each. Specimen 5 contains A alone and enters only the denominator. Specimen 8 contains neither gene and contributes to neither count.

Independence at those marginal frequencies predicts 10 × 0.6 × 0.5 = 3 joint detections on average. Observing four leaves a separate question about sampling variation. Even strong excess overlap could reflect variation in sequencing depth.

In comparative genomics the units may be species. Two gene families that tend to be retained or lost together may participate in the same process. Related species inherit much of their gene content from a common ancestor. Counting each genome as an independent evolutionary experiment would overstate the evidence.

### Reading an Interaction Record

A **background network** supplies the nodes and relationships available before a particular set of candidates is examined. Its construction can influence the answer as much as the candidate list. **Table 15-1** distinguishes resources by the records that an investigator can retrieve.

**Table 15-1. Sources of evidence for a connection between two gene products.**

| Resource | Evidence to inspect | Question before counting an edge |
|---|---|---|
| [BioGRID](https://thebiogrid.org/) | Curated physical and genetic interactions | Did a combined perturbation change a phenotype, or did an assay recover the proteins together? |
| [IntAct](https://www.ebi.ac.uk/intact/) | Molecular interactions with experimental methods and participants | Did the assay support direct contact or membership in a larger complex? |
| [BioPlex](https://bioplex.hms.harvard.edu/) | Bait and prey associations from affinity purification | Which cell line expressed the tagged bait? |
| [STRING](https://string-db.org/) | Scores from several evidence channels | Did experiments, expression, genomic context or the literature support the link? |

The default functional association in STRING can connect proteins acting at different steps of one pathway. Its genomic co-occurrence channel concerns gene presence across genomes. Text mining can instead find two names together in publications. STRING also provides a physical network with a different scope ([Szklarczyk et al. 2023, Nucleic Acids Research](https://doi.org/10.1093/nar/gkac1000)). A high confidence score concerns support for the specified association. It gives no binding affinity. **Figure 15-6** illustrates one way a functional association can arise from a shared pathway.

![Enzymes A, X and B catalyze successive reactions through intermediates M1 and M2. A functional edge links A and B.](../assets/figures/ch15_fig06_pathway_partners.png)

**Figure 15-6. Enzymes at different steps can share a function.** (a) Enzyme A produces M1. Enzyme X converts M1 to M2, the substrate for enzyme B. (b) A pathway annotation can support a functional association between A and B even when they never touch.

<iframe src="../assets/animations/ch15-bio-evidence-channels.html" title="Distinguishing genomic co-occurrence from co-mention" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Distinguishing genomic co-occurrence from co-mention](../assets/animations/ch15-bio-evidence-channels.png)

</iframe>

A comparative genomic analysis can find two gene families in the same species. Text mining can find both names in a paper. Each observation provides a reason to investigate a functional link. Direct binding requires different evidence.

A reproducible extraction identifies the species, database release, evidence channels, confidence threshold and identifier mapping. If pathway annotations helped build the graph, finding the same annotations concentrated among neighbors provides little independent validation.

---

## Which Protein Connects the Two Groups?

Imagine a reference map with seven proteins labeled A, B, C, X, D, E and F. We will use letters throughout to distinguish this constructed example from measured networks. The eight unordered pairs are AB, AC, BC, CX, XD, DE, DF and EF. Each pair counts once. There are no self-loops. The three candidates from the first geneticist are A, B and C. **Figure 15-7** shows which interactions survive when the geneticist keeps just her three candidates.

![Two triangles ABC and DEF meet through X in the full map. Only ABC remains in the candidate graph.](../assets/figures/ch15_fig07_candidate_map.png)

**Figure 15-7. The candidate triangle in its reference map.** (a) The eight interactions include CX and XD, which connect the two triangles. (b) Keeping only edges between the three candidates removes the link from C to X.

<iframe src="../assets/animations/ch15-constructing.html" title="Building a network from an interaction list" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Building a network from an interaction list](../assets/animations/ch15-constructing.png)

</iframe>

Eight unordered pairs account for sixteen edge ends. Each new interaction increases the total degree by two, even when both partners already occur in the map.

### Counting Neighbors

The **degree** of a node is the number of distinct neighbors in this simple undirected graph. C has neighbors A, B and X, so its degree is three. D also has three. Every other protein has two. Summing degrees gives 16 because each edge contributes one end to each of two nodes. The mean degree is 16/7.

A symmetric **adjacency matrix** translates the network into a grid of protein pairs, placing a 1 at row i and column j for an edge and a 0 otherwise. Row C in the stated order is (1, 1, 0, 1, 0, 0, 0). Summing this row gives the degree. With weights of 0.9, 0.8 and 0.4 on AC, BC and CX, the row sum becomes 2.1. This weighted sum is the **strength** of C. The unweighted degree remains three until an edge is removed. **Figure 15-8** tracks row C across the matrix and bar totals to show how the two sums differ.

![The adjacency matrix has ones at A, B and X in row C. The three edges contribute 3 to degree and 2.1 to strength.](../assets/figures/ch15_fig08_degree_strength.png)

**Figure 15-8. Two sums over the same neighbors.** (a) Filled squares represent ones and open squares represent zeros. The three amber tiles in row C give its degree. (b) Each neighbor contributes one to degree. Its contribution to strength is the weight of the corresponding edge. The final pair of bars gives the totals.

<iframe src="../assets/animations/ch15-row.html" title="Reading the adjacency row for C" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Reading the adjacency row for C](../assets/animations/ch15-row.png)

</iframe>

A binary matrix gives one vote to every retained neighbor. In the weighted row the same three neighbors make unequal contributions to the sum.

A directed graph keeps separate counts of incoming and outgoing edges. If A regulates both B and C and receives a signal from X, A has out-degree two and in-degree one in this three-edge graph. Even for an undirected graph the reference set matters. Restricting the graph to A, B and C removes CX and reduces the degree of C to two. Using that reduced degree to match controls would let the outcome of the search determine the matching variable.

### Short Paths Through a Protein

A **centrality** measure assigns a score to a node according to its position. Degree centrality divides the degree by the number of possible neighbors. C scores 3/6 and X scores 2/6. A different ranking emerges if the question concerns travel between the two triangles.

In an unweighted graph the length of a path is its number of edges. From X the distances to C and D are one and the distances to A, B, E and F are two. The sum is ten. On a connected graph, **closeness centrality** is the reciprocal of mean distance to the other nodes. X scores 6/10. From C the distances to A, B, X, D, E and F sum to 1 + 1 + 1 + 2 + 3 + 3 = 11. C scores 6/11.

**Betweenness centrality** measures how often a protein lies on the shortest paths between other proteins. To calculate it, set the node of interest aside as a possible endpoint. For each unordered pair of other nodes, divide the number of shortest paths passing through the focal node by the total number of shortest paths for that pair. Add these fractions. If two paths tie and only one goes through X, that pair contributes one half. An unreachable pair contributes zero under the convention used here.

Every path from the left triangle to the right triangle passes through X. The three choices on each side give 3 × 3 = 9 pairs. C separates A and B from X, D, E and F, which gives 2 × 4 = 8 pairs. There are 6 × 5/2 = 15 possible endpoint pairs for each focal protein. Dividing by 15 gives the normalized scores in **Figure 15-9**.

![Two protein triangles joined through X and the normalized degree and betweenness of seven proteins](../assets/figures/ch15_fig09_protein_paths.png)

**Figure 15-9. The most frequent intermediate has only two neighbors.** (a) Eight edges join seven proteins. The highlighted protein X connects the two triangles. (b) Degree centrality divides the number of neighbors by six. Normalized betweenness divides the sum of shortest-path contributions by the fifteen possible pairs. A, B, E and F have zero betweenness.

<iframe src="../assets/animations/ch15-paths.html" title="Counting the paths through X" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Counting the paths through X](../assets/animations/ch15-paths.png)

</iframe>

Each pair contributes at most one unit to betweenness. Three pairs lie entirely within each triangle, leaving nine pairs that require X.

The calculation treats all edges as equally traversable. A high confidence score signals stronger evidence. Using it directly as a path length would penalize the best supported edges. Any conversion to distance requires a reason to believe that adding those distances has a biological interpretation.

### A Missing Interaction

Suppose a new experiment detects CD. Now the shortest route from A to E runs through C and D in three steps. The previous route through X takes four. Every pair that used X gains the same shortcut. The degree of X stays at two while its betweenness falls to zero. **Figure 15-10** traces the two routes while keeping the positions of all seven proteins fixed.

![The highlighted path from A to E takes four steps through X before the shortcut and three through CD afterward.](../assets/figures/ch15_fig10_shortcut.png)

**Figure 15-10. A shortcut bypasses a protein without removing either of its edges.** (a) The shortest path from A to E follows AC, CX, XD and DE. (b) Adding CD shortens that path by one step. Thick lines trace the shortest route in each map.

<iframe src="../assets/animations/ch15-shortcut.html" title="Adding a shortcut between C and D" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Adding a shortcut between C and D](../assets/animations/ch15-shortcut.png)

</iframe>

A new edge can alter a centrality ranking even when neither of its endpoints is the protein being scored. The effect extends to every pair whose previous shortest path used that protein.

---

## Where Does a Community End?

The original eight edges suggest two groups, with X between them. The entire graph forms one connected component because every protein can reach every other. A **community** groups nodes that have unusually many links among themselves relative to a chosen reference. A path connecting two groups can exist even when they form separate communities. The two colorings in **Figure 15-11** describe the same eight edges.

![A connected seven-node graph is shown first with a single fill and then with three groups ABC, X and DEF.](../assets/figures/ch15_fig11_component_partition.png)

**Figure 15-11. One component can contain several communities.** (a) Every protein can reach every other protein. (b) One possible partition keeps each triangle together and assigns X to a group of its own. Both links to X cross group boundaries.

<iframe src="../assets/animations/ch15-component.html" title="Finding one component and two dense groups" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Finding one component and two dense groups](../assets/animations/ch15-component.png)

</iframe>

Reachability places all seven proteins in one component. A partition can preserve both triangles as distinct groups while allowing an edge to run between them.

### Local Triangles and Global Density

Seven proteins allow 7 × 6/2 = 21 unordered pairs. The **edge density** is the fraction present, here 8/21. Within the three candidates it is 3/3. A measure of local closure asks how often the neighbors of one protein are themselves connected.

Of the three possible pairs among the neighbors of C, only AB is present. Its local **clustering coefficient** is 1/3. The neighbors of X lack a direct edge, so its coefficient is zero. At A, the only neighbor pair is BC and the coefficient is one. A dense neighborhood can surround a protein that lies on no shortest path between other proteins. **Figure 15-12** separates the edges that define the neighborhood from the edge that closes a triangle.

![Of the three possible pairs among A, B and X, only AB is present. Clustering is one at A, B, E and F, one third at C and D, and zero at X.](../assets/figures/ch15_fig12_local_closure.png)

**Figure 15-12. Closure among the neighbors of C.** (a) Solid lines from C identify its neighbors. The thick line joins A and B. Dashed lines mark the two missing neighbor pairs. (b) Repeating the calculation at each protein yields three distinct clustering coefficients.

<iframe src="../assets/animations/ch15-triangles.html" title="Testing whether neighbors are linked" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Testing whether neighbors are linked](../assets/animations/ch15-triangles.png)

</iframe>

The denominator at C contains three possible pairs. At X and A there is only one possible pair each, so one link makes the difference between zero and complete closure.

### A Baseline That Accounts for Degree

High-degree proteins have many chances to connect within any group, so a raw count of internal edges cannot by itself distinguish a true community from a cluster of hubs. **Modularity** compares the observed fraction of internal edges with an expectation based on the degrees. Let m be the total number of edges. For group g, let L(g) count its internal edges and K(g) sum the full degrees of its members. Every internal edge contributes twice to K(g), and each edge leaving the group contributes once.

Of the 2m edge ends, a fraction K(g)/(2m) belongs to the group. The usual modularity baseline treats two independently drawn ends as belonging to g with probability [K(g)/(2m)]². This is the degree-based expectation in the score. It permits combinations of ends that a simple graph would forbid. An exact enumeration of simple graphs with fixed degrees can give a different expectation.

The contribution of g is L(g)/m − [K(g)/(2m)]². Sum the contributions over all groups to obtain Q. For one group containing the entire graph, Q = 1 − 1² = 0. Positive Q means the partition puts more edges inside groups than this baseline predicts. The two ends of CX fall in different groups in **Figure 15-13**.

![Seven of sixteen edge ends fall in ABC. Bars compare the observed internal fraction and the squared fraction of ends in each group.](../assets/figures/ch15_fig13_edge_ends.png)

**Figure 15-13. From edge ends to the modularity baseline.** (a) Small circles mark the two ends of each edge. ABC owns six ends on internal edges and one on CX, all shown in amber. (b) Each triangle contributes a positive difference between the observed fraction and the baseline. X contributes a small negative difference.

<iframe src="../assets/animations/ch15-ends.html" title="Comparing internal edges with a degree baseline" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Comparing internal edges with a degree baseline](../assets/animations/ch15-ends.png)

</iframe>

The square of 16 × 16 ordered pairs lines up all sixteen edge ends along both axes. The diagonal blocks count ordered pairs of ends assigned to the same group under independent sampling.

### Which Group Gains From X?

Start with ABC, X and DEF. The two triangles each have three internal edges and seven edge ends. The single protein X has no internal edges and two ends. Thus Q = 6/8 − (7² + 2² + 7²)/16² = 45/128.

Moving X into ABC makes CX internal. The new groups have nine and seven ends. The score becomes 7/8 − (9² + 7²)/16² = 47/128. Of the gain of 1/8 in the internal fraction, the change in the baseline absorbs 7/64. The net gain is 1/64. Moving X into DEF yields exactly the same gain. **Figure 15-14** shows how much of the new internal edge the baseline accounts for.

![Grouping X with either triangle increases the internal fraction by 16 over 128 and the baseline by 14 over 128. The score rises by 2 over 128.](../assets/figures/ch15_fig14_move_gain.png)

**Figure 15-14. Two equally good moves for X.** (a) Both moves add one internal edge and raise the degree baseline. (b) The difference between those two changes raises modularity by 2/128 in either direction.

<iframe src="../assets/animations/ch15-moving.html" title="Moving X across a community boundary" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Moving X across a community boundary](../assets/animations/ch15-moving.png)

</iframe>

Either assignment of X converts one of the two links incident on X into an internal edge. The two assignments also have the same degree penalty, so the score cannot resolve the tie.

### How a Search Finds a Partition

Louvain can start with each protein in its own community. For each protein it evaluates the change in modularity from moving into a neighboring community. It accepts an improving move and repeats local passes until none improves the score. It then collapses each community into one node, retaining internal edges as loop weights and summing the edges between groups. Further passes can merge whole groups. This greedy procedure can miss the global maximum. **Figure 15-15** follows the eight edges through one aggregation step.

![The four internal edges in ABCX and three in DEF become loops of weights four and three. XD remains a link of weight one.](../assets/figures/ch15_fig15_aggregation.png)

**Figure 15-15. Aggregation preserves the total edge weight.** (a) Grouping X with ABC leaves only XD between groups. (b) Each loop carries the weight of all edges inside its group. The link between the two new nodes carries the weight of XD.

<iframe src="../assets/animations/ch15-merging.html" title="Following a sequence of local merges" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Following a sequence of local merges](../assets/animations/ch15-merging.png)

</iframe>

The total edge weight survives aggregation. Each internal edge becomes part of a loop weight, and a link between two communities stays visible after the collapse.

A move can leave the former community disconnected. Leiden adds a refinement step inside communities before aggregation ([Traag et al. 2019, Scientific Reports](https://doi.org/10.1038/s41598-019-41695-z)). The algorithm and its objective are separate choices. Both methods can optimize modularity, and implementations may offer other objectives.

Multiplying the squared term in each contribution by a resolution parameter changes the cost of large groups. Higher values generally favor smaller communities. At a fixed resolution, changing the order of visits can still change the assignment of X. Across repeated fits, the fraction of runs in which A and X occur together describes the stability of that particular grouping. A biological name for the module requires separate evidence.

---

## Why Do Some Proteins Have So Many Partners?

If a database reports a protein with hundreds of partners, two explanations immediately come to mind. It might participate in many complexes. It might also have served as bait in an unusual number of experiments. Assessing the shape of a degree distribution starts with a simpler question. How much variation would equal opportunities generate? In the example in **Figure 15-16**, changing which pairs the assay can detect changes the ranking of C.

![A map with only C as bait shows three links and three isolated proteins. Broader coverage reveals a second protein with three partners.](../assets/figures/ch15_fig16_bait_coverage.png)

**Figure 15-16. How uneven coverage can produce an apparent hub.** (a) Suppose an assay detects only the pairs involving bait C. The other eligible proteins remain on the map. (b) With all eight pairs visible, D has as many partners as C. The underlying interactions were the same throughout.

<iframe src="../assets/animations/ch15-opportunities.html" title="Following a protein across repeated assays" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Following a protein across repeated assays](../assets/animations/ch15-opportunities.png)

</iframe>

The same pair may appear in more than one experiment. Counting unique partners separates a protein’s recorded degree from the number of recoveries.

### Independent Edges and a Typical Degree

In the Erdős–Rényi model G(n, p) on n nodes, each of the n(n − 1)/2 possible edges occurs independently with probability p. For a given node, its degree counts successes in n − 1 trials. This binomial distribution has mean (n − 1)p and variance (n − 1)p(1 − p). Choosing p = 8/21 for seven proteins gives an expected eight edges and a mean degree of 16/7. Individual graphs can have more or fewer than eight edges.

A second model, G(n, m), samples exactly m distinct pairs uniformly without replacement among the n nodes. Fixing m at eight makes the choice of one pair slightly reduce the chance of choosing another. Both models give the same expected degree here. Only the second holds the observed density fixed. **Figure 15-17** compares the degree distributions of the two small graphs with the distribution for the larger graph.

![Two degree distributions for seven nodes peak near two. With 1,001 nodes and independent edge probability 0.004, the degree distribution peaks at four.](../assets/figures/ch15_fig17_random_degree.png)

**Figure 15-17. Degree probabilities under random edge placement.** (a) For a given protein, independent edges give a binomial count. Sampling eight of the 21 pairs without replacement gives a hypergeometric count because six pairs involve that protein. (b) The binomial probabilities for 1,001 proteins with edge probability 0.004 concentrate near four. The plot shows degrees through 12.

<iframe src="../assets/animations/ch15-draws.html" title="Sampling edges with and without a fixed total" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Sampling edges with and without a fixed total](../assets/animations/ch15-draws.png)

</iframe>

Independent trials allow the total number of edges to fluctuate. Taking the first eight pairs in a random ordering fixes the total on every draw.

In a much larger G(n, p) graph with 1,001 proteins and p = 0.004, a typical protein has about four partners, with a standard deviation close to two. A degree of forty would be extraordinary. To see whether highly connected proteins occur systematically, count how many proteins have each degree k and divide by the total number of proteins. Include the proteins with no detected partner if the assay could have observed them.

### A Tail With No Characteristic Scale

Consider only proteins whose degree reaches a chosen lower cutoff. Let p(k) be the fraction we expect to have exactly k partners among these proteins. Under a **power law** with exponent α, multiplying p(k) by k raised to the power α gives the same constant c at every degree in this range. For α = 3 this means p(k) = c/k³. Doubling the degree divides the probability at that degree by eight. The ratio is the same from 5 to 10 as from 50 to 100, provided all four degrees lie in the fitted range. An exponential tail instead has a constant ratio for a fixed addition to k.

Taking logarithms gives log p(k) = log c − α log k. The straight line describes the model. At high degrees, a single observation can change an empirical frequency from zero to a visible point. A bin with zero frequency cannot be plotted on a logarithmic axis. A curve showing the fraction with degree at least k accumulates the tail and has a different slope from the probability at k. The two highlighted doublings in **Figure 15-18** cover very different distances on an ordinary degree axis.

![Relative mass falls steeply on ordinary axes. On logarithmic axes the highlighted pairs of degrees from 5 to 10 and 50 to 100 have the same slope of minus three.](../assets/figures/ch15_fig18_power_tail.png)

**Figure 15-18. The same power law on two scales.** (a) Each point gives the probability at an integer degree relative to the probability at degree five. (b) Taking logarithms of degree and probability makes both eightfold drops visible. Dividing by the probability at degree 100 sets the last point at zero on the vertical axis.

<iframe src="../assets/animations/ch15-doubling.html" title="Comparing two kinds of tail decay" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Comparing two kinds of tail decay](../assets/animations/ch15-doubling.png)

</iframe>

For a cubic power law the frequency at twice the degree is one eighth as large. With exponential decay the cost of doubling depends on where the comparison begins.

A **scale-free network** has a degree distribution with power-law scaling over the relevant range. Its existence cannot be established from the two degree values in the seven-protein example. In larger data, estimate the cutoff and exponent for integer degrees, simulate from the fitted model and refit to assess goodness of fit. Compare alternatives such as a lognormal or a power law with an upper cutoff on the same support. A few apparent hubs give little information about which tail fits.

### Growth and Preferential Attachment

Imagine a growing graph in which a new node adds one edge. If the chance of selecting an existing node is proportional to its degree, a node of degree k receives the edge with probability k/(2m). C has probability 3/16 and X has probability 2/16 in the original map. After C receives a new neighbor, its chance on the next draw rises to 4/18. **Figure 15-19** shows why the probability at X also changes when C gains a neighbor.

![A new protein Y connects to C. The chances of receiving the next edge rise from 3/16 to 4/18 at C and fall from 2/16 to 2/18 at X.](../assets/figures/ch15_fig19_attachment.png)

**Figure 15-19. One new edge changes the next draw.** (a) The thick line marks the new edge CY between C and the incoming protein Y. (b) The fractions above the bars give the probability of receiving the next edge before CY (blue) and after CY (amber). The denominator counts all edge ends, increasing from 16 to 18. C gains one end and X keeps its original two.

<iframe src="../assets/animations/ch15-growth.html" title="Sampling one end of an existing edge" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Sampling one end of an existing edge](../assets/animations/ch15-growth.png)

</iframe>

Giving each edge end one place in the draw makes the chance of selecting a protein proportional to its current degree. A new attachment changes the next draw.

This reinforcement is **preferential attachment**. In the Barabási–Albert model, growth with linear preferential attachment produces a power-law degree distribution in the large-network limit ([Barabási & Albert 1999, Science](https://doi.org/10.1126/science.286.5439.509)). The choice of partner is random in this model too. Randomness describes the generation of the graph. Scale-free describes a property of its degree distribution. An uneven publication history can also concentrate recorded links around familiar proteins.

---

## How Surprising Is a Triangle?

Return to the first geneticist. Before consulting the interaction map, she fixed the three candidate labels A, B and C. Her statistic T counts edges with both ends in that set. T can range from zero to three. She observes three and asks for the probability of at least that many under a specified **null model**, a description of how the data could arise without the effect under study. **Figure 15-20** gives one triple from the reference map for each possible value of T.

![AXE has zero edges, ABE has one, CXD has two, and ABC has three.](../assets/figures/ch15_fig20_triple_statistic.png)

**Figure 15-20. Four possible outcomes for three candidates.** (a) AXE contains no linked pair. ABE retains only AB. (b) CXD contains two linked pairs and ABC contains all three. The statistic counts only edges between selected proteins.

<iframe src="../assets/animations/ch15-statistic.html" title="Scoring a candidate set" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Scoring a candidate set](../assets/animations/ch15-statistic.png)

</iframe>

Membership of both endpoints determines whether an edge contributes to T. A link to a protein outside the list contributes zero even when that protein connects both groups.

### Moving the Labels

Hold the map fixed. Under an unrestricted **permutation test**, the three candidate labels can occupy any three of the seven positions with equal probability. There are 7 × 6 × 5 ordered draws. Each set occurs in six orders, leaving 35 distinct sets. Only ABC and DEF have three edges. The exact upper tail is 2/35, about 0.057.

Under this model the expected count has a short derivation. For any of the eight edges, the probability that its first endpoint is selected is 3/7. Conditional on that event, its second endpoint has probability 2/6 of selection. Adding the eight probabilities gives an expectation of 8/7. The edge indicators share nodes. Adding their expectations does not require independence.

Suppose instead that the discovery process favored proteins with many known partners. Use **degree matching** to preserve the original degrees of the three candidates. Choose one of C and D, then two of A, B, X, E and F. This gives 2 × 10 = 20 sets, including the same two triangles. The upper tail is now 2/20 = 0.10. Matching asks whether there is additional clustering among proteins with those degrees. It also removes any tendency of the candidates to have large degrees from the question. **Figure 15-21** follows the 35 possible sets through the matching step.

![Of 35 triples, 20 contain exactly one degree-three protein. Fourteen of those have one edge, four have two and two have three.](../assets/figures/ch15_fig21_matched_triples.png)

**Figure 15-21. Degree matching changes the set of eligible triples.** (a) Count how many members of each triple have degree three in the full graph. The middle bar selects the triples matching ABC. (b) Count internal edges in these 20 triples. Two still form triangles.

<iframe src="../assets/animations/ch15-permutations.html" title="Counting every placement of three labels" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Counting every placement of three labels](../assets/animations/ch15-permutations.png)

</iframe>

The two triangles survive degree matching. Restricting where the three labels can go removes fifteen other sets, increasing the fraction in the tail.

### Moving the Edges

Keep A, B and C fixed and draw eight of the 21 possible edges. The chance of getting all three specified edges in G(7, 8) is (8/21) × (7/20) × (6/19), about 0.042. After one required pair is included, there are seven places left among twenty pairs. After two, six places remain among nineteen.

Now preserve every protein’s degree. Enumerate the 203,490 ways to choose eight edges from 21. For each graph, tally the two endpoints of every edge. Retain it only if the tallies in order A, B, C, X, D, E, F are (2, 2, 3, 2, 3, 2, 2). This leaves 460 labeled simple graphs, six of which contain ABC. The upper tail is 6/460, about 0.013. This calculation includes disconnected graphs. Requiring connectivity would change the reference set.

**Figure 15-22** shows the full distributions. The two degree controls give particularly different answers. One retains the wiring and moves the candidate labels. The other retains the labels and degrees while allowing completely different neighbors.

![Probabilities of zero through three candidate edges under two label permutations and two random graph models](../assets/figures/ch15_fig22_triangle_nulls.png)

**Figure 15-22. Four reference populations give four probabilities for the same triangle.** (a) For zero through three edges, unrestricted triples have counts 4, 24, 5 and 2 out of 35. Degree-matched triples have counts 0, 14, 4 and 2 out of 20. (b) Fixing eight edges gives counts 43,758, 95,472, 55,692 and 8,568 out of 203,490. Fixing all seven degrees gives 51, 273, 130 and 6 out of 460. Each series sums to one after division by its own denominator.

<iframe src="../assets/animations/ch15-constrained.html" title="Conditioning on three required interactions" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Conditioning on three required interactions](../assets/animations/ch15-constrained.png)

</iframe>

Once a specified edge occupies a place, both the available pairs and the remaining places decrease by one. Their successive ratios multiply to give the probability of a triangle.

### Rewiring a Larger Graph

Enumeration soon becomes impractical. A **double-edge swap** can replace AB and EF with AE and BF. Each of the four proteins loses one neighbor and gains one. No degree changes, yet ABC loses an edge. The swap also destroys DEF. A null model can preserve the entire degree sequence while changing the clustering coefficient. The four endpoints in **Figure 15-23** each touch exactly one thick edge before and after the swap.

![Replacing vertical edges AB and EF with horizontal edges AE and BF keeps every degree and breaks both triangles.](../assets/figures/ch15_fig23_edge_swap.png)

**Figure 15-23. A double-edge swap changes partners.** (a) The thick edges AB and EF each close a triangle. (b) The new edges AE and BF give each of the four endpoints one new partner. Neither triangle survives.

<iframe src="../assets/animations/ch15-swap.html" title="Preserving degrees in a double-edge swap" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Preserving degrees in a double-edge swap](../assets/animations/ch15-swap.png)

</iframe>

The new links use precisely the four ends freed by removing AB and EF. Each protein keeps the same degree while both triangles open.

For a simple graph, choose two edges and a proposed reconnection symmetrically. Reject self-loops and duplicate edges, retaining the current graph on rejection. Successive graphs can remain similar for many swaps. Check whether chains from different starting graphs explore similar ranges of the statistic, and assess dependence before interpreting a simulation error. A fixed number of swaps alone offers no guarantee of uniform sampling.

If the question concerns community structure, define T as the modularity returned by a specified search. Run the same search on each randomized graph, including the resolution choices and the number of restarts. A score maximized on the observed graph has an advantage over a score computed for one fixed partition of a random graph.

On seven proteins we can check every partition. Start with A in one group. Place B either with A or in a new group. At each subsequent step, place the next protein in any existing group or start one new group. This rule lists each partition once because the first member of each group fixes its place in the list.

The 877 partitions give a maximum Q of 47/128 on the observed graph. Repeat the maximization on each of the 460 graphs with the same degrees. Ninety tie the observed maximum and ten exceed it. The exact upper tail for community structure is therefore 100/460, about 0.217. On these same graphs the specified triangle gave 6/460. The two results can coexist because a graph can have well-separated groups without putting A, B and C together.

### How Many Draws Represent the Tail?

Draw 999 triples independently and uniformly, allowing the same triple to appear again. In the simulation below, 56 draws reach three edges. For a Monte Carlo randomization test with exchangeable observed and simulated statistics, counting the observation as well gives (56 + 1)/(999 + 1) = 0.057. Ties count toward the upper tail. The exact 2/35 already includes the observed triple and needs no additional count. **Figure 15-24** separates the simulated outcomes from the uncertainty in their frequency.

![Fifty-six of 999 draws reach the upper tail. The estimated standard error falls with the number of independent draws and is about 0.007 at 999.](../assets/figures/ch15_fig24_simulation_error.png)

**Figure 15-24. Counting rare outcomes and estimating simulation error.** (a) Each dot represents one of 999 simulated draws. The 56 amber dots mark triangles and the 943 blue dots mark other outcomes. The dots are sorted by outcome. (b) At an estimated probability of 0.057, the amber point gives the approximate standard error for 999 independent draws.

<iframe src="../assets/animations/ch15-simulation.html" title="Watching a Monte Carlo estimate settle" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Watching a Monte Carlo estimate settle](../assets/animations/ch15-simulation.png)

</iframe>

The horizontal reference marks the exact probability. A simulated fraction can cross it many times, even when the sampling scheme is correct.

An approximate standard error for the simulated fraction is √[0.057 × 0.943/999], about 0.007. More draws reduce this uncertainty. They cannot repair a reference population in which all genes are equally likely candidates when only well-covered genes could have been discovered.

### Resampling the Measurements

A **bootstrap** asks how much the estimate might change with another sample. Return to the four donors whose expression values gave r = 0.8. Drawing donors 1, 2, 2 and 4 with replacement yields (1, 2, 2, 4) and (2, 4, 4, 5). The centered cross-product is 4.25 and the two sums of squares are both 4.75. The correlation is about 0.895, enough to cross the 0.85 threshold. **Figure 15-25** shows which paired measurements change their influence in this draw.

![Four paired measurements give a correlation of 0.8. Replacing donor 3 with a second copy of donor 2 raises the correlation to about 0.895.](../assets/figures/ch15_fig25_donor_bootstrap.png)

**Figure 15-25. A bootstrap draw can change an edge call.** (a) Each point carries a donor number. The four original profiles fall below the correlation threshold of 0.85. (b) Donor 2 appears twice at the same coordinates and donor 3 drops out. The larger point represents both copies. The new correlation exceeds the threshold.

<iframe src="../assets/animations/ch15-donors.html" title="Resampling paired donor measurements" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Resampling paired donor measurements](../assets/animations/ch15-donors.png)

</iframe>

Duplicating donor 2 gives its pair of measurements twice the weight. The duplicated points coincide, so the resample contains four rows but only three distinct locations.

In a study with many donors, resample whole donor profiles, keeping the two genes and all other measurements from each donor together. Rebuild the graph, call communities again and count how often two genes fall in the same community. This avoids comparing arbitrary community numbers across fits. With very small samples some draws can have zero variance, making correlation undefined. Report how often that occurs and how those draws enter the denominator.

Here we can count every ordered draw. Each of four positions has four choices, so there are 4 × 4 × 4 × 4 = 256 equally likely resamples. Four repeat a single donor throughout. Among the other 252, the edge appears in 142 and disappears in 110 at the 0.85 cutoff. Its bootstrap frequency conditional on a defined correlation is 142/252, about 56%.

Shuffling one gene’s donor labels breaks the pairing and can test for association if the labels are exchangeable. Resampling whole profiles preserves the pairing and estimates stability. If each donor provided several tissues, keep the donor as a block and respect the tissue design. A high bootstrap frequency can reproduce a stable artifact of cell composition.

---

## What Did the Genetic Studies Randomize?

A genetic study can start from a list of candidate genes, a collection of chromosomal intervals or a set of expression profiles. In each case, the route from the raw observations to a graph suggests which parts of the analysis to repeat in a control.

The three deletions at the lab meeting contain A and D in the first family, E, B and X in the second, and F and C in the third. Even if each gene within its own interval were equally likely to be nominated, only 12 of the 35 triples would be eligible. Both ABC and DEF remain possible. The chance of a triangle under this rule is 2/12. Searching all 12 combinations would guarantee a triangle on this map. **Figure 15-26** illustrates how the same three genes can come from two different sampling procedures.

![Three highlighted proteins appear in the network. The same choices can arise from selecting one gene in each of three intervals containing two, three and two genes.](../assets/figures/ch15_fig26_selection_units.png)

**Figure 15-26. A list of three genes can hide a search across intervals.** (a) A geneticist supplies A, B and C as a fixed list. (b) In a hypothetical alternative, three intervals offer two, three and two genes. Taking one gene from each gives 12 combinations. The highlighted genes form just one of them.

<iframe src="../assets/animations/ch15-controls.html" title="Choosing what a control can change" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Choosing what a control can change](../assets/animations/ch15-controls.png)

</iframe>

A label permutation preserves all measured edges. A rewiring experiment can change which links exist among a fixed set of candidates. The controls answer different questions.

### Expanding a List of Candidate Proteins

[Cristino et al. 2014, Molecular Psychiatry](https://doi.org/10.1038/mp.2013.16) assembled 700 candidate genes across autism spectrum disorder, X-linked intellectual disability, attention deficit hyperactivity disorder and schizophrenia. Products of 534 candidates appeared in the interaction map obtained by combining BioGRID with the Human Protein Reference Database. A missing product could reflect incomplete coverage. Assigning it a measured degree of zero would change the interpretation.

The investigators retrieved direct neighbors of candidate products and combined the four networks into AXAS-PPI. They compared structural properties with networks built from equal numbers of randomly sampled proteins from the merged map. They reported greater mean degree, density and clustering and shorter average paths in the disorder networks. The combined network had 30 structural communities with modularity 0.61. The small example in **Figure 15-27** shows how much of a reference map two seeds can bring into the analysis.

![A and B share C as a neighbor. The expanded graph includes C once, excludes G two steps away and omits unmapped X.](../assets/figures/ch15_fig27_seed_expansion.png)

**Figure 15-27. Two seeds can recruit the same neighbor.** (a) The amber seeds A and B have five distinct first neighbors in blue. The white node G lies two steps from A. The dashed box lists X separately because it has no database record and cannot be placed on the map. (b) Keeping the seeds and their first neighbors excludes G. The shared neighbor C enters only once.

<iframe src="../assets/animations/ch15-bio-seed-expansion.html" title="Merging neighbors across four candidate lists" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Merging neighbors across four candidate lists](../assets/animations/ch15-bio-seed-expansion.png)

</iframe>

In a second example, suppose protein J appears in none of four candidate lists but interacts with one seed from each list. It enters all four expanded networks. Merging records by protein identifier then leaves one node with four incident edges. This example illustrates the expansion used to build AXAS-PPI.

Expanding a seed list favors proteins that can be reached from many seeds. The equal-count comparison and a comparison matched for seed degree ask different questions. The value 0.61 describes a partition of the expanded network. It gives neither the probability of a chance result nor the number of independent disease mechanisms.

### Searching Across Copy Number Variants

A deletion spanning ten genes gives ten possible starting points for a search. In an autism study of rare *de novo* copy number variants (CNVs), [Gilman et al. 2011, Neuron](https://doi.org/10.1016/j.neuron.2011.05.021) analyzed 47 regions intersecting 433 genes after filtering and merging overlapping events. Their network-based analysis of genetic associations (NETBAG) assigned gene pairs scores reflecting evidence for involvement in a common genetic phenotype. Shared annotations, pathways, domains and interacting partners could all contribute. A strong edge could therefore join proteins that had never been observed together in a physical assay.

NETBAG grew a cluster from each possible starting gene, adding genes that improved the score under a limit of one or two genes per interval, depending on the analysis. For each size the search retained the best cluster. The random controls used regions matched by length in one analysis and by gene count in another. Each control underwent the cluster search. In **Figure 15-28** the investigator searches both sets of intervals before comparing the two winning triples.

![Three observed intervals and three matched intervals each contain two, three and two genes. Each search selects its own highest-scoring triple.](../assets/figures/ch15_fig28_interval_search.png)

**Figure 15-28. The control intervals undergo the same search.** (a) In this simplified example of the NETBAG search, the amber genes form the best triple found under a limit of one gene per interval. Thicker edges indicate stronger phenotype associations. (b) Matching the gene counts gives the control search the same number of possible triples. Its winner supplies one comparison score.

<iframe src="../assets/animations/ch15-bio-greedy-search.html" title="Repeating a constrained gene search from seven starting points" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Repeating a constrained gene search from seven starting points](../assets/animations/ch15-bio-greedy-search.png)

</iframe>

In this simplified search the score is the sum of pair weights. With D and E selected, F adds 3 + 4 points and C adds 1 + 1. The search keeps F. Starting elsewhere can produce a higher score. The weights and scoring rule here illustrate the search and differ from those in NETBAG.

A size-specific probability compares winners at a given size. The investigators also compared the smallest such probability across sizes with the smallest values from randomized searches. This second comparison accounts for the freedom to choose cluster size. It changes the evidence available to the second geneticist at the lab meeting.

### Matching the Opportunity for a Strong Link

[Gilman et al. 2012, Nature Neuroscience](https://doi.org/10.1038/nn.3261) extended this approach in NETBAG+ to study schizophrenia. They combined single-nucleotide variants, CNVs and regions implicated by genome-wide association studies. The randomized search used genes with similar average connection strengths in the phenotype network. A separate test of physical connectivity used swaps of protein interaction pairs that conserved degrees.

These two controls within one study address different sources of bias. A gene can have modest physical degree and high average phenotype scores through shared annotations. Matching the first quantity gives no assurance that the second is balanced. **Figure 15-29** makes the quantities held fixed in the two NETBAG+ comparisons explicit.

![Two different sets of three phenotype scores both average 0.4. A physical edge swap changes AB and CD to AC and BD.](../assets/figures/ch15_fig29_matched_controls.png)

**Figure 15-29. Two controls preserve different properties.** (a) Gene A and a possible replacement R have equal mean scores in this example, although their individual scores differ. (b) Swapping physical interaction partners preserves the degree of every protein. Each still has one partner.

<iframe src="../assets/animations/ch15-bio-two-controls.html" title="Matching connection strengths and swapping physical interactions" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Matching connection strengths and swapping physical interactions](../assets/animations/ch15-bio-two-controls.png)

</iframe>

In the phenotype network a replacement gene can match the average weight of a candidate even when individual scores differ. In the physical network a swap keeps each protein’s degree fixed. The two procedures preserve different quantities in the NETBAG+ study.

### Rebuilding a Network in Developing Cortex

[Willsey et al. 2013, Cell](https://doi.org/10.1016/j.cell.2013.10.020) asked when and where autism risk genes showed coordinated expression in the developing human brain. Within each window of brain regions and developmental periods, they selected strongly correlated partners of seed genes and formed links using absolute Pearson correlations. Changing the window changed the observations used to calculate each edge. **Figure 15-30** follows the same seed across two sets of tissue samples.

![One window covers periods 1 and 2 in region 1 and the other covers periods 2 and 3 in region 2. Seed S retains A but changes its other partner from B to C.](../assets/figures/ch15_fig30_cortical_windows.png)

**Figure 15-30. A seed can have different partners in different windows.** (a) Each dot represents a tissue sample in a hypothetical study. The blue window combines periods 1 and 2 in region 1. The amber window combines periods 2 and 3 in region 2. White cells lie outside both windows. (b) The seed S retains partner A in both windows. B crosses the threshold only in the first window and C only in the second.

<iframe src="../assets/animations/ch15-bio-developmental-windows.html" title="Recalculating coexpression in two developmental windows" loading="lazy" style="display:block;width:100%;height:426px;margin:1.5em 0 1em;border:0">

![Recalculating coexpression in two developmental windows](../assets/animations/ch15-bio-developmental-windows.png)

</iframe>

Each developmental window supplies a new set of paired RNA measurements. In the first window transcript B tracks the seed S. In the second, C tends to decrease as S increases. An absolute correlation rule can select either direction. The six observations and the cutoff here serve only to illustrate the calculation.

Each of the nine seed genes had *de novo* loss-of-function mutations in at least two unrelated individuals. For permutation tests they drew sets of nine replacement seeds, weighting each gene by the chance of observing multiple such mutations in it. They rebuilt coexpression networks for the replacement sets. This accounted for differences in the chance of entering the seed list by mutation alone. The study implicated deep cortical projection neurons during midfetal development. The correlation of two transcripts in a developmental window cannot establish physical binding between their products.

### The Triangle at the Lab Meeting

**Table 15-2** puts the choices side by side. The statistic has meaning only in relation to the sampling unit and the part of the analysis allowed to vary.

**Table 15-2. Reference populations for different questions about a network.**

| Question | What stays fixed | What changes |
|---|---|---|
| Do nominated genes cluster on this map? | Interactions and list size | Candidate labels within eligible genes |
| Does the map have unusual structure given the degrees? | Nodes and their degrees | Partners, followed by a fresh community search |
| Could a search across intervals find a cluster this strong? | Background scores and search procedure | Matched intervals and their winning clusters |
| Would another cohort give the same grouping? | Assay design and analysis rule | Donors sampled with replacement and the resulting graph |

**Figure 15-31** compares the first geneticist’s question with the limiting case of an unrestricted search.

![One uniformly sampled triple forms a triangle with probability two over 35. The best of all 35 triples is always a triangle on this graph.](../assets/figures/ch15_fig31_search_maximum.png)

**Figure 15-31. The effect of reporting the best triple.** (a) A uniformly chosen triple has four possible edge counts. (b) A search over every triple on the same map always returns a maximum of three. A search restricted to particular intervals would need its own reference distribution.

<iframe src="../assets/animations/ch15-search.html" title="Comparing a prespecified triple with a search" loading="lazy" style="display:block;width:100%;height:403px;margin:1.5em 0 1em;border:0">

![Comparing a prespecified triple with a search](../assets/animations/ch15-search.png)

</iframe>

A complete search on this particular graph must find a triangle because both triangles are already present. An independently nominated triple has only two favorable placements out of thirty-five.

The first geneticist chose the three genes before examining the edges. If all seven proteins were equally eligible, two of 35 triples would be at least as connected. For the second geneticist, a control must allow the same choice among genes within each deletion. Even among the 12 combinations allowed by the deletions, two form triangles. Searching all 12 guarantees that he can show one.

A useful next observation would come from outside the search. For example, an independent study could ask whether the three proteins occur in one complex in the relevant neurons at the developmental stage implicated by expression. The original triangle would then have served a precise purpose. It identified a molecular relationship that another experiment could test.
