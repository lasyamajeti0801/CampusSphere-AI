# Authentication & Identity — Advanced Enhancements

## MFA Challenge & Risk-Adaptive Login Scoring

Computes login anomaly score from IP/user-agent drift and enforces step-up MFA policy.

Implemented in `server/modules/auth/auth.advanced.mjs` (`AuthAdvancedService.scoreLoginRisk`).
