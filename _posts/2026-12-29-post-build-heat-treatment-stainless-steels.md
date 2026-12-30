---
title: "Post-Build Heat Treatment of Stainless Steels in Metal Additive Manufacturing (L-PBF & EB-PBF)"
short_title: "Stainless Steel Heat Treatment"
excerpt: "Wrought heat-treatment schedules assume a wrought starting point, which a printed stainless steel part does not have. This map links each as-built condition to the route that addresses it and the properties that result."
date: 2026-12-29
permalink: /post-build-heat-treatment-stainless-steels/
categories: ["Post-Processing"]
tags: [l-pbf, eb-pbf, stainless-steel]
series: "Post-Build Heat Treatment"
series_order: 1
map_url: "/portolan/?map=stainless-steel-heat-treatment"
toc: true
toc_label: "Contents"
header:
  overlay_image: /assets/images/am_endurance_network_header_light.svg
  og_image: /assets/images/am_endurance_powder_network_wallpaper.svg
---

## Introduction
------

Put a printed 316L part through the same furnace cycle as a wrought one and the result can surprise you. In one set of one-hour anneals, L-PBF 316L kept its as-built grains up to about 800–1000 °C, and new grains appeared only at about 1100 °C; heavily cold-rolled 316L recrystallizes near 800 °C. In another study, treatment at 1100–1200 °C cut its pitting potential in chloride solution by almost 300 mV. And even after solution treatment, 17-4PH built from nitrogen-atomized powder met the H900 hardness requirement only when it was aged near 680 °C, not at the standard 482 °C.

The schedules themselves are sound. They were developed for wrought metal: recrystallized, chemically uniform and close to equilibrium. A powder bed fusion part starts somewhere else, with sub-micrometre solidification cells, dense dislocations, locked-in residual stress, long columnar grains, fine oxide particles instead of sulfides, and a phase balance far from equilibrium. The same cycle can therefore do more than expected, less, or harm.

So the first question is what the part is like as built, and the second is what it has to do in service. This map is organized around those two questions.

## Scope
------

This map focuses specifically on:

* Post-build heat treatment: any furnace or hot isostatic pressing (HIP) cycle applied after printing is finished, as distinct from the reheating a part receives while it is being built
* Three stainless steel families, shown on the map by tag: austenitic (316L, 304L), precipitation-hardening (17-4PH, 15-5PH) and duplex (2205, 2507)
* Laser Powder Bed Fusion (L-PBF) and Electron Beam Powder Bed Fusion (EB-PBF)

Carbon, low-alloy, tool and maraging steels are outside this map. Titanium, aluminum and nickel alloys each get a map of their own later in this series. The map covers only the as-built conditions that drive the choice of heat treatment. The as-built state itself is covered in [**As-Built Microstructural State of Stainless Steel in Metal Additive Manufacturing (L-PBF & EB-PBF)**]({{ site.baseurl }}{% post_url 2026-08-10-as-built-microstructural-state-stainless-steel %}), and how the melt pool produces it in [**Melt Pool Solidification in Metal Additive Manufacturing (L-PBF) — As-Built Microstructure & Residual Stress**]({{ site.baseurl }}{% post_url 2026-12-21-melt-pool-solidification-lpbf-microstructure-residual-stress %}).

The evidence is uneven. Most of it is for L-PBF 316L and 17-4PH. The duplex content rests on two L-PBF studies, EB-PBF data are sparse, and none of the map's sources covers printed 15-5PH, which is treated by analogy with 17-4PH.

> This is a live project — built to the best of my current knowledge and intended to evolve. There may be inaccuracies, and there is always room for improvement.

## Objectives
------

The objective of this project is to help an engineer choose a heat treatment for a printed stainless steel part, and know what to check afterwards. The map traces one chain, as-built condition → heat treatment route → resulting property, and connects:

* Each as-built condition to the route that addresses it, or that has to take care not to spoil it
* Each route to what it does inside the metal, the conventional temperature window, where printed parts depart from it, and the shop-floor practice that decides whether it works
* Each route to the properties it improves and the ones it can cost
* The standards to the routes they govern

