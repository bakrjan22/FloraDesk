const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const METEO_URL = "https://api.open-meteo.com/v1/forecast";

export async function get_geocoding(ville){
    let res = await axios.get(GEO_URL,{
        params:{name:ville,count: 1}
    });
    if(!res.ok){
        return "Aucune ville trouver";
    }
    console.log(res);
    
}