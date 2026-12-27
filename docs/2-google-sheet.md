# 2. Connect a Google Sheet

The Sheet is where your real information lives. A small script inside it answers the dashboard, and only when it gets the right PIN.

## Create the Sheet

1. Go to [sheets.new](https://sheets.new) to make an empty Google Sheet. Name it, for example "Family Dashboard".
2. Choose **Extensions**, then **Apps Script**. A code editor opens.
3. Delete what's there.
4. Open [backend/Code.gs](../backend/Code.gs), copy all of it, and paste it in.
5. Choose the save icon.

## Run the setup

1. At the top of the editor, pick **setup** in the function menu, then choose **Run**.
2. Google asks for permission. Choose **Review permissions** and your account.
3. You'll see "Google hasn't verified this app". That's expected, because the app is the script you just pasted. Choose **Advanced**, then **Go to (your project name)**, then **Allow**.
4. Go back to your Sheet. It now has tabs such as People, Chores and Rewards, with sample rows.

The script needs permission to use your spreadsheets, read your calendars, and add a menu to the Sheet.

## Put it online

1. In the Apps Script editor, choose **Deploy**, then **New deployment**.
2. Choose the gear next to **Select type**, then **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. This lets your screens reach the script without signing in to Google. The PIN is what protects your data.
5. Choose **Deploy** and copy the **Web app URL**. It ends in `/exec`.

To check it, open that URL in a browser. You should see `The dashboard backend is running.`

## Connect the dashboard

1. In your repository, edit `_config.yml`.
2. Paste the URL between the quotes: `backend_url: "https://script.google.com/macros/s/.../exec"`
3. Commit the change and wait two minutes.
4. In your Sheet, open the **Settings** tab and find your **Family PIN**. The setup made one up for you.
5. Open your dashboard's Chores page and enter the PIN. You only do this once per device.

The "Demo data" note is gone, and you see the sample rows from your own Sheet.

## Add your family

Open the **People** tab and replace the sample people.

| Column | What to enter |
|---|---|
| Name | First name or nickname. Use the same spelling in the other tabs. |
| Icon | Any emoji |
| Role | `Kid` or `Adult`. Kids show up on Chores, Reading, Learn and Parents. |
| Space Bucks | The balance. Kids can start at 0. |
| Workouts | `Goal` for points, `Stickers` for a sticker chart, or empty to leave them out |

Reload the dashboard to see the change. Edits in the Sheet show up on open screens within five minutes.

Don't rename the tabs or the headers in row 1. You can add columns of your own, and you can reorder rows whenever you like.

## Change a PIN

Type a new one in the **Settings** tab. Each device asks for the new Family PIN next time. Longer is safer, and letters work too.

## If you update the script later

Paste the new code, save, then choose **Deploy**, **Manage deployments**, the pencil, set **Version** to **New version**, and **Deploy**. The URL stays the same. If you choose *New deployment* instead, you get a new URL and have to update `_config.yml`.

Next: [Chores and rewards](3-chores-and-rewards.md)
