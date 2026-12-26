const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../backend/server');
const { findSolutions } = require('../backend/matcher');

const names = (text) => findSolutions(text).map((item) => item.solution);

test('finds every solution in the request', () => {
  assert.deepEqual(names('We need a hologram'), ['Hologram']);
  assert.deepEqual(names('A 3D projection, please.'), ['Hologram']);
  assert.deepEqual(names('Two LED walls and a kiosk').sort(), ['LED Wall', 'Touchscreen Kiosk']);
});

test('does not match lookalike words', () => {
  assert.deepEqual(names('I led a team that sells wallpaper'), []);
});

test('the API returns a proposal or a clear error', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const send = (body) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
  const good = await send(JSON.stringify({ clientName: ' Sample ', inquiry: 'LED wall and hologram' }));
  const proposal = await good.json();
  assert.equal(proposal.clientName, 'Sample');
  assert.equal(proposal.total, 25000);
  assert.equal((await send(JSON.stringify({ inquiry: ' ' }))).status, 400);
  assert.equal((await send(JSON.stringify({ inquiry: 'a sandwich' }))).status, 404);
  const broken = await send('{nope');
  assert.equal(broken.status, 400);
  assert.ok((await broken.json()).error);
});
