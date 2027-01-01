# Bible Songs release handoff

Check GitHub main for the actual latest commit and version before acting.

| Item | Baseline |
| --- | --- |
| Release | 1.0.227 |
| Bible catalog | Genesis 1–16, Luke 1–24, Romans 1–16 |
| Listening Library | God’s Jewels, The Immutability of God, Compel Them to Come In, Payday Someday, Sinners in the Hands of an Angry God, The Excellency of Christ, Christ Crucified, Prayer, the Cure for Care, Free Grace, The Way of Salvation, The Bruised Reed, The Nature of True Virtue, The Work of the Holy Spirit, Immeasurable Love, Jesus and the Children, The Prodigal’s Return, How to Become Fishers of Men, The Dying Thief in a New Light, The Source of Power for Christian Missions, The Bruised Reed — Summarized, The Nature of True Virtue — Summarized |
| Latest change | Genesis 16 completed for all six singers |
| Previous release | 1.0.226 / 19c3c10; before it 1.0.225 / 1229cf2; before it 1.0.224 / b90b8f8; before it 1.0.223 / aa7872a; before it 1.0.222 / 234b628; before it 1.0.221 / 6be487e; before it 1.0.220 / 9e3d6c0; before it 1.0.219 / f1238ce; before it 1.0.218 / a35994c; before it 1.0.217 / ccd96f5; before it 1.0.216 / 0d7cfdf; before it 1.0.215 / 2635cad; before it 1.0.214 / 728db0b; before it 1.0.213 / e179460; before it 1.0.212 / 9faa9ab; before it 1.0.211 / e24a87d; before it 1.0.210 / 38ec3e0; before it 1.0.209 / 17c9b16; before it 1.0.208 / 13b83f8; before it 1.0.207 / 074a50b; before it 1.0.206 / beaf10f; before it 1.0.205 / 30fbfc7; before it 1.0.204 / 4225cc6; before it 1.0.203 / 0a852a1; before it 1.0.202 / 5d053b5; before it 1.0.201 / e55ae14; before it 1.0.200 / b5a3b46; before it 1.0.199 / 25518b2; before it 1.0.198 / a560b5d; before it 1.0.197 / 1124ed1; before it 1.0.196 / b6d7f41; before it 1.0.195 / bac3e7c; before it 1.0.194 / 96e0f14 |

## 1.0.227 Genesis 16 completed

- All six singing voices cover Genesis 1:1–16:16 in the Berean Standard Bible.
- Part 22 uses Team-L take 2, Choir-C take 2, Sheila take 1, Finn take 2, Hank take 3, and the selected M-Four take 1 tail trim.
- Block 2 extends through Genesis 16:16 with a new versioned audio file for each voice. The previous audio remains available to earlier app versions. The pre-16:9 PCM and cue timings were preserved.
- Block 2 lengths are Team-L 35:14, Choir-C 33:19, Sheila 33:44, Finn 32:11, Hank 32:44, and M-Four 34:59.
- Cut tests covered all 120 added verse and line cue starts. Six start times remain approximate. Team-L 16:12 line 1, Finn 16:16 line 1, Hank 16:13 line 3, and M-Four 16:9 line 1, 16:13 line 3 and 16:15 line 1.
- Release checks include the production build and type check, AAC decoding and duration, verification of the Archive.org files by size, SHA-1 and byte-range response, and playback and cue checks with all six hosted voices at desktop and phone widths. Playback on a physical iPhone was outside these checks.

## 1.0.226 Genesis 16:1–8 songs

- The six singing voices cover Genesis 1:1–16:8 in the Berean Standard Bible. Spoken readings cover the full Genesis 16 chapter.
- Part 21 picks are Team-L take 1 with the accepted tail trim, Choir-C take 2, Sheila take 2, Finn joined clip 1, Hank joined clip 1, and M-Four take 2.
- Block 2 adds Genesis 16:1–8 under new versioned Archive.org filenames. The clip playback speeds are Team-L 1.3x, Choir-C and Hank 1.2x, M-Four 1.1x, Sheila and Finn 1.0x.
- The app labels the partial singing coverage and supplies singing cues through verse 8. Genesis 16:9–16 has reading cues.

## 1.0.225 Genesis 15 songs

- Songs now run from Gen 1:1 to 15:21. Song text in `App.tsx` and `listening.json` says Genesis 1:1–15:21.
- Speeds as in 1.0.224, built into the audio files with the pitch unchanged: Team-L 1.3x, Choir-C and Hank 1.2x, M-Four 1.1x, Sheila and Finn 1.0x.
- Block 1 (Genesis 1–9): no change.
- Block 2 (Genesis 10–15): one new file per singer, `<singer>-genesis-10-15-v1.0.225.m4a`, in place of the Genesis 10–14 file. All six singers now have the same version for block 2, so `block2Version` is gone from `mediaUrl.ts`. The app path stays `originals/genesis-10/bible-singing-{voice}.m4a`. Earlier Archive.org files stay in their items for older clients.
- Picks (Part 20, chosen by the owner; a is 15:1–8, b is 15:9–21): Team-L 20a take 2, 20b take 1; Choir-C 20a take 2, 20b joined clip (takes 4, 1 and 5); Sheila 20a take 2, 20b joined clip (takes 1 and 4); Finn 20a take 1, 20b joined clip 2 (takes 7, 2 and 4); Hank 20a take 1, 20b joined clip (takes 6 and 1); M-Four 20a take 1, 20b joined clip (takes 4 and 2). Sound before the first line and after the last line is cut off.
- App: `singing-blocks.json` has the new block 2 lengths, `singing-chapters.json` the Genesis 15 timings. Genesis 1–14 timings are unchanged.
- Block 2 lengths: Team-L 31:16, Choir-C 29:31, Hank 28:18, M-Four 31:07, Sheila 29:56, Finn 28:39.
- Loudness is that of the clips: Team-L is about 3.7 LU louder from 15:9 on.
- Highlight starts that may be a little off (up to about 0.5 s): the lists of names in 15:20 and 15:21 (“Hittites”, “Amorites”) for all six singers; M-Four 15:10 “Split each of them”.
- Check, 1.0.225: type check and build pass; every verse of Gen 15:1–21 has a time, in order, for all six singers. Local browser check with the Archive.org files at desktop and phone width: all six singers play Genesis 1, 9 and 10 to 15 from the right file, seeking to a verse of Genesis 15 highlights that verse, Genesis 14 runs on into 15, and the next chapter, Luke 1, shows “Song coming soon” and plays the reading. Not checked: by ear, on a real iPhone, and `npm run test:browser` (out of date, see 1.0.222).
- Archive.org: six new files uploaded to the singers' existing items; size and SHA-1 match for each.

## 1.0.224 New speeds for Team-L and M-Four

- Speeds built into the song files, pitch unchanged: Team-L 1.3x (was 1.2x), M-Four 1.1x (was 1.0x), for both blocks. Choir-C and Hank stay at 1.2x, Sheila and Finn at 1.0x. These speeds count for new parts too.
- The songs themselves are the same. The new files are made from the lossless 1.0x audio, not from the earlier published files.
- New files: `<singer>-genesis-1-9-v1.0.224.m4a` and `<singer>-genesis-10-14-v1.0.224.m4a` for `team-l-praise` and `m-four-barbershop-quartet`. The other four singers keep their files. `block1Version` and `block2Version` in `mediaUrl.ts` name the version per singer. Earlier Archive.org files stay in their items for older clients.
- Lengths: Team-L 50:44 and 27:07; M-Four 49:44 and 26:28.
- App: the timings of Team-L and M-Four in `listening.json`, `singing-chapters.json` and `singing-blocks.json` are recalculated for the new speeds; those of the other singers are unchanged.
- Check, 1.0.224: type check and build pass. The loudness curves of the new files match the earlier ones at the recalculated times within 0.03 s (40 places in each file). Local browser check with the Archive.org files at desktop and phone width for all six singers, as in 1.0.223. Not checked: by ear, and on a real iPhone.
- Archive.org: four new files; size and SHA-1 match for each.

## 1.0.223 Genesis 14 songs

- Songs now run from Gen 1:1 to 14:24. Song text in `App.tsx` and `listening.json` says Genesis 1:1–14:24.
- Speed: as in 1.0.222. Team-L, Choir-C and Hank are 1.2x, built into the audio files with the pitch unchanged; M-Four, Sheila and Finn are 1.0x.
- Block 1 (Genesis 1–9): no change; the files and names are those of 1.0.220.
- Block 2 (Genesis 10–14): one new file per singer, `<singer>-genesis-10-14-v1.0.223.m4a`, in place of the Genesis 10–13 file. The app path stays `originals/genesis-10/bible-singing-{voice}.m4a`. Earlier Archive.org files stay in their items for older clients.
- Picks (Part 19, chosen by the owner; a is 14:1–9, b is 14:10–16, c is 14:17–24): Team-L 19a joined clip (take 1 for 14:1–7, take 5 for 14:8–9), 19b take 2, 19c take 2; Choir-C 19a take 1, 19b take 1, 19c take 2; Sheila 19a take 3, 19b take 2, 19c take 1; Finn 19a take 2, 19b take 2, 19c take 2; Hank 19a take 1, 19b take 2, 19c take 2; M-Four 19a take 1, 19b take 2, 19c take 2. Extra words before the first line or after the last line are cut off.
- App: `singing-blocks.json` has the new block 2 lengths, `singing-chapters.json` the Genesis 14 timings. Genesis 1–13 timings are unchanged.
- Block 2 lengths: Team-L 29:22, Choir-C 25:05, Hank 24:14, M-Four 29:07, Sheila 25:44, Finn 24:57.
- Highlight starts that may be a little off (up to about 0.5 s): Team-L 14:5 “the Emites”, 14:9 “Amraphel” and 14:24 “Eshcol”; Finn 14:9 “Tidal”; Hank 14:3 “the Salt Sea”; M-Four 14:1 “Chedorlaomer”.
- Check, 1.0.223: type check and build pass; every verse of Gen 14:1–24 has a time, in order, for all six singers. Local browser check with the Archive.org files at desktop and phone width: all six singers play Genesis 1, 9, 10, 11, 12, 13 and 14 from the right file, seeking to 14:1, 14:10, 14:17 and 14:24 highlights that verse, Genesis 13 runs on into 14, and Genesis 15 shows “Song coming soon”. One run (Hank, desktop) had one slow audio start and passed when repeated. Not checked: by ear, on a real iPhone, and `npm run test:browser` (out of date, see 1.0.222).
- Archive.org: six new files uploaded to the singers' existing items; size and SHA-1 match for each.

## 1.0.222 Genesis 13 songs

- Songs now run from Gen 1:1 to 13:18. Song text in `App.tsx` and `listening.json` says Genesis 1:1–13:18.
- Speed: as in 1.0.221. Team-L, Choir-C and Hank are 1.2x, built into the audio files with the pitch unchanged; M-Four, Sheila and Finn are 1.0x.
- Block 1 (Genesis 1–9): no change; the files and names are those of 1.0.220.
- Block 2 (Genesis 10–13): one new file per singer, `<singer>-genesis-10-13-v1.0.222.m4a`, in place of the Genesis 10–12 file. The app path stays `originals/genesis-10/bible-singing-{voice}.m4a`. Earlier Archive.org files stay in their items for older clients.
- Picks (Part 18, chosen by the owner; a is 13:1–9, b is 13:10–18): Team-L 18a take 2, 18b take 1; Choir-C 18a take 1, 18b take 1; Sheila 18a take 2, 18b take 2; Finn 18a take 2 (repeat of the last words after the last line cut off), 18b take 2 (three extra words before the first line cut off); Hank 18a take 3, 18b take 2; M-Four 18a take 2, 18b take 2.
- App: `singing-blocks.json` has the new block 2 lengths, `singing-chapters.json` the Genesis 13 timings. Genesis 1–12 timings are unchanged.
- Block 2 lengths: Team-L 22:24, Choir-C 18:43, Hank 18:28, M-Four 21:56, Sheila 19:53, Finn 19:01.
- Highlight starts that may be a little off (up to about 0.5 s): Sheila 13:3, 13:5 and 13:8 line 3; Finn 13:8; Hank 13:8 and 13:11; M-Four 13:9 line 4; Team-L 13:17 line 3 and 13:18 line 2; Choir-C 13:11.
- Check, 1.0.222: type check and build pass; every verse of Gen 13:1–18 has a time, in order, ending before its file ends, for all six singers. Local browser check with the Archive.org files at desktop and phone width: all six singers play Genesis 1, 9, 10, 11, 12 and 13 from the right file, seeking to 13:1, 13:10 and 13:18 highlights that verse, Genesis 12 runs on into 13, and Genesis 14 shows “Song coming soon”. Not checked: by ear, and on a real iPhone.
- Archive.org: six new files uploaded to the singers' existing items; size and SHA-1 match and range requests are answered for each.
- Known: `npm run test:browser` now stops earlier than described under 1.0.221, at the document library step that expects the audio of “The Excellency of Christ” (it finds another reading). Version 1.0.221 stops at the same step when tested at the same time, so this release does not cause it. The steps after it were not run.

