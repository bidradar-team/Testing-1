// Minimum amount a new bid must be higher than the current bid
function minIncrement(current) {
  if (current < 10000) return 100;
  if (current < 100000) return 500;
  return 1000;
}

function validateBid(auction, amount) {
  if (typeof amount !== "number" || isNaN(amount)) {
    return { ok: false, error: "Enter a valid amount" };
  }
  const minBid = auction.currentBid + minIncrement(auction.currentBid);
  if (amount < minBid) {
    return { ok: false, error: `Minimum bid is Rs. ${minBid}` };
  }
  return { ok: true };
}

if (typeof module !== "undefined") module.exports = { validateBid, minIncrement };
