import readlineSync from 'readline-sync';

export const customers={};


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
        customer = {fullName:fullName,balance:balance,isActive:isActive,accountType:types[accountType]};
    }
    customers[getNextID(customers)]=customer;
    console.log('Customer created successfully');
}

function getNextID(customers){
    return Math.max(Object.keys(customers)!=null ? Object.keys(customers) : [0])+1;
}