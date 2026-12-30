const mongoose = require('mongoose');

const INTENTS = ['general', 'appointment', 'emergency'];

const submissionSchema = new mongoose.Schema(
  {
    // Human friendly unique identifier, e.g. SDC-20260115-K7M2QX (unique index).
    submissionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 20,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    // What the visitor asked for: a general enquiry, an appointment request or an emergency.
    intent: {
      type: String,
      enum: INTENTS,
      default: 'general',
    },
  },
  {
    timestamps: true, // adds createdAt (submission timestamp) and updatedAt automatically
    versionKey: false,
  }
);

// Only the fields that are safe to send back to a browser.
submissionSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    submissionId: this.submissionId,
    name: this.name,
    email: this.email,
    phone: this.phone,
    message: this.message,
    intent: this.intent,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('Submission', submissionSchema);
