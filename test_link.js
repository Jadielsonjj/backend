const axios = require('axios');

async function test() {
  try {
    const r = await axios.get('http://localhost:3000/api/search?q=iphone');
    const p = r.data.results[0];
    console.log('Nome:', p.nome);
    console.log('Link:', p.linkAfiliado);
    console.log('Preco:', p.precoOferta);
    console.log('ASIN:', p.asin);
  } catch (e) {
    console.log('Error:', e.message);
  }
}

test();
