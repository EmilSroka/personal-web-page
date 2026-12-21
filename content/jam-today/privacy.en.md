<!-- Copied from the Jar repo, docs/legal/privacy-policy.en.md. Change it there first, then copy. -->

**Effective date:** 22 December 2026 · **Version:** 1.0

## The short version

- Jar keeps your jars, focuses and settings on your phone, and backs them up to your own account so they survive a new
  phone. Only you can read that backup.
- We never sell your data. Ads, if you choose to watch one, are never personalised, and Jar shares nothing about you
  with the ad network.
- Your phone use, app names, calendar and places never go into our analytics. Analytics are anonymous: no profile, no
  link to your account. Turn them off in Settings › Privacy › "Help improve Jar".
- You can delete any part of your data, or your whole account, from inside the app; for a linked account there are also
  steps without the app on <https://www.emilsroka.pl/en/jam-today/delete-account>.

## 1. Who we are

The controller of your personal data is **THE CAPYBARA LABS BY EMIL SROKA**, ul. Ząbkowska 41-54, 03-736 Warszawa,
Poland, NIP 1133210263, REGON 545513619 ("we", "us"). Write to **srokaemil@gmail.com** about anything in this policy. We
have not appointed a data protection officer; write to the address above.

This policy covers the Jar app (also shown as "Jam Today" on our website) on iPhone, iPad and Android, and the account
deletion page on our website.

## 2. How Jar works, in one paragraph

Everything you do in Jar is saved first in a database on your phone. On first open Jar creates an **anonymous account**
for you (no name, no email) and copies your data, row by row, to our server: that copy is the **backup**. If you link the
account to **Sign in with Apple** or **Google**, you can bring your jars back on a new phone by signing in. The backup is
stored so that only your account can read it; our support staff cannot see its contents (section 3.9). Only one phone at
a time can change an account.

## 3. What we keep, why, and for how long

"On your phone" means it never leaves the device. "Backup" means it is also on our server (Supabase, in the EU, section
6), readable only by your account. "Until you delete it" means until you delete that item in the app, or delete your
account (section 9).

### 3.1 Your account

| Data                                                                                                                                                  | Where                               | Why                                                           | Kept                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------- |
| A random account id                                                                                                                                   | Backup; RevenueCat (section 6)      | To keep your backup apart from everyone else's                | Until the account is deleted                            |
| If you link Google: your Google email address and Google account id                                                                                   | Our sign-in service (Supabase Auth) | To let you sign in and get your jars back                     | Until the account is deleted                            |
| If you link Apple: Apple's user id for Jar (Jar asks Apple for no name and no email; Apple may still send an email, possibly a private relay address) | Our sign-in service                 | Same                                                          | Until the account is deleted                            |
| Sign-in records: when you signed in, and the IP address and device type recorded with a sign-in                                                       | Our sign-in service                 | Security: to sign you in, sign out old phones, and stop abuse | 90 days, or until the account is deleted                |
| A random id for this phone, and a security token for it (we keep only a fingerprint of the token)                                                     | Phone and server                    | So only your active phone can change the backup               | Until you move to another phone or delete the account   |
| Counters of how many requests you made recently, and how much backup space you use                                                                    | Server                              | To stop abuse and keep the service fair                       | Overwritten every hour or day; deleted with the account |

Legal basis: our contract with you (GDPR art. 6(1)(b)), and our legitimate interest in security (art. 6(1)(f)).

### 3.2 What you make in Jar (the backup)

All of this is on your phone and in the backup, kept until you delete it, so it can come back on a new phone. Legal
basis: our contract with you (art. 6(1)(b)): the backup is part of what Jar offers.

- **Focuses and breaks:** when they started and ended, how long you planned and focused, the veggie, the outcome, the time
  zone, your phone's region setting, the coins they paid.
- **Jars, shelves and the Pantry:** each veggie in each jar, jars filled, preserves, shelves, decorations, awards, the main
  shelf, and the weather word ("clear", "rain", "snow") a jar kept when it filled.
