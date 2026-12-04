# GPA Calculator (C346 CA1)

A React Native (Expo) app for keeping track of module grades and working out your GPA
on Republic Polytechnic's 4-point scale.

## How it works
- **Home**: classes grouped by semester in a SectionList. Each row shows the module code,
  its credits and a coloured grade badge. Tap a class to edit or delete it.
  Tap a semester's name to rename or delete it. An empty semester shows
  "No classes yet", and an empty list shows "No semesters yet".
- **+ Add class**: type a module code, pick a grade, enter the credits and pick a semester.
  The semester dropdown lists every semester, however many there are.
  Blank codes, bad credits and a module code already in that semester are rejected with an alert.
- **+ Add semester**: give it a name (names must be different). It starts empty.
- **Reset**: after a confirm alert, puts the sample data back.
- **Edit class**: change the code, grade or credits, then Save (same duplicate check).
  The red Delete class button asks for confirmation first.
- **Calculate GPA**: opens the Summary screen with the weighted GPA, an honours label
  (e.g. Distinction or Merit), classes, credits, and the GPA of each semester.
- **What-if target**: on Summary, enter a target GPA and the credits you still have to take.
  The app shows the average grade points (and grade) you need in those credits.
- Data is saved on the device with AsyncStorage, so it stays after the app is closed.
  Classes saved before credits existed count as 4 credits (`defaultcredits` in Data.js).

## Grade scale
| Grade | A | B+ | B | C+ | C | D+ | D | F |
|---|---|---|---|---|---|---|---|---|
| Points | 4.0 | 3.5 | 3.0 | 2.5 | 2.0 | 1.5 | 1.0 | 0.0 |

GPA = sum of (grade points x credits) / sum of credits.

What-if: needed = (target x (credits done + credits left) - points so far) / credits left.

## Honours labels
| GPA | 3.6 and above | 3.2 and above | 2.0 and above | below 2.0 |
|---|---|---|---|---|
| Label | Distinction | Merit | Pass | Below pass |

These cut-offs are example values. They are not in the CA1 brief or slides, so change the
`honours` list in `Data.js` if RP's official ones are different.

## Setup
The folder is a complete Expo project (SDK 58), so you only need:
```
npm install
npx expo start
```
Then press `a` to open it on the Android emulator.

If you already ran other install commands in this folder, delete `node_modules` and
`package-lock.json` first, then run `npm install`.

## Files
- `package.json`, `app.json`, `index.js`, `assets/`: standard Expo project files
- `App.js`, `Navigation.js`: stack navigation (Home, Add, Edit, Semester, Summary)
- `Data.js`: starting data, grade point table, badge colours, default credits, honours cut-offs
- `Styles.js`: one StyleSheet shared by every screen
- `GradePicker.js`: re-usable grade dropdown
- `Home.js`, `Add.js`, `Edit.js`, `Semester.js`, `Summary.js`: the screens
