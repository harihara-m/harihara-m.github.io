---
title: "Wall shear stress in abdominal aortic aneurysm"
collection: project
type: "Class Project"
permalink: /project/class_project-1
date: 2025-05-30
featured: 3
kicker: "Course project, University of Notre Dame"
summary: "Blood flow simulations in an aneurysm and in a virtually repaired version of the same vessel. I compared four indicators derived from wall shear stress. No single one is enough to locate the regions prone to rupture."
award: "Best Figure Award, Journal of Data and Societal Endeavors"
teaser: /images/projects/aaa-card.webp
social_image: /images/projects/aaa-social.jpg
teaser_alt: "Three renderings of an aorta with an aneurysm, colored by time-averaged wall shear stress, oscillatory shear index and endothelial cell activation potential."
links:
  - label: Read the article
    url: https://sites.nd.edu/dsejournal/research-articles/
  - label: Project report (PDF)
    url: /files/acms60792_CVandUQ.pdf
facts:
  - label: Course
    value: "ACMS 60792, Numerical Hemodynamics and Uncertainty Quantification"
  - label: Instructor
    value: Dr. Daniele E. Schiavazzi
  - label: When
    value: Spring 2025
  - label: Tools
    value: SimVascular, TetGen, finite elements
  - label: Published in
    value: "*Journal of Data and Societal Endeavors*, 2026"
  - label: Award
    value: Best Figure Award
---

<figure class="fig">
  <div class="fig__stage">
    <div class="panels">
      <div class="panel"><span class="panel__title">TAWSS</span><span class="panel__note">Mean stress</span><img src="/images/projects/aaa/tawss.webp" width="628" height="592" alt="Mean stress is low along the aneurysm and high in the branches. On the repaired vessel it is high along most of the aorta."><div class="panel__pair"><span>Aneurysm</span><span>Repaired</span></div><div class="scale"><div class="scale__bar scale__bar--coolwarm"></div><div class="scale__ends"><span>0</span><span>5</span></div></div></div>
      <div class="panel"><span class="panel__title">OSI</span><span class="panel__note">Change of direction</span><img src="/images/projects/aaa/osi.webp" width="628" height="592" alt="The stress changes direction most on the bulge of the aneurysm. On the repaired vessel, high values appear at the top of the aorta, on the side branches and along one leg."><div class="panel__pair"><span>Aneurysm</span><span>Repaired</span></div><div class="scale"><div class="scale__bar scale__bar--coolwarm"></div><div class="scale__ends"><span>0</span><span>0.5</span></div></div></div>
      <div class="panel"><span class="panel__title">ECAP</span><span class="panel__note">Susceptibility to clotting</span><img src="/images/projects/aaa/ecap.webp" width="628" height="592" alt="Activation potential is raised in a patch on the bulge of the aneurysm. On the repaired vessel it is low, and slightly higher along one leg."><div class="panel__pair"><span>Aneurysm</span><span>Repaired</span></div><div class="scale"><div class="scale__bar scale__bar--coolwarm"></div><div class="scale__ends"><span>0</span><span>1</span></div></div></div>
      <div class="panel"><span class="panel__title">RRT</span><span class="panel__note">Residence time</span><img src="/images/projects/aaa/rrt.webp" width="628" height="592" alt="Residence time is low almost everywhere. It is slightly raised on the bulge of the aneurysm and near the end of one leg of the repaired vessel."><div class="panel__pair"><span>Aneurysm</span><span>Repaired</span></div><div class="scale"><div class="scale__bar scale__bar--coolwarm"></div><div class="scale__ends"><span>0</span><span>30</span></div></div></div>
    </div>
  </div>
  <figcaption>Four indicators of wall shear stress on the original vessel and on the repaired one. The color scale is the same for both vessels within each panel.</figcaption>
</figure>

An abdominal aortic aneurysm is usually considered for surgery once its diameter passes 5.5 cm. Some aneurysms rupture below that size, and many larger ones stay stable. Wall shear stress, the friction of blood along the vessel wall, has been proposed as an additional indicator.

## Simulation

I took an aneurysm model from the SimVascular repository and made a virtually repaired version by removing the aneurysm while keeping the inlet and outlets. Blood was modeled as an incompressible Newtonian fluid (density 1.06 g/cm³, viscosity 0.04 dyn·s/cm²). I solved the time-dependent Navier-Stokes equations with finite elements, using lumped-parameter boundary conditions. Both models had the same flow conditions, so the differences come from the geometry.

## Four indicators

The figure at the top of the page shows all four. Time-averaged wall shear stress (TAWSS) is the mean magnitude of the stress over a cardiac cycle. The oscillatory shear index (OSI) measures how much the stress changes direction during the cycle. The other two combine them:

$$
\mathrm{ECAP} = \frac{\mathrm{OSI}}{\mathrm{TAWSS}},
$$

$$
\mathrm{RRT} = \frac{1}{(1 - 2\,\mathrm{OSI})\,\mathrm{TAWSS}} .
$$

The endothelial cell activation potential (ECAP) is high where the stress is both low and oscillating, which favors clotting. The relative residence time (RRT) estimates how long blood stays near the wall.

## Findings

Mean stress is low along the bulge of the aneurysm, where its direction also changes most. After the repair it is high along most of the aorta.

No single indicator is enough to locate the regions prone to rupture. Together they may describe the risk better, which still has to be tested against clinical outcomes. The study uses one vessel model and a Newtonian fluid. More patient-specific models and a non-Newtonian blood model would be needed to generalize the result.
