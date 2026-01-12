import type { H3Event } from "h3";
import { userService } from "../service/user";

export const getUser = defineCachedFunction(
  async (_event: H3Event, repo: string) => {
    const data = await userService.findByName(repo);
    if (!data) {
      throw createError({ statusCode: 404, statusMessage: "User not found" });
    }
    const getDateTime = new Date();
    return {
      getDateTime: getDateTime,
      message: "缓存获取用户信息成功",
      ...data,
    };
  },
  {
    maxAge: 60 * 30, // 30 minutes
    name: "userCache",
    getKey: (_event: H3Event, repo: string) => repo,
  }
);
