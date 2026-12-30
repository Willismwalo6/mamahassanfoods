// EDIT ME. WhatsApp: digits only, e.g. "2547XXXXXXXX". p = price in KSh, a = available.
const CONFIG={whatsapp:"",phone:"",delivery:true};
const MENU=[
 {
  "n": "Bhajia",
  "c": "Signature Bites",
  "i": "f23",
  "d": "Spiced potato slices, golden and crisp.",
  "p": 100,
  "a": true
 },
 {
  "n": "Masala Fries",
  "c": "Signature Bites",
  "i": "f1",
  "d": "Chips tossed in a tangy masala sauce.",
  "p": null,
  "a": true
 },
 {
  "n": "Bhajia & Chicken Mix",
  "c": "Signature Bites",
  "i": "f24",
  "d": "Bhajia with saucy spiced chicken.",
  "p": null,
  "a": true
 },
 {
  "n": "Beef Samosas",
  "c": "Swahili Snacks",
  "i": "f11",
  "d": "Thin, crisp pastry with seasoned filling.",
  "p": 20,
  "a": true
 },
 {
  "n": "Samosas with Dips",
  "c": "Swahili Snacks",
  "i": "f8",
  "d": "Served with green chutney and ukwaju.",
  "p": null,
  "a": true
 },
 {
  "n": "Spring Rolls & Samosas",
  "c": "Swahili Snacks",
  "i": "f9",
  "d": "A sharing tray of crisp favourites.",
  "p": null,
  "a": true
 },
 {
  "n": "Pilau",
  "c": "Main Meals",
  "i": "f20",
  "d": "Fragrant spiced rice with beef and kachumbari.",
  "p": 100,
  "a": true
 },
 {
  "n": "Biryani",
  "c": "Main Meals",
  "i": "f21",
  "d": "Saffron-tinted rice, tender meat, fresh sides.",
  "p": null,
  "a": true
 },
 {
  "n": "Rice Platter",
  "c": "Main Meals",
  "i": "f18",
  "d": "A generous platter to share.",
  "p": null,
  "a": true
 },
 {
  "n": "Seekh Kebabs",
  "c": "Cutlets and Kebabs",
  "i": "f13",
  "d": "Minced meat kebabs, herbed and grilled.",
  "p": 30,
  "a": true
 },
 {
  "n": "Grilled Skewers",
  "c": "Cutlets and Kebabs",
  "i": "f2",
  "d": "Charred, well-spiced mishkaki.",
  "p": null,
  "a": true
 },
 {
  "n": "Mango Juice",
  "c": "Fresh Juices",
  "i": "f5",
  "d": "Thick, sweet and freshly blended.",
  "p": null,
  "a": true
 },
 {
  "n": "Berry Smoothie",
  "c": "Fresh Juices",
  "i": "f6",
  "d": "Cold, bright and fruity.",
  "p": null,
  "a": true
 },
 {
  "n": "Fresh Juice 300ml",
  "c": "Fresh Juices",
  "i": "f7",
  "d": "Ask for today's fruit.",
  "p": 50,
  "a": true
 },
 {
  "n": "Pilau Special",
  "c": "Main Meals",
  "i": "",
  "d": "",
  "p": 250,
  "a": true
 },
 {
  "n": "Coconut Fish with Chips or Rice (Half)",
  "c": "Main Meals",
  "i": "",
  "d": "",
  "p": 300,
  "a": true
 },
 {
  "n": "Coconut Fish with Chips or Rice (Full)",
  "c": "Main Meals",
  "i": "",
  "d": "",
  "p": 450,
  "a": true
 },
 {
  "n": "Chips",
  "c": "Signature Bites",
  "i": "",
  "d": "",
  "p": 100,
  "a": true
 },
 {
  "n": "Chips Mayai",
  "c": "Signature Bites",
  "i": "",
  "d": "",
  "p": 150,
  "a": true
 },
 {
  "n": "Chips Fingerlings",
  "c": "Signature Bites",
  "i": "",
  "d": "",
  "p": 300,
  "a": true
 },
 {
  "n": "Samosa Ndengu",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 10,
  "a": true
 },
 {
  "n": "Smokies",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 40,
  "a": true
 },
 {
  "n": "Sausage",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 50,
  "a": true
 },
 {
  "n": "Mahamri",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 10,
  "a": true
 },
 {
  "n": "Kitumbua",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 25,
  "a": true
 },
 {
  "n": "Kashata",
  "c": "Swahili Snacks",
  "i": "",
  "d": "",
  "p": 10,
  "a": true
 },
 {
  "n": "Fresh Juice 500ml",
  "c": "Fresh Juices",
  "i": "",
  "d": "",
  "p": 70,
  "a": true
 },
 {
  "n": "Bottle Juice",
  "c": "Fresh Juices",
  "i": "",
  "d": "",
  "p": 50,
  "a": true
 },
 {
  "n": "5 Litre Juice",
  "c": "Fresh Juices",
  "i": "",
  "d": "",
  "p": 750,
  "a": true
 },
 {
  "n": "Coffee",
  "c": "Drinks",
  "i": "",
  "d": "",
  "p": 100,
  "a": true
 },
 {
  "n": "Tea",
  "c": "Drinks",
  "i": "",
  "d": "",
  "p": 50,
  "a": true
 },
 {
  "n": "Water 1 Litre",
  "c": "Drinks",
  "i": "",
  "d": "",
  "p": 30,
  "a": true
 }
];
