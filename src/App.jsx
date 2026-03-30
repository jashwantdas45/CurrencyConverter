import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/Curncyinfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };
  const [darkMode, setDarkMode] = useState(false);

  return (
  <div className={darkMode 
  ? "dark bg-black text-black h-screen flex justify-center items-center"
  : "bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 h-screen flex justify-center items-center"}>
      
      <div className="w-full max-w-md mx-auto rounded-2xl p-6 backdrop-blur-lg bg-white/20 shadow-2xl border border-white/30">
        
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center text-white mb-6 tracking-wide">
          💱 Currency Converter
        </h1>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          {/* FROM */}
          <div className="mb-3">
            <InputBox
              label="From"
              amount={amount}
              currencyOption={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectedCurrency={from}
              onAmountChange={(amount) => setAmount(amount)}
            />
          </div>

          {/* SWAP BUTTON */}
          <div className="relative w-full h-0.5 my-4">
            <button
              type="button"
              onClick={swap}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-4 py-1 rounded-full shadow-md transition"
            >
              ⇅
            </button>
          </div>

          {/* TO */}
          <div className="mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOption={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectedCurrency={to}
              amountDisabled
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-all duration-200 text-white px-4 py-3 rounded-xl font-semibold shadow-lg"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>
        </form>

        {/* RESULT */}
        <p className="text-center text-white mt-5 text-lg font-semibold">
          {amount} {from.toUpperCase()} ={" "}
          {convertedAmount.toFixed(2)} {to.toUpperCase()}
        </p>
      </div>
      <button 
  onClick={() => setDarkMode(!darkMode)}
  className="absolute top-5 right-5 bg-white px-3 py-1 rounded"
>
  {darkMode ? "☀ Light" : "🌙 Dark"}
</button>
    </div>
  );
}

export default App;