// eslint-disable-next-line no-unused-vars
const employees=
[
  {
    "id": 1,
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare report",
        "description": "Create the monthly financial report",
        "date": "2025-05-05",
        "category": "Finance",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update client records",
        "description": "Ensure all client details are up-to-date",
        "date": "2025-05-06",
        "category": "Admin",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Schedule meeting",
        "description": "Set up a meeting with the marketing team",
        "date": "2025-05-08",
        "category": "Meetings",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Deploy application",
        "description": "Deploy new build to staging server",
        "date": "2025-05-07",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Bug fixes",
        "description": "Resolve critical bugs from the backlog",
        "date": "2025-05-08",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review pull requests from peers",
        "date": "2025-05-09",
        "category": "Code Quality",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Client demo prep",
        "description": "Prepare slides for client product demo",
        "date": "2025-05-09",
        "category": "Presentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 3,
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Create test cases",
        "description": "Write test cases for new features",
        "date": "2025-05-03",
        "category": "QA",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Run regression tests",
        "description": "Execute regression tests on the new release",
        "date": "2025-05-05",
        "category": "QA",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Report bugs",
        "description": "Log bugs found during regression testing",
        "date": "2025-05-06",
        "category": "QA",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Verify patches",
        "description": "Check if bugs are fixed after patching",
        "date": "2025-05-07",
        "category": "QA",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 4,
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Organize training",
        "description": "Arrange technical skill workshops",
        "date": "2025-05-01",
        "category": "HR",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Employee onboarding",
        "description": "Conduct orientation for new joiners",
        "date": "2025-05-04",
        "category": "HR",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team feedback session",
        "description": "Collect performance feedback",
        "date": "2025-05-06",
        "category": "HR",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Market research",
        "description": "Research industry trends",
        "date": "2025-05-02",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Campaign planning",
        "description": "Plan Q2 marketing campaigns",
        "date": "2025-05-05",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Social media audit",
        "description": "Analyze brand presence online",
        "date": "2025-05-06",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  }
]
  // eslint-disable-next-line no-unused-vars
  const admin= [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
  ];

  export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees));
    localStorage.setItem('admin',JSON.stringify(admin));
  }

  export const getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'));
    const admin=JSON.parse(localStorage.getItem('admin'));
    // console.log(employees,admin)
    return {employees,admin}
  }
