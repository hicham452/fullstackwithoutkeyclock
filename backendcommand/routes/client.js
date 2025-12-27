const router = require('express').Router();
const clientController = require('../controllers/clientController')


router.get('/',clientController.getAllClient)


module.exports = router;