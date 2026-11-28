// Store prices read from The Verge's Black Friday guide on 28 Nov 2026.
// Each row is one store's offer. The usual price is the figure that guide
// struck through. Shelfmark computes the percent from these two numbers.
// https://www.theverge.com/gadgets/1039190/best-black-friday-2026-deals-tech-gadgets-gift-ideas

export const CHECKED = "2026-11-28T13:10:00Z";
export const SOURCE = "The Verge’s Black Friday deal guide, updated 28 Nov 2026, 03:28 UTC";
export const SOURCE_URL = "https://www.theverge.com/gadgets/1039190/best-black-friday-2026-deals-tech-gadgets-gift-ideas";

function offer(id, group, title, store, category, price, was, url, mark, detail = "") {
  return {
    id, group, title, store, category, price, was, url, mark, detail,
    checked: CHECKED,
    source: "The Verge",
  };
}

export const deals = [
  offer("airpods-pro-3-amazon", "airpods-pro-3", "Apple AirPods Pro 3", "Amazon", "Audio", 149, 249, "https://www.amazon.com/dp/B0FQFB8FMG", "low"),
  offer("airpods-pro-3-walmart", "airpods-pro-3", "Apple AirPods Pro 3", "Walmart", "Audio", 149, 249, "https://www.walmart.com/ip/17835006350", "low"),
  offer("airpods-pro-3-bestbuy", "airpods-pro-3", "Apple AirPods Pro 3", "Best Buy", "Audio", 149.99, 249, "https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F", "low"),

  offer("airtag-amazon", "airtag-2", "Apple AirTag (2nd generation)", "Amazon", "Smart home", 18, 29, "https://www.amazon.com/dp/B0GJTFXNRX", "low", "1-pack."),
  offer("airtag-walmart", "airtag-2", "Apple AirTag (2nd generation)", "Walmart", "Smart home", 18, 29, "https://www.walmart.com/ip/Apple-AirTag-1-Pack-2nd-Generation/19390102536", "low", "1-pack."),
  offer("airtag-bestbuy", "airtag-2", "Apple AirTag (2nd generation)", "Best Buy", "Smart home", 18, 29, "https://www.bestbuy.com/product/apple-airtag-1-pack-2nd-generation-2026-white/JJGCQLTTHZ", "low", "1-pack."),

  offer("jbl-tour-amazon", "jbl-tour-one-m3", "JBL Tour One M3", "Amazon", "Audio", 149.95, 450, "https://www.amazon.com/dp/B0DWT9XPLS", "low"),
  offer("jbl-tour-bestbuy", "jbl-tour-one-m3", "JBL Tour One M3", "Best Buy", "Audio", 149.95, 450, "https://www.bestbuy.com/product/jbl-tour-one-m3-smart-tx-wireless-over-the-ear-noise-cancelling-headphones-2025-black/J7LXFW39SX", "low"),
  offer("jbl-tour-jbl", "jbl-tour-one-m3", "JBL Tour One M3", "JBL", "Audio", 149.95, 450, "https://www.jbl.com/TOUR-ONE-M3-TX.html", "low", "JBL’s own shop matches Amazon and Best Buy."),

  offer("bose-qc-amazon", "bose-qc2", "Bose QuietComfort Headphones (2nd gen)", "Amazon", "Audio", 199, 359, "https://www.amazon.com/dp/B0GXW4L6TX", "low"),
  offer("bose-qc-bestbuy", "bose-qc2", "Bose QuietComfort Headphones (2nd gen)", "Best Buy", "Audio", 199, 359, "https://www.bestbuy.com/product/bose-quietcomfort-headphones-2nd-gen-wireless-over-ear-active-noise-cancelling-immersive-audio-usb-c-charging-dewdrop-mint/J7C5V6W7PR/sku/6683753", "low"),
  offer("bose-qc-bose", "bose-qc2", "Bose QuietComfort Headphones (2nd gen)", "Bose", "Audio", 219, 359, "https://www.bose.com/p/noise-cancelling-headphones/bose-quietcomfort-headphones-2nd-gen/QC2G-HEADPHONEARN-BLK-WW.html", "strong", "Bose.com is $20 above Amazon and Best Buy."),

  offer("xm4c-amazon", "xm4c", "Sony WH-1000XM4C", "Amazon", "Audio", 198, 300, "https://www.amazon.com/dp/B0HFB8N519", "low"),
  offer("xm4c-walmart", "xm4c", "Sony WH-1000XM4C", "Walmart", "Audio", 198, 300, "https://www.walmart.com/ip/Sony-WH-1000XM4C-BLACK-Wireless-Premium-Noise-Cancelling-Headphones-2026/21074265247", "low"),
  offer("xm4c-bestbuy", "xm4c", "Sony WH-1000XM4C", "Best Buy", "Audio", 199.99, 300, "https://www.bestbuy.com/product/sony-wh-1000xm4c-wireless-noise-cancelling-headphones-m4-2nd-gen-black/J7XSRH5447/sku/6689199", "low"),

  offer("echo-dot-amazon", "echo-dot-max", "Amazon Echo Dot Max", "Amazon", "Smart home", 49.99, 100, "https://www.amazon.com/dp/B0D6SX8VLQ", "low"),
  offer("echo-dot-bestbuy", "echo-dot-max", "Amazon Echo Dot Max", "Best Buy", "Smart home", 49.99, 100, "https://www.bestbuy.com/product/amazon-echo-dot-max-newest-model-alexa-speaker-w-room-filling-sound-and-built-in-smart-home-hub-designed-for-alexa-graphite/J39TLS9KPV", "low"),
  offer("echo-dot-target", "echo-dot-max", "Amazon Echo Dot Max", "Target", "Smart home", 49.99, 100, "https://www.target.com/p/amazon-echo-dot-max-graphite/-/A-94772762", "low"),

  offer("echo-time-amazon", "echo-time", "Amazon Echo Time", "Amazon", "Smart home", 99.99, 200, "https://www.amazon.com/dp/B0GG1YNSPD", "low"),
  offer("echo-time-bestbuy", "echo-time", "Amazon Echo Time", "Best Buy", "Smart home", 99.99, 200, "https://www.bestbuy.com/product/amazon-echo-time-all-new-customizable-smart-clock-smart-alarms-ambient-sounds-smart-home-hub-designed-for-alexa-glacier-white/J39TLSSXCV", "low"),
  offer("echo-time-target", "echo-time", "Amazon Echo Time", "Target", "Smart home", 99.99, 200, "https://www.target.com/p/amazon-echo-time-customizable-smart-clock-smart-alarms-ambient-sounds-smart-home-hub-ideal-for-bedrooms-designed-for-alexa-graphite/-/A-1011925475", "low"),

  offer("firestick-amazon", "fire-stick-4k", "Amazon Fire TV Stick 4K Plus", "Amazon", "TV", 29.99, 70, "https://www.amazon.com/dp/B0F7Z4QZTT", "low"),
  offer("firestick-bestbuy", "fire-stick-4k", "Amazon Fire TV Stick 4K Plus", "Best Buy", "TV", 29.99, 70, "https://www.bestbuy.com/product/amazon-fire-tv-stick-4k-plus-newest-model-ai-powered-fire-tv-search-wi-fi-6-streaming-device-8-gb-free-live-tv-black/J39TLS6QVZ/sku/6644638", "low"),

  offer("lg-b6e", "lg-b6e-55", "LG B6E OLED TV", "Best Buy", "TV", 699.99, 1400, "https://www.bestbuy.com/product/lg-55-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZ7PZ/sku/6680628", "low", "55-inch. Larger sizes in the same guide are different prices."),

  offer("hisense-amazon", "hisense-canvas-55", "Hisense CanvasTV (2026)", "Amazon", "TV", 697.99, 1500, "https://www.amazon.com/dp/B0GRGHYNDZ", "low", "55-inch."),
  offer("hisense-bestbuy", "hisense-canvas-55", "Hisense CanvasTV (2026)", "Best Buy", "TV", 699.99, 1500, "https://www.bestbuy.com/product/hisense-55-class-s7-canvas-series-smart-google-tv-4k-qled-smart-google-tv-with-hi-matte-display-and-ultraslim-wall-mount-2026/J3Z9Z42HZ6", "low", "55-inch."),

  offer("roku-oled", "roku-pro-55", "Roku Pro Series 4K OLED", "Amazon", "TV", 699.99, 1000, "https://www.amazon.com/dp/B0GVW1M8JF", "low", "55-inch. The 65-inch in the same guide is $799.99."),

  offer("frame-50", "frame-50", "Samsung The Frame (2025)", "Amazon", "TV", 647.99, 900, "https://www.amazon.com/dp/B0DXN782YK", "strong", "50-inch. Other sizes were listed at different prices, so they are not this row."),

  offer("eufy-amazon", "eufy-c28", "Eufy Omni C28", "Amazon", "Home", 379.99, 800, "https://www.amazon.com/dp/B0FWK41WF2", "low", "Amazon’s price does not ask for a code."),
  offer("eufy-eufy", "eufy-c28", "Eufy Omni C28", "Eufy", "Home", 379.99, 800, "https://www.eufy.com/products/t211a110?variant=45573047124154", "low", "Code WS24C28200NEW1 at Eufy. Amazon matches the price without it."),

  offer("roborock-amazon", "roborock-curv", "Roborock Qrevo Curv 2 Flow", "Amazon", "Home", 549.99, 1000, "https://www.amazon.com/dp/B0FXG2BDTJ", "low"),
  offer("roborock-roborock", "roborock-curv", "Roborock Qrevo Curv 2 Flow", "Roborock", "Home", 549.99, 1000, "https://us.roborock.com/products/roborock-qrevo-curv-2-flow", "low"),
  offer("roborock-bestbuy", "roborock-curv", "Roborock Qrevo Curv 2 Flow", "Best Buy", "Home", 599.99, 1000, "https://www.bestbuy.com/product/roborock-qrevo-curv-2-flow-robot-vacuum-and-mop-white/JJ8F5PCTK2/sku/6668432", "strong", "Best Buy is $50 above Amazon and Roborock."),

  offer("dreame-amazon", "dreame-x60", "Dreame X60 Ultra", "Amazon", "Home", 999.99, 1500, "https://www.amazon.com/dp/B0GF7YBMXP", "strong"),
  offer("dreame-dreame", "dreame-x60", "Dreame X60 Ultra", "Dreame", "Home", 999.99, 1500, "https://www.dreametech.com/products/x60-ultra-robot-vacuum", "strong"),
  offer("dreame-bestbuy", "dreame-x60", "Dreame X60 Ultra", "Best Buy", "Home", 999.99, 1500, "https://www.bestbuy.com/product/dreame-x60-ultra-kit-robot-vacuum-and-mop-3-13in-ultra-thin-35kpa-suction-self-emptying-refilling-mop-cleaning-white/J3R8FSV64V/sku/12615446", "strong", "Best Buy’s listing is a kit that adds a W10 stick vacuum."),

  offer("noco", "noco-gb40", "Noco GB40 UltraSafe jump starter", "Amazon", "Outdoor", 49.98, 100, "https://www.amazon.com/dp/B015TKUPIC", "strong", "Only Amazon in this check."),

  offer("ember-amazon", "ember-mug", "Ember Mug 3 (14 oz)", "Amazon", "Kitchen", 94.99, 150, "https://www.amazon.com/dp/B0HJ92GF5B", "low"),
  offer("ember-bestbuy", "ember-mug", "Ember Mug 3 (14 oz)", "Best Buy", "Kitchen", 94.99, 150, "https://www.bestbuy.com/product/ember-mug-3-smart-heated-coffee-mug-temperature-control-14-oz-salt-blue/J3GTZXXZJS/sku/13087396", "low"),
  offer("ember-ember", "ember-mug", "Ember Mug 3 (14 oz)", "Ember", "Kitchen", 94.99, 150, "https://ember.com/products/ember-mug-3?variant=47905282162873", "low"),

  offer("macbook-amazon", "macbook-air-m5", "Apple MacBook Air 13 (M5)", "Amazon", "Computing", 999, 1299, "https://www.amazon.com/dp/B0GR1JTFP8", "strong", "512GB. The guide calls this the pre-hike price, not a half-off sale."),
  offer("macbook-bestbuy", "macbook-air-m5", "Apple MacBook Air 13 (M5)", "Best Buy", "Computing", 999, 1299, "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-starlight/JJGCQLKCJZ", "strong", "512GB, 16GB memory."),

  offer("xps-dell", "xps-13", "Dell XPS 13 (2026)", "Dell", "Computing", 549.99, 750, "https://www.dell.com/en-us/shop/dell-laptops/new-xps-13-laptop/spd/xps13dx13260laptop", "strong", "8GB memory, 256GB storage. Best Buy’s 512GB listing is a different price."),

  offer("swift", "swift-air", "Acer Swift Air 14", "Best Buy", "Computing", 419.99, 700, "https://www.bestbuy.com/product/acer-swift-air-14-14-2k-lcd-laptop-intel-core-5-series-3-2026-8gb-memory-512gb-storage-sage/JJ8V8HYC65/sku/6686662", "strong", "Core 5, 8GB memory, 512GB. Only Best Buy in this check."),

  offer("neo-amazon", "macbook-neo", "MacBook Neo", "Amazon", "Computing", 599, 699, "https://www.amazon.com/dp/B0GR6F79MT", "routine", "256GB. A $100 cut, the first real one the guide notes, not a deep discount."),
  offer("neo-bestbuy", "macbook-neo", "MacBook Neo", "Best Buy", "Computing", 649, 699, "https://www.bestbuy.com/product/13-inch-macbook-neo-apple-a18-pro-chip-with-6core-cpu-and-5core-gpu-8gb-memory-256gb-ssd-silver/JJGCQYXSYR", "routine", "256GB. Fifty dollars more than Amazon."),

  offer("ipad-amazon", "ipad-11", "Apple iPad (11th generation)", "Amazon", "Tablets", 379, 449, "https://www.amazon.com/dp/B0DZ77D5HL", "routine", "128GB Wi-Fi. A standard Apple cut, not a new low."),
  offer("ipad-walmart", "ipad-11", "Apple iPad (11th generation)", "Walmart", "Tablets", 379, 449, "https://www.walmart.com/ip/2025-Apple-11-inch-iPad-A16-Built-for-Apple-Intelligence-Wi-Fi-128GB-Blue/15483805722", "routine", "128GB Wi-Fi."),
  offer("ipad-bestbuy", "ipad-11", "Apple iPad (11th generation)", "Best Buy", "Tablets", 399, 449, "https://www.bestbuy.com/product/apple-11-inch-ipad-a16-chip-with-wi-fi-128gb-silver/JJGCQG39VG", "routine", "128GB Wi-Fi, $20 above Amazon and Walmart."),

  offer("paperwhite-amazon", "paperwhite", "Kindle Paperwhite (2024)", "Amazon", "Tablets", 129.99, 200, "https://www.amazon.com/dp/B0CFPHV9ZN", "low", "With ads."),
  offer("paperwhite-bestbuy", "paperwhite", "Kindle Paperwhite (2024)", "Best Buy", "Tablets", 129.99, 200, "https://www.bestbuy.com/product/amazon-kindle-paperwhite-16-gb-2024-black/J39HW6QL86", "low", "With ads."),
  offer("paperwhite-target", "paperwhite", "Kindle Paperwhite (2024)", "Target", "Tablets", 129.99, 200, "https://www.target.com/p/amazon-kindle-paperwhite-2024/-/A-94165655", "low", "With ads."),

  offer("pixel11-amazon", "pixel-11-pro", "Google Pixel 11 Pro", "Amazon", "Phones", 749, 1099, "https://www.amazon.com/dp/B0H832JH4Z", "low", "256GB unlocked."),
  offer("pixel11-google", "pixel-11-pro", "Google Pixel 11 Pro", "Google", "Phones", 749, 1099, "https://store.google.com/config/pixel_11_pro", "low", "256GB. Google’s own store matches."),
  offer("pixel11-bestbuy", "pixel-11-pro", "Google Pixel 11 Pro", "Best Buy", "Phones", 749, 1099, "https://www.bestbuy.com/product/google-pixel-11-pro-256gb-unlocked-obsidian/J39TC8239J/sku/6684520", "low", "256GB unlocked."),

  offer("pixel10a-amazon", "pixel-10a", "Google Pixel 10A", "Amazon", "Phones", 499, 599, "https://www.amazon.com/dp/B0GHRHXVN1", "routine", "128GB. A modest cut."),
  offer("pixel10a-bestbuy", "pixel-10a", "Google Pixel 10A", "Best Buy", "Phones", 549, 599, "https://www.bestbuy.com/product/google-pixel-10a-128gb-unlocked-lavender/J39TC8CKZ8", "routine", "128GB, $50 above Amazon."),

  offer("fold-amazon", "fold-8", "Samsung Galaxy Z Fold 8", "Amazon", "Phones", 1499.99, 1900, "https://www.amazon.com/dp/B0H126B3KV", "strong", "256GB unlocked. $400 off, still a luxury price."),
  offer("fold-bestbuy", "fold-8", "Samsung Galaxy Z Fold 8", "Best Buy", "Phones", 1499.99, 1900, "https://www.bestbuy.com/product/samsung-galaxy-z-fold8-256gb-unlocked-graphite/JJGRF3FS98", "strong", "256GB unlocked."),

  offer("watch12-amazon", "watch-12", "Apple Watch Series 12", "Amazon", "Wearables", 299, 399, "https://www.amazon.com/dp/B0HJ9ZXCSD", "strong", "GPS, 42mm."),
  offer("watch12-walmart", "watch-12", "Apple Watch Series 12", "Walmart", "Wearables", 299, 399, "https://www.walmart.com/ip/Apple-Watch-Series-12-GPS-42mm-Dark-Bronze-Aluminum-Case-with-Olive-Sport-Band-S-M/20988714918", "strong", "GPS, 42mm."),
  offer("watch12-bestbuy", "watch-12", "Apple Watch Series 12", "Best Buy", "Wearables", 329, 399, "https://www.bestbuy.com/product/apple-watch-series-12-gps-42mm-aluminum-case-with-sand-sport-band-s-m-light-gold-2026/JJGCQP9FS8/sku/6572730", "routine", "GPS, 42mm, $30 above Amazon and Walmart."),

  offer("watchse-amazon", "watch-se", "Apple Watch SE 3", "Amazon", "Wearables", 179, 249, "https://www.amazon.com/dp/B0HJ9ZNRKT", "strong"),
  offer("watchse-walmart", "watch-se", "Apple Watch SE 3", "Walmart", "Wearables", 179, 249, "https://www.walmart.com/ip/Apple-Watch-SE-Starlight-GPS-S-M-40mm/20939859846", "strong", "40mm GPS."),
  offer("watchse-bestbuy", "watch-se", "Apple Watch SE 3", "Best Buy", "Wearables", 199, 249, "https://www.bestbuy.com/product/apple-watch-se-3-gps-40mm-aluminum-case-with-sand-sport-band-s-m-starlight-2026/JJGCQP36RT", "strong", "40mm GPS, $20 above Amazon and Walmart."),

  offer("oura-bestbuy", "oura-5", "Oura Ring 5", "Best Buy", "Wearables", 299, 399, "https://www.bestbuy.com/product/oura-ring-5-smart-ring-size-before-you-buy-with-or5-sizing-kit-size-13-silver-2026/CT296X7J8J", "strong", "Size kit sold with the ring. Price is before you pick a size."),
  offer("oura-oura", "oura-5", "Oura Ring 5", "Oura", "Wearables", 299.99, 399, "https://ouraring.com/store/rings/oura-ring-5/silver", "strong"),

  offer("garmin-amazon", "forerunner-265s", "Garmin Forerunner 265S", "Amazon", "Wearables", 299.99, 450, "https://www.amazon.com/dp/B0BS1T488Z", "low"),
  offer("garmin-bestbuy", "forerunner-265s", "Garmin Forerunner 265S", "Best Buy", "Wearables", 299.99, 450, "https://www.bestbuy.com/product/garmin-forerunner-265s-gps-smartwatch-42-mm-fiber-reinforced-polymer-black-2023/JXF9YF4J5P", "low"),
  offer("garmin-garmin", "forerunner-265s", "Garmin Forerunner 265S", "Garmin", "Wearables", 299.99, 450, "https://www.garmin.com/en-US/p/886689/pn/010-02810-03", "low", "Garmin.com matches the $299.99 tag."),

  offer("quest-amazon", "quest-3s", "Meta Quest 3S", "Amazon", "Gaming", 297, 349, "https://www.amazon.com/dp/B0F2GYMC8H", "routine", "128GB. A small cut on a current headset."),
  offer("quest-bestbuy", "quest-3s", "Meta Quest 3S", "Best Buy", "Gaming", 297.49, 349, "https://www.bestbuy.com/product/meta-quest-3s-128gb--virtual-reality-vr-headset-includes-golf--tpc-sawgrass-course-and-1800-in-game-credits-white/J3LHRV8HL7", "routine", "128GB, and Best Buy’s listing adds game credit."),

  offer("switch-amazon", "switch-2-bundle", "Nintendo Switch 2 + Mario Kart World", "Amazon", "Gaming", 499, 550, "https://www.amazon.com/dp/B0HGHB3V16", "routine", "About $50 off a new console bundle. Not a steal."),
  offer("switch-walmart", "switch-2-bundle", "Nintendo Switch 2 + Mario Kart World", "Walmart", "Gaming", 499, 550, "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029", "routine"),
  offer("switch-bestbuy", "switch-2-bundle", "Nintendo Switch 2 + Mario Kart World", "Best Buy", "Gaming", 499.99, 550, "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812", "routine"),

  offer("max-amazon", "airpods-max-2", "Apple AirPods Max (2nd gen)", "Amazon", "Audio", 419, 549, "https://www.amazon.com/dp/B0GSS4SGZR", "routine", "This sale price shows up at big events. Useful, not a new low."),
  offer("max-bestbuy", "airpods-max-2", "Apple AirPods Max (2nd gen)", "Best Buy", "Audio", 419, 549, "https://www.bestbuy.com/product/apple-airpods-max-2-usb-c-midnight/JJGCQYH99P", "routine"),

  offer("powerbeats-amazon", "powerbeats-pro-2", "Beats Powerbeats Pro 2", "Amazon", "Audio", 179.95, 249, "https://www.amazon.com/dp/B0DT2344N3", "strong"),
  offer("powerbeats-walmart", "powerbeats-pro-2", "Beats Powerbeats Pro 2", "Walmart", "Audio", 179.95, 249, "https://www.walmart.com/ip/Beats-Powerbeats-Pro-2-High-Performance-Earbuds-Jet-Black/15068260825", "strong"),
  offer("powerbeats-bestbuy", "powerbeats-pro-2", "Beats Powerbeats Pro 2", "Best Buy", "Audio", 179.99, 249, "https://www.bestbuy.com/product/beats-powerbeats-pro-2-true-wireless-active-noise-canceling-earbuds-hyper-purple/JJGCQ3FZWG", "strong"),

  offer("nothing-amazon", "nothing-ear-3a", "Nothing Ear 3A", "Amazon", "Audio", 69, 99, "https://www.amazon.com/dp/B0GZW1BYJF", "strong"),
  offer("nothing-bestbuy", "nothing-ear-3a", "Nothing Ear 3A", "Best Buy", "Audio", 69, 99, "https://www.bestbuy.com/product/nothing-ear-3a-wireless-bluetooth-in-ear-earbuds-white/CZTTGJQH7G/sku/6686088", "strong"),

  offer("buds-amazon", "pixel-buds-2a", "Google Pixel Buds 2a", "Amazon", "Audio", 99, 129, "https://www.amazon.com/dp/B0FGKTDTRB", "strong"),
  offer("buds-google", "pixel-buds-2a", "Google Pixel Buds 2a", "Google", "Audio", 99, 129, "https://store.google.com/product/pixel_buds_2a", "strong"),
  offer("buds-bestbuy", "pixel-buds-2a", "Google Pixel Buds 2a", "Best Buy", "Audio", 99, 129, "https://www.bestbuy.com/product/google-pixel-buds-2a-wireless-earbuds-with-active-noise-cancellation-bluetooth-headphones-hazel/J39TC8J6Z8/sku/6642707", "strong"),

  offer("beats360-amazon", "beats-360", "Beats 360", "Amazon", "Audio", 249, 350, "https://www.amazon.com/dp/B0HBZPBVQJ", "strong"),
  offer("beats360-bestbuy", "beats-360", "Beats 360", "Best Buy", "Audio", 249.99, 350, "https://www.bestbuy.com/product/beats-360-over-the-ear-headphones-with-performance-knit-cushions-cloud/JJGCQPJ5LV/sku/6397389", "strong"),

  offer("liberty-amazon", "liberty-5", "Soundcore Liberty 5 Pro", "Amazon", "Audio", 129.99, 170, "https://www.amazon.com/dp/B0GWLH8Z7D", "strong"),
  offer("liberty-walmart", "liberty-5", "Soundcore Liberty 5 Pro", "Walmart", "Audio", 129.99, 170, "https://www.walmart.com/ip/Anker-soundcore-Liberty-5-Pro-ANKER-Thus-AI-Chip-Whisper-Clear-Calls-Noise-Cancelling-Earbuds-Wireless-ANC-On-6-5H-28H-Playtime-Mins-Charge-4-Hrs-Cha/20247207767", "strong"),
  offer("liberty-bestbuy", "liberty-5", "Soundcore Liberty 5 Pro", "Best Buy", "Audio", 129.99, 170, "https://www.bestbuy.com/product/anker-soundcore-liberty-5-pro-noise-cancelling-earbuds-with-guinness-world-records-certified-call-quality-black/JJ858RP5T6", "strong"),

  offer("jbl-go-amazon", "jbl-go-4", "JBL Go 4", "Amazon", "Audio", 31.95, 50, "https://www.amazon.com/dp/B0CTNWBT1Z", "strong"),
  offer("jbl-go-jbl", "jbl-go-4", "JBL Go 4", "JBL", "Audio", 31.95, 50, "https://www.jbl.com/GO-4.html", "strong", "JBL.com matches Amazon."),

  offer("beam-amazon", "sonos-beam", "Sonos Beam (Gen 2)", "Amazon", "Audio", 339, 499, "https://www.amazon.com/dp/B09GPYL7BJ", "low"),
  offer("beam-sonos", "sonos-beam", "Sonos Beam (Gen 2)", "Sonos", "Audio", 339, 499, "https://www.sonos.com/en-us/shop/beam", "low"),
  offer("beam-bestbuy", "sonos-beam", "Sonos Beam (Gen 2)", "Best Buy", "Audio", 339, 499, "https://www.bestbuy.com/product/sonos-beam-gen-2-5-0-channel-smart-soundbar-with-dolby-atmos-black/J39H373LWC", "low"),

  offer("play-amazon", "sonos-play", "Sonos Play", "Amazon", "Audio", 239, 299, "https://www.amazon.com/dp/B0GJRV3MZC", "strong"),
  offer("play-sonos", "sonos-play", "Sonos Play", "Sonos", "Audio", 239, 299, "https://www.sonos.com/en-us/shop/sonos-play-black", "strong"),
  offer("play-bestbuy", "sonos-play", "Sonos Play", "Best Buy", "Audio", 239, 299, "https://www.bestbuy.com/product/sonos-play-black/J39H37884V", "strong"),

  offer("aw32", "aw3226q", "Alienware 32-inch 4K OLED monitor", "Dell", "Computing", 549.99, 700, "https://www.dell.com/en-us/shop/monitors/apd/alienware-32-4k-oled-gaming-monitor-aw3226q/aw3226q_monitor", "strong"),
  offer("aw27-bestbuy", "aw2726dm", "Alienware AW2726DM QD-OLED monitor", "Best Buy", "Computing", 279.99, 350, "https://www.bestbuy.com/product/alienware-aw2726dm-27-qd-oled-qhd-240hz-0-03ms-freesync-premium-pro-gaming-monitor-with-hdr-hdmi-displayport-black/J3K4L6WZQ6", "strong", "27-inch, 1440p."),
  offer("aw27-dell", "aw2726dm", "Alienware AW2726DM QD-OLED monitor", "Dell", "Computing", 279.99, 350, "https://www.dell.com/en-us/shop/alienware-27-240hz-qd-oled-gaming-monitor-aw2726dm/apd/210-bvrc/monitors-monitor-accessories", "strong", "27-inch, 1440p."),

  offer("link-amazon", "link-2", "Insta360 Link 2", "Amazon", "Cameras", 149.99, 200, "https://www.amazon.com/dp/B0DDTH3HX8", "strong"),
  offer("link-bestbuy", "link-2", "Insta360 Link 2", "Best Buy", "Cameras", 149.99, 200, "https://www.bestbuy.com/site/insta360-link-2-gimbal-ai-powered-4k-webcam-black/6595407.p", "strong"),
  offer("link-bh", "link-2", "Insta360 Link 2", "B&H Photo", "Cameras", 149.99, 200, "https://www.bhphotovideo.com/c/product/1846367-REG/insta360_cinsabnb_link_2_4k_ai.html", "strong"),

  offer("camp-bestbuy", "camp-snap-2", "Camp Snap 2", "Best Buy", "Cameras", 59.99, 70, "https://www.bestbuy.com/product/camp-snap-2-screen-free-point-shoot-digital-camera-green/J3R85PCZ69/sku/6686689", "routine", "Screen-free camera. About $10 off."),
  offer("camp-campsnap", "camp-snap-2", "Camp Snap 2", "Camp Snap", "Cameras", 59.99, 70, "https://www.campsnapphoto.com/products/camp-snap-2", "routine"),

  offer("dualsense-amazon", "dualsense", "Sony DualSense controller", "Amazon", "Gaming", 54, 75, "https://www.amazon.com/dp/B0FY6Y9WZT", "strong"),
  offer("dualsense-bestbuy", "dualsense", "Sony DualSense controller", "Best Buy", "Gaming", 54.99, 75, "https://www.bestbuy.com/product/sony-playstation-5-dualsense-wireless-controller-midnight-black/JXHQ37T9XC", "strong"),
  offer("dualsense-target", "dualsense", "Sony DualSense controller", "Target", "Gaming", 54.99, 75, "https://www.target.com/p/dualsense-wireless-controller-for-playstation-5/-/A-83377785", "strong"),

  offer("bond", "game-007", "007 First Light", "PlayStation Store", "Gaming", 34.99, 70, "https://store.playstation.com/en-us/product/EP3969-PPSA11386_00-007FIRSTLIGHT000", "strong", "Half off a new game. A normal holiday cut, and only this store in the check."),
  offer("ghost-bestbuy", "ghost-yotei", "Ghost of Yōtei", "Best Buy", "Gaming", 34.99, 70, "https://www.bestbuy.com/product/ghost-of-yotei-playstation-5/JXHQ3CX8FC/sku/6632282", "strong"),
  offer("ghost-playstation", "ghost-yotei", "Ghost of Yōtei", "PlayStation Store", "Gaming", 34.99, 70, "https://direct.playstation.com/en-us/buy-games/ghost-of-yotei-ps5", "strong"),
  offer("ghost-gamestop", "ghost-yotei", "Ghost of Yōtei", "GameStop", "Gaming", 34.99, 70, "https://www.gamestop.com/video-games/playstation-5/products/ghost-of-yotei---playstation-5/432107.html", "strong"),

  offer("saros-amazon", "saros", "Saros", "Amazon", "Gaming", 39.99, 70, "https://www.amazon.com/dp/B0G5RRPGFF", "strong"),
  offer("saros-bestbuy", "saros", "Saros", "Best Buy", "Gaming", 39.99, 70, "https://www.bestbuy.com/product/saros-standard-edition-playstation-5/JXHQ37TSQX/sku/6667386", "strong"),
  offer("saros-playstation", "saros", "Saros", "PlayStation Store", "Gaming", 39.89, 70, "https://store.playstation.com/en-us/product/UP9000-PPSA07632_00-SAROS00000000000", "strong"),

  offer("dk-amazon", "dk-bananza", "Donkey Kong Bananza", "Amazon", "Gaming", 49.99, 70, "https://www.amazon.com/dp/B0F66KLYVH", "strong", "Physical Switch 2 copy."),
  offer("dk-bestbuy", "dk-bananza", "Donkey Kong Bananza", "Best Buy", "Gaming", 49.99, 70, "https://www.bestbuy.com/product/donkey-kong-bananza-nintendo-switch-2/J7GSL5JFFJ/sku/6414108", "strong", "Physical copy."),
  offer("dk-target", "dk-bananza", "Donkey Kong Bananza", "Target", "Gaming", 49.99, 70, "https://www.target.com/p/donkey-kong-bananza-nintendo-switch-2/-/A-94694203", "strong", "Physical copy."),

  offer("control-amazon", "control-resonant", "Control Resonant", "Amazon", "Gaming", 49.99, 70, "https://www.amazon.com/dp/B0H3WQP7C6", "strong"),
  offer("control-bestbuy", "control-resonant", "Control Resonant", "Best Buy", "Gaming", 49.99, 70, "https://www.bestbuy.com/product/control-resonant-playstation-5/J3GWGV58YZ/sku/6681030", "strong"),
  offer("control-playstation", "control-resonant", "Control Resonant", "PlayStation Store", "Gaming", 47.99, 70, "https://store.playstation.com/en-us/product/EP5291-PPSA34547_00-0210080241603648", "strong", "A couple of dollars under Amazon and Best Buy."),

  offer("mouse-amazon", "superstrike", "Logitech G Pro X2 Superstrike", "Amazon", "Gaming", 149.99, 180, "https://www.amazon.com/dp/B0G12HGHGM", "routine", "Seventeen percent off. A light sale."),
  offer("mouse-bestbuy", "superstrike", "Logitech G Pro X2 Superstrike", "Best Buy", "Gaming", 149.99, 180, "https://www.bestbuy.com/product/logitech-pro-x2-superstrike-lightspeed-lightweight-wireless-gaming-mouse-with-customizable-click-haptics-for-pc-mac-laptop-wireless-white/J7H7ZYL6CY/sku/6667851", "routine"),

  offer("scape-amazon", "fractal-scape", "Fractal Scape headset", "Amazon", "Gaming", 159.99, 200, "https://www.amazon.com/dp/B0D5HK6JRS", "strong"),
  offer("scape-bh", "fractal-scape", "Fractal Scape headset", "B&H Photo", "Gaming", 159.99, 200, "https://www.bhphotovideo.com/c/product/1901247-REG/fractal_design_fd_hs_sca1_01_scape_dark_wireless_rgb.html", "strong"),

  offer("hail-mary", "lego-hail", "LEGO Project Hail Mary", "Amazon", "Toys", 69.99, 100, "https://www.amazon.com/dp/B0FMYY67LH", "strong", "Only Amazon in this check."),
  offer("lego-n1", "lego-n1", "LEGO Mandalorian N-1 Starfighter", "Amazon", "Toys", 41.99, 60, "https://www.amazon.com/dp/B09Q9848S5", "strong"),
  offer("lego-bonsai", "lego-bonsai", "LEGO Botanicals Mini Bonsai", "Amazon", "Toys", 44.99, 65, "https://www.amazon.com/dp/B0DRW8G3WK", "strong"),
  offer("catan", "catan-6", "Catan (6th edition)", "Amazon", "Toys", 24.99, 55, "https://www.amazon.com/dp/B0DYK1ZH2D", "strong", "Only Amazon in this check, so the usual price is the guide’s struck-through tag."),
  offer("azul", "azul", "Azul", "Amazon", "Toys", 22.49, 40, "https://www.amazon.com/dp/B077MZ2MPW", "strong"),
  offer("magna", "magna-tile", "Magna-Tile Classic 32-piece set", "Amazon", "Toys", 34.99, 50, "https://www.amazon.com/dp/B000CBSNKQ", "strong"),
  offer("yoto-amazon", "yoto-mini", "Yoto Mini (2024)", "Amazon", "Toys", 59.99, 80, "https://www.amazon.com/dp/B0D541M5C6", "strong"),
  offer("yoto-yoto", "yoto-mini", "Yoto Mini (2024)", "Yoto", "Toys", 59.99, 80, "https://us.yotoplay.com/yoto-mini", "strong"),
  offer("nex-amazon", "nex", "Nex Playground", "Amazon", "Toys", 209, 299, "https://www.amazon.com/dp/B0D2JGYX3F", "strong", "The guide calls this the lowest price it has seen in 2026."),
  offer("nex-walmart", "nex", "Nex Playground", "Walmart", "Toys", 209, 299, "https://www.walmart.com/ip/Nex-Playground-Game-System/9402952208", "strong"),
  offer("nex-bestbuy", "nex", "Nex Playground", "Best Buy", "Toys", 209, 299, "https://www.bestbuy.com/product/playground-the-active-play-system-for-kids-families-indoor-physical-play-meets-interactive-family-fun/J3Q5RY2VVT", "strong"),

  offer("charger-amazon", "anker-100w", "Anker 100W universal charger", "Amazon", "Power", 59.99, 80, "https://www.amazon.com/dp/B0GS5M96KD", "strong"),
  offer("charger-anker", "anker-100w", "Anker 100W universal charger", "Anker", "Power", 59.99, 80, "https://www.anker.com/products/a140a-100w-4-in-1-global-travel-charger", "strong"),
  offer("bank-amazon", "anker-bank", "Anker 25,000mAh laptop power bank", "Amazon", "Power", 91.19, 120, "https://www.amazon.com/dp/B0DCBB2YTR", "strong"),
  offer("bank-bestbuy", "anker-bank", "Anker 25,000mAh laptop power bank", "Best Buy", "Power", 91.19, 120, "https://www.bestbuy.com/product/anker-laptop-power-bank-25k-165w-built-in-and-retractable-cables-black/JJ858RXPXJ", "strong"),
  offer("bank-anker", "anker-bank", "Anker 25,000mAh laptop power bank", "Anker", "Power", 91.19, 120, "https://www.anker.com/products/a1695-anker-power-bank-25000mah-165w", "strong"),

  offer("tapo", "tapo-plug", "TP-Link Tapo Matter smart plug mini", "Amazon", "Smart home", 7.99, 20, "https://www.amazon.com/dp/B0BNWGZ545", "low", "One plug. The two-pack in the same guide is $14.99, a different offer."),

  offer("lamp-amazon", "govee-lamp", "Govee Table Lamp 2", "Amazon", "Smart home", 53.99, 80, "https://www.amazon.com/dp/B0D41XL87F", "strong"),
  offer("lamp-govee", "govee-lamp", "Govee Table Lamp 2", "Govee", "Smart home", 53.99, 80, "https://us.govee.com/products/led-table-lamp-2", "strong"),
  offer("lights-amazon", "govee-outdoor", "Govee Permanent Outdoor Lights 2", "Amazon", "Smart home", 125.99, 180, "https://www.amazon.com/dp/B0D14W3213", "strong", "50-foot."),
  offer("lights-govee", "govee-outdoor", "Govee Permanent Outdoor Lights 2", "Govee", "Smart home", 125.99, 180, "https://us.govee.com/products/govee-permanent-outdoor-lights-2?variant=45351530823865", "strong", "50-foot."),

  offer("hue-amazon", "hue-festavia", "Philips Hue Festavia string lights", "Amazon", "Smart home", 185.23, 260, "https://www.amazon.com/dp/B0CGYJDTN7", "strong", "65-foot, about $10 under Hue’s own shop."),
  offer("hue-hue", "hue-festavia", "Philips Hue Festavia string lights", "Philips Hue", "Smart home", 194.99, 260, "https://www.philips-hue.com/en-us/p/hue-white-and-color-ambiance-festavia-string-lights-250-leds/046677585303", "strong", "65-foot."),

  offer("ecobee-amazon", "ecobee", "Ecobee Smart Thermostat Premium", "Amazon", "Smart home", 209.99, 250, "https://www.amazon.com/dp/B09XXS48P8", "routine", "Sixteen percent off. A modest thermostat sale."),
  offer("ecobee-bestbuy", "ecobee", "Ecobee Smart Thermostat Premium", "Best Buy", "Smart home", 209.99, 250, "https://www.bestbuy.com/product/ecobee-premium-smart-programmable-touch-screen-thermostat-with-siri-alexa-apple-homekit-and-google-assistant-black/JXC53VG8P8", "routine"),

  offer("reolink-amazon", "reolink-doorbell", "Reolink Video Doorbell PoE", "Amazon", "Smart home", 95.99, 120, "https://www.amazon.com/dp/B0B7S1HMPC", "strong"),
  offer("reolink-reolink", "reolink-doorbell", "Reolink Video Doorbell PoE", "Reolink", "Smart home", 95.99, 120, "https://reolink.com/us/product/reolink-video-doorbell-poe", "strong"),

  offer("airfly-amazon", "airfly-se", "Twelve South AirFly SE", "Amazon", "Audio", 25.99, 35, "https://www.amazon.com/dp/B0BQZBMXD4", "strong"),
  offer("airfly-twelve", "airfly-se", "Twelve South AirFly SE", "Twelve South", "Audio", 25.99, 35, "https://www.twelvesouth.com/products/airfly", "strong"),

  offer("frame-alexa-amazon", "alexa-frame", "Amazon Alexa Photo Frame", "Amazon", "Smart home", 114.99, 200, "https://www.amazon.com/dp/B0G7LPJC7G", "low", "Black finish."),
  offer("frame-alexa-bestbuy", "alexa-frame", "Amazon Alexa Photo Frame", "Best Buy", "Smart home", 114.99, 200, "https://www.bestbuy.com/product/amazon-alexa-photo-frame-all-new-gift-it-with-a-personal-voice-note-smart-curation-10-display-designed-for-alexa-black/J39TLSSFWW/sku/6692362", "low", "Black finish. Walnut was listed higher, so it is not this row."),

  offer("aqara", "aqara-u400", "Aqara Smart Lock U400", "Amazon", "Smart home", 199.99, 270, "https://www.amazon.com/dp/B0FRS6T6HL", "strong", "Black. Only Amazon in this check."),
  offer("eve", "eve-energy", "Eve Energy smart plug (Matter)", "Amazon", "Smart home", 28.95, 40, "https://www.amazon.com/dp/B0BZBGD87V", "strong"),

  offer("birdfy-amazon", "birdfy", "Birdfy Feeder Metal 2 4K", "Amazon", "Outdoor", 199.99, 280, "https://www.amazon.com/dp/B0GSR463MG", "strong"),
  offer("birdfy-birdfy", "birdfy", "Birdfy Feeder Metal 2 4K", "Birdfy", "Outdoor", 199.99, 280, "https://www.birdfy.com/products/birdfy-feeder-metal-4k", "strong", "Birdfy.com matches Amazon."),
  offer("birdbuddy", "birdbuddy", "Birdbuddy Pro (solar)", "Amazon", "Outdoor", 149.99, 299, "https://www.amazon.com/dp/B0DHY6B9GY", "strong", "Only Amazon in this check."),

  offer("hoto-amazon", "hoto", "Hoto electric screwdriver kit", "Amazon", "Home", 28.48, 50, "https://www.amazon.com/dp/B0BLMQ8BXB", "strong"),
  offer("hoto-walmart", "hoto", "Hoto electric screwdriver kit", "Walmart", "Home", 28.48, 50, "https://www.walmart.com/ip/HOTO-Electric-Screwdriver-Kit-25-Piece-Upgraded-Bit-Set-3-6V-Cordless-Screwdriver-Rechargeable/14102211010", "strong"),

  offer("fanttik-amazon", "fanttik-x9", "Fanttik X9 Pro tire inflator", "Amazon", "Outdoor", 39.99, 80, "https://www.amazon.com/dp/B0CJDZVDJN", "strong"),
  offer("fanttik-fanttik", "fanttik-x9", "Fanttik X9 Pro tire inflator", "Fanttik", "Outdoor", 39.99, 80, "https://fanttik.com/products/fanttik-x9-pro-portable-tire-inflator", "strong", "Code BFX9PRO on Fanttik’s shop. Amazon lists the same price."),

  offer("switchbot-amazon", "switchbot-bot", "SwitchBot Bot", "Amazon", "Smart home", 23.99, 34, "https://www.amazon.com/dp/B0GQPWD5BT", "strong"),
  offer("switchbot-switchbot", "switchbot-bot", "SwitchBot Bot", "SwitchBot", "Smart home", 23.8, 34, "https://www.switch-bot.com/products/switchbot-bot-rechargeable", "strong", "Code BFCMX30. A few cents under Amazon."),

  offer("wuben-amazon", "wuben-g5", "Wuben G5 flashlight", "Amazon", "Outdoor", 18.39, 30, "https://www.amazon.com/dp/B0DT6SS412", "strong", "A small brand, but Wuben’s own shop matches this price."),
  offer("wuben-walmart", "wuben-g5", "Wuben G5 flashlight", "Walmart", "Outdoor", 19.99, 30, "https://www.walmart.com/ip/WUBEN-G5-Rechargeable-EDC-Flashlight-Powerful-RGB-Flashights-400-Lumens-Portable-Flat-Mini-Flashlights-IP68-Waterproof-Multi-Mode-Magnetic-Small-Keyc/18067669852", "strong"),
  offer("wuben-wuben", "wuben-g5", "Wuben G5 flashlight", "Wuben", "Outdoor", 18.39, 30, "https://www.wubenlight.com/products/wuben-g5-400-lumens-edc-compact-flashlight", "strong"),

  offer("p9", "p9-card", "Samsung P9 microSD Express", "Amazon", "Gaming", 44.99, 80, "https://www.amazon.com/dp/B0FT99KCV8", "strong", "256GB, for a Switch 2. Only Amazon in this check."),

  offer("octo-amazon", "octobuddy", "Octobuddy Classic", "Amazon", "Phones", 10.49, 15, "https://www.amazon.com/dp/B09KX1LKGR", "routine", "A real $4.51 cut, matched in three shops. Not much money."),
  offer("octo-walmart", "octobuddy", "Octobuddy Classic", "Walmart", "Phones", 10.49, 15, "https://www.walmart.com/ip/Octobuddy-Silicone-Suction-Adhesive-Mount-Phone-Case-Chalk-Pink-for-iPhone-and-Android/2708158925", "routine"),
  offer("octo-octo", "octobuddy", "Octobuddy Classic", "Octobuddy", "Phones", 10.49, 15, "https://octobuddyofficial.com/products/octobuddy-suction-case-regular", "routine"),

  offer("cmf-black", "cmf-buds", "CMF Buds 2A", "Amazon", "Audio", 17.89, 49, "https://www.amazon.com/dp/B0F2M65H3S", "verify", "Steep percent, and only Amazon. CMF is Nothing’s cheaper line. Confirm the listing is the real buds."),
  offer("cmf-gray", "cmf-buds", "CMF Buds 2A", "Amazon", "Audio", 19.99, 49, "https://www.amazon.com/dp/B0F2LT3Y45", "verify", "Light gray is a couple of dollars more than black, still only at Amazon."),

  offer("xteink-amazon", "xteink", "Xteink X4 pocket e-reader", "Amazon", "Tablets", 54.87, 109, "https://www.amazon.com/dp/B0H8SZ945Y", "verify", "Xteink’s own shop lists $59, not $54.87."),
  offer("xteink-xteink", "xteink", "Xteink X4 pocket e-reader", "Xteink", "Tablets", 59, 109, "https://www.xteink.com/products/xteink-x4-classic-pocket-ereader?variant=67434958848241", "strong", "The maker’s price. Still a large cut, and higher than Amazon."),

  offer("glocusent-amazon", "glocusent", "Glocusent bookmark reading light", "Amazon", "Home", 10.49, 34, "https://www.amazon.com/dp/B09PR1BTM7", "verify", "Glocusent’s own shop lists $20.33, so this $10.49 tag does not match the maker."),
  offer("glocusent-walmart", "glocusent", "Glocusent bookmark reading light", "Walmart", "Home", 10.49, 34, "https://www.walmart.com/ip/Glocusent-USB-Rechargeable-Book-Light-Reading-Bed-Portable-Clip-on-LED-Light-3-Amber-Colors-5-Brightness-Dimmable-Compact-Long-Lasting-Perfect-Gift-L/1924238706", "verify", "Same $10.49 as Amazon. The maker lists $20.33."),
  offer("glocusent-maker", "glocusent", "Glocusent bookmark reading light", "Glocusent", "Home", 20.33, 34, "https://glocusent.com/products/glocusent-bookmark-style-best-reading-light", "strong", "Maker’s own price. The deeper Amazon tag is the one to double-check."),

  offer("hulu", "hulu-disney", "Disney Plus and Hulu bundle", "Hulu", "Streaming", 4.99, 13, "https://www.hulu.com/start", "intro", "Ad-supported monthly intro, not a one-time purchase. The ad-free bundle in the same guide is $14.99."),
  offer("peacock", "peacock-select", "Peacock Select", "Peacock", "Streaming", 2.99, 9, "https://www.peacocktv.com/offer/blackfriday", "intro", "Monthly intro rate. Premium and the annual plan are different prices."),
];
