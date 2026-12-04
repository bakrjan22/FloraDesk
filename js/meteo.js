//Meteo
const recheche_meteo = document.getElementById("recheche-meteo");
const temp_rechercher = document.getElementById("temp-rechercher");
//const
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const METEO_URL = "https://api.open-meteo.com/v1/forecast";

//fonction api
export async function get_geocoding(ville){
    try {
        let response = await axios.get(GEO_URL,{
            params:{name:ville,count:1,language:"fr",countryCode:"MA"}
        });
        return response.data.results[0]; 
    }catch(err){
        return "Aucun resultat trouver";
    
    }
}
function meteo_icon(meteo_code){
    switch (meteo_code){
        case 0:
            return "☀️";
        case 1:
        case 2:
        case 3:
            return "⛅";
        case 45:
        case 48:
            return "🌫️";
        case 51:
        case 53:
        case 55:
            return "🌦️";
        case 61:
        case 63:
        case 65:
        case 80:
        case 81:
        case 82:
            return "🌧️";
        case 71:
        case 73:
        case 75:
        case 77:
            return "❄️";
        case 95:
        case 96:
        case 99:
            return "⛈️";
        default:
            return "🌡️";
    }
}
//?latitude=30.42&longitude=-9.59&current=temperature_2m,precipitation,wind_speed_10m,weather_code&timezone=auto
export async function get_meteo(latitude,longitude) {
    try {
        let response = await axios.get(METEO_URL,{
            params:{
                latitude:latitude,
                longitude:longitude,
                current: "temperature_2m,precipitation,wind_speed_10m,weather_code",
                timezone: "auto"
            }
        });
       // console.log(response.data.current);
        return response.data.current;
    }catch(err){
        console.log(err);
        
    }
}
// Element Ui

/*
interval
: 
900
precipitation
: 
0
temperature_2m
: 
20.3
time
: 
"2026-12-04T14:45"
weather_code
: 
1
wind_speed_10m
: 
6.9
*/
async function afficher_meteo(geo_result){
    temp_rechercher.innerHTML = "";

    if (recheche_meteo.value === "") {
        return;
    }

    if (geo_result === "Aucun resultat trouver") {
        temp_rechercher.innerHTML = `<h2>${geo_result}</h2>`;
        return;
    }

    temp_rechercher.innerHTML = `
        <h2>Chargement ...</h2>
        <div class="meteo-info">
            <div class="box-info">
                <div class="box-meteo-info">
                    <i class="loading fa-solid fa-circle-notch" style="color: rgb(113, 113, 113);"></i>
                </div>
            </div>
        </div>`;

    try {
        let meteo = await get_meteo(geo_result.latitude,geo_result.longitude);
        temp_rechercher.innerHTML = `
            <h2>Meteo Actuelle pour ${geo_result.name}</h2>
            <div class="meteo-info">
                <h3>${meteo.temperature_2m} °C ${meteo_icon(meteo.weather_code)}</h3>
                <div class="box-info">
                    <div class="box-meteo-info">
                        <h5>🍃 Vent</h5>
                        <h6>${meteo.wind_speed_10m} km/h</h6>
                    </div>
                    <div class="box-meteo-info">
                        <h5>💧 Précipitations</h5>
                        <h6>${meteo.precipitation} mm</h6>
                    </div>
                </div>`
    }catch(err){
        temp_rechercher.innerHTML = `<h2>Erreur lors du chargement</h2>`;
    }
}
//evenement
recheche_meteo.addEventListener("keyup", async () => {
    let geo_loc = await get_geocoding(recheche_meteo.value);    
    await afficher_meteo(geo_loc)
})