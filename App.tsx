
import React, { useState, useCallback } from 'react';
import Button from './components/Button';
import { Operator } from './types';

const App: React.FC = () => {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);

  const calculate = useCallback((a: number, b: number, op: Operator): number => {
    switch (op) {
      case Operator.Add:
        return a + b;
      case Operator.Subtract:
        return a - b;
      case Operator.Multiply:
        return a * b;
      case Operator.Divide:
        if (b === 0) return NaN; // Indicate error
        return a / b;
      default:
        return b;
    }
  }, []);

  const formatNumber = (num: number): string => {
    if (Number.isNaN(num)) return "Error";
    if (!Number.isFinite(num)) return "Infinity";
    // Format large numbers and long decimals
    const str = String(num);
    if (str.length > 10) {
      return num.toPrecision(7);
    }
    return str;
  }

  const handleDigitClick = useCallback((digit: string) => {
    if (waitingForOperand) {
      setDisplayValue(digit);
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  }, [displayValue, waitingForOperand]);

  const handleDecimalClick = useCallback(() => {
    if (waitingForOperand) {
        setDisplayValue('0.');
        setWaitingForOperand(false);
        return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  }, [displayValue, waitingForOperand]);

  const handleOperatorClick = useCallback((nextOperator: Operator) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue !== null && operator && !waitingForOperand) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplayValue(formatNumber(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(inputValue);
    }
    
    setWaitingForOperand(true);
    setOperator(nextOperator);
  }, [displayValue, operator, previousValue, waitingForOperand, calculate]);

  const handleEqualsClick = useCallback(() => {
    const inputValue = parseFloat(displayValue);
    if (operator && previousValue !== null) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplayValue(formatNumber(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  }, [displayValue, operator, previousValue, calculate]);
  
  const handleClearClick = useCallback(() => {
    setDisplayValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  }, []);

  const handleToggleSignClick = useCallback(() => {
    setDisplayValue(prev => String(parseFloat(prev) * -1));
  }, []);

  const handlePercentClick = useCallback(() => {
     setDisplayValue(prev => String(parseFloat(prev) / 100));
  }, []);

  const handleButtonClick = (label: string) => {
    switch (label) {
      case 'AC':
        handleClearClick();
        break;
      case '+/-':
        handleToggleSignClick();
        break;
      case '%':
        handlePercentClick();
        break;
      case Operator.Divide:
      case Operator.Multiply:
      case Operator.Subtract:
      case Operator.Add:
        handleOperatorClick(label as Operator);
        break;
      case '=':
        handleEqualsClick();
        break;
      case '.':
        handleDecimalClick();
        break;
      default:
        if (/\d/.test(label)) {
          handleDigitClick(label);
        }
    }
  };

  const buttonLayout = [
    { label: 'AC', className: 'bg-gray-400 text-black', ariaLabel: 'All Clear' },
    { label: '+/-', className: 'bg-gray-400 text-black', ariaLabel: 'Toggle Sign' },
    { label: '%', className: 'bg-gray-400 text-black', ariaLabel: 'Percentage' },
    { label: Operator.Divide, className: 'bg-orange-500 text-white', ariaLabel: 'Divide' },
    { label: '7', className: 'bg-gray-700 text-white' },
    { label: '8', className: 'bg-gray-700 text-white' },
    { label: '9', className: 'bg-gray-700 text-white' },
    { label: Operator.Multiply, className: 'bg-orange-500 text-white', ariaLabel: 'Multiply' },
    { label: '4', className: 'bg-gray-700 text-white' },
    { label: '5', className: 'bg-gray-700 text-white' },
    { label: '6', className: 'bg-gray-700 text-white' },
    { label: Operator.Subtract, className: 'bg-orange-500 text-white', ariaLabel: 'Subtract' },
    { label: '1', className: 'bg-gray-700 text-white' },
    { label: '2', className: 'bg-gray-700 text-white' },
    { label: '3', className: 'bg-gray-700 text-white' },
    { label: Operator.Add, className: 'bg-orange-500 text-white', ariaLabel: 'Add' },
    { label: '0', className: 'col-span-2 bg-gray-700 text-white' },
    { label: '.', className: 'bg-gray-700 text-white', ariaLabel: 'Decimal' },
    { label: '=', className: 'bg-orange-500 text-white', ariaLabel: 'Equals' },
  ];
  
  const getButtonClass = (op: Operator) => {
      return operator === op && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 text-white';
  };

  const buttonDynamicLayout = [
    { label: 'AC', className: 'bg-gray-400 text-black hover:bg-gray-300', ariaLabel: 'All Clear' },
    { label: '+/-', className: 'bg-gray-400 text-black hover:bg-gray-300', ariaLabel: 'Toggle Sign' },
    { label: '%', className: 'bg-gray-400 text-black hover:bg-gray-300', ariaLabel: 'Percentage' },
    { label: Operator.Divide, className: getButtonClass(Operator.Divide), ariaLabel: 'Divide' },
    { label: '7', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '8', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '9', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: Operator.Multiply, className: getButtonClass(Operator.Multiply), ariaLabel: 'Multiply' },
    { label: '4', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '5', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '6', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: Operator.Subtract, className: getButtonClass(Operator.Subtract), ariaLabel: 'Subtract' },
    { label: '1', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '2', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '3', className: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: Operator.Add, className: getButtonClass(Operator.Add), ariaLabel: 'Add' },
    { label: '0', className: 'col-span-2 bg-gray-700 text-white hover:bg-gray-600' },
    { label: '.', className: 'bg-gray-700 text-white hover:bg-gray-600', ariaLabel: 'Decimal' },
    { label: '=', className: 'bg-orange-500 text-white hover:bg-orange-400', ariaLabel: 'Equals' },
  ];
  
  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-xs sm:max-w-sm mx-auto">
        <div className="bg-black p-4 rounded-3xl shadow-lg">
          {/* Display */}
          <div className="mb-4 text-white text-right break-words">
            <h1 style={{ fontSize: `${Math.max(3, 8 - displayValue.length / 5)}rem`}} className="font-light h-28 flex items-end justify-end pr-2">
              {displayValue}
            </h1>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {buttonDynamicLayout.map(({ label, className, ariaLabel }) => (
              <Button
                key={label}
                label={label}
                onClick={handleButtonClick}
                className={`aspect-square ${className}`}
                ariaLabel={ariaLabel}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
