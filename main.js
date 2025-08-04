const cardholderInput = document.querySelector(".cardholder-name-input");
const cardName = document.querySelector(".card-name");
const cardholderName = document.querySelector(".cardholder-name");
const cardNumberInput = document.querySelector(".card-number-input");
const cardNumbers = document.querySelectorAll(".number-in-card");
const cardNumberName = document.querySelector(".card-number-name")
const monthInput = document.querySelector(".month-input");
const monthOnCard = document.querySelector(".month");
const cvcInput = document.querySelector(".cvc-input");
const cvc = document.querySelector(".cvc-back");
const yearInput = document.querySelector(".year-input");
const yearOnCard = document.querySelector(".year");
const date = document.querySelector(".date");
const mm = document.querySelector(".mm");
const cvcName = document.querySelector(".cvc-name");
const button = document.querySelector(".confirm");
const form = document.querySelector(".form");
const formik = document.querySelector(".formik");
const inputCardholderValue = (e) => {
    let value = e.target.value;

    if(value.length > 30){
        cardholderName.innerHTML = "NAME MUST BE FROM 2 TO 30 ";
        cardholderName.style.color = "red";
        e.target.value = value.slice(0,30)
        return;
    }
    else {
        cardholderName.innerHTML = "CARDHOLDER NAME";
        cardholderName.style.color = "black";
    }
    cardName.innerHTML = value

}


cardholderInput.addEventListener("input",inputCardholderValue)

const inputCardNumberValue = (e) => {
    let value = e.target.value;

    if(value.length > 16){
        e.target.value = value.slice(0,16)
        return
    }
    else if (!/^\d*$/.test(value)) {
        cardNumberName.innerHTML = "WRONG FORMAT, NUMBERS ONLY";
        cardNumberName.style.color = "red";
        return
    }
    else{
        cardNumberName.innerHTML = "CARD NUMBER";
        cardNumberName.style.color = "black";
    }

    for(let i = 0; i < cardNumbers.length;i++){
        cardNumbers[i].innerHTML = value;
    }
}

cardNumberInput.addEventListener("input",inputCardNumberValue)


const inputMonthValue = (e) => {
    let value = e.target.value;
    if(value.length > 2) {
        e.target.value = value.slice(0,2)
        return;
    }
    else if (!/^\d*$/.test(value)){
        date.innerHTML = "WRONG";
        date.style.color = "red";
        return
    }
        else{
        date.innerHTML = "EXP. DATE";
        date.style.color = "black";
    }
    monthOnCard.innerHTML = value;

}

monthInput.addEventListener("input",inputMonthValue)

const inputCvcValue = (e) => {
    let value = e.target.value;
    if(value.length > 3){
        e.target.value = value.slice(0,3)
        return
    }
     else if (!/^\d*$/.test(value)){
        cvcName.innerHTML = "WRONG CVC";
        cvcName.style.color = "red";
        return
    }
        else{
        cvcName.innerHTML = "CVC";
        cvcName.style.color = "black";
    }
    cvc.innerHTML = value
}

cvcInput.addEventListener("input",inputCvcValue)

const inputYearValue = (e) => {
    let value = e.target.value;
    if(value.length > 4){
        e.target.value = value.slice(0,4)
        return
    }
    else if (!/^\d*$/.test(value)){
        mm.innerHTML = "WRONG";
        mm.style.color = "red";
        return
    }
        else{
        mm.innerHTML = "(MM/YY)";
        mm.style.color = "black";
    }
    yearOnCard.innerHTML = value
}

yearInput.addEventListener("input",inputYearValue)


const isFormValid = () => {
    let valid = true;

    const nameValue = cardholderInput.querySelector("input").value.trim();
    const numberValue = cardNumberInput.querySelector("input").value.trim();
    const monthValue = monthInput.value.trim();
    const yearValue = yearInput.value.trim();
    const cvcValue = cvcInput.value.trim();

    if (nameValue === "") {
        cardholderName.innerHTML = "NAME IS REQUIRED";
        cardholderName.style.color = "red";
        valid = false;
    }

    if (numberValue === "") {
        cardNumberName.innerHTML = "CARD NUMBER IS REQUIRED";
        cardNumberName.style.color = "red";
        valid = false;
    }

    if (monthValue === "") {
        date.innerHTML = "MONTH";
        date.style.color = "red";
        valid = false;
    } else if (parseInt(monthValue) > 12) {
        date.innerHTML = "MONTH";
        date.style.color = "red";
        valid = false;
    }

    if (yearValue === "") {
        mm.innerHTML = "YEAR";
        mm.style.color = "red";
        valid = false;
    }

    if (cvcValue === "") {
        cvcName.innerHTML = "CVC IS REQUIRED";
        cvcName.style.color = "red";
        valid = false;
    }

    return valid;
};

const showCompletedState = (e) => {
    e.preventDefault(); 

    if (!isFormValid()) return;


    form.style.display = "none";
    formik.style.display = "block";
};


button.addEventListener("click",showCompletedState)