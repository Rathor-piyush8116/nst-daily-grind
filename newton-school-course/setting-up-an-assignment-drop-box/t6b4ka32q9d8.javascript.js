# Write your commands here
# 1. dropbox: owner full access (rwx), group list & enter (rx), others enter & add files (wx)
chmod 753 dropbox

# 2. public: everyone list & enter, only owner change (rwxr-xr-x)
#    syllabus.txt: everyone read, only owner write (rw-r--r--)
chmod 755 public
chmod 644 public/syllabus.txt

# 3. private: only owner full access (rwx------)
#    grades.csv: only owner read & write (rw-------)
chmod 700 private
chmod 600 private/grades.csv