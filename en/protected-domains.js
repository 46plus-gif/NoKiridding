(() => {
  'use strict';
  // These are comparison references, not a claim that similar domains are malicious.
  const rows = [
    ['Microsoft','microsoft.com microsoftonline.com live.com outlook.com linkedin.com microsoftonline.cn microsoftonline.us'],
    ['Google','google.com google.co.jp gmail.com youtube.com google-analytics.com google.ad google.ae google.al google.am google.as google.at google.az google.ba google.be google.bf google.bg google.bi google.bj google.bs google.bt google.by google.ca google.cat google.cd google.cf google.cg google.ch google.ci google.cl google.cm google.cn google.co.ao google.co.bw google.co.ck google.co.cr google.co.id google.co.il google.co.in google.co.ke google.co.kr google.co.ls google.co.ma google.co.mz google.co.nz google.co.th google.co.tz google.co.ug google.co.uk google.co.uz google.co.ve google.co.vi google.co.za google.co.zm google.co.zw google.com.af google.com.ag google.com.ar google.com.au google.com.bd google.com.bh google.com.bn google.com.bo google.com.br google.com.bz google.com.co google.com.cu google.com.cy google.com.do google.com.ec google.com.eg google.com.et google.com.fj google.com.gh google.com.gi google.com.gt google.com.hk google.com.jm google.com.kh google.com.kw google.com.lb google.com.ly google.com.mm google.com.mt google.com.mx google.com.my google.com.na google.com.ng google.com.ni google.com.np google.com.om google.com.pa google.com.pe google.com.pg google.com.ph google.com.pk google.com.pr google.com.py google.com.qa google.com.sa google.com.sb google.com.sg google.com.sl google.com.sv google.com.tj google.com.tr google.com.tw google.com.ua google.com.uy google.com.vc google.com.vn google.cv google.cz google.de google.dj google.dk google.dm google.dz google.ee google.es google.fi google.fm google.fr google.ga google.ge google.gg google.gl google.gm google.gr google.gy google.hn google.hr google.ht google.hu google.ie google.im google.iq google.is google.it google.je google.jo google.kg google.ki google.kz google.la google.li google.lk google.lt google.lu google.lv google.md google.me google.mg google.mk google.ml google.mn google.mu google.mv google.mw google.ne google.nl google.no google.nr google.nu google.pl google.pn google.ps google.pt google.ro google.rs google.ru google.rw google.sc google.se google.sh google.si google.sk google.sm google.sn google.so google.sr google.st google.td google.tg google.tl google.tm google.tn google.to google.tt google.vu google.ws'], ['Amazon','amazon.com amazon.co.uk amazon.de amazon.co.jp amazon.ca amazon.fr amazon.ae amazon.cn amazon.com.au amazon.com.be amazon.com.br amazon.com.mx amazon.com.tr amazon.es amazon.ie amazon.in amazon.it amazon.jobs amazon.nl amazon.pl amazon.sa amazon.se amazon.sg amazon.tr'],
    ['Apple','apple.com apple.co.jp icloud.com apple-cloudkit.com apple-dns.net apple-livephotoskit.com apple.com.cn cdn-apple.com icloud-content.com icloud.com.cn'], ['Meta','facebook.com instagram.com whatsapp.com'],
    ['Mercari','mercari.com mercari.jp'], ['PayPal','paypal.com venmo.com paypal.me'], ['Adobe','adobe.com adobe.io adobe.net'], ['Netflix','netflix.com'],
    ['VJA','vja.gr.jp vpass.ne.jp'], ['えきねっと','eki-net.com eki-net.biz'], ['ANA','ana.co.jp'],
    ['セゾンカード','saisoncard.co.jp'], ['三井住友カード','smbc-card.com'], ['JCB','jcb.co.jp'],
    ['Booking Holdings','booking.com agoda.com priceline.com'], ['Expedia','expedia.com expedia.co.jp hotels.com vrbo.com'],
    ['Airbnb','airbnb.com airbnb.jp'], ['Uber','uber.com ubereats.com'], ['Lyft','lyft.com'],
    ['eBay','ebay.com ebay.co.jp'], ['Alibaba','alibaba.com alibaba.co.jp aliexpress.com'], ['Walmart','walmart.com'],
    ['Target','target.com'], ['Costco','costco.com costco.co.jp'], ['Best Buy','bestbuy.com'], ['Etsy','etsy.com'],
    ['Shopify','shopify.com'], ['Mercado Libre','mercadolibre.com'], ['Rakuten','rakuten.com rakuten.co.jp rakuten-bank.co.jp rakuten-bank.com.tw rakuten-card.co.jp rakuten-data-marketing.co.jp rakuten-data-solutions.co.jp rakuten-insurance.co.jp rakuten-life.co.jp rakuten-sec.co.jp rakuten-sec.net rakuten-sonpo.co.jp rakuten-ssi.co.jp rakuten-toushin.co.jp rakuten-wallet.co.jp rakuten.ca rakuten.com.hk rakuten.com.tw rakuten.de rakuten.es rakuten.eu rakuten.net rakuten.tv'],
    ['Samsung','samsung.com'], ['Sony','sony.com sony.co.jp playstation.com sony-semicon.com sony.jp sony.net'], ['Nintendo','nintendo.com nintendo.co.jp'],
    ['Electronic Arts','ea.com'], ['Valve','steampowered.com steamcommunity.com'], ['Epic Games','epicgames.com'],
    ['Roblox','roblox.com'], ['Discord','discord.com'], ['Zoom','zoom.us'], ['Salesforce','salesforce.com slack.com'],
    ['Dropbox','dropbox.com'], ['Box','box.com'], ['Notion','notion.so notion.com'], ['Canva','canva.com'],
    ['Figma','figma.com'], ['Atlassian','atlassian.com trello.com'], ['Automattic','wordpress.com tumblr.com'],
    ['GoDaddy','godaddy.com'], ['Cloudflare','cloudflare.com'], ['DigitalOcean','digitalocean.com'],
    ['Oracle','oracle.com'], ['IBM','ibm.com'], ['Cisco','cisco.com webex.com'], ['Dell','dell.com dell.co.jp'],
    ['HP','hp.com'], ['Lenovo','lenovo.com'], ['Intel','intel.com intel.co.jp'], ['AMD','amd.com'], ['NVIDIA','nvidia.com'],
    ['OpenAI','openai.com chatgpt.com'], ['Anthropic','anthropic.com claude.ai'], ['Spotify','spotify.com'],
    ['Reddit','reddit.com'], ['Pinterest','pinterest.com'], ['Snap','snap.com snapchat.com'],
    ['ByteDance','bytedance.com tiktok.com'], ['X','x.com twitter.com x.ai'], ['Quora','quora.com'],
    ['Yahoo','yahoo.com yahoo.co.jp'], ['Proton','proton.me protonmail.com'], ['Fastmail','fastmail.com'],
    ['1Password','1password.com'], ['Bitwarden','bitwarden.com'], ['Nord Security','nordsecurity.com nordvpn.com'],
    ['Surfshark','surfshark.com'], ['Intuit','intuit.com mailchimp.com'], ['DocuSign','docusign.com'],
    ['ServiceNow','servicenow.com servicenow.co.jp'], ['SAP','sap.com'], ['Workday','workday.com'], ['Okta','okta.com auth0.com'],
    ['Twilio','twilio.com sendgrid.com'], ['HubSpot','hubspot.com'], ['Zendesk','zendesk.com zendesk.co.jp'],
    ['Stripe','stripe.com'], ['Block','block.xyz squareup.com cash.app'], ['Wise','wise.com'],
    ['Revolut','revolut.com'], ['Coinbase','coinbase.com'], ['Binance','binance.com'], ['Kraken','kraken.com'],
    ['Robinhood','robinhood.com'], ['JPMorgan Chase','jpmorganchase.com chase.com'],
    ['Bank of America','bankofamerica.com'], ['Wells Fargo','wellsfargo.com'], ['Citigroup','citigroup.com citi.com'],
    ['American Express','americanexpress.com'], ['Capital One','capitalone.com'], ['HSBC','hsbc.com hsbc.co.jp'],
    ['Barclays','barclays.com'], ['Santander','santander.com'], ['ING','ing.com'], ['DHL','dhl.com'],
    ['UPS','ups.com'], ['FedEx','fedex.com'], ['Maersk','maersk.com'], ['Delta Air Lines','delta.com']
  ];
  globalThis.NoKiriddingDefaults = Object.freeze(rows.map(([name, domains]) =>
    Object.freeze({ name, domains: Object.freeze(domains.split(' ')) })));
})();
