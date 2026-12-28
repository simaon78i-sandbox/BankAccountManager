import readlineSync from 'readline-sync';
import {checkIdExists,searchCustomerById} from './helpers.js';

export const customers=[];


export function getCustomerInput(){
    let customer,fullName,balance,isActive,accountType;
    while(!fullName || !balance){
        if (customer !== undefined){
            console.log('Error:name must be not empty,deposit an integer greater then 0 and account type one of the options presented');
        }
        fullName = readlineSync.question('please enter your customer name:',(name)=> name!="" ? name : null);
        balance = readlineSync.questionFloat('enter your balance:',(balance)=>balance>0 ? balance : null);
        isActive = true;
        const types = ['Regular','Premium','Student'];
        accountType = readlineSync.keyInSelect(types,'please enter account type:');
        customer = {id:getNextID(customers),fullName:fullName,balance:balance,isActive:isActive,accountType:types[accountType]};
    }
    customers.push(customer);
    console.log(customer);
    console.log('Customer created successfully');
}

function getNextID(customers){
    const loc = customers.length-1;
    return loc>=0 ? customers[loc].id+1 : 1;
}

export function closeAccount(){
    let id;
    while(!id){
        if(id !==undefined){
            console.log('error:id in the wrong format.');
        }
        id = readlineSync.questionInt('please enter customer id: ',checkIdExists);
    }
    const customer = searchCustomerById(id);
    if(!customer.isActive){
        console.log('cannot close closed account.');
        return;
    }
    customer.isActive = false;
    console.log('Account closed successfully');
}