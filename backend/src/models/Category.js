import mongoose from 'mongoose';
import { createSlug } from '../utils/slug.js';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true
    },
    description: {
      type: String,
      default: ''
    },
    image: String,
    icon: String,
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    sortOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

categorySchema.pre('save', function setSlug(next) {
  if (!this.slug || this.isModified('name')) {
    this.slug = createSlug(this.name);
  }
  next();
});

const Category = mongoose.model('Category', categorySchema);

export default Category;
