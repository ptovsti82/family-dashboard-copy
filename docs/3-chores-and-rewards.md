# 3. Chores and rewards

You need the [Google Sheet](2-google-sheet.md) connected first.

## Chores

Each row in the **Chores** tab is one chore for one kid. If two kids share a chore, give each of them a row.

| Column | What to enter |
|---|---|
| Chore | What to do |
| Assigned To | A name from the People tab |
| Space Bucks | What it earns |
| Frequency | See below |
| Last Completed | Leave it empty. The dashboard fills it in. |

Finished chores disappear and come back by themselves:

| Frequency | Comes back |
|---|---|
| Daily | The next day |
| Weekly | On Monday |
| Monthly | On the 1st |
| Once | Never |
| Anytime | It never disappears, so it can be done again right away |

To bring one back early, clear its **Last Completed** cell. "The next day" uses the time zone in your Sheet under **File**, **Settings**.

## Rewards

Each row in the **Rewards** tab has a **Reward**, a **Cost**, an **Icon** (any emoji) and a **Description**. Every kid sees the same list. Rewards they can't afford yet are dimmed.

A mix works well: a few small ones they can reach in a day or two, and one big one to save for.

## Fixing mistakes

- **Undo** on a kid's card reverses the last thing they did on that screen.
- To change a balance, edit **Space Bucks** in the People tab.
- The **Log** tab lists every chore, reward and bonus with the time.

## The Parents page

On phones, it's under **More**. On big screens, it's the lock in the menu. Enter the **Parent PIN** from the Settings tab, then tap +5, +10, +25 or +50.

The script checks this PIN, so nobody can give a bonus without it. Turn on **Keep unlocked** only on your own phone.

## Call them something else

Change `bucks_name` in `_config.yml`, for example to `"Star Points"`. Leave the "Space Bucks" column headers in the Sheet as they are.
