---
title: "Melt Pool Solidification in Metal Additive Manufacturing (L-PBF) — As-Built Microstructure & Residual Stress"
short_title: "Melt Pool Solidification & Microstructure"
excerpt: "Two numbers at the melt pool's trailing edge, thermal gradient and solidification rate, largely set how L-PBF metal freezes. This map traces what freezing and re-heating leave behind: grains, cells, phases and residual stress."
date: 2026-12-21
permalink: /melt-pool-solidification-lpbf-microstructure-residual-stress/
categories: ["Materials & Microstructure"]
tags: [l-pbf]
series: "Melt Pool"
series_order: 3
kumu_url: "https://embed.kumu.io/c38dfbd02760e93b8e2f30714f46ed8b"
toc: true
toc_label: "Contents"
header:
  overlay_image: /assets/images/am_endurance_network_header_light.svg
  og_image: /assets/images/am_endurance_powder_network_wallpaper.svg
---

## Introduction
------

Print 316L stainless steel by L-PBF and its as-built yield strength can be two to three times that of conventional, coarse-grained 316L. Print Ti-6Al-4V and it typically comes out martensitic, with properties that depend on the build direction. Print a high-strength aluminium alloy such as 7075 from standard powder and it cracks badly; making it printable took a change to the powder, not just to the parameters. The nominal chemistry is the same as in the conventional alloy. What differs is how the metal froze, and what happened to it afterwards.

For a given alloy, how the metal freezes is decided by two quantities at the trailing edge of the melt pool: the thermal gradient G, how steeply temperature falls at the freezing front, and the solidification rate R, how fast that front moves. Both are extreme in L-PBF. The gradient is of the order of 10⁶–10⁷ K/m, roughly 1–10 °C for every micrometre, and the metal cools through its freezing range at roughly 10⁵–10⁶ K/s, thousands to millions of times faster than a casting. Their ratio, G/R, sets the shape of the freezing front; their product, G × R, sets how fine the resulting structure is.

Freezing is only the start. Every point is then remelted or re-heated many times by the tracks and layers that follow, which can temper, age or precipitate phases during the build, and the steep, restrained heating and cooling lock in residual stress that can reach the yield strength of the material.

## Scope
------

This map focuses specifically on:

* How the cooling melt pool becomes the as-built microstructure and residual stress — solidification conditions, nucleation and growth, grains and texture, sub-grain structure, thermal cycling, and residual-stress genesis
* Laser Powder Bed Fusion (L-PBF) only — electron-beam powder bed fusion, with its different thermal history, is left to a future edition
* Solidification physics that applies across alloys, with the departures of steels, titanium, nickel and aluminium alloys collected in one branch, and alloy-specific numbers stated with the alloy and conditions they come from

The map starts where the melt pool begins to freeze. The stable pool and how it becomes unstable are the subjects of the first two maps in this sub-series, [**Melt Pool in Metal Additive Manufacturing (L-PBF) — Formation & Dynamics**]({{ site.baseurl }}{% post_url 2026-09-29-melt-pool-lpbf-formation-dynamics %}) and [**Melt Pool Instability in Metal Additive Manufacturing (L-PBF) — Ejecta & Defect Genesis**]({{ site.baseurl }}{% post_url 2026-11-09-melt-pool-instability-lpbf-ejecta-and-defect-genesis %}). The map ends at the as-built state; heat treatment after the build is outside its scope. For stainless steels specifically, the as-built state is covered in more depth in [**As-Built Microstructural State of Stainless Steel in Metal Additive Manufacturing (L-PBF & EB-PBF)**]({{ site.baseurl }}{% post_url 2026-08-10-as-built-microstructural-state-stainless-steel %}).

> This is a live project — built to the best of my current knowledge and intended to evolve. There may be inaccuracies, and there is always room for improvement.

## Objectives
------

The objective of this project is to give an engineer a working model of how process conditions become as-built microstructure and residual stress, so that the effect of a change in parameters, preheat, scan strategy or alloy can be reasoned through before it is tried. The map traces the chain from solidification conditions → front shape and grain selection → grains, cells and phases → in-build re-heating and residual stress, and connects:

* Each concept and mechanism — what it is, how it works, why it matters in L-PBF, and where its limits are — written as a guide rather than a literature review, with numbers for scale and an everyday comparison where one helps
* The general physics to the alloy in front of you — martensite in Ti-6Al-4V, segregation and hot cracking in nickel superalloys, the silicon network and Mg₂Si precipitation in AlSi10Mg, and cell and dislocation networks in stainless steels
* Each claim to the literature — the sources the map is built on are listed at the end of this article

## Explore the Interactive Map
------
<p style="text-align:left;">
  <a href="https://embed.kumu.io/c38dfbd02760e93b8e2f30714f46ed8b"
     target="_blank"
     class="btn">
     🔍 Open Fullscreen Interactive Map
  </a>
</p>

