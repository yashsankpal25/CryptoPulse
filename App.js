import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [dateTime, setDateTime] = useState(new Date());

  // Update date and time every second
  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Sample static coin data
  useEffect(() => {
    const sampleCoins = [
      { id: "bitcoin", name: "Bitcoin", symbol: "btc", current_price: 34000, price_change_percentage_24h: 2.5, market_cap: 650000000000, image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png" },
      { id: "ethereum", name: "Ethereum", symbol: "eth", current_price: 2200, price_change_percentage_24h: -1.2, market_cap: 260000000000, image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png" },
      { id: "cardano", name: "Cardano", symbol: "ada", current_price: 1.2, price_change_percentage_24h: 0.5, market_cap: 40000000000, image: "https://assets.coingecko.com/coins/images/975/large/cardano.png" },
      { id: "solana", name: "Solana", symbol: "sol", current_price: 35, price_change_percentage_24h: -3.2, market_cap: 12000000000, image: "https://assets.coingecko.com/coins/images/4128/large/solana.png" },
      { id: "ripple", name: "Ripple", symbol: "xrp", current_price: 0.9, price_change_percentage_24h: 1.1, market_cap: 45000000000, image: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png" },
      { id: "dogecoin", name: "Dogecoin", symbol: "doge", current_price: 0.07, price_change_percentage_24h: -0.8, market_cap: 9500000000, image: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png" },
      { id: "polkadot", name: "Polkadot", symbol: "dot", current_price: 18, price_change_percentage_24h: 2.2, market_cap: 20000000000, image: "https://assets.coingecko.com/coins/images/12171/large/polkadot.png" },
      { id: "litecoin", name: "Litecoin", symbol: "ltc", current_price: 150, price_change_percentage_24h: -0.5, market_cap: 10000000000, image: "https://assets.coingecko.com/coins/images/2/large/litecoin.png" },
      { id: "binancecoin", name: "Binance Coin", symbol: "bnb", current_price: 320, price_change_percentage_24h: 1.7, market_cap: 50000000000, image: "https://assets.coingecko.com/coins/images/825/large/binance-coin-logo.png" },
    ];
    setCoins(sampleCoins);
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1 className="app-title">Crypto Pulse</h1>
        <p className="date-time">{dateTime.toLocaleString()}</p>
      </header>

      <div className="coin-grid">
        {coins.map((coin, index) => (
          <div
            key={coin.id}
            className="coin-card fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="coin-header">
              <img src={coin.image} alt={coin.name} className="coin-logo" />
              <div>
                <h3 className="coin-name">{coin.name}</h3>
                <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
              </div>
            </div>
            <div className="coin-body">
              <p className="coin-price">${coin.current_price.toLocaleString()}</p>
              <p className={`coin-change ${coin.price_change_percentage_24h >= 0 ? "up" : "down"}`}>
                {coin.price_change_percentage_24h.toFixed(2)}%
              </p>
              <p className="coin-marketcap">Mkt Cap: ${coin.market_cap.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
