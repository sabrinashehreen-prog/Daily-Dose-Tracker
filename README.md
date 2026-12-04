# Daily Dose

A tracker for medications and rehab exercises. Add what you take or do, check
it off each day, and watch the streaks build.

**Live app:** <https://sabrinashehreen-prog.github.io/Daily-Dose-Tracker/>

Built with plain HTML, CSS and JavaScript. No framework, no build step, no
server, no account.

## What it does

- Add medicines and exercises with a dose and a time of day
- Check items off for today with one tap
- Groups by Morning / Afternoon / Evening / Night, each with its own counter
- Current streak, best streak, and misses in the last 7 days
- A month calendar per item showing every day you did it
- Export and import a backup file
- Installs to a phone home screen and opens offline

## Screenshots
<img width="1293" height="806" alt="Screenshot 2026-12-04 at 4 28 13 PM" src="https://github.com/user-attachments/assets/a678d8b8-8466-4b4f-87d1-000dbdab024b" />
<img width="1160" height="878" alt="Screenshot 2026-12-04 at 4 29 06 PM" src="https://github.com/user-attachments/assets/c883e4d5-f5ee-4f14-af5f-f1103a517ddb" />


## Your data

Everything stays in your own browser's `localStorage`. Nothing is uploaded,
and there is no account or server. That also means a browser that clears its
storage clears your history, so **use Export backup now and then** - that file
is the only copy you own.

## Run it locally

A service worker only runs over `https` or `localhost`, so opening the file
directly with `file://` works but skips the offline part. To get the real
thing:

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploying an update

The service worker caches the app so it opens offline. When you push a change,
bump `VERSION` in `sw.js` (`"v2"` to `"v3"`, and so on) so the old cache is
thrown away and people get the new version on their next visit.

## Project layout

| File | What lives there |
|---|---|
| `index.html` | Page structure and the add form |
| `styles.css` | The whole dark theme |
| `storage.js` | Reading and writing `localStorage` |
| `app.js` | State, rendering, streak and calendar maths |
| `sw.js` | Offline caching |
| `manifest.json` | Name, icons and colors for home-screen install |

## Evaluation

**Metric:** Medication adherence, in the units adherence is normally reported
in - doses taken as a percentage of doses scheduled, and missed doses per week.
Each tracked item is one scheduled dose per day, so for any item over a window,
adherence = checked-off days / eligible days x 100, and a miss is an eligible
day with no check-off.

**How I measured it:** This is functional validation, not a clinical study. No
patients were studied and no health outcome is claimed. I tested the app
against a hand count: added a test item, checked it off, and verified that the
current streak (1 day), misses this week (0), today's progress counter, and the
month calendar (today marked) all matched the hand count - then reloaded the
page and reopened the app offline and confirmed the same numbers came back. In
other words, the history stored in `localStorage` is the history the app
reports.

The counts are derived from `checkedDates`, never stored, so they cannot drift
out of sync with the record:

| Number on screen | How it is computed |
|---|---|
| Current streak | Consecutive checked days ending today - or yesterday, if today is not checked off yet |
| Best streak | Longest run of consecutive checked days ever recorded |
| Misses this week | Unchecked days among the 7 days before today |
| Today's progress | Items checked off today / items tracked x 100 |

Two deliberate choices in that table. First, today does not count against you
until it is over: an unchecked item is not yet a miss, and an unchecked today
does not break a streak, it just does not extend it yet - otherwise a perfect
ten-day run would read as zero every morning. Second, days before an item was
added are excluded, so adding an item today does not open with a backdated week
of failures.

**Cost:** $0 to run and $0 to use - no server, no API calls, no account, free
GitHub Pages hosting. The user's cost is one tap per dose.

**Limits:** Adherence here is self-reported - a check-off records that the user
tapped, not that a dose was verified as taken. The evaluation sample is my own
testing, so it validates that the tracking is correct, not that the app improves
anyone's health. The app also assumes one dose per day per item, so a
twice-daily medication has to be added as two items.

## Who benefits, and who could be harmed

**Who benefits:** People on a daily medication or rehab exercise routine who
want a simple, private tracker - especially people with poor connectivity, since
the app works fully offline; people who do not want a health routine tied to an
account or a cloud service; and anyone for whom a visible streak and calendar
make consistency easier. Caregivers helping someone follow a routine can use the
calendar view the same way.

**Who could be harmed, and how I reduced the risk:**

- **Data loss.** All history lives in the browser's `localStorage`, so clearing
  browser storage or losing the device loses it. That is why the app has Export
  and Import backup and why the README says to export regularly - that file is
  the only copy you own.
- **False reassurance.** A streak could make someone feel a routine is handled
  when it is not, and the app has no reminders yet. Daily Dose is a
  habit-support tool, not a medical device and not medical advice. It does not
  replace a clinician's or pharmacist's guidance.
- **Privacy on a shared device.** There is no account and no lock, so anyone
  holding the device can open the app and see the routine. Keeping data local
  and offline removes cloud-breach risk, but the device itself is the boundary.
- **Accessibility.** The app currently ships a dark theme only, which can be
  harder for some low-vision users. A light theme and an accessibility pass are
  the next steps.
