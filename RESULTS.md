# Assignment 1 - completed work and remaining steps

Student: Saifeldin Darwish  
Student ID: 16001569  
Student email: saifeldin.darwish@student.giu-berlin.de  
Tutorial: 3  
GitHub: SaifHassann  
Repository: https://github.com/SaifHassann/ebd-assignment-1  
Visibility: private

## Run the solution

From this folder:

```sh
node assignment/solution.js
```

Expected and verified output:

```text
Saifeldin Darwish
16001569
80007845
By Alexandria, the Ash Phoenix falls!
```

The generated challenge is in `assignment/question.md`. The GitHub owner seeds the challenge: for SaifHassann, the multiplier is 5 and the warcry is shown above. The class selected was Warrior. The solution uses variables, multiplication, and four console.log calls.

## Work completed

1. Verified Git 2.47.0 and Node.js 24.22.0. VS Code is already present in Downloads.
2. Set the student name and email in this repository's Git configuration. Existing global Git settings were preserved.
3. Created the private repository using GitHub's template-generation operation from `ng-giu/ebd-w26-assignment1`, not a fork, and cloned that new repository.
4. Ran `node init.js`; every environment check passed.
5. Ran `node hi.js` from the root and observed the expected missing-module error, then corrected the path with `node step1/hi.js`.
6. Ran `node okay.js` from `step2`, creating `assignment/generate.js`.
7. Ran `node generate.js` from `assignment` with the student name, ID, and Warrior selection.
8. Committed and pushed `assignment/question.md` separately: `ae4016e`.
9. Wrote and ran `assignment/solution.js`. Checked exactly four lines, including the computed power and exact warcry punctuation.
10. Committed and pushed the solution from the terminal: `7ba8386` (`Add solution`).
11. Saved the generated step scripts, command outputs, and the supplied assignment PDF.

## Workflow differences and remaining actions

- VS Code native automation timed out. The clone and question commit used the terminal, rather than the specifically requested VS Code Source Control buttons. The VS Code UI exercise therefore remains to be demonstrated manually; it is not claimed as completed.
- The local Git identity is repository-specific rather than global.
- **The course form has NOT been submitted.** On 31 October 2026, the student asked to wait until instructor access is arranged.
- A private GitHub URL is shareable as an address, but does not grant access. The instructor/TA's GitHub username is still needed to invite them. No collaborator invitations have been sent.

## Submission details, ready when access is arranged

Form: https://forms.gle/1f44aaXxVKVtTfgZ8  
Form title verified: **EBD W2026 - Assignment 1 Submission**

| Form field | Prepared answer |
| --- | --- |
| Email | saifeldin.darwish@student.giu-berlin.de |
| Student Name | Saifeldin Darwish |
| Student ID | 16001569 |
| Tutorial Number | 3 |
| GitHub Repository Link | https://github.com/SaifHassann/ebd-assignment-1 |

The form was inspected only; no answers were entered or submitted.

## Files

- `assignment/question.md`: unmodified output of the official generator.
- `assignment/solution.js`: the answer.
- `evidence/setup-and-generation.txt`: real setup and generation output, including the intentional path error.
- `evidence/solution-output.txt`: real output from the solution.
- `step1/hi.js`, `step2/okay.js`, `assignment/generate.js`: scripts produced by the required steps.
- `reference/Assignment 1.pdf`: the PDF supplied in the EBD folder.
- `assignment-01.pdf`, `README.md`, `init.js`, `lib/`: files supplied by the official template.
