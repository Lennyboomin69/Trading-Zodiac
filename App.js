import React, { useState, useEffect } from "react";
import { addDays, format, startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";

const zodiacCycle = [
  "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
  "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"
];

const zodiacAllies = {
  Rat: { allies: ["Dragon", "Monkey", "Ox"], clash: "Horse" },
  Ox: { allies: ["Snake", "Rooster", "Rat"], clash: "Goat" },
  Tiger: { allies: ["Horse", "Dog", "Pig"], clash: "Monkey" },
  Rabbit: { allies: ["Goat", "Pig", "Dog"], clash: "Rooster" },
  Dragon: { allies: ["Rat", "Monkey", "Rooster"], clash: "Dog" },
  Snake: { allies: ["Ox", "Rooster", "Monkey"], clash: "Pig" },
  Horse: { allies: ["Tiger", "Dog", "Goat"], clash: "Rat" },
  Goat: { allies: ["Rabbit", "Pig", "Horse"], clash: "Ox" },
  Monkey: { allies: ["Rat", "Dragon", "Snake"], clash: "Tiger" },
  Rooster: { allies: ["Ox", "Snake", "Dragon"], clash: "Rabbit" },
  Dog: { allies: ["Tiger", "Horse", "Rabbit"], clash: "Dragon" },
  Pig: { allies: ["Rabbit", "Goat", "Tiger"], clash: "Snake" }
};

const tradingPairs = {
  Rabbit: ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","NZD/USD","USD/CAD","USD/CHF","EUR/JPY","GBP/JPY","AUD/JPY"],
  Rat: ["EUR/USD","USD/JPY","GBP/JPY","AUD/JPY","NZD/USD","USD/CHF","EUR/GBP","USD/CAD","EUR/JPY","AUD/USD"],
  Ox: ["GBP/USD","EUR/CHF","USD/JPY","AUD/USD","CAD/JPY","USD/CHF","NZD/JPY","EUR/GBP","GBP/JPY","USD/CAD"],
  Tiger: ["AUD/JPY","GBP/JPY","USD/CAD","NZD/JPY","EUR/AUD","GBP/USD","USD/CHF","EUR/JPY","AUD/USD","EUR/USD"],
  Dragon: ["GBP/JPY","EUR/JPY","AUD/USD","USD/CAD","USD/CHF","EUR/USD","GBP/USD","AUD/JPY","NZD/USD","EUR/GBP"],
  Snake: ["USD/CHF","USD/JPY","EUR/USD","GBP/JPY","NZD/JPY","AUD/JPY","USD/CAD","EUR/JPY","GBP/USD","AUD/USD"],
  Horse: ["AUD/JPY","NZD/USD","GBP/JPY","EUR/JPY","USD/CAD","AUD/USD","GBP/USD","USD/CHF","EUR/USD","NZD/JPY"],
  Goat: ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","NZD/USD","USD/CAD","USD/CHF","EUR/JPY","GBP/JPY","AUD/JPY"],
  Monkey: ["USD/JPY","USD/CHF","GBP/USD","AUD/USD","NZD/JPY","EUR/USD","USD/CAD","GBP/JPY","AUD/JPY","EUR/JPY"],
  Rooster: ["EUR/GBP","USD/JPY","USD/CHF","AUD/USD","EUR/USD","GBP/USD","USD/CAD","AUD/JPY","NZD/JPY","EUR/JPY"],
  Dog: ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","NZD/USD","USD/CAD","USD/CHF","EUR/JPY","GBP/JPY","AUD/JPY"],
  Pig: ["AUD/USD","NZD/USD","GBP/USD","EUR/USD","USD/JPY","EUR/JPY","GBP/JPY","AUD/JPY","USD/CHF","USD/CAD"]
};

const avoidPairs = {
  Rabbit: ["USD/TRY","USD/ZAR","USD/MXN","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/DKK","USD/HKD","USD/SGD"],
  Rat: ["USD/TRY","USD/ZAR","USD/MXN","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/DKK","USD/HKD","USD/SGD"],
  Ox: ["USD/ZAR","USD/TRY","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/HUF","USD/PLN","USD/HKD","USD/SGD"],
  Tiger: ["USD/TRY","USD/ZAR","USD/MXN","USD/SEK","USD/NOK","USD/HKD","USD/PLN","USD/HUF","USD/CNH","USD/SGD"],
  Dragon: ["USD/TRY","USD/ZAR","USD/MXN","USD/NOK","USD/SEK","USD/HKD","USD/DKK","USD/PLN","USD/HUF","USD/SGD"],
  Snake: ["USD/ZAR","USD/TRY","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/PLN","USD/HUF","USD/HKD","USD/SGD"],
  Horse: ["USD/TRY","USD/ZAR","USD/MXN","USD/SEK","USD/NOK","USD/HKD","USD/PLN","USD/HUF","USD/CNH","USD/SGD"],
  Goat: ["USD/TRY","USD/ZAR","USD/MXN","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/DKK","USD/HKD","USD/SGD"],
  Monkey: ["USD/TRY","USD/ZAR","USD/MXN","USD/SEK","USD/NOK","USD/HKD","USD/PLN","USD/HUF","USD/CNH","USD/SGD"],
  Rooster: ["USD/ZAR","USD/TRY","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/HUF","USD/PLN","USD/HKD","USD/SGD"],
  Dog: ["USD/TRY","USD/ZAR","USD/MXN","EUR/TRY","GBP/TRY","USD/SEK","USD/NOK","USD/DKK","USD/HKD","USD/SGD"],
  Pig: ["USD/TRY","USD/ZAR","USD/MXN","USD/SEK","USD/NOK","USD/HKD","USD/PLN","USD/HUF","USD/CNH","USD/SGD"]
};

const stockSuggestions = {};
const cryptoSuggestions = {};
zodiacCycle.forEach(z => {
  stockSuggestions[z] = ["AAPL","MSFT","GOOGL","AMZN","TSLA","META","NVDA","BABA","NFLX","JPM"];
  cryptoSuggestions[z] = ["BTC/USD","ETH/USD","XRP/USD","LTC/USD","SOL/USD","ADA/USD","DOT/USD","BNB/USD","DOGE/USD","AVAX/USD"];
});

const sessions = [
  { name: "Sydney", open: 22, close: 7 },
  { name: "Tokyo", open: 0, close: 9 },
  { name: "London", open: 8, close: 17 },
  { name: "New York", open: 13, close: 22 }
];

const referenceDate = new Date(2025, 7, 18);
const referenceIndex = zodiacCycle.indexOf("Goat");

function getZodiac(date) {
  const diffDays = Math.floor((date - referenceDate) / (1000 * 60 * 60 * 24));
  let index = (referenceIndex + diffDays) % 12;
  if (index < 0) index += 12;
  return zodiacCycle[index];
}

function getUTCHour() { return new Date().getUTCHours(); }

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedZodiac, setSelectedZodiac] = useState("Rabbit");
  const [utcHour, setUtcHour] = useState(getUTCHour());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("calendar");

  useEffect(() => {
    const timer = setInterval(() => setUtcHour(getUTCHour()), 60000);
    return () => clearInterval(timer);
  }, []);

  const days = eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) });
  const { allies, clash } = zodiacAllies[selectedZodiac];
  const today = new Date();

  const zodiacDropdown = (
    <select value={selectedZodiac} onChange={(e) => setSelectedZodiac(e.target.value)}>
      {zodiacCycle.map((z) => <option key={z} value={z}>{z}</option>)}
    </select>
  );

  return (
    <div style={{ display: "flex", background: "#fff", color: "#111", height: "100vh" }}>
      <div style={{ width: sidebarOpen ? "220px" : "0", background: "#f3f4f6", transition: "0.3s", overflowX: "hidden", padding: sidebarOpen ? "20px" : "0" }}>
        {sidebarOpen && (
          <>
            <h2>📌 Menu</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li><button onClick={() => setActiveSection("calendar")}>📅 Calendar</button></li>
              <li><button onClick={() => setActiveSection("pairs")}>✅ Suggested Pairs</button></li>
              <li><button onClick={() => setActiveSection("avoid")}>❌ Avoid Pairs</button></li>
              <li><button onClick={() => setActiveSection("stocks")}>📈 Stocks</button></li>
              <li><button onClick={() => setActiveSection("crypto")}>₿ Crypto</button></li>
              <li><button onClick={() => setActiveSection("sessions")}>🕒 Sessions</button></li>
            </ul>
          </>
        )}
      </div>

      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ marginBottom: "10px" }}>
          {sidebarOpen ? "Close ☓" : "☰ Menu"}
        </button>

        <h1>🐇 Zodiac Trading Calendar</h1>
        <p>Today is <strong>{format(today, "EEEE, MMMM d, yyyy")}</strong> — Zodiac: <strong>{getZodiac(today)}</strong></p>

        {activeSection === "calendar" && (
          <div id="calendar">
            <h2>📅 Calendar</h2>
            {zodiacDropdown}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "5px", marginTop: "10px" }}>
              {days.map((day) => {
                const zodiac = getZodiac(day);
                let bg = "#f9fafb";
                if (allies.includes(zodiac)) bg = "#d1fae5";
                if (zodiac === clash) bg = "#fee2e2";
                return (
                  <div key={day.toISOString()} style={{ background: bg, padding: "10px", borderRadius: "5px", textAlign: "center" }}>
                    <div style={{ fontWeight: "bold" }}>{format(day, "d")}</div>
                    <div style={{ fontSize: "12px" }}>{zodiac}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
              <button onClick={() => setCurrentMonth(addDays(startOfMonth(currentMonth), -1))}>Prev</button>
              <span style={{ fontWeight: "bold" }}>{format(currentMonth, "MMMM yyyy")}</span>
              <button onClick={() => setCurrentMonth(addDays(endOfMonth(currentMonth), 1))}>Next</button>
            </div>
          </div>
        )}

        {activeSection === "pairs" && (
          <div id="pairs">
            <h2>✅ Suggested Trading Pairs</h2>
            {zodiacDropdown}
            <ul>{tradingPairs[selectedZodiac]?.map((pair, i) => <li key={i}>{pair}</li>)}</ul>
          </div>
        )}

        {activeSection === "avoid" && (
          <div id="avoid">
            <h2>❌ Avoid Trading Pairs</h2>
            {zodiacDropdown}
            <ul>{avoidPairs[selectedZodiac]?.map((pair, i) => <li key={i}>{pair}</li>)}</ul>
          </div>
        )}

        {activeSection === "stocks" && (
          <div id="stocks">
            <h2>📈 Stock Suggestions</h2>
            {zodiacDropdown}
            <ul>{stockSuggestions[selectedZodiac]?.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        )}

        {activeSection === "crypto" && (
          <div id="crypto">
            <h2>₿ Crypto Suggestions</h2>
            {zodiacDropdown}
            <ul>{cryptoSuggestions[selectedZodiac]?.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
        )}

        {activeSection === "sessions" && (
          <div id="sessions">
            <h2>🕒 Forex Session Times (UTC)</h2>
            {zodiacDropdown}
            <p>Current UTC Hour: {utcHour}:00</p>
            <table border="1" cellPadding="5" style={{ width: "100%" }}>
              <thead style={{ background: "#f3f4f6" }}>
                <tr><th>Session</th><th>Open</th><th>Close</th><th>Status</th></tr>
              </thead>
              <tbody>
                {sessions.map(s => {
                  const isOpen = s.open < s.close ? utcHour >= s.open && utcHour < s.close : utcHour >= s.open || utcHour < s.close;
                  return (
                    <tr key={s.name} style={{ background: isOpen ? "#dcfce7" : "#f9fafb" }}>
                      <td>{s.name}</td>
                      <td>{s.open}:00</td>
                      <td>{s.close}:00</td>
                      <td>{isOpen ? "Open" : "Closed"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}