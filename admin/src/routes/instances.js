const { Router } = require('express');
const Instance = require('../models/Instance');
const auth = require('../middleware/auth');
const { pickRandom, toSubdomain } = require('../lib/canchi');
const config = require('../config');

const router = Router();

// GET /api/instances - List all instances
router.get('/', auth, async (req, res) => {
  try {
    const instances = await Instance.find().sort({ createdAt: -1 });
    res.json(instances.map(inst => ({
      id: inst._id,
      canName: inst.canName,
      chiName: inst.chiName,
      subdomain: inst.subdomain,
      subdomainPunycode: inst.subdomainPunycode,
      active: inst.active,
      url: `https://${inst.subdomainPunycode}.${config.domain}`,
      createdAt: inst.createdAt,
    })));
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/instances - Create a new instance
router.post('/', auth, async (req, res) => {
  try {
    const existing = await Instance.find({}, 'canName chiName');
    const pick = pickRandom(existing);

    if (!pick) {
      return res.status(400).json({ error: 'All 60 Can Chi combinations are in use' });
    }

    const { unicode, ascii } = toSubdomain(pick.canName, pick.chiName);

    const instance = await Instance.create({
      canName: pick.canName,
      chiName: pick.chiName,
      subdomain: unicode,
      subdomainPunycode: ascii,
      active: true,
    });

    res.status(201).json({
      id: instance._id,
      canName: instance.canName,
      chiName: instance.chiName,
      subdomain: instance.subdomain,
      subdomainPunycode: instance.subdomainPunycode,
      active: instance.active,
      url: `https://${instance.subdomainPunycode}.${config.domain}`,
      createdAt: instance.createdAt,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate subdomain' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// PATCH /api/instances/:id/toggle - Toggle active status
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    const instance = await Instance.findById(req.params.id);
    if (!instance) {
      return res.status(404).json({ error: 'Instance not found' });
    }

    instance.active = !instance.active;
    await instance.save();

    res.json({
      id: instance._id,
      active: instance.active,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/instances/:id - Delete an instance
router.delete('/:id', auth, async (req, res) => {
  try {
    const instance = await Instance.findByIdAndDelete(req.params.id);
    if (!instance) {
      return res.status(404).json({ error: 'Instance not found' });
    }
    res.json({ message: 'Instance deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
