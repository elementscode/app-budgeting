import { session, db } from "@elements/app";
import { Account, Category } from "#app/shared/lib/ledger";

/**
 * A signed-in user with one checking account and a category of each kind,
 * for tests. Every test rolls back, so nothing here outlives the test. The
 * email is unique per call: test files run in parallel against one database,
 * and two open transactions inserting the same email block each other.
 */
export function makeLedger(name = "tess") {
  let email = `${name}-${crypto.randomUUID().slice(0, 8)}@example.com`;
  let user = db.query<{ id: string }>`
    insert into users (email, name, passwordHash)
         values (${email}, 'Tess', crypt('secret-pass', genSalt('bf', 4)))
      returning id
  `.firstOrThrow();

  session.login({ userId: user.id, userName: "Tess" });

  let checking = db.query<Account>`
    insert into accounts (userId, name, kind, openingBalanceCents)
         values (${user.id}, 'Checking', 'checking', 100000)
      returning *
  `.firstOrThrow();

  let category = (name: string, kind: string, colorSlot: number | null) =>
    db.query<Category>`
      insert into categories (userId, name, kind, colorSlot)
           values (${user.id}, ${name}, ${kind}, ${colorSlot})
        returning *
    `.firstOrThrow();

  return {
    userId: user.id,
    email,
    checking,
    groceries: category("Groceries", "expense", 1),
    dining: category("Dining", "expense", 2),
    salary: category("Salary", "income", null),
    transfers: category("Transfers", "transfer", null),
  };
}

export function addTransaction(
  userId: string,
  accountId: string,
  postedOn: string,
  description: string,
  amountCents: number,
  categoryId: string | null = null,
): string {
  return db.query<{ id: string }>`
    insert into transactions (userId, accountId, postedOn, description, amountCents, categoryId)
         values (${userId}, ${accountId}, ${postedOn}::date, ${description}, ${amountCents}, ${categoryId})
      returning id
  `.firstOrThrow().id;
}
