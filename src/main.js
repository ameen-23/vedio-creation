import './style.css';

const topics = [
  ['Prayer','नमाज़'],['Respecting Parents','माँ-बाप की इज़्ज़त'],['Speaking the Truth','सच बोलना'],['Trustworthiness','ईमानदारी'],['Cleanliness','सफ़ाई'],['Rights of Neighbours','पड़ोसियों के हक़'],['Controlling Anger','ग़ुस्से पर काबू'],['Charity','सदक़ा'],['Kindness and Smiling','मुस्कुराना और मेहरबानी'],['Remembering Allah','अल्लाह का ज़िक्र'],['Sending Salawat','दरूद शरीफ़'],['Reading the Quran','क़ुरआन पढ़ना'],['Seeking Knowledge','इल्म हासिल करना'],['Halal Earnings','हलाल रोज़ी'],['Caring for Orphans','यतीमों की मदद'],['Forgiveness','माफ़ करना'],['Patience','सब्र'],['Gratitude','शुक्र'],['Good Character','अच्छे अख़लाक़'],['Guarding the Tongue','ज़ुबान की हिफ़ाज़त'],['Avoiding Backbiting','ग़ीबत से बचना'],['Keeping Promises','वादा निभाना'],['Spreading Greetings','सलाम फैलाना'],['Hospitality','मेहमाननवाज़ी'],['Compassion','रहमदिली'],['Avoiding Arrogance','तकब्बुर से बचना'],['Valuing Time','वक़्त की क़द्र'],['Dua','दुआ'],['Ramadan','रमज़ान'],['Fasting Etiquette','रोज़े के आदाब'],['Mosque Etiquette','मस्जिद के आदाब'],['Honesty in Business','कारोबार में ईमानदारी'],['Helping the Weak','कमज़ोरों की मदद'],['Kindness to Animals','जानवरों पर रहम'],['Family Ties','रिश्तेदारों से अच्छा बर्ताव'],['Trust in Allah','अल्लाह पर भरोसा'],['Gentleness','नर्मी'],['Repaying Debts','कर्ज़ चुकाना'],['Fajr Prayer','फ़ज्र की नमाज़'],['Tahajjud','तहज्जुद'],['Wudu Etiquette','वुज़ू के आदाब'],['Wisdom in دعوت','समझदारी से दावत देना']
];
const $ = id => document.getElementById(id);
let selectedTopic = topics[0];

function fill(query = '') {
  $('topic').innerHTML = '';
  topics.filter(([en]) => en.toLowerCase().includes(query.toLowerCase())).forEach(([en, hi]) => {
    const option = document.createElement('option');
    option.value = en;
    option.textContent = en;
    $('topic').append(option);
  });
  if ($('topic').options.length) selectedTopic = topics.find(([en]) => en === $('topic').value) || topics[0];
}
fill();
$('search').oninput = event => fill(event.target.value.trim());
$('topic').onchange = () => { selectedTopic = topics.find(([en]) => en === $('topic').value) || topics[0]; };

$('draft').onclick = () => {
  const hadith = $('hadith').value.trim();
  const source = $('source').value.trim();
  const grade = $('grade').value;
  const topic = topics.find(([en]) => en === $('topic').value) || topics[0];

  if (!hadith || !source || !grade) {
    $('status').textContent = 'Please enter the exact Hadith text, its reference and authenticity grade.';
    return;
  }

  $('hook').value = 'A beautiful Hadith teaches us an important lesson about ' + topic[0] + '.';
  $('script').value = 'TOPIC: ' + topic[0] + '\n\nHADITH (exact text supplied by the user):\n' + hadith + '\n\nREFERENCE: ' + source + '\nAUTHENTICITY: ' + grade + '\n\nLESSON: This teaching reminds us of the importance of ' + topic[0] + '. Let us apply this lesson in our daily lives. Please check the explanation with a qualified scholar.';
  $('narration').value = 'अस्सलामु अलैकुम।\n\nआज हम ' + topic[1] + ' के बारे में एक खूबसूरत बात सीखेंगे।\n\nइस हदीस से हमें ' + topic[1] + ' की अहमियत समझ में आती है। हमें इस अच्छी सीख को अपनी रोज़मर्रा की ज़िंदगी में अपनाने की कोशिश करनी चाहिए।\n\nहदीस का सही मतलब और उसकी तशरीह किसी भरोसेमंद आलिम से ज़रूर जाँच लें।\n\nअल्लाह हमें अच्छी बातों पर अमल करने की तौफ़ीक़ अता फ़रमाए। आमीन।';
  $('status').textContent = 'English video text and Hindi voice script created. Review both before approval.';
};

$('approve').onclick = () => {
  $('status').textContent = $('script').value.trim() && $('narration').value.trim() && $('source').value.trim()
    ? 'Scripts approved. MP4 video rendering is not available in this prototype yet.'
    : 'Please generate and review both scripts, and enter the Hadith reference first.';
};

$('speak').onclick = () => {
  if (!('speechSynthesis' in window)) {
    $('status').textContent = 'Speech playback is not supported by this device or browser.';
    return;
  }
  const spokenText = $('narration').value || 'नमस्ते। आज हम एक अच्छी बात सीखेंगे।';
  const utterance = new SpeechSynthesisUtterance(spokenText);
  const voices = window.speechSynthesis.getVoices();
  const hindiVoice = voices.find(voice => voice.lang.toLowerCase() === 'hi-in')
    || voices.find(voice => voice.lang.toLowerCase().startsWith('hi'));
  utterance.lang = 'hi-IN';
  if (hindiVoice) utterance.voice = hindiVoice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};
