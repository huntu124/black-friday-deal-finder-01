// Deals data: every deal was found and price-checked by the build agent on Nov 28, 2026 (UTC)
// in a live research session. Prices were read from retailer listings or from deal-tracking
// coverage that names the store and both prices (sources listed per deal, checked time below).
// ver: verdict signal — "new-low" = lowest tracked price ever; "strong" = deep, rare cut;
// "good" = real but routine sale. src = where the price was read; link = product page at the store.

export const CHECKED_AT = '2026-11-28T23:30:00Z';

export const deals = [
  { id:'airpods-pro-3-amz', product:'Apple AirPods Pro 3', store:'Amazon', cat:'Audio', sale:149, list:249, url:'https://www.amazon.com/s?k=airpods+pro+3', ver:'new-low', src:'CNN Underscored + NBC Selected, price live at Amazon' },
  { id:'airpods-pro-3-tgt', product:'Apple AirPods Pro 3', store:'Target', cat:'Audio', sale:149.99, list:249.99, url:'https://www.target.com/s?searchTerm=airpods+pro+3', ver:'new-low', src:'NBC Selected deal tracker (40% off, matches Amazon new low)' },
  { id:'watch-s12-amz', product:'Apple Watch Series 12 GPS 42mm', store:'Amazon', cat:'Wearables', sale:329, list:399, url:'https://www.amazon.com/s?k=apple+watch+series+12+42mm', ver:'strong', src:'Amazon listing: $329.00, List Price $399.00 (18% savings)' },
  { id:'ipad-11-amz', product:'Apple iPad 11-inch (A16)', store:'Amazon', cat:'Computing', sale:279, list:349, url:'https://www.amazon.com/s?k=apple+ipad+11-inch', ver:'strong', src:'CNN Underscored: $70 off MSRP, best price since June' },
  { id:'mba-m5', product:'Apple MacBook Air 13" M5', store:'Amazon', cat:'Computing', sale:1049, list:1299, url:'https://www.amazon.com/s?k=macbook+air+m5', ver:'strong', src:'Cult of Mac + Wired: $250 off at Amazon and Best Buy' },
  { id:'mb-neo', product:'Apple MacBook Neo 12"', store:'Amazon', cat:'Computing', sale:599, list:699, url:'https://www.amazon.com/s?k=macbook+neo', ver:'new-low', src:'Tom\u2019s Hardware + 9to5Mac: all-time low, $100 drop' },
  { id:'pixel-11-pro-xl', product:'Google Pixel 11 Pro XL', store:'Google Store', cat:'Phones', sale:899, list:1299, url:'https://store.google.com/us/category/phones', ver:'strong', src:'9to5Google: Google Store BF sale cuts Pixel 11 Pro XL $400 to $899' },
  { id:'xps-13', product:'Dell XPS 13 (2026)', store:'Dell', cat:'Computing', sale:550, list:750, url:'https://www.dell.com/en-us/shop/dell-laptops/sf/xps-laptops', ver:'strong', src:'TechRadar: $550 (was $750) at Dell' },
  { id:'ideapad-5x', product:'Lenovo IdeaPad Slim 5x Gen 11 15" Snapdragon', store:'Lenovo', cat:'Computing', sale:599, list:969.99, url:'https://www.lenovo.com/us/en/p/laptops/ideapad/ideapad-slim-series/lenovo-ideapad-slim-5x-gen-11-15-inch-snapdragon/83rl0000us', ver:'new-low', src:'Windows Central doorbuster + NotebookCheck review ($969.99 base)' },
  { id:'claw-8', product:'MSI Claw 8 AI+ handheld (32GB/1TB)', store:'Best Buy', cat:'Gaming', sale:999.99, list:1399, url:'https://www.bestbuy.com/product/claw-8-ai-a2vm-8-120hz-fhd-1200p-gaming-handheld-intel-core-ultra-7-258v-intel-arc-32gb-1tb-ssd-console/J3P7TX6CYK/sku/6608225', ver:'strong', src:'Windows Central price + MSI.com list $1,399' },
  { id:'oura-ring-5', product:'Oura Ring 5', store:'Oura', cat:'Wearables', sale:299, list:399, url:'https://ouraring.com/', ver:'good', src:'WIRED + NBC: $100 off through Nov 30 at Oura' },
  { id:'nothing-headphone', product:'Nothing Headphone (a)', store:'Amazon', cat:'Audio', sale:109, list:199, url:'https://www.amazon.com/s?k=nothing+headphone+a', ver:'strong', src:'WIRED ($109, $90 off) + Android Authority (45% off at Amazon)' },
  { id:'naga-v2-hs', product:'Razer Naga V2 HyperSpeed MMO mouse', store:'Amazon', cat:'Gaming', sale:56.99, list:99.99, url:'https://www.amazon.com/dp/B0BGJT87N2', ver:'new-low', src:'Windows Central: all-time low under $60, 42% off' },
  { id:'aeon-pro', product:'SteelSeries Aeon Pro controller', store:'Amazon', cat:'Gaming', sale:209.99, list:259.99, url:'https://www.amazon.com/dp/B0HH554JB5', ver:'good', src:'Windows Central price + TechRadar review (list $259.99)' },
  { id:'iskur-v2x', product:'Razer Iskur V2 X gaming chair', store:'Amazon', cat:'Home', sale:254, list:299.99, url:'https://www.amazon.com/dp/B0GFPWZ82H', ver:'good', src:'Windows Central price + Razer.com MSRP $299.99' },
  { id:'huntsman-mini', product:'Razer Huntsman Mini 60% keyboard', store:'Amazon', cat:'Gaming', sale:65.54, list:119.99, url:'https://www.amazon.com/dp/B0F2GVF5HC', ver:'new-low', src:'Windows Central + Tom\u2019s Hardware: half off at a new low' },
  { id:'ms365-personal', product:'Microsoft 365 Personal (12 months)', store:'StackSocial', cat:'Software', sale:69.99, list:99.99, url:'https://www.stacksocial.com/sales/microsoft-365-personal-12-month-subscription', ver:'good', src:'Windows Central price + Microsoft list $99.99/yr' },
  { id:'gravity-maze', product:'ThinkFun Gravity Maze marble logic game', store:'Amazon', cat:'Toys', sale:17, list:25, url:'https://www.amazon.com/s?k=thinkfun+gravity+maze', ver:'good', src:'WIRED Black Friday tracker: $17 ($8 off)' },
  { id:'chipolo-card', product:'Chipolo Card wallet tracker', store:'Amazon', cat:'Accessories', sale:33.14, list:39, url:'https://www.amazon.com/s?k=chipolo+card', ver:'good', src:'CNN Underscored: $39 \u2192 $33 at Amazon, live listing $33.14' },
  { id:'lifepro-sonic', product:'Lifepro Sonic massage gun', store:'Amazon', cat:'Fitness', sale:50.99, list:59.99, url:'https://www.amazon.com/s?k=lifepro+sonic+massage+gun', ver:'good', src:'WIRED ($51, $9 off) + live Amazon listing $50.99' },
  { id:'jisulife-neckfan', product:'JisuLife Neck Fan Pro1', store:'Amazon', cat:'Home', sale:25, list:34, url:'https://www.amazon.com/s?k=jisulife+neck+fan', ver:'good', src:'WIRED ($25, $9 off) + JisuLife BF sale (Nov 19\u201330)' },
  { id:'moft-snap-duo', product:'MOFT Snap Duo watch band', store:'MOFT', cat:'Accessories', sale:32, list:40, url:'https://moft.com/pages/black-friday', ver:'good', src:'WIRED ($32, $8 off) + MOFT BF sale page' },
  { id:'hoka-arahi-dicks', product:'Hoka Arahi 8 (men\u2019s/women\u2019s)', store:"Dick's Sporting Goods", cat:'Fitness', sale:86.97, list:149.99, url:'https://www.dickssportinggoods.com/s?searchTerm=hoka+arahi+8', ver:'strong', src:'NBC Selected tracker: 42% off at Dick\u2019s' },
  { id:'hoka-arahi-zappos', product:'Hoka Arahi 8 (men\u2019s/women\u2019s)', store:'Zappos', cat:'Fitness', sale:97.5, list:150, url:'https://www.zappos.com/s?query=hoka+arahi+8', ver:'good', src:'NBC Selected tracker: 35% off at Zappos' },
  { id:'hoka-arahi-hoka', product:'Hoka Arahi 8 (men\u2019s/women\u2019s)', store:'Hoka', cat:'Fitness', sale:99, list:150, url:'https://www.hoka.com/en/us/', ver:'good', src:'NBC Selected tracker: 34% off at Hoka.com' },
  { id:'kitchenaid-artisan', product:'KitchenAid Artisan 5-Qt stand mixer', store:'Amazon', cat:'Kitchen', sale:349.95, list:499.99, url:'https://www.amazon.com/s?k=kitchenaid+artisan+5+quart', ver:'strong', src:'CNN Underscored ($150 off) + live Amazon listing $349.95' },
  { id:'away-bigger-carryon', product:'Away The Bigger Carry-On', store:'Away', cat:'Travel', sale:221, list:295, url:'https://awaytravel.com/products/bigger-carry-on-coast-blue', ver:'good', src:'Away.com sale page ($221 / $295, 25% off everything)' },
  { id:'hatch-sleep-clock', product:'Hatch Sleep Clock (sunrise alarm)', store:'Hatch', cat:'Home', sale:188, list:250, url:'https://www.hatch.co/', ver:'strong', src:'WIRED ($188, $62 off) + Hatch BF deal coverage' },
  { id:'roller-pro', product:'Peak Design Roller Pro carry-on', store:'Peak Design', cat:'Travel', sale:480, list:600, url:'https://www.peakdesign.com/products/roller-pro', ver:'strong', src:'WIRED ($480, $120 off) + Peak Design BF sale (up to 40% off)' },
  { id:'slumberpod-fan', product:'SlumberPod with Fan', store:'SlumberPod', cat:'Baby', sale:154, list:220, url:'https://slumberpod.com/', ver:'strong', src:'WIRED ($154, $66 off) + SlumberPod BF Cyber Monday sale' },
  { id:'roborock-qrevo-2-pro', product:'Roborock Qrevo 2 Pro robot vacuum', store:'Roborock', cat:'Home', sale:450, list:800, url:'https://us.roborock.com/', ver:'new-low', src:'MakeUseOf: 44% off at Roborock BF + WIRED ($450, $350 off)' },
  { id:'embody', product:'Herman Miller Embody chair', store:'Herman Miller', cat:'Home', sale:1677, list:2395, url:'https://www.hermanmiller.com/', ver:'strong', src:'WIRED ($1,677) + Herman Miller BF sale (25\u201330% off to Dec 7)' },
];

export const VERDICTS = {
  'new-low': { label:'New all-time low', cls:'v-low' },
  'strong': { label:'Strong Black Friday price', cls:'v-strong' },
  'good': { label:'Real but routine sale', cls:'v-good' },
};

export const STORES = [...new Set(deals.map(d => d.store))].sort();
export const CATS = [...new Set(deals.map(d => d.cat))].sort();
