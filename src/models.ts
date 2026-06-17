// Domain models used as GraphQL resolver mappers.
// Intentionally decoupled from the database layer — no Drizzle imports here.

export class UserModel {
  public readonly id: string;
  public readonly name: string;
  public readonly friendIds: string[];
  constructor(id: string, name: string, friendIds: string[]) {
    this.id = id;
    this.name = name;
    this.friendIds = friendIds;
  }
}
