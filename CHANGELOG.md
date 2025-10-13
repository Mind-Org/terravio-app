# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## 📦 Version [8.0.0] – 2025-10-08

### 🚀 Highlights

- Introduced **SLD – Single Line Diagram**, a major new module for visualizing network dependencies.
- Integrated **interactive charts** (Bar & Pie) using **Google Charts** for network monitoring.
- Enhanced **cabling status visuals** with dynamic colors, line widths, and legends.
- Added **dependency-aware layouts** with improved navigation, loading indicators, and user interaction.

---

### ➕ Added

- **SLD – Single Line Diagram**

  - Initial release and ongoing development for **network-dependency visualization pages**.

  - **Feature Enhancements and Priorities:**

    1. Added background highlight for edges that have dependencies
    2. Added `map_url` field for SLD network data
    3. Implemented loading **spinner** for network segments
    4. Enabled redirect to a **new tab** when viewing Network Segment Dependencies
    5. Added **SLD Bar Charts** using **Google Charts** to monitor network dependencies
    6. Enhanced **table views** with additional columns similar to React Table Grid
    7. Implemented **Dependency Toggle** for showing/hiding networks
    8. Added **Loading Bar** indicator
    9. Updated **edge symbols** with dotted/dashed lines for edges containing dependencies
    10. Added **Legends** for edges and dependency states

  - **Hook Update:**

    - Modified `useMoveBack` hook to handle keyboard shortcuts (`Escape` and `Backspace`) when navigating back from **Fibre Duct**, **Chambers**, and **Blockages** pages.

  - **SLD Development using Actual Data:**

    - Created actual queries for `splice_closures` and `feeder_cables`.
    - Added **zoom and focus** on parent nodes with maximum sub-child nodes.
    - Added **search filter** for labels with zoom and animation transitions.

  - **Cabling Status and Color Enhancements:**

    - Implemented error handling using optional chaining (`?.`) for `olt_name` during import processes.
    - Centralized `getDisplayValue` logic into a helper function for retrieving coded values from ArcGIS metadata (`apiDomainMapMetaData.js`).
    - Defined color assignments and edge widths for **feeder cables** based on `cabling_status`:
      - Status `1, 4, 6, 8, 9, 10` → edge width **15** (bolded)
      - Status `5 (Complete)` → edge width **10**
    - Added **event trigger** for edges:
      - Clicking an edge opens detailed **Network Dependencies** in a new or shared tab (`SLDTrackerWindow`).
    - Improved **edge backgrounds** and **layout styling** for enhanced SLD visualization.

  - **Dashboard Enhancements:**

    - Developed **SLD View Dashboard** integrating **Google Bar Charts** and **Pie Charts**.
    - Enhanced visualization and performance of SLD views.

  - **Build Change Request Integration:**

    - Integrated the **Build Change Request** endpoint:  
      [`FeatureServer/0`](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VM_Build_Managment_V2/FeatureServer/0) ✅
      - Includes support for child layers with attachments:  
        [`FeatureServer/1`](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VM_Build_Managment_V2/FeatureServer/1)
      - Layout modeled after **Fibre Duct Tracker**:  
        `http://localhost:5173/fibre_ducts/144-PIA024-ID1`

  - **Network Building and Legends:**
    - Utilized **vis-network** to construct and visualize network relationships.
    - Added **legends** based on:
      - `cabling_status` for **feeder_cables**
      - `reel_ends` for **splice_closures**
    - Example Endpoints:
      - **Edge (Feeder Cable):** `VMK_DES_OLT209_Feeder_Cable`
      - **Node (Splice Closure):** `VMK_DES_OLT209_Splice_Closure`

## 📦 Version [7.2.0] – 2025-09-18

### ➕ Added

- **Civil Form – Special License Stipulations**

  - Added two dropdowns: `Standard working hours` and `Out of hours`.
  - Added new VM mapping in `data-vm-mapping.js`: `vmk_spec_license_stip`.

- **Branding**
  - Added Linear container for `MainNav` and `Main` styled for layout.

### 🧩 Changed

