import { quantity, referance, valeur } from "./ui.js";

export let plants = [];

export let config_filtre = {
    recherche:"",
    category:"",
    trie_par:"",
};
//Function qui modifie les etats

export async function get_plants() {
    try {
        let responce = await fetch('../data/plants.json');
        let obj = await responce.json();
        plants = obj.plants;
    }catch(err){
        console.log("Error gettings plants values cause : ",err);
    }
}
