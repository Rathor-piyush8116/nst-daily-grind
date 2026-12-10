# Pune Metro kiosk permissions.
# Start folder: /box (it holds kiosk/, desk/ and templates/).
# Write one command per line. Do not read input. Do not call exit.
# Steps 1 to 3: write your commands below
chmod 750 kiosk/bin/announce.sh
chmod 444 kiosk/data/fares.csv
chmod 700 kiosk/secrets/

chmod g+w,o-rwx desk/*

mkdir -p shifts/morning
chmod 770 shifts/morning
touch shifts/morning/log.txt
chmod 664 shifts/morning/log.txt
cp templates/checklist.sh shifts/morning/checklist.sh
chmod 550 shifts/morning/checklist.sh