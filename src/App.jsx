import { useState } from 'react'
import styles from './App.module.css'

function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [firstNumber, setFirstNumber] = useState(null);
  const [isResult, setIsResult] = useState('false')

  const numbers = ['7','8','9','4','5','6','1','2','3','0']


  const addNumber = (number) => { // добавляем на дисплей отображение
    if(displayValue === '0'){
      setDisplayValue(String(number))
      setIsResult(false)
    }else{
      setDisplayValue(displayValue+number)
    }
  }
  const clearNumber = () => { // кнопка сброса
    setDisplayValue('0')
    setFirstNumber(null) // сброс всего, чтобы на этапе С не сохранялись значения 
    setOperator(null)
    setIsResult(false)
  }

  const doCalculating = (op) => { // 1 число записываем, оператор записываем, дисплей обнуляем
    setFirstNumber(parseFloat(displayValue));
    setOperator(op);
    setDisplayValue('0')
    setIsResult(false)
  }

  const doResult = () => {
  if (firstNumber !== null && operator) { // проверяем, есть ли данные
    const secondNumber = parseFloat(displayValue)
    let result = 0
    
    if (operator === '+') {
      result = firstNumber + secondNumber

    } else if (operator === '-') {
      result = firstNumber - secondNumber

    }
    
    setDisplayValue(String(result))
    setFirstNumber(null)   // очищаем после вычисления
    setOperator(null)     // очищаем после вычисления
    setIsResult(true)
  }
}

  return (
    <>
    <div className = {styles.calculator}>
      <div className = {`${styles.display} ${isResult ? styles.result : ''}`}>
        <input type="text" value={displayValue} readOnly />
      </div>
    
      <div className={styles.buttons}>
        {numbers.map((num)=> (<button key={num} onClick={() => addNumber(num)} >{num}</button>)
        
        )}
{/* 
        <button onClick={() => addNumber('7')}>7</button>
        <button onClick={() => addNumber('8')}>8</button>
        <button onClick={() => addNumber('9')}>9</button>

        <button onClick={() => addNumber('4')}>4</button>
        <button onClick={() => addNumber('5')}>5</button>
        <button onClick={() => addNumber('6')}>6</button>
      
        <button onClick={() => addNumber('1')}>1</button>
        <button onClick={() => addNumber('2')}>2</button>
        <button onClick={() => addNumber('3')}>3</button>
        <button onClick={() => addNumber('0')}>0</button> */}

        <button onClick={clearNumber}>C</button>
        <button id="result" onClick={doResult}>=</button>
        <button onClick={() => doCalculating("+")}>+</button>
        <button onClick={() => doCalculating("-")}>-</button>
        
    </div>
  </div>
    </>
  )
}

export default App
