import mongoose from 'mongoose';

const pillarSchema = new mongoose.Schema({
    number: {
        type: Number,
        required: true,
        min: 1,
        max: 3
    },
    title: {
        type: String,
        required: true
    },
    subtitle: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        required: true
    },
    color: {
        type: String,
        enum: ['cyan', 'green'],
        required: true
    },
    intro: {
        type: String,
        required: true
    },
    features: [{
        title: String,
        description: String
    }],
    conclusion: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const Pillar = mongoose.model('Pillar', pillarSchema);

export default Pillar;
