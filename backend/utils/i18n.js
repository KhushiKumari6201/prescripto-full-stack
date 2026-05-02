const translations = {
  en: {
    'Missing Details': 'Missing Details',
    'Please enter a valid email': 'Please enter a valid email',
    'Please enter a strong password': 'Please enter a strong password',
    'User already exists': 'User already exists',
    'User does not exist': 'User does not exist',
    'Invalid credentials': 'Invalid credentials',
    'Profile Updated': 'Profile Updated',
    'Doctor Not Available': 'Doctor Not Available',
    'Appointment Booked': 'Appointment Booked',
    'Appointment Cancelled': 'Appointment Cancelled',
    'Appointment Completed': 'Appointment Completed',
    'Availablity Changed': 'Availablity Changed',
    'Doctor Added': 'Doctor Added Successful',
    'Payment Successful': 'Payment Successful',
    'Payment Failed': 'Payment Failed'
  },
  hi: {
    'Missing Details': 'विवरण गायब हैं',
    'Please enter a valid email': 'कृपया एक वैध ईमेल दर्ज करें',
    'Please enter a strong password': 'कृपया एक मजबूत पासवर्ड दर्ज करें',
    'User already exists': 'उपयोगकर्ता पहले से मौजूद है',
    'User does not exist': 'उपयोगकर्ता मौजूद नहीं है',
    'Invalid credentials': 'अमान्य क्रेडेंशियल',
    'Profile Updated': 'प्रोफ़ाइल अपडेट की गई',
    'Doctor Not Available': 'डॉक्टर उपलब्ध नहीं है',
    'Appointment Booked': 'अपॉइंटमेंट बुक किया गया',
    'Appointment Cancelled': 'अपॉइंटमेंट रद्द किया गया',
    'Appointment Completed': 'अपॉइंटमेंट पूरा हुआ',
    'Availablity Changed': 'उपलब्धता बदल गई',
    'Doctor Added': 'डॉक्टर सफलतापूर्वक जोड़ा गया',
    'Payment Successful': 'भुगतान सफल',
    'Payment Failed': 'भुगतान विफल'
  },
  or: {
    'Missing Details': 'ବିବରଣୀ ଅନୁପସ୍ଥିତ',
    'Please enter a valid email': 'ଦୟାକରି ଏକ ବୈଧ ଇମେଲ୍ ପ୍ରବେଶ କରନ୍ତୁ',
    'Please enter a strong password': 'ଦୟาକରି ଏକ ଶକ୍ତିଶାଳୀ ପାସୱାର୍ଡ ପ୍ରବେଶ କରନ୍ତୁ',
    'User already exists': 'ଉପଭୋକ୍ତା ପୂର୍ବରୁ ବିଦ୍ୟମାନ ଅଛନ୍ତି',
    'User does not exist': 'ଉପଭୋକ୍ତା ବିଦ୍ୟମାନ ନାହାଁନ୍ତି',
    'Invalid credentials': 'ଅବୈଧ ପ୍ରମାଣପତ୍ର',
    'Profile Updated': 'ପ୍ରୋଫାଇଲ୍ ଅଦ୍ୟତନ ହୋଇଛି',
    'Doctor Not Available': 'ଡାକ୍ତର ଉପଲବ୍ଧ ନାହାଁନ୍ତି',
    'Appointment Booked': 'ନିଯୁକ୍ତି ବୁକ୍ ହୋଇଛି',
    'Appointment Cancelled': 'ନିଯୁକ୍ତି ବାତିଲ ହୋଇଛି',
    'Appointment Completed': 'ନିଯୁକ୍ତି ସଂପୂର୍ଣ୍ଣ ହୋଇଛି',
    'Availablity Changed': 'ଉପଲବ୍ଧତାରେ ପରିବର୍ତ୍ତନ ହୋଇଛି',
    'Doctor Added': 'ଡାକ୍ତର ସଫଳତାର ସହିତ ଯୋଗ କରାଯାଇଛି',
    'Payment Successful': 'ପେମେଣ୍ଟ ସଫଳ ହୋଇଛି',
    'Payment Failed': 'ପେମେଣ୍ଟ ବିଫଳ ହୋଇଛି'
  },
  te: {
    'Missing Details': 'వివరాలు లేవు',
    'Please enter a valid email': 'దయచేసి చెల్లుబాటు అయ్యే ఇమెయిల్‌ను నమోదు చేయండి',
    'Please enter a strong password': 'దయచేసి బలమైన పాస్‌వర్డ్‌ను నమోదు చేయండి',
    'User already exists': 'వినియోగదారు ఇప్పటికే ఉన్నారు',
    'User does not exist': 'వినియోగదారు లేరు',
    'Invalid credentials': 'చెల్లని ఆధారాలు',
    'Profile Updated': 'ప్రొఫైల్ నవీకరించబడింది',
    'Doctor Not Available': 'వైద్యుడు అందుబాటులో లేరు',
    'Appointment Booked': 'అపాయింట్‌మెంట్ బుక్ చేయబడింది',
    'Appointment Cancelled': 'అపాయింట్‌మెంట్ రద్దు చేయబడింది',
    'Appointment Completed': 'అపాయింట్‌మెంట్ పూర్తయింది',
    'Availablity Changed': 'అందుబాటు స్థితి మార్చబడింది',
    'Doctor Added': 'వైద్యుడు విజయవంతంగా జోడించబడ్డాడు',
    'Payment Successful': 'చెల్లింపు విజయవంతమైంది',
    'Payment Failed': 'చెల్లింపు విఫలమైంది'
  }
};

export const translate = (key, lang = 'en') => {
  // lang could be 'en-US' so let's normalize to 'en', 'hi', etc.
  const normalizedLang = lang.split('-')[0].toLowerCase();
  return translations[normalizedLang]?.[key] || translations[lang]?.[key] || translations['en'][key] || key;
};
