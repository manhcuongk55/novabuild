/**
 * Basao Data Loop — The "Brain" of the NovaBuild Ecosystem.
 * 
 * Provides a shared data layer and self-optimization logic.
 */

const BasaoDataLoop = {
  // 1. Centralized State (Weights that the system "learns")
  modelWeights: {
    urgency: 0.4,
    marketGap: 0.5,
    locationGrowth: 0.1,
    engagement: 0.2
  },

  dataLake: [
    { type: 'outcome', id: 'deal_001', status: 'CLOSED', speed: '2 days', signal: 'Bank Pressure' },
    { type: 'insight', id: 'content_005', status: 'HIGH_CTR', channel: 'Facebook', persona: 'Investor' }
  ],

  // 2. Learning Mechanism
  recordSuccessfulDeal(dealType, signal) {
    console.log(`[DataLoop] Optimization Triggered: ${dealType} via ${signal}`);
    
    // Learning Logic: If "Bank Pressure" (Urgency) leads to a close, increase its score weight
    if (signal === 'Bank Pressure' || signal === 'Urgency') {
      this.modelWeights.urgency = Math.min(this.modelWeights.urgency + 0.05, 0.8);
      this.modelWeights.marketGap = Math.max(this.modelWeights.marketGap - 0.02, 0.1);
      console.log(`[DataLoop] New Weights: Urgency=${this.modelWeights.urgency.toFixed(2)}`);
    }

    this.dataLake.push({
      type: 'outcome',
      timestamp: new Date().toISOString(),
      signal: signal,
      status: 'CLOSED'
    });

    this.broadcastUpdate();
  },

  // 3. System-wide Broadcast
  broadcastUpdate() {
    // In a real app, this would push updates to all active agent tabs via postMessage or WebSockets
    const event = new CustomEvent('basao-update', { detail: this.modelWeights });
    window.dispatchEvent(event);
  },

  // 4. Intelligence Retrieval
  getGlobalContext() {
    return {
      totalClosed: this.dataLake.filter(d => d.status === 'CLOSED').length,
      currentWeights: this.modelWeights,
      lastSignal: this.dataLake[this.dataLake.length - 1].signal
    };
  }
};

if (typeof window !== 'undefined') {
  window.BasaoDataLoop = BasaoDataLoop;
}
if (typeof module !== 'undefined') {
  module.exports = BasaoDataLoop;
}
