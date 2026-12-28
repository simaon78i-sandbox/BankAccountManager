import readlineSync from 'readline-sync';
import { customers} from './customerManager.js';
import {checkIdExists,searchCustomerById} from './helpers.js';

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


export function searchCustomer(){
    const param = readlineSync.question('enter name or id of the customer: ');
    if (typeof param===Number){
        return searchCustomerById(param);
    } 
    for(const customer of customers){
        if(customer.fullName.toLocaleLowerCase() == param.toLocaleLowerCase()){
            console.log(customer);
        }
    }
}

export function showStatistics(){
    console.log('===== Statistics =====');
    console.log(`Total Customers: ${customers.length}`);
    console.log(`Active Accounts: ${customers.filter((c)=>c.isActive==true).length}`);
    const totatMoney = customers.reduce((acc,c)=>acc+c.balance,0);
    console.log(`Total Money: ${totatMoney}`);
    console.log(`Average Balance: ${totatMoney/customers.length}`);
    console.log(`Highest Balance: ${Math.max(...customers.map((c)=>c.balance))}`);
}