/**
 * Lead Intelligence Engine — NovaBuild Lead Generation (V2)
 * 
 * Score = (Budget * 0.4) + (Urgency * 0.4) + (Engagement * 0.2)
 */

const LeadEngine = {
  // 1. Scoring Logic
  calculateScore(data) {
    const budgetWeight = 0.4;
    const urgencyWeight = 0.4;
    const engagementWeight = 0.2;

    // Normalize inputs to 0-10
    // budget in Millions VNĐ, 5B (5000M) is max (10)
    const bScore = Math.min((data.budget / 500), 10); 
    const uScore = data.isUrgent ? 10 : 3;
    const eScore = Math.min(data.interactions * 2, 10); 

    const final = (bScore * budgetWeight) + (uScore * urgencyWeight) + (eScore * engagementWeight);
    return parseFloat(final.toFixed(1));
  },

  // 2. Classification
  classify(score) {
    if (score >= 8.5) return { label: "HOT", color: "#238636" };
    if (score >= 6.0) return { label: "WARM", color: "#faad14" };
    return { label: "COLD", color: "#8b949e" };
  },

  // 3. Content Agent — Persona-based Generation (Advanced Basao Style)
  generateContent(persona, channel) {
    const templates = {
      'investor': {
        'post': "📈 CHIẾN LƯỢC DÒNG TIỀN 2026: Tại sao các 'cá mập' đang âm thầm gom hàng tại Quận 9? \n\nDữ liệu từ Acquisition Agent của chúng tôi cho thấy 3 lô đất đang rẻ hơn thị trường 18%. Đừng đợi đến khi hạ tầng hoàn thiện mới mua. [Xem báo cáo 7 Lớp Sự Thật]!",
        'script': "Gửi anh/chị, em là AI Sourcing từ NovaBuild. Em vừa lọc được 1 deal 'ngộp bank' thật sự tại Trường Thạnh. Giá m2 đang thấp hơn trung bình khu vực 4.2tr...",
      },
      'homebuyer': {
        'post': "🏠 TỪNG BƯỚC XÂY DỰNG TỔ ẤM HIỆN ĐẠI. \n\nBạn đang tìm kiếm không gian sống xanh cho gia đình tại Vin Grand Park? NovaBuild AI vừa khớp lệnh 3 căn hộ 'Best-buy' có pháp lý sạch 100%. Bảo vệ tài sản cho tương lai của con bạn ngay hôm nay.",
        'script': "Chào chị, em gửi chị video drone view thực tế tiến độ đường Vành Đai 3 ngay sát dự án mình đang quan tâm nhé...",
      }
    };
    return templates[persona][channel] || "Generating high-conversion content...";
  },

  // 4. Conversion Prediction
  predictConversion(lead) {
    const score = this.calculateScore(lead);
    if(score > 9) return "92% (High Confidence)";
    if(score > 7) return "65% (Manual Follow-up)";
    return "15% (Nurture Only)";
  }
};

if (typeof window !== 'undefined') {
  window.LeadEngine = LeadEngine;
}
if (typeof module !== 'undefined') {
  module.exports = LeadEngine;
}
