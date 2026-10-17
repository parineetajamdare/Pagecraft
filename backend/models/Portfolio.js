let mongoose = require('mongoose')
let portfolioSchema = new mongoose.Schema({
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