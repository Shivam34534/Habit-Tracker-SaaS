import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  plan: { 
    type: String, 
    enum: ['free', 'basic', 'premium'], 
    default: 'free' 
  },
  subscriptionId: { type: String, default: null }, // Razorpay ID
  status: { type: String, enum: ['active', 'inactive', 'cancelled'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
