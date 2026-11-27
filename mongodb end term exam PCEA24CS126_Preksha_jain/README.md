# MongoDB End-Term Paper – Set B2

Solutions for the two scenarios included in the supplied PDF:

- **Scenario 2.1 – Library Members**: embedded documents, arrays, dot notation, `$all`, `$size`, `$set`, counting and cleanup.
- **Scenario 2.2 – Sales Report**: aggregation pipeline using `$match`, `$project`, `$multiply`, `$group`, `$sum`, `$avg`, `$sort` and `$limit`.

## Requirements

- MongoDB Server running locally, or a MongoDB Atlas connection
- MongoDB Shell (`mongosh`)
- VS Code (recommended)

## Run the scripts

Open this project folder in VS Code. Open the integrated terminal and run:

```bash
mongosh
```

At the `mongosh` prompt, run one script at a time (use the path relative to this project folder):

```javascript
load("scenario-2.1-library/library_members.js")
load("scenario-2.2-sales/sales_report.js")
```

You can also run a script directly from your system terminal:

```bash
mongosh "mongodb://127.0.0.1:27017" scenario-2.1-library/library_members.js
mongosh "mongodb://127.0.0.1:27017" scenario-2.2-sales/sales_report.js
```

**Important:** Scenario 2.1 ends by dropping the `members` collection, as required by the paper. The scripts use `deleteMany({})` before inserting sample data so repeated runs do not create duplicate records. Run only against a practice database.

## Repository structure

```text
mongodb-paper-github/
├── README.md
├── scenario-2.1-library/
│   └── library_members.js
└── scenario-2.2-sales/
    └── sales_report.js
```

## Note about the paper's expected output

The PDF's Scenario 2.2 reports Stationery revenue `600`, total quantity `30`, and average price `25`. The two Stationery order lines shown by its line-total output are `400` and `200`; with quantities `20` and `10`, these imply unit prices `20` and `20`, whose average is **20**, not 25. The script uses internally consistent order data and MongoDB's `$avg` calculation, so its Stationery average is 20. The other listed totals match the paper.
