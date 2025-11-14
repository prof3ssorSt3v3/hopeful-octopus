const log = console.log;
const STORAGEKEY = 'enemies-list';
document.addEventListener('DOMContentLoaded', init);

function init() {
  //DOM is ready
  const page = document.body.id;

  if ('home' == page) {
    //on the home page
    checkCookies();
    document.querySelector('form').addEventListener('submit', handleEnemy);
    buildEnemies();
    //listen for clicks on the delete icons
    document.querySelector('.enemies').addEventListener('click', goDelete);
  } else if ('delete' == page) {
    //on the delete page
    console.warn('ON THE DELETE PAGE');
    const url = new URL(location.href);
    const params = url.searchParams;
    const person = params.get('person');
    if (person) {
      displayInfo(person);
    }
  } else {
    //what site are you on???
  }
}

function displayInfo(person) {
  const data = localStorage.getItem(STORAGEKEY);
  if (data) {
    const people = JSON.parse(data);
    const enemy = people.find((p) => p.person === person);
    if (enemy) {
      document.querySelector('main').innerHTML = `<p>Are you still mad at ${person} for being so bold as to ${enemy.reason}?</p>`;
    }
  }
  //people.filter() to remove from array
  //JSON.stringify(people)
  //localStorage.setItem(STORAGEKEY, people)
}

function goDelete(ev) {
  //go to the second.html page
  //pass the name of the person to the second.html page through querystring
  const target = ev.target;
  const span = target.closest('.delete');
  //find if they clicked the span (or something inside the span)
  if (!span) return;
  const person = span.getAttribute('data-person');
  location.assign(`${location.origin}/second.html?person=${person}`);
  //navigate to the http://127.0.0.1:5500/second.html page
}

function buildEnemies() {
  //read localStorage
  //parse the array
  //loop and build the HTML
  const data = localStorage.getItem(STORAGEKEY);
  if (!data) return;
  const people = JSON.parse(data);
  const ol = document.querySelector('.enemies');
  ol.innerHTML = people
    .map(({ person, reason }) => {
      //person and reason are the two properties inside each object
      //we are destructuring to get the two values
      return `<li class="enemies__person">
          <h3>${person}</h3>
          <p>${reason}</p>
          <p><span class="delete" data-person="${person}">&nbsp;</span></p>
        </li>`;
    })
    .join('');
}

function handleEnemy(ev) {
  ev.preventDefault(); //stop the page reload when submitting
  //version one
  let personValue = document.getElementById('person').value;
  let reasonValue = document.getElementById('reason').value;
  //version two
  let formData = new FormData(ev.target); //pass in the form...
  //all the inputs MUST have a name attribute
  let person = formData.get('person');
  let reason = formData.get('reason');

  let entry = {
    person: person,
    reason,
  };
  //this is the data that I want to save in localStorage
  let current = localStorage.getItem(STORAGEKEY);
  if (current) {
    //not null
    current = JSON.parse(current); //convert from JSON string into an array
    // current.push(entry); //fine if you don't care about duplicates
    let match = false;
    current = current.map((item) => {
      if (item.person.toLocaleLowerCase() == entry.person.toLocaleLowerCase()) {
        //found a matching name
        match = true; //we are replacing a reason
        return { person, reason };
      } else {
        return item;
      }
    });
    //if no match ADD the new person
    if (false == match) {
      current.push(entry);
    }
  } else {
    //is null
    current = []; //starter
    current.push(entry); //add the first entry to the array
  }

  const jsonString = JSON.stringify(current); //turn the array into JSON string
  localStorage.setItem(STORAGEKEY, jsonString);

  ev.target.reset(); //clear the form

  buildEnemies(); //update the display
}

function checkCookies() {
  const instructions = document.querySelector('.instructions');
  if (document.cookie.includes('previousVisit=')) {
    //We know that the cookie has been set
    instructions.style.display = 'none';
  } else {
    let today = new Date().toString();
    let now = Date.now(); //a timestamp
    let future = now + 1000 * 60 * 60 * 24; // one day
    document.cookie = `previousVisit=yes; Expires=${new Date(future).toString()};`;
    document.cookie = `last-visit=${now}; Expires=${new Date(future).toString()}`;
    document.cookie = `usingmax=yes; Max-Age=${60 * 60 * 24}`;
    document.cookie = 'userid=82374628346238746238'; //user session cookie
    log(document.cookie);
  }
}
