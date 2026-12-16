/* Kavach — detection rules and content.
   Everything here runs on the device. Nothing is sent anywhere. */
'use strict';

/* Phrases that look scary but are actually the bank WARNING you.
   We blank them out before checking, so "Do not share this OTP" is not flagged. */
const SAFE_PHRASES = [
  /\b(do\s*not|don'?t|never|not\s+to)\s+(share|disclose|tell|give|reveal)\b[^.\n]{0,40}?\b(otp|pin|cvv|password|code)s?\b/gi,
  /\bnever\s+(asks?|call|calls|request|requests)\b[^.\n]{0,30}?\b(otp|pin|cvv|password|details)\b/gi,
  /(otp|ओटीपी|पिन)[^।.\n]{0,30}(किसी\s*(के\s*)?(साथ|को)\s*(भी\s*)?(शेयर|साझा)\s*(न|ना|मत)|share\s+na\s+kare)/gi,
  /\bkisi\s+ko\s+(bhi\s+)?(otp|pin)\s+(na|mat)\b/gi
];

/* Each rule: id, weight (how serious), patterns, and an explanation in both languages. */
const RULES = [
  {
    id: 'otp', w: 35,
    re: [
      /\b(share|tell|send|give|forward|provide|read\s*out|confirm)\b[^.\n]{0,40}\b(otp|one[\s-]?time\s*password|verification\s*code)\b/gi,
      /\b(otp|code)\b[^.\n]{0,25}\b(share|bata(o|ye|yein|iye)?|bhej(o|ein|iye)?|de\s*do|batana)\b/gi,
      /(ओटीपी|OTP)[^।\n]{0,25}(बताएं|बताइए|बताओ|भेजें|भेजो|शेयर\s*करें|दें)/gi
    ],
    en: ['Asks for your OTP', 'An OTP is like the key to your account. No bank, company, police or delivery person ever needs it. Anyone asking for it is trying to take your money.'],
    hi: ['आपका OTP माँगा गया है', 'OTP आपके खाते की चाबी है। कोई बैंक, कंपनी, पुलिस या डिलीवरी वाला कभी OTP नहीं माँगता। जो माँगे, वह पैसे चुराना चाहता है।']
  },
  {
    id: 'pin_receive', w: 40,
    re: [
      /\b(enter|type|put|use)\b[^.\n]{0,25}\b(upi\s*)?(pin|mpin)\b[^.\n]{0,40}\b(receive|get|claim|credit(ed)?|accept)\b/gi,
      /\b(receive|get|claim)\b[^.\n]{0,40}\b(enter|type)\b[^.\n]{0,20}\b(upi\s*)?(pin|mpin)\b/gi,
      /\b(scan|approve|accept)\b[^.\n]{0,30}\b(qr|collect\s*request|request)\b[^.\n]{0,40}\b(receive|get|claim|refund|cashback)\b/gi,
      /\b(sending|send|sent)\s+(you\s+)?(a\s+)?(collect\s+|payment\s+)?request\b[^.\n]{0,30}\b(approve|accept)\b/gi,
      /\bpin\s+(daal|dal|daalo|dalo|dalke|daalkar)\b/gi,
      /पिन\s*(डालें|डालकर|डालो|दर्ज\s*करें)/g
    ],
    en: ['Asks for your PIN to "receive" money', 'You NEVER need to enter a UPI PIN or scan a QR code to receive money. A PIN is only for sending money. This trick sends your money to the scammer.'],
    hi: ['पैसे "पाने" के लिए PIN माँगा है', 'पैसे पाने के लिए कभी भी UPI PIN डालने या QR स्कैन करने की ज़रूरत नहीं होती। PIN सिर्फ़ पैसे भेजने के लिए होता है। यह चाल आपके पैसे ठग को भेज देती है।']
  },
  {
    id: 'kyc', w: 25,
    re: [
      /\b(e-?)?kyc\b[^.\n]{0,30}\b(expired?|pending|update[ds]?|suspend(ed)?|incomplete|not\s+(updated|completed|done)|verify|block(ed)?)\b/gi,
      /\b(update|complete|verify|link)\b[^.\n]{0,20}\b(your\s+)?(e-?)?(kyc|pan(\s*card)?)\b/gi,
      /\bpan\s*(card\s*)?(is\s*)?(not\s+)?(linked|updated|expired)\b/gi,
      /(केवाईसी|KYC)[^।\n]{0,25}(अपडेट|समाप्त|बंद|अधूरा)/gi
    ],
    en: ['Fake "update your KYC / PAN" alert', 'Banks don\'t send KYC links by SMS or WhatsApp. If your KYC is really due, the bank will ask you to visit the branch or use its official app.'],
    hi: ['नकली "KYC / PAN अपडेट करें" संदेश', 'बैंक SMS या WhatsApp पर KYC का लिंक नहीं भेजते। अगर सच में KYC बाकी है, तो बैंक शाखा या बैंक के अपने ऐप से करवाता है।']
  },
  {
    id: 'blocked', w: 20,
    re: [
      /\b(account|a\/c|acct|card|sim|wallet|number|yono|net\s*banking|connection|pan|aadhaar)\b[^.\n]{0,25}\b(will\s+be|has\s+been|is|are|get|gets|shall\s+be)\s+(temporarily\s+|permanently\s+)?(blocked|suspended|deactivated|closed|freezed|frozen|disabled|terminated|disconnected)\b/gi,
      /\b(block|band|bandh)\s+(ho\s+)?(jayega|jaega|jaayega|ho\s*jayega)\b/gi,
      /(बंद|ब्लॉक)\s*(हो\s*)?(जाएगा|जाएगी|कर\s*दिया\s*जाएगा|कर\s*दी\s*जाएगी)/g
    ],
    en: ['Threatens to block your account, card or SIM', 'Scammers scare you with "your account will be blocked" so you act without thinking. Real banks give written notice and never ask you to fix it via a link.'],
    hi: ['खाता, कार्ड या सिम बंद करने की धमकी', 'ठग "आपका खाता बंद हो जाएगा" कहकर डराते हैं ताकि आप बिना सोचे कुछ कर दें। असली बैंक लिखित नोटिस देता है और लिंक से ठीक करने को नहीं कहता।']
  },
  {
    id: 'urgent', w: 12,
    re: [
      /\b(immediately|urgent(ly)?|right\s+now|act\s+now|today\s+itself|tonight|last\s+(date|chance|day|reminder|warning)|final\s+(notice|warning|reminder)|expir(es|ing)\s+today|asap)\b/gi,
      /\bwithin\s+\d+\s*(hours?|hrs?|minutes?|mins?)\b/gi,
      /\b(in|next)\s+\d+\s*(hours?|hrs?|minutes?|mins?)\b/gi,
      /\b(turant|jaldi\s+karein|aaj\s+raat)\b/gi,
      /(तुरंत|फ़ौरन|फौरन|आज\s*रात|अंतिम\s*मौका|जल्दी\s*करें)/g
    ],
    en: ['Creates panic and hurry', 'Scammers rush you so you don\'t stop to check. Anything genuine can wait 10 minutes while you call the official number yourself.'],
    hi: ['जल्दबाज़ी और घबराहट पैदा करता है', 'ठग जल्दी मचाते हैं ताकि आप जाँच न कर सकें। जो बात सच्ची है वह 10 मिनट रुक सकती है, तब तक आप ख़ुद आधिकारिक नंबर पर फ़ोन करके पूछ लें।']
  },
  {
    id: 'electricity', w: 25,
    re: [
      /\b(electricity|power|bijli|light|electric)\b[^.\n]{0,30}\b(connection|supply)?\b[^.\n]{0,15}\b(will\s+be\s+)?(disconnect(ed)?|cut|kat|off)\b/gi,
      /\b(previous|last)\s+month\s+bill\b[^.\n]{0,25}\b(not\s+)?(updated|paid|update)\b/gi,
      /\belectricity\s+(officer|department|office)\b/gi,
      /बिजली[^।\n]{0,30}(कट|काट|बंद)/g
    ],
    en: ['Fake "electricity will be cut tonight" message', 'Power companies don\'t text from personal mobile numbers asking you to call an "officer". Check your bill in the official app or at the office.'],
    hi: ['नकली "आज रात बिजली कटेगी" संदेश', 'बिजली कंपनी निजी मोबाइल नंबर से "अधिकारी" को फ़ोन करने को नहीं कहती। अपना बिल आधिकारिक ऐप या दफ़्तर में ही जाँचें।']
  },
  {
    id: 'prize', w: 25,
    re: [
      /\b(you\s+have\s+won|you\s+won|you'?ve\s+won|winner|lottery|lucky\s+draw|jackpot|kbc|kaun\s+banega|bumper\s+prize|gift\s+hamper|selected\s+for\s+(a\s+)?(prize|reward|gift))\b/gi,
      /\b(congratulations|congrats)\b[^.\n]{0,60}\b(won|cashback|reward|prize|gift|selected)\b/gi,
      /\breward\s+points?\b[^.\n]{0,30}\b(expir\w*|redeem|worth|lapse)\b/gi,
      /\bredeem\b[^.\n]{0,20}\bpoints?\b/gi,
      /(लॉटरी|इनाम|जीत\s*लिए|जीते\s*हैं|बधाई\s*हो)/g
    ],
    en: ['Promises a prize, lottery or cashback', 'You cannot win a lottery you never entered. "Claim your prize / reward points" messages lead to fake pages that steal card details or ask for a "fee".'],
    hi: ['इनाम, लॉटरी या कैशबैक का लालच', 'जिस लॉटरी में आपने हिस्सा ही नहीं लिया, उसे आप जीत नहीं सकते। "इनाम / रिवॉर्ड पॉइंट लें" वाले संदेश नकली पेज पर ले जाकर कार्ड की जानकारी या "फ़ीस" माँगते हैं।']
  },
  {
    id: 'job', w: 25,
    re: [
      /\b(work\s+from\s+home|part[\s-]?time\s+(job|work)|home\s+based\s+job|daily\s+(income|earning|payout|salary))\b/gi,
      /\bearn\b[^.\n]{0,15}(rs\.?|₹|inr)\s?\d/gi,
      /\b(like|subscribe\s+to|follow)\b[^.\n]{0,20}\b(youtube\s+)?(videos?|channels?|pages?)\b[^.\n]{0,40}\b(earn|paid|income|₹|rs)/gi,
      /\b(rate|review)\s+(hotels?|products?|restaurants?)\b[^.\n]{0,40}\b(earn|paid|income|commission)/gi,
      /\b(prepaid|telegram)\s+tasks?\b/gi,
      /\bghar\s+baithe\b/gi,
      /(घर\s*बैठे|रोज़?\s*₹?\s*\d[\d,]*\s*(रुपये\s*)?कमा)/g
    ],
    en: ['Too-easy job or "earn daily" offer', 'Real jobs don\'t pay you to like videos or rate hotels. These "task" jobs pay a little at first, then ask you to deposit money for bigger tasks — and it is never returned.'],
    hi: ['बहुत आसान नौकरी या "रोज़ कमाएँ" का ऑफ़र', 'असली नौकरी वीडियो लाइक करने या होटल को रेटिंग देने के पैसे नहीं देती। ऐसे "टास्क" पहले थोड़ा पैसा देते हैं, फिर बड़े टास्क के लिए पैसा जमा करवाते हैं — जो कभी वापस नहीं आता।']
  },
  {
    id: 'police', w: 30,
    re: [
      /\bdigital\s+arrest\b/gi,
      /\b(arrest\s+warrant|money\s+laundering|narcotics|illegal\s+(activit(y|ies)|items?|parcel|drugs))\b/gi,
      /\b(cbi|ncb|enforcement\s+directorate|customs|trai|cyber\s+(cell|crime\s+branch)|mumbai\s+police|delhi\s+police)\b[^.\n]{0,20}\b(officer|department|official|inspector|case|notice)\b/gi,
      /\b(your\s+)?(mobile\s+)?(number|sim|aadhaar|aadhar|account)\b[^.\n]{0,15}\b(is|was|has\s+been)\s+(used|involved|linked|found)\s+in\b/gi,
      /\bpress\s+\d\b[^.\n]{0,30}\b(officer|police|cbi|customer\s+care|executive)\b/gi,
      /(डिजिटल\s*अरेस्ट|गिरफ़्तारी|गिरफ्तारी|मनी\s*लॉन्ड्रिंग)/g
    ],
    en: ['Pretends to be police, CBI, customs or TRAI', '"Digital arrest" does not exist in Indian law. Police never arrest anyone on a video call or ask for money to "clear your name". Hang up and call 1930.'],
    hi: ['पुलिस, CBI, कस्टम या TRAI होने का दिखावा', 'भारतीय क़ानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं है। पुलिस वीडियो कॉल पर गिरफ़्तार नहीं करती और "नाम साफ़ करने" के लिए पैसे नहीं माँगती। फ़ोन काटें और 1930 पर कॉल करें।']
  },
  {
    id: 'parcel', w: 20,
    re: [
      /\b(fedex|dhl|blue\s*dart|courier|parcel|package|shipment|consignment|india\s*post)\b[^.\n]{0,80}\b(held|stuck|on\s+hold|undelivered|failed|returned|seized|incomplete|incorrect|customs\s+(duty|fee|charges?)|re-?delivery)\b/gi,
      /\b(address)\b[^.\n]{0,15}\b(incomplete|incorrect|invalid|wrong)\b/gi,
      /\b(drugs?|passports?|narcotics)\b[^.\n]{0,40}\b(seized|found|parcel|package)\b/gi,
      /(पार्सल|कूरियर)[^।\n]{0,30}(रुका|रोका|ज़ब्त|जब्त)/g
    ],
    en: ['Fake "parcel on hold" message', 'Delivery companies don\'t ask you to pay a small fee or update your address through a random link. Track parcels only in the app or site you ordered from.'],
    hi: ['नकली "पार्सल रुका है" संदेश', 'कूरियर कंपनियाँ किसी अनजान लिंक से छोटी फ़ीस या पता अपडेट नहीं करवातीं। पार्सल सिर्फ़ उसी ऐप/साइट पर ट्रैक करें जहाँ से मँगवाया था।']
  },
  {
    id: 'refund', w: 18,
    re: [
      /\b(income\s*tax|it)\s+refund\b/gi,
      /\b(tax|gas|lpg|electricity)\s+(refund|subsidy)\b/gi,
      /\brefund\b[^.\n]{0,20}\b(approved|pending|of\s+(rs|₹|inr)|initiated)\b[^.\n]{0,40}\b(click|link|verify|update|account\s+number)\b/gi,
      /(रिफ़ंड|रिफंड|सब्सिडी)[^।\n]{0,30}(लिंक|क्लिक)/g
    ],
    en: ['Fake refund or subsidy', 'The Income Tax department pays refunds straight to your bank account. It never sends a link asking you to "verify" your account or card.'],
    hi: ['नकली रिफ़ंड या सब्सिडी', 'आयकर विभाग रिफ़ंड सीधे आपके बैंक खाते में भेजता है। वह खाता या कार्ड "वेरिफ़ाई" करने का लिंक कभी नहीं भेजता।']
  },
  {
    id: 'fee', w: 20,
    re: [
      /\b(pay|deposit|transfer|send)\b[^.\n]{0,20}\b(a\s+)?(small|nominal|one[\s-]?time|refundable)?\s*(registration|processing|verification|security|clearance|activation|delivery|customs)\s*(fee|charges?|deposit|amount)\b/gi,
      /\b(registration|processing|clearance|activation)\s+(fee|charges?)\b/gi
    ],
    en: ['Asks you to pay a "fee" first', 'Paying a fee to get a job, loan, prize or parcel is the oldest trick there is. Once you pay, they ask for more.'],
    hi: ['पहले "फ़ीस" भरने को कहता है', 'नौकरी, लोन, इनाम या पार्सल पाने के लिए पहले फ़ीस भरवाना सबसे पुरानी चाल है। एक बार भरेंगे तो और माँगेंगे।']
  },
  {
    id: 'details', w: 30,
    re: [
      /\b(share|send|enter|update|verify|provide|confirm|fill)\b[^.\n]{0,25}\b(card\s*(number|details)|cvv|atm\s*pin|net\s*banking\s*(password|details|id)|password|bank\s*details|account\s*(number|details)|debit\s*card|credit\s*card)\b/gi,
      /\bcvv\b/gi
    ],
    en: ['Asks for card, CVV or banking details', 'Your card number, CVV, PIN and passwords are only for you. Entering them on a page opened from a message is how most bank fraud happens.'],
    hi: ['कार्ड, CVV या बैंक की जानकारी माँगता है', 'कार्ड नंबर, CVV, PIN और पासवर्ड सिर्फ़ आपके लिए हैं। मैसेज से खुले पेज पर इन्हें डालना ही ज़्यादातर बैंक धोखाधड़ी की वजह है।']
  },
  {
    id: 'callnum', w: 15,
    re: [
      /\b(call|contact|whatsapp|dial|ring|message|reach)\b[^.\n\d]{0,30}(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/gi,
      /(कॉल\s*करें|संपर्क\s*करें)[^।\n\d]{0,20}(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/g
    ],
    en: ['Asks you to call a personal mobile number', 'Banks and companies use toll-free or official numbers (like 1800…), not a 10-digit personal mobile. Find the real number yourself, on your card or the official website.'],
    hi: ['किसी निजी मोबाइल नंबर पर कॉल करने को कहता है', 'बैंक और कंपनियाँ टोल-फ़्री या आधिकारिक नंबर (जैसे 1800…) इस्तेमाल करती हैं, 10 अंकों का निजी मोबाइल नहीं। असली नंबर ख़ुद अपने कार्ड या आधिकारिक वेबसाइट से लें।']
  },
  {
    id: 'threat', w: 15,
    re: [
      /\b(legal\s+action|fir|penalty|fine\s+of|jail|be\s+arrested|case\s+(will\s+be\s+|has\s+been\s+)?(filed|registered|booked)|court\s+notice|police\s+complaint)\b/gi,
      /\b(kanooni|kaanooni)\s+(karwahi|karyawahi)\b/gi,
      /(कानूनी\s*कार्रवाई|क़ानूनी\s*कार्रवाई|जुर्माना|जेल)/g
    ],
    en: ['Uses threats of police, fines or jail', 'Fear makes people obey. Real legal notices come on paper or through official portals, never as a scary SMS with a phone number.'],
    hi: ['पुलिस, जुर्माने या जेल की धमकी', 'डर से लोग बात मान लेते हैं। असली क़ानूनी नोटिस काग़ज़ पर या आधिकारिक पोर्टल से आता है, डरावने SMS और फ़ोन नंबर के साथ नहीं।']
  },
  {
    id: 'invest', w: 30,
    re: [
      /\b(100%\s*(guaranteed|safe|profit|returns?)|guaranteed\s+(returns?|profit|income)|double\s+your\s+money|risk[\s-]?free\s+(returns?|profit|trading))\b/gi,
      /\b\d{1,3}\s*%\s*(daily|weekly|monthly|per\s+day|a\s+day|every\s+day)\b/gi,
      /\b(stock|share\s+market|trading|ipo|crypto|forex)\b[^.\n]{0,30}\b(tips|group|vip|guaranteed|allotment|signals?)\b/gi,
      /(पैसा\s*डबल|गारंटीड\s*(रिटर्न|मुनाफ़ा|मुनाफा))/g
    ],
    en: ['Promises guaranteed or very high returns', 'No genuine investment guarantees profit. Fake "VIP stock tips" groups show fake gains in a fake app, then block you when you try to withdraw.'],
    hi: ['गारंटीड या बहुत ज़्यादा मुनाफ़े का वादा', 'कोई असली निवेश मुनाफ़े की गारंटी नहीं देता। नकली "VIP स्टॉक टिप्स" ग्रुप नकली ऐप में नकली मुनाफ़ा दिखाते हैं, और पैसा निकालने पर आपको ब्लॉक कर देते हैं।']
  },
  {
    id: 'family', w: 25,
    re: [
      /\b(hi|hello|hey)\s+(mom|mum|mummy|maa|ma|papa|dad|daddy)\b/gi,
      /\b(this\s+is\s+my\s+)?new\s+number\b/gi,
      /\b(my\s+)?phone\s+(is\s+)?(broken|lost|damaged|not\s+working)\b/gi,
      /\b(urgent(ly)?\s+)?need\s+(some\s+)?(money|rs\.?\s?\d|₹\s?\d)/gi,
      /\b(send|transfer)\s+(me\s+)?(money|rs\.?\s?\d|₹\s?\d)[^.\n]{0,20}\b(urgent(ly)?|now|immediately|please)\b/gi,
      /(नया\s*नंबर|पैसे\s*भेज\s*(दो|दीजिए))/g
    ],
    en: ['"Family member" with a new number needs money', 'Scammers pretend to be your child or relative on a new number. Before paying, call them on their OLD number or ask something only they would know.'],
    hi: ['"परिवार का सदस्य" नए नंबर से पैसे माँग रहा है', 'ठग नए नंबर से आपका बच्चा या रिश्तेदार बनकर पैसे माँगते हैं। पैसे भेजने से पहले उनके पुराने नंबर पर फ़ोन करें या कोई ऐसी बात पूछें जो सिर्फ़ वही जानते हों।']
  },
  {
    id: 'mistake', w: 25,
    re: [
      /\b(sent|transferred|credited)\b[^.\n]{0,30}\b(by\s+mistake|wrongly|accidentally|galti\s+se)\b/gi,
      /\b(please|kindly|pls)\s+(return|refund|send\s+back)\b[^.\n]{0,30}\b(money|amount|rs|₹)/gi,
      /(ग़लती\s*से|गलती\s*से)[^।\n]{0,30}(पैसे|भेज)/g
    ],
    en: ['"I sent money to you by mistake, please return"', 'Often the "money" was never sent — it\'s a fake SMS or a collect request. Check your actual bank balance in your bank app. If it\'s real, let the bank reverse it.'],
    hi: ['"ग़लती से पैसे भेज दिए, लौटा दीजिए"', 'अक्सर पैसे आए ही नहीं होते — यह नकली SMS या कलेक्ट रिक्वेस्ट होती है। बैंक ऐप में असली बैलेंस देखें। अगर सच में आए हैं, तो बैंक से ही वापस करवाएँ।']
  },
  {
    id: 'upi_id', w: 15,
    re: [
      /\b(send|pay|transfer|deposit)\b[^.\n]{0,40}\b[\w.-]+@(ybl|okaxis|oksbi|okhdfcbank|okicici|paytm|upi|ibl|axl|apl|ptyes|ptsbi|yespay)\b/gi
    ],
    en: ['Asks you to pay a personal UPI ID', 'Before paying any UPI ID from a message, confirm with the person by calling a number you already know. Money sent by UPI is very hard to get back.'],
    hi: ['किसी निजी UPI ID पर पैसे भेजने को कहता है', 'मैसेज में आई किसी UPI ID पर पैसे भेजने से पहले, पहले से जाने-पहचाने नंबर पर फ़ोन करके पक्का करें। UPI से गया पैसा वापस मिलना बहुत मुश्किल है।']
  },
  {
    id: 'remote', w: 35,
    re: [
      /\b(anydesk|any\s+desk|teamviewer|team\s+viewer|quick\s*support|rustdesk|airdroid|alpemix|screen\s*share|share\s+(your\s+)?screen)\b/gi,
      /\b(download|install)\b[^.\n]{0,25}\b(this\s+)?(app|apk|application)\b[^.\n]{0,25}\b(from\s+)?(this\s+)?(link|below|given)\b/gi
    ],
    en: ['Asks you to install an app or share your screen', 'Screen-sharing apps like AnyDesk let a stranger see your OTPs and control your phone. Never install an app because a caller or message told you to.'],
    hi: ['ऐप डाउनलोड करने या स्क्रीन शेयर करने को कहता है', 'AnyDesk जैसे स्क्रीन-शेयरिंग ऐप से अनजान व्यक्ति आपका OTP देख सकता है और फ़ोन चला सकता है। किसी कॉल या मैसेज के कहने पर कभी ऐप इंस्टॉल न करें।']
  }
];

/* Link checks — added by code, not plain regex */
const LINK_RULES = {
  link:      { w: 8,  en: ['Contains a link', 'Don\'t open links in unexpected messages. Type the company\'s website yourself or use its official app.'], hi: ['इसमें एक लिंक है', 'अनचाहे मैसेज के लिंक न खोलें। कंपनी की वेबसाइट ख़ुद टाइप करें या उसका आधिकारिक ऐप इस्तेमाल करें।'] },
  short:     { w: 20, en: ['Hides where the link really goes', 'Short links (bit.ly, tinyurl…) hide the real website. Scammers use them so you can\'t see the fake address.'], hi: ['लिंक असली पता छुपाता है', 'छोटे लिंक (bit.ly, tinyurl…) असली वेबसाइट छुपा देते हैं। ठग इन्हें इसलिए इस्तेमाल करते हैं ताकि नकली पता न दिखे।'] },
  tld:       { w: 20, en: ['Link uses an unusual web address', 'Endings like .xyz, .top, .icu or .online are cheap and popular with scammers. Indian banks use .co.in, .com, .bank.in or .gov.in.'], hi: ['लिंक का पता अजीब है', '.xyz, .top, .icu या .online जैसे पते सस्ते होते हैं और ठगों में लोकप्रिय हैं। भारतीय बैंक .co.in, .com, .bank.in या .gov.in इस्तेमाल करते हैं।'] },
  lookalike: { w: 25, en: ['Link pretends to be a well-known brand', 'The address has a bank or brand name in it but is NOT that company\'s real website — e.g. "sbi-kyc-update" instead of "onlinesbi.sbi".'], hi: ['लिंक किसी बड़े ब्रांड की नकल है', 'पते में बैंक या ब्रांड का नाम है, लेकिन यह उस कंपनी की असली वेबसाइट नहीं है — जैसे "onlinesbi.sbi" की जगह "sbi-kyc-update"।'] },
  ip:        { w: 20, en: ['Link is just a number address', 'Real companies use names, not numbers like 103.21.4.9. This is a big warning sign.'], hi: ['लिंक सिर्फ़ नंबरों वाला पता है', 'असली कंपनियाँ नाम वाले पते इस्तेमाल करती हैं, 103.21.4.9 जैसे नंबर नहीं। यह बड़ा ख़तरे का संकेत है।'] },
  apk:       { w: 35, en: ['Link downloads an app file (.apk)', 'An .apk file installs an app from outside the Play Store. Fake "bank" or "RTO challan" apps read your SMS and steal OTPs.'], hi: ['लिंक से ऐप फ़ाइल (.apk) डाउनलोड होती है', '.apk फ़ाइल Play Store के बाहर से ऐप इंस्टॉल करती है। नकली "बैंक" या "RTO चालान" ऐप आपके SMS पढ़कर OTP चुरा लेते हैं।'] },
  chat:      { w: 12, en: ['Pulls you into a Telegram / WhatsApp chat', 'Moving you to a private chat is how task-job and investment scams start. Real employers use official email and interviews.'], hi: ['आपको Telegram / WhatsApp चैट पर बुलाता है', 'प्राइवेट चैट पर बुलाना टास्क-जॉब और निवेश घोटालों की शुरुआत होती है। असली कंपनियाँ आधिकारिक ईमेल और इंटरव्यू से बात करती हैं।'] },
  combo:     { w: 15, en: ['Fear + link together', 'A scary message with a link is the classic phishing pattern: panic first, then a page that steals your details.'], hi: ['डर + लिंक एक साथ', 'डराने वाला मैसेज और साथ में लिंक — यह फ़िशिंग का सबसे आम तरीका है: पहले घबराहट, फिर जानकारी चुराने वाला पेज।'] },
  sender_mobile: { w: 25, en: ['"Company" message from a personal mobile number', 'Banks, power companies and couriers send SMS from short sender names like "VM-SBIBNK", not from a normal 10-digit mobile number.'], hi: ['"कंपनी" का मैसेज निजी मोबाइल नंबर से', 'बैंक, बिजली कंपनी और कूरियर "VM-SBIBNK" जैसे छोटे नाम से SMS भेजते हैं, किसी आम 10 अंकों के मोबाइल नंबर से नहीं।'] },
  sender_intl:   { w: 15, en: ['Sent from a foreign number', 'Messages about Indian banks, jobs or parcels from a +1, +44, +92 etc. number are almost always scams.'], hi: ['विदेशी नंबर से भेजा गया', 'भारतीय बैंक, नौकरी या पार्सल के बारे में +1, +44, +92 आदि नंबर से आए मैसेज लगभग हमेशा धोखा होते हैं।'] }
};

const SHORTENERS = ['bit.ly','tinyurl.com','cutt.ly','rb.gy','is.gd','t.ly','shorturl.at','goo.gl','ow.ly','s.id','tiny.cc','rebrand.ly','shorturl.com','v.gd','bl.ink','short.gy','u.to','clck.ru','qr.ae'];
const BAD_TLDS = ['xyz','top','icu','info','click','live','online','site','shop','buzz','cyou','vip','win','loan','tk','ml','ga','cf','gq','rest','monster','sbs','cfd','bond','fun','link','work','support','help','pw','cc','ws'];
const BRANDS = ['sbi','hdfc','icici','axis','kotak','pnb','bob','canara','yono','paytm','phonepe','gpay','googlepay','bhim','npci','upi','amazon','flipkart','uidai','aadhaar','aadhar','incometax','itr','indiapost','post','fedex','dhl','bluedart','bses','tatapower','msedcl','electricity','bijli','jio','airtel','bsnl','irctc','epfo','pmkisan','rto','parivahan','echallan','challan','kyc','rbi','trai','sebi','gov','govt','refund','bank'];
const OFFICIAL = ['sbi.co.in','onlinesbi.sbi','sbi','bank.in','hdfcbank.com','hdfc.bank.in','icicibank.com','axisbank.com','kotak.com','pnbindia.in','bankofbaroda.in','canarabank.com','paytm.com','phonepe.com','pay.google.com','npci.org.in','bhimupi.org.in','amazon.in','amazon.com','flipkart.com','uidai.gov.in','incometax.gov.in','indiapost.gov.in','fedex.com','dhl.com','bluedart.com','jio.com','airtel.in','bsnl.co.in','irctc.co.in','epfindia.gov.in','pmkisan.gov.in','parivahan.gov.in','rbi.org.in','trai.gov.in','sebi.gov.in','gov.in','nic.in','cybercrime.gov.in','sancharsaathi.gov.in','google.com','youtube.com','apple.com','microsoft.com','zomato.com','swiggy.com'];

const BRAND_WORDS_IN_TEXT = /\b(bank|sbi|hdfc|icici|axis|kotak|pnb|yono|electricity|bijli|power|uidai|aadhaar|aadhar|income\s*tax|amazon|flipkart|paytm|phonepe|gpay|google\s*pay|jio|airtel|vodafone|bsnl|india\s*post|courier|fedex|dhl|trai|cbi|customs|police|rbi|kyc)\b|बैंक|बिजली|आधार/i;

/* Find web links in a message */
const URL_RE = /\b((?:https?:\/\/|www\.)[^\s<>"'()]+|(?:[a-z0-9-]+\.)+(?:com|in|net|org|co|io|me|ly|gl|gd|at|to|ru|xyz|top|icu|info|click|live|online|site|shop|buzz|cyou|vip|win|loan|tk|ml|ga|cf|gq|rest|monster|sbs|cfd|bond|fun|link|work|support|help|pw|cc|ws|bank|sbi|app|page)(?:\/[^\s<>"'()]*)?|\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?(?:\/[^\s<>"'()]*)?)/gi;

function hostOf(url) {
  let h = url.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
  h = h.split(/[\/?#:]/)[0].toLowerCase().replace(/\.$/, '');
  return h;
}
function isOfficial(host) {
  return OFFICIAL.some(d => host === d || host.endsWith('.' + d));
}

/* Main check. Returns { score, level, flags[], ranges[] } */
function analyze(text, sender) {
  const raw = String(text || '');
  let masked = raw;
  for (const re of SAFE_PHRASES) masked = masked.replace(re, m => ' '.repeat(m.length));

  const flags = new Map();
  const ranges = [];
  const add = (id, def, s, e) => {
    if (!flags.has(id)) flags.set(id, { id, w: def.w, en: def.en, hi: def.hi });
    if (s != null) ranges.push([s, e, id]);
  };

  for (const rule of RULES) {
    for (const re of rule.re) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(masked))) {
        if (!m[0].length) { re.lastIndex++; continue; }
        add(rule.id, rule, m.index, m.index + m[0].length);
      }
    }
  }

  // Links
  URL_RE.lastIndex = 0;
  let m, linkCount = 0;
  while ((m = URL_RE.exec(masked))) {
    let url = m[0].replace(/[.,!?;:]+$/, '');
    // skip things like "Rs.500" or e-mail addresses
    const before = masked[m.index - 1];
    if (before === '@') continue;
    const host = hostOf(url);
    if (!host || !host.includes('.')) continue;
    const s = m.index, e = m.index + url.length;
    if (isOfficial(host)) continue;
    linkCount++;
    add('link', LINK_RULES.link, s, e);
    if (/^(t\.me|telegram\.me|wa\.me|chat\.whatsapp\.com)$/.test(host)) add('chat', LINK_RULES.chat);
    if (SHORTENERS.includes(host)) add('short', LINK_RULES.short);
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add('ip', LINK_RULES.ip);
    const tld = host.split('.').pop();
    if (BAD_TLDS.includes(tld)) add('tld', LINK_RULES.tld);
    if (/\.apk(\b|$)/i.test(url)) add('apk', LINK_RULES.apk);
    const label = host.replace(/\.(co\.in|com|in|net|org|xyz|top|[a-z]+)$/, '');
    if (BRANDS.some(b => label.split(/[.-]/).some(part => part === b || (b.length >= 4 && part.includes(b))))) add('lookalike', LINK_RULES.lookalike);
  }
  if (/\b(t\.me|wa\.me)\//i.test(masked)) add('chat', LINK_RULES.chat);

  // Fear + link combination
  const fearIds = ['kyc', 'blocked', 'prize', 'parcel', 'refund', 'electricity', 'police', 'threat'];
  if (linkCount && fearIds.some(id => flags.has(id))) add('combo', LINK_RULES.combo);

  // Sender check
  const snd = String(sender || '').replace(/[\s()-]/g, '');
  if (snd) {
    if (/^(\+?91|0)?[6-9]\d{9}$/.test(snd) && BRAND_WORDS_IN_TEXT.test(raw)) add('sender_mobile', LINK_RULES.sender_mobile);
    else if (/^(\+|00)(?!91)\d{6,}$/.test(snd)) add('sender_intl', LINK_RULES.sender_intl);
  }

  let score = 0;
  for (const f of flags.values()) score += f.w;
  // Some signs are dangerous on their own: never rate them below "High risk".
  if (['otp', 'pin_receive', 'remote', 'apk', 'details'].some(id => flags.has(id))) score = Math.max(score, 55);
  score = Math.min(100, score);
  const level = score >= 50 ? 'high' : score >= 20 ? 'medium' : 'low';
  const list = [...flags.values()].sort((a, b) => b.w - a.w);
  return { score, level, flags: list, ranges };
}

/* ---------- Content ---------- */

const SAMPLES = [
  { id: 'electricity', en: 'Electricity cut', hi: 'बिजली कटेगी', sender: '9876543210',
    text: 'Dear Consumer, your electricity power will be disconnected tonight at 9.30 PM because your previous month bill was not updated. Please immediately contact our electricity officer 9876543210. Thank you.' },
  { id: 'kyc', en: 'Bank KYC', hi: 'बैंक KYC', sender: '+91 81234 56789',
    text: 'Dear SBI user, your YONO account will be blocked today. Please update your PAN/KYC immediately by clicking: http://sbi-kyc-update.xyz/login' },
  { id: 'job', en: 'Job offer (हिंदी)', hi: 'नौकरी का ऑफ़र', sender: '',
    text: 'घर बैठे रोज़ ₹3000 कमाएं! सिर्फ YouTube वीडियो लाइक करें। सीमित सीटें, तुरंत Telegram पर जुड़ें: t.me/earn_daily_job' },
  { id: 'police', en: '"Digital arrest"', hi: '"डिजिटल अरेस्ट"', sender: '+92 300 1234567',
    text: 'This is from TRAI. Your mobile number is involved in illegal activities and a money laundering case. Press 9 to talk to the CBI officer, otherwise your number will be blocked in 2 hours.' },
  { id: 'upi', en: 'UPI cashback', hi: 'UPI कैशबैक', sender: '',
    text: 'Congratulations! You have won Rs 5,000 cashback from PhonePe. Enter your UPI PIN to receive the amount in your account now.' },
  { id: 'real', en: 'A real OTP SMS', hi: 'असली OTP SMS', sender: 'VM-HDFCBK',
    text: '482913 is your OTP to log in to HDFC Bank NetBanking. Valid for 5 minutes. Do not share this OTP with anyone. Bank never asks for OTP.' }
];

const SCAM_TYPES = [
  { id: 'kyc', icon: '🏦',
    en: { t: 'KYC / account-blocked', how: 'An SMS says your bank account, YONO or Paytm will be blocked unless you update KYC or PAN through a link.', spot: 'Link with a bank name but a strange address; sent from a mobile number; deadline of "today".', do: 'Ignore the link. Open your bank\'s official app, or visit the branch.' },
    hi: { t: 'KYC / खाता बंद', how: 'SMS आता है कि KYC या PAN लिंक से अपडेट नहीं किया तो बैंक खाता, YONO या Paytm बंद हो जाएगा।', spot: 'लिंक में बैंक का नाम पर पता अजीब; मोबाइल नंबर से भेजा गया; "आज ही" की समय-सीमा।', do: 'लिंक न खोलें। बैंक का आधिकारिक ऐप खोलें या शाखा जाएँ।' } },
  { id: 'electricity', icon: '💡',
    en: { t: 'Electricity disconnection', how: '"Your power will be cut tonight, call our officer." The "officer" asks you to install an app or pay a small amount.', spot: 'Personal mobile number, no consumer number or amount, threat of tonight.', do: 'Check your bill in your power company\'s official app or website. Never install apps a caller suggests.' },
    hi: { t: 'बिजली कटने का डर', how: '"आज रात बिजली कटेगी, हमारे अधिकारी को फ़ोन करें।" फिर "अधिकारी" ऐप इंस्टॉल करवाता है या छोटी रकम भरवाता है।', spot: 'निजी मोबाइल नंबर, कोई कंज़्यूमर नंबर या राशि नहीं, आज रात की धमकी।', do: 'बिल बिजली कंपनी के आधिकारिक ऐप/वेबसाइट पर देखें। फ़ोन करने वाले के कहने पर कोई ऐप इंस्टॉल न करें।' } },
  { id: 'upi', icon: '📲',
    en: { t: 'UPI "receive money" trick', how: 'Someone buying your OLX item, or a "cashback" message, sends a collect request or QR and says "enter PIN to receive".', spot: 'Any request to enter a PIN or scan a QR to GET money.', do: 'Remember: PIN = money goes OUT. Decline the request.' },
    hi: { t: 'UPI "पैसे पाएँ" चाल', how: 'OLX पर सामान खरीदने वाला या "कैशबैक" मैसेज, कलेक्ट रिक्वेस्ट या QR भेजकर कहता है "पैसे पाने के लिए PIN डालें"।', spot: 'पैसे पाने के लिए PIN डालने या QR स्कैन करने की कोई भी माँग।', do: 'याद रखें: PIN = पैसा बाहर जाता है। रिक्वेस्ट को मना करें।' } },
  { id: 'police', icon: '👮',
    en: { t: '"Digital arrest" / fake police', how: 'A call from "TRAI", "CBI" or "customs" says your Aadhaar or parcel is linked to crime. They keep you on video call for hours and demand money to "verify".', spot: 'Uniforms on video call, fake ID cards, "don\'t tell your family", demands to transfer money.', do: 'Hang up. Digital arrest is not real. Tell family and call 1930.' },
    hi: { t: '"डिजिटल अरेस्ट" / नकली पुलिस', how: '"TRAI", "CBI" या "कस्टम" से फ़ोन आता है कि आपका आधार या पार्सल अपराध से जुड़ा है। घंटों वीडियो कॉल पर रखकर "जाँच" के नाम पर पैसे माँगते हैं।', spot: 'वीडियो कॉल पर वर्दी, नकली ID कार्ड, "परिवार को मत बताना", पैसे ट्रांसफ़र करने की माँग।', do: 'फ़ोन काटें। डिजिटल अरेस्ट असली नहीं है। परिवार को बताएँ और 1930 पर कॉल करें।' } },
  { id: 'parcel', icon: '📦',
    en: { t: 'Parcel / courier on hold', how: 'A "FedEx" or "India Post" message says your parcel is stuck and asks for a small fee or address update via link.', spot: 'You didn\'t order anything; link not on the real courier site; tiny fee like ₹25.', do: 'Track only in the app you ordered from. Don\'t enter card details.' },
    hi: { t: 'पार्सल / कूरियर रुका', how: '"FedEx" या "इंडिया पोस्ट" के नाम से मैसेज आता है कि पार्सल अटका है, लिंक से छोटी फ़ीस भरें या पता अपडेट करें।', spot: 'आपने कुछ मँगवाया ही नहीं; लिंक असली साइट का नहीं; ₹25 जैसी छोटी फ़ीस।', do: 'सिर्फ़ उसी ऐप में ट्रैक करें जहाँ से मँगवाया। कार्ड की जानकारी न डालें।' } },
  { id: 'job', icon: '💼',
    en: { t: 'Task / part-time job', how: 'Get paid to like videos or rate hotels. First tasks pay ₹150. Then "prepaid tasks" need deposits that grow — and can\'t be withdrawn.', spot: 'Telegram/WhatsApp only, no interview, "earn ₹3000 daily".', do: 'Never pay to get or do a job. Block and report the number.' },
    hi: { t: 'टास्क / पार्ट-टाइम नौकरी', how: 'वीडियो लाइक करने या होटल रेटिंग के पैसे। पहले ₹150 मिलते हैं। फिर "प्रीपेड टास्क" में पैसे जमा करवाते हैं जो बढ़ते जाते हैं — और निकलते नहीं।', spot: 'सिर्फ़ Telegram/WhatsApp, कोई इंटरव्यू नहीं, "रोज़ ₹3000 कमाएँ"।', do: 'नौकरी पाने या करने के लिए कभी पैसे न दें। नंबर ब्लॉक और रिपोर्ट करें।' } },
  { id: 'invest', icon: '📈',
    en: { t: 'Stock tips / investment group', how: 'Added to a WhatsApp group of "experts" with screenshots of big profits. You invest via their app; profits look great; withdrawals are blocked.', spot: 'Guaranteed returns, "VIP" groups, apps not from SEBI-registered brokers.', do: 'Invest only via SEBI-registered brokers you find yourself.' },
    hi: { t: 'स्टॉक टिप्स / निवेश ग्रुप', how: '"एक्सपर्ट" वाले WhatsApp ग्रुप में जोड़ा जाता है, बड़े मुनाफ़े के स्क्रीनशॉट। उनके ऐप से निवेश करते हैं; मुनाफ़ा दिखता है; पैसा निकलता नहीं।', spot: 'गारंटीड रिटर्न, "VIP" ग्रुप, SEBI-पंजीकृत ब्रोकर का ऐप नहीं।', do: 'सिर्फ़ उन SEBI-पंजीकृत ब्रोकर से निवेश करें जिन्हें आपने ख़ुद चुना हो।' } },
  { id: 'prize', icon: '🎁',
    en: { t: 'Lottery, KBC & reward points', how: '"You won ₹25 lakh in KBC lottery" or "your credit card points expire today, redeem now."', spot: 'You never entered; asks for a fee, card details or CVV.', do: 'Ignore. Check card points only in your bank\'s app.' },
    hi: { t: 'लॉटरी, KBC और रिवॉर्ड पॉइंट', how: '"आपने KBC लॉटरी में ₹25 लाख जीते" या "आपके क्रेडिट कार्ड पॉइंट आज ख़त्म, अभी रिडीम करें।"', spot: 'आपने हिस्सा ही नहीं लिया; फ़ीस, कार्ड या CVV माँगता है।', do: 'अनदेखा करें। पॉइंट सिर्फ़ बैंक के ऐप में देखें।' } },
  { id: 'family', icon: '👨‍👩‍👧',
    en: { t: '"Hi Mummy, new number"', how: 'A message from an unknown number claims to be your son, daughter or relative whose phone broke, and urgently needs money.', spot: 'New number, can\'t talk on phone, pay to someone else\'s account.', do: 'Call them on their old number before sending anything.' },
    hi: { t: '"हाय मम्मी, नया नंबर"', how: 'अनजान नंबर से मैसेज कि मैं आपका बेटा/बेटी/रिश्तेदार हूँ, फ़ोन टूट गया, तुरंत पैसे चाहिए।', spot: 'नया नंबर, फ़ोन पर बात नहीं कर सकता, किसी और के खाते में पैसे।', do: 'कुछ भी भेजने से पहले उनके पुराने नंबर पर फ़ोन करें।' } },
  { id: 'remote', icon: '🖥️',
    en: { t: 'Screen-sharing & fake apps', how: 'A "customer care" person asks you to install AnyDesk or an .apk "to fix the problem" — then watches your OTPs and empties your account.', spot: 'Any request to install an app from a link or share your screen.', do: 'Refuse. Uninstall any such app and change your banking passwords.' },
    hi: { t: 'स्क्रीन-शेयरिंग और नकली ऐप', how: '"कस्टमर केयर" वाला "समस्या ठीक करने" के लिए AnyDesk या .apk इंस्टॉल करवाता है — फिर OTP देखकर खाता ख़ाली कर देता है।', spot: 'लिंक से ऐप इंस्टॉल करने या स्क्रीन शेयर करने की कोई भी माँग।', do: 'मना करें। ऐसा ऐप हटाएँ और बैंकिंग पासवर्ड बदलें।' } }
];

const QUIZ = [
  { scam: true,  text: 'Dear customer, your SBI reward points worth Rs 7,850 will expire today. Redeem now: https://sbi-rewardz.top/redeem',
    en: 'Reward points + "expire today" + a fake SBI address ending in .top. Real points are only in the bank\'s app.', hi: 'रिवॉर्ड पॉइंट + "आज ख़त्म" + .top वाला नकली SBI पता। असली पॉइंट सिर्फ़ बैंक के ऐप में होते हैं।' },
  { scam: false, text: 'Your Amazon order #407-5512 for "Steel Water Bottle" has been shipped and will arrive on Thursday. Track it in the Amazon app.',
    en: 'No link, no money asked, tells you to use the official app for something you actually ordered. Looks genuine.', hi: 'कोई लिंक नहीं, पैसे नहीं माँगे, आपके मँगवाए सामान के लिए आधिकारिक ऐप का कहा। असली लगता है।' },
  { scam: true,  text: 'Hi Mummy, this is my new number, old phone fell in water. Need ₹8,000 urgently for college fees, please send to this UPI: rohan.k22@ybl. Will explain later.',
    en: 'New number + urgent money + paying a strange UPI. Call your child on the old number first.', hi: 'नया नंबर + तुरंत पैसे + अनजान UPI। पहले बच्चे के पुराने नंबर पर फ़ोन करें।' },
  { scam: false, text: 'Rs.2,000.00 debited from A/c XX4521 on 14-Dec to VPA swiggy@axisbank. If this was not done by you, call the helpline number on the back of your card.',
    en: 'A normal debit alert. It does not ask you to click or call a mobile number — it points to your card\'s official number.', hi: 'सामान्य डेबिट अलर्ट। कोई लिंक या मोबाइल नंबर नहीं — कार्ड के पीछे लिखे आधिकारिक नंबर पर कॉल करने को कहता है।' },
  { scam: true,  text: 'FedEx: A parcel in your name containing 5 passports and drugs has been seized by Mumbai customs. Press 1 to talk to the officer or a case will be filed against you.',
    en: 'Classic "digital arrest" opener: fake parcel with illegal items + threat of a case.', hi: '"डिजिटल अरेस्ट" की शुरुआत: अवैध सामान वाला नकली पार्सल + केस की धमकी।' },
  { scam: false, text: 'Your electricity bill of ₹1,240 for November is generated. Due date: 28-Dec. Pay through the official app or at the nearest collection centre.',
    en: 'Gives an amount and due date, no threat, no phone number, no link. This is how real bills look.', hi: 'राशि और आख़िरी तारीख़ दी है, कोई धमकी, नंबर या लिंक नहीं। असली बिल ऐसे ही दिखते हैं।' },
  { scam: true,  text: 'I sent you Rs 5,000 by mistake on Google Pay. Please return it, I need it for my mother\'s medicine. I am sending a request, just approve it.',
    en: 'The "wrong transfer" trick. Approving their request SENDS your money. Check your real balance in the bank app.', hi: '"ग़लत ट्रांसफ़र" चाल। उनकी रिक्वेस्ट मंज़ूर करने पर आपका पैसा जाता है। बैंक ऐप में असली बैलेंस देखें।' },
  { scam: false, text: '718204 is your OTP for Flipkart login. Do not share this OTP with anyone, including Flipkart staff.',
    en: 'A real OTP SMS — it warns you NOT to share it. Just use it yourself, only if YOU were logging in.', hi: 'असली OTP SMS — यह शेयर न करने की चेतावनी देता है। सिर्फ़ तभी इस्तेमाल करें जब आप ख़ुद लॉग-इन कर रहे हों।' },
  { scam: true,  text: 'Join our VIP stock group! Our members earn 5% daily guaranteed returns with our expert IPO tips. Limited seats: wa.me/919812345678',
    en: '"Guaranteed" daily returns don\'t exist. VIP groups lead to fake trading apps.', hi: 'रोज़ "गारंटीड" मुनाफ़ा होता ही नहीं। VIP ग्रुप नकली ट्रेडिंग ऐप तक ले जाते हैं।' },
  { scam: true,  text: 'Income Tax Dept: You are eligible for a refund of Rs 15,490. Click to verify your account number: bit.ly/itr-refund-24',
    en: 'Tax refunds go straight to your bank. A short link hiding the real site is a big red flag.', hi: 'टैक्स रिफ़ंड सीधे बैंक में आता है। असली साइट छुपाने वाला छोटा लिंक बड़ा ख़तरा है।' },
  { scam: false, text: 'Dear customer, your Jio plan expires on 20-Dec. Recharge on the MyJio app or jio.com to continue enjoying services.',
    en: 'Reminder that points to the official app and website (jio.com). No pressure, no personal number.', hi: 'आधिकारिक ऐप और वेबसाइट (jio.com) की ओर भेजता है। कोई दबाव या निजी नंबर नहीं।' },
  { scam: true,  text: 'आपका बिजली कनेक्शन आज रात 9:30 बजे काट दिया जाएगा क्योंकि पिछला बिल अपडेट नहीं है। तुरंत बिजली अधिकारी से संपर्क करें 7654321098',
    en: 'Power-cut threat + "tonight" + a personal mobile number. Check your bill in the official app.', hi: 'बिजली काटने की धमकी + "आज रात" + निजी मोबाइल नंबर। बिल आधिकारिक ऐप में देखें।' }
];