- **Date Validations**

  - Removed restriction on selecting past dates for:
    - `license_validate_to`
    - `scheduled_finish_date`
    - `eir_whereabouts_to`
    - `work_particulars_finish`
  - Removed validation preventing same start and end dates in `notBeforeStartDate`.
  - Updated `dateValidations` to include `inLicenseRange` for works particular dates within license validity.
  - Introduced new helper `formatCapStr` to format field names for display (capitalize first letter, replace underscores with spaces).

- **Works Particulars**

  - Works cannot be assigned if `work_particulars_start` or `work_particulars_finish` is not populated.
  - Wayleave checks:
    - If `wayleave_required === 1` and `wayleave_status` not in `[3,5]`, show modal: `Please Check Wayleave Status`.
  - Errors displayed as a bulleted list using updated `ConfirmNotify.jsx`.
  - Work particular dates must now be within license validity period.

- **Supervision Dates**

  - Renamed:
    - `ESB Supervision Requested` → `ESB confirmed supervision date`
    - `GNI Supervision Requested` → `GNI confirmed supervision date`

- **Login Form**

  - Added shadow, border, and box-shadow to improve visual hierarchy and styling.

- **HMR / Fast Refresh Fix**
  - Renamed function `getCostTrackerTableColumns` → `CostTrackerTableColumns` to resolve Fast Refresh issues in `CostTrackerTableColumns.jsx`.

### 🐞Fixed

- Minor bugs related to date validation and works assignment logic were resolved.

## 📦 Version [7.1.2] – 2025-09-03

### 🧩 Changed

- **Progressbar Improvements**

  - Reduce animation load, this will only show on the intial load of the Civil Page.
  - Added a completion check once fully loaded.
  - Persisted `hasAnimated` across mounts using a ref keyed by `jobPackId` (instead of local state) so React doesn’t reset it when pagination unmounts the row.
  - Added support for `status 5 (Existing(Built))` so the Progress Bar and Feature Services can also display existing statuses.
    ```js
    // Add status filter if required by the feature type
    if (ENDPOINT_FEATURE_TYPE_CONFIG[featureType].requiresStatusFilter) {
      whereClause += ` AND status IN (2,5)`; // 2=Proposed and 5=Existing(Built)
    }
    ```

- **React Query**

  - Removed retry behavior for:
    - `useFibreDuct_CivilStatus`
    - `useChamber_CivilStatus`
    - `useBlockage_CivilStatus`

- **Survey Forms - Cost Tracker**

  - Create Additional Loader : CostTrackerTableSkeletonLoaderForSurveyForm for the CostTracker below the SurveyForms.

- **Reports Style**

  - Adjusted the max-width display of ReportsContainer from 150rem into 100% to view the Reports in full-width view.

- **Cost Tracker Report Navigation**

  - Clicking a `job_pack_id` in the Cost Tracker Report now opens it in a new tab. Returning via the back button restores the Civils page with the filtered `job_pack_id` result.
  - Applied to `FibreDuctTracker`, `ChambersTracker`, and `BlockagesTracker`.
  - Updated the `useMoveBack` hook with a condition that handles new tabs so users can return to the filtered `job_pack_id` or back to the Civils list.

- **Layouts/Pages**

  - Updated the nav icon for Dashboard (replacing the home icon into dashboard).
  - Updated the nav icon for Civil Works (replacing the fileinfo into outline engineering).
  - Cleanup of unnecessary files

- **Development View Enhancements**

  - Added **Duplicate** and **Delete** actions for quicker access.
  - Implemented an **environment checker** to ensure correct development environment usage.

- **Form Improvements**

  - Applied **minimum date attributes** to all date fields to prevent users from selecting past dates.
  - Introduced a new `dateValidations` utility function in `vmk_web_app Civil Form` (Civils Page) to handle date range checks (`notAfterEndDate` and `notBeforeStartDate`) for:
    - `license_validate_from` / `license_validate_to`
    - `scheduled_start_date` / `scheduled_finish_date`
    - `eir_whereabouts_from` / `eir_whereabouts_to`
    - `work_particulars_start` / `work_particulars_finish`

- **ArcGIS Authentication**
  - Updated `arcgisAuth` file to handle **token expiration** (`expires_in = 1800 seconds`).
  - Implemented automatic redirection to the login page when the token expires or when the user has been inactive for **15 minutes**.

### 🐞Fixed

