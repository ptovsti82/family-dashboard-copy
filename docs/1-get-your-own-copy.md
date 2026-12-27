# 1. Get your own copy

At the end of this page you'll have your own dashboard online, showing demo data.

## Copy the template

1. Sign in to [GitHub](https://github.com), or create a free account.
2. On the template's main page, choose **Use this template**, then **Create a new repository**.
3. Name it, for example `family-dashboard`. The name becomes part of your web address, so leave out your last name if you'd rather not share it.
4. Choose **Public**, then **Create repository**.

Free GitHub accounts can only publish websites from public repositories. That's fine here, because your family's information goes in your Google Sheet and not in the repository. [Privacy](privacy.md) explains what is and isn't visible.

## Publish it

1. In your new repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set the branch to **main** and the folder to **/ (root)**, then **Save**.
4. Wait two minutes and reload the page. Your address appears at the top. It looks like `https://YOUR-NAME.github.io/family-dashboard/`.

Open it. You should see a photo, the clock, and "Demo data" at the bottom. Tap around: the demo resets when you close the tab.

## Make it yours

All the settings are in one file.

1. In your repository, open `_config.yml` and choose the pencil (**Edit this file**).
2. Change `title` to what you want in the corner of the screen.
3. Change the weather `label`, `latitude` and `longitude`, and `map_query`. To find the numbers, right-click your city in [Google Maps](https://maps.google.com): they're at the top of the menu, latitude first. Use your city, not your house.
4. Choose **Commit changes**.

To hide pages you don't want, use the dashboard's **Settings** page once your Sheet is connected. See [Turn pages on and off](8-customize.md).

Every change you commit goes live by itself in a minute or two.

> Keep the spacing and quotes as they are. YAML files are picky: a missing quote stops the site from updating. If that happens, see [Troubleshooting](troubleshooting.md).

Next: [Connect a Google Sheet](2-google-sheet.md)
