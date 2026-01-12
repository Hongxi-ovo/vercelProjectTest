import { userService } from "../../service/user";

export default defineEventHandler(async (event) => {
  const { name } = getRouterParams(event);
  const decodedName = decodeURIComponent(name);

  const data = await userService.findByName(decodedName);
  if (!data) {
    throw createError({ statusCode: 404, statusMessage: "User not found" });
  }
  const getDateTime = new Date();
  return {
    getDateTime: getDateTime,
    message: "直接获取用户信息成功",
    ...data,
  };
});
