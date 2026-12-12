# Topik 2.4 — Public Sector Econometrics and Program Evaluation

**Program wey produce better outcome than di people wey never enroll for am no be di same claim as program wey cause dat better outcome, and dem no suppose defend public money with di first claim while everybody quietly mean di second.**

## Why dis one matter for public value

Every year, public bodies dey renew, expand, or cancel programs based on outcomes comparison: participants for jobs program find work faster than non-participants; pupils for tutoring scheme score higher than pupils wey dem no tutor. Each comparison true as description and dangerous as argument, because none of dem, alone, dey tell you whether di program cause di difference. People wey enroll for jobs program frequently more motivated than people wey no enroll, and pupils wey dem select for tutoring dem often choose dem because teacher already expect say dem go respond well. Di gap between "di treated group do better" and "di treatment make dem do better" na exactly di gap wey causal inference dey exist to close.

Dis no be academic nicety. Finance committee wey dem ask to renew program funding dey implicitly get ask to authorize spending of public money on claim of causation, whether anybody for di room use dat word or no. Topik 2.1 give you di outcomes framework wey state wetin program suppose change (see Topik 2.1 — Public Value Scorecard and Outcomes Frameworks); dis topik give you di methods wey test whether e actually change am, and by how much. Cost-benefit and cost-effectiveness analysis (see Topik 2.2 — Social Cost-Benefit and Cost-Effectiveness Analysis) and social return on investment (see Topik 2.3 — Social Return on Investment and How to Measure Impact) both need defensible effect size to work with; dis topik na where dat effect size dey come from, or where you go learn say di number wey you already get no fit carry di weight wey dem dey put on am.

Di stakes no be only financial. Government wey scale up ineffective program because flawed evaluation make am look effective don waste money and, often worse, don displace genuinely effective alternative wey never get chance; government wey cancel effective program because naive comparison make am look useless don destroy value wey better-designed evaluation for protect. To get causal identification right, and to know wen you no fit get am right, na public value competency itself, no be specialist side interest.

## Core concepts

