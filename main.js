/*
    Used to fetch data from CoinGecko: current price, historical data, etc.
 */
const apiUrl = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&precision=2&vs_currencies=usd";
const histUrl = "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=30";

/*
    Fetches the current price of bitcoin & updates the value appropriately in the text field ("id = currentPrice").
*/
async function getCurrentPrice() {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        const currentPrice = data.bitcoin.usd; // store the price extracted from json format stored in data

        // update the text input field on the web with the current price of bitcoin
        document.getElementById("currentPrice").value = "$" + currentPrice;
    } catch (error) {
        console.error("Error getching Bitcoin price:", error);
        document.getElementById("currentPrice").value = "NaN";
    }
}

/*
    Fetches the price of bitcoin for the past 30 days
*/
async function getHistoricalPrices() {
    const response = await fetch(histUrl);
    const historicalData = await response.json();
    
    return historicalData.prices;
}

/*
    Linear Regression model: given n data points analyze trends/variations in x and y values (day, price) and return m (slope) and b (intercept) values. Values calculated using formula for slope and intercept
*/
function linearRegression(data) {
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

    data.forEach(([x, y]) => {
        sumX += x; // sum of days
        sumY += y; // sum of prices
        sumXY += x * y; // sum of xy for each data point
        sumXX += x * x; // sum of x^2
    }); 

    const m = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX); // calculate the best-fit line
    const b = (sumY - m * sumX) / n; // calculate when x = 0 (starting value of line)

    return {m, b};
}

/*
    Calculate y with the specified m, b, x values
*/
function predictLinear(m, b, x) {
    return m * x + b;
}

/*
    Using the Linear Regression model created above, predict the price of bitcoin in the next 24 hours & the next 7 days
*/
async function predictPrices() {
    try {
        const prices = await getHistoricalPrices();

        // format = [[0, price1], [1, price2]...]
        const formattedData = prices.map((entry, index) => [index, entry[1]]);
        const {m, b} = linearRegression(formattedData);


        const tmrPrediction = predictLinear(m, b, formattedData.length); // predict day 30
        
        const weekPrediction = predictLinear(m, b, formattedData.length + 6); // predict day 37

        // update value in html
        document.getElementById("tmrPrice").value = "$" + tmrPrediction.toFixed(2);
        document.getElementById("weekPrice").value = "$" + weekPrediction.toFixed(2);
    } catch (error) {
        console.error("Error predicting price: ", error);
        document.getElementById("tmrPrice").value = "NaN";
        document.getElementById("weekPrice").value = "NaN";
    }
}


/*
    Fetch and update prices once the window is loaded
*/
window.onload = () => {
    getCurrentPrice();
    predictPrices();
}





/*
    Using regression.js, predict the price of bitcoin in the next 24 hours & the next 7 days
*/
// async function predictPrices() {
//     try {
//         const prices = await getHistoricalPrices();

//         // format = [[0, price1], [1, price2]...]
//         const formattedData = prices.map((entry, index) => [index, entry[1]]);

//         const result = regression.linear(formattedData);
//         const tomorrowIndex = formattedData.length; // index 30
//         const tmrPrediction = result.predict(tomorrowIndex)[1];

//         const weekPrediction = regression.linear(formattedData).predict(formattedData.length + 6)[1];

//         // update value in html
//         document.getElementById("tmrPrice").value = "$" + tmrPrediction.toFixed(2);
//         document.getElementById("weekPrice").value = "$" + weekPrediction.toFixed(2);
//     } catch (error) {
//         console.error("Error predicting price: ", error);
//         document.getElementById("tmrPrice").value = "NaN";
//         document.getElementById("weekPrice").value = "NaN";
//     }
// }




