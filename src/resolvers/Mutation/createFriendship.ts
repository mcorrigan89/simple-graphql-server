import type { MutationResolvers } from "./../../generated/types.generated";
export const createFriendship: NonNullable<MutationResolvers["createFriendship"]> = async (
  _parent,
  arg,
  ctx,
) => {
  const updatedUser = await ctx.services.userService.createFriendship({
    userIdOne: arg.userId,
    userIdTwo: arg.friendId,
  });
  return updatedUser;
};
