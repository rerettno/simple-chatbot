const express = require(`express`);
const router = express.Router();
const chatCtrl = require(`../controllers/chatController`);

router.get(`/`, chatCtrl.showChatPage);
router.post(`/chat`, chatCtrl.receiveMessage);

module.exports = router;
