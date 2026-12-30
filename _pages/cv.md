---
layout: archive
title: "Curriculum vitae"
permalink: /cv/
author_profile: true
classes: archive--wide cv
description: "CV of Harihara Maharna: education, research experience, publications, skills, awards, teaching and talks."
redirect_from:
  - /resume
---

{% include base_path %}

<p class="print-only"><strong>{{ site.author.name }}</strong> &middot; {{ site.author.email }} &middot; {{ site.url | remove: "https://" }}</p>

PhD candidate in Applied and Computational Mathematics at the University of Notre Dame. I work on neural network solvers for partial differential equations, numerical analysis and scientific computing, with applications in complex fluids, fusion plasmas and blood flow.

{% comment %}
  To offer the full CV as a PDF too, save it as files/CV.pdf and add this inside
  the div below:
  <a class="btn btn--inverse" href="{{ base_path }}/files/CV.pdf">Download CV (PDF)</a>
{% endcomment %}
<div class="actions"><a class="btn" href="{{ base_path }}/files/Resume.pdf">Download résumé (PDF)</a></div>

<nav class="jump" aria-label="Sections of the CV">
  <a href="#education">Education</a>
  <a href="#research-experience">Research experience</a>
  <a href="#publications">Publications</a>
  <a href="#skills">Skills</a>
  <a href="#fellowships-and-awards">Awards</a>
  <a href="#teaching-and-work-experience">Teaching and work</a>
  <a href="#talks-and-posters">Talks</a>
  <a href="#leadership-and-service">Service</a>
</nav>

## Education

