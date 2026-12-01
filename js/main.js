import { ajoute } from "./manipulation.js";
import { get_plants, plants } from "./state.js";
import { afficher_plants, ajoute_plants, clear_inputs, dialog_ajouter, dialog_annuler, enregistrer, set_error_ajout, update_dashboard } from "./ui.js";
import { ajoute_value_check } from "./validation.js";



async function start() {
    await get_plants();
    await update_dashboard();
    await afficher_plants(plants)
    console.log(plants);
    
}

await start();
//-Manipulation



//-Event listener-//

//Event Registre Config de recherge et de trie


//Event Dialog ajoute plants
ajoute_plants.addEventListener("click",() => {
    dialog_ajouter.showModal();
});
dialog_annuler.addEventListener("click",() => {
    error_ajout.style.visibility = "hidden";
    dialog_ajouter.close();
});
enregistrer.addEventListener("click",(e) => {
    e.preventDefault();
    if(!ajoute_value_check()){
        
    }else{
        error_ajout.style.visibility = "hidden";
        ajoute();
        clear_inputs();
        afficher_plants(plants);
        update_dashboard();
        dialog_ajouter.close();
        console.log("Ajout avec succes");
        
    }
    
})