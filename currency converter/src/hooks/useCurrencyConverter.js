import { useEffect, useState } from 'react';

function useCurrencyConverter({currency}) {
    // const [data,setData] = useState()
    let data=0;
    let currencyAPI = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    console.log('heeeeee')
    useEffect(() => {
        fetch(currencyAPI)
            .then((res) => res.json())
            .then((res) => {
                data=res['usd']
                console.log("useeffect=",data)
            })

    }, [])
    console.log(data)
    return data
}

export default useCurrencyConverter;
