# Chapter 1. Unix Commands and File Systems for Omics Analysis

Vibe coding with AI agents has spread quickly, and biology undergraduates can now run an omics analysis with little effort. Describe the analysis in plain words, and an agent writes the code, runs it, and saves the results as files. Where did those files go? Which files did the agent read, and which ones could it delete? Answering these questions requires an understanding of how the agent works, and the two central ideas are Unix and the file system.

Think of a file system as a house. Folders, which Unix calls directories, are the rooms, and files are the things kept in them. A room can contain smaller rooms, just as a folder can contain other folders. The address that leads from the front door, through each room, to one particular drawer is a path. Unix is the caretaker of the house. It finds things, moves them, throws them away, and checks who holds the key to each room. In technical terms, Unix is an operating system created at Bell Laboratories ([Ritchie & Thompson 1974, Communications of the ACM](https://doi.org/10.1145/361011.361061)), and today's macOS and Linux follow its design.

Commands are the short requests we make to the caretaker. `ls` asks what is in this room, and `cd` asks to go to another one. The program that takes the commands we type and passes them to the system is the **Unix shell**. An agent uses the same commands. When it works on your computer, it usually carries your keys, meaning the permissions of your account, so it can enter the rooms that you can enter.

To make these computing foundations concrete before introducing sequencing chemistry and statistical inference, we explore a constructed 15,874-directory virtual landscape modeled after thirty-three Seoul landmarks (`Seoul Unix Treasure Hunt`) alongside reproducible 30x human whole-genome sequencing benchmarks. The treasure hunt began as a Unix tutorial that my former advisor, Stephan Sanders, and I created for a Neurogenomics workshop at the Marine Biological Laboratory (MBL). Every navigation hop, byte-size check, file move, stream redirection, and pattern search in the Seoul maze mirrors an exact operational pattern used daily in genomics and bioinformatics pipelines.

---

## File System Trees, Paths, and Directory Navigation

Every Unix machine organizes its storage as a single inverted tree anchored at the root directory `/`, rather than separate drive letters or isolated desktop windows. Every file and folder occupies one exact address in that hierarchy, and a shell session always stands inside one active location called the **working directory**, queried at any time with `pwd` and inspected with `ls`. Well-organized computational biology projects exploit this tree structure by separating immutable raw data, analysis scripts, and derived outputs into distinct top-level branches ([Noble 2009, PLoS Computational Biology](https://doi.org/10.1371/journal.pcbi.1000424)).

The Seoul virtual filesystem illustrates how rapidly directory trees multiply even at three levels of depth (**Figure 1-1a**). Rooted at `/home/explorer/seoulHunt` (shorthand `~`), the hierarchy branches into 33 Seoul landmarks such as `namsanTower`, `gwanghwamun`, and `hangangPark`. Each landmark contains 20 first-step directional subdirectories (five steps each in east, south, west, and north), and each first-step directory branches into 23 second-step leaves (20 standard directional steps plus 3 long descriptive paths). Summing across all four levels yields `1 + 33 + 660 + 15,180 = 15,874` directories inside a single home tree. Exploring such a space manually by opening desktop windows would be slow and error-prone, whereas two deterministic addressing rules let a shell move anywhere in one command.

![Rooted 15,874-directory Seoul virtual tree comparing relative and absolute navigation beside manual versus single-Tab keystroke counts](../assets/figures/ch01_fig01_seoul_tree_and_paths.png)

**Figure 1-1. Hierarchical directory paths and Tab auto-completion across the 15,874-directory Seoul virtual tree.** (a) The rooted hierarchy beneath `/home/explorer/seoulHunt` spans 33 Seoul landmarks, 20 first-step directions, and 23 second-step leaves (15,180 leaf directories and 15,874 directories in total), contrasting a three-level relative parent-link hop (amber dashed arrow) from `Clue02_W.txt` to `gwanghwamun` against a direct root-anchored absolute jump (marine solid arrow) into `hangangPark`. (b) Manual typing counts across three verbose Seoul paths (96, 89, and 90 characters, amber) drop by 81.2% to 84.4% under single-Tab-per-component minimal unique-prefix completion (18, 14, and 14 keystrokes, marine).

A **relative path** describes a route starting from the current working directory using single-dot `.` for the present folder and double-dot `..` for the parent directory one level up. Standing at `namsanTower/westThreeSteps/southFiveSteps` after reading `Clue02_W.txt`, executing `cd ../../../gwanghwamun/northTwoSteps/westFourSteps` climbs three parent links back to `/home/explorer/seoulHunt` and then descends three levels into Gwanghwamun (**Figure 1-1a**, amber dashed route). Relative paths keep project scripts portable when an entire analysis directory is archived or moved to another cluster, provided the command is launched from a known project root.

An **absolute path** begins explicitly at the filesystem root `/` and resolves to the same location regardless of where the shell currently stands. Jumping directly from Insadong to Hangang Park via `cd /home/explorer/seoulHunt/hangangPark/westThreeSteps/northTwoSteps` bypasses every intermediate parent hop (**Figure 1-1a**, marine solid route). In shared cluster workflows, absolute paths anchor immutable reference genomes, annotation tables, and shared tool binaries so batch jobs launched from temporary compute nodes never resolve a different file by accident.

### Longest Common Prefix and Tab Auto-Completion

Real sequencing projects rarely have short folder names; sample identifiers encode cohort codes, sequencing runs, flowcell lanes, and reference build versions. Typing a 90-character directory path by hand introduces spelling mistakes that cause silent path mismatches or failed cluster submissions. Interactive Unix shells eliminate manual transcription through `Tab` auto-completion, which inspects every sibling entry in the target directory and computes their **longest common prefix** (LCP), the longest initial substring shared by all remaining matching names.

As soon as the typed characters exceed the longest common prefix shared with any sibling entry, only one candidate survives and a single `Tab` keystroke expands the entire component verbatim. Measuring exact single-Tab-per-component minimal unique-prefix keystrokes across the three longest Seoul paths quantifies this compression (**Figure 1-1b**). Reaching `seoulForest/northFiveSteps/atThreeOClockFollowTheGinkgoShadowBesideTheDeerEnclosure/Clue08_N.txt` requires 96 manual characters, yet typing `seou` plus `Tab` (5 keys) clears `seochon` and `seongsu`, `northFi` plus `Tab` (8 keys) clears `northFourSteps`, `atT` plus `Tab` (4 keys) expands the 56-character leaf directory past `atSunrise...`, and a final `Tab` (1 key) selects the lone clue file, totaling 18 keystrokes (−81.2%). The corresponding Cheonggyecheon (`89` to `14` keys, −84.3%) and Lotte World Tower (`90` to `14` keys, −84.4%) paths shrink by more than four-fifths; interactive multi-Tab mid-component completion compresses those three paths even further to 15, 12, and 12 keystrokes.

<iframe src="../assets/animations/ch01-path-traversal-tab.html" title="Traversing a 15,874-directory Seoul tree with relative paths, absolute paths, and Tab completion" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation showing relative and absolute directory jumps across the Seoul Unix tree alongside single-Tab minimal unique-prefix completion shrinking a 96-character path to 18 keystrokes](../assets/animations/ch01-path-traversal-tab.png)

</iframe>

Tracing directory traversal across the 15,874-directory Seoul hierarchy contrasts climbing parent links with `..` against jumping directly from root `/`, and shows how single-Tab minimal unique-prefix completion narrows sibling candidates at each level (`33` landmarks, `20` first steps, `23` second steps, `1` file) to compress the 96-character Seoul Forest path down to 18 keystrokes.

Relying on `Tab` completion also serves as a live existence check before a command executes. If pressing `Tab` produces no expansion, either the current working directory is not what the analyst assumed or a filename spelling differs in capitalization, catching path bugs before an expensive alignment job runs on the wrong input.

---

## File Metadata, Permissions, and Zero-Byte Failure Audits

A filename alone says nothing about whether an entry is a folder, an executable script, a compressed archive, or a truncated empty file left behind by an aborted job. Running `ls -la` reveals every hidden dot-file along with seven structured metadata fields stored outside the file's data bytes (**Figure 1-2a**): the leading entry type (`d` for directory, `-` for regular file), nine **file permission bits** grouped into three read–write–execute triplets (`rwx` for owner, `r-x` for group, `r-x` for all other accounts), the POSIX hard-link count, the owner name, exact byte size, modification timestamp, and filename.

Each permission bit plays a specific operational role in shared laboratory servers. For regular files, `r` (octal value 4) permits reading data, `w` (2) permits modifying or overwriting contents, and `x` (1) allows direct execution of a script such as `Clue06.pl` (`-rwxr-xr-x`, 518 B). For directories such as `namsanTower/` (`drwxr-xr-x`, 4096 B), the `x` bit controls whether a user can traverse into the folder with `cd`. Its POSIX hard-link count equals `22` rather than `1` because every directory carries two baseline links (its own `.` entry plus its name inside its parent) together with one `..` upward reference from each of its 20 direct child subdirectories (`2 + 20 = 22`). Locking raw sequencing directories to read-only (`r-x` on folders and `r--` on `.fastq.gz` archives) prevents an accidental command from overwriting primary experimental data.

![Anatomy of seven ls -la metadata fields beside stacked byte-size dot-strips contrasting Insadong decoys and a 96-sample WGS cohort](../assets/figures/ch01_fig02_metadata_and_zero_byte.png)

**Figure 1-2. Anatomy of Unix file metadata and byte-size audits that expose silent zero-byte failures.** (a) A long listing record from `ls -la` decomposes into seven fields covering file type, user–group–other permission triplets, POSIX hard-link count (22 for `namsanTower/` with 20 direct subdirectories), owner, byte size, timestamp, and entry name, illustrated across a directory, an executable Perl script, and a gzip-compressed clue. (b) Stacked byte-size dot-strips anchored on a shared zero boundary separate 100 empty decoy files (0 B, amber) from `Clue04_N_78.txt` (312 B, marine) at Insadong above a 96-sample 30x WGS cohort where 3 out-of-memory failures (0 B, amber) stand out immediately from 93 valid `.vcf.gz` outputs (118.0–146.0 MB, median 131.8 MB, marine).

Inspecting the byte-size column catches one of the most common silent failures in large-scale omics pipelines. At the Insadong stop of the Seoul hunt (`insadong/southFiveSteps/westOneStep`), 100 empty 0-byte decoy files sit alongside one genuine 312-byte clue (`Clue04_N_78.txt`). Opening 101 files by hand wastes time, whereas sorting metadata by byte size with `ls -lS` pushes the lone non-empty file directly to the top (**Figure 1-2b**, upper strip). The exact mirror image occurs on high-performance computing clusters: when a variant caller or aligner runs out of memory and gets killed mid-stream after opening its output file handle, the filename still exists on disk with size `0 B`. Across our constructed 96-sample 30x WGS benchmark cohort (**Figure 1-2b**, lower strip), 93 valid `.vcf.gz` files span 118.0 to 146.0 MB (median 131.8 MB), while 3 out-of-memory failures sit at exactly 0 B. Auditing file sizes before merging cohort call sets stops truncated samples from corrupting downstream genotype matrices and allele-frequency counts.

---

## Inodes, Copy, Move, and Irreversible Deletion

Managing multi-gigabyte sequencing archives safely requires understanding how Unix decouples a file's name from its stored bytes. A directory does not physically contain file data; it stores a lightweight table mapping human-readable filenames to integer identifiers. Each identifier points to an **inode** (index node), an on-disk metadata structure holding permissions, timestamps, byte size, hard-link count, and pointers to the actual 4 KiB disk blocks where sequence reads or variant lines reside (**Figure 1-3a**).

![Inode pointer mechanics for cp, mv, and rm paired with log-scale 4 KiB block writes on a 24 GiB FASTQ.gz file](../assets/figures/ch01_fig03_inode_cp_mv_rm.png)

**Figure 1-3. Inode pointer mechanics and four-kibibyte block I/O costs across copy, move, and irreversible deletion.** (a) Starting from directory entry `granite.txt` referencing `inode #4821` and its underlying data blocks, `cp` allocates a new inode (`#4822`) and copies every data block, same-volume `mv` repoints only the directory entry to `toteBag/Clue12_5.txt` while preserving `inode #4821`, and `rm` unlinks the entry irreversibly with no recycle bin once link count drops from 1 to 0. (b) On a 24 GiB compressed `FASTQ.gz` archive (500 MB/s reference SSD), `cp` writes 6,291,456 four-kibibyte blocks (+24 GiB, 49.2 s), whereas same-volume `mv` (0 GiB) and `rm` (−24 GiB) modify a single metadata block in under 1 ms.

Three everyday shell commands manipulate this directory-to-inode layer in fundamentally different ways. Executing `cp` creates a brand-new directory entry, allocates a fresh inode (`#4822`), and copies every single 4 KiB data block from source to destination (`O(N)` work proportional to file size). On a single 24 GiB compressed `FASTQ.gz` file, `cp` must write `24 × 1,073,741,824 / 4,096 = 6,291,456` four-kibibyte blocks, consuming an additional +24 GiB of storage and requiring roughly 49.2 s on a 500 MB/s SSD (**Figure 1-3b**). By contrast, executing `mv` within the same filesystem volume—such as relocating and renaming Bukhansan's `granite.txt` into `~/toteBag/Clue12_5.txt`—merely updates one directory entry pointer to reference the unchanged `inode #4821`. Because zero data blocks are duplicated, same-volume `mv` writes a single metadata block, adds 0 GiB of disk usage, and finishes in under 1 ms (`O(1)` time). Moving a file across two separate physical volumes or network mounts falls back to a full block copy followed by an unlink, so analysts keep working scratch directories on the same storage filesystem whenever possible.

<iframe src="../assets/animations/ch01-inode-cp-mv-rm.html" title="How cp, same-volume mv, and rm transform directory entries, inodes, and data blocks" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation comparing cp allocating a new inode and copying 6.29 million blocks, same-volume mv repointing an existing inode in under one millisecond, and rm unlinking a file irreversibly with no recycle bin](../assets/animations/ch01-inode-cp-mv-rm.png)

</iframe>

Tracking directory entries alongside the underlying inode table separates three operations that look similar at the prompt: `cp` allocates a new inode and copies all 6,291,456 four-kilobyte blocks of a 24 GiB `FASTQ.gz` file, same-volume `mv` redirects the directory entry to `toteBag/Clue12_5.txt` while leaving `inode #4821` and its data blocks untouched, and `rm` drops the link count from 1 to 0 with no undo or recycle bin.

The third operation, `rm`, carries the highest operational risk in bioinformatics. Unlike a desktop trash folder, Unix `rm` calls the kernel `unlink` operation directly: it removes the directory entry and decrements the inode's link count. The moment the link count reaches zero (and no running process holds the file open), the filesystem marks every data block as free for immediate reuse, returning 24 GiB of space in under 1 ms with no recycle bin and no undo command (**Figure 1-3a–b**). The Hongdae stage of the Seoul tutorial stages this lesson safely on a decoy file (`rm falseClue11.txt`), reinforcing why raw sequencing archives should stay write-protected and backed up before any cleanup command runs.

---

## Compression and Standard Input–Output Streams

Raw omics files are overwhelmingly plain text or structured binary blocks designed for sequential streaming. Each sequencing read in a `FASTQ` file occupies four text lines recording the read identifier, nucleotide sequence, separator line, and ASCII-encoded Phred base quality scores ([Cock et al. 2010, Nucleic Acids Research](https://doi.org/10.1093/nar/gkp1137)). Alignments and variant records follow the same sequential logic in `SAM`/`BAM` ([Li et al. 2009, Bioinformatics](https://doi.org/10.1093/bioinformatics/btp352)) and tab-delimited `VCF` files ([Danecek et al. 2011, Bioinformatics](https://doi.org/10.1093/bioinformatics/btr330)). Because DNA alphabets contain only four dominant bases and quality scores cluster around high values, lossless `gzip` compression exploits local repetition to shrink text files dramatically. In our 30x human whole-genome sequencing benchmark, `gzip` compresses a 210 GiB uncompressed single-sample `FASTQ` file down to 60 GiB, a 3.5× storage reduction (−71.4%, **Figure 1-4b**, upper panel). Decompressing small archives in place with `gunzip`—just as the Gwanghwamun stage unpacks `Clue03_A.txt.gz`—is practical for kilobyte notes, yet decompressing hundreds of 60 GiB cohort genomes to disk quickly exhausts laboratory storage arrays.

![Standard file descriptor routing for FD 0, FD 1, and FD 2 beside 30x WGS compression ratios and 3-mode peak RAM benchmarks](../assets/figures/ch01_fig04_compression_and_streams.png)

**Figure 1-4. Standard file descriptor routing and constant-memory streaming across compressed whole-genome sequencing archives.** (a) A Unix process reads `FD 0 (STDIN)` and separates normal data on `FD 1 (STDOUT)` (routed to overwrite `>`, append `>>`, or an in-memory 64 KiB pipe `|`) from diagnostic messages on `FD 2 (STDERR)`, preventing error logs from contaminating downstream data. (b) For a single 30x human WGS `FASTQ` sample, `gzip` compression reduces storage 3.5× from 210 GiB to 60 GiB (−71.4%), and streaming `zcat | grep | wc -l` holds peak RAM at 64 KiB with 0 GiB extra disk, a 3.44 × 10⁶-fold memory reduction relative to decompressing and loading all 210 GiB into RAM.

Unix solves both storage bloat and tool composability by attaching three standardized byte channels, numbered file descriptors `0`, `1`, and `2`, to every running process ([Ritchie & Thompson 1974, Communications of the ACM](https://doi.org/10.1145/361011.361061); **Figure 1-4a**). Every process reads incoming bytes from the **standard input stream** (`FD 0`, `STDIN`), emits primary computation results onto the **standard output stream** (`FD 1`, `STDOUT`), and sends status reports, progress counters, and warning messages onto the separate **standard error stream** (`FD 2`, `STDERR`).

Separating `FD 1` from `FD 2` is not cosmetic. When a genomics aligner or variant caller streams millions of formatted records onto `STDOUT` while reporting missing contigs or memory warnings onto `STDERR`, the diagnostic lines stay on the terminal or flow into a dedicated error log (`2> errors.log`) without ever injecting malformed text into the primary data stream. Without that strict two-channel boundary, a single warning line printed mid-run would break column parsing in every downstream statistical program.

### Pipes, Redirection, and Constant-Memory Streaming

Default terminal output scrolls across the screen and vanishes once the window closes. **Stream redirection** rewires a process's file descriptors to files on disk before execution begins. At the Banpo Bridge stop of the Seoul tutorial, running `perl Clue06.pl` prints the next clue to the screen, whereas `perl Clue06.pl > Clue06_J.txt` redirects `FD 1 (STDOUT)` into a new file (`>` creates or silently overwrites any existing target, while `>>` appends to the end of an existing log file). Because `FD 2 (STDERR)` remains untouched unless redirected explicitly with `2>`, error diagnostics stay visible on screen or enter a separate log file (**Figure 1-4a**).

Chaining two programs directly in memory eliminates temporary files altogether. A **Unix pipe** (`|`) connects the `STDOUT` of an upstream command straight into the `STDIN` of a downstream command through a fixed-size kernel memory buffer (64 KiB on modern Linux systems). Both processes execute concurrently: as soon as the upstream command writes a small block of decompressed bytes, the downstream filter consumes it, counts or matches what it needs, and discards the rest.

Comparing three ways to count matching reads in a 60 GiB compressed 30x WGS `FASTQ.gz` archive demonstrates why streaming pipelines define scalable genomics (**Figure 1-4b**, lower panel). Decompressing the file to disk and loading the entire 210 GiB text representation into memory demands +210 GiB of extra disk space and 210 GiB (`215,040 MiB`) of peak RAM, immediately crashing typical workstations and shared login nodes. Decompressing to disk and scanning line by line cuts peak RAM to `1.0 MiB` while still wasting +210 GiB of temporary storage. Streaming `zcat sample.fastq.gz | grep pattern | wc -l` writes 0 GiB of extra disk and holds peak memory at the 64 KiB (`0.0625 MiB`) kernel pipe buffer, a 3.44 × 10⁶-fold (`3,440,640`-fold) reduction in peak RAM while producing the exact same count.

<iframe src="../assets/animations/ch01-streams-redirection-pipe.html" title="Separating STDOUT and STDERR across redirection and constant-memory Unix pipes" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation routing FD 0 STDIN through a Unix process into FD 1 STDOUT redirection or a 64 KiB pipe while keeping FD 2 STDERR separate, contrasting 210 GiB full-file loading against 64 KiB streaming](../assets/animations/ch01-streams-redirection-pipe.png)

</iframe>

Tracing file descriptors `0 (STDIN)`, `1 (STDOUT)`, and `2 (STDERR)` demonstrates why redirection (`>` into `Clue06_J.txt`) captures program results without mixing warning messages into the output file, and why chaining `zcat | grep | wc -l` streams a 60 GiB compressed 30x WGS `FASTQ.gz` through a fixed 64 KiB kernel pipe buffer instead of expanding 210 GiB to disk or loading 210 GiB into RAM.

Production sequencing tools exploit this exact pipe architecture at every stage. Read aligners such as `bwa` and `minimap2` emit `SAM` records to `STDOUT` so `samtools` can compress, sort, and index alignments into `BAM` on the fly without ever materializing hundreds of gigabytes of uncompressed alignment text on disk ([Li et al. 2009, Bioinformatics](https://doi.org/10.1093/bioinformatics/btp352)).

---

## Streaming Inspection and Pattern Matching Across Large Files

Inspecting gigabyte-scale text files requires viewports that never pull an entire file into memory. Four core streaming utilities illustrate distinct memory and termination behaviors across the final Seoul clues (**Figure 1-5a**). Running `cat Clue13_W.txt` streams all 504 lines sequentially in fixed I/O chunks to `STDOUT`, which works well for short notes or concatenating file shards yet floods the terminal when hundreds of lines intervene. Running `head -n 10 Clue13_W.txt` emits lines 1 through 10 and exits immediately after reading the tenth newline without touching the remainder of the file, ideal for checking `VCF` or `FASTQ` headers in milliseconds.

![Four bounded-memory streaming viewports beside a log-scale filter cascade comparing a 4.5-million-line WGS VCF with xMarksTheSpot.txt](../assets/figures/ch01_fig05_streaming_tail_and_grep.png)

**Figure 1-5. Bounded-memory file viewports and linear streaming filter cascades from clues to whole-genome variants.** (a) Four matched file viewports contrast `cat` (streaming all 504 lines of `Clue13_W.txt` in chunks), `head -n 10` (emitting lines 1–10 with early exit), `tail -n 10` (retaining a 10-line ring buffer to emit lines 495–504, 1.98%), and `grep polly` (scanning 892 lines of `xMarksTheSpot.txt` to emit data line 564, file line 567, `polly 42`, 0.11%). (b) On a shared logarithmic line-count axis, sequential streaming filters compress a 30x WGS `VCF` from 4,500,142 raw lines through 4,500,000 variant rows, 4,185,000 `PASS` variants (93.0%), and 46,200 coding variants (1.03%) down to 312 rare high-impact candidates (0.007%), mirroring the 889-to-1 (0.11%) `grep` reduction on `xMarksTheSpot.txt`.

At the Seongsu landmark, `Clue13_W.txt` hides its final instruction below 500 blank lines, so `head -n 10` shows only empty space. Running `tail -n 10 Clue13_W.txt` solves this problem with a **ring buffer**, a fixed-capacity circular queue holding only the most recent `k` lines seen so far. As `tail` scans lines 1 through 504 (or seeks backward from the end of a regular file), each new line overwrites the oldest slot in the 10-line buffer; when the end of the file arrives, only lines 495 through 504 (1.98% of the file) remain in memory and print cleanly. Checking the tail of a cluster job log verifies completion markers and exit summaries in constant memory even when a run emits millions of progress lines.

At the Gwangjang Market finale, `xMarksTheSpot.txt` holds 892 lines (3 header lines plus 889 data rows) containing the brass lock combination. Running `grep polly xMarksTheSpot.txt` streams the file line by line in linear `O(L)` time, testing each row against the search pattern and immediately discarding the 888 non-matching rows to emit only data row 564 (file line 567): `polly 42` (0.11% of data records). Interactive pagers such as `less` combine bounded viewport scrolling with forward pattern search (`/pattern`) when an analyst needs to browse context around a match without editing the file.

<iframe src="../assets/animations/ch01-tail-grep-window.html" title="Inspecting file tails with a 10-line ring buffer and filtering records linearly with grep" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation showing tail -n 10 sliding a 10-line ring buffer past 500 blank lines in Clue13_W.txt and grep polly streaming through 889 records in xMarksTheSpot.txt to emit file line 567 (polly 42)](../assets/animations/ch01-tail-grep-window.png)

</iframe>

Running `tail -n 10` on `Clue13_W.txt` slides a 10-line ring buffer across 500 empty lines so only lines 495 through 504 (1.98% of the file) are retained to reveal the final cipher instructions, and running `grep polly` on `xMarksTheSpot.txt` tests each of the 889 data lines once in linear time to emit only data line 564 (file line 567 of 892, `polly 42`, 0.11%).

Whole-genome variant triage follows the exact same linear streaming filter cascade at a five-thousand-fold larger scale (**Figure 1-5b**). A single 30x human WGS `VCF` begins with 4,500,142 raw lines (142 metadata header lines prefixed by `#` plus 4,500,000 variant records; [Danecek et al. 2011, Bioinformatics](https://doi.org/10.1093/bioinformatics/btr330)). Stripping header lines leaves 4,500,000 variant rows; retaining quality-passing `FILTER` `PASS` records leaves 4,185,000 variants (93.0%); restricting to coding or exonic regions leaves 46,200 variants (1.03%); and filtering for rare high-impact candidates yields 312 variants (0.007%). Each stage reads one line at a time, holds memory nearly constant, and hands a clean stream to downstream statistical modeling.

---

## Plain-Text Scripts, Command History, and Genomic Data Sharing

Interactive exploration is only half of computational reproducibility. Typing forty commands by hand leaves no verifiable recipe unless those commands are recorded in plain-text scripts, versioned alongside parameter settings, and executed non-interactively ([Sandve et al. 2013, PLoS Computational Biology](https://doi.org/10.1371/journal.pcbi.1003285)). In the Seoul tutorial, writing the discovered key `42` into `key.txt` with a plain-text editor (`nano`) or stream redirection (`echo 42 > key.txt`) and invoking `perl openLock.pl` mirrors how bioinformatics pipelines store parameter files, sample manifests, and executable scripts as transparent, line-oriented ASCII or UTF-8 text rather than opaque binary documents. Plain-text scripts allow exact line-by-line diff inspection (`diff`, `git diff`) and deterministic re-execution across months or years.

Structuring project directories consistently makes scripts readable to collaborators and future analysts ([Noble 2009, PLoS Computational Biology](https://doi.org/10.1371/journal.pcbi.1000424)). Gathering every collected clue inside `~/toteBag` during the Seoul hunt separates curated outputs from the 15,874-directory search maze, just as an omics workspace separates read-only `data/` inputs, versioned `src/` scripts, and rebuildable `results/` outputs. Across all fourteen stages, reading the final letter or digit of clues 01 through 13 in order spells `G-W-A-N-G-J-A-N-G-5-N-5-W`, mapping directly to `gwangjang/northFiveSteps/westFiveSteps` and uniting the full Unix command vocabulary with everyday genomics operations (**Table 1-1**).

**Table 1-1. Fourteen-stage Seoul Unix Treasure Hunt curriculum mapped to core Unix concepts and omics workflows.**

| Stage | Seoul landmark | Target file and cipher code | Core Unix operation | Omics pipeline parallel |
|---:|---|---|---|---|
| 1 | Home (`~`, `/home/explorer/seoulHunt`) | `Clue01_G.txt` (`G`) | `cat`, `mkdir toteBag`, `cp`, `ls`, `cd` | Separating read-only raw data, scripts, and result directories |
| 2 | `namsanTower/westThreeSteps/southFiveSteps` | `Clue02_W.txt` (`W`) | Relative `cd ../../..` and `cp` | Traversing nested cohort, batch, and sample directory trees |
| 3 | `gwanghwamun/northTwoSteps/westFourSteps` | `Clue03_A.txt.gz` (`A`) | `gunzip` decompression | Handling `.fastq.gz`, `.vcf.gz`, and BGZF sequencing archives |
| 4 | `insadong/southFiveSteps/westOneStep` | `Clue04_N_78.txt` (`N`, 1 of 101) | `ls -la`, `ls -lS` byte-size audit | Catching silent 0-byte out-of-memory failures across cohort jobs |
| 5 | `hangangPark/westThreeSteps/northTwoSteps` | `Clue05_G.txt` (`G`) | Root-anchored absolute `cd /home/...` | Referencing fixed reference genomes and binaries in batch scripts |
| 6 | `banpoBridge/eastOneStep/southOneStep` | `Clue06.pl` to `Clue06_J.txt` (`J`) | `perl` execution and `STDOUT` `>` | Capturing tool results to disk while keeping diagnostics on `STDERR` |
| 7 | `bukchon/northFiveSteps/westOneStep` | `Clue07_A.txt` (`A`) | `Tab` auto-completion introduction | Preventing spelling errors in long flowcell and sample identifiers |
| 8 | `seoulForest/northFiveSteps/atThreeOClock...` | `Clue08_N.txt` (`N`) | Single-Tab LCP (`96` to `18` keys) | Navigating deep annotation paths with 81.2% fewer keystrokes |
| 9 | `cheonggye/eastThreeSteps/closeEyes...` | `Clue09_G.txt` (`G`) | Single-Tab LCP (`89` to `14` keys) | Avoiding silent transcription errors in verbose filenames |
| 10 | `lotteTower/westFiveSteps/atSunrise...` | `Clue10_5.txt` (`5`) | Single-Tab LCP (`90` to `14` keys) | Fast deterministic path resolution across multi-assay runs |
| 11 | `hongdae/northOneStep/eastFourSteps` | `falseClue11.txt`, `Clue11_N.txt` (`N`) | Irreversible `rm` (no recycle bin) | Guarding irreplaceable raw `FASTQ.gz` files against accidental unlink |
| 12 | `bukhansan/southTwoSteps/westFourSteps` | `granite.txt` to `Clue12_5.txt` (`5`) | Same-volume `O(1)` `mv` and rename | Relocating 24 GiB archives without duplicating 6.29 million blocks |
| 13 | `seongsu/southThreeSteps/eastOneStep` | `Clue13_W.txt` (`W`, 504 lines) | `tail` 10-line ring-buffer check | Inspecting job completion logs without loading multi-million-line files |
| 14 | `gwangjang/northFiveSteps/westFiveSteps` | `xMarksTheSpot.txt` (`polly 42`), `key.txt`, `openLock.pl` | `grep`, `nano` or `>`, `perl` | Streaming `VCF` filtering, reproducible scripts, and open data sharing |

Opening the brass-locked wooden chest at Gwangjang Market (`cat openTheBox.txt`) reveals a golden scroll celebrating the 2003 Fort Lauderdale Agreement and modern open genomic data stewardship. That community compact—later expanded by the Toronto statement on prepublication data release ([Toronto International Data Release Workshop Authors 2009, Nature](https://doi.org/10.1038/461168a))—established that large-scale reference sequencing datasets serve the entire scientific community best when released rapidly with clear provenance and fair attribution. Contemporary data stewardship formalizes those norms through the **FAIR principles** (Findable, Accessible, Interoperable, and Reusable), requiring persistent identifiers, standardized machine-readable metadata, and documented computational provenance ([Wilkinson et al. 2016, Scientific Data](https://doi.org/10.1038/sdata.2016.18)). Every habit taught in a shell workflow—clean directory layouts, plain-text scripts, checksummed archives, and reproducible filtering logs—directly enables FAIR omics science.

---

## Interactive Seoul Unix Treasure Hunt

The concepts examined across tree addressing, metadata audits, inode mechanics, stream redirection, and linear pattern search come together inside a self-contained virtual Unix terminal embedded directly below. Moving the tutorial that Stephan Sanders and I created for the MBL workshop to Seoul, this edition constructs the full 15,874-directory filesystem locally inside the browser with zero external server dependencies.

<iframe src="../assets/interactive/ch01-seoul-unix-treasure-hunt.html" title="Seoul Unix Treasure Hunt: interactive 15,874-directory virtual terminal" loading="lazy" style="display:block;width:100%;height:650px;margin:1.5em 0 1em;border:0">

![Interactive Seoul Unix Treasure Hunt virtual terminal showing two completed clues at Namsan Tower alongside Nabi hint guidance, progress cipher, and core Unix command reference](../assets/interactive/ch01-seoul-unix-treasure-hunt.png)

</iframe>

Executing the fourteen stages inside the virtual filesystem links every command in **Table 1-1** to live directory state: `ls -la` reports the exact 22 POSIX hard links on `namsanTower/`, `Tab` completion resolves the 56-character Seoul Forest leaf and sibling paths via longest common prefix, `gunzip` unpacks `Clue03_A.txt.gz` at Gwanghwamun, `ls -lS` surfaces the lone 312-byte file among 100 zero-byte decoys at Insadong, `perl Clue06.pl > Clue06_J.txt` redirects `STDOUT` at Banpo Bridge, `rm` and `mv` contrast irreversible unlinking at Hongdae with single-step relocation at Bukhansan, and `tail` plus `grep polly` extract key `42` from `xMarksTheSpot.txt` to unlock `openTheBox.txt` at Gwangjang Market. The embedded terminal supports both English and Korean sessions, command-history recall, `less` paging, and an inline `nano` text editor; the standalone original web version remains accessible at [https://joonan30.github.io/treasurehunt-web/](https://joonan30.github.io/treasurehunt-web/).

---

## Command-Line Pitfalls and Safeguards in Omics Workflows

Synthesizing the fourteen Seoul stages reveals four operational pillars that govern nearly every day-to-day bioinformatics session (**Figure 1-6a**): navigating rooted trees and auditing metadata, handling compressed formats and standard streams, combining `Tab` completion with inode-safe file operations, and applying bounded-memory search alongside plain-text provenance. Profiling typical command frequencies across a routine WGS or RNA-seq workflow shows a striking asymmetry (**Figure 1-6b**): read-only inspection commands (`ls -la`, `cd`/`pwd`, `grep`, `head`/`tail`, `cat`/`zcat`, `less`) dominate daily usage (9 to 18 invocations per run), create-or-transform steps (`perl`/scripts, `mkdir`, `cp`, `gunzip`) occur moderately (4 to 8 times), and destructive or state-mutating commands (`mv`, `rm`) occur least often (3 to 7 times) yet account for the majority of irreversible data-loss incidents.

![Four conceptual pillars of the Seoul Unix curriculum paired with a 12-command omics workflow frequency and reversibility profile](../assets/figures/ch01_fig06_seoul_hunt_omics_workflow.png)

**Figure 1-6. Four conceptual pillars of the Seoul Unix curriculum and operational safety profile across omics pipelines.** (a) The 14 Seoul Unix Treasure Hunt stages organize into four progressive pillars (Tree & Metadata, Compression & Streams, Completion & Inode Safety, and Streaming Search & Sharing) converging on `gwangjang/northFiveSteps/westFiveSteps` (`GWANGJANG 5N 5W`). (b) Ranking 12 core Unix commands by typical invocations per WGS or RNA-seq workflow (from 18 calls for `ls -la` down to 3 for `rm`) separates frequent read-only inspection (marine) and create-or-transform steps (sky) from low-frequency, high-consequence mutations (amber).

Recognizing the five recurring failure modes behind those high-consequence operations protects both experimental datasets and statistical conclusions (**Table 1-2**).

**Table 1-2. Five high-consequence shell pitfalls in omics pipelines and their operational safeguards.**

| Pitfall | Mechanism of failure | Concrete omics consequence | Preventive safeguard |
|---|---|---|---|
| Silent zero-byte output | Process killed by out-of-memory limit after opening target file handle | Downstream merge silently drops 3 of 96 WGS samples or biases allele counts | Audit file sizes (`ls -lS`, non-zero byte checks) and non-zero exit codes before merging |
| Accidental `>` clobber | Single `>` truncates an existing output file to 0 bytes before writing begins | Overwriting a completed alignment or merged cohort summary with a test run | Write to dated or temporary filenames, enable `noclobber`, or append logs with `>>` |
| Irreversible `rm` / wildcard error | Kernel `unlink` frees inode blocks with zero recycle bin; stray space in `*` matches all files | Permanent loss of raw `.fastq.gz` reads or intermediate matrices | Keep raw data read-only (`chmod -R a-w`), preview wildcards with `ls`, and avoid casual `rm -rf` |
| Uncompressed expansion (`gunzip`) | Materializing full ASCII `FASTQ` or `SAM` copies on disk | Expanding 60 GiB `.fastq.gz` to 210 GiB fills shared cluster quotas mid-run | Stream directly via `zcat`, `bgzip`, `samtools`, and `|` pipes in 64 KiB kernel buffers |
| Unrecorded interactive edits | Running ad hoc filter commands interactively without saving a script or parameter log | Reviewers and collaborators cannot reproduce the final 312 candidate variants | Capture every step in versioned plain-text scripts with input checksums and tool versions |

Command-line mastery is a necessary foundation rather than a sufficient guarantee of valid biology. A flawlessly scripted Unix pipeline can still feed poorly calibrated base qualities, misaligned paralogous reads, confounded processing batches, or unadjusted multiple-testing artifacts into downstream models if the underlying measurement process and statistical assumptions go unchecked. Pairing disciplined shell safeguards—non-zero byte audits, explicit exit-status checks, constant-memory streaming, and transparent plain-text provenance—with rigorous probabilistic modeling turns raw sequencing files into trustworthy biological inference.
