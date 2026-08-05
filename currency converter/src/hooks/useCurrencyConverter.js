import { useEffect, useState } from 'react';

function useCurrencyConverter(currency) {
    let [data,setData]=useState({});
    let currencyAPI = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`

    useEffect(() => {
        fetch(currencyAPI)
            .then((res) => res.json())
            .then((res) => {
                setData(res[currency])
                // console.log("useeffect=",data)
            })

    }, [currency])
    console.log(data)
    return data
}

export default useCurrencyConverter;
