#!/bin/bash
# Copies the MH Resize Free Full panel into your user account's Adobe extensions folder and allows
# Adobe apps to load panels that are not signed with a developer certificate.
set -e
cd "$(dirname "$0")"
DEST="$HOME/Library/Application Support/Adobe/CEP/extensions"
mkdir -p "$DEST"
rm -rf "$DEST/com.mh.resize.full"
cp -R "Panel/com.mh.resize.full" "$DEST/"
# This edition takes the place of MH Resize 3.8 Public.
rm -rf "$DEST/com.mh.resize.public"
for v in 11 12 13; do defaults write com.adobe.CSXS.$v PlayerDebugMode 1; done
killall cfprefsd 2>/dev/null || true
echo
echo "MH Resize Free Full is installed. Quit and reopen Illustrator, then choose"
echo "Window > Extensions > MH Resize Free Full."
echo
echo "To undo: run Uninstall on Mac.command"
