async function task1(url, data) {
    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(data)
    })
    return response.json();
}
task1('https://68f261ddb36f9750deec716b.mockapi.io/user/2', {
    name: 'Jalal',
    id: 2
})
    .then(data => console.log('data update!!!', data))
    .catch(err => console.log('error updating data:', err))