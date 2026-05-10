# Reflection Report

## Challenges Faced During the Schema Refactor

One of the major challenges faced during the schema refactor was balancing scalability, data organization, and query performance. In the initial design, the focus was mainly on creating collections for users, products, orders, and carts using a document-oriented NoSQL structure. However, the new requirements introduced the need for analytical queries and high availability, which required restructuring parts of the schema.

Another challenge was deciding how to organize data for faster analytics without making the database structure too complicated. To address this, additional collections such as analytics summaries and denormalized product sales information were introduced. This reduced the need for expensive aggregation operations during reporting.

It was also important to distinguish between features that were practically implemented and those that were only discussed conceptually. For example, replication and sharding strategies were documented as architectural improvements even though a full distributed MongoDB cluster was not deployed in this project environment.

## Impact of the New Requirements

The new requirements significantly affected the design decisions. The analytics requirement encouraged the use of denormalized structures and embedded sales summaries to improve reporting performance. The high-availability requirement also led to the inclusion of replication and sharding concepts in the database architecture documentation.

The project evolved from a simple document database design into a more scalable NoSQL architecture that demonstrates how modern e-commerce systems can support large datasets and increasing user traffic.

## Improvements After Refactoring

The refactored design improved the project in several ways. Query performance was improved through indexing and denormalized analytics data. Scalability was addressed conceptually through sharding strategies, while availability improvements were demonstrated through replication documentation.

Although the implementation used MongoDB locally rather than a fully distributed production cluster, the final design successfully demonstrates the principles of scalable NoSQL database design for an e-commerce application.