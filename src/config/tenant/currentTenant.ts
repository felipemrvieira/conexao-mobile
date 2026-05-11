import Constants from "expo-constants";
import { resolveTenant, tenantRegistry, type TenantId } from "./tenant.registry";

type RuntimeExtra = {
  appTenant?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as RuntimeExtra;
const requestedTenantId = extra.appTenant;
const resolvedTenant = resolveTenant(requestedTenantId);

export const currentTenant = resolvedTenant;
export const currentTenantId = resolvedTenant.id as TenantId;
export const availableTenants = Object.keys(tenantRegistry) as TenantId[];
