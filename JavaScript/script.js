const apiKey = "cfbb6cd338146975048e3ee8fbd9d640";

const cidadeInput = document.querySelector('#cidade-input');
const pesquisarBtn = document.querySelector('#pesquisar');

const climaDadosContainer = document.querySelector('#clima-dados');
const cidadeElement = document.querySelector('#cidade span');
const temperaturaElement = document.querySelector('#temperatura span');
const descricaoElement = document.querySelector('#descricao');
const iconeClimaElement = document.querySelector('#clima-icone');
const umidadeElement = document.querySelector('#umidade span');
const ventoElement = document.querySelector('#vento span');
const errorMessageContainer = document.querySelector('#error-message');

const toggleLoader = () => {
    // Implement loader toggling if desired
};

const getWeatherData = async (city) => {
    const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`;
    const res = await fetch(apiWeatherURL);
    if (!res.ok) {
        return null;
    }
    const data = await res.json();
    return data;
};

const showWeatherData = (data) => {
    if (!data) {
        showErrorMessage();
        return;
    }

    hideErrorMessage();
    cidadeElement.innerText = data.name;
    temperaturaElement.innerText = Math.round(data.main.temp);
    descricaoElement.innerText = data.weather[0].description;
    iconeClimaElement.setAttribute("src", `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`);
    umidadeElement.innerText = `${data.main.humidity}%`;
    ventoElement.innerText = `${data.wind.speed}km/h`;
    climaDadosContainer.classList.remove('hide');
};

const showErrorMessage = () => {
    climaDadosContainer.classList.add('hide');
    errorMessageContainer.classList.remove('hide');
};

const hideErrorMessage = () => {
    errorMessageContainer.classList.add('hide');
};

const handleSearch = async (e) => {
    e.preventDefault();
    const city = cidadeInput.value;
    if (!city) return;

    toggleLoader();
    const data = await getWeatherData(city);
    toggleLoader();
    showWeatherData(data);
};

pesquisarBtn.addEventListener("click", handleSearch);

cidadeInput.addEventListener("keyup", (e) => {
    if (e.code === "Enter") {
        handleSearch(e);
    }
});
