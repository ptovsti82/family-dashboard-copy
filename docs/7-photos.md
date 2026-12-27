# 7. Photos

There are three albums: **Family Photos**, **Bonus Photos** and **Daily Nature**. You can keep photos in your repository, or use Cloudinary so the family can add them from a phone.

> Both ways, treat your photos as public. Photos in a public repository can be seen by anyone. Cloudinary photos aren't listed anywhere, but anyone who has your site address could find them. See [Privacy](privacy.md).

## The simple way: the photos folder

1. In your repository, open `assets/photos/family`.
2. Choose **Add file**, then **Upload files**. Drag in your photos and commit.
3. Delete the sample photos: open each one, choose the three dots, then **Delete file**.

Do the same in `bonus` and `nature`. Use JPG or PNG files; iPhone HEIC files don't work in most browsers. About 2000 pixels wide is plenty, and smaller files load faster.

Daily Nature shows one photo a day in order. To give it a caption, add a line to `_data/photos.yml`.

## Uploads from a phone: Cloudinary

[Cloudinary](https://cloudinary.com) stores and resizes photos, and its free plan is enough for most families.

**Set up Cloudinary**

1. Create an account. Your **cloud name** is on the dashboard.
2. Go to **Settings**, **Security**. Under **Restricted media types**, clear **Resource list** and save. The slideshow needs this to list an album.
3. Go to **Settings**, **API Keys** and keep the page open.

**Give the script your key**

The API secret must never go in the repository or in the Sheet.

1. In your Sheet, open **Extensions**, **Apps Script**, then **Project Settings** (the gear).
2. Under **Script properties**, add `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` with the values from Cloudinary.

**Connect the site**

In `_config.yml`, set `cloud` under `cloudinary` to your cloud name. Open the camera icon at the top left of the homepage, pick an album, and add photos. Anyone with the Family PIN can upload.

New photos can take a few minutes to join the slideshow. To remove one, delete it in Cloudinary's Media Library. Until an album has photos, the slideshow uses the ones in your repository.

## Family crest

The **Family Crest** button shows every image in `assets/img` whose name starts with `crest`. Upload your own, for example `crest-1.png`, and delete the samples. To hide the button, remove `crest` from `bg_modes` in `_config.yml`.
