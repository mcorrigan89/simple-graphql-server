import type { QueryResolvers } from "./../../generated/types.generated";
export const user: NonNullable<QueryResolvers['user']> = async (_parent, arg, ctx) => {
  const userData = await ctx.services.userService.userById(arg.id);
  return userData;
};
