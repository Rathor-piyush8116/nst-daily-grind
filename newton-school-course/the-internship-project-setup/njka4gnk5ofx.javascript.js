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