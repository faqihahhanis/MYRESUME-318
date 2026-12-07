function updateClock() {
	const now = new Date ();
	const timeString = now.toLocaleTimeString ();
	const dateString = now.toLocaleDateString ();
	document.getElementById ('live-clock').innerHTML = dateString + "|" + timeString;
}

setInterval(updateClock, 1000);
updateClock();