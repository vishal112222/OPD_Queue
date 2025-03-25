import { QueryOptions } from "src/core/database/query-options.interface";

export interface QstnrQueryOptions extends QueryOptions{
    industrySize?: string;
    complianceType?: string;
    industryType?: string;
    phase?: string;
    status?: boolean;
    search?: string;
    createdStartDate?: string;
    createdEndDate?: string;
    appID?: string;
    isDeleted?: boolean;
  }