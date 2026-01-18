# hackbill-node

[![npm version](https://img.shields.io/badge/npm-v1.0.0-blue.svg)](https://hackbill.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

The easiest way to integrate receipt scanning and fair cost-splitting into your applications. This library provides a simple interface for the HACKBILL AI engine.

## Features

- 📸 **AI Extraction**: Convert receipt photos into structured JSON items automatically.
- ⚖️ **Fair Tip Logic**: Calculate shares so only those who claimed items pay the associated tip.
- 🔗 **Live Sync Ready**: Hook into real-time claiming events.

## Installation

```bash
npm install hackbill-node
```

## Quick Start

```javascript
const Hackbill = require('hackbill-node');
const hb = new Hackbill('your_api_key');

// Scan a receipt image
const receipt = await hb.scan('./dinner-receipt.jpg');

console.log(receipt.items);
// Output: [{ name: 'Margherita Pizza', price: 18.50 }, ...]

// Calculate fair split with tip
const split = hb.calculateSplit({
  items: receipt.items,
  tipPercentage: 15,
  claims: {
    'user_1': ['Margherita Pizza'],
    'user_2': ['Beer', 'Salad']
  }
});
```

## Powered by HACKBILL

This library is an engineering utility for [HACKBILL](https://hackbill.com). HACKBILL eliminates awkward math by allowing groups to snap, split, and execute payments in seconds. Stop manual entry and start splitting fairly.

## License

MIT