import './style.css';

const topics = ['نماز کی پابندی','والدین کے حقوق','سچ بولنا','امانت داری','صفائی','پڑوسیوں کے حقوق','غصہ پر قابو','صدقہ','مسکراہٹ','ذکر اللہ','درود شریف','قرآن کی تلاوت','علم حاصل کرنا','حلال رزق','یتیم کی کفالت','معافی','صبر','شکر','حسن اخلاق','زبان کی حفاظت','غیبت سے بچنا','وعدہ پورا کرنا','سلام پھیلانا','مہمان نوازی','رحم دلی','تکبر سے بچنا','وقت کی قدر','دعا','رمضان','روزے کے آداب','مسجد کے آداب','تجارت میں دیانت','کمزوروں کی مدد','جانوروں پر رحم','رشتہ داروں سے حسن سلوک','توکل','نرمی','قرض کی ادائیگی','فجر کی نماز','تہجد','وضو کے آداب','دعوت میں حکمت'];
const $ = id => document.getElementById(id);

function fill(query = '') {
  $('topic').innerHTML = '';
  topics.filter(topic => topic.includes(query)).forEach(topic => {
    const option = document.createElement('option');
    option.value = topic;
    option.textContent = topic;
    $('topic').append(option);
  });
}

fill();
$('search').oninput = event => fill(event.target.value.trim());

$('draft').onclick = () => {
  const hadith = $('hadith').value.trim();
  const source = $('source').value.trim();
  const grade = $('grade').value;
  const topic = $('topic').value;

  if (!hadith || !source || grade === 'درجہ درج کریں') {
    $('status').textContent = 'Please enter the exact Hadith text, its reference and authenticity grade.';
    return;
  }

  $('hook').value = 'کیا آپ جانتے ہیں کہ ایک حدیث ہمیں ' + topic + ' کے بارے میں کیا خوبصورت سبق دیتی ہے؟ آئیے سمجھتے ہیں۔';
  $('script').value = 'موضوع: ' + topic + '\n\nحدیث کا اصل متن:\n' + hadith + '\n\nحوالہ: ' + source + '\nدرجۂ صحت: ' + grade + '\n\nآسان اردو میں سبق: اس حدیث سے ہمیں ' + topic + ' کی اہمیت سمجھنے اور اپنی روزمرہ زندگی میں اس پر عمل کرنے کی ترغیب ملتی ہے۔ اس کی تشریح کسی مستند عالم سے ضرور جانچیں۔';
  $('status').textContent = 'Urdu draft created. Please review it carefully before approval.';
};

$('approve').onclick = () => {
  $('status').textContent = $('script').value.trim() && $('source').value.trim()
    ? 'Script approved. Video rendering is not available in this prototype yet.'
    : 'Please create and review the script, and enter its Hadith reference first.';
};

$('speak').onclick = () => {
  if (!('speechSynthesis' in window)) {
    $('status').textContent = 'Urdu speech is not supported by this device or browser.';
    return;
  }

  const text = $('script').value || $('hook').value || 'السلام علیکم، آئیے آج ایک اچھی بات سیکھتے ہیں۔';
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const urduVoice = voices.find(voice => voice.lang.toLowerCase() === 'ur-in')
    || voices.find(voice => voice.lang.toLowerCase().startsWith('ur'));
  utterance.lang = 'ur-IN';
  if (urduVoice) utterance.voice = urduVoice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};
