# Proposal Generator

Turns a client's request into a priced first proposal. Type "an LED wall and a hologram for a product launch" and get hardware, software, services and a total, ready to print.

![A request on the left and the finished proposal on the right](docs/screenshot.png)

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run build
npm start
```

Open http://localhost:5000.

## How it works

The server matches the request against a small catalogue, combines every solution it mentions and adds up the price. Edit `backend/knowledgeBase.json` to use your own services and prices.

Built with React, Vite and Express. Run `npm test` for the tests.
