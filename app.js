const btnE1 = document.getElementById("btn")
const joke1 = document.getElementById("jokes")

const apikey = "KOUFnUoE4zgPlSWM/UqgYw==JT7zYYKKdtAtajhN";
const option = {
    method: "GET",
   headers : {
        "X-Api-Key": apikey,
    },
};

const apiURL = "https://api.api-ninjas.com/v1/dadjokes"

async function getjoke(){
    joke1.innerText = "updating";
    btnE1.Disabled = "true";
    btnE1.innerText = "loading"
    const response = await fetch(apiURL,option)
    const data = await response.json()

    btnE1.Disabled = "false";
    btnE1.innerText = "Tell me a joke";

    joke1.innerText = data[0].joke;
    
}


btnE1.addEventListener("click" , getjoke)
