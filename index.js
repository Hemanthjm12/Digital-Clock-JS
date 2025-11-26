
const container = document.createElement('div');
container.className = 'container';

const clock = document.createElement('div');
clock.className = 'clock';

const time = document.createElement('h1');
time.className = 'time';

const hour = document.createElement('span');
hour.id = 'hour';

const minute = document.createElement('span');
minute.id = 'minute';

const second = document.createElement('span');
second.id = 'second';

const amPm = document.createElement('span');
amPm.id = 'am-pm';

time.append(hour, ' : ', minute, ' : ', second, ' ', amPm);
clock.appendChild(time);
container.appendChild(clock);

document.body.appendChild(container);


function updateTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const amPmText = hours >= 12 ? 'PM' : 'AM';

    if (hours > 12) {
        hours -= 12;
    } else if (hours === 0) {
        hours = 12;
    }

    hour.textContent = String(hours).padStart(2, '0');
    minute.textContent = String(minutes).padStart(2, '0');
    second.textContent = String(seconds).padStart(2, '0');
    amPm.textContent = amPmText;
}

// Initial call to display the time
updateTime();

// Update the time every second
setInterval(updateTime, 1000);

// Apply styles using JavaScript
const style = document.createElement('style');

document.head.appendChild(style);
