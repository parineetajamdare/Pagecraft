// PORTFOLIO ROUTES - PROTECTED AND PUBLIC

let express = require('express')
let mongoose = require('mongoose')
let router = express.Router()
let Portfolio = require('../models/Portfolio')
let verifyToken = require('../middleware/authMiddleware');

//create new profile
router.post('/', verifyToken, async(req,res)=>{
    try{
        let newPortfolio = new Portfolio({
            ...req.body,
            user: req.user.userId
        });
        let savedPortfolio = await newPortfolio.save()

        res.status(201).json({
            success: true,
            portfolio: savedPortfolio
        })
    } 
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message    
        })
    }
})

//retrieve logged in user's portfolio
router.get('/mine',verifyToken, async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({
            user: req.user.userId
        });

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
router.put('/:id',verifyToken, async (req,res)=>{
    try{
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
                success:false,
                message:'Invalid portfolio ID'
            })
        }

        let updatedPortfolio = await Portfolio.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.userId
            },
            {
                ...req.body,
                user: req.user.userId
            },
            {
                new: true,
                runValidators: true
            }
        );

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


//Publish or unpublish a portfolio
router.patch('/:id/publish', verifyToken, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid portfolio ID'
            })
        }

        let portfolio = await Portfolio.findOne({
            _id: req.params.id,
            user: req.user.userId
        })

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: 'Portfolio not found'
            })
        }

        portfolio.isPublished = !portfolio.isPublished

        if (portfolio.isPublished && !portfolio.slug) {
            portfolio.slug = portfolio._id.toString()
        }

        await portfolio.save()

        res.json({
            success: true,
            message: portfolio.isPublished
                ? 'Portfolio published successfully'
                : 'Portfolio unpublished successfully',
            portfolio: portfolio
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
})


//PUBLIC ROUTE - View published portfolio
router.get('/public/:slug', async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({
            slug: req.params.slug,
            isPublished: true
        })

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: 'Published portfolio not found'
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


module.exports = router
