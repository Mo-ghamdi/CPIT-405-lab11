# CPIT-405 Lab 11 — Ajax, PHP, and JSON

**Student:** Mohamad Alghamdi  
**Student ID:** 2338595

This solution covers the three Lab 11 assessment requirements:

1. `students.php` stores the supplied rows as a PHP array whose keys are `Name` and `Total`.
2. `students-json.php` encodes that array using PHP's `json_encode()` and returns JSON.
3. `app.js` makes an Ajax `fetch()` request to the PHP endpoint, parses the JSON, writes it to the browser console with `console.log()` and `console.table()`, and renders the returned rows on the page.

The endpoint returns:

```json
[
  { "Name": "Mohammad", "Total": 4 },
  { "Name": "Fahad", "Total": 3.5 }
]
```

The required student ID and name comment appears at the beginning of `app.js`.

## Run with XAMPP

1. Copy this folder into `C:\xampp\htdocs\CPIT-405-lab11`.
2. Start Apache in the XAMPP Control Panel.
3. Open `http://localhost/CPIT-405-lab11/`.
4. Open browser Developer Tools → Console and click **Load with Ajax**.

