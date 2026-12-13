# Portfolio content review

Prepared December 13, 2026 on `feat/portfolio-foundation`. The local recovery branch `recovery/portfolio-before-content-update` points to `001806f57953df24160ebea15b61b325d580fd73`. The pre-existing working copy of the Next.js agent instructions is saved under `.git/portfolio-review/AGENTS.before.md`.

## Sources and editorial decisions

| Area | Evidence and treatment |
| --- | --- |
| Identity, education and publication status | The approved brief supplies the positioning, both 2024–2028 degree records, CGPAs of 8.94/10 and 8.00/10, and the first-author IEEE SPAC-AID 2026 acceptance. The follow-up confirms that the organizers forwarded the accepted papers to IEEE. An IEEE Xplore link remains pending. |
| Experience, leadership and credentials | The supplied revised PDF and follow-up establish the AxplusB Technologies internship and contribution areas. The follow-up confirms the official title, AI Research Intern. The confirmed year range comes from the attached résumé. The earlier general, Microsoft and EA versions substantiate campus leadership and the IIT Madras EDD placing. |
| SemiRestore and Vantage | The [GitHub profile](https://github.com/akhileshkancharla/akhileshkancharla), [SemiRestore](https://github.com/akhileshkancharla/SemiRestore), [Vantage](https://github.com/akhileshkancharla/Vantage) and résumé texts support the scope and contribution descriptions. The profile credits Likhitha Yepalagunta's platform work and confirms the Bharat Techfusion award category and placing. Numerical Vantage volumes and research metrics vary across résumé versions, so the case study and résumé omit them. |
| Amazon ML Challenge 2026 | The [E02 baseline report](https://github.com/akhileshkancharla/Amazon-ML-Challenge-2026/blob/main/submissions/reports/E02_BASELINE.md) supports the grouped validation score and local output checks. The later [E03 report](https://github.com/akhileshkancharla/Amazon-ML-Challenge-2026/blob/main/submissions/reports/E03_RESIDUAL_RETRIEVAL.md) supports validation-only residual retrieval. The root README describes the earlier architecture package. Leaderboard performance and individual attribution remain open. |
| SFR Void Swelling ML | The [Figure 6 model check](https://github.com/akhileshkancharla/SFR-Void-Swelling-ML/blob/main/outputs/model_check_v2/README.md) supplies the grouped MAE, the underlying net-volume-change target, and the high-end and transfer limitations. The copy uses results from one documented run. |
| Intelligent Dead Reckoning and Dam Break Inundation | The brief supplies completed project status. [Dead Reckoning](https://github.com/akhileshkancharla/SIH26168-intelligent-dead-reckoning) documents replay and evidence boundaries. Attributed commits `3466b71f0`, `de942eb4b` and `5c5e0b9ce` support the GNSS work. The [Dam Break verification log](https://github.com/akhileshkancharla/SIH26161-dam-break-inundation/blob/main/docs/verification-log.md) documents near-field SPH execution and open model checks. Commit `36af83b72` supports project scaffolding. Completion is recorded separately from live-field navigation accuracy, calibrated hydraulic results, and operational flood forecasts. |
| CricVerse and RepairRoute | [CricVerse](https://github.com/akhileshkancharla/CricVerse-A-Statistical-Engine) and the GitHub profile substantiate the canonical event model, reviewed identity mappings and scoring contribution. [RepairRoute](https://github.com/akhileshkancharla/repairroute) documents the held-out historical result and benchmark cost units. Attributed commits `da09de0c4`, `cfa231dc9` and `9d1ed0bff` support model comparison, API and frontend work. |
| Autoscaling, Stochastic Process Visualization Engine, Heavy-Link and Alloy Design Optimizer | [Autoscaling](https://github.com/akhileshkancharla/data-driven-intelligent-autoscaling-of-microservices) documents the persistence comparison, simulated policy outcomes and trace assumptions. Commit `8ce4c0af0` credits the working demo. The [Stochastic Process Visualization Engine](https://github.com/akhileshkancharla/Stochastic-Process-Visualization-Engine) README and `d8fca3b51` support GUI/CLI work. [Heavy-Link](https://github.com/akhileshkancharla/Heavy-Link) browser code uses seeded data. The [Alloy Design Optimizer](https://github.com/akhileshkancharla/alloy-design-optimizer) README and `d348101be` support the C CLI and simplified matrix method. Its root-to-composition interpretation still needs physical validation. |
| A-SNN | The follow-up confirms ongoing collaborative research and a manuscript in preparation. [A-SNN / AMMC](https://github.com/FaisalTabrez/A-SNN) provides the project scope and Evidence-1 audit limits. No unpublished findings or specific authorship roles are claimed. |

All 12 showcase repositories were checked against GitHub repository metadata for public visibility and non-fork status.

The downloadable résumé uses the supplied revised one-page PDF with SemiRestore, SFR Void Swelling ML and Vantage. The local copy corrects the job title, phrases the memory prototyping bullet in public-facing terms and fixes two reversed Oracle links. The source file is unchanged. The preview is rendered from the exact downloadable copy.

## Verified credential mapping

The four URLs came from link annotations in the supplied résumé. The credential titles and recipient name were checked on the issuer pages. Both Microsoft Learn links matched their labels. The titles displayed by Oracle established the corrected mapping for the two CertView links.

| Credential | Verification |
| --- | --- |
| Microsoft Certified: Fabric Data Engineer Associate | [Microsoft Learn](https://learn.microsoft.com/en-us/users/akhileshkancharla/credentials/2e01636acb7e0671) |
| GitHub Foundations | [Microsoft Learn](https://learn.microsoft.com/en-us/users/akhileshkancharla/credentials/77dce91aec0703fb) |
| Oracle Agentic AI Certified Foundations Associate | [Oracle CertView](https://catalog-education.oracle.com/ords/certview/sharebadge?id=DCAC63A44BFA5D1FBA519B6AE80D95820F35B99E5DE1AC7033D55BFB4D08C857) |
| Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1 | [Oracle CertView](https://catalog-education.oracle.com/ords/certview/sharebadge?id=D0D999DEE6593BD012E6F8B4612DC643279199CFB24C535D42A1375BB2602129) |

## Details awaiting confirmation

- Exact internship start month and any additional approved outcomes or learning details.
- First-person certification learning narratives and an individual NPTEL verification URL.
- A-SNN individual contributions and authorship boundaries, along with finer individual attribution for Amazon entity resolution, SFR swelling, Dam Break Inundation beyond scaffolding, and Heavy-Link.
- IEEE Xplore publication link and competition leaderboard result if one exists. The accepted paper currently links to the supplied camera-ready PDF while IEEE Xplore availability is pending.
- The supplied [IEEE paper repository](https://github.com/akhileshkancharla/Automated-T-Sheet-Ingestion-and-Reconciliation-Pipeline) is linked on Research. GitHub returned HTTP 404 during the public-access check.

## Verification

- `npm run check` passed content validation for 12 projects and five research records, four tests, lint, type checking and the Next.js production static export.
- `npm audit` and `npm audit --omit=dev` each reported zero vulnerabilities.
- The revised one-page résumé was reopened to check selectable text, the corrected designation, required CGPAs, project selection and all 14 link annotations. Rendering below the internship section is pixel-identical to the supplied PDF.
- Headless Chrome checked all 18 sitemap routes and canonicals at 1,440, 390 and 320 pixels, with 41 unique local link targets checked. The mobile Experience navigation and PDF download worked. Final checks found zero horizontal overflow or page script errors.
- The follow-up browser check verified the updated Experience and Research copy, all four credential link targets, the three selected résumé projects, the rendered preview, and a byte-for-byte match of the download to the revised PDF at each width.
- Production export PDF and PNG hashes matched the checked public assets. `git diff --check` passed and a source scan found no common token or private-key signatures.
