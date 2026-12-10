# Write your commands here
subst -w -b Nova Orion docs/*.md
mv docs/legal.md.bak docs/legal.md
subst '$HOME/data' /srv/data deploy.cfg