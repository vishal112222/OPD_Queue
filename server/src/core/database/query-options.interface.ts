// core/database/interfaces/query-options.interface.ts
export interface QueryOptions {
  page?: number;  // Should be optional and a number, not `any`
  readPreference?: 'primary' | 'secondary' | 'primaryPreferred' | 'secondaryPreferred' | 'nearest';
  populate?: string | string[] | PopulateOptions | PopulateOptions[];
  sort?: Record<string, 1 | -1 | 'asc' | 'desc'>;
  limit?: number;
  skip?: number;
  select?: string | string[] | Record<string, 0 | 1>;
  lean?: boolean;
}
  
  export interface PopulateOptions {
    path: string;
    select?: string;
    model?: string;
    match?: any;
    options?: any;
    populate?: string | PopulateOptions | PopulateOptions[];
  }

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

  export const DEFAULT_QUERY_OPTIONS: QueryOptions = {
    limit: 10,
    sort: { createdAt: -1 },
    readPreference: "primary",
    page: 1,
  };


