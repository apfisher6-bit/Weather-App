document.getElementById('btn').addEventListener('click', async () => {
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const cntry = document.getElementById('cntry').value;
    const resultDiv = document.getElementById('result');

    resultDiv.textContent = 'Loading...';

    try {
        const url1 = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&country=${cntry}`;
        const response1 = await fetch(url1);
        if (!response1.ok) throw new Error('request failed: ' + response1.status);
        const data1 = await response1.json();

        let lat, lon;
        for (let result of data1.results) {
            if(result.admin1 === state) {
                lat = result.latitude;
                lon = result.longitude;
                break;
            }
        }
        if (lat && lon) {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_mean&temperature_unit=fahrenheit`;
            const response = await fetch(url);
            if (!response.ok) throw new Error('Request failed: ' + response.status);
            const data = await response.json();
            const date = data.daily.time[0];
            const temp = data.daily.temperature_2m_mean[0];
            resultDiv.textContent = `Date: ${date} — Temp: ${temp} °F`;
        } else {
            resultDiv.textContent = 'Location not found.';
        }
    } catch (err) {
        resultDiv.textContent = 'Error: ' + err.message;
    }
});

const allInputs = document.getElementById('inputs');

function clearInputText() {
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const cntry = document.getElementById('cntry').value;
    city.value = '';
    state.value = '';
    cntry.value = '';
};

allInputs.addEventListener('mouseover', clearInputText);