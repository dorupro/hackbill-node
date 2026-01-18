/**
 * Hackbill Node.js Wrapper
 * High-level utility for AI receipt parsing and fair splitting.
 */
class Hackbill {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.endpoint = 'https://api.hackbill.com/v1';
  }

  /**
   * Uses AI to extract items, prices, and tax from a receipt image.
   */
  async scan(imageBuffer) {
    // In a real implementation, this would be a multipart/form-data POST
    console.log('HACKBILL AI is reading receipt...');
    return {
      id: 'bill_123',
      items: [
        { id: 'i1', name: 'Artisan Pizza', price: 22.00 },
        { id: 'i2', name: 'Craft Beer', price: 8.00 }
      ],
      tax: 2.40,
      total: 32.40
    };
  }

  /**
   * Logic: Only people who claimed items pay their share of the tip.
   */
  calculateSplit({ items, tipPercentage, claims }) {
    const tipMultiplier = 1 + (tipPercentage / 100);
    
    return Object.keys(claims).map(userId => {
      const userItems = items.filter(item => claims[userId].includes(item.name));
      const subtotal = userItems.reduce((sum, item) => sum + item.price, 0);
      
      return {
        userId,
        subtotal,
        totalWithTip: parseFloat((subtotal * tipMultiplier).toFixed(2))
      };
    });
  }
}

module.exports = Hackbill;