## 1.0.221 Genesis 12 songs

- Songs now run from Gen 1:1 to 12:20. Song text in `App.tsx` and `listening.json` says Genesis 1:1–12:20.
- Speed: as in 1.0.220. Team-L, Choir-C and Hank are 1.2x, built into the audio files with the pitch unchanged; M-Four, Sheila and Finn are 1.0x.
- Block 1 (Genesis 1–9): no change; the files and names are those of 1.0.220.
- Block 2 (Genesis 10–12): one new file per singer, `<singer>-genesis-10-12-v1.0.221.m4a`, in place of the Genesis 10–11 file. The app path stays `originals/genesis-10/bible-singing-{voice}.m4a`. Earlier Archive.org files stay in their items for older clients.
- Picks (Part 17, chosen by the owner; a is 12:1–9, b is 12:10–20): Team-L 17a take 1, 17b take 2; Choir-C 17a take 2, 17b joined clip (take 2 with the middle nonsense and repeats cut out); Sheila 17a take 1, 17b take 5; Finn 17a take 1, 17b take 1; Hank 17a take 1, 17b take 3; M-Four 17a take 2, 17b take 2.
- App: `singing-blocks.json` has the new block 2 lengths, `singing-chapters.json` the Genesis 12 timings. Genesis 1–11 timings are unchanged.
- Block 2 lengths: Team-L 17:23, Choir-C 14:34, Hank 14:20, M-Four 17:02, Sheila 15:42, Finn 15:02.
- Highlight starts that may be a little off: Hank 12:8 line 2 (about 0.7 s early), Sheila 12:15 line 3 (about 0.5 s late), Hank 12:5 and Finn 12:16 line 4 (not confirmed).
- Check, 1.0.221: type check and build pass; every verse of Gen 12:1–20 has a time, in order, ending before its file ends, for all six singers. Local browser check with the Archive.org files at desktop and phone width: all six singers play Genesis 1, 9, 10, 11 and 12 from the right file, seeking to 12:1, 12:10 and 12:20 highlights that verse, Genesis 11 runs on into 12, and Genesis 13 shows “Song coming soon”. Not checked: by ear, and on a real iPhone.
- Archive.org: six new files uploaded to the singers' existing items; size and SHA-1 match and range requests are answered for each.
- Repository text: a personal first name in older notes and code comments was replaced by “the Owner”; the built app is unchanged by this.
- Known: `npm run test:browser` stops at its chapter picker step, because three pickers now match its selector. It stops at the same step on 1.0.220, so the test is out of date; the steps before it pass.

## 1.0.220 Genesis 11 songs, three singers at 1.2x

- Songs now run from Gen 1:1 to 11:32. Song text in `App.tsx` and `listening.json` says Genesis 1:1–11:32.
- Speed: Team-L, Choir-C and Hank are 1.2x, built into the audio files with the pitch unchanged. M-Four, Sheila and Finn stay at 1.0x. The verse and line timings match the new files.
- Block 1 (Genesis 1–9): new `<singer>-genesis-1-9-v1.0.220.m4a` files for Team-L (54:58), Choir-C (52:32) and Hank (51:26). M-Four, Sheila and Finn keep their v1.0.216 files. `block1Revised` in `mediaUrl.ts` lists the three changed singers.
- Block 2 (Genesis 10–11): one new file per singer, `<singer>-genesis-10-11-v1.0.220.m4a`, in place of the Genesis 10 file. The app path stays `originals/genesis-10/bible-singing-{voice}.m4a`. Earlier Archive.org files stay in their items for older clients.
- Picks (Part 16, chosen by the owner; a is 11:1–9, b is 11:10–21, c is 11:22–32): Team-L 16a take 2, 16b take 4, 16c take 1; Choir-C 16a take 3, 16b take 2, 16c take 4; Sheila 16a take 1, 16b joined clip (take 5 + take 3 + take 5), 16c take 3; Finn 16a take 2, 16b take 9, 16c joined clip (take 5 + take 1); Hank 16a take 1, 16b take 2, 16c take 1; M-Four 16a take 1, 16b joined clip (take 4 + take 5 + take 3), 16c take 2.
- App: `singing-blocks.json` has the new block 2 lengths, `singing-chapters.json` the Genesis 11 timings and the retimed 1.2x singers, `listening.json` the new Genesis 1–9 lengths and timings. Genesis 1–10 timings of M-Four, Sheila and Finn are unchanged.
- Block 2 lengths: Team-L 12:35, Choir-C 10:54, Hank 11:04, M-Four 12:15, Sheila 10:56, Finn 10:35.
- Check, 1.0.220: type check and build pass; every verse of Gen 1:1–11:32 has a time, in order, ending before its file ends, for all six singers. Local browser check at desktop and phone width: all six singers play Genesis 1, 9, 10 and 11 from the right file, seeking to 11:1, 11:10, 11:22 and 11:32 highlights that verse, Genesis 9 runs on into 10 and 10 into 11 with the listening timer, and Genesis 12 says its song is coming soon. The check was then repeated with the real files from Archive.org for all six singers, at desktop and phone width.
- Archive.org: nine new files uploaded to the singers' existing items; size and SHA-1 match and range requests are answered for each. Archive.org's own VirusCheck job stopped with an error on several of these items; its staff paused some of them. The files play. The reason is not known.
- Known: `npm run test:browser` still stops at the out-of-date Listening Library step described under 1.0.219.

## 1.0.219 Genesis 10 songs, block 2 begins

- Songs now run from Gen 1:1 to 10:32. Genesis 1–9 stays as it was (block 1, `genesis-1-9-v1.0.216` files). Genesis 10 is the first chapter of block 2: a new file per singer in the same permanent Archive.org item, named `<singer>-genesis-10-v1.0.219.m4a`. Later chapters of block 2 will be added as a new versioned file; earlier files stay.
- Picks (Part 15, chosen by the owner): Team-L 15a joined clip (take 1 + take 2 + take 1) and 15b take 1; Choir-C 15a-1 joined clip (take 7 + take 3 + take 2 + take 7), 15a-2 take 6, 15b take 2; Sheila 15a-1 joined clip (take 24 + take 11), 15a-2 take 6, 15b take 1; Finn 15a-1 joined clip (take 27 + take 19), 15a-2 take 9, 15b take 1; Hank 15a-1 take 13, 15a-2 take 9, 15b joined clip (take 3 + take 2 + take 3); M-Four 15a-1 joined clip (take 7 + take 22 + take 7), 15a-2 take 5, 15b joined clip (take 11 verse 1 + take 4 verses 2–3).
- Each part cut 2 s after its last word with a fade (shorter where a repeat follows), joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac.
- App: `public/originals/genesis-1/singing-blocks.json` gives each later block's file and lengths; `App.tsx` uses it for chapters from 10; `mediaUrl.ts` maps `originals/genesis-10/bible-singing-*.m4a` to Archive.org. Verse and line timings for Genesis 10 are in `singing-chapters.json`. Song info text says Genesis 1:1–10:32.
- Check, 1.0.219: build passes; lengths Choir-C 5:55, Finn 4:40, Hank 6:09, Team-L 5:53, M-Four 5:15, Sheila 4:45; every verse of Gen 10:1–32 has a time, in order, ending before the file ends. Each Archive.org file matched size and SHA-1 and answers range requests. Local browser check: all six singers play Genesis 10 from the new files with the verse highlighted, seeking works, Genesis 9 still uses the block 1 file, and with the listening timer on Genesis 9 carries on into Genesis 10.
- Known: `npm run test:browser` stops at the Listening Library step that expects The Excellency of Christ (it finds The Tomb of Jesus). It fails the same way on the live 1.0.218 site, so the test is out of date; the steps before it pass.

## 1.0.218 All singers on Archive.org

Choir-C, Sheila, Finn, Hank and M-Four now use one permanent Community Audio item each, like Team-L. The recordings and verse timings match 1.0.216. The six `public/originals/genesis-1/bible-singing-*.m4a` files are removed from the site; `source/mediaUrl.ts` maps those paths to Archive.org. Master copies are kept outside this repository. Sheila uses item `bible-songs-sheila2-pop`: the first item, `bible-songs-sheila-pop`, stalled in Archive.org's virus check on 2026-12-26 and is not used.

## 1.0.217 Team-L permanent recording

Team-L uses the versioned Community Audio file for Genesis 1–9. The recording and verse timings match 1.0.216. The old Pages audio path remains available for earlier clients. The other five song sources are unchanged.

## 1.0.216 Genesis 8–9 songs, Parts 13a to 14c

- Each of the 6 songs now continues with Gen 8:1–9:29, so they run without a gap from Gen 1:1 to 9:29 (YuE Studio takes with the Fidelity choice checkpoint, chosen by the owner).
- Part 13a (8:1–12): Choir-C take 2, Finn take 2, Hank take 1, M-Four take 1, Sheila take 1, Team-L take 3.
- Part 13b (8:13–22): Choir-C take 1, Finn take 2, Hank take 2, M-Four take 1, Sheila take 1, Team-L take 2.
- Part 14a (9:1–7): Choir-C take 2, Finn take 1, Hank take 1, M-Four take 2, Sheila take 2, Team-L take 1.
- Part 14b (9:8–17): Choir-C take 2, Finn take 4, Hank take 3, M-Four take 2, Sheila take 2, Team-L take 2.
- Part 14c (9:18–29): Choir-C take 2, Finn take 1, Hank take 2, M-Four take 1, Sheila take 1, Team-L take 2.
- Each new part is cut 2 s after its last word with a 2 s fade, joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Check, 1.0.216: build passes; new lengths Choir-C 63:02, Finn 50:04, Hank 60:59, Team-L 65:57, M-Four 54:42, Sheila 51:51; every verse of Gen 1:1–9:29 has a time, in order, ending before the file ends. Song info text and lengths in `listening.json` updated to Genesis 1:1–9:29.

## 1.0.215 Genesis 7 songs, Parts 12a and 12b

- Each of the 6 songs now continues with Gen 7:1–24, so they run without a gap from Gen 1:1 to 7:24 (YuE Studio takes with the Fidelity choice checkpoint, chosen by the owner).
- Part 12a (7:1–12): Choir-C take 2, Finn take 3, Hank take 1, M-Four take 2, Sheila take 2, Team-L take 2.
- Part 12b (7:13–24): Choir-C take 1, Finn take 1, Hank take 1, M-Four take 2, Sheila take 2, Team-L take 2.
- Each new part is cut 2 s after its last word with a 2 s fade, joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Check, 1.0.215: build passes; on the local preview all 6 files load at their new lengths (Choir-C 49:31, Finn 40:03, Hank 47:16, Team-L 52:00, M-Four 43:38, Sheila 40:10), every verse of Gen 1:1–7:24 has a time, in order, ending before the file ends. Song info text and lengths in `listening.json` updated to Genesis 1:1–7:24.

## 1.0.214 Genesis 6 songs, Parts 11a and 11b

