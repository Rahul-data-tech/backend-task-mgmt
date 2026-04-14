    
const express = require('express');
const router = express.Router()
const assignTaskController = require("../controllers/assignTaskController");
const { auth,admin } = require('../middleware/auth');



router.post("/assign",auth,admin, assignTaskController.assign)

router.get('/my_tasks',auth, assignTaskController.my_tasks)

// router.get('/allTasksWithUsers', auth, admin,assignTaskController.allTasksWithUsers )

module.exports = router