# Write your commands here
logslice --from 10:00 --to 10:31 logs/web.log > outage.txt
logslice --from 14:00 --to 15:00 --level ERROR logs/web.log logs/db.log > errors.txt
logslice --from 23:00 --to 24:00 --level WARN logs/web.log > night.txt