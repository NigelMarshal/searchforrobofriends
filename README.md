# robofriends

Creating a small scale react app to as a testing playground to learn about styling with Tachyons, using the RoboHash api and absorbing all that juicy react knowledge!

Live at https://www.nigelmarshal.com/searchforrobofriends/

## Run it

Needs Node 22.22 or newer (24 LTS: 24.15 or newer).

```
npm ci
npm start          # development server
npm test           # tests, with a faked robot list
npm run build      # the site, in build/
npm run preview    # serves build/ to check it
npm run deploy     # builds and pushes build/ to the gh-pages branch, which is the live site
```

`public/service-worker.js` only removes the service worker of the first version, so that returning visitors get this one.
