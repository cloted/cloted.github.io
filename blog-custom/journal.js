const posts = [
  ['Architecture','The many lives of Delhi’s iron pillar','18 June 2026',
    'In the courtyard of the Quwwat-ul-Islam mosque stands an iron pillar with a Sanskrit inscription praising a king named Chandra. The inscription also describes the pillar as a standard dedicated to Vishnu. How did it come to stand in a mosque courtyard?',
    'Start with what the letters can tell us. Their shapes belong to a style of writing associated with the Gupta period. Scholars generally identify Chandra with Chandragupta II. That places the inscription centuries before construction began on the mosque in the late twelfth century.',
    'The harder question is how the pillar travelled. Its original location and the date of its move remain subjects of debate. A photograph fixes the pillar in one place at one moment. The inscription gives us a glimpse of another setting. The gap between them is where the research begins.',
    'Source note — J. F. Fleet, Inscriptions of the Early Gupta Kings and Their Successors, inscription 32.'],
  ['Cartography','Who drew the borders of Hindustan?','27 May 2026',
    'Open James Rennell’s Map of Hindoostan from 1782 and follow a river inland. At the coast, the eye finds a tangle of familiar features. Farther upstream, the apparent precision invites a question. Who actually travelled this route?',
    'Rennell surveyed Bengal for the East India Company. His wider map brought together observations from many travellers and earlier maps. The line engraved on paper conceals a chain of people who measured distances, supplied names and interpreted directions.',
    'Try comparing a place name on two editions. A spelling change might record a different informant, a correction by the engraver or a shift in transcription. Before treating it as evidence that the town changed, check the mapmaker’s accompanying notes.',
    'Source note — James Rennell, Memoir of a Map of Hindoostan, 1783.'],
  ['Material culture','What a worn coin can tell us','10 May 2026',
    'A coin with a blurred face can be a frustrating museum object. Turn it over. The surviving edge of a legend may preserve a title, and the shape of a letter may help identify the script.',
    'Some coins of the Indo-Greek king Menander carry Greek on one face and a Prakrit language written in Kharoshthi on the other. The two inscriptions offer different ways of presenting royal authority on an object small enough to pass from hand to hand.',
    'It is tempting to imagine every shopper reading both sides. The coin cannot tell us that. To investigate how far it travelled, look for its findspot and the other coins recovered alongside it. A catalogue entry without that information leaves a different set of questions open.',
    'Collection to explore — British Museum, coins of Menander I.'],
  ['Maritime history','Pepper, ports and a sailing manual','22 April 2026',
    'The anonymous author of the Periplus of the Erythraean Sea had practical concerns. Which ports could receive large ships? What cargo would sell? When should a captain sail?',
    'The first-century Greek text describes pepper leaving ports on the southwest coast of India. Its account of Muziris includes a striking logistical detail. Ships lay offshore and smaller craft carried goods between ship and land.',
    'That detail changes where we look for traces of trade. A harbour might leave evidence along a riverbank, on a beach and beneath the sea. The name in a text alone cannot settle the identification of an archaeological site.',
    'Source note — Periplus of the Erythraean Sea, sections 53–56.'],
  ['Oral history','How to read a family photograph','3 April 2026',
    'Begin with the back. A studio stamp, an address or a pencilled dedication may be the only surviving record of where a photograph was printed. Photograph both sides before removing anything from an album.',
    'Ask relatives separately what they remember. An open question such as “Where did you first see this picture?” can recover the history of the print itself. Record the date of each conversation and ask permission before sharing it.',
    'If two cousins disagree about the occasion, keep both accounts. A later reprint may have circulated at a wedding even though the original portrait was made years earlier. Those two memories can describe different moments in the life of the same image.'],
  ['Epigraphy','Ashoka’s messages in many languages','19 March 2026',
    'At Kandahar an inscription associated with Ashoka presents a message in Greek and Aramaic. Elsewhere across South Asia his edicts survive in several regional forms of Prakrit.',
    'A script and a language are different clues. Brahmi and Kharoshthi are writing systems. Looking at the script tells us something about scribal practice, while a comparison of vocabulary can reveal how an idea was expressed for a particular audience.',
    'In the Greek portion at Kandahar, the word eusebeia is often translated as piety. Compare it with the term dhamma in other edicts. What would a reader familiar with Greek ideas of duty hear in that choice of word?',
    'Source note — Kandahar bilingual rock inscription, third century BCE.']
]
const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const content = $('#content')
const rates = {15: 499, 30: 899, 45: 1299, 60: 1699}
let duration = 15
let day, time, month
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
const call = '<button class="cta wide" data-book>Schedule a meeting →</button>'
$('#about').onclick = () => show('About xyz', 'Hi, I’m xyz.',
  '<p>I write about how historians use inscriptions, maps and everyday objects to reconstruct the past.</p><p>Book a research conversation to discuss a primary source, your reading list or a project you’re starting.</p>' + call)
