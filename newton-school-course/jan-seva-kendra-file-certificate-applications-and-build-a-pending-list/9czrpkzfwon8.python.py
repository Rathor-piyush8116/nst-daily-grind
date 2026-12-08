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