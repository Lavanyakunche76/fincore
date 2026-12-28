# \# FinCore – Digital Wallet \& Payment Processing Platform

# 

# \*\*Tayana Academy | Technical Hands-on Project Assessment – Project 2\*\*

# 

# FinCore is a simulated fintech application designed to demonstrate digital wallet management, financial transactions, role-based access control, and payment processing workflows.

# 

# \## Project Overview

# 

# The platform provides customer and operations dashboards for managing simulated wallet balances, processing transfers, reviewing transaction history, and handling administrative activities.

# 

# \*\*This application uses simulated money only. No real banking transactions are performed.\*\*

# 

# \## Key Features

# 

# \- Customer and operations dashboards

# \- Role-based authentication and authorization

# \- Digital wallet management

# \- Simulated fund transfers

# \- Transaction history and tracking

# \- Transfer idempotency support

# \- Operations review for high-value transfers

# \- Administrative user management

# \- AI-style assistant interface

# 

# \## Technology Stack

# 

# \- Frontend: Next.js, React, TypeScript

# \- Backend: Node.js, Express.js

# \- Validation: Zod

# \- Testing: Node.js Test Runner

# 

# \## Project Structure

# 

# ```text

# fincore/

# ├── api/

# │   ├── src/

# │   ├── test/

# │   ├── package.json

# │   └── package-lock.json

# ├── web/

# │   ├── app/

# │   ├── lib/

# │   └── package.json

# ├── .gitignore

# ├── README.md

# └── package-lock.json

# ```

# 

# \## Getting Started

# 

# \### Backend

# 

# ```bash

# cd api

# npm install

# npm run dev

# ```

# 

# API: http://localhost:4000

# 

# \### Frontend

# 

# Open another terminal:

# 

# ```bash

# cd web

# npm install

# npm run dev

# ```

# 

# Frontend: http://localhost:3000

# 

# \### Run Tests

# 

# ```bash

# cd api

# npm test

# ```

# 

# \## Demo Credentials

# 

# Password: `fincore-demo`

# 

# | Role | Demo email |

# |---|---|

# | Customer | customer@fincore.demo |

# | Support | support@fincore.demo |

# | Analyst | analyst@fincore.demo |

# | Finance | finance@fincore.demo |

# | Admin | admin@fincore.demo |

# 

# \## Financial Processing Rules

# 

# \- Currency values are represented as integer paise.

# \- Wallet balances are derived from simulated transfers.

# \- Transfers support idempotency keys.

# \- Transfers above ₹50,000 require operations review.

# \- Server-side role and ownership checks enforce access restrictions.

# 

# \## Implementation Notes

# 

# The current implementation uses in-memory data storage. PostgreSQL persistence, a complete double-entry ledger, refresh-token functionality, live LLM integration, and frontend automated tests are not included in this version.

# 

# \## Project Objective

# 

# The objective of FinCore is to demonstrate practical full-stack development skills through a simulated financial application, including frontend development, REST API design, validation, transaction workflows, authorization, and automated testing.

