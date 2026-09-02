---
name: GitHub empty repository bootstrap
description: The GitHub API requirement encountered when publishing a brand-new empty repository.
---

When creating a new empty GitHub repository through the API, create one initial file with the contents endpoint before creating a Git tree or commit through the Git data API.

**Why:** GitHub returns a 409 “Git Repository is empty” when the low-level tree endpoint is called before the repository has its first commit.

**How to apply:** Create a small README or other harmless bootstrap file, read the resulting main ref, then create the full tree with that commit's tree as `base_tree` and update the branch ref.