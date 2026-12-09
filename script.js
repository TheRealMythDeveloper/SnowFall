       

const map= L.map('map', {
    zoomControl: true, worldCopyJump:true
} );
map.setView([25,0], 2);


L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy;<a href="https://carto.com/">CARTO</a>',
    subdomains:'abcd',
    maxZoom:19
}).addTo(map);

 const santaIcon = L.divIcon ({
    className: 'santa-marker',
    html:'<div style="font-size:30px;">Santa</div>',
    iconSize: [35,35],
    iconAnchor:[17,17]
 });
 const santa = L.marker([90, 0], {
    icon:santaIcon
 }).addTo(map);

santa.bindPopup(`
    <strong>santa clause</strong><br>
    Location: North Pole<br>
    Status: Preparing for CHRISTMAS`);



//Activities
//Numbers should work now
const activities = [

    {
        country: "Japan",
        location: [35.6762, 139.6503],
        event: "Christmas lighting",
        status: "Upcoming"
    },
    {
        country: "Australia",
        location: [-33.8688, 151.2093],
        event: "Christmas celebrations",
        status: "Upcoming"
    },
    {
        country: "Finland",
        location: [61.9241, 25.7482],
        event: "Santa's homeland",
        status: "Upcoming"
    },
    {
        country: "United States",
        location: [40.7128, -74.0060],
        event: "Christmas preparations",
        status: "Upcoming"
    },
    {
        country: "United Kingdom",
        location: [51.5072, -0.1276],
        event: "Christmas markets",
        status: "Upcoming"
    }
];
//markers
activities.forEach(activity => {
    const marker = L.circleMarker(activity.location, {
        radius: 7,
        color: "#e6c477",
        fillColor: "e6c477",
        fillOpacity: 0.9,
        weight:2
    }).addTo(map);
    marker.bindPopup(`<strong>${activity.country}</strong><br>
        ${activity.event}<br>
        Status: ${activity.status}`);
});


// event amounts
document.getElementById('eventCount').textContent = activities.length;
document.getElementById('activityFeed').innerHTML = activities.map(activity => `
    <div style="padding: 8px 0; border-bottom: 1px solid #293d55;">
        <strong style="color: #e6c477;">${activity.country}</strong>
        <br>
    ${activity.event}
    </div>
`).join('');
