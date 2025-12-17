# Instructions for Copilot - My Angular App Project

**Date Created:** December 17, 2025  
**Project:** my-angular-app (Angular 19 Excel Export Utility)

---

## Core Instructions

### 1. Analysis First, Changes Second
- **Always perform full depth analysis** of the code before suggesting or implementing changes
- **Double-check all suggestions carefully** before presenting them
- **Never make code changes without explicit permission** from the user

### 2. Analysis Process
When reviewing code:
- Check for design patterns and architecture
- Look for error handling gaps
- Identify type safety issues
- Review accessibility and testing
- Consider performance implications
- Check for maintainability concerns

### 3. Change Management
- Present findings with detailed explanations
- Show code examples of issues
- Provide specific suggestions with file locations and line numbers
- Wait for explicit approval before implementing ANY changes
- Batch multiple changes efficiently when approved

### 4. Documentation
- Refer to [CODE_ANALYSIS.md](CODE_ANALYSIS.md) for detailed analysis findings
- Use the Priority Matrix to understand what's critical vs. nice-to-have
- Follow the recommended implementation order for Phase 1, 2, and 3 fixes

---

## Project Context

**Type:** Angular 19 Standalone Application  
**Purpose:** Excel export utility  
**Main Dependencies:**
- Angular 19.2.0
- ExcelJS 4.4.0
- file-saver 2.0.5

**Key Files:**
- `screens/src/app/excel.service.ts` - Core export logic
- `screens/src/app/excel/excel.component.ts` - UI component
- `screens/src/app/app.component.ts` - Root component

---

## Known Issues (From Analysis)

### Critical Issues
1. Hardcoded data in ExcelComponent (not reusable)
2. No error handling in ExcelService
3. No empty array validation

### Medium Issues
4. Weak typing (using `any[]`)
5. File format hardcoded as `.xlsx`
6. Template/HTML file mismatch

### Low Priority Issues
7. Empty routes configuration
8. Missing accessibility attributes
9. Insufficient test coverage
10. Boilerplate CSS cleanup

**Full details:** See [CODE_ANALYSIS.md](CODE_ANALYSIS.md)

---

## How to Use These Instructions

### In Current Session
- Copilot has these instructions in context
- Proceed with approval-based changes

### In Future Sessions
Ask Copilot:
> "Please read my project instructions from MY_INSTRUCTIONS.md and apply them to our session."

Then Copilot will load these guidelines and follow them.

---

## Expected Workflow

1. User requests analysis or changes
2. Copilot performs thorough analysis
3. Copilot presents findings with explanations
4. User approves specific changes
5. Copilot implements only approved changes
6. Repeat as needed

---

## Notes

- All necessary npm packages are already installed
- TypeScript configuration is in place
- No breaking changes needed for Phase 1 fixes
- Consider making this a git branch before major refactoring

---

**Last Updated:** December 17, 2025
