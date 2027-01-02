# ossaili-personal

Minimal static personal website for ossaili.com.

App pages live in their own folder: `liedetector/` is served at
https://ossaili.com/liedetector/, with its privacy policy at
https://ossaili.com/liedetector/privacy/ (used by the Google Play listing).

`sirralkalam/` is served at https://ossaili.com/sirralkalam/, with its privacy
policy at https://ossaili.com/sirralkalam/privacy/ (for the Google Play listing).
When the game is on Google Play, replace the "قريبًا" badge with the store link.

`pins/` is served at https://ossaili.com/pins/, with its privacy policy at
https://ossaili.com/pins/privacy/ (for the Google Play listing). The game itself
is in github.com/ceyton/pins. When it gains or loses features, bosses or data
collection, update both pages here, with the questions repeated in the JSON-LD
of `pins/index.html`. `pins/try.js` is the small round played on the page.

`blackscreen/` is served at https://ossaili.com/blackscreen/, with its privacy
policy at https://ossaili.com/blackscreen/privacy/. The app is in
github.com/ceyton/BlackScreen. When the app's features or data collection
change, update both pages, with the questions repeated in the JSON-LD.

blackscreen.ossaili.com is the app's older address, still used by its Google Play
listing. `nginx.conf` redirects it here, except `/app-ads.txt`, which it serves.

`accessview/` is served at https://ossaili.com/accessview/, with its privacy policy
at https://ossaili.com/accessview/privacy/ (for the Google Play listing). The app is
in github.com/ceyton/access-viewer. When its features or data collection change,
update both pages, with the questions repeated in the JSON-LD. When it is on Google
Play, replace the "Coming soon" badge with the store link.

`app-ads.txt` must stay at the root. AdMob reads it at https://ossaili.com/app-ads.txt
to verify the apps whose Google Play listing names this website.

New pages also go in `sitemap.xml`, and new files and folders in the `Dockerfile`.
