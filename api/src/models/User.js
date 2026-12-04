import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be 2 to 100 characters'],
        maxlength: [100, 'Name must be 2 to 100 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: [254, 'Email must be 254 characters or fewer'],
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email must look like name@example.com'],
    },
    passwordHash: {
        type: String,
        required: true,
    }
}, {
    timestamps: {createdAt: true, updatedAt: false},
    toJSON: {
        transform: function (doc, ret) {
            delete ret.passwordHash;
            delete ret._id;
            delete ret.__v;
            return ret;
        }
    }
});

const User = mongoose.model("User", userSchema);

export default User;