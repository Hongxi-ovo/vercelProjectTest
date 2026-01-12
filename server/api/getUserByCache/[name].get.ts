import { getUser } from "~~/server/redis/cacheGetUser";

export default defineEventHandler(async (event) => {
  const { name } = getRouterParams(event);
  const decodedName = decodeURIComponent(name);
  const data = await getUser(event, decodedName);
  return data;
});
