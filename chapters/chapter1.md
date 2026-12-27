# Chapter 1. Unix Commands and File Systems for Omics Analysis

Vibe coding with AI agents has spread quickly, and biology undergraduates can now run an omics analysis with little effort. Describe the analysis in plain words, and an agent writes the code, runs it, and saves the results as files. Where did those files go? Which files did the agent read, and which ones could it delete? Answering these questions requires an understanding of how the agent works, and the two central ideas are Unix and the file system.

Think of a file system as a house. Folders, which Unix calls directories, are the rooms, and files are the things kept in them. A room can contain smaller rooms, just as a folder can contain other folders. The address that leads from the front door, through each room, to one particular drawer is a path. Unix is the caretaker of the house. It finds things, moves them, throws them away, and checks who holds the key to each room. In technical terms, Unix is an operating system created at Bell Laboratories ([Ritchie & Thompson 1974, Communications of the ACM](https://doi.org/10.1145/361011.361061)), and today's macOS and Linux follow its design.

Commands are the short requests we make to the caretaker. `ls` asks what is in this room, and `cd` asks to go to another one. The program that takes the commands we type and passes them to the system is the **Unix shell**. An agent uses the same commands. When it works on your computer, it usually carries your keys, meaning the permissions of your account, so it can enter the rooms that you can enter. Its own settings may confine it to fewer.

To make these computing foundations concrete before introducing sequencing chemistry and statistical inference, we explore a constructed 15,874-directory virtual landscape modeled after thirty-three Seoul landmarks (`Seoul Unix Treasure Hunt`). The treasure hunt began as a Unix tutorial that my former advisor, Stephan Sanders, and I created for a Neurogenomics workshop at the Marine Biological Laboratory (MBL). Each stop in the Seoul maze practices something that omics work asks for every day, such as finding a folder, reading a file, or checking who is allowed to change it.

---

## Folders, Paths, and the Working Directory

Suppose an agent reports that it saved a table as `results/output.csv`, yet the folder open on your screen contains no such file. The report may be correct and still leave you lost, because it gives directions without a starting point. Which `results` folder does it mean?

Unix keeps every file in a single tree that starts at the root directory, written `/`. A terminal is the window in which you type commands to the shell, and on a Mac it is the app called Terminal. A Finder window and a path typed in a terminal are two views of the same tree. For an account named `mina`, the Downloads folder that Finder shows is `/Users/mina/Downloads`. On a Linux server, the files of the same account would usually sit under `/home/mina`. This folder that belongs to your account is the **home directory**, and `~` is its short name. Windows uses drive letters such as `C:` instead, and Windows Subsystem for Linux adds a Linux tree beside them.

A shell always stands in one folder, called the **working directory**, and `pwd` prints its path. An agent stands somewhere too, usually in the project folder where it was started. A path without a leading `/` or `~` is read from that place. If the agent was working in `/Users/mina/project`, then `results/output.csv` means `/Users/mina/project/results/output.csv`. When a file seems to be missing, ask the agent for its working directory or for the full path of the file.

The Seoul treasure hunt uses a larger tree (**Figure 1-1a**). Its home directory, `/home/explorer/seoulHunt`, holds 33 landmarks such as `namsanTower` and `hangangPark`. Each landmark has 20 folders named for a direction and a number of steps, and each of those holds 23 more. Counting the home directory itself, the total is `1 + 33 + 660 + 15,180 = 15,874` folders. Opening them one window at a time would take days. With an address, you can reach any of them in one line.

![Tree of the Seoul treasure hunt with a relative route, an absolute route and typing counts with and without Tab](../assets/figures/ch01_fig01_seoul_tree_and_paths_v4.png)

**Figure 1-1. Paths through the 15,874 folders of the Seoul treasure hunt.** (a) The home directory (`~`) branches into 33 landmarks, 20 first steps, and 23 second steps. The amber dashed route is relative. It climbs three levels from a folder inside Namsan Tower to the home directory and descends to Gwanghwamun. The blue solid route is absolute. It starts at the root (`/`) and passes through the home directory, so it leads to Hangang Park from any working directory. The folders between the root and the home directory are not drawn. (b) Three long paths need 96, 89, and 90 characters when typed in full (amber) and 18, 14, and 14 keystrokes with `Tab` (blue).

A **relative path** starts from the working directory. One dot (`.`) means the present folder, and two dots (`..`) mean the folder one level up. From `namsanTower/westThreeSteps/southFiveSteps`, the command `cd ../../../gwanghwamun/northTwoSteps/westFourSteps` climbs three levels to the home directory and then goes down three levels. Relative paths written inside a project still work after the whole project folder moves to another computer. They fail when the command is run from the wrong place.

An **absolute path** starts at `/` and leads to the same place wherever you stand. The command `cd /home/explorer/seoulHunt/hangangPark/westThreeSteps/northTwoSteps` works from any folder in the hunt. The same path is useless on another computer whose home directory has a different name. That is why a script, a file of saved commands, often stops on a server if an agent wrote it on your laptop with `/Users/mina` inside.

Two kinds of names cause trouble for beginners. A name that starts with a dot is hidden, so plain `ls` leaves it out and `ls -a` shows it. Many projects keep passwords and API keys, which are passwords for online services, in a hidden file called `.env`, and an agent that can read the folder can usually read that file as well. A name that contains a space is the other problem. The shell reads `my data` as two names, so the path must be written in quotes, as in `cd "my data"`. Names such as `my_data` avoid the question.

### Letting Tab Finish a Name

Long names are easy to mistype. After you type the first few letters, press `Tab` and the shell completes the name if only one candidate remains. Typing `seou` and pressing `Tab` gives `seoulForest`, because `seochon` and `seongsu` no longer match (**Figure 1-1b**). If nothing appears, either no name matches or several still do. Most shells list the remaining candidates when you press `Tab` again. No match usually means that you are in a different folder from the one you had in mind, or that a capital letter is wrong.

<iframe src="../assets/animations/ch01-path-traversal-tab.html" title="Traversing a 15,874-directory Seoul tree with relative paths, absolute paths, and Tab completion" loading="lazy" style="display:block;width:100%;height:430px;margin:1.5em 0 1em;border:0">

![Two-panel animation showing relative and absolute routes across the Seoul tree and Tab completing a 96-character path in 18 keystrokes](../assets/animations/ch01-path-traversal-tab.png)

</iframe>

Typed in full, the path to the clue in Seoul Forest takes 96 characters. With `Tab`, it takes 18 keystrokes.

---

## Commands for Everyday Work

A command line has up to three parts separated by spaces. In `ls -l raw`, the command is `ls`, the option `-l` asks for a detailed list, and `raw` is the folder to look at. Suppose the account `mina` has a folder called `project` that contains a text file and a folder of raw data. **Table 1-1** follows twelve commands typed there one after another. The prompt in the table is the short text that the shell prints in front of the cursor, and it usually shows the present folder.

**Table 1-1. Twelve commands typed in order inside a small project folder.**

| You type | What it does | What appears |
|---|---|---|
| `pwd` | Prints the working directory | `/Users/mina/project` |
| `ls` | Lists the names in this folder | `notes.txt  raw` |
| `cat notes.txt` | Prints a whole file | `Sample 3 was sequenced twice.` |
| `less notes.txt` | Opens a file one screen at a time | The file fills the screen until you press `q` |
| `mkdir results` | Makes a folder | Nothing |
| `cp notes.txt results/copy.txt` | Copies a file, leaving two | Nothing |
| `cd results` | Moves into a folder | Nothing, but the prompt changes |
| `mv copy.txt plan.txt` | Renames a file, leaving one | Nothing |
| `ls` | Lists the names in this folder | `plan.txt` |
| `rm plan.txt` | Deletes a file | Nothing |
| `cd ..` | Moves up one level | Nothing, but the prompt changes |
| `ls` | Lists the names in this folder | `notes.txt  raw  results` |

Six of the twelve print nothing. Unix is quiet when a command succeeds and speaks when it fails, so a beginner who sees no message often runs the same command again. Use `ls` to see what changed.

Three pairs are worth separating. `cat` prints everything at once, which suits a short note, while `less` suits a file of ten thousand lines. In `less`, the space bar moves forward, `b` moves back, `/` searches, and `q` leaves. `cp` keeps the original, while `mv` does not. Both take the existing file first and the destination second. `mv` also does two jobs, because on one disk Unix treats a new name and a new folder as the same kind of change. Last, `mkdir` makes a folder and `rm` deletes files. `rm` refuses a folder unless you add `-r`, which deletes the folder with everything inside it.

`man ls` opens the manual for `ls`, and `Ctrl+C` stops a command that is taking too long.

---

## Users and Permissions

Several people can use one Unix computer, and programs use it on their behalf. Unix keeps them apart with accounts. `whoami` prints the name of yours. Every file belongs to one account, its owner, and to one group, such as the members of a laboratory. When a program asks to open a file, the permission check does not consider what the program is for. It considers which account the program is running under.

`ls -l` shows the answer for each file (**Figure 1-2a**). The first character is `d` for a folder and `-` for an ordinary file. The next nine are the **file permission bits**, three each for the owner, the group, and everyone else. In every set of three, `r` allows reading, `w` allows writing, `x` allows execution, and `-` marks a permission that is absent. A file marked `-rw-r--r--` can be changed by its owner and only read by the others.

![Fields of one ls -l line beside the folders that an agent can reach with the account mina](../assets/figures/ch01_fig02_accounts_and_permissions_v2.png)

**Figure 1-2. File permissions and the reach of an account.** (a) One line of `ls -l` gives the type, permissions, number of links, owner, group, size in bytes, time of last change, and name. The nine permission letters are read in threes, and the sum of each set gives one digit of 644. (b) You and an agent started in your terminal both act as the account `mina`. The arrow marks a folder where the account can write, and the bars mark folders that refuse changes. The owner of `raw` can remove the bar with `chmod u+w`. The folder `/etc` belongs to `root`, and a command run with `sudo` passes the bar.

For a folder, the same letters mean something slightly different. `r` lets you list the names inside, `x` lets you enter, and `w` lets you add, rename, or delete the files in it. Deletion therefore depends on the folder. A read-only file inside a writable folder can still be deleted, which surprises even experienced users. To protect raw data, remove the write permission from the folder as well as from the files.

The owner changes permissions with `chmod`. `chmod u+w notes.txt` lets the owner (`u`, for user) write, and `chmod a-w notes.txt` removes the write permission from all three sets. Agents often use numbers instead. Read counts 4, write 2, and execute 1, and each digit is the sum for one set, so `644` is `rw-r--r--` and `755` is `rwxr-xr-x`. The number `777` lets every account on the computer change the file. An agent may propose it to make an error go away, and it is rarely the right repair.

One account stands outside these rules. The **root user** is the administrator, who owns the system folders and can read or change nearly everything. If you type `mkdir /etc/test` with an ordinary account, Unix answers `Permission denied`. Nothing is broken. The folder belongs to someone else.

### What an Agent Can Do with Your Account

When you start an agent in your own terminal, its commands normally run under your account. If the agent runs `whoami`, the answer is your name. Unix itself then sees no difference between the two of you. Any file that you can read, change, or delete is open to the agent too, including files outside the project, such as last year's thesis in another folder (**Figure 1-2b**).

The agent's own program can set a narrower limit. Many ask for your approval before they run a command or edit a file. Some run commands in a sandbox, a closed area that allows writing only in the project folder or blocks the network. macOS adds a check of its own and may ask whether the terminal can open your Documents folder. An agent that runs in the cloud works on another computer and sees only the files placed there. These limits depend on the tool and its settings, so two agents on the same laptop can have different reach. Look at the setting before the first task, and look again after choosing an option such as "always allow."

A read-only mark is a weaker limit than it appears. It stops `cp` and `>` from overwriting the file, but `mv` can still replace it if the folder is writable. It also cannot stop a program that runs under the owner's account and types `chmod u+w` first, because the owner is allowed to do that. Raw sequencing files need a second copy that this account cannot change, for example on storage managed by someone else.

`sudo` goes in the opposite direction. It runs one command as root, usually after asking for your password, and the ordinary permissions no longer hold that command back. It works only for accounts that the administrator has allowed, which often excludes students on a shared server. Before approving it, read the whole command and find the path that it will change. Then ask why an administrator is needed at all. Adding software to a project of your own usually needs no administrator. `Permission denied` is often a sign that the command is aimed at the wrong folder, and `sudo` would carry out the mistake.

---

## The Seoul Unix Treasure Hunt

The hunt starts with one file in the home directory, a letter from a mapmaker. Read it with `cat Clue01_G.txt`, and it tells you where to go next. There are 13 clues and a locked box. Make a folder called `toteBag` in the home directory and collect each clue there, because the names of the clues matter at the end. The terminal is a pretend computer inside the page. Nothing you delete there touches your own files. The Reset button erases your progress and starts the hunt again.

<iframe src="../assets/interactive/ch01-seoul-unix-treasure-hunt.html" title="Seoul Unix Treasure Hunt: a practice terminal with 15,874 folders" loading="lazy" style="display:block;width:100%;height:610px;margin:1.5em 0 1em;border:0">

![Practice terminal of the Seoul Unix Treasure Hunt after two clues, with a hint, a progress list and a short command reference](../assets/interactive/ch01-seoul-unix-treasure-hunt.png)

</iframe>

Each stage practices one or two operations that return in omics work (**Table 1-2**). The clues introduce `gunzip`, `>`, `tail`, and `grep` when you need them, and the later sections explain them. In stage 14, `nano` is a simple text editor. At stage 11, Unix refuses to delete a file. Read the permissions of the folder before trying anything stronger, and notice whose account removes the lock. The terminal knows only the commands in its own list, but it applies permissions as a real one does. Try `mkdir /etc/test`, or put `sudo` in front of a command, and read the reply.

**Table 1-2. What each stage of the treasure hunt practices.**

| Stage | Place | Practice | In omics work |
|---:|---|---|---|
| 1 | Jongno map shop | `cat`, `mkdir`, `cp` | Setting up a project folder |
| 2 | Namsan Tower | `pwd`, `cd`, `..` | Finding the agent's working directory |
| 3 | Gwanghwamun | `gunzip` | Opening a compressed `.gz` file |
| 4 | Insadong | `ls -la`, `ls -lS` | Spotting empty results |
| 5 | Hangang Park | An absolute path | Pointing to a shared reference genome |
| 6 | Banpo Bridge | `>` | Saving what a program prints |
| 7–10 | Bukchon, Seoul Forest, Cheonggyecheon, Lotte World Tower | `Tab` | Typing long sample names |
| 11 | Hongdae | `ls -la`, `chmod`, `rm` | Protecting and deleting data |
| 12 | Bukhansan | `mv` | Renaming and moving results |
| 13 | Seongsu | `tail` | Reading the end of a log |
| 14 | Named by the clues | `less`, `grep`, `nano` | Finding one record in a long table |

A [full-page version](https://joonan30.github.io/treasurehunt-web/) of the hunt opens in its own window. It has the same story and the same route, but no locked folder at stage 11, so it does not use `chmod` or `sudo`.

---

## Deleting and Overwriting

A file dragged to the trash on a desktop can be dragged back out. `rm` has no trash. Once the command returns, no other command brings the file back, and recovery depends on whether a backup exists.

The danger grows with `-r` and with the star. In a file name, `*` stands for any run of characters, so `rm *.tmp` deletes every name ending in `.tmp`. Now add one space by accident. `rm * .tmp` asks for two things, every visible file in the folder and a file called `.tmp`. The shell expands the star before `rm` runs, which gives you a way to check. Type `ls *.tmp` first, read the list, and then replace `ls` with `rm`.

Overwriting is quieter than deletion. `cp`, `mv`, and `>` all replace an existing file of the same name without a word. After `cp new.csv table.csv`, the old `table.csv` is gone even though nobody typed `rm`. With the option `-i`, `cp` and `mv` ask before they replace a file, and `rm` asks before it deletes one. For results, a new name with a date costs less than an argument about which version was real.

An agent that asks for approval shows you a command like the ones in **Table 1-3**. Read it from the right, where the path is. An ordinary command aimed at the wrong folder can do more harm than `rm -r` aimed at a folder of temporary files.

**Table 1-3. Commands to read twice before approving.**

| Command | What it can do | What to check |
|---|---|---|
| `rm -r old_results` | Deletes a folder and everything in it | The full path, and whether a copy exists |
| `rm *.bam` | Deletes every matching file | The output of `ls *.bam` |
| `mv new.csv table.csv` | Replaces `table.csv` if it exists | Whether the second name is already in use |
| `python run.py > table.csv` | Empties `table.csv` before the program starts | Whether the old table is still needed |
| `chmod -R 777 project` | Lets every account change everything inside | Which single file or folder needs a change |
| `sudo rm -r /opt/tool` | Deletes as the administrator | Why an administrator is needed |

Before handing a project to an agent, set the raw data aside. Put the files in a folder of their own, such as `raw`. The command `chmod -R a-w raw` removes the write permission from that folder and everything inside it. Keep the second copy somewhere this account cannot change. Results and figures can be rebuilt from raw data and scripts. Raw reads from a patient sample may be impossible to produce again.

---

## Looking Inside Files

An agent says the job is finished. The first check takes a few seconds. `ls -l` shows whether the result exists, when it was written, and how large it is. At Insadong, 100 of the 101 files have a size of 0, and sorting by size with `ls -lS` puts the real clue at the top. Real jobs leave empty files too. A program may create its output file and then stop, for lack of memory or because of an error, before writing a line.

A size above zero does not prove that the job finished. A program stopped halfway leaves half a file, and half a file can look ordinary. Compare the sizes of similar samples and read the end of the log. For a compressed file, `gzip -t sample.fastq.gz` reads it through and reports an error if the end is missing.

Then look at the contents. `head -n 4` prints the first four lines, which in a `FASTQ` file make up one sequencing read, with its name, its bases, a separator, and its quality scores ([Cock et al. 2010, Nucleic Acids Research](https://doi.org/10.1093/nar/gkp1137)). `tail` prints the last ten lines, where a log usually says how the job ended. `wc -l` counts lines. `grep BRCA1 genes.txt` prints only the lines that contain `BRCA1`, and it would also print a line containing `BRCA1P1`, because it matches characters and knows nothing about genes.

Sequencing files are usually compressed, and their names end in `.gz`. `gunzip sample.fastq.gz` replaces the compressed file with a much larger one. To look without replacing anything, use `gzip -dc sample.fastq.gz`, which prints the decompressed text and leaves the file alone. That text runs to millions of lines, so it needs somewhere to go.

### Saving and Connecting Output

Text printed on the screen is not saved anywhere. At Banpo Bridge, `python Clue06.py` runs a small program written in the language Python and shows the next clue, and `python Clue06.py > Clue06_J.txt` puts it in a file instead. This is **stream redirection**. `>` starts the file afresh, and `>>` adds to its end. Error messages travel separately and still appear on the screen, so a file made with `>` can be empty while the reason is printed in front of you.

A **Unix pipe**, written `|`, sends the output of one command into the next. The line `gzip -dc sample.fastq.gz | head -n 4` decompresses a file, shows the first read, and stops, without writing a large file to disk. Agents write long pipes with ease. Read one from left to right, and run it piece by piece when the result looks strange.

One property of pipes can mislead you. By default the shell judges a pipe by its last command alone. If the first command stops halfway through a damaged file and the last one counts lines, you receive a number, and the shell reports success. In a bash script, the line `set -o pipefail` near the top makes the whole pipe fail when any part of it fails. Ask an agent to include it. A pipe that ends in `head` may then be reported as failed even when nothing is wrong, because `head` stops reading early.

---

## Scripts, Records, and Shared Data

An agent can run forty commands in a few minutes, and a week later nobody remembers them. Ask it to save the commands in a script, a plain text file that the computer can run again from the first line. Plain text matters here because a person can read it, and a tool such as `git` can show exactly which line changed. Recording every step, avoiding changes made by hand, and keeping the versions of the programs are among the basic rules for reproducible computation ([Sandve et al. 2013, PLoS Computational Biology](https://doi.org/10.1371/journal.pcbi.1003285)).

A steady folder layout helps both of you. One common arrangement keeps raw files in `data`, scripts in `src`, and output in `results` ([Noble 2009, PLoS Computational Biology](https://doi.org/10.1371/journal.pcbi.1000424)). Tell the agent the layout at the start: read from `data` and never write there, put every script in `src`, and give the full path of each file it creates in `results`. The collected clues in the treasure hunt followed the same idea, away from the 15,874 folders they came from.

The mapmaker's last letter, in the treasure box, asks for a clear record of each step and for sharing what you learn. Genome researchers made a similar promise about data in the 2003 Fort Lauderdale Agreement, when they agreed to release large sequence data sets before publication. A later meeting in Toronto extended the principle to other kinds of large biological data ([Toronto International Data Release Workshop Authors 2009, Nature](https://doi.org/10.1038/461168a)). The **FAIR principles** describe what shared data need in order to be used by others. They should be findable, accessible, interoperable, and reusable ([Wilkinson et al. 2016, Scientific Data](https://doi.org/10.1038/sdata.2016.18)). A clear path, an honest file name, and a saved script are a modest beginning.

Unix can tell you where a file is, who may change it, and whether a command ended with an error. It cannot tell you that two samples were swapped before sequencing, or that every treated sample was processed on a Monday. A command can succeed on the wrong data. Those questions belong to the experiment and to statistics, and they begin with how a sequencer turns a molecule into a letter.
