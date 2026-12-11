# EduBD — সম্পূর্ণ ওয়েবসাইট প্যাকেজ

এই প্যাকেজে আছে:
- `index.html` — পাবলিক ওয়েবসাইট + Admin Login/Dashboard
- `netlify/functions/public-config.mjs` — Netlify Environment Variable থেকে শুধু public Supabase URL ও publishable key দেয়
- `supabase-schema.sql` — ডেটাবেজ টেবিল ও নিরাপত্তা নীতি
- `privacy.html`, `disclaimer.html`, `contact.html` — প্রাথমিক নীতিমালা পেজ
- `robots.txt` — সার্চ ইঞ্জিন নির্দেশনা

## গুরুত্বপূর্ণ কথা
এটি একটি deployable starter project, কিন্তু আপনার Supabase project তৈরি, key বসানো, admin account অনুমোদন এবং domain/hosting publish করা ছাড়া লাইভ ডেটাবেজ/Admin কাজ করবে না। এগুলো আপনার নিজের অ্যাকাউন্টে করতে হবে। Supabase-এর `service_role` বা secret key কখনো `index.html` বা Netlify-র `SUPABASE_PUBLISHABLE_KEY`-এ দেবেন না। শুধু Project URL ও publishable/anon key ব্যবহার করবেন।

## ধাপ ১ — Supabase ডেটাবেজ তৈরি
1. https://supabase.com এ গিয়ে account খুলুন এবং New project চাপুন।
2. Project name `edubd` দিন, শক্তিশালী database password দিন, region হিসেবে কাছের উপলভ্য region নিন।
3. Project তৈরি হলে Project Dashboard > SQL Editor > New query খুলুন।
4. এই প্যাকেজের `supabase-schema.sql` ফাইলের সম্পূর্ণ লেখা কপি করে SQL Editor-এ paste করে Run করুন।
5. Project Settings > API Keys (বা Connect) থেকে দুটি জিনিস কপি করুন:
   - **Project URL** — যেমন `https://xxxxxxxx.supabase.co`
   - **Publishable key** — `sb_publishable_...` দিয়ে শুরু হয় (পুরোনো project-এ Legacy API Keys ট্যাবের `anon` `public` key)
   **Secret key (`sb_secret_...`) বা `service_role` key কখনো কপি/ব্যবহার করবেন না।**
6. Netlify-তে Environment Variable বসান (কোডে কোনো key লিখতে হবে না):

   | Variable নাম | কী বসাবেন | Secret? |
   |---|---|---|
   | `SUPABASE_URL` | Supabase Project URL | না |
   | `SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_...`) বা legacy `anon` key | না (এটি public key) |

   Scope-এ Functions রাখুন এবং Production ও Deploy Previews দুই context-এই একই মান দিন। সেভ করার পর সাইট আবার deploy করুন।
7. ওয়েবসাইট `/api/public-config` থেকে শুধু এই দুটি public মান browser-এ নেয়। ভুল করে secret/service_role key বসালে সেটি পাঠানো হয় না, সাইটে নিরাপত্তা সতর্কতা দেখায়।
8. Supabase Dashboard > Authentication > URL Configuration-এ **Site URL** হিসেবে আপনার Netlify ঠিকানা (যেমন `https://new-web-xcpn.netlify.app`) দিন।

## ধাপ ২ — Admin account বানানো ও অনুমতি দেওয়া
1. Supabase Dashboard > Authentication > Users > Add user থেকে নিজের email ও শক্তিশালী password দিয়ে user তৈরি করুন।
2. তৈরি হওয়া user-এর UUID/ID কপি করুন।
3. SQL Editor-এ এই query চালান (UUID-এর জায়গায় নিজের user ID বসান):
   `insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');`
4. এখন ওয়েবসাইটের Admin অংশে গিয়ে ওই email/password দিয়ে login করুন।
5. Admin অনুমোদন ছাড়া অন্য কেউ ডেটা যোগ/পরিবর্তন করতে পারবে না। Public signup form এই সাইটে নেই।

## ধাপ ৩ — Netlify-তে ফ্রি হোস্টিং
1. https://app.netlify.com এ account খুলুন।
2. এই ZIP extract করুন। `index.html`, `privacy.html`, `disclaimer.html`, `contact.html`, `robots.txt` একই মূল folder-এ রাখুন।
3. Netlify Dashboard-এ Add new site > Deploy manually নির্বাচন করুন।
4. পুরো project folder drag-and-drop করুন (ZIP নয়, extract করা folder)।
5. Netlify আপনাকে `something.netlify.app` ঠিকানা দেবে। সেটি খুলে পরীক্ষা করুন।
6. পরিবর্তন করলে updated folder আবার deploy করুন। GitHub দিয়ে continuous deployment-ও করা যায়।

## ধাপ ৪ — নিজের domain (ঐচ্ছিক)
- একটি domain registrar থেকে `.com` বা `.com.bd` domain কিনুন।
- Netlify > Domain management > Add a domain দিয়ে domain যোগ করুন।
- Netlify যে DNS record দেখাবে registrar-এর DNS settings-এ ঠিক সেভাবে বসান। DNS চালু হতে কিছু সময় লাগতে পারে।
- Domain যুক্ত হলে HTTPS/SSL চালু আছে কিনা নিশ্চিত করুন।

