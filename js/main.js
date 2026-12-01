import { get_plants, plants } from "./state.js";
import { afficher_plants, update_dashboard } from "./ui.js";



async function start() {
    await get_plants();
    await update_dashboard();
    await afficher_plants(plants)
    console.log(plants);
    
}

await start();