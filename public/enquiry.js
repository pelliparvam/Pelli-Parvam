(() => {
  const form = document.querySelector('#enquiry');
  if (!form) return;
  const status = document.querySelector('#status');
  const note = form.querySelector('.form-note, .editor-note');
  const submit = form.querySelector('button[type="submit"]');
  const text = {
    en: { note:'Your enquiry will be sent to Pelli Parvam.', sending:'Sending your enquiry…', success:'Thank you! Your enquiry has been received. We look forward to speaking with you.', error:'We could not send your enquiry. Please call +91 83281 71626 or email pelliparvam@gmail.com.', local:'Enquiries cannot be sent from this local preview. Please contact us by phone or email.', pastDate:'Please select today or a future date.' },
    te: { note:'మీ వివరాలు పెళ్లి పర్వంకు పంపబడతాయి.', sending:'మీ వివరాలు పంపుతున్నాం…', success:'ధన్యవాదాలు! మీ వివరాలు మాకు అందాయి. త్వరలో మీతో మాట్లాడాలని ఎదురుచూస్తున్నాం.', error:'మీ వివరాలు పంపలేకపోయాం. దయచేసి +91 83281 71626 కు కాల్ చేయండి లేదా pelliparvam@gmail.com కు ఇమెయిల్ చేయండి.', local:'ఈ లోకల్ ప్రివ్యూ నుంచి వివరాలు పంపలేము. దయచేసి ఫోన్ లేదా ఇమెయిల్ ద్వారా సంప్రదించండి.', pastDate:'దయచేసి ఈ రోజు లేదా రాబోయే తేదీని ఎంచుకోండి.' }
  };
  const current = () => text[document.documentElement.lang === 'te' ? 'te' : 'en'];
  const dateInput = form.querySelector('input[name="date"]');
  const localToday = () => {
    const date = new Date();
    return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
  };
  const validateDate = () => {
    if (!dateInput) return true;
    dateInput.min = localToday();
    const valid = !dateInput.value || dateInput.value >= dateInput.min;
    dateInput.setCustomValidity(valid ? '' : current().pastDate);
    return valid;
  };
  if (dateInput) {
    validateDate();
    dateInput.addEventListener('focus', validateDate);
    dateInput.addEventListener('input', validateDate);
    dateInput.addEventListener('change', validateDate);
  }
  const trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'bot-field'; trap.tabIndex = -1;
  trap.setAttribute('autocomplete','off'); trap.setAttribute('aria-hidden','true');
  trap.className = 'enquiry-trap'; form.append(trap);
  const privacy = document.createElement('p');
  const privacyLink = document.createElement('a');
  privacyLink.href = './pages.html?page=privacy';
  privacyLink.textContent = 'Privacy Notice';
  privacy.className = 'enquiry-privacy';
  privacy.append(privacyLink);
  form.insertBefore(privacy, status);
  const updateNote = () => {
    if(note) note.textContent = document.documentElement.lang === 'te'
      ? 'నేరుగా సంప్రదించాలనుకుంటే ఫోన్ చేయండి లేదా ఇమెయిల్ పంపండి.'
      : 'Prefer to reach us directly? Call or email us.';
    privacyLink.textContent = document.documentElement.lang === 'te' ? 'గోప్యతా వివరణ' : 'Privacy Notice';
  };
  updateNote();
  new MutationObserver(updateNote).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!validateDate()) { dateInput.reportValidity(); return; }
    if (location.protocol === 'file:' || ['localhost','127.0.0.1','::1'].includes(location.hostname)) {
      status.textContent = current().local; return;
    }
    const fields = new FormData(form);
    const body = new URLSearchParams();
    body.set('form-name','wedding-enquiry');
    body.set('bot-field',String(fields.get('bot-field') || ''));
    for (const name of ['name','contact','date','location','message']) body.set(name, String(fields.get(name) || '').trim());
    body.set('source', location.pathname.endsWith('pages.html') ? 'Contact page' : 'Homepage');
    if (!body.get('name') || !body.get('contact') || !body.get('message')) { status.textContent = current().error; return; }
    submit.disabled = true;
    status.textContent = current().sending;
    try {
      const response = await fetch('/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:body.toString() });
      if (!response.ok) throw new Error('Enquiry rejected');
      form.reset();
      status.textContent = current().success;
    } catch {
      status.textContent = current().error;
    } finally { submit.disabled = false; }
  });
})();
