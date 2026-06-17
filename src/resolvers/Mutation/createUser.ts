import type { MutationResolvers } from "./../../generated/types.generated";
export const createUser: NonNullable<MutationResolvers['createUser']> = async (
  _parent,
  arg,
  ctx,
) => {
  const newUser = await ctx.services.userService.createUser({
    id: crypto.randomUUID(),
    name: arg.name,
  });
  return newUser;
};
