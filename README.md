# GoldRoad U1 — Admin Workspace

## Overview

The Admin Workspace is the internal operational control centre for GoldRoad U1. It allows administrators to manage customers, oversee projects, monitor payments, handle support requests, coordinate the team, and configure platform operations.

The admin experience is separate from the customer workspace.

## 1. Overview

The main admin dashboard.

Features:
- Total customers
- New registrations
- Active projects
- Projects awaiting review or approval
- Projects in development
- Outstanding payments
- Recent transactions
- Pending customer requests
- Recent team activity
- Items requiring administrative attention

## 2. Customers

A central directory for customer account management.

Features:
- Customer directory
- Customer profiles and contact information
- Customer project history
- Payment history
- Customer requests and conversations
- Account status
- Account access management

Each customer profile should provide access to their associated projects, payments, and support history.

## 3. Projects

The central project management area.

Features:
- Submitted project offers
- Projects awaiting assessment
- Projects awaiting customer agreement
- Active projects
- Project specifications
- Assigned services
- Project milestones and deadlines
- Project progress
- Assigned team members
- Completed projects
- Cancelled projects

Administrative actions:
- Review project submissions
- Configure project specifications
- Set project fees and payment arrangements
- Prepare and issue Statements of Work (SOWs)
- Update milestones and progress
- Assign team members
- Mark projects as completed

## 4. Payments

Financial monitoring and payment administration.

Features:
- Total revenue received
- Outstanding balances
- Upcoming milestone payments
- Payment records and transaction references
- Refund requests
- Payment status by project
- Annual maintenance payments
- Transaction history

Payment tracking must reflect the payment arrangement agreed upon in each project's SOW.

## 5. Requests & Support

A central inbox for customer-submitted requests.

Request categories:
- Emergency assistance
- Website maintenance
- Revision requests
- General enquiries
- Technical support
- Additional project requests

Administrative actions:
- Review incoming requests
- Assign requests to team members
- Respond to customers
- Update request status
- Track resolution progress
- Close completed requests

## 6. Team Management

Internal team coordination and management.

Features:
- Team member directory
- Team member profiles
- Project assignments
- Task assignments
- Workload monitoring
- Task progress tracking
- Team permissions

## 7. Services

Management of GoldRoad U1's service catalogue.

The seven official services:

1. Domain Registration/Hosting
2. Website Design/Hosting
3. Graphic Design
4. SSL Certificates
5. Payment Microservices
6. Document Sorting
7. Digital Automation

Features:
- View available services
- Manage service descriptions
- Manage service availability
- Configure service-specific requirements
- Maintain service catalogue information

## 8. Administration

Platform-wide administrative configuration.

Features:
- Admin accounts
- Administrative permissions
- Project configuration
- Payment configuration
- Notification settings
- Platform settings
- Activity logs
- Audit records

## 9. Admin Account

Personal account management for administrators.

Features:
- Personal information
- Contact information
- Account security
- Password management
- Notification preferences
- Sign out

---

## Navigation Order

1. Overview
2. Customers
3. Projects
4. Payments
5. Requests & Support
6. Team Management
7. Services
8. Administration
9. Admin Account

## Development Notes

- The admin workspace must remain separate from the customer workspace.
- Reusable interface elements belong in `components/`.
- Actual admin pages and their supporting components belong in `features/`.
- Route definitions belong in `routes/`.
- Admin permissions must determine which administrative actions each account can perform.
- Customer-facing information should remain consistent between the customer and admin workspaces.
- Backend integrations will replace illustrative/mock data as the relevant services become available.
- Do not expose administrative controls or internal records to customer accounts.