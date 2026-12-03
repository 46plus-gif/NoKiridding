# NoKiridding

NoKiridding is a lookalike-character checker for desktop Chrome. It checks for Cyrillic characters and other listed non-ASCII lookalikes of ordinary Latin letters, stops navigation when a target character is detected, and highlights the character with an explanation.

For example, it detects `аmazon`, where the first character is the Cyrillic `а` rather than the Latin `a` in `amazon`. It does not flag `amazen`, which uses only ordinary Latin letters. **It does not perform general spell-checking. The comparisons below cover five visual patterns and certain hyphen-separated name additions or suffix differences.**

## Changes in 0.8.8

- Fixed comparison checks being skipped when a subdomain contains an underscore.
- Fixed the parent of `amazon.com.be`, `com.be`, being used as an Amazon comparison name. The genuine destination remains exempt from similarity warnings.
- The bundled list remains at 409 domains, with a 450-domain limit and 816 comparison rules. Eight new checks and nine existing local test suites passed. Installed-Chrome behavior has not been reverified.

## Changes in 0.8.7

- Fixed false warnings caused by missing genuine reference domains, including Rakuten Securities, Rakuten Bank and Rakuten Card. Added 21 Rakuten-related domains and 219 domains for Google, Amazon, Sony, Apple, Microsoft, Adobe and PayPal, for 240 additions verified against official sources.
- The bundled list now has 107 companies/services and 409 domains, including regional sites and service endpoints. Official references and review dates are recorded in [PROTECTED-DOMAINS.csv](PROTECTED-DOMAINS.csv).
- Raised the registration limit to 200 companies/services and 450 domains. This generates at most 900 comparison rules, leaving 100 below Chrome's limit of 1,000 dynamic regular-expression rules.
- Character checks, Continue and allowed-site behavior are preserved. Customized comparison lists are not automatically merged with new bundled entries.

All 62 relevant automated checks passed. Local tests also checked 720 URLs for the added genuine domains, 17 deceptive-name examples, 240 Cyrillic-subdomain examples, saving 450 domains and rejecting 451. The user reported updating the extension in Chrome. This does not verify every live website or every browser environment.

## Changes in 0.8.6

- Redesigned the warning page with a gray background, a white card, an orange input-style outline and a larger disconnected-plug illustration.
- Japanese and English use the same layout. The registered-domain comparison stays inside the input field's width, while targeted differences remain red.
- The heading asks users to check character differences and the address. Domain comparison explanations now say “Please check the address again.”
- Blocking rules, registered domains, permissions, Continue and allowed-site storage are unchanged. Corrected a stale settings description from 143 to the actual 169 bundled domains.

All 62 relevant automated checks passed, together with eight Japanese/English browser-rendering cases in an offline test harness. Reloading and checking the extension in the user's Chrome remains a separate verification step.

## Changes in 0.8.5

- Added VJA, Eki-net, ANA, Saison Card, Sumitomo Mitsui Card and JCB as Japanese priority references, informed by JPCERT/CC's July–September 2026 dataset. The bundled list now includes 107 companies/services and 169 domains.
- Added domains verified against official sources: `vja.gr.jp`, `vpass.ne.jp`, `eki-net.com`, `eki-net.biz`, `ana.co.jp`, `saisoncard.co.jp`, `smbc-card.com`, `jcb.co.jp`. These include Vpass and Eki-net's official magazine. Reference sources are recorded in [PROTECTED-DOMAINS.csv](PROTECTED-DOMAINS.csv).
- Character and lookalike comparison rules are unchanged. Historical phishing URLs from JPCERT/CC have not been imported as a blocklist.
- Customized comparison lists are not updated automatically. Add the required companies/services in settings. Existing custom entries and allowed hosts are preserved.

All 62 relevant automated checks passed. The user confirmed that `ek1-net.invalid`, `sais0ncard.invalid` and `support-smbc-card.invalid` were blocked in an installed Chrome extension. This does not verify every startup, redirect or form-submission path. Continue remains available.

