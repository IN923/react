import { useState } from 'react'
import useCurrencyConverter from './hooks/useCurrencyConverter'
import InputBox from './components/InputBox';

function App() {

  // const [amount,setAmount] = useState()
  const [amount,setAmount] = useState(0)
  const [from,setFrom] = useState('usd')
  const [to,setTo] = useState('inr')
  const [convertedAmount,setConvertedAmount] = useState('')
  const currency=useCurrencyConverter(from)
  const options = Object.keys(currency)
  console.log("options",options)

  const swap = (e)=>{
    e.preventDefault()
    setAmount(convertedAmount)
    setConvertedAmount(amount)
    setFrom(to)
    setTo(from)

  }

  return (
    <>
      <div className='w-full h-screen flex flex-wrap justify-center items-center bg-no-repeat bg-cover 
      bg-[url(https://images.pexels.com/photos/225203/pexels-photo-225203.jpeg)]'>
        {/* <h1 >Currency Converter</h1> */}
        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30 text-white'>
            <form onSubmit={(e)=>{
              e.preventDefault()
              setConvertedAmount(amount*currency[to])
            }}>
              <div className='w-full mb-1'>
                <InputBox label='From' amount={amount} onAmountChange={(amount)=>{
                  setAmount(amount)
                }} currencyOptions={options} selectedCurrency={from} onCurrencyChange={()=>{(currency)=>{setFrom(currency)}}}/>
              </div>

                <div className='relative w-full h-0.5'>
                  <button type='button' className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2
                   bg-blue-600 text-white px-2 py-0.5 border-2 border-white rounded-md' onClick={swap}>swap</button>
                </div>

              <div className="w-full mt-1 mb-4">
                <InputBox label='To' currencyOptions={options} selectedCurrency={to} 
                onCurrencyChange={()=>{(currency)=>{setTo(currency)}}} amount={convertedAmount} />
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                Convert
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