- <span class="cv-date">2024–present</span> **PhD in Applied and Computational Mathematics**
  - Department of Applied and Computational Mathematics and Statistics (ACMS), University of Notre Dame, Notre Dame, IN, USA
  - Advisor: [Dr. Zhiliang Xu](https://acms.nd.edu/people/zhiliang-xu/), Professor, ACMS Department
  - Expected graduation: May 2029
  - GPA: 4.0/4.0
- <span class="cv-date">2024–2026</span> **MSc in Applied and Computational Mathematics and Statistics**
  - University of Notre Dame, Notre Dame, IN, USA
  - GPA: 4.0/4.0
- <span class="cv-date">2022–2024</span> **MSc in Mathematics**
  - School of Mathematics, IISER Thiruvananthapuram, Kerala, India
  - CGPA: 8.45/10
- <span class="cv-date">2019–2022</span> **BSc in Mathematics**
  - Department of Mathematics, M.&nbsp;P.&nbsp;C. Autonomous College, Odisha, India (valedictorian)
  - CGPA: 9.09/10

## Research experience

- <span class="cv-date">Summer 2026</span> **Summer Research Intern**, IBM Research Ireland, Dublin
  - Project: [Physics-informed training for TokaMind]({{ base_path }}/project/tokamind) (Plasma Fusion team)
  - Mentors: A. Pascale, T. Boschi and R. H. Ordonez-Hurtado
  - Derived and implemented a weak-form (Galerkin) Grad-Shafranov loss for TokaMind, a multi-modal transformer foundation model for tokamak plasma dynamics. It uses only first differences of the magnetic flux and so avoids the second derivatives of the strong form.
  - Designed physics-aware metrics (self-consistency, operator-space flux error and roughness). They use an independent finite-difference operator, so no model is graded on the discretization it was trained on.
  - Compared training objectives on six TokaMark reconstruction and forecasting tasks with FAIR-MAST fusion data. Physics-informed training cut operator-space flux error by 46–52% and flux/current consistency error by 47–51% relative to data-only training. Signal-space flux error rose by 4–18%.
  - Ran weight scans over four loss formulations. The weak-form residual stayed stable at every weight, while the variational energy loss became unbounded below at large weights.
  - Released both losses as [open source](https://github.com/UKAEA-IBM-STFC-Fusion-FMs/tokamind/tree/dev/grad_shafranov). Co-first author of the resulting NeurIPS 2026 workshop paper.
- <span class="cv-date">June 2025–present</span> **Graduate Research Assistant**, University of Notre Dame, Notre Dame, IN
  - Project: [Deep learning for complex fluids]({{ base_path }}/project/project-3)
  - Advisor: Dr. Zhiliang Xu, Professor, ACMS Department
  - Developing structure-preserving neural network solvers for partial differential equations in PyTorch, based on the Energetic Variational Approach (EnVarA). Manuscript in preparation.
  - Built classical solvers for the Cahn-Hilliard equation to benchmark the neural solvers.
  - Building an open-source PyTorch repository to accompany the paper.
- <span class="cv-date">Spring 2025</span> **Course project, Numerical Hemodynamics and Uncertainty Quantification**, University of Notre Dame
  - Project: [Wall shear stress in abdominal aortic aneurysm]({{ base_path }}/project/class_project-1)
  - Supervisor: Dr. Daniele E. Schiavazzi, Associate Professor, ACMS Department
  - Solved the time-dependent incompressible Navier-Stokes equations with finite elements in SimVascular to model blood flow.
  - Computed indicators derived from wall shear stress and compared an aneurysm with a virtually repaired geometry. The article appeared in the *Journal of Data and Societal Endeavors*.
- <span class="cv-date">January–May 2024</span> **Master's research project**, IISER Thiruvananthapuram, Kerala, India
  - Project: [Asymptotic preserving scheme for the Euler system]({{ base_path }}/project/project-2)
  - Advisor: [Dr. K. R. Arun](https://www.iisertvm.ac.in/faculty/arun), School of Mathematics
  - Developed a semi-implicit finite volume scheme for the barotropic Euler equations with a congestion pressure law. It preserves positivity of the density and energy stability at the discrete level.
  - Proved entropy stability and the asymptotic preserving property in stiff regimes. Published in *Applied Mathematics and Computation*.
- <span class="cv-date">Summer 2023</span> **Summer project**, NISER Bhubaneswar, India
  - Project: [Scalar conservation laws and traffic flow]({{ base_path }}/project/project-1)
  - Guide: Dr. Anupam Pal Choudhury, School of Mathematics, NISER Bhubaneswar
  - Studied weak solutions, the Rankine-Hugoniot condition and entropy conditions, with applications to traffic flow and shocks.

## Publications

<ul class="pubs">
{% for item in site.data.publications %}{% case item.group %}{% when "journal" %}{% assign label = "Journal article" %}{% when "workshop" %}{% assign label = "Workshop paper" %}{% else %}{% assign label = "In preparation" %}{% endcase %}{% include publication.html pub=item label=label %}{% endfor %}
</ul>

## Skills

<dl class="skills skills--rows">
{% for group in site.data.home.skills %}<div><dt>{{ group.name }}</dt><dd>{{ group.text }}</dd></div>{% endfor %}
<div><dt>Also</dt><dd>R, LaTeX, Jupyter notebooks</dd></div>
<div><dt>Languages</dt><dd>English, Hindi and Odia</dd></div>
</dl>

## Fellowships and awards

<ul>
{% for item in site.data.awards %}<li><span class="cv-date">{{ item.year }}</span> {{ item.text | markdownify | remove: "<p>" | remove: "</p>" | strip }}{% if item.amount %}, {{ item.amount | replace: "USD ", "USD&nbsp;" | replace: "INR ", "INR&nbsp;" }}{% endif %}</li>
{% endfor %}
</ul>

## Teaching and work experience

- <span class="cv-date">August 2024–present</span> **Teaching Assistant**, University of Notre Dame
  - Supported nine undergraduate and graduate courses in applied mathematics, statistics and data science. Held office hours, graded and lectured when needed. More on the [Teaching]({{ base_path }}/teaching/) page.
  - **Fall 2026:** Introduction to Applied Mathematics Methods I (ACMS 22550-2, tutorial section leader); Algorithms and Data Structures for Scientific Computing (ACMS 40220)
  - **Spring 2026:** Scientific Programming (ACMS 40210, ACMS 60210); Introduction to Probability (ACMS 30530)
  - **Fall 2025:** Nonlinear Dynamical Systems (ACMS 60630, ACMS 40630); Numerical Analysis I (ACMS 60690); Probability and Statistics for Data Science (DS 60505)
  - **Spring 2025:** Scientific Programming (ACMS 40210, ACMS 60210); Numerical Analysis (ACMS 40390)
  - **Fall 2024:** Probability and Statistics for Data Science (DS 60505); Introduction to Numerical Analysis (ACMS 20350)
- <span class="cv-date">February 2022–July 2023</span> **Subject Matter Expert in Calculus**, Chegg (online education support)

## Talks and posters

<ul>
{%- for talk in site.talks reversed %}
  <li>
    <span class="cv-date">{% if talk.event_dates %}{{ talk.event_dates }}{% else %}{{ talk.date | date: '%B %-d, %Y' }}{% endif %}</span>
    <strong>{{ talk.type }}:</strong> <a href="{{ base_path }}{{ talk.url }}">{{ talk.title | smartify }}</a>
    <br>{{ talk.venue }}{% if talk.location %}, {{ talk.location }}{% endif %}{% if talk.award %}<br><strong>{{ talk.award | smartify }}</strong>{% endif %}
  </li>
{%- endfor %}
</ul>

## Leadership and service

- <span class="cv-date">2026–2027</span> **Social Co-Chair, Graduate Student Government**, University of Notre Dame
  - Plan social and cultural events for graduate students, secure funding with campus offices and student groups, and lead a volunteer committee. Also review applications for the Conference Presentation Grant.
- <span class="cv-date">Fall 2025</span> **Graduate Orientation Team**, University of Notre Dame
  - Mentored incoming graduate students through campus tours and small-group discussions, and connected them with departmental and university resources.
- <span class="cv-date">2022–2024</span> **Math Club Outreach**, IISER Thiruvananthapuram, India
  - Designed and led interactive problem-solving workshops for local school students.

## Workshops and schools

- <span class="cv-date">Summer 2022</span> **Mathematics Training and Talent Search Programme (MTTS), Level 1**, IISER Thiruvananthapuram, India
  - Four-week summer school with lectures in analysis and algebra.
