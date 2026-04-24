function printHistory(num){
    document.getElementById("history-value").innerText = num;
}
// printHistory(500*1000)

function getHistory(){
    return document.getElementById("history-value").innerText
}

// alert(getHistory())


function printOutput(num){
   if(num==""){
    document.getElementById("output-value").innerText = num;
   }
   else{
    document.getElementById("output-value").innerText = getFormattedNumber(num);
   }
}
// printOutput('')

function getOutput(){
    return document.getElementById("output-value").innerText
}
// alert(getOutput())

function getFormattedNumber(num){
    let n = Number(num);
    let value = n.toLocaleString("en");
    return value;
}


function reverseNumberFormat(num){
    return Number(num.replace(/,/g, ""))
}
// alert(reverseNumberFormat(getOutput()))


let operator = document.getElementsByClassName("operator")
for(let i=0;i<operator.length;i++){
    operator[i].addEventListener("click", function(){
        // alert(this.id);
        if(this.id=="clear"){
            printHistory("")
            printOutput("")
        }

        else if(this.id=="backspace"){
            let output = reverseNumberFormat(getOutput()).toString()
            if(output){
                output=output.substr(0,output.length-1)
                printOutput(output)
            }
        }

         else{
            let output = getOutput()
            let history = getHistory()
            if(output!=""){
                output=reverseNumberFormat(output)
                history=history+output
                if(this.id=="="){
                    let result = eval(history)
                    printOutput(result)
                    printHistory("")
                }
                else{
                    history=history+this.id
                    printHistory(history)
                    printOutput("")
                }
            }
        }
    })
}

let number = document.getElementsByClassName("number")
for(let i=0;i<number.length;i++){
    number[i].addEventListener("click", function(){
        // alert(this.id);
        let output = reverseNumberFormat(getOutput())
        if(output!=NaN)//if output is a number
        output=output+this.id
        printOutput(output)
    })
}