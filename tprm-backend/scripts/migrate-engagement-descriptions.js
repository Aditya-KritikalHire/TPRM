/* eslint-disable no-console */

const mongoose = require("mongoose");

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tprm-tprm";

const engagementSchema = new mongoose.Schema({}, {
  collection: "engagements",
  strict: false,
});

const Engagement = mongoose.model("EngagementLegacy", engagementSchema);

async function run() {
  console.log(`Connecting to ${uri}`);
  await mongoose.connect(uri);

  const filter = {
    description: { $exists: true, $ne: "" },
    $or: [
      { scope: { $exists: false } },
      { scope: null },
      { scope: "" },
    ],
  };

  const cursor = Engagement.find(filter).cursor();
  let checked = 0;
  let migrated = 0;

  for await (const doc of cursor) {
    checked += 1;
    await Engagement.updateOne(
      { _id: doc._id },
      { $set: { scope: doc.description } },
    );
    migrated += 1;
  }

  console.log(`Checked ${checked} engagement(s); migrated ${migrated}.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Migration failed", err);
  process.exit(1);
});
