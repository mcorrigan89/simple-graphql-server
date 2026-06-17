import type { QueryResolvers } from "./../../generated/types.generated";
export const users: NonNullable<QueryResolvers['users']> = async (_parent, _arg, ctx) => {
  const usersData = await ctx.services.userService.allUsers();
  return usersData;
};
