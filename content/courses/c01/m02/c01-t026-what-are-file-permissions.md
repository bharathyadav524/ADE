---
id: c01-t026
title: "What are File Permissions?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-are-file-permissions]
objectives:
  - "Read and set Linux permissions (rwx, 755, 644)."
  - "Understand Windows NTFS permissions."
  - "Fix common “permission denied” errors safely."
prerequisites: [c01-t025]
related: [c01-t027]
glossary:
  - term: "File permissions"
    definition: "Rules stored by the file system that decide which users can read, write or execute a file or folder."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What are file permissions?**

## Technical Definition

**File permissions** are access rules stored by the file system that decide **who** (owner, group, others — or specific users and groups) can **read, write or execute** a file or directory. Linux uses the **rwx** model with numeric modes such as `755`; Windows NTFS uses **ACLs** (access control lists) with permissions such as Read, Write, Modify and Full control.

## Simple Explanation

Permissions are like **keys to rooms**. The owner may have keys to read and change a document; the team (group) may only read it; everyone else may not even open it. The OS checks your “keys” every time you open a file.

## Why It Matters

“Permission denied” is a top error in pipelines: a scheduled job running as a service account cannot read a folder, a shell script cannot be executed, or a Databricks job cannot write to a storage path. Security reviews also check that sensitive data is not readable by everyone.

## How It Works Internally

**Linux:** each file has an **owner**, a **group** and three sets of permissions.

| Symbol | Value | On a file | On a folder |
|---|---|---|---|
| `r` | 4 | read contents | list names inside |
| `w` | 2 | change contents | create/delete files inside |
| `x` | 1 | run as a program | enter it (`cd`) |

Add the values per set: `rwx` = 7, `r-x` = 5, `r--` = 4. So `755` = owner rwx, group r-x, others r-x.

When a process opens a file, the **kernel** compares the process’s user and groups with the file’s owner, group and mode, and allows or denies the request.

## Visual Explanation

![Reading Linux permissions -rwxr-x---](images/courses/c01/file-permissions.svg "Owner rwx (7), group r-x (5), others --- (0): permission 750")

## Practical Implementation

Linux / macOS terminal:

```bash
ls -l run_pipeline.sh
chmod 750 run_pipeline.sh
ls -l run_pipeline.sh
```

## Expected Output

```output
-rw-r--r-- 1 bharath data 120 Dec  9 10:15 run_pipeline.sh
-rwxr-x--- 1 bharath data 120 Dec  9 10:15 run_pipeline.sh
```

Before: 644 (only the owner can write; nobody can execute). After: 750 (owner can run and edit, the `data` group can run it, others have no access). Date and size will differ on your system.

**Windows (PowerShell):** `Get-Acl .\sales.csv | Format-List` shows the ACL; `icacls .\sales.csv` lists who has which rights.

## Comparisons

| Common mode | Meaning | Typical use |
|---|---|---|
| `644` | owner read/write; others read | normal files |
| `600` | owner read/write only | secrets, SSH private keys |
| `755` | owner all; others read/execute | scripts, folders |
| `777` | everyone everything | avoid — insecure |

| Linux rwx | Windows NTFS ACL |
|---|---|
| owner / group / others | many users and groups per file |
| 3 permissions | fine-grained rights + inheritance from folders |

## Common Mistakes

- **Fixing “permission denied” with `chmod 777`.** It works but opens the file to everyone. Give only the needed rights to the right user/group.
- **Forgetting folder `x` permission** — you cannot open a file inside a folder you cannot enter.
- **Testing as your own admin user** while the scheduled job runs as a different service account.

## Interview Questions

### Q: What do the permissions 755 mean?
> level: Basic | type: Conceptual | exp: Fresher

7 for the owner (read 4 + write 2 + execute 1), 5 for the group (read + execute) and 5 for others (read + execute). The owner can do everything; others can read and run but not change the file.

### Q: Why might `cat` work on a file but running it fails with “Permission denied”?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Reading needs `r`, but running needs `x`. A file with `644` can be read but not executed. Fix with `chmod u+x script.sh` (or `chmod 750`), or run it through its interpreter, for example `bash script.sh`.

### Q: A nightly job writing to `/data/output` fails with permission denied, but it works when you run it manually. How do you solve it properly?
> level: Advanced | type: Scenario-based | exp: 3–4 years

The scheduler runs as a different user (service account). Check which user the job uses, then check the folder’s owner, group and mode (`ls -ld /data/output`) and parent folders’ `x` permission. Grant access with least privilege — add the service account to the owning group and give the group `rwx` on that folder, or set an ACL (`setfacl`). In Azure, the equivalent is granting the managed identity the right RBAC role or ADLS ACL on that path only.

## Practice

1. Convert `rw-r-----` to a number.
2. Which mode would you use for a file containing a database password?

## Summary

- Permissions decide who can **read, write, execute**.
- Linux: **owner/group/others** with numbers (r=4, w=2, x=1).
- Fix access with **least privilege**, never `777`.