## Explore the Interactive Map
------

The map reads from left to right. Click an element to read it and see what it connects to. The small numbered circles above a label show which families it applies to. Click a circle, or its entry in the legend, to highlight every element in that family.

<p style="text-align:left;">
  <a href="/portolan/?map=stainless-steel-heat-treatment"
     target="_blank"
     class="btn">
     🔍 Open Fullscreen Interactive Map
  </a>
</p>

<iframe
    class="kumu-embed"
    src="/portolan/?map=stainless-steel-heat-treatment&amp;theme=light"
    width="100%"
    height="600"
    style="border:0"
    allow="fullscreen"
    title="Stainless Steel Heat Treatment — interactive map">
</iframe>

## Executive Summary
------

The map organizes 21 elements, connected through 28 relationships: a root, six as-built conditions, four heat treatment routes, five resulting properties and five standards.

* __As-Built Conditions:__ Residual stress, the cellular sub-structure, columnar grains and texture, the non-equilibrium phase balance, internal porosity and nano-oxide inclusions. Some are there to be corrected and some to be protected. As-built L-PBF 316L contains essentially no manganese sulfide (MnS), the classic starting point for chloride pits, and a cycle above about 1000 °C can put that advantage at risk.
* __Heat Treatment Routes:__ Stress relief trades stress removed against as-built strength kept: in one L-PBF 316L block, 2 h at 650 °C removed about two-thirds of the residual stress. Solution annealing does a different job in each family. Aging depends on how much austenite the build retained: one 17-4PH build with 36% austenite yielded at 945 MPa after direct H900 aging, against 1352 MPa when it was solution treated first. HIP is the only route that closes internal pores, and it is always also a high-temperature anneal.
* __Resulting Properties:__ Distortion, strength and ductility, fatigue, pitting, and stress corrosion cracking. They often pull in opposite directions: the cycle that best restores stress-corrosion resistance in 316L can lower its pitting resistance. Heat treatment also has limits. In one L-PBF 316L study, machining raised the fatigue limit from about 110 to about 270 MPa, and adding HIP took it to about 320 MPa. Where the evidence is contested, as it is on why pitting resistance drops after high-temperature cycles, the map gives both explanations.
* __Standards & Specifications:__ ASTM F3301, F3530 and F3184, with SAE AMS2759 and AMS2759/3. Among the stainless grades, only 316L has a dedicated additive manufacturing specification. For 17-4PH, 15-5PH and duplex, the wrought heat-treatment specifications are the starting point.

In short, family by family:

| Family | Usual route | Watch for |
|---|---|---|
| **Austenitic** (316L, 304L) | Stress relieve at or below about 650 °C to keep the as-built strength. Solution anneal, or HIP and then solution anneal, when columnar grains, stress corrosion or porosity is the problem. | Lower yield strength after the high-temperature routes; pitting resistance after any cycle above about 1000 °C. |
| **Precipitation-hardening** (17-4PH, 15-5PH) | Measure the retained austenite first. With little of it, solution treat and age, or age directly. With a lot, homogenize near 1150 °C, then solution treat and age. | A shifted aging response; low ductility at peak strength. |
| **Duplex** (2205, 2507) | Solution anneal to restore the ferrite–austenite balance, and cool fast. | Brittle σ phase if cooling from the anneal is slow. |

This is the first of four maps in the AM Endurance Post-Build Heat Treatment series. The next three ask the same questions of titanium, aluminum and nickel alloys, in that order.

## References
------

