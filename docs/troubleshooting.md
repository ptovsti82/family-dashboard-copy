# Troubleshooting

## The site

**The page says 404.** Check **Settings**, **Pages** in your repository, and give it a few minutes the first time.

**My change isn't showing.** Open the **Actions** tab. A red mark means the site didn't build, most often because of a missing quote or changed spacing in `_config.yml`. Open the failed run to see the line, or undo your last edit. If it's green, reload the page without the cache (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).

**The page loads, but the photos and menu links are broken.** Add your repository's name to `_config.yml` as `baseurl: "/family-dashboard"`.

**It still says "Demo data".** `backend_url` is empty, or the change isn't live yet.

## The Google Sheet

**"The backend didn't answer with data."** Open your `backend_url` in a private browser window.

- If you see "The dashboard backend is running.", check for a typo in `_config.yml`.
- If Google asks you to sign in, the access is wrong. Go to **Deploy**, **Manage deployments**, the pencil, and set **Who has access** to **Anyone**.
- Some work and school accounts don't offer **Anyone**. Use a personal Google account.

**"That PIN isn't right."** It's in the **Settings** tab. The Parent PIN also works anywhere the Family PIN does.

**"Too many wrong PINs."** Wait 10 minutes.

**"The ... tab is missing."** In the Sheet, choose **Dashboard**, **Create missing tabs**. It doesn't touch the tabs you have.

**"... isn't in the People tab."** The name in Chores doesn't match the one in People.

**I changed the script and nothing happened.** You have to deploy a new version. See the end of [Connect a Google Sheet](2-google-sheet.md).

**Saving takes a second or two.** That's normal for Apps Script. The screen updates right away and saves in the background.

## Pages

**A page is missing from the menu.** It may be turned off. Open **Settings** in the menu (under **More** on a phone) and enter the Parent PIN. You can also clear the **Hidden pages** value in the Sheet's Settings tab.

**I turned a page off, but another screen still shows it.** Give it a few minutes. The screen also needs the Family PIN saved, so open its Chores page and enter it if it asks.

**"Unknown action: setPage".** Your script is older than your dashboard. Paste in the current one and deploy a new version. See the end of [Connect a Google Sheet](2-google-sheet.md).

## Calendar

**A calendar is missing.** Check its ID, and that it's in the Google account that owns the Sheet.

**It asks for permission, or says it can't access calendars.** Run **setup** again in the Apps Script editor and allow the calendar permission.

## Weather and photos

**There's no weather box.** The box hides when it can't load. Check that latitude and longitude are plain numbers, and that western longitudes start with a minus sign.

**Cloudinary photos don't show up.** Check that **Resource list** is cleared under **Restricted media types**, and that the tags in `_config.yml` match the tags on your photos.
