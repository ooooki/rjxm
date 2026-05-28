const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { title, author } = req.body;
    const io = req.app.get('io');
    // 全网广播通知
    io.emit('new_post_alert', {
      title: title,
      author: author
    });
    res.status(201).json({ title, author });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;