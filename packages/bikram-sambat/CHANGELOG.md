# @nakarmi23/bikram-sambat

## 1.5.1

### Patch Changes

- 6c3fae4: Fix `fromAD` returning the previous day after historical time zone changes, including in Kathmandu during BS 1976.

## 1.5.0

### Minor Changes

- f026df7: Accept `dayjs.Dayjs` instances in `fromAD`, `isSame`, `isBefore`, `isAfter` and `isBetween`, alongside the existing `Date`, `string` and `BikramSambat` inputs.

### Patch Changes

- 54699ff: Reject invalid inputs in `isSame`, `isBefore` and `isAfter` for month and year comparisons, matching the existing day comparison behaviour.

## 1.4.9

### Patch Changes

- 82e98d7: Fix incorrect month day counts for BS year 2083

## 1.4.8

### Patch Changes

- 82d86a1: Updated days count for each month in 2082

## 1.4.7

### Patch Changes

- 0aee4b9: Fix month 11 and 12 day allocation

## 1.4.6

### Patch Changes

- 1c050f1: Add missing year data 2053, 2054

## 1.4.5

### Patch Changes

- 82abce2: update github workflows

## 1.4.4

### Patch Changes

- 1180323: Fix lock file mismatch issue
- 8e43619: Update lock file

## 1.4.3

### Patch Changes

- eadc84a: Make constructor public

## 1.4.2

### Patch Changes

- acec6cf: Description and homepage link update

## 1.4.1

### Patch Changes

- 4419648: Update Readme

## 1.4.0

### Minor Changes

- f463079: Handle add and substract methods with custom logic for better control

## 1.3.2

### Patch Changes

- c3766c9: Fix documentation typo

## 1.3.1

### Patch Changes

- 8e3ef01: Fix issue with isSame, isBefore, isAfter comparison methods when the BS month spans 2 AD months

## 1.3.0

### Minor Changes

- 9e20ff0: Added Getters and Setter like get, set, day, date, month, and year.
- a0703a3: Added inBetween method to bikram-sambat

## 1.2.4

### Patch Changes

- 5dc44fd: Add type declaration to package.json exports field

## 1.2.3

### Patch Changes

- a70a2c6: Improve documentation

## 1.2.2

### Patch Changes

- f158d86: Updated the README doc to inform the user about CommonJS require fix.

## 1.2.1

### Patch Changes

- e191aea: Fixed major package issue with common js and esm files and remove support for browser

## 1.2.0

### Minor Changes

- 3d496f9: Implemention for isSame, isBefore and isAfter comparison added.

## 1.1.0

### Minor Changes

- Added methods for date manipulation, like sub, add, startOf and endOf. Also implemented unit testing.