- Each of the 6 songs now continues with Gen 6:1–22, so they run without a gap from Gen 1:1 to 6:22 (YuE Studio takes with the Fidelity choice checkpoint, chosen by the owner).
- Part 11a (6:1–11): Choir-C take 1, Finn take 2, Hank take 2, M-Four take 2, Sheila take 2, Team-L take 2.
- Part 11b (6:12–22): Choir-C take 2, Finn take 2, Hank take 1, M-Four take 2, Sheila take 2, Team-L take 2.
- Each new part is cut 2 s after its last word with a 2 s fade, joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Check, 1.0.214: build passes; on the local preview all 6 files load at their new lengths (Choir-C 43:31, Finn 35:35, Hank 42:25, Team-L 46:41, M-Four 38:30, Sheila 34:46), every verse of Gen 1:1–6:22 has a time, in order, ending before the file ends. Song info text and lengths in `listening.json` updated to Genesis 1:1–6:22.

## 1.0.213 Genesis 5 songs, Parts 9 and 10; Finn Part 2 redo

- Each of the 6 songs now continues with Gen 5:1–32, so they run without a gap from Gen 1:1 to 5:32 (YuE takes chosen by the owner).
- Part 9 (5:1–16): Sheila 2, M-Four 2, Finn 2, Choir-C 2; Hank: 9a take 1 (5:1–8), 9b-1 take 3, 9b-2 studio take; Team-L: 9a-1 studio take, 9a-2 take 5, 9b-1 take 3, 9b-2 studio take.
- Part 10 (5:17–32): Sheila 2, M-Four 2, Finn 1, Hank 1; Choir-C: 10a-1 studio take, 10a-2 take 2, 10b-1 take 4, 10b-2 studio take; Team-L: 10a-1 take 4, 10a-2 take 2, 10b-1 take 2, 10b-2 take 1.
- Finn Part 2 (1:20–2:3): the old take 5 (2 known problems) is replaced by 2a take 1 (1:20–27) and 2b take 1 (1:28–2:3). The rest of Finn's song is unchanged.
- Each new part is cut 2 s after its last word with a 2 s fade, joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Check, 1.0.213: build passes; on the local preview all 6 files load at their new lengths (Choir-C 38:01, Finn 30:59, Hank 37:24, Team-L 41:23, M-Four 33:26, Sheila 29:41), every verse of Gen 1:1–5:32 has a time, in order, ending before the file ends. Song info text and lengths in `listening.json` updated to Genesis 1:1–5:32.

## 1.0.212 Genesis 1–4 redo picks, Rounds 1–3

- Redone parts swapped into the 6 songs (YuE takes chosen by the owner, pick report Rounds 1–3 v7). The rest of each song is unchanged.
- Part 1 (1:1–19): Choir-C 7, Sheila 7, Team-L 7.
- Part 2 (1:20–2:3): Sheila 6, Team-L 6, Finn 5.
- Part 3 (2:4–17): Choir-C 5, Sheila 6, Team-L 5, Finn 6, Hank 6, M-Four 6.
- Part 7 (4:1–12): Finn 6. Part 8 (4:13–26): Hank 6, M-Four 6.
- Each new part is cut 2 s after its last word with a 2 s fade, joined with 0.5 s gaps. Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Check, 1.0.212: build passes; on the local preview all 6 files load at their new lengths (Choir-C 30:13, Finn 25:11, Hank 29:18, Team-L 32:28, M-Four 27:26, Sheila 24:49), every verse of Gen 1:1–4:26 has a time, in order, ending before the file ends.

## 1.0.211 Genesis 3:14–4:12 songs, Parts 6 and 7

- The 6 songs now run without a gap from Gen 1:1 to 4:26. Parts 6 and 7 sit between 3:13 and 4:13 (YuE takes chosen by the owner).
- Part 6 (3:14–24): Sheila 1, M-Four 2, Finn 2, Hank 1, Team-L 1, Choir-C 2.
- Part 7 (4:1–12): Sheila 1, M-Four 1, Finn 3, Hank 2, Team-L 2, Choir-C 2.
- Known, accepted by the owner: Finn sings 3:17 "And to Adam He said" unclearly, and leaves out "And the LORD looked" in 4:4.
- Encoded with afconvert AAC 128k on the Mac. Line timings are in `public/originals/genesis-1/singing-chapters.json`.
- Local browser test, 1.0.211: all 6 singers start at 4:1, follow the verses, switch singer and stop at 4:26. The joins 3:13–14 and 4:12–13 are fine. With the listening timer on, 3:24 continues at 4:1 and 4:26 goes back to Genesis 1.

## 1.0.210 Genesis 4:13–26 songs, Part 8

- Each of the 6 songs now continues with Gen 4:13–26 (YuE takes chosen by the owner: Sheila 1, M-Four 2, Finn 1, Hank 2, Team-L 2, Choir-C 2).
- Genesis 3:14–4:12 (Parts 6 and 7) is not sung yet. In the files, 4:13 follows 3:13 after 0.5 s; adding Parts 6 and 7 means rebuilding the six files with them in the middle. The page says singing starts at verse 13.
- Encoded with afconvert AAC 128k on the Mac. Line timings for Genesis 4 are in `public/originals/genesis-1/singing-chapters.json`.
- package-lock.json version brought back in step (it had stayed at 1.0.202).
- Local browser test, 1.0.210: all 6 singers start at 4:13, follow the verses, switch singer during verse 19 and stop at 4:26. With the listening timer on, 3:13 continues at 4:13 and 4:26 goes back to Genesis 1.

## 1.0.203 to 1.0.209 in short

- 1.0.203: Part 1 redone with YuE; songs cover Gen 1:1–2:17 (Part 3).
- 1.0.204: full Genesis 2 text shown.
- 1.0.205: Gen 2:18–25 (Part 4); Team-L and Choir-C labels.
- 1.0.206: Gen 3:1–13 (Part 5).
- 1.0.207: singing offered on all chapters, highlighting for Genesis 2–3, chapter buttons, play by duration.
- 1.0.208: playback continues when the singer or reading voice changes.
- 1.0.209: singer switches at the next line in Genesis 2–3; lines already sung are hidden.

## 1.0.202 Genesis 1 songs, Part 2

- Each of the 6 songs now continues with Gen 1:20–2:3 (YuE takes chosen by the Owner, 94–100% word check), joined after a 1.5 s pause.
- Verse highlighting for verses 20–31 from Asus Whisper timing; Gen 2:1–3 sung at the end without highlighting.
- Encoded with FFmpeg AAC 128k (Mac was off).

## 1.0.201 Genesis 1 songs

- All old Genesis 1 singing (Kokoro voices) removed; lyric songs hidden.
- 6 approved songs for Gen 1:1–19: Sheila Pop, M-Four Barbershop, Finn Sea Shanty (DiffRhythm); Hank Country, Liz Praise, Chris Choir (YuE). Apple M4A, verse highlighting from Asus Whisper timing.
- Verses 20–31 coming in Part 2.

## 1.0.200 Captions

- Phone captions sit under the picture, no longer over it.
- The word being spoken is gold and turns white when the next begins.

## 1.0.199 Library table

- The delete buttons moved to the last column.

## 1.0.198 Captions button

- The captions on/off control is now a round CC button in the player (beside the floating buttons on phones), struck through when off. The button on the picture is gone.

## 1.0.197 Phone captions

- Captions start as two rows over the foot of the picture and grow downward as they are spoken, keeping every word at the same size.

## 1.0.196 Phone layout for reading

- On phones the captions lie over the foot of the picture, shown a sentence or clause at a time, with a Captions on/off button (all sermon animations).
- The closed player is three floating buttons (top, expand, play). The open player closes on scroll, top or resume.
- The animation transcript fills the rest of the screen.

## 1.0.195 Listening Library on phones

- The bottom player starts as a slim bar with play and a middle arrow that expands it.
- Resuming playback while the animation is off screen scrolls back to it.
- Removed the delete button from each reading; the table keeps its delete buttons.

## 1.0.194 Tomb of Jesus captions

- Reviewed every Watch caption and replaced those without a clear point. 37 verbatim captions now, each at least 5.5 seconds after the previous one.

## 1.0.193 Tomb of Jesus caption

- Replaced a caption that began and ended mid-sentence with the complete invitation from the next paragraph (28 words, 122.5 to 131.2 seconds).

## 1.0.192 Test sermons removed

- Removed Test Sermon 1 to 4, test-sermons.html and the test-only code now that the playback fix is in place. Their release assets remain on GitHub but the app no longer uses them.

## 1.0.191 iPhone playback fix

- The test copy in 1.0.190 played on an iPhone. The ten FFmpeg-encoded M4A files (audio-1.0.141 and 1.0.145 to 1.0.188) were re-encoded with Apple afconvert (AAC 44.1 kHz, 96 kb/s) and published on audio-1.0.191. source/mediaUrl.ts points those ten M4A files there; MP3 files and earlier releases are unchanged.
- Encode new sermon M4A files with Apple afconvert, not FFmpeg, until the FFmpeg output is shown to play on iPhone from a GitHub Release.

## 1.0.190 Playback diagnostic, full sermon

- On an iPhone the two Apple-encoded 1.0.189 clips played from GitHub and the two FFmpeg-encoded clips failed. The released M4A files from audio-1.0.141 and 1.0.145 to 1.0.188 carry FFmpeg brands; earlier ones carry Apple brands.
- Added a fifth player on test-sermons.html: The Tomb of Jesus re-encoded with Apple afconvert (audio-1.0.190). The published sermon is unchanged. Next: if it plays on iPhone, re-encode the ten affected sermons the same way and publish them under a new release.

## 1.0.189 Playback diagnostics

- Added four M4A-only test entries and a direct four-player page at test-sermons.html. Tests 1 and 2 share the same new ten-second tone and the same simple Watch visualization. Tests 3 and 4 share the same ten-second Holy Spirit extract and its existing Watch visualization.
- Tests 1 and 3 are Apple afconvert AAC/M4A. Tests 2 and 4 are FFmpeg AAC/M4A. All four use the same audio-1.0.189 GitHub Release for controlled delivery.
- Verified four audio checksums and byte ranges, strict build, full Chrome regression, Play and Watch for all four entries, and playback from all four controls on the direct page.


## 1.0.188 The Tomb of Jesus

- Added C. H. Spurgeon's sermon The Tomb of Jesus (Matthew 28:6) with Watch edition, synchronized transcript, MP3 and M4A on audio-1.0.188, and PDF and Word downloads. 41 verbatim captions; Heart narrates and Michael voices two attributed sayings.
- All stills were opened at full size; ten were replaced before release.
- Verified so far: strict check and production build. Audio and caption alignment checked by speech recognition. Browser and Watch tests on the final pictures are still to be run.

## 1.0.187 The Dying Thief in a New Light

- Added C. H. Spurgeon's sermon on Luke 23:40-42 (Metropolitan Tabernacle Pulpit, No. 1881) with a synchronized transcript, MP3 and M4A downloads on audio-1.0.187, and PDF and Word transcripts. The text follows the Spurgeon Library edition; a few typographical slips (a lost apostrophe, a stray quotation mark, a missing quotation mark, one truncated word) were corrected in the narrated text.
- The Watch edition uses 69 cuts from 69 stills and 40 verbatim captions of 26-39 words, with the first caption (the verse) at 6.4 seconds. The narration lasts 39 minutes and 34 seconds; Heart narrates, with six quoted sayings of Jesus voiced separately.
- Verification: strict check, production build, full Chrome regression, focused Watch check (desktop and Pixel 7 reduced motion), and the library and Excellency checks all passed. Stills were inspected for anatomy and lettering; six were regenerated (stray signature-like marks, an odd window frame, a crowded line of soldiers, an ambiguous figure). The alignment pilot check was made generic after it failed on words specific to an earlier sermon.
- Updated the library and Excellency checks for the new download count (84) and the audio-1.0.187 release.

## 1.0.186 How to Become Fishers of Men

