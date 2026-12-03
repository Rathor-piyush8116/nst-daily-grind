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