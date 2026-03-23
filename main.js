document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('erp-form');
    const tableBody = document.getElementById('table-body');
    let selectedRow = null; // To keep track of the row being edited

    form.addEventListener('submit', onFormSubmit);

    function onFormSubmit(e) {
        e.preventDefault(); // Prevent default form submission
        const formData = retrieveFormData();
        if (selectedRow === null) {
            insertRecord(formData);
        } else {
            updateRecord(formData);
        }
        resetForm();
    }

    function retrieveFormData() {
        const formData = {};
        formData.Name = document.getElementById('Name').value;
        formData.course = document.getElementById('course').value;
        formData.grade = document.getElementById('grade').value;
        formData.age = document.getElementById('age').value;
        return formData;
    }

    function insertRecord(data) {
        const newRow = tableBody.insertRow();
        const cell1 = newRow.insertCell(0);
        const cell2 = newRow.insertCell(1);
        const cell3 = newRow.insertCell(2);
        const cell4 = newRow.insertCell(3);
        const cell5 = newRow.insertCell(4);

        cell1.textContent = data.Name;
        cell2.textContent = data.course;
        cell3.textContent = data.grade;
        cell4.textContent = data.age;
        cell5.innerHTML = `<button onclick="onEdit(this)" class="edit-btn">Edit</button>
                           <button onclick="onDelete(this)" class="delete-btn">Delete</button>`;
    }

    function resetForm() {
        document.getElementById('Name').value = '';
        document.getElementById('course').value = '';
        document.getElementById('grade').value = '';
        document.getElementById('age').value = '';
        selectedRow = null;
    }

    // Edit functionality (made global for onclick to work)
    window.onEdit = function(td) {
        selectedRow = td.parentElement.parentElement;
        document.getElementById('Name').value = selectedRow.cells[0].textContent;
        document.getElementById('course').value = selectedRow.cells[1].textContent;
        document.getElementById('grade').value = selectedRow.cells[2].textContent;
        document.getElementById('age').value = selectedRow.cells[3].textContent;
    }

    function updateRecord(formData) {
        selectedRow.cells[0].textContent = formData.Name;
        selectedRow.cells[1].textContent = formData.course;
        selectedRow.cells[2].textContent = formData.grade;
        selectedRow.cells[3].textContent = formData.age;
    }

    // Delete functionality (made global for onclick to work)
    window.onDelete = function(td) {
        if (confirm('Are you sure you want to delete this record?')) {
            const row = td.parentElement.parentElement;
            document.getElementById('table-body').deleteRow(row.rowIndex - 1);
            resetForm();
        }
    }
});