import mongoose from 'mongoose';

const navigationSchema = new mongoose.Schema({
    icon: {
        type: String,
        required: true
    },
    label: {
        type: String,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        required: true
    },
    isExternal: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Navigation = mongoose.model('Navigation', navigationSchema);

export default Navigation;
