import { userService } from "../service/user";

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    name: string;
    email: string;
    password: string;
  }>(event);

  const existingUser = await userService.findByEmail(body.email);
  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: "Email already in use",
    });
  }
  const newUser = await userService.createUser({
    name: body.name,
    email: body.email,
    password: body.password,
  });
  return { success: true, user: newUser };
});
