# Finding and selecting a plan

Run `python3 .trellis/scripts/task_record.py list` at the project root. It checks up to 100 directory entries per call, including ignored files. Large results can end a page sooner. Candidates are `.trellis/work/*.md` and `.trellis/work/*/task_plan.md` in this project. Skip symlinks and nested projects. Check an explicitly supplied original elsewhere by path.

Read complete JSON. If the host clips it, repeat the same offset with a smaller batch, e.g. `--limit 10`. When `truncated` is true, run `python3 .trellis/scripts/task_record.py list --offset N` with the returned `next_offset` and keep any smaller limit. For an inventory continue through the last batch even without a keyword. Deduplicate by original path. Restart if the directory or order changed. If the helper or continuation is unavailable, enumerate the same paths with host tools, including ignored files, within the same project boundaries.

Read each original for an inventory. A first line is only a hint and can be incomplete (`first_line_truncated`). A goal or issue ID may occur only in the body. Search the listed originals for it with native tools, including ignored paths, and compare the actual goals before selecting or creating. Reuse the same goal. Resolve competing matches or gaps that could change the choice. Report unreadable or unchecked scope. Discovery alone never writes files or changes a selection.

Listing works without a session identity. Check `issues` even on the last page. A missing work directory returns `not_found`. The default scope excludes arbitrary docs and archives.

## Session selection

Select a project-relative Markdown plan when the user chooses to track it. Run the installed helper from the project root. The host supplies the session identity. The association belongs to this checkout and contains only the original path.

```sh
python3 .trellis/scripts/task_record.py select --host codex --source docs/plans/payment.md
python3 .trellis/scripts/task_record.py selected --host codex
python3 .trellis/scripts/task_record.py unselect --host codex --source docs/plans/payment.md
```

Use `--host claude` in Claude Code. Read the complete JSON from `selected`. It checks the original and returns its path. Use `current_lines` for a conventional heading or `opening_lines` for the start of another layout. Both are optional navigation hints with inclusive, one-based line numbers. Recheck locations after edits.

Only a complete short plan can appear as a preview. On `excerpt_omitted`, use native tools to open the original. Follow requests, decisions, conditions and evidence beyond any suggested lines. Very large files get a location check without full content or encoding validation.

On `unbound` use the current request to identify the target. On `unavailable` use an explicit path. On `missing`, `invalid_source` or `read_failed`, report the selected path if available and resolve the original before continuing. Keep the binding. Match the selected path when clearing a binding. Read-only checks do not create a selection.
