import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
    section: {
        type: String,
        required: true,
        enum: ['introduction', 'hero', 'cta']
    },
    title: String,
    text: String,
    infoBox: {
        title: String,
        items: [String]
    },
    metadata: {
        type: Map,
        of: String
    }
}, {
    timestamps: true
});

const Content = mongoose.model('Content', contentSchema);

export default Content;
