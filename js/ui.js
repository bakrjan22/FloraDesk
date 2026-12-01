import { plants } from "./state.js";

export const referance = document.getElementById("Références");
export const quantity = document.getElementById("Quantité");
export const valeur = document.getElementById("Valeur");
export const card_container = document.getElementById("card-container");
export const dialog_ajouter = document.getElementById("dialog-ajouter");
export const ajoute_plants = document.getElementById("ajoute_plants");
export const dialog_annuler = document.getElementById("annuler");

export async function update_dashboard() {
    let ref = 0;
    let totale = 0;
    for(let i = 0; i < plants.length;i++){
        if(plants[i].quantity > 5){
            console.log(1);
            
            ref++;
        }
        totale += plants[i].price;
    }
    referance.textContent = ref;
    quantity.textContent = plants.length;
    valeur.textContent = totale + " DH";
}
export async function afficher_plants(plants) {
    card_container.textContent = "";

    plants.forEach(plant => {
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
            `${plant.quantity} unités · ${plant.price} DH`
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

        btn_supprimer.id = plant.id;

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
}