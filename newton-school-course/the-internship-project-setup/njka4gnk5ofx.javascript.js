// ─── 2 ───
# your code goes here
cd client-app
git init
echo "abcd" > index.html
echo "fghjk" > app.js
git add index.html app.js
git status
git commit -m "Initial client files"
git remote add origin https://github.com/startup/client-app.git
# git branch -M main
git push -u origin main
git log

// ─── 5 ───
Initialized empty Git repository in /box/client-app/.git/
Staged index.html
Staged app.js
On branch main
Changes to be committed:
 modified: app.js
 modified: index.html
[main iii0001] Initial client files
 2 file(s) changed
To https://github.com/startup/client-app.git
 * [new branch] main -> main
commit hash0hash0hash0hash0hash0hash
Author: Student <student@example.com>

 Initial client files

Is question solved?
Success