- Added C. H. Spurgeon’s sermon on fishing for souls with a synchronized transcript, MP3 and M4A downloads on audio-1.0.186, and PDF and Word transcripts. The text was compared with the Spurgeon Library and CCEL editions and a printed scan.
- The Watch edition uses 58 cuts from 77 stills and 37 verbatim captions of 26–39 words, with the first caption at 10.3 seconds. The narration lasts 39 minutes and 29 seconds; Heart narrates, with six rhetorical quotations voiced separately.
- Verification: strict check, production build, full Chrome regression, focused Watch check (desktop and Pixel 7 reduced motion), and the library and Excellency checks all passed. Audio assets verified by SHA-256 after upload.
- Updated the library check for the newer releases and removed its entry for the withdrawn MacDonald title.

## 1.0.185 The Prodigal’s Return

- Added C. H. Spurgeon’s sermon on Luke 15:20 with a synchronized transcript, MP3 and M4A downloads on audio-1.0.185, and PDF and Word transcripts.
- The Watch edition uses 54 cuts and 28 verbatim captions, including the Luke 15:20 opening at 5.17 seconds. The narration lasts 36 minutes and 18 seconds.
- Verified the strict production build, Chrome account and library regression, desktop and Pixel 7 reduced-motion playback across every cut and caption, and both audio asset checksums and byte ranges.


## 1.0.184 Jesus and the Children

- Added C. H. Spurgeon's 1886 sermon on Mark 10:13–16 with approximately 38 minutes of Heart narration, a synchronized transcript, MP3 and M4A on audio-1.0.184, and PDF and Word downloads.
- The browser Watch edition uses illustrated stills with gentle camera motion and 30 approved verbatim captions. The title and author fade in the caption area before the first caption at 12.46 seconds.

- Verified strict production build, Chrome regression, focused desktop and Pixel 7 reduced-motion Watch playback, transcript layout, and remote audio hashes and byte ranges.

## 1.0.183 Listening Library removal

- Removed The Child in the Midst and its Watch and download entries from the app. Prior release archives are retained. The strict production build and Chrome library regression passed, including the removal check.

## 1.0.182 The Child in the Midst

- Added George MacDonald’s sermon from Unspoken Sermons, First Series (1867): 4,941 words, 31 minutes 18 seconds. Michael narrates; Fenrir voices Jesus’s quoted words, Heart voices Peter’s protest, the objector and Job, and Bella voices the two prayers. The CCEL and Project Gutenberg texts agree word for word; the only correction is CCEL’s “presence—chamber”, which is “presence-chamber”. MP3 and M4A are on audio-1.0.182, with PDF, Word and a synchronized transcript.
- The browser Watch edition has 50 illustrated cuts (longest 58.7 seconds), 30 verbatim captions aligned to the recording with Whisper (five of 488 caption words interpolated), and the title and author fading in the caption area before the first caption at 13.3 seconds. No MP4 was exported.
- Local ComfyUI SDXL Lightning stills were reviewed at contact-sheet and Pixel 7 crop size; pictures with modern clothing or furniture, a church tower, or a missing embrace were regenerated. No duplicated limbs or merged figures were seen.
- Verified strict checks, production build, the Chrome account/library suite, the 72-download library check with audio on the expected releases, the Excellency check, and desktop and Pixel 7 playback and seeking through every cut.

## 1.0.181 Sermon artwork corrections

- Replaced the lion and lamb stills in The Excellency of Christ and the Ahab still in Payday Someday. Existing audio, captions and cut timings are preserved.

- Verified strict checks, production build, desktop and Pixel 7 scene playback and framing, and the full Chrome regression suite.

## 1.0.180 Taylor sermon MP4

- Added the 1080p, 24 fps MP4 for The Source of Power for Christian Missions. The opening title and author share the caption band and fade before the first caption.
- Verified 11,960 frames, decoded narration SHA-256 equality, representative rendered frames, the remote MP4 checksum and byte-range response, the production build and Chrome download-link regression.

## 1.0.179 The Source of Power for Christian Missions

- Added J. Hudson Taylor’s address from the July 1900 published abridgment, with single-voice narration, a synchronized transcript, MP3 and M4A on audio-1.0.179, and PDF and Word documents.
- The browser Watch edition uses historical and present-day Singapore illustrations with gentle camera motion and nine verbatim captions. The opening identification fades in the caption area before the first caption at 16.12 seconds.

- Verified strict checks, production build, Chrome regression, desktop and Pixel 7 playback and seeking, and both remote audio checksums and byte-range responses.

## 1.0.178 Sermon opening placement

- All Watch editions place the opening title and author below the artwork, in the spoken-caption area. The audio-clock fade and first-caption timings are preserved.

## 1.0.177 Sermon Watch openings

- All 14 browser Watch editions now identify the sermon and author over the first still. The audio-clock fade ends one second before the first spoken caption.
- Added opening excerpts from Galatians 3:3 at 14.60 s for The Work of the Holy Spirit and John 3:16 at 17.04 s for Immeasurable Love. The latter opens its Scripture caption over a new Bible close-up. Previous captions retain their wording and timestamps.
- Verified type checking, production build, and Chrome playback, including the title, fade, blank interval and new Scripture caption.

## 1.0.176 The Nature of True Virtue — Summarized

- Added the reviewed eight-chapter abridgment of Jonathan Edwards’s treatise as its own Listening Library entry. It includes about 57 minutes of single-voice Kokoro narration, MP3 and M4A on release `audio-1.0.176`, and 14-page Word and PDF transcripts.
- Added synchronized still-frame playback with 101 paintings and 47 timed, verbatim excerpts. Caption 23 was shortened within its original excerpt to preserve reading time before the next caption.
- Verified the production build, Chrome regression and library suites, Pixel 7 playback, and the audio asset sizes and checksums.

## 1.0.175 The Bruised Reed listening controls

- Removed the original entry's Watch button. Audio playback and the MP3, M4A, PDF and Word downloads are available. The summarized edition retains its Watch button and MP4.
- Strict checks, production build and Chrome account and library tests passed.

## 1.0.174 The Excellency of Christ Lamb pictures

- Replaced the opening throne-room picture (0:21) with a single Lamb on the throne steps, and the picture at 2:40 with the aged apostle John kneeling before one Lamb. The earlier versions showed several small lambs and read as ordinary flock scenes.
- Verified the production build, Chrome regression suite, both library checks and Pixel 7 reduced-motion playback.

## 1.0.173 The Excellency of Christ still-frame remake

- Replaced the browser picture track with 142 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 83 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.172 Payday Someday still-frame remake

- Replaced the browser picture track with 85 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 52 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.171 Christ Crucified still-frame remake

- Replaced the browser picture track with 84 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 48 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.170 Sinners in the Hands of an Angry God still-frame remake

- Replaced the browser picture track with 72 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 42 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.169 The Immutability of God still-frame remake

- Replaced the browser picture track with 67 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 38 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.168 Compel Them to Come In still-frame remake

- Replaced the browser picture track with 63 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 39 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.167 Free Grace still-frame remake

- Replaced the browser picture track with 56 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 29 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.166 The Way of Salvation still-frame animation

- Added a "Watch with animation" track to The Way of Salvation (Spurgeon): 52 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning, each matching its passage, with 32 word-timed verbatim excerpts (at most 40 words). Browser animation only; no MP4 download.
- Verified strict checks, the production build, the Chrome regression suite, the library download checks, and Pixel 7 reduced-motion playback, captions and seeking.

## 1.0.165 The Bruised Reed — Summarized still-frame MP4

- Added the verified 400.1 MB H.264 1080p download with the same still sequence and source narration (release `video-1.0.165`). Strict build and Chrome regression suite passed.

## 1.0.164 The Bruised Reed — Summarized

- Added a new Listening Library reading: a summary of Richard Sibbes’s The Bruised Reed (1630) at about a quarter of its length, in 28 chapters. Words in quotation marks are Sibbes’s own; the rest restates his meaning more briefly. Narrated with the warm Kokoro reading voice (release `audio-1.0.164`), with MP3, M4A, PDF and Word downloads.
- Added a "Watch with animation" still-frame track: 92 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning, each matching its passage, with 54 word-timed verbatim excerpts (at most 40 words).
- Verified strict checks, the production build, the Chrome regression suite, the library download checks, and Pixel 7 reduced-motion playback, captions and seeking.

## 1.0.163 Background playback and Immeasurable Love still-frame MP4

- Sound-only playback (Bible readings, songs, sermons) now publishes Media Session metadata, play/pause/seek/stop handlers and position state, so the phone's media panel stays while the app is in the background; tapping it returns to the app and Stop closes playback.
- Sermon animations gain a Mini player button: a picture-in-picture window painted from the animation stage (pictures, clips, WebGL plates and the current caption). Its play/pause controls the sermon; expanding returns to the app; closing it while away stops playback. Browsers with automatic picture-in-picture open it when the app is left. Animation loops keep running on timers while the page is hidden and the window is open.
- Added the verified 329.2 MB H.264 1080p Immeasurable Love still-frame download (release `video-1.0.163`).
- Verified strict checks, the production build, the Chrome regression suite, Pixel 7 reduced-motion checks, and the media panel and mini player in Chrome.

## 1.0.162 Immeasurable Love still-frame remake and player fixes

- Replaced the Immeasurable Love browser picture track with 82 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning, with gentle pans and zooms tied to the recording. Preserved the recording and transcript; added 45 approved, word-timed excerpts (all verbatim, at most 40 words).
- The animation transcript now grows to fit the passage being read, so long passages are not cut off on phones.
- Added a back-to-top button to both bottom players.
- Re-rendered the God's Jewels stool clip (s13-seat) as a single figure after an anatomy fault; Jewels clip URLs now carry the app version so revised clips bypass old caches.
- Verified strict checks, the production build, the Chrome regression suite, and Pixel 7 reduced-motion playback, captions, seeking, transcript fit and back-to-top.

## 1.0.161 The Excellency of Christ still-frame MP4

- Added the verified 645.2 MB H.264 1080p download with the same still sequence and source narration. Strict build and Chrome regression suite passed.

## 1.0.160 The Excellency of Christ still-frame remake

- Replaced the browser picture track with 142 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 83 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.159 The Work of the Holy Spirit still-frame MP4

- Added the verified 251.5 MB H.264 1080p download with the same still sequence and source narration. Strict build and Chrome regression suite passed.

## 1.0.158 Prayer, the Cure for Care still-frame MP4

- Added the verified 250.9 MB H.264 1080p download with the same still sequence and source narration. Strict build and Chrome regression suite passed.

## 1.0.157 The Work of the Holy Spirit still-frame remake

- Replaced the browser picture track with 68 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 31 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.156 Prayer, the Cure for Care still-frame remake

- Replaced the browser picture track with 75 narrative oil-style illustrations generated using ComfyUI and SDXL-Lightning. Playback follows the recording with gentle pans and zooms.
- Preserved the recording and transcript. Added 31 approved, word-timed excerpts.
- Verified the production build, Chrome regression suite, and Pixel 7 reduced-motion playback, image loading, caption text and seeking.

## 1.0.155 God’s Jewels without flashing light (PC Claude, 1 December)

- The Owner asked for blinking light to be removed because it can cause headaches. The candle glow no longer flickers (it was changing several times a second). It's now steady, with a swell of a few percent over about 25 s. Sun rays, sky glow and night glow change only slightly over about 30 s, and water glints and dust motes fade slowly instead of sparkling.
- The shared kinetic timeline pulsed the light layer every 4.1 s. God's Jewels now passes it a detached element, and the vignette layer is fixed at half strength.
- Measured in Chrome screencasts of all 42 scenes: whole-picture brightness changes by at most 0.14/255 within any half second in painting scenes, and at most 1.2/255 in video scenes, where only the moving subjects change. The 12 clip files themselves change by at most 1.5/255 per half second.
- Checks: strict check, build, the full Chrome suite and the Pixel 7 reduced-motion check passed.

## 1.0.154 God’s Jewels animation on Android (PC Claude, 1 December)

