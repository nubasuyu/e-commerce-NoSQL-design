# E-Commerce NoSQL Database Design

## Project Overview

This project demonstrates the design and implementation of a NoSQL database system for an e-commerce application using MongoDB and Node.js.

The project was completed in two stages:

1. Initial NoSQL schema design based on business requirements.
2. Refactoring the schema to support analytics, scalability, and high availability concepts.

The implementation focuses on document-oriented NoSQL database design while also discussing additional NoSQL architectural strategies conceptually.

---

# Objectives

The objectives of this project are to:

- Design a NoSQL database schema for an e-commerce application
- Support fast product browsing and searching
- Store customer orders and cart information
- Demonstrate scalability strategies
- Demonstrate analytics-oriented schema refactoring
- Explain high-availability concepts in NoSQL systems

---

# Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL document database |
| Node.js | Backend scripting |
| MongoDB Compass | Database visualization |
| Git & GitHub | Version control |

---

# Project Structure

```text
ecommerce-nosql-design/
│
├── initial-schema/
│   ├── users.json
│   ├── products.json
│   ├── orders.json
│   └── cart.json
│
├── refactored-schema/
│   ├── analytics.json
│   ├── replicated-orders.json
│   ├── sharded-products.json
│   ├── inventory-summary.json
│   └── sales-analytics.json
│
├── scripts/
│   └── connect.js
│
├── reflection-report.md
├── README.md
├── package.json
└── .gitignore
```

---

# Initial Schema Design

The initial schema design includes four major collections:

## Users Collection
Stores customer information such as:
- Name
- Email
- Phone number
- Address

## Products Collection
Stores product information including:
- Product name
- Category
- Price
- Product tags
- Stock quantity

## Orders Collection
Stores:
- Customer orders
- Purchased items
- Payment status
- Delivery status

## Cart Collection
Stores temporary shopping cart information for customers.

---

# Refactored Schema Design

The schema was later refactored to support analytical reporting and scalability concepts.

Additional collections were introduced, including:
- Analytics summaries
- Sales summaries
- Sharded product examples
- Replicated order examples

---

# Refactoring Strategies

## Denormalization
Sales summary fields were embedded into product documents to improve reporting performance.

## Sharding (Conceptual)
The project demonstrates how product data could be partitioned across multiple shards using category-based shard keys.

## Replication (Conceptual)
The project documents how replication can improve availability and fault tolerance in distributed NoSQL systems.

Note:
Sharding and replication were documented conceptually and were not deployed as actual distributed MongoDB clusters in this local project implementation.

---

# Query Optimization

Indexes can be created to improve query performance.

Example:

```javascript
db.products.createIndex({ name: "text" })
db.products.createIndex({ category: 1 })
db.orders.createIndex({ customer_id: 1 })
```

---

# Running the Project

## Step 1 — Install Dependencies

```bash
npm install
```

## Step 2 — Start MongoDB

```bash
mongosh
```

## Step 3 — Run the Connection Script

```bash
node scripts/connect.js
```

---

# Sample Analytics Query

```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$customer_id",
      totalSpent: { $sum: "$total_amount" }
    }
  }
])
```

---

# Key NoSQL Concepts Demonstrated

- Document-oriented schema design
- Denormalization
- Embedded documents
- Query indexing
- Scalability concepts
- High-availability concepts

---

# Author

NURUDEEN ADESINA

GitHub: https://github.com/nubasuyu

---

# License

This project is for educational purposes only.