Reference: [JPCERT/CC's public dataset](https://github.com/JPCERTCC/phishurl-list/). Historical confirmed cases informed reference selection; they are not treated as a list of currently malicious sites.

## Registered-domain comparisons

Version 0.8.7 includes an editable initial list of 107 companies/services and 409 domains. These additional checks do not perform general spell-checking:

- Five visual substitutions: `rn/m`, `0/o`, `1/l/i` (including an entered capital `I`), `vv/w`, and `cl/d`. Chrome lowercases hostnames, so `I` is compared as `i`.
- Hyphen-separated additions around registered names, such as `support-mercari.com` and `amazon-support.com`. The same name with a different suffix is also compared. A name occurring only inside an unrelated word does not trigger this check.

The additional checks compare the main domain name and its suffix, such as `.com` or `.co.jp`. A name occurring only in subdomains, such as `jp.`, does not trigger this additional warning. The independent Cyrillic/non-ASCII lookalike check still examines subdomains.

The warning preserves the full entered hostname and highlights only differences in the main name or suffix. For `jp.support-mercari.com`, `jp.` stays in normal text and only `support-` is red. The reference `mercari.com` is plain text without highlighting or empty colored marks. The explanation says the destination differs from a registered official domain; it does not declare phishing. **Continue** and **Always allow this hostname** remain available, but neither verifies safety.

Registered official domains and their subdomains are excluded from these additional comparisons. The list does not cover every regional or service domain, so unregistered official domains and legitimate commentary sites can also trigger warnings. General spelling errors and all forms of impersonation are not covered.

Open settings through the extension icon, then find **Domains targeted by phishing impersonation** to add, edit, remove or filter entries. Enter names and genuine domains verified on the official website, not fake domains. Separate multiple domains with commas or new lines. Limits: 200 companies/services and 450 domains. The list is stored only in this Chrome profile, without external transmission or synchronization. Custom lists survive updates; new bundled defaults are not automatically merged into them. If you customized an earlier list, add new entries such as VJA and Eki-net manually when needed.

[Initial domains and official reference URLs](PROTECTED-DOMAINS.csv). This is a manually selected starting list, not a ranking or a measured coverage claim. Listing a domain does not establish the safety of every page below it.

![Added-name warning with neutral subdomains](images/comparison.jpg)

Local display preview; no connection was made to the hostname shown. The user confirmed that Chrome's rule-loading errors disappeared, verified an added-name warning, and approved the final display. Startup and all redirect paths remain unverified.

![Editable settings](images/settings.jpg)

Domain boundaries use bundled Public Suffix List data derived from an existing local snapshot. Its currency is unverified. There are no runtime lookups or automatic data updates.

## Warning screen example

![English warning screen showing a highlighted Cyrillic character](images/warning.jpg)

Display example using the actual interface with the reserved hostname `аmazon.invalid`. The first `а` is Cyrillic. This is not a record of visiting a real site.

**This does not block all phishing sites. No warning does not mean a site is safe.** Read the [disclaimer and limitations](DISCLAIMER.md) before use.

[Download NoKiridding 0.8.8](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/en/NoKiridding-0.8.8-en.zip)

This folder contains the English documentation and a complete copy of the extension. You do not need the Japanese folder.

Version: 0.8.8. Requires desktop Chrome 120 or later. It does not run in mobile Chrome. The interface is Japanese when Chrome's UI language is Japanese, and English otherwise.

[English source files](https://github.com/46plus-gif/NoKiridding/tree/main/en)

## Install from a ZIP

1. Download [NoKiridding-0.8.8-en.zip](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/en/NoKiridding-0.8.8-en.zip). Use this extension ZIP, rather than GitHub's automatically generated “Source code” archive.
2. Extract the ZIP and place the extracted folder somewhere you will keep it.
3. Enter `chrome://extensions` in Chrome's address bar.
4. Turn on **Developer mode**.
5. Select **Load unpacked**.
6. Choose the extracted folder that directly contains `manifest.json`. Do not select only its `rules` or `icons` subfolder.
7. Check that **NoKiridding** appears, its version is **0.8.8**, and its switch is on.

Keep the extracted folder in place while using the extension. You may delete the downloaded ZIP. Organization-managed Chrome may prevent this installation method.

These steps follow [Chrome's official unpacked-extension instructions](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

## When a warning appears

The warning highlights target characters in red with an underline, and identifies the type of character. Cyrillic characters are flagged even if they do not resemble Latin letters. Legitimate hostnames can therefore trigger a warning.

- Select **Close this tab** to stop.
- After checking the destination, select **Continue** to allow the exact hostname in this tab.
- Select **Always allow this hostname** before continuing to save permission for future visits.

Continuing does not verify safety. An allowed hostname bypasses NoKiridding's character blocking and warnings while that permission is active. Permissions match the exact hostname and do not extend to other subdomains.

Click the extension icon to open **Allowed sites**, where saved permissions can be removed individually. Removing a hostname also revokes its tab-only permissions; already open pages remain open.

If the fallback screen remains within Google search, select Reopen warning to retry. If it still cannot open, follow the displayed instructions to reload the extension.

The extension does not save or resend form contents. If a form submission is interrupted, verify the destination, save permission for its exact hostname, return to the original form and submit it again. Automatic restoration of the original submission is not guaranteed.

## What it checks

For HTTP and HTTPS navigation, it checks only the hostname, including subdomains and the top-level domain. In `https://shop.example.com/page?q=search`, the checked part is `shop.example.com`. Paths, query strings, fragments, credentials and port numbers are outside the character check.

The target characters are:

- All Cyrillic characters.
- Other non-ASCII characters in a bundled list derived from Unicode's confusables data that resemble the Latin letters `a–z` or `A–Z`.

Japanese or Greek text is not blocked solely because of its script, but a character on the lookalike list still triggers a warning. The Unicode data describes visual similarities, not a list of characters confirmed in actual attacks.

If Chrome treats an entry as a Google search, the extension also checks it when the entire search query is shaped like a URL or hostname. This applies only to `/search` on `google.com`, `www.google.com`, `google.co.jp` and `www.google.co.jp`. It hides flagged search results but does **not** prevent the search query from being sent to Google.

ASCII-only domains are checked only through the five patterns and registered references described above. It does not inspect page content, email messages or downloaded files. See the [full limitations](DISCLAIMER.md).

## Your data

Saved hostname permissions are stored in this Chrome profile on this device. They do not sync through your Google account. Full destination URLs are held temporarily to support continuing after a warning.

NoKiridding itself does not send checked URLs or allowed sites to an external service. Normal browser requests and Google searches are separate. See the [privacy policy](PRIVACY.md).

## Update manually

There is no automatic update mechanism for this ZIP distribution.

1. Pause opening new pages in Chrome.
2. Download the new extension ZIP and extract it separately.
3. Copy its contents into the original installation folder, replacing files with the same names. Keep the installation folder at the same location.
4. Open `chrome://extensions` and reload NoKiridding.
5. Check the displayed version and enabled switch, then use a new tab to check it.

Do not remove the extension to update it if you want to retain saved permissions: removal deletes its stored information. Follow any version-specific update instructions included with a future release.

## Disable or remove

At `chrome://extensions`, switch NoKiridding off to disable it, or select **Remove** to uninstall it and delete its saved information. NoKiridding does not check navigation while disabled or uninstalled.

## License

Original NoKiridding code and documentation are provided under the [MIT License](LICENSE).

Copyright (c) 2026 Akapluko.com

Use, modification, commercial use and redistribution are permitted under its terms. Retain the copyright and license notices when redistributing.

Unicode character data and Public Suffix List data have separate terms from the MIT-licensed project code. Retain [third-party notices](THIRD_PARTY_NOTICES.md) and `data/UNICODE-LICENSE.txt`, included in the ZIP.

## Character-data sources

- [Unicode confusables data](https://www.unicode.org/Public/security/latest/confusables.txt)
- [Unicode confusable detection](https://www.unicode.org/reports/tr39/#Confusable_Detection)

Version 0.8.7 bundles its character data. It does not query these sites or automatically update the data during use.
