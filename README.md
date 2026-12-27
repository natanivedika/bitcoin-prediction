# bitcoin-prediction

A lightweight, client-side web application that fetches live Bitcoin price data and 30-day historical market prices from the CoinGecko API, then applies a custom linear regression model to forecast Bitcoin's price over the next 24 hours and 7 days.

- Fetches and displays the current USD price of Bitcoin on page load.
- Pulls the past 30 days of Bitcoin market chart data from CoinGecko's public v3 API.
- Displays predicted Bitcoin values for the **next 24 hours** and the **next 7 days**.
- Runs entirely locally in the browser using HTML, CSS, and JavaScript.

1. **Data Fetching (`main.js`):**
    - Requests the current price from `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&precision=2&vs_currencies=usd`
    - Requests 30-day historical prices from `https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=30`
2. **Trend Analysis:**
    - Formats the historical prices as `[index, price]` pairs.
    - Computes the slope ($m$) and y-intercept ($b$) using ordinary least squares linear regression:
     $$m = \frac{n\sum xy - \sum x \sum y}{n\sum x^2 - (\sum x)^2}, \quad b = \frac{\sum y - m\sum x}{n}$$
3. **Price Prediction:**
    - Uses `predictLinear(m, b, x)` to project the trend forward for the 24-hour and 7-day horizons and populates the dashboard read-only fields (`currentPrice`, `tmrPrice`, and `weekPrice`).

# Getting Started

No build tools, package managers, or backend servers are required.

1. Clone the repo:
    ```
    git clone [https://github.com/](https://github.com/)natanivedika/bitcoin-prediction.git
    cd bitcoin-prediction
    ```
2. Run locally:
    - Open `index.html` directly in your web browser (or serve it with a local static server such as VS Code's Live Server extension).
    - **Note:** Because this app uses CoinGecko's keyless public API, frequent page refreshes may occasionally hit rate limits, in which case fields will display `NaN` until the limit resets.
