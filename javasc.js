// const balanceEL= document.querySelector('.balance-number');

// balanceEL.addEventListener('click',function(){
//     balanceEL.innerHTML='<div class="balance-number">500</div>';
// })
// let amount=2000
// const balanceText= `your balance is : ${amount}`
// console.log(balanceText)
// if(amount>0){
//     console.log('funds dey')
// }else{
//     console.log('sapa dey')
// }
// amount>0? console.log('funds dey'):console.log('sapa active');

// const incomes =[500,499,300]
// incomes.forEach((e)=>{ console.log(e + 10)})

// for( let i=0; i<=1; i++){
//     console.log(incomes[i])
// }
const transactionsEL= document.querySelector('.transactions')
const balanceNumberEL= document.querySelector('.balance-number')
const numberIncomeEL= document.querySelector('.number--income')
const numberExpensesEL= document.querySelector('.number--expenses')
const formEL= document.querySelector('.form')
const inputDiscriptionEL= document.querySelector('.input--discription')
const inputAmountEL= document.querySelector('.input--amount')

function clickHandler(event){
   const clickedEL= event.target.parentNode;
    clickedEL.remove()

// to update the amount after adding or removing item

    const amountEL = clickedEL.querySelector('.transaction__amount');
    const amount= +amountEL.textContent
    if(amount>0){
        
        const currentIncome = numberIncomeEL.textContent;
        const upDatedIncome= currentIncome - amount
        numberIncomeEL.textContent=upDatedIncome
        
    }else{
       
        const currentExpense= numberExpensesEL.textContent
        const updatedExpense= currentExpense - amount*-1
        numberExpensesEL.textContent=updatedExpense
    }

    // to update the balance

    const income= +numberIncomeEL.textContent
    const expenses= +numberExpensesEL.textContent
    const updatedBalance=income - expenses
    balanceNumberEL.textContent= updatedBalance

    // to change the balance color if nagative

    updatedBalance<0? balanceNumberEL.style.color='red':balanceNumberEL.style.color='black' ; 
}

// to remove transaction items visually

transactionsEL.addEventListener('click',clickHandler)

// for the form
function submitHandler(event){

    
        // to prevent refresh when button is clicked
        event.preventDefault();
        // to insert inputs
        const discription=inputDiscriptionEL.value;
        const amount= +inputAmountEL.value;
        // to clear input after submiting
        inputAmountEL.value='';
        inputDiscriptionEL.value='';
        // to insert the input to the transaction field
    
        const transaction=`<li class="transaction transaction--${amount>0?'income':'expense'}">
              <span class="transaction__text">${discription}</span>
              <span class="transaction__amount">${amount>0?'+':''}${amount}</span>
              <button class="transaction__btn">X</button>
            </li>`;
        transactionsEL.insertAdjacentHTML('beforeend',transaction);
    
        // to update balance,income and expenses
         if(amount>0){
            
            const currentIncome = +numberIncomeEL.textContent;
            const upDatedIncome= currentIncome + amount
            numberIncomeEL.textContent=upDatedIncome
            
        }else{
           
            const currentExpense= +numberExpensesEL.textContent
            const updatedExpense= currentExpense - amount
            numberExpensesEL.textContent=updatedExpense
        }

           // to update the balance

    const income= +numberIncomeEL.textContent
    const expenses= +numberExpensesEL.textContent
    const updatedBalance=income - expenses
    balanceNumberEL.textContent= updatedBalance
}
formEL.addEventListener('submit',submitHandler)