import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const riderSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  name: { type: String, required: true },
  contactNo: { type: String, required: true },
  age: { type: Number, required: true },
  
  // File upload destination paths
  profileImage: { type: String },
  idFront: { type: String },
  idBack: { type: String },
  licenseFront: { type: String },
  licenseBack: { type: String },
  bikeDocs: { type: String },
  paymentSlip: { type: String },

  // Vehicle Details
  bikeName: { type: String, required: true },
  bikeModel: { type: Number, required: true },
  regNumber: { type: String, required: true },
  bikeColor: { type: String },

  // Area operational configs
  city: { type: String, required: true },
  workZone: { type: String, required: true },

  // Bank routing variables
  bankName: { type: String, required: true },
  accountHolder: { type: String, required: true },
  accountNo: { type: String, required: true },
  iban: { type: String, required: true },
  branchName: { type: String },

  // Profile Lifecycle Status Interceptor Flag
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, { timestamps: true });

// Pre-save middleware hook: Securely hash passwords before writing to the database
riderSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Helper instance method to verify cryptographically hashed login checks
riderSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Rider', riderSchema);