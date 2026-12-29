# Employee Management System

A beginner-friendly React + Vite project that demonstrates Create, Read, Update and Delete (CRUD) operations.

## Requirements
- Node.js (LTS version)
- Visual Studio Code

## Run the project
1. Extract this ZIP file.
2. Open the extracted `employee-management-system` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Features
- Add employee records
- View employee records in a table
- Edit employee records
- Delete employee records
- Basic form validation
- Save records in browser localStorage so they remain after refresh

## Project structure

```text
employee-management-system/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── EmployeeForm.jsx
        ├── EmployeeList.jsx
        └── EmployeeItem.jsx
```

## Important note
This version uses browser `localStorage`, not a backend database. Records are saved only in the same browser on the same computer. It is a frontend practice project, not a multi-user production system.
