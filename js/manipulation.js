import { plants } from "./state.js";
import { ajoute_name,category,exposition,quantity_form,price,image, set_error_ajout, } from "./ui.js";
export function ajoute() {
    let new_id = plants.length + 1;
    let forma = "plt-"+new_id;
    plants.push({
        id:forma,
        name:ajoute_name.value,
        category:category.value,
        exposition:exposition.value,
        quantity:Number(quantity_form.value),
        price:Number(price.value),
        image:image.value,
    })
    
}