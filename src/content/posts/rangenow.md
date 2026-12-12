---
project: "RangeNow"
title: "An EV charging app, from an empty repo to both app stores"
description: "Find a charger, plan a trip, book and pay. What went into it, in plain words."
order: 1
noindex: true
---

[RangeNow](https://play.google.com/store/apps/details?id=now.range.app) helps electric car drivers in India find a charger, plan a trip around the chargers on their route, and then book and pay for a charging session. It's live on the [App Store](https://apps.apple.com/in/app/rangenow-ev-charging/id6759698887) and Google Play, built as one app for both iPhone and Android.

I worked on it end to end: from the first screen to the store listing, and everything after launch.

## What went into the app

- **A live map of chargers.** Hundreds of chargers on one map, grouped neatly as you zoom out so the map stays smooth, even on budget Android phones.
- **Trip planning.** Enter where you're going and the app plans the route with charging stops that fit your car's battery.
- **Live charger status.** When a charger becomes busy or goes offline, the map updates on its own. No pull-to-refresh.
- **Booking and payment inside the app.** Pick a charger, pay, and start charging without leaving the app.
- **Phone number login** with one-time codes, on both platforms.
- **Push notifications** that open the right screen when tapped, such as a booking or a charging session.
- **Shareable links.** Send a charger or a whole trip to a friend, and the link opens straight into the app.
- **Instant updates.** Small fixes reach users in minutes, without waiting for App Store review.

## Getting it into the stores

Getting through review is where many launches stall. Signing, test builds for the team, separate test and live versions so nothing half-finished reaches a real driver, and answering store review when it pushes back. I handled all of it, for both stores.

## Keeping it healthy after launch

Launch is the start, not the finish. Every crash and freeze is reported automatically, so problems get fixed before most users notice them. Android phones get extra attention, because that's where most people's phones are slower and older than the ones developers test on.

Watching that closely paid off in an unexpected way. I noticed crash reports from iPhones had quietly stopped arriving, while the reporting tool still said everything was fine. I traced it to a bug in Sentry, the crash-reporting tool itself, and reported it. Sentry shipped a fix [six days later](https://github.com/getsentry/sentry-react-native/releases/tag/8.25.0), for everyone who uses it.

## What this means for your app

If your app needs maps, payments, live updates or notifications, I've built them before and shipped them to both stores.