## ধাপ ৫ — প্রতিদিন কীভাবে পরিচালনা করবেন
1. নিজের ওয়েবসাইট খুলুন এবং নিচের Admin অংশে যান।
2. Admin email/password দিয়ে login করুন।
3. চাকরির পোস্ট, প্রতিষ্ঠান, deadline, বিবরণ এবং অফিসিয়াল URL দিয়ে প্রকাশ করুন।
4. নোটের শিরোনাম, বিষয়, বিবরণ ও PDF link যোগ করুন। PDF-এর জন্য এমন public link দিন যেখানে পাঠক ফাইল দেখতে পারবেন।
5. MCQ প্রশ্ন ও চারটি অপশন দিয়ে সঠিক উত্তর নির্বাচন করে যোগ করুন।
6. ভুল/পুরোনো তথ্য থাকলে Supabase Dashboard > Table Editor থেকে সংশোধন বা delete করতে পারবেন। এই starter Admin UI-তে create আছে; edit/delete এখন Supabase Table Editor থেকে করতে হবে।
7. প্রতিটি চাকরির অফিসিয়াল বিজ্ঞপ্তি যাচাই করুন, deadline পার হলে পোস্ট সরিয়ে দিন।

## SEO ও Google AdSense প্রস্তুতি
- প্রতিটি চাকরি/নোটে নিজস্ব, নির্ভুল title ও description লিখুন; কপি করা/ভুল তথ্য দেবেন না।
- Google Search Console-এ site verify করে sitemap জমা দিন। ছোট সাইটের জন্য পরে `sitemap.xml` তৈরি করুন।
- Privacy Policy, Contact ও Disclaimer পেজে আপনার আসল তথ্য/ইমেইল বসান।
- AdSense-এর জন্য original ও উপকারী content, পরিষ্কার navigation, privacy information এবং policy compliance দরকার। Approval বা income নিশ্চিত নয়; Google নিজে review করে।
- বিজ্ঞাপন পেতে ভুয়া traffic/click কিনবেন না এবং নিজের বিজ্ঞাপনে click করবেন না।
- AdSense approval পাওয়ার আগে ad code বসানোর দরকার নেই। অনুমোদনের পর Google-এর দেওয়া code বসাতে হবে।

## নিরাপত্তা ও ব্যাকআপ
- Supabase password, admin password এবং email নিরাপদে রাখুন; কাউকে দেবেন না।
- `service_role` key কখনো browser code-এ রাখবেন না।
- RLS policy এই schema-তে চালু আছে; production-এ যাওয়ার আগে নিজের test account দিয়ে public read/admin-only write পরীক্ষা করুন।
- Supabase-এ নিয়মিত database backup/export রাখুন।
- কোনো ব্যক্তিগত তথ্য, জাতীয় পরিচয়পত্র, ফোন নম্বর ইত্যাদি অপ্রয়োজনে সংগ্রহ করবেন না।

## সাধারণ সমস্যা
- “ডেমো মোড” দেখালে Netlify-তে `SUPABASE_URL` ও `SUPABASE_PUBLISHABLE_KEY` সেট হয়নি, নাম ভুল, অথবা সেট করার পর আবার deploy করা হয়নি।
- Login হলেও Admin অনুমতি না পেলে `admin_users` table-এ আপনার Auth user UUID যোগ হয়নি।
- Data না দেখালে SQL schema চালানো হয়েছে কিনা, RLS policies আছে কিনা এবং browser console-এর error দেখুন।
- URL অবশ্যই `https://` দিয়ে শুরু হবে।

## এখনো হাতে করতে হবে
এই প্যাকেজ নিজে থেকে আপনার Supabase/Netlify account খুলতে, domain কিনতে, আপনার হয়ে admin password সেট করতে বা AdSense approval নিতে পারে না। ওই account setup আপনারই করতে হবে।


## Smart Practice ও English অনুশীলন
ওয়েবসাইটে Smart Practice Zone যোগ করা হয়েছে। এখানে English, সাধারণ জ্ঞান, গণিত ও বাংলা বিষয় বেছে সহজ/মাঝারি/কঠিন প্রশ্নের অনুশীলন করা যায়। প্রতিটি উত্তরের পর সঠিক উত্তর ও সংক্ষিপ্ত ব্যাখ্যা দেখায় এবং শেষে স্কোর দেয়। এটি বর্তমানে ওয়েবসাইটের ভেতরে থাকা প্রস্তুতকৃত প্রশ্নব্যাংক ব্যবহার করে—এখনো কোনো লাইভ AI API যুক্ত নয়। প্রকৃত AI দিয়ে নতুন প্রশ্ন তৈরি করতে হলে API key-সহ নিরাপদ server/backend (যেমন Supabase Edge Function) যোগ করতে হবে; API key কখনো `index.html`-এ রাখা যাবে না।
