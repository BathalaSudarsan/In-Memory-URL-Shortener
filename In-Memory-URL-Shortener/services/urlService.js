const { nanoid } = require("nanoid");
const urlStore = require("../data/store");

// ===============================
// CREATE SHORT URL
// ===============================
// TC: O(1)
// SC: O(1)
function createShortUrl(longUrl) {
  const shortId = nanoid(7);

  urlStore[shortId] = {
    longUrl,
    clicks: 0,
    expiry: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  };

  // ✅ LIVE LOGGING
  console.log("✅ New Short URL Created:");
  console.log(urlStore);

  return shortId;
}

// ===============================
// GET URL DATA
// ===============================
// TC: O(1)
// SC: O(1)
function getLongUrl(shortId) {
  console.log("📌 Fetching from Memory:", shortId);
  return urlStore[shortId];
}

module.exports = { createShortUrl, getLongUrl };
