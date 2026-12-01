import { get_plants, plants } from "./state.js";
import { afficher_plants, ajoute_plants, dialog_ajouter, dialog_annuler, update_dashboard } from "./ui.js";



async function start() {
    await get_plants();
    await update_dashboard();
    await afficher_plants(plants)
    console.log(plants);
    
}

await start();

//-Event listener-//

//Event Registre Config de recherge et de trie


//Event Dialog ajoute plants
ajoute_plants.addEventListener("click",() => {
    dialog_ajouter.showModal();
})
dialog_annuler.addEventListener("click",() => {
    dialog_ajouter.close();
})