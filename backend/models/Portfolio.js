
let mongoose = require('mongoose')

// Structure of an individual portfolio block
let blockSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    content: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, { _id: false })

// Structure of the portfolio
let portfolioSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        default: 'My Portfolio'
    },
    theme: {
        type: Object,
        default: {
            font: 'Arial',
            colorSchema: 'light'
        }
    },
    blocks: {
        type: [blockSchema],
        default: []
    },
    isPublished:{
        type: Boolean,
        default: false
    },
    slug:{
        type: String,
        unique: true,
        sparse: true
    }
})

module.exports = mongoose.model('Portfolio', portfolioSchema)
