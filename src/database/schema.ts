import { text, sqliteTable, primaryKey } from "drizzle-orm/sqlite-core";
import { defineRelations } from "drizzle-orm";

export const usersTable = sqliteTable("users", {
  id: text().primaryKey(),
  name: text().notNull(),
});

// Junction table for the user<->user friendship many-to-many.
// Friendships are mutual: a friendship is stored as two rows, (A, B) and (B, A),
// so a user's complete friend list is always the rows where userId === that user.
export const friendsTable = sqliteTable(
  "friends",
  {
    userId: text()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    friendId: text()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.friendId] })],
);

// Relations v2: a single defineRelations call over the whole schema.
// `friends` is a self-referential many-to-many that hops through friendsTable,
// so `db.query.usersTable` can load friend Users directly with `{ with: { friends: true } }`.
export const relations = defineRelations({ usersTable, friendsTable }, (r) => ({
  usersTable: {
    friends: r.many.usersTable({
      from: r.usersTable.id.through(r.friendsTable.userId),
      to: r.usersTable.id.through(r.friendsTable.friendId),
    }),
  },
}));
