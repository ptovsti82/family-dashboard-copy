# Family Dashboard Template

A home dashboard for a wall display, TV, tablet or phone. It shows your photos, the weather and the clock, and gives the kids a place for chores, rewards, reading, learning and workouts. It's free to run: GitHub hosts the site, and your data lives in your own private Google Sheet.

It works as soon as you publish it, using made-up people and sample photos. Connect your own Sheet when you're ready.

| Page | What it does |
|---|---|
| **Home** | Photo slideshow, clock, weather, and this week's workout status |
| **Calendar** | All your Google Calendars together, by week or month |
| **Chores** | Kids tap chores to earn "Space Bucks" and trade them for rewards |
| **Parents** | Quick bonus buttons behind a separate Parent PIN |
| **Workouts** | Weekly goals, points, a sticker chart for little ones, and a yearly grid |
| **Reading** | A book challenge with goals by category and a pace chart |
| **Learn** | Activity ideas, a daily quest, and minutes by subject |
| **Play** | "What should we do?" picker for games, building sets, indoor and outdoor ideas |
| **Map** | Your area on Google Maps |
| **Upload** | Add photos from any phone (optional) |
| **Settings** | Turn pages on and off for every screen, behind the Parent PIN |

## What each part takes

Everything here is free. Times are rough estimates for someone doing it for the first time.

**Everyone starts here**

| Step | Time | Accounts |
|---|---|---|
| [Get your own copy](docs/1-get-your-own-copy.md), with weather for your city | 10 minutes | GitHub |
| [Connect a Google Sheet](docs/2-google-sheet.md) and add your family | 15 minutes | Google |

**Then add only the pages you want**

| Page | Time | Accounts | What the time goes to |
|---|---|---|---|
| [Calendar](docs/6-calendar.md) | 10 minutes | Google | Copying each calendar's ID into the Sheet |
| [Chores](docs/3-chores-and-rewards.md) | 15 minutes | Google | Typing in your chores and rewards |
| [Parents](docs/3-chores-and-rewards.md) | 1 minute | Google | Finding your Parent PIN in the Sheet |
| [Workouts](docs/4-workouts.md) | 5 minutes | Google | Choosing who takes part, and the weekly goal |
| [Reading](docs/5-reading-and-learning.md) | 10 minutes | Google | Setting goals and suggested books |
| [Learn](docs/5-reading-and-learning.md) | 15 minutes | Google | Listing your activities and links |
| [Play](docs/8-customize.md) | 20 minutes | None beyond GitHub | Listing your own games and building sets |
| [Map](docs/8-customize.md) | 2 minutes | None beyond GitHub | Setting your city |
| [Your own photos](docs/7-photos.md) | 10 minutes | None beyond GitHub | Uploading them to your copy |
| [Photo uploads from phones](docs/7-photos.md) (optional) | 20 minutes | Cloudinary | Creating the account and adding its keys to your script |

"Google" is the same account you use for the Sheet, so you only sign up once. The weather and the map don't need an account or a key. You can turn off the pages you skip on the dashboard's [Settings page](docs/8-customize.md).

## Set it up

You need a free GitHub account and a Google account. You won't install anything or write any code.

1. [Get your own copy](docs/1-get-your-own-copy.md) (10 minutes). You'll have a working demo site.
2. [Connect a Google Sheet](docs/2-google-sheet.md) (15 minutes). This replaces the demo data with yours.
3. Then, in any order:
   - [Chores and rewards](docs/3-chores-and-rewards.md)
   - [Workouts](docs/4-workouts.md)
   - [Reading and learning](docs/5-reading-and-learning.md)
   - [Google Calendar](docs/6-calendar.md)
   - [Photos](docs/7-photos.md)
   - [Pages, weather, map, games and colors](docs/8-customize.md)
   - [Put it on a wall display](docs/9-wall-display.md)

Stuck? See [Troubleshooting](docs/troubleshooting.md). Before you add anything personal, read [Privacy](docs/privacy.md).

## How it fits together

```
 Your screens  ──►  GitHub Pages            the pages, with nothing personal in them
      │
      └──────────►  Apps Script web app     checks the PIN
                         │
                         ├──►  your Google Sheet      people, chores, rewards, logs
                         └──►  your Google Calendars
```

- `_config.yml`: the settings you edit
- `backend/Code.gs`: the script you paste into your Google Sheet
- `assets/photos/`: slideshow photos
- `assets/data/`: the board game and building set lists

Developers: `bundle install && bundle exec jekyll serve` runs it locally. `node tests/backend.test.js` tests the backend.

## Credits

Sample photos are from Unsplash and Pexels and are listed in `_data/photos.yml`. Weather by [Open-Meteo](https://open-meteo.com). Charts by [Chart.js](https://www.chartjs.org) (MIT). Confetti by [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC).
