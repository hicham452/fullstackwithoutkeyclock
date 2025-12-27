const router = require('express').Router();
const commandController = require('../controllers/commandeController')


router.get('/',commandController.getAllCommand)


module.exports = router;