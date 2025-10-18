async function task2(url, data) {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(data)
    })
    return response.json();
}
task2('https://68f261ddb36f9750deec716b.mockapi.io/user', {
    name: 'Jalal',
    id: 2
})
    .then(data => console.log('data post!!!', data))
    .catch(err => console.log('error post data:', err))