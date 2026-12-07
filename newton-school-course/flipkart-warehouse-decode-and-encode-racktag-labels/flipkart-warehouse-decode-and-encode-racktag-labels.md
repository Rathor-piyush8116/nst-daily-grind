# Flipkart warehouse: decode and encode RackTag labels

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `d04r24kptdav`  
**Submission Time:** 2026-12-07T11:28:33.428Z

## Problem Statement

At the Flipkart fulfilment centre in Bhiwandi, every rack carries a short label called a RackTag. The label printer is down, so tonight you decode and encode tags in the terminal with the warehouse helper tool rtag. It is already installed. You have never used it, so read its docs first.

Your commands run once, in a starting directory that already holds the two files shown below. When you press Run, the files hold exactly the lines printed on this page. The hidden tests use the same two file names and formats with different values and a different number of tags, so let your commands and rtag read the files; do not type the answers. labels/ does not exist yet: you create it, and labels/archive/ inside it.

RackTag v2 format

AISLE-BIN-FLAGS example: 0C-0101-9
AISLE aisle number in hexadecimal, UPPERCASE, always 2 digits
BIN bin number in binary, always 4 digits (bins 0 to 15)
FLAGS one hexadecimal digit made of 4 bits, leftmost first:
 fragile, heavy, liquid, returnable (1 = yes, 0 = no)
Worked example: aisle 12, bin 5, fragile and returnable only
 12 -&gt; 0C 5 -&gt; 0101 bits 1001 -&gt; 9 tag: 0C-0101-9
Docs excerpt: rtag 2.0

rtag decode [--flags | --bits] FILE
 Read the RackTag on the FIRST line of FILE only. FILE can
 be - to read standard input instead. Prints the aisle and
 the bin in decimal, one key=value line each:
 aisle=12
 bin=5
 --flags also print the four flags, one line each, in tag
 order (fragile, heavy, liquid, returnable), as
 fragile=yes or fragile=no
 --bits also print the flags as ONE line of 4 bits,
 for example flags=1001

rtag encode [--v2] FILE
 Read key=value lines (aisle, bin, fragile, heavy, liquid,
 returnable; aisle and bin in decimal) and print the tag.
 Without --v2 it prints the OLD v1 label: lowercase letters
 and no padding, for example c-101-9.
 --v2 print the RackTag v2 form, for example 0C-0101-9
Files already present in the starting directory

inbound/night.txt tags written by the night shift, one per
 line, oldest first:
19-0011-8
07-1100-1
2E-1011-6

inbound/item.txt one item waiting for a tag:
aisle=10
bin=6
fragile=yes
heavy=yes
liquid=no
returnable=yes
Requirements

 * 1. Decode. Decode the NEWEST tag in inbound/night.txt (its last line) and save what it means in labels/decoded.txt, in exactly the six-line format of inbound/item.txt: aisle, bin, fragile, heavy, liquid, returnable in that order, each as key=value, with each flag as yes or no.

 * 2. Encode. Save the RackTag v2 label of the item in inbound/item.txt in labels/tag.txt, as a single line.

 * 3. Layout. When your commands finish, the directory tree must look exactly like this. The two inbound files are moved, not copied, into labels/archive/. They keep their names and their content. inbound stays, but empty.
 
inbound/
labels/
 decoded.txt
 tag.txt
 archive/
 item.txt
 night.txt
 

You might need to use: find, less, man, mkdir, mv, rtag, tail, touch. Not every command in this list is needed. Use man to read how a command works.

### Input
There is no input to read. Your commands run once, from the starting directory, on the two files described above. On Run they hold the lines shown in the question; the hidden tests use different values and a different number of night-shift tags in the same format.
Use relative paths only.

### Output
Nothing has to be printed. Each test case checks the files and directories left behind after your commands finish, and each of the three requirements is checked on its own.
When you press Run, anything your commands print is shown, followed by a PASS or FAIL line for each requirement.

### Example
These examples use other values than your files. The hidden tests use different data again.

Example 1 (Requirement 1: decode)

Starting file inbound/night.txt:
2A-0001-7
1F-1110-B
Expected labels/decoded.txt:
aisle=31
bin=14
fragile=yes
heavy=no
liquid=yes
returnable=yes
How: the newest tag is the last line, 1F-1110-B. AISLE 1F in hexadecimal is 1 x 16 + 15 = 31 and BIN 1110 in binary is 8 + 4 + 2 = 14. FLAGS B is 1011 in 4 bits, so fragile yes, heavy no, liquid yes, returnable yes. Decoding the first line, 2A-0001-7, would give aisle=42 instead, and a single flags=1011 line is not the required format.

Example 2 (Requirement 2: encode)

Starting file inbound/item.txt:
aisle=5
bin=12
fragile=no
heavy=yes
liquid=no
returnable=no
Expected labels/tag.txt:
05-1100-4
How: aisle 5 is 5 in hexadecimal, padded to 2 digits: 05. Bin 12 is 1100 in binary. The flags in tag order are 0100, the hexadecimal digit 4. The old v1 label of the same item is 5-1100-4, which has no padding and is not accepted.

Example 3 (Requirement 3: layout)

Starting directory: the two files of Examples 1 and 2 inside inbound/, nothing else.

Expected directory tree after the commands finish (every path, in alphabetical order):
.
./inbound
./labels
./labels/archive
./labels/archive/item.txt
./labels/archive/night.txt
./labels/decoded.txt
./labels/tag.txt
How: both inbound files were moved into labels/archive/ with their old names, so labels/archive/night.txt still holds both tags. inbound/ still exists but is empty. labels/ holds nothing except the two output files and archive/.

## Solution

```js
// ─── 2 ───

man rtag

mkdir -p labels/archive

tail -n 1 inbound/night.txt | rtag decode --flags - > labels/decoded.txt

rtag encode --v2 inbound/item.txt > labels/tag.txt

mv inbound/item.txt inbound/night.txt labels/archive

// ─── 6 ───
pwd
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
