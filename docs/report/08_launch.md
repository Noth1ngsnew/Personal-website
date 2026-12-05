# 8. Deployment, launch evidence and reflection (T8)

## 8.1 Release

| Item | Value |
|---|---|
| Public URL | **https://danialskabekov.freedev.app** (HTTPS, `http://` redirects) |
| Hosting | InfinityFree free plan, account if0_43617549, free subdomain, directory `htdocs` |
| Repository | https://github.com/Noth1ngsnew/Personal-website |
| Final commit | {{FINAL_COMMIT}} |
| Release tag | {{RELEASE_TAG}} |
| Launch date | 05.12.2026 (site live at 12:23 UTC+5) |
| Upload method | InfinityFree File Manager → `htdocs` → Upload & Unzip of the `dist/` archive (34 files) |

## 8.2 Deployment steps
1. Created the InfinityFree account and the free subdomain `danialskabekov.freedev.app`. No domain or hosting was bought.
2. SSL: InfinityFree answered that free subdomains "are automatically protected by a system-wide certificate", so no custom certificate was needed.
3. Built the release with `node build.js`. Deleted the host's default files (`index2.html` and the placeholder file) and uploaded the archive with Upload & Unzip into `htdocs`.
4. Tested the public URL in the hosted environment (checks L-01…L-11): every language, navigation path, asset, the form and the mobile layout.

## 8.3 Launch screenshots

![Files in htdocs after upload (File Manager)](../../evidence/01_file_manager_htdocs.png)

![Live site, English home, desktop](../../evidence/02_live_desktop_en_home.jpg)

![Live site, Kazakh education page, phone (375 px)](../../evidence/03_live_mobile_kk_education.jpg)

![Live site, Russian contact page, phone menu open](../../evidence/live-mobile-ru-menu.jpg)

## 8.4 Hosting limitations
- **Control panel outage on launch day.** InfinityFree showed "Control Panel on cpanel.infinityfree.com unreachable" from about 10:24. The File Manager failed with "FTP login failed" at 11:36 and 11:54, then showed an empty root, before the upload finally worked at 12:17.
- **New-domain notice.** InfinityFree warns that new domains can take up to 72 hours to be reachable everywhere. Here it was reachable within an hour.
- **Bot protection.** InfinityFree adds a JavaScript check (`?i=1` in the URL). Some automated tools cannot load the site, so Lighthouse was run on the identical build locally.
- **No server-side e-mail.** The free plan restricts outgoing mail, so the contact form opens the visitor's own e-mail app (DD-02).
- **Fonts' MIME type.** `.woff2` files are served without a content type. Browsers still load them (verified live), but a stricter server could refuse them.
- **Browser coverage.** Tested in Chrome, Chromium and Safari (macOS). Firefox could not be automated in the test environment.

![InfinityFree outage banner](../../evidence/00a_infinityfree_outage.png)

![FTP login failed during upload](../../evidence/00b_ftp_login_failed.png)

![Free subdomains use a system-wide SSL certificate](../../evidence/00c_ssl_system_wide.png)

## 8.5 Reflection
{{REFLECTION}}
