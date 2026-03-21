/**
 * Deal Scoring Engine — NovaBuild Real Estate Acquisition (Advanced V2)
 * 
 * Formula: Deal Score = (Market Gap * 0.5) + (Urgency * 0.25) + (Growth * 0.15) + (Liquidity * 0.1)
 */

const DealEngine = {
  // Enhanced AI Parsing: Detects complex Vietnamese real estate intents
  parsePropertyText(text) {
    const raw = text.toLowerCase();
    const data = {
      urgency: 0,
      location_growth: 0,
      liquidity: 5,
      risk: 2,
      is_distressed: false
    };

    // Distressed/Urgency signals (Common VN phrases)
    const hotKeywords = [
      "bán gấp", "ban gap", "ngộp bank", "ngop bank", "chủ ngộp", "chu ngop",
      "xả lỗ", "xa lo", "cần tiền gấp", "can tien gap", "vỡ nợ", "vo no",
      "hạ giá", "ha gia", "giảm sâu", "giam sau", "chốt trong ngày", "chot trong ngay"
    ];

    if (hotKeywords.some(key => raw.includes(key))) {
      data.urgency = 10;
      data.is_distressed = true;
      data.liquidity = 8; // Distressed assets sell faster if priced right
    }

    // Proximity to Infrastructure / Value Drivers
    const growthKeywords = [
      "gần vin", "gan vin", "mặt tiền", "mat tien", "vành đai", "vanh dai",
      "cao tốc", "cao toc", "sắp mở đường", "sap mo duong", "cạnh dự án", "canh du an"
    ];

    if (growthKeywords.some(key => raw.includes(key))) {
      data.location_growth = 10;
      data.liquidity += 1;
    }

    // Legal & Risk Signals
    if (raw.includes("sổ riêng") || raw.includes("so rieng") || raw.includes("pháp lý sạch")) {
      data.risk = 1;
      data.liquidity += 1;
    } else if (raw.includes("giấy tay") || raw.includes("giay tay") || raw.includes("đang chờ sổ")) {
      data.risk = 8;
      data.liquidity -= 3;
    }

    return data;
  },

  calculateMarketGap(location, listingPrice) {
    const marketAverages = {
      "gần vin": 2100,
      "mat tien": 5500,
      "vành đai 3": 3500,
      "default": 2000
    };
    const avg = marketAverages[location] || marketAverages["default"];
    const gap = ((avg - listingPrice) / avg) * 100;
    
    // Gap score 0-10 (10 = 20% or more under market)
    return Math.min(Math.max(gap / 2, 0), 10);
  },

  getScore(listing) {
    const features = this.parsePropertyText(listing.text);
    const gapScore = this.calculateMarketGap(listing.location, listing.price);
    
    const score = (
      (gapScore * 5.0) + 
      (features.urgency * 2.5) + 
      (features.location_growth * 1.5) + 
      (features.liquidity * 1.0) - 
      (features.risk * 1.0)
    ) / 9.0;

    return {
      finalScore: parseFloat(Math.min(Math.max(score, 0), 10).toFixed(1)),
      gap: parseFloat(gapScore.toFixed(1)),
      urgency: features.urgency,
      growth: features.location_growth,
      isDistressed: features.is_distressed
    };
  }
};

if (typeof module !== 'undefined') {
  module.exports = DealEngine;
}
