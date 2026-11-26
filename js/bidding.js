// Minimum amount a new bid must be higher than the current bid
function minIncrement(current) {
  if (current < 10000) return 100;
  if (current < 100000) return 500;
  return 1000;
}

function isEnded(auction, now = new Date()) {
  return new Date(auction.endsAt) <= now;
}

function validateBid(auction, amount, now = new Date()) {
  if (isEnded(auction, now)) {
    return { ok: false, error: "This auction has ended" };
  }
  if (typeof amount !== "number" || isNaN(amount)) {
    return { ok: false, error: "Enter a valid amount" };
  }
  const minBid = auction.currentBid + minIncrement(auction.currentBid);
  if (amount < minBid) {
    return { ok: false, error: `Minimum bid is Rs. ${minBid}` };
  }
  return { ok: true };
}

function placeBid(auction, amount) {
  const result = validateBid(auction, amount);
  if (!result.ok) return result;
  auction.currentBid = amount;
  auction.bidCount += 1;
  return { ok: true };
}

function openBidDialog(auction, onDone) {
  if (isEnded(auction)) {
    alert("This auction has ended");
    return;
  }
  const min = auction.currentBid + minIncrement(auction.currentBid);
  const input = prompt(`Bid on "${auction.title}"\nMinimum: Rs. ${min}`, min);
  if (input === null) return;
  const result = placeBid(auction, Number(input));
  alert(result.ok ? "Bid placed!" : result.error);
  if (result.ok && onDone) onDone();
}

if (typeof module !== "undefined") module.exports = { validateBid, minIncrement, placeBid, isEnded };
