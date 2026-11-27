// Scenario 2.2 – Sales Report
// Topics: aggregation pipeline, $match, $project, $multiply, $group,
//         $sum, $avg, $sort and $limit

// Select/create the database and collection.
use("sales");

// Make the script safe to run again.
db.orders.deleteMany({});

// Step 1: Insert six orders.
// The values below reproduce the order line totals and category totals
// shown in the supplied paper.
db.orders.insertMany([
  {
    orderId: 1,
    customer: "Arun",
    product: "Laptop",
    category: "Electronics",
    qty: 1,
    price: 55000
  },
  {
    orderId: 2,
    customer: "Divya",
    product: "Mouse",
    category: "Electronics",
    qty: 2,
    price: 500
  },
  {
    orderId: 3,
    customer: "Arun",
    product: "Notebook",
    category: "Stationery",
    qty: 20,
    price: 20
  },
  {
    orderId: 4,
    customer: "Meena",
    product: "Pen",
    category: "Stationery",
    qty: 10,
    price: 20
  },
  {
    orderId: 5,
    customer: "Divya",
    product: "Headphones",
    category: "Electronics",
    qty: 1,
    price: 1500
  },
  {
    orderId: 6,
    customer: "Karthik",
    product: "Chair",
    category: "Furniture",
    qty: 2,
    price: 3500
  }
]);

// Step 2: Use $match and $project to list Electronics orders.
print("\nStep 2: Electronics orders");
db.orders.aggregate([
  { $match: { category: "Electronics" } },
  { $project: { _id: 0, orderId: 1, product: 1 } }
]).forEach(printjson);

// Step 3: Calculate line total = quantity × unit price for every order.
print("\nStep 3: Line total of every order");
db.orders.aggregate([
  {
    $project: {
      _id: 0,
      orderId: 1,
      customer: 1,
      lineTotal: { $multiply: ["$qty", "$price"] }
    }
  }
]).forEach(printjson);

// Step 4: Find total quantity sold in each category.
print("\nStep 4: Total quantity by category");
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      totalQty: { $sum: "$qty" }
    }
  }
]).forEach(printjson);

// Step 5: Calculate revenue and average unit price per category.
// Revenue is the sum of qty × price for each order line.
print("\nStep 5: Revenue and average unit price by category");
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      revenue: {
        $sum: { $multiply: ["$qty", "$price"] }
      },
      avgPrice: { $avg: "$price" }
    }
  },
  { $sort: { revenue: -1 } }
]).forEach(printjson);

// Step 6: Find the top two customers by total spending.
print("\nStep 6: Top two customers by total spend");
db.orders.aggregate([
  {
    $group: {
      _id: "$customer",
      spent: {
        $sum: { $multiply: ["$qty", "$price"] }
      }
    }
  },
  { $sort: { spent: -1 } },
  { $limit: 2 }
]).forEach(printjson);
