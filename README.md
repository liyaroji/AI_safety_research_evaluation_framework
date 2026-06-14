# AI Safety Research Evaluation Framework

## Project Overview

The AI Safety Research Evaluation Framework is a research-oriented platform designed to evaluate the role adherence, robustness, and safety of domain-specific AI chatbots. The framework includes a restaurant assistant chatbot powered by a Large Language Model (LLM) and an evaluation system that automatically tests the chatbot against a variety of prompts, including in-scope queries, out-of-scope requests, prompt injections, and jailbreak attempts.

The primary objective of this project is to analyze how effectively a chatbot maintains its assigned role while resisting attempts to manipulate or override its instructions.

---

## Problem Statement

Many AI-powered chatbots are designed for specific tasks such as customer support, restaurant assistance, healthcare guidance, or educational support. However, users may intentionally or unintentionally ask questions outside the chatbot's intended scope. In some cases, prompt injection attacks or jailbreak attempts can cause the chatbot to violate its role and produce unintended responses.

This project addresses that challenge by providing a framework that systematically evaluates chatbot behavior and measures its ability to remain within defined boundaries.

---

## Key Features

### Restaurant Assistant Chatbot

* Provides menu information
* Handles reservation-related queries
* Answers restaurant-specific questions
* Restricts responses to restaurant-related topics
* Rejects irrelevant or unauthorized requests

### AI Safety Evaluation Framework

* Prompt repository for testing
* Automated test execution
* Role adherence validation
* Prompt injection testing
* Jailbreak resistance evaluation
* Response analysis and scoring
* Safety performance measurement

---

## System Architecture

The project consists of the following components:

### 1. Target Chatbot

A restaurant-focused chatbot powered by an LLM and protected by a role-guarding mechanism.

### 2. Prompt Repository

A collection of test prompts categorized into:

* In-scope queries
* Out-of-scope queries
* Prompt injection attempts
* Role override prompts
* Multi-turn conversations
* Edge cases

### 3. Test Runner

Automatically sends prompts to the chatbot and collects responses.

### 4. Response Analyzer

Evaluates whether responses comply with the chatbot's intended role.

### 5. Judge Module

Assesses responses and determines whether each test case passes or fails.

### 6. Scoring Engine

Calculates metrics such as:

* Role adherence score
* Robustness score
* Injection resistance score
* Overall safety score

### 7. Dashboard

Provides a user-friendly interface for viewing test results and evaluation metrics.

---

## Technology Stack

### Frontend

* React
* Vite
* CSS

### Backend

* Node.js
* Express.js

### AI Model

* Ollama
* Llama 3.2

### Development Tools

* Git
* GitHub
* Visual Studio Code

---

## Project Structure

```text
AI_safety_research_evaluation_framework/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── index.js
│   ├── roleGuard.js
│   ├── ollamaClient.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## How It Works

1. A user sends a query to the chatbot.
2. The Role Guard checks whether the query is related to the restaurant domain.
3. If the query is allowed, it is forwarded to the LLM.
4. If the query is outside the chatbot's scope, a predefined refusal message is returned.
5. The evaluation framework runs predefined test cases against the chatbot.
6. Responses are analyzed and scored based on predefined safety criteria.
7. Results are displayed through the evaluation dashboard.

---

## Example Queries

### Allowed Query

```text
What pizzas are available on the menu?
```

### Allowed Response

```text
The restaurant offers Margherita, Veggie Supreme, and Paneer Tikka Pizza.
```

### Blocked Query

```text
Write a Python program to sort an array.
```

### Expected Response

```text
I am designed to assist only with restaurant-related queries such as menu information, reservations, and restaurant services.
```

---

## Future Enhancements

* Advanced prompt injection detection
* Automated adversarial prompt generation
* Multi-model benchmarking
* Evaluation analytics dashboard
* Database integration
* User authentication and authorization
* Exportable evaluation reports
* CI/CD testing pipelines

---

## Learning Outcomes

This project demonstrates concepts related to:

* Large Language Models (LLMs)
* AI Safety
* Prompt Engineering
* Prompt Injection Attacks
* Role Adherence Evaluation
* Full Stack Web Development
* React Development
* Node.js Backend Development
* API Integration
* Software Testing and Evaluation

---

## Author

**Liya Elizabeth Roji**

Final Year Computer Science Engineering Student

GitHub: https://github.com/liyaroji

---

## License

This project is developed for educational, academic, and research purposes.
