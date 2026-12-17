const BASE_URL =
"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const button=document.querySelector("button");
const fromCurrency=document.querySelector(".from select");
const toCurrency=document.querySelector(".to select");
const msg=document.querySelector(".msg");
window.addEventListener("DOMContentLoaded",()=>{
  getExchangeRate();

});
const  dropdowns=document.querySelectorAll(".dropdown select");
for (let select of dropdowns){
  for(currCode in countryList){
    let newOption=document.createElement("option");
    newOption.innerText=currCode;
    newOption.value=currCode;
    if(select.name==="from" && currCode==="USD"){
      newOption.selected="selected";
    }
    if(select.name==="to" && currCode==="INR"){
      newOption.selected="selected";
    }

    select.append(newOption);
  }

 const updateRate=select.addEventListener("change",(event)=>{
  updateFlag(event.target);
});
}


const updateFlag=(element)=>{
  let currCode=element.value;
  let CountryCode=countryList[currCode];
  let newSrc=`https://flagsapi.com/${CountryCode}/flat/64.png`;
  let img =element.parentElement.querySelector("img");
  img.src=newSrc;
}
button.addEventListener("click",(event)=>{
 
 event.preventDefault();
 getExchangeRate();
});

const getExchangeRate=async()=>{
  let amount=document.querySelector(".amount input");
 let amntVal=amount.value;
 if(amntVal===""||amntVal<1){
  amntVal=1;
  amount.value="1";
 }
 console.log(fromCurrency.value,toCurrency.value);
 const url=`${BASE_URL}/${fromCurrency.value.toLowerCase()}.json`;
 let response= await fetch(url);
  let data = await response.json();
  const rate=data[fromCurrency.value.toLowerCase()][toCurrency.value.toLowerCase()];//data.usd.inr
  let finalAmt=amntVal*rate;
  msg.innerText=`${amntVal} ${fromCurrency.value} = ${finalAmt.toFixed(2)} ${toCurrency.value}`;


};
button.addEventListener("click",async(event)=>{
 
 event.preventDefault();
 getExchangeRate();
});
  