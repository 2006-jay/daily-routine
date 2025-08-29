// Initial Routine Data
let routineData = [
  {time:"6:00 AM", task:"Wake up, drink warm water + 5 soaked almonds + 1 walnut", type:"morning"},
  {time:"6:15-7:00 AM", task:"Workout (home/gym)", type:"morning"},
  {time:"7:15 AM", task:"Breakfast: 1 glass milk + oats/poha/upma + 1 banana OR 4 idlis with sambhar + chutney", type:"morning"},
  {time:"9:00 AM - 4:30 PM", task:"College Time", type:"college"},
  {time:"5:00 PM", task:"Snack: Banana shake / peanut butter bread / nuts + dates", type:"evening"},
  {time:"5:30 PM", task:"Business Work", type:"evening"},
  {time:"7:30-8:00 PM", task:"Dinner: 2–3 rotis + sabzi + dal + paneer/soy chunks. Salad + curd", type:"evening"},
  {time:"9:30 PM", task:"Light walk (10 min)", type:"night"},
  {time:"10:00 PM", task:"Snack: Warm milk + 2 dates / small handful of nuts", type:"night"},
  {time:"10:30 PM", task:"Sleep", type:"night"}
];

// Elements
const routineContainer = document.getElementById('routineCards');
const dailyModal = document.getElementById('dailyModal');
const modalTasks = document.getElementById('modalTasks');
const modalDate = document.getElementById('modalDate');
const closeBtn = document.querySelector('.closeBtn');
const datePicker = document.getElementById('datePicker');
const todayBtn = document.getElementById('todayBtn');
const homeBtn = document.getElementById('homeBtn');
const darkModeToggle = document.getElementById('darkModeToggle');

let currentDate = new Date();

// --- Functions ---

function renderRoutine(date=currentDate){
  routineContainer.innerHTML = '';
  routineData.forEach((item, index)=>{
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `<h3>${item.time}</h3><p>${item.task}</p><button onclick="toggleComplete(${index})">✔️</button>`;
    routineContainer.appendChild(card);
  });
  setupNotifications(date);
}

function toggleComplete(index){
  const card = routineContainer.children[index];
  card.classList.toggle('completed');
}

function openModal(date=currentDate){
  modalDate.textContent = date.toDateString();
  modalTasks.innerHTML='';
  routineData.forEach((item,index)=>{
    const div = document.createElement('div');
    div.classList.add('task');
    div.innerHTML = `<span>${item.time} - ${item.task}</span><button onclick="toggleModalComplete(this)">✔️</button>`;
    modalTasks.appendChild(div);
  });
  dailyModal.style.display='flex';
}

function toggleModalComplete(btn){
  const taskDiv = btn.parentElement;
  taskDiv.classList.toggle('completed');
}

closeBtn.addEventListener('click', ()=>dailyModal.style.display='none');

datePicker.addEventListener('change', (e)=>{
  currentDate = new Date(e.target.value);
  renderRoutine(currentDate);
});

todayBtn.addEventListener('click', ()=>{
  currentDate = new Date();
  datePicker.valueAsDate = currentDate;
  renderRoutine(currentDate);
});

homeBtn.addEventListener('click', ()=>{
  currentDate = new Date();
  renderRoutine(currentDate);
});

// Dark Mode
darkModeToggle.addEventListener('change', ()=>{
  document.body.classList.toggle('dark');
});

// --- Enhanced Notifications ---
function setupNotifications(date){
  if(!("Notification" in window)){
    alert("This browser does not support notifications.");
    return;
  }
  if(Notification.permission !== "granted"){
    Notification.requestPermission();
  }

  routineData.forEach(item => {
    // Use first time if range exists
    const timeText = item.time.split('-')[0].trim();
    const timeParts = timeText.match(/(\d{1,2}):(\d{2})\s?(AM|PM)?/);

    if(timeParts){
      let hour = parseInt(timeParts[1]);
      const min = parseInt(timeParts[2]);
      if(timeParts[3]==='PM' && hour<12) hour+=12;
      if(timeParts[3]==='AM' && hour===12) hour=0;

      // Function to show notification and schedule next day
      const notifyTask = () => {
        new Notification("Task Reminder", {
          body: `${item.time} - ${item.task}`,
          icon: '' // Optional: add icon URL
        });

        // Schedule next day
        const nextNotif = new Date();
        nextNotif.setDate(nextNotif.getDate() + 1);
        nextNotif.setHours(hour, min, 0, 0);
        const diff = nextNotif - new Date();
        setTimeout(notifyTask, diff);
      };

      // Calculate first notification
      let notifDate = new Date();
      notifDate.setHours(hour, min, 0, 0);
      if(notifDate < new Date()) notifDate.setDate(notifDate.getDate() + 1);
      const diff = notifDate - new Date();

      setTimeout(notifyTask, diff);
    }
  });
}



// Initial Render
datePicker.valueAsDate = currentDate;
renderRoutine(currentDate);
