const router = require('express').Router();
const c = require('../controllers/studentController');

router.get('/health', c.health);
router.get('/stats', c.stats);

router.post('/students', c.register);      // register
router.get('/students', c.getAll);         // retrieve all (?q=search)
router.get('/students/:id', c.getOne);     // retrieve one
router.put('/students/:id', c.update);     // update
router.delete('/students/:id', c.remove);  // delete

module.exports = router;
