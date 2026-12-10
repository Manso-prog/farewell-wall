// Event settings stored in the database (one document). SERVER ONLY.
const DEFAULTS = { eventDate: null, isOpen: true };

export async function readSettings(db) {
  const doc = (await db.collection("settings").findOne({ _id: "event" })) || {};
  // Only use values that were actually saved; anything missing keeps its default
  return {
    eventDate: doc.eventDate ?? DEFAULTS.eventDate,
    isOpen: typeof doc.isOpen === "boolean" ? doc.isOpen : DEFAULTS.isOpen,
  };
}
