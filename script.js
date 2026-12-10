const map = L.map('map').setView([25, 0], 2);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

// Christmas Eve demonstration data
const countries = [
    {name:"New Zealand", coords:[-41.2865,174.7762], event:"Christmas celebrations underway", status:"Celebrating", activity:"Summer Christmas festivities"},
    {name:"Australia", coords:[-33.8688,151.2093], event:"Christmas preparations", status:"Active", activity:"Beach celebrations and family gatherings"},
    {name:"Japan", coords:[35.6762,139.6503], event:"Christmas illuminations", status:"Active", activity:"Winter illuminations and festive events"},
    {name:"China", coords:[39.9042,116.4074], event:"Christmas displays", status:"Active", activity:"Seasonal decorations and displays"},
    {name:"India", coords:[19.0760,72.8777], event:"Christmas festivities", status:"Upcoming", activity:"Church services and celebrations"},
    {name:"Finland", coords:[61.9241,25.7482], event:"Santa's homeland", status:"Active", activity:"North Pole preparations"},
    {name:"United Kingdom", coords:[51.5072,-0.1276], event:"Christmas markets", status:"Active", activity:"Markets, decorations and carols"},
    {name:"France", coords:[48.8566,2.3522], event:"Christmas markets", status:"Active", activity:"Festive markets and decorations"},
    {name:"Germany", coords:[52.5200,13.4050], event:"Christmas markets", status:"Active", activity:"Traditional Christmas markets"},
    {name:"United States", coords:[40.7128,-74.0060], event:"Christmas preparations", status:"Upcoming", activity:"Decorations and holiday shopping"},
    {name:"Canada", coords:[45.4215,-75.6972], event:"Winter celebrations", status:"Upcoming", activity:"Winter festivals and decorations"},
    {name:"Brazil", coords:[-23.5505,-46.6333], event:"Christmas preparations", status:"Upcoming", activity:"Summer holiday celebrations"},
    {name:"Africa", coords:[-2.5505,30.6333], event:"Christmas preparations", status:"Upcoming", activity:"Summer holiday celebrations"}
];

// Country information
function showCountry(country) {
document.getElementById('countryInfo').innerHTML = `
        <h2 style="color:#e6c477; margin-bottom:10px;">${country.name}</h2>
        <p><strong>Current status:</strong> ${country.status}</p>
        <p><strong>Event:</strong> ${country.event}</p>
        <p style="margin-top:10px;">${country.activity}</p>
    `;
}

// Country markers

countries.forEach(country => {
    const marker = L.circleMarker(country.coords, {
        radius: 8,
        color: '#e6c477',
        fillColor: '#e6c477',
        fillOpacity: 0.9,
    weight: 2
    }).addTo(map);
    marker.bindTooltip(country.name);
    marker.on('click', () => {
        showCountry(country);
    });
});


// Santa route
const route = [
    [90, 174.7762],       
    [-41.2865,174.7762], 
    [-33.8688,151.2093], 
    [35.6762,139.6503],  
    [39.9042,116.4074],   
    [19.0760,72.8777],    
    [-2.5505,30.6333],   
    [61.9241,25.7482],
    [52.5200,13.4050],    
    [48.8566,2.3522],   
    [51.5072,-0.1276],   
    [-23.5505,-46.6333],  
    [40.7128,-74.0060],  
    [45.4215,-75.6972]   
];
const santaIcon = L.divIcon({
className: 'santa-icon',
html: '<div>🎅</div>',
iconSize: [42, 42],
iconAnchor: [21, 21]
});

const santa = L.marker(route[0], {
    icon: santaIcon,
    zIndexOffset: 1000
}).addTo(map);

santa.bindPopup("<strong>Santa Claus</strong><br>Current location: North Pole");
const santaRoute = L.polyline(route, {
    color: '#e6bd68',
    weight: 3,
    opacity: 0.8,
    dashArray: '8, 10'
}).addTo(map);

//daynight marker

let nightLayer;
function updateDayNight() {
    const now = new Date();
    const day = Math.floor(
        (Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) -
        Date.UTC(now.getUTCFullYear(), 0, 0)) / 86400000
    );

    const declination = 23.44 * Math.sin(
        (2 * Math.PI / 365) * (day - 81)
    );

    const utcHours =
        now.getUTCHours() +
        now.getUTCMinutes() / 60 +
        now.getUTCSeconds() / 3600;
    const sunLongitude = (12 - utcHours) * 15;
    const nightLatitude = -declination;
    const nightLongitude =
        ((sunLongitude + 180 + 540) % 360) - 180;
    if (nightLayer) {
        map.removeLayer(nightLayer);}
    nightLayer = L.circle(
        [nightLatitude, nightLongitude],
        {
            radius: 10000000,
            color: '#142338',
            weight: 0,
            fillColor: '#09111f',
            fillOpacity: 0.42,
            interactive: false
        }
    ).addTo(map);
}

updateDayNight();
setInterval(updateDayNight, 60000);

//track

const departure = new Date(2026, 11, 24, 0, 0, 0).getTime();
const arrival = new Date(2026, 11, 25, 0, 0, 0).getTime();

const totalJourney = arrival - departure;

// Calculate the distance of each route segment
const distances = [];
let totalDistance = 0;

for (let i = 0; i < route.length - 1; i++) {
    const distance = L.latLng(route[i]).distanceTo(
        L.latLng(route[i + 1])
    );

    distances.push(distance);
    totalDistance += distance;
}


// Find positions
function getSantaPosition(progress) {

    const targetDistance = totalDistance * progress;

    let travelled = 0;

    for (let i = 0; i < distances.length; i++) {

        if (travelled + distances[i] >= targetDistance) {

            const segmentProgress =
                (targetDistance - travelled) / distances[i];

            const start = route[i];
            const end = route[i + 1];

            return [
                start[0] + (end[0] - start[0]) * segmentProgress,
                start[1] + (end[1] - start[1]) * segmentProgress
            ];
        }

        travelled += distances[i];
    }

    return route[route.length - 1];
}


// Update santa Real Time
function updateSanta() {
    const now = Date.now();
    if (now < departure) {
        santa.setLatLng(route[0]);
        const remaining = departure - now;
        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        document.getElementById('santaStatus').textContent =
            `Departure in ${hours}h ${minutes}m ${seconds}s`;

        return;
    }
    if (now >= arrival) {
        santa.setLatLng(route[route.length - 1]);
        document.getElementById('santaStatus').textContent =
            "Journey complete!";

        return;}

    const progress = (now - departure) / totalJourney;
    const position = getSantaPosition(progress);
    santa.setLatLng(position);
    santa.bindPopup(`
    <strong>Santa Claus</strong><br>
    Journey progress: ${(progress * 100).toFixed(2)}%
`);
    document.getElementById('santaStatus').textContent =
        `${(progress * 100).toFixed(2)}% complete`;
}

//movement
function animateSanta() {
    updateSanta();
    requestAnimationFrame(animateSanta);
}
animateSanta();



// Global activity 
document.getElementById('activityFeed').innerHTML =
    countries.map(country => `
        <div style="padding:9px 0; border-bottom:1px solid #293d55;">
            <strong style="color:#e6c477;">${country.name}</strong>
            <br>${country.event}
        </div>
    `).join('');
// details
document.getElementById('countryCount').textContent = countries.length;
document.getElementById('eventCount').textContent = countries.length;
// Initial map veiw
map.fitWorld();


    function updateSantaClock() {
    document.getElementById('santaClock').textContent =
        new Date().toLocaleTimeString();
}

setInterval(updateSantaClock, 1000);
updateSantaClock();