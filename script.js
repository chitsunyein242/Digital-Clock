const box = document.querySelector(".box");
const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
]
const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
]
function run(){
    let date = new Date();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    let day = date.getDate();
    let month = date.getMonth();
    let year = date.getFullYear();
    let week = date.getDay();

    if(hour > 12) hour = hour -= 12; 

    // put the 0 when the only one charater
    if(hour < 10) hour = "0" + hour;
    if(minute < 10) minute = "0" + minute;
    if(second < 10) second = "0" + second;   

    let dates = `<span>${days[week]},${day},${months[month]},${year}</span>`;

    box.innerHTML = `${hour}:${minute}:${second}<br> ${dates}`;

}
setInterval(run,1000);