**Causal inference** na di branch of statistics wey concern with to establish whether, and by how much, change for one variable produce change for another, as different from di two variables just dey move togeda. E supply di conceptual foundation — counterfactual reasoning, di language of treatment and control, di catalog of specific threats to causal claim — wey every method for dis topik draw on. Wikipedia: [Causal inference](https://en.wikipedia.org/wiki/Causal_inference).

**Di counterfactual** na di outcome wey person or unit for experience if dem no receive di program, and na di central, unobservable quantity wey every causal method dey try to approximate: you fit watch wetin happen to participant, but you no fit ever see wetin for happen to di same person without assistance. Every method below na different strategy to construct credible stand-in for dat missing observation. Di **Rubin causal model**, wey statistician Donald Rubin principally develop, dey formalize dis as di "potential outcomes" framework: each unit get potential outcome under treatment and one under control, and di causal effect na di difference between dem, wey only one of dem dem ever observe. Wikipedia: [Rubin causal model](https://en.wikipedia.org/wiki/Rubin_causal_model).

**Confounding** dey occur wen third factor influence both whether unit receive program and di outcome wey di program suppose change, wey make am look like say di program cause effect wey di confounder actually produce. Motivation, prior ability, local economic conditions, and household wealth na recurring confounders for public program evaluation, because dem routinely dey affect both who take up service and how dat person or place dey do afterwards. Wikipedia: [Confounding](https://en.wikipedia.org/wiki/Confounding).

**Selection bias** na di specific case of confounding wey dey arise from how participants take come to be for di treatment group at all — self-selection, staff referral, or eligibility rules — so say treated and untreated groups dey differ systematically before di program ever touch dem. Jobs program wey only di most motivated jobseekers sign up for go look effective even if e do nothing, because di comparison group never be fair stand-in for wetin participants for do without assistance. Wikipedia: [Selection bias](https://en.wikipedia.org/wiki/Selection_bias).

**Correlation does not imply causation** na di general warning wey dis topik dey operationalize: two variables wey dey move togeda consistent with one causing di other, with di reverse, with shared common cause, or with coincidence, and di pattern alone no fit distinguish between dem. Ice-cream sales and drowning deaths both dey rise every summer without either one causing di other, because warm weather drive both; public program evaluation full of subtler versions of di same trap. Wikipedia: [Correlation does not imply causation](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation).

**Di randomized controlled trial (RCT)**, wey dem dey call **randomized evaluation** for policy-evaluation literature, dey assign eligible units at random to treatment group wey receive di program and control group wey no receive am, so say on average di two groups dey differ only for whether dem treat dem. Randomization powerful because e dey deal with confounding wholesale: e dey balance both di confounders wey you fit measure and di ones wey you no fit, without to need to name dem in advance. Wikipedia: [Randomized controlled trial](https://en.wikipedia.org/wiki/Randomized_controlled_trial).

**Difference-in-differences (DiD)** dey compare di change for outcomes over time for treated group against di change over di same period for comparison group wey no receive di program, wey assume say, without di program, di two groups for follow parallel trends. Na di workhorse method wen program reach one jurisdiction before another and randomization never be option, because e fit use routinely collected administrative data instead of purpose-built trial. Wikipedia: [Difference in differences](https://en.wikipedia.org/wiki/Difference_in_differences).

**Regression discontinuity design (RDD)** dey exploit program rule wey assign treatment based on measured score wey cross fixed cut-off — benefit wey start exactly for income threshold, remedial class wey dem assign to pupils wey score just below pass mark — and e dey compare outcomes for units just above and just below, wey otherwise dey alike. Because which side of di threshold unit fall on na effectively arbitrary for narrow band around am, di comparison approximate local randomized experiment without anybody to randomize anything. Wikipedia: [Regression discontinuity design](https://en.wikipedia.org/wiki/Regression_discontinuity_design).

**Instrumental variables (IV) estimation** dey use third variable, "instrument", wey affect take-up of program but no get direct effect on di outcome except through dat take-up, to strip out di part of di treatment-outcome relationship wey confounding for otherwise contaminate. Classic public-policy instrument na distance to facility, or lottery-allocated place, wey shift participation without independently causing di outcome; most of di method difficulty dey for to defend say di instrument affect di outcome only through di program. Wikipedia: [Instrumental variables estimation](https://en.wikipedia.org/wiki/Instrumental_variables_estimation).

**Natural experiment** na situation, wey arise from policy, geography, or circumstance instead of researcher design, wey some people dey exposed to program and comparable others no dey, as if experiment don run without anybody to run am. Policy change wey take effect for birthdate cut-off, boundary wey put near-identical households for different jurisdictions, or lottery wey ration oversubscribed place na natural experiments wey RDD, IV, or DiD fit then analyze. Wikipedia: [Natural experiment](https://en.wikipedia.org/wiki/Natural_experiment).

**Di Hawthorne effect** name di risk say people go change their behavior simply because dem know say dem dey observed, independent of di program actual content, wey fit inflate estimated effect if dem no observe di control group with equal intensity — di act of to measure fit itself become part of di treatment. Wikipedia: [Hawthorne effect](https://en.wikipedia.org/wiki/Hawthorne_effect).

**Statistical power** na di probability say evaluation go detect true effect of given size if one exist, wey depend chiefly on sample size, di effect size wey dem seek, and how much outcomes dey vary inside groups. Underpowered evaluation wey find "no significant effect" often no show say di program do nothing; e show say di evaluation too small to tell either way, distinction wey leaders frequently miss under pressure to reach verdict. Wikipedia: [Power (statistics)](https://en.wikipedia.org/wiki/Power_(statistics)).

## Best practices

1. **Decide di evaluation design before di program launch, no be after.** Randomized evaluation, staggered roll-out wey suit difference-in-differences, or eligibility threshold wey suit regression discontinuity design all far easier to build in from di start than to retrofit once delivery don already begin on ad hoc basis.
2. **State di counterfactual explicitly for every evaluation brief.** Write down, for one sentence, wetin you dey compare participants against — no program at all, di previous program, different intervention — because unstated counterfactual na where di sharpest evaluation disputes usually dey hide.
3. **Treat simple before-and-after comparison as starting hypothesis, never as finding.** Outcomes dey drift for many reasons wey no relate to your program — di economic cycle, seasonal effects, other policy changes wey land at di same time — and before-and-after design no fit separate your program contribution from theirs.
4. **Match di method to di rule wey actually assign di program, no be to di method wey you find most familiar.** Program wey lottery ration dey call for randomized evaluation logic even if you no ever call am trial; program wey scored threshold assign dey call for regression discontinuity design; program wey roll out to some areas before others dey call for difference-in-differences.
5. **Pre-register di outcome measures and di analysis plan before you look di results.** To decide which outcome count as "success" after you don see which one move na well-documented route to false positives, and pre-registration na di standard defense against am.
6. **Power di evaluation for di smallest effect size wey go still justify di program cost, no be for convenience.** Evaluation wey too small to detect policy-relevant effect go produce uninformative "no significant difference" result wey dem go misread as proof of failure.
7. **Report di comparison group characteristics alongside di treatment group own, no be just di headline effect.** Credible evaluation dey let skeptical reader check say di two groups alike before treatment; evaluation wey hide dis one dey make reader take balance on faith.
8. **Commission di evaluation from source wey independent of di delivery team, or firewall di analysis if you no fit.** Team wey get stake for program success get structural incentive, often unconscious, to interpret ambiguous evidence for di program favor.
9. **Separate statistical significance from practical and fiscal significance for every report.** Precisely estimated tiny effect and imprecisely estimated large effect na different findings wey demand different decisions, and to collapse both into "significant" or "not significant" dey erase di distinction wey funding decision actually need.
10. **Budget for evaluation as fixed share of program cost for di design stage, no be as whatever remain.** Program wey large enough to matter for public value usually large enough to fund credible impact evaluation, and to treat evaluation as discretionary na how weak evidence dey become routine.
11. **Publish null and negative results with di same visibility as positive ones.** Commissioning environment wey only dey publicize successful evaluations dey create selection bias for di published evidence base itself, wey dey bias everybody later "wetin dey work" judgment toward optimism.
12. **Feed every completed evaluation into di wider evidence base wey your sector maintain, no be only your own archive.** Single evaluation, however well designed, na one data point; systematic synthesis across many na wetin dey turn program finding into transferable knowledge (see Topik 2.6 — Evidence Synthesis and Wetin Dey Work).

## Questions to discuss with your team

**Wetin be di counterfactual wey we dey actually compare dis program against, and we don talk am out loud?** Every impact claim imply comparison, but teams frequently leave am implicit, wey dey let "dis one work" quietly slide between "better than nothing", "better than wetin we do before", and "better than di best alternative wey we for fund". Ask your evaluation lead to state di counterfactual as single sentence for plain language, den check whether di evidence wey you get actually support claim about dat specific comparison. If di honest counterfactual na "we no know wetin for happen otherwise", treat di current impact claim as hypothesis, no be finding, and discuss wetin e go take to close dat gap.

**Di people or places wey take up dis program fit differ systematically from those wey no take am, for ways wey go also affect di outcome?** Dis na di selection-bias question, and e worth to ask even wen — especially wen — di answer seem obviously "no". Motivation, prior circumstances, local capacity, and staff referral patterns na common hidden sources of difference wey dey produce misleading impact estimate even with large, careful-looking sample. If di team no fit describe how participants take end up for di program, dem no fit rule dis out, and dat gap suppose worry you more than small sample size.

**Dem build our evaluation design into di program, or dem bolt am on afterwards, and wetin dat cost us?** Randomized evaluation, staggered roll-out, or scored eligibility threshold all far cheaper and more credible wen dem plan dem before launch than wen dem reconstruct dem from whatever administrative data happen to survive. Ask which evaluation design options dem consider for di program design stage, and if none, treat dat as process gap to close before di next program, no be just limitation of dis one. Discuss wetin data go need to exist from day one for di next major program to support credible causal estimate.

**Our sample large enough to detect effect wey worth to know about, and we go recognize underpowered "no effect" finding if we see one?** Evaluation wey report no statistically significant effect sometimes dey correctly tell you say di program no work, and sometimes dey only tell you say di evaluation too small to see effect wey genuinely dey there. Ask your analysts to state di minimum effect size wey di evaluation get power to detect, and compare dat to di effect size wey go actually justify di program cost. If dose two numbers far apart, di "no effect" finding fit be uninformative instead of damning, and di team suppose talk so plainly instead of to let silence dem read as failure.

**Who benefit, professionally or reputationally, if dis evaluation come back positive, and dat one change how much independent scrutiny e need?** Dis no be accusation of dishonesty; na recognition say people wey design or deliver program structurally more likely to interpret ambiguous results charitably, often without to notice say dem dey do am. Discuss whether anybody independent of di delivery team commission, analyze, or review di evaluation, and if no, wetin proportionate firewall for program of dis size go look like. Di goal na result wey your most skeptical funder go also trust, no be just one wey your own team comfortable to defend.

**If dis evaluation finding robust, wetin we go actually do different, and we ready to do am?** Evaluation wey dem commission but never intend make am change decision na sunk cost wey dem dress up as due diligence, and e worth to name dat risk before di results land instead of after. Discuss, in advance, wetin strong positive finding go justify (scale-up, and by how much) and wetin null or negative finding go trigger (redesign, or cancellation, and on wetin timeline). If nobody for di room fit answer dis before dem see di results, di evaluation fit dey serve legitimacy function instead of decision function, and e worth to be honest about dat (see Topik 2.1 — Public Value Scorecard and Outcomes Frameworks).

## In practice: a public value example

Fictional illustration. Di Ministry of Employment Services for mid-sized, unnamed country run one-year pilot of intensive coaching service for long-term unemployed jobseekers, alongside di existing standard service. For di end of di pilot, internal report compare di group wey receive intensive coaching against everybody else wey leave unemployment during di same period: di coached group get 38% job-placement rate within six months, against 24% for di rest of di caseload. Dem tell ministers say di program "work" and business case go forward to roll am out nationally.

Before dem sign off di funding, di finance committee ask straightforward question: how jobseekers take end up for di coached group for di first place? Di answer turn out to matter enormously. Caseworkers don refer jobseekers wey dem judge say "most likely to benefit" into di coaching pilot, well-intentioned triage decision wey, in effect, select more work-ready group into treatment from di start. Di 38% versus 24% comparison na exactly di selection bias wey dis topik warn about contaminate am: e fit be say di coached group for out-perform di rest of di caseload even without any coaching at all.

Instead of to approve or reject di roll-out on dat comparison, di ministry evaluation unit propose second phase wey use lottery. Demand for di coaching service don already exceed di places wey dey available, so di unit randomly allocate places among equally eligible applicants and compare job-placement rates between di lottery winners and di lottery losers, application of randomized-evaluation logic without need to withhold di service from anybody wey for no otherwise receive am. Twelve months later, di lottery comparison show smaller but real effect: 9-percentage-point improvement for six-month placement, no be di 14-point gap wey di original comparison don imply. Di ministry use di lottery-based estimate, alongside im own cost data, to build defensible cost-effectiveness case (see Topik 2.2 — Social Cost-Benefit and Cost-Effectiveness Analysis) for scaled but resource-constrained roll-out, instead of di larger, undeliverable expansion wey di flawed initial comparison for justify.

## Four sector lenses

### Local government

Local authorities typically dey run many small and medium-sized programs instead of few very large ones, wey make purpose-built randomized evaluations expensive relative to program size and push local evaluators toward quasi-experimental methods wey reuse administrative data wey dem already dey collect — difference-in-differences across service areas wey adopt change for different times, or regression discontinuity design around local eligibility threshold. Boundary and jurisdiction differences wey for be nuisance elsewhere na often local evaluator best natural experiment, because two neighbouring wards or districts fit differ for policy while dem remain alike for most other respects.

### National government

National governments get di scale to fund purpose-built randomized evaluations and di administrative datasets, often linked across tax, benefits, health, and education records, to run credible quasi-experimental designs at low marginal cost. Dis scale na also where "wetin dey work" evaluation task forces and centralized evaluation guidance, such as treasury department standard evaluation handbook, dey tend to sit, because only national government fit justify di fixed cost to maintain standing evaluation infrastructure and common methodological standard across many departments.

### Social sector and nonprofit

Nonprofits and non-governmental organizations rarely get di sample sizes or budgets wey well-powered randomized evaluation need, and their programs often dey change adaptively in response to wetin frontline staff observe, wey complicate any design wey assume stable, well-defined treatment. Partnership with academic research group or specialist evaluation intermediary, of di kind wey don grow around di randomized-evaluation movement for international development, na frequently di only realistic route to rigorous causal estimate, and funders dey increasingly ask for exactly dis kind of external partnership before dem commit multi-year grants.

### Multilateral and international

Multilateral bodies dey fund programs across many countries wey get differing data systems, administrative capacity, and ethical review norms, wey make standardized causal methods harder to apply uniformly but also create natural cross-country variation wey fit itself become natural experiment wen member states adopt policy before others. Randomized evaluations for development economics don dey particularly influential for dis scale, wey produce evidence wey shape how international development funding dey allocate, but dem also carry documented risk of external validity failure: result wey hold for di country and context wey dem study no automatically transfer to different context, caveat wey multilateral program design too often gloss over.

## Common failure modes

**Di naive before-and-after.** Dem judge program solely by to compare outcomes before e start to outcomes after, with no comparison group at all, so any trend wey already dey under way — economic recovery, demographic shift, separate policy change — dey get misattribute to di program. Di cost na confident causal story wey dem build on design wey no fit actually distinguish di program effect from everything else wey happen for di same time.

**Selection bias wey dem mistake as program effect.** Participants wey opt in, or wey dem refer in because dem seem likely to succeed, dem compare dem against everybody else, wey produce impact estimate wey really na measure of who di program attract instead of wetin e do to dem. Di cost na scaled-up program wey look less effective, sometimes much less, once e reach less self-selected population.

**Di underpowered evaluation wey dem report as null finding.** Small pilot find "no statistically significant effect" and dem read am as proof say di program no work, when di sample na in fact too small to detect effect of di size wey go matter. Di cost dey run for both directions: genuinely effective program fit get cancel on di strength of evidence wey never fit show say e work, or resources move on to fund larger trial wey no for necessary if dem power di original brief correctly.

**To extrapolate local estimate past im context.** Regression discontinuity design correctly estimate di effect for units near di eligibility cut-off, and instrumental-variable estimate correctly estimate di effect for units wey di instrument actually shift their treatment status, but dem then apply both findings to di whole population as if di estimate hold everywhere. Di cost na policy wey dem scale on di strength of number wey only ever locally true.

**Evaluation as theater.** Dem commission evaluation to create di appearance of evidence-based decision-making, but dem don effectively already make di decision, and no plausible finding for change am. Di cost na wasted evaluation budget and, more corrosively, slow erosion of trust for evaluation itself once staff notice say results never seem to change outcomes.

## Maturity model

| Sub-dimension | Initiate | Develop | Standardize | Manage | Orchestrate |
|---|---|---|---|---|---|
| Evaluation design chosen relative to program design | Evaluation, if any, na afterthought once delivery don begin | Some teams consider design options informally, inconsistently | Standard decision guide dey match program type to evaluation method | Dem dey review and sign off design choices before launch, organization-wide | Dem dey share design standards and benchmark dem with peer organizations |
| Handling of selection and confounding | Dem dey make comparisons with no attention to how di groups differ | Some awareness of selection bias, dem address am ad hoc | Standard checks for comparability of treatment and comparison groups | Dem independently audit comparability before dem accept results | Dem dey share methods for handling selection openly and improve dem with peers |
| Statistical power and sample planning | Dem set sample size by convenience, no be by di effect size wey dem seek | Dem sometimes discuss power but rarely calculate am formally | Power calculations na required part of every evaluation plan | Dem dey flag underpowered evaluations and either strengthen or reframe dem | Dem dey coordinate power standards across portfolio of related programs |
| Independence and transparency of findings | Delivery team alone dey conduct and interpret evaluations | Internal reviewer occasionally dey check findings | Independent review or firewalling na standard for major evaluations | Dem dey publish independent findings, positive and negative, as routine | Dem dey pool or share independent evaluation capacity across organizations |
| Evaluation findings feeding decisions | Dem produce findings but rarely revisit dem once dem make decision | Findings sometimes dey inform later budget rounds | Defined process dey route findings into funding and scale-up decisions | Dem dey track decisions against findings and dem dey explain discrepancies | Findings dey feed shared, cross-organizational evidence base (see Topik 2.6 — Evidence Synthesis and Wetin Dey Work) |

## Checklist

- [ ] State di counterfactual for each major program evaluation for one plain-language sentence.
- [ ] Confirm how participants take come to be for di treatment group, and assess whether dat process fit itself explain di outcome difference.
- [ ] Choose di evaluation method (randomized evaluation, difference-in-differences, regression discontinuity design, instrumental variables, or natural experiment) to match di actual assignment rule, before delivery begin wherever possible.
- [ ] Calculate di statistical power wey dem need to detect di smallest effect size wey go justify di program cost.
- [ ] Pre-register outcome measures and di analysis plan before dem see di results.
- [ ] Report di comparability of treatment and comparison groups alongside di headline effect.
- [ ] Commission or review di evaluation through function wey independent of di delivery team.
- [ ] Separate statistical significance from fiscal and practical significance for every report to decision-makers.
- [ ] Budget for evaluation as fixed share of program cost for di design stage.
- [ ] Publish null and negative findings with di same visibility wey dem give to positive ones.
- [ ] Check whether dem dey extrapolate positive local estimate (from regression discontinuity design or instrumental variables) beyond di population wey e actually cover.
- [ ] Route completed evaluations into di wider evidence base wey your sector maintain, no be only your own archive.

## Key sources

Di methodological core of dis topik draw on di applied-econometrics tradition wey dem associate with Joshua D. Angrist and Jörn-Steffen Pischke, and on di potential-outcomes framework wey Donald Rubin formalize. Di randomized-evaluation movement for public policy and development economics, wey dem associate with di Abdul Latif Jameel Poverty Action Lab (J-PAL) and im academic network, supply much of di applied practice wey dem reference for di sector lenses. Government evaluation standards draw on di UK Treasury Magenta Book guidance, and evidence-synthesis practice draw on di Campbell Collaboration standards for systematic review for social policy (see Topik 2.6 — Evidence Synthesis and Wetin Dey Work).

## References

1. Causal inference — Wikipedia — https://en.wikipedia.org/wiki/Causal_inference
2. Randomized controlled trial — Wikipedia — https://en.wikipedia.org/wiki/Randomized_controlled_trial
3. Difference in differences — Wikipedia — https://en.wikipedia.org/wiki/Difference_in_differences
4. Regression discontinuity design — Wikipedia — https://en.wikipedia.org/wiki/Regression_discontinuity_design
5. Instrumental variables estimation — Wikipedia — https://en.wikipedia.org/wiki/Instrumental_variables_estimation
6. Natural experiment — Wikipedia — https://en.wikipedia.org/wiki/Natural_experiment
7. Correlation does not imply causation — Wikipedia — https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation
8. Confounding — Wikipedia — https://en.wikipedia.org/wiki/Confounding
9. Selection bias — Wikipedia — https://en.wikipedia.org/wiki/Selection_bias
10. Rubin causal model — Wikipedia — https://en.wikipedia.org/wiki/Rubin_causal_model
11. Hawthorne effect — Wikipedia — https://en.wikipedia.org/wiki/Hawthorne_effect
12. Power (statistics) — Wikipedia — https://en.wikipedia.org/wiki/Power_(statistics)
13. J-PAL (Abdul Latif Jameel Poverty Action Lab) — Massachusetts Institute of Technology — https://www.povertyactionlab.org/
14. Impact Evaluation in Practice — Paul J. Gertler, Sebastian Martinez, Patrick Premand, Laura B. Rawlings, and Christel M. J. Vermeersch, World Bank — https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice
15. Mostly Harmless Econometrics: An Empiricist's Companion — Joshua D. Angrist and Jörn-Steffen Pischke, Princeton University Press — https://press.princeton.edu/books/paperback/9780691120355/mostly-harmless-econometrics
16. The Magenta Book — HM Treasury — https://www.gov.uk/government/publications/the-magenta-book
17. Campbell Collaboration — Campbell Collaboration — https://www.campbellcollaboration.org/
18. What Works Network — UK Cabinet Office — https://www.gov.uk/guidance/what-works-network
