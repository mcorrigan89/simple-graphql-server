import type { UserResolvers } from "./../generated/types.generated";
export const User: UserResolvers = {
  id: (parent) => parent.id,
  name: (parent) => parent.name,
  friendCount: (parent) => parent.friendIds.length,
  friends: async (parent, _args, ctx) => {
    const friends = await Promise.all(
      parent.friendIds.map((friendId) => {
        return ctx.services.userService.userById(friendId);
      }),
    );
    return friends.filter((f) => !!f);
  },
};