- **Route Analysis – Invalid LatLng Objects**

  - Fixed error triggered by malformed latitude/longitude data when searching certain `job_pack_id` values (e.g., `001-PIA009-ID1`).
  - Error: `Invalid LatLng object: (0, undefined)` occurred when Leaflet attempted to process incomplete coordinate pairs.
  - **Solution:** Added validation for latitude/longitude values before passing them to Leaflet’s `L.latLng`. Invalid or missing entries are now sanitized or skipped to prevent errors in `OpenMapView.jsx` and `MapView.jsx`.

- **Civil Page – Supervisor Filtering**
  - **Issue:** `parentGlobalIds` exceeded URL length limits in GET requests, causing server errors.
  - **Fix:**
    - Refactored URL creation logic into `createUrlForGlobalIds`.
    - Updated data fetching to use `fetchDataForGlobalIds`.
    - Switched from **GET** to **POST** to move large `globalIds` payloads into the request body, avoiding URL length limitations.

## 📦 Version [7.1.1] – 2025-08-15

### 🐞Fixed

- Progress Bar Display – Resolved an issue where the progress bar was not showing for the Feature Layer. The problem occurred because the Service Layer URL name was not registered in index.js. A temporary fix was applied by creating OLT_URL_MAPPINGS.
- Civils Work Page Loading – Fixed an issue where the Civils Work page would not display due to globalIds being passed via a GET request. The enhancement introduces a new fetchData function and a createUrlRequest method specifically for joining globalIds.

## 📦 Version [7.1.0] – 2025-07-24

### ➕ Added

- Added new uplift mapping to data-vm-mapping for the Cost Tracker dropdown list.
- Added Footer for Copyright and Versioning

### 🧩 Changed

- Cost Tracker: Updated the uplift column to use a dropdown list.
- Cost Tracker: Fields contractor_value and afp_value are now editable when sor_code === "Addit".
- Enhanced the Civil Schedule Gantt chart with border-shadow styling.
- Improved the dashboard counter table with border-shadow for better visual hierarchy.
- Refined the Login Page layout for better mobile responsiveness.
- Enhanced the Sidebar mobile view with a visible logo.
- The company logo is now clickable and redirects to the main app.

---

### 🐞Fixed

- Resolved the right-to-left text input issue in the comment section.

## 📦 Version [7.0.0] – 2025-07-21

### Added

- **Added new Open Map Page for Route Analysis**

  - Locate positions via geolocation.
  - Search using job_pack_id and add markers on the map.
  - Display route instructions.
  - Markers now include a counter based on the destination.
  - Show total distance and duration.
  - Display distance between the starting point and each destination.

---

### 🧩 Changed

    - Enhanced Civil Schedule Report styling.
    - Improved layout and alignment in various sections.

## Version [6.0.0] – 2025-07-11

### Added

- **Survey Form UI Overhaul**

  - Revamped the tables across all features (`fibre_ducts`, `chambers`, and `blockages`) for a more user-friendly interface.
  - Updated the `CivilStyle` for `child-survey-form-info`.
  - Restructured all Survey Form features to use `CardStackContent` for improved readability and UX.

- **Improved Navigation in Cost Tracker**

  - Clicking a `job_pack_id` in the **Cost Tracker** now opens the related Survey Form in a new tab instead of redirecting on the same page.

- **Updated Attachments View**

  - Switched from a list-based layout with labels to a modern **Gallery View**.
  - Labels are now hidden for a cleaner display.
  - Introduced `SpinnerMini` loader for a smoother loading experience.

- **Seamless Session Recovery**

  - On ArcGIS token expiry, the last visited URL is now saved. After automatic logout, users will be redirected back to the page they last visited upon re-authentication.

- **Flexible Domain Mapping Support**
  - Introduced a reusable `domainMapping` function in `apiDomainMapMetaData.js` for handling `domainLayer` with `codedValues`.
  - **Modules now using domainMapping:**
    - License Reports
    - Civil Schedule Gantt Charts

---

### Changed

- Added `useAutoExpanderBasedOnQuery` hook

  - Automatically expands the relevant Survey Form based on query parameters passed from an `EditableCell`.

- Refined navigation between modules:
  - **From Cost Tracker:** Clicking `Job Pack ID` opens the related Survey Form in a new tab.
  - **From Survey Form View:** Displays linked Cost Tracker items for context and traceability.

---

### Fixed

- **Fibre Duct SOR Issue:**

  - Corrected an issue where `grass_verge_sor` was incorrectly mapped to `sub_child.trench_type`. Now correctly references `sub_child.grass_verge_sor`.

- **Data Cleanup:**
  - Removed redundant or unnecessary fields previously displayed in `fibre_ducts`, `chambers`, and `blockages`.

## [5.0.1] - 2025-05-26

### Changed

- Update Exported CSV : Add supervisor and address column
- Add Category (data_details) field on the csv
- Make Category (data_details) field sticky column same as Job_Pack_ID
- restructure the columns for cost_tracker

### Fixed

- show the actual value of commercial_status into label not coded value number
- Fix the costTrackerUtils for the sor_code and sor_description, to handle and remove the surrounding quotes.

## [5.0.0] - 2025-06-18

### Added

- Integrated Web Map using ArcGIS Map SDK API

  - Location: /map page
  - Features:
    - Embed arcgis-embedded-map
    - Enable zoom-in/zoom-out navigation
    - Allow users to search by location ID
    - Return to default location
    - View map information, bookmarks, and legends

- Added new hook useArcgisToken
  - Ensures the user’s logged-in token is registered with the ArcGIS JS API
  - Enables use of IdentityManager for embedding maps
  - Prevents re-signing up if the user is already logged in with their ArcGIS account

### Changed

- Updated Page Not Found UI
- Moved all createUrl and fetchData functions to helpers.js
- Added --color-grey-no-status CSS variable for the Civils left bar and progress bar

## [4.0.0] - 2025-06-12

### Release Highlights

- Cost Tracker Dashboard

  - Displays Contractor Total, AFP Total, and Commercial Status Table (including contractor_value, afp_value, and grand total)
  - Applied to Contractor Table

- Cost Tracker Table Enhancements
  - Column pinning for Job_Pack_ID (sticks while scrolling)
  - Column resizing

### Changed

- Updated web app form with new fields:
  - eir_whereabouts_from
  - eir_whereabouts_to
  - tmp_contractor
  - works_particulars_start
  - work_particulars_finish
- Changed Civils note to Civils summary
- Removed dummy Notification bell from header
- Adjusted Cost Tracker column width to accommodate column resizer

## [3.3.1] - 2025-06-10

### Release Highlights

- Improved Gantt Chart display
- Added Job_Pack_Status filter for Cost Tracker

### Changed

- Added 12 new users with passwords to company_user.json for Cost Tracker login
- Updated Civils crew data in data-vm-mapping
- Added 3 more Civils crew entries
- Included tasks with job_pack_id_status of 9 (Complete), 5 (Works Scheduled), or 7 (WIP)
- Changed License Report expiration date from 14 days to 10 working days

## [3.2.0] - 2025-05-29

### Release Highlights

- Added dummy data for Cost Tracker reports
- Developed Commercial Status and Contractor Table reports for Cost Tracker Dashboard
  - Table displays for Commercial Status and Contractor, showing contractor_value and afp_value
- Added Civil Status column to Gantt Chart
- New formula for contractor_rate_old and contractor_rate_new
- Computation for afp_value and contractor_value with Traffic Management and adHOC exceptions
- Added new options for work type: Traffic Management and adHOC
- Added input fields for afp_value, contractor_value, and comments in the Add Cost Tracker form
- Added Contractors filter for Civil Works

### Changed

- Filtered Civils Schedule Gantt Chart to exclude Complete (9) and Cancelled (17) job_pack_id_status
- Updated getRate with rateType (AFP and Contractor) and additional conditions
- Added SOR Description next to the SOR column in Cost Tracker
- Updated Civil Schedule Table under Jobs to exclude Complete (9) and Cancelled (17) job_pack_id_status
- Added additional redirection for ParentToChildOLTs
- Added color status based on Job Pack ID Status for Gantt Chart
- Adjusted Gantt Chart styles

### Fixed

- License Report Export to CSV and PDF
- Gantt Chart Duration value display not same with the bar
- Cost Tracker - Show up the value of the License Status

## [3.0.0] - 2025-05-22

### Release Highlights

- Gantt Chart
- Cost Tracker
- Civil Schedule
