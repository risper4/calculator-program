//Pseudocode
// 1. Create an addition function that returns added values
// 2. Create an subtraction function that returns subtracted values
// 3. Create an multiplication function that returns multiplied values
// 4. Create an division function that returns divided values
// 5. Create a function that tracks calculation history stored in an empty array
    //It should entail an object
// 6. Create a function that adds to the history which has a for loop
// 7. Create a function to display the history



function addition (num1,num2){
    const result = num1 + num2
    saveTrackHistory(num1,num2,"+",result)
    return result
}


function subtraction (num1,num2){
    const result = num1 - num2
    saveTrackHistory(num1,num2,"-",result)
    return result
}


function multiplication (num1,num2){
    const result = num1 * num2
    saveTrackHistory(num1,num2,"*",result)
    return result
}


function division (num1,num2){
    if (num2 === 0){
        console.log("Error")
        return null
    }
    const result = num1/num2
    saveTrackHistory(num1,num2,"/",result)
    return result
}


let history = []

function saveTrackHistory (num1,num2,operator,result){
    const save = history.push(
        {
            operands1 : num1,
            operands2 : num2,
            operator : operator,
            result : result
        }
    )
}


function display (){
    history.forEach((element,index) => {
        console.log(
            `${index + 1}. ${element.operands1} ${element.operator} ${element.operands2} = ${element.result}`
        );
    });
}

addition(5,2)
division(10/2)
display()
