export const ok = (body: any) => ({
    statusCode: 200,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(body),
});

export const badRequest = (message: string) => ({
    statusCode: 400,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify({ error: message }),
});

export const internalError = (error: any) => ({
    statusCode: 500,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify({ error: error.message || error }),
});