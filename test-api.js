const endpoints = [
  { path: 'register', method: 'POST', body: {} },
  { path: 'auth', method: 'POST', body: {} },
  { path: 'login', method: 'POST', body: {} },
  { path: 'token', method: 'POST', body: {} },
];

async function probe() {
  for (const ep of endpoints) {
    try {
      console.log(`\nProbing POST http://4.224.186.213/evaluation-service/${ep.path}...`);
      const res = await fetch(`http://4.224.186.213/evaluation-service/${ep.path}`, {
        method: ep.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ep.body)
      });
      console.log("Status:", res.status);
      console.log("Headers:", Object.fromEntries(res.headers.entries()));
      const text = await res.text();
      console.log("Body:", text);
    } catch (err) {
      console.error(`Error probing ${ep.path}:`, err.message);
    }
  }
}

probe();
