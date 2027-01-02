---
name: mini-trellis-remember
description: "Save confirmed decisions and reusable findings in the owning topic. Use for ordinary corrections, project descriptions from current code, and requested or useful dated handoffs."
---

# Remember

Save confirmed decisions and findings that will inform a future project decision. A project correction or confirmation authorizes saving it unless the user opts out. For explicit contract maintenance use `mini-trellis-update-spec` once. A rejected approach can also be worth preserving with the reason it was rejected. A question, ordinary edit or session ending alone requires no note.

For ordinary work status, update the existing plan or report and finish. For a journal-only request, go directly to the dated entry below. For selected sessions or supplied text exports, reuse the sources and corrections identified through `mini-trellis-session-insight`.

## Update the owning topic

Use the existing README, docs, spec or research section for this question. If its location is unknown, consult `.trellis/index.md` or `mini-trellis mem recall "<topic>"`. Follow the relevant module index to the owning source. Edit the affected scope in place. Keep the rule with its conditions, exceptions, source and applicable versions. Retain the user's wording where a paraphrase would change an obligation or prohibition. Link earlier evidence when correcting a rule. Preserve earlier values and reasons here if this is their only source.

A constant, option or configuration shows what is declared. Trace the active call path before describing behavior as implemented. Claim verification only for scenarios covered by an applicable result, citing that evidence. Keep confirmed future policy separate from deployment. Preserve proposals, rejected options and unresolved exceptions as such. Keep existing documents in their original language. For new notes use the requested or discussion language and preserve project identifiers.

Use the business name and exact identifiers a future task will use to find this rule. Keep a concrete example or test beside a contract when it clarifies a boundary. Point readers from the module index to the rule without duplicating the current value.

If implementation changes a documented capability, update its affected description and status in the same development turn. Add or update a `- repo/relative/path.md — when to read it` entry in `.trellis/index.md` when adding, moving or repurposing a topic. Create the catalog if absent when saving a topic. Existing entries need no change for content-only edits.

Compare the saved section with the evidence using the editor's returned text or one targeted read. Reuse that result while the file is unchanged. If only an index entry is missing, repair and check just that entry. Finish the authorized update in this turn. For a memory-only request, reply with one short sentence linking the actual files updated. For a development task, include the links with its result. Report partial writes accurately and recover only the missing step.

## Research and project descriptions

Start a research topic only when you can name the reader's future decision, cite the evidence and find no existing home. The first useful finding can qualify. Compare the subject and conditions with nearby topics. Put current conclusions first, then reasons, source links and open questions. Keep one-off runs in the task materials. Keep the rationale here when a rule moves into spec.

For a request to update the project description, cover the project's purpose, implemented capabilities, main modules and constraints in the existing description. If a requested check finds nothing new, leave the topic and journal as they are.

## Dated entries

A verified topic completes a normal remember request, including on installations whose older stock guide required a journal. Record a journal only on explicit request or for an event or handoff worth finding by date. For the same occurrence and outcome, link to the original entry as written. Record a distinct occurrence, a changed outcome worth dating or an explicitly requested separate entry, even under the same title. Edit an old entry only when asked to correct it.

Use the installed recorder with a verified `--topic` path. It accepts project-root README*.md, spec or research .md, and .md or .mdx under root docs/ or doc/. For a standalone handoff omit `--topic`. Package READMEs and task plans are outside this set. If a text reference is enough, put its actual path in `--summary` instead. Report a required structured link as pending when unsupported.

```bash
python3 ./.trellis/scripts/add_session.py \
  --title "Short title" \
  --commit - \
  --summary "What happened, what was decided, what to reuse" \
  --topic .trellis/research/example.md
```

`--commit` defaults to `-` (no Git evidence). Use `--no-commit` if commits are forbidden and whenever organizing selected history, including with legacy auto-commit enabled. After recording, check the entry, any topic link and its index row. If validation rejects a path, correct the input before recording. Never repeat an unsupported argument. If the journal was saved but its index failed, repair the reported issue and rerun the same valid request to finish the index. Keep the verified topic. When tidying older records, preserve any decision or correction for which a journal is the only source.