- **About you:** the name you typed for your knitter, the look you picked, your age range (section 10), and, if you tell
  Jar, **your birthday as a day and month, never a year** (Settings › About you can forget it).
- **Coins and goods:** every coin earned or spent (the coin history), the goods you own, and gifts.
- **Music:** saved sound mixes and their names.
- **Settings:** timer, sounds, notifications, appearance, the Places switch, "Help improve Jar".
- **Your time (the retro):** your stickers and their names, the rules you saved ("always put this sticker on…"), stickers
  on focuses, the answers you gave about your day, which days you filled, and how a day felt.
- **Calendar:** Jar reads your calendars **on your phone** to show events beside your focuses. **When you put a sticker on
  an event, that event's title and times are backed up**; events you don't sticker never leave the phone.
- **Pauses (blocking apps):** each blocking's name, the apps it covers (on Android their package names; on iPhone Apple's
  sealed token, which we cannot read), its schedule, reason and exercises; the names of apps your phone showed Jar; how
  many times a day a paused app was tried, held or opened; when you were given extra minutes; and the short "why" you may
  type before opening an app.
- **Asks:** which of Jar's occasional questions were shown and your answer (for example "where did you hear about Jar").

### 3.3 Phone use (Your time)

- **Android:** if you give Jar "Usage access", Jar reads which apps you used and when, so Your time can show your day.
  Each stretch of use is saved with **the app's category** and, apart from it, **the app's name and package**. Both are
  backed up so your history survives a new phone, and kept until you delete them (Settings › Data › "Delete my phone
  use") or your account. **Below the age of digital consent (section 10), only the category is backed up**; app names stay
  on your phone. Jar says this in one line before you give Usage access.
- **iPhone:** Apple's Screen Time detail (apps, minutes, pickups) is shown only inside Apple's sealed report. **Jar never
  stores it and it never leaves your phone.**
- **iPhone focus step:** Jar can learn from Screen Time, without seeing any app, roughly how long the phone was used
  during a focus (in steps of 1, 5, 10 or 20 minutes). **This is off for now.** When it is turned on, it stays on your
  phone below the age of digital consent, and otherwise only that one step per focus is backed up, with no app names.

Legal basis: our contract with you (art. 6(1)(b)), for a feature you turn on with the phone's own permission.

### 3.4 Places and travel

Places are **off** until you turn on Settings › Places and your phone says yes.

- For each focus Jar notes the **town, region and country**, and the position **rounded to about 1 km** (2 decimal
  places). The precise position is never stored.
- For Travel, Jar notes **which country you were in each day** (country only), at most once every 30 minutes while Jar is
  open, and when a focus starts. The country is worked out **on your phone, offline**.
- A place you save for Pauses keeps its **precise centre on your phone only**; the backup holds it rounded to ~1 km.
- Town names come from your phone's own lookup (Apple's or Google's service, which receives the rounded position).
- **Below the age of digital consent, places and travel days are not backed up**; they stay on the phone.
- **Weather:** to draw the Pantry window, Jar sends a square of about 10 km (one decimal place) to Apple WeatherKit
  (iPhone) or to our server, which asks the Norwegian Meteorological Institute (MET Norway). Neither we nor MET store it;
  MET sees only our server, not you. Only the weather word is kept. Below the age of digital consent Jar doesn't ask for
  the weather.
- **"Delete my places"** (Settings › Places) erases every focus's place, every travel day and every saved centre, on the
  phone and in the backup, and turns Places off.

Legal basis: your consent (art. 6(1)(a)), given with the switch and the phone's permission; withdraw it with the switch.

### 3.5 Purchases and the free trial

Purchases are made through the **App Store** or **Google Play**; they are the seller and handle payment. We never see your
card. **RevenueCat** (section 6) checks purchases for us. We keep: the store's transaction id, the product, the date, the
coins it paid, whether it was a trial, refunded or a test, and your Plus periods. If you start the free trial of Plus,
Jar may remind you on your phone before it ends.

Legal basis: contract (art. 6(1)(b)) and our legitimate interest in preventing fraud (art. 6(1)(f)). Kept until the
account is deleted; after that we keep **only the transaction ids, with nothing linking them to you**, so a deleted
account's purchase can't be claimed twice.

### 3.6 Analytics and crash reports

"Help improve Jar" (Settings › Privacy) decides whether Jar sends anonymous usage events and crash reports.

- **From 13**, it is on unless you turn it off. **Under 13, or while Jar doesn't know your age range**, it starts off.
- What is sent: about 15 kinds of event, such as "focus started" (mode, length), "jar filled", "item bought" (kind,
  price in coins), "account linked" (Apple or Google). Each event holds only counts, yes/no values and fixed words:
  **never free text, app names, phone use minutes, calendar titles or places.** Crash reports hold the error type and the
  code location, with messages removed. With them go the app and OS version and a session id.
- **From 13**, events carry a **random analytics id** kept on the phone. **Under 13 or with no age range**, they carry an
  id that lives only until Jar closes, so nothing ties one day's events to the next.
- **No profile** is built, the id is **never linked to your account**, location lookup by IP is off, and the service is
  set to **discard your IP address**.
- **Remote switches:** from 13, the same service tells Jar which features are switched on (and may place you in a
  test group for a design change), even with analytics off; that request carries the random id and reaches the service
  from your IP address, which is discarded. Under 13 or with no age range, Jar makes no such request and uses its
  built-in settings.
- Kept by PostHog (EU) for up to 1 year. Deleting your account or removing it from the phone starts a new random id.

Legal basis: our legitimate interest in knowing whether Jar works and is used (art. 6(1)(f)), as anonymous audience
measurement; you can object at any time with the switch.

### 3.7 Rewarded ads

Ads appear only if you tap "Watch a short ad" on the wallet page, which pays 30 coins, up to 3 times a day. There are no
other ads in Jar. They are served by **Google AdMob**.

- **Only from 13**, and only once Jar knows your age range. Under 13 the row is not shown.
- **Every ad, for everyone, is requested as for a child:** not personalised, marked child-directed and under the age of
  consent, and rated for general audiences. **Jar sends AdMob no advertising id** (on Android the permission is removed;
  on iPhone Jar never asks to track you), and never your jars, phone use, places or account.
- In the EEA, the UK and Switzerland, Google's consent form opens at your first tap, and "Ad privacy choices" under the
  row opens it again.
- AdMob still receives what any ad request carries, such as your IP address, device type and the ad you saw, under
  Google's own policy (<https://policies.google.com/technologies/ads>).
- To pay the coins, our server gives your phone a one-time code before the ad. When the ad ends, Google tells our server
  your account id and that code; we keep the code (spent or not) and add the coins to your coin history.

Legal basis: our legitimate interest in funding a free app with optional ads (art. 6(1)(f)), and your consent where
Google's form asks for it (art. 6(1)(a)).

### 3.8 App updates

Jar downloads updates to its code through **Expo** (EAS Update). Expo receives your IP address, the app version and
platform, as any download server does. Legal basis: legitimate interest (art. 6(1)(f)).

### 3.9 Support and abuse prevention

- A **support code** (Settings › Data) is the first 8 characters of your account id. Telling it to us lets us find your
  account; it gives nobody any power over it.
- Our support staff see **only counts** (how many jars, focuses, coins) and the coin history. **They can never see your
  phone use, app names, Pauses, places, calendar or retro.** Every support action (a coin or item grant) is logged: who did
  it, when, for which account, and why. When the account is deleted, the log keeps the action but no longer names the
  account.
- Our server watches totals (such as sign-ups per hour) to spot abuse; these hold no personal data. If abuse starts, we may
  turn on **Cloudflare Turnstile**, a check that you are a person, when an account is created.

Legal basis: legitimate interest in support and security (art. 6(1)(f)).

### 3.10 Things on your phone only

- The precise centre of a saved Pauses place; the last weather answer; which screens you've already seen.
- Notifications are scheduled on the phone; we do not use push notification tokens.
- Widgets, the Live Activity and the live notification read from the phone's own data.
- The motion sensor (tilting the jar) and haptics are used on the phone only.

## 4. What we never do

- Sell or rent your data, or use your backup for ads or profiling.
- Send an advertising id, or personalise ads.
- Link your analytics id to your account.
- Store a birth year, or iPhone Screen Time detail.
- Show your phone use, app names, places or retro to support staff.

## 5. Permissions Jar asks for

| Permission                                        | Why                                                                                                             | If you say no                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Notifications                                     | "Your veggie is ready", break reminders, the optional daily and evening reminders, the trial reminder           | Jar works; you won't hear from it   |
| Location ("While using")                          | Places and Travel (3.4)                                                                                         | No places or travel days            |
| Calendar (read)                                   | Events beside your focuses (3.2)                                                                                | Your time works without events      |
| Android Usage access                              | Phone use in Your time, and Pauses (3.3)                                                                        | No phone use; Pauses can't see apps |
| Android "Display over other apps"                 | The Pauses card over a blocked app                                                                              | Pauses can't show its card          |
| Android Accessibility ("Faster pauses", optional) | Notices a blocked app sooner. It reads only which app is in front; it does not read the screen or what you type | Pauses still works, a little later  |
| iPhone Screen Time (Family Controls)              | Pauses and the sealed report (3.3)                                                                              | No Pauses; no phone use             |
| Motion                                            | Tilting the jar                                                                                                 | The jar stays still                 |

## 6. Who processes data for us

These companies process data on our behalf, under data processing agreements, only to provide their service:

| Company                               | Service                                   | Data                                                 | Location       |
| ------------------------------------- | ----------------------------------------- | ---------------------------------------------------- | -------------- |
| Supabase Inc. (on AWS)                | Database, sign-in, server functions       | The backup, account, purchases record                | EU (Frankfurt) |
| PostHog Inc.                          | Analytics, crash reports, remote switches | 3.6                                                  | EU (Frankfurt) |
| RevenueCat Inc.                       | Checking purchases and subscriptions      | Account id, purchase history, device and app details | USA            |
| 650 Industries Inc. (Expo)            | App updates                               | 3.8                                                  | USA            |
| Cloudflare Inc. (only if switched on) | Turnstile check                           | IP address, browser signals                          | Global         |

**Google (AdMob)** serves the rewarded ads (3.7) as an independent controller under its own policy. Other independent
services you use with Jar, under their own policies: **Apple** (App Store, Sign in with Apple, WeatherKit, Screen Time,
maps lookup), **Google** (Google Play, Google sign-in, maps lookup), and **MET Norway** (weather; it receives only a ~10 km
square from our server).

**Transfers outside the EEA** (RevenueCat, Expo, Cloudflare, and the US parent companies) rely on the EU-US Data Privacy
Framework where the company is certified, and otherwise on the European Commission's standard contractual clauses.

## 7. How long we keep it

- **Your backup** is kept as long as your account exists, so it can come back on a new phone. Things you delete in the
  app are deleted from the backup; what remains is an empty marker (an id and a date) so your other phone learns of the
  delete.
- **Accounts no longer used** are not deleted automatically today, because an anonymous account has no other way back to
  its jars. If you stop using Jar, delete your account in the app first, or write to us with your support code.
- **Sign-in records:** 90 days. **Rate-limit counters:** an hour or a day. **Server logs:** a few days.
- **Analytics:** up to 1 year.
- **After deletion we keep only:** an anonymous marker that an account existed and when it was deleted (no id, email,
  device or content); store transaction ids with nothing linking them to a person; and the support log, which no longer
  names the account.

## 8. Security

The backup is reached only through your account's sign-in, and the database refuses any read of another person's rows.
Only your active phone can change it, with a token kept in the phone's secure storage. Data travels encrypted (HTTPS).
Support tools need two-factor sign-in and every action is logged. No system is perfectly secure; if a breach puts your
rights at risk, we will tell you and the supervisory authority as the law requires.

## 9. Deleting your data

| What                                                                           | How                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Places, travel days, saved place centres                                       | Settings › Places › "Delete my places": phone and backup, at once                                                                                                                                                                                                                 |
| Phone use and app names (Android)                                              | Settings › Data › "Delete my phone use": phone and backup, at once                                                                                                                                                                                                                |
| Retro answers, filled days, feelings, sticker rules, stickered calendar titles | Settings › Data › "Forget my retro": phone and backup, at once                                                                                                                                                                                                                    |
| Your birthday                                                                  | Settings › About you                                                                                                                                                                                                                                                              |
| Stickers, mixes, blockings                                                     | Delete them in the app: phone and backup                                                                                                                                                                                                                                          |
| Analytics                                                                      | Settings › Privacy › "Help improve Jar" off: stops new events; past events are anonymous and expire (7)                                                                                                                                                                           |
| **Everything: anonymous account** (not linked)                                 | Settings › Backup › "Delete my account": the phone and the backup are deleted **at once**, and the purchase record at RevenueCat **within days**. There is no way back. An anonymous account can only be deleted in the app, because nothing else can prove it is yours           |
| **Everything: linked account** (Apple or Google)                               | Settings › Backup › "Delete my account", or without the app, the steps on <https://www.emilsroka.pl/en/jam-today/delete-account>. The account is deleted after **30 days**, and the purchase record at RevenueCat within days after that; signing in again before then cancels it |
| Only this phone                                                                | Settings › Backup › "Remove from this phone" (linked accounts): empties the phone, keeps the backup                                                                                                                                                                               |

Uninstalling Jar deletes the phone's data but **not** the backup. Your purchases stay with Apple or Google, so "Restore
purchases" still works on a new account. Deleting the account doesn't cancel a Plus subscription: cancel it in the store.

## 10. Children

Jar can be used by children and teenagers. It never sells their data, never personalises ads, and shows no ads under 13.

- **Your age range:** Jar asks for it through Apple's or Google Play's age signals, or with a birth-year wheel. **Only the
  range (under 13, 13–15, 16–17, adult) and the date it was set are kept; the year is dropped at once.** Jar asks again
  once a year until "adult".
- **Until Jar knows your age range, it treats you as under 13.**
- **Below the age of digital consent in your store's country** (16 in Poland and Germany, 13 to 16 elsewhere in the EU,
  13 in the UK and US; 16 if unknown): app names, places and travel days are **not backed up** (they stay on the phone),
  Jar doesn't ask for the weather, and coin packs are hidden.
- **Under 13:** no ads, "Help improve Jar" starts off, and analytics never keep a lasting id (3.6).
- A parent or guardian can write to srokaemil@gmail.com to ask what is kept about a child, or to delete it.

## 11. Your rights

Under the GDPR you may ask us to: **access** your data and get a copy (art. 15); **correct** it (art. 16); **delete** it
(art. 17); **restrict** its use (art. 18); **receive it in a machine-readable file** (art. 20); and **object** to use
based on our legitimate interest, including analytics (art. 21). Where we rely on consent (places, Google's ad form), you
may withdraw it at any time, without affecting what was done before.

To get a copy of your backup, write to srokaemil@gmail.com with your **support code** (Settings › Data). We answer within
one month, with a JSON file. Because Jar knows no email for anonymous accounts, we may ask you to confirm the request from
inside the app.

You may complain to the Polish supervisory authority, the **President of the Personal Data Protection Office (UODO)**,
ul. Stawki 2, 00-193 Warszawa, <https://uodo.gov.pl>, or to the authority where you live.

## 12. Changes

If we change this policy we update the date above, and for any change that affects what we keep or who sees it, we tell
you in the app before it applies.
