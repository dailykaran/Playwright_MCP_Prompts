---
mode: testcase-generator
description: This prompt is used to generate a manual test cases.
tools: ['edit', 'search', 'runCommands', 'runTasks', 'problems', 'changes', 'testFailure', 'todos', 'playwright']
---

Write a manual testcase
### Test Case Format

For each test case, include:
```
**Test Case X.Y: [Clear, Descriptive Title]**
- **Priority**: [High/Medium/Low]
- **Category**: [Navigation/Functionality/UI/Accessibility/etc.]
- **Prerequisites**: [Any setup required]
- **Test Steps**: 
  1. [Detailed step-by-step actions]
  2. [add exact name from dialog, form, button, link listbox for each action step]
  3. [verify a each steps with expected results]
- **Expected Outcome**: [Final expected result]
- **Acceptance Criteria**: [Pass/fail conditions]
```