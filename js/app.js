var events = [];
var rsvps = [];

function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      events = data;
      var savedRsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
      for (var i = 0; i < savedRsvps.length; i++) {
        for (var j = 0; j < events.length; j++) {
          if (events[j].title === savedRsvps[i].event && events[j].spotsLeft > 0) {
            events[j].spotsLeft--;
          }
        }
      }
      sortEvents();
      renderEvents(events);
      fillEventSelect();
    })
    .catch(function () {
      document.getElementById('events').innerHTML =
        '<p>We couldn’t load the events right now. Please refresh the page to try again!</p>';
    });
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    if (a.date < b.date) return -1;
    return 0;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = '<p>No events matched your search. Click "All" to see everything.</p>';
    return;
  }

  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    if (ev.spotsLeft == 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <div class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</div>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
  select.innerHTML = '';
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value.trim().toLowerCase();
  var results = [];

  for (var i = 0; i < events.length; i++) {
    if (events[i].title.toLowerCase().includes(term)) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.currentTarget.dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    })
    .catch(function () {
      document.getElementById('weather').innerHTML =
        "Weather isn't available right now—refresh to try again!";
    });
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  e.preventDefault();

  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var eventId = document.getElementById('event-select').value;
  var statusBox = document.getElementById('success');

  if (name === '') {
    statusBox.textContent = 'Please enter your name so we know who is coming.';
    return;
  }

  if (email === '' || !email.includes('@')) {
    statusBox.textContent = 'Please enter a valid email, like name@example.com.';
    return;
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) {
      ev = events[i];
      break;
    }
  }

  if (!ev) {
    statusBox.textContent = 'Please pick an event from the list first.';
    return;
  }

  if (ev.spotsLeft <= 0) {
    statusBox.textContent = 'That event just filled up! Please pick another event from the list.';
    return;
  }

  ev.spotsLeft--;
  rsvps.push({ name: name, email: email, event: ev.title });
  localStorage.setItem('rsvps', JSON.stringify(rsvps));

  statusBox.textContent = 'Thanks ' + name + ', you are all set—see you there!';
  document.getElementById('rsvp-form').reset();

  renderEvents(events);
  renderRecent();
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();