async function task3(url, ) {
    const response = await fetch(url, {
        method: 'DELETE'
    })
    return response.json();
}
task3('https://68f261ddb36f9750deec716b.mockapi.io/user/12')
    .then(data =>  console.log('Data delete!!!', data))
    .catch(err => console.log('error delete data', err))