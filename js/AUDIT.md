#Issues

#Light house values before
Performance - 87
Assessibility - 56
Best Practices- 77
SEO- 82



Issue 1
what is wrong: the weather banner is stuck and shows "Loading weather" on the live page even though its supposed to work and works locally
where: JS
evidence: Uncaught (in promise) TypeError: Failed to fetch
    at loadWeather (app.js:100:3)
    at init (app.js:141:3)
    at app.js:145:1
who it affects: every user
severity:  high    and why: it is right at the top of the page  when visitors open the page

Issue 2
what is wrong: missing letter- blocked request during connection
where:js- line 100
evidence:Mixed Content: The page at 'https://faithfulekakitie.github.io/Neighborly--Letsdothis/' was loaded over HTTPS, but requested an insecure resource 'http://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m'. This request has been blocked; the content must be served over HTTPS.
who it affects:all visitors
severity:   high    and why:Modern browsers block insecure HTTP requests inside HTTPS pages for security, which prevents the weather API from loading in production.


Issues 3
what is wrong: exposed API
where: JS
evidence: newsletter key loaded DEMO-KEY-not-real-123
who it affects: end users
severity: high     and why: security reasons


Issue 4
what is wrong: search is case sensitive, zero result is gotten for valid searches in that case
where: JS
evidence:document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.includes(term)) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});
who it affects:  users who use incorrect case
severity: medium     and why: poor user experience

Issue 5
what is wrong:  the buttons- all, workshops, social and sports - glitches
Where: HTML and JS
evidence:<button class="filter-btn" data-category="Workshop"><span>Workshops</span></button>

buttons[b].addEventListener('click', function (e) {
  var category = e.target.dataset.category; // returns undefined when <span> is clicked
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

who it affects: all
severity: medium    and why: users will struggle with being able to narrow community events which might discourage them from signing up for events

Issue 6
what is wrong: RSVP doesnt work and takes one back to the home page after inputing all the information requested
where: JS
evidence: (prevent default)
who it affects: all visitors trying to submit rsvp
severity:  high    and why:

Issue 7
what is wrong: all the cards show 0 spots left
where: JS
evidence: line 38 (===)  if (ev.spotsLeft = 0) {
  status = 'Full';
} else {
  status = ev.spotsLeft + ' spots left';
}

who it affects: all site visitors
severity:  high    and why: visitors think every single event is sold out and this will lead to low turnout and sign ups in the future.

Issue 8 
what is wrong: Recent RSVPs button does not display details
where: JS
evidence: line 124
who it affects: Site users who are unable to confirm/view their reservations.
severity: medium      and why: UI experience

Issue 9
what is wrong: RSVP text box(Anything we should know) has a different font
where: CSS
evidence:#rsvp-form input,
#rsvp-form select,
#rsvp-form textarea {
  display: block;
  width: 500px;
  padding: 10px;
  margin-bottom: 12px;
  font-size: 16px;
  border: 1px solid #dddddd;
}

who it affects: all visitors filling out the RSVP form
severity: low     and why: low UI quality

Issue 10
what is wrong: Poor assessibility and semantic HTML structure
where: HTML, CSS
evidence: lighthouse scores
who it affects: visitors whp use screen readers. phones and only keyboard
severity: high      and why:makes navigatin diffcult and unusable by users who need accomodations

light house score
performance- 86
accessibility- 91
best practices- 96
seo- 91