#!/bin/bash

# Enter the chat export directory
cd chat || exit 1

# 1. Quote the name with double quotes so spaces and the apostrophe are literal
mv "John's notes.txt" johns_notes.txt

# 2. Quote #general.txt so # is not treated as the start of a comment
mv "#general.txt" general.txt

# 3. Use -- to end options so --help.txt is treated as a filename, not a flag
mv -- --help.txt help.txt

# 4. Quote file?.txt so ? is not expanded as a single-character wildcard
rm "file?.txt"