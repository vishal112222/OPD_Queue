import { QueryOptions } from "src/core/database/query-options.interface";

export const queryOptionKeys: (keyof QueryOptions)[] = [
    'page', 'readPreference', 'populate', 'sort', 'limit', 'skip', 'select', 'lean'
  ];

export function separateQueryOptions(query: Record<string, any>): { options: Partial<QueryOptions>; filter: Record<string, any> } {  
    const options: Partial<QueryOptions> = {};
    const filter: Record<string, any> = {};
  
    Object.keys(query).forEach((key) => {
      if (queryOptionKeys.includes(key as keyof QueryOptions)) {
        (options as any)[key] = query[key];
      } else {
        filter[key] = query[key];
      }
    });

    return { options, filter };
}


