// Write-once verification records + approval decisions. Module scope = survives within a
// running server process; resets on restart / serverless cold start (matches original prototype).
export const verifications = new Map(); // assetId -> frozen record
export const decisions = new Map();     // approvalId -> 'approve' | 'reject'
