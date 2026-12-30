---
title: "Physics-informed training for TokaMind"
collection: project
type: "Project"
permalink: /project/tokamind
date: 2026-06-01
featured: 2
kicker: "Internship, IBM Research Ireland"
summary: "Grad-Shafranov losses for a multi-modal transformer that models tokamak plasmas. They cut operator-space flux error by 46 to 52% on six fusion tasks. The usual signal-space error rose by 4 to 18%."
teaser: /images/projects/tokamind-card.webp
social_image: /images/projects/tokamind-social.jpg
teaser_alt: "Grad-Shafranov operator applied to a predicted magnetic flux: spiky for the data-only model, smooth for the physics-informed model."
links:
  - label: Read the paper
    url: https://openreview.net/forum?id=balvJba99q
  - label: Code on GitHub
    url: https://github.com/UKAEA-IBM-STFC-Fusion-FMs/tokamind/tree/dev/grad_shafranov
facts:
  - label: Role
    value: Summer Research Intern, Plasma Fusion team
  - label: Mentors
    value: "A.&nbsp;Pascale, T.&nbsp;Boschi and R.&nbsp;H.&nbsp;Ordonez-Hurtado"
  - label: Where
    value: IBM Research Ireland, Dublin
  - label: When
    value: Summer 2026
  - label: Tools
    value: PyTorch, NVIDIA A100 GPU cluster
  - label: Support
    value: IBM Ireland Graduate Fellowship
---

TokaMind is a multi-modal transformer foundation model for tokamak plasma dynamics. It learns from data alone, so nothing in its training objective makes the predicted magnetic flux and current density satisfy the equation that links them. For a plasma in equilibrium, that is the Grad-Shafranov equation. We added it to the training loss.

<figure class="fig">
  <div class="fig__plate"><img src="/images/projects/tokamind/architecture.svg" width="1104" height="208" alt="Diagram of the training loop: input, multi-modal encoder, transformer, multi-task decoder, output. A data loss and a new physics residual loss are combined into the loss score that is propagated back."></div>
  <figcaption>TokaMind’s core architecture with the proposed extension. Figure 1 of the workshop paper.</figcaption>
</figure>

## Strong and weak form

The strong form penalizes the residual of the Grad-Shafranov operator $$\Delta^*\psi$$ at each grid point, which takes second derivatives of the flux $$\psi$$. I derived and implemented the weak form, a Galerkin discretization with piecewise-linear elements that needs only first differences between neighboring grid points:

$$
W\psi = \mu_0 J_\phi,
$$

$$
(W\psi)_{ij} = \sum_{(i',j')} \frac{1}{R_e}\, \frac{\psi_{ij} - \psi_{i'j'}}{d^2} .
$$

The operator $$W$$ is symmetric positive semidefinite. In weight scans over four formulations of the loss, the weak-form residual stayed stable at every weight, while a variational energy loss became unbounded below at large weights.

## What the loss changes

To see the effect of the new loss, we overfitted the model to a single plasma shot, once for each training objective. The predicted flux ends up close to the reference in all three runs. The difference shows once the operator is applied. With the data loss alone the result stays jagged, and with either physics loss it moves close to the smooth peak of the reference.

{% capture caption %}The Grad-Shafranov operator applied to the predicted flux and to the EFIT reference, over ten epochs of training. Each frame shows another training sample, so the references differ. These three runs are a demonstration and are separate from the benchmark results below. The full animations also show the flux, the current and the right-hand side of the equation: <a href="/images/projects/tokamind/animation-data-only.mp4">data only</a>, <a href="/images/projects/tokamind/animation-strong-form.mp4">strong form</a> and <a href="/images/projects/tokamind/animation-weak-form.mp4">weak form</a>.{% endcapture %}
{% include training-viewer.html caption=caption %}

## Evaluation

I designed physics-aware metrics to go with the usual signal error: consistency between predicted flux and current, flux error in the space of the operator, and roughness. They use an independent finite-difference operator, so no model is graded on the discretization it was trained on.

## Results

We trained the model from random initialization on six reconstruction and forecasting tasks from the TokaMark benchmark, which uses data from the MAST tokamak. The loss put a weight of 0.1 on the physics term.

<div class="table-scroll" tabindex="0" role="region" aria-label="Test error by training objective">
<table class="data-table">
  <caption>Test error by training objective. Lower is better.</caption>
  <thead>
    <tr><td></td><th scope="colgroup" colspan="3">Operator-space flux error</th><th scope="colgroup" colspan="3" class="is-group">Signal-space flux error (NRMSE)</th></tr>
    <tr><th scope="col">Task</th><th scope="col">Data only</th><th scope="col">Strong form</th><th scope="col">Weak form</th><th scope="col" class="is-group">Data only</th><th scope="col">Strong form</th><th scope="col">Weak form</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">1-3, reconstruction</th><td>0.3452</td><td>0.1816</td><td>0.1670</td><td class="is-group">0.1581</td><td>0.1641</td><td>0.1671</td></tr>
    <tr><th scope="row">1-4, reconstruction</th><td>0.3310</td><td>0.1746</td><td>0.1662</td><td class="is-group">0.0929</td><td>0.1045</td><td>0.1099</td></tr>
    <tr><th scope="row">1-5, reconstruction</th><td>0.3303</td><td>0.1756</td><td>0.1667</td><td class="is-group">0.0978</td><td>0.1090</td><td>0.1142</td></tr>
    <tr><th scope="row">2-3, forecasting</th><td>0.3380</td><td>0.1830</td><td>0.1644</td><td class="is-group">0.1289</td><td>0.1364</td><td>0.1419</td></tr>
    <tr><th scope="row">2-4, forecasting</th><td>0.3319</td><td>0.1793</td><td>0.1702</td><td class="is-group">0.1195</td><td>0.1252</td><td>0.1296</td></tr>
    <tr><th scope="row">2-5, forecasting</th><td>0.3341</td><td>0.1789</td><td>0.1698</td><td class="is-group">0.1201</td><td>0.1283</td><td>0.1333</td></tr>
  </tbody>
</table>
</div>

The physics-informed losses cut the operator-space flux error by 46 to 52%. On the four tasks that also predict current, the mismatch between flux and current fell by 47 to 51%. The price is a signal-space flux error that is 4 to 18% higher. Each configuration was run with a single random seed.