<details>
<summary style="cursor: pointer;">Show the 19 papers this map is built on</summary>
<ol style="font-size: 0.8em; line-height: 1.5;">
  <li>Bertsch, K. M., Meric de Bellefon, G., Kuehl, B., &amp; Thoma, D. J. (2020). Origin of dislocation structures in an additively manufactured austenitic stainless steel 316L. <em>Acta Materialia, 199</em>, 19–33. <a href="https://doi.org/10.1016/j.actamat.2020.07.063">https://doi.org/10.1016/j.actamat.2020.07.063</a></li>
  <li>Cheruvathur, S., Lass, E. A., &amp; Campbell, C. E. (2016). Additive manufacturing of 17-4 PH stainless steel: Post-processing heat treatment to achieve uniform reproducible microstructure. <em>JOM, 68</em>(3), 930–942. <a href="https://doi.org/10.1007/s11837-015-1754-4">https://doi.org/10.1007/s11837-015-1754-4</a></li>
  <li>Cruz, V., Chao, Q., Birbilis, N., Fabijanic, D., Hodgson, P. D., &amp; Thomas, S. (2020). Electrochemical studies on the effect of residual stress on the corrosion of 316L manufactured by selective laser melting. <em>Corrosion Science, 164</em>, 108314. <a href="https://doi.org/10.1016/j.corsci.2019.108314">https://doi.org/10.1016/j.corsci.2019.108314</a></li>
  <li>Elangeswaran, C., Cutolo, A., Muralidharan, G. K., de Formanoir, C., Berto, F., Vanmeensel, K., &amp; Van Hooreweder, B. (2019). Effect of post-treatments on the fatigue behaviour of 316L stainless steel manufactured by laser powder bed fusion. <em>International Journal of Fatigue, 123</em>, 31–39. <a href="https://doi.org/10.1016/j.ijfatigue.2019.01.013">https://doi.org/10.1016/j.ijfatigue.2019.01.013</a></li>
  <li>Facchini, L., Vicente, N., Jr., Lonardelli, I., Magalini, E., Robotti, P., &amp; Molinari, A. (2010). Metastable austenite in 17-4 precipitation-hardening stainless steel produced by selective laser melting. <em>Advanced Engineering Materials, 12</em>(3), 184–188. <a href="https://doi.org/10.1002/adem.200900259">https://doi.org/10.1002/adem.200900259</a></li>
  <li>Haghdadi, N., Laleh, M., Chen, H., Chen, Z., Ledermueller, C., Liao, X., Ringer, S., &amp; Primig, S. (2021). On the pitting corrosion of 2205 duplex stainless steel produced by laser powder bed fusion additive manufacturing in the as-built and post-processed conditions. <em>Materials &amp; Design, 212</em>, 110260. <a href="https://doi.org/10.1016/j.matdes.2021.110260">https://doi.org/10.1016/j.matdes.2021.110260</a></li>
  <li>Laleh, M., Hughes, A. E., Xu, W., Cizek, P., &amp; Tan, M. Y. (2020). Unanticipated drastic decline in pitting corrosion resistance of additively manufactured 316L stainless steel after high-temperature post-processing. <em>Corrosion Science, 165</em>, 108412. <a href="https://doi.org/10.1016/j.corsci.2019.108412">https://doi.org/10.1016/j.corsci.2019.108412</a></li>
  <li>Laleh, M., Sadeghi, E., Revilla, R. I., Chao, Q., Haghdadi, N., Hughes, A. E., Xu, W., De Graeve, I., Qian, M., Gibson, I., &amp; Tan, M. Y. (2023). Heat treatment for metal additive manufacturing. <em>Progress in Materials Science, 133</em>, 101051. <a href="https://doi.org/10.1016/j.pmatsci.2022.101051">https://doi.org/10.1016/j.pmatsci.2022.101051</a></li>
  <li>LeBrun, T., Nakamoto, T., Horikawa, K., &amp; Kobayashi, H. (2015). Effect of retained austenite on subsequent thermal processing and resultant mechanical properties of selective laser melted 17–4 PH stainless steel. <em>Materials &amp; Design, 81</em>, 44–53. <a href="https://doi.org/10.1016/j.matdes.2015.05.026">https://doi.org/10.1016/j.matdes.2015.05.026</a></li>
  <li>Lou, X., Song, M., Emigh, P. W., Othon, M. A., &amp; Andresen, P. L. (2017). On the stress corrosion crack growth behaviour in high temperature water of 316L stainless steel made by laser powder bed fusion additive manufacturing. <em>Corrosion Science, 128</em>, 140–153. <a href="https://doi.org/10.1016/j.corsci.2017.09.017">https://doi.org/10.1016/j.corsci.2017.09.017</a></li>
  <li>Mercelis, P., &amp; Kruth, J.-P. (2006). Residual stresses in selective laser sintering and selective laser melting. <em>Rapid Prototyping Journal, 12</em>(5), 254–265. <a href="https://doi.org/10.1108/13552540610707013">https://doi.org/10.1108/13552540610707013</a></li>
  <li>Meredith, S. D., Zuback, J. S., Keist, J. S., &amp; Palmer, T. A. (2018). Impact of composition on the heat treatment response of additively manufactured 17–4 PH grade stainless steel. <em>Materials Science and Engineering: A, 738</em>, 44–56. <a href="https://doi.org/10.1016/j.msea.2018.09.066">https://doi.org/10.1016/j.msea.2018.09.066</a></li>
  <li>Pegues, J. W., Roach, M. D., &amp; Shamsaei, N. (2020). Effects of postprocess thermal treatments on static and cyclic deformation behavior of additively manufactured austenitic stainless steel. <em>JOM, 72</em>(3), 1355–1365. <a href="https://doi.org/10.1007/s11837-019-03983-x">https://doi.org/10.1007/s11837-019-03983-x</a></li>
  <li>Riemer, A., Leuders, S., Thöne, M., Richard, H. A., Tröster, T., &amp; Niendorf, T. (2014). On the fatigue crack growth behavior in 316L stainless steel manufactured by selective laser melting. <em>Engineering Fracture Mechanics, 120</em>, 15–25. <a href="https://doi.org/10.1016/j.engfracmech.2014.03.008">https://doi.org/10.1016/j.engfracmech.2014.03.008</a></li>
  <li>Saeidi, K., Alvi, S., Lofaj, F., Petkov, V. I., &amp; Akhtar, F. (2019). Advanced mechanical strength in post heat treated SLM 2507 at room and high temperature promoted by hard/ductile sigma precipitates. <em>Metals, 9</em>(2), 199. <a href="https://doi.org/10.3390/met9020199">https://doi.org/10.3390/met9020199</a></li>
  <li>Voisin, T., Forien, J.-B., Perron, A., Aubry, S., Bertin, N., Samanta, A., Baker, A., &amp; Wang, Y. M. (2021). New insights on cellular structures strengthening mechanisms and thermal stability of an austenitic stainless steel fabricated by laser powder-bed-fusion. <em>Acta Materialia, 203</em>, 116476. <a href="https://doi.org/10.1016/j.actamat.2020.11.018">https://doi.org/10.1016/j.actamat.2020.11.018</a></li>
  <li>Wang, Y. M., Voisin, T., McKeown, J. T., Ye, J., Calta, N. P., Li, Z., Zeng, Z., Zhang, Y., Chen, W., Roehling, T. T., Ott, R. T., Santala, M. K., Depond, P. J., Matthews, M. J., Hamza, A. V., &amp; Zhu, T. (2018). Additively manufactured hierarchical stainless steels with high strength and ductility. <em>Nature Materials, 17</em>(1), 63–71. <a href="https://doi.org/10.1038/nmat5021">https://doi.org/10.1038/nmat5021</a></li>
  <li>Zhong, Y., Liu, L., Wikman, S., Cui, D., &amp; Shen, Z. (2016). Intragranular cellular segregation network structure strengthening 316L stainless steel prepared by selective laser melting. <em>Journal of Nuclear Materials, 470</em>, 170–178. <a href="https://doi.org/10.1016/j.jnucmat.2015.12.034">https://doi.org/10.1016/j.jnucmat.2015.12.034</a></li>
  <li>Zhong, Y., Rännar, L.-E., Liu, L., Koptyug, A., Wikman, S., Olsen, J., Cui, D., &amp; Shen, Z. (2017). Additive manufacturing of 316L stainless steel by electron beam melting for nuclear fusion applications. <em>Journal of Nuclear Materials, 486</em>, 234–245. <a href="https://doi.org/10.1016/j.jnucmat.2016.12.042">https://doi.org/10.1016/j.jnucmat.2016.12.042</a></li>
</ol>
</details>

The five standards are elements on the map, each with its full title and scope.
