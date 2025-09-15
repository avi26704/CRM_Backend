# CRM Backend

Welcome to the CRM Backend repository! This project serves as the server-side component of a Customer Relationship Management (CRM) system, enabling businesses to manage customer data, sales pipelines, and marketing campaigns efficiently.

## Local Setup Instructions

To run the CRM Backend locally, follow these steps:

1. **Clone the Repository**

   ```bash
   git clone https://github.com/avi26704/CRM_Backend.git
   cd CRM_Backend
   ```

2. **Install Dependencies**

   Ensure you have [Node.js](https://nodejs.org/) installed. Then, run:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**

   Create a `.env` file in the root directory and add the necessary environment variables. Example:

   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=password
   DB_NAME=crm_db
   KAFKA_API_KEY=...
   KAFKA_SECRET=...
   ```

4. **Start the Development Server**

   ```bash
   npm start
   ```

   This will launch the server at [http://localhost:5000](http://localhost:5000).

## Architecture Diagram

Below is a high-level architecture diagram illustrating the CRM system's components:

![alt text](<Screenshot 2025-09-15 190234.png>)

## Technologies Used

The CRM Backend is built using modern server-side technologies to ensure a robust and scalable API:

* **Node.js**: JavaScript runtime for building scalable applications.
* **Express.js**: Web framework for building RESTful APIs.
* **Sequelize**: Promise-based ORM for MySQL.
* **MySQL2**: MySQL client for Node.js with support for modern features.
* **dotenv**: Loads environment variables from `.env` files.
* **CORS**: Middleware to enable Cross-Origin Resource Sharing.
* **body-parser**: Middleware to handle incoming request bodies.
* **express-validator**: Library for validating and sanitizing request inputs.
* **JSON Web Token (JWT)**: Secure token-based authentication.
* **KafkaJS**: A modern Apache Kafka client for Node.js.
* **Swagger JSDoc**: API documentation generator using JSDoc comments.
* **Swagger UI Express**: Interactive API documentation interface.
* **@google/generative-ai**: Integration with Google Generative AI APIs for future AI-powered features.

**Dev Dependencies:**

* **Nodemon**: Automatically restarts the server on code changes.
* **ESLint**: Code linting for maintaining consistent code style.


## Summary of AI Tools and Other Technologies

* **Google Generative AI SDK (`@google/generative-ai`)**: Enables AI-driven content generation, campaign suggestions, or insights.
* **Kafka**: Used for streaming/real-time data pipelines (e.g., campaign events, logs).
* **Swagger**: Provides auto-generated, interactive API documentation for developers.

## Known Limitations

1. **Frontend Dependency** – Requires the CRM Frontend to be running for full functionality.
2. **Data Validation** – Relies mainly on `express-validator`; may need stricter business-level validation.
3. **Error Handling** – Basic error responses; lacks advanced logging/monitoring.
4. **Limited AI Integration** – AI features are limited and can be expanded.
5. **Performance with Large Data** – Needs optimization for very large datasets or high-volume Kafka events.

## Known Assumptions

1. **Frontend Integration** – Assumes frontend requests match expected API contracts.
2. **Database Configuration** – Assumes database is configured properly per `.env` settings.
3. **Authentication** – Assumes frontend manages login and passes valid JWT tokens.
4. **Network Availability** – Requires stable connectivity for API, Kafka, and database operations.
