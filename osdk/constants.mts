export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-audit" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jpnauditreadinesscompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnAudi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Board of Audit Readiness Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent audit-readiness compliance navigation for Japanese public-sector contractors preparing for Board of Audit (会計検査院) inspection under the Board of Audit Act." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jpn-audit-readiness-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AuditReadinessOperator": "entityId",
  "AuditScopeRegulation": "regulationId",
  "CompliancePhase": "phaseId",
  "AuditLedgerEntry": "entryId",
  "ComplianceRegistryRecord": "registryId",
  "GovernorDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-for-audit-readiness": {
    "objectType": "AuditReadinessOperator",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  },
  "review-registry-record": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
