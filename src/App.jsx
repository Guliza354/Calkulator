import React, { useState } from "react";
import "./App.css"; // для стилей
import Footer from "./Components/Footer/Footer";

export default function App() {
  const [amount, setAmount] = useState(10000);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(10);
  const [income, setIncome] = useState(null);
  const [total, setTotal] = useState(null);

  const calculate = () => {
    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(rate) / 100 / 12;
    const time = parseFloat(months);

    const profit = principal * monthlyRate * time; // простые проценты
    const finalAmount = principal + profit;

    setIncome(profit.toFixed(2));
    setTotal(finalAmount.toFixed(2));
  };

  return (
    <div className="container">
      {/* Шапка */}
      <header className="header">
        <h1>Калькулятор доходности депозитов</h1>
        <p>
          Планируете разместить депозит и хотите заранее рассчитать доходность?
          Воспользуйтесь нашим онлайн-калькулятором депозитов! Укажите сумму
          вклада, выберите срок размещения и процентную ставку, чтобы узнать
          точную сумму дохода.
        </p>
      </header>

      {/* Форма */}
      <div className="calculator">
        <label>
          Сумма вклада:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <label>
          Срок депозита (в месяцах):
          <select value={months} onChange={(e) => setMonths(e.target.value)}>
            <option value={1}>1 мес.</option>
            <option value={12}>12 мес.</option>
            <option value={60}>60 мес.</option>
          </select>
        </label>

        <label>
          Процентная ставка (% годовых):
          <select value={rate} onChange={(e) => setRate(e.target.value)}>
            <option value={0.5}>0.5%</option>
            <option value={10}>10%</option>
            <option value={25}>25%</option>
          </select>
        </label>

        <button onClick={calculate}>Рассчитать</button>

        {income && total && (
          <div className="result">
            <p>Ваш доход составит: {income} ₽</p>
            <p>Итоговая сумма к получению: {total} ₽</p>
          </div>
        )}

        <p className="note">
          Расчёты предварительные. Предложение не является публичной офертой.
        </p>
      </div>
      <Footer/>
    </div>
  );
}
