const timeAndDateText = document.querySelector(".timeAndDateText");

function updateTimeAndDate() {
    let month = new Date().getMonth();
    let date = new Date().getDate();
    let currentYear = new Date().getFullYear();
    let time;
    let minutes = new Date().getMinutes();
    let hours = new Date().getHours();
    time = `${hours}:${minutes}`;

    switch (month) {
        case 0:
            month = 'Januari'
            break;
        case 1:
            month = 'Februari';
            break;
        case 2:
            month = 'March';
            break;
        case 3:
            month = 'April';
            break;
        case 4:
            month = 'May';
            break;
        case 5:
            month = 'June';
            break;
        case 6:
            month = 'July';
            break;
        case 7:
            month = 'August';
            break;
        case 8:
            month = 'September';
            break;
        case 9:
            month = 'October';
            break;
        case 10:
            month = 'November';
            break;
        case 11:
            month = 'December';
            break;
        default:
            console.log('Not a valid month.');
            break;
    }

    time = `${hours}:${minutes}`;

    timeAndDateText.textContent = `${date} ${month} kl. ${time}`;

    console.log(date, month);
}

updateTimeAndDate();

setInterval(updateTimeAndDate, 1000);

