# 9. Put it on a wall display

Any screen with a modern browser works. Open your dashboard, enter the Family PIN on the Chores page, then make it full screen.

## Old tablet

- **iPad**: open the site in Safari, choose Share, then **Add to Home Screen**. In **Settings**, **Display & Brightness**, set **Auto-Lock** to Never. To keep kids in the dashboard, use **Guided Access** under **Settings**, **Accessibility**.
- **Android**: open the site in Chrome, then the three dots, then **Add to Home screen**. A kiosk browser app can keep the screen on.

## TV or monitor with a computer

A small PC, a Chromebook or a Raspberry Pi all work. In Chrome, press F11 for full screen.

To start it by itself on a Raspberry Pi or another Linux computer, add this to your desktop's autostart, with your own address:

```bash
chromium --kiosk --noerrdialogs --disable-session-crashed-bubble https://YOUR-NAME.github.io/family-dashboard/
```

Older versions of Raspberry Pi OS call it `chromium-browser`. Turn off screen blanking in the system settings, or schedule the TV to turn off at night.

## Good to know

- A touchscreen is best for chores, but a phone works as the remote: the Sheet keeps every screen in step.
- After 3 minutes without a touch, other pages go back to the photos. Change `idle_minutes` in `_config.yml`.
- Reload the screen after you change the site itself. Changes in the Sheet show up without that.
