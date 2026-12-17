-- Performance composite index for Module 02 (rbac)
CREATE INDEX IF NOT EXISTS idx_rbac_perm_scope ON rbac_role_permissions(permission_code, scope);
