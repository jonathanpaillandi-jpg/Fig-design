import { useState, useEffect } from "react";
import { Slider } from "./ui/slider";
import { Card } from "./ui/card";

interface FinanceCalculatorProps {
  price: number;
}

export function FinanceCalculator({ price }: FinanceCalculatorProps) {
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(3.5);
  const [duration, setDuration] = useState(20);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const principal = price * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = duration * 12;

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / numberOfPayments);
    } else {
      const payment =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      setMonthlyPayment(payment);
    }
  }, [price, downPayment, interestRate, duration]);

  const loanAmount = price * (1 - downPayment / 100);
  const totalCost = monthlyPayment * duration * 12;
  const totalInterest = totalCost - loanAmount;

  return (
    <div className="space-y-6">
      {/* Down Payment */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm">Apport personnel</label>
          <span className="font-medium">{downPayment}%</span>
        </div>
        <Slider
          value={[downPayment]}
          onValueChange={(value) => setDownPayment(value[0])}
          min={10}
          max={50}
          step={5}
        />
        <div className="text-xs text-neutral-600 mt-1">
          {((price * downPayment) / 100).toLocaleString("fr-FR")} €
        </div>
      </div>

      {/* Interest Rate */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm">Taux d'intérêt</label>
          <span className="font-medium">{interestRate}%</span>
        </div>
        <Slider
          value={[interestRate]}
          onValueChange={(value) => setInterestRate(value[0])}
          min={1}
          max={6}
          step={0.1}
        />
      </div>

      {/* Duration */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm">Durée du prêt</label>
          <span className="font-medium">{duration} ans</span>
        </div>
        <Slider
          value={[duration]}
          onValueChange={(value) => setDuration(value[0])}
          min={10}
          max={30}
          step={5}
        />
      </div>

      {/* Results */}
      <Card className="bg-blue-50 border-blue-200 p-4 space-y-3">
        <div>
          <div className="text-sm text-neutral-600">Mensualité</div>
          <div className="text-2xl text-blue-600">
            {Math.round(monthlyPayment).toLocaleString("fr-FR")} €
          </div>
        </div>
        <div className="pt-3 border-t border-blue-200 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Montant emprunté</span>
            <span className="font-medium">
              {Math.round(loanAmount).toLocaleString("fr-FR")} €
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Coût total du crédit</span>
            <span className="font-medium">
              {Math.round(totalInterest).toLocaleString("fr-FR")} €
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Coût total</span>
            <span className="font-medium">
              {Math.round(totalCost).toLocaleString("fr-FR")} €
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
