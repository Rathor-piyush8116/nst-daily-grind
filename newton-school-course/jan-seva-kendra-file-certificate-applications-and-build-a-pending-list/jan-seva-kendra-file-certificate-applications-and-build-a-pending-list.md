# Jan Seva Kendra: file certificate applications and build a pending list

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `9czrpkzfwon8`  
**Submission Time:** 2026-12-10T18:02:35.960Z

## Problem Statement

A Jan Seva Kendra in Nashik receives certificate applications as text files. The start directory (the directory your script starts in) already holds this folder. Folders that are not shown here do not exist yet.

 

seva/
 audit.log (one line: AUDIT START)
 inbox/
 income_101.txt
 income_104.txt
 birth_102.txt
 birth_105.txt
 birth_106.txt
 domicile_103.txt
 tmp/
 cache1.tmp
 old/
 cache2.tmp
Every application file has exactly one line: application number, applicant name, then the status approved or pending. Example: 101 Asha Kulkarni approved. The start of a file name (income, birth, domicile) is its certificate type.

Terms used below

Filed application: an application that has been moved into seva/issued/&lt;type&gt;/. issued is only the folder name; a filed application can still be pending.

Write a Bash script, one command per line, that does all of the following.

1. File the income and the birth applications: every seva/inbox/income_*.txt goes into the new directory seva/issued/income/ and every seva/inbox/birth_*.txt into seva/issued/birth/. File names and contents do not change. The domicile applications stay in the inbox.

2. Delete the folder seva/tmp with everything inside it.

3. Create seva/pending.txt holding the full line of every filed application whose status is pending, one per line, in any order. Applications still in the inbox must not appear.

4. Create seva/inbox_count.txt holding only the number of files left in seva/inbox after filing.

5. Create seva/approved_count.txt holding only one number: how many filed applications are approved, over both types together.

6. Add the line sorting done as a new last line of seva/audit.log. The lines already in the log must stay.

How your script is checked

The folder above is what you get when you press Run. The hidden tests use the same layout with different application files (other numbers, names, statuses and counts) and a different first line in audit.log, so your commands must work for any files that follow these rules; do not type application lines or counts yourself.

A hidden setup builds the folder above and then runs your script in the start directory. When your script ends, a hidden checker looks at the files.

You might need to use: cat, cp, df, echo, export, grep, ls, man, mkdir, mv, rm, wc. Not every command in this list is needed. Use man to read how a command works.

### Input
One line chosen by the judge. The judge uses standard input to choose a hidden test; you do not need to know how. Your script does not read input. A hidden setup creates the folder before your script starts, and a hidden checker runs after your script ends.
If you run with empty custom input (or anything else you type), no check runs and your own output is shown, so you can use ls -R or cat to look around and to see what your commands did.

### Output
The checker prints PASS when the check succeeds. While a check runs, the normal output of your script is hidden.

### Example
Example 1: filing and the pending list

Starting data: a different kendra. seva/inbox holds four files:
income_501.txt: 501 Nikhil Jain pending
birth_502.txt: 502 Pooja Iyer approved
birth_503.txt: 503 Ritu Verma pending
domicile_601.txt: 601 Ravi Gupta pending

The script has run.

Commands:
ls seva/inbox seva/issued/birth
cat seva/pending.txt
Output:
seva/inbox:
domicile_601.txt

seva/issued/birth:
birth_502.txt
birth_503.txt
503 Ritu Verma pending
501 Nikhil Jain pending
Why: Both birth_ files moved into seva/issued/birth/, and income_501.txt into seva/issued/income/. Two filed applications are pending, 501 and 503 (any order is fine). 601 is also pending, but it is still in the inbox, so it is not listed.

Example 2: the counts and the log

Same starting data, and seva/audit.log held one line, DAY 4 START. The script has run.

Commands:
cat seva/inbox_count.txt seva/approved_count.txt seva/audit.log
Output:
1
1
DAY 4 START
sorting done
Why: Only domicile_601.txt is left in the inbox. Of the three filed applications only 502 is approved; the count covers both type folders together and is one number, not one count per file. The old log line stays and the new line comes after it.

The hidden tests use different data.

## Solution

```py
# Start directory: the folder that contains seva/
# Write one command per line. Do not call exit.
# Steps 1 to 6: write your commands below
mkdir -p seva/issued/income seva/issued/birth
mv seva/inbox/income_*.txt seva/issued/income/ 2>/dev/null || true
mv seva/inbox/birth_*.txt seva/issued/birth/ 2>/dev/null || true
rm -rf seva/tmp
grep -h ' pending$' seva/issued/income/*.txt seva/issued/birth/*.txt 2>/dev/null > seva/pending.txt || : > seva/pending.txt
ls -1 seva/inbox 2>/dev/null | wc -l > seva/inbox_count.txt
grep -h ' approved$' seva/issued/income/*.txt seva/issued/birth/*.txt 2>/dev/null | wc -l > seva/approved_count.txt
echo "sorting done" >> seva/audit.log
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
