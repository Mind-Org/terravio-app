# GeoProject Systems

## Overview

- **Version:** 1.0.0
- **Description:** We build spatially-enabled project management systems that help engineering and utility teams plan, monitor, and deliver infrastructure efficiently

GeoProject Systems provides custom GIS, project management, and web application solutions for infrastructure, telecom, and engineering companies in Ireland.

We specialize in integrating spatial data, field operations, and reporting tools into unified digital platforms that streamline project delivery.

- **App URL:** [VM Web App]([https://geoproject-system.com/](http://192.168.1.150:3052/))

## Features

1.  **User Authentication**
    ArcGIS OAuth-based authentication allows ArcGIS Online users to Log-in. [OAuth Item](https://ipone.maps.arcgis.com/home/item.html?id=5e5b293c89a64d7eb45d3c2cad43c511)

2.  **Dashboard**

    - Visualizes civil pack progress using Power BI.
    - Shows the total job pack count across all civil statuses.
    - Displays the count of job packs per civil status.
    - Allows users to click on a status counter to filter directly to the corresponding Civils Status Page.

3.  **Civil Works Page**

    - View civils as cards (`VMK_Civils_Status_Boundary`).
    - Civil Cards contains the following :

      - **Core Fields**

        - `olt_name`
        - `mrl_license_no`
        - `pon_name`
        - `job_pack_id`
        - `civils_status` (with display mapping)
        - `map_url` (link to ArcGIS map)
        - `assign` (assignment status: Not Assigned / Assigned / Job Pack Sent)

      - **Child Data Layer (`vmk_web_app_hid_layer`)**

        - `civils_crew`
        - `supervisor`
        - `scheduled_start_date`
        - `scheduled_finish_date`
        - `license_validate_to`
        - `tm_assist_required`
        - `wayleave_required`
        - `wayleave_status`
        - `tlso_required`
        - `esb_sup_required`
        - `gni_sup_required`
        - `woks_particulars_start`
        - `work_particulars_finish`

      - **Attachments**

        - `attachmentInfos` (general civil attachments)

      - **Quality Check (QC)**

        - `contractor`
        - `crew_lead`
        - `ent_supervisor_name`
        - `qc_auditor_name`
        - `date_qc_review`
        - `work_status`
        - `work_type`
        - `qc_attachments`

      - **Work Supervisor Sign-off**
        - `Creator` (completed by)
        - `date_of_works`
        - `comments`
        - `sign_off_attachments`

    - Available Actions & Settings
      - **Assign / Toggle Assignment** – cycle between Not Assigned → Assigned → Job Pack Sent (with validation).
      - **Edit Civil** – open edit form modal populated from `VMK_Civils_Status_Boundary` and `vmk_web_app`.
      - **Open Map** – redirect to related ArcGIS Online (AGOL) map.
      - **Navigate to Related Data**
        - Fibre Ducts (`/fibre_ducts/:job_pack_id`)
        - Chambers (`/chambers/:job_pack_id`)
        - Blockages (`/blockages/:job_pack_id`)
      - **Attachments** – view via gallery lightbox.
      - **Expand Sections** – accordion for Quality Check and Work Supervisor Sign-off.
      - **Status Summary** – with tooltips for better clarity.
      - **Developer Mode Only**
        - Duplicate Civil – clone a civil card with a new `job_pack_id`.
        - Delete Civil – permanently remove a civil card (with confirmation).

4.  **License Report Page**

    The License Report Page provides a dashboard and tabular view for managing license expirations and statuses.

    - **Dashboard**

      - Power BI dashboard integration for overall license tracking.
      - Separate **Expiration Reports Tab** showing licenses due to expire within the defined window (default: 14 days).

    - **Sorting & Pagination**

      - Columns sortable (default: expiration date ascending).
      - Pagination is handled manually using `PAGE_SIZE_REPORTS`.

    - **Data Export**

      - Export current results or full expiration list:
        - **CSV** via `react-csv`.
        - **PDF** via `jsPDF` + `autoTable`.
      - Export filenames are dynamically generated with date/time.

    - **Columns**

      - License Number
      - Job Pack ID (clickable, deep-links to Civils tracker if available)
      - License Status (mapped via `domainMappings`)
      - Expiration Date (sortable, formatted date)
      - Notes

    - **License Status Update**

      - A redirect button links to **VMK-Civils-MRL-Updates** for managing license statuses.

    - **Loading & Empty States**

      - `LicenseReportSkeletonLoader` while fetching data.
      - `Empty` component when no licenses are found.

    - **Permissions**
      - All users can view and export reports.
      - Updating license statuses requires redirection to VMK-Civils-MRL-Updates (permissions handled there).

5.  **Civils Schedule Page (SVAR Gantt Chart)**

    The Civils Schedule Page provides a combined **summary table**, **filter/search tools**, and an interactive **Gantt chart** to manage crew assignments and scheduled works.

    - **Crew Summary Table**

      - Displays total jobs per crew, including an automatically calculated "Unassigned" category.
      - Sortable columns: Crew, Jobs.
      - Total row showing the sum of all jobs.
      - Handles empty and loading states with skeleton loaders.

    - **Filtering & Search**

      - Filter by Civils Crew (dropdown with job counts).
      - Filter by OLT Name.
      - Search by Job Pack ID (text input).
      - Clear all filters with a single action.
      - Filters update the table and Gantt chart in real time.

    - **Gantt Chart**

      - Interactive **SVAR Gantt** view built with `wx-react-gantt`.
      - Shows job pack timelines and crew assignments.
      - Drag-and-drop tasks to adjust start and finish dates.
      - Inline edit with validation (e.g., prevents end date before start date).
      - Updates persist via `useUpdateCivilSchedule` hook and API integration.
      - Parent (summary) tasks auto-adjust to reflect child task ranges.
      - Color/status mapping applied to both table cells and bars.

    - **Additional Features**
      - Zoom controls and editor pop-ups for detailed task editing.
      - Debounced updates to minimize API calls.
      - Toast notifications for success/failure during updates.
      - Styled consistently with other report pages (lightweight containers, table operations panel).

6.  **Cost Tracker Page**

    The Cost Tracker Page provides a **restricted-access dashboard** and detailed reports for tracking commercial status, contractor values, and SOR-based calculations.

    - **Access Control**

      - Only admin and developer roles can access this page.

    - **Dashboard**

      - Displays key metrics such as **Contractor Total** and **AFP Total**.
      - Real-time loading and error handling.
      - Graphical breakdowns using `CostTrackerReport` grouped by commercial status or contractor.
      - Summarized data calculated automatically using SOR codes.

    - **Reports Table**

      - Interactive table for all cost tracker entries.
      - Sortable and filterable by:
        - OLT Name
        - Civils Crew
        - Commercial Status
        - Job Pack Status
        - Job Pack ID
        - License Number
      - Pagination with dynamic page sizing.
      - Editable inline fields with debounced API updates.
      - Numeric fields (contractor_value, afp_value, quantity) auto-validate and save.

    - **Filtering & Search**

      - Multiple filters with counts for each option.
      - Clear all filters with a single button.
      - Search by Job Pack ID or License Number.
      - Filters affect both table and dashboard metrics dynamically.

    - **Add / Export**

      - Add new cost tracker entries via a modal (`AddCostTracker`).
      - Export table as CSV for reporting.
      - Dynamic CSV headers with enriched and formatted data.

    - **Data Enrichment & Calculation**

      - Combines raw cost tracker data with rate card values.
      - Calculates **contractor_value** and **AFP value** for each entry.
      - Aggregates totals for dashboard display.
      - Handles loading states for both main data and rate card references.

7.  **Web Map Integration (ArcGIS SDK) Page**

    The Web Map Integration Page embeds an **ArcGIS map** into the application, providing interactive GIS functionality.

    - **Access & Initialization**

      - Uses ArcGIS web components for map rendering and controls.
      - Registers ArcGIS token via `useArcgisToken` to access secure resources.
      - Fetches available web maps using `useMapData`.
      - Displays loading or error messages when necessary.

    - **Map Features**

      - **Zoom Controls** – Pan and zoom the map.
      - **Search** – Find locations or features on the map.
      - **Bookmarks** – Navigate to saved map extents.
      - **Legends** – View map layer symbology.
      - **Home Button** – Reset map to default extent.
      - **Share Options** – Enable sharing of map views.
      - **Scale Bar** – Display map scale.

    - **User Interaction**

      - Automatically selects the first available web map as default.
      - Supports switching between multiple web maps if available (can be extended via `selectedMapId` state).

8.  **Route Analysis using Leaflet and OpenRouteService**

    - **Geolocation**: Automatically detect and use the user's current location as the starting point.
    - **Waypoint Search**: Search by `job_pack_id` to add destinations on the map.
    - **Markers with Counters**: Each destination marker includes a numeric counter to indicate its sequence.
    - **Route Instructions**: Display detailed step-by-step instructions for the calculated route.
    - **Distance & Duration**:
    - Show total travel distance and duration for the complete route.
    - Show segment distance and duration between the starting point and each destination.
    - **Interactive Map**:
    - Drag-and-drop waypoints to update the route dynamically.
    - Map automatically adjusts bounds to fit all valid waypoints.

    #### Implementation Highlights

    - Built with **React**, using modular components for map, sidebar, search, and route display.
    - Custom **Leaflet markers** with color coding and optional sequence numbers.
    - Utilities for converting raw distances and durations into readable formats (`distanceInKM`, `durationInMin`).
    - Error handling for invalid coordinates and API errors.

9.  **SLD Page (Single Line Diagram)**

    The **SLD (Single Line Diagram)** module introduces an interactive network visualization feature focused on **network dependencies**, **build change requests**, and **real-time cabling status** tracking. This is a major addition in version **8.0.0**.

    #### Overview

    - Visualizes relationships between network components such as **Feeder Cables** and **Splice Closures**.
    - Provides dependency mapping with interactive edges, charts, and detailed dashboards.
    - Built using **vis-network**, **Google Charts**, and integrated with ArcGIS service endpoints.

    #### Key Features

    - **Dependency Visualization**

      - Highlights edges that have dependencies.
      - Dotted or dashed lines represent edges containing dependent relationships.
      - Adds background color and legends for quick dependency identification.
      - Supports toggling visibility of dependency networks (Show/Hide).

    - **Interactive UI Enhancements**

      - Spinner and loading bar for network segment loading states.
      - Opens **Network Segment Dependency Details** in a new browser tab when selected.
      - Implements keyboard shortcuts (`Escape` and `Backspace`) via the updated `useMoveBack` hook to return to previous pages (Fibre Ducts, Chambers, Blockages).

    - **Network Data & Actual Integration**

      - Fetches live network data from ArcGIS endpoints for:
        - `splice_closures`
        - `feeder_cables`
      - Auto-zooms and focuses on parent nodes with the highest number of sub-children.
      - Search filter for node labels with zoom and animated navigation.

    - **Cabling Status & Color Logic**

      - Assigns cable colors and widths dynamically based on `cabling_status`:
        - Status **1, 4, 6, 8, 9, 10** → bold edge width **15**
        - Status **5 (Complete)** → edge width **10**
      - Adds event triggers for edge clicks to open **Network Dependency Details** in a new or shared tab (`SLDTrackerWindow`).
      - Includes error handling using optional chaining (`?.`) for missing data fields (e.g., `olt_name`).
      - Centralized `getDisplayValue` helper for mapping coded values from ArcGIS metadata (`apiDomainMapMetaData.js`).

    - **Dashboard & Charts**

      - Integrated **Google Bar Charts** and **Pie Charts** for visual monitoring of network dependencies.
      - Displays overall build progress and dependency health metrics.
      - Enhanced SLD Views with optimized layout and performance.

    - **Build Change Request Integration**

      - Reads Build Change Request data from:
        [`FeatureServer/0`](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VM_Build_Managment_V2/FeatureServer/0)
      - Includes support for child layers with attachments:
        [`FeatureServer/1`](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VM_Build_Managment_V2/FeatureServer/1)
      - Layout modeled after **Fibre Duct Tracker**:  
        `http://localhost:5173/fibre_ducts/144-PIA024-ID1`

    - **Network Building & Legends**
      - Constructed using **vis-network** for real-time graph rendering.
      - Legends are automatically generated for:
        - `cabling_status` (Feeder Cables)
        - `reel_ends` (Splice Closures)
      - Example Endpoints:
        - **Edge (Feeder Cable):**  
          `VMK_DES_OLT209_Feeder_Cable`  
          [https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_DES_OLT209_Feeder%20Cable/FeatureServer](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_DES_OLT209_Feeder%20Cable/FeatureServer)
        - **Node (Splice Closures):**  
          `VMK_DES_OLT209_Splice_Closures`  
          [https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_DES_OLT209_Splice%20Closures/FeatureServer](https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_DES_OLT209_Splice%20Closures/FeatureServer)

    #### Development Status

    - The SLD feature is in **active development**, with ongoing enhancements for dashboard analytics, dependency mapping, and visual improvements.

10. **User Account Page**

    The User Account Page allows a logged-in user to view their **ArcGIS account information** in a structured profile card.

    - **Access & Loading**

    - Automatically fetches user information from ArcGIS on page load.
    - Displays a **spinner** while loading user data.
    - Handles navigation if user data cannot be retrieved.

    - **Profile Overview**

    - Shows **avatar**, full name, and username prominently.
    - Clean card layout with shadow and rounded corners for emphasis.

    - **Displayed Information**

    - **Username** – ArcGIS username.
    - **Full Name** – User’s complete name.
    - **Email** – Associated email address.
    - **Organization** – ArcGIS organization ID.
    - **Role** – User role, if available.
    - **Member Since** – Account creation date, formatted as a readable date.

11. **Features**

    - **Filtering & Sorting**

      - **Clear Filters**

        - Reset all applied filters (civils status, OLT name, contractors, supervisors, sort, search, pagination).

      - **Filter Options**

        - By **Civils Status** (dynamic count per status, plus "All Statuses").
        - By **OLT Names** (alphabetically sorted, with counts).
        - By **Contractors** (civils crew, with counts).
        - By **Supervisors** (with counts).

      - **Sort Options**

        - Configurable from `CivilFilterOptions` (`sortOptions`).
        - Example: sort by creation date (latest → oldest), alphabetical, etc.

      - **Search**

        - Search by `job_pack_id` (Job Pack ID).

      - **Pagination**
        - Paginate through results (controlled by `page` search param).

    - **Feature-Specific Views**

      The application provides dedicated trackers for child civil features such as **Fibre Ducts**, **Chambers**, and **Blockages**.
      Each tracker supports drill-down views, status visualization, attachments, and related cost-tracking integration.

      - **Tracked Features**

        - Fibre Ducts
        - Chambers
        - Blockages

      - **Drill-down & Survey Forms**

        - Expandable rows show **Survey Form details** (if available).
        - Auto-expansion logic based on query parameters (deep linking support).
        - Sub-child features displayed in collapsible card stacks.

      - **Survey Form Visualization**

        - Key fields mapped with descriptive labels.
        - Civil status displayed with **color-coded indicators**.
        - Organized table view with columns such as `duct_id`, `civil_status`, `owner`, `surface`, etc.
        - Rows sorted by **creation date (latest first)**.

      - **Cost Tracker Integration**

        - For each survey form, the related **Cost Tracker items** can be viewed (when the user is logged in and has Cost-Tracker credentials).
        - Integration is done at the **sub-child survey form level** using a formatted `GlobalID`.

      - **Attachments**

        - Each survey form supports an **attachments section**.
        - Attachments open in a gallery/lightbox view.
        - Empty state shown when no attachments exist.

      - **Page Context**

        - Tracker views are tied to a specific **Job Pack ID** and **OLT Name**.
        - Navigation support:

          - Back to Civils list.
          - Back to specific Civils ID (when opened in a new tab).

      - **Editing**

        - Rows include **edit controls** (via modal forms like `CreateCivilFibreDuctForm`).
        - Only authorized users can update Fibre Duct or Survey form details.

      - **Dark Mode**
        - Can able to Toggle the Dark Mode and Light mode in the Header

## Reports

- Summarized data for Civil works Activities.

## Settings

- Pagination, limits and configuration options.

## Future Enhancements

- User profile editing (avatar, name, password)
- Configurable constants
- Sign-up for cost-tracker access
- DomainMap Updating to avoid manual mapping
- Cost Tracker Audit Logs

## Technology Stack

- **Frontend:** React, Vite
- **State Management:** React Router, React Query, Context API
- **Styling:** Styled Components, Tailwind CSS
- **Forms:** React Hook Form
- **Data Tables:** Tanstack Table (React Query)
- **Visualization:** Recharts, SVAR Gantt, React-Leaflet
- **Notifications:** React Hot Toast
- **Date Handling:** date-fns, moment.js
- **Backend:** ArcGIS API, ExpressJS, Node

## Prerequisites

- Node.js v18.16.0
- Node updated v20.19.4 - to avoid error on console

## Installation

### Install Dependencies

```sh
npm install
```

### Run Development Server

```sh
npm run dev
```

### Production Build

```sh
npm run build:production
```

## 3rd-Party Libraries & Installation

### Styled Components

```sh
npm i styled-components
```

### React Router (v6.4+)

```sh
npm i react-router-dom@6
```

### React Query

```sh
npm i @tanstack/react-query@latest @tanstack/react-query-devtools@latest
```

### Supabase

```sh
npm install --save @supabase/supabase-js
```

### Charts

```sh
npm i recharts@2
```

### Maps

```sh
npm install @arcgis/core @arcgis/map-components
npm install  @esri/calcite-components @esri/calcite-components-react

# use for ORS Map
npm install leaflet react-leaflet@4.2.1
```

### Date Pickers

```sh
npm install react-date-picker react-datepicker moment date-fns
```

### Notifications

```sh
npm i react-hot-toast
```

### Form Handling

```sh
npm i react-hook-form@7
```

### Redux Toolkit

```sh
npm i @reduxjs/toolkit react-redux
```

### Environment Variables

```sh
npm install dotenv dotenv-cli
```

### Arcgis API Module

```sh
npm install @arcgis/core
```

### FancyBox for image gallery

```sh
npm install @fancyapps/ui
```

### Tanstack Table

```sh
npm install @tanstack/react-table
```

### Export functionality

```sh
npm install react-csv jspdf jspdf-autotable
npm install xlsx
```

### SVAR Gantt Chart

```sh
npm install wx-react-gantt
```

### Vis Network for Single-Line Diagram

```sh
npm install vis-network
```

## API Endpoints

```
VITE_AGOL_BASE_URL=https://services9.arcgis.com/wmCrRmttiU5vg4gd/ArcGIS/rest/services/VMK_Civils_Status_Boundary/FeatureServer
VITE_AGOL_SERVICES_URL=https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services
VITE_AGOL_FIBREDUCT_SURVEY_FORM=https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_Fibre_Duct_Survey123_form/FeatureServer
VITE_AGOL_CHAMBER_SURVEY_FORM=https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_Chamber_Works_Completed_Survey_Form/FeatureServer
VITE_AGOL_BLOCKAGE_SURVEY_FORM_COMPLETION=https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_Blockage_Completion_Survey123_form/FeatureServer
VITE_AGOL_BLOCKAGE_SURVEY_FORM_RAISED=https://services9.arcgis.com/wmCrRmttiU5vg4gd/arcgis/rest/services/VMK_Blockage_Raised_Survey123_form/FeatureServer

VITE_AGOL_PORTAL_URL=https://ipone.maps.arcgis.com
VITE_AGOL_MAP_URL=https://ipone.maps.arcgis.com/sharing/rest/content/items/
VITE_AGOL_MAP_SEARCH_URL=https://ipone.maps.arcgis.com/sharing/rest/search

VITE_ORS_DIRECTION_EP=https://api.openrouteservice.org/v2/directions
VITE_ORS_GEOCODE_EP=https://api.openrouteservice.org/geocode

```

## Development Principles

- Feature-based folder structure
- Advanced component patterns (Render Props, Compound Components)

## Development Server Info

```sh
VITE v4.5.2
Local: http://localhost:5173/
Network: use --host to expose
```

## Development Principles

- Feature-based folder structure
- Advanced React Patterns:
  - Render props pattern
  - Compound Component Pattern

## Deployment Steps

Note: for adding secured domain like https://

- make sure that add the additional url domain in ArcGIS OAuth for redirection callback :
  https://ipone.maps.arcgis.com/home/item.html?id=5e5b293c89a64d7eb45d3c2cad43c511#settings/developerCredentials
- add or change also the domain inside the .env file for new domain
- log-in and enter your password using ssh

1.  Pull latest changes

    ```sh
    git fetch
    git pull
    ```

2.  Push your changes

    ```sh
    git add .
    git commit -m "<your message>"
    git push origin dev
    ```

3.  Create a Pull Request in GitHub and merge.

4.  Server Setup

    ```sh
    ssh kean@192.168.1.150
    cd geoproject-app
    git fetch
    git pull
    sudo docker-compose build --no-cache
    sudo docker-compose up
    ```

5.  OAuth Domain Setup:

    - Add your domain in ArcGIS OAuth callback settings.

6.  .env Updates:

    - Add or update domain entries for new environments.

## Access

- Local: [http://localhost:5173/](http://localhost:5173/)
- Deployment:
  - [https://geoproject-system.com/]([https://geoproject-system.com/](https://terravio-frontend.onrender.com/))
  - [http://192.168.1.150:3052/](http://192.168.1.150:3052/)

## License

GNU General Public License v3, 29 June 2007

## Contact

**geoproject - Development Team**
