// Scroll animation for fun-fact cards
const cards = document.querySelectorAll('.fact-card');

function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom) {
            card.classList.add('show');
        } else {
            card.classList.remove('show');
        }
    });
}

window.addEventListener('scroll', revealCards);
const mapInfo = document.getElementById("map-info");

function showRegion(region) {

const data = {

"Southern Africa": "Facing severe droughts and water scarcity. Countries like Zimbabwe and South Africa are investing in water conservation and dam projects.",

"West Africa": "Major plastic pollution issues, especially in Nigeria and Ghana. Recycling initiatives are growing.",

"East Africa": "Climate change causing unpredictable rainfall. Kenya and Ethiopia focus on climate-smart agriculture.",

"Central Africa": "Deforestation in Congo Basin threatens biodiversity and increases carbon emissions.",

"North Africa": "Water stress is extreme. Countries rely heavily on desalination and groundwater."

};

mapInfo.innerText = data[region];

}