import { type DB } from "./database/db";
import { friendsTable, usersTable } from "./database/schema";
import { UserModel } from "./models";

export interface IUserRepository {
  userById(id: string): Promise<UserModel | null>;
  usersByIds(ids: readonly string[]): Promise<UserModel[]>;
  allUsers(): Promise<UserModel[]>;
  createUser({ id, name }: { id: string; name: string }): Promise<UserModel>;
  createFriendship({
    userIdOne,
    userIdTwo,
  }: {
    userIdOne: string;
    userIdTwo: string;
  }): Promise<UserModel>;
}

export class UserRepository {
  private readonly db: DB;
  constructor(db: DB) {
    this.db = db;
  }

  public async userById(id: string): Promise<UserModel | null> {
    console.log("userById called with ID: ", id);
    const result = await this.db.query.usersTable.findFirst({
      where: {
        id,
      },
      with: {
        friends: {
          columns: {
            id: true,
          },
        },
      },
    });

    return result
      ? new UserModel(result.id, result.name, result.friends?.map((f) => f.id) || [])
      : null;
  }

  public async usersByIds(ids: string[]) {
    console.log("usersByIds called with: ", ids);
    const results = await this.db.query.usersTable.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      with: {
        friends: {
          columns: {
            id: true,
          },
        },
      },
    });
    return results
      .map((result) => {
        return result
          ? new UserModel(result.id, result.name, result.friends?.map((f) => f.id) || [])
          : null;
      })
      .filter((r) => !!r);
  }

  public async allUsers(): Promise<UserModel[]> {
    const results = await this.db.query.usersTable.findMany({
      with: {
        friends: {
          columns: {
            id: true,
          },
        },
      },
    });
    return results
      .map((result) => {
        return result
          ? new UserModel(result.id, result.name, result.friends?.map((f) => f.id) || [])
          : null;
      })
      .filter((r) => !!r);
  }

  public async createUser({ id, name }: { id: string; name: string }): Promise<UserModel> {
    await this.db.insert(usersTable).values({ id, name }).returning().execute();
    const createdUser = await this.userById(id);
    if (!createdUser) {
      throw new Error("No user found");
    }
    return createdUser;
  }

  public async createFriendship({
    userIdOne,
    userIdTwo,
  }: {
    userIdOne: string;
    userIdTwo: string;
  }): Promise<UserModel> {
    await Promise.all([
      this.db
        .insert(friendsTable)
        .values({
          userId: userIdOne,
          friendId: userIdTwo,
        })
        .onConflictDoNothing()
        .execute(),
      this.db
        .insert(friendsTable)
        .values({
          userId: userIdTwo,
          friendId: userIdOne,
        })
        .onConflictDoNothing()
        .execute(),
    ]);
    const updatedUser = await this.userById(userIdOne);
    if (!updatedUser) {
      throw new Error("No user found");
    }
    return updatedUser;
  }
}
