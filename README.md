# NoKiridding

[English](#english) · [日本語](#日本語)

## English

NoKiridding is a lookalike-character checker for desktop Chrome. It checks for Cyrillic characters and other listed non-ASCII lookalikes of ordinary Latin letters, stops navigation when a target character is detected, and highlights the character with an explanation.

For example, it detects `аmazon`, where the first character is the Cyrillic `а` rather than the Latin `a` in `amazon`. It does not flag `amazen`, which uses only ordinary Latin letters. **It does not perform general spell-checking. The comparisons below cover five visual patterns and certain hyphen-separated name additions or suffix differences.**

### Changes in 0.8.8

- Fixed comparison checks being skipped when a subdomain contains an underscore.
- Fixed the parent of `amazon.com.be`, `com.be`, being used as an Amazon comparison name. The genuine destination remains exempt from similarity warnings.
- The bundled list remains at 409 domains, with a 450-domain limit and 816 comparison rules. Eight new checks and nine existing local test suites passed. Installed-Chrome behavior has not been reverified.

### Changes in 0.8.7

- Fixed false warnings caused by missing genuine reference domains, including Rakuten Securities, Rakuten Bank and Rakuten Card. Added 21 Rakuten-related domains and 219 domains for Google, Amazon, Sony, Apple, Microsoft, Adobe and PayPal, for 240 additions verified against official sources.
- The bundled list now has 107 companies/services and 409 domains, including regional sites and service endpoints. Official references and review dates are recorded in [PROTECTED-DOMAINS.csv](en/PROTECTED-DOMAINS.csv).
- Raised the registration limit to 200 companies/services and 450 domains. This generates at most 900 comparison rules, leaving 100 below Chrome's limit of 1,000 dynamic regular-expression rules.
- Character checks, Continue and allowed-site behavior are preserved. Customized comparison lists are not automatically merged with new bundled entries.

All 62 relevant automated checks passed. Local tests also checked 720 URLs for the added genuine domains, 17 deceptive-name examples, 240 Cyrillic-subdomain examples, saving 450 domains and rejecting 451. The user reported updating the extension in Chrome. This does not verify every live website or every browser environment.

### Changes in 0.8.6

- Redesigned the warning page with a gray background, a white card, an orange input-style outline and a larger disconnected-plug illustration.
- Japanese and English use the same layout. The registered-domain comparison stays inside the input field's width, while targeted differences remain red.
- The heading asks users to check character differences and the address. Domain comparison explanations now say “Please check the address again.”
- Blocking rules, registered domains, permissions, Continue and allowed-site storage are unchanged. Corrected a stale settings description from 143 to the actual 169 bundled domains.

All 62 relevant automated checks passed, together with eight Japanese/English browser-rendering cases in an offline test harness. Reloading and checking the extension in the user's Chrome remains a separate verification step.

### Changes in 0.8.5

- Added VJA, Eki-net, ANA, Saison Card, Sumitomo Mitsui Card and JCB as Japanese priority references, informed by JPCERT/CC's July–September 2026 dataset. The bundled list now includes 107 companies/services and 169 domains.
- Added domains verified against official sources: `vja.gr.jp`, `vpass.ne.jp`, `eki-net.com`, `eki-net.biz`, `ana.co.jp`, `saisoncard.co.jp`, `smbc-card.com`, `jcb.co.jp`. These include Vpass and Eki-net's official magazine. Reference sources are recorded in [PROTECTED-DOMAINS.csv](en/PROTECTED-DOMAINS.csv).
- Character and lookalike comparison rules are unchanged. Historical phishing URLs from JPCERT/CC have not been imported as a blocklist.
- Customized comparison lists are not updated automatically. Add the required companies/services in settings. Existing custom entries and allowed hosts are preserved.

All 62 relevant automated checks passed. The user confirmed that `ek1-net.invalid`, `sais0ncard.invalid` and `support-smbc-card.invalid` were blocked in an installed Chrome extension. This does not verify every startup, redirect or form-submission path. Continue remains available.

Reference: [JPCERT/CC's public dataset](https://github.com/JPCERTCC/phishurl-list/). Historical confirmed cases informed reference selection; they are not treated as a list of currently malicious sites.

### Registered-domain comparisons

Version 0.8.7 includes an editable initial list of 107 companies/services and 409 domains. These additional checks do not perform general spell-checking:

- Five visual substitutions: `rn/m`, `0/o`, `1/l/i` (including an entered capital `I`), `vv/w`, and `cl/d`. Chrome lowercases hostnames, so `I` is compared as `i`.
- Hyphen-separated additions around registered names, such as `support-mercari.com` and `amazon-support.com`. The same name with a different suffix is also compared. A name occurring only inside an unrelated word does not trigger this check.

The additional checks compare the main domain name and its suffix, such as `.com` or `.co.jp`. A name occurring only in subdomains, such as `jp.`, does not trigger this additional warning. The independent Cyrillic/non-ASCII lookalike check still examines subdomains.

The warning preserves the full entered hostname and highlights only differences in the main name or suffix. For `jp.support-mercari.com`, `jp.` stays in normal text and only `support-` is red. The reference `mercari.com` is plain text without highlighting or empty colored marks. The explanation says the destination differs from a registered official domain; it does not declare phishing. **Continue** and **Always allow this hostname** remain available, but neither verifies safety.

Registered official domains and their subdomains are excluded from these additional comparisons. The list does not cover every regional or service domain, so unregistered official domains and legitimate commentary sites can also trigger warnings. General spelling errors and all forms of impersonation are not covered.

Open settings through the extension icon, then find **Domains targeted by phishing impersonation** to add, edit, remove or filter entries. Enter names and genuine domains verified on the official website, not fake domains. Separate multiple domains with commas or new lines. Limits: 200 companies/services and 450 domains. The list is stored only in this Chrome profile, without external transmission or synchronization. Custom lists survive updates; new bundled defaults are not automatically merged into them. If you customized an earlier list, add new entries such as VJA and Eki-net manually when needed.

[Initial domains and official reference URLs](en/PROTECTED-DOMAINS.csv). This is a manually selected starting list, not a ranking or a measured coverage claim. Listing a domain does not establish the safety of every page below it.

![Added-name warning with neutral subdomains](en/images/comparison.jpg)

Local display preview; no connection was made to the hostname shown. The user confirmed that Chrome's rule-loading errors disappeared, verified an added-name warning, and approved the final display. Startup and all redirect paths remain unverified.

![Editable settings](en/images/settings.jpg)

Domain boundaries use bundled Public Suffix List data derived from an existing local snapshot. Its currency is unverified. There are no runtime lookups or automatic data updates.

### Warning screen example

![English warning screen showing a highlighted Cyrillic character](en/images/warning.jpg)

Display example using the actual interface with the reserved hostname `аmazon.invalid`. The first `а` is Cyrillic. This is not a record of visiting a real site.

**This does not block all phishing sites. No warning does not mean a site is safe.** Read the [disclaimer and limitations](en/DISCLAIMER.md) before use.

[Download NoKiridding 0.8.8](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/en/NoKiridding-0.8.8-en.zip)

This folder contains the English documentation and a complete copy of the extension. You do not need the Japanese folder.

Version: 0.8.8. Requires desktop Chrome 120 or later. It does not run in mobile Chrome. The interface is Japanese when Chrome's UI language is Japanese, and English otherwise.

[English source files](https://github.com/46plus-gif/NoKiridding/tree/main/en)

### Install from a ZIP

1. Download [NoKiridding-0.8.8-en.zip](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/en/NoKiridding-0.8.8-en.zip). Use this extension ZIP, rather than GitHub's automatically generated “Source code” archive.
2. Extract the ZIP and place the extracted folder somewhere you will keep it.
3. Enter `chrome://extensions` in Chrome's address bar.
4. Turn on **Developer mode**.
5. Select **Load unpacked**.
6. Choose the extracted folder that directly contains `manifest.json`. Do not select only its `rules` or `icons` subfolder.
7. Check that **NoKiridding** appears, its version is **0.8.8**, and its switch is on.

Keep the extracted folder in place while using the extension. You may delete the downloaded ZIP. Organization-managed Chrome may prevent this installation method.

These steps follow [Chrome's official unpacked-extension instructions](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

### When a warning appears

The warning highlights target characters in red with an underline, and identifies the type of character. Cyrillic characters are flagged even if they do not resemble Latin letters. Legitimate hostnames can therefore trigger a warning.

- Select **Close this tab** to stop.
- After checking the destination, select **Continue** to allow the exact hostname in this tab.
- Select **Always allow this hostname** before continuing to save permission for future visits.

Continuing does not verify safety. An allowed hostname bypasses NoKiridding's character blocking and warnings while that permission is active. Permissions match the exact hostname and do not extend to other subdomains.

Click the extension icon to open **Allowed sites**, where saved permissions can be removed individually. Removing a hostname also revokes its tab-only permissions; already open pages remain open.

If the fallback screen remains within Google search, select Reopen warning to retry. If it still cannot open, follow the displayed instructions to reload the extension.

The extension does not save or resend form contents. If a form submission is interrupted, verify the destination, save permission for its exact hostname, return to the original form and submit it again. Automatic restoration of the original submission is not guaranteed.

### What it checks

For HTTP and HTTPS navigation, it checks only the hostname, including subdomains and the top-level domain. In `https://shop.example.com/page?q=search`, the checked part is `shop.example.com`. Paths, query strings, fragments, credentials and port numbers are outside the character check.

The target characters are:

- All Cyrillic characters.
- Other non-ASCII characters in a bundled list derived from Unicode's confusables data that resemble the Latin letters `a–z` or `A–Z`.

Japanese or Greek text is not blocked solely because of its script, but a character on the lookalike list still triggers a warning. The Unicode data describes visual similarities, not a list of characters confirmed in actual attacks.

If Chrome treats an entry as a Google search, the extension also checks it when the entire search query is shaped like a URL or hostname. This applies only to `/search` on `google.com`, `www.google.com`, `google.co.jp` and `www.google.co.jp`. It hides flagged search results but does **not** prevent the search query from being sent to Google.

ASCII-only domains are checked only through the five patterns and registered references described above. It does not inspect page content, email messages or downloaded files. See the [full limitations](en/DISCLAIMER.md).

### Your data

Saved hostname permissions are stored in this Chrome profile on this device. They do not sync through your Google account. Full destination URLs are held temporarily to support continuing after a warning.

NoKiridding itself does not send checked URLs or allowed sites to an external service. Normal browser requests and Google searches are separate. See the [privacy policy](en/PRIVACY.md).

### Update manually

There is no automatic update mechanism for this ZIP distribution.

1. Pause opening new pages in Chrome.
2. Download the new extension ZIP and extract it separately.
3. Copy its contents into the original installation folder, replacing files with the same names. Keep the installation folder at the same location.
4. Open `chrome://extensions` and reload NoKiridding.
5. Check the displayed version and enabled switch, then use a new tab to check it.

Do not remove the extension to update it if you want to retain saved permissions: removal deletes its stored information. Follow any version-specific update instructions included with a future release.

### Disable or remove

At `chrome://extensions`, switch NoKiridding off to disable it, or select **Remove** to uninstall it and delete its saved information. NoKiridding does not check navigation while disabled or uninstalled.

### License

Original NoKiridding code and documentation are provided under the [MIT License](en/LICENSE).

Copyright (c) 2026 Akapluko.com

Use, modification, commercial use and redistribution are permitted under its terms. Retain the copyright and license notices when redistributing.

Unicode character data and Public Suffix List data have separate terms from the MIT-licensed project code. Retain [third-party notices](en/THIRD_PARTY_NOTICES.md) and `data/UNICODE-LICENSE.txt`, included in the ZIP.

### Character-data sources

- [Unicode confusables data](https://www.unicode.org/Public/security/latest/confusables.txt)
- [Unicode confusable detection](https://www.unicode.org/reports/tr39/#Confusable_Detection)

Version 0.8.7 bundles its character data. It does not query these sites or automatically update the data during use.

## 日本語

NoKiriddingは、英字にそっくりな別の文字を見つける、パソコン版Chrome用の「偽文字チェッカー」です。対象の文字を見つけると接続を止め、警告画面でその文字と理由を示します。

例えば、`amazon` の先頭の英字 `a` をキリル文字 `а` に置き換えた `аmazon` は検出します。一方、`amazen` のように通常の英字だけで綴りを変えた名前には反応しません。**一般的なスペルミスは判定しません。下記の追加機能では、登録ドメインに対する5種類の見間違いと、ハイフンで名前を付け足すパターンなどを調べます。**

### 0.8.8の修正

- サブドメインに `_` があっても本体の比較を続け、偽装名の検出が省かれないよう修正しました。
- `amazon.com.be` の親の `com.be` をAmazonの名前として比較する誤判定を修正しました。正規の接続先の許可は維持しています。
- 標準リストは409ドメイン、登録上限450件です。比較規則は816本です。追加8項目と既存9組のローカル検証に合格しました。Chrome実機での再確認は未実施です。

### 0.8.7の修正

- 楽天証券・楽天銀行・楽天カードなどの正規サイトが、登録漏れのために警告される問題を修正しました。楽天関連21件と、Google・Amazon・Sony・Apple・Microsoft・Adobe・PayPalの正規ドメイン219件、計240件を公式資料に基づき標準リストへ追加しています。
- 標準リストは107社・サービス、409ドメインです。国別サイトやサービス用のドメインを含みます。各ドメインの公式参照先と確認日は [PROTECTED-DOMAINS.csv](ja/PROTECTED-DOMAINS.csv) に記載しています。
- 登録上限を200社・サービス、合計450ドメインに変更しました。比較用の規則は最大900本で、Chromeの動的な正規表現規則の上限1,000本に100本の余裕を残します。
- 偽文字の検査、「続行」、許可リストの処理は維持しています。編集・保存済みの比較リストに、新しい標準項目を自動で混ぜる変更はありません。

関連する自動検証62項目に合格し、追加した正規ドメインのURL720件、偽文字などの17例、正規ドメイン配下のキリル文字240例、450件の保存と451件の拒否をローカル試験で確認しました。利用者からChromeで更新済みとの報告を受けています。すべての実サイトへの接続や、すべての利用環境での動作を確認したという意味ではありません。

### 0.8.6の修正

- 警告画面を刷新しました。グレーの背景、白いカード、オレンジの入力欄風の枠、大きなプラグの線画を採用しています。
- 日本語・英語の両方に対応し、比較した正規ドメインは入力欄より内側に配置します。対象文字の赤い表示は維持しています。
- 「文字の違いに注意してください。このアドレス合っていますか？」と確認を促し、ドメイン比較の説明は「もう一度確認してください。」に変更しました。
- 遮断条件、登録ドメイン、権限、「続行」、許可リストの保存処理は変更していません。設定説明に残っていた旧件数143を、実データに合う169に修正しました。

関連する自動検証62項目と、日本語・英語の画面表示8ケースを確認しました。画面表示の確認は外部サイトに接続しない試験環境で行っており、利用者のChromeでの再読み込み後の動作確認は別途必要です。

### 0.8.5の修正

- JPCERT/CCの2026年7〜9月の公開データを参考に、日本向けの重点対象としてVJA・えきねっと・ANA・セゾンカード・三井住友カード・JCBを追加しました。標準リストは107社・サービス、169ドメインです。
- 公式サイトで確認した追加ドメイン：`vja.gr.jp`, `vpass.ne.jp`, `eki-net.com`, `eki-net.biz`, `ana.co.jp`, `saisoncard.co.jp`, `smbc-card.com`, `jcb.co.jp`。Vpassとえきねっとの公式マガジンも含みます。確認根拠は [PROTECTED-DOMAINS.csv](ja/PROTECTED-DOMAINS.csv) に記載しています。
- 偽文字・似た綴りの判定方法は変更していません。JPCERT/CCに掲載された過去のフィッシングURLを遮断リストとして取り込む変更ではありません。
- 編集・保存済みの比較リストは自動更新しません。必要な会社・サービスを設定画面から追加してください。既存の項目や許可リストは保持されます。

関連する自動検証62項目に合格しました。利用者から、`ek1-net.invalid`・`sais0ncard.invalid`・`support-smbc-card.invalid` の3件が実際のChromeで遮断されたとの確認を受けています。起動直後・全転送経路・全フォーム送信を確認したという意味ではありません。「続行」は引き続き利用できます。

参考：[JPCERT/CCの公開データ](https://github.com/JPCERTCC/phishurl-list/)。過去の確認事例を比較対象の選定に利用しており、今も危険なサイトの一覧として扱っていません。

### フィッシング詐欺に使われやすいドメインとの比較

0.8.7には、編集可能な初期リスト107社・サービス、409ドメインを登録しています。一般的なスペルミスの判定ではなく、次の2種類の追加チェックを行います。

- `rn/m`・`0/o`・`1/l/i`（入力時の大文字 `I` を含む）・`vv/w`・`cl/d` の5種類の見間違い。Chromeはドメイン名を小文字にそろえるため、`I` は `i` として比較します。
- `support-mercari.com` や `amazon-support.com` のように、登録した本物の名前の前後へハイフンで単語を付け足した名前。同じ名前で末尾だけが違う場合も比較します。名前が別の単語の一部として含まれるだけの場合は対象外です。

この追加チェックは、ドメイン本体の名前と `.com`・`.co.jp` などの末尾を比較します。`jp.` などのサブドメインだけに会社名が含まれていても、この追加警告は出しません。従来のキリル文字・偽文字の検査は独立して働き、サブドメインも引き続き調べます。

警告画面では、入力した接続先を省略せず表示し、本体や末尾の違いだけを赤くします。例えば `jp.support-mercari.com` は `jp.` を通常の文字色で残し、`support-` だけを赤くします。比較先の `mercari.com` には強調や空の色枠を付けません。「登録済みの公式ドメインとは異なります」と説明し、詐欺とは断定しません。「続行」と「この接続先を今後も許可する」も使えますが、安全性を確認する操作ではありません。

登録済みの公式ドメインとその配下は、この追加比較から除外します。全地域・全サービスのドメインを網羅した一覧ではないため、未登録の正規ドメインや紹介サイトでも警告する場合があります。一般的な綴り間違いや、すべてのなりすましを検出するものではありません。

拡張機能のアイコンから設定画面の「フィッシング詐欺に使われやすいドメイン」を開くと、追加・編集・削除・絞り込みができます。会社・サービス名と、公式サイトで確認した本物のドメインを入力してください。偽サイトのドメインを登録する一覧ではありません。複数のドメインは改行かカンマで区切ります。上限は200件・合計450ドメインです。この端末のChromeプロフィール内だけに保存し、外部へ送信・同期しません。編集したリストは更新後も保持し、新しい初期リストを自動で混ぜることはありません。以前のリストを編集済みの場合、楽天証券など新しい正規ドメインは必要に応じて自分で追加してください。

[初期ドメインと公式参照先の一覧](ja/PROTECTED-DOMAINS.csv)。手動で選定した開始用のリストで、順位や検出率を示すものではありません。登録されていることは、配下の全ページの安全性を保証しません。

![付け足された名前だけを赤く示す警告画面](ja/images/comparison.jpg)

ローカルの表示確認用画面です。画像にある接続先への通信は行っていません。ユーザーからはChromeでの読み込みエラー解消、追加警告の表示、および最終表示の承認を受けています。起動直後・すべての転送経路での動作は未確認です。

![追加・編集できる設定画面](ja/images/settings.jpg)

ドメインの区切りには、端末内の既存資料から生成したPublic Suffix Listの同梱データを使います。最新版かどうかは未確認で、利用中の外部問い合わせ・自動更新は行いません。

### 遮断画面の表示例

![キリル文字を赤く強調した日本語の警告画面](ja/images/warning.jpg)

実際の画面構成を使い、架空の接続先 `аmazon.invalid` を表示した例です。先頭の `а` はキリル文字です。実在サイトへ接続した記録ではありません。

**すべてのフィッシングサイトを防ぐ機能ではありません。警告が出ないことは、安全を意味しません。** 利用前に[免責事項・機能の限界](ja/DISCLAIMER.md)をご確認ください。

このフォルダには、日本語の説明と拡張機能一式が入っています。英語側のフォルダは不要です。

Chromeの表示言語が日本語の場合は日本語、それ以外では英語で表示します。

[NoKiridding 0.8.8をダウンロード](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/ja/NoKiridding-0.8.8-ja.zip)

対象バージョン：0.8.8。Chrome 120以降が必要です。スマートフォン版Chromeでは動作しません。

[日本語側のソース一式](https://github.com/46plus-gif/NoKiridding/tree/main/ja)

### 導入する

Chromeウェブストアを使わず、ZIPを展開して手動で導入します。

1. [NoKiridding-0.8.8-ja.zip](https://github.com/46plus-gif/NoKiridding/raw/refs/heads/main/ja/NoKiridding-0.8.8-ja.zip)をダウンロードします。GitHubが自動で用意する「Source code」のZIPとは別です。
2. ZIPを展開し、展開したフォルダを、今後も保管する場所に置きます。
3. Chromeのアドレス欄に `chrome://extensions` と入力して開きます。
4. 右上の「デベロッパー モード」をオンにします。
5. 「パッケージ化されていない拡張機能を読み込む」を押します。
6. 展開したフォルダを選びます。`manifest.json` が直接入っているフォルダです。`rules` や `icons` だけを選ばないでください。
7. 一覧に「NoKiridding」が表示され、バージョンが `0.8.8`、スイッチがオンになっていることを確認します。

導入後も、このフォルダは移動・削除しないでください。ダウンロード用のZIPは削除して構いません。

この方法はChrome公式の[自作の拡張機能を読み込む手順](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)に基づいています。組織が管理するChromeでは、管理者の設定により導入できない場合があります。

### 警告が出たら

接続先に含まれる対象文字を、赤い文字と下線で示します。キリル文字の場合は、英字に似ていない文字も含めて警告します。正規の接続先でも警告が出ることがあります。

- 接続をやめる：「このタブを閉じる」を押します。
- 接続先を確認して進む：「続行」を押します。そのタブ内で、同じ接続先への移動を許可します。
- 次回からも許可する：「この接続先を今後も許可する」にチェックを付けて「続行」を押します。

許可した接続先は、文字による遮断と警告の対象外になります。「続行」は安全性を確認する処理ではありません。

保存した許可は、拡張機能のアイコンから開く「許可リスト」で1件ずつ削除できます。許可は接続先の名前が完全に一致する場合に適用され、別のサブドメインには広げません。

Google検索内の予備画面が残った場合は「警告画面を開き直す」で再試行できます。開けない場合は、表示された案内に従って拡張機能を再読み込みしてください。

フォームで送った内容を保存・再送する機能はありません。フォーム送信の途中で止まった場合は、正規と確認できた接続先を許可リストへ登録してから、元のフォームへ戻って送信し直してください。自動で元の送信状態に戻ることは保証しません。

### 調べる範囲

HTTP・HTTPSの接続先の名前だけを調べます。

例：`https://shop.example.com/ページ名?q=検索` では、`shop.example.com` が判定範囲です。先頭のサブドメインから、末尾の `.com` に相当する部分までを含みます。ページ名、検索条件、ポート番号などは文字判定の対象外です。

対象文字は次のとおりです。

- キリル文字全般。
- Unicode公式の見間違えやすい文字の対応表から抽出した、英字 `a〜z`・`A〜Z` に似た別の文字。

日本語やギリシャ文字という理由だけでは一律に止めません。ただし、上の対応表から抽出した文字に該当すれば警告します。対応表は見た目の類似を示す資料であり、実際の犯罪に使われた文字の一覧ではありません。

Chromeが入力をGoogle検索として扱った場合も、検索内容全体がURLやドメインの形なら判定します。対象は `google.com`・`www.google.com`・`google.co.jp`・`www.google.co.jp` の `/search` です。Googleへの検索送信自体を事前に止める機能ではありません。

英数字だけの接続先は、上記の5種類と登録先に限って比較します。サイトの内容、メール本文、ダウンロードしたファイルは検査しません。詳しくは[免責事項・機能の限界](ja/DISCLAIMER.md)をご確認ください。

### 保存する情報

今後も許可する接続先の名前と管理用の番号は、利用している端末のChrome内に保存します。Googleアカウントを使った別の端末への同期はありません。

警告後に元のページへ進めるよう、完全なURLをChromeの一時保存領域で扱います。NoKiridding自身には、判定したURLや許可リストを外部へ送信する処理はありません。通常のブラウザ操作によるサイトへの通信や、Google検索への送信は別です。詳しくは[プライバシーポリシー](ja/PRIVACY.md)をご確認ください。

### 更新する

自動更新はありません。新しい版が配布されたら、次の手順で更新してください。

1. Chromeで、新しくページを開く操作をいったん止めます。
2. 新しい配布用ZIPをダウンロードし、別の場所へ展開します。
3. 展開した中身を、導入時に読み込んだフォルダへコピーし、同じ名前のファイルを置き換えます。導入済みのフォルダの場所は変えません。
4. `chrome://extensions` を開き、NoKiriddingの再読み込みボタンを押します。
5. バージョン表示が更新されたことと、スイッチがオンになっていることを確認します。確認は新しいタブで行ってください。

許可リストを残す場合、更新のために拡張機能を削除しないでください。削除すると保存情報も消えます。新しい版に別の更新手順が付いている場合は、その手順に従ってください。

### 無効にする・削除する

`chrome://extensions` でNoKiriddingのスイッチをオフにすると無効になります。「削除」を押すと、拡張機能と保存した許可情報が削除されます。無効化中や削除後は、NoKiriddingによる判定は行われません。

### 判定の根拠

- [Unicode公式の見間違えやすい文字の対応表](https://www.unicode.org/Public/security/latest/confusables.txt)
- [Unicodeの文字比較の仕組み](https://www.unicode.org/reports/tr39/#Confusable_Detection)

0.8.5の判定用データは拡張機能に同梱されています。利用中にこれらのサイトへ照会したり、判定用データを自動更新したりすることはありません。

### ライセンス

NoKiriddingの独自のコードと文書は[MITライセンス](ja/LICENSE)で提供します。著作権表示は `Copyright (c) 2026 Akapluko.com` です。利用・改造・商用利用・再配布が可能です。再配布するときは著作権表示とライセンス本文を残してください。

Unicode由来の文字データとPublic Suffix List由来の区分データには、それぞれ別の利用条件が適用されます。[第三者資料の表示](ja/THIRD_PARTY_NOTICES.md)と、ZIP内の `data/UNICODE-LICENSE.txt` を残してください。
