import readlineSync from 'readline-sync';
import {getCustomerInput,customers,closeAccount} from './customerManager.js';
import { deposit,withdraw,searchCustomer,showStatistics } from './customerLogic.js';




function main(){
    let userInput = "";
    const options = ['Create A Customer ','Show Customers ','Deposit ','Withdrow '
        ,'Search Customer ','Close Account ','Show Statistics ']
        while(userInput!=-1){
            userInput = readlineSync.keyInSelect(options,'Hello Customer! what can i do for you today? ');
            switch(userInput){
                case 0:
                    const user = getCustomerInput();
                    break;
                case 1:
                    console.log(customers);
                    break;
                case 2:
                    deposit();
                    break;
                case 3:
                    withdraw();
                    break;
                case 4:
                    searchCustomer();
                    break;
                case 5:
                    closeAccount();
                    break;
                case 6:
                    showStatistics();
                    break;
            }
    }
}




main();

