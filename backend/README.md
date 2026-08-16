# PropCare Backend

This is a basic Express API that stores complaints in memory. Data resets each time the server restarts.

## Start the API

```powershell
cd backend
npm install
npm start
```

The API runs at `http://localhost:3000`.

## Postman endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/complaints` | List complaints; optional `status`, `category`, and `search` query parameters |
| GET | `/api/complaints/PC-2408` | Get one complaint |
| POST | `/api/complaints` | Create a complaint |
| PUT | `/api/complaints/PC-2408` | Update one or more complaint fields, including `status` |
| PATCH | `/api/complaints/PC-2408/status` | Update only the complaint status |
| DELETE | `/api/complaints/PC-2408` | Delete a complaint |

### POST body example

```json
{
  "residentName": "Ananya Sharma",
  "roomNumber": "B-402",
  "contactInfo": "9876543210",
  "category": "Plumbing",
  "description": "Water is leaking below the kitchen sink.",
  "priority": "High",
  "additionalInfo": "Please visit after 5 PM."
}
```

For a PUT request, send only the fields that need to change. For example:

```json
{
  "status": "Resolved"
}
```

To update only the status, send the same JSON body to:

```text
PATCH /api/complaints/PC-2408/status
```
