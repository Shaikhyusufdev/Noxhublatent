# NOX AUTH setup

## 1. Sync chalu karein (free)
1. supabase.com par project banayein.
2. SQL Editor me setup.sql paste karke Run karein.
3. config.js me Project URL aur anon/publishable key daalein.
4. Personal use: Authentication settings me "Confirm email" band kar sakte hain. Apne accounts banane ke baad new signups band kar dein.

## 2. Apne repo me daalein
GitHub repo (jo Vercel se juda hai) > Add file > Upload files > poora `noxauth` folder drag karein > Commit to main.
Vercel khud deploy karega. Link: https://www.nox4clip.in/noxauth/

## 3. Install
- Laptop: Chrome/Edge me link kholein, address bar me Install.
- Android: Chrome menu > Add to Home screen > Install.
- iPhone: Safari > Share > Add to Home Screen.
- Windows installer (optional, Rust chahiye): `npx pake-cli https://YOUR-LINK --name "NOX AUTH"`
- APK (optional): pwabuilder.com par link daalein.

## Dhyan rakhein
- Har device par same email aur same vault password use karein. Pehla code add karne se pehle doosre device par unlock na karein.
- Testing ke time Microsoft/Google Authenticator aur backup codes hata mat dena.
