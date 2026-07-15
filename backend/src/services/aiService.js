import AIChatHistory from '../models/AIChatHistory.js';
import Product from '../models/Product.js';
import env from '../config/env.js';
import { fallbackProducts } from '../data/fallbackData.js';

const policyAnswer = (message) => {
  const text = message.toLowerCase();

  if (text.includes('return') || text.includes('refund')) {
    return 'Velora offers an easy 7-day return window on eligible items. Keep tags and packaging intact, then open your order details and choose Request Return.';
  }

  if (text.includes('track') || text.includes('order')) {
    return 'You can track orders from Profile > Orders. I can also help interpret statuses: Pending means placed, Processing means being packed, Shipped means on the way, and Delivered means complete.';
  }

  if (text.includes('payment') || text.includes('razorpay') || text.includes('card')) {
    return 'Checkout currently supports demo payments and includes a ready Razorpay structure. Add Razorpay keys to the backend and frontend environment files to enable live payment orders.';
  }

  if (text.includes('coupon') || text.includes('discount')) {
    return 'Try launch coupons like VELORA10 or LUXE500 in the demo catalog. Coupons are validated against cart minimums before checkout.';
  }

  return '';
};

const findProductMatches = async (message) => {
  const words = message
    .toLowerCase()
    .split(/\W+/)
    .filter((word) => word.length > 2);

  const dbProducts = await Product.find({
    status: 'active',
    $or: [
      { name: { $regex: words.join('|') || 'a', $options: 'i' } },
      { brand: { $regex: words.join('|') || 'a', $options: 'i' } },
      { tags: { $in: words } }
    ]
  })
    .populate('category', 'name slug')
    .sort({ ratingAverage: -1, soldCount: -1 })
    .limit(4);

  if (dbProducts.length) {
    return dbProducts;
  }

  const matches = fallbackProducts
    .filter((product) => {
      const normalized = [product.name, product.brand, product.description, product.category?.name, product.tags?.join(' ')]
        .join(' ')
        .toLowerCase();
      return words.every((word) => normalized.includes(word));
    })
    .slice(0, 4)
    .map((product) => ({
      ...product,
      category: { name: product.category?.name, slug: product.category?.slug }
    }));

  return matches;
};

const buildRuleBasedReply = async (message) => {
  const policy = policyAnswer(message);
  const products = await findProductMatches(message);

  if (products.length) {
    const names = products.map((item) => `${item.name} by ${item.brand}`).join(', ');
    const guidance = policy ? `${policy}\n\n` : '';
    return {
      reply: `${guidance}Based on your message, I would start with ${names}. I ranked these by rating, stock, and style signals from the Velora catalog.`,
      products
    };
  }

  if (policy) {
    return { reply: policy, products: [] };
  }

  const fallbackProducts = await Product.find({ status: 'active', isFeatured: true })
    .populate('category', 'name slug')
    .sort({ ratingAverage: -1 })
    .limit(3);

  return {
    reply:
      'I can help with product discovery, comparisons, coupons, checkout, returns, and order tracking. Tell me what you are shopping for, your budget, and any brand or style preference.',
    products: fallbackProducts
  };
};

const buildOpenAIReply = async ({ message, products }) => {
  const catalogContext = products
    .map((product) => `${product.name} | ${product.brand} | ${product.category?.name || 'Category'} | Rs.${product.price} | Rating ${product.ratingAverage}`)
    .join('\n');

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.openAiApiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: env.openAiModel,
      instructions:
        'You are ShopMate AI, a concise premium e-commerce assistant for Velora. Recommend products only from the supplied catalog context. Help with comparisons, order questions, returns, and checkout. Never invent stock or prices.',
      input: `Customer message: ${message}\n\nCatalog context:\n${catalogContext}`
    })
  });

  if (!response.ok) {
    throw new Error('OpenAI response failed');
  }

  const data = await response.json();
  return data.output_text || data.output?.[0]?.content?.[0]?.text || '';
};

export const answerShopMate = async ({ message, sessionId, userId }) => {
  const ruleBased = await buildRuleBasedReply(message);
  let reply = ruleBased.reply;
  let source = 'rule-based';

  if (env.openAiApiKey) {
    try {
      const aiReply = await buildOpenAIReply({
        message,
        products: ruleBased.products
      });

      if (aiReply) {
        reply = aiReply;
        source = 'openai-responses-api';
      }
    } catch (error) {
      source = 'rule-based-fallback';
    }
  }

  await AIChatHistory.findOneAndUpdate(
    { sessionId, user: userId || null },
    {
      $setOnInsert: { sessionId, user: userId || null },
      $push: {
        messages: [
          { role: 'user', content: message },
          {
            role: 'assistant',
            content: reply,
            products: ruleBased.products.map((product) => product._id)
          }
        ]
      },
      $set: { metadata: { intent: 'shopping-support', channel: 'web-widget', source } }
    },
    { upsert: true, new: true }
  );

  return {
    reply,
    source,
    products: ruleBased.products
  };
};
