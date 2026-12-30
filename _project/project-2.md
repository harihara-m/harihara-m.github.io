---
title: "Asymptotic preserving scheme for the Euler system"
collection: project
type: "Project"
permalink: /project/project-2
date: 2024-01-15
featured: 4
kicker: "MSc thesis, IISER Thiruvananthapuram"
summary: "A semi-implicit finite volume scheme for flows that cannot be compressed past a maximal density. It keeps the density positive, is energy stable, and stays valid in the limit where compressible and incompressible flow coexist. Published in Applied Mathematics and Computation."
teaser: /images/projects/euler-card.webp
social_image: /images/projects/euler-social.jpg
teaser_color: "#fddcc7"
teaser_alt: "Density after two dense blocks collide: a congested region in dark red spreads up and down, with momentum arrows on top."
links:
  - label: Read the article
    url: https://doi.org/10.1016/j.amc.2025.129306
  - label: arXiv preprint
    url: https://arxiv.org/abs/2406.14168
facts:
  - label: Role
    value: Master's student
  - label: Advisor
    value: "[Dr. K. R. Arun](https://www.iisertvm.ac.in/faculty/arun)"
  - label: Where
    value: School of Mathematics, IISER Thiruvananthapuram, India
  - label: When
    value: January–May 2024
  - label: With
    value: "K.&nbsp;R.&nbsp;Arun and A.&nbsp;Krishnamurthy"
  - label: Published in
    value: "*Applied Mathematics and Computation* 495, 2025"
---

<figure class="fig">
  <div class="fig__stage">
    <div class="panels">
      <div class="panel"><span class="panel__title">t = 0</span><img src="/images/projects/euler/collision-t0.webp" width="640" height="596" alt="Two dense square blocks with arrows pointing towards each other."></div>
      <div class="panel"><span class="panel__title">t = 0.05</span><img src="/images/projects/euler/collision-t005.webp" width="640" height="596" alt="The blocks have met and a congested region forms between them."></div>
      <div class="panel"><span class="panel__title">t = 0.1</span><img src="/images/projects/euler/collision-t01.webp" width="640" height="596" alt="The congested region has grown and low-density regions open behind the blocks."></div>
      <div class="panel"><span class="panel__title">t = 0.2</span><img src="/images/projects/euler/collision-t02.webp" width="640" height="596" alt="The congested fluid leaves upwards and downwards in two rounded lobes."></div>
    </div>
    <div class="scale"><div class="scale__bar scale__bar--rdbu"></div><div class="scale__ends"><span>Density 0</span><span>1 (congested)</span></div></div>
  </div>
  <figcaption>Density with momentum vectors. Two blocks of density 0.8 move towards each other through fluid of density 0.6, with ε = 10<sup>−4</sup> on a 200 × 200 mesh. They form a congested region, and the fluid leaves in two opposite directions.</figcaption>
</figure>

Traffic, crowds and some two-phase flows cannot be compressed past a maximal density. One model is the isentropic Euler system with a congestion pressure that blows up as the density approaches one:

$$
p_\varepsilon(\rho) = \varepsilon \left( \frac{\rho}{1 - \rho} \right)^{\gamma}, \qquad 1 < \gamma \le 3 .
$$

When $$\varepsilon$$ tends to zero, the flow splits into free regions without pressure and congested regions where it is incompressible. The boundary between them is not known in advance.

## Scheme

We designed a semi-implicit finite volume scheme on a staggered grid. The convective fluxes of mass and momentum use a shifted velocity, proportional to the stiff pressure gradient. This shift is what gives energy stability and a positive density. The computed density also stays strictly below one, as the model requires.

The scheme is asymptotic preserving. As $$\varepsilon$$ tends to zero it becomes a consistent scheme for the limit equations, and its stability condition does not depend on $$\varepsilon$$.

## Results

### Collision of two clouds

A small cloud moves to the right into a larger one at rest. The fluid becomes congested where they meet, and a corridor without mass opens behind the small cloud. As the corridor grows, the fluid is congested along its edge.

<figure class="fig">
  <div class="fig__stage">
    <div class="panels">
      <div class="panel"><span class="panel__title">t = 0</span><img src="/images/projects/euler/clouds-t0.webp" width="600" height="600" loading="lazy" alt="A small light disk to the left of a large light disk, on a darker background."></div>
      <div class="panel"><span class="panel__title">t = 2</span><img src="/images/projects/euler/clouds-t2.webp" width="600" height="600" loading="lazy" alt="The small disk has reached the large one. A dark congested front forms ahead of a white region without mass."></div>
      <div class="panel"><span class="panel__title">t = 5</span><img src="/images/projects/euler/clouds-t5.webp" width="600" height="600" loading="lazy" alt="The white corridor extends into the large disk, with a dark congested rim around it."></div>
      <div class="panel"><span class="panel__title">t = 12</span><img src="/images/projects/euler/clouds-t12.webp" width="600" height="600" loading="lazy" alt="The corridor reaches past the center of the large disk. Its rim is still congested."></div>
    </div>
    <div class="scale"><div class="scale__bar scale__bar--pink"></div><div class="scale__ends"><span>Density 0</span><span>1 (congested)</span></div></div>
  </div>
  <figcaption>Density for ε = 10<sup>−6</sup> on a 200 × 200 mesh. Both clouds start with density 0.2 in a background of density 0.8.</figcaption>
</figure>

### Comparison with an explicit scheme

In my thesis I compared the scheme with an explicit Rusanov scheme. In the congested region, where the density is close to its maximum, the momentum of the explicit scheme oscillates. Ours stays flat.

<figure class="fig">
  <div class="fig__plate fig__pair">
    <img src="/images/projects/euler/rusanov-density.webp" width="1242" height="927" loading="lazy" alt="Density against position. Both schemes agree, with a congested plateau close to one between x = 0.5 and x = 0.8.">
    <img src="/images/projects/euler/rusanov-momentum.webp" width="1242" height="927" loading="lazy" alt="Momentum against position. Between x = 0.5 and x = 0.8 the markers of the explicit scheme scatter around the flat line of our scheme.">
  </div>
  <figcaption>Density ϱ and momentum q at t = 0.079 for ε = 10<sup>−4</sup> on 200 cells. Red markers (e_rus): explicit Rusanov scheme. Blue dashed line (v_stab): our scheme.</figcaption>
</figure>
