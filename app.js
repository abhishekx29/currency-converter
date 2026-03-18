
const BASE_URL = "https://open.er-api.com/v6/latest/";

const dropdowns= document.querySelectorAll(".dropdown select");
const btn= document.querySelector("button");

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";

        }else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.appendChild(newOption);
    }

    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/shiny/64.png`;
    let img= element.parentElement.querySelector("img");
    img.src= newSrc;
};

btn.addEventListener("click", (evt)=>{
    evt.preventDefault();
    let amount= parseFloat(document.getElementById("amount").value);
    let fromCurrency=document.getElementById("from").value;
    let toCurrency=document.getElementById("to").value;
    if(isNaN(amount) || amount<=0){
        alert("Please enter a valid amount");
        return;
    }   
    btn.innerText="Converting...";
    let url = BASE_URL + fromCurrency;
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Exchange rate API returned ${response.status} ${response.statusText}`);
        }
        return response.json();
      })
      .then(result => {
        if (result.result !== 'success') {
          throw new Error(`Exchange rate API error: ${result.error || JSON.stringify(result)}`);
        }
        // Support both api.exchangerate-api.com and open.er-api.com field names
        let exchangeRate = result.conversion_rates?.[toCurrency] ?? result.rates?.[toCurrency];
        if (exchangeRate == null) {
          throw new Error(`No rate found for ${toCurrency}`);
        }
        let convertedAmount = (amount * exchangeRate).toFixed(2);
        document.getElementById("result").innerText = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
        btn.innerText = "Convert";
      })
      .catch((error) => {
        console.error(error);
        alert(`Something went wrong: ${error.message}`);
        btn.innerText = "Convert";
      });
});