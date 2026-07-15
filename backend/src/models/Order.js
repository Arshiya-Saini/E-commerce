import mongoose from 'mongoose';

const orderAddressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, default: 'India' }
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: String,
    image: String,
    brand: String,
    price: Number,
    quantity: Number,
    selectedColor: String,
    selectedSize: String
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    orderNumber: {
      type: String,
      unique: true
    },
    orderItems: [orderItemSchema],
    shippingAddress: orderAddressSchema,
    billingAddress: orderAddressSchema,
    paymentMethod: {
      type: String,
      enum: ['demo', 'razorpay', 'stripe', 'cash-on-delivery'],
      default: 'demo'
    },
    paymentResult: {
      id: String,
      status: String,
      updateTime: String,
      email: String
    },
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    shipping: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    couponCode: String,
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending'
    },
    statusHistory: [
      {
        status: String,
        note: String,
        changedAt: { type: Date, default: Date.now }
      }
    ],
    tracking: {
      carrier: String,
      trackingNumber: String,
      estimatedDelivery: Date
    },
    isPaid: {
      type: Boolean,
      default: false
    },
    paidAt: Date,
    deliveredAt: Date,
    cancelledAt: Date
  },
  { timestamps: true }
);

orderSchema.pre('save', function setOrderNumber(next) {
  if (!this.orderNumber) {
    this.orderNumber = `VEL-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  }

  if (this.isModified('status')) {
    this.statusHistory.push({
      status: this.status,
      note: `Order marked as ${this.status}`
    });
  }

  next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
