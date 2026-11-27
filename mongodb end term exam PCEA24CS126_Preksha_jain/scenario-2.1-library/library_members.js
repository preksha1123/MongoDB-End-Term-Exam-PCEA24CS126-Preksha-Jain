// Scenario 2.1 – Library Members
// Topics: embedded documents, arrays, dot notation, $all, $size, $set

// Select/create the database and collection.
use("library");

// Make the script safe to run again.
db.members.deleteMany({});

// Step 1: Insert four library members.
db.members.insertMany([
  {
    name: "Ravi",
    address: { city: "Chennai", pin: "600001" },
    borrowed: ["Python Basics", "MongoDB Guide"],
    fee: 0
  },
  {
    name: "Sita",
    address: { city: "Bengaluru", pin: "560001" },
    borrowed: ["MongoDB Guide"],
    fee: 50
  },
  {
    name: "Lakshmi",
    address: { city: "Hyderabad", pin: "500001" },
    borrowed: ["Python Basics"],
    fee: 120
  },
  {
    name: "Kumar",
    address: { city: "Chennai", pin: "600028" },
    borrowed: [],
    fee: 0
  }
]);

// List databases and collections.
print("Databases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map(d => d.name));
print("Collections in library:");
printjson(db.getCollectionNames());

// Step 2: Find members living in Chennai using dot notation.
print("\nStep 2: Members living in Chennai");
db.members.find(
  { "address.city": "Chennai" },
  { _id: 0, name: 1, address: 1 }
).forEach(printjson);

// Step 3: Find members who borrowed MongoDB Guide.
print("\nStep 3: Members who borrowed MongoDB Guide");
db.members.find(
  { borrowed: "MongoDB Guide" },
  { _id: 0, name: 1, borrowed: 1 }
).forEach(printjson);

// Step 4: Find members who borrowed BOTH books using $all.
print("\nStep 4: Members who borrowed both books");
db.members.find(
  { borrowed: { $all: ["Python Basics", "MongoDB Guide"] } },
  { _id: 0, name: 1 }
).forEach(printjson);

// Step 5: Find members whose borrowed array has exactly zero elements.
print("\nStep 5: Members who have borrowed no books");
db.members.find(
  { borrowed: { $size: 0 } },
  { _id: 0, name: 1 }
).forEach(printjson);

// Step 6: Change Sita's city to Chennai using dot notation and $set.
print("\nStep 6: Update Sita's city");
printjson(
  db.members.updateOne(
    { name: "Sita" },
    { $set: { "address.city": "Chennai" } }
  )
);

// Step 7: Count members who owe a fee greater than zero.
print("\nStep 7: Count members with an outstanding fee");
print(db.members.countDocuments({ fee: { $gt: 0 } }));

// Cleanup: drop the collection (the database itself may remain).
print("Dropping members collection:");
print(db.members.drop());
