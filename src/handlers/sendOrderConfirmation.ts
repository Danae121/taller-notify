import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { dynamo } from "../lib/dynamodb";

const NOTIFICATIONS_TABLE = process.env.NOTIFICATIONS_TABLE ?? "taller-notify-local-notifications";

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    try {
        const body = event.body ? JSON.parse(event.body) : null;
        if (!body || !body.userId || !body.orderId) {
            return {
                statusCode: 400,
                headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify({ error: "Falta userId o orderId en la petición." })
            };
        }

        const notification = {
            notificationId: uuidv4(),
            type: "ORDER_CONFIRMATION",
            userId: body.userId,
            message: `¡Hola! Tu orden #${body.orderId} fue procesada con éxito.`,
            createdAt: new Date().toISOString()
        };

        await dynamo.send(new PutCommand({
            TableName: NOTIFICATIONS_TABLE,
            Item: notification
        }));

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Notificación de compra enviada con éxito.", notification })
        };
    } catch (error: any) {
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: error.message })
        };
    }
}