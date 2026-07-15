import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const since = new Date();
  since.setDate(since.getDate() - 14);

  const [revenueStats, orderCount, userCount, productCount, recentOrders, salesChart] =
    await Promise.all([
      Order.aggregate([
        { $match: { isPaid: true } },
        { $group: { _id: null, revenue: { $sum: '$total' }, averageOrderValue: { $avg: '$total' } } }
      ]),
      Order.countDocuments(),
      User.countDocuments(),
      Product.countDocuments({ status: 'active' }),
      Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(6),
      Order.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            revenue: { $sum: '$total' },
            orders: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]);

  res.json({
    metrics: {
      revenue: revenueStats[0]?.revenue || 0,
      averageOrderValue: Math.round(revenueStats[0]?.averageOrderValue || 0),
      orders: orderCount,
      users: userCount,
      products: productCount
    },
    recentOrders,
    salesChart: salesChart.map((item) => ({
      date: item._id,
      revenue: item.revenue,
      orders: item.orders
    }))
  });
});