<iframe
    class="kumu-embed"
    src="https://embed.kumu.io/c38dfbd02760e93b8e2f30714f46ed8b"
    width="100%"
    height="600"
    style="border:0"
    title="Melt Pool Solidification & Microstructure — interactive map">
</iframe>

## Executive Summary
------

The map organises 45 elements — 7 branches comprising 37 individual nodes — around a single root, connected through 106 relationships. Beyond the 44 that form the hierarchy, 62 link nodes to each other, and 36 of those cut across branches. Every node is typed by its role (Mechanism, Concept or Alloy Family) and grouped by its branch, so the difference between a physical process and the structure it produces is visible at a glance:

* __Solidification Conditions:__ The thermal gradient G and the solidification rate R (R = V cos θ, near zero along the bottom and sides of the pool and close to the scan speed at its rear, on the centreline); G/R, which sets the shape of the freezing front; G × R, the cooling rate, which sets how fine it is; the solidification map that reads structure off G and R; and constitutional supercooling, the reason most alloys freeze as cells rather than with a flat front (Ti-6Al-4V, which develops little of it, is the classic exception).
* __Nucleation & Growth:__ Epitaxial growth on the partly remelted grains below the pool, competitive growth that favours grains aligned with the heat flow, heterogeneous nucleation as the competitor to epitaxy, and the four front morphologies: planar, cellular, columnar dendritic and equiaxed dendritic.
* __Grain Morphology & Texture:__ Columnar grains as the L-PBF default, grain growth across many layers, equiaxed grains, crystallographic texture, and anisotropy as the engineering consequence. The columnar-to-equiaxed transition, the main lever for reducing anisotropy, is presented with the Gⁿ/R framework as a guide to direction rather than a prediction, because its criteria under L-PBF conditions are not settled.
* __Sub-Grain Structure & Segregation:__ The sub-micrometre cells inside each grain and their spacing, microsegregation to the cell walls, solute trapping, metastable phases such as martensite in Ti-6Al-4V and retained austenite in 17-4PH, the dislocation cell structure a few hundred nanometres across that wrought, annealed metal does not have, and the change in composition when volatile elements evaporate.
* __Thermal Cycling & Intrinsic Heat Treatment:__ Remelting of prior layers, the layer-banding (fish-scale) pattern that outlines the melt pools in etched cross-sections, intrinsic heat treatment, and the precipitation and transformation it can cause during the build, with the caveat that much of the evidence for strong in-build precipitation comes from directed energy deposition.
* __Residual Stress Genesis:__ The temperature-gradient mechanism, acting during heating, and the cool-down mechanism, acting during cooling; the stress profile they leave, with tension at the top while the part is attached and tension at both surfaces around a compressive core once it is cut free; scan strategy and preheat as the in-process levers; distortion and delamination; and solidification and liquation cracking.
* __Alloy-Family Departures:__ One node each for steels, titanium, nickel and aluminium alloys, summarising how each family departs from the general physics, so that the rest of the map can stay general.

This is the third of three maps in the AM Endurance Melt Pool sub-series. The first covers the stable pool and the second how it becomes unstable and creates defects; this one covers what the pool leaves behind when it freezes.

## References
------

