import React, { useCallback } from "react";
import DateForm from "../components/DateForm";
import type { FormInputs } from "../types";
import type { Result } from "../types";
import type { Page } from "../types";

const AgeCalculatorPage: React.FC<{ navigate: (path: Page) => void, setResult: (result: Result) => void }> = ({ navigate, setResult }) => {
  const handleAgeCalculation = useCallback((data: FormInputs) => {
    const { day, month, year } = data;
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    if (birthDate > today) {
      alert("A data de nascimento não pode ser no futuro!");
      setResult({ years: '--', months: '--', days: '--' });
      return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    setResult({ years, months, days });
  }, [setResult]);

  return (
    <div className="flex flex-col items-center gap-8">
      <DateForm 
        onCalculate={handleAgeCalculation}
        title="Calculadora de Idade"
        description="Insira sua data de nascimento abaixo."
      />
      <button
        onClick={() => navigate('countdown')}
        className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-600 transition-colors"
      >
        Ir para Contagem Regressiva de Evento
      </button>
    </div>
  );
};

export default AgeCalculatorPage;
