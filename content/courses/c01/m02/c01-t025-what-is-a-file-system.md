---
id: c01-t025
title: "What is a File System?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-file-system]
objectives:
  - "Explain what a file system does."
  - "Read absolute and relative paths on Windows and Linux."
  - "Use pathlib to work with files safely."
prerequisites: [c01-t024]
related: [c01-t026]
glossary:
  - term: "File system"
    definition: "The OS method of organising data on storage as files and folders, including names, metadata and where the data blocks are stored."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a file system?**

## Technical Definition

A **file system** is the method and data structures an OS uses to **store, name, organise and retrieve data on a storage device**. It organises data into **files** and **directories (folders)** in a tree, keeps **metadata** (size, owner, permissions, timestamps) and tracks which **blocks** on the disk belong to each file. Examples: **NTFS** (Windows), **ext4/XFS** (Linux), **APFS** (macOS), **FAT32/exFAT** (USB drives).

## Simple Explanation

A disk is like a huge warehouse of numbered shelves. Without a file system you would have to remember “my report is on shelves 81,204 to 81,290”. The file system is the **catalogue**: you ask for `projects/sales.csv` and it knows exactly where the pieces are.

## Why It Matters

Data engineers constantly work with paths: reading CSVs, writing Parquet, mounting cloud storage. Cloud data lakes (ADLS Gen2) offer a **hierarchical namespace** that behaves like a file system on top of object storage.

## How It Works Internally

1. The disk is formatted with a file system, which creates its structures (for example the **MFT** in NTFS, **inodes** in ext4).
2. Each file has a metadata record: name, size, owner, permissions, timestamps and a list of data blocks.
3. A **directory** is a special file listing names and the records they point to.
4. To open `/home/bharath/projects/sales.csv`, the OS walks the tree from the **root**, folder by folder.
5. Many file systems use **journaling**: they record changes first, so a power cut does not corrupt the structure.

## Visual Explanation

![File system tree](images/courses/c01/file-system-tree.svg "Folders form a tree from the root; the file system also keeps metadata for each file")

## Practical Implementation

Work with paths that run on both Windows and Linux:

```python
from pathlib import Path

folder = Path("projects")
folder.mkdir(exist_ok=True)

file = folder / "sales.csv"
file.write_text("order_id,amount\n101,500\n102,300\n", encoding="utf-8")

print("Name:", file.name)
print("Suffix:", file.suffix)
print("Size:", file.stat().st_size, "bytes")
print("Lines:", len(file.read_text(encoding="utf-8").splitlines()))
```

## Expected Output

```output
Name: sales.csv
Suffix: .csv
Size: 32 bytes
Lines: 3
```

This is the output on Linux/macOS: 32 characters, including three newlines, each one byte in UTF-8. On Windows, text mode saves each newline as `\r\n`, so the size shows **35 bytes**. Same data, different line endings — a common reason file sizes and checksums differ between systems.

## Comparisons

| Absolute path | Relative path |
|---|---|
| Starts from the root | Starts from the current folder |
| `C:\Users\bharath\projects\sales.csv` / `/home/bharath/projects/sales.csv` | `projects/sales.csv` |
| Same meaning from anywhere | Depends on where the program runs |

| NTFS | ext4 |
|---|---|
| Windows | Linux |
| Case-insensitive by default | Case-sensitive |

## Common Mistakes

- **Relative paths breaking** when a scheduler runs the script from a different folder. Build paths from `Path(__file__).parent`.
- **Hard-coding `\` separators.** Use `pathlib`.
- **Assuming cloud object storage is a real file system** — renames and listings behave differently without a hierarchical namespace.

## Interview Questions

### Q: What is a file system?
> level: Basic | type: Definition | exp: Fresher

It is how the OS organises data on storage into files and folders. It stores names and metadata such as size, owner, permissions and timestamps, and tracks where each file’s data blocks are on the disk. Examples: NTFS, ext4, APFS, exFAT.

### Q: What is an inode?
> level: Intermediate | type: Internal working | exp: 1–2 years

On Unix-like file systems such as ext4, an inode is the record that stores a file’s metadata (size, owner, permissions, timestamps) and pointers to its data blocks. The file name lives in the directory entry, which points to the inode. That is why a disk can run out of inodes with millions of tiny files even when space is free.

### Q: Why does ADLS Gen2 with hierarchical namespace matter for data engineering?
> level: Advanced | type: Architecture | exp: 3–4 years

Plain object storage has a flat namespace, so “renaming a folder” means copying and deleting every object. A hierarchical namespace provides real directories with atomic renames and folder-level ACLs. Spark and Delta jobs that write to temporary folders and then rename/commit are faster and safer, and security can be managed per folder.

## Practice

1. Run the example, then change one amount and print the new size.
2. Rewrite `"C:\\data\\in\\file.csv"` with `pathlib`.

## Summary

- A file system is the **catalogue** for data on a disk: **files, folders, metadata, blocks**.
- Use **pathlib** for OS-independent paths.
- Data lakes use a **hierarchical namespace** to act like a file system.
