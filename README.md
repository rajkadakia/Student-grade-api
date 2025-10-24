A simple Node.js HTTP server-based Student Management application with a minimal frontend. This app allows you to view, add, and delete students dynamically using JavaScript and Node.js.
student-api/
│
├─ server.js        → Node.js server (backend)
├─ data.js          → Array of students (initial data)
├─ public/          → Frontend files
│   ├─ index.html   → UI HTML
│   └─ script.js    → JS logic for UI
View Students: Displays a list of students with id, name, and grade.

Add Student: Add a new student with a name and grade via the frontend form.

Delete Student: Remove a student from the list using the Delete button.

Dynamic Updates: List updates in real-time without page refresh.

Error Handling: Server handles invalid requests and missing routes gracefully.
| Endpoint      | Method | Description                   |
| ------------- | ------ | ----------------------------- |
| `/students`   | GET    | Fetch all students            |
| `/add`        | POST   | Add a new student (JSON body) |
| `/delete/:id` | DELETE | Delete a student by ID        |

Data is stored in memory (data.js) and will reset when the server restarts.

grades are displayed as "N/A" if missing.
