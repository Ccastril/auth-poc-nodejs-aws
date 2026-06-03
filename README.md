# Auth POC — Node.js + AWS

A serverless authentication proof of concept built with Node.js and AWS. The project demonstrates a basic authentication architecture using AWS Lambda, API Gateway, DynamoDB, Secrets Manager, JWTs, bcrypt password hashing, and Terraform-managed infrastructure.

## Overview

This project explores how to structure a lightweight serverless authentication service using AWS-native resources. It includes Lambda handler code, utility modules, data models, and Terraform infrastructure definitions for deploying the core cloud resources.

The goal of this project is to demonstrate backend API design, authentication flow design, infrastructure-as-code, and AWS serverless architecture.

## Features

- Serverless authentication flow using AWS Lambda
- API Gateway integration for HTTP endpoints
- DynamoDB-backed user data storage
- JWT-based authentication
- Password hashing with bcrypt
- Secret management through AWS Secrets Manager
- Terraform configuration for AWS infrastructure
- Modular source structure with handlers, models, and utilities

## Tech Stack

**Runtime:** Node.js  
**Language:** JavaScript  
**Cloud:** AWS Lambda, API Gateway, DynamoDB, Secrets Manager  
**Infrastructure:** Terraform  
**Security/Auth:** JWT, bcrypt  
**Tools:** AWS SDK, npm

## Project Structure

```text
auth-poc-nodejs-aws/
├── src/
│   ├── handlers/
│   ├── models/
│   └── utils/
├── terraform/
│   ├── api_gateway.tf
│   ├── dynamodb.tf
│   ├── iam.tf
│   ├── lambda.tf
│   ├── main.tf
│   ├── outputs.tf
│   ├── secrets_manager.tf
│   └── variables.tf
├── package.json
├── package-lock.json
└── .gitignore
