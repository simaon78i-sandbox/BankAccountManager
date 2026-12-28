import readlineSync from 'readline-sync';
import { customers} from './customerManager.js';

export function deposit(){
    let id,amount;
    while(!id || !amount){
        if(id !== undefined && amount !== undefined){
            console.log('error:please enter id and amount correctly.');
        }
        id = readlineSync.questionInt('please enter customer id: ',checkIdExists);
        amount = readlineSync.questionFloat('please enter amount to draw: ',(amount)=>amount>0 ? amount : null);
    }
    const customer = searchCustomerById(id);
    if(customer==false){
        console.log('account is not active! ');
        return;
    }
    customer.balance += amount;
    console.log('Deposit completed successfully');
}

export function withdraw(){
    let id,amount;
    while(!id || !amount){
        if(id!==undefined && amount !==undefined){
            console.log('error:please enter id and amount correctly.');
        }
        id = readlineSync.questionInt('please enter customer id: ',checkIdExists);
        amount = readlineSync.questionFloat('please enter amount: ',(amount)=> amount>0 ? amount : null);
    }
    const customer = searchCustomerById(id);
    if(customer == false){
        console.log('customer is not active ');
        return;
    }
    if(customer.balance-amount<0){
        console.log('Withdraw failed: insufficient balance');
        return;
    }
    customer.balance -= amount;
    console.log('Withdraw completed successfully');
}

function checkIdExists(id){
    return id in (customers.map((c)=>c.id));
}

function searchCustomerById(id){
    for(const customer of customers){
        if(customer.id===id){
            if(customer.isActive == false){
                return false;
            }
            return customer;
        }
    }
}