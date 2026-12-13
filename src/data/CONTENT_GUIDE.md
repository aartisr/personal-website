# Content source of truth

The site has two canonical editable registries:

- Projects: `repositoryPortfolio.ts` — one `repo(...)` entry per public repository. The project count is derived from this list and currently equals 55.
- Honors: `portfolioData.ts` — `HONORS_LIST`, with one object per documented recognition. Every published honor must include an exact title, issuer, year, description, citation, and `evidenceLink`.

The UI add forms are intentionally evidence-first:

- New projects require a public GitHub repository URL and default to `Active Research` and `Repository evidence`.
- New honors require a public evidence URL and do not invent judging criteria, impact, deployment, validation, or award-to-project relationships.

Use conservative language: “repository evidence” means the repository is public; it does not prove deployment, adoption, scientific validation, or real-world impact. “Advanced” is not “won,” and a project should not be associated with an honor unless the source makes that connection.
