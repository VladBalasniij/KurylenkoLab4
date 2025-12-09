const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const Video = require('../models/Video');

// multer для завантаження файлів у backend/uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Create video (with file optional)
router.post('/', auth,
  upload.single('video'),
  [
    body('title').isLength({ min: 1 }).withMessage('Title required'),
    body('description').optional().isString()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(401).json({ errors: errors.array() });

    try {
      const { title, description } = req.body;
      const videoData = {
        title,
        description,
        owner: req.user._id
      };
      if (req.file) {
        videoData.filename = req.file.filename;
        videoData.url = `/uploads/${req.file.filename}`;
      } else if (req.body.url) {
        videoData.url = req.body.url;
      }
      const video = new Video(videoData);
      await video.save();
      res.status(201).json(video);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  });

// Read all (with pagination)
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page || '1');
  const limit = parseInt(req.query.limit || '10');
  const skip = (page - 1) * limit;
  const videos = await Video.find().sort({ createdAt: -1 }).skip(skip).limit(limit).populate('owner', 'name');
  res.json(videos);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const v = await Video.findById(req.params.id).populate('owner', 'name');
    if (!v) return res.status(404).json({ message: 'Video not found' });
    v.views += 1;
    await v.save();
    res.json(v);
  } catch (err) {
    res.status(404).json({ message: 'Video not found' });
  }
});

// Update
router.put('/:id', auth, [
  body('title').optional().isString(),
  body('description').optional().isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(401).json({ errors: errors.array() });

  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    if (video.owner.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not allowed' });

    if (req.body.title) video.title = req.body.title;
    if (req.body.description) video.description = req.body.description;
    await video.save();
    res.json(video);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    if (video.owner.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not allowed' });
    await video.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
