import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const isLocal = process.env.IS_LOCAL || process.env.AWS_SAM_LOCAL || true;

const client = new DynamoDBClient({
    region: "us-east-1",
    ...(isLocal && {
        endpoint: "http://localhost:4566",
        credentials: {
            accessKeyId: "mock",
            secretAccessKey: "mock",
        },
    }),
});

export const dynamo = DynamoDBDocumentClient.from(client);