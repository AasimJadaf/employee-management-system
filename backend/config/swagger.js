import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Employee Management System REST API",
      version: "1.0.0",
      description:
        "Enterprise Employee Management System built using Express.js, MongoDB, JWT Authentication, Role-Based Access Control, Attendance Management, Task Management and Swagger API Documentation.",
      contact: {
        name: "Aasim Jadaf",
        email: "jadaf@email.com",
      },
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Development Server",
      },
      // Add this after deployment
      // {
      //   url: "https://your-backend.onrender.com",
      //   description: "Production Server",
      // },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas: {
        Employee: {
          type: "object",
          properties: {
            employeeId: {
              type: "string",
              example: "EMP001",
            },
            name: {
              type: "string",
              example: "Aasim Jadaf",
            },
            email: {
              type: "string",
              example: "aasim@gmail.com",
            },
            department: {
              type: "string",
              example: "Development",
            },
            designation: {
              type: "string",
              example: "Backend Developer",
            },
            role: {
              type: "string",
              example: "admin",
            },
          },
        },

        Task: {
          type: "object",
          properties: {
            title: {
              type: "string",
              example: "Develop Login Module",
            },
            description: {
              type: "string",
              example: "Implement JWT Authentication",
            },
            priority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "High",
            },
            status: {
              type: "string",
              enum: ["Pending", "In Progress", "Completed"],
              example: "Pending",
            },
            dueDate: {
              type: "string",
              example: "2026-07-20",
            },
            assignedTo: {
              type: "string",
              example: "68711f04f3bcd2f18f6bff89",
            },
          },
        },

        Attendance: {
          type: "object",
          properties: {
            employee: {
              type: "string",
              example: "68711f04f3bcd2f18f6bff89",
            },
            status: {
              type: "string",
              enum: ["Present", "Absent", "Leave"],
              example: "Present",
            },
            checkIn: {
              type: "string",
              example: "09:00",
            },
            checkOut: {
              type: "string",
              example: "18:00",
            },
            date: {
              type: "string",
              example: "2026-07-08",
            },
          },
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerUi, swaggerSpec };