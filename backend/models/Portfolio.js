let mongoose = require('mongoose')
let portfolioSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title:{
        type:String,
        default:'My Portfolio'
    },
    theme:{
        type: Object,
        default:{
            font:'Arial',
            colorSchema: 'light'
        }
    },
    blocks:{
        type:Array,
        default:[]
    }
})

module.exports = mongoose.model('Portfolio', portfolioSchema)