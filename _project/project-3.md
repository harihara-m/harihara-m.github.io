---
title: "Deep learning for complex fluids"
collection: project
type: "Project"
permalink: /project/project-3
date: 2025-06-01
featured: 1
kicker: "PhD research, University of Notre Dame"
summary: "Structure-preserving neural network solvers for the partial differential equations of complex fluids. They are based on the Energetic Variational Approach (EnVarA), so the free energy of the computed solution decreases as it does in the physical system."
teaser: /images/projects/vnlm-card.webp
social_image: /images/projects/vnlm-social.jpg
teaser_color: "#430155"
teaser_alt: "Computed densities at t = 0, 0.1 and 1: one Gaussian splits into eight Gaussians on a ring, another becomes two interleaved crescents."
links:
  - label: Talk at JMM, January 2027
    url: /talks/2027-01-joint-mathematics-meetings/
facts:
  - label: Role
    value: Graduate Research Assistant
  - label: Advisor
    value: "[Dr. Zhiliang Xu](https://acms.nd.edu/people/zhiliang-xu/)"
  - label: Where
    value: ACMS Department, University of Notre Dame
  - label: When
    value: June 2025–present
  - label: Tools
    value: PyTorch
  - label: Status
    value: Manuscript in preparation
---

{% include transport-viewer.html caption="Three simulations of the Fokker-Planck equation. Each density starts as a single Gaussian and changes shape over time. Drag the slider to change the time. Each panel has its own color scale." %}

This is my main doctoral research. The equations of complex fluids come with an energy law, which says how the free energy of the system is dissipated over time. I develop neural network solvers that are built from this law, so that the computed solution keeps the structure of the physical one.

The paper is in preparation. I will add more here once it is on arXiv.
