
let express = require('express')
let mongoose = require('mongoose')
let router = express.Router()
let Portfolio = require('../models/Portfolio')

//create new profile
router.post('/', async(req,res)=>{
    try{
        let newPortfolio = new Portfolio(req.body)
        let savedPortfolio = await newPortfolio.save()

        res.status(201).json({
            success: true,
            portfolio: savedPortfolio
        })
    } 
    catch(error){
        res.status(500).json({
            success: true,
            message: error.message    
        })
    }
})

router.get('/:id', async (req, res) => {
    try {
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
                success: false,
                message:'Invalid portfolio ID'
            })
        }

        let portfolio = await Portfolio.findById(req.params.id)

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: 'Portfolio not found'
            })
        }

        res.json({
            success: true,
            portfolio: portfolio
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
})


//Update an existing portfolio
router.put('/:id', async (req,res)=>{
    try{
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
                success:false,
                message:'Invalid portfolio ID'
            })
        }

        let updatedPortfolio = await Portfolio.findByIdAndUpdate(
            req.params.id,
            req.body,{
                new: true,
                runValidators: true
            }
        )

        if(!updatedPortfolio){
            return res.status(404).json({
                success: false,
                message:'Portfolio not found'
            })
        }

        res.json({
            success:true,
            portfolio: updatedPortfolio
        })
    } catch(error){
        res.status(500).json({
            success: false,
            message:error.message
        })
    }
})

module.exports = router
