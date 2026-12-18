# Access Control (RBAC) — Advanced Enhancements

## Role Permission Matrix Diff & Least-Privilege Audit

Audits role bindings against least-privilege baselines and flags wildcard/admin drift.

Implemented in `server/modules/rbac/rbac.advanced.mjs` (`RbacAdvancedService.auditOverprivilegedRoles`).
