const { Router } = require('express');
const Instance = require('../models/Instance');

const router = Router();

// GET /api/check-subdomain?subdomain=xxx
// Used by nginx auth_request - returns 200 if active, 403 if inactive, 404 if not found
router.get('/check-subdomain', async (req, res) => {
  try {
    const { subdomain } = req.query;
    if (!subdomain) {
      return res.status(400).end();
    }

    const instance = await Instance.findOne({
      $or: [
        { subdomainPunycode: subdomain },
        { subdomain: subdomain },
      ]
    });

    if (!instance) {
      return res.status(404).end();
    }

    if (!instance.active) {
      return res.status(403).end();
    }

    return res.status(200).end();
  } catch {
    return res.status(500).end();
  }
});

module.exports = router;
