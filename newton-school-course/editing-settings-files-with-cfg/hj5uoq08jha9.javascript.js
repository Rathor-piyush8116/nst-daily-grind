# Write your commands here
cfg set app/settings.ini database.port 6543
cfg set app/settings.ini server.name "Campus Portal"
cfg set deploy/production.ini database.host "$(cfg get deploy/staging.ini database.host)"
cfg unset app/settings.ini server.debug
cfg unset app/settings.ini cache.debug
cfg set app/settings.ini backup.path /srv/backup