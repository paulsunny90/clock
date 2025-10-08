function clockTime(){
    let now = new Date();
    let seconds = now.getSeconds();
    let minutes = now.getMinutes();
    let hours = now.getHours();

    let secondDeg = ((seconds / 60 )* 360) + 90;
    let minuteDeg = ((minutes / 60)* 360) + 90;
    let  hourDeg = ((hours / 12)* 360) + 90;

    document.getElementById("main-second").style.transform =`rotate(${secondDeg}deg)`;
    document.getElementById("main-minute").style.transform =`rotate(${minuteDeg}deg)`;
    document.getElementById("main-hour").style.transform =`rotate(${hourDeg}deg)`;

}
setInterval(clockTime,1000);
clockTime();
