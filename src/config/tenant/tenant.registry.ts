import { defaultTenant } from "./tenants/default.tenant";
import { escolaConexaoTenant } from "./tenants/escolaConexao.tenant";
import type { TenantDefinition } from "./tenant.types";

export const tenantRegistry = {
  default: defaultTenant,
  "escola-conexao": escolaConexaoTenant,
} satisfies Record<string, TenantDefinition>;

export type TenantId = keyof typeof tenantRegistry;

export const defaultTenantId: TenantId = "default";

export function resolveTenant(tenantId?: string): TenantDefinition {
  if (!tenantId) {
    return tenantRegistry[defaultTenantId];
  }

  return tenantRegistry[tenantId as TenantId] ?? tenantRegistry[defaultTenantId];
}
