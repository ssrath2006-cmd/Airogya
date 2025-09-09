/* Live Nearby Centers using Nominatim (geocode) + Overpass (POI search) + Leaflet map
   - No API key required (uses public OpenStreetMap services)
   - Rate limits apply; for production, consider a proper backend proxy / caching or a paid API.
*/

// ---------- translations (same as before) ----------
const translations = {
    en: {
      title: "Airogya",
      subtitle: "AI Health Companion",
      heroTitle: "Your Trusted AI Health Companion",
      heroText: "Get clear, simple health information in your preferred language. Airogya helps with symptoms, vaccines, nearby centers, and govt schemes. 💚",
      alertTitle: "⚠️ Dengue Cases Rising",
      alertText: "Increase in dengue cases reported in your area. Take preventive measures and seek help if you have fever, headache, or joint pain.",
      card1: "💬 Health Assistant Chat",
      card1txt: "Ask about symptoms, diseases, and basic guidance. Not a substitute for professional medical advice.",
      card2: "💉 Vaccination Info",
      card2txt: "Learn about vaccines, schedules, and where to get vaccinated. 🗓️",
      card3: "🏥 Nearby Centers",
      card3txt: "Find primary health centers and hospitals near you using pincode or city.",
      card4: "📜 Govt Schemes",
      card4txt: "Short descriptions of public health programs like Ayushman Bharat and vaccination drives.",
      nearTitle: "Find Nearby Health Centers 🧭",
      centerResults: "Enter pincode and click Find — live OpenStreetMap data will be used. 🗺️",
      finding: "Searching for centers near",
      noresults: "No centers found within radius. Try a nearby city or broaden your search.",
      apifail: "Could not fetch live data. Please try again later or check your internet connection."
    },
    hi: {
      title: "आईरोग्य",
      subtitle: "एआई हेल्थ साथी",
      heroTitle: "आपका भरोसेमंद एआई स्वास्थ्य साथी",
      heroText: "अपनी पसंदीदा भाषा में सरल और सटीक स्वास्थ्य जानकारी पाएं। आयरोग्य लक्षण, वैक्सीन, नज़दीकी केंद्र और सरकारी योजनाओं में मदद करता है। 💚",
      alertTitle: "⚠️ डेंगू मामलों में वृद्धि",
      alertText: "आपके क्षेत्र में डेंगू मामलों में वृद्धि देखी गई है। सावधानी बरतें और तेज बुखार या गंभीर लक्षण पर डॉक्टर से संपर्क करें।",
      card1: "💬 हेल्थ असिस्टेंट चैट",
      card1txt: "लक्षण और सामान्य मार्गदर्शन पूछें। यह डॉक्टर की सलाह का स्थान नहीं है।",
      card2: "💉 वैक्सीनेशन जानकारी",
      card2txt: "वैक्सीन और शेड्यूल के बारे में जानें। 🗓️",
      card3: "🏥 नज़दीकी केंद्र",
      card3txt: "पिनकोड या शहर से नज़दीकी स्वास्थ्य केंद्र खोजें।",
      card4: "📜 सरकारी योजनाएँ",
      card4txt: "आयुष्मान भारत और अन्य सार्वजनिक स्वास्थ्य योजनाओं की जानकारी।",
      nearTitle: "नज़दीकी स्वास्थ्य केंद्र खोजें 🧭",
      centerResults: "पिनकोड दर्ज करें और Find पर क्लिक करें — ओपनस्ट्रीटमैप का लाइव डेटा उपयोग किया जाएगा। 🗺️",
      finding: "के आसपास केंद्र खोज रहा है",
      noresults: "दी गई दूरी में कोई केंद्र नहीं मिला। कृपया शहर बदलकर प्रयास करें।",
      apifail: "लाइव डेटा लाने में समस्या हुई। बाद में पुन: प्रयास करें।"
    },
    or: {
      title: "ଆଇରୋଗ୍ୟ",
      subtitle: "AI ସ୍ୱାସ୍ଥ୍ୟ ସହଚର",
      heroTitle: "ଆପଣଙ୍କର ଭରସାଯୋଗ୍ୟ AI ସ୍ୱାସ୍ଥ୍ୟ ସହଚର",
      heroText: "ଆପଣଙ୍କର ପସନ୍ଦର ଭାଷାରେ ସୁଲଭ ଓ ସଠିକ ତଥ୍ୟ ପାଆନ୍ତୁ। ଆଇରୋଗ୍ୟ ଲକ୍ଷଣ, ଟୀକା, ନିକଟତମ କେନ୍ଦ୍ର, ଏବଂ ସରକାରୀ ଯୋଜନାରେ ସାହାଯ୍ୟ କରିଥାଏ। 💚",
      alertTitle: "⚠️ ଡେଙ୍ଗୁ ଘଟଣା ବୃଦ୍ଧି",
      alertText: "ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ଡେଙ୍ଗୁ ଘଟଣା ବୃଦ୍ଧି ପ୍ରତିବେଦିତ। ସାବଧାନ ରହନ୍ତୁ ଏବଂ ତେଜ ଜ୍ଵର ଥିଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖନ୍ତୁ।",
      card1: "💬 ହେଲ୍ଥ୍ ଅସିଷ୍ଟନ୍ଟ୍ ଚାଟ୍",
      card1txt: "ଲକ୍ଷଣ ବିଷୟରେ ପଚାରନ୍ତୁ। ଏହା ଡାକ୍ତରୀ ସଲାହ ନୁହେଁ।",
      card2: "💉 ଟୀକା ସୂଚନା",
      card2txt: "ଟୀକା ଓ ଶେଡ୍ୟୁଲ ବିଷୟରେ ଜାଣନ୍ତୁ। 🗓️",
      card3: "🏥 ନିକଟତମ କେନ୍ଦ୍ର",
      card3txt: "ପିନକୋଡ୍/ସହର ଦ୍ୱାରା ନିକଟତମ ତଥ୍ୟ ପାଆନ୍ତୁ।",
      card4: "📜 ସରକାରୀ ଯୋଜନା",
      card4txt: "ଆୟୁଷ୍ମାନ୍ ଭାରତ ଓ ଅନ୍ୟାନ୍ୟ ଯୋଜନାର ସାରାଂଶ।",
      nearTitle: "ନିକଟତମ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର ଖୋଜନ୍ତୁ 🧭",
      centerResults: "ପିନକୋଡ୍ ଦାଖଲ କରନ୍ତୁ ଏବଂ Find କ୍ଲିକ୍ କରନ୍ତୁ — ଲାଇଭ୍ OpenStreetMap ଡାଟା ବ୍ୟବହୃତ ହେବ। 🗺️",
      finding: "ଆସପାସ କେନ୍ଦ୍ର ଖୋଜାଯାଉଛି",
      noresults: "କୌଣସି କେନ୍ଦ୍ର ମିଳିଲା ନାହିଁ ।",
      apifail: "ଲାଇଭ୍ ଡାଟା ଆଣିବାରେ ଅସୁବିଧା ହେଲା।"
    }
  };
  
  // ---------- language UI ----------
  function setLanguage(lang){
    const t = translations[lang] || translations.en;
    document.getElementById('title').textContent = t.title;
    document.getElementById('subtitle').textContent = t.subtitle;
    document.getElementById('heroTitle').textContent = t.heroTitle;
    document.getElementById('heroText').textContent = t.heroText;
    document.getElementById('alertTitle').textContent = t.alertTitle;
    document.getElementById('alertText').textContent = t.alertText;
    document.getElementById('card1').textContent = t.card1;
    document.getElementById('card1txt').textContent = t.card1txt;
    document.getElementById('card2').textContent = t.card2;
    document.getElementById('card2txt').textContent = t.card2txt;
    document.getElementById('card3').textContent = t.card3;
    document.getElementById('card3txt').textContent = t.card3txt;
    document.getElementById('card4').textContent = t.card4;
    document.getElementById('card4txt').textContent = t.card4txt;
    document.getElementById('nearTitle').textContent = t.nearTitle;
    document.getElementById('centerResults').textContent = t.centerResults;
  }
  document.getElementById('lang').addEventListener('change', (e)=> setLanguage(e.target.value));
  setLanguage('en');
  
  // ---------- UI helpers ----------
  document.getElementById('dismissAlert').addEventListener('click', () => {
    document.getElementById('alertBanner').style.display = 'none';
    localStorage.setItem('alertDismissed', 'yes');
  });
  if(localStorage.getItem('alertDismissed') === 'yes'){
    document.getElementById('alertBanner').style.display = 'none';
  }
  document.querySelectorAll('.acc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const panel = btn.nextElementSibling;
      const open = panel.style.display === 'block';
      document.querySelectorAll('.acc-panel').forEach(p=>p.style.display='none');
      panel.style.display = open ? 'none' : 'block';
    });
  });
  
  // ---------- Leaflet map init (set up but do not show until we have coordinates) ----------
  let map = null;
  let markersLayer = null;
  
  function initMap(lat=20.5937, lon=78.9629, zoom=5) {
    if(!map){
      map = L.map('map', {zoomControl:true, attributionControl:true}).setView([lat, lon], zoom);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      markersLayer = L.layerGroup().addTo(map);
    } else {
      map.setView([lat, lon], zoom);
      markersLayer.clearLayers();
    }
    document.getElementById('mapContainer').style.display = 'block';
  }
  
  // ---------- Nominatim geocode ----------
  async function geocode(query){
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`;
    try{
      const res = await fetch(url, {headers: {'Accept-Language':'en'}});
      if(!res.ok) throw new Error('Geocode failed');
      const data = await res.json();
      if(data && data.length>0){
        // prefer exact postal code or city; choose first for simplicity
        return {lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), display_name: data[0].display_name};
      }
      return null;
    }catch(err){
      console.warn('geocode error', err);
      return null;
    }
  }
  
  // ---------- Overpass POI search ----------
  async function searchNearbyPOIs(lat, lon, radius=5000){
    // Overpass QL: search nodes/ways/relations with amenity=hospital|clinic|doctors|pharmacy
    const query = `
      [out:json][timeout:25];
      (
        node(around:${radius},${lat},${lon})[amenity~"hospital|clinic|doctors|pharmacy"];
        way(around:${radius},${lat},${lon})[amenity~"hospital|clinic|doctors|pharmacy"];
        relation(around:${radius},${lat},${lon})[amenity~"hospital|clinic|doctors|pharmacy"];
      );
      out center;`;
    const url = 'https://overpass-api.de/api/interpreter';
    try{
      const res = await fetch(url, {
        method: 'POST',
        body: query,
        headers: {'Content-Type':'text/plain;charset=UTF-8'}
      });
      if(!res.ok) throw new Error('Overpass failed');
      const data = await res.json();
      return data.elements || [];
    }catch(err){
      console.warn('overpass error', err);
      throw err;
    }
  }
  
  // ---------- display results in UI and map ----------
  function showResultsOnUI(elements, centerName, lang='en'){
    const t = translations[lang] || translations.en;
    const resultsDiv = document.getElementById('centerResults');
    if(!elements || elements.length === 0){
      resultsDiv.innerHTML = `<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,0.02)">${t.noresults}</div>`;
      return;
    }
    // build list
    const itemsHtml = elements.map(el=>{
      const name = el.tags && (el.tags.name || el.tags['official_name']) ? (el.tags.name || el.tags['official_name']) : (el.tags && el.tags.amenity ? el.tags.amenity : 'Health Center');
      const addr = (el.tags && (el.tags['addr:full'] || el.tags['addr:street'] || el.tags['addr:city'])) ? `${el.tags['addr:street'] || ''} ${el.tags['addr:city'] || ''}`.trim() : (el.tags && el.tags['contact:phone'] ? 'Phone available' : '');
      const phone = el.tags && (el.tags.phone || el.tags['contact:phone']) ? (el.tags.phone || el.tags['contact:phone']) : '';
      const lat = el.lat || (el.center && el.center.lat);
      const lon = el.lon || (el.center && el.center.lon);
      return {name, addr, phone, lat, lon, raw: el};
    });
  
    resultsDiv.innerHTML = itemsHtml.map(it => `
      <div style="padding:8px;border-radius:8px;margin-bottom:6px;background:rgba(255,255,255,0.02)">
        <strong>${escapeHtml(it.name)}</strong><br>
        ${it.addr ? escapeHtml(it.addr)+'<br>' : '' }
        ${it.phone ? '📞 '+escapeHtml(it.phone) + '<br>' : ''}
        <button data-lat="${it.lat}" data-lon="${it.lon}" class="center-focus-btn">Show on map</button>
      </div>
    `).join('');
  
    // attach focus buttons
    document.querySelectorAll('.center-focus-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const la = parseFloat(btn.getAttribute('data-lat')), lo = parseFloat(btn.getAttribute('data-lon'));
        if(!isNaN(la) && !isNaN(lo) && map){
          map.setView([la,lo],15);
        }
      });
    });
  
    // add markers
    if(!map){
      initMap(itemsHtml[0].lat, itemsHtml[0].lon, 13);
    }
    markersLayer.clearLayers();
    itemsHtml.forEach(it=>{
      if(it.lat && it.lon){
        const popup = `<strong>${escapeHtml(it.name)}</strong><br>${escapeHtml(it.addr || '')}${it.phone ? '<br>📞 '+escapeHtml(it.phone) : ''}`;
        L.marker([it.lat, it.lon]).addTo(markersLayer).bindPopup(popup);
      }
    });
    // fit bounds
    const coords = itemsHtml.filter(it=>it.lat && it.lon).map(it=>[it.lat, it.lon]);
    if(coords.length>0){
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds.pad(0.3));
    }
  }
  
  // simple helper to escape HTML when injecting into DOM
  function escapeHtml(s){
    if(!s) return '';
    return s.replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]);});
  }
  
  // ---------- orchestrator: geocode -> overpass -> display ----------
  async function findAndDisplayCenters(queryStr, lang='en'){
    const t = translations[lang] || translations.en;
    const resultsDiv = document.getElementById('centerResults');
    resultsDiv.innerHTML = `<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,0.02)">${t.finding} "${escapeHtml(queryStr)}"...</div>`;
    // geocode
    const g = await geocode(queryStr);
    if(!g){
      resultsDiv.innerHTML = `<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,0.02)">${t.apifail}</div>`;
      return;
    }
    try{
      // init map centered on geocoded point (zoom higher)
      initMap(g.lat, g.lon, 13);
      // Overpass search within radius (5km default)
      const elements = await searchNearbyPOIs(g.lat, g.lon, 5000);
      showResultsOnUI(elements, g.display_name, lang);
    }catch(err){
      resultsDiv.innerHTML = `<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,0.02)">${t.apifail}</div>`;
    }
  }
  
  // ---------- wire Find button ----------
  document.getElementById('findBtn').addEventListener('click', ()=>{
    const q = document.getElementById('pincode').value.trim();
    const lang = document.getElementById('lang').value || 'en';
    if(!q){
      document.getElementById('centerResults').textContent = (translations[lang] || translations.en).centerResults;
      return;
    }
    findAndDisplayCenters(q, lang);
  });
  
  // ---------- CHATBOT integration (reuses geocode+overpass when relevant) ----------
  const chatWidget = document.getElementById('chatWidget');
  const chatToggle = document.getElementById('chatToggle');
  const closeChat = document.getElementById('closeChat');
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  
  chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('closed');
    chatWidget.setAttribute('aria-hidden', chatWidget.classList.contains('closed'));
  });
  closeChat.addEventListener('click', ()=>{
    chatWidget.classList.add('closed');
    chatWidget.setAttribute('aria-hidden', true);
  });
  
  function appendMessage(text, cls='bot-msg'){
    const d = document.createElement('div');
    d.className = cls;
    d.textContent = text;
    chatBody.appendChild(d);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  
  function simpleBotReply(message){
    message = message.toLowerCase().trim();
    const pinMatch = message.match(/(\b\d{5,6}\b)/);
    if(pinMatch){
      const p = pinMatch[1];
      // trigger live search + also reply
      findAndDisplayCenters(p, document.getElementById('lang').value || 'en');
      return {type:'text', text: `Searching for centers near pincode ${p} — results shown below on the map.`};
    }
    if(message.includes('pincode') && message.split(' ').length>1){
      const p = message.split(' ').pop();
      findAndDisplayCenters(p, document.getElementById('lang').value || 'en');
      return {type:'text', text: `Searching for centers near ${p} — results shown below on the map.`};
    }
    if(message.includes('mumbai') || message.includes('kolkata') || message.includes('delhi')){
      const city = message.includes('mumbai') ? 'Mumbai' : (message.includes('kolkata') ? 'Kolkata' : 'New Delhi');
      findAndDisplayCenters(city, document.getElementById('lang').value || 'en');
      return {type:'text', text: `Searching for centers near ${city} — results shown below on the map.`};
    }
  
    const redFlags = ['bleeding','breathless','shortness of breath','unconscious','severe pain','chest pain','black vomit'];
    for(const rf of redFlags){
      if(message.includes(rf)) return {type:'text', text: "🚨 This sounds serious. If someone is breathless, unconscious, or has severe bleeding/chest pain — call emergency services immediately (108/112)."};
    }
  
    const mapping = [
      {keys:['fever','body ache','chills','headache'], reply: "It may be a viral fever or flu. Rest, hydrate, take paracetamol for fever. If high fever or red flags, see a doctor."},
      {keys:['dengue','joint pain','rash','platelet'], reply: "Dengue causes high fever + severe joint pain. Get tested (NS1/IgM). Maintain hydration and seek medical attention for warning signs."},
      {keys:['cough','cold','sore throat'], reply: "Sounds like common cold or flu. Rest, fluids, steam inhalation, consult if symptoms worsen or breathing difficulty occurs."},
      {keys:['vaccine','vaccination','booster'], reply: "Vaccines: follow national schedule at public health centers. Seasonal flu vaccines recommended for elderly and high-risk groups."},
      {keys:['govt','scheme','ayushman'], reply: "Ayushman Bharat provides hospitalization cover for eligible families. Visit local health center for enrollment and details."},
      {keys:['nearby','center','hospital'], reply: "Type a pincode (e.g., 110001) or city name (e.g., Mumbai) and I'll find nearby centers for you."}
    ];
  
    for(const m of mapping){
      for(const k of m.keys){
        if(message.includes(k)) return {type:'text', text: m.reply};
      }
    }
    return {type:'text', text: "I couldn't identify that exactly. Try: 'fever', 'dengue', 'vaccine', or enter a pincode (eg. 110001) to find centers."};
  }
  
  function handleUserMessage(msg){
    appendMessage(msg, 'user-msg');
    const reply = simpleBotReply(msg);
    if(typeof reply === 'string') appendMessage(reply, 'bot-msg');
    else if(reply.type === 'text') appendMessage(reply.text, 'bot-msg');
  }
  
  sendBtn.addEventListener('click', ()=>{
    const v = chatInput.value.trim();
    if(!v) return;
    handleUserMessage(v);
    chatInput.value = '';
  });
  chatInput.addEventListener('keypress', (e)=>{ if(e.key==='Enter') sendBtn.click(); });
  
  // close chat on outside click (mobile friendly)
  document.addEventListener('click', (e) => {
    const cw = document.getElementById('chatWidget');
    if(!cw.contains(e.target) && window.innerWidth < 800) {
      cw.classList.add('closed');
    }
  });
  