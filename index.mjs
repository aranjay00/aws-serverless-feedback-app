import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "crypto";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = "ContactSubmissions";

export const handler = async (event) => {
  const method = event.requestContext?.http?.method;

  // 1. GET request: Fetch all saved messages from DynamoDB
  if (method === "GET") {
    try {
      const data = await docClient.send(new ScanCommand({ TableName: TABLE_NAME }));
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data.Items || []),
      };
    } catch (err) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: err.message }),
      };
    }
  }

  // 2. POST request: Save a new form submission to DynamoDB
  if (method === "POST") {
    try {
      const body = JSON.parse(event.body || "{}");
      const { name, email, message } = body;

      if (!name || !email || !message) {
        return {
          statusCode: 400,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: "All fields are required" }),
        };
      }

      const item = {
        id: randomUUID(),
        name,
        email,
        message,
        createdAt: new Date().toISOString(),
      };

      await docClient.send(new PutCommand({ TableName: TABLE_NAME, Item: item }));

      return {
        statusCode: 201,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: true, item }),
      };
    } catch (err) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: err.message }),
      };
    }
  }

  return { statusCode: 405, body: "Method Not Allowed" };
};