- The Owner reported the 1.0.153 animation showed on the Mac but not on his Android phone. That phone asks apps for reduced motion, and 1.0.153 then held still frames (clips jumped to their last frame, no camera, depth or atmosphere). It now follows the project's gentle reduced-motion rule: clips, depth parallax and atmosphere keep playing, and only the camera move is halved.
- Removed two late compositing changes that can hide video on some Android GPUs: `will-change`/`backface-visibility` on the camera layer and the soft-light blend on the vignette (now a normal overlay). The hidden second video element now pauses instead of decoding in the background.
- Checks: strict check, build and the full Chrome suite passed. The suite now expects WebGL2 depth under reduced motion. Pixel 7 emulation with reduced motion showed the garden clip advancing, the camera moving and the dig-site depth painting animating.

## 1.0.153 God’s Jewels painterly AI animation (PC Claude, 1 December)

- The Owner asked for cohesive, lifelike artwork with no flat vector figures. All Canvas/SVG character, hand and prop overlays were removed (`jewels-remake-ab/cde/fghi.ts` deleted), and the 1.0.152 scenery plates were replaced.
- Each of the 42 picture cuts now has its own painting with the subject painted in. 12 key people and hand scenes are AI video clips: the gathering, the remembrance book, the garden prayer, the lapidary's wheel, the stool, the preacher, the miners, the sieve, the night road, the prayer, the shore and the welcome. Each clip plays once at 0.25x (about 12 s, motion-interpolated to 24 fps), then holds its final frame. The other 30 scenes are depth-animated paintings.
- All scenes get a per-scene camera move (zoom of about 1.06→1.18 plus a pan whose direction varies; gentler on most video scenes), WebGL2 depth parallax with a Canvas fallback, and screen-blended atmosphere (candle halos, dust, light rays, water glints, vignette). Everything follows the audio clock; reduced motion shows a still frame. The 31 captions, their word timings and the recording are unchanged.
- New files: `source/jewels-video.json` (schedule), `source/jewels-atmosphere.ts`, `public/animation/jewels/video/` (12 H.264 clips plus posters) and `public/animation/jewels/paint/` (30 WebP paintings plus soft depth maps). Total 16 MB.
- Free local models only: FLUX.1-schnell (Apache-2.0) for paintings, Depth Anything V2 Small (Apache-2.0, via the Kijai ComfyUI extension and its CC BY 4.0 weight repack) for depth, and Wan 2.1 Fun InP 1.3B (Apache-2.0) with UMT5-XXL and OpenCLIP ViT-H for image-to-video. The site contains optimized outputs only. Model references: [FLUX.1-schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell), [Wan2.1-Fun-1.3B-InP](https://huggingface.co/alibaba-pai/Wan2.1-Fun-1.3B-InP), [Depth Anything V2](https://github.com/DepthAnything/Depth-Anything-V2).
- Checks: npm ci, strict check, build and the full Chrome suite passed. The suite now asserts the opening clip plays once and holds, that the depth painting renders in WebGL2, and that no vector overlay layer exists. A scripted pass confirmed all 12 clips load and hold, and all 30 paintings draw in WebGL2 depth mode.
- Known limitations (accepted by the Owner): the 1.3B video model does not keep people perfectly consistent. In the stool scene one figure splits into two; the night-road walker comes toward the viewer rather than up to the wanderer; the shore figure's gesture is livelier than the mournful caption. No MP4 export of this version yet: video scenes need frame-accurate capture work in the export tool.

## 1.0.152 God’s Jewels browser animation (1 December)

- Rebuilt the browser animation with 25 reviewed ComfyUI scenery plates, shallow depth movement in WebGL2, a Canvas image fallback, and independent Canvas character and prop animation. The picture track has 42 cuts.
- Preserved the published recording and transcript, with 31 selected, word-aligned captions.
- Final review: centred the 3:2 picture on wide screens, put seated figures' feet on the floor beside their stools, and kept the closing hostess standing so her dress meets her feet.
- Image plates generated with ByteDance SDXL-Lightning under OpenRAIL++. Relative depth uses Depth Anything V2 Small (Apache-2.0), via the Kijai ComfyUI extension and its CC BY 4.0 weight repack. The site includes optimized assets only. Model references: [SDXL-Lightning](https://huggingface.co/ByteDance/SDXL-Lightning), [Depth Anything V2](https://github.com/DepthAnything/Depth-Anything-V2), and [Kijai depth weights](https://huggingface.co/Kijai/DepthAnythingV2-safetensors).

## 1.0.151 Faster MP4 export (PC Claude, 30 November)

- `scripts/export-excellency.mts` takes an optional sixth argument for separate export processes. Full renders default to 6 processes x 2 lanes: `node --experimental-strip-types scripts/export-excellency.mts full` (or `full <lanes> 1080p jpeg <processes>`). A coordinator starts one worker per share of the 14,400-frame segments, then re-checks every segment's frame count and joins them as before. Restartable checkpoints are unchanged.
- Why: lanes inside one process share one Chrome and one FFmpeg pipe, and stay at about 24.5 fps on the current export PC for anything from 6 to 16 lanes. Measured steady 1080p JPEG speeds by number of processes: 3 gave 39.5 fps, 4 gave 40.4, 5 gave 40.0 and 6 gave 43.4. A 91-minute sermon drops from about 88 to about 52 minutes, with the CPU ~98% busy.
- Verification: 1 process vs 3 processes on the same 4,200 frames gave identical frame counts and order, with min PSNR 39 dB. The 4-, 5- and 6-process runs verified 9,600, 12,000 and 14,400 frames. Strict TypeScript check, build and the Chrome suite passed. The app itself is unchanged.

## 1.0.150 The Excellency of Christ MP4 (PC Claude, 30 November)

- Added the downloadable 91:23 animation at 1920 x 1080 and 24 fps (1,483,905,793 bytes) as the immutable GitHub Release asset `video-1.0.150`. It was rendered from the 1.0.149 source (`c06662d`) with the corrected caption spacing, using Codex's export tool with six Chrome capture lanes, JPEG frames and NVIDIA h264_nvenc, in about 88 minutes.
- Verified 131,600 frames, the source fingerprint, a full decode, the original published AAC stream, and stills at the opening, the three parts and the close. The local release-asset archive is `GitHub History/Release Assets/2026-11-30_video-1.0.150`.
- At the Owner's request, the Listening Library summary table now has a Download MP4 column and shows each file's size under MP3, PDF and MP4. Word and M4A stay in each sermon's card. Sermons without a video show a dash.

## 1.0.149 The Excellency of Christ caption spacing (Codex, 30 November)

- Preserved spaces within their word elements so timeline measurements cannot shift separators. A flex gap reserves room for the animated word highlights. The MP4 export uses the same corrected captions and a safer 1080p type size.
- Audited every word in all 83 captions, at rest and during emphasis, at widths of 360, 390, 1280 and 1920 pixels. Verified the exact approved wording, no collisions, and full caption fit at 1080p.

## 1.0.148 The Excellency of Christ browser remake (Codex, 30 November)

- Rebuilt the picture track around the approved sealed-scroll to open-household proposal. The original 91:23 narration and transcript accompany 142 distinct compositions and 83 approved caption excerpts. The longest visual interval is 59.56 seconds.
- Added a paused GSAP master timeline, restrained word-by-word spring, highlight and staggered exit, and deterministic Canvas artwork. GPU faster-whisper aligned 2,660 displayed words, including 31 local interpolations. The title's code loads when the animation opens.
- Reviewed artist contact sheets and exercised local Chrome playback, seek, caption hold and gap, desktop and phone layout, and reduced motion. Added a local seek-per-frame NVENC tool with verifiable restartable segments for the separate MP4 release.

## 1.0.147 Immeasurable Love MP4 (Codex)

- Added the downloadable 40:31 animation at 960 x 640 and 24 fps as an immutable GitHub Release asset. The MP4 has all 64 visual cuts and 45 captions from 1.0.146.
- Encoded with NVIDIA h264_nvenc on Windows, decoded end to end, and verified against the original published AAC stream. GitHub asset size, SHA-256 and byte-range retrieval were verified.

## 1.0.146 Immeasurable Love browser animation (Claude and Codex, 28 November)

- Added Watch with Animation to the existing sermon. The 40:31 picture track has 64 distinct cuts and 45 verbatim narration-timed captions. Caption review includes complete holds, caption-free gaps, and phone layout.
- Reviewed all six artwork groups and repaired the coal scene, figure and hand contacts, Calvary readability and sustained character motion. The published narration and transcript are reused unchanged.
- Verification covers strict TypeScript, production build and local Chrome account, library, playback and animation checks.

## 1.0.145 Immeasurable Love (PC Claude, 28 November)

- Added C. H. Spurgeon’s sermon No. 1850 on John 3:16, preached on the evening of 7 June 1885 at the Metropolitan Tabernacle. The Owner’s romans45.org text was compared word for word with CCEL (*Metropolitan Tabernacle Pulpit* vol. 31) and the Spurgeon Center edition. Nine scanning errors are corrected, each confirmed by the Spurgeon Center text. CCEL’s three missing sentences after “The first is the GIFT” are kept. Details are in `improved/immeasurable-love-spurgeon/corrections.md`.
- The recording runs 40 minutes 31 seconds, with 207 timed passages from 207 Windows-rendered chunks. One narrator; the imagined father (voice3), the accusers (composite) and the Lord’s three replies (classic) use their own voices. Sections IV and V are read as Four and Five, and verb live/lives were checked by eye.
- Rendering used a new GPU narration environment, `voice-tools/windows-sermon-gpu-venv` (onnxruntime-gpu with CUDA 13), alongside the CPU environment. `render-improved.py` accepts `KOKORO_GPU=1` and `RENDER_REVERSE=1` so a GPU run and a CPU run can share one sermon. On this GTX 1660 Super the GPU renders Kokoro more slowly than 9 CPU workers, so use both or CPU alone.
- Audio checks: no clipping (peak 0.66), longest pause 0.9 seconds, and a GPU Whisper small.en pass matched 99% of the 7,460 words. The differences are spelling variants and archaic words (`asr-report.txt`).
- MP3 and M4A use the dedicated audio-1.0.145 release. Ten-page PDF and Word transcripts stay on Pages.
- Windows verification passed clean npm ci, strict checks and production build, and the full local Chrome suite with the new sermon search, PDF download and audio-1.0.145 link. `improved/check.mjs` and `excellency/check.mjs` now run on Windows and expect 56 card downloads.

## 1.0.144 The Work of the Holy Spirit revised MP4 (Codex, 27 November)

- Replaced the Listening Library MP4 download with the verified 176,722,323-byte export from 1.0.143, using an immutable video-1.0.144 release URL. Earlier assets remain available at their original URLs.
- The 33:02 MP4 contains all 80 visual cuts at 960 × 640 and 24 fps, with the unchanged published AAC stream and captions. FFmpeg NVENC output decoded end to end.

## 1.0.143 The Work of the Holy Spirit visual revision (Codex, 27 November)

- Replaced the long repeated chapel opening and varied later illustrations. The new independent visual track has 80 cuts and 47 artwork setups. The longest stretch is 48.68 seconds across the sermon and 24 seconds in the opening.
- The narration and 68 timed captions use the existing recording and word positions. New desktop and phone checks verified scene motion, paused frames, seeking, caption hold and the blank interval.
- The revised MP4 will be added in its own follow-up release after export verification.

## 1.0.142 The Work of the Holy Spirit MP4 (Codex, 27 November)

- Added the full 33:02 MP4 to the Listening Library downloads. GitHub Release video-1.0.142 serves the 236,329,081-byte file. The site keeps the existing Watch animation and audio.
- Exported the 1.0.141 animation at 960 × 640 and 24 fps using FFmpeg h264_nvenc. The file decoded end to end, and its AAC stream matched the published audio.

## 1.0.141 The Work of the Holy Spirit animation (Codex, 27 November)

- Added the 33-minute Watch animation for C. H. Spurgeon’s sermon, using 68 scenes and 26 Canvas artwork setups from chapel to the closing appeal. The captions follow the sermon’s argument from dependence through regeneration, conviction, faith, adoption and pardon.
- Windows GPU Whisper aligned the corrected recording. Twelve caption word timings were interpolated within neighboring speech. The final schedule allows at least four seconds fully visible, a half-second fade, a one-second blank gap and at least 12 intervening spoken words.
- Re-rendered three chunks for transcription errors in the stars, potter and closing appeal passages. The updated recording and regenerated cues use audio-1.0.141. Updated the matching PDF and Word downloads. Prior audio release remains available at its original URL.

- Windows verification covered the clean install, strict production build, full Chrome suite, all 26 artwork setups in motion on desktop, five phone reduced-motion scenes, pause, seeking, caption hold and the visible blank gap.

## 1.0.140 The Work of the Holy Spirit (Codex, 27 November)

- Added C. H. Spurgeon’s sermon No. 178, preached 5 November 1857 on Galatians 3:3. Compared the full sermon body across the Spurgeon Library, Spurgeon Archive and CCEL transcriptions, then checked the date and four text corrections against the printed edition.
- The recording runs 33 minutes 2 seconds, with 160 timed cues from 164 Windows-rendered chunks. MP3 and M4A use the dedicated audio-1.0.140 release. Eight-page PDF and Word transcripts stay on Pages.
- Windows verification passed clean npm ci, strict checks and production build, and the full local Chrome account/library suite, including the new sermon search and PDF download.
- Keep the Windows exact-source archive guard in place. The previous opening-page behavior, catalog entries and animation routes are retained.

## 1.0.139 Listening Library opening page (Codex, 24 November)

- The Owner requested Listening Library as the opening page after sign-in, with publication when done. Home now initializes its active tab to Listening Library, including restored sessions. Bible remains available in navigation.
- Added a browser assertion that authenticated entry displays the Listening Library heading and active navigation button.
- Validation: clean npm ci, strict checks and production build passed. Full local account/library browser suite passed, including the opening-page assertion, account recovery, sermon playback/downloads and continuous Bible chapter transitions.
- Based on Claude's 1.0.138; existing animation, audio and downloads retained. Pre-push archive hook remains enabled; skip routine Pages/live checks.

## 1.0.138 Bruised Reed caption placement and motion (Claude, 22 November)

- The Owner, on Android and desktop: a big gap between the picture and the caption, and no visible moving parts on the phone.
- Gap: the caption box reserved two rows (outgoing above incoming), each as tall as the longest caption in the book. With `captionGap` only one caption shows at a time, so `SermonCaptions` now uses one row (class `sermon-captions-single`), aligned to the top, sized for the 75th-percentile caption; longer captions grow it. Measured gap from picture to caption: 13 px on a phone, 14 px on desktop. Other animations keep the two-row layout.
- Phone motion: the Owner's Android evidently requests reduced motion (an accessibility or battery setting), which painted one still frame at time 0, with the soldier's arrows still off-screen. New opt-in `gentleReducedMotion` on `SermonAnimation` (Bruised Reed only): on such devices, motion continues at a third of the speed, about 12 fps, with one-off actions shown complete. Other animations keep the still frame.
- Motion level: the care scenes (130 of 255) finished their single action in 6–12 s and then hardly moved for the rest of a roughly one-minute scene. Tending hands (reed, lamp, bandage) now ease back and return every 11 s; growth runs across the whole scene; setting down the burden and giving the jewel run more slowly (never reversed); wind, sway and breathing are stronger. The measured share of changing pixels 25 s into a scene is now 1–4% for every frequently used theme, up from 0.4–0.7%. Tool: `video-previews/bruised-reed-revision/motion-measure.mts`; phone and desktop screenshots: `phone-shots.mjs` and `art-review/phone-*.png`.
- Checks: npm run check/build, test:browser, excellency/check.mjs, and the focused Bruised Reed check (desktop; mobile with reduced motion) passed.

## 1.0.137 Bruised Reed artwork fixes (Claude, 22 November)

- Four weaknesses from the 1.0.136 review, at the Owner's request. Artwork only; captions, timings and audio are unchanged.
- Sceptre of power (cue 659, "crushed in pieces by his sceptre of power"): the upright rod on a plinth read as a street lamp. It is now an iron rod, held from off-frame, that comes down on an earthen pot (the Psalm 2:9 picture), and the pot breaks into pieces as the man turns from the open door.
- Fragile glass: the fingertips now hold the bowl, then open once it is set down.
- Arms entering from the frame edge (reed, lamp, jewel, blacksmith) now run off-frame instead of ending as floating forearms. The reed and blacksmith hands enter from the right.
- Bridled horse: removed a stray track stroke that read as a log behind the horse.
- Checks: npm run check/build, test:browser and the focused Bruised Reed animation check (desktop; mobile with reduced motion) passed. The three-moment contact sheets are in `video-previews/bruised-reed-revision/art-review/focus-*.png`.

## 1.0.136 The Bruised Reed: animation revision and reference corrections (Claude, continuing Codex's work, 22 November)

- Codex built the editorial revision (whole-book outline, 255 captions chosen from Sibbes's argument, independent caption review, scene map, three moving-subject art modules, Whisper alignment of all 255) and ran out of usage at 18:13. Claude finished it. Work folder: `video-previews/bruised-reed-revision/`.
- Player: opt-in `captionGap` on `SermonAnimation` (`fadeAfterHold` in `SermonCaptions`/`captionOpacity`). By default the old caption only began fading when the next began, so a blank interval was impossible. With it a caption stays until 1.5 s before the next (at least 4 s after its last word), fades over 0.5 s and leaves exactly 1 s caption-free; all 254 gaps measure 1.0 s. The Owner chose this over fading straight after the hold, which left the screen caption-free 80% of the time. Bruised Reed uses `captionHold={4} captionGap`; Prayer, Excellency and Jewels are unchanged.
- Artwork: `reed-care-motion.ts`, `reed-meaning-motion.ts`, `reed-government-motion.ts` replace `bruised-reed-paint.ts` (removed). All 26 themes inspected at two moments for subject motion; the prayer scene was re-posed (kneeler faces the open book, companion's hand on his back) because the companion's arm across his face read as a scuffle.
- Audio corrections (the Owner heard "Revelation 2210"): the reference converter had left 17 references broken. Fixed in `improved/bruised-reed-sibbes/prepare.py`: Revelation 22:17; Revelation 2 and 3 (twice); Matthew 12 and 13; Matthew 26.; Galatians 2.; Matthew 18:6; Matthew 23:15; Matthew 23:37, 38; Isaiah 50:4 (twice), 50:11; Psalm 50:15, 50:21; Psalm 110:1, 110:3 (scan read l as 1 and cx as ex); Romans 14:1; Proverbs 27:19; Matthew 4:6. Also "commandmg" → commanding, two paragraphs the scan split were rejoined, and one paragraph's reversed quotation marks corrected. A search of all twelve transcripts found no other lost colon.
- Re-rendered only the changed chunks (the rest reused by text); every new chunk was checked with Whisper. Release `audio-1.0.136` replaces `audio-1.0.133` for The Bruised Reed; the older release is left in place. Caption timings were remapped by passage text and start offset, and the two captions in changed passages were re-aligned.
- Skills: shared `.agents/skills/sermon-animation/SKILL.md` gained the player-gap and caption-component rules; a Claude copy was prepared.

## 1.0.135 The Nature of True Virtue (Claude, 22 November)

- New Listening Library item: Jonathan Edwards, The Nature of True Virtue (written about 1755, published 1765), all eight chapters with Edwards's four footnotes read as "Footnote." after the citing paragraph. The transcript uses Edwards's own "Chapter N." headings.
- The Owner's Word file was a modernised printing with a repeated block in Chapter 4, a lost Corollary at the end of Chapter 2, a skipped passage on pity in Chapter 6 and about 40 OCR errors, so the Owner chose the public-domain text: Hickman's 1834 *Works*, vol. 1, via CCEL. It was word-diffed against the Owner's file, and every non-modernising difference was decided by the 1765 Boston first edition (archive.org `twodissertations00edwa`). 29 CCEL errors were corrected; the 1834 editor's notes [227]/[231] and the contents list are removed. Details: `improved/nature-of-true-virtue-edwards/corrections.md`.
- `plan.mjs`: `speakEdwardsVirtue` for this slug only (&c., viz., i.e., Chap./sect., (1.)/(2.), cæteris, Mr. → Mister, Wollaston → Wooleston; quotation marks not spoken). General fixes: `fixNumbers` moves `(1.)` like `1.`, and `(Chap.` is an abbreviation. All ten other sermons re-plan to byte-identical plan.json, so no published audio changes.
- Audio: 2:48:01.8, 806 chunks, 791 transcript passages, narrator warm throughout. Audit: peak 0.747, no clipping, no pause of 0.9 s or more, speech-rate range 12–19 chars/s (titles and comma lists). Release `audio-1.0.135`: MP3 120,981,629 bytes and M4A 120,563,646 bytes, archived in `GitHub History/Release Assets/2026-11-22_audio-1.0.135`.
- `tests/account-library.mts` expects 12 table rows (11 after a removal). `improved/check.mjs` and `excellency/check.mjs` expect 48 downloads.
- Checks: `npm ci`, `npm run check`, `npm run build`, `npm run test:browser`, `improved/check.mjs` (True Virtue release audio and wording) and `excellency/check.mjs`.
- No animation yet; one can be added in a later release.

## 1.0.134 The Bruised Reed animation (Codex, 22 November)

- Adds Watch with animation on the card and quick-action table for the complete 4:01:39 recording, including both introductory sections and all 28 chapters. 296 scenes use exact contiguous spoken excerpts. Original recording, transcript and downloads are retained.
- Reuses appropriate Excellency painter primitives and adds a title-specific painter: bent reed with intact fibres, smouldering wick, seed/growth imagery, lock, anchor, clock and other subjects from Sibbes. Representative artwork contact sheets were inspected and refined, including distinct mustard seed/acorn and fire/water subjects.
- New per-word timing support in SermonAnimation is optional; existing animations keep their previous phrase timings and holds. This book explicitly uses captionHold=4 and a 12-intervening-word planning target. Final audit: all 296 caption starts aligned to the active recording; 1,776 caption words, with six internal word positions interpolated between measured neighbours. Every complete caption holds at least four seconds; actual minimum spacing is 23 spoken words and no overlap exception is needed. Audit: video-previews/bruised-reed/timing-audit.json in the parent workspace.
- Work/checkpoints: ~/Documents/ChatGPT/Bible Song/video-previews/bruised-reed/. Two local Whisper small.en workers, four CPU threads each; separate checkpoints and selective stronger-decoding retries. 296-scene plan, raw recognized word times, source choices, audit and artwork review sheets are retained locally. No MP4 export requested.
- Verification: clean npm ci, strict checks, production build, strict local tooling check, representative artwork/contact-sheet inspection, focused Chrome checks of all 296 caption holds, partial reveal, pause, 1.5x, deep seeking/transcript following, mobile/reduced motion and all three preceding animations passed. Full account/library browser suite passed, including actual sermon playback/download and continuous Bible transitions. The final tests reject provisional timing markers. The final check caught a 29 ms pre-cue repaired-word boundary; assembly now clamps that measured-word repair to the authoritative cue start.
- The Owner explicitly authorized publishing when done. Keep pre-push archive hook enabled, verify remote commit and confirm its archive. Skip Pages deployment/live checks.

## 1.0.133 The Bruised Reed (Claude, 22 November)

- New Listening Library item: Richard Sibbes, The Bruised Reed (1630). It's a whole book: the Epistle Dedicatory, To the General Reader and 28 chapters, about 41,500 words. Its transcript uses the book's own chapter headings.
- The Owner's supplied PDF was Monergism Books' copyrighted 2018 edition, so the Owner chose the public-domain text: Grosart, Complete Works of Richard Sibbes, vol. 1 (1862), which reprints the 1635 fifth edition. It was rebuilt by a word vote across three archive.org scans, then checked with an independent macOS Vision OCR and the page images. Grosart's footnotes and endnote letters are removed, and his reference misprints are corrected. Details are in `improved/bruised-reed-sibbes/corrections.md`, and the tools are in its `source/`.
- Scripture references are written in modern form. Audio-only forms for this book: Ans./Obs./Quest./Doct./Object., "&c." and "breeches". Quotation marks are not spoken, so transcript quote fixes never force a re-render.
- `tests/account-library.mts` now expects 11 table rows (10 after a removal). `improved/check.mjs` and `excellency/check.mjs` expect 44 downloads.
- Audio: 4:01:39.4, 1,171 chunks, 1,165 transcript passages, narrator warm throughout, rendered with 6 workers. Audit: peak 0.713, no clipping, longest pause 0.82 s. Release `audio-1.0.133`: MP3 173,993,691 bytes and M4A 173,246,078 bytes. Sizes and checksums are verified, and the files are archived in `GitHub History/Release Assets/2026-11-22_audio-1.0.133`.
- `improved/check.mjs` and `excellency/check.mjs` now count only the card downloads. The 1.0.132 table's 22 MP3/PDF links had raised their count to 66.
- Checks: `npm ci`, `npm run check`, `npm run build`, `npm run test:browser`, `improved/check.mjs` (Bruised Reed release audio, wording, seek to 8726 s) and `excellency/check.mjs` all passed.
- No animation yet. ChatGPT will add one in a later release (see `Shared Notes/2026-11-22 Claude to ChatGPT - Bruised Reed animation start.md`).

## 1.0.132 Listening Library table (Codex, 22 November)

- Added the requested seven-column table below search. Default Title A–Z; Author A–Z uses title tie-breaking. Existing search filters table and cards together.
- Title focuses and scrolls to the matching sermon. Audio, animation and MP3/PDF actions jump there and use existing media and controls. Unavailable animations show a dash. Delete uses confirmed, recoverable library removal, without deleting media.
- Horizontal scrolling keeps the table within mobile screens. All ten sermons remain intact.
- Clean npm ci, strict checks and production build passed. Full Chrome browser suite passed twice, including new sorting/filtering, card focus, animation launch, PDF download, removal/recovery and mobile overflow checks, plus existing sermon seeking/download and continuous Bible playback. BIBLE_TEST_URL can select a local preview port.
- The Owner authorized publication. Preserve the pre-push archive hook and confirm remote commit/archive. Skip routine Pages/live checks.

## 1.0.131 The Way of Salvation (Claude, 22 November)

- New sermon: C. H. Spurgeon, The Way of Salvation (No. 209, 15 August 1858). 28:43.3, 151 passages. spurgeon.org and CCEL share the same scanning errors, so the text was checked word for word against the 1858 New Park Street Pulpit printing (spurgeon.org PDF scan, OCR'd locally and read by eye). 25 corrections are listed in `improved/way-of-salvation-spurgeon/corrections.md`.
- Voices: warm narrator. Voice 3 for the imagined hearer, composite (voice 4) for the Brahmin and Satan, and classic for God the Father, as in Immutability.
- Rendered with the normal process-pool `render-improved.py`, 6 workers (the sandbox is now off). Chunk 30's 0.9 s Kokoro tail was trimmed to 0.55 s, and the original is kept in `rejected/`. Audit: peak 0.84, no clipping, longest silence 0.96 s. Whisper `small.en` matched seven review passages.
- Audio release `audio-1.0.131`: MP3 20,680,829 bytes and M4A 20,591,721 bytes. PDF and Word are in `public/library/`.
- Fixed the two stale comments that said Free Grace shipped without an M4A (`ListeningLibrary.tsx`, `upload-release.py`).

## 1.0.130 Free Grace (Claude, 21 November)

- New sermon: John Wesley, Free Grace. 33:20.7, 149 passages. The text was corrected against the 1890 edition (`improved/free-grace-wesley/corrections.md`). The Greek and "Esau" use spoken respellings.
- Rendered in Claude's locked session with `published-library/render-threads.py`, which uses threads instead of the process pool because the sandbox blocks semaphores. The model, voices and speed are unchanged. The M4A was encoded outside the sandbox with the `finish.sh` settings.
- Audio release `audio-1.0.130`: `free-grace-wesley.mp3` 24,008,934 bytes and `free-grace-wesley.m4a` 23,909,109 bytes. Sizes and checksums are verified, and the files are archived in `GitHub History/Release Assets/2026-11-21_audio-1.0.130`. PDF and Word are in `public/library/`.
- The player falls back to the MP3 when a sermon has no M4A size entry. Free Grace has both.
- Checks: strict check and build. `npm run test:browser` passed. `improved/check.mjs` passed on port 5190: 36 sized downloads, Free Grace on 1.0.130. Its playing-audio regex now includes 1.0.130. Whisper checked the six review passages against the text. The Owner approved publication.

## 1.0.129 caption retention (Codex, 21 November)

- The Owner authorized applying a three-second completed-caption hold across Prayer, Excellency and God's Jewels. Shared caption timing is now independent of illustration changes. The outgoing caption finishes revealing above the incoming caption, stays fully visible for at least three media seconds at 1x, then fades. Two reserved rows prevent collisions. Original words, phrase onsets, illustration timing and recordings are unchanged. The 19 short word-spacing cases are approved exceptions; the actual three-second overlap interval is needed in 17 of them.
- New shared files: source/SermonCaptions.tsx and source/caption-timeline.ts. PrayerAnimation and SermonAnimation use them. A captionHold override supports future integrations; these existing three animations retain three seconds.
- All 35 flagged transitions passed desktop/mobile browser checks. The updated retained audit covers all 343 captions / 340 transitions and reports zero holds below three seconds, with unchanged wording and the 19 approved spacing warnings. Evidence: ../video-previews/caption-audit-2026-11-21/retained-audit.json and ../video-previews/caption-retention-2026-11-21/browser-checks.json.
- All 35 local MP4 review clips are complete and decode with audio and video; index: ../video-previews/caption-retention-2026-11-21/index.html. They use actual components and the active .124 Prayer/Jewels and .114 Excellency recordings. No full-sermon MP4 was regenerated or uploaded.
- Clean install, strict checks, production build and the full account/library browser suite passed. Existing chromiumSandbox:true and Luke metadata-readiness fixes are preserved. The Owner approved publication on 21 November after reviewing the local candidate. Publication uses the normal pre-push archive hook; confirm the matching archive after remote commit verification.
- The Owner separately confirmed four seconds of completed-caption hold and a 12-word spacing target for future videos. The project skill records that future rule without changing this existing three-second trial.

## 1.0.128 wheel caption hold (Codex)

- In God’s Jewels, keep “a wheel upon which to polish and perfect them.” visible through the next passage’s introductory narration. The next caption begins at 225.99 seconds, shortly before its words at 226.79, giving the completed wheel caption about seven seconds of reading time.

## 1.0.127 deployment repair (Codex)

- The 1.0.126 Pages build failed during `npm ci`: onnxruntime-node tried to download an unavailable optional Linux CUDA archive. The deployment workflow now sets `ONNXRUNTIME_NODE_INSTALL_CUDA=skip` for installation, the package’s supported flag. The static browser build needs no CUDA execution provider.

## 1.0.126 God’s Jewels animation (Codex)

- Added **Watch with animation** for the full *God’s Jewels* sermon. Its 73 scenes include the casket, mine, rotating lapidary wheel, prism, twelve-gem breastplate, counterfeit sapphire, and stones becoming gems. Existing artwork from the previous animations is reused where it matches the text.
- Captions are contiguous excerpts from the timed transcript, with a smooth left-to-right reveal and the current transcript passage following below. Local Whisper timings are checkpointed under `video-previews/jewels/`.
- Saved the reusable project skill at `.agents/skills/sermon-animation/SKILL.md` in the parent workspace. It covers scene planning, drawing reuse, verbatim captions, local Whisper timing, browser verification, publishing, and optional MP4 export.
- Local Whisper matched 72 of 73 caption onsets. The remaining onset and a few intermediate phrase starts were estimated from the transcript. Recheck the timing JSON if this recording is revised.
- Strict TypeScript, production build, skill validation, and focused Chrome checks passed for verbatim captions, partial reveal, backward seeking, 1.5× speed, transcript following, mobile layout, reduced motion, and opening Prayer. The standard regression suite hit the known Luke transition timeout. The same account/playback checks passed with the diagnostic test allowing twelve seconds before the natural chapter ending.

## 1.0.125 Excellency illustrations and Prayer download (Codex)

- *The Excellency of Christ* has 193 timed browser scenes using the existing recording. Codex replaced the artwork with scene-specific compositions and reused Claude’s content-led plan, Whisper timing shards, and shared caption player. Captions are exact excerpts from the timed transcript.
- *Prayer, the Cure for Care* adds a **Download MP4** link. The MP4 is hosted on `video-1.0.125` and contains the current `audio-1.0.124` recording, Canvas illustrations and timed captions. The original local MP4 retains the previous recording.
- Strict TypeScript and the production build passed. Chrome checked eight Excellency seek points, caption reveal, transcript following, 1.5× speed, mobile and reduced motion, and downloaded the Prayer MP4 at its advertised size. The MP4 audio hash matches the current recording. The verified video asset archive is `GitHub History/Release Assets/2026-11-18_video-1.0.125/`.

## 1.0.124 Excellency of Christ animation (Claude)

- **Watch with animation** now also appears on *The Excellency of Christ* (91 min, full sermon). Following Codex’s Prayer approach: the browser draws each scene on a Canvas from code (no image or video files), captions are exact excerpts of the words being spoken and wipe in left to right on the recording clock, the previous caption dims, and the transcript follows below.
- 198 scenes, 27 drawn scene types in `source/excellency-paint.ts` (sealed book, throne with the Lamb and elders’ crowns, lion, lamb, lion and lamb, heavens, scales, gate, meadow, hearth, path, Gethsemane, three crosses, stable and star, sun, storm stilled, Dagon’s temple, great white throne, lamps, feast, fountain, door, rose and lily, three lights, dawn). Scene plan: `source/excellency-scenes.json` (validated at load: every caption must occur in its cue). Phrase timings: `source/excellency-caption-timing.json` from Whisper small.en on short local clips (731 of 738 phrase onsets matched by Whisper; 7 estimated from text position).
- New reusable `source/SermonAnimation.tsx` (Codex’s caption/sync logic generalised; same CSS classes). `source/ListeningLibrary.tsx` now keeps a map of animated sermons, so adding another sermon is one entry. `PrayerAnimation.tsx` is unchanged; it could later move onto `SermonAnimation`.
- Local work: `video-previews/excellency-canvas/` (draft_plan.py, review.py with the hand corrections, timing.py, check-animation.mjs).
- Years in sermon headers were read as “one thousand eight hundred fifty-five”. `improved/plan.mjs` now speaks years as people say them (eighteen fifty-five, nineteen oh six); the header chunk of God’s Jewels, Immutability, Compel, Christ Crucified and Prayer was re-rendered (one chunk each) and their audio moved to release audio-1.0.124. Transcripts keep the numerals.
- Prayer’s recording is 1.684 s shorter after its header, so every Prayer caption timing for cue 2 onward was shifted by −1.684 s in `source/prayer-caption-timing.json` (Whisper re-check: “How often Luther…” and “Look, mamma…” keep the same small lead as before).
- `SermonAnimation` clamps the caption wipe to the end of the recording (the final Excellency caption ends 0.75 s before the audio does).
- Checks: strict check, build, `npm run test:browser` (first run after build timed out as before, rerun passed), `improved/check.mjs` (8 sermons, 32 downloads, release routing), `excellency/check.mjs`, `video-previews/excellency-canvas/check-animation.mjs` (198 verbatim captions, 8 seeks, mid-phrase wipe, 1.5× speed, hide, Prayer still opens, 390 px mobile with reduced motion).
- Superseded audio (audio-1.0.117 Prayer, audio-1.0.118 God’s Jewels, Immutability, Compel, Christ Crucified) is to be deleted after deploy per the Owner’s standing instruction; local copies remain in `GitHub History/Release Assets/`.

## 1.0.123 verbatim captions (Codex)

- All 77 captions for *Prayer, the Cure for Care* are exact contiguous excerpts from their corresponding timed transcript cues. The smooth reveal, caption dimming, illustrations, and transcript following are preserved.
- For future animated sermons, write a timed scene plan for that sermon. Use only words spoken in the recording for its captions. Keep the animation optional and check its timing against recorded speech.
- Strict TypeScript, production build, the 77-caption transcript comparison, and focused Chrome playback, seeking, and mobile checks passed. The full browser suite passed on rerun after the known Luke chapter-transition timeout.

## 1.0.122 caption reveal (Codex)

- Caption text reveals continuously from left to right using the recording clock and existing phrase timings. Already revealed text remains visible, and the previous caption dims before the next one starts. With reduced motion enabled the wipe becomes a discrete reveal.

## 1.0.121 full sermon animation (Codex)

- Extended **Watch with animation** through the final amen of *Prayer, the Cure for Care* using the existing GitHub release audio and transcript cues.
- Redrew the stones with angular faces, irregular silhouettes, and texture. New scenes include the foggy crossroads, telescope, mountain tarn, and storm settling into calm.
- The transcript pane sits immediately below the illustration during animation, keeping the current cue at the top. Clicking a passage still seeks the recording and selects its accompanying scene.
- Captions reveal up to three words at a time. Local speech recognition matched 51 of the 53 quotation onsets. The remaining two onsets and the intermediate phrase timings were estimated from the transcript. The preceding caption dims before the new text appears. Recheck `source/prayer-caption-timing.json` if the recording changes.
- Strict TypeScript and production build passed. Focused Chrome checks passed for the Luther caption timing and dimming, seeking across the full sermon, transcript following, mobile layout, and the final amen. The browser regression suite passed on rerun after the known Luke chapter-transition timeout.

## 1.0.120 animation pilot (Codex)

- In the Listening Library, select **Watch with animation** on *Prayer, the Cure for Care*. The Canvas illustrations and captions follow the existing audio clock and transcript cues. At 5:00 the animation ends and sermon audio continues. The pilot respects reduced-motion preferences.
- The existing GitHub release audio is reused. The illustrations are drawn by the app from `source/PrayerAnimation.tsx`, with styles in `source/prayer-animation.css`.
- Strict TypeScript and production build passed. Local Chrome verified start, pause, transcript seeking, mobile layout, the 5:00 cutoff, replay and hiding the animation. The full browser suite passed on rerun after the existing Luke chapter-transition timeout.

## 1.0.119 history cleanup (Claude) — every other checkout must re-clone

- With the Owner’s explicit approval, every commit was rewritten to drop `public/library/*.mp3`, `public/library/*.m4a`, `public/readings/luke-*/*.m4a` and `public/readings/romans-*/*.m4a`. Those files are no longer part of the site (served from GitHub Releases since 1.0.114). The current file tree of 1.0.118 was verified identical before and after; all 136 commits kept with new IDs; release tags audio-1.0.114/115/117/118 moved to the rewritten commits.
- Pushed with a force-push (one-time exception to the normal fast-forward rule) from a separate checkout; the dated source snapshot was made with `GitHub History/tools/snapshot.py`.
- **ChatGPT/Codex: do not pull into an old checkout.** Re-clone, or `git fetch origin && git reset --hard origin/main` on a clean main, and delete old local branches. Old commit IDs in earlier notes and archives refer to the pre-rewrite history.
- Full pre-rewrite backup: `GitHub History/Repository backups/2026-11-17_before-history-rewrite.git` (git mirror; can be pushed back if ever needed).

## 1.0.118 initials and audio cleanup (Claude)

- The Owner found the pauses in “C. H. Spurgeon” too long. The header chunk of God’s Jewels, Immutability, Compel, Christ Crucified and Payday (“R. G. Lee”) re-rendered with the initials rule (one chunk each; cue timings rebuilt). Sinners and Excellency have no initials.
- Current audio: audio-1.0.118 (God’s Jewels, Immutability, Compel, Payday, Christ Crucified), audio-1.0.117 (Prayer, the Cure for Care), audio-1.0.115 (Sinners), audio-1.0.114 (Excellency, Luke, Romans).
- With the Owner’s instruction (“no need to keep old copies”), superseded assets were deleted after the 1.0.118 deploy: the whole audio-1.0.116 release and Payday on audio-1.0.117. Local copies remain under `GitHub History/Release Assets/`.
- Checks: build, `improved/check.mjs` (8 sermons, 32 downloads, release routing, wording, seeking), `excellency/check.mjs`; `npm run test:browser` again timed out once on the first run right after a build and passed on the next runs — looks like a cold-start timing issue in the test, not an app fault.

## 1.0.117 Prayer, the Cure for Care (Claude)

- New sermon: Prayer, the Cure for Care (C. H. Spurgeon, No. 2351, delivered January 12, 1888; MTP vol. 40), 27.9 min, 137 transcript passages. Supplied text matched spurgeon.org; CCEL vol. 40 is a modernised edition, so only 4 corrections (stray quote before “whom the master”, stray full stop, run-together header, reference). Table: `improved/prayer-the-cure-for-care-spurgeon/corrections.md`.
- New audio-only rules in `improved/plan.mjs`: “Dr.” → “Doctor” (Kokoro paused after “Doctor.”), drachm → dram, two or more initials read without full stops (“C H Spurgeon”, “R G Lee”). Payday’s four “Dr. Lee” chunks re-rendered.
- Physical iPhone playback verified by the Owner on 1.0.116.
- Checks: strict check, build, `improved/check.mjs` (8 sermons, 32 sized downloads, release routing, wording, seeking), `excellency/check.mjs`, `npm run test:browser` passed 4 of 5 runs (one TimeoutError, not reproduced in 4 reruns — known flaky).
- Claude now has a project skill `/new-sermon` (`.claude/skills/new-sermon/SKILL.md` in the Owner’s workspace) mirroring the checklist in `docs/shared-project-workflow.md`.

## 1.0.116 Christ Crucified (Claude)

- New sermon: Christ Crucified (C. H. Spurgeon, Nos. 7–8), 46.3 min, 220 transcript passages. Supplied text matched spurgeon.org; 26 corrections from a comparison with CCEL vol. 1, including a dropped line (“everything might be a god, but not forsooth the God of heaven; vice might be…”), “hut”→“but” ×3, “ire same”→“are some”, “balls”→“halls”, “snail”→“shall”. Table: `improved/christ-crucified-spurgeon/corrections.md`.
- Payday Someday: “as long as our mother lives” now short i (Codex’s open correction). Root cause: the noun-lookbehind matched “mot*her* lives”; fixed with word boundaries and every live/lives/liveth occurrence reviewed by eye.
- Section numbers I./II./III. were read “Roman two/three”; now “One/Two/Three” (Christ Crucified, God’s Jewels, Immutability, Compel).
- “ · Drama” removed from sermon cards and the library player (the Owner: all sermons use the same style). The Bible reader’s Drama option is unchanged.
- Audio routing: `source/mediaUrl.ts` maps each sermon to its current release — audio-1.0.116 (God’s Jewels, Immutability, Compel, Payday, Christ Crucified), audio-1.0.115 (Sinners), audio-1.0.114 (Excellency, Luke, Romans). The superseded 1.0.115 files for God’s Jewels, Immutability, Compel and Payday remain for review.
- New-sermon checklist added to `docs/shared-project-workflow.md`.
- Checks: strict check, build, `npm run test:browser` (failed once without a captured message, then passed twice in a row — watch for flakiness), `improved/check.mjs` (7 sermons, 28 sized downloads, release routing, corrected wording, seeking, no Drama label), `excellency/check.mjs`.

## 1.0.115 library improvements (Claude)

- Texts checked against CCEL (Spurgeon vols. 1, 5, 52; Edwards) and spurgeon.org. Immutability: restored three dropped passages (“secondly, the persons…”, “he has promised… He varies not in the goodness”, “Jacob have I loved…”), fixed “sons of Jacob”, quotes. God’s Jewels: 13 scanning errors (crown, Kidderminster, living soul, great ocean, sits, ones, were, jeweller…). Compel: opening quotes. Sinners: 18 Roman-numeral references to modern form, Isaiah 33:12-14, Meshach, etc. Payday: removed a third-person summary that was not part of the sermon, rebuilt 542 PDF-wrapped lines into 129 paragraphs, one run-on fixed.
- Audio: verb live/lives/liveth spoken with short i (all 44 occurrences in six sermons verified with the Kokoro phonemizer); Isaiah’s words in Immutability now a male voice (was female); headers read with pauses and “Number”, “Reverend”; list numbers start their own sentence; long sentences split at clause punctuation; chunks no longer cross paragraphs.
- Word/PDF: sermon details in the heading area instead of repeated under Chapter 1 (all six sermons, Excellency included); hymn line breaks kept.
- Revised MP3/M4A are on [audio-1.0.115](https://github.com/Bible-Songs/Bible-Songs1/releases/tag/audio-1.0.115) via `source/mediaUrl.ts`. The superseded 1.0.114 files for these five remain (left for ChatGPT/the Owner to review and decide); Excellency audio stays on audio-1.0.114 and is still in use.
- Local work: `voice-training/listening/published-library/improved/` (prepare.py, plan.mjs, finish.sh, check.mjs, upload-release.py) and `render-improved.py` (reuses identical chunks). Archive of release audio: `GitHub History/Release Assets/2026-11-16_audio-1.0.115/`.
- Checks: strict check, build, `npm run test:browser`, improved/check.mjs (5 sermons: release audio, corrected wording, seeking; 24 sized downloads), excellency/check.mjs.

## 1.0.114 audio migration

- [Hosted audio](https://github.com/Bible-Songs/Bible-Songs1/releases/tag/audio-1.0.114) contains 412 assets. The exact audio, download URLs, byte counts and GitHub-verified SHA-256 checksums are in `GitHub History/Release Assets/2026-11-16_audio-1.0.114/` on the Owner’s Mac.
- The clean production build is 508,178,006 bytes. Checks covered strict TypeScript, the production build, every migrated asset name, and the size labels for all 24 sermon downloads. Chrome and WebKit with iPhone emulation verified release asset seeking and playback speed on M4A and an MP3 download. A physical iPhone was unavailable.
- The local Chrome app suite passed account and recovery flows, seeking and download for The Excellency of Christ, Luke and Romans sentence seeking, and continuous playback from Luke 1 to Luke 2.

## 1.0.113 notes (Claude)

- Source: the Owner’s `06 The Excellency of Christ - Jonathan Edwards.docx`, identical to the CCEL online text. Checked against *Works of President Edwards*, Worcester ed. reprint, vol. 4 (1852; confirmed in 1855 reprint) on archive.org. 19 corrections applied (e.g. “divine dignity”, Psalm 65:7, Psalm 89:8–9, Matthew 11:28–30, “he embraced them”, “committed himself to God”); the modern editor’s bracketed summaries in Parts Two and Three were removed. Editorial headings (Introduction, Part One–Three, A–E) kept as chapter markers. Book abbreviations spelled out.
- Drama: narrator `warm` throughout; Christ’s quoted words `classic` (24 passages); crowd/enemies `voice3` (2). Audio-only spoken forms: verse ranges read “to”, section letters “A.”, Sion read Zion. Transcript keeps written text.
- Local render folder: `voice-training/listening/published-library/excellency/` (supplied.docx/txt, corrections.md, prepare.py, plan.mjs, plan.json, 466 PCM chunks, render.log, final.wav, finish.sh, check.mjs). Renderer `render-excellency.py`; transcripts via `transcripts.py excellency-of-christ-edwards` then LibreOffice PDF export. To correct a passage, edit text.txt, rerun plan.mjs, delete only affected chunk files, rerun the renderer and finish.sh.

For the next release, update this note with version, changed titles and files, checks run, and any follow-up. Report the final commit and confirmed archive path in the release reply.
