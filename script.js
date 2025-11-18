// JavaScript
console.log('Hello world!');

const map = L.map('map').setView([34.975691306072356, 137.16040504786477], 15);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);



/*アイコン
const whiteIcon = L.icon({
  iconUrl: 'images/blue.png',
  shadowUrl: 'images/shadow.png',

iconSize:     [40, 40], // size of the icon
shadowSize:   [40, 40], // size of the shadow
iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
shadowAnchor: [20, 40],  // the same for the shadow
popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
});

L.marker([34.975691306072356, 137.16040504786477], { icon: whiteIcon }).addTo(map).bindPopup('٩(^‿^)۶');*/



//複数アイコンをまとめて定義
const circleIcon = L.Icon.extend({
  options: {
    shadowUrl: 'images/shadow.png',
    iconSize: [40, 40],
    shadowSize: [40, 40],
    iconAnchor: [20, 40],
    shadowAnchor: [20, 40],
    popupAnchor: [0, -42]
  }
});

const whiteIcon = new circleIcon({ iconUrl: 'images/white.png' }),
  pinkIcon = new circleIcon({ iconUrl: 'images/pink.png' });
  blueIcon = new circleIcon({ iconUrl: 'images/blue.png' });
  yellowIcon=new circleIcon({ iconUrl: 'images/yellow.png'});

L.marker([34.975691306072356, 137.16040504786477], { icon: whiteIcon }).addTo(map).bindPopup('まんぷく屋🍜');
L.marker([34.95888953792047, 137.16420080316067], { icon: pinkIcon }).addTo(map).bindPopup('ピースの二乗のあいつ✌️');
L.marker([34.95921236120786, 137.16536604444966], { icon: blueIcon }).addTo(map).bindPopup('暴れん坊チキン🍗');
L.marker([34.971762439155476, 137.16728000936143], { icon: yellowIcon }).addTo(map).bindPopup('ほてる小柳津🏨');
