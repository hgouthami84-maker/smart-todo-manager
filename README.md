# Smart To-Do & Productivity Manager

A simple task manager built with vanilla HTML/CSS/JS (no backend needed —
uses browser `localStorage`). Built as a 4-person SCM (Source Code
Management) group project to practice Git branching, pull requests, and
merge conflict resolution.

## How to Run
Just open `index.html` in any browser. No build step, no server required.

## File / Ownership Map

| File | Owner | Feature | Git branch |
|---|---|---|---|
| `index.html`, `app.js` | Person 1 (setup) | Shared structure + core render loop | `main` (initial setup) |
| `person1-tasks.js` | Person 1 | Add / Edit / Delete tasks | `feature/task-crud` |
| `person2-priority-progress.js` | Person 2 | Priority levels, status, progress bar | `feature/priority-progress` |
| `person3-duedates.js` | Person 3 | Due dates, overdue highlighting, reminders | `feature/due-date-reminders` |
| `person4-darkmode.js`, `style.css` | Person 4 | Dark mode, styling, polish, testing & docs | `feature/dark-mode-ui` |

Each file only depends on **functions**, not on each other's internals, so
all 4 of you can write code in parallel with minimal merge conflicts.

## Git Workflow

1. **Person 1** creates the repo, pushes `index.html` + `app.js`, and
   invites the other 3 as collaborators.
2. Everyone clones the repo:
   ```bash
   git clone <repo-url>
   cd smart-todo-manager
   ```
3. Each person creates and switches to their own branch:
   ```bash
   git checkout -b feature/priority-progress
   ```
4. Work **only** in your own file(s). Commit often with clear messages:
   ```bash
   git add person2-priority-progress.js
   git commit -m "feat: add priority filter and progress slider"
   git push origin feature/priority-progress
   ```
5. Open a **Pull Request** into `main` on GitHub once your feature works.
6. At least one teammate reviews and approves before merging.
7. If two people touch the same file (e.g. `index.html` for new form
   fields), pull `main` first and resolve conflicts locally:
   ```bash
   git checkout main
   git pull
   git checkout feature/your-branch
   git merge main
   # fix conflicts in the file, then:
   git add .
   git commit -m "merge: resolve conflict with main"
   ```
8. Once all 4 branches are merged into `main`, tag a release:
   ```bash
   git tag v1.0
   git push origin v1.0
   ```

## For Your SCM Report
Capture these as evidence of source code management practice:
- A `git log --graph --all --oneline` screenshot showing all branches
- Each person's individual commit history
- At least 2-3 Pull Requests with review comments
- Any merge conflict you resolved (before/after diff)

## Data Model
```js
{
  id: "t1719999999",
  title: "Finish SCM report",
  description: "Compile commit history and branch diagram",
  priority: "High",      // High | Medium | Low
  dueDate: "2026-07-02",  // YYYY-MM-DD
  status: "In Progress",  // Todo | In Progress | Done
  progress: 40,           // 0-100
  createdAt: "2026-06-28T10:00:00.000Z"
}
```

## Possible Bonus Features (if you have extra time)
- Replace `prompt()`-based editing with a proper inline edit form
- Add a search bar to filter tasks by title
- Add task categories/tags
- Sync with a real backend (Node/Express + a database) instead of localStorage
