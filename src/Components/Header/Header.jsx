import React from "react";
import "./Header.css"; // подключение CSS

export default function Header() {
  return (
    <header className="header">
      <h1 className="header__title">Калькулятор доходности депозитов</h1>
      <p className="header__subtitle">
        Узнайте, сколько заработает ваш вклад за выбранный срок
      </p>
    </header>
  );
}
