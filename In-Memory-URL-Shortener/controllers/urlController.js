const { createShortUrl, getLongUrl } = require("../services/urlService");

// ===============================
// CREATE SHORT URL CONTROLLER
// ===============================
const shortenUrl = (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ message: "URL is required" });
  }

  const shortId = createShortUrl(longUrl);

  res.status(200).json({
  shortUrl: `http://localhost:5000/api/${shortId}`
});


};

// ===============================
// REDIRECT CONTROLLER
// ===============================
const redirectUrl = (req, res) => {
  const { shortId } = req.params;

  const data = getLongUrl(shortId);

  if (!data) {
    return res.status(404).json({ message: "Short URL not found" });
  }

  if (Date.now() > data.expiry) {
    return res.status(410).json({ message: "Short URL expired" });
  }

  data.clicks += 1;

  return res.redirect(data.longUrl);
};

// ===============================
// VIEW ALL STORED URLS (DEBUG)
// ===============================
// TC: O(n)
// SC: O(1)
const viewAllUrls = (req, res) => {
  const urlStore = require("../data/store");
  res.status(200).json(urlStore);
};

module.exports = { shortenUrl, redirectUrl, viewAllUrls };

