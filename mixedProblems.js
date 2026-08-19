
//ATM Transaction
// const balance=10000;
// const withdrawAmount=3000;
// let remainingbalance;
//  remainingbalance=balance- withdrawAmount;
// if(withdrawAmount>0){
//     if(withdrawAmount<=balance){
//        console.log ("Withdrawal successful");
// console.log("Remaining Balance=" ,remainingbalance);
//     }else{
//        console.log ("cancel");
//     }
// }else{
//    console.log ("Withdrawal Cancel");
// }

//Movie Ticket System
// const age=28;
// const numberOfTickets=8;

// if(age<12){
//     Ticketprice= numberOfTickets*100;
// }else if(age>=12 && age<=59){
//     Ticketprice=numberOfTickets*200;
// }else {
//     Ticketprice=numberOfTickets*120;
// }

//  console.log("Total ticket price=",Ticketprice);




//Restaurant Menu
// let choice = 2;
// let quantity = 3;

// let totalPrice;

// switch (choice) {

//     case 1:
//         totalPrice = 150 * quantity;
//         console.log("Burger");
//         break;

//     case 2:
//         totalPrice = 250 * quantity;
//         console.log("Pizza");
//         break;

//     case 3:
//         totalPrice = 180 * quantity;
//         console.log("Pasta");
//         break;

//     case 4:
//         totalPrice = 120 * quantity;
//         console.log("Sandwich");
//         break;

//     default:
//         console.log("Invalid order");
// }

// console.log("Total Price =", totalPrice);


//Electricity Bill + Discount
// const unit =350;
// let originalBill;
// let discount;
// let finalBill;

// if(unit>0 && unit<=100){
//     originalBill = unit * 5;
// }else if(unit>=101 && unit <=200){
//     originalBill = (100*5)+((unit-100)*7);
// }else{
//     originalBill = (100*7)+(100*5) +((unit-200)*10);
// }
// if(originalBill>=2000){
//         discount =originalBill*10/100;
//     }else{
//         discount =0;
//     }

//     finalBill =originalBill-discount
// console.log("Unit =", unit);
// console.log("Original Bill =", originalBill);
// console.log("Discount =", discount);
// console.log("Final Bill =", finalBill);



//Simple ATM Menu
// let choice = 4;
//  const currentBalance =10000;
//  const depositMoney=300;
//  const withdrawMoney =500;

//  switch(choice){
//     case 1:
//        console.log("current balance=",currentBalance);
//         break;
//     case 2:
//         let Deposit =currentBalance+depositMoney;
//         console.log("money deposit=",depositMoney);
//         console.log("current balance=",Deposit);
//         break
//     case 3:
//         let Withdraw =currentBalance -withdrawMoney;
//         if(Withdraw<= currentBalance){
//             console.log("Withdraw money=",withdrawMoney);
//             console.log("Remaining balance=",Withdraw);
//         }else{
//             console.log("insufficient balance")
//          }
//         break;
//     case 4:
//         console.log("goodbye!");
//         break;
//     default:
//         console.log("error");
// }