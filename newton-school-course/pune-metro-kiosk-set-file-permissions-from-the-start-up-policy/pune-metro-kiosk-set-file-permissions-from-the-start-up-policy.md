# Pune Metro kiosk: set file permissions from the start-up policy

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `9bg3q5plw9kl`  
**Submission Time:** 2026-12-08T17:59:10.901Z

## Problem Statement

You look after the ticket kiosks of a Pune Metro station. A small shell script sets the file permissions before the first train. You are writing that script.

Files

The judge starts in /box, which on Run holds these paths (shown with their current permissions, in the 10-character form of ls -l: the first character is d for a folder, then 3 characters each for owner, group and others):

kiosk/bin/announce.sh -rw-r--r--
kiosk/data/fares.csv -rw-rw-r--
kiosk/secrets/ drwxr-xr-x
desk/roster.txt -rw-r--r--
desk/open.sh -rwxr-xr-x
templates/checklist.sh -rw-r--r--
The policy (docs)

The kiosk software kioskd documents its start-up checks like this:

kioskd: start-up checks for a Pune Metro ticket kiosk folder

kioskd starts a kiosk only if its folder passes ALL three checks.
It compares the exact mode: one extra permission fails a check,
the same as one missing permission.

Path inside the kiosk folder Who may do what
bin/announce.sh owner: read, write, run
 group: read, run
 others: nothing
data/fares.csv read-only for everyone.
 Nobody may write, not even the owner.
secrets/ (a directory) owner: list it, enter it, create files in it
 group and others: nothing

Reminder for directories: r = list the names, w = create or delete files, x = enter.
Your task

Write a script of commands, one command per line, run from /box. After your script has run:

1. The three paths named in the docs, inside kiosk/, pass all three kioskd checks (one check per path in the table). Nothing else inside kiosk/ changes. You do not run kioskd: the judge reads the modes and compares them with the table.

2. Handover: the evening staff are in the group of the files in desk/. For EVERY file in desk/, the group can also write it and others have no permission at all on it. Every other permission of each file stays exactly as it was, whatever it was before. A file that starts as -r-----r-- must end as -r---w----.

3. A shift folder exists so that ls -l would show these permissions:

drwxrwx--- shifts/morning/
-rw-rw-r-- shifts/morning/log.txt a new empty file
-r-xr-x--- shifts/morning/checklist.sh a copy of templates/checklist.sh
The folder shifts/ does not exist yet. templates/checklist.sh itself must stay where it is, unchanged.

Rules

 * The judge reads permissions with stat and compares them exactly. It never tries to open or run the files.

 * Anything your script prints on the screen is ignored.

 * The hidden tests use other files in desk/, other starting permissions everywhere and another templates/checklist.sh. Write commands that work for whatever files are there.

 * Use relative paths. Do not read input.

You might need to use: cat, chmod, cp, find, man, mkdir, pwd, touch. Not every command in this list is needed. Use man to read how a command works.

### Input
Your script must not read any input. The judge uses one hidden line of standard input to choose a hidden test; it is consumed before your script starts and you do not need to know how it works. With Run (empty input, or any input) your script runs on the files shown in the question and the judge then prints the permissions of every path the task names, in the form -rw-r--r-- 644 desk/roster.txt, so you can compare them with the examples and the table. You may also add lines such as ls -l desk while testing.

### Output
Your script prints nothing that is checked. For each test case the judge runs your script on hidden files, reads their permissions with stat and prints PASS or FAIL. Each test case is worth 2 marks.

### Example
All three examples show what a correct script leaves behind when it starts from the files shown in the question.

Example 1: handover (step 2)
Result:-rw-rw---- desk/roster.txt (was -rw-r--r--)
-rwxrwx--- desk/open.sh (was -rwxr-xr-x)How: in both files the group gains write and others lose everything. The owner part and the group's own read and run do not change, so open.sh keeps its x for owner and group. A file that starts as -r-----r-- would become -r---w----: its group had nothing, so it gains only write.

Example 2: shift folder (step 3)
Result:drwxrwx--- shifts/morning/
-rw-rw-r-- shifts/morning/log.txt
-r-xr-x--- shifts/morning/checklist.sh
-rw-r--r-- templates/checklist.shHow: shifts/ did not exist, so it was created too. log.txt is new and empty. checklist.sh has the same content as the template, with the mode from the task. The template itself is still there with its old mode.

Example 3: kiosk policy (step 1)
Before the script runs, all three checks fail:-rw-r--r-- kiosk/bin/announce.sh owner cannot run it; others can read it
-rw-rw-r-- kiosk/data/fares.csv owner and group can write it
drwxr-xr-x kiosk/secrets/ group and others can list and enter itHow: kioskd fails a check for a missing permission and also for an extra one. After the script all three paths match the table exactly. Reading the exact modes from the table is part of the task, so they are not shown here; Run prints them so you can compare with the table.

Run prints these same permissions, so you can compare your own result with them. The hidden tests use different data.

## Solution

```js
// ─── 2 ───
# Pune Metro kiosk permissions.
# Start folder: /box (it holds kiosk/, desk/ and templates/).
# Write one command per line. Do not read input. Do not call exit.
# Steps 1 to 3: write your commands below
chmod 750 kiosk/bin/announce.sh
chmod 444 kiosk/data/fares.csv
chmod 700 kiosk/secrets/

chmod g+w,o-rwx desk/*

mkdir -p shifts/morning
chmod 770 shifts/morning
touch shifts/morning/log.txt
chmod 664 shifts/morning/log.txt
cp templates/checklist.sh shifts/morning/checklist.sh
chmod 550 shifts/morning/checklist.sh


// ─── 5 ───
=== Permissions after your script ===
-rwxr-x--- 750 kiosk/bin/announce.sh
-r--r--r-- 444 kiosk/data/fares.csv
drwx------ 700 kiosk/secrets
-rwxrwx--- 770 desk/open.sh
-rw-rw---- 660 desk/roster.txt
drwxr-xr-x 755 shifts/morning
-rw-rw-r-- 664 shifts/morning/log.txt
-r-xr-x--- 550 shifts/morning/checklist.sh
-rw-r--r-- 644 templates/checklist.sh
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
