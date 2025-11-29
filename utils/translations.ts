export const TRANSLATIONS: any = {
  bn: {
    app_title: "কৃষি বন্ধু ২.০", sub_title: "কৃষকের হাসি", net_profit: "মোট লাভ", net_loss: "বর্তমান ক্ষতি",
    income: "আয়", expense: "ব্যয়", weather: "আবহাওয়া", temp: "তাপমাত্রা", humidity: "আর্দ্রতা", rain: "বৃষ্টির সম্ভাবনা",
    location: "অবস্থান", add_transaction: "লেনদেন যোগ করুন", sell_btn: "বিক্রি (Income)", buy_btn: "ক্রয় (Expense)",
    date: "তারিখ", weight_kg: "ওজন (KG)", weight_g: "ওজন (Grams)", cost: "মূল্য (টাকা)", add_income: "আয় যোগ করুন",
    add_expense: "ব্যয় যোগ করুন", daily_overview: "দৈনিক হিসাব", empty: "কোন তথ্য নেই", profile_title: "প্রোফাইল",
    current_profit: "বর্তমান লাভ", target: "লক্ষ্য", earn_more: "আরও", earn_more_suffix: "টাকা আয় করে আনলক করুন",
    badges: "মেডেল তালিকা", seeds: "বীজ", storage: "সংরক্ষণ", care: "সার/ঔষধ", back: "ফিরে যান",
    dashboard: "ড্যাশবোর্ড", next_7_days: "আগামী ৭ দিন",
    badge_diamond: "ডায়মন্ড কিং (প্লাটিনাম)", badge_gold: "সোনার কৃষক (গোল্ড)", badge_silver: "রুপালী কৃষক (সিলভার)",
    badge_bronze: "উদীয়মান (ব্রোঞ্জ)", badge_struggle: "সংগ্রামী", profit_100k: "লাভ ১,০০,০০০ টাকার বেশি",
    profit_50k: "লাভ ৫০,০০০ টাকার বেশি", profit_10k: "লাভ ১০,০০০ টাকার বেশি",
    community: "কমিউনিটি", search_placeholder: "ইউজারনেম লিখুন", search_btn: "খুঁজুন", contact: "যোগাযোগ",
    username: "ইউজারনেম", friend_profit: "বন্ধুর লাভ", friend_badge: "বন্ধুর মেডেল", not_found: "কৃষক খুঁজে পাওয়া যায়নি",
    scanner_title: "ফসল স্ক্যানার", upload_photo: "ছবি আপলোড", take_photo: "ছবি তুলুন", analyzing: "এআই বিশ্লেষণ করছে...",
    result_fresh: "ফসলটি সুস্থ (Fresh)", result_rotten: "রোগ সনাক্ত হয়েছে", advice_title: "পরামর্শ ও করণীয়:",
    chat_title: "সমাধান চ্যাটবক্স", chat_placeholder: "আপনার সমস্যা লিখুন...", chat_welcome: "স্বাগতম! আমি আপনার কৃষি সহকারী।",
    chat_typing: "এআই ভাবছে...",
    smart_alert_title: "স্মার্ট অ্যালার্ট (সতর্কবার্তা)",
    smart_alert_action: "করণীয় দেখুন",
    risk_map_title: "লোকাল রিস্ক ম্যাপ", risk_map_desc: "আপনার এলাকার ঝুঁকির চিত্র",
    risk_high: "উচ্চ", risk_medium: "মাঝারি", risk_low: "কম",
    risk_level: "ঝুঁকি", crop_type: "ফসল", last_update: "সর্বশেষ আপডেট"
  },
  en: {
    app_title: "KrishiBondhu 2.0", sub_title: "Krishoker Hasi", net_profit: "Net Profit", net_loss: "Net Loss",
    income: "Income", expense: "Expense", weather: "Weather", temp: "Temperature", humidity: "Humidity", rain: "Rain Chance",
    location: "Location", add_transaction: "Add Transaction", sell_btn: "Sell (Income)", buy_btn: "Buy (Expense)",
    date: "Date", weight_kg: "Weight (KG)", weight_g: "Weight (Grams)", cost: "Price (Taka)", add_income: "Add Income",
    add_expense: "Add Expense", daily_overview: "Daily Overview", empty: "No transactions yet", profile_title: "Profile",
    current_profit: "Current Profit", target: "Target", earn_more: "Earn", earn_more_suffix: "more to unlock",
    badges: "Hall of Fame", seeds: "Seeds", storage: "Storage", care: "Care", back: "Back",
    dashboard: "Dashboard", next_7_days: "Next 7 Days",
    badge_diamond: "Diamond King (Platinum)", badge_gold: "Shonar Krishok (Gold)", badge_silver: "Rupali Krishok (Silver)",
    badge_bronze: "Udiyoman (Bronze)", badge_struggle: "Struggling", profit_100k: "Profit > 100k",
    profit_50k: "Profit > 50k", profit_10k: "Profit > 10k",
    community: "Community", search_placeholder: "Search username", search_btn: "Search", contact: "Contact",
    username: "Username", friend_profit: "Friend's Profit", friend_badge: "Friend's Badge", not_found: "Farmer not found",
    scanner_title: "Crop Scanner", upload_photo: "Upload Photo", take_photo: "Take Photo", analyzing: "AI Analysis in progress...",
    result_fresh: "Crop is Healthy (Fresh)", result_rotten: "Disease Detected (Rotten)", advice_title: "AI Diagnosis & Plan:",
    chat_title: "Solution Chatbox", chat_placeholder: "Ask your problem...", chat_welcome: "Welcome! I am your Agri-Assistant.",
    chat_typing: "AI is thinking...",
    smart_alert_title: "Smart Alert",
    smart_alert_action: "See Action",
    risk_map_title: "Local Risk-Map", risk_map_desc: "Visualize community risks",
    risk_high: "High", risk_medium: "Medium", risk_low: "Low",
    risk_level: "Risk", crop_type: "Crop", last_update: "Last Update"
  }
};

export const toBanglaDigits = (num: number | string) => {
  const finalNum = num?.toString() || "0";
  const banglaDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  return finalNum.replace(/\d/g, (d) => banglaDigits[parseInt(d)]);
};

export const formatCurrency = (amount: number, lang: "bn" | "en") => {
  if (lang === "en") return amount.toLocaleString('en-US');
  return toBanglaDigits(amount);
};