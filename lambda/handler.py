import json
import os
import uuid
from datetime import datetime, timezone
import boto3
dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table(os.environ["TABLE_NAME"])
def response(status, body):
    return {
        "statusCode": status,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps(body),
    }
def lambda_handler(event, context):
    route = event["routeKey"]
    if route == "GET /tasks":
        items = table.scan().get("Items", [])
        items.sort(key=lambda task: task["created_at"], reverse=True)
        return response(200, items)
    if route == "POST /tasks":
        try:
            body = json.loads(event.get("body") or "{}")
        except json.JSONDecodeError:
            return response(400, {"error": "Invalid JSON"})
        title = str(body.get("title", "")).strip()
        if not title or len(title) > 200:
            return response(400, {"error": "title must be 1 to 200 characters"})
        item = {
            "id": str(uuid.uuid4()),
            "title": title,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        table.put_item(Item=item)
        return response(201, item)
    if route == "DELETE /tasks/{id}":
        task_id = event["pathParameters"]["id"]
        table.delete_item(Key={"id": task_id})
        return response(200, {"deleted": task_id})
    return response(404, {"error": "Not found"})
