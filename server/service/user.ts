import { user } from "hub:db:schema";
import { and, eq, sql } from "drizzle-orm";

export const userService = {
  async findById(id: number) {
    return await db.select().from(user).where(eq(user.id, id)).get();
  },
  async findByEmail(email: string) {
    return await db.select().from(user).where(eq(user.email, email)).get();
  },
  async findByName(name: string) {
    return await db.select().from(user).where(eq(user.name, name)).get();
  },
  async createUser(data: { name: string; email: string; password: string }) {
    const result = await db
      .insert(user)
      .values({
        name: data.name,
        email: data.email,
        password: data.password,
        createdAt: new Date(),
      })
      .returning();
    return result[0];
  },
};
