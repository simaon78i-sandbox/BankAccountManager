import readlineSync from 'readline-sync';
import {getCustomerInput,customers} from './customerManager.js';
import { deposit,withdraw } from './customerLogic.js';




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
                    
                case 5:
                    
                case 6:
            }
    }
}




main();

