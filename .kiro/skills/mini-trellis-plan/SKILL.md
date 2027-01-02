---
name: mini-trellis-plan
description: Create a task with mini (使用 mini 创建任务、建任务), or design or revise an executable project plan. Ground it in project evidence and clarify decisions that affect scope or acceptance.
---

## Creating or redesigning a plan

Revise a specific plan at its original path, including a plan under `docs/`. For a new mini task, check for an existing plan first. Use mini-trellis-task to track or execute a selected plan. Keep advice-only requests in the conversation.

Run `python3 .trellis/scripts/task_record.py list` at the project root. It checks up to 100 directory entries per call, including ignored files. Large results can end a page sooner. Candidates are `.trellis/work/*.md` and `.trellis/work/*/task_plan.md` in this project. Skip symlinks and nested projects. Check an explicitly supplied original elsewhere by path.

Read complete JSON. If the host clips it, repeat the same offset with a smaller batch, e.g. `--limit 10`. When `truncated` is true, run `python3 .trellis/scripts/task_record.py list --offset N` with the returned `next_offset` and keep any smaller limit. For an inventory continue through the last batch even without a keyword. Deduplicate by original path. Restart if the directory or order changed. If the helper or continuation is unavailable, enumerate the same paths with host tools, including ignored files, within the same project boundaries.

Read each original for an inventory. A first line is only a hint and can be incomplete (`first_line_truncated`). A goal or issue ID may occur only in the body. Search the listed originals for it with native tools, including ignored paths, and compare the actual goals before selecting or creating. Reuse the same goal. Resolve competing matches or gaps that could change the choice. Report unreadable or unchecked scope. Discovery alone never writes files or changes a selection.

For a new goal, create `.trellis/work/<MM-DD-goal-slug>/task_plan.md` using the user's local creation date. Link the sources that informed it.

Ground the plan in the affected business operation and module before choosing a route. Reuse evidence already in context. For a gap, follow the relevant `.trellis/index.md` or module spec index to the actual rule, example or decision. Check its version, exceptions and implementation against the task. If needed, use `mini-trellis mem recall "<topic or identifier>"` and expand a relevant ref with `mini-trellis mem read "<ref>"`. Open the cited original when the passage is partial or superseded. Use `--source history` for missing rationale or original wording. Stop once the question is settled.

Link the governing passage where it changes the scope, work or acceptance check. If a project rule and current behavior disagree, record the gap to verify. Keep user decisions distinct from discovered facts and proposed changes.

When importing a proposal, distinguish the user's recorded decisions from the previous author's suggested sequence. Planning permission answers whether to execute today; it does not settle how far the new plan should extend. If the source proposes a consequential transition (for example, adopting a prototype or retiring an existing path), find the decision that puts that transition inside this task. If its scope is open, ask before scheduling it. When drafting is authorized, record the agreed goal, open choice and work common to both outcomes in the chosen plan.

Before settling the outcome or work packages, read and apply the bundled [grilling workflow](references/grilling.md). This is part of Plan, including after a long discussion; the user need not invoke another skill. Use settled decisions and project evidence to recommend a route, explaining which fact makes it appropriate. Resolve consequential gaps with a recommendation; investigate available facts yourself. When no user choice remains, state the outcome and acceptance you checked and proceed.

Use native file tools and the [planning materials](references/materials.md). For a simple task use just task_plan.md. For complex work, organize dependent stages around verifiable results, with the current stage and next permitted step near the top. Use findings for reasoning and progress for significant attempts and results. Write in the user's language.

Fold answered questions into the decisions they resolve, retaining constraints, sources and acceptance. Distinguish agreed outcomes from the route the agent may adjust. For each required result, state what would prove it, how to obtain or reuse that evidence and what remains unverified. Use measurable values when justified. Do not invent thresholds. Keep current acceptance and the next action outside historical work packages. Give the first deliverable's normal entry, existing evidence and remaining checks. Attach later prerequisites to the work they affect. For continuing work, explain how to respond to a failed check and when to stop.

Verify the saved plan from the next reader's perspective. Start with each new or changed request in the user's words or by ID. Follow it to the specific work, current status, conditions and acceptance check, even when several requests share a work package. Repair gaps and conflicting instructions. Return the actual path and bind it when tracking as described in the materials. Stop here for planning only. If implementation is authorized, continue with mini-trellis-task.