const images = [
  ['pillar', 'Iron pillar at Delhi, historical engraving', 61178],
  ['map', 'Map of India from a history of architecture', 61178],
  ['coins', 'Indo-Greek coins, plate II of The Coins of India', 75542],
  ['periplus', 'Title page of McCrindle’s translation of the Periplus', 55054],
  ['family', 'A grandfather with his sons and grandchildren', 27886],
  ['ashoka', 'Inscription from the Mathia pillar', 52177]
]
posts.forEach(([topic,title,date,...paragraphs],i) => {
  const [file, caption, book] = images[i]
  const button = document.createElement('button')
  button.className = 'post'
  button.innerHTML = `<img src="${file}.jpg" alt=""><div><small>${topic}</small><h3>${title}</h3><time>${date}</time></div>`
  button.onclick = () => show(topic,title,`<article><p class="byline">xyz · ${date}</p><img src="${file}.jpg" alt="${caption}"><a class="credit" href="https://www.gutenberg.org/ebooks/${book}" target="_blank" rel="noopener">${caption} · Source</a>${paragraphs.map(text=>'<p>'+text+'</p>').join('')}</article>` + call)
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
const format = (date, settings) => date.toLocaleDateString('en-GB',{...settings,timeZone:'Asia/Kolkata'})
const fullDate = date => format(date,{weekday:'short',day:'numeric',month:'short',year:'numeric'})
function clock(h, minutes=0) {
  h += Math.floor(minutes/60)
  minutes %= 60
  return (h%12||12)+':'+String(minutes).padStart(2,'0')+(h>=12?' PM':' AM')
}
function summary() {
  return `<p>${fullDate(day)}<br>${clock(time)} – ${clock(time,duration)} IST</p>
    <div class="pair">${duration} min meeting with xyz <strong>₹${rates[duration].toLocaleString("en-IN")}</strong></div>`
}
function checkout() {
  show('Demo checkout','Review your session',summary()+`
    <form autocomplete="off">
      <p class="note">Use sample details. This demo won’t charge you, send email or reserve a real appointment.</p>
      <label>Name<input required maxlength="70" placeholder="Alex Patel"></label>
      <label>Email<input type="email" required placeholder="alex@example.com"></label>
      <button class="cta wide">Simulate payment · ₹${rates[duration].toLocaleString("en-IN")}</button>
    </form>
    <button class="back">← Change session</button>`)
  const [name,email] = content.querySelectorAll('input')
  name.value = guest.name
  email.value = guest.email
  name.oninput = () => name.setCustomValidity(name.value.trim()?'':'Enter a name')
  $('.back').onclick = () => {
    guest.name = name.value
    guest.email = email.value
    start()
  }
  $('form').onsubmit = event => {
    event.preventDefault()
    show('Demo payment successful','Booking preview',summary()+
      '<p>Thanks, <strong id="guest"></strong>. This completes the demo. No payment was taken and no calendar event was created.</p><button class="cta wide" id="done">Return to journal</button>')
    $('#guest').textContent = name.value.trim()
    $('#done').onclick = () => dialog.close()
  }
}

// Treat calendar dates as UTC midnights, with today determined in Kolkata.
const now = new Date(Date.now() + 330 * 60000)
const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
const available = d => d > today && d.getUTCDay() % 6 !== 0
const first = new Date(today)
do { first.setUTCDate(first.getUTCDate()+1) } while (!available(first))
day = first
time = null
const monthStart = (d, offset=0) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth()+offset, 1))
month = monthStart(first)
const calendar = document.createElement('div')
const field = selector => calendar.querySelector(selector)
calendar.innerHTML = `
  <h4>Duration</h4><div class="choices"></div>
  <div class="month"><button aria-label="Previous month">‹</button><strong aria-live="polite"></strong><button aria-label="Next month">›</button></div>
  <div class="week">${'Mo Tu We Th Fr Sa Su'.split(' ').map(d=>'<div>'+d+'</div>').join('')}</div>
  <div class="dates"></div>
  <h4 id="when"></h4><div class="times"></div>
  <button id="next" class="cta wide" disabled>Review session →</button>`
function start() {
  show('Research · xyz','Schedule a meeting','')
  content.append(calendar)
}
function renderMonth() {
  field('.month strong').textContent = format(month,{month:'long',year:'numeric'})
  field('.month button').disabled = +month === +monthStart(first)
  field('.month button:last-child').disabled = +month === +monthStart(first,11)
  const grid = field('.dates')
  grid.replaceChildren()
  for(let d=new Date(month);d.getUTCMonth()===month.getUTCMonth();d.setUTCDate(d.getUTCDate()+1)){
    const date = new Date(d)
    const button = document.createElement('button')
    button.textContent = date.getUTCDate()
    if(date.getUTCDate()===1) button.style.gridColumnStart = (date.getUTCDay()+6)%7+1
    button.disabled = !available(date)
    button.setAttribute('aria-label',fullDate(date))
    button.setAttribute('aria-pressed',+date===+day)
    button.onclick = () => {
      day = date
      time = null
      grid.querySelector('[aria-pressed=true]').setAttribute('aria-pressed',false)
      button.setAttribute('aria-pressed',true)
      slots()
    }
    grid.append(button)
  }
  slots()
}
calendar.querySelectorAll('.month button').forEach((button,i)=>button.onclick=()=>{
  month = monthStart(month,i?1:-1)
  day = new Date(month)
  while(!available(day)) day.setUTCDate(day.getUTCDate()+1)
  time = null
  renderMonth()
})
function slots() {
  field('#when').textContent = fullDate(day)+' · IST (UTC+5:30)'
  const hours = day.getUTCDate()%2 ? [10,11,14,15,17,18] : [9,10,11,14,16,17]
  options(field('.times'),hours,time,h=>clock(h),h=>{time=h;updateTotal()})
  updateTotal()
}
function updateTotal(){
  field('#next').disabled = time === null
  field('#next').textContent = time === null ? 'Select a time' : 'Review session · ₹'+rates[duration].toLocaleString('en-IN')+' →'
}
options(field('.choices'),Object.keys(rates).map(Number),duration,m=>m+' min',m=>{duration=m;updateTotal()})
field('#next').onclick = checkout
document.querySelectorAll('[data-book]').forEach(button => button.onclick = start)
renderMonth()
