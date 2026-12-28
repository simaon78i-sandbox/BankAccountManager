import { customers } from "./customerManager.js";

export function searchCustomerById(id){
    for(const customer of customers){
        if(customer.id===id){
            if(customer.isActive == false){
                return false;
            }
            return customer;
        }
    }
}

export function checkIdExists(id){
    return id in (customers.map((c)=>c.id));
}