<details>
<summary style="cursor: pointer;">Show the 15 sources this map is built on</summary>
<ol style="font-size: 0.8em; line-height: 1.5;">
  <li>Bertsch, K. M., Meric de Bellefon, G., Kuehl, B., &amp; Thoma, D. J. (2020). Origin of dislocation structures in an additively manufactured austenitic stainless steel 316L. <em>Acta Materialia, 199</em>, 19–33. <a href="https://doi.org/10.1016/j.actamat.2020.07.063">https://doi.org/10.1016/j.actamat.2020.07.063</a></li>
  <li>Collins, P. C., Brice, D. A., Samimi, P., Ghamarian, I., &amp; Fraser, H. L. (2016). Microstructural control of additively manufactured metallic materials. <em>Annual Review of Materials Research, 46</em>, 63–91. <a href="https://doi.org/10.1146/annurev-matsci-070115-031816">https://doi.org/10.1146/annurev-matsci-070115-031816</a></li>
  <li>DebRoy, T., Wei, H. L., Zuback, J. S., Mukherjee, T., Elmer, J. W., Milewski, J. O., Beese, A. M., Wilson-Heid, A., De, A., &amp; Zhang, W. (2018). Additive manufacturing of metallic components – Process, structure and properties. <em>Progress in Materials Science, 92</em>, 112–224. <a href="https://doi.org/10.1016/j.pmatsci.2017.10.001">https://doi.org/10.1016/j.pmatsci.2017.10.001</a></li>
  <li>Facchini, L., Vicente, N., Jr., Lonardelli, I., Magalini, E., Robotti, P., &amp; Molinari, A. (2010). Metastable austenite in 17-4 precipitation-hardening stainless steel produced by selective laser melting. <em>Advanced Engineering Materials, 12</em>(3), 184–188. <a href="https://doi.org/10.1002/adem.200900259">https://doi.org/10.1002/adem.200900259</a></li>
  <li>Gäumann, M., Bezençon, C., Canalis, P., &amp; Kurz, W. (2001). Single-crystal laser deposition of superalloys: Processing–microstructure maps. <em>Acta Materialia, 49</em>(6), 1051–1062. <a href="https://doi.org/10.1016/S1359-6454(00)00367-0">https://doi.org/10.1016/S1359-6454(00)00367-0</a></li>
  <li>Kok, Y., Tan, X. P., Wang, P., Nai, M. L. S., Loh, N. H., Liu, E., &amp; Tor, S. B. (2018). Anisotropy and heterogeneity of microstructure and mechanical properties in metal additive manufacturing: A critical review. <em>Materials &amp; Design, 139</em>, 565–586. <a href="https://doi.org/10.1016/j.matdes.2017.11.021">https://doi.org/10.1016/j.matdes.2017.11.021</a></li>
  <li>Liu, L., Ding, Q., Zhong, Y., Zou, J., Wu, J., Chiu, Y.-L., Li, J., Zhang, Z., Yu, Q., &amp; Shen, Z. (2018). Dislocation network in additive manufactured steel breaks strength–ductility trade-off. <em>Materials Today, 21</em>(4), 354–361. <a href="https://doi.org/10.1016/j.mattod.2017.11.004">https://doi.org/10.1016/j.mattod.2017.11.004</a></li>
  <li>Martin, J. H., Yahata, B. D., Hundley, J. M., Mayer, J. A., Schaedler, T. A., &amp; Pollock, T. M. (2017). 3D printing of high-strength aluminium alloys. <em>Nature, 549</em>(7672), 365–369. <a href="https://doi.org/10.1038/nature23894">https://doi.org/10.1038/nature23894</a></li>
  <li>Mercelis, P., &amp; Kruth, J.-P. (2006). Residual stresses in selective laser sintering and selective laser melting. <em>Rapid Prototyping Journal, 12</em>(5), 254–265. <a href="https://doi.org/10.1108/13552540610707013">https://doi.org/10.1108/13552540610707013</a></li>
  <li>Simonelli, M., Tse, Y. Y., &amp; Tuck, C. (2014). On the texture formation of selective laser melted Ti-6Al-4V. <em>Metallurgical and Materials Transactions A, 45</em>(6), 2863–2872. <a href="https://doi.org/10.1007/s11661-014-2218-0">https://doi.org/10.1007/s11661-014-2218-0</a></li>
  <li>Thijs, L., Verhaeghe, F., Craeghs, T., Van Humbeeck, J., &amp; Kruth, J.-P. (2010). A study of the microstructural evolution during selective laser melting of Ti–6Al–4V. <em>Acta Materialia, 58</em>(9), 3303–3312. <a href="https://doi.org/10.1016/j.actamat.2010.02.004">https://doi.org/10.1016/j.actamat.2010.02.004</a></li>
  <li>Tiller, W. A., Jackson, K. A., Rutter, J. W., &amp; Chalmers, B. (1953). The redistribution of solute atoms during the solidification of metals. <em>Acta Metallurgica, 1</em>(4), 428–437. <a href="https://doi.org/10.1016/0001-6160(53)90126-6">https://doi.org/10.1016/0001-6160(53)90126-6</a></li>
  <li>Tourret, D., Klemm-Toole, J., Eres Castellanos, A., Rodgers, B., Becker, G., Saville, A., Ellyson, B., Johnson, C., Milligan, B., Copley, J., Ochoa, R., Polonsky, A., Pusch, K., Haines, M. P., Fezzaa, K., Sun, T., Clarke, K., Babu, S., Pollock, T., . . . Clarke, A. (2023). Morphological stability of solid-liquid interfaces under additive manufacturing conditions. <em>Acta Materialia, 250</em>, Article 118858. <a href="https://doi.org/10.1016/j.actamat.2023.118858">https://doi.org/10.1016/j.actamat.2023.118858</a></li>
  <li>Wang, Y. M., Voisin, T., McKeown, J. T., Ye, J., Calta, N. P., Li, Z., Zeng, Z., Zhang, Y., Chen, W., Roehling, T. T., Ott, R. T., Santala, M. K., Depond, P. J., Matthews, M. J., Hamza, A. V., &amp; Zhu, T. (2018). Additively manufactured hierarchical stainless steels with high strength and ductility. <em>Nature Materials, 17</em>(1), 63–71. <a href="https://doi.org/10.1038/nmat5021">https://doi.org/10.1038/nmat5021</a></li>
  <li>Wu, A. S., Brown, D. W., Kumar, M., Gallegos, G. F., &amp; King, W. E. (2014). An experimental investigation into additive manufacturing-induced residual stresses in 316L stainless steel. <em>Metallurgical and Materials Transactions A, 45</em>(13), 6260–6270. <a href="https://doi.org/10.1007/s11661-014-2549-x">https://doi.org/10.1007/s11661-014-2549-x</a></li>
</ol>
</details>
