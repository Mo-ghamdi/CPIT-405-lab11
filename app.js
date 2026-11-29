// Student ID: 2338595 | Name: Mohamad Alghamdi

const loadButton = document.querySelector('#load-students');
const statusMessage = document.querySelector('#request-status');
const studentRows = document.querySelector('#student-rows');

function showStudents(students) {
    studentRows.replaceChildren();

    if (!Array.isArray(students) || students.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 2;
        cell.className = 'empty';
        cell.textContent = 'The server returned no records.';
        row.append(cell);
        studentRows.append(row);
        return;
    }

    for (const student of students) {
        const row = document.createElement('tr');
        const nameCell = document.createElement('td');
        const totalCell = document.createElement('td');

        nameCell.textContent = String(student.Name ?? '');
        totalCell.textContent = String(student.Total ?? '');
        row.append(nameCell, totalCell);
        studentRows.append(row);
    }
}

async function loadStudents() {
    loadButton.disabled = true;
    statusMessage.textContent = 'Requesting student data from PHP…';
    statusMessage.classList.remove('status-error');

    try {
        const response = await fetch('students-json.php', {
            method: 'GET',
            headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
            throw new Error(`Server returned HTTP ${response.status}`);
        }

        const students = await response.json();
        console.log('Ajax response (JSON):', students);
        console.table(students);
        showStudents(students);
        statusMessage.textContent = `Loaded ${students.length} record(s) from students-json.php.`;
    } catch (error) {
        console.error('Ajax request failed:', error);
        statusMessage.textContent = 'The request failed. Check that Apache and PHP are running, then try again.';
        statusMessage.classList.add('status-error');
    } finally {
        loadButton.disabled = false;
    }
}

loadButton.addEventListener('click', loadStudents);

console.info('Lab 11 is ready. Click “Load with Ajax” to request JSON and display the response here.');
