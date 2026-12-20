#!/bin/bash
# Removes the panel. The unsigned-panel setting is turned off too, unless another MH Resize edition needs it.
rm -rf "$HOME/Library/Application Support/Adobe/CEP/extensions/com.mh.resize.full"
KEEP=""
for id in com.mh.resize com.mh.resize.pro com.mh.resize.free com.solutionbymh.resize com.mh.resize.public; do [ -d "$HOME/Library/Application Support/Adobe/CEP/extensions/$id" ] && KEEP=1; done
if [ -z "$KEEP" ]; then
for v in 11 12 13; do defaults delete com.adobe.CSXS.$v PlayerDebugMode 2>/dev/null; done
killall cfprefsd 2>/dev/null
fi
echo "MH Resize Free Full is removed."
