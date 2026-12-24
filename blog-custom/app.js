const posts = [
  ['Work', 'A quieter way to plan your week', '12 May 2026',
    'On Sunday evening I used to make a beautiful list. By Tuesday, it looked like a record of everything I had failed to do. The trouble started with the blank page. It had far more room than my calendar.',
    'Now I open the calendar first. I block out meetings, errands, travel and the slow half hour I need after a long call. Then I look for the two stretches of time when I can really concentrate.',
    'I give each stretch a single job with a visible finish line. “Send the first draft to Priya” fits into Tuesday morning. “Make progress on the proposal” can swallow a week.',
    'Try planning just those two stretches this Sunday. Leave one other stretch empty. By Wednesday you’ll probably know what it’s for.'],
  ['Habits', 'The small ritual that ends my workday', '28 April 2026',
    'The last thing I do before closing my laptop is leave a note for tomorrow. It takes less than a minute and saves me from opening six tabs to remember where I stopped.',
    'The note answers two questions. What did I just decide? What should I do first when I sit down again?',
    'Yesterday I wrote, “We’re keeping the shorter introduction. Read it aloud once, then send it.” That was enough to put the draft away for the evening.',
    'Leave the note where you’ll see it before your inbox. A scrap of paper on the keyboard works beautifully.'],
  ['Reflection', 'Before you say yes to the next thing', '14 April 2026',
    'An invitation to a new project arrives with its best parts already highlighted. The people sound interesting. The work feels fresh. The weekly meeting is still an abstraction.',
    'Before answering, I put that meeting on next week’s calendar, along with preparation and travel. Then I look at what moved. Is it a morning walk? A client deadline? Dinner with someone I miss?',
    'Sometimes the trade is worth making. Other times the exercise helps me offer something smaller, like a single review instead of a standing commitment.',
    'The next time an invitation excites you, give it a real place in your week before you answer.']
]
const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const content = $('#content')
const rates = {15: 499, 30: 899}
let duration = 15
let dates, day, time
const guest = {name:'',email:''}

function show(category, title, body) {
  content.innerHTML = '<small>' + category + '</small><h2 id="heading" tabindex="-1">' + title + '</h2>' + body
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('#heading').focus({preventScroll:true})
  content.querySelectorAll('[data-book]').forEach(button => button.onclick = start)
}
$('#close').onclick = () => dialog.close()
dialog.onclose = () => {
  guest.name = guest.email = ''
  content.replaceChildren()
}
const call = '<button class="cta wide" data-book>Book a call with Mira →</button>'
$('#about').onclick = () => show('About Fieldnotes', 'Hi, I’m Mira.',
  '<p>I’m a career coach based in Delhi. I write about the everyday decisions that shape our working lives.</p><p>Bring one question to a 15-minute call, or take 30 minutes to explore your options and map out a plan.</p>' + call)
posts.forEach(([topic,title,date,...paragraphs],i) => {
  const button = document.createElement('button')
  button.className = 'post'
  button.innerHTML = `<img src="${i+1}.webp" alt=""><div><small>${topic}</small><h3>${title}</h3><time>${date}</time></div>`
  button.onclick = () => show(topic,title,`<article><p class="byline">Mira Shah · ${date}</p><img src="${i+1}.webp" alt="">${paragraphs.map(text=>'<p>'+text+'</p>').join('')}</article>` + call)
  $('#posts').append(button)
})

function options(container, values, selected, render, choose) {
  container.replaceChildren()
  for (const value of values) {
    const button = document.createElement('button')
    button.innerHTML = render(value)
    button.setAttribute('aria-pressed', value === selected)
    button.onclick = () => {
      for (const item of container.children) item.setAttribute('aria-pressed', item === button)
      choose(value)
    }
    container.append(button)
  }
}
function durations(container) {
  options(container, Object.keys(rates).map(Number), duration,
    m => m+' min<b>₹'+rates[m]+'</b>', value => {
      duration = value
      if (dialog.open) {
        durations($('aside .choices'))
        updateTotal()
      }
    })
}
durations($('aside .choices'))
document.querySelectorAll('[data-book]').forEach(button => button.onclick = start)

const format = (date, settings) => date.toLocaleDateString('en-GB',{...settings,timeZone:'Asia/Kolkata'})
const fullDate = date => format(date,{weekday:'short',day:'numeric',month:'short',year:'numeric'})
function start() {
  dates = []
  for (let offset=1; dates.length<5; offset++) {
    const date = new Date(Date.now()+offset*86400000)
    if (!['Sat','Sun'].includes(format(date,{weekday:'short'}))) dates.push(date)
  }
  day = dates[0]
  time = null
  schedule()
}
function schedule() {
  show('Video call · Mira Shah','Book a session',`
    <div class="choices"></div>
    <h4>Select a date</h4><div class="dates"></div>
    <h4 id="when"></h4><div class="times"></div>
    <button id="next" class="cta wide"></button>
    <p class="note">Demo only. Times are shown in India Standard Time (UTC+5:30).</p>`)
  durations($('#content .choices'))
  options($('.dates'), dates, day, d => format(d,{weekday:'short'})+'<b>'+format(d,{day:'numeric'})+'</b>',
    d => {day=d; time=null; slots()})
  $('#next').onclick = checkout
  slots()
}
function slots() {
  $('#when').textContent = fullDate(day)+' · IST'
  const hours = dates.indexOf(day)%2 ? [11,12,14,15,17,18] : [9,10,11,14,16,17]
  options($('.times'),hours,time,h => clock(h),h => {time=h;updateTotal()})
  updateTotal()
}
function clock(h, minutes=0) {
  return (h%12||12)+':'+String(minutes).padStart(2,'0')+(h>=12?' PM':' AM')
}
function updateTotal() {
  $('#next').disabled = time === null
  $('#next').textContent = 'Continue · ₹'+rates[duration]+' →'
}
function summary() {
  return `<p>${fullDate(day)}<br>${clock(time)} – ${clock(time,duration)} IST</p>
    <div class="pair">${duration} min video call with Mira <strong>₹${rates[duration]}</strong></div>`
}
function checkout() {
  show('Demo checkout','Review your session',summary()+`
    <form autocomplete="off">
      <p class="note">Use sample details. This demo won’t charge you, send email or reserve a real appointment.</p>
      <label>Name<input required maxlength="70" placeholder="Alex Patel"></label>
      <label>Email<input type="email" required placeholder="alex@example.com"></label>
      <button class="cta wide">Simulate payment · ₹${rates[duration]}</button>
    </form>
    <button class="back">← Change session</button>`)
  const [name,email] = content.querySelectorAll('input')
  name.value = guest.name
  email.value = guest.email
  name.oninput = () => name.setCustomValidity(name.value.trim()?'':'Enter a name')
  $('.back').onclick = () => {
    guest.name = name.value
    guest.email = email.value
    schedule()
  }
  $('form').onsubmit = event => {
    event.preventDefault()
    show('Demo payment successful','Booking preview',summary()+
      '<p>Thanks, <strong id="guest"></strong>. This completes the demo. No payment was taken and no calendar event was created.</p><button class="cta wide" id="done">Return to journal</button>')
    $('#guest').textContent = name.value.trim()
    $('#done').onclick = () => dialog.close()
  }
}
