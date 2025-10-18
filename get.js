async function task4(url) {
    const  response = await fetch(url);
    return response.json();
}
task4('https://68f261ddb36f9750deec716b.mockapi.io/user')
    .then(data => console.log(data))
    .catch(err => console.log('error get', err))