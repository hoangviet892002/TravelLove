import type { ApiResponseType } from "../types/utils.type";
import http from "../utils/http";

export const syncApi = {
  board: async (): Promise<ApiResponseType<null>> => {
    const response = await http.get(`/sync/board`);
    return response.data;
  },
  list: async (boardIds: string): Promise<ApiResponseType<null>> => {
    const response = await http.get(`/sync/list`, {
      params: { boardIds },
    });
    return response.data;
  },
};
