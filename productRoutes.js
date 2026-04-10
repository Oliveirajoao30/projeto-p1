const { Router } = require('express')
const ProductController = require('../controllers/ProductController')

const router = Router()

router.get('/', ProductController.findAll)
router.get('/:id', ProductController.findById)
router.post('/', ProductController.create)
router.put('/:id', ProductController.update)
router.delete('/:id', ProductController.delete)

module.exports = router