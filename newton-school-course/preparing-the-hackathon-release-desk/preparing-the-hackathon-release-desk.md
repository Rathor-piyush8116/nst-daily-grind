# Preparing the Hackathon Release Desk

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `83c32xk8nnbd`  
**Submission Time:** 2026-12-03T17:15:48.294Z

## Problem Statement

Newton School of Technology is hosting an overnight Hacktoberfest hackathon at its Hyderabad campus on 30&ndash;31 October. You are helping prepare the patch review area and release files.

A patch file contains proposed code changes for review before they are applied. An audit log records events. A release manifest combines the contents of several files into one file.

Starting structure:

event/
├── submissions/
│ ├── alpha.patch
│ ├── beta.patch
│ └── gamma.patch
├── templates/
│ └── review-kit/
│ ├── checklist.txt
│ └── forms/
│ └── scorecard.txt
├── staging/
│ ├── release-note.txt
│ └── obsolete.tmp
├── private/
├── tmp/
│ ├── cache-a.tmp
│ ├── cache-b.tmp
│ ├── cache-c.tmp
│ ├── overnight.log
│ └── old-review-bundle/
│ └── notes.txt
└── master.key

Some files are read-only, and the staging, private, and tmp directories have restricted permissions. Complete the following tasks in order. Restore temporary permission changes where instructed.

 * Copy event/submissions/beta.patch to event/staging/review_beta.patch. Set the permissions of the copied file so its owner can read and write it, its group can read it, and others have no access. You may need to temporarily change the permissions on staging to create the copy.

 * Append the exact line REVIEWED: beta.patch to the original beta.patch. If you change its permissions, restore them to their original permissions afterward.

 * Append Audit session opened to event/tmp/overnight.log. Keep the log&rsquo;s original permissions.

 * Copy the review-kit directory and everything inside it from event/templates/ to event/staging/, naming the copied directory review-kit-copy.

 * Create the round-1 folder inside event/staging/accepted/. Move review_beta.patch from event/staging/ into event/staging/accepted/round-1/, and rename it to accepted_beta.patch.

 * Move the directory event/staging/review-kit-copy/ to event/staging/accepted/round-1/review-kit/. The destination directory should be named review-kit.

 * Replace the contents of event/staging/release-note.txt with the exact line Hackathon review release ready. Delete event/staging/obsolete.tmp.

 * Create an empty hidden file named event/staging/.event_stamp and remove all permissions from that file. Set the permissions of the event/staging/ directory and the event/staging/accepted/round-1/ directory so the owner can read, write, and enter each directory; the group can read and enter each directory; and others have no access.

 * Create file event/private/overnight_manifest.txt by combining the contents of alpha.patch, beta.patch, and gamma.patch, in that order. All three files are inside the submissions folder in the event directory. Set the overnight_manifest.txt final permissions so only its owner can read it, but no one can write to or execute it; the group and others must have no permissions. Restore the original permissions of any other file or folder whose permissions you changed.

 * Delete all .tmp files inside event/tmp/ using one wildcard command. Also delete event/tmp/old-review-bundle/ and everything inside it. Keep overnight.log and restore the original permissions on tmp/.

### Input
NA

### Output
NA

### Example
NA

## Solution

```js
# your code goes here
#!/usr/bin/env bash
set -euo pipefail

get_mode() {
  stat -c '%a' "$1"
}

# 1. Copy beta.patch to staging/review_beta.patch with mode 640 (rw-r-----)
staging_mode=$(get_mode "event/staging")
chmod u+rwx "event/staging"
cp "event/submissions/beta.patch" "event/staging/review_beta.patch"
chmod 640 "event/staging/review_beta.patch"
chmod "$staging_mode" "event/staging"

# 2. Append "REVIEWED: beta.patch" to original beta.patch and restore original mode
beta_mode=$(get_mode "event/submissions/beta.patch")
chmod u+w "event/submissions/beta.patch"
printf '%s\n' "REVIEWED: beta.patch" >> "event/submissions/beta.patch"
chmod "$beta_mode" "event/submissions/beta.patch"

# 3. Append "Audit session opened" to event/tmp/overnight.log keeping original permissions
tmp_mode=$(get_mode "event/tmp")
log_mode=$(get_mode "event/tmp/overnight.log")
chmod u+rwx "event/tmp"
chmod u+w "event/tmp/overnight.log"
printf '%s\n' "Audit session opened" >> "event/tmp/overnight.log"
chmod "$log_mode" "event/tmp/overnight.log"

# 4. Copy review-kit directory to event/staging/review-kit-copy
staging_mode=$(get_mode "event/staging")
chmod u+rwx "event/staging"
cp -r "event/templates/review-kit" "event/staging/review-kit-copy"

# 5. Create event/staging/accepted/round-1, move & rename review_beta.patch -> accepted_beta.patch
mkdir -p "event/staging/accepted/round-1"
mv "event/staging/review_beta.patch" "event/staging/accepted/round-1/accepted_beta.patch"

# 6. Move review-kit-copy to event/staging/accepted/round-1/review-kit
mv "event/staging/review-kit-copy" "event/staging/accepted/round-1/review-kit"

# 7. Replace release-note.txt contents with "Hackathon review release ready" and delete obsolete.tmp
printf '%s\n' "Hackathon review release ready" > "event/staging/release-note.txt"
rm -f "event/staging/obsolete.tmp"

# 8. Create empty hidden .event_stamp with mode 000; set staging and round-1 to 750 (rwxr-x---)
: > "event/staging/.event_stamp"
chmod 000 "event/staging/.event_stamp"
chmod 750 "event/staging/accepted/round-1"
chmod 750 "event/staging"

# 9. Combine alpha.patch, beta.patch, gamma.patch into event/private/overnight_manifest.txt with mode 400
private_mode=$(get_mode "event/private")
chmod u+rwx "event/private"
cat \
  "event/submissions/alpha.patch" \
  "event/submissions/beta.patch" \
  "event/submissions/gamma.patch" \
  > "event/private/overnight_manifest.txt"
chmod 400 "event/private/overnight_manifest.txt"
chmod "$private_mode" "event/private"

# 10. Delete all *.tmp files in event/tmp using one wildcard & remove old-review-bundle; restore tmp mode
chmod u+rwx "event/tmp"
rm -f event/tmp/*.tmp
rm -rf "event/tmp/old-review-bundle"
chmod "$tmp_mode" "event/tmp"
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
