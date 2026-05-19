import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { dynamo } from "../lib/dynamodb";

const NOTIFICATIONS_TABLE = process.env.NOTIFICATIONS_TABLE ?? "taller-notify-local-notifications";

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    try {
        const result = await dynamo.send(new ScanCommand({
            TableName: NOTIFICATIONS_TABLE
        }));

        return {
            statusCode: 200,
            headers: { 
                "Content-Type": "application/json", 
                "Access-Control-Allow-Origin": "*" 
            },
            body: JSON.stringify({ notifications: result.Items ?? [] })
        };
    } catch (error: any) {
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: error.message })
        };
    }
}