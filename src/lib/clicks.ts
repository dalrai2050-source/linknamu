import getMongoClient from "@/lib/mongodb";

const DB_NAME = process.env.MONGODB_DB || "linknamu";
const COLLECTION = "clicks";

export async function incrementClickCount(linkId: string): Promise<void> {
  try {
    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    await db.collection(COLLECTION).updateOne(
      { linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error(`[clicks] failed to record click for "${linkId}":`, error);
  }
}

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const client = await getMongoClient();
    const db = client.db(DB_NAME);
    const docs = await db
      .collection<{ linkId: string; count: number }>(COLLECTION)
      .find({})
      .toArray();
    return Object.fromEntries(docs.map((doc) => [doc.linkId, doc.count]));
  } catch (error) {
    console.error("[clicks] failed to load click counts:", error);
    return {};
  }
}
