⚡ AWS Serverless Feedback & Contact Web App

A 100% serverless full-stack web application built on AWS. The static frontend is hosted on Amazon S3, communicating via an AWS Lambda Function URL to store and retrieve real-time user submissions in Amazon DynamoDB—with zero servers to manage.

🏗️ Serverless Architecture

Show Code
Download diagram SVG

How It Works

1. Static Frontend Hosting: index.html is served directly from an Amazon S3 bucket configured for static website hosting.
2. Serverless Compute (API): Submitting the form sends a POST request with JSON data directly to an AWS Lambda Function URL (with CORS configured). Loading the page triggers a GET request to fetch existing records.
3. Database Persistence: Using the AWS SDK v3 (@aws-sdk/lib-dynamodb) and an attached IAM Execution Role, Lambda generates a unique UUID + ISO timestamp and saves the record to Amazon DynamoDB.

🛠️ Tech Stack

• Frontend: HTML5, CSS3, Vanilla JavaScript (Fetch API)
• Hosting: Amazon S3 (Static Website Hosting)
• Backend Compute: AWS Lambda (Node.js 22.x runtime, Function URLs)
• Database: Amazon DynamoDB (NoSQL)
• Security: AWS IAM Roles, Cross-Origin Resource Sharing (CORS)

🚀 Setup & Deployment Guide


1. Create DynamoDB Table

1. Open Amazon DynamoDB in the AWS Console and click Create table.
2. Set Table name to ContactSubmissions and Partition key to id (String).

2. Create AWS Lambda Function

1. Open AWS Lambda → Create function (Author from scratch, Node.js 22.x).
2. Under Additional Configurations, enable Function URL (Auth type: NONE) and check Configure CORS (Allow origin: *, Allow methods: *, Allow headers: content-type).
3. Attach the AmazonDynamoDBFullAccess policy to the Lambda function's IAM Execution Role.
4. Deploy the index.mjs code and copy the generated Function URL.

3. Deploy Frontend to S3

1. Paste your Lambda Function URL into LAMBDA_URL inside index.html.
2. Create an S3 bucket, disable Block all public access, enable Static website hosting, and add a public s3:GetObject bucket policy.
3. Upload index.html and access the Bucket website endpoint.

🔌 API Specification


Method	Endpoint	Description
GET
	/ (Function URL)	Scans and returns all saved submissions from DynamoDB as JSON.
POST
	/ (Function URL)	Validates { name, email, message }, assigns a UUID, and inserts the item into DynamoDB.


💡 Key Architectural Advantages

• Zero Idle Cost: No EC2 instances running 24/7; AWS Lambda and DynamoDB scale automatically to zero when unused.
• No API Gateway Overhead: Uses native Lambda Function URLs for direct HTTPS endpoints with built-in CORS handling.
• IAM Least-Privilege Ready: Authenticates Lambda-to-DynamoDB requests via IAM execution roles rather than stored API keys.