import { init_listeners } from "./main.js";
import { filtrage } from "./manipulation.js";
import { config_filtre, plants } from "./state.js";

export const referance = document.getElementById("Références");
export const valeur = document.getElementById("Valeur");
export const card_container = document.getElementById("card-container");
export const dialog_ajouter = document.getElementById("dialog-ajouter");
export const ajoute_plants = document.getElementById("ajoute_plants");
export const dialog_annuler = document.getElementById("annuler");
export const quantity = document.getElementById("Quantité");
export const critique_kpi = document.getElementById("critique_kpi");
//form
export const ajoute_name = document.getElementById("name");
export const category = document.getElementById("category");
export const exposition = document.getElementById("exposition");
export const quantity_form = document.getElementById("quantity");
export const price = document.getElementById("price");
export const image = document.getElementById("image");
export const enregistrer = document.getElementById("enregistrer");
export const error_ajout = document.getElementById("error_ajout");
export const nom_scientific = document.getElementById("nom-scientific");
export const scientific_error = document.getElementById("scientific-error");
//validation
export const dialog_validation = document.getElementById("dialog-validation");
export const ok_button = document.getElementById("ok");
export const non_button = document.getElementById("non")

//Recherche event listener
const search = document.getElementById("search");
const filter_category = document.getElementById("filter-category");
const sort = document.getElementById("sort");

search.addEventListener('keyup', () => {
    config_filtre.fill_recherche(search.value);
    const visibles = afficher_plants(plants);
    init_listeners(visibles);
})
filter_category.addEventListener("change",() => {
    config_filtre.fill_category(filter_category.value);
    const visibles = afficher_plants(plants);    
    init_listeners(visibles);
})
sort.addEventListener("change",() => {
    config_filtre.fill_trie_par(sort.value);
    const visibles = afficher_plants(plants);
        console.log(config_filtre.trie_par);

    init_listeners(visibles);
})
let action_en_attente = null;

console.log(1);



export function clear_inputs(){
    ajoute_name.value = "";
    category.value = "";
    exposition.value = "";
    quantity_form.value = "";
    price.value = "";
    image.value = "";
    nom_scientific.value = "";
}
export function set_error_ajout(error){
    error_ajout.style.visibility = "visible";
    error_ajout.textContent = error;
}
ok_button.addEventListener("click", () => {
    if (action_en_attente) action_en_attente();
    dialog_validation.close();
    dialog_ajouter.close();
});

non_button.addEventListener("click", () => {
    clear_inputs();
    dialog_validation.close();
    dialog_ajouter.close();
});

export function validation_action(action) {
    action_en_attente = action;
    dialog_validation.showModal();
}
export async function update_dashboard() {
    const total = plants.reduce((sum, plant) => sum + plant.price * plant.quantity, 0);
    const critique = plants.reduce((sum,plant)=> {
        if(plant.quantity < 5){
            return sum + 1;
        }
        return sum
    },0);

    const ref = plants.reduce((sum,plant)=> {
        if(plant.quantity > 0){
            return sum + 1;
        }
        return sum
    },0);

    const quantite = plants.reduce((sum,plant)=> {
        if(plant.quantity > 0){
            return sum + plant.quantity;
        }
        return sum
    },0);
    referance.textContent = ref;
    quantity.textContent = quantite;
    critique_kpi.textContent = "Critique " + critique;
    valeur.textContent = total + " DH";
}
export function afficher_plants(plants){
    card_container.textContent = "";
    //ajoute du systeme de trie ici via config,
    let plants_ = filtrage(plants);

    //gestion etat vide a fair
    

    plants_.forEach(plant => {
        const card_plants = document.createElement("article");
        card_plants.className = "card-plantes";
        const card_info = document.createElement("div");
        card_info.className = "card-info";

        const nom = document.createElement("h2");
        nom.className = "nom-plantes";
        nom.textContent = plant.name;

        const infos = document.createElement("p");
        infos.className = "type-plantes-et-info";
        infos.append(
            plant.category,
            document.createElement("br"),
            `${plant.quantity} unités · ${plant.price} DH`,
            document.createElement("br"),
            `${plant.scientificName}`,
        );

        card_info.append(nom, infos);
        if (plant.quantity <= 5) {
            const badge = document.createElement("span");
            badge.className = "badge-critical";
            badge.textContent = "Stock critique";
            card_info.append(badge);
        }else{
            const badge = document.createElement("span");
            badge.className = "badge-ok";
            badge.textContent = "Stock stable";
            card_info.append(badge);
        }
        const boutons = document.createElement("div");
        boutons.className = "button-cards-plantes";

        const btn_modifier = document.createElement("button");
        btn_modifier.type = "button";
        btn_modifier.className = "Modifier";
        let icon_edite = document.createElement("i");
        
        icon_edite.className = "fa-solid fa-marker"
        icon_edite.style.color = "white";
        btn_modifier.appendChild(icon_edite);

        btn_modifier.id = plant.id;

        const btn_supprimer = document.createElement("button");
        btn_supprimer.type = "button";
        btn_supprimer.className = "Supprimer";
    
        let icon_sup = document.createElement("i");
        
        icon_sup.className = "fa-solid fa-trash"
        icon_sup.style.color = "#e5534b";
        btn_supprimer.appendChild(icon_sup);

        btn_supprimer.id = plant.id+"sup";

        boutons.append(btn_modifier, btn_supprimer);
        card_info.append(boutons);
        const card_image = document.createElement("div");
        card_image.className = "card-image";

        const img = document.createElement("img");
        img.src = plant.image;
        img.alt = plant.name;

        card_image.append(img);
        card_plants.append(card_info, card_image);
        card_container.append(card_plants);
    });
    return plants_;
}