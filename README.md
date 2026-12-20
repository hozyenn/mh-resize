# MH Resize for Adobe Illustrator

**One design in. Every campaign size out.**

MH Resize turns one Illustrator design into every size a campaign needs: social posts, stories, GDN banners, POSM, façade stickers, flags and flex prints. It picks the right logo for each shape, keeps safe areas, breaks Arabic taglines into 1 to 3 lines (with optional kashida) and exports AI, PDF, PNG and JPG into tidy folders. Open the new sizes in one file, or in a file for each tab, title or artboard.

By [MH Solution](https://solutionbymh.com) · [MH Resize page](https://solutionbymh.com/mh-resize.html)

## Download

Current version: **4.1**

| File | For |
| --- | --- |
| [MH-Resize-4.1.zxp](https://github.com/hozyenn/mh-resize/raw/main/dist/MH-Resize-4.1.zxp) | Signed extension, Mac and Windows |
| [MH-Resize-4.1-Mac.zip](https://github.com/hozyenn/mh-resize/raw/main/dist/MH-Resize-4.1-Mac.zip) | Panel and script with a Mac installer |
| [MH-Resize-4.1-Windows.zip](https://github.com/hozyenn/mh-resize/raw/main/dist/MH-Resize-4.1-Windows.zip) | Panel and script with a Windows installer |

The newest version is always on [solutionbymh.com/mh-resize.html](https://solutionbymh.com/mh-resize.html). Earlier versions: open the [history of dist/](https://github.com/hozyenn/mh-resize/commits/main/dist) and browse the files at that point.

## Install

**.zxp (easiest):** close Illustrator, double-click `MH-Resize.zxp` and let Creative Cloud install it, then open **Window › Extensions › MH Resize Free Full**. Full steps in [How to install the zxp.txt](How%20to%20install%20the%20zxp.txt).

**Zip:** unzip, then run `Install on Mac.command` or `Install on Windows.bat`, and restart Illustrator. See `Read me.txt` in the [mac](mac) or [windows](windows) folder.

**Try without installing:** in Illustrator choose **File › Scripts › Other Script** and pick `MH Resize Free Full.jsx`.

Requires Adobe Illustrator 2022 (version 26) or newer.

## Folders

- `dist/`: the three download files for the current version. The website links here.
- `mac/` and `windows/`: the panel (`Panel/com.mh.resize.full`), the standalone script, installers and read-me for each system.

## Publishing a new version

Every download file carries its version number, and `dist/latest.json` tells the website which version is current. To publish, for example, version 4.2:

1. Update the files in `mac/` and `windows/`.
2. In `dist/`, upload the new files named with the version: `MH-Resize-4.2-Mac.zip`, `MH-Resize-4.2-Windows.zip` and `MH-Resize-4.2.zxp`. On github.com use **Add file › Upload files** inside the `dist` folder. Delete the old version's three files (they stay in the history).
3. Edit `dist/latest.json` and change the four values to the new version and file names:
   ```json
   {
     "version": "4.2",
     "mac": "MH-Resize-4.2-Mac.zip",
     "windows": "MH-Resize-4.2-Windows.zip",
     "zxp": "MH-Resize-4.2.zxp"
   }
   ```
4. Commit, and update "Current version" and the links in the Download table above.

The buttons on solutionbymh.com read `latest.json`, so they download the new files and show the new version number straight away. Upload the files before you edit `latest.json`, so the website never points at a file that isn't there